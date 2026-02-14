"use client"

import { Heart, Image, Music, Gamepad2, Share2, Download } from "lucide-react"

const features = [
  {
    icon: Heart,
    title: "Enter Your Names",
    description:
      "Begin your love story by entering both names. Watch as they come alive with beautiful animations.",
  },
  {
    icon: Image,
    title: "Upload Shared Memories",
    description:
      "Upload your favorite photos together. They become part of a stunning cinematic slideshow.",
  },
  {
    icon: Music,
    title: "Add Romantic Music",
    description:
      "Choose the perfect soundtrack for your love experience. Music that plays softly in the background.",
  },
  {
    icon: Gamepad2,
    title: "Proposal Mini-Game",
    description:
      'Play the "Catch The Falling Hearts" game. Score enough and a magical proposal moment appears.',
  },
  {
    icon: Share2,
    title: "Private Shareable Link",
    description:
      "Generate a unique private link. Share your love experience with that special someone.",
  },
  {
    icon: Download,
    title: "Download Memories",
    description:
      "Download your entire love story as a beautiful PDF or ZIP file to keep forever.",
  },
]

export function FeaturesSection() {
  return (
    <section className="relative px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        {/* Section heading */}
        <div className="mb-16 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
            How It Works
          </p>
          <h2 className="font-serif text-4xl font-bold text-foreground md:text-5xl">
            <span className="text-balance">Six Steps to a Magical Experience</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Every detail is crafted to make your partner feel the depth of your love.
          </p>
        </div>

        {/* Features grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="glass group rounded-xl p-8 transition-all duration-300 hover:love-glow"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 transition-colors group-hover:bg-primary/20">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <div className="mb-2 flex items-center gap-2">
                <span className="text-sm font-semibold text-primary">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="font-serif text-xl font-semibold text-foreground">
                  {feature.title}
                </h3>
              </div>
              <p className="leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
