"use client"

import * as React from "react"
import { toast } from "sonner"
import { useTheme } from "next-themes"
import {
  User,
  Mail,
  KeyRound,
  CreditCard,
  Palette,
  Eye,
  EyeOff,
  X,
  Sun,
  Moon,
  Monitor,
  Info,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Progress } from "@/components/ui/progress"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Separator } from "@/components/ui/separator"

const tabs = [
  { id: "profile", label: "Profile", icon: User },
  { id: "email", label: "Email Settings", icon: Mail },
  { id: "api-keys", label: "API Keys", icon: KeyRound },
  { id: "subscription", label: "Subscription", icon: CreditCard },
  { id: "appearance", label: "Appearance", icon: Palette },
] as const

type TabId = (typeof tabs)[number]["id"]

const countries = [
  "United States",
  "United Kingdom",
  "Canada",
  "Australia",
  "Germany",
  "France",
  "Singapore",
  "Japan",
  "India",
  "UAE",
  "Thailand",
  "Brazil",
  "Netherlands",
  "Sweden",
  "Spain",
  "Italy",
  "South Korea",
  "Indonesia",
  "Malaysia",
  "Vietnam",
  "Philippines",
  "New Zealand",
  "Ireland",
  "Switzerland",
  "Austria",
  "Belgium",
  "Portugal",
  "Denmark",
  "Norway",
  "Finland",
  "Poland",
  "Czech Republic",
  "Mexico",
  "Colombia",
  "Argentina",
  "Chile",
]

const languages = [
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
]

const timezones = [
  "America/New_York",
  "America/Chicago",
  "America/Denver",
  "America/Los_Angeles",
  "Europe/London",
  "Europe/Paris",
  "Europe/Berlin",
  "Asia/Tokyo",
  "Asia/Singapore",
  "Asia/Dubai",
  "Asia/Kolkata",
  "Asia/Bangkok",
  "Australia/Sydney",
  "Pacific/Auckland",
]

function TagInput({
  tags,
  onTagsChange,
  placeholder = "Type and press Enter",
}: {
  tags: string[]
  onTagsChange: (tags: string[]) => void
  placeholder?: string
}) {
  const [inputValue, setInputValue] = React.useState("")

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      e.preventDefault()
      const value = inputValue.trim()
      if (value && !tags.includes(value)) {
        onTagsChange([...tags, value])
      }
      setInputValue("")
    }
  }

  function removeTag(tag: string) {
    onTagsChange(tags.filter((t) => t !== tag))
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap gap-1.5">
        {tags.map((tag) => (
          <Badge key={tag} variant="secondary" className="gap-1">
            {tag}
            <button
              type="button"
              onClick={() => removeTag(tag)}
              className="ml-0.5 rounded-full p-0.5 hover:bg-muted-foreground/20"
            >
              <X className="size-3" />
            </button>
          </Badge>
        ))}
      </div>
      <Input
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
      />
    </div>
  )
}

