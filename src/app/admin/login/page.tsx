
"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Lock, LogIn, ShieldAlert, Mail, Key, Info, Sparkles } from "lucide-react"
import { useAuth, useUser } from "@/firebase"
import { signInWithPopup, GoogleAuthProvider, signInWithEmailAndPassword, createUserWithEmailAndPassword } from "firebase/auth"
import { useToast } from "@/hooks/use-toast"

export default function AdminLoginPage() {
  const router = useRouter()
  const auth = useAuth()
  const { toast } = useToast()
  const { user, loading: authLoading } = useUser()
  
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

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
      toast({
        title: "Google sign-in successful",
        description: "Welcome to the wellness dashboard.",
      })
      router.push("/admin/dashboard")
    } catch (err: any) {
      let message = "Google sign-in failed. Please try again."
      if (err.code === 'auth/popup-closed-by-user') {
        message = "Login popup closed. Please try again."
      }
      setError(message)
      setLoading(false)
    }
  }

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!auth) return
    if (!email || !password) {
      setError("Please enter both email and password.")
      return
    }

    setLoading(true)
    setError("")

    try {
      // Step 1: Try to sign in
      await signInWithEmailAndPassword(auth, email, password)
      toast({
        title: "Login successful",
        description: "Welcome back!",
      })
      router.push("/admin/dashboard")
    } catch (err: any) {
      // Step 2: If sign in fails, check if we should try creating an account
      // Firebase modern auth often returns 'auth/invalid-credential' for both wrong password and missing user
      if (err.code === 'auth/user-not-found' || err.code === 'auth/invalid-credential') {
        try {
          // Attempt automatic account creation for "Community/Demo" mode
          await createUserWithEmailAndPassword(auth, email, password)
          toast({
            title: "Account created successfully",
            description: "Your new admin profile is ready.",
          })
          router.push("/admin/dashboard")
        } catch (createErr: any) {
          // If creation fails because email exists, it means the original login failed due to WRONG PASSWORD
          if (createErr.code === 'auth/email-already-in-use') {
            setError("Incorrect password")
          } else if (createErr.code === 'auth/weak-password') {
            setError("Password should be at least 6 characters.")
          } else {
            setError(createErr.message || "Authentication failed.")
          }
          setLoading(false)
        }
      } else if (err.code === 'auth/too-many-requests') {
        setError("Too many failed attempts. Please try again later.")
        setLoading(false)
      } else {
        setError(err.message || "An unexpected error occurred.")
        setLoading(false)
      }
    }
  }

  if (authLoading) return (
    <div className="min-h-screen flex items-center justify-center bg-secondary/10">
      <div className="h-12 w-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
    </div>
  )

  return (
    <div className="min-h-screen bg-secondary/10 flex flex-col">
      <Navigation />
      <div className="flex-1 container mx-auto px-4 flex items-center justify-center py-12">
        <Card className="max-w-md w-full shadow-2xl border-none overflow-hidden bg-white/95 backdrop-blur-xl animate-in fade-in zoom-in duration-500">
          <div className="bg-primary h-2 w-full" />
          <CardHeader className="text-center space-y-4 pt-12 pb-8">
            <div className="h-20 w-20 bg-primary/10 text-primary rounded-[28px] flex items-center justify-center mx-auto shadow-inner transition-transform hover:scale-105 duration-300">
              <Lock className="h-10 w-10" />
            </div>
            <div>
              <CardTitle className="text-3xl font-headline font-bold tracking-tight">Admin Portal</CardTitle>
              <CardDescription className="text-base font-medium">Community Access Mode Enabled</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-6 px-8">
            {error && (
              <div className="bg-destructive/10 text-destructive p-4 rounded-2xl flex flex-col gap-2 text-sm border border-destructive/20 animate-in shake duration-300">
                <div className="flex items-center gap-3">
                  <ShieldAlert className="h-5 w-5 shrink-0" />
                  <p className="font-bold">{error}</p>
                </div>
              </div>
            )}
            
            <form onSubmit={handleEmailLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Email Address</Label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input 
                    id="email"
                    type="email"
                    placeholder="admin@school.edu"
                    className="pl-12 h-12 rounded-2xl border-2 focus-visible:ring-primary"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="password" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Password</Label>
                <div className="relative">
                  <Key className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input 
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    className="pl-12 h-12 rounded-2xl border-2 focus-visible:ring-primary"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              </div>
              <Button type="submit" className="w-full h-12 rounded-2xl font-black shadow-lg btn-hover-effect" disabled={loading}>
                {loading ? "Authenticating..." : (
                  <>Enter Dashboard <LogIn className="ml-2 h-4 w-4" /></>
                )}
              </Button>
            </form>

            <div className="relative py-4">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white px-4 text-muted-foreground font-bold tracking-widest">Or</span>
              </div>
            </div>

            <Button 
              variant="outline" 
              className="w-full h-12 rounded-2xl border-2 font-black shadow-sm bg-white hover:bg-secondary/50 btn-hover-effect" 
              onClick={handleGoogleLogin} 
              disabled={loading}
              type="button"
            >
              <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24">
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 12-4.53z"
                  fill="#EA4335"
                />
              </svg>
              Google Workspace
            </Button>
            
            <div className="pt-2 flex items-start gap-2 text-[10px] text-muted-foreground font-medium leading-tight p-4 bg-primary/5 rounded-2xl border border-primary/10">
              <Sparkles className="h-4 w-4 shrink-0 mt-0.5 text-primary animate-pulse" />
              <p>Enter any email and password. If the account doesn't exist, it will be created for you automatically.</p>
            </div>
          </CardContent>
          <CardFooter className="bg-secondary/20 p-8 flex justify-center">
            <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest text-center opacity-60">
              MindfulScreen • Secure Community Access
            </p>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}
