"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { ShieldCheck, HeartPulse, ListChecks, UserCircle, Activity } from "lucide-react"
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
      <div className="container mx-auto flex h-16 items-center justify-between px-6 bg-white/95 backdrop-blur-xl border border-white/40 shadow-[0_8px_32px_rgba(0,0,0,0.08)] rounded-full pointer-events-auto">
        
        {/* Logo and App Name */}
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2 group shrink-0">
            <div className="rounded-xl bg-primary p-2 text-white shadow-lg group-hover:rotate-12 transition-transform">
              <Activity className="h-5 w-5" />
            </div>
            <span className="font-headline text-xl font-black tracking-tighter text-foreground">MindfulScreen</span>
          </Link>

          {/* Navigation Items - Inline with Logo */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "text-sm font-bold transition-all hover:text-primary relative group flex items-center gap-2 px-3 py-2",
                  pathname === item.href ? "text-primary" : "text-muted-foreground"
                )}
              >
                <span>{item.name}</span>
                {pathname === item.href && (
                  <span className="absolute bottom-1 left-3 right-3 h-0.5 bg-primary rounded-full" />
                )}
              </Link>
            ))}
          </div>
        </div>

        {/* Right Side: Auth Action */}
        <div className="flex items-center">
          {user ? (
            <Link
              href="/admin/dashboard"
              title="Admin Dashboard"
              className={cn(
                "flex items-center justify-center h-10 w-10 rounded-full bg-primary text-white shadow-lg transition-all hover:scale-110 active:scale-95",
                pathname.startsWith("/admin") && "ring-2 ring-primary ring-offset-2"
              )}
            >
              <UserCircle className="h-6 w-6" />
            </Link>
          ) : (
            <Link
              href="/admin/login"
              title="Admin Login"
              className={cn(
                "flex items-center justify-center h-10 w-10 rounded-full bg-primary text-white shadow-lg transition-all hover:scale-110 active:scale-95",
                pathname === "/admin/login" && "ring-2 ring-primary ring-offset-2"
              )}
            >
              <UserCircle className="h-6 w-6" />
            </Link>
          )}

          {/* Mobile Menu Indicator (Optional - items always visible but small on tiny screens) */}
          <div className="lg:hidden flex ml-4 items-center gap-2">
            {/* Fallback for mobile view to keep it compact */}
            <span className="text-[10px] font-bold text-muted-foreground hidden sm:block">Menu</span>
          </div>
        </div>
      </div>

      {/* Mobile-only secondary bar for links if screen is too narrow */}
      <div className="lg:hidden container mx-auto mt-2 flex justify-center gap-4 py-2 px-4 pointer-events-auto overflow-x-auto no-scrollbar">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "text-[10px] sm:text-xs font-bold whitespace-nowrap px-3 py-1.5 rounded-full bg-white/80 backdrop-blur-md shadow-sm border",
              pathname === item.href ? "text-primary border-primary/20 bg-primary/5" : "text-muted-foreground border-transparent"
            )}
          >
            {item.name}
          </Link>
        ))}
      </div>
    </nav>
  )
}
