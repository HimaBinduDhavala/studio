"use client"

import { useState, useEffect } from "react"
import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { CircleCheck, Trophy, Flame, Calendar as CalendarIcon, Smartphone, Heart } from "lucide-react"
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
  
  // Load progress from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('detox_progress_v2')
    if (saved) {
      setCompletedDays(JSON.parse(saved))
    }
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
    <div className="min-h-screen bg-background pb-20">
      <Navigation />
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto space-y-12">
          {/* Header & Overall Stats */}
          <div className="flex flex-col lg:flex-row gap-8 items-stretch">
            <div className="flex-[2] space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
                <Flame className="h-3 w-3" /> Habit Reset
              </div>
              <h1 className="text-4xl font-bold font-headline text-primary">7-Day Digital Detox</h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Take back control of your attention. Complete these daily challenges to reset your relationship with technology.
              </p>
              <div className="pt-4 flex flex-wrap gap-4">
                <div className="bg-white rounded-2xl p-4 shadow-sm border flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-orange-100 flex items-center justify-center text-orange-600">
                    <Flame className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Milestones</div>
                    <div className="font-bold text-lg">{completedDays.length} / 7 Completed</div>
                  </div>
                </div>
                <div className="bg-white rounded-2xl p-4 shadow-sm border flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-indigo-100 flex items-center justify-center text-indigo-600">
                    <Heart className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Well-being</div>
                    <div className="font-bold text-lg">Improving</div>
                  </div>
                </div>
              </div>
            </div>

            <Card className="flex-1 shadow-xl border-none bg-primary text-primary-foreground flex flex-col justify-center p-8">
              <div className="space-y-4 text-center">
                <div className="text-5xl font-bold font-headline">{progressPercentage}%</div>
                <div className="text-sm opacity-80 uppercase tracking-widest font-bold">Detox Progress</div>
                <Progress value={progressPercentage} className="h-3 bg-white/20" />
                {isAllComplete ? (
                  <div className="flex items-center justify-center gap-2 pt-2 text-green-300 font-bold animate-bounce">
                    <Trophy className="h-5 w-5" /> Challenge Master!
                  </div>
                ) : (
                  <p className="text-xs opacity-70">Keep going, you're doing great!</p>
                )}
              </div>
            </Card>
          </div>

          {/* Daily Checklist Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {detoxDays.map((challenge) => {
              const isCompleted = completedDays.includes(challenge.day)
              return (
                <Card 
                  key={challenge.day}
                  className={cn(
                    "relative overflow-hidden cursor-pointer transition-all duration-300 border-2",
                    isCompleted ? "bg-primary/5 border-primary shadow-lg scale-[1.02]" : "bg-white border-transparent shadow-sm hover:border-primary/20"
                  )}
                  onClick={() => toggleDay(challenge.day)}
                >
                  <div className={cn(
                    "absolute top-0 right-0 w-12 h-12 flex items-center justify-center transition-transform",
                    isCompleted ? "translate-x-0" : "translate-x-full"
                  )}>
                    <div className="bg-primary text-white p-2 rounded-bl-2xl shadow-lg">
                      <CircleCheck className="h-5 w-5" />
                    </div>
                  </div>

                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold uppercase tracking-widest text-accent px-3 py-1 bg-accent/10 rounded-full">Day {challenge.day}</span>
                    </div>
                    <CardTitle className="text-xl font-headline">{challenge.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm leading-relaxed min-h-[60px]">
                      {challenge.description}
                    </p>
                  </CardContent>
                  <div className="p-4 pt-0">
                    <Button 
                      variant={isCompleted ? "default" : "outline"} 
                      className={cn("w-full rounded-full transition-all", isCompleted && "bg-green-600 hover:bg-green-700")}
                    >
                      {isCompleted ? "Completed" : "Mark as Done"}
                    </Button>
                  </div>
                </Card>
              )
            })}
          </div>

          <div className="text-center bg-secondary/30 p-12 rounded-[40px] border-2 border-dashed border-primary/20">
            <CalendarIcon className="h-12 w-12 text-primary/40 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2">Consistency is Key</h3>
            <p className="text-muted-foreground max-w-md mx-auto">
              Small daily changes lead to massive long-term cognitive improvements. Don't worry if you miss a day—just pick back up and keep going.
            </p>
            {completedDays.length > 0 && (
              <Button 
                variant="ghost" 
                className="mt-6 text-destructive hover:text-destructive hover:bg-destructive/10 rounded-full"
                onClick={(e) => {
                  e.stopPropagation()
                  if(confirm("Are you sure you want to reset your challenge progress?")) {
                    setCompletedDays([])
                    localStorage.removeItem('detox_progress_v2')
                  }
                }}
              >
                Reset Progress
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
