"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Heart } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 200)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center px-6 py-24 text-center">
      {/* Radial glow behind hero */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 40%, hsl(346 77% 60% / 0.08) 0%, transparent 70%)",
        }}
      />

      <div
        className={`relative transition-all duration-1000 ${
          visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
        }`}
      >
        {/* Small heart icon */}
        <div className="mb-8 flex justify-center">
          <div className="love-glow-strong flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
            <Heart className="h-8 w-8 fill-primary text-primary" />
          </div>
        </div>

        {/* Headline */}
        <h1 className="text-glow mx-auto max-w-4xl font-serif text-5xl font-bold tracking-tight text-foreground md:text-7xl lg:text-8xl">
          <span className="text-balance">
            Create a Love Experience They Will{" "}
            <span className="text-primary">Never Forget</span>
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl">
          Upload your shared memories, add romantic music, and craft a magical
          digital journey that celebrates your unique love story.
        </p>

        {/* CTA Buttons */}
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Button
            asChild
            size="lg"
            className="love-glow-strong gap-2 bg-primary px-8 py-6 text-lg font-semibold text-primary-foreground transition-all hover:bg-primary/90"
          >
            <Link href="/create">
              <Heart className="h-5 w-5 fill-current" />
              Create Your SoulSync
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-border/50 px-8 py-6 text-lg text-foreground hover:bg-secondary"
          >
            <a href="#features">See How It Works</a>
          </Button>
        </div>

        {/* Stats */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-8 md:gap-16">
          {[
            { label: "Love Stories", value: "12,000+" },
            { label: "Memories Shared", value: "85,000+" },
            { label: "Happy Couples", value: "9,400+" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-serif text-3xl font-bold text-primary">
                {stat.value}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
