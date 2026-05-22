
"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { LayoutDashboard, ShieldCheck, HeartPulse, ListChecks, Lock } from "lucide-react"

const navItems = [
  { name: "Education", href: "/", icon: ShieldCheck },
  { name: "Wellness Score", href: "/assessment", icon: HeartPulse },
  { name: "Detox Challenge", href: "/detox", icon: ListChecks },
  { name: "Feedback", href: "/feedback", icon: ShieldCheck },
]

export function Navigation() {
  const pathname = usePathname()

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="rounded-xl bg-primary p-2 text-primary-foreground">
            <HeartPulse className="h-6 w-6" />
          </div>
          <span className="font-headline text-xl font-bold tracking-tight">MindfulScreen</span>
        </Link>

        <div className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-primary",
                pathname === item.href ? "text-primary" : "text-muted-foreground"
              )}
            >
              {item.name}
            </Link>
          ))}
          <Link
            href="/admin/login"
            className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-primary"
          >
            <Lock className="h-4 w-4" />
            Admin
          </Link>
        </div>

        {/* Mobile menu could be added here, but following instructions for simplicity first */}
      </div>
    </nav>
  )
}
