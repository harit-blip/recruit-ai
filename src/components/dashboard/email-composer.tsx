"use client"

import * as React from "react"
import { useSearchParams } from "next/navigation"
import {
  Copy,
  Loader2,
  Mail,
  RefreshCw,
  Send,
  Sparkles,
  X,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface GeneratedEmail {
  id: string
  company: string
  to: string
  subject: string
  body: string
}

// ---------------------------------------------------------------------------
// Mock email generator
// ---------------------------------------------------------------------------

function generateMockEmails(
  companies: string[],
  name: string,
  role: string,
  skills: string[],
  targetRole: string
): GeneratedEmail[] {
  const emailData: Record<
    string,
    { to: string; blurb: string }
  > = {
    Stripe: {
      to: "careers@stripe.com",
      blurb:
        "I've been following Stripe's journey in revolutionizing online payments, and I'm deeply impressed by your commitment to building financial infrastructure for the internet. Your recent work on Stripe Connect and the developer experience you've created resonates strongly with my own passion for building elegant, scalable APIs.",
    },
    Vercel: {
      to: "careers@vercel.com",
      blurb:
        "I've been a long-time admirer of Vercel's mission to make the web faster and more accessible. Your work on Next.js and the edge computing platform has fundamentally changed how developers build and deploy web applications, and it aligns perfectly with my passion for performance and developer experience.",
    },
    Linear: {
      to: "jobs@linear.app",
      blurb:
        "I've been using Linear daily and I'm continually impressed by the speed and thoughtfulness of the product. Your commitment to building fast, beautifully crafted software resonates deeply with my own engineering philosophy, and I'd love to contribute to that mission.",
    },
    Notion: {
      to: "hiring@notion.so",
      blurb:
        "Notion has transformed how teams collaborate and organize their work, and I've been amazed by the product's versatility and polish. Your engineering blog posts about building a performant editor and real-time collaboration have been incredibly inspiring.",
    },
    Figma: {
      to: "careers@figma.com",
      blurb:
        "Figma has fundamentally changed the design industry by bringing real-time collaboration to the browser. Your engineering challenges around WebGL rendering and multiplayer editing are exactly the kind of complex, high-impact problems I thrive on solving.",
    },
  }

  return companies.map((company) => {
    const data = emailData[company] ?? {
      to: `careers@${company.toLowerCase().replace(/\s+/g, "")}.com`,
      blurb: `I've been following ${company}'s innovative work in the industry, and I'm truly impressed by your team's commitment to excellence. Your products and engineering culture align perfectly with my professional goals and values.`,
    }

    const skillsList = skills.join(", ")

    return {
      id: `${company}-${Date.now()}`,
      company,
      to: data.to,
      subject: `Experienced ${role} Interested in Joining ${company}`,
      body: `Dear ${company} Recruiting Team,\n\n${data.blurb}\n\nAs a ${role} with 5 years of experience specializing in ${skillsList}, I've built production systems and developer tools that mirror the kind of work your team excels at. I'm particularly drawn to your engineering culture and the impact your products have on millions of users worldwide.\n\nI'd love the opportunity to discuss how my experience could contribute to ${company}'s mission. Would you be open to a brief conversation this week?\n\nBest regards,\n${name}`,
    }
  })
}

// ---------------------------------------------------------------------------
// Languages
// ---------------------------------------------------------------------------

const LANGUAGES = [
  "English",
  "Spanish",
  "French",
  "German",
  "Portuguese",
  "Japanese",
  "Korean",
  "Thai",
  "Hindi",
  "Arabic",
  "Chinese Simplified",
  "Chinese Traditional",
  "Dutch",
  "Italian",
  "Swedish",
  "Polish",
  "Turkish",
  "Vietnamese",
  "Indonesian",
  "Malay",
] as const

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export function EmailComposer() {
  const searchParams = useSearchParams()
  const companyParam = searchParams.get("company")

  // -- Target companies state --
  const [companies, setCompanies] = React.useState<string[]>(() =>
    companyParam ? [companyParam] : []
  )
  const [companyInput, setCompanyInput] = React.useState("")

  // -- Your info state --
  const [name, setName] = React.useState("Alex Johnson")
  const [currentRole, setCurrentRole] = React.useState("Full Stack Developer")
  const [skills, setSkills] = React.useState<string[]>([
    "React",
    "TypeScript",
    "Node.js",
  ])
  const [skillInput, setSkillInput] = React.useState("")
  const [targetRole, setTargetRole] = React.useState(
    "Senior Frontend Engineer"
  )
  const [pitch, setPitch] = React.useState(
    "Passionate developer with 5 years of experience building scalable web applications..."
  )

  // -- Email settings state --
  const [tone, setTone] = React.useState("Professional")
  const [length, setLength] = React.useState("Medium")
  const [language, setLanguage] = React.useState("English")

  // -- Generation state --
  const [isGenerating, setIsGenerating] = React.useState(false)
  const [emails, setEmails] = React.useState<GeneratedEmail[]>([])

  // -- Handlers --

  function addCompany() {
    const trimmed = companyInput.trim()
    if (trimmed && !companies.includes(trimmed)) {
      setCompanies((prev) => [...prev, trimmed])
      setCompanyInput("")
    }
  }

  function removeCompany(company: string) {
    setCompanies((prev) => prev.filter((c) => c !== company))
  }

  function addSkill() {
    const trimmed = skillInput.trim()
    if (trimmed && !skills.includes(trimmed)) {
      setSkills((prev) => [...prev, trimmed])
      setSkillInput("")
    }
  }

  function removeSkill(skill: string) {
    setSkills((prev) => prev.filter((s) => s !== skill))
  }

  function handleGenerate() {
    if (companies.length === 0) return
    setIsGenerating(true)
    setTimeout(() => {
      const generated = generateMockEmails(
        companies,
        name,
        currentRole,
        skills,
        targetRole
      )
      setEmails(generated)
      setIsGenerating(false)
    }, 2000)
  }

  function updateEmail(id: string, field: "subject" | "body", value: string) {
    setEmails((prev) =>
      prev.map((e) => (e.id === id ? { ...e, [field]: value } : e))
    )
  }

  function regenerateEmail(id: string) {
    const email = emails.find((e) => e.id === id)
    if (!email) return
    const regenerated = generateMockEmails(
      [email.company],
      name,
      currentRole,
      skills,
      targetRole
    )
    if (regenerated[0]) {
      setEmails((prev) =>
        prev.map((e) => (e.id === id ? { ...regenerated[0], id } : e))
      )
    }
  }

  function copyEmail(id: string) {
    const email = emails.find((e) => e.id === id)
    if (email) {
      navigator.clipboard.writeText(
        `Subject: ${email.subject}\n\n${email.body}`
      )
    }
  }

  // -- Configuration panel content --
  const configPanel = (
    <Card className="h-full overflow-auto">
      <CardContent className="space-y-6">
        {/* Target Companies */}
        <div className="space-y-2">
          <Label>Target Companies</Label>
          <div className="flex flex-wrap gap-1.5">
            {companies.map((company) => (
              <Badge key={company} variant="secondary" className="gap-1">
                {company}
                <button
                  type="button"
                  onClick={() => removeCompany(company)}
                  className="ml-0.5 rounded-full p-0.5 hover:bg-muted-foreground/20"
                >
                  <X className="size-3" />
                  <span className="sr-only">Remove {company}</span>
                </button>
              </Badge>
            ))}
          </div>
          <div className="flex gap-2">
            <Input
              placeholder="Add a company..."
              value={companyInput}
              onChange={(e) => setCompanyInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault()
                  addCompany()
                }
              }}
            />
            <Button variant="outline" onClick={addCompany}>
              Add
            </Button>
          </div>
        </div>

        {/* Your Info */}
        <div className="space-y-3">
          <Label className="text-base font-semibold">Your Info</Label>

          <div className="space-y-1.5">
            <Label htmlFor="name">Your Name</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="currentRole">Current Role</Label>
            <Input
              id="currentRole"
              value={currentRole}
              onChange={(e) => setCurrentRole(e.target.value)}
            />
          </div>

          <div className="space-y-1.5">
            <Label>Key Skills</Label>
            <div className="flex flex-wrap gap-1.5">
              {skills.map((skill) => (
                <Badge key={skill} variant="secondary" className="gap-1">
                  {skill}
                  <button
                    type="button"
                    onClick={() => removeSkill(skill)}
                    className="ml-0.5 rounded-full p-0.5 hover:bg-muted-foreground/20"
                  >
                    <X className="size-3" />
                    <span className="sr-only">Remove {skill}</span>
                  </button>
                </Badge>
              ))}
            </div>
            <Input
              placeholder="Type a skill and press Enter..."
              value={skillInput}
              onChange={(e) => setSkillInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault()
                  addSkill()
                }
              }}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="targetRole">Target Role</Label>
            <Input
              id="targetRole"
              value={targetRole}
              onChange={(e) => setTargetRole(e.target.value)}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="pitch">Elevator Pitch</Label>
            <Textarea
              id="pitch"
              rows={3}
              value={pitch}
              onChange={(e) => setPitch(e.target.value)}
            />
          </div>
        </div>

        {/* Email Settings */}
        <div className="space-y-3">
          <Label className="text-base font-semibold">Email Settings</Label>

          <div className="space-y-1.5">
            <Label>Tone</Label>
            <Select value={tone} onValueChange={(v) => { if (v) setTone(v) }}>
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Professional">Professional</SelectItem>
                <SelectItem value="Friendly">Friendly</SelectItem>
                <SelectItem value="Bold">Bold</SelectItem>
                <SelectItem value="Casual">Casual</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Length</Label>
            <RadioGroup value={length} onValueChange={setLength}>
              <div className="flex items-center gap-2">
                <RadioGroupItem value="Short" />
                <Label className="font-normal">Short (3-4 sentences)</Label>
              </div>
              <div className="flex items-center gap-2">
                <RadioGroupItem value="Medium" />
                <Label className="font-normal">Medium (1 paragraph)</Label>
              </div>
              <div className="flex items-center gap-2">
                <RadioGroupItem value="Long" />
                <Label className="font-normal">Long (2-3 paragraphs)</Label>
              </div>
            </RadioGroup>
          </div>

          <div className="space-y-1.5">
            <Label>Language</Label>
            <Select value={language} onValueChange={(v) => { if (v) setLanguage(v) }}>
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {LANGUAGES.map((lang) => (
                  <SelectItem key={lang} value={lang}>
                    {lang}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Generate Button */}
        <Button
          className="w-full"
          onClick={handleGenerate}
          disabled={isGenerating || companies.length === 0}
        >
          {isGenerating ? (
            <>
              <Loader2 className="animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Sparkles />
              Generate Emails
            </>
          )}
        </Button>
        <p className="text-center text-sm text-muted-foreground">
          3/200 emails used this month
        </p>
      </CardContent>
    </Card>
  )

  // -- Preview panel content --
  const previewPanel = (
    <div className="h-full">
      {emails.length === 0 ? (
        <div className="flex h-full items-center justify-center">
          <div className="rounded-xl bg-muted/50 p-12 text-center">
            <Mail className="mx-auto mb-4 size-12 text-muted-foreground" />
            <p className="text-lg font-medium">No emails yet</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Select companies and click Generate to create personalised emails
            </p>
          </div>
        </div>
      ) : (
        <ScrollArea className="h-full">
          <div className="space-y-4 p-1">
            {emails.map((email) => (
              <Card key={email.id}>
                <CardHeader>
                  <CardTitle>{email.company}</CardTitle>
                  <p className="text-sm text-muted-foreground">{email.to}</p>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="space-y-1.5">
                    <Label>Subject</Label>
                    <Input
                      value={email.subject}
                      onChange={(e) =>
                        updateEmail(email.id, "subject", e.target.value)
                      }
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Body</Label>
                    <Textarea
                      className="min-h-[200px]"
                      value={email.body}
                      onChange={(e) =>
                        updateEmail(email.id, "body", e.target.value)
                      }
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => regenerateEmail(email.id)}
                    >
                      <RefreshCw />
                      Regenerate
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyEmail(email.id)}
                    >
                      <Copy />
                      Copy
                    </Button>
                    <Button size="sm" className="ml-auto">
                      <Send />
                      Add to Queue
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </ScrollArea>
      )}
    </div>
  )

  return (
    <div className="h-[calc(100vh-5rem)]">
      {/* Desktop: resizable split layout */}
      <div className="hidden h-full md:block">
        <ResizablePanelGroup orientation="horizontal">
          <ResizablePanel defaultSize={40} minSize={30}>
            {configPanel}
          </ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel defaultSize={60} minSize={30}>
            {previewPanel}
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>

      {/* Mobile: stacked layout */}
      <div className="flex flex-col gap-4 md:hidden">
        {configPanel}
        {previewPanel}
      </div>
    </div>
  )
}
