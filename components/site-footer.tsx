import { Heart } from "lucide-react"

export function SiteFooter() {
  return (
    <footer className="border-t border-border/50 px-6 py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 md:flex-row md:justify-between">
        <div className="flex items-center gap-2">
          <Heart className="h-5 w-5 fill-primary text-primary" />
          <span className="font-serif text-lg font-semibold text-foreground">
            SoulSync
          </span>
        </div>
        <p className="text-sm text-muted-foreground">
          Crafted with love. Every heartbeat tells a story.
        </p>
        <div className="flex items-center gap-6">
          <a
            href="#"
            className="text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            Privacy
          </a>
          <a
            href="#"
            className="text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            Terms
          </a>
          <a
            href="#"
            className="text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            Contact
          </a>
        </div>
      </div>
    </footer>
  )
}
