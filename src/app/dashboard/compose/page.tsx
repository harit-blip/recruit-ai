import { Suspense } from "react"
import { EmailComposer } from "@/components/dashboard/email-composer"

export default function ComposePage() {
  return (
    <Suspense>
      <EmailComposer />
    </Suspense>
  )
}
