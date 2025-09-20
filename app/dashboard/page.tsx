"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import {
  FileText,
  ArrowLeft,
  BookOpen,
  Download,
  Share2,
  MessageCircle,
  DollarSign,
  Clock,
  AlertTriangle,
  Scale,
  CheckCircle,
  XCircle,
  Info,
  Send,
  Bot,
  User,
  ExternalLink,
  FileDown,
  Link2,
  Copy,
  Mail,
  Eye,
  Lock,
  Search,
  Filter,
  Calendar,
  BarChart3,
  Target,
} from "lucide-react"
import Link from "next/link"

// Mock data for the legal document
const mockDocument = {
  title: "Software Development Agreement",
  sections: [
    { id: "obligations", title: "Obligations", status: "risky", icon: "⚖️" },
    { id: "payment", title: "Payment", status: "neutral", icon: "💸" },
    { id: "termination", title: "Termination", status: "risky", icon: "⏳" },
    { id: "risks", title: "Risks", status: "risky", icon: "🚨" },
    { id: "definitions", title: "Definitions", status: "neutral", icon: "📖" },
    { id: "scope", title: "Scope of Work", status: "favorable", icon: "🎯" },
    { id: "liability", title: "Liability", status: "risky", icon: "⚠️" },
    { id: "confidentiality", title: "Confidentiality", status: "favorable", icon: "🔒" },
    { id: "intellectual", title: "Intellectual Property", status: "neutral", icon: "💡" },
  ],
  riskStats: {
    high: 35,
    medium: 45,
    low: 20,
  },
  summary: {
    overview:
      "This is a standard software development agreement with moderate risk. Key areas of concern include termination clauses and liability limitations.",
    keyPoints: [
      {
        id: "financial",
        icon: DollarSign,
        title: "Financial Terms",
        status: "neutral",
        summary: "Total project cost of $50,000 with milestone-based payments",
        details: [
          "25% upfront payment ($12,500)",
          "50% on milestone completion ($25,000)",
          "25% on final delivery ($12,500)",
          "1.5% monthly late fee applies",
        ],
        risk: "Medium",
      },
      {
        id: "duration",
        icon: Clock,
        title: "Project Duration",
        status: "favorable",
        summary: "Clear timeline with 90-day support period included",
        details: [
          "Development timeline as per Exhibit A",
          "90 days of free maintenance and support",
          "Clear milestone definitions",
          "Reasonable delivery expectations",
        ],
        risk: "Low",
      },
      {
        id: "risks",
        icon: AlertTriangle,
        title: "Key Risks",
        status: "risky",
        summary: "Several clauses require careful attention",
        details: [
          "Broad termination rights for client",
          "Limited liability protection",
          "Strict confidentiality obligations",
          "Intellectual property ownership unclear",
        ],
        risk: "High",
      },
      {
        id: "rights",
        icon: Scale,
        title: "Your Rights & Obligations",
        status: "neutral",
        summary: "Balanced but with some developer-favorable terms",
        details: [
          "Right to 30-day payment terms",
          "Obligation to provide documentation",
          "Right to retain development tools",
          "Obligation to maintain confidentiality",
        ],
        risk: "Medium",
      },
    ],
    timeline: {
      startDate: "2024-01-15",
      endDate: "2024-06-15",
      milestones: [
        { date: "2024-02-15", title: "Design Phase Complete", status: "upcoming" },
        { date: "2024-04-15", title: "Development Milestone", status: "upcoming" },
        { date: "2024-06-15", title: "Final Delivery", status: "upcoming" },
        { date: "2024-09-15", title: "Support Period Ends", status: "upcoming" },
      ],
    },
    recommendations: [
      {
        id: "termination",
        title: "Review Termination Clause",
        description: "You may owe 3 months rent if leaving early",
        priority: "high",
        action: "Negotiate better terms",
      },
      {
        id: "liability",
        title: "Clarify Liability Limits",
        description: "Current limits may not protect you adequately",
        priority: "medium",
        action: "Add liability caps",
      },
      {
        id: "ip",
        title: "Define IP Ownership",
        description: "Intellectual property rights are unclear",
        priority: "high",
        action: "Specify ownership terms",
      },
    ],
  },
  originalText: `SCOPE OF WORK

The Developer agrees to provide software development services as outlined in Exhibit A attached hereto and incorporated by reference. The services shall include but not be limited to:

(a) Design and development of web application features
(b) Code review and quality assurance testing  
(c) Documentation and user training materials
(d) Ongoing maintenance and support for a period of 90 days

PAYMENT TERMS

Client agrees to pay Developer a total fee of $50,000 for the services described herein. Payment shall be made according to the following schedule:

- 25% ($12,500) upon execution of this Agreement
- 50% ($25,000) upon completion of development milestones
- 25% ($12,500) upon final delivery and acceptance

All payments are due within 30 days of invoice date. Late payments shall incur a 1.5% monthly service charge.`,
  simplifiedText: `WHAT YOU'RE GETTING

The developer will build your web application and provide:
- Custom web app features (as detailed in the attached requirements)
- Code testing to make sure everything works properly
- Documentation and training so your team knows how to use it
- 3 months of free support after launch

WHAT YOU'LL PAY

Total cost: $50,000 split into three payments:
- $12,500 when you sign this contract (25%)
- $25,000 when key features are completed (50%) 
- $12,500 when everything is finished (25%)

You have 30 days to pay each invoice. If you pay late, there's a 1.5% monthly fee (that's $18 per month on a $1,200 late payment).`,
}

