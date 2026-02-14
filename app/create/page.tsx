import { Heart } from "lucide-react"
import { LoveForm } from "@/components/love-form"
import { FloatingHearts } from "@/components/floating-hearts"

export const metadata = {
  title: "Create Your SoulSync - Craft a Love Experience",
  description:
    "Enter your names, upload shared memories, and create a magical romantic journey to share with your loved one.",
}

export default function CreatePage() {
  return (
    <>
      <FloatingHearts />
      <div className="relative flex min-h-screen flex-col items-center justify-center px-4 py-24">
        {/* Radial glow */}
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 50% 40%, hsl(346 77% 60% / 0.06) 0%, transparent 70%)",
          }}
        />

        <div className="relative z-10 w-full max-w-xl">
          {/* Header */}
          <div className="mb-8 flex flex-col items-center gap-4 text-center">
            <a href="/" className="flex items-center gap-2">
              <Heart className="h-5 w-5 fill-primary text-primary" />
              <span className="font-serif text-xl font-bold text-foreground">
                SoulSync
              </span>
            </a>
            <h1 className="text-glow font-serif text-4xl font-bold text-foreground md:text-5xl">
              Create Your SoulSync
            </h1>
            <p className="max-w-md text-muted-foreground">
              Fill in the details below to craft a unique love experience that
              can be shared with your special someone.
            </p>
          </div>

          {/* Form Card */}
          <div className="glass-strong rounded-2xl p-6 md:p-8">
            <LoveForm />
          </div>
        </div>
      </div>
    </>
  )
}
