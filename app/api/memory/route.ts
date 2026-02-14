import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { yourName, loverName, message, images, musicUrl } = body

    if (!yourName || !loverName) {
      return NextResponse.json(
        { error: "Both names are required" },
        { status: 400 }
      )
    }

    const uniqueId = crypto.randomUUID().slice(0, 8)

    const supabase = await createClient()

    const { data, error } = await supabase
      .from("memories")
      .insert([
        {
          your_name: yourName,
          lover_name: loverName,
          message: message || "",
          images: images || [],
          music_url: musicUrl || "",
          unique_id: uniqueId,
        },
      ])
      .select()
      .single()

    if (error) {
      console.error("Supabase insert error:", error)
      return NextResponse.json(
        { error: "Failed to create memory" },
        { status: 500 }
      )
    }

    return NextResponse.json({
      link: `/love/${uniqueId}`,
      memory: data,
    })
  } catch (err) {
    console.error("API error:", err)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
