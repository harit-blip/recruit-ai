import { createClient } from '@/lib/supabase/server'

export async function GET() {
  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()
    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single()

    if (error) {
      console.error('Get profile error:', error)
      return Response.json(
        { error: 'Failed to get profile' },
        { status: 500 }
      )
    }

    return Response.json({ profile: data })
  } catch (error) {
    console.error('Get profile error:', error)
    return Response.json(
      { error: 'Failed to get profile' },
      { status: 500 }
    )
  }
}

export async function PATCH(request: Request) {
  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()
    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const updates = await request.json()

    const allowedFields = ['full_name']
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
      .from('profiles')
      .update(sanitized)
      .eq('id', user.id)
      .select()
      .single()

    if (error) {
      console.error('Update profile error:', error)
      return Response.json(
        { error: 'Failed to update profile' },
        { status: 500 }
      )
    }

    return Response.json({ profile: data })
  } catch (error) {
    console.error('Update profile error:', error)
    return Response.json(
      { error: 'Failed to update profile' },
      { status: 500 }
    )
  }
}
