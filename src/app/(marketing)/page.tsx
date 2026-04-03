import Link from "next/link"
import { Search, Mail, Send, FileText, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card"
import { Navbar } from "@/components/marketing/navbar"
import { PricingSection } from "@/components/marketing/pricing-section"
import { Footer } from "@/components/marketing/footer"

const steps = [
  {
    number: "01",
    title: "Filter Your Dream Companies",
    description:
      "Set industry, size, location, tech stack, remote policy, and more.",
  },
  {
    number: "02",
    title: "AI Finds Contacts & Writes Emails",
    description:
      "Claude discovers HR emails and crafts personalised outreach for each company.",
  },
  {
    number: "03",
    title: "Send & Track Results",
    description:
      "Send emails in bulk, schedule follow-ups, and track responses.",
  },
]

const features = [
  {
    icon: Search,
    title: "AI Company Discovery",
    description:
      "Smart filters to find companies matching your exact criteria.",
  },
  {
    icon: Mail,
    title: "Personalised Email Writer",
    description:
      "AI crafts unique emails per company, not templates.",
  },
  {
    icon: Send,
    title: "Bulk Send & Schedule",
    description:
      "Send to multiple companies simultaneously with smart scheduling.",
  },
  {
    icon: FileText,
    title: "AI Resume Builder",
    description:
      "Build from scratch or tailor existing resume to any job description.",
  },
]

const flags = [
  { country: "US", emoji: "\u{1F1FA}\u{1F1F8}" },
  { country: "UK", emoji: "\u{1F1EC}\u{1F1E7}" },
  { country: "Canada", emoji: "\u{1F1E8}\u{1F1E6}" },
  { country: "Australia", emoji: "\u{1F1E6}\u{1F1FA}" },
  { country: "Germany", emoji: "\u{1F1E9}\u{1F1EA}" },
  { country: "France", emoji: "\u{1F1EB}\u{1F1F7}" },
  { country: "Singapore", emoji: "\u{1F1F8}\u{1F1EC}" },
  { country: "Japan", emoji: "\u{1F1EF}\u{1F1F5}" },
  { country: "India", emoji: "\u{1F1EE}\u{1F1F3}" },
  { country: "UAE", emoji: "\u{1F1E6}\u{1F1EA}" },
  { country: "Thailand", emoji: "\u{1F1F9}\u{1F1ED}" },
  { country: "Brazil", emoji: "\u{1F1E7}\u{1F1F7}" },
]

export default function MarketingPage() {
  return (
    <>
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                Stop Applying.{" "}
                <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                  Start Reaching.
                </span>
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground sm:text-xl">
                AI discovers your dream companies, finds the right HR contacts,
                writes personalised emails, and sends them — all while you focus
                on what matters.
              </p>
              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Button size="lg" render={<Link href="/signup" />}>
                  Get Started Free
                </Button>
                <Button variant="outline" size="lg" render={<a href="#how-it-works" />}>
                  See How It Works
                </Button>
              </div>
            </div>

            {/* Browser mockup placeholder */}
            <div className="mx-auto mt-16 max-w-4xl">
              <div className="flex aspect-video items-center justify-center rounded-xl border border-border bg-muted/50">
                <span className="text-sm text-muted-foreground">
                  Dashboard Preview
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="bg-muted/30 py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                How It Works
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Three simple steps to land your dream job.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {steps.map((step) => (
                <Card key={step.number}>
                  <CardHeader>
                    <span className="mb-2 text-4xl font-bold text-primary/20">
                      {step.number}
                    </span>
                    <CardTitle className="text-lg">{step.title}</CardTitle>
                    <CardDescription>{step.description}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Everything you need to reach out
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Powerful tools to automate your job search outreach.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {features.map((feature) => (
                <Card key={feature.title}>
                  <CardHeader>
                    <div className="mb-2 flex size-10 items-center justify-center rounded-lg bg-primary/10">
                      <feature.icon className="size-5 text-primary" />
                    </div>
                    <CardTitle className="text-base">{feature.title}</CardTitle>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <div className="bg-muted/30">
          <PricingSection />
        </div>

        {/* Trusted Globally */}
        <section className="py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Trusted by job seekers in 150+ countries
            </h2>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              {flags.map((f) => (
                <span
                  key={f.country}
                  className="text-2xl"
                  title={f.country}
                  aria-label={f.country}
                >
                  {f.emoji}
                </span>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
