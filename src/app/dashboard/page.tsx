"use client"

import * as React from "react"
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts"
import {
  Building2,
  CreditCard,
  TrendingUp,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

// ---------------------------------------------------------------------------
// Mock data
// ---------------------------------------------------------------------------

const chartData = [
  { week: "Oct W1", emails: 3 },
  { week: "Oct W2", emails: 5 },
  { week: "Oct W3", emails: 2 },
  { week: "Oct W4", emails: 7 },
  { week: "Nov W1", emails: 4 },
  { week: "Nov W2", emails: 6 },
  { week: "Nov W3", emails: 8 },
  { week: "Nov W4", emails: 3 },
  { week: "Dec W1", emails: 5 },
  { week: "Dec W2", emails: 9 },
  { week: "Dec W3", emails: 7 },
  { week: "Dec W4", emails: 4 },
  { week: "Jan W1", emails: 6 },
  { week: "Jan W2", emails: 10 },
  { week: "Jan W3", emails: 8 },
  { week: "Jan W4", emails: 5 },
  { week: "Feb W1", emails: 11 },
  { week: "Feb W2", emails: 9 },
  { week: "Feb W3", emails: 7 },
  { week: "Feb W4", emails: 12 },
  { week: "Mar W1", emails: 8 },
  { week: "Mar W2", emails: 14 },
  { week: "Mar W3", emails: 10 },
  { week: "Mar W4", emails: 6 },
]

const chartConfig = {
  emails: {
    label: "Emails",
    color: "var(--color-primary)",
  },
} satisfies ChartConfig

type ActivityStatus = "Draft" | "Sent" | "Failed"

interface Activity {
  company: string
  email: string
  subject: string
  status: ActivityStatus
  date: string
}

const recentActivity: Activity[] = [
  { company: "Stripe", email: "hr@stripe.com", subject: "Senior Frontend Engineer — Passionate about developer tools", status: "Sent", date: "2 hours ago" },
  { company: "Vercel", email: "careers@vercel.com", subject: "Full Stack Developer with Next.js expertise", status: "Sent", date: "4 hours ago" },
  { company: "Linear", email: "jobs@linear.app", subject: "Product Engineer — Love building fast UIs", status: "Draft", date: "5 hours ago" },
  { company: "Notion", email: "hiring@notion.so", subject: "Frontend Engineer — Excited about collaborative tools", status: "Sent", date: "1 day ago" },
  { company: "Figma", email: "careers@figma.com", subject: "Design Engineer — Bridging design and code", status: "Failed", date: "1 day ago" },
  { company: "Raycast", email: "team@raycast.com", subject: "Desktop App Engineer — Productivity tools enthusiast", status: "Sent", date: "2 days ago" },
  { company: "Supabase", email: "hr@supabase.io", subject: "Backend Engineer — Open source contributor", status: "Draft", date: "2 days ago" },
  { company: "PlanetScale", email: "hiring@planetscale.com", subject: "Database Engineer — Scaling MySQL for the web", status: "Sent", date: "3 days ago" },
  { company: "Railway", email: "jobs@railway.app", subject: "Platform Engineer — Cloud infrastructure experience", status: "Sent", date: "4 days ago" },
  { company: "Resend", email: "team@resend.com", subject: "Full Stack Engineer — Email infrastructure passion", status: "Draft", date: "5 days ago" },
]

const statusVariant: Record<ActivityStatus, "secondary" | "default" | "destructive"> = {
  Draft: "secondary",
  Sent: "default",
  Failed: "destructive",
}

// ---------------------------------------------------------------------------
// Stat cards data
// ---------------------------------------------------------------------------

const stats = [
  {
    title: "Total Emails Sent",
    value: "24",
    trend: "+12% from last month",
    icon: TrendingUp,
  },
  {
    title: "Response Rate",
    value: "16.2%",
    trend: "+2.1% from last month",
    icon: TrendingUp,
  },
  {
    title: "Companies in Pipeline",
    value: "45",
    trend: "+8 from last month",
    icon: Building2,
  },
  {
    title: "Credits Remaining",
    value: "176",
    trend: "/ 200 emails left",
    icon: CreditCard,
    muted: true,
  },
]

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export default function DashboardPage() {
  const [range, setRange] = React.useState("6m")

  const filteredData = React.useMemo(() => {
    if (range === "3m") return chartData.slice(-12)
    if (range === "12m") return chartData
    return chartData // 6m default — all 24 weeks
  }, [range])

  return (
    <div className="space-y-4">
      {/* Stat cards */}
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-sm text-muted-foreground font-normal">
                {stat.title}
              </CardTitle>
              <stat.icon className="size-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
            <CardFooter>
              <p className={`text-xs ${stat.muted ? "text-muted-foreground" : "text-muted-foreground"}`}>
                {stat.trend}
              </p>
            </CardFooter>
          </Card>
        ))}
      </div>

      {/* Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Emails Sent</CardTitle>
          <CardDescription>Weekly outreach volume over time</CardDescription>
          <CardAction>
            <Select value={range} onValueChange={(v) => { if (v) setRange(v) }}>
              <SelectTrigger size="sm">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="3m">Last 3 months</SelectItem>
                <SelectItem value="6m">Last 6 months</SelectItem>
                <SelectItem value="12m">Last 12 months</SelectItem>
              </SelectContent>
            </Select>
          </CardAction>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="aspect-auto h-64 w-full">
            <AreaChart
              data={filteredData}
              margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
            >
              <defs>
                <linearGradient id="fillEmails" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--color-emails)" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="var(--color-emails)" stopOpacity={0.05} />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="week"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                tickFormatter={(v: string) => v.split(" ")[0]}
              />
              <ChartTooltip content={<ChartTooltipContent indicator="line" />} />
              <Area
                dataKey="emails"
                type="monotone"
                fill="url(#fillEmails)"
                stroke="var(--color-emails)"
                strokeWidth={2}
              />
            </AreaChart>
          </ChartContainer>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>Your latest outreach emails</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Company</TableHead>
                <TableHead>To</TableHead>
                <TableHead>Subject</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentActivity.map((row) => (
                <TableRow key={`${row.company}-${row.date}`}>
                  <TableCell className="font-medium">{row.company}</TableCell>
                  <TableCell className="text-muted-foreground">{row.email}</TableCell>
                  <TableCell className="max-w-48 truncate">{row.subject}</TableCell>
                  <TableCell>
                    <Badge variant={statusVariant[row.status]}>{row.status}</Badge>
                  </TableCell>
                  <TableCell className="text-right text-muted-foreground">
                    {row.date}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
