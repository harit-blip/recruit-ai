"use client"

import { useState, useCallback } from "react"
import {
  Send,
  Clock,
  MoreHorizontal,
  Eye,
  Pencil,
  Trash2,
  CalendarClock,
  Loader2,
} from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

type EmailStatus = "draft" | "scheduled" | "sent" | "failed"

interface Email {
  id: string
  company_name: string
  to_email: string
  subject: string
  body: string
  status: EmailStatus
  created_at: Date
  sent_at: Date | null
  scheduled_at: Date | null
}

// ---------------------------------------------------------------------------
// Initial mock data
// ---------------------------------------------------------------------------

function createMockEmails(): Email[] {
  return [
    {
      id: "1",
      company_name: "Stripe",
      to_email: "careers@stripe.com",
      subject:
        "Experienced Full Stack Developer Interested in Joining Stripe",
      body: "Dear Stripe Recruiting Team,\n\nI am an experienced full stack developer with over 6 years of experience building scalable web applications. I have been a long-time admirer of Stripe's developer-first approach and would love to contribute to your mission of increasing the GDP of the internet.\n\nI have extensive experience with TypeScript, React, Node.js, and cloud infrastructure. I would welcome the opportunity to discuss how my skills could benefit Stripe.\n\nBest regards",
      status: "sent",
      created_at: new Date(Date.now() - 2 * 60 * 60 * 1000),
      sent_at: new Date(Date.now() - 1 * 60 * 60 * 1000),
      scheduled_at: null,
    },
    {
      id: "2",
      company_name: "Vercel",
      to_email: "jobs@vercel.com",
      subject:
        "Frontend Engineer Ready to Build the Future of Web Development",
      body: "Dear Vercel Team,\n\nAs a passionate frontend engineer with deep expertise in Next.js and React, I am excited about the possibility of joining Vercel. I have been using your platform extensively and have contributed to several open-source projects in the ecosystem.\n\nI would love to help push the boundaries of web development tooling.\n\nBest regards",
      status: "draft",
      created_at: new Date(Date.now() - 5 * 60 * 60 * 1000),
      sent_at: null,
      scheduled_at: null,
    },
    {
      id: "3",
      company_name: "Linear",
      to_email: "careers@linear.app",
      subject: "Product-Minded Developer Excited About Linear's Mission",
      body: "Dear Linear Recruiting,\n\nI am a product-minded developer who is deeply inspired by Linear's commitment to building software that feels fast and delightful. Your approach to project management has transformed how I work, and I would be thrilled to contribute to the team.\n\nBest regards",
      status: "scheduled",
      created_at: new Date(Date.now() - 24 * 60 * 60 * 1000),
      sent_at: null,
      scheduled_at: new Date(Date.now() + 24 * 60 * 60 * 1000),
    },
    {
      id: "4",
      company_name: "Supabase",
      to_email: "careers@supabase.com",
      subject: "Full Stack Developer with Database Expertise",
      body: "Dear Supabase Team,\n\nWith extensive experience in PostgreSQL, real-time systems, and full stack development, I believe I could make a meaningful contribution to Supabase. Your open-source approach to building a Firebase alternative resonates with my values.\n\nBest regards",
      status: "sent",
      created_at: new Date(Date.now() - 48 * 60 * 60 * 1000),
      sent_at: new Date(Date.now() - 47 * 60 * 60 * 1000),
      scheduled_at: null,
    },
    {
      id: "5",
      company_name: "Figma",
      to_email: "recruiting@figma.com",
      subject: "Design-Oriented Developer Looking to Join Figma",
      body: "Dear Figma Recruiting,\n\nAs a developer with a strong design sensibility, I have always been impressed by Figma's collaborative design platform. I would love to bring my skills in building performant web applications to your team.\n\nBest regards",
      status: "failed",
      created_at: new Date(Date.now() - 72 * 60 * 60 * 1000),
      sent_at: null,
      scheduled_at: null,
    },
    {
      id: "6",
      company_name: "Notion",
      to_email: "careers@notion.so",
      subject: "Productivity Enthusiast and Developer",
      body: "Dear Notion Team,\n\nI am a productivity enthusiast and experienced developer who uses Notion daily. I am passionate about building tools that help people organise their work and lives more effectively.\n\nBest regards",
      status: "draft",
      created_at: new Date(Date.now() - 3 * 60 * 60 * 1000),
      sent_at: null,
      scheduled_at: null,
    },
    {
      id: "7",
      company_name: "Datadog",
      to_email: "recruiting@datadoghq.com",
      subject: "Backend Engineer with Observability Experience",
      body: "Dear Datadog Team,\n\nWith deep experience in building and maintaining observability infrastructure, I am excited about the opportunity to join Datadog. I have worked extensively with distributed systems and monitoring tools.\n\nBest regards",
      status: "sent",
      created_at: new Date(Date.now() - 96 * 60 * 60 * 1000),
      sent_at: new Date(Date.now() - 95 * 60 * 60 * 1000),
      scheduled_at: null,
    },
    {
      id: "8",
      company_name: "Shopify",
      to_email: "talent@shopify.com",
      subject: "E-commerce Developer Ready for New Challenges",
      body: "Dear Shopify Recruiting,\n\nI am an experienced developer with a strong background in e-commerce platforms. I have built multiple online stores and integrations, and I am excited about the possibility of contributing to Shopify's mission.\n\nBest regards",
      status: "scheduled",
      created_at: new Date(Date.now() - 12 * 60 * 60 * 1000),
      sent_at: null,
      scheduled_at: new Date(Date.now() + 48 * 60 * 60 * 1000),
    },
    {
      id: "9",
      company_name: "Planetscale",
      to_email: "careers@planetscale.com",
      subject: "Database Infrastructure Engineer Seeking New Role",
      body: "Dear Planetscale Team,\n\nWith a background in database infrastructure and distributed systems, I am drawn to Planetscale's innovative approach to database branching and scaling. I would love to explore opportunities on your engineering team.\n\nBest regards",
      status: "draft",
      created_at: new Date(Date.now() - 6 * 60 * 60 * 1000),
      sent_at: null,
      scheduled_at: null,
    },
    {
      id: "10",
      company_name: "Resend",
      to_email: "careers@resend.com",
      subject: "Developer Passionate About Email Infrastructure",
      body: "Dear Resend Team,\n\nAs a developer who has spent years working with email delivery systems, I am excited about Resend's modern approach to email APIs. I would love to bring my experience to your team.\n\nBest regards",
      status: "failed",
      created_at: new Date(Date.now() - 36 * 60 * 60 * 1000),
      sent_at: null,
      scheduled_at: null,
    },
    {
      id: "11",
      company_name: "Clerk",
      to_email: "jobs@clerk.com",
      subject: "Authentication Expert Looking to Join Clerk",
      body: "Dear Clerk Team,\n\nI have extensive experience building authentication and identity systems. Clerk's developer experience is outstanding, and I would be excited to contribute to making authentication even better.\n\nBest regards",
      status: "sent",
      created_at: new Date(Date.now() - 120 * 60 * 60 * 1000),
      sent_at: new Date(Date.now() - 119 * 60 * 60 * 1000),
      scheduled_at: null,
    },
    {
      id: "12",
      company_name: "Railway",
      to_email: "hello@railway.app",
      subject: "DevOps Engineer Interested in Railway's Platform",
      body: "Dear Railway Team,\n\nI am a DevOps engineer with experience in cloud deployment platforms. Railway's approach to simplifying infrastructure deployment is compelling, and I would love to contribute to the platform.\n\nBest regards",
      status: "draft",
      created_at: new Date(Date.now() - 1 * 60 * 60 * 1000),
      sent_at: null,
      scheduled_at: null,
    },
  ]
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function relativeTime(date: Date): string {
  const now = Date.now()
  const diff = now - date.getTime()
  const seconds = Math.floor(diff / 1000)
  const minutes = Math.floor(seconds / 60)
  const hours = Math.floor(minutes / 60)
  const days = Math.floor(hours / 24)

  if (seconds < 60) return "just now"
  if (minutes < 60) return `${minutes} minute${minutes === 1 ? "" : "s"} ago`
  if (hours < 24) return `${hours} hour${hours === 1 ? "" : "s"} ago`
  if (days === 1) return "yesterday"
  if (days < 7) return `${days} days ago`
  return date.toLocaleDateString()
}

function formatDateTime(date: Date): string {
  return date.toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  })
}

