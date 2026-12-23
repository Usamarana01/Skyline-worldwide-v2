'use client'


import { useEffect, useState } from 'react'
import { ArrowUpRight, Check, Phone, ShieldCheck } from 'lucide-react'
import { BUSINESS } from '@/lib/site'
import { Reveal } from '@/components/motion'
import { FormTrap } from '@/components/form-trap'

import { FLEET_VEHICLES, passengerLabel } from '@/lib/fleet'
import { AIRPORT_TRIPS, BUS_TRIP, HOURLY_TRIP, OTHER_VEHICLES, SPRINTER_TRIP, TRIP_ALIASES, TRIP_TYPES } from '@/lib/quote-options'

const withPassengers = (name: string, passengers?: number | string) => {
  const pax = passengerLabel({ passengers })
  return pax ? `${name} (${pax})` : name
}

// Option text shows passenger capacity; a fleet vehicle's value stays its plain name.
const FLEET_OPTIONS = FLEET_VEHICLES.map(car => ({ value: car.name, label: withPassengers(car.name, car.passengers) }))
const OTHER_OPTIONS = OTHER_VEHICLES.map(v => {
  const label = withPassengers(v.name, v.passengers)
  return { value: label, label }
})

type Form = {
  pickup: string
  dropoff: string
  date: string
  time: string
  flight: string
  passengers: string
  vehicle: string
  name: string
  email: string
  phone: string
  luggage: string
  stops: string
  notes: string
}

const EMPTY: Form = {
  pickup: '',
  dropoff: '',
  date: '',
  time: '',
  flight: '',
  passengers: '1',
  vehicle: 'No preference',
  name: '',
  email: '',
  phone: '',
  luggage: '',
  stops: '',
  notes: '',
}

