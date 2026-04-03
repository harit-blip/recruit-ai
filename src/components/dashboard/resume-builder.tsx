"use client"

import { useState, useRef, type KeyboardEvent } from "react"
import {
  Sparkles,
  Trash2,
  Plus,
  Download,
  Upload,
  Loader2,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

// ── Types ──────────────────────────────────────────────────────────

interface WorkExperience {
  id: string
  company: string
  role: string
  startDate: string
  endDate: string
  currentlyWorking: boolean
  bullets: string
}

interface Education {
  id: string
  institution: string
  degree: string
  fieldOfStudy: string
  year: string
}

interface ResumeData {
  name: string
  email: string
  phone: string
  linkedin: string
  location: string
  portfolio: string
  language: string
  summary: string
  experience: WorkExperience[]
  education: Education[]
  skills: string[]
}

// ── Constants ──────────────────────────────────────────────────────

const LANGUAGES = [
  "English",
  "Spanish",
  "French",
  "German",
  "Portuguese",
  "Italian",
  "Dutch",
  "Russian",
  "Chinese (Simplified)",
  "Chinese (Traditional)",
  "Japanese",
  "Korean",
  "Arabic",
  "Hindi",
  "Bengali",
  "Turkish",
  "Vietnamese",
  "Thai",
  "Polish",
  "Swedish",
  "Norwegian",
  "Danish",
  "Finnish",
]

const SUGGESTED_SKILLS = [
  "JavaScript",
  "TypeScript",
  "React",
  "Node.js",
  "Python",
  "SQL",
  "AWS",
  "Docker",
]

const MOCK_SUGGESTIONS = [
  "Add more quantifiable metrics to your experience section",
  "Include specific technologies used in each role for better ATS matching",
  "Expand your professional summary to highlight leadership experience",
  "Add relevant certifications or training to strengthen your profile",
  "Use more action verbs at the start of your bullet points",
]

const TOTAL_STEPS = 6

function createEmptyExperience(): WorkExperience {
  return {
    id: crypto.randomUUID(),
    company: "",
    role: "",
    startDate: "",
    endDate: "",
    currentlyWorking: false,
    bullets: "",
  }
}

function createEmptyEducation(): Education {
  return {
    id: crypto.randomUUID(),
    institution: "",
    degree: "",
    fieldOfStudy: "",
    year: "",
  }
}

// ── Component ──────────────────────────────────────────────────────

export function ResumeBuilder() {
  const [currentStep, setCurrentStep] = useState(1)
  const [skillInput, setSkillInput] = useState("")
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [resume, setResume] = useState<ResumeData>({
    name: "",
    email: "",
    phone: "",
    linkedin: "",
    location: "",
    portfolio: "",
    language: "",
    summary: "",
    experience: [createEmptyExperience()],
    education: [createEmptyEducation()],
    skills: [],
  })

  // Upload & Tailor state
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [jobDescription, setJobDescription] = useState("")
  const [isTailoring, setIsTailoring] = useState(false)
  const [tailorResults, setTailorResults] = useState(false)

  // ── Helpers ────────────────────────────────────────────────────

  function updateResume<K extends keyof ResumeData>(
    key: K,
    value: ResumeData[K]
  ) {
    setResume((prev) => ({ ...prev, [key]: value }))
  }

  function updateExperience(id: string, updates: Partial<WorkExperience>) {
    setResume((prev) => ({
      ...prev,
      experience: prev.experience.map((exp) =>
        exp.id === id ? { ...exp, ...updates } : exp
      ),
    }))
  }

  function updateEducation(id: string, updates: Partial<Education>) {
    setResume((prev) => ({
      ...prev,
      education: prev.education.map((edu) =>
        edu.id === id ? { ...edu, ...updates } : edu
      ),
    }))
  }

  function addSkill(skill: string) {
    const trimmed = skill.trim()
    if (trimmed && !resume.skills.includes(trimmed)) {
      updateResume("skills", [...resume.skills, trimmed])
    }
    setSkillInput("")
  }

  function removeSkill(skill: string) {
    updateResume(
      "skills",
      resume.skills.filter((s) => s !== skill)
    )
  }

  function handleSkillKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      e.preventDefault()
      addSkill(skillInput)
    }
  }

  function validateStep(step: number): boolean {
    switch (step) {
      case 1:
        if (!resume.name.trim() || !resume.email.trim()) {
          toast.error("Please fill in at least your name and email.")
          return false
        }
        return true
      case 2:
        if (!resume.summary.trim()) {
          toast.error("Please write or generate a professional summary.")
          return false
        }
        return true
      case 3: {
        const hasValid = resume.experience.some(
          (exp) => exp.company.trim() && exp.role.trim()
        )
        if (!hasValid) {
          toast.error(
            "Please add at least one work experience with company and role."
          )
          return false
        }
        return true
      }
      case 4: {
        const hasValid = resume.education.some(
          (edu) => edu.institution.trim() && edu.degree.trim()
        )
        if (!hasValid) {
          toast.error(
            "Please add at least one education entry with institution and degree."
          )
          return false
        }
        return true
      }
      case 5:
        if (resume.skills.length === 0) {
          toast.error("Please add at least one skill.")
          return false
        }
        return true
      default:
        return true
    }
  }

  function handleNext() {
    if (validateStep(currentStep)) {
      setCurrentStep((s) => Math.min(s + 1, TOTAL_STEPS))
    }
  }

  function handlePrevious() {
    setCurrentStep((s) => Math.max(s - 1, 1))
  }

  function handleGenerateSummary() {
    updateResume(
      "summary",
      "Results-driven Full Stack Developer with 5+ years of experience building scalable web applications. Proficient in React, Node.js, and cloud infrastructure. Passionate about creating user-centric solutions that drive business growth and improve operational efficiency."
    )
    toast.success("Summary generated!")
  }

  function handleEnhanceBullets(id: string) {
    updateExperience(id, {
      bullets:
        "- Led development of a microservices architecture serving 1M+ daily active users, reducing latency by 40%\n- Increased test coverage from 45% to 92%, resulting in 60% fewer production incidents\n- Mentored a team of 4 junior developers, accelerating their onboarding by 3 weeks",
    })
    toast.success("Bullet points enhanced!")
  }

  function handleTailorResume() {
    setIsTailoring(true)
    setTimeout(() => {
      setIsTailoring(false)
      setTailorResults(true)
      toast.success("Resume tailored successfully!")
    }, 2000)
  }

  function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (file) {
      setUploadedFile(file)
      toast.success(`Uploaded: ${file.name}`)
    }
  }

  // ── Step Renderers ─────────────────────────────────────────────

  function renderStep1() {
    return (
      <div className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <Input
              id="name"
              placeholder="John Doe"
              value={resume.name}
              onChange={(e) => updateResume("name", e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="john@example.com"
              value={resume.email}
              onChange={(e) => updateResume("email", e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone">Phone</Label>
            <Input
              id="phone"
              placeholder="+1 (555) 123-4567"
              value={resume.phone}
              onChange={(e) => updateResume("phone", e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="linkedin">LinkedIn URL</Label>
            <Input
              id="linkedin"
              placeholder="https://linkedin.com/in/johndoe"
              value={resume.linkedin}
              onChange={(e) => updateResume("linkedin", e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="location">Location</Label>
            <Input
              id="location"
              placeholder="San Francisco, CA"
              value={resume.location}
              onChange={(e) => updateResume("location", e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="portfolio">Portfolio URL (optional)</Label>
            <Input
              id="portfolio"
              placeholder="https://johndoe.dev"
              value={resume.portfolio}
              onChange={(e) => updateResume("portfolio", e.target.value)}
            />
          </div>
        </div>
        <div className="space-y-2">
          <Label>Language</Label>
          <Select
            value={resume.language}
            onValueChange={(val) => updateResume("language", val ?? "")}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select language" />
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
    )
  }

  function renderStep2() {
    return (
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="summary">Professional Summary</Label>
          <Textarea
            id="summary"
            rows={4}
            placeholder="Write a brief professional summary highlighting your key strengths and career objectives..."
            value={resume.summary}
            onChange={(e) => updateResume("summary", e.target.value)}
          />
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleGenerateSummary}
        >
          <Sparkles className="size-4" />
          AI Generate Summary
        </Button>
      </div>
    )
  }

  function renderStep3() {
    return (
      <div className="space-y-4">
        {resume.experience.map((exp) => (
          <Card key={exp.id}>
            <CardContent className="space-y-4 pt-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label>Company</Label>
                  <Input
                    placeholder="Acme Inc."
                    value={exp.company}
                    onChange={(e) =>
                      updateExperience(exp.id, { company: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label>Role</Label>
                  <Input
                    placeholder="Senior Software Engineer"
                    value={exp.role}
                    onChange={(e) =>
                      updateExperience(exp.id, { role: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label>Start Date</Label>
                  <Input
                    placeholder="MM/YYYY"
                    value={exp.startDate}
                    onChange={(e) =>
                      updateExperience(exp.id, { startDate: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label>End Date</Label>
                  <Input
                    placeholder="MM/YYYY"
                    disabled={exp.currentlyWorking}
                    value={exp.currentlyWorking ? "" : exp.endDate}
                    onChange={(e) =>
                      updateExperience(exp.id, { endDate: e.target.value })
                    }
                  />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Checkbox
                  checked={exp.currentlyWorking}
                  onCheckedChange={(checked) =>
                    updateExperience(exp.id, {
                      currentlyWorking: checked === true,
                      endDate: checked === true ? "" : exp.endDate,
                    })
                  }
                />
                <Label>I currently work here</Label>
              </div>
              <div className="space-y-2">
                <Label>Bullet Points</Label>
                <Textarea
                  placeholder={"- Led development of...\n- Increased performance by..."}
                  rows={4}
                  value={exp.bullets}
                  onChange={(e) =>
                    updateExperience(exp.id, { bullets: e.target.value })
                  }
                />
              </div>
              <div className="flex gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleEnhanceBullets(exp.id)}
                >
                  <Sparkles className="size-4" />
                  AI Enhance
                </Button>
                {resume.experience.length > 1 && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() =>
                      updateResume(
                        "experience",
                        resume.experience.filter((e) => e.id !== exp.id)
                      )
                    }
                  >
                    <Trash2 className="size-4" />
                    Remove
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
        <Button
          variant="outline"
          onClick={() =>
            updateResume("experience", [
              ...resume.experience,
              createEmptyExperience(),
            ])
          }
        >
          <Plus className="size-4" />
          Add Experience
        </Button>
      </div>
    )
  }

  function renderStep4() {
    return (
      <div className="space-y-4">
        {resume.education.map((edu) => (
          <Card key={edu.id}>
            <CardContent className="space-y-4 pt-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label>Institution</Label>
                  <Input
                    placeholder="University of California, Berkeley"
                    value={edu.institution}
                    onChange={(e) =>
                      updateEducation(edu.id, { institution: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label>Degree</Label>
                  <Input
                    placeholder="Bachelor of Science"
                    value={edu.degree}
                    onChange={(e) =>
                      updateEducation(edu.id, { degree: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label>Field of Study</Label>
                  <Input
                    placeholder="Computer Science"
                    value={edu.fieldOfStudy}
                    onChange={(e) =>
                      updateEducation(edu.id, { fieldOfStudy: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label>Year</Label>
                  <Input
                    placeholder="2020"
                    value={edu.year}
                    onChange={(e) =>
                      updateEducation(edu.id, { year: e.target.value })
                    }
                  />
                </div>
              </div>
              {resume.education.length > 1 && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() =>
                    updateResume(
                      "education",
                      resume.education.filter((e) => e.id !== edu.id)
                    )
                  }
                >
                  <Trash2 className="size-4" />
                  Remove
                </Button>
              )}
            </CardContent>
          </Card>
        ))}
        <Button
          variant="outline"
          onClick={() =>
            updateResume("education", [
              ...resume.education,
              createEmptyEducation(),
            ])
          }
        >
          <Plus className="size-4" />
          Add Education
        </Button>
      </div>
    )
  }

  function renderStep5() {
    return (
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="skill-input">Add Skills</Label>
          <Input
            id="skill-input"
            placeholder="Type a skill and press Enter"
            value={skillInput}
            onChange={(e) => setSkillInput(e.target.value)}
            onKeyDown={handleSkillKeyDown}
          />
        </div>
        {resume.skills.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {resume.skills.map((skill) => (
              <Badge key={skill} variant="secondary">
                {skill}
                <button
                  onClick={() => removeSkill(skill)}
                  className="ml-1 rounded-full p-0.5 hover:bg-muted-foreground/20"
                >
                  <X className="size-3" />
                </button>
              </Badge>
            ))}
          </div>
        )}
        <div className="space-y-2">
          <p className="text-sm text-muted-foreground">Suggested skills:</p>
          <div className="flex flex-wrap gap-2">
            {SUGGESTED_SKILLS.filter(
              (s) => !resume.skills.includes(s)
            ).map((skill) => (
              <Badge
                key={skill}
                variant="outline"
                className="cursor-pointer"
                onClick={() => addSkill(skill)}
              >
                {skill}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    )
  }

  function renderResumePreview() {
    return (
      <Card>
        <CardContent className="space-y-4 p-6">
          <div className="text-center">
            <h2 className="text-2xl font-bold">
              {resume.name || "Your Name"}
            </h2>
            <p className="text-sm text-muted-foreground">
              {[resume.email, resume.phone, resume.location, resume.linkedin]
                .filter(Boolean)
                .join(" | ") || "your@email.com | +1 (555) 000-0000"}
            </p>
          </div>

          <Separator />

          {resume.summary && (
            <div>
              <h3 className="mb-1 text-sm font-bold uppercase tracking-wide">
                Professional Summary
              </h3>
              <p className="text-sm text-muted-foreground">{resume.summary}</p>
            </div>
          )}

          {resume.experience.some((e) => e.company || e.role) && (
            <div>
              <h3 className="mb-2 text-sm font-bold uppercase tracking-wide">
                Experience
              </h3>
              <div className="space-y-3">
                {resume.experience
                  .filter((e) => e.company || e.role)
                  .map((exp) => (
                    <div key={exp.id}>
                      <div className="flex items-baseline justify-between">
                        <p className="font-semibold">
                          {exp.role}
                          {exp.company ? ` at ${exp.company}` : ""}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {exp.startDate}
                          {exp.startDate &&
                            ` - ${exp.currentlyWorking ? "Present" : exp.endDate}`}
                        </p>
                      </div>
                      {exp.bullets && (
                        <ul className="mt-1 space-y-0.5 text-sm text-muted-foreground">
                          {exp.bullets
                            .split("\n")
                            .filter((b) => b.trim())
                            .map((bullet, i) => (
                              <li key={i}>
                                {bullet.startsWith("-")
                                  ? bullet
                                  : `- ${bullet}`}
                              </li>
                            ))}
                        </ul>
                      )}
                    </div>
                  ))}
              </div>
            </div>
          )}

          {resume.education.some((e) => e.institution || e.degree) && (
            <div>
              <h3 className="mb-2 text-sm font-bold uppercase tracking-wide">
                Education
              </h3>
              <div className="space-y-2">
                {resume.education
                  .filter((e) => e.institution || e.degree)
                  .map((edu) => (
                    <div key={edu.id}>
                      <p className="font-semibold">
                        {edu.degree}
                        {edu.fieldOfStudy ? ` in ${edu.fieldOfStudy}` : ""}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {edu.institution}
                        {edu.year ? ` | ${edu.year}` : ""}
                      </p>
                    </div>
                  ))}
              </div>
            </div>
          )}

          {resume.skills.length > 0 && (
            <div>
              <h3 className="mb-2 text-sm font-bold uppercase tracking-wide">
                Skills
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {resume.skills.map((skill) => (
                  <Badge key={skill} variant="secondary">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    )
  }

  function renderStep6() {
    return (
      <div className="space-y-4">
        {renderResumePreview()}
        <div className="flex gap-3">
          <Button onClick={() => toast.info("PDF export coming soon!")}>
            <Download className="size-4" />
            Export as PDF
          </Button>
          <Button
            variant="outline"
            onClick={() => toast.success("Resume saved!")}
          >
            Save Resume
          </Button>
        </div>
      </div>
    )
  }

  const stepTitles: Record<number, string> = {
    1: "Personal Info",
    2: "Professional Summary",
    3: "Work Experience",
    4: "Education",
    5: "Skills",
    6: "Preview & Export",
  }

  // ── Upload & Tailor Tab ────────────────────────────────────────

  function renderUploadTailor() {
    return (
      <div className="space-y-6">
        {/* Upload zone */}
        <div
          className="cursor-pointer rounded-xl border-2 border-dashed p-8 text-center transition-colors hover:border-primary/50"
          onClick={() => fileInputRef.current?.click()}
        >
          <Upload className="mx-auto mb-3 size-10 text-muted-foreground" />
          <p className="font-medium">
            {uploadedFile
              ? uploadedFile.name
              : "Drag and drop your resume or click to browse"}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Supports PDF and DOCX
          </p>
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.docx"
            className="hidden"
            onChange={handleFileUpload}
          />
        </div>

        {/* Job Description */}
        <div className="space-y-2">
          <Label htmlFor="job-description">Paste the job description here</Label>
          <Textarea
            id="job-description"
            rows={6}
            placeholder="Paste the full job description to tailor your resume for this specific role..."
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
          />
        </div>

        {/* Tailor Button */}
        <Button
          onClick={handleTailorResume}
          disabled={isTailoring || !uploadedFile || !jobDescription.trim()}
        >
          {isTailoring ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <Sparkles className="size-4" />
          )}
          {isTailoring ? "Tailoring..." : "Tailor My Resume"}
        </Button>

        {/* Results */}
        {tailorResults && (
          <div className="space-y-4">
            <Separator />

            <div className="flex items-center gap-3">
              <Badge className="bg-primary/10 text-primary text-sm px-3 py-1">
                ATS Score: 85/100
              </Badge>
            </div>

            {/* Tailored preview */}
            <Card>
              <CardHeader>
                <CardTitle>Tailored Resume Preview</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <h2 className="text-2xl font-bold">Alex Johnson</h2>
                  <p className="text-sm text-muted-foreground">
                    alex@email.com | +1 (555) 987-6543 | San Francisco, CA
                  </p>
                </div>

                <Separator />

                <div>
                  <h3 className="mb-1 text-sm font-bold uppercase tracking-wide">
                    Professional Summary
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Results-driven Full Stack Developer with 5+ years of
                    experience building scalable web applications. Expert in
                    React, Node.js, and cloud-native architectures with a
                    proven track record of delivering high-impact solutions.
                  </p>
                </div>

                <div>
                  <h3 className="mb-2 text-sm font-bold uppercase tracking-wide">
                    Experience
                  </h3>
                  <div>
                    <div className="flex items-baseline justify-between">
                      <p className="font-semibold">
                        Senior Software Engineer at TechCorp
                      </p>
                      <p className="text-xs text-muted-foreground">
                        03/2021 - Present
                      </p>
                    </div>
                    <ul className="mt-1 space-y-0.5 text-sm text-muted-foreground">
                      <li>
                        - Led development of a microservices architecture
                        serving 1M+ daily active users
                      </li>
                      <li>
                        - Increased test coverage from 45% to 92%, reducing
                        production incidents by 60%
                      </li>
                      <li>
                        - Mentored 4 junior developers, accelerating onboarding
                        by 3 weeks
                      </li>
                    </ul>
                  </div>
                </div>

                <div>
                  <h3 className="mb-2 text-sm font-bold uppercase tracking-wide">
                    Skills
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      "React",
                      "Node.js",
                      "TypeScript",
                      "AWS",
                      "Docker",
                      "PostgreSQL",
                    ].map((skill) => (
                      <Badge key={skill} variant="secondary">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* AI Suggestions */}
            <Accordion>
              <AccordionItem value="suggestions">
                <AccordionTrigger>AI Suggestions</AccordionTrigger>
                <AccordionContent>
                  <ul className="space-y-2">
                    {MOCK_SUGGESTIONS.map((suggestion, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-sm text-muted-foreground"
                      >
                        <Sparkles className="mt-0.5 size-3.5 shrink-0 text-primary" />
                        {suggestion}
                      </li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
            </Accordion>

            {/* Action buttons */}
            <div className="flex gap-3">
              <Button
                onClick={() =>
                  toast.info("PDF export coming soon!")
                }
              >
                <Download className="size-4" />
                Download Tailored Resume
              </Button>
              <Button
                variant="outline"
                onClick={() => toast.success("Resume saved!")}
              >
                Save to My Resumes
              </Button>
            </div>
          </div>
        )}
      </div>
    )
  }

  // ── Main Render ────────────────────────────────────────────────

  return (
    <div className="mx-auto max-w-3xl space-y-6 p-4 md:p-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          AI Resume Builder
        </h1>
        <p className="text-muted-foreground">
          Create a professional resume or tailor your existing one for any job.
        </p>
      </div>

      <Tabs defaultValue="build">
        <TabsList>
          <TabsTrigger value="build">Build from Scratch</TabsTrigger>
          <TabsTrigger value="upload">Upload &amp; Tailor</TabsTrigger>
        </TabsList>

        <TabsContent value="build">
          <div className="space-y-6">
            {/* Step indicator */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium">
                  Step {currentStep} of {TOTAL_STEPS}:{" "}
                  {stepTitles[currentStep]}
                </span>
                <span className="text-muted-foreground">
                  {Math.round((currentStep / TOTAL_STEPS) * 100)}%
                </span>
              </div>
              <Progress value={(currentStep / TOTAL_STEPS) * 100} />
            </div>

            {/* Step content */}
            <Card>
              <CardHeader>
                <CardTitle>{stepTitles[currentStep]}</CardTitle>
              </CardHeader>
              <CardContent>
                {currentStep === 1 && renderStep1()}
                {currentStep === 2 && renderStep2()}
                {currentStep === 3 && renderStep3()}
                {currentStep === 4 && renderStep4()}
                {currentStep === 5 && renderStep5()}
                {currentStep === 6 && renderStep6()}
              </CardContent>
            </Card>

            {/* Navigation */}
            <div className="flex justify-between">
              <Button
                variant="outline"
                onClick={handlePrevious}
                disabled={currentStep === 1}
              >
                <ChevronLeft className="size-4" />
                Previous
              </Button>
              {currentStep < TOTAL_STEPS && (
                <Button onClick={handleNext}>
                  Next
                  <ChevronRight className="size-4" />
                </Button>
              )}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="upload">{renderUploadTailor()}</TabsContent>
      </Tabs>
    </div>
  )
}
