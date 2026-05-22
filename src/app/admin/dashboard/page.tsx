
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
  MessageSquare,
  Info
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
    primaryHabits: string[]
    otherHabitDetail: string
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
      // Handle potential legacy data where primaryHabit was a string
      const habits = Array.isArray(curr.primaryHabits) ? curr.primaryHabits : [curr.primaryHabits].filter(Boolean)
      habits.forEach(habit => {
        acc[habit] = (acc[habit] || 0) + 1
      })
      return acc
    }, {})

    const habitDistribution = Object.keys(habitMap).map(key => ({
      name: key.charAt(0).toUpperCase() + key.slice(1),
      value: habitMap[key],
      color: key === 'social' ? '#6366f1' : key === 'gaming' ? '#10b981' : key === 'streaming' ? '#f59e0b' : key === 'distraction' ? '#ef4444' : '#94a3b8'
    }))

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
        .map(f => `Habits: ${Array.isArray(f.primaryHabits) ? f.primaryHabits.join(', ') : f.primaryHabits}, Stress: ${f.stressLevel}, Suggestion: ${f.suggestions}`)
      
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
    <div className="min-h-screen bg-secondary/10 pb-20 pt-28">
      <Navigation />
      <div className="container mx-auto px-4 max-w-7xl">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12 animate-in fade-in slide-in-from-top-4 duration-700">
          <div className="space-y-1">
            <h1 className="text-5xl font-black font-headline text-primary tracking-tighter">Wellness Analytics</h1>
            <div className="flex items-center gap-3 text-muted-foreground">
              <ShieldCheck className="h-4 w-4 text-emerald-500" /> 
              <span className="text-xs font-black uppercase tracking-widest">{user.email}</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="outline" className="rounded-full h-12 px-6 border-2 font-bold" onClick={handleLogout}>
              <LogOut className="mr-2 h-4 w-4" /> Sign Out
            </Button>
            <Button className="rounded-full h-12 px-6 shadow-xl btn-hover-effect" onClick={generateSummary} disabled={isSummarizing || stats.total === 0}>
              <RefreshCcw className={`mr-2 h-4 w-4 ${isSummarizing ? 'animate-spin' : ''}`} /> 
              {isSummarizing ? 'Analyzing...' : 'Refresh Insights'}
            </Button>
          </div>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {[
            { label: "Total Submissions", value: stats.total, icon: Users, color: "bg-primary", desc: "Growth +12%" },
            { label: "Daily Avg Time", value: `${stats.avgScreenTime.toFixed(1)}h`, icon: Clock, color: "bg-emerald-500", desc: "Campus Average" },
            { label: "Stress Metric", value: `${stats.avgStress.toFixed(1)}/10`, icon: Brain, color: "bg-amber-500", desc: "Median Level" },
            { label: "High Usage Alerts", value: stats.highUsageCount, icon: AlertTriangle, color: "bg-rose-500", desc: "Immediate Action" },
          ].map((stat, i) => (
            <Card key={i} className="border-none shadow-xl bg-white/80 backdrop-blur-md rounded-[32px] overflow-hidden group hover:-translate-y-2 transition-all duration-500">
              <CardContent className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <div className={`${stat.color} p-4 rounded-2xl text-white shadow-lg transition-transform group-hover:scale-110 group-hover:rotate-3`}>
                    <stat.icon className="h-6 w-6" />
                  </div>
                  <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest opacity-60">{stat.desc}</span>
                </div>
                <div>
                  <h3 className="text-sm font-black text-muted-foreground uppercase tracking-widest mb-1">{stat.label}</h3>
                  <p className="text-4xl font-black tracking-tighter">{stat.value}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mb-12">
          <div className="lg:col-span-2 space-y-10">
            <Card className="border-none shadow-xl bg-white/90 backdrop-blur-xl rounded-[40px] overflow-hidden">
              <CardHeader className="px-10 py-8 border-b bg-secondary/20">
                <CardTitle className="text-2xl font-black flex items-center gap-3">
                  <TrendingUp className="h-6 w-6 text-primary" /> Habit Frequency
                </CardTitle>
                <CardDescription className="text-sm font-medium">Breakdown of digital addiction triggers reported by students.</CardDescription>
              </CardHeader>
              <CardContent className="h-[400px] p-8">
                {stats.total > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={stats.habitDistribution}>
                      <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="#e2e8f0" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 11, fontWeight: 900, fill: '#64748b' }} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fontWeight: 700, fill: '#94a3b8' }} />
                      <Tooltip 
                        contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.15)', padding: '16px' }}
                        cursor={{ fill: 'rgba(99, 102, 241, 0.05)', radius: 12 }}
                      />
                      <Bar dataKey="value" radius={[12, 12, 0, 0]} barSize={40}>
                        {stats.habitDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-full flex items-center justify-center text-muted-foreground font-bold italic opacity-30">Awaiting data stream...</div>
                )}
              </CardContent>
            </Card>

            <Card className="border-none shadow-xl bg-white/90 backdrop-blur-xl rounded-[40px] overflow-hidden">
              <CardHeader className="px-10 py-8 border-b bg-secondary/20">
                <CardTitle className="text-2xl font-black flex items-center gap-3">
                  <TrendingUp className="h-6 w-6 text-amber-500" /> Stress Mapping
                </CardTitle>
                <CardDescription className="text-sm font-medium">Distribution of student mental workload reports.</CardDescription>
              </CardHeader>
              <CardContent className="h-[300px] p-8">
                {stats.total > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={stats.stressDistribution}>
                      <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="#e2e8f0" />
                      <XAxis dataKey="level" axisLine={false} tickLine={false} tick={{ fontWeight: 800 }} />
                      <YAxis axisLine={false} tickLine={false} />
                      <Tooltip 
                        contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.15)' }}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="count" 
                        stroke="#f59e0b" 
                        strokeWidth={6} 
                        dot={{ r: 8, fill: '#f59e0b', strokeWidth: 0, shadow: '0 4px 6px rgba(0,0,0,0.1)' }} 
                        activeDot={{ r: 10, strokeWidth: 4, stroke: 'white' }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-full flex items-center justify-center text-muted-foreground font-bold">No data points.</div>
                )}
              </CardContent>
            </Card>
          </div>

          <div className="space-y-10">
            <Card className="border-none shadow-2xl bg-primary text-primary-foreground rounded-[48px] min-h-[500px] flex flex-col relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-150 duration-700" />
              <CardHeader className="p-10 pb-6">
                <CardTitle className="flex items-center gap-3 text-3xl font-black">
                  <Sparkles className="h-8 w-8 text-yellow-300 animate-pulse" /> AI Synthesis
                </CardTitle>
                <CardDescription className="text-primary-foreground/60 font-bold uppercase tracking-widest text-[10px]">
                  Real-time Neural Analysis
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1 px-10">
                {isSummarizing ? (
                  <div className="space-y-6 animate-pulse pt-6">
                    <div className="h-4 bg-white/20 rounded-full w-3/4" />
                    <div className="h-4 bg-white/20 rounded-full w-full" />
                    <div className="h-4 bg-white/20 rounded-full w-5/6" />
                    <div className="h-4 bg-white/20 rounded-full w-2/3" />
                  </div>
                ) : (
                  <div className="text-primary-foreground/90 font-medium leading-relaxed italic text-lg whitespace-pre-line">
                    {aiSummary || "Aggregate feedback to unlock deep community insights."}
                  </div>
                )}
              </CardContent>
              <CardFooter className="bg-black/10 p-10 flex items-start gap-4">
                <div className="bg-white/20 p-3 rounded-2xl shrink-0">
                  <Info className="h-5 w-5" />
                </div>
                <p className="text-[11px] font-bold opacity-70 leading-snug uppercase tracking-wider">
                  Aggregated from the latest {feedbackEntries?.length || 0} student submissions.
                </p>
              </CardFooter>
            </Card>
          </div>
        </div>

        <Card className="border-none shadow-xl bg-white/90 backdrop-blur-xl rounded-[48px] overflow-hidden">
          <CardHeader className="px-12 py-10 border-b flex flex-row items-center justify-between">
            <div className="space-y-1">
              <CardTitle className="text-3xl font-black tracking-tight">Student Voice Registry</CardTitle>
              <CardDescription className="text-base font-medium">Complete anonymous response log for deep-dive auditing.</CardDescription>
            </div>
            <div className="bg-primary/10 text-primary px-6 py-3 rounded-full border border-primary/20">
              <span className="text-xs font-black uppercase tracking-[0.2em]">{stats.total} Entries Found</span>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader className="bg-secondary/30">
                  <TableRow className="hover:bg-transparent border-none">
                    <TableHead className="px-12 font-black uppercase tracking-widest text-[10px]">User Focus</TableHead>
                    <TableHead className="font-black uppercase tracking-widest text-[10px]">Usage</TableHead>
                    <TableHead className="font-black uppercase tracking-widest text-[10px]">Wellness</TableHead>
                    <TableHead className="font-black uppercase tracking-widest text-[10px]">Sleep</TableHead>
                    <TableHead className="px-12 font-black uppercase tracking-widest text-[10px]">Qualitative Feedback</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {feedbackEntries?.map((entry) => {
                    const habits = Array.isArray(entry.primaryHabits) ? entry.primaryHabits : [entry.primaryHabits].filter(Boolean)
                    return (
                      <TableRow key={entry.id} className="border-b border-secondary/50 transition-colors group">
                        <TableCell className="px-12 py-6">
                          <div className="flex flex-wrap gap-2">
                            {habits.map((habit, idx) => (
                              <span key={idx} className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter ${
                                habit === 'social' ? 'bg-indigo-100 text-indigo-700' :
                                habit === 'gaming' ? 'bg-emerald-100 text-emerald-700' :
                                habit === 'streaming' ? 'bg-amber-100 text-amber-700' : 
                                habit === 'distraction' ? 'bg-rose-100 text-rose-700' : 'bg-slate-100 text-slate-700'
                              }`}>
                                {habit === 'other' && entry.otherHabitDetail ? entry.otherHabitDetail : habit}
                              </span>
                            ))}
                          </div>
                        </TableCell>
                        <TableCell className="font-bold text-slate-700 text-lg">{entry.screenTime}h</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <div className={`h-3 w-3 rounded-full shadow-sm ${entry.stressLevel > 7 ? 'bg-rose-500 animate-pulse' : entry.stressLevel > 4 ? 'bg-amber-500' : 'bg-emerald-500'}`} />
                            <span className="font-black text-slate-800">{entry.stressLevel}/10</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-slate-500 font-bold italic text-sm">{entry.sleepQuality}</TableCell>
                        <TableCell className="px-12 py-6 max-w-[500px]">
                          <p className="text-sm font-medium text-slate-600 leading-relaxed line-clamp-2 group-hover:line-clamp-none transition-all cursor-help" title={entry.suggestions}>
                            {entry.suggestions || "No specific qualitative data provided."}
                          </p>
                        </TableCell>
                      </TableRow>
                    )
                  })}
                  {(!feedbackEntries || feedbackEntries.length === 0) && (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center py-32">
                        <div className="flex flex-col items-center gap-4 text-muted-foreground opacity-30">
                          <MessageSquare className="h-16 w-16" />
                          <p className="text-xl font-black uppercase tracking-widest">Listening for first pulse...</p>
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
