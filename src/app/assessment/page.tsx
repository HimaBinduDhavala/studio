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
  Zap,
  ChevronLeft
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
    
    // Penalties logic preserved
    if (formData.screenTimeHours > 4) score -= Math.min(35, (formData.screenTimeHours - 4) * 4)
    if (formData.sleepHours < 8) score -= Math.min(25, (8 - formData.sleepHours) * 6)
    if (formData.bedtimeUsage) score -= 15
    if (formData.stressLevel > 3) score -= (formData.stressLevel - 3) * 2.5
    if (formData.studyDistractionLevel > 3) score -= (formData.studyDistractionLevel - 3) * 2.5
    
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
    <div className="min-h-screen bg-secondary/20 pb-20 pt-28">
      <Navigation />
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          {step === 1 && (
            <Card className="shadow-2xl border-none overflow-hidden bg-white/90 backdrop-blur-xl animate-in fade-in slide-in-from-bottom-8 duration-700">
              <div className="bg-primary h-3 w-full" />
              <CardHeader className="space-y-6 text-center py-16">
                <div className="mx-auto h-24 w-24 rounded-[32px] bg-primary/10 flex items-center justify-center text-primary shadow-inner">
                  <Activity className="h-12 w-12" />
                </div>
                <div className="space-y-3">
                  <CardTitle className="text-5xl font-black tracking-tighter">Your Score</CardTitle>
                  <CardDescription className="text-xl max-w-md mx-auto">Discover how your digital habits impact your wellbeing with our AI diagnostic.</CardDescription>
                </div>
              </CardHeader>
              <CardContent className="space-y-10 px-12 pb-16">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {[
                    { icon: Zap, label: "Instant Analysis", color: "text-amber-500", bg: "bg-amber-50" },
                    { icon: ShieldCheck, label: "100% Anonymous", color: "text-emerald-500", bg: "bg-emerald-50" },
                    { icon: Brain, label: "AI Personalized", color: "text-indigo-500", bg: "bg-indigo-50" },
                    { icon: CircleCheck, label: "Validated Metrics", color: "text-blue-500", bg: "bg-blue-50" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-4 p-5 bg-white rounded-3xl border shadow-sm transition-transform hover:scale-[1.03]">
                      <div className={cn("p-3 rounded-2xl shadow-inner", item.bg)}>
                        <item.icon className={cn("h-6 w-6", item.color)} />
                      </div>
                      <span className="font-bold text-sm tracking-tight">{item.label}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="px-12 pb-16">
                <Button className="w-full rounded-full h-20 text-xl font-black shadow-2xl shadow-primary/30 btn-hover-effect" onClick={() => setStep(2)}>
                  Start Assessment <ArrowRight className="ml-2 h-6 w-6" />
                </Button>
              </CardFooter>
            </Card>
          )}

          {step === 2 && (
            <Card className="shadow-2xl border-none bg-white/90 backdrop-blur-xl animate-in fade-in zoom-in duration-500">
              <form onSubmit={handleSubmit}>
                <CardHeader className="border-b bg-secondary/30 px-10 py-10 flex flex-row items-center justify-between">
                  <div className="space-y-1">
                    <CardTitle className="font-black text-3xl flex items-center gap-3">
                      <Activity className="h-8 w-8 text-primary" /> Daily Habits
                    </CardTitle>
                    <CardDescription className="text-base">Take a moment to reflect on your typical day.</CardDescription>
                  </div>
                  <Button variant="ghost" size="icon" className="rounded-2xl" onClick={() => setStep(1)}>
                    <ChevronLeft className="h-6 w-6" />
                  </Button>
                </CardHeader>
                <CardContent className="space-y-10 p-10">
                  {/* Screen Time */}
                  <div className="space-y-6">
                    <div className="flex justify-between items-end">
                      <Label htmlFor="screenTime" className="text-xs font-black uppercase tracking-[0.2em] text-muted-foreground flex items-center gap-2">
                        <Clock className="h-4 w-4 text-primary" /> Daily Screen Usage
                      </Label>
                      <span className="text-primary font-black text-4xl">{formData.screenTimeHours}h</span>
                    </div>
                    <Input 
                      id="screenTime" 
                      type="range" 
                      min="0" 
                      max="18" 
                      step="0.5"
                      value={formData.screenTimeHours}
                      onChange={(e) => setFormData({...formData, screenTimeHours: parseFloat(e.target.value)})}
                      className="h-3 bg-secondary rounded-full appearance-none cursor-pointer accent-primary"
                    />
                  </div>

                  {/* Sleep Hours */}
                  <div className="space-y-6">
                    <div className="flex justify-between items-end">
                      <Label htmlFor="sleep" className="text-xs font-black uppercase tracking-[0.2em] text-muted-foreground flex items-center gap-2">
                        <Moon className="h-4 w-4 text-indigo-500" /> Sleep Duration
                      </Label>
                      <span className="text-indigo-600 font-black text-4xl">{formData.sleepHours}h</span>
                    </div>
                    <Input 
                      id="sleep" 
                      type="range" 
                      min="3" 
                      max="12" 
                      step="0.5"
                      value={formData.sleepHours}
                      onChange={(e) => setFormData({...formData, sleepHours: parseFloat(e.target.value)})}
                      className="h-3 bg-secondary rounded-full appearance-none cursor-pointer accent-indigo-500"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="space-y-6">
                      <div className="flex justify-between items-end">
                        <Label htmlFor="stress" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Stress Level (1-10)</Label>
                        <span className="text-amber-600 font-black text-xl">{formData.stressLevel}</span>
                      </div>
                      <Input 
                        id="stress" 
                        type="range" 
                        min="1" 
                        max="10" 
                        step="1"
                        value={formData.stressLevel}
                        onChange={(e) => setFormData({...formData, stressLevel: parseInt(e.target.value)})}
                        className="accent-amber-500 h-2"
                      />
                    </div>

                    <div className="space-y-6">
                      <div className="flex justify-between items-end">
                        <Label htmlFor="distraction" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Study Distraction</Label>
                        <span className="text-rose-600 font-black text-xl">{formData.studyDistractionLevel}</span>
                      </div>
                      <Input 
                        id="distraction" 
                        type="range" 
                        min="1" 
                        max="10" 
                        step="1"
                        value={formData.studyDistractionLevel}
                        onChange={(e) => setFormData({...formData, studyDistractionLevel: parseInt(e.target.value)})}
                        className="accent-rose-500 h-2"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-6 bg-primary/5 rounded-[32px] border-2 border-primary/10 shadow-inner">
                    <div className="space-y-1">
                      <Label className="text-lg font-black tracking-tight">Bedtime usage?</Label>
                      <p className="text-sm text-muted-foreground font-medium">Within 60 minutes of sleep</p>
                    </div>
                    <Switch 
                      checked={formData.bedtimeUsage}
                      onCheckedChange={(checked) => setFormData({...formData, bedtimeUsage: checked})}
                    />
                  </div>
                </CardContent>
                <CardFooter className="flex flex-col gap-4 p-10 bg-secondary/20">
                  <Button className="w-full rounded-full h-16 font-black text-xl shadow-xl shadow-primary/20 btn-hover-effect" disabled={loading} type="submit">
                    {loading ? "AI Processing..." : "Generate My Report"}
                  </Button>
                </CardFooter>
              </form>
            </Card>
          )}

          {step === 3 && result && (
            <div className="space-y-12 animate-in fade-in slide-in-from-bottom-12 duration-1000">
              <Card className="shadow-[0_40px_100px_-20px_rgba(0,0,0,0.1)] border-none overflow-hidden bg-white/95 backdrop-blur-xl">
                <div className={cn(
                  "h-5 w-full",
                  result.category === "Healthy Balance" ? "bg-accent" : 
                  result.category === "Moderate Risk" ? "bg-amber-500" : "bg-destructive"
                )} />
                <CardHeader className="text-center pb-4 pt-12">
                  <CardTitle className="text-xs text-muted-foreground uppercase tracking-[0.4em] font-black">Digital Health Index</CardTitle>
                </CardHeader>
                <CardContent className="space-y-12 pb-16">
                  <div className="relative h-64 w-64 mx-auto flex items-center justify-center">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle
                        cx="128"
                        cy="128"
                        r="110"
                        stroke="currentColor"
                        strokeWidth="24"
                        fill="transparent"
                        className="text-secondary"
                      />
                      <circle
                        cx="128"
                        cy="128"
                        r="110"
                        stroke="currentColor"
                        strokeWidth="24"
                        fill="transparent"
                        strokeDasharray={2 * Math.PI * 110}
                        strokeDashoffset={2 * Math.PI * 110 * (1 - result.score / 100)}
                        strokeLinecap="round"
                        className={cn(
                          "transition-all duration-1000 ease-out",
                          result.category === "Healthy Balance" ? "text-accent" : 
                          result.category === "Moderate Risk" ? "text-amber-500" : "text-destructive"
                        )}
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-8xl font-black tracking-tighter text-foreground">{result.score}</span>
                      <span className="text-sm font-bold opacity-30 uppercase tracking-widest">Wellness</span>
                    </div>
                  </div>
                  
                  <div className="text-center space-y-6 px-10">
                    <div className={cn(
                      "inline-block px-6 py-2 rounded-full text-sm font-black uppercase tracking-widest shadow-sm",
                      result.category === "Healthy Balance" ? "bg-accent text-white" : 
                      result.category === "Moderate Risk" ? "bg-amber-100 text-amber-700" : "bg-red-100 text-red-700"
                    )}>
                      {result.category}
                    </div>
                    <p className="text-muted-foreground text-2xl font-medium leading-tight">
                      {result.category === "Healthy Balance" ? "Excellent work! Your digital life is in perfect harmony." :
                       result.category === "Moderate Risk" ? "Noticeable impact detected. Small changes will make a big difference." :
                       "Warning signs present. It's time to prioritize your focus and sleep hygiene."}
                    </p>
                  </div>

                  <div className="px-10">
                    <div className="flex justify-between text-[10px] font-black uppercase text-muted-foreground mb-3 tracking-widest">
                      <span>Performance Baseline</span>
                      <span>{result.score}%</span>
                    </div>
                    <Progress value={result.score} className="h-4 rounded-full" />
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-2xl border-none overflow-hidden bg-white/95 backdrop-blur-xl">
                <CardHeader className="bg-primary/5 border-b px-10 py-10">
                  <CardTitle className="flex items-center gap-3 font-black text-2xl">
                    <Sparkles className="text-amber-500 h-8 w-8" />
                    AI Action Plan
                  </CardTitle>
                  <CardDescription className="text-lg">Personalized recommendations based on your unique data profile.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6 p-10">
                  {result.suggestions.map((suggestion, idx) => (
                    <div key={idx} className="flex gap-6 p-6 bg-secondary/30 rounded-[32px] border border-secondary transition-all hover:bg-white hover:shadow-lg group">
                      <div className="h-12 w-12 rounded-2xl bg-primary text-white flex items-center justify-center font-black shrink-0 shadow-lg transition-transform group-hover:scale-110">
                        {idx + 1}
                      </div>
                      <p className="text-foreground text-lg font-bold leading-snug self-center">{suggestion}</p>
                    </div>
                  ))}
                </CardContent>
                <CardFooter className="flex-col gap-4 p-10 bg-secondary/10">
                  <Button className="w-full rounded-full h-16 text-xl font-black shadow-xl btn-hover-effect" onClick={() => setStep(1)}>
                    Retake Assessment
                  </Button>
                  <Button variant="outline" className="w-full rounded-full h-16 border-2 text-lg font-bold btn-hover-effect" asChild>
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