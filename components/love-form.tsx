"use client"

import { useState, useRef } from "react"
import { Heart, Upload, Music, Sparkles, X, Loader2, Copy, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

export function LoveForm() {
  const [form, setForm] = useState({
    yourName: "",
    loverName: "",
    message: "",
    musicUrl: "",
  })
  const [images, setImages] = useState<string[]>([])
  const [previews, setPreviews] = useState<string[]>([])
  const [link, setLink] = useState("")
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files) return

    Array.from(files).forEach((file) => {
      const reader = new FileReader()
      reader.onload = () => {
        const result = reader.result as string
        setPreviews((prev) => [...prev, result])
        setImages((prev) => [...prev, result])
      }
      reader.readAsDataURL(file)
    })
  }

  const removeImage = (index: number) => {
    setPreviews((prev) => prev.filter((_, i) => i !== index))
    setImages((prev) => prev.filter((_, i) => i !== index))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.yourName || !form.loverName) return

    setLoading(true)
    try {
      const res = await fetch("/api/memory", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          images,
        }),
      })
      const data = await res.json()
      if (data.link) {
        setLink(`${window.location.origin}${data.link}`)
      }
    } catch (err) {
      console.error("Error creating memory:", err)
    } finally {
      setLoading(false)
    }
  }

  const copyLink = async () => {
    await navigator.clipboard.writeText(link)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (link) {
    return (
      <div className="flex flex-col items-center gap-6 text-center">
        <div className="love-glow-strong flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
          <Heart className="h-10 w-10 fill-primary text-primary" />
        </div>
        <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl">
          Your SoulSync is Ready
        </h2>
        <p className="max-w-md text-muted-foreground">
          Share this magical link with{" "}
          <span className="font-semibold text-primary">{form.loverName}</span>{" "}
          to give them an unforgettable love experience.
        </p>
        <div className="flex w-full max-w-lg items-center gap-2">
          <div className="glass flex-1 rounded-lg px-4 py-3 text-sm text-foreground">
            <span className="break-all">{link}</span>
          </div>
          <Button
            onClick={copyLink}
            className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
          >
            {copied ? (
              <Check className="h-4 w-4" />
            ) : (
              <Copy className="h-4 w-4" />
            )}
            {copied ? "Copied" : "Copy"}
          </Button>
        </div>
        <Button
          variant="outline"
          className="border-border/50 text-foreground hover:bg-secondary"
          onClick={() => window.open(link, "_blank")}
        >
          Preview Experience
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      {/* Names */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="yourName" className="text-sm text-muted-foreground">
            Your Name
          </Label>
          <Input
            id="yourName"
            placeholder="Enter your name"
            value={form.yourName}
            onChange={(e) => setForm({ ...form, yourName: e.target.value })}
            required
            className="border-border/50 bg-secondary/50 text-foreground placeholder:text-muted-foreground focus:border-primary"
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="loverName" className="text-sm text-muted-foreground">
            {"Lover's Name"}
          </Label>
          <Input
            id="loverName"
            placeholder="Enter their name"
            value={form.loverName}
            onChange={(e) => setForm({ ...form, loverName: e.target.value })}
            required
            className="border-border/50 bg-secondary/50 text-foreground placeholder:text-muted-foreground focus:border-primary"
          />
        </div>
      </div>

      {/* Love Message */}
      <div className="flex flex-col gap-2">
        <Label htmlFor="message" className="text-sm text-muted-foreground">
          Love Message
        </Label>
        <Textarea
          id="message"
          placeholder="Write a heartfelt message..."
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          rows={4}
          className="border-border/50 bg-secondary/50 text-foreground placeholder:text-muted-foreground focus:border-primary"
        />
      </div>

      {/* Image Upload */}
      <div className="flex flex-col gap-2">
        <Label className="text-sm text-muted-foreground">
          Shared Memories (Images)
        </Label>
        <div
          onClick={() => fileRef.current?.click()}
          className="glass flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg p-8 transition-all hover:bg-secondary/20"
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") fileRef.current?.click()
          }}
        >
          <Upload className="h-8 w-8 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">
            Click to upload your photos
          </p>
          <input
            ref={fileRef}
            type="file"
            multiple
            accept="image/*"
            onChange={handleImageUpload}
            className="hidden"
          />
        </div>
        {previews.length > 0 && (
          <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-4">
            {previews.map((preview, i) => (
              <div key={i} className="group relative aspect-square overflow-hidden rounded-lg">
                <img
                  src={preview}
                  alt={`Memory ${i + 1}`}
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => removeImage(i)}
                  className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-background/80 text-foreground opacity-0 transition-opacity group-hover:opacity-100"
                  aria-label={`Remove image ${i + 1}`}
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Music URL */}
      <div className="flex flex-col gap-2">
        <Label htmlFor="musicUrl" className="text-sm text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <Music className="h-3.5 w-3.5" />
            Background Music URL (optional)
          </span>
        </Label>
        <Input
          id="musicUrl"
          placeholder="Paste a music URL..."
          value={form.musicUrl}
          onChange={(e) => setForm({ ...form, musicUrl: e.target.value })}
          className="border-border/50 bg-secondary/50 text-foreground placeholder:text-muted-foreground focus:border-primary"
        />
      </div>

      {/* Submit */}
      <Button
        type="submit"
        disabled={loading || !form.yourName || !form.loverName}
        className="love-glow-strong mt-2 gap-2 bg-primary py-6 text-lg font-semibold text-primary-foreground transition-all hover:bg-primary/90 disabled:opacity-50"
      >
        {loading ? (
          <Loader2 className="h-5 w-5 animate-spin" />
        ) : (
          <Sparkles className="h-5 w-5" />
        )}
        {loading ? "Creating Magic..." : "Create SoulSync"}
      </Button>
    </form>
  )
}
