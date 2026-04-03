import { Check, X } from "lucide-react"
import { PricingSection } from "@/components/marketing/pricing-section"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion"

export const metadata = {
  title: "Pricing - JobReach AI",
  description:
    "Choose the plan that's right for your job search. Simple, transparent pricing with a free tier.",
}

const features = [
  {
    name: "AI Emails/month",
    free: "5",
    starter: "50",
    pro: "200",
    unlimited: "Unlimited",
  },
  {
    name: "Company Searches/month",
    free: "3",
    starter: "15",
    pro: "Unlimited",
    unlimited: "Unlimited",
  },
  {
    name: "Resumes",
    free: "1",
    starter: "3",
    pro: "Unlimited",
    unlimited: "Unlimited",
  },
  {
    name: "Bulk Send Limit",
    free: null,
    starter: "10",
    pro: "50",
    unlimited: "999",
  },
  {
    name: "Email Scheduling",
    free: false,
    starter: false,
    pro: true,
    unlimited: true,
  },
  {
    name: "Follow-up Emails",
    free: false,
    starter: false,
    pro: true,
    unlimited: true,
  },
  {
    name: "Multi-language",
    free: false,
    starter: false,
    pro: true,
    unlimited: true,
  },
  {
    name: "API Access",
    free: false,
    starter: false,
    pro: false,
    unlimited: true,
  },
  {
    name: "Priority AI",
    free: false,
    starter: false,
    pro: false,
    unlimited: true,
  },
  {
    name: "Dedicated Domain",
    free: false,
    starter: false,
    pro: false,
    unlimited: true,
  },
] as const

const faqs = [
  {
    question: "Can I cancel anytime?",
    answer:
      "Yes, cancel from Settings. You keep access until the end of your billing period.",
  },
  {
    question: "What happens when I hit my email limit?",
    answer:
      "You'll see a usage warning. Upgrade anytime to continue sending.",
  },
  {
    question: "Do you support my country?",
    answer:
      "Yes, JobReach AI works in 150+ countries. Emails can be generated in 20+ languages.",
  },
  {
    question: "How does the AI find company emails?",
    answer:
      "AI infers the most likely HR/recruiting email pattern from the company's domain.",
  },
  {
    question: "Is my data safe?",
    answer:
      "All data is encrypted and stored securely. We comply with GDPR, CAN-SPAM, and CASL.",
  },
]

function FeatureValue({ value }: { value: string | boolean | null }) {
  if (value === null) {
    return <span className="text-muted-foreground">&mdash;</span>
  }
  if (value === true) {
    return <Check className="size-4 text-primary" />
  }
  if (value === false) {
    return <X className="size-4 text-muted-foreground" />
  }
  return <span>{value}</span>
}

export default function PricingPage() {
  return (
    <main>
      {/* Header */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Simple, Transparent Pricing
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Choose the plan that&apos;s right for your job search
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <PricingSection />

      {/* Feature Comparison Table */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-10 text-center text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Feature Comparison
          </h2>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[200px]">Feature</TableHead>
                <TableHead className="text-center">Free</TableHead>
                <TableHead className="text-center">Starter</TableHead>
                <TableHead className="text-center">Pro</TableHead>
                <TableHead className="text-center">Unlimited</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {features.map((feature) => (
                <TableRow key={feature.name}>
                  <TableCell className="font-medium">
                    {feature.name}
                  </TableCell>
                  <TableCell className="text-center">
                    <span className="inline-flex justify-center">
                      <FeatureValue value={feature.free} />
                    </span>
                  </TableCell>
                  <TableCell className="text-center">
                    <span className="inline-flex justify-center">
                      <FeatureValue value={feature.starter} />
                    </span>
                  </TableCell>
                  <TableCell className="text-center">
                    <span className="inline-flex justify-center">
                      <FeatureValue value={feature.pro} />
                    </span>
                  </TableCell>
                  <TableCell className="text-center">
                    <span className="inline-flex justify-center">
                      <FeatureValue value={feature.unlimited} />
                    </span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-10 text-center text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Frequently Asked Questions
          </h2>
          <Accordion>
            {faqs.map((faq) => (
              <AccordionItem key={faq.question} value={faq.question}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>
                  <p className="text-muted-foreground">{faq.answer}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </main>
  )
}
