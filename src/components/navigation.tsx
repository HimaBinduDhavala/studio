"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { ShieldCheck, HeartPulse, ListChecks, Lock, UserCircle, Activity } from "lucide-react"
import { useUser } from "@/firebase"

const navItems = [
  { name: "Education", href: "/", icon: ShieldCheck },
  { name: "Wellness Score", href: "/assessment", icon: HeartPulse },
  { name: "Detox Challenge", href: "/detox", icon: ListChecks },
  { name: "Pulse Feedback", href: "/feedback", icon: Activity },
]

export function Navigation() {
  const pathname = usePathname()
  const { user } = useUser()

  return (
    <nav className="fixed top-6 left-0 right-0 z-50 px-4 pointer-events-none">
      <div className="container mx-auto flex h-16 items-center justify-between px-6 bg-white/80 backdrop-blur-xl border border-white/40 shadow-[0_8px_32px_rgba(0,0,0,0.08)] rounded-full pointer-events-auto">
        <Link href="/" className="flex items-center gap-2 group shrink-0">
          <div className="rounded-2xl bg-primary p-1.5 text-white shadow-lg group-hover:rotate-12 transition-transform">
            <Activity className="h-5 w-5" />
          </div>
          <span className="font-headline text-xl font-black tracking-tighter text-foreground">MindfulScreen</span>
        </Link>

        {/* Desktop and Tablet Navigation */}
        <div className="hidden lg:flex items-center gap-6">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "text-sm font-bold transition-all hover:text-primary relative group flex items-center gap-2 whitespace-nowrap",
                pathname === item.href ? "text-primary" : "text-muted-foreground"
              )}
            >
              <item.icon className="h-4 w-4 opacity-50 group-hover:opacity-100 transition-opacity" />
              {item.name}
              {pathname === item.href && (
                <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary rounded-full animate-in fade-in zoom-in duration-300" />
              )}
            </Link>
          ))}
          
          {user ? (
            <Link
              href="/admin/dashboard"
              className={cn(
                "flex items-center gap-2 text-sm font-bold px-4 py-2 rounded-full transition-all whitespace-nowrap",
                pathname.startsWith("/admin") 
                  ? "bg-primary text-white shadow-lg" 
                  : "bg-secondary text-muted-foreground hover:bg-secondary/70"
              )}
            >
              <UserCircle className="h-4 w-4" />
              Dashboard
            </Link>
          ) : (
            <Link
              href="/admin/login"
              className={cn(
                "flex items-center gap-2 text-sm font-bold transition-all hover:text-primary group whitespace-nowrap",
                pathname === "/admin/login" ? "text-primary" : "text-muted-foreground"
              )}
            >
              <Lock className="h-4 w-4 opacity-50 group-hover:opacity-100 transition-opacity" />
              Login
            </Link>
          )}
        </div>

        {/* Mobile-Friendly compact view for smaller screens */}
        <div className="flex lg:hidden items-center gap-3">
           {user ? (
            <Link
              href="/admin/dashboard"
              className="p-2 bg-primary text-white rounded-full shadow-md"
              title="Dashboard"
            >
              <UserCircle className="h-5 w-5" />
            </Link>
          ) : (
            <Link
              href="/admin/login"
              className="p-2 bg-secondary text-muted-foreground rounded-full"
              title="Admin Login"
            >
              <Lock className="h-5 w-5" />
            </Link>
          )}
        </div>
      </div>
    </nav>
  )
}
