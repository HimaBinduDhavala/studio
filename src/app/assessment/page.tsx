
"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { Progress } from "@/components/ui/progress"
import { personalizeWellnessSuggestions, type PersonalizedWellnessSuggestionsOutput } from "@/ai/flows/personalized-wellness-suggestions-flow"
import { HeartPulse, CheckCircle2, AlertCircle, TrendingUp, Info } from "lucide-react"
import { cn } from "@/lib/utils"

export default function AssessmentPage() {
  const [loading, setLoading] = useState(false)
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    screenTimeHours: 4,
    sleepHours: 7,
    bedtimeUsage: true,
    stressLevel: "",
  })
  const [result, setResult] = useState<{
    score: number
    category: "Healthy Balance" | "Moderate Risk" | "High Risk"
    suggestions: string[]
  } | null>(null)

  const calculateScore = () => {
    let score = 100
    // Screen time penalty (above 4 hours)
    if (formData.screenTimeHours > 4) {
      score -= Math.min(40, (formData.screenTimeHours - 4) * 5)
    }
    // Sleep penalty (below 8 hours)
    if (formData.sleepHours < 8) {
      score -= Math.min(30, (8 - formData.sleepHours) * 5)
    }
    // Bedtime usage penalty
    if (formData.bedtimeUsage) {
      score -= 20
    }
    
    let category: "Healthy Balance" | "Moderate Risk" | "High Risk"
    if (score >= 80) category = "Healthy Balance"
    else if (score >= 50) category = "Moderate Risk"
    else category = "High Risk"

    return { score: Math.max(0, score), category }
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
        stressLevel: formData.stressLevel || "Moderate stress from academic workload.",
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
    <div className="min-h-screen bg-background">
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
                  <CardTitle className="text-3xl">Digital Wellness Assessment</CardTitle>
                  <CardDescription className="text-lg">Measure your digital balance in less than 2 minutes.</CardDescription>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-muted-foreground text-center">
                  This tool analyzes your daily habits to calculate a wellness score and provide personalized suggestions for improvement.
                </p>
                <div className="bg-secondary/50 p-6 rounded-3xl space-y-4">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="text-primary h-5 w-5" />
                    <span>Private & Anonymous</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="text-primary h-5 w-5" />
                    <span>AI-Powered Insights</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="text-primary h-5 w-5" />
                    <span>Actionable Next Steps</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full rounded-full h-12 text-lg" onClick={() => setStep(2)}>
                  Start Now
                </Button>
              </CardFooter>
            </Card>
          )}

          {step === 2 && (
            <Card className="shadow-2xl border-none">
              <form onSubmit={handleSubmit}>
                <CardHeader>
                  <CardTitle>Tell us about your day</CardTitle>
                  <CardDescription>Be as honest as possible for the best suggestions.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  <div className="space-y-4">
                    <div className="flex justify-between items-end">
                      <Label htmlFor="screenTime" className="text-base font-semibold">Average daily screen time (hours)</Label>
                      <span className="text-primary font-bold text-xl">{formData.screenTimeHours}h</span>
                    </div>
                    <Input 
                      id="screenTime" 
                      type="range" 
                      min="0" 
                      max="24" 
                      step="0.5"
                      value={formData.screenTimeHours}
                      onChange={(e) => setFormData({...formData, screenTimeHours: parseFloat(e.target.value)})}
                      className="h-2 bg-secondary rounded-lg appearance-none cursor-pointer accent-primary"
                    />
                  </div>

                  <div className="space-y-4">
                    <div className="flex justify-between items-end">
                      <Label htmlFor="sleep" className="text-base font-semibold">Average sleep duration (hours)</Label>
                      <span className="text-primary font-bold text-xl">{formData.sleepHours}h</span>
                    </div>
                    <Input 
                      id="sleep" 
                      type="range" 
                      min="0" 
                      max="15" 
                      step="0.5"
                      value={formData.sleepHours}
                      onChange={(e) => setFormData({...formData, sleepHours: parseFloat(e.target.value)})}
                      className="h-2 bg-secondary rounded-lg appearance-none cursor-pointer accent-primary"
                    />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-secondary/30 rounded-2xl">
                    <div className="space-y-0.5">
                      <Label className="text-base font-semibold">Screen usage at bedtime</Label>
                      <p className="text-sm text-muted-foreground">Do you use devices in the hour before sleep?</p>
                    </div>
                    <Switch 
                      checked={formData.bedtimeUsage}
                      onCheckedChange={(checked) => setFormData({...formData, bedtimeUsage: checked})}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-base font-semibold">Describe your current stress level</Label>
                    <Textarea 
                      placeholder="e.g., Feeling overwhelmed with exams, or generally relaxed..."
                      className="rounded-2xl min-h-[100px]"
                      value={formData.stressLevel}
                      onChange={(e) => setFormData({...formData, stressLevel: e.target.value})}
                      required
                    />
                  </div>
                </CardContent>
                <CardFooter className="flex gap-4">
                  <Button variant="outline" className="flex-1 rounded-full h-12" onClick={() => setStep(1)} type="button">Back</Button>
                  <Button className="flex-[2] rounded-full h-12" disabled={loading} type="submit">
                    {loading ? "Generating Report..." : "Get Results"}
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
                  <CardTitle className="text-xl text-muted-foreground uppercase tracking-wider font-bold">Your Wellness Score</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="relative h-40 w-40 mx-auto flex items-center justify-center">
                    <div className="absolute inset-0 rounded-full border-[12px] border-secondary" />
                    <div className="text-5xl font-bold text-primary">{result.score}</div>
                  </div>
                  
                  <div className="text-center space-y-2">
                    <h3 className={cn(
                      "text-3xl font-bold",
                      result.category === "Healthy Balance" ? "text-green-600" : 
                      result.category === "Moderate Risk" ? "text-amber-600" : "text-destructive"
                    )}>
                      {result.category}
                    </h3>
                    <p className="text-muted-foreground px-4">
                      {result.category === "Healthy Balance" ? "Great job! You have a mindful relationship with your devices." :
                       result.category === "Moderate Risk" ? "You're doing okay, but there's room for improvement in your habits." :
                       "Your digital habits may be significantly impacting your well-being."}
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-2xl border-none">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="text-accent h-6 w-6" />
                    AI-Powered Suggestions
                  </CardTitle>
                  <CardDescription>Tailored specifically for your reported habits.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {result.suggestions.map((suggestion, idx) => (
                    <div key={idx} className="flex gap-4 p-4 bg-secondary/20 rounded-2xl">
                      <div className="h-8 w-8 rounded-full bg-white flex items-center justify-center text-primary font-bold shrink-0">
                        {idx + 1}
                      </div>
                      <p className="text-foreground leading-relaxed">{suggestion}</p>
                    </div>
                  ))}
                </CardContent>
                <CardFooter className="flex-col gap-4">
                  <Button className="w-full rounded-full h-12" onClick={() => setStep(1)}>Retake Assessment</Button>
                  <Button variant="outline" className="w-full rounded-full h-12" asChild>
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

import Link from "next/link"
