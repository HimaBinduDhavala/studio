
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
      console.error(err)
      setError(err.message || "Failed to authenticate with Google.")
      setLoading(false)
    }
  }

  if (authLoading) return null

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
              <CardDescription>Secure portal for authorized administrators.</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {error && (
              <div className="bg-destructive/10 text-destructive p-3 rounded-xl flex items-center gap-2 text-sm">
                <ShieldAlert className="h-4 w-4" />
                {error}
              </div>
            )}
            <p className="text-sm text-center text-muted-foreground">
              Sign in with your authorized educator or administrator account to access student wellness analytics.
            </p>
          </CardContent>
          <CardFooter>
            <Button className="w-full rounded-full h-12" onClick={handleGoogleLogin} disabled={loading}>
              {loading ? "Authenticating..." : (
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
