"use client"

import { useState, useEffect } from "react"
import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { CircleCheck, Trophy, Flame, Calendar as CalendarIcon, Smartphone, Heart, Zap } from "lucide-react"
import { cn } from "@/lib/utils"

const detoxDays = [
  { day: 1, title: "Study Focus", description: "No phone during study for 1 hour. Place your device in another room to maximize focus." },
  { day: 2, title: "Sleep Hygiene", description: "No phone 30 minutes before sleep. Read a physical book or meditate instead." },
  { day: 3, title: "Notification Audit", description: "Turn off unnecessary notifications. Silence social media alerts that aren't from real people." },
  { day: 4, title: "Deep Offline", description: "Spend 30 minutes completely offline. Go for a walk or engage in a non-digital hobby." },
  { day: 5, title: "Set Boundaries", description: "Use screen time limits. Set a hard limit for your most-used entertainment app." },
  { day: 6, title: "Real Connection", description: "Talk with friends or family offline. Have a meal or conversation without any screens present." },
  { day: 7, title: "Reflection", description: "Review your improvement. Journal about how your focus and mood changed this week." },
]

export default function DetoxTrackerPage() {
  const [completedDays, setCompletedDays] = useState<number[]>([])
  
  useEffect(() => {
    const saved = localStorage.getItem('detox_progress_v2')
    if (saved) setCompletedDays(JSON.parse(saved))
  }, [])

  const toggleDay = (day: number) => {
    const newProgress = completedDays.includes(day)
      ? completedDays.filter(d => d !== day)
      : [...completedDays, day].sort((a, b) => a - b)
    
    setCompletedDays(newProgress)
    localStorage.setItem('detox_progress_v2', JSON.stringify(newProgress))
  }

  const progressPercentage = Math.round((completedDays.length / 7) * 100)
  const isAllComplete = completedDays.length === 7

  return (
    <div className="min-h-screen bg-secondary/10 pb-20 pt-28">
      <Navigation />
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto space-y-16">
          {/* Header & Overall Stats */}
          <div className="flex flex-col lg:flex-row gap-12 items-center text-center lg:text-left">
            <div className="flex-[3] space-y-8 animate-in fade-in slide-in-from-left-8 duration-1000">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-100 text-orange-600 text-xs font-black uppercase tracking-[0.2em] shadow-sm">
                <Flame className="h-4 w-4" /> Habits Reset
              </div>
              <h1 className="text-5xl lg:text-8xl font-black font-headline text-foreground leading-tight tracking-tighter">7-Day <br/><span className="text-primary">Digital Detox</span></h1>
              <p className="text-2xl text-muted-foreground leading-relaxed max-w-2xl font-medium">
                Reclaim your attention. Complete daily micro-challenges to reset your relationship with technology.
              </p>
              <div className="flex flex-wrap justify-center lg:justify-start gap-6 pt-4">
                <div className="bg-white/80 backdrop-blur-sm rounded-[32px] p-6 shadow-xl border flex items-center gap-5 min-w-[200px] transition-transform hover:scale-105">
                  <div className="h-14 w-14 rounded-2xl bg-orange-100 flex items-center justify-center text-orange-600 shadow-inner">
                    <Flame className="h-8 w-8" />
                  </div>
                  <div>
                    <div className="text-xs font-black text-muted-foreground uppercase tracking-widest">Milestones</div>
                    <div className="font-black text-2xl">{completedDays.length}/7</div>
                  </div>
                </div>
                <div className="bg-white/80 backdrop-blur-sm rounded-[32px] p-6 shadow-xl border flex items-center gap-5 min-w-[200px] transition-transform hover:scale-105">
                  <div className="h-14 w-14 rounded-2xl bg-indigo-100 flex items-center justify-center text-indigo-600 shadow-inner">
                    <Zap className="h-8 w-8" />
                  </div>
                  <div>
                    <div className="text-xs font-black text-muted-foreground uppercase tracking-widest">Wellbeing</div>
                    <div className="font-black text-2xl">Improving</div>
                  </div>
                </div>
              </div>
            </div>

            <Card className="flex-1 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.1)] border-none bg-foreground text-white flex flex-col justify-center p-12 rounded-[56px] animate-in fade-in zoom-in duration-1000 delay-300">
              <div className="space-y-8 text-center">
                <div className="text-8xl font-black font-headline tracking-tighter">{progressPercentage}%</div>
                <div className="text-xs opacity-50 uppercase tracking-[0.3em] font-black">Current Completion</div>
                <Progress value={progressPercentage} className="h-4 bg-white/10" />
                {isAllComplete ? (
                  <div className="flex items-center justify-center gap-2 pt-4 text-accent font-black animate-bounce text-lg">
                    <Trophy className="h-7 w-7" /> Challenge Master!
                  </div>
                ) : (
                  <p className="text-sm opacity-60 font-medium">Keep pushing, you're doing amazing!</p>
                )}
              </div>
            </Card>
          </div>

          {/* Daily Checklist Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {detoxDays.map((challenge, i) => {
              const isCompleted = completedDays.includes(challenge.day)
              return (
                <Card 
                  key={challenge.day}
                  className={cn(
                    "relative overflow-hidden cursor-pointer transition-all duration-500 border-4 animate-in fade-in slide-in-from-bottom-8",
                    isCompleted 
                      ? "bg-primary/5 border-primary shadow-2xl scale-[1.03]" 
                      : "bg-white border-transparent shadow-lg hover:border-primary/20 hover:-translate-y-2"
                  )}
                  style={{ animationDelay: `${i * 100}ms` }}
                  onClick={() => toggleDay(challenge.day)}
                >
                  <div className={cn(
                    "absolute top-0 right-0 w-16 h-16 flex items-center justify-center transition-transform duration-500",
                    isCompleted ? "translate-x-0" : "translate-x-full"
                  )}>
                    <div className="bg-primary text-white p-3 rounded-bl-[24px] shadow-xl">
                      <CircleCheck className="h-6 w-6" />
                    </div>
                  </div>

                  <CardHeader className="pt-10 px-8">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[10px] font-black uppercase tracking-[0.3em] text-accent px-4 py-1.5 bg-accent/10 rounded-full">Day {challenge.day}</span>
                    </div>
                    <CardTitle className="text-2xl font-black leading-tight">{challenge.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="px-8 pb-4">
                    <p className="text-muted-foreground text-sm leading-relaxed min-h-[80px] font-medium">
                      {challenge.description}
                    </p>
                  </CardContent>
                  <div className="p-8 pt-0">
                    <Button 
                      variant={isCompleted ? "default" : "outline"} 
                      className={cn("w-full rounded-full h-12 font-black transition-all", isCompleted && "bg-accent hover:bg-accent/90")}
                    >
                      {isCompleted ? "Done" : "Mark as Complete"}
                    </Button>
                  </div>
                </Card>
              )
            })}
          </div>

          <div className="text-center bg-white/50 backdrop-blur-sm p-16 rounded-[64px] border-4 border-dashed border-primary/10">
            <CalendarIcon className="h-16 w-16 text-primary/20 mx-auto mb-6" />
            <h3 className="text-3xl font-black mb-4 tracking-tight">Consistency is your Power</h3>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto leading-relaxed font-medium">
              Small daily resets lead to massive long-term cognitive improvements. If you miss a day, simply resume tomorrow.
            </p>
            {completedDays.length > 0 && (
              <Button 
                variant="ghost" 
                className="mt-10 text-destructive hover:text-destructive hover:bg-destructive/10 rounded-full font-black px-8"
                onClick={(e) => {
                  e.stopPropagation()
                  if(confirm("Start your journey fresh?")) {
                    setCompletedDays([])
                    localStorage.removeItem('detox_progress_v2')
                  }
                }}
              >
                Reset Challenge Progress
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}