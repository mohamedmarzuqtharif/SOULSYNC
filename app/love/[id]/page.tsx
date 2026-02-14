import { createClient } from "@/lib/supabase/server"
import { notFound } from "next/navigation"
import { LoveExperience } from "@/components/love-experience"
import { FloatingHearts } from "@/components/floating-hearts"
import type { Metadata } from "next"
import type { Memory } from "@/lib/types"

interface Props {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const supabase = await createClient()
  const { data } = await supabase
    .from("memories")
    .select("your_name, lover_name")
    .eq("unique_id", id)
    .single()

  if (!data) {
    return { title: "SoulSync - Love Experience" }
  }

  return {
    title: `${data.your_name} & ${data.lover_name} - SoulSync`,
    description: `A love experience crafted for ${data.lover_name} by ${data.your_name}.`,
  }
}

export default async function LovePage({ params }: Props) {
  const { id } = await params
  const supabase = await createClient()

  const { data, error } = await supabase
    .from("memories")
    .select("*")
    .eq("unique_id", id)
    .single()

  if (error || !data) {
    notFound()
  }

  const memory: Memory = data

  return (
    <>
      <FloatingHearts />
      <LoveExperience memory={memory} />
    </>
  )
}
