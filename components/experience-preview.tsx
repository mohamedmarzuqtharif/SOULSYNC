"use client"

import { Heart, Music, Sparkles, Stars } from "lucide-react"

const scenes = [
  {
    icon: Sparkles,
    title: "Romantic Intro",
    description:
      "A cinematic dark screen reveals your names, glowing softly with background music fading in.",
    visual: "Scene 1",
  },
  {
    icon: Heart,
    title: "Album Slideshow",
    description:
      "Your shared photos auto-slide with smooth fade transitions, floating particles, and a soft overlay glow.",
    visual: "Scene 2",
  },
  {
    icon: Stars,
    title: "Floating Love Lines",
    description:
      "Beautiful animated love quotes drift slowly upward in an infinite, dreamy loop.",
    visual: "Scene 3",
  },
  {
    icon: Music,
    title: "The Grand Finale",
    description:
      "A proposal moment with confetti explosions, glowing pink screens, and a memory download.",
    visual: "Scene 4",
  },
]

export function ExperiencePreview() {
  return (
    <section className="relative px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        {/* Section heading */}
        <div className="mb-16 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
            The Experience
          </p>
          <h2 className="font-serif text-4xl font-bold text-foreground md:text-5xl">
            <span className="text-balance">A Journey Through Your Love Story</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
            When your partner opens the private link, they are taken on a
            breathtaking cinematic journey.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div
            className="absolute left-1/2 hidden h-full w-px -translate-x-1/2 md:block"
            style={{
              background:
                "linear-gradient(to bottom, transparent, hsl(346 77% 60% / 0.3), transparent)",
            }}
            aria-hidden="true"
          />

          <div className="flex flex-col gap-12 md:gap-16">
            {scenes.map((scene, index) => (
              <div
                key={scene.title}
                className={`flex flex-col items-center gap-8 md:flex-row ${
                  index % 2 === 1 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Content */}
                <div className="flex-1 md:text-right">
                  <div
                    className={`glass-strong rounded-xl p-8 ${
                      index % 2 === 1 ? "md:text-left" : ""
                    }`}
                  >
                    <div
                      className={`mb-4 flex items-center gap-3 ${
                        index % 2 === 1
                          ? "md:justify-start"
                          : "md:justify-end"
                      }`}
                    >
                      {index % 2 === 1 && (
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                          <scene.icon className="h-5 w-5 text-primary" />
                        </div>
                      )}
                      <h3 className="font-serif text-2xl font-semibold text-foreground">
                        {scene.title}
                      </h3>
                      {index % 2 === 0 && (
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                          <scene.icon className="h-5 w-5 text-primary" />
                        </div>
                      )}
                    </div>
                    <p className="leading-relaxed text-muted-foreground">
                      {scene.description}
                    </p>
                  </div>
                </div>

                {/* Center dot */}
                <div className="relative z-10 hidden md:block">
                  <div className="love-glow-strong flex h-12 w-12 items-center justify-center rounded-full bg-background">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/20">
                      <span className="font-serif text-sm font-bold text-primary">
                        {index + 1}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Visual placeholder */}
                <div className="flex-1">
                  <div className="glass flex aspect-video items-center justify-center rounded-xl">
                    <div className="text-center">
                      <scene.icon className="mx-auto mb-3 h-10 w-10 text-primary/40" />
                      <p className="text-sm text-muted-foreground">
                        {scene.visual}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
