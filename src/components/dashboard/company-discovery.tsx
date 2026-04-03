"use client"

import { useState, useCallback } from "react"
import { useRouter } from "next/navigation"
import { Search, ExternalLink, Loader2, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

interface Company {
  company_name: string
  website: string
  industry: string
  estimated_employee_count: string
  hq_location: string
  one_line_description: string
  likely_recruiting_email: string
}

interface PipelineCompany extends Company {
  status: string
}

const MOCK_COMPANIES: Company[] = [
  {
    company_name: "Stripe",
    website: "https://stripe.com",
    industry: "Fintech",
    estimated_employee_count: "1000+",
    hq_location: "San Francisco, USA",
    one_line_description: "Financial infrastructure for the internet",
    likely_recruiting_email: "careers@stripe.com",
  },
  {
    company_name: "Vercel",
    website: "https://vercel.com",
    industry: "Tech",
    estimated_employee_count: "201-1000",
    hq_location: "San Francisco, USA",
    one_line_description: "Frontend cloud platform for developers",
    likely_recruiting_email: "jobs@vercel.com",
  },
  {
    company_name: "Linear",
    website: "https://linear.app",
    industry: "SaaS",
    estimated_employee_count: "51-200",
    hq_location: "San Francisco, USA",
    one_line_description: "Modern project management for software teams",
    likely_recruiting_email: "careers@linear.app",
  },
  {
    company_name: "Resend",
    website: "https://resend.com",
    industry: "SaaS",
    estimated_employee_count: "11-50",
    hq_location: "San Francisco, USA",
    one_line_description: "Email API for developers",
    likely_recruiting_email: "jobs@resend.com",
  },
  {
    company_name: "Supabase",
    website: "https://supabase.com",
    industry: "Tech",
    estimated_employee_count: "51-200",
    hq_location: "Singapore",
    one_line_description: "Open source Firebase alternative",
    likely_recruiting_email: "careers@supabase.com",
  },
  {
    company_name: "Figma",
    website: "https://figma.com",
    industry: "Tech",
    estimated_employee_count: "1000+",
    hq_location: "San Francisco, USA",
    one_line_description: "Collaborative design platform",
    likely_recruiting_email: "recruiting@figma.com",
  },
]

const INDUSTRIES = [
  "Tech",
  "Finance",
  "Healthcare",
  "E-commerce",
  "Marketing/Agency",
  "SaaS",
  "Consulting",
  "Education",
  "Real Estate",
  "Manufacturing",
  "Logistics",
  "Media",
  "Legal",
  "Non-profit",
  "Other",
]

const COMPANY_SIZES = ["1-10", "11-50", "51-200", "201-1000", "1000+"]

const REMOTE_POLICIES = ["Remote-first", "Hybrid", "On-site", "Any"]

const FUNDING_STAGES = [
  "Bootstrapped",
  "Seed",
  "Series A",
  "Series B+",
  "Public",
  "Any",
]

const PIPELINE_STATUSES = ["Saved", "Contacted", "Responded", "Rejected"]

export function CompanyDiscovery() {
  const router = useRouter()

  // Filter state
  const [industry, setIndustry] = useState<string | null>(null)
  const [companySize, setCompanySize] = useState<string | null>(null)
  const [location, setLocation] = useState("")
  const [remotePolicy, setRemotePolicy] = useState<string | null>(null)
  const [techStackInput, setTechStackInput] = useState("")
  const [techStack, setTechStack] = useState<string[]>([])
  const [fundingStage, setFundingStage] = useState<string | null>(null)

  // Results state
  const [isLoading, setIsLoading] = useState(false)
  const [discoveredCompanies, setDiscoveredCompanies] = useState<Company[]>([])
  const [pipeline, setPipeline] = useState<PipelineCompany[]>([])

  const handleTechStackKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Enter" && techStackInput.trim()) {
        e.preventDefault()
        const tag = techStackInput.trim()
        if (!techStack.includes(tag)) {
          setTechStack((prev) => [...prev, tag])
        }
        setTechStackInput("")
      }
    },
    [techStackInput, techStack]
  )

  const removeTechTag = useCallback((tag: string) => {
    setTechStack((prev) => prev.filter((t) => t !== tag))
  }, [])

  const handleDiscover = useCallback(() => {
    setIsLoading(true)
    // In production: POST /api/ai/discover-companies
    setTimeout(() => {
      setDiscoveredCompanies(MOCK_COMPANIES)
      setIsLoading(false)
    }, 1500)
  }, [])

  const handleResetFilters = useCallback(() => {
    setIndustry(null)
    setCompanySize(null)
    setLocation("")
    setRemotePolicy(null)
    setTechStackInput("")
    setTechStack([])
    setFundingStage(null)
    setDiscoveredCompanies([])
  }, [])

  const handleSaveToPipeline = useCallback(
    (company: Company) => {
      if (pipeline.some((c) => c.company_name === company.company_name)) return
      setPipeline((prev) => [...prev, { ...company, status: "Saved" }])
    },
    [pipeline]
  )

  const handleRemoveFromPipeline = useCallback((companyName: string) => {
    setPipeline((prev) =>
      prev.filter((c) => c.company_name !== companyName)
    )
  }, [])

  const handleStatusChange = useCallback(
    (companyName: string, status: string) => {
      setPipeline((prev) =>
        prev.map((c) =>
          c.company_name === companyName ? { ...c, status } : c
        )
      )
    },
    []
  )

  const handleDraftEmail = useCallback(
    (companyName: string) => {
      router.push(`/dashboard/compose?company=${encodeURIComponent(companyName)}`)
    },
    [router]
  )

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">
          Company Discovery
        </h1>
        <p className="text-sm text-muted-foreground">
          Find companies that match your job search criteria
        </p>
      </div>

      {/* Filter Panel */}
      <Card>
        <CardHeader>
          <CardTitle>Filters</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {/* Industry */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium">Industry</label>
              <Select value={industry} onValueChange={setIndustry}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select industry" />
                </SelectTrigger>
                <SelectContent>
                  {INDUSTRIES.map((ind) => (
                    <SelectItem key={ind} value={ind}>
                      {ind}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Company Size */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium">Company Size</label>
              <Select value={companySize} onValueChange={setCompanySize}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select size" />
                </SelectTrigger>
                <SelectContent>
                  {COMPANY_SIZES.map((size) => (
                    <SelectItem key={size} value={size}>
                      {size}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Location */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium">Location</label>
              <Input
                placeholder="e.g., Germany, Tokyo, Remote USA"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </div>

            {/* Remote Policy */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium">Remote Policy</label>
              <Select value={remotePolicy} onValueChange={setRemotePolicy}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select policy" />
                </SelectTrigger>
                <SelectContent>
                  {REMOTE_POLICIES.map((policy) => (
                    <SelectItem key={policy} value={policy}>
                      {policy}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Tech Stack */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium">Tech Stack</label>
              <Input
                placeholder="Type and press Enter"
                value={techStackInput}
                onChange={(e) => setTechStackInput(e.target.value)}
                onKeyDown={handleTechStackKeyDown}
              />
              {techStack.length > 0 && (
                <div className="flex flex-wrap gap-1">
                  {techStack.map((tag) => (
                    <Badge key={tag} variant="secondary">
                      {tag}
                      <button
                        type="button"
                        onClick={() => removeTechTag(tag)}
                        className="ml-1 inline-flex items-center"
                      >
                        <X className="size-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
              )}
            </div>

            {/* Funding Stage */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium">Funding Stage</label>
              <Select value={fundingStage} onValueChange={setFundingStage}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select stage" />
                </SelectTrigger>
                <SelectContent>
                  {FUNDING_STAGES.map((stage) => (
                    <SelectItem key={stage} value={stage}>
                      {stage}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="mt-4 flex gap-2">
            <Button onClick={handleDiscover} disabled={isLoading}>
              {isLoading ? (
                <Loader2 className="animate-spin" />
              ) : (
                <Search />
              )}
              Discover Companies
            </Button>
            <Button variant="ghost" onClick={handleResetFilters}>
              Reset Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Results Section */}
      <Tabs defaultValue="discover">
        <TabsList>
          <TabsTrigger value="discover">Discover</TabsTrigger>
          <TabsTrigger value="pipeline">
            My Pipeline ({pipeline.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="discover">
          {discoveredCompanies.length === 0 ? (
            <div className="rounded-xl bg-muted/50 p-12 text-center">
              <Search className="mx-auto size-10 text-muted-foreground" />
              <p className="mt-4 text-sm text-muted-foreground">
                Use the filters above to discover companies
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {discoveredCompanies.map((company) => (
                <Card key={company.company_name}>
                  <CardHeader>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-lg font-semibold">
                        {company.company_name}
                      </span>
                      <Badge variant="secondary">{company.industry}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {company.estimated_employee_count} employees &middot;{" "}
                      {company.hq_location}
                    </p>
                  </CardHeader>
                  <CardContent className="flex flex-col gap-2">
                    <p className="text-sm">{company.one_line_description}</p>
                    <p className="font-mono text-sm text-muted-foreground">
                      {company.likely_recruiting_email}
                    </p>
                    <a
                      href={company.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm text-primary hover:underline"
                    >
                      {company.website}
                      <ExternalLink className="size-3" />
                    </a>
                    <div className="mt-2 flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() =>
                          handleDraftEmail(company.company_name)
                        }
                      >
                        Draft Email
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleSaveToPipeline(company)}
                      >
                        Save to Pipeline
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="pipeline">
          {pipeline.length === 0 ? (
            <div className="rounded-xl bg-muted/50 p-12 text-center">
              <p className="text-sm text-muted-foreground">
                No companies saved to your pipeline yet. Discover companies and
                save them here.
              </p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Company Name</TableHead>
                  <TableHead>Industry</TableHead>
                  <TableHead>Size</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pipeline.map((company) => (
                  <TableRow key={company.company_name}>
                    <TableCell className="font-medium">
                      {company.company_name}
                    </TableCell>
                    <TableCell>{company.industry}</TableCell>
                    <TableCell>{company.estimated_employee_count}</TableCell>
                    <TableCell>{company.hq_location}</TableCell>
                    <TableCell className="font-mono text-sm">
                      {company.likely_recruiting_email}
                    </TableCell>
                    <TableCell>
                      <Select
                        value={company.status}
                        onValueChange={(value) =>
                          handleStatusChange(company.company_name, value as string)
                        }
                      >
                        <SelectTrigger size="sm" className="w-[130px]">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {PIPELINE_STATUSES.map((status) => (
                            <SelectItem key={status} value={status}>
                              {status}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </TableCell>
                    <TableCell>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() =>
                          handleRemoveFromPipeline(company.company_name)
                        }
                      >
                        Remove
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
