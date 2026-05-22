
"use client"

import { useState, useEffect, useMemo } from "react"
import { useRouter } from "next/navigation"
import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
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
import { 
  LayoutDashboard, 
  Users, 
  Clock, 
  AlertTriangle, 
  Sparkles, 
  RefreshCcw, 
  Download,
  ShieldCheck,
  LogOut
} from "lucide-react"
import { useFirestore, useCollection, useUser, useAuth } from "@/firebase"
import { collection, query, orderBy, limit, Firestore } from "firebase/firestore"
import { signOut } from "firebase/auth"

export default function AdminDashboard() {
  const router = useRouter()
  const auth = useAuth()
  const db = useFirestore()
  const { user, loading: authLoading } = useUser()
  const [aiSummary, setAiSummary] = useState("")
  const [isSummarizing, setIsSummarizing] = useState(false)

  // Redirect if not logged in
  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/admin/login")
    }
  }, [user, authLoading, router])

  const feedbackQuery = useMemo(() => {
    if (!db) return null
    return query(collection(db, "feedback"), orderBy("createdAt", "desc"), limit(100))
  }, [db])

  const { data: feedbackEntries, loading: dataLoading } = useCollection<{
    id: string
    name: string
    age: number
    screenTime: number
    primaryHabit: string
    stressLevel: number
    sleepQuality: string
    suggestions: string
    createdAt: any
  }>(feedbackQuery)

  const stats = useMemo(() => {
    if (!feedbackEntries || feedbackEntries.length === 0) return {
      total: 0,
      avgScreenTime: 0,
      highUsageCount: 0,
      highRiskPercent: 0,
      habitDistribution: []
    }

    const total = feedbackEntries.length
    const avgScreenTime = feedbackEntries.reduce((acc, curr) => acc + curr.screenTime, 0) / total
    const highUsageCount = feedbackEntries.filter(f => f.screenTime > 8).length
    const highRiskPercent = Math.round((highUsageCount / total) * 100)

    const habits = feedbackEntries.reduce((acc: any, curr) => {
      acc[curr.primaryHabit] = (acc[curr.primaryHabit] || 0) + 1
      return acc
    }, {})

    const habitDistribution = Object.keys(habits).map(key => ({
      name: key.charAt(0).toUpperCase() + key.slice(1),
      value: habits[key],
      color: key === 'social' ? '#5450A5' : key === 'gaming' ? '#10b981' : key === 'streaming' ? '#f59e0b' : '#ef4444'
    }))

    return { total, avgScreenTime, highUsageCount, highRiskPercent, habitDistribution }
  }, [feedbackEntries])

  const generateSummary = async () => {
    if (!feedbackEntries || feedbackEntries.length === 0) return
    setIsSummarizing(true)
    try {
      const textEntries = feedbackEntries
        .filter(f => f.suggestions)
        .map(f => `Habit: ${f.primaryHabit}, Stress: ${f.stressLevel}, Suggestion: ${f.suggestions}`)
      
      if (textEntries.length === 0) {
        setAiSummary("Not enough detailed feedback to generate insights yet.")
        return
      }

      const response = await summarizeCommonWellnessProblems({
        feedbackEntries: textEntries.slice(0, 10)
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
    if (feedbackEntries && feedbackEntries.length > 0 && !aiSummary) {
      generateSummary()
    }
  }, [feedbackEntries])

  const handleLogout = async () => {
    if (auth) {
      await signOut(auth)
      router.push("/admin/login")
    }
  }

  if (authLoading || !user) return null

  return (
    <div className="min-h-screen bg-secondary/10 pb-20">
      <Navigation />
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold font-headline text-primary">Admin Analytics Dashboard</h1>
            <p className="text-muted-foreground flex items-center gap-2">
              <ShieldCheck className="h-4 w-4" /> 
              Authorized Access: {user.email}
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="rounded-full bg-white" onClick={handleLogout}>
              <LogOut className="mr-2 h-4 w-4" /> Sign Out
            </Button>
            <Button className="rounded-full" onClick={generateSummary} disabled={isSummarizing || stats.total === 0}>
              <RefreshCcw className={`mr-2 h-4 w-4 ${isSummarizing ? 'animate-spin' : ''}`} /> Refresh AI Insights
            </Button>
          </div>
        </div>

        {/* Top Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            { label: "Total Responses", value: stats.total, icon: Users, color: "bg-blue-500" },
            { label: "Avg. Screen Time", value: `${stats.avgScreenTime.toFixed(1)}h`, icon: Clock, color: "bg-purple-500" },
            { label: "High Screen Usage", value: stats.highUsageCount, icon: AlertTriangle, color: "bg-orange-500" },
            { label: "Risk Population", value: `${stats.highRiskPercent}%`, icon: AlertTriangle, color: "bg-red-500" },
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

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Charts Column */}
          <div className="lg:col-span-2 space-y-8">
            <Card className="border-none shadow-sm">
              <CardHeader>
                <CardTitle>Habit Distribution</CardTitle>
                <CardDescription>Primary digital habits reported by students.</CardDescription>
              </CardHeader>
              <CardContent className="h-[350px]">
                {stats.total > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={stats.habitDistribution}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip 
                        contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                      />
                      <Bar dataKey="value" fill="#5450A5" radius={[4, 4, 0, 0]}>
                        {stats.habitDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-full flex items-center justify-center text-muted-foreground">No data yet.</div>
                )}
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm overflow-hidden">
              <CardHeader>
                <CardTitle>Recent Feedback List</CardTitle>
                <CardDescription>The latest anonymous student submissions.</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <div className="max-h-[400px] overflow-auto">
                  <Table>
                    <TableHeader className="bg-muted/50 sticky top-0 z-10">
                      <TableRow>
                        <TableHead>Habit</TableHead>
                        <TableHead>Screen Time</TableHead>
                        <TableHead>Stress</TableHead>
                        <TableHead>Quality</TableHead>
                        <TableHead>Suggestions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {feedbackEntries?.map((entry) => (
                        <TableRow key={entry.id}>
                          <TableCell className="font-medium capitalize">{entry.primaryHabit}</TableCell>
                          <TableCell>{entry.screenTime}h</TableCell>
                          <TableCell>{entry.stressLevel}/10</TableCell>
                          <TableCell>{entry.sleepQuality}</TableCell>
                          <TableCell className="max-w-[200px] truncate" title={entry.suggestions}>
                            {entry.suggestions || "-"}
                          </TableCell>
                        </TableRow>
                      ))}
                      {(!feedbackEntries || feedbackEntries.length === 0) && (
                        <TableRow>
                          <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                            No feedback entries found.
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* AI Column */}
          <div className="space-y-8">
            <Card className="border-none shadow-lg bg-primary text-primary-foreground h-full flex flex-col">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="h-6 w-6 text-accent" />
                  AI Problem Summary
                </CardTitle>
                <CardDescription className="text-primary-foreground/70">
                  GenAI analysis of real student feedback trends.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                {isSummarizing ? (
                  <div className="space-y-4 animate-pulse">
                    <div className="h-4 bg-white/20 rounded w-3/4" />
                    <div className="h-4 bg-white/20 rounded w-full" />
                    <div className="h-4 bg-white/20 rounded w-5/6" />
                    <div className="h-4 bg-white/20 rounded w-2/3" />
                  </div>
                ) : (
                  <div className="prose prose-invert prose-sm leading-relaxed whitespace-pre-line opacity-90">
                    {aiSummary || "No summary available. Submit feedback and click refresh."}
                  </div>
                )}
              </CardContent>
              <CardFooter>
                <div className="p-4 bg-white/10 rounded-2xl w-full text-xs opacity-70">
                  Analysis based on the latest entries in your database.
                </div>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
