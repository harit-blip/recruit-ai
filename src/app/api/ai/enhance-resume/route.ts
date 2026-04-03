import Anthropic from '@anthropic-ai/sdk'
import { createClient } from '@/lib/supabase/server'
import { checkUsageLimit } from '@/lib/plan-limits'

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

export async function POST(request: Request) {
  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()
    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const usageCheck = await checkUsageLimit(user.id, 'resumes')
    if (!usageCheck.allowed) {
      return Response.json(
        {
          error: 'Resume enhancement limit reached',
          used: usageCheck.used,
          limit: usageCheck.limit,
        },
        { status: 429 }
      )
    }

    const { bullet_points, company, role, language } = await request.json()

    if (!bullet_points || !Array.isArray(bullet_points)) {
      return Response.json(
        { error: 'bullet_points array is required' },
        { status: 400 }
      )
    }

    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 4096,
      system: `You are an expert resume writer. Enhance the given bullet points to be more impactful, using strong action verbs, quantifiable results where possible, and language tailored to the target company and role. ${language ? `Write in ${language}.` : ''} Return ONLY a JSON array of improved bullet point strings. No markdown fences or extra text.`,
      messages: [
        {
          role: 'user',
          content: `Enhance these resume bullet points${company ? ` for a position at ${company}` : ''}${role ? ` for the role of ${role}` : ''}:

${bullet_points.map((bp: string, i: number) => `${i + 1}. ${bp}`).join('\n')}

Return a JSON array of enhanced bullet point strings.`,
        },
      ],
    })

    const text =
      response.content[0].type === 'text' ? response.content[0].text : ''

    let enhanced: string[]
    try {
      enhanced = JSON.parse(text)
    } catch {
      const jsonMatch = text.match(/\[[\s\S]*\]/)
      if (jsonMatch) {
        enhanced = JSON.parse(jsonMatch[0])
      } else {
        return Response.json(
          { error: 'Failed to parse AI response' },
          { status: 500 }
        )
      }
    }

    await supabase
      .from('profiles')
      .update({ resumes_used: usageCheck.used + 1 })
      .eq('id', user.id)

    return Response.json({ bullet_points: enhanced })
  } catch (error) {
    console.error('Enhance resume error:', error)
    return Response.json(
      { error: 'Failed to enhance resume' },
      { status: 500 }
    )
  }
}