function truncate(str: string, max: number): string {
  if (str.length <= max) return str
  return str.slice(0, max) + "..."
}

function statusBadgeVariant(
  status: EmailStatus
): "secondary" | "outline" | "default" | "destructive" {
  switch (status) {
    case "draft":
      return "secondary"
    case "scheduled":
      return "outline"
    case "sent":
      return "default"
    case "failed":
      return "destructive"
  }
}

function statusLabel(status: EmailStatus): string {
  return status.charAt(0).toUpperCase() + status.slice(1)
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export function SendQueue() {
  const [emails, setEmails] = useState<Email[]>(createMockEmails)
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())
  const [activeTab, setActiveTab] = useState("all")
  const [sendingIds, setSendingIds] = useState<Set<string>>(new Set())

  // Dialog state
  const [previewEmail, setPreviewEmail] = useState<Email | null>(null)
  const [scheduleEmail, setScheduleEmail] = useState<Email | null>(null)
  const [scheduleDate, setScheduleDate] = useState("")
  const [scheduleTime, setScheduleTime] = useState("09:30")

  // Alert dialog state
  const [sendConfirmOpen, setSendConfirmOpen] = useState(false)
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false)
  const [pendingSendIds, setPendingSendIds] = useState<string[]>([])
  const [pendingDeleteIds, setPendingDeleteIds] = useState<string[]>([])

  // Filtering
  const filteredEmails =
    activeTab === "all"
      ? emails
      : emails.filter((e) => e.status === activeTab)

  // Selection helpers
  const allFilteredSelected =
    filteredEmails.length > 0 &&
    filteredEmails.every((e) => selectedIds.has(e.id))

  const someFilteredSelected =
    filteredEmails.some((e) => selectedIds.has(e.id)) && !allFilteredSelected

  const toggleSelectAll = useCallback(() => {
    setSelectedIds((prev) => {
      const next = new Set(prev)
      if (allFilteredSelected) {
        filteredEmails.forEach((e) => next.delete(e.id))
      } else {
        filteredEmails.forEach((e) => next.add(e.id))
      }
      return next
    })
  }, [allFilteredSelected, filteredEmails])

  const toggleSelect = useCallback((id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }, [])

  // Actions
  const sendEmails = useCallback(
    (ids: string[]) => {
      setSendingIds((prev) => {
        const next = new Set(prev)
        ids.forEach((id) => next.add(id))
        return next
      })

      setTimeout(() => {
        setEmails((prev) =>
          prev.map((e) =>
            ids.includes(e.id)
              ? { ...e, status: "sent" as EmailStatus, sent_at: new Date() }
              : e
          )
        )
        setSendingIds((prev) => {
          const next = new Set(prev)
          ids.forEach((id) => next.delete(id))
          return next
        })
        setSelectedIds((prev) => {
          const next = new Set(prev)
          ids.forEach((id) => next.delete(id))
          return next
        })
        toast.success(
          ids.length === 1
            ? "Email marked as sent (mock mode \u2014 no Resend API key configured)"
            : `${ids.length} emails marked as sent (mock mode \u2014 no Resend API key configured)`
        )
      }, 1500)
    },
    []
  )

  const deleteEmails = useCallback((ids: string[]) => {
    setEmails((prev) => prev.filter((e) => !ids.includes(e.id)))
    setSelectedIds((prev) => {
      const next = new Set(prev)
      ids.forEach((id) => next.delete(id))
      return next
    })
    toast.success(
      ids.length === 1 ? "Email deleted" : `${ids.length} emails deleted`
    )
  }, [])

  const scheduleEmailAction = useCallback(
    (id: string, date: string, time: string) => {
      if (!date) {
        toast.error("Please select a date")
        return
      }
      const scheduledAt = new Date(`${date}T${time}`)
      setEmails((prev) =>
        prev.map((e) =>
          e.id === id
            ? {
                ...e,
                status: "scheduled" as EmailStatus,
                scheduled_at: scheduledAt,
              }
            : e
        )
      )
      setScheduleEmail(null)
      setScheduleDate("")
      setScheduleTime("09:30")
      toast.success("Email scheduled")
    },
    []
  )

  // Bulk action handlers
  const handleBulkSend = useCallback(() => {
    const ids = Array.from(selectedIds)
    setPendingSendIds(ids)
    setSendConfirmOpen(true)
  }, [selectedIds])

  const handleBulkDelete = useCallback(() => {
    const ids = Array.from(selectedIds)
    setPendingDeleteIds(ids)
    setDeleteConfirmOpen(true)
  }, [selectedIds])

  const handleBulkSchedule = useCallback(() => {
    // For bulk schedule, schedule the first selected email as representative
    const firstId = Array.from(selectedIds)[0]
    const email = emails.find((e) => e.id === firstId)
    if (email) {
      setScheduleEmail(email)
    }
  }, [selectedIds, emails])

  // Single row action handlers
  const handleSingleSend = useCallback(
    (email: Email) => {
      setPendingSendIds([email.id])
      setSendConfirmOpen(true)
    },
    []
  )

  const handleSingleDelete = useCallback((email: Email) => {
    setPendingDeleteIds([email.id])
    setDeleteConfirmOpen(true)
  }, [])

  const selectedCount = selectedIds.size

  return (
    <div className="flex flex-col gap-4 pb-20">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          Send Queue
        </h1>
        <p className="text-sm text-muted-foreground">
          Manage and send your personalised outreach emails
        </p>
      </div>

      <Tabs
        defaultValue="all"
        onValueChange={(value: string | number | null) =>
          setActiveTab(String(value ?? "all"))
        }
      >
        <TabsList>
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="draft">Drafts</TabsTrigger>
          <TabsTrigger value="scheduled">Scheduled</TabsTrigger>
          <TabsTrigger value="sent">Sent</TabsTrigger>
          <TabsTrigger value="failed">Failed</TabsTrigger>
        </TabsList>

        {["all", "draft", "scheduled", "sent", "failed"].map((tab) => (
          <TabsContent key={tab} value={tab}>
            <div className="rounded-lg border bg-card">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-10">
                      <Checkbox
                        checked={allFilteredSelected}
                        indeterminate={someFilteredSelected}
                        onCheckedChange={toggleSelectAll}
                      />
                    </TableHead>
                    <TableHead>Company</TableHead>
                    <TableHead>To</TableHead>
                    <TableHead>Subject</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Created</TableHead>
                    <TableHead>Scheduled For</TableHead>
                    <TableHead className="w-10">
                      <span className="sr-only">Actions</span>
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredEmails.length === 0 ? (
                    <TableRow>
                      <TableCell
                        colSpan={8}
                        className="h-24 text-center text-muted-foreground"
                      >
                        No emails found.
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredEmails.map((email) => (
                      <TableRow
                        key={email.id}
                        data-state={
                          selectedIds.has(email.id) ? "selected" : undefined
                        }
                      >
                        <TableCell>
                          <Checkbox
                            checked={selectedIds.has(email.id)}
                            onCheckedChange={() => toggleSelect(email.id)}
                          />
                        </TableCell>
                        <TableCell className="font-medium">
                          {email.company_name}
                        </TableCell>
                        <TableCell className="font-mono text-sm text-muted-foreground">
                          {email.to_email}
                        </TableCell>
                        <TableCell
                          className="max-w-[200px] truncate"
                          title={email.subject}
                        >
                          {truncate(email.subject, 50)}
                        </TableCell>
                        <TableCell>
                          {sendingIds.has(email.id) ? (
                            <Badge variant="outline">
                              <Loader2 className="size-3 animate-spin" />
                              Sending
                            </Badge>
                          ) : (
                            <Badge variant={statusBadgeVariant(email.status)}>
                              {statusLabel(email.status)}
                            </Badge>
                          )}
                        </TableCell>
                        <TableCell className="text-muted-foreground">
                          {relativeTime(email.created_at)}
                        </TableCell>
                        <TableCell className="text-muted-foreground">
                          {email.scheduled_at
                            ? formatDateTime(email.scheduled_at)
                            : "\u2014"}
                        </TableCell>
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger
                              render={
                                <Button variant="ghost" size="icon-sm" />
                              }
                            >
                              <MoreHorizontal className="size-4" />
                              <span className="sr-only">Actions</span>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem
                                onSelect={() => setPreviewEmail(email)}
                              >
                                <Eye />
                                Preview
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                onSelect={() => {
                                  toast.info("Edit functionality coming soon")
                                }}
                              >
                                <Pencil />
                                Edit
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem
                                onSelect={() => handleSingleSend(email)}
                              >
                                <Send />
                                Send Now
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                onSelect={() => setScheduleEmail(email)}
                              >
                                <CalendarClock />
                                Schedule
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem
                                variant="destructive"
                                onSelect={() => handleSingleDelete(email)}
                              >
                                <Trash2 />
                                Delete
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </TabsContent>
        ))}
      </Tabs>

      {/* Bulk Actions Bar */}
      {selectedCount > 0 && (
        <div className="fixed bottom-0 left-0 right-0 z-40 border-t bg-background p-4">
          <div className="mx-auto flex max-w-screen-xl items-center justify-between gap-4">
            <span className="text-sm font-medium text-foreground">
              {selectedCount} email{selectedCount !== 1 ? "s" : ""} selected
            </span>
            <div className="flex items-center gap-2">
              <Button onClick={handleBulkSend}>
                <Send className="size-4" />
                Send Selected
              </Button>
              <Button variant="outline" onClick={handleBulkSchedule}>
                Schedule Selected
              </Button>
              <Button
                variant="ghost"
                className="text-destructive"
                onClick={handleBulkDelete}
              >
                Delete Selected
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Preview Dialog */}
      <Dialog
        open={previewEmail !== null}
        onOpenChange={(open) => {
          if (!open) setPreviewEmail(null)
        }}
      >
        {previewEmail && (
          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>Email Preview</DialogTitle>
              <DialogDescription>
                Preview of the email to {previewEmail.company_name}
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-3">
              <div className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm">
                <span className="font-medium text-foreground">Company</span>
                <span className="text-foreground">
                  {previewEmail.company_name}
                </span>
                <span className="font-medium text-foreground">To</span>
                <span className="font-mono text-muted-foreground">
                  {previewEmail.to_email}
                </span>
                <span className="font-medium text-foreground">Subject</span>
                <span className="text-foreground">{previewEmail.subject}</span>
                <span className="font-medium text-foreground">Status</span>
                <span>
                  <Badge variant={statusBadgeVariant(previewEmail.status)}>
                    {statusLabel(previewEmail.status)}
                  </Badge>
                </span>
              </div>
              <div className="rounded-md border bg-muted/50 p-3">
                <p className="text-sm whitespace-pre-wrap text-foreground">
                  {previewEmail.body}
                </p>
              </div>
            </div>
            <DialogFooter showCloseButton>
              <Button
                onClick={() => {
                  handleSingleSend(previewEmail)
                  setPreviewEmail(null)
                }}
              >
                <Send className="size-4" />
                Send Now
              </Button>
            </DialogFooter>
          </DialogContent>
        )}
      </Dialog>

      {/* Schedule Dialog */}
      <Dialog
        open={scheduleEmail !== null}
        onOpenChange={(open) => {
          if (!open) {
            setScheduleEmail(null)
            setScheduleDate("")
            setScheduleTime("09:30")
          }
        }}
      >
        {scheduleEmail && (
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Schedule Email</DialogTitle>
              <DialogDescription>
                Schedule the email to {scheduleEmail.company_name}
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="schedule-date">Date</Label>
                <Input
                  id="schedule-date"
                  type="date"
                  value={scheduleDate}
                  onChange={(e) => setScheduleDate(e.target.value)}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="schedule-time">Time</Label>
                <Input
                  id="schedule-time"
                  type="time"
                  value={scheduleTime}
                  onChange={(e) => setScheduleTime(e.target.value)}
                />
              </div>
              <p className="text-xs text-muted-foreground">
                Suggested: 9:30 AM recipient&apos;s local time
              </p>
            </div>
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => {
                  setScheduleEmail(null)
                  setScheduleDate("")
                  setScheduleTime("09:30")
                }}
              >
                Cancel
              </Button>
              <Button
                onClick={() =>
                  scheduleEmailAction(
                    scheduleEmail.id,
                    scheduleDate,
                    scheduleTime
                  )
                }
              >
                Schedule
              </Button>
            </DialogFooter>
          </DialogContent>
        )}
      </Dialog>

      {/* Send Confirmation Alert Dialog */}
      <AlertDialog
        open={sendConfirmOpen}
        onOpenChange={(open) => {
          if (!open) {
            setSendConfirmOpen(false)
            setPendingSendIds([])
          }
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              Send {pendingSendIds.length} email
              {pendingSendIds.length !== 1 ? "s" : ""}?
            </AlertDialogTitle>
            <AlertDialogDescription>
              This will send personalised emails to {pendingSendIds.length}{" "}
              company{pendingSendIds.length !== 1 ? "ies" : ""}. This action
              cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel
              onClick={() => {
                setSendConfirmOpen(false)
                setPendingSendIds([])
              }}
            >
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              onClick={() => {
                sendEmails(pendingSendIds)
                setSendConfirmOpen(false)
                setPendingSendIds([])
              }}
            >
              Send
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Delete Confirmation Alert Dialog */}
      <AlertDialog
        open={deleteConfirmOpen}
        onOpenChange={(open) => {
          if (!open) {
            setDeleteConfirmOpen(false)
            setPendingDeleteIds([])
          }
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              Delete {pendingDeleteIds.length} email
              {pendingDeleteIds.length !== 1 ? "s" : ""}?
            </AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete{" "}
              {pendingDeleteIds.length === 1
                ? "this email"
                : `these ${pendingDeleteIds.length} emails`}
              . This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel
              onClick={() => {
                setDeleteConfirmOpen(false)
                setPendingDeleteIds([])
              }}
            >
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              onClick={() => {
                deleteEmails(pendingDeleteIds)
                setDeleteConfirmOpen(false)
                setPendingDeleteIds([])
              }}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
