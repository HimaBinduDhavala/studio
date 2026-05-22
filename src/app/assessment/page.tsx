
"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Progress } from "@/components/ui/progress"
import { 
  Activity, 
  CircleCheck, 
  Sparkles, 
  Brain, 
  Clock, 
  Moon, 
  AlertTriangle,
  ArrowRight,
  ShieldCheck,
  Zap
} from "lucide-react"
import { personalizeWellnessSuggestions } from "@/ai/flows/personalized-wellness-suggestions-flow"
import { cn } from "@/lib/utils"
import Link from "next/link"

export default function AssessmentPage() {
  const [loading, setLoading] = useState(false)
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    screenTimeHours: 4,
    sleepHours: 7,
    stressLevel: 5,
    studyDistractionLevel: 5,
    bedtimeUsage: true,
  })
  const [result, setResult] = useState<{
    score: number
    category: "Healthy Balance" | "Moderate Risk" | "High Risk"
    suggestions: string[]
  } | null>(null)

  const calculateScore = () => {
    let score = 100
    
    // 1. Screen time penalty (Target: <= 4h)
    if (formData.screenTimeHours > 4) {
      score -= Math.min(35, (formData.screenTimeHours - 4) * 4)
    }
    
    // 2. Sleep penalty (Target: >= 8h)
    if (formData.sleepHours < 8) {
      score -= Math.min(25, (8 - formData.sleepHours) * 6)
    }
    
    // 3. Bedtime usage penalty (Fixed)
    if (formData.bedtimeUsage) {
      score -= 15
    }

    // 4. Stress level penalty (Target: <= 3)
    if (formData.stressLevel > 3) {
      score -= (formData.stressLevel - 3) * 2.5
    }

    // 5. Distraction level penalty (Target: <= 3)
    if (formData.studyDistractionLevel > 3) {
      score -= (formData.studyDistractionLevel - 3) * 2.5
    }
    
    const finalScore = Math.max(0, Math.min(100, Math.round(score)))
    
    let category: "Healthy Balance" | "Moderate Risk" | "High Risk"
    if (finalScore >= 80) category = "Healthy Balance"
    else if (finalScore >= 50) category = "Moderate Risk"
    else category = "High Risk"

    return { score: finalScore, category }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    const { score, category } = calculateScore()
    
    try {
      const aiResponse = await personalizeWellnessSuggestions({
        screenTimeHours: formData.screenTimeHours,
        sleepHours: formData.sleepHours,
        bedtimeUsage: formData.bedtimeUsage,
        stressLevel: formData.stressLevel,
        studyDistractionLevel: formData.studyDistractionLevel,
        riskCategory: category
      })
      
      setResult({
        score,
        category,
        suggestions: aiResponse.suggestions
      })
      setStep(3)
    } catch (error) {
      console.error("Failed to generate suggestions", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-secondary/5 pb-20">
      <Navigation />
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          {step === 1 && (
            <Card className="shadow-2xl border-none overflow-hidden bg-white/80 backdrop-blur-sm">
              <div className="bg-primary h-2 w-full" />
              <CardHeader className="space-y-4 text-center py-10">
                <div className="mx-auto h-20 w-20 rounded-3xl bg-primary/10 flex items-center justify-center text-primary rotate-3">
                  <Activity className="h-10 w-10" />
                </div>
                <div className="space-y-2">
                  <CardTitle className="text-4xl font-headline font-bold">Wellness Score</CardTitle>
                  <CardDescription className="text-lg">Measure your digital balance with our AI assessment.</CardDescription>
                </div>
              </CardHeader>
              <CardContent className="space-y-8 px-8 pb-10">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { icon: Zap, label: "Instant Analysis", color: "text-amber-500" },
                    { icon: ShieldCheck, label: "100% Anonymous", color: "text-emerald-500" },
                    { icon: Brain, label: "AI Personalized", color: "text-indigo-500" },
                    { icon: CircleCheck, label: "Validated Metrics", color: "text-blue-500" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 p-4 bg-white rounded-2xl border shadow-sm">
                      <item.icon className={cn("h-5 w-5", item.color)} />
                      <span className="font-semibold text-sm">{item.label}</span>
                    </div>
                  ))}
                </div>
                <p className="text-muted-foreground text-center text-sm">
                  We calculate your score based on screen time, sleep quality, and cognitive focus to give you a clear picture of your digital health.
                </p>
              </CardContent>
              <CardFooter className="px-8 pb-10">
                <Button className="w-full rounded-full h-14 text-lg font-bold shadow-lg shadow-primary/20" onClick={() => setStep(2)}>
                  Calculate My Score <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </CardFooter>
            </Card>
          )}

          {step === 2 && (
            <Card className="shadow-2xl border-none bg-white/90 backdrop-blur-sm">
              <form onSubmit={handleSubmit}>
                <CardHeader className="border-b bg-primary/5 px-8 py-6">
                  <CardTitle className="font-headline text-2xl flex items-center gap-2">
                    <Activity className="h-6 w-6 text-primary" /> Daily Habits Survey
                  </CardTitle>
                  <CardDescription>All data is anonymous and used only for your score.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-8 p-8">
                  {/* Screen Time */}
                  <div className="space-y-4">
                    <div className="flex justify-between items-end">
                      <Label htmlFor="screenTime" className="text-sm font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                        <Clock className="h-4 w-4 text-primary" /> Daily Screen Time
                      </Label>
                      <span className="text-primary font-black text-2xl">{formData.screenTimeHours}h</span>
                    </div>
                    <Input 
                      id="screenTime" 
                      type="range" 
                      min="0" 
                      max="18" 
                      step="0.5"
                      value={formData.screenTimeHours}
                      onChange={(e) => setFormData({...formData, screenTimeHours: parseFloat(e.target.value)})}
                      className="h-2 bg-secondary rounded-lg appearance-none cursor-pointer accent-primary"
                    />
                  </div>

                  {/* Sleep Hours */}
                  <div className="space-y-4">
                    <div className="flex justify-between items-end">
                      <Label htmlFor="sleep" className="text-sm font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                        <Moon className="h-4 w-4 text-indigo-500" /> Sleep Duration
                      </Label>
                      <span className="text-indigo-600 font-black text-2xl">{formData.sleepHours}h</span>
                    </div>
                    <Input 
                      id="sleep" 
                      type="range" 
                      min="3" 
                      max="12" 
                      step="0.5"
                      value={formData.sleepHours}
                      onChange={(e) => setFormData({...formData, sleepHours: parseFloat(e.target.value)})}
                      className="h-2 bg-secondary rounded-lg appearance-none cursor-pointer accent-indigo-500"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Stress Level */}
                    <div className="space-y-4">
                      <div className="flex justify-between items-end">
                        <Label htmlFor="stress" className="text-xs font-bold uppercase text-muted-foreground">Stress Level (1-10)</Label>
                        <span className="text-amber-600 font-bold">{formData.stressLevel}</span>
                      </div>
                      <Input 
                        id="stress" 
                        type="range" 
                        min="1" 
                        max="10" 
                        step="1"
                        value={formData.stressLevel}
                        onChange={(e) => setFormData({...formData, stressLevel: parseInt(e.target.value)})}
                        className="accent-amber-500"
                      />
                    </div>

                    {/* Distraction Level */}
                    <div className="space-y-4">
                      <div className="flex justify-between items-end">
                        <Label htmlFor="distraction" className="text-xs font-bold uppercase text-muted-foreground">Study Distraction</Label>
                        <span className="text-rose-600 font-bold">{formData.studyDistractionLevel}</span>
                      </div>
                      <Input 
                        id="distraction" 
                        type="range" 
                        min="1" 
                        max="10" 
                        step="1"
                        value={formData.studyDistractionLevel}
                        onChange={(e) => setFormData({...formData, studyDistractionLevel: parseInt(e.target.value)})}
                        className="accent-rose-500"
                      />
                    </div>
                  </div>

                  {/* Bedtime Usage */}
                  <div className="flex items-center justify-between p-5 bg-primary/5 rounded-2xl border border-primary/10">
                    <div className="space-y-0.5">
                      <Label className="text-base font-bold">Screen usage before sleep?</Label>
                      <p className="text-sm text-muted-foreground">Within 60 minutes of bedtime</p>
                    </div>
                    <Switch 
                      checked={formData.bedtimeUsage}
                      onCheckedChange={(checked) => setFormData({...formData, bedtimeUsage: checked})}
                    />
                  </div>
                </CardContent>
                <CardFooter className="flex gap-4 p-8 bg-secondary/10">
                  <Button variant="ghost" className="flex-1 rounded-full h-14" onClick={() => setStep(1)} type="button">Back</Button>
                  <Button className="flex-[2] rounded-full h-14 font-bold text-lg" disabled={loading} type="submit">
                    {loading ? "Analyzing Habits..." : "Generate My Report"}
                  </Button>
                </CardFooter>
              </form>
            </Card>
          )}

          {step === 3 && result && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <Card className="shadow-2xl border-none overflow-hidden bg-white">
                <div className={cn(
                  "h-4 w-full",
                  result.category === "Healthy Balance" ? "bg-green-500" : 
                  result.category === "Moderate Risk" ? "bg-amber-500" : "bg-destructive"
                )} />
                <CardHeader className="text-center pb-2 pt-8">
                  <CardTitle className="text-sm text-muted-foreground uppercase tracking-[0.2em] font-black">Digital Health Score</CardTitle>
                </CardHeader>
                <CardContent className="space-y-8 pb-10">
                  <div className="relative h-56 w-56 mx-auto flex items-center justify-center">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle
                        cx="112"
                        cy="112"
                        r="100"
                        stroke="currentColor"
                        strokeWidth="16"
                        fill="transparent"
                        className="text-secondary"
                      />
                      <circle
                        cx="112"
                        cy="112"
                        r="100"
                        stroke="currentColor"
                        strokeWidth="16"
                        fill="transparent"
                        strokeDasharray={2 * Math.PI * 100}
                        strokeDashoffset={2 * Math.PI * 100 * (1 - result.score / 100)}
                        strokeLinecap="round"
                        className={cn(
                          "transition-all duration-1000 ease-out",
                          result.category === "Healthy Balance" ? "text-green-500" : 
                          result.category === "Moderate Risk" ? "text-amber-500" : "text-destructive"
                        )}
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-7xl font-black tracking-tighter text-primary">{result.score}</span>
                      <span className="text-xs font-bold opacity-40 uppercase">Total Balance</span>
                    </div>
                  </div>
                  
                  <div className="text-center space-y-3 px-6">
                    <div className={cn(
                      "inline-block px-4 py-1.5 rounded-full text-sm font-black uppercase tracking-widest mb-2",
                      result.category === "Healthy Balance" ? "bg-green-100 text-green-700" : 
                      result.category === "Moderate Risk" ? "bg-amber-100 text-amber-700" : "bg-red-100 text-red-700"
                    )}>
                      {result.category}
                    </div>
                    <p className="text-muted-foreground text-lg leading-relaxed">
                      {result.category === "Healthy Balance" ? "You're doing great! Your digital habits are well-balanced with your lifestyle." :
                       result.category === "Moderate Risk" ? "There's room for improvement. Some habits are starting to affect your rest and focus." :
                       "High digital dependency detected. It's time to prioritize your mental wellbeing and sleep hygiene."}
                    </p>
                  </div>

                  <div className="px-6 space-y-2">
                    <div className="flex justify-between text-xs font-bold uppercase text-muted-foreground mb-1">
                      <span>Overall Wellness Rating</span>
                      <span>{result.score}%</span>
                    </div>
                    <Progress value={result.score} className="h-3" />
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-2xl border-none overflow-hidden bg-white">
                <CardHeader className="bg-primary/5 border-b px-8 py-6">
                  <CardTitle className="flex items-center gap-2 font-headline text-xl">
                    <Sparkles className="text-amber-500 h-6 w-6" />
                    AI-Powered Suggestions
                  </CardTitle>
                  <CardDescription>Tailored specifically for your assessment profile.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 p-8">
                  {result.suggestions.map((suggestion, idx) => (
                    <div key={idx} className="flex gap-5 p-5 bg-secondary/20 rounded-2xl border border-secondary transition-all hover:bg-secondary/30">
                      <div className="h-10 w-10 rounded-xl bg-primary text-white flex items-center justify-center font-black shrink-0 shadow-sm">
                        {idx + 1}
                      </div>
                      <p className="text-foreground font-semibold leading-relaxed self-center">{suggestion}</p>
                    </div>
                  ))}
                </CardContent>
                <CardFooter className="flex-col gap-4 p-8 bg-secondary/10">
                  <Button className="w-full rounded-full h-14 text-lg font-bold shadow-lg" onClick={() => setStep(1)}>
                    Retake Assessment
                  </Button>
                  <Button variant="outline" className="w-full rounded-full h-14 border-2" asChild>
                    <Link href="/detox">Join 7-Day Detox Challenge</Link>
                  </Button>
                </CardFooter>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
