import Anthropic from '@anthropic-ai/sdk'
import { createClient } from '@/lib/supabase/server'
import { checkUsageLimit } from '@/lib/plan-limits'
import type { CompanyFilters, DiscoveredCompany } from '@/lib/types'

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

    const usageCheck = await checkUsageLimit(user.id, 'searches')
    if (!usageCheck.allowed) {
      return Response.json(
        {
          error: 'Search limit reached',
          used: usageCheck.used,
          limit: usageCheck.limit,
        },
        { status: 429 }
      )
    }

    const filters: CompanyFilters = await request.json()
    const limit = filters.limit ?? 10

    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 4096,
      system: `You are a company research assistant. Return a JSON array of companies matching the user's filters. Each company object must have these fields: company_name (string), industry (string), location (string), website (string|null), description (string), contact_email (string|null), contact_name (string|null), contact_title (string|null), relevance_score (number 0-100), reasoning (string). Return ONLY valid JSON, no markdown fences or extra text.`,
      messages: [
        {
          role: 'user',
          content: `Find up to ${limit} companies matching these filters:\n- Industry: ${filters.industry || 'any'}\n- Location: ${filters.location || 'any'}\n- Company size: ${filters.company_size || 'any'}\n- Remote friendly: ${filters.remote_friendly ?? 'no preference'}\n- Keywords: ${filters.keywords || 'none'}\n\nReturn a JSON array of matching companies.`,
        },
      ],
    })

    const text =
      response.content[0].type === 'text' ? response.content[0].text : ''

    let companies: DiscoveredCompany[]
    try {
      companies = JSON.parse(text)
    } catch {
      const jsonMatch = text.match(/\[[\s\S]*\]/)
      if (jsonMatch) {
        companies = JSON.parse(jsonMatch[0])
      } else {
        return Response.json(
          { error: 'Failed to parse AI response' },
          { status: 500 }
        )
      }
    }

    await supabase.rpc('increment_field', {
      row_id: user.id,
      table_name: 'profiles',
      field_name: 'searches_used',
      increment_by: 1,
    }).then(({ error }) => {
      if (error) {
        // Fallback: direct update
        return supabase
          .from('profiles')
          .update({
            searches_used: usageCheck.used + 1,
          })
          .eq('id', user.id)
      }
    })

    return Response.json({ companies })
  } catch (error) {
    console.error('Discover companies error:', error)
    return Response.json(
      { error: 'Failed to discover companies' },
      { status: 500 }
    )
  }
}
