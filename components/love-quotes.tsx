"use client"

import { useEffect, useRef, useState } from "react"
import { Quote } from "lucide-react"

const quotes = [
  "You are my answered dua.",
  "Our destiny was written before we met.",
  "Every heartbeat whispers your name.",
  "In every lifetime, I choose you.",
  "You are the poem I never knew how to write.",
  "My soul recognized yours long before my eyes did.",
]

export function LoveQuotes() {
  const [activeIndex, setActiveIndex] = useState(0)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % quotes.length)
    }, 4000)
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [])

  return (
    <section className="relative overflow-hidden px-6 py-24 md:py-32">
      {/* Soft background glow */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 50% 60% at 50% 50%, hsl(346 77% 60% / 0.06) 0%, transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-4xl text-center">
        <div className="mb-8 flex justify-center">
          <Quote className="h-10 w-10 text-primary/40" />
        </div>

        <div className="relative min-h-[140px]">
          {quotes.map((quote, index) => (
            <p
              key={quote}
              className={`absolute inset-0 flex items-center justify-center font-serif text-3xl font-medium italic leading-relaxed text-foreground transition-all duration-700 md:text-4xl lg:text-5xl ${
                index === activeIndex
                  ? "translate-y-0 opacity-100"
                  : "translate-y-4 opacity-0"
              }`}
            >
              <span className="text-balance">{`"${quote}"`}</span>
            </p>
          ))}
        </div>

        {/* Quote navigation dots */}
        <div className="mt-12 flex items-center justify-center gap-2">
          {quotes.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === activeIndex
                  ? "w-8 bg-primary"
                  : "w-2 bg-muted-foreground/30"
              }`}
              aria-label={`Go to quote ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
