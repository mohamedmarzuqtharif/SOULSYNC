"use client"

import { Heart } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CtaSection() {
  return (
    <section className="relative px-6 py-24 md:py-32">
      <div className="mx-auto max-w-3xl">
        <div className="glass-strong love-glow relative overflow-hidden rounded-2xl p-10 text-center md:p-16">
          {/* Background accent */}
          <div
            className="pointer-events-none absolute inset-0"
            aria-hidden="true"
            style={{
              background:
                "radial-gradient(ellipse 80% 80% at 50% 100%, hsl(346 77% 60% / 0.08) 0%, transparent 60%)",
            }}
          />

          <div className="relative">
            <div className="mb-6 flex justify-center">
              <Heart className="h-12 w-12 fill-primary text-primary opacity-60" />
            </div>
            <h2 className="font-serif text-4xl font-bold text-foreground md:text-5xl">
              <span className="text-balance">Ready to Create Something Beautiful?</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
              Start crafting your love experience now. It only takes a few
              minutes to create memories that last forever.
            </p>
            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Button
                size="lg"
                className="love-glow-strong gap-2 bg-primary px-10 py-6 text-lg font-semibold text-primary-foreground transition-all hover:bg-primary/90"
              >
                <Heart className="h-5 w-5 fill-current" />
                Start Your SoulSync
              </Button>
            </div>
            <p className="mt-6 text-sm text-muted-foreground">
              Free to create. Share with the one you love.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
