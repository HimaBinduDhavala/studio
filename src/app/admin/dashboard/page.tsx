
"use client"

import { useState, useEffect } from "react"
import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell 
} from "recharts"
import { summarizeCommonWellnessProblems } from "@/ai/flows/summarize-common-wellness-problems-flow"
import { LayoutDashboard, Users, Clock, AlertTriangle, Sparkles, RefreshCcw, Download } from "lucide-react"

// Mock data for aggregation
const screenTimeData = [
  { name: 'Mon', hours: 4.5 },
  { name: 'Tue', hours: 5.2 },
  { name: 'Wed', hours: 4.8 },
  { name: 'Thu', hours: 6.1 },
  { name: 'Fri', hours: 5.5 },
  { name: 'Sat', hours: 7.2 },
  { name: 'Sun', hours: 6.8 },
];

const riskCategoryData = [
  { name: 'Healthy Balance', value: 35, color: '#10b981' },
  { name: 'Moderate Risk', value: 45, color: '#f59e0b' },
  { name: 'High Risk', value: 20, color: '#ef4444' },
];

const mockFeedback = [
  "I spend over 8 hours a day on social media and feel anxious whenever my phone is not in my hand. I am struggling with my grades because I stay up late scrolling TikTok.",
  "I use screens mainly for my engineering degree, but my eyes hurt after long hours. I try to take breaks but often forget.",
  "Gaming is my only escape from stress, but it's becoming my only social outlet. I feel isolated from my real-world friends.",
  "I use my phone right before sleep every night and usually wake up feeling exhausted. My concentration in class is terrible lately.",
  "I've started the detox challenge and feel much better already, but it's hard to stay away from YouTube during study breaks."
];

export default function AdminDashboard() {
  const [aiSummary, setAiSummary] = useState("")
  const [isSummarizing, setIsSummarizing] = useState(false)

  const generateSummary = async () => {
    setIsSummarizing(true)
    try {
      const response = await summarizeCommonWellnessProblems({
        feedbackEntries: mockFeedback
      })
      setAiSummary(response.summary)
    } catch (error) {
      console.error("AI summarization failed", error)
      setAiSummary("Failed to generate AI insights. Please try again later.")
    } finally {
      setIsSummarizing(false)
    }
  }

  useEffect(() => {
    generateSummary()
  }, [])

  return (
    <div className="min-h-screen bg-secondary/10 pb-20">
      <Navigation />
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold font-headline text-primary">Admin Analytics Dashboard</h1>
            <p className="text-muted-foreground">Aggregated wellness insights and student feedback metrics.</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="rounded-full bg-white">
              <Download className="mr-2 h-4 w-4" /> Export Data
            </Button>
            <Button className="rounded-full" onClick={generateSummary} disabled={isSummarizing}>
              <RefreshCcw className={`mr-2 h-4 w-4 ${isSummarizing ? 'animate-spin' : ''}`} /> Refresh Insights
            </Button>
          </div>
        </div>

        {/* Top Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            { label: "Total Participants", value: "1,248", icon: Users, color: "bg-blue-500" },
            { label: "Avg. Screen Time", value: "5.8h", icon: Clock, color: "bg-purple-500" },
            { label: "Avg. Sleep", value: "6.4h", icon: Clock, color: "bg-green-500" },
            { label: "High Risk Users", value: "18%", icon: AlertTriangle, color: "bg-red-500" },
          ].map((stat, i) => (
            <Card key={i} className="border-none shadow-sm overflow-hidden">
              <CardContent className="p-6 flex items-center gap-4">
                <div className={`${stat.color} p-3 rounded-2xl text-white`}>
                  <stat.icon className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Charts Column */}
          <div className="lg:col-span-2 space-y-8">
            <Card className="border-none shadow-sm">
              <CardHeader>
                <CardTitle>Daily Screen Time Trends</CardTitle>
                <CardDescription>Average usage patterns over the last 7 days.</CardDescription>
              </CardHeader>
              <CardContent className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={screenTimeData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip 
                      contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                    />
                    <Bar dataKey="hours" fill="#5450A5" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm">
              <CardHeader>
                <CardTitle>Risk Category Distribution</CardTitle>
                <CardDescription>How our students are categorizing their wellness.</CardDescription>
              </CardHeader>
              <CardContent className="h-[300px] flex flex-col md:flex-row items-center gap-8">
                <div className="flex-1 h-full w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={riskCategoryData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={100}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {riskCategoryData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="space-y-4 flex-1">
                  {riskCategoryData.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between border-b pb-2 last:border-0">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                        <span className="font-medium">{item.name}</span>
                      </div>
                      <span className="text-muted-foreground font-bold">{item.value}%</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* AI Column */}
          <div className="space-y-8">
            <Card className="border-none shadow-lg bg-primary text-primary-foreground h-full">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="h-6 w-6 text-accent" />
                  AI Wellness Summary
                </CardTitle>
                <CardDescription className="text-primary-foreground/70">
                  GenAI analysis of anonymous student feedback entries.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {isSummarizing ? (
                  <div className="space-y-4 animate-pulse">
                    <div className="h-4 bg-white/20 rounded w-3/4" />
                    <div className="h-4 bg-white/20 rounded w-full" />
                    <div className="h-4 bg-white/20 rounded w-5/6" />
                    <div className="h-4 bg-white/20 rounded w-2/3" />
                  </div>
                ) : (
                  <div className="prose prose-invert prose-sm leading-relaxed whitespace-pre-line opacity-90">
                    {aiSummary || "No summary available. Click refresh to generate insights."}
                  </div>
                )}
              </CardContent>
              <CardFooter>
                <div className="p-4 bg-white/10 rounded-2xl w-full text-xs opacity-70">
                  Analysis based on latest {mockFeedback.length} feedback entries.
                </div>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
