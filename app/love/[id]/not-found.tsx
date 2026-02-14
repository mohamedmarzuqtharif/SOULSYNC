import Link from "next/link"
import { Heart } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 text-center">
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-secondary">
        <Heart className="h-10 w-10 text-muted-foreground" />
      </div>
      <h1 className="font-serif text-3xl font-bold text-foreground md:text-4xl">
        Memory Not Found
      </h1>
      <p className="max-w-md text-muted-foreground">
        This love link does not exist or may have been removed. Would you like
        to create your own SoulSync experience?
      </p>
      <Button
        asChild
        className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
      >
        <Link href="/create">
          <Heart className="h-4 w-4 fill-current" />
          Create Your SoulSync
        </Link>
      </Button>
    </div>
  )
}
