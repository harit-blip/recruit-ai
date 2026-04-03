import { Suspense } from "react"
import { ResumeBuilder } from "@/components/dashboard/resume-builder"

export default function ResumePage() {
  return (
    <Suspense>
      <ResumeBuilder />
    </Suspense>
  )
}
