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

    const { email_ids } = await request.json()

    if (!email_ids || !Array.isArray(email_ids) || email_ids.length === 0) {
      return Response.json(
        { error: 'email_ids array is required' },
        { status: 400 }
      )
    }

    // Fetch the emails to send
    const { data: emails, error: fetchError } = await supabase
      .from('emails')
      .select('*')
      .in('id', email_ids)
      .eq('user_id', user.id)

    if (fetchError || !emails || emails.length === 0) {
      return Response.json({ error: 'No emails found' }, { status: 404 })
    }

    const results: {
      id: string
      status: 'sent' | 'failed'
      error?: string
    }[] = []

    if (process.env.RESEND_API_KEY) {
      // Use Resend SDK
      const { Resend } = await import('resend')
      const resend = new Resend(process.env.RESEND_API_KEY)

      for (const email of emails) {
        try {
          await resend.emails.send({
            from:
              process.env.RESEND_FROM_EMAIL ||
              'JobReach AI <noreply@jobreach.ai>',
            to: email.recipient_email,
            subject: email.subject,
            text: email.body,
          })

          await supabase
            .from('emails')
            .update({
              status: 'sent',
              sent_at: new Date().toISOString(),
            })
            .eq('id', email.id)

          results.push({ id: email.id, status: 'sent' })
        } catch (sendError) {
          const errorMessage =
            sendError instanceof Error
              ? sendError.message
              : 'Unknown send error'

          await supabase
            .from('emails')
            .update({ status: 'failed' })
            .eq('id', email.id)

          results.push({
            id: email.id,
            status: 'failed',
            error: errorMessage,
          })
        }
      }
    } else {
      // Mock sending with 1s delay
      await new Promise((resolve) => setTimeout(resolve, 1000))

      for (const email of emails) {
        await supabase
          .from('emails')
          .update({
            status: 'sent',
            sent_at: new Date().toISOString(),
          })
          .eq('id', email.id)

        results.push({ id: email.id, status: 'sent' })
      }
    }

    const sent = results.filter((r) => r.status === 'sent').length
    const failed = results.filter((r) => r.status === 'failed').length

    return Response.json({ results, sent, failed })
  } catch (error) {
    console.error('Send emails error:', error)
    return Response.json(
      { error: 'Failed to send emails' },
      { status: 500 }
    )
  }
}
