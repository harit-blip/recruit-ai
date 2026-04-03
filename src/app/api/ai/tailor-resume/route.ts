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
          error: 'Resume tailoring limit reached',
          used: usageCheck.used,
          limit: usageCheck.limit,
        },
        { status: 429 }
      )
    }

    const { resume_content, job_description, language } = await request.json()

    if (!resume_content || !job_description) {
      return Response.json(
        { error: 'resume_content and job_description are required' },
        { status: 400 }
      )
    }

    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 4096,
      system: `You are an expert resume writer and ATS optimization specialist. Analyze the resume against the job description, tailor it for the role, and provide an ATS compatibility score. ${language ? `Write in ${language}.` : ''} Return ONLY a JSON object with these fields: "tailored_resume" (string - the full tailored resume text), "ats_score" (number 0-100), "suggestions" (array of improvement suggestion strings). No markdown fences.`,
      messages: [
        {
          role: 'user',
          content: `Tailor this resume for the given job description.

RESUME:
${resume_content}

JOB DESCRIPTION:
${job_description}

Return a JSON object with "tailored_resume", "ats_score", and "suggestions".`,
        },
      ],
    })

    const text =
      response.content[0].type === 'text' ? response.content[0].text : ''

    let result: {
      tailored_resume: string
      ats_score: number
      suggestions: string[]
    }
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
      .update({ resumes_used: usageCheck.used + 1 })
      .eq('id', user.id)

    return Response.json(result)
  } catch (error) {
    console.error('Tailor resume error:', error)
    return Response.json(
      { error: 'Failed to tailor resume' },
      { status: 500 }
    )
  }
}
