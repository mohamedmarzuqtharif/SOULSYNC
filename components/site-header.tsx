"use client"

import Link from "next/link"
import { Heart } from "lucide-react"
import { Button } from "@/components/ui/button"

export function SiteHeader() {
  return (
    <header className="glass fixed left-0 right-0 top-0 z-50">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2">
          <Heart className="h-5 w-5 fill-primary text-primary" />
          <span className="font-serif text-xl font-bold text-foreground">
            SoulSync
          </span>
        </Link>
        <div className="hidden items-center gap-8 md:flex">
          <a
            href="#features"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Features
          </a>
          <a
            href="#experience"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Experience
          </a>
          <a
            href="#quotes"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Love Lines
          </a>
        </div>
        <Button
          asChild
          size="sm"
          className="gap-1.5 bg-primary text-sm text-primary-foreground hover:bg-primary/90"
        >
          <Link href="/create">
            <Heart className="h-3.5 w-3.5 fill-current" />
            Get Started
          </Link>
        </Button>
      </nav>
    </header>
  )
}
