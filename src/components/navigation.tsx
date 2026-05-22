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
      <div className="container mx-auto flex h-16 items-center justify-between px-6 bg-white/90 backdrop-blur-xl border border-white/40 shadow-[0_8px_32px_rgba(0,0,0,0.08)] rounded-full pointer-events-auto overflow-hidden">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group shrink-0">
          <div className="rounded-xl bg-primary p-1.5 text-white shadow-lg group-hover:rotate-12 transition-transform">
            <Activity className="h-5 w-5" />
          </div>
          <span className="font-headline text-lg font-black tracking-tighter text-foreground hidden sm:inline-block">MindfulScreen</span>
        </Link>

        {/* Navigation Items - Desktop and tablet focused single row */}
        <div className="flex items-center gap-1 sm:gap-4 md:gap-6 overflow-x-auto no-scrollbar scroll-smooth">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "text-[10px] sm:text-xs md:text-sm font-bold transition-all hover:text-primary relative group flex items-center gap-1.5 whitespace-nowrap px-1 py-2",
                pathname === item.href ? "text-primary" : "text-muted-foreground"
              )}
            >
              <item.icon className="h-3 w-3 sm:h-4 sm:w-4 opacity-50 group-hover:opacity-100 transition-opacity" />
              <span>{item.name}</span>
              {pathname === item.href && (
                <span className="absolute bottom-1 left-0 right-0 h-0.5 bg-primary rounded-full" />
              )}
            </Link>
          ))}
          
          {/* Auth Item - Placed at the end of the same row */}
          {user ? (
            <Link
              href="/admin/dashboard"
              className={cn(
                "flex items-center gap-1.5 text-[10px] sm:text-xs md:text-sm font-bold px-3 py-1.5 rounded-full transition-all whitespace-nowrap",
                pathname.startsWith("/admin") 
                  ? "bg-primary text-white shadow-md" 
                  : "text-muted-foreground hover:text-primary hover:bg-secondary/50"
              )}
            >
              <UserCircle className="h-3 w-3 sm:h-4 sm:w-4" />
              <span>Dashboard</span>
            </Link>
          ) : (
            <Link
              href="/admin/login"
              className={cn(
                "flex items-center gap-1.5 text-[10px] sm:text-xs md:text-sm font-bold transition-all hover:text-primary group whitespace-nowrap px-1 py-2",
                pathname === "/admin/login" ? "text-primary" : "text-muted-foreground"
              )}
            >
              <Lock className="h-3 w-3 sm:h-4 sm:w-4 opacity-50 group-hover:opacity-100 transition-opacity" />
              <span>Login</span>
              {pathname === "/admin/login" && (
                <span className="absolute bottom-1 left-0 right-0 h-0.5 bg-primary rounded-full" />
              )}
            </Link>
          )}
        </div>
      </div>
    </nav>
  )
}
