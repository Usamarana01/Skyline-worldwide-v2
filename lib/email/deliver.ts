import type { ReactElement } from 'react'
import { EMAIL, emailEnabled } from './config'
import { sendEmail } from './send'

type Delivery = {
  kind: 'quote' | 'contact'
  reference: string
  customerEmail: string
  dispatch: { subject: string; email: ReactElement }
  customer: { subject: string; email: ReactElement }
  // Sent as JSON to RESERVATION_WEBHOOK_URL too, when that is set (e.g. a CRM or Zapier hook).
  payload: Record<string, unknown>
}

// Deliver a form submission to dispatch by Resend and/or the webhook, then send the
// customer their copy. `delivered` is false only if dispatch got it by no route at all.
export async function deliver({ kind, reference, customerEmail, dispatch, customer, payload }: Delivery) {
  const webhook = process.env.RESERVATION_WEBHOOK_URL?.trim()
  if (!emailEnabled() && !webhook) {
    console.error('[forms] No delivery configured: set RESEND_API_KEY (or RESERVATION_WEBHOOK_URL).')
    return { delivered: false, confirmed: false }
  }

  const [mailed, hooked] = await Promise.all([
    emailEnabled()
      ? sendEmail({
          to: EMAIL.dispatchTo,
          replyTo: customerEmail,
          subject: dispatch.subject,
          email: dispatch.email,
          idempotencyKey: `${kind}-dispatch/${reference}`,
          tag: `${kind}_dispatch`,
        }).then((r) => r.ok)
      : false,
    webhook ? postWebhook(webhook, payload) : false,
  ])
  if (!mailed && !hooked) return { delivered: false, confirmed: false }

  if (emailEnabled() && EMAIL.sendConfirmations) {
    // A failed customer copy is logged but doesn't fail the request: dispatch already has it.
    const copy = await sendEmail({
      to: customerEmail,
      replyTo: EMAIL.dispatchTo,
      subject: customer.subject,
      email: customer.email,
      idempotencyKey: `${kind}-customer/${reference}`,
      tag: `${kind}_confirmation`,
    })
    return { delivered: true, confirmed: copy.ok }
  }
  return { delivered: true, confirmed: false }
}

async function postWebhook(url: string, payload: Record<string, unknown>) {
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(10000),
    })
    if (!res.ok) console.error('[forms] Webhook returned', res.status)
    return res.ok
  } catch (err) {
    console.error('[forms] Webhook failed:', err)
    return false
  }
}
