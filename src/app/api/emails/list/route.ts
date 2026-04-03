import { createClient } from '@/lib/supabase/server'

export async function GET(request: Request) {
  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()
    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status')

    let query = supabase
      .from('emails')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })

    if (status) {
      query = query.eq('status', status)
    }

    const { data, error } = await query

    if (error) {
      console.error('List emails error:', error)
      return Response.json(
        { error: 'Failed to list emails' },
        { status: 500 }
      )
    }

    return Response.json({ emails: data })
  } catch (error) {
    console.error('List emails error:', error)
    return Response.json(
      { error: 'Failed to list emails' },
      { status: 500 }
    )
  }
}
