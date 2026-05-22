"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { HeartPulse, CircleCheck, TrendingUp, Sparkles, Brain, Clock, Moon, AlertTriangle } from "lucide-react"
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
      score -= Math.min(30, (formData.screenTimeHours - 4) * 4)
    }
    
    // 2. Sleep penalty (Target: >= 8h)
    if (formData.sleepHours < 8) {
      score -= Math.min(25, (8 - formData.sleepHours) * 5)
    }
    
    // 3. Bedtime usage penalty (Fixed)
    if (formData.bedtimeUsage) {
      score -= 15
    }

    // 4. Stress level penalty (Target: <= 4)
    if (formData.stressLevel > 4) {
      score -= (formData.stressLevel - 4) * 2.5
    }

    // 5. Distraction level penalty (Target: <= 3)
    if (formData.studyDistractionLevel > 3) {
      score -= (formData.studyDistractionLevel - 3) * 2.5
    }
    
    const finalScore = Math.max(0, Math.round(score))
    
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
    <div className="min-h-screen bg-background pb-20">
      <Navigation />
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          {step === 1 && (
            <Card className="shadow-2xl border-none">
              <CardHeader className="space-y-4 text-center">
                <div className="mx-auto h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <HeartPulse className="h-8 w-8" />
                </div>
                <div>
                  <CardTitle className="text-3xl font-headline">Digital Wellness Assessment</CardTitle>
                  <CardDescription className="text-lg">Measure your digital balance and get AI-powered feedback.</CardDescription>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-muted-foreground text-center">
                  Our comprehensive score looks at your screen time, sleep, stress, and focus levels to help you find a better balance.
                </p>
                <div className="bg-secondary/50 p-6 rounded-3xl space-y-4">
                  <div className="flex items-center gap-3">
                    <CircleCheck className="text-primary h-5 w-5" />
                    <span className="font-medium">New: Focus & Distraction Tracking</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CircleCheck className="text-primary h-5 w-5" />
                    <span className="font-medium">AI Personalized Suggestions</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CircleCheck className="text-primary h-5 w-5" />
                    <span className="font-medium">100% Anonymous & Private</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full rounded-full h-14 text-lg font-bold" onClick={() => setStep(2)}>
                  Start Assessment
                </Button>
              </CardFooter>
            </Card>
          )}

          {step === 2 && (
            <Card className="shadow-2xl border-none">
              <form onSubmit={handleSubmit}>
                <CardHeader>
                  <CardTitle className="font-headline text-2xl">Daily Habits Survey</CardTitle>
                  <CardDescription>Tell us about your digital lifestyle to calculate your score.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  {/* Screen Time */}
                  <div className="space-y-4">
                    <div className="flex justify-between items-end">
                      <Label htmlFor="screenTime" className="text-base font-semibold flex items-center gap-2">
                        <Clock className="h-4 w-4 text-primary" /> Daily Screen Time (hours)
                      </Label>
                      <span className="text-primary font-bold text-xl">{formData.screenTimeHours}h</span>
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
                      <Label htmlFor="sleep" className="text-base font-semibold flex items-center gap-2">
                        <Moon className="h-4 w-4 text-primary" /> Average Sleep (hours)
                      </Label>
                      <span className="text-primary font-bold text-xl">{formData.sleepHours}h</span>
                    </div>
                    <Input 
                      id="sleep" 
                      type="range" 
                      min="3" 
                      max="12" 
                      step="0.5"
                      value={formData.sleepHours}
                      onChange={(e) => setFormData({...formData, sleepHours: parseFloat(e.target.value)})}
                      className="h-2 bg-secondary rounded-lg appearance-none cursor-pointer accent-primary"
                    />
                  </div>

                  {/* Stress Level */}
                  <div className="space-y-4">
                    <div className="flex justify-between items-end">
                      <Label htmlFor="stress" className="text-base font-semibold flex items-center gap-2">
                        <AlertTriangle className="h-4 w-4 text-primary" /> Current Stress Level (1-10)
                      </Label>
                      <span className="text-primary font-bold text-xl">{formData.stressLevel}</span>
                    </div>
                    <Input 
                      id="stress" 
                      type="range" 
                      min="1" 
                      max="10" 
                      step="1"
                      value={formData.stressLevel}
                      onChange={(e) => setFormData({...formData, stressLevel: parseInt(e.target.value)})}
                      className="h-2 bg-secondary rounded-lg appearance-none cursor-pointer accent-primary"
                    />
                  </div>

                  {/* Distraction Level */}
                  <div className="space-y-4">
                    <div className="flex justify-between items-end">
                      <Label htmlFor="distraction" className="text-base font-semibold flex items-center gap-2">
                        <Brain className="h-4 w-4 text-primary" /> Study Distraction Level (1-10)
                      </Label>
                      <span className="text-primary font-bold text-xl">{formData.studyDistractionLevel}</span>
                    </div>
                    <Input 
                      id="distraction" 
                      type="range" 
                      min="1" 
                      max="10" 
                      step="1"
                      value={formData.studyDistractionLevel}
                      onChange={(e) => setFormData({...formData, studyDistractionLevel: parseInt(e.target.value)})}
                      className="h-2 bg-secondary rounded-lg appearance-none cursor-pointer accent-primary"
                    />
                  </div>

                  {/* Bedtime Usage */}
                  <div className="flex items-center justify-between p-4 bg-secondary/30 rounded-2xl">
                    <div className="space-y-0.5">
                      <Label className="text-base font-semibold">Phone usage before sleep?</Label>
                      <p className="text-sm text-muted-foreground">In the hour before bed</p>
                    </div>
                    <Switch 
                      checked={formData.bedtimeUsage}
                      onCheckedChange={(checked) => setFormData({...formData, bedtimeUsage: checked})}
                    />
                  </div>
                </CardContent>
                <CardFooter className="flex gap-4">
                  <Button variant="outline" className="flex-1 rounded-full h-12" onClick={() => setStep(1)} type="button">Back</Button>
                  <Button className="flex-[2] rounded-full h-12 font-bold" disabled={loading} type="submit">
                    {loading ? "Calculating..." : "Get Wellness Report"}
                  </Button>
                </CardFooter>
              </form>
            </Card>
          )}

          {step === 3 && result && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <Card className="shadow-2xl border-none overflow-hidden">
                <div className={cn(
                  "h-3 w-full",
                  result.category === "Healthy Balance" ? "bg-green-500" : 
                  result.category === "Moderate Risk" ? "bg-amber-500" : "bg-destructive"
                )} />
                <CardHeader className="text-center pb-2">
                  <CardTitle className="text-xl text-muted-foreground uppercase tracking-widest font-bold">Your Wellness Score</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="relative h-48 w-48 mx-auto flex items-center justify-center">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle
                        cx="96"
                        cy="96"
                        r="88"
                        stroke="currentColor"
                        strokeWidth="12"
                        fill="transparent"
                        className="text-secondary"
                      />
                      <circle
                        cx="96"
                        cy="96"
                        r="88"
                        stroke="currentColor"
                        strokeWidth="12"
                        fill="transparent"
                        strokeDasharray={2 * Math.PI * 88}
                        strokeDashoffset={2 * Math.PI * 88 * (1 - result.score / 100)}
                        className={cn(
                          "transition-all duration-1000 ease-out",
                          result.category === "Healthy Balance" ? "text-green-500" : 
                          result.category === "Moderate Risk" ? "text-amber-500" : "text-destructive"
                        )}
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-6xl font-black text-primary">{result.score}</span>
                      <span className="text-sm font-bold opacity-60">/ 100</span>
                    </div>
                  </div>
                  
                  <div className="text-center space-y-2">
                    <h3 className={cn(
                      "text-4xl font-headline font-bold",
                      result.category === "Healthy Balance" ? "text-green-600" : 
                      result.category === "Moderate Risk" ? "text-amber-600" : "text-destructive"
                    )}>
                      {result.category}
                    </h3>
                    <p className="text-muted-foreground text-lg px-4 leading-relaxed">
                      {result.category === "Healthy Balance" ? "Exceptional! Your digital boundaries are strong and healthy." :
                       result.category === "Moderate Risk" ? "Your score is fair, but some habits are starting to impact your wellness." :
                       "Warning: Your digital habits are likely causing significant stress and sleep disruption."}
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-2xl border-none">
                <CardHeader className="bg-primary/5 rounded-t-[24px]">
                  <CardTitle className="flex items-center gap-2">
                    <Sparkles className="text-accent h-6 w-6" />
                    AI-Tailored Suggestions
                  </CardTitle>
                  <CardDescription>Based on your unique habit profile.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 pt-6">
                  {result.suggestions.map((suggestion, idx) => (
                    <div key={idx} className="flex gap-4 p-5 bg-secondary/20 rounded-2xl border-l-4 border-primary">
                      <div className="h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-black shrink-0">
                        {idx + 1}
                      </div>
                      <p className="text-foreground font-medium leading-relaxed">{suggestion}</p>
                    </div>
                  ))}
                </CardContent>
                <CardFooter className="flex-col gap-4">
                  <Button className="w-full rounded-full h-14 text-lg font-bold" onClick={() => setStep(1)}>
                    Retake Assessment
                  </Button>
                  <Button variant="outline" className="w-full rounded-full h-14" asChild>
                    <Link href="/detox">Start 7-Day Detox Challenge</Link>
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
