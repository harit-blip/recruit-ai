import { Check } from "lucide-react"

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <div className="flex flex-col items-center justify-center px-4 py-12">
        {children}
      </div>

      <div className="hidden flex-col justify-between bg-primary p-10 text-primary-foreground lg:flex">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">JobReach AI</h2>
        </div>

        <div className="space-y-6">
          <blockquote className="space-y-2">
            <p className="text-lg leading-relaxed">
              &ldquo;I landed 3 interviews in my first week using JobReach AI.
              The personalised emails made all the difference.&rdquo;
            </p>
            <footer className="text-sm text-primary-foreground/70">
              &mdash; Sarah Chen, Product Designer
            </footer>
          </blockquote>

          <ul className="space-y-3 pt-4">
            <li className="flex items-center gap-3 text-sm">
              <Check className="size-4 shrink-0" />
              AI-powered outreach emails tailored to every company
            </li>
            <li className="flex items-center gap-3 text-sm">
              <Check className="size-4 shrink-0" />
              Track applications and follow-ups in one place
            </li>
            <li className="flex items-center gap-3 text-sm">
              <Check className="size-4 shrink-0" />
              Land more interviews with less effort
            </li>
          </ul>
        </div>

        <div className="text-xs text-primary-foreground/50">
          &copy; {new Date().getFullYear()} JobReach AI. All rights reserved.
        </div>
      </div>
    </div>
  )
}
