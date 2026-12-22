import type { ReactElement } from 'react'
import { Resend } from 'resend'
import { render, toPlainText } from '@react-email/render'
import { EMAIL } from './config'

let client: Resend | null = null
const resend = () => (client ??= new Resend(EMAIL.apiKey))

type Send = {
  to: string | string[]
  subject: string
  email: ReactElement
  replyTo?: string | string[]
  // Same key within 24h is sent only once by Resend, so a double-click or retry can't duplicate it.
  idempotencyKey: string
  tag: string
}

export async function sendEmail({ to, subject, email, replyTo, idempotencyKey, tag }: Send) {
  const html = await render(email)
  const text = toPlainText(html)
  const { data, error } = await resend().emails.send(
    {
      from: EMAIL.from,
      to,
      subject: oneLine(subject),
      html,
      text,
      replyTo,
      tags: [{ name: 'type', value: tag }],
    },
    { idempotencyKey },
  )
  if (error) {
    console.error(`[email] ${tag} failed:`, error.name, error.message)
    return { ok: false as const }
  }
  return { ok: true as const, id: data?.id }
}

const oneLine = (s: string) => s.replace(/[\r\n]+/g, ' ').slice(0, 200)
