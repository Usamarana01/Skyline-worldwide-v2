import { BUSINESS } from '@/lib/site'

// Email settings. Only RESEND_API_KEY is required to switch Resend on; the rest have
// sensible defaults. EMAIL_FROM must use a domain verified in the Resend dashboard.
export const EMAIL = {
  apiKey: process.env.RESEND_API_KEY?.trim() || '',
  from: process.env.EMAIL_FROM?.trim() || `Skyline Worldwide Chauffeured Transportation <notifications@skylineworldwidetrans.com>`,
  // Inbox(es) that receive new quote requests and contact messages. Comma-separated.
  dispatchTo: (process.env.EMAIL_DISPATCH_TO?.trim() || BUSINESS.email)
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean),
  // Send the customer a copy of what they submitted. Set to "false" to turn off.
  sendConfirmations: process.env.EMAIL_SEND_CONFIRMATIONS?.trim().toLowerCase() !== 'false',
} as const

export const emailEnabled = () => Boolean(EMAIL.apiKey && EMAIL.dispatchTo.length)
