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
      .from('resumes')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })

    if (error) {
      console.error('List resumes error:', error)
      return Response.json(
        { error: 'Failed to list resumes' },
        { status: 500 }
      )
    }

    return Response.json({ resumes: data })
  } catch (error) {
    console.error('List resumes error:', error)
    return Response.json(
      { error: 'Failed to list resumes' },
      { status: 500 }
    )
  }
}
