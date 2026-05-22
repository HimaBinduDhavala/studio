
"use client"

import { useState, useEffect } from "react"
import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { CheckCircle2, Trophy, Flame, Calendar as CalendarIcon, SmartphoneOff } from "lucide-react"
import { cn } from "@/lib/utils"

const detoxDays = [
  { day: 1, title: "No Phone at Meals", description: "Keep your phone away while eating. Focus on the taste and conversation." },
  { day: 2, title: "Screen-Free Hour", description: "The first hour after waking up should be completely device-free." },
  { day: 3, title: "App Cleanse", description: "Delete 3 apps that you use mindlessly or that make you feel stressed." },
  { day: 4, title: "Silence Notifications", description: "Turn off all non-human notifications for the entire day." },
  { day: 5, title: "Offline Hobby", description: "Spend 2 hours on a hobby that requires zero technology (e.g., drawing, reading)." },
  { day: 6, title: "Digital Curfew", description: "Shut off all screens 2 hours before your scheduled bedtime." },
  { day: 7, title: "Full Detox", description: "The ultimate challenge. 24 hours without social media and entertainment apps." },
]

export default function DetoxTrackerPage() {
  const [completedDays, setCompletedDays] = useState<number[]>([])
  
  // Load progress from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('detox_progress')
    if (saved) {
      setCompletedDays(JSON.parse(saved))
    }
  }, [])

  const toggleDay = (day: number) => {
    const newProgress = completedDays.includes(day)
      ? completedDays.filter(d => d !== day)
      : [...completedDays, day].sort((a, b) => a - b)
    
    setCompletedDays(newProgress)
    localStorage.setItem('detox_progress', JSON.stringify(newProgress))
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
              <h1 className="text-4xl font-bold font-headline text-primary">7-Day Digital Detox</h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Take back control of your attention. Complete daily challenges to reset your digital habits and rediscover the world around you.
              </p>
              <div className="pt-4 flex flex-wrap gap-4">
                <div className="bg-white rounded-2xl p-4 shadow-sm border flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-orange-100 flex items-center justify-center text-orange-600">
                    <Flame className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Current Streak</div>
                    <div className="font-bold text-lg">{completedDays.length} Days</div>
                  </div>
                </div>
                <div className="bg-white rounded-2xl p-4 shadow-sm border flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                    <SmartphoneOff className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Challenge</div>
                    <div className="font-bold text-lg">In Progress</div>
                  </div>
                </div>
              </div>
            </div>

            <Card className="flex-1 shadow-xl border-none bg-primary text-primary-foreground flex flex-col justify-center p-8">
              <div className="space-y-4 text-center">
                <div className="text-5xl font-bold font-headline">{progressPercentage}%</div>
                <div className="text-sm opacity-80 uppercase tracking-widest font-bold">Overall Progress</div>
                <Progress value={progressPercentage} className="h-3 bg-white/20" />
                {isAllComplete && (
                  <div className="flex items-center justify-center gap-2 pt-2 text-green-300 font-bold">
                    <Trophy className="h-5 w-5" /> Challenge Master!
                  </div>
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
                    "absolute top-0 right-0 w-16 h-16 flex items-center justify-center transition-transform",
                    isCompleted ? "translate-x-0" : "translate-x-full"
                  )}>
                    <div className="bg-primary text-white p-2 rounded-bl-3xl shadow-lg">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                  </div>

                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold uppercase tracking-widest text-accent px-3 py-1 bg-accent/10 rounded-full">Day {challenge.day}</span>
                    </div>
                    <CardTitle className="text-xl font-headline">{challenge.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {challenge.description}
                    </p>
                  </CardContent>
                  <div className="p-4 pt-0">
                    <Button 
                      variant={isCompleted ? "default" : "outline"} 
                      className="w-full rounded-full"
                    >
                      {isCompleted ? "Completed" : "Mark as Done"}
                    </Button>
                  </div>
                </Card>
              )
            })}
          </div>

          <div className="text-center bg-secondary/30 p-12 rounded-[40px] border-2 border-dashed">
            <CalendarIcon className="h-12 w-12 text-primary/40 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2">Consistency is Key</h3>
            <p className="text-muted-foreground max-w-md mx-auto">
              Small changes lead to big results. Don't worry if you miss a day—just pick back up tomorrow and keep going!
            </p>
            {completedDays.length > 0 && (
              <Button 
                variant="ghost" 
                className="mt-6 text-destructive hover:text-destructive hover:bg-destructive/10 rounded-full"
                onClick={() => {
                  if(confirm("Are you sure you want to reset your progress?")) {
                    setCompletedDays([])
                    localStorage.removeItem('detox_progress')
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
