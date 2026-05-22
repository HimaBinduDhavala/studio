
"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Lock, LogIn, ShieldAlert } from "lucide-react"

export default function AdminLoginPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [credentials, setCredentials] = useState({ email: "", password: "" })

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    // Simulated auth check
    setTimeout(() => {
      if (credentials.email === "admin@mindfulscreen.edu" && credentials.password === "password123") {
        router.push("/admin/dashboard")
      } else {
        setError("Invalid administrator credentials.")
        setLoading(false)
      }
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-secondary/20">
      <Navigation />
      <div className="container mx-auto px-4 py-24 flex items-center justify-center">
        <Card className="max-w-md w-full shadow-2xl border-none">
          <CardHeader className="text-center space-y-4">
            <div className="h-16 w-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mx-auto">
              <Lock className="h-8 w-8" />
            </div>
            <div>
              <CardTitle className="text-3xl font-headline">Admin Access</CardTitle>
              <CardDescription>Secure portal for authorized administrators only.</CardDescription>
            </div>
          </CardHeader>
          <form onSubmit={handleLogin}>
            <CardContent className="space-y-4">
              {error && (
                <div className="bg-destructive/10 text-destructive p-3 rounded-xl flex items-center gap-2 text-sm">
                  <ShieldAlert className="h-4 w-4" />
                  {error}
                </div>
              )}
              <div className="space-y-2">
                <Label htmlFor="email">Admin Email</Label>
                <Input 
                  id="email" 
                  type="email" 
                  placeholder="admin@mindfulscreen.edu"
                  className="rounded-xl h-12"
                  value={credentials.email}
                  onChange={(e) => setCredentials({...credentials, email: e.target.value})}
                  required 
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input 
                  id="password" 
                  type="password" 
                  className="rounded-xl h-12"
                  value={credentials.password}
                  onChange={(e) => setCredentials({...credentials, password: e.target.value})}
                  required 
                />
              </div>
              <p className="text-xs text-muted-foreground text-center">
                Default for demo: admin@mindfulscreen.edu / password123
              </p>
            </CardContent>
            <CardFooter>
              <Button className="w-full rounded-full h-12" disabled={loading} type="submit">
                {loading ? "Authenticating..." : (
                  <>
                    Sign In <LogIn className="ml-2 h-5 w-5" />
                  </>
                )}
              </Button>
            </CardFooter>
          </form>
        </Card>
      </div>
    </div>
  )
}
