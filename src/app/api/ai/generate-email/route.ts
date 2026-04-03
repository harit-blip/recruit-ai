import Anthropic from '@anthropic-ai/sdk'
import { createClient } from '@/lib/supabase/server'
import { checkUsageLimit } from '@/lib/plan-limits'
import {
  getComplianceFooter,
  detectComplianceRegion,
} from '@/lib/compliance'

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

    const usageCheck = await checkUsageLimit(user.id, 'emails')
    if (!usageCheck.allowed) {
      return Response.json(
        {
          error: 'Email generation limit reached',
          used: usageCheck.used,
          limit: usageCheck.limit,
        },
        { status: 429 }
      )
    }

    const {
      company_name,
      contact_name,
      contact_email,
      contact_title,
      industry,
      location,
      role,
      tone,
      language,
      user_name,
      user_skills,
      user_experience,
    } = await request.json()

    const complianceRegion = location
      ? detectComplianceRegion(location)
      : 'DEFAULT'
    const unsubscribeUrl = `${process.env.NEXT_PUBLIC_APP_URL || 'https://jobreach.ai'}/unsubscribe`
    const complianceFooter = getComplianceFooter(complianceRegion, unsubscribeUrl)

    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 4096,
      system: `You are an expert cold outreach email writer for job seekers. Write personalized, professional emails that are concise and compelling. The email should feel authentic, not templated. ${language ? `Write the email in ${language}.` : ''} ${tone ? `Use a ${tone} tone.` : 'Use a professional but warm tone.'} Return ONLY a JSON object with "subject" and "body" fields. Do not include markdown fences.`,
      messages: [
        {
          role: 'user',
          content: `Write a cold outreach email for a job opportunity.

Sender info:
- Name: ${user_name || 'Job Seeker'}
- Skills: ${user_skills || 'Not specified'}
- Experience: ${user_experience || 'Not specified'}
- Desired role: ${role || 'Not specified'}

Recipient info:
- Company: ${company_name}
- Contact name: ${contact_name || 'Hiring Manager'}
- Contact title: ${contact_title || 'Not specified'}
- Industry: ${industry || 'Not specified'}
- Location: ${location || 'Not specified'}

The email body should end with this compliance footer:
${complianceFooter}

Return a JSON object with "subject" and "body" keys.`,
        },
      ],
    })

    const text =
      response.content[0].type === 'text' ? response.content[0].text : ''

    let result: { subject: string; body: string }
    try {
      result = JSON.parse(text)
    } catch {
      const jsonMatch = text.match(/\{[\s\S]*\}/)
      if (jsonMatch) {
        result = JSON.parse(jsonMatch[0])
      } else {
        return Response.json(
          { error: 'Failed to parse AI response' },
          { status: 500 }
        )
      }
    }

    await supabase
      .from('profiles')
      .update({ emails_used: usageCheck.used + 1 })
      .eq('id', user.id)

    return Response.json({
      subject: result.subject,
      body: result.body,
      compliance_region: complianceRegion,
    })
  } catch (error) {
    console.error('Generate email error:', error)
    return Response.json(
      { error: 'Failed to generate email' },
      { status: 500 }
    )
  }
}
