import { createClient } from '@/lib/supabase/server'

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()
    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const updates = await request.json()

    const allowedFields = [
      'company_name',
      'industry',
      'location',
      'website',
      'contact_email',
      'contact_name',
      'contact_title',
      'notes',
      'status',
    ]
    const sanitized: Record<string, unknown> = {}
    for (const key of allowedFields) {
      if (key in updates) {
        sanitized[key] = updates[key]
      }
    }

    if (Object.keys(sanitized).length === 0) {
      return Response.json({ error: 'No valid fields to update' }, { status: 400 })
    }

    sanitized.updated_at = new Date().toISOString()

    const { data, error } = await supabase
      .from('saved_companies')
      .update(sanitized)
      .eq('id', id)
      .eq('user_id', user.id)
      .select()
      .single()

    if (error) {
      console.error('Update company error:', error)
      return Response.json(
        { error: 'Failed to update company' },
        { status: 500 }
      )
    }

    if (!data) {
      return Response.json({ error: 'Company not found' }, { status: 404 })
    }

    return Response.json({ company: data })
  } catch (error) {
    console.error('Update company error:', error)
    return Response.json(
      { error: 'Failed to update company' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()
    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { error } = await supabase
      .from('saved_companies')
      .delete()
      .eq('id', id)
      .eq('user_id', user.id)

    if (error) {
      console.error('Delete company error:', error)
      return Response.json(
        { error: 'Failed to delete company' },
        { status: 500 }
      )
    }

    return Response.json({ success: true })
  } catch (error) {
    console.error('Delete company error:', error)
    return Response.json(
      { error: 'Failed to delete company' },
      { status: 500 }
    )
  }
}