export function ReservationForm() {
  const [trip, setTrip] = useState<string>(TRIP_TYPES[0])
  const [form, setForm] = useState<Form>(EMPTY)
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')
  const [reference, setReference] = useState('')
  const [emailed, setEmailed] = useState(false)
  const [error, setError] = useState('')
  const [trap, setTrap] = useState('')

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const requested = params.get('vehicle')?.toLowerCase()
    const vehicle = FLEET_VEHICLES.find(car => car.name.toLowerCase() === requested)
    if (vehicle) {
      setForm(current => ({ ...current, vehicle: vehicle.name }))
      if (vehicle.categoryId === 'sprinter' || /sprinter/i.test(vehicle.name)) {
        setTrip(/sprinter/i.test(vehicle.name) ? SPRINTER_TRIP : BUS_TRIP)
      }
    }
    const t = params.get('trip')
    if (t) {
      const slug = (x: string) => x.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
      const match = TRIP_TYPES.find((x) => slug(x) === slug(t)) ?? TRIP_ALIASES[slug(t)]
      if (match) setTrip(match)
    }
  }, [])

  const set =
    (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value }))

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    const required: [string, string][] = [
      ['pickup', form.pickup],
      ['date', form.date],
      ['name', form.name],
      ['email', form.email],
      ['phone', form.phone],
    ]
    if (required.some(([, v]) => !v.trim())) {
      setError('Please complete the required fields marked with ·')
      return
    }
    setStatus('sending')
    try {
      const res = await fetch('/api/reservation', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ tripType: trip, ...form, flight: isAirport ? form.flight : '', website: trap }),
      })
      const json = await res.json()
      if (!res.ok || !json.ok) {
        setStatus('error')
        setError(json.error || 'Something went wrong. Please call dispatch.')
        return
      }
      setReference(json.reference)
      setEmailed(Boolean(json.confirmationSent))
      setStatus('done')
      requestAnimationFrame(() => document.querySelector('.confirmation')?.scrollIntoView({ block: 'center' }))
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
        <p className="eyebrow">Request received</p>
        <h2>
          Your request is <em>in.</em>
        </h2>
        <p className="confirmation-copy">
          Thank you, {form.name.split(' ')[0] || 'there'}. Dispatch will review your itinerary and respond with a quote.{emailed && <> A copy of your request is on its way to {form.email}.</>} This is not a confirmed ride. Keep your reference for any questions.
        </p>
        <div className="confirmation-ref">
          <span>Reference</span>
          <strong>{reference}</strong>
        </div>
        <div className="closing-actions">
          <a className="nav-button" href={BUSINESS.phonePrimaryHref}>
            <Phone size={15} /> Call dispatch · {BUSINESS.phonePrimary}
          </a>
          <a className="outline-button" href="/">
            Back to home <ArrowUpRight size={15} />
          </a>
        </div>
      </Reveal>
    )
  }

  const isAirport = AIRPORT_TRIPS.includes(trip)
  const isHourly = trip === HOURLY_TRIP

  return (
    <div className="reservation-layout">
      <form className="reservation-form" onSubmit={submit}>
        <FormTrap value={trap} onChange={setTrap} />
        <div className="reservation-grid">
          <label className="field field-full">
            <span>Trip type</span>
            <select name="tripType" value={trip} onChange={(event) => setTrip(event.target.value)}>
              {TRIP_TYPES.map((type) => <option key={type} value={type}>{type}</option>)}
            </select>
          </label>

          <label className="field field-full">
            <span>Pickup location ·</span>
            <input value={form.pickup} onChange={set('pickup')} placeholder="Address, hotel or airport" />
          </label>

          <label className="field field-full">
            <span>{isHourly ? 'Primary destination (optional)' : 'Drop-off location'}</span>
            <input
              value={form.dropoff}
              onChange={set('dropoff')}
              placeholder={isHourly ? 'Where you’ll be heading' : 'Address, venue or airport'}
            />
          </label>

          <label className="field">
            <span>Date ·</span>
            <input type="date" value={form.date} onChange={set('date')} />
          </label>
          <label className="field">
            <span>{isHourly ? 'Start time' : 'Pickup time'}</span>
            <input type="time" value={form.time} onChange={set('time')} />
          </label>

          {isAirport && (
            <label className="field">
              <span>Flight number</span>
              <input value={form.flight} onChange={set('flight')} placeholder="e.g. UA 217" />
            </label>
          )}
          <label className="field">
            <span>Passengers</span>
            <input type="number" min="1" required value={form.passengers} onChange={set('passengers')} />
          </label>
          <label className={`field${isAirport ? '' : ' field-full'}`}>
            <span>Vehicle preference</span>
            <select value={form.vehicle} onChange={set('vehicle')}>
              <option value="No preference">No preference</option>
              <optgroup label="Our fleet">
                {FLEET_OPTIONS.map((v) => (
                  <option key={v.value} value={v.value}>{v.label}</option>
                ))}
              </optgroup>
              <optgroup label="Other vehicles (on request)">
                {OTHER_OPTIONS.map((v) => (
                  <option key={v.value} value={v.value}>{v.label}</option>
                ))}
              </optgroup>
            </select>
          </label>

          <label className="field">
            <span>Full name ·</span>
            <input value={form.name} onChange={set('name')} placeholder="Your name" />
          </label>
          <label className="field">
            <span>Phone ·</span>
            <input type="tel" value={form.phone} onChange={set('phone')} placeholder="(   )   -" />
          </label>
          <label className="field field-full">
            <span>Email ·</span>
            <input type="email" value={form.email} onChange={set('email')} placeholder="you@email.com" />
          </label>

          <label className="field field-full">
            <span>Luggage count and sizes</span>
            <input value={form.luggage} onChange={set('luggage')} placeholder="e.g. 20 suitcases and 6 carry-ons" />
          </label>
          <label className="field field-full">
            <span>Additional stops and schedule</span>
            <input value={form.stops} onChange={set('stops')} placeholder="Venues, shuttle times or return trip" />
          </label>
          <label className="field field-full">
            <span>Special requirements, child seats or accessibility</span>
            <textarea value={form.notes} onChange={set('notes')} rows={3} placeholder="Anything we should know" />
          </label>
        </div>

        {error && (
          <p className="reservation-error" role="alert">
            {error}
              <a href={BUSINESS.emailHref + '?subject=Skyline%20quote&body=' + encodeURIComponent(Object.entries({ trip, ...form, flight: isAirport ? form.flight : '' }).map(([key, value]) => key + ': ' + value).join('\n'))}> Open your email app to send this itinerary</a>
          </p>
        )}

        <p className="quote-terms">A quote request does not confirm a ride. Tolls and applicable taxes are additional to the base price.</p>
        <div className="reservation-actions">
          <button className="nav-button reservation-submit" type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Request a Quote'} <ArrowUpRight size={15} />
          </button>
          <span className="reservation-fallback">
            Prefer to talk? <a href={BUSINESS.phonePrimaryHref}>Call dispatch</a> or <a href={BUSINESS.emailHref}>email us</a>
          </span>
        </div>
      </form>

      <aside className="reservation-aside">
        <p className="eyebrow">What happens next</p>
        <ul>
          <li>
            <Check size={15} /> A real dispatcher reviews your request. Nothing is booked automatically.
          </li>
          <li>
            <Check size={15} /> Dispatch checks vehicle availability and sends you a custom quote.
          </li>
          <li>
            <Check size={15} /> Review the quote with dispatch before confirming your ride.
          </li>
        </ul>
        <div className="reservation-assure">
          <ShieldCheck size={16} /> Chauffeured since {BUSINESS.since} · 24/7 human dispatch
        </div>
        <a className="reservation-call" href={BUSINESS.phonePrimaryHref}>
          <Phone size={16} /> {BUSINESS.phonePrimary}
        </a>
        <a className="reservation-call subtle" href={BUSINESS.phoneLocalHref}>
          {BUSINESS.phoneLocal}
        </a>
      </aside>
    </div>
  )
}
