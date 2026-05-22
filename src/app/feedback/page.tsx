
"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ShieldCheck, Send, CircleCheck } from "lucide-react"
import { getFirestore, useFirestore } from "@/firebase"
import { collection, addDoc, serverTimestamp } from "firebase/firestore"
import { errorEmitter } from "@/firebase/error-emitter"
import { FirestorePermissionError } from "@/firebase/errors"

export default function FeedbackPage() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const firestore = useFirestore()

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    screenTime: "",
    primaryHabit: "",
    stressLevel: "",
    sleepQuality: "",
    suggestions: ""
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!firestore) return

    setLoading(true)

    const feedbackData = {
      name: formData.name || "Anonymous",
      age: parseInt(formData.age),
      screenTime: parseFloat(formData.screenTime),
      primaryHabit: formData.primaryHabit,
      stressLevel: parseInt(formData.stressLevel),
      sleepQuality: formData.sleepQuality,
      suggestions: formData.suggestions,
      createdAt: serverTimestamp()
    }

    addDoc(collection(firestore, "feedback"), feedbackData)
      .then(() => {
        setSubmitted(true)
        setLoading(false)
      })
      .catch(async (error) => {
        const permissionError = new FirestorePermissionError({
          path: "feedback",
          operation: "create",
          requestResourceData: feedbackData,
        });
        errorEmitter.emit("permission-error", permissionError);
        setLoading(false)
      })
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container mx-auto px-4 py-32 flex items-center justify-center">
          <Card className="max-w-md w-full shadow-2xl border-none text-center p-8 space-y-6">
            <div className="h-20 w-20 bg-green-100 rounded-full flex items-center justify-center text-green-600 mx-auto">
              <CircleCheck className="h-10 w-10" />
            </div>
            <div className="space-y-2">
              <h2 className="text-3xl font-bold text-primary">Success!</h2>
              <p className="text-muted-foreground text-lg">Thank you. Your response has been recorded anonymously.</p>
            </div>
            <Button className="w-full rounded-full h-12" variant="outline" onClick={() => setSubmitted(false)}>
              Send another response
            </Button>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto space-y-8">
          <div className="text-center space-y-4">
            <h1 className="text-4xl font-bold font-headline text-primary">Anonymous Pulse Feedback</h1>
            <p className="text-xl text-muted-foreground">Your data helps us build a more mindful campus community.</p>
          </div>

          <Card className="shadow-2xl border-none overflow-hidden">
            <div className="bg-primary p-4 text-primary-foreground flex items-center gap-2 justify-center">
              <ShieldCheck className="h-5 w-5" />
              <span className="text-sm font-medium">Responses are fully encrypted and anonymous.</span>
            </div>
            <form onSubmit={handleSubmit}>
              <CardContent className="space-y-6 p-8">
                <div className="space-y-2">
                  <Label htmlFor="name">Name (Optional)</Label>
                  <Input 
                    id="name" 
                    placeholder="Leave blank for anonymity" 
                    className="rounded-xl h-12"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="age">Age</Label>
                    <Input 
                      id="age" 
                      type="number" 
                      placeholder="e.g. 20" 
                      required 
                      className="rounded-xl h-12"
                      value={formData.age}
                      onChange={(e) => setFormData({...formData, age: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="screenTime">Daily Screen Time (Hours)</Label>
                    <Input 
                      id="screenTime" 
                      type="number" 
                      step="0.5" 
                      placeholder="e.g. 5.5" 
                      required 
                      className="rounded-xl h-12"
                      value={formData.screenTime}
                      onChange={(e) => setFormData({...formData, screenTime: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Main Digital Habit Problem</Label>
                  <Select 
                    required 
                    onValueChange={(val) => setFormData({...formData, primaryHabit: val})}
                  >
                    <SelectTrigger className="rounded-xl h-12">
                      <SelectValue placeholder="What consumes most of your time?" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="social">Social Media Scrolling</SelectItem>
                      <SelectItem value="gaming">Gaming</SelectItem>
                      <SelectItem value="streaming">Video Streaming</SelectItem>
                      <SelectItem value="work">Study/Work</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="stress">Stress Level (1-10)</Label>
                    <Input 
                      id="stress" 
                      type="number" 
                      min="1" 
                      max="10" 
                      placeholder="1 (Low) to 10 (High)" 
                      required 
                      className="rounded-xl h-12"
                      value={formData.stressLevel}
                      onChange={(e) => setFormData({...formData, stressLevel: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Sleep Quality</Label>
                    <Select 
                      required 
                      onValueChange={(val) => setFormData({...formData, sleepQuality: val})}
                    >
                      <SelectTrigger className="rounded-xl h-12">
                        <SelectValue placeholder="Select quality" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Poor">Poor</SelectItem>
                        <SelectItem value="Fair">Fair</SelectItem>
                        <SelectItem value="Good">Good</SelectItem>
                        <SelectItem value="Excellent">Excellent</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="suggestions">Suggestions / Additional Comments</Label>
                  <Textarea 
                    id="suggestions" 
                    placeholder="Describe how your digital habits impact your daily life..." 
                    className="rounded-xl min-h-[120px]"
                    value={formData.suggestions}
                    onChange={(e) => setFormData({...formData, suggestions: e.target.value})}
                  />
                </div>
              </CardContent>
              <CardFooter className="p-8 pt-0">
                <Button className="w-full rounded-full h-14 text-lg font-bold" disabled={loading} type="submit">
                  {loading ? "Recording..." : (
                    <>
                      Submit Anonymous Response <Send className="ml-2 h-5 w-5" />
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
