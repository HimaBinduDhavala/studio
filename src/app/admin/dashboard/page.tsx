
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
  Cell,
  LineChart,
  Line
} from "recharts"
import { summarizeCommonWellnessProblems } from "@/ai/flows/summarize-common-wellness-problems-flow"
import { 
  Users, 
  Clock, 
  AlertTriangle, 
  Sparkles, 
  RefreshCcw, 
  ShieldCheck, 
  LogOut,
  TrendingUp,
  Brain,
  MessageSquare
} from "lucide-react"
import { useFirestore, useCollection, useUser, useAuth } from "@/firebase"
import { collection, query, orderBy, limit } from "firebase/firestore"
import { signOut } from "firebase/auth"

export default function AdminDashboard() {
  const router = useRouter()
  const auth = useAuth()
  const db = useFirestore()
  const { user, loading: authLoading } = useUser()
  const [aiSummary, setAiSummary] = useState("")
  const [isSummarizing, setIsSummarizing] = useState(false)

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
      avgStress: 0,
      habitDistribution: [],
      stressDistribution: []
    }

    const total = feedbackEntries.length
    const avgScreenTime = feedbackEntries.reduce((acc, curr) => acc + curr.screenTime, 0) / total
    const highUsageCount = feedbackEntries.filter(f => f.screenTime > 8).length
    const avgStress = feedbackEntries.reduce((acc, curr) => acc + curr.stressLevel, 0) / total

    const habitMap = feedbackEntries.reduce((acc: any, curr) => {
      acc[curr.primaryHabit] = (acc[curr.primaryHabit] || 0) + 1
      return acc
    }, {})

    const habitDistribution = Object.keys(habitMap).map(key => ({
      name: key.charAt(0).toUpperCase() + key.slice(1),
      value: habitMap[key],
      color: key === 'social' ? '#6366f1' : key === 'gaming' ? '#10b981' : key === 'streaming' ? '#f59e0b' : '#ef4444'
    }))

    // Stress distribution for chart
    const stressMap = feedbackEntries.reduce((acc: any, curr) => {
      acc[curr.stressLevel] = (acc[curr.stressLevel] || 0) + 1
      return acc
    }, {})

    const stressDistribution = Array.from({ length: 10 }, (_, i) => ({
      level: i + 1,
      count: stressMap[i + 1] || 0
    }))

    return { total, avgScreenTime, highUsageCount, avgStress, habitDistribution, stressDistribution }
  }, [feedbackEntries])

  const generateSummary = async () => {
    if (!feedbackEntries || feedbackEntries.length === 0) return
    setIsSummarizing(true)
    try {
      const textEntries = feedbackEntries
        .filter(f => f.suggestions)
        .map(f => `Habit: ${f.primaryHabit}, Stress: ${f.stressLevel}, Suggestion: ${f.suggestions}`)
      
      if (textEntries.length === 0) {
        setAiSummary("Not enough qualitative feedback to analyze trends.")
      } else {
        const response = await summarizeCommonWellnessProblems({
          feedbackEntries: textEntries.slice(0, 15)
        })
        setAiSummary(response.summary)
      }
    } catch (error) {
      setAiSummary("AI Analysis unavailable at this moment.")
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
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div className="space-y-1">
            <h1 className="text-4xl font-bold font-headline text-primary tracking-tight">Wellness Dashboard</h1>
            <div className="flex items-center gap-3 text-muted-foreground">
              <ShieldCheck className="h-4 w-4 text-green-500" /> 
              <span className="text-sm font-medium">Logged in as {user.email}</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="rounded-full bg-white shadow-sm border-none" onClick={handleLogout}>
              <LogOut className="mr-2 h-4 w-4" /> Sign Out
            </Button>
            <Button className="rounded-full shadow-lg" onClick={generateSummary} disabled={isSummarizing || stats.total === 0}>
              <RefreshCcw className={`mr-2 h-4 w-4 ${isSummarizing ? 'animate-spin' : ''}`} /> 
              {isSummarizing ? 'Analyzing...' : 'Refresh AI Analysis'}
            </Button>
          </div>
        </header>

        {/* Vital Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {[
            { label: "Total Feedback", value: stats.total, icon: Users, color: "bg-indigo-500", desc: "Total submissions" },
            { label: "Avg. Screen Time", value: `${stats.avgScreenTime.toFixed(1)}h`, icon: Clock, color: "bg-emerald-500", desc: "Daily average" },
            { label: "Avg. Stress Level", value: `${stats.avgStress.toFixed(1)}/10`, icon: Brain, color: "bg-amber-500", desc: "Mental wellbeing" },
            { label: "High Risk Users", value: stats.highUsageCount, icon: AlertTriangle, color: "bg-rose-500", desc: "> 8h screen time" },
          ].map((stat, i) => (
            <Card key={i} className="border-none shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`${stat.color} p-3 rounded-2xl text-white shadow-inner`}>
                    <stat.icon className="h-6 w-6" />
                  </div>
                  <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">{stat.desc}</span>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-muted-foreground">{stat.label}</h3>
                  <p className="text-3xl font-bold tracking-tight mt-1">{stat.value}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">
          {/* Main Visuals */}
          <div className="lg:col-span-2 space-y-8">
            <Card className="border-none shadow-sm overflow-hidden">
              <CardHeader className="bg-white/50 border-b">
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-primary" /> Habit Distribution
                </CardTitle>
                <CardDescription>Breakdown of primary digital habits reported.</CardDescription>
              </CardHeader>
              <CardContent className="h-[350px] pt-6">
                {stats.total > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={stats.habitDistribution}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fontWeight: 500 }} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
                      <Tooltip 
                        contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }}
                        cursor={{ fill: 'transparent' }}
                      />
                      <Bar dataKey="value" radius={[10, 10, 0, 0]}>
                        {stats.habitDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-full flex items-center justify-center text-muted-foreground font-medium">No data points available yet.</div>
                )}
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm overflow-hidden">
              <CardHeader className="bg-white/50 border-b">
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-orange-500" /> Stress Intensity
                </CardTitle>
                <CardDescription>Frequency of reported stress levels (1-10).</CardDescription>
              </CardHeader>
              <CardContent className="h-[300px] pt-6">
                {stats.total > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={stats.stressDistribution}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                      <XAxis dataKey="level" axisLine={false} tickLine={false} />
                      <YAxis axisLine={false} tickLine={false} />
                      <Tooltip 
                        contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="count" 
                        stroke="#f59e0b" 
                        strokeWidth={4} 
                        dot={{ r: 6, fill: '#f59e0b', strokeWidth: 0 }} 
                        activeDot={{ r: 8 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-full flex items-center justify-center text-muted-foreground font-medium">No data points available.</div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* AI Insights Sidebar */}
          <div className="space-y-8">
            <Card className="border-none shadow-lg bg-primary text-primary-foreground min-h-[400px] flex flex-col">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-2 text-2xl">
                  <Sparkles className="h-6 w-6 text-yellow-400" />
                  AI Summary
                </CardTitle>
                <CardDescription className="text-primary-foreground/70 text-sm">
                  Neural analysis of common problems and suggestions.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1 px-6">
                {isSummarizing ? (
                  <div className="space-y-4 animate-pulse pt-4">
                    <div className="h-4 bg-white/20 rounded-full w-3/4" />
                    <div className="h-4 bg-white/20 rounded-full w-full" />
                    <div className="h-4 bg-white/20 rounded-full w-5/6" />
                    <div className="h-4 bg-white/20 rounded-full w-4/5" />
                  </div>
                ) : (
                  <div className="prose prose-invert prose-sm leading-relaxed whitespace-pre-line opacity-90 font-medium">
                    {aiSummary || "Submit feedback to see automated community health insights."}
                  </div>
                )}
              </CardContent>
              <CardFooter className="bg-black/10 p-6">
                <div className="flex items-center gap-3 w-full">
                  <div className="bg-white/20 p-2 rounded-xl">
                    <MessageSquare className="h-4 w-4" />
                  </div>
                  <p className="text-xs font-medium opacity-80 leading-snug">
                    Insights generated using GenAI processing the latest 15 submissions.
                  </p>
                </div>
              </CardFooter>
            </Card>
          </div>
        </div>

        {/* Detailed Feedback Table */}
        <Card className="border-none shadow-sm overflow-hidden bg-white/50">
          <CardHeader className="flex flex-row items-center justify-between border-b px-8 py-6">
            <div>
              <CardTitle className="text-xl">Feedback Registry</CardTitle>
              <CardDescription>Complete log of anonymous student responses.</CardDescription>
            </div>
            <div className="bg-primary/5 px-4 py-2 rounded-full">
              <span className="text-xs font-bold text-primary uppercase tracking-widest">{stats.total} Entries Found</span>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader className="bg-secondary/50">
                  <TableRow className="hover:bg-transparent border-none">
                    <TableHead className="px-8 font-bold">Habit</TableHead>
                    <TableHead className="font-bold">Usage</TableHead>
                    <TableHead className="font-bold">Stress</TableHead>
                    <TableHead className="font-bold">Sleep</TableHead>
                    <TableHead className="px-8 font-bold">Suggestions & Impacts</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {feedbackEntries?.map((entry) => (
                    <TableRow key={entry.id} className="border-b border-secondary/50 transition-colors">
                      <TableCell className="px-8 py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-tighter ${
                          entry.primaryHabit === 'social' ? 'bg-indigo-100 text-indigo-700' :
                          entry.primaryHabit === 'gaming' ? 'bg-emerald-100 text-emerald-700' :
                          entry.primaryHabit === 'streaming' ? 'bg-amber-100 text-amber-700' : 'bg-gray-100 text-gray-700'
                        }`}>
                          {entry.primaryHabit}
                        </span>
                      </TableCell>
                      <TableCell className="font-medium text-slate-700">{entry.screenTime} hrs</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className={`h-2 w-2 rounded-full ${entry.stressLevel > 7 ? 'bg-red-500' : entry.stressLevel > 4 ? 'bg-yellow-500' : 'bg-green-500'}`} />
                          <span className="font-bold">{entry.stressLevel}/10</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-slate-600 italic">{entry.sleepQuality}</TableCell>
                      <TableCell className="px-8 max-w-[400px]">
                        <p className="text-sm text-slate-500 leading-relaxed truncate hover:whitespace-normal cursor-help" title={entry.suggestions}>
                          {entry.suggestions || "No specific comments provided."}
                        </p>
                      </TableCell>
                    </TableRow>
                  ))}
                  {(!feedbackEntries || feedbackEntries.length === 0) && (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center py-20">
                        <div className="flex flex-col items-center gap-2 text-muted-foreground opacity-50">
                          <Users className="h-12 w-12" />
                          <p className="text-lg font-medium">Awaiting first responses...</p>
                        </div>
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
