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

    const {
      company_id,
      original_file_url,
      tailored_content,
      job_description,
      match_score,
      suggestions,
    } = await request.json()

    const { data, error } = await supabase
      .from('resumes')
      .insert({
        user_id: user.id,
        company_id: company_id || null,
        original_file_url: original_file_url || null,
        tailored_content: tailored_content || null,
        job_description: job_description || null,
        match_score: match_score || null,
        suggestions: suggestions || null,
      })
      .select()
      .single()

    if (error) {
      console.error('Save resume error:', error)
      return Response.json(
        { error: 'Failed to save resume' },
        { status: 500 }
      )
    }

    return Response.json({ resume: data })
  } catch (error) {
    console.error('Save resume error:', error)
    return Response.json(
      { error: 'Failed to save resume' },
      { status: 500 }
    )
  }
}
