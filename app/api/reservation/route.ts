import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  let data: Record<string, unknown>
  try {
    data = await req.json()
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request body.' }, { status: 400 })
  }

  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    return NextResponse.json({ ok: false, error: 'Invalid request body.' }, { status: 400 })
  }

  const str = (k: string) => (typeof data[k] === 'string' ? (data[k] as string).trim() : '')
  const required = ['tripType', 'pickup', 'date', 'name', 'phone', 'email']
  const missing = required.filter((k) => !str(k))
  if (missing.length) {
    return NextResponse.json(
      { ok: false, error: `Please complete: ${missing.join(', ')}.` },
      { status: 422 },
    )
  }

  const email = str('email')
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ ok: false, error: 'Please enter a valid email.' }, { status: 422 })
  }

  const stamp = new Date()
  const reference =
    'SKY-' +
    stamp.toISOString().slice(2, 10).replace(/-/g, '') +
    '-' +
    Math.random().toString(36).slice(2, 6).toUpperCase()

  const payload = { ...data, requestType: 'quote', reference, receivedAt: stamp.toISOString() }

  const dest = process.env.RESERVATION_WEBHOOK_URL
  const unavailable = () => NextResponse.json(
    { ok: false, error: 'Online delivery is unavailable. Please email your itinerary or call dispatch.' },
    { status: 503 },
  )
  if (!dest) return unavailable()
  try {
    const result = await fetch(dest, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(10000),
    })
    if (!result.ok) return unavailable()
  } catch {
    return unavailable()
  }

  return NextResponse.json({ ok: true, reference })
}
