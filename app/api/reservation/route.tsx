import { NextResponse } from 'next/server'
import { deliver } from '@/lib/email/deliver'
import { isEmail, makeReference, readFields, tooManyRequests } from '@/lib/email/format'
import { fail, isBot, readBody } from '@/lib/email/request'
import { QuoteCustomerEmail, QuoteDispatchEmail, quoteCustomerSubject, quoteDispatchSubject } from '@/lib/email/templates'

const LIMITS = {
  tripType: 40, pickup: 300, dropoff: 300, date: 20, time: 10, flight: 40, passengers: 6,
  vehicle: 80, name: 120, email: 254, phone: 40, luggage: 300, stops: 1000, notes: 3000,
}
const LABELS: Record<string, string> = { tripType: 'trip type', pickup: 'pickup location' }

export async function POST(req: Request) {
  const data = await readBody(req)
  if (data instanceof NextResponse) return data

  const stamp = new Date()
  const reference = makeReference('SKY', stamp)
  if (isBot(data)) return NextResponse.json({ ok: true, reference })
  if (tooManyRequests(req)) return fail('Too many requests. Please call dispatch and we will take it from here.', 429)

  const f = readFields(data, LIMITS)
  const missing = ['tripType', 'pickup', 'date', 'name', 'phone', 'email'].filter((k) => !f[k])
  if (missing.length) return fail(`Please complete: ${missing.map((k) => LABELS[k] ?? k).join(', ')}.`, 422)
  if (!isEmail(f.email)) return fail('Please enter a valid email.', 422)

  const q = { ...f, reference }
  const { delivered, confirmed } = await deliver({
    kind: 'quote',
    reference,
    customerEmail: f.email,
    dispatch: { subject: quoteDispatchSubject(q), email: <QuoteDispatchEmail q={q} received={stamp} /> },
    customer: { subject: quoteCustomerSubject(q), email: <QuoteCustomerEmail q={q} /> },
    payload: { ...f, requestType: 'quote', reference, receivedAt: stamp.toISOString() },
  })
  if (!delivered) return fail('Online delivery is unavailable. Please email your itinerary or call dispatch.', 503)

  return NextResponse.json({ ok: true, reference, confirmationSent: confirmed })
}
