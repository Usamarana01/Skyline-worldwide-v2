'use client'

import { useState } from 'react'
import { ArrowUpRight, Check, Mail, MapPin, Phone } from 'lucide-react'
import { BUSINESS, CONTACT_TOPICS } from '@/lib/site'
import { Reveal } from '@/components/motion'
import { FormTrap } from '@/components/form-trap'

type Form = { name: string; email: string; phone: string; topic: string; booking: string; message: string }
const EMPTY: Form = { name: '', email: '', phone: '', topic: CONTACT_TOPICS[0], booking: '', message: '' }

export function ContactForm() {
  const [form, setForm] = useState<Form>(EMPTY)
  const [trap, setTrap] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')
  const [emailed, setEmailed] = useState(false)
  const [error, setError] = useState('')

  const set = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }))

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError('Please complete the required fields marked with ·')
      return
    }
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ ...form, booking: form.topic === 'Existing reservation' ? form.booking : '', website: trap }),
      })
      const json = await res.json()
      if (!res.ok || !json.ok) {
        setStatus('error')
        setError(json.error || 'Something went wrong. Please call dispatch.')
        return
      }
      setEmailed(Boolean(json.confirmationSent))
      setStatus('done')
    } catch {
      setStatus('error')
      setError('Network error. Please call dispatch and we will take it from here.')
    }
  }

  if (status === 'done') {
    return (
      <Reveal className="confirmation">
        <div className="confirmation-icon">
          <Check size={26} />
        </div>
        <p className="eyebrow">Message sent</p>
        <h2>
          Thank you, <em>{form.name.trim().split(/\s+/)[0]}.</em>
        </h2>
        <p className="confirmation-copy">
          Dispatch has your message and will reply by email.{emailed && <> A copy is on its way to {form.email}.</>} For
          a ride today, please call so we can help right away.
        </p>
        <div className="closing-actions">
          <a className="nav-button" href={BUSINESS.phonePrimaryHref}>
            <Phone size={15} /> Call dispatch · {BUSINESS.phonePrimary}
          </a>
        </div>
      </Reveal>
    )
  }

  return (
    <div className="reservation-layout">
      <form className="reservation-form" onSubmit={submit} noValidate>
        <FormTrap value={trap} onChange={setTrap} />
        <div className="reservation-grid">
          <label className="field">
            <span>Full name ·</span>
            <input value={form.name} onChange={set('name')} placeholder="Your name" autoComplete="name" />
          </label>
          <label className="field">
            <span>Phone</span>
            <input type="tel" value={form.phone} onChange={set('phone')} placeholder="(   )   -" autoComplete="tel" />
          </label>
          <label className="field field-full">
            <span>Email ·</span>
            <input type="email" value={form.email} onChange={set('email')} placeholder="you@email.com" autoComplete="email" />
          </label>
          <label className={`field${form.topic === 'Existing reservation' ? '' : ' field-full'}`}>
            <span>Topic</span>
            <select value={form.topic} onChange={set('topic')}>
              {CONTACT_TOPICS.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>
          {form.topic === 'Existing reservation' && (
            <label className="field">
              <span>Reservation or reference</span>
              <input value={form.booking} onChange={set('booking')} placeholder="e.g. SKY-261222-AB12" />
            </label>
          )}
          <label className="field field-full">
            <span>Message ·</span>
            <textarea value={form.message} onChange={set('message')} rows={5} placeholder="How can we help?" />
          </label>
        </div>

        {error && (
          <p className="reservation-error" role="alert">
            {error}
            <a href={`${BUSINESS.emailHref}?subject=${encodeURIComponent(form.topic)}&body=${encodeURIComponent(form.message)}`}> Open your email app to send this message</a>
          </p>
        )}

        <div className="reservation-actions">
          <button className="nav-button reservation-submit" type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Send message'} <ArrowUpRight size={15} />
          </button>
          <span className="reservation-fallback">
            Need a price? <a href="/quote">Get a Quote</a>
          </span>
        </div>
      </form>

      <aside className="reservation-aside">
        <p className="eyebrow">Reach dispatch</p>
        <ul>
          <li>
            <Check size={15} /> Dispatch answers the phone 24/7.
          </li>
          <li>
            <Check size={15} /> Messages sent here are answered by email.
          </li>
          <li>
            <Check size={15} /> For a ride today, calling is fastest.
          </li>
        </ul>
        <a className="reservation-call" href={BUSINESS.phonePrimaryHref}>
          <Phone size={16} /> {BUSINESS.phonePrimary}
        </a>
        <a className="reservation-call subtle" href={BUSINESS.phoneLocalHref}>
          {BUSINESS.phoneLocal}
        </a>
        <a className="reservation-call subtle" href={BUSINESS.emailHref}>
          <Mail size={15} /> {BUSINESS.email}
        </a>
        <div className="reservation-assure">
          <MapPin size={16} /> {BUSINESS.address}
        </div>
      </aside>
    </div>
  )
}
