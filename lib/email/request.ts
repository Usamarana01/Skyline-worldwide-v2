import { NextResponse } from 'next/server'

// Parse a JSON form body. Returns the object, or a ready-made error response.
export async function readBody(req: Request): Promise<Record<string, unknown> | NextResponse> {
  try {
    const data = await req.json()
    if (data && typeof data === 'object' && !Array.isArray(data)) return data as Record<string, unknown>
  } catch {}
  return NextResponse.json({ ok: false, error: 'Invalid request body.' }, { status: 400 })
}

// Bots fill every field, including the hidden "website" one people never see.
export const isBot = (data: Record<string, unknown>) => typeof data.website === 'string' && data.website.trim() !== ''

export const fail = (error: string, status: number) => NextResponse.json({ ok: false, error }, { status })
