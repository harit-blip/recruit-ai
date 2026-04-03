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
      'recipient_email',
      'recipient_name',
      'subject',
      'body',
      'tone',
      'language',
      'status',
      'scheduled_at',
      'compliance_region',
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

    const { data, error } = await supabase
      .from('emails')
      .update(sanitized)
      .eq('id', id)
      .eq('user_id', user.id)
      .select()
      .single()

    if (error) {
      console.error('Update email error:', error)
      return Response.json(
        { error: 'Failed to update email' },
        { status: 500 }
      )
    }

    if (!data) {
      return Response.json({ error: 'Email not found' }, { status: 404 })
    }

    return Response.json({ email: data })
  } catch (error) {
    console.error('Update email error:', error)
    return Response.json(
      { error: 'Failed to update email' },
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
      .from('emails')
      .delete()
      .eq('id', id)
      .eq('user_id', user.id)

    if (error) {
      console.error('Delete email error:', error)
      return Response.json(
        { error: 'Failed to delete email' },
        { status: 500 }
      )
    }

    return Response.json({ success: true })
  } catch (error) {
    console.error('Delete email error:', error)
    return Response.json(
      { error: 'Failed to delete email' },
      { status: 500 }
    )
  }
}
