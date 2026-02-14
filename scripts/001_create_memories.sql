-- Create the memories table for SoulSync
CREATE TABLE IF NOT EXISTS public.memories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  your_name TEXT NOT NULL,
  lover_name TEXT NOT NULL,
  message TEXT NOT NULL DEFAULT '',
  images TEXT[] DEFAULT ARRAY[]::TEXT[],
  music_url TEXT DEFAULT '',
  unique_id TEXT NOT NULL UNIQUE,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.memories ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist to avoid conflicts
DROP POLICY IF EXISTS "memories_select_public" ON public.memories;
DROP POLICY IF EXISTS "memories_insert_public" ON public.memories;

-- Anyone can read a memory (shareable links)
CREATE POLICY "memories_select_public"
  ON public.memories
  FOR SELECT
  USING (true);

-- Anyone can create a memory (no auth required)
CREATE POLICY "memories_insert_public"
  ON public.memories
  FOR INSERT
  WITH CHECK (true);
