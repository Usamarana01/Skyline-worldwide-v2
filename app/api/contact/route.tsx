import { NextResponse } from 'next/server'
import { deliver } from '@/lib/email/deliver'
import { isEmail, makeReference, readFields, tooManyRequests } from '@/lib/email/format'
import { fail, isBot, readBody } from '@/lib/email/request'
import { CONTACT_TOPICS } from '@/lib/site'
import { ContactCustomerEmail, ContactDispatchEmail, contactCustomerSubject, contactDispatchSubject } from '@/lib/email/templates'

const LIMITS = { name: 120, email: 254, phone: 40, topic: 60, booking: 60, message: 5000 }

export async function POST(req: Request) {
  const data = await readBody(req)
  if (data instanceof NextResponse) return data

  const stamp = new Date()
  const reference = makeReference('MSG', stamp)
  if (isBot(data)) return NextResponse.json({ ok: true, reference })
  if (tooManyRequests(req)) return fail('Too many messages. Please call dispatch and we will take it from here.', 429)

  const f = readFields(data, LIMITS)
  const missing = ['name', 'email', 'message'].filter((k) => !f[k])
  if (missing.length) return fail(`Please complete: ${missing.join(', ')}.`, 422)
  if (!isEmail(f.email)) return fail('Please enter a valid email.', 422)
  if (!CONTACT_TOPICS.includes(f.topic)) f.topic = 'General question'

  const m = { ...f, reference }
  const { delivered, confirmed } = await deliver({
    kind: 'contact',
    reference,
    customerEmail: f.email,
    dispatch: { subject: contactDispatchSubject(m), email: <ContactDispatchEmail m={m} received={stamp} /> },
    customer: { subject: contactCustomerSubject(), email: <ContactCustomerEmail m={m} /> },
    payload: { ...f, requestType: 'contact', reference, receivedAt: stamp.toISOString() },
  })
  if (!delivered) return fail('Online delivery is unavailable. Please email us or call dispatch.', 503)

  return NextResponse.json({ ok: true, reference, confirmationSent: confirmed })
}