// Mock chat messages
const initialMessages = [
  {
    id: 1,
    type: "assistant" as const,
    content:
      "Hi! I'm your legal document assistant. I can help you understand this Software Development Agreement. Ask me anything about the contract terms, your obligations, or potential risks.",
    timestamp: new Date(Date.now() - 300000),
  },
]

const mockResponses: Record<string, { content: string; citations: Array<{ section: string; text: string }> }> = {
  "payment terms": {
    content:
      "The payment terms are structured as milestone-based payments totaling $50,000. You'll pay 25% upfront ($12,500), 50% when development milestones are completed ($25,000), and the final 25% upon delivery ($12,500). All payments are due within 30 days, and there's a 1.5% monthly late fee for overdue payments.",
    citations: [
      {
        section: "Payment Terms",
        text: "Client agrees to pay Developer a total fee of $50,000... Payment shall be made according to the following schedule...",
      },
    ],
  },
  "what happens if": {
    content:
      "This depends on what specific scenario you're asking about. Common concerns include: project delays, contract termination, scope changes, or payment disputes. Could you be more specific about what situation you're wondering about?",
    citations: [],
  },
  termination: {
    content:
      "The termination clause allows either party to end the contract, but the specific terms aren't fully detailed in the visible sections. This is flagged as a 'risky' area that you should review carefully. I'd recommend asking for clarification on notice periods, work completion obligations, and payment for work already done.",
    citations: [
      {
        section: "Termination",
        text: "Termination clause details would be found in the full contract section...",
      },
    ],
  },
  support: {
    content:
      "The contract includes 90 days of free maintenance and support after project completion. This covers bug fixes and basic support, but doesn't include new feature development. The support period starts from final delivery and acceptance of the project.",
    citations: [
      {
        section: "Scope of Work",
        text: "Ongoing maintenance and support for a period of 90 days",
      },
    ],
  },
}

interface ChatMessage {
  id: number
  type: "user" | "assistant"
  content: string
  timestamp: Date
  citations?: Array<{ section: string; text: string }>
  confidence?: "High" | "Medium" | "Low"
}

