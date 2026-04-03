"use client"

import { Check } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import Link from "next/link"

interface Plan {
  name: string
  monthlyPrice: number
  annualPrice: number
  features: string[]
  cta: string
  variant: "outline" | "default" | "ghost"
  popular?: boolean
  href: string
}

const plans: Plan[] = [
  {
    name: "Free",
    monthlyPrice: 0,
    annualPrice: 0,
    features: [
      "5 emails per month",
      "3 company searches",
      "1 resume",
      "No bulk sending",
    ],
    cta: "Get Started Free",
    variant: "outline",
    href: "/signup",
  },
  {
    name: "Starter",
    monthlyPrice: 12,
    annualPrice: 9,
    features: [
      "50 emails per month",
      "15 company searches",
      "3 resumes",
      "Bulk send up to 10",
    ],
    cta: "Start for ${price}/mo",
    variant: "default",
    href: "/signup?plan=starter",
  },
  {
    name: "Pro",
    monthlyPrice: 29,
    annualPrice: 24,
    features: [
      "200 emails per month",
      "Unlimited searches",
      "Unlimited resumes",
      "Bulk send up to 50",
      "Smart scheduling",
      "Follow-ups",
      "Multi-language support",
    ],
    cta: "Go Pro",
    variant: "default",
    popular: true,
    href: "/signup?plan=pro",
  },
  {
    name: "Unlimited",
    monthlyPrice: 49,
    annualPrice: 39,
    features: [
      "Unlimited emails",
      "Unlimited searches",
      "Unlimited resumes",
      "Unlimited bulk send",
      "Priority AI processing",
      "API access",
      "Dedicated sending domain",
    ],
    cta: "Go Unlimited",
    variant: "default",
    href: "/signup?plan=unlimited",
  },
]

function PricingCard({
  plan,
  isAnnual,
}: {
  plan: Plan
  isAnnual: boolean
}) {
  const price = isAnnual ? plan.annualPrice : plan.monthlyPrice
  const ctaLabel =
    plan.cta.includes("${price}") ? plan.cta.replace("${price}", `$${price}`) : plan.cta

  return (
    <Card
      className={
        plan.popular
          ? "relative border-primary ring-2 ring-primary"
          : ""
      }
    >
      {plan.popular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <Badge>Most Popular</Badge>
        </div>
      )}
      <CardHeader>
        <CardTitle className="text-lg">{plan.name}</CardTitle>
        <CardDescription>
          <span className="text-3xl font-bold text-foreground">${price}</span>
          <span className="text-muted-foreground">/mo</span>
          {isAnnual && plan.annualPrice > 0 && (
            <span className="ml-2 text-xs text-muted-foreground line-through">
              ${plan.monthlyPrice}/mo
            </span>
          )}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="flex flex-col gap-2.5">
          {plan.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2 text-sm text-muted-foreground">
              <Check className="mt-0.5 size-4 shrink-0 text-primary" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </CardContent>
      <CardFooter>
        <Button
          variant={plan.popular ? "default" : plan.variant}
          className="w-full"
          render={<Link href={plan.href} />}
        >
          {ctaLabel}
        </Button>
      </CardFooter>
    </Card>
  )
}

export function PricingSection() {
  return (
    <section id="pricing" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Simple, transparent pricing
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Start free. Upgrade when you need more.
          </p>
        </div>

        <Tabs defaultValue="monthly" className="items-center">
          <TabsList className="mx-auto mb-10">
            <TabsTrigger value="monthly">Monthly</TabsTrigger>
            <TabsTrigger value="annual" className="gap-2">
              Annual
              <Badge variant="secondary" className="text-[10px]">
                Save 20%
              </Badge>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="monthly">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {plans.map((plan) => (
                <PricingCard key={plan.name} plan={plan} isAnnual={false} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="annual">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {plans.map((plan) => (
                <PricingCard key={plan.name} plan={plan} isAnnual={true} />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  )
}
