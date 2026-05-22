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
    <nav className="fixed top-6 left-0 right-0 z-50 px-2 sm:px-4 pointer-events-none">
      <div className="container mx-auto flex h-16 items-center justify-between px-3 sm:px-6 bg-white/95 backdrop-blur-xl border border-white/40 shadow-[0_8px_32px_rgba(0,0,0,0.08)] rounded-full pointer-events-auto">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-1.5 group shrink-0">
          <div className="rounded-lg bg-primary p-1.5 text-white shadow-lg group-hover:rotate-12 transition-transform">
            <Activity className="h-4 w-4 sm:h-5 sm:w-5" />
          </div>
          <span className="font-headline text-base sm:text-lg font-black tracking-tighter text-foreground hidden xs:inline-block">Mindful</span>
        </Link>

        {/* Navigation Items - Optimized single row with no scrolling */}
        <div className="flex items-center gap-0.5 sm:gap-2 md:gap-4">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "text-[9px] sm:text-xs md:text-sm font-bold transition-all hover:text-primary relative group flex items-center gap-1 sm:gap-1.5 whitespace-nowrap px-1 sm:px-2 py-2",
                pathname === item.href ? "text-primary" : "text-muted-foreground"
              )}
            >
              <item.icon className="h-3 w-3 sm:h-4 sm:w-4 opacity-50 group-hover:opacity-100 transition-opacity hidden md:inline-block" />
              <span>{item.name}</span>
              {pathname === item.href && (
                <span className="absolute bottom-1 left-1 sm:left-2 right-1 sm:right-2 h-0.5 bg-primary rounded-full" />
              )}
            </Link>
          ))}
          
          {/* Auth Item */}
          {user ? (
            <Link
              href="/admin/dashboard"
              className={cn(
                "flex items-center gap-1 sm:gap-1.5 text-[9px] sm:text-xs md:text-sm font-bold px-2 sm:px-4 py-1.5 rounded-full transition-all whitespace-nowrap shrink-0 ml-1 sm:ml-2",
                pathname.startsWith("/admin") 
                  ? "bg-primary text-white shadow-md" 
                  : "text-muted-foreground hover:text-primary hover:bg-secondary/50"
              )}
            >
              <UserCircle className="h-3 w-3 sm:h-4 sm:w-4" />
              <span className="hidden xs:inline-block">Dashboard</span>
              <span className="xs:hidden">Admin</span>
            </Link>
          ) : (
            <Link
              href="/admin/login"
              className={cn(
                "flex items-center gap-1 sm:gap-1.5 text-[9px] sm:text-xs md:text-sm font-bold transition-all hover:text-primary group whitespace-nowrap px-1 sm:px-2 py-2 ml-1 sm:ml-2 relative",
                pathname === "/admin/login" ? "text-primary" : "text-muted-foreground"
              )}
            >
              <Lock className="h-3 w-3 sm:h-4 sm:w-4 opacity-50 group-hover:opacity-100 transition-opacity hidden md:inline-block" />
              <span>Login</span>
              {pathname === "/admin/login" && (
                <span className="absolute bottom-1 left-1 sm:left-2 right-1 sm:right-2 h-0.5 bg-primary rounded-full" />
              )}
            </Link>
          )}
        </div>
      </div>
    </nav>
  )
}
