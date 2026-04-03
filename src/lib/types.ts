export type Plan = 'free' | 'starter' | 'pro' | 'unlimited'

export interface Profile {
  id: string
  email: string
  full_name: string | null
  plan: Plan
  emails_used: number
  searches_used: number
  resumes_used: number
  usage_reset_at: string
  stripe_customer_id: string | null
  stripe_subscription_id: string | null
  created_at: string
  updated_at: string
}

export interface SavedCompany {
  id: string
  user_id: string
  company_name: string
  industry: string | null
  location: string | null
  website: string | null
  contact_email: string | null
  contact_name: string | null
  contact_title: string | null
  notes: string | null
  status: 'saved' | 'contacted' | 'replied' | 'interview' | 'rejected'
  created_at: string
  updated_at: string
}

export interface Email {
  id: string
  user_id: string
  company_id: string | null
  recipient_email: string
  recipient_name: string | null
  subject: string
  body: string
  tone: string | null
  language: string
  status: 'draft' | 'scheduled' | 'sent' | 'failed'
  scheduled_at: string | null
  sent_at: string | null
  follow_up_of: string | null
  compliance_region: string | null
  created_at: string
}

export interface Resume {
  id: string
  user_id: string
  company_id: string | null
  original_file_url: string | null
  tailored_content: string | null
  job_description: string | null
  match_score: number | null
  suggestions: string[] | null
  created_at: string
}

export interface CompanyFilters {
  industry?: string
  location?: string
  company_size?: string
  remote_friendly?: boolean
  keywords?: string
  limit?: number
}

export interface DiscoveredCompany {
  company_name: string
  industry: string
  location: string
  website: string | null
  description: string
  contact_email: string | null
  contact_name: string | null
  contact_title: string | null
  relevance_score: number
  reasoning: string
}