export default function DocumentDashboard() {
  const [activeSection, setActiveSection] = useState("obligations")
  const [activeTab, setActiveTab] = useState("summary")
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages)
  const [inputValue, setInputValue] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [isExporting, setIsExporting] = useState(false)
  const [shareLink, setShareLink] = useState("")
  const [includeOriginalText, setIncludeOriginalText] = useState(true)
  const [includeRiskAnalysis, setIncludeRiskAnalysis] = useState(true)
  const [includeRecommendations, setIncludeRecommendations] = useState(true)
  const [shareExpiry, setShareExpiry] = useState("7")
  const [searchQuery, setSearchQuery] = useState("")
  const [showChatWidget, setShowChatWidget] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return

    const userMessage: ChatMessage = {
      id: messages.length + 1,
      type: "user",
      content: inputValue,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue("")
    setIsTyping(true)

    // Simulate AI response delay
    setTimeout(() => {
      const query = inputValue.toLowerCase()
      let response = mockResponses["what happens if"] // default response

      // Simple keyword matching for demo
      if (query.includes("payment") || query.includes("cost") || query.includes("fee")) {
        response = mockResponses["payment terms"]
      } else if (query.includes("termination") || query.includes("cancel") || query.includes("end")) {
        response = mockResponses["termination"]
      } else if (query.includes("support") || query.includes("maintenance") || query.includes("help")) {
        response = mockResponses["support"]
      }

      const assistantMessage: ChatMessage = {
        id: messages.length + 2,
        type: "assistant",
        content: response.content,
        timestamp: new Date(),
        citations: response.citations,
        confidence: response.citations.length > 0 ? "High" : "Medium",
      }

      setMessages((prev) => [...prev, assistantMessage])
      setIsTyping(false)
    }, 1500)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const handleExportPDF = async () => {
    setIsExporting(true)
    // Simulate export process
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsExporting(false)
    // In a real app, this would trigger a PDF download
    alert("PDF export would start downloading here")
  }

  const handleExportWord = async () => {
    setIsExporting(true)
    // Simulate export process
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsExporting(false)
    // In a real app, this would trigger a Word document download
    alert("Word document export would start downloading here")
  }

  const handleGenerateShareLink = async () => {
    setIsExporting(true)
    // Simulate link generation
    await new Promise((resolve) => setTimeout(resolve, 1500))
    const mockLink = `https://legalai.app/shared/${Math.random().toString(36).substring(7)}`
    setShareLink(mockLink)
    setIsExporting(false)
  }

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareLink)
    alert("Link copied to clipboard!")
  }

  const getSectionIcon = (status: string) => {
    switch (status) {
      case "favorable":
        return <div className="w-3 h-3 rounded-full bg-green-500" />
      case "risky":
        return <div className="w-3 h-3 rounded-full bg-red-500" />
      default:
        return <div className="w-3 h-3 rounded-full bg-yellow-500" />
    }
  }

  const getSectionBadge = (status: string) => {
    switch (status) {
      case "favorable":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Favorable</Badge>
      case "risky":
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">Risky</Badge>
      default:
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Neutral</Badge>
    }
  }

  const getRiskStyling = (risk: string) => {
    switch (risk) {
      case "High":
        return "text-red-600 bg-red-50"
      case "Medium":
        return "text-yellow-600 bg-yellow-50"
      case "Low":
        return "text-green-600 bg-green-50"
      default:
        return "text-gray-600 bg-gray-50"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "favorable":
        return <CheckCircle className="h-5 w-5 text-green-600" />
      case "risky":
        return <XCircle className="h-5 w-5 text-red-600" />
      default:
        return <Info className="h-5 w-5 text-yellow-600" />
    }
  }

  const filteredSections = mockDocument.sections.filter((section) =>
    section.title.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
            </Link>
            <div className="flex items-center gap-2">
              <FileText className="h-6 w-6 text-primary" />
              <h1 className="text-xl font-semibold">{mockDocument.title}</h1>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Share2 className="h-4 w-4 mr-2" />
              Share
            </Button>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </div>
      </header>

      <div className="flex h-[calc(100vh-73px)]">
        {/* Sidebar */}
        <aside className="w-80 bg-white border-r flex flex-col">
          <div className="p-4 border-b space-y-4">
            <h2 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">Document Sections</h2>

            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search clauses..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4" />
              </Button>
            </div>

            <Card className="p-3">
              <div className="flex items-center gap-2 mb-2">
                <BarChart3 className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium">Risk Overview</span>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-red-500" />
                    High Risk
                  </span>
                  <span className="font-medium">{mockDocument.riskStats.high}%</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-yellow-500" />
                    Medium Risk
                  </span>
                  <span className="font-medium">{mockDocument.riskStats.medium}%</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-500" />
                    Low Risk
                  </span>
                  <span className="font-medium">{mockDocument.riskStats.low}%</span>
                </div>
              </div>
            </Card>
          </div>

          <ScrollArea className="flex-1">
            <div className="p-2">
              {filteredSections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`w-full flex items-center gap-3 p-3 rounded-lg text-left transition-colors ${
                    activeSection === section.id ? "bg-primary/10 text-primary" : "hover:bg-gray-50"
                  }`}
                >
                  <span className="text-lg">{section.icon}</span>
                  {getSectionIcon(section.status)}
                  <span className="font-medium">{section.title}</span>
                </button>
              ))}
            </div>
          </ScrollArea>
        </aside>

        {/* Main Content */}
        <main className="flex-1 flex flex-col">
          {/* Tabs Navigation */}
          <div className="bg-white border-b px-6 py-2">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full max-w-md grid-cols-4">
                <TabsTrigger value="summary">Summary</TabsTrigger>
                <TabsTrigger value="clause-by-clause">Clauses</TabsTrigger>
                <TabsTrigger value="qa">Q&A</TabsTrigger>
                <TabsTrigger value="export">Export</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          {/* Content Area */}
          <div className="flex-1 p-6">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsContent value="summary" className="mt-0">
                <div className="space-y-6">
                  {/* Overview Card */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <BookOpen className="h-5 w-5" />
                        Document Overview
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground leading-relaxed">{mockDocument.summary.overview}</p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Calendar className="h-5 w-5" />
                        Contract Timeline
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex justify-between text-sm">
                          <span>Start: {new Date(mockDocument.summary.timeline.startDate).toLocaleDateString()}</span>
                          <span>End: {new Date(mockDocument.summary.timeline.endDate).toLocaleDateString()}</span>
                        </div>
                        <div className="relative">
                          <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-200"></div>
                          <div className="space-y-4">
                            {mockDocument.summary.timeline.milestones.map((milestone, index) => (
                              <div key={index} className="flex items-center gap-4">
                                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center relative z-10">
                                  <div className="w-3 h-3 rounded-full bg-primary"></div>
                                </div>
                                <div className="flex-1">
                                  <p className="font-medium text-sm">{milestone.title}</p>
                                  <p className="text-xs text-muted-foreground">
                                    {new Date(milestone.date).toLocaleDateString()}
                                  </p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Key Points Grid */}
                  <div className="grid md:grid-cols-2 gap-6">
                    {mockDocument.summary.keyPoints.map((point) => {
                      const IconComponent = point.icon
                      return (
                        <Card key={point.id} className="relative">
                          <CardHeader className="pb-3">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <div className="p-2 rounded-lg bg-primary/10">
                                  <IconComponent className="h-5 w-5 text-primary" />
                                </div>
                                <CardTitle className="text-lg">{point.title}</CardTitle>
                              </div>
                              <div className="flex items-center gap-2">
                                {getStatusIcon(point.status)}
                                <Badge className={`text-xs ${getRiskStyling(point.risk)}`}>{point.risk} Risk</Badge>
                              </div>
                            </div>
                          </CardHeader>
                          <CardContent className="space-y-4">
                            <p className="text-sm text-muted-foreground leading-relaxed">{point.summary}</p>
                            <div className="space-y-2">
                              <h4 className="text-sm font-medium">Key Details:</h4>
                              <ul className="space-y-1">
                                {point.details.map((detail, index) => (
                                  <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-muted-foreground/40 mt-2 flex-shrink-0" />
                                    {detail}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </CardContent>
                        </Card>
                      )
                    })}
                  </div>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Target className="h-5 w-5" />
                        Recommended Actions
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {mockDocument.summary.recommendations.map((rec) => (
                          <div key={rec.id} className="border rounded-lg p-4 space-y-2">
                            <div className="flex items-center justify-between">
                              <h4 className="font-medium">{rec.title}</h4>
                              <Badge variant={rec.priority === "high" ? "destructive" : "secondary"}>
                                {rec.priority} priority
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">{rec.description}</p>
                            <Button variant="outline" size="sm" className="mt-2 bg-transparent">
                              {rec.action}
                            </Button>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="clause-by-clause" className="mt-0">
                <div className="space-y-4">
                  {mockDocument.sections.map((section) => (
                    <Card key={section.id} className="overflow-hidden">
                      <CardHeader className="pb-3 cursor-pointer" onClick={() => setActiveSection(section.id)}>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <span className="text-lg">{section.icon}</span>
                            <CardTitle className="text-lg">{section.title}</CardTitle>
                          </div>
                          <div className="flex items-center gap-2">
                            {getSectionBadge(section.status)}
                            <Button variant="outline" size="sm">
                              <Copy className="h-4 w-4 mr-2" />
                              Copy Simplified
                            </Button>
                          </div>
                        </div>
                      </CardHeader>
                      {activeSection === section.id && (
                        <CardContent className="pt-0">
                          <div className="grid grid-cols-2 gap-6">
                            {/* Original Text Panel */}
                            <div className="space-y-2">
                              <h4 className="font-medium text-sm">Original Legal Text</h4>
                              <div className="bg-gray-50 rounded-lg p-4 text-sm leading-relaxed max-h-60 overflow-y-auto">
                                {mockDocument.originalText}
                              </div>
                            </div>

                            {/* Simplified Text Panel */}
                            <div className="space-y-2">
                              <h4 className="font-medium text-sm">Plain English Explanation</h4>
                              <div className="bg-blue-50 rounded-lg p-4 text-sm leading-relaxed max-h-60 overflow-y-auto">
                                {mockDocument.simplifiedText}
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      )}
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="qa" className="mt-0">
                <Card className="h-[600px] flex flex-col">
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center gap-2">
                      <MessageCircle className="h-5 w-5" />
                      Document Q&A Assistant
                    </CardTitle>
                    <p className="text-sm text-muted-foreground">
                      Ask questions about your contract in plain English. I'll provide answers with references to
                      specific clauses.
                    </p>
                  </CardHeader>
                  <CardContent className="flex-1 flex flex-col p-0">
                    {/* Chat Messages */}
                    <ScrollArea className="flex-1 px-6">
                      <div className="space-y-4 py-4">
                        {messages.map((message) => (
                          <div
                            key={message.id}
                            className={`flex gap-3 ${message.type === "user" ? "justify-end" : "justify-start"}`}
                          >
                            <div
                              className={`flex gap-3 max-w-[80%] ${
                                message.type === "user" ? "flex-row-reverse" : "flex-row"
                              }`}
                            >
                              <div
                                className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                                  message.type === "user" ? "bg-primary text-primary-foreground" : "bg-muted"
                                }`}
                              >
                                {message.type === "user" ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                              </div>
                              <div className="space-y-2">
                                <div
                                  className={`rounded-lg px-4 py-2 ${
                                    message.type === "user"
                                      ? "bg-primary text-primary-foreground"
                                      : "bg-muted text-muted-foreground"
                                  }`}
                                >
                                  <p className="text-sm leading-relaxed">{message.content}</p>
                                </div>

                                {message.type === "assistant" && message.confidence && (
                                  <div className="flex items-center gap-2">
                                    <Badge variant="outline" className="text-xs">
                                      {message.confidence} Confidence
                                    </Badge>
                                  </div>
                                )}

                                {message.citations && message.citations.length > 0 && (
                                  <div className="space-y-2">
                                    <p className="text-xs text-muted-foreground font-medium">Referenced sections:</p>
                                    {message.citations.map((citation, index) => (
                                      <div
                                        key={index}
                                        className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-sm"
                                      >
                                        <div className="flex items-center justify-between mb-2">
                                          <span className="font-medium text-blue-900">{citation.section}</span>
                                          <Button
                                            variant="ghost"
                                            size="sm"
                                            className="h-6 px-2 text-blue-600 hover:text-blue-800"
                                            onClick={() => setActiveTab("clause-by-clause")}
                                          >
                                            <ExternalLink className="h-3 w-3 mr-1" />
                                            Show me in document
                                          </Button>
                                        </div>
                                        <p className="text-blue-800 text-xs leading-relaxed">{citation.text}</p>
                                      </div>
                                    ))}
                                  </div>
                                )}
                                <p className="text-xs text-muted-foreground">
                                  {message.timestamp.toLocaleTimeString([], {
                                    hour: "2-digit",
                                    minute: "2-digit",
                                  })}
                                </p>
                              </div>
                            </div>
                          </div>
                        ))}
                        {isTyping && (
                          <div className="flex gap-3 justify-start">
                            <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
                              <Bot className="h-4 w-4" />
                            </div>
                            <div className="bg-muted rounded-lg px-4 py-2">
                              <div className="flex gap-1">
                                <div className="w-2 h-2 bg-muted-foreground/40 rounded-full animate-bounce"></div>
                                <div className="w-2 h-2 bg-muted-foreground/40 rounded-full animate-bounce [animation-delay:0.1s]"></div>
                                <div className="w-2 h-2 bg-muted-foreground/40 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </ScrollArea>

                    {/* Chat Input */}
                    <div className="border-t p-4">
                      <div className="flex gap-2">
                        <Input
                          placeholder="Ask about payment terms, termination, risks, or any other contract details..."
                          value={inputValue}
                          onChange={(e) => setInputValue(e.target.value)}
                          onKeyPress={handleKeyPress}
                          className="flex-1"
                          disabled={isTyping}
                        />
                        <Button onClick={handleSendMessage} disabled={!inputValue.trim() || isTyping} size="sm">
                          <Send className="h-4 w-4" />
                        </Button>
                      </div>
                      <div className="flex gap-2 mt-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setInputValue("What are my payment obligations?")}
                          disabled={isTyping}
                        >
                          Payment obligations
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setInputValue("Can I break the contract early?")}
                          disabled={isTyping}
                        >
                          Break contract early
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setInputValue("Who covers damages?")}
                          disabled={isTyping}
                        >
                          Damage coverage
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="export" className="mt-0">
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Download Options */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <FileDown className="h-5 w-5" />
                        Download Summary
                      </CardTitle>
                      <p className="text-sm text-muted-foreground">
                        Export your document analysis as a PDF or Word document
                      </p>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      {/* Export Options */}
                      <div className="space-y-4">
                        <h4 className="font-medium">Include in Export:</h4>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <Label htmlFor="original-text" className="text-sm">
                              Original legal text
                            </Label>
                            <Switch
                              id="original-text"
                              checked={includeOriginalText}
                              onCheckedChange={setIncludeOriginalText}
                            />
                          </div>
                          <div className="flex items-center justify-between">
                            <Label htmlFor="risk-analysis" className="text-sm">
                              Risk analysis & highlights
                            </Label>
                            <Switch
                              id="risk-analysis"
                              checked={includeRiskAnalysis}
                              onCheckedChange={setIncludeRiskAnalysis}
                            />
                          </div>
                          <div className="flex items-center justify-between">
                            <Label htmlFor="recommendations" className="text-sm">
                              Recommendations & actions
                            </Label>
                            <Switch
                              id="recommendations"
                              checked={includeRecommendations}
                              onCheckedChange={setIncludeRecommendations}
                            />
                          </div>
                        </div>
                      </div>

                      <Separator />

                      {/* Download Buttons */}
                      <div className="space-y-3">
                        <Button
                          onClick={handleExportPDF}
                          disabled={isExporting}
                          className="w-full justify-start"
                          size="lg"
                        >
                          {isExporting ? (
                            <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full mr-2" />
                          ) : (
                            <FileText className="h-4 w-4 mr-2" />
                          )}
                          Download as PDF
                        </Button>
                        <Button
                          onClick={handleExportWord}
                          disabled={isExporting}
                          variant="outline"
                          className="w-full justify-start bg-transparent"
                          size="lg"
                        >
                          {isExporting ? (
                            <div className="animate-spin h-4 w-4 border-2 border-primary border-t-transparent rounded-full mr-2" />
                          ) : (
                            <FileText className="h-4 w-4 mr-2" />
                          )}
                          Download as Word
                        </Button>
                      </div>

                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                        <div className="flex items-start gap-3">
                          <Info className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                          <div className="text-sm text-blue-800">
                            <p className="font-medium mb-1">Export includes:</p>
                            <ul className="space-y-1 text-xs">
                              <li>• Plain-language summary of all clauses</li>
                              <li>• Risk assessment with color-coded highlights</li>
                              <li>• Key financial terms and obligations</li>
                              <li>• Recommended actions and next steps</li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Share Options */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Link2 className="h-5 w-5" />
                        Secure Share Link
                      </CardTitle>
                      <p className="text-sm text-muted-foreground">
                        Create a secure link to share your document analysis
                      </p>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      {/* Share Settings */}
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="expiry" className="text-sm font-medium">
                            Link expires in:
                          </Label>
                          <select
                            id="expiry"
                            value={shareExpiry}
                            onChange={(e) => setShareExpiry(e.target.value)}
                            className="w-full p-2 border border-input rounded-md bg-background text-sm"
                          >
                            <option value="1">1 day</option>
                            <option value="7">7 days</option>
                            <option value="30">30 days</option>
                            <option value="never">Never</option>
                          </select>
                        </div>

                        <div className="space-y-3">
                          <h4 className="font-medium text-sm">Permissions:</h4>
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <Eye className="h-4 w-4 text-muted-foreground" />
                              <span className="text-sm">View-only access</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Lock className="h-4 w-4 text-muted-foreground" />
                              <span className="text-sm">Password protected</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <Separator />

                      {/* Generate Link */}
                      <div className="space-y-3">
                        <Button onClick={handleGenerateShareLink} disabled={isExporting} className="w-full" size="lg">
                          {isExporting ? (
                            <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full mr-2" />
                          ) : (
                            <Link2 className="h-4 w-4 mr-2" />
                          )}
                          Generate Secure Link
                        </Button>

                        {shareLink && (
                          <div className="space-y-3">
                            <div className="flex gap-2">
                              <Input value={shareLink} readOnly className="text-xs" />
                              <Button onClick={handleCopyLink} variant="outline" size="sm">
                                <Copy className="h-4 w-4" />
                              </Button>
                            </div>
                            <div className="flex gap-2">
                              <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                                <Mail className="h-4 w-4 mr-2" />
                                Email Link
                              </Button>
                              <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                                <Share2 className="h-4 w-4 mr-2" />
                                Share
                              </Button>
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                        <div className="flex items-start gap-3">
                          <Lock className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                          <div className="text-sm text-green-800">
                            <p className="font-medium mb-1">Security Features:</p>
                            <ul className="space-y-1 text-xs">
                              <li>• End-to-end encrypted sharing</li>
                              <li>• Automatic link expiration</li>
                              <li>• View tracking and access logs</li>
                              <li>• No document storage on servers</li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Export Preview */}
                <Card className="mt-6">
                  <CardHeader>
                    <CardTitle>Export Preview</CardTitle>
                    <p className="text-sm text-muted-foreground">
                      This is how your exported document summary will look
                    </p>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-gray-50 rounded-lg p-6 space-y-4">
                      <div className="text-center border-b pb-4">
                        <h2 className="text-xl font-bold">Software Development Agreement</h2>
                        <p className="text-sm text-muted-foreground">Legal Document Analysis Summary</p>
                        <p className="text-xs text-muted-foreground">Generated on {new Date().toLocaleDateString()}</p>
                      </div>

                      <div className="space-y-3">
                        <div>
                          <h3 className="font-semibold text-sm mb-2">Executive Summary</h3>
                          <p className="text-xs text-muted-foreground leading-relaxed">
                            This is a standard software development agreement with moderate risk. Key areas of concern
                            include termination clauses and liability limitations...
                          </p>
                        </div>

                        <div>
                          <h3 className="font-semibold text-sm mb-2">Financial Terms</h3>
                          <div className="flex items-center gap-2 mb-1">
                            <DollarSign className="h-3 w-3 text-primary" />
                            <span className="text-xs">Total: $50,000 (milestone-based payments)</span>
                          </div>
                        </div>

                        <div>
                          <h3 className="font-semibold text-sm mb-2">Risk Assessment</h3>
                          <div className="flex gap-2">
                            <Badge className="text-xs bg-red-100 text-red-800">High Risk: Termination</Badge>
                            <Badge className="text-xs bg-yellow-100 text-yellow-800">Medium Risk: Payments</Badge>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>

      {!showChatWidget && activeTab !== "qa" && (
        <Button
          className="fixed bottom-6 right-6 rounded-full w-14 h-14 shadow-lg"
          onClick={() => setShowChatWidget(true)}
        >
          <MessageCircle className="h-6 w-6" />
        </Button>
      )}

      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t">
        <div className="flex">
          <button
            onClick={() => setActiveTab("summary")}
            className={`flex-1 py-3 px-2 text-center ${activeTab === "summary" ? "text-primary bg-primary/10" : "text-muted-foreground"}`}
          >
            <BookOpen className="h-5 w-5 mx-auto mb-1" />
            <span className="text-xs">Summary</span>
          </button>
          <button
            onClick={() => setActiveTab("clause-by-clause")}
            className={`flex-1 py-3 px-2 text-center ${activeTab === "clause-by-clause" ? "text-primary bg-primary/10" : "text-muted-foreground"}`}
          >
            <FileText className="h-5 w-5 mx-auto mb-1" />
            <span className="text-xs">Clauses</span>
          </button>
          <button
            onClick={() => setActiveTab("qa")}
            className={`flex-1 py-3 px-2 text-center ${activeTab === "qa" ? "text-primary bg-primary/10" : "text-muted-foreground"}`}
          >
            <MessageCircle className="h-5 w-5 mx-auto mb-1" />
            <span className="text-xs">Q&A</span>
          </button>
          <button
            onClick={() => setActiveTab("export")}
            className={`flex-1 py-3 px-2 text-center ${activeTab === "export" ? "text-primary bg-primary/10" : "text-muted-foreground"}`}
          >
            <Download className="h-5 w-5 mx-auto mb-1" />
            <span className="text-xs">Export</span>
          </button>
        </div>
      </div>
    </div>
  )
}
