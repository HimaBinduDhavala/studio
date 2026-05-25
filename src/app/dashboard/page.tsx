
"use client"

import { useState, useMemo } from "react"
import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  LineChart, Line, AreaChart, Area, PieChart, Pie, Cell, Legend
} from "recharts"
import { 
  Clock, Activity, Flame, Trophy, TrendingUp, Brain, 
  Gamepad2, Share2, BookOpen, Calendar, ArrowRight, Plus
} from "lucide-react"
import { useUser, useFirestore, useCollection } from "@/firebase"
import { collection, query, where } from "firebase/firestore"
import Link from "next/link"
import { format, subDays, isSameDay, parseISO } from "date-fns"

export default function UserDashboard() {
  const { user, loading: authLoading } = useUser()
  const firestore = useFirestore()

  // Simplified query to avoid the need for composite indexes
  const analyticsQuery = useMemo(() => {
    if (!user || !firestore) return null
    return query(
      collection(firestore, "userAnalytics"),
      where("userId", "==", user.uid)
    )
  }, [user, firestore])

  const { data: rawAnalyticsData, loading: dataLoading } = useCollection<any>(analyticsQuery)

  // Sort data client-side to handle the missing index issue
  const analyticsData = useMemo(() => {
    if (!rawAnalyticsData) return []
    return [...rawAnalyticsData].sort((a, b) => b.date.localeCompare(a.date))
  }, [rawAnalyticsData])

  // Generate 7 days of display data (with defaults if missing)
  const chartData = useMemo(() => {
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const d = subDays(new Date(), 6 - i)
      const dateStr = format(d, "yyyy-MM-dd")
      const record = analyticsData?.find((r: any) => r.date === dateStr)
      
      return {
        day: format(d, "EEE"),
        date: dateStr,
        screenTime: record?.screenTime || 0,
        wellnessScore: record?.wellnessScore || 0,
        gaming: record?.gamingHours || 0,
        social: record?.socialHours || 0,
        study: record?.studyHours || 0,
        isDemo: !record
      }
    })
    return last7Days
  }, [analyticsData])

  const currentStats = useMemo(() => {
    if (!analyticsData || analyticsData.length === 0) return {
      avgScreen: 0,
      avgWellness: 0,
      streak: 0,
      focusScore: 0
    }

    const latest = analyticsData[0]
    const recent7 = analyticsData.slice(0, 7)
    const avgScreen = recent7.reduce((acc, curr) => acc + curr.screenTime, 0) / recent7.length
    const avgWellness = recent7.reduce((acc, curr) => acc + curr.wellnessScore, 0) / recent7.length
    
    // Calculate streak
    let streak = 0
    for (let i = 0; i < 30; i++) { // Check up to last 30 days
      const d = subDays(new Date(), i)
      if (analyticsData.some(r => r.date === format(d, "yyyy-MM-dd"))) {
        streak++
      } else {
        // Only break if it's not today (allow for today to be missing if we haven't logged yet)
        if (i > 0) break
      }
    }

    return {
      avgScreen,
      avgWellness,
      streak,
      focusScore: latest.studyHours > 2 ? 85 : 45
    }
  }, [analyticsData])

  const activityDistribution = useMemo(() => {
    if (!analyticsData || analyticsData.length === 0) return []
    const latest = analyticsData[0]
    return [
      { name: 'Gaming', value: latest.gamingHours || 0, color: '#10b981' },
      { name: 'Social', value: latest.socialHours || 0, color: '#6366f1' },
      { name: 'Study', value: latest.studyHours || 0, color: '#f59e0b' }
    ].filter(a => a.value > 0)
  }, [analyticsData])

  if (authLoading) return null

  if (!user) {
    return (
      <div className="min-h-screen bg-secondary/10 flex flex-col">
        <Navigation />
        <div className="flex-1 flex items-center justify-center p-4">
          <Card className="max-w-md w-full border-none shadow-2xl p-12 text-center rounded-[48px] bg-white">
            <div className="h-20 w-20 bg-primary/10 text-primary rounded-[28px] flex items-center justify-center mx-auto mb-8">
              <Activity className="h-10 w-10" />
            </div>
            <h2 className="text-3xl font-black mb-4">Track Your Journey</h2>
            <p className="text-muted-foreground mb-10 font-medium">Create an account to start your daily wellness log and unlock visual progress tracking.</p>
            <Button size="lg" className="w-full rounded-full h-16 text-lg font-bold shadow-xl" asChild>
              <Link href="/admin/login">Join MindfulScreen</Link>
            </Button>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-secondary/10 pb-20 pt-28">
      <Navigation />
      <div className="container mx-auto px-4 max-w-7xl">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div className="space-y-1">
            <h1 className="text-5xl font-black font-headline text-foreground tracking-tighter">My Progress</h1>
            <p className="text-muted-foreground font-bold uppercase tracking-widest text-[10px]">Real-time Digital Wellness Insights</p>
          </div>
          <Button className="rounded-full h-14 px-8 shadow-xl shadow-primary/20 btn-hover-effect" asChild>
            <Link href="/assessment">
              <Plus className="mr-2 h-5 w-5" /> Log Today's Entry
            </Link>
          </Button>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {[
            { label: "Activity Streak", value: `${currentStats.streak} Days`, icon: Flame, color: "bg-orange-500", desc: "Consistency Goal" },
            { label: "Avg Screen Time", value: `${currentStats.avgScreen.toFixed(1)}h`, icon: Clock, color: "bg-primary", desc: "Last 7 Days" },
            { label: "Wellness Index", value: `${currentStats.avgWellness.toFixed(0)}%`, icon: Brain, color: "bg-indigo-500", desc: "Mental Balance" },
            { label: "Focus Score", value: `${currentStats.focusScore}%`, icon: Trophy, color: "bg-emerald-500", desc: "Deep Study Effort" },
          ].map((stat, i) => (
            <Card key={i} className="border-none shadow-xl bg-white/80 backdrop-blur-md rounded-[32px] overflow-hidden group hover:-translate-y-2 transition-all">
              <CardContent className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <div className={`${stat.color} p-4 rounded-2xl text-white shadow-lg`}>
                    <stat.icon className="h-6 w-6" />
                  </div>
                  <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest opacity-60">{stat.desc}</span>
                </div>
                <div>
                  <h3 className="text-xs font-black text-muted-foreground uppercase tracking-widest mb-1">{stat.label}</h3>
                  <p className="text-4xl font-black tracking-tighter">{stat.value}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Daily Screen Time Chart */}
          <Card className="lg:col-span-2 border-none shadow-xl bg-white/90 backdrop-blur-xl rounded-[40px] overflow-hidden">
            <CardHeader className="px-10 py-8 border-b bg-secondary/20">
              <CardTitle className="text-2xl font-black flex items-center gap-3">
                <TrendingUp className="h-6 w-6 text-primary" /> Daily Usage Analysis
              </CardTitle>
              <CardDescription className="text-sm font-medium">Comparison of screen time across the past week.</CardDescription>
            </CardHeader>
            <CardContent className="h-[400px] p-8">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 11, fontWeight: 900, fill: '#64748b' }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fontWeight: 700, fill: '#94a3b8' }} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.15)', padding: '16px' }}
                    cursor={{ fill: 'rgba(99, 102, 241, 0.05)', radius: 12 }}
                  />
                  <Bar dataKey="screenTime" name="Screen Time (h)" radius={[12, 12, 0, 0]} barSize={40} fill="#6366f1" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Activity Breakdown */}
          <Card className="border-none shadow-xl bg-white/90 backdrop-blur-xl rounded-[40px] overflow-hidden">
            <CardHeader className="px-10 py-8 border-b bg-secondary/20">
              <CardTitle className="text-2xl font-black">Today's Focus</CardTitle>
              <CardDescription className="text-sm font-medium">Breakdown of specific activities logged.</CardDescription>
            </CardHeader>
            <CardContent className="h-[400px] p-8 flex flex-col items-center justify-center">
              {activityDistribution.length > 0 ? (
                <>
                  <ResponsiveContainer width="100%" height={250}>
                    <PieChart>
                      <Pie
                        data={activityDistribution}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={100}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {activityDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="grid grid-cols-1 w-full gap-4 mt-8">
                    {activityDistribution.map((a, i) => (
                      <div key={i} className="flex items-center justify-between bg-secondary/30 p-4 rounded-2xl border">
                        <div className="flex items-center gap-3">
                          <div className="h-3 w-3 rounded-full" style={{ backgroundColor: a.color }} />
                          <span className="font-bold text-sm">{a.name}</span>
                        </div>
                        <span className="font-black">{a.value}h</span>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <div className="text-center space-y-4 opacity-30">
                  <Activity className="h-16 w-16 mx-auto" />
                  <p className="font-black uppercase tracking-widest text-xs">No activity logged today</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Wellness Progress Chart */}
          <Card className="lg:col-span-3 border-none shadow-xl bg-white/90 backdrop-blur-xl rounded-[40px] overflow-hidden">
            <CardHeader className="px-10 py-8 border-b bg-secondary/20">
              <CardTitle className="text-2xl font-black flex items-center gap-3">
                <Brain className="h-6 w-6 text-indigo-500" /> Wellness Recovery Trend
              </CardTitle>
              <CardDescription className="text-sm font-medium">Visualization of your digital health index over time.</CardDescription>
            </CardHeader>
            <CardContent className="h-[300px] p-8">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorWellness" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontWeight: 800 }} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.15)' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="wellnessScore" 
                    name="Wellness Index"
                    stroke="#6366f1" 
                    fillOpacity={1} 
                    fill="url(#colorWellness)" 
                    strokeWidth={4}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Action Call */}
        <div className="mt-12 bg-primary p-12 rounded-[56px] text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl overflow-hidden relative group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 transition-transform group-hover:scale-150 duration-700" />
          <div className="relative z-10 space-y-2">
            <h2 className="text-4xl font-black tracking-tighter leading-none">Ready for more focus?</h2>
            <p className="text-primary-foreground/70 font-bold uppercase tracking-widest text-[10px]">Challenge yourself to a screen-free day</p>
          </div>
          <Button variant="outline" className="relative z-10 rounded-full h-16 px-10 text-lg font-black bg-white text-primary border-none hover:bg-slate-50 shadow-xl" asChild>
            <Link href="/detox">Launch Detox Challenge <ArrowRight className="ml-2 h-5 w-5" /></Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
