import { createClient } from '@/lib/supabase/server'

export async function POST(request: Request) {
  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()
    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { companies } = await request.json()

    if (!companies || !Array.isArray(companies) || companies.length === 0) {
      return Response.json(
        { error: 'companies array is required' },
        { status: 400 }
      )
    }

    const rows = companies.map(
      (c: {
        company_name: string
        industry?: string
        location?: string
        website?: string
        contact_email?: string
        contact_name?: string
        contact_title?: string
        notes?: string
      }) => ({
        user_id: user.id,
        company_name: c.company_name,
        industry: c.industry || null,
        location: c.location || null,
        website: c.website || null,
        contact_email: c.contact_email || null,
        contact_name: c.contact_name || null,
        contact_title: c.contact_title || null,
        notes: c.notes || null,
        status: 'saved' as const,
      })
    )

    const { data, error } = await supabase
      .from('saved_companies')
      .insert(rows)
      .select()

    if (error) {
      console.error('Save companies error:', error)
      return Response.json({ error: 'Failed to save companies' }, { status: 500 })
    }

    return Response.json({ companies: data })
  } catch (error) {
    console.error('Save companies error:', error)
    return Response.json(
      { error: 'Failed to save companies' },
      { status: 500 }
    )
  }
}
