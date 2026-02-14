"use client"

import { useEffect, useState, useCallback } from "react"
import { Heart, Volume2, VolumeX, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Memory } from "@/lib/types"

// ---------- Scene: Romantic Intro ----------
function RomanticIntro({
  memory,
  onContinue,
}: {
  memory: Memory
  onContinue: () => void
}) {
  const [step, setStep] = useState(0)

  useEffect(() => {
    const timers = [
      setTimeout(() => setStep(1), 800),
      setTimeout(() => setStep(2), 2200),
      setTimeout(() => setStep(3), 3800),
    ]
    return () => timers.forEach(clearTimeout)
  }, [])

  return (
    <section className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 50%, hsl(346 77% 60% / 0.1) 0%, transparent 70%)",
        }}
      />

      <div className="relative flex flex-col items-center gap-6">
        {/* Heart icon */}
        <div
          className={`transition-all duration-1000 ${
            step >= 1 ? "scale-100 opacity-100" : "scale-50 opacity-0"
          }`}
        >
          <div className="love-glow-strong flex h-24 w-24 items-center justify-center rounded-full bg-primary/10">
            <Heart className="h-12 w-12 fill-primary text-primary" />
          </div>
        </div>

        {/* Names */}
        <h1
          className={`text-glow font-serif text-5xl font-bold text-foreground transition-all duration-1000 md:text-7xl ${
            step >= 2 ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
          }`}
        >
          {memory.your_name}{" "}
          <span className="text-primary">&</span>{" "}
          {memory.lover_name}
        </h1>

        {/* Message */}
        {memory.message && (
          <p
            className={`max-w-lg text-lg leading-relaxed text-muted-foreground transition-all duration-1000 md:text-xl ${
              step >= 3
                ? "translate-y-0 opacity-100"
                : "translate-y-6 opacity-0"
            }`}
          >
            {memory.message}
          </p>
        )}

        {/* Continue */}
        <button
          onClick={onContinue}
          className={`mt-8 flex flex-col items-center gap-1 text-muted-foreground transition-all duration-1000 hover:text-primary ${
            step >= 3 ? "opacity-100" : "opacity-0"
          }`}
          aria-label="Continue to memories"
        >
          <span className="text-sm">Scroll into our story</span>
          <ChevronDown className="h-5 w-5 animate-bounce" />
        </button>
      </div>
    </section>
  )
}

