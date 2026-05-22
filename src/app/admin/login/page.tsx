
"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Lock, LogIn, ShieldAlert } from "lucide-react"
import { useAuth, useUser } from "@/firebase"
import { signInWithPopup, GoogleAuthProvider } from "firebase/auth"

export default function AdminLoginPage() {
  const router = useRouter()
  const auth = useAuth()
  const { user, loading: authLoading } = useUser()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    if (user) {
      router.push("/admin/dashboard")
    }
  }, [user, router])

  const handleGoogleLogin = async () => {
    if (!auth) return
    setLoading(true)
    setError("")
    
    try {
      const provider = new GoogleAuthProvider()
      await signInWithPopup(auth, provider)
      router.push("/admin/dashboard")
    } catch (err: any) {
      setError(err.message || "Failed to authenticate with Google.")
      setLoading(false)
    }
  }

  if (authLoading) return null

  return (
    <div className="min-h-screen bg-secondary/10 flex flex-col">
      <Navigation />
      <div className="flex-1 container mx-auto px-4 flex items-center justify-center py-12">
        <Card className="max-w-md w-full shadow-2xl border-none">
          <CardHeader className="text-center space-y-4">
            <div className="h-20 w-20 bg-primary/10 text-primary rounded-[24px] flex items-center justify-center mx-auto">
              <Lock className="h-10 w-10" />
            </div>
            <div>
              <CardTitle className="text-3xl font-headline font-bold">Admin Portal</CardTitle>
              <CardDescription className="text-base">Secure access for authorized educators and staff.</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {error && (
              <div className="bg-destructive/10 text-destructive p-4 rounded-2xl flex items-center gap-3 text-sm border border-destructive/20">
                <ShieldAlert className="h-5 w-5 shrink-0" />
                <p>{error}</p>
              </div>
            )}
            <div className="bg-secondary/30 p-4 rounded-2xl">
              <p className="text-sm text-center text-muted-foreground leading-relaxed">
                Log in with your authorized Google account to access student wellness analytics, feedback reports, and AI insights.
              </p>
            </div>
          </CardContent>
          <CardFooter>
            <Button className="w-full rounded-full h-14 text-lg font-bold" onClick={handleGoogleLogin} disabled={loading}>
              {loading ? (
                "Authenticating..."
              ) : (
                <>
                  Sign In with Google <LogIn className="ml-2 h-5 w-5" />
                </>
              )}
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}
