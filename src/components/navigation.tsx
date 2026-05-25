
"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { UserCircle, Activity, LayoutDashboard } from "lucide-react"
import { useUser } from "@/firebase"

const navItems = [
  { name: "Education", href: "/" },
  { name: "Take Assessment", href: "/assessment" },
  { name: "My Progress", href: "/dashboard" },
  { name: "Detox Challenge", href: "/detox" },
  { name: "Pulse Feedback", href: "/feedback" },
]

export function Navigation() {
  const pathname = usePathname()
  const { user } = useUser()

  return (
    <nav className="fixed top-6 left-0 right-0 z-50 px-4 pointer-events-none">
      <div className="container mx-auto flex h-14 items-center justify-between px-5 bg-white/95 backdrop-blur-xl border border-white/40 shadow-[0_8px_32px_rgba(0,0,0,0.06)] rounded-full pointer-events-auto">
        
        {/* Left: Logo and App Name */}
        <div className="flex items-center shrink-0">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="rounded-lg bg-primary p-1.5 text-white shadow-md group-hover:rotate-12 transition-transform">
              <Activity className="h-4 w-4" />
            </div>
            <span className="font-headline text-lg font-black tracking-tighter text-foreground">MindfulScreen</span>
          </Link>
        </div>

        {/* Center: Navigation Items */}
        <div className="hidden md:flex items-center justify-center flex-1 px-4">
          <div className="flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "text-[12px] font-bold transition-all hover:text-primary relative px-2.5 py-1.5 whitespace-nowrap uppercase tracking-wider",
                  pathname === item.href ? "text-primary" : "text-muted-foreground"
                )}
              >
                {item.name}
                {pathname === item.href && (
                  <span className="absolute bottom-0 left-2.5 right-2.5 h-0.5 bg-primary rounded-full" />
                )}
              </Link>
            ))}
          </div>
        </div>

        {/* Right: Auth Action */}
        <div className="flex items-center shrink-0 gap-2">
          {user && (
            <Link
              href="/admin/dashboard"
              title="Admin Panel"
              className={cn(
                "flex items-center justify-center h-9 w-9 rounded-full bg-slate-100 text-slate-600 transition-all hover:bg-slate-200",
                pathname === "/admin/dashboard" && "bg-primary/10 text-primary"
              )}
            >
              <LayoutDashboard className="h-4 w-4" />
            </Link>
          )}
          <Link
            href={user ? "/admin/dashboard" : "/admin/login"}
            title={user ? "Profile" : "Admin Login"}
            className={cn(
              "flex items-center justify-center h-9 w-9 rounded-full bg-primary text-white shadow-md transition-all hover:scale-105 active:scale-95",
              pathname.includes("/admin") && "ring-2 ring-primary ring-offset-2"
            )}
          >
            <UserCircle className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </nav>
  )
}
