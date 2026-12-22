// Small helpers shared by the form routes and the email templates.

export type Fields = Record<string, string>

// Read string fields from an untrusted JSON body, trimmed and capped in length.
export function readFields(data: Record<string, unknown>, limits: Record<string, number>): Fields {
  const out: Fields = {}
  for (const [key, max] of Object.entries(limits)) {
    const v = data[key]
    out[key] = typeof v === 'string' ? v.trim().slice(0, max) : typeof v === 'number' ? String(v) : ''
  }
  return out
}

export const isEmail = (s: string) => /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(s)

export const firstName = (name: string) => name.trim().split(/\s+/)[0] || 'there'

// "2027-01-05" -> "Tue, Jan 5, 2027". Read as a calendar date, so no time-zone shift.
export function formatDate(value: string) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value)
  if (!m) return value
  const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]))
  return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })
}

// "14:30" -> "2:30 PM"
export function formatTime(value: string) {
  const m = /^(\d{1,2}):(\d{2})/.exec(value)
  if (!m) return value
  const h = +m[1]
  return `${h % 12 || 12}:${m[2]} ${h < 12 ? 'AM' : 'PM'}`
}

// Dispatch is in Springfield, VA, so timestamps are shown in Eastern time.
export const formatReceived = (d: Date) =>
  d.toLocaleString('en-US', { timeZone: 'America/New_York', dateStyle: 'medium', timeStyle: 'short' }) + ' ET'

export const telHref = (phone: string) => {
  const digits = phone.replace(/[^\d+]/g, '')
  return digits.length >= 7 ? `tel:${digits}` : undefined
}

export function makeReference(prefix: string, stamp: Date) {
  return `${prefix}-${stamp.toISOString().slice(2, 10).replace(/-/g, '')}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`
}

// Best-effort limit on how often one visitor can submit. Serverless instances don't
// share memory, so this only slows down bursts; the honeypot field does most of the work.
const hits = new Map<string, number[]>()
export function tooManyRequests(req: Request, limit = 5, windowMs = 10 * 60 * 1000) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || req.headers.get('x-real-ip') || 'unknown'
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < windowMs)
  recent.push(now)
  hits.set(ip, recent)
  if (hits.size > 5000) hits.clear()
  return recent.length > limit
}
