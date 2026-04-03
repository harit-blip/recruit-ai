import { createClient } from '@/lib/supabase/server'
import { PLAN_LIMITS } from '@/lib/plan-limits'
import type { Plan } from '@/lib/types'

export async function GET() {
  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()
    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { data: profile, error } = await supabase
      .from('profiles')
      .select(
        'plan, emails_used, searches_used, resumes_used, usage_reset_at'
      )
      .eq('id', user.id)
      .single()

    if (error || !profile) {
      return Response.json(
        { error: 'Failed to get usage data' },
        { status: 500 }
      )
    }

    const plan = profile.plan as Plan
    const limits = PLAN_LIMITS[plan]

    return Response.json({
      plan,
      usage: {
        emails: {
          used: profile.emails_used,
          limit: limits.emails_per_month,
        },
        searches: {
          used: profile.searches_used,
          limit: limits.searches_per_month,
        },
        resumes: {
          used: profile.resumes_used,
          limit: limits.resumes_per_month,
        },
      },
      usage_reset_at: profile.usage_reset_at,
    })
  } catch (error) {
    console.error('Get usage error:', error)
    return Response.json(
      { error: 'Failed to get usage data' },
      { status: 500 }
    )
  }
}