// ---------- Scene: Album Slideshow ----------
function AlbumSlideshow({ images }: { images: string[] }) {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    if (images.length <= 1) return
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length)
    }, 3500)
    return () => clearInterval(timer)
  }, [images.length])

  if (images.length === 0) return null

  return (
    <section className="flex min-h-screen flex-col items-center justify-center gap-8 px-6 py-20">
      <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl">
        Our Memories
      </h2>

      <div className="relative h-80 w-full max-w-lg overflow-hidden rounded-2xl md:h-96">
        {images.map((img, i) => (
          <img
            key={i}
            src={img}
            alt={`Memory ${i + 1}`}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
              i === current ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
        {/* Overlay glow */}
        <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10" />
      </div>

      {/* Dots */}
      {images.length > 1 && (
        <div className="flex items-center gap-2">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-2 rounded-full transition-all ${
                i === current
                  ? "w-6 bg-primary"
                  : "w-2 bg-muted-foreground/30"
              }`}
              aria-label={`Go to image ${i + 1}`}
            />
          ))}
        </div>
      )}
    </section>
  )
}

// ---------- Scene: Floating Love Lines ----------
const LOVE_QUOTES = [
  "You are my answered prayer.",
  "Our destiny was written before we met.",
  "Every heartbeat whispers your name.",
  "In every lifetime, I choose you.",
  "You are the poem I never knew how to write.",
  "My soul recognized yours before we ever spoke.",
  "Loving you is the closest I have come to magic.",
  "You are my today and all of my tomorrows.",
]

function FloatingLoveLines() {
  return (
    <section className="relative flex min-h-[60vh] flex-col items-center justify-center overflow-hidden px-6 py-20">
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 50% 40% at 50% 50%, hsl(346 77% 60% / 0.06) 0%, transparent 70%)",
        }}
      />

      <div className="relative flex flex-col items-center gap-8">
        {LOVE_QUOTES.map((quote, i) => (
          <p
            key={i}
            className="animate-love-float font-serif text-lg text-muted-foreground/60 md:text-xl"
            style={{
              animationDelay: `${i * 0.8}s`,
              animationDuration: `${6 + (i % 3)}s`,
            }}
          >
            {`"${quote}"`}
          </p>
        ))}
      </div>

      <style jsx>{`
        @keyframes loveFloat {
          0%,
          100% {
            transform: translateY(0);
            opacity: 0.4;
          }
          50% {
            transform: translateY(-12px);
            opacity: 0.8;
          }
        }
        .animate-love-float {
          animation: loveFloat ease-in-out infinite;
        }
      `}</style>
    </section>
  )
}

// ---------- Scene: Proposal Game ----------
function ProposalGame({ loverName }: { loverName: string }) {
  const [score, setScore] = useState(0)
  const [hearts, setHearts] = useState<
    { id: number; x: number; y: number }[]
  >([])
  const [showProposal, setShowProposal] = useState(false)
  const [accepted, setAccepted] = useState(false)
  const [nextId, setNextId] = useState(0)

  const spawnHeart = useCallback(() => {
    const id = nextId
    setNextId((prev) => prev + 1)
    const newHeart = {
      id,
      x: Math.random() * 80 + 10,
      y: Math.random() * 60 + 10,
    }
    setHearts((prev) => [...prev, newHeart])
    setTimeout(() => {
      setHearts((prev) => prev.filter((h) => h.id !== id))
    }, 2000)
  }, [nextId])

  useEffect(() => {
    if (showProposal) return
    const timer = setInterval(spawnHeart, 800)
    return () => clearInterval(timer)
  }, [spawnHeart, showProposal])

  const catchHeart = (id: number) => {
    setHearts((prev) => prev.filter((h) => h.id !== id))
    const newScore = score + 1
    setScore(newScore)
    if (newScore >= 10) {
      setShowProposal(true)
    }
  }

  if (accepted) {
    return (
      <section className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 py-20 text-center">
        <div className="love-glow-strong flex h-28 w-28 items-center justify-center rounded-full bg-primary/20">
          <Heart className="h-14 w-14 fill-primary text-primary" />
        </div>
        <h2 className="text-glow font-serif text-4xl font-bold text-foreground md:text-5xl">
          Forever Yours
        </h2>
        <p className="max-w-md text-lg text-muted-foreground">
          This love story is just beginning. Every chapter with you is my
          favorite.
        </p>
      </section>
    )
  }

  if (showProposal) {
    return (
      <section className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 py-20 text-center">
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(ellipse 50% 40% at 50% 50%, hsl(346 77% 60% / 0.12) 0%, transparent 60%)",
          }}
        />
        <h2 className="text-glow relative font-serif text-3xl font-bold text-foreground md:text-5xl">
          Will you be mine forever, {loverName}?
        </h2>
        <div className="relative flex items-center gap-4">
          <Button
            onClick={() => setAccepted(true)}
            className="love-glow-strong gap-2 bg-primary px-8 py-6 text-lg text-primary-foreground hover:bg-primary/90"
          >
            <Heart className="h-5 w-5 fill-current" />
            Yes
          </Button>
          <Button
            onClick={() => setAccepted(true)}
            variant="outline"
            className="border-primary/30 px-8 py-6 text-lg text-foreground hover:bg-primary/10"
          >
            Forever
          </Button>
        </div>
      </section>
    )
  }

  return (
    <section className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 py-20">
      <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl">
        Catch the Hearts
      </h2>
      <p className="text-muted-foreground">
        Tap the falling hearts to unlock a surprise! ({score}/10)
      </p>

      {/* Progress */}
      <div className="h-2 w-48 overflow-hidden rounded-full bg-secondary">
        <div
          className="h-full rounded-full bg-primary transition-all"
          style={{ width: `${(score / 10) * 100}%` }}
        />
      </div>

      {/* Game area */}
      <div className="relative h-80 w-full max-w-lg overflow-hidden rounded-2xl border border-border/30 bg-card/50">
        {hearts.map((heart) => (
          <button
            key={heart.id}
            onClick={() => catchHeart(heart.id)}
            className="absolute animate-pulse transition-transform hover:scale-125"
            style={{
              left: `${heart.x}%`,
              top: `${heart.y}%`,
              transform: "translate(-50%, -50%)",
            }}
            aria-label="Catch this heart"
          >
            <Heart className="h-8 w-8 fill-primary text-primary drop-shadow-lg" />
          </button>
        ))}
      </div>
    </section>
  )
}

// ---------- Main Experience Component ----------
export function LoveExperience({ memory }: { memory: Memory }) {
  const [scene, setScene] = useState(0)
  const [muted, setMuted] = useState(true)
  const [audio, setAudio] = useState<HTMLAudioElement | null>(null)

  useEffect(() => {
    if (memory.music_url) {
      const a = new Audio(memory.music_url)
      a.loop = true
      a.volume = 0.4
      setAudio(a)
      return () => {
        a.pause()
        a.src = ""
      }
    }
  }, [memory.music_url])

  const toggleMusic = () => {
    if (!audio) return
    if (muted) {
      audio.play().catch(() => {})
      setMuted(false)
    } else {
      audio.pause()
      setMuted(true)
    }
  }

  return (
    <div className="relative min-h-screen bg-background text-foreground">
      {/* Music toggle */}
      {memory.music_url && (
        <button
          onClick={toggleMusic}
          className="glass fixed right-4 top-4 z-50 flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-secondary/30"
          aria-label={muted ? "Unmute music" : "Mute music"}
        >
          {muted ? (
            <VolumeX className="h-4 w-4 text-muted-foreground" />
          ) : (
            <Volume2 className="h-4 w-4 text-primary" />
          )}
        </button>
      )}

      {/* Scene 1: Romantic Intro */}
      {scene === 0 && (
        <RomanticIntro memory={memory} onContinue={() => setScene(1)} />
      )}

      {/* Scene 2+: Album, Quotes, Game */}
      {scene >= 1 && (
        <>
          {memory.images.length > 0 && (
            <AlbumSlideshow images={memory.images} />
          )}
          <FloatingLoveLines />
          <ProposalGame loverName={memory.lover_name} />
        </>
      )}
    </div>
  )
}