function ProfileTab() {
  const [name, setName] = React.useState("Alex Johnson")
  const [role, setRole] = React.useState("Full Stack Developer")
  const [skills, setSkills] = React.useState(["React", "TypeScript", "Node.js"])
  const [elevatorPitch, setElevatorPitch] = React.useState("")
  const [targetRoles, setTargetRoles] = React.useState([
    "Senior Frontend Engineer",
    "Tech Lead",
  ])
  const [country, setCountry] = React.useState("")
  const [language, setLanguage] = React.useState("")
  const [timezone, setTimezone] = React.useState("")

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold">Profile</h2>
        <p className="text-sm text-muted-foreground">
          Manage your personal information and job search preferences.
        </p>
      </div>
      <Separator />
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Name</Label>
          <Input
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            value="alex@example.com"
            disabled
            className="text-muted-foreground"
          />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="current-role">Current Role</Label>
        <Input
          id="current-role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        />
      </div>
      <div className="space-y-2">
        <Label>Skills</Label>
        <TagInput
          tags={skills}
          onTagsChange={setSkills}
          placeholder="Add a skill and press Enter"
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="elevator-pitch">Elevator Pitch</Label>
        <Textarea
          id="elevator-pitch"
          rows={3}
          value={elevatorPitch}
          onChange={(e) => setElevatorPitch(e.target.value)}
          placeholder="A brief summary of your professional background..."
        />
      </div>
      <div className="space-y-2">
        <Label>Target Roles</Label>
        <TagInput
          tags={targetRoles}
          onTagsChange={setTargetRoles}
          placeholder="Add a target role and press Enter"
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label>Country</Label>
          <Select value={country} onValueChange={(v) => { if (v) setCountry(v) }}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select country" />
            </SelectTrigger>
            <SelectContent>
              {countries.map((c) => (
                <SelectItem key={c} value={c}>
                  {c}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label>Preferred Language</Label>
          <Select value={language} onValueChange={(v) => { if (v) setLanguage(v) }}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select language" />
            </SelectTrigger>
            <SelectContent>
              {languages.map((l) => (
                <SelectItem key={l} value={l}>
                  {l}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="space-y-2">
        <Label>Timezone</Label>
        <Select value={timezone} onValueChange={(v) => { if (v) setTimezone(v) }}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select timezone" />
          </SelectTrigger>
          <SelectContent>
            {timezones.map((tz) => (
              <SelectItem key={tz} value={tz}>
                {tz}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <Button onClick={() => toast.success("Profile saved successfully")}>
        Save Changes
      </Button>
    </div>
  )
}

function EmailSettingsTab() {
  const [senderName, setSenderName] = React.useState("Alex Johnson")
  const [signature, setSignature] = React.useState(
    "Best regards,\nAlex Johnson\nFull Stack Developer"
  )
  const [emailLanguage, setEmailLanguage] = React.useState("English")
  const [complianceFooter, setComplianceFooter] = React.useState(true)

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold">Email Settings</h2>
        <p className="text-sm text-muted-foreground">
          Configure your email sending preferences.
        </p>
      </div>
      <Separator />
      <div className="space-y-2">
        <Label htmlFor="sender-name">Default Sender Name</Label>
        <Input
          id="sender-name"
          value={senderName}
          onChange={(e) => setSenderName(e.target.value)}
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="signature">Email Signature</Label>
        <Textarea
          id="signature"
          rows={4}
          value={signature}
          onChange={(e) => setSignature(e.target.value)}
        />
      </div>
      <div className="space-y-2">
        <Label>Default Email Language</Label>
        <Select value={emailLanguage} onValueChange={(v) => { if (v) setEmailLanguage(v) }}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select language" />
          </SelectTrigger>
          <SelectContent>
            {languages.map((l) => (
              <SelectItem key={l} value={l}>
                {l}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="flex items-start gap-3">
        <Switch
          checked={complianceFooter}
          onCheckedChange={setComplianceFooter}
        />
        <div className="space-y-1">
          <Label>Auto-include compliance footer</Label>
          <p className="text-sm text-muted-foreground">
            Recommended. Automatically adds CAN-SPAM, GDPR, or CASL compliant
            footer.
          </p>
        </div>
      </div>
      <Button
        onClick={() => toast.success("Email settings saved successfully")}
      >
        Save
      </Button>
    </div>
  )
}

function ApiKeysTab() {
  const [anthropicKey, setAnthropicKey] = React.useState("")
  const [resendKey, setResendKey] = React.useState("")
  const [showAnthropic, setShowAnthropic] = React.useState(false)
  const [showResend, setShowResend] = React.useState(false)

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold">API Keys</h2>
        <p className="text-sm text-muted-foreground">
          Manage your API keys for external services.
        </p>
      </div>
      <Separator />
      <div className="space-y-2">
        <Label htmlFor="anthropic-key">Custom Anthropic API Key</Label>
        <div className="flex gap-2">
          <Input
            id="anthropic-key"
            type={showAnthropic ? "text" : "password"}
            value={anthropicKey}
            onChange={(e) => setAnthropicKey(e.target.value)}
            placeholder="sk-ant-..."
          />
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setShowAnthropic(!showAnthropic)}
          >
            {showAnthropic ? (
              <EyeOff className="size-4" />
            ) : (
              <Eye className="size-4" />
            )}
          </Button>
        </div>
        <p className="text-sm text-muted-foreground">
          Use your own API key for higher limits
        </p>
      </div>
      <div className="space-y-2">
        <Label htmlFor="resend-key">Resend API Key</Label>
        <div className="flex gap-2">
          <Input
            id="resend-key"
            type={showResend ? "text" : "password"}
            value={resendKey}
            onChange={(e) => setResendKey(e.target.value)}
            placeholder="re_..."
          />
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setShowResend(!showResend)}
          >
            {showResend ? (
              <EyeOff className="size-4" />
            ) : (
              <Eye className="size-4" />
            )}
          </Button>
        </div>
        <p className="text-sm text-muted-foreground">
          Required for actual email sending. Without this, emails are sent in
          mock mode.
        </p>
      </div>
      <Button onClick={() => toast.success("API keys saved successfully")}>
        Save Keys
      </Button>
      <div className="flex gap-3 rounded-lg border bg-muted p-4">
        <Info className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
        <p className="text-sm text-muted-foreground">
          API keys are encrypted and stored securely. They are never shared with
          third parties.
        </p>
      </div>
    </div>
  )
}

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "/month",
    features: ["5 emails/mo", "3 searches/mo", "1 resume"],
    current: true,
  },
  {
    name: "Starter",
    price: "$9",
    period: "/month",
    features: ["50 emails/mo", "20 searches/mo", "5 resumes"],
    current: false,
  },
  {
    name: "Pro",
    price: "$29",
    period: "/month",
    features: ["Unlimited emails", "Unlimited searches", "Unlimited resumes"],
    current: false,
  },
  {
    name: "Enterprise",
    price: "$99",
    period: "/month",
    features: ["Everything in Pro", "Team features", "Priority support"],
    current: false,
  },
]

function SubscriptionTab() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold">Subscription</h2>
        <p className="text-sm text-muted-foreground">
          Manage your plan and view usage.
        </p>
      </div>
      <Separator />
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <CardTitle>Current Plan</CardTitle>
            <Badge variant="secondary">Free Plan</Badge>
          </div>
          <CardDescription>$0/month &middot; Monthly billing</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="space-y-1">
              <div className="flex justify-between text-sm">
                <span>Emails</span>
                <span className="text-muted-foreground">3 / 5 used</span>
              </div>
              <Progress value={60} />
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-sm">
                <span>Searches</span>
                <span className="text-muted-foreground">1 / 3 used</span>
              </div>
              <Progress value={33} />
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-sm">
                <span>Resumes</span>
                <span className="text-muted-foreground">0 / 1 used</span>
              </div>
              <Progress value={0} />
            </div>
          </div>
          <p className="text-sm text-muted-foreground">
            Resets on May 3, 2026
          </p>
        </CardContent>
      </Card>
      <Dialog>
        <DialogTrigger render={<Button variant="outline" />}>
          Change Plan
        </DialogTrigger>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Change Plan</DialogTitle>
            <DialogDescription>
              Choose the plan that works best for you.
            </DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-3">
            {plans.map((plan) => (
              <Card key={plan.name} size="sm">
                <CardHeader>
                  <CardTitle className="text-sm">{plan.name}</CardTitle>
                  <CardDescription>
                    <span className="text-lg font-semibold text-foreground">
                      {plan.price}
                    </span>
                    {plan.period}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <ul className="space-y-1 text-xs text-muted-foreground">
                    {plan.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                  <Button
                    variant={plan.current ? "secondary" : "default"}
                    size="sm"
                    className="w-full"
                    disabled={plan.current}
                    onClick={() =>
                      toast.info(
                        "Plan change coming soon — Stripe integration pending"
                      )
                    }
                  >
                    {plan.current ? "Current" : "Select"}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

function AppearanceTab() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  const currentTheme = mounted ? theme : "system"

  const themeOptions = [
    { value: "light", label: "Light", icon: Sun },
    { value: "dark", label: "Dark", icon: Moon },
    { value: "system", label: "System", icon: Monitor },
  ] as const

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold">Appearance</h2>
        <p className="text-sm text-muted-foreground">
          Customize the look and feel of the application.
        </p>
      </div>
      <Separator />
      <div className="space-y-3">
        <Label>Theme</Label>
        <RadioGroup
          value={currentTheme}
          onValueChange={setTheme}
          className="grid grid-cols-3 gap-3"
        >
          {themeOptions.map((option) => {
            const Icon = option.icon
            const isSelected = currentTheme === option.value
            return (
              <label
                key={option.value}
                className={`flex cursor-pointer flex-col items-center gap-2 rounded-lg border p-4 transition-colors ${
                  isSelected
                    ? "border-primary bg-primary/5"
                    : "border-border hover:bg-muted"
                }`}
              >
                <Icon className="size-5 text-muted-foreground" />
                <span className="text-sm font-medium">{option.label}</span>
                <RadioGroupItem value={option.value} />
              </label>
            )
          })}
        </RadioGroup>
      </div>
    </div>
  )
}

export function SettingsPanel() {
  const [activeTab, setActiveTab] = React.useState<TabId>("profile")

  return (
    <div className="flex flex-col gap-6 md:flex-row">
      {/* Mobile: horizontal scrollable tabs */}
      <div className="flex gap-1 overflow-x-auto pb-2 md:hidden">
        {tabs.map((tab) => {
          const Icon = tab.icon
          return (
            <Button
              key={tab.id}
              variant={activeTab === tab.id ? "secondary" : "ghost"}
              size="sm"
              className="shrink-0"
              onClick={() => setActiveTab(tab.id)}
            >
              <Icon className="size-4" />
              {tab.label}
            </Button>
          )
        })}
      </div>

      {/* Desktop: vertical sidebar nav */}
      <nav className="hidden w-[200px] shrink-0 flex-col gap-1 md:flex">
        {tabs.map((tab) => {
          const Icon = tab.icon
          return (
            <Button
              key={tab.id}
              variant={activeTab === tab.id ? "secondary" : "ghost"}
              className="justify-start"
              onClick={() => setActiveTab(tab.id)}
            >
              <Icon className="size-4" />
              {tab.label}
            </Button>
          )
        })}
      </nav>

      {/* Content area */}
      <div className="flex-1">
        <Card>
          <CardContent className="pt-2">
            {activeTab === "profile" && <ProfileTab />}
            {activeTab === "email" && <EmailSettingsTab />}
            {activeTab === "api-keys" && <ApiKeysTab />}
            {activeTab === "subscription" && <SubscriptionTab />}
            {activeTab === "appearance" && <AppearanceTab />}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
