import type { Plan } from './types'
import { createClient } from './supabase/server'

export const PLAN_LIMITS = {
  free:      { emails_per_month: 5,    searches_per_month: 3,    resumes_per_month: 1,  bulk_send_max: 0,   scheduling: false, follow_ups: false, multi_language: false },
  starter:   { emails_per_month: 50,   searches_per_month: 15,   resumes_per_month: 3,  bulk_send_max: 10,  scheduling: false, follow_ups: false, multi_language: false },
  pro:       { emails_per_month: 200,  searches_per_month: 9999, resumes_per_month: 99, bulk_send_max: 50,  scheduling: true,  follow_ups: true,  multi_language: true  },
  unlimited: { emails_per_month: 9999, searches_per_month: 9999, resumes_per_month: 99, bulk_send_max: 999, scheduling: true,  follow_ups: true,  multi_language: true  },
} as const

export type UsageType = 'emails' | 'searches' | 'resumes'

export interface UsageCheckResult {
  allowed: boolean
  used: number
  limit: number
}

const USAGE_FIELD_MAP: Record<UsageType, { used: string; limit: string }> = {
  emails:   { used: 'emails_used',   limit: 'emails_per_month'   },
  searches: { used: 'searches_used', limit: 'searches_per_month' },
  resumes:  { used: 'resumes_used',  limit: 'resumes_per_month'  },
}

export async function checkUsageLimit(
  userId: string,
  type: UsageType
): Promise<UsageCheckResult> {
  const supabase = await createClient()

  const { data: profile, error } = await supabase
    .from('profiles')
    .select('plan, emails_used, searches_used, resumes_used')
    .eq('id', userId)
    .single()

  if (error || !profile) {
    return { allowed: false, used: 0, limit: 0 }
  }

  const plan = profile.plan as Plan
  const limits = PLAN_LIMITS[plan]
  const mapping = USAGE_FIELD_MAP[type]

  const used = (profile as Record<string, number>)[mapping.used] ?? 0
  const limit = limits[mapping.limit as keyof typeof limits] as number

  return {
    allowed: used < limit,
    used,
    limit,
  }
}
