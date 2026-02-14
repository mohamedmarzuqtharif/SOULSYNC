import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    const supabase = await createClient()

    const { data, error } = await supabase
      .from("memories")
      .select("*")
      .eq("unique_id", id)
      .single()

    if (error || !data) {
      return NextResponse.json(
        { error: "Memory not found" },
        { status: 404 }
      )
    }

    return NextResponse.json(data)
  } catch (err) {
    console.error("API error:", err)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
