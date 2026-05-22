
"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { ShieldCheck, Send, CircleCheck, AlertCircle } from "lucide-react"
import { useFirestore } from "@/firebase"
import { collection, addDoc, serverTimestamp } from "firebase/firestore"
import { errorEmitter } from "@/firebase/error-emitter"
import { FirestorePermissionError } from "@/firebase/errors"
import { useToast } from "@/hooks/use-toast"

const HABIT_OPTIONS = [
  { id: "social", label: "Social Media Scrolling" },
  { id: "gaming", label: "Gaming" },
  { id: "streaming", label: "Video Streaming" },
  { id: "distraction", label: "Study/Work Distraction" },
  { id: "other", label: "Other" }
]

export default function FeedbackPage() {
  const { toast } = useToast()
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const firestore = useFirestore()

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    screenTime: "",
    primaryHabits: [] as string[],
    otherHabitDetail: "",
    stressLevel: "",
    sleepQuality: "",
    suggestions: ""
  })

  const handleHabitToggle = (habitId: string) => {
    setFormData(prev => {
      const habits = prev.primaryHabits.includes(habitId)
        ? prev.primaryHabits.filter(h => h !== habitId)
        : [...prev.primaryHabits, habitId]
      return { ...prev, primaryHabits: habits }
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!firestore) return
    if (formData.primaryHabits.length === 0) {
      toast({
        variant: "destructive",
        title: "Selection Required",
        description: "Please select at least one digital habit problem."
      })
      return
    }

    setLoading(true)

    const feedbackData = {
      name: formData.name.trim() || "Anonymous",
      age: parseInt(formData.age),
      screenTime: parseFloat(formData.screenTime),
      primaryHabits: formData.primaryHabits,
      otherHabitDetail: formData.primaryHabits.includes('other') ? formData.otherHabitDetail : "",
      stressLevel: parseInt(formData.stressLevel),
      sleepQuality: formData.sleepQuality,
      suggestions: formData.suggestions.trim(),
      createdAt: serverTimestamp()
    }

    addDoc(collection(firestore, "feedback"), feedbackData)
      .then(() => {
        setSubmitted(true)
        setFormData({
          name: "",
          age: "",
          screenTime: "",
          primaryHabits: [],
          otherHabitDetail: "",
          stressLevel: "",
          sleepQuality: "",
          suggestions: ""
        })
      })
      .catch(async (error) => {
        const permissionError = new FirestorePermissionError({
          path: "feedback",
          operation: "create",
          requestResourceData: feedbackData,
        });
        errorEmitter.emit("permission-error", permissionError);
        toast({
          variant: "destructive",
          title: "Submission Failed",
          description: "We couldn't save your feedback. Please try again."
        })
      })
      .finally(() => {
        setLoading(false)
      })
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container mx-auto px-4 py-32 flex items-center justify-center animate-in fade-in zoom-in duration-500">
          <Card className="max-w-md w-full shadow-2xl border-none text-center p-8 space-y-6 bg-white/80 backdrop-blur-sm">
            <div className="h-24 w-24 bg-accent/10 rounded-[32px] flex items-center justify-center text-accent mx-auto shadow-inner">
              <CircleCheck className="h-12 w-12" />
            </div>
            <div className="space-y-3">
              <h2 className="text-3xl font-black text-primary tracking-tight">Success!</h2>
              <p className="text-muted-foreground text-lg font-medium leading-relaxed px-4">
                Your response has been recorded successfully. Thank you for contributing to our community wellness data.
              </p>
            </div>
            <Button 
              className="w-full rounded-full h-14 text-lg font-bold shadow-lg btn-hover-effect" 
              onClick={() => setSubmitted(false)}
            >
              Send another response
            </Button>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-secondary/20 pb-20 pt-28">
      <Navigation />
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto space-y-12">
          <header className="text-center space-y-4 animate-in fade-in slide-in-from-top-4 duration-700">
            <h1 className="text-5xl font-black font-headline text-primary tracking-tighter">Anonymous Pulse</h1>
            <p className="text-xl text-muted-foreground font-medium max-w-lg mx-auto">Your honest feedback helps us build a more mindful campus community.</p>
          </header>

          <Card className="shadow-2xl border-none overflow-hidden bg-white/90 backdrop-blur-xl animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
            <div className="bg-primary/5 p-4 text-primary flex items-center gap-3 justify-center border-b border-primary/10">
              <ShieldCheck className="h-5 w-5" />
              <span className="text-sm font-black uppercase tracking-widest opacity-80">100% Encrypted & Anonymous</span>
            </div>
            <form onSubmit={handleSubmit}>
              <CardContent className="space-y-10 p-10">
                <div className="space-y-3">
                  <Label htmlFor="name" className="text-xs font-black uppercase tracking-widest text-muted-foreground">Name (Optional)</Label>
                  <Input 
                    id="name" 
                    placeholder="Leave blank for full anonymity" 
                    className="rounded-[20px] h-14 border-2 focus-visible:ring-primary shadow-sm px-6"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <Label htmlFor="age" className="text-xs font-black uppercase tracking-widest text-muted-foreground">Your Age</Label>
                    <Input 
                      id="age" 
                      type="number" 
                      placeholder="e.g. 20" 
                      required 
                      className="rounded-[20px] h-14 border-2 shadow-sm px-6"
                      value={formData.age}
                      onChange={(e) => setFormData({...formData, age: e.target.value})}
                    />
                  </div>
                  <div className="space-y-3">
                    <Label htmlFor="screenTime" className="text-xs font-black uppercase tracking-widest text-muted-foreground">Avg. Daily Hours</Label>
                    <Input 
                      id="screenTime" 
                      type="number" 
                      step="0.5" 
                      placeholder="e.g. 6.5" 
                      required 
                      className="rounded-[20px] h-14 border-2 shadow-sm px-6"
                      value={formData.screenTime}
                      onChange={(e) => setFormData({...formData, screenTime: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="flex flex-col gap-1">
                    <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Digital Habit Focus (Select All That Apply)</Label>
                    <p className="text-xs text-muted-foreground font-medium">Which areas consume most of your attention?</p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-secondary/20 p-6 rounded-[32px] border-2 border-dashed">
                    {HABIT_OPTIONS.map((habit) => (
                      <div key={habit.id} className="flex items-center space-x-3 bg-white p-4 rounded-2xl shadow-sm border-2 border-transparent hover:border-primary/20 transition-all cursor-pointer">
                        <Checkbox 
                          id={`habit-${habit.id}`} 
                          checked={formData.primaryHabits.includes(habit.id)}
                          onCheckedChange={() => handleHabitToggle(habit.id)}
                          className="h-5 w-5"
                        />
                        <Label 
                          htmlFor={`habit-${habit.id}`} 
                          className="text-sm font-bold leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                        >
                          {habit.label}
                        </Label>
                      </div>
                    ))}
                  </div>

                  {formData.primaryHabits.includes('other') && (
                    <div className="space-y-3 animate-in fade-in slide-in-from-top-2 duration-300">
                      <Label htmlFor="otherHabit" className="text-[10px] font-black uppercase tracking-widest text-primary">Specify Other Problem</Label>
                      <Input 
                        id="otherHabit" 
                        placeholder="Please describe..." 
                        required 
                        className="rounded-2xl h-12 border-primary/20 bg-primary/5 shadow-inner px-6"
                        value={formData.otherHabitDetail}
                        onChange={(e) => setFormData({...formData, otherHabitDetail: e.target.value})}
                      />
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <Label htmlFor="stress" className="text-xs font-black uppercase tracking-widest text-muted-foreground">Stress Intensity (1-10)</Label>
                    <Input 
                      id="stress" 
                      type="number" 
                      min="1" 
                      max="10" 
                      placeholder="e.g. 7" 
                      required 
                      className="rounded-[20px] h-14 border-2 shadow-sm px-6"
                      value={formData.stressLevel}
                      onChange={(e) => setFormData({...formData, stressLevel: e.target.value})}
                    />
                  </div>
                  <div className="space-y-3">
                    <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Sleep Quality</Label>
                    <Select 
                      required 
                      onValueChange={(val) => setFormData({...formData, sleepQuality: val})}
                    >
                      <SelectTrigger className="rounded-[20px] h-14 border-2 shadow-sm px-6 font-bold">
                        <SelectValue placeholder="Select one..." />
                      </SelectTrigger>
                      <SelectContent className="rounded-2xl">
                        <SelectItem value="Poor" className="font-medium">Poor</SelectItem>
                        <SelectItem value="Fair" className="font-medium">Fair</SelectItem>
                        <SelectItem value="Good" className="font-medium">Good</SelectItem>
                        <SelectItem value="Excellent" className="font-medium">Excellent</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-3">
                  <Label htmlFor="suggestions" className="text-xs font-black uppercase tracking-widest text-muted-foreground">Impacts & Suggestions</Label>
                  <Textarea 
                    id="suggestions" 
                    placeholder="How do these habits affect your studies or mood? Any ideas for campus wellness?" 
                    className="rounded-[32px] min-h-[160px] border-2 shadow-sm p-8 font-medium resize-none"
                    value={formData.suggestions}
                    onChange={(e) => setFormData({...formData, suggestions: e.target.value})}
                  />
                </div>
              </CardContent>
              <CardFooter className="p-10 pt-0">
                <Button 
                  className="w-full rounded-full h-20 text-xl font-black shadow-2xl shadow-primary/30 btn-hover-effect" 
                  disabled={loading} 
                  type="submit"
                >
                  {loading ? (
                    <span className="flex items-center gap-3">
                      <span className="h-5 w-5 border-4 border-white/30 border-t-white rounded-full animate-spin" /> 
                      Recording...
                    </span>
                  ) : (
                    <>
                      Submit Anonymous Response <Send className="ml-3 h-6 w-6" />
                    </>
                  )}
                </Button>
              </CardFooter>
            </form>
          </Card>
        </div>
      </div>
    </div>
  )
}
