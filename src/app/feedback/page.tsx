
"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ShieldCheck, Send, CheckCircle } from "lucide-react"

export default function FeedbackPage() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    // Simulate API call to Firestore
    setTimeout(() => {
      setSubmitted(true)
      setLoading(false)
    }, 1500)
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container mx-auto px-4 py-32 flex items-center justify-center">
          <Card className="max-w-md w-full shadow-2xl border-none text-center p-8 space-y-6">
            <div className="h-20 w-20 bg-green-100 rounded-full flex items-center justify-center text-green-600 mx-auto">
              <CheckCircle className="h-10 w-10" />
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
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="age">Age</Label>
                    <Input id="age" type="number" placeholder="e.g. 20" required className="rounded-xl h-12" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="level">Year of Study</Label>
                    <Select required>
                      <SelectTrigger className="rounded-xl h-12">
                        <SelectValue placeholder="Select year" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">1st Year</SelectItem>
                        <SelectItem value="2">2nd Year</SelectItem>
                        <SelectItem value="3">3rd Year</SelectItem>
                        <SelectItem value="4">4th Year+</SelectItem>
                        <SelectItem value="grad">Graduate</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Primary Digital Habit</Label>
                  <Select required>
                    <SelectTrigger className="rounded-xl h-12">
                      <SelectValue placeholder="What consumes most of your time?" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="social">Social Media Scrolling</SelectItem>
                      <SelectItem value="gaming">Gaming</SelectItem>
                      <SelectItem value="streaming">Video Streaming (Netflix/YouTube)</SelectItem>
                      <SelectItem value="work">Study/Work</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="stress">Current Stress Level (1-10)</Label>
                  <Input id="stress" type="number" min="1" max="10" placeholder="How stressed do you feel?" required className="rounded-xl h-12" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="feedback">Anything else you'd like to share?</Label>
                  <Textarea 
                    id="feedback" 
                    placeholder="Describe how your digital habits impact your daily life..." 
                    className="rounded-xl min-h-[120px]"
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
