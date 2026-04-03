import Anthropic from '@anthropic-ai/sdk'
import { createClient } from '@/lib/supabase/server'
import { checkUsageLimit } from '@/lib/plan-limits'
import {
  getComplianceFooter,
  detectComplianceRegion,
} from '@/lib/compliance'

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

interface CompanyInput {
  company_name: string
  contact_name?: string
  contact_email?: string
  contact_title?: string
  industry?: string
  location?: string
}

export async function POST(request: Request) {
  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()
    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const {
      companies,
      role,
      tone,
      language,
      user_name,
      user_skills,
      user_experience,
    }: {
      companies: CompanyInput[]
      role?: string
      tone?: string
      language?: string
      user_name?: string
      user_skills?: string
      user_experience?: string
    } = await request.json()

    if (!companies || !Array.isArray(companies) || companies.length === 0) {
      return Response.json(
        { error: 'companies array is required' },
        { status: 400 }
      )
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

    const remaining = usageCheck.limit - usageCheck.used
    if (companies.length > remaining) {
      return Response.json(
        {
          error: `Can only generate ${remaining} more emails this month`,
          used: usageCheck.used,
          limit: usageCheck.limit,
        },
        { status: 429 }
      )
    }

    const results: {
      company_name: string
      to_email: string
      subject: string
      body: string
    }[] = []

    for (const company of companies) {
      const complianceRegion = company.location
        ? detectComplianceRegion(company.location)
        : 'DEFAULT'
      const unsubscribeUrl = `${process.env.NEXT_PUBLIC_APP_URL || 'https://jobreach.ai'}/unsubscribe`
      const complianceFooter = getComplianceFooter(
        complianceRegion,
        unsubscribeUrl
      )

      const response = await anthropic.messages.create({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 4096,
        system: `You are an expert cold outreach email writer for job seekers. Write personalized, professional emails that are concise and compelling. ${language ? `Write the email in ${language}.` : ''} ${tone ? `Use a ${tone} tone.` : 'Use a professional but warm tone.'} Return ONLY a JSON object with "subject" and "body" fields. No markdown fences.`,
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
- Company: ${company.company_name}
- Contact name: ${company.contact_name || 'Hiring Manager'}
- Contact title: ${company.contact_title || 'Not specified'}
- Industry: ${company.industry || 'Not specified'}
- Location: ${company.location || 'Not specified'}

The email body should end with this compliance footer:
${complianceFooter}

Return a JSON object with "subject" and "body" keys.`,
          },
        ],
      })

      const text =
        response.content[0].type === 'text' ? response.content[0].text : ''

      let parsed: { subject: string; body: string }
      try {
        parsed = JSON.parse(text)
      } catch {
        const jsonMatch = text.match(/\{[\s\S]*\}/)
        if (jsonMatch) {
          parsed = JSON.parse(jsonMatch[0])
        } else {
          parsed = { subject: 'Error parsing response', body: text }
        }
      }

      results.push({
        company_name: company.company_name,
        to_email: company.contact_email || '',
        subject: parsed.subject,
        body: parsed.body,
      })
    }

    await supabase
      .from('profiles')
      .update({ emails_used: usageCheck.used + results.length })
      .eq('id', user.id)

    return Response.json({ emails: results })
  } catch (error) {
    console.error('Bulk email generation error:', error)
    return Response.json(
      { error: 'Failed to generate emails' },
      { status: 500 }
    )
  }
}
