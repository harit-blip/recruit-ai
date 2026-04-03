import Anthropic from '@anthropic-ai/sdk'
import { createClient } from '@/lib/supabase/server'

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

    const { name, role, skills, experience_summary, language } =
      await request.json()

    if (!name || !role) {
      return Response.json(
        { error: 'name and role are required' },
        { status: 400 }
      )
    }

    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1024,
      system: `You are an expert resume and LinkedIn profile writer. Write a concise, compelling professional summary (2-4 sentences) for the given person. ${language ? `Write in ${language}.` : ''} Return ONLY the plain text summary, no JSON, no quotes, no extra formatting.`,
      messages: [
        {
          role: 'user',
          content: `Write a professional summary for:
- Name: ${name}
- Target role: ${role}
- Key skills: ${skills || 'Not specified'}
- Experience: ${experience_summary || 'Not specified'}

Return only the plain text summary.`,
        },
      ],
    })

    const summary =
      response.content[0].type === 'text' ? response.content[0].text : ''

    return Response.json({ summary: summary.trim() })
  } catch (error) {
    console.error('Generate summary error:', error)
    return Response.json(
      { error: 'Failed to generate summary' },
      { status: 500 }
    )
  }
}
