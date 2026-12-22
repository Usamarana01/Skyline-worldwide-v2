import { BUSINESS } from '@/lib/site'
import { Actions, Details, EmailLayout, Highlight, Note, Paragraph, SectionTitle, Steps, type Row } from './layout'
import { firstName, formatDate, formatReceived, formatTime, telHref, type Fields } from './format'

// ---------- Quote request ----------

export type QuoteRequest = Fields & { reference: string }

function tripRows(q: QuoteRequest): Row[] {
  const hourly = q.tripType === 'Hourly'
  return [
    { label: 'Trip type', value: q.tripType },
    { label: 'Pickup', value: q.pickup },
    { label: hourly ? 'Primary destination' : 'Drop-off', value: q.dropoff },
    { label: 'Date', value: formatDate(q.date) },
    { label: hourly ? 'Start time' : 'Pickup time', value: q.time ? formatTime(q.time) : '' },
    { label: 'Flight', value: q.flight },
    { label: 'Passengers', value: q.passengers },
    { label: 'Vehicle', value: q.vehicle },
    { label: 'Luggage', value: q.luggage },
    { label: 'Stops and schedule', value: q.stops },
  ]
}

const when = (q: QuoteRequest) => [formatDate(q.date), q.time && formatTime(q.time)].filter(Boolean).join(' at ')

export const quoteDispatchSubject = (q: QuoteRequest) =>
  `Quote request ${q.reference} · ${q.tripType} · ${formatDate(q.date)} · ${q.name}`

export function QuoteDispatchEmail({ q, received }: { q: QuoteRequest; received: Date }) {
  const first = firstName(q.name)
  return (
    <EmailLayout
      audience="dispatch"
      eyebrow="New quote request"
      title={`${q.tripType} · ${when(q)}`}
      preview={`${q.name} · ${q.pickup}${q.dropoff ? ` to ${q.dropoff}` : ''} · ${q.passengers || 1} passenger(s)`}
    >
      <Paragraph>
        {q.name} sent an itinerary from the website. Reply to this email to answer {first} directly.
      </Paragraph>
      <Highlight label="Reference" value={q.reference} aside={`Received ${formatReceived(received)}`} />

      <SectionTitle>Customer</SectionTitle>
      <Details
        rows={[
          { label: 'Name', value: q.name },
          { label: 'Phone', value: q.phone, href: telHref(q.phone) },
          { label: 'Email', value: q.email, href: `mailto:${q.email}` },
        ]}
      />

      <SectionTitle>Trip</SectionTitle>
      <Details rows={tripRows(q)} />

      {q.notes && (
        <>
          <SectionTitle>Special requirements</SectionTitle>
          <Note text={q.notes} />
        </>
      )}

      <Actions
        items={[
          { label: `Reply to ${first}`, href: `mailto:${q.email}?subject=${encodeURIComponent(`Your Skyline quote · ${q.reference}`)}` },
          ...(telHref(q.phone) ? [{ label: `Call ${q.phone}`, href: telHref(q.phone)!, secondary: true }] : []),
        ]}
      />
    </EmailLayout>
  )
}

export const quoteCustomerSubject = (q: QuoteRequest) => `We received your quote request · ${q.reference}`

export function QuoteCustomerEmail({ q }: { q: QuoteRequest }) {
  return (
    <EmailLayout
      audience="customer"
      eyebrow="Request received"
      title="Your request is in."
      preview={`Reference ${q.reference}. Dispatch will review your itinerary and reply with a quote.`}
    >
      <Paragraph>
        Thank you, {firstName(q.name)}. Dispatch will review your itinerary and reply with a quote. This is not a
        confirmed ride: your ride is confirmed separately, once you have reviewed the quote with dispatch.
      </Paragraph>
      <Highlight label="Your reference" value={q.reference} aside="Keep it for any questions about this request." />

      <SectionTitle>Your itinerary</SectionTitle>
      <Details rows={tripRows(q)} />
      {q.notes && (
        <>
          <SectionTitle>Special requirements</SectionTitle>
          <Note text={q.notes} />
        </>
      )}

      <SectionTitle>What happens next</SectionTitle>
      <Steps
        items={[
          'A dispatcher reviews your request.',
          'Dispatch checks vehicle availability and sends you a custom quote.',
          'You review the quote with dispatch before your ride is confirmed.',
        ]}
      />

      <p style={{ fontSize: 13, lineHeight: 1.6, color: '#888075', margin: '12px 0 20px' }}>
        Tolls and applicable taxes are additional to the base price.
      </p>
      <Paragraph>
        Need to change something? Reply to this email or call dispatch, available 24/7, at {BUSINESS.phonePrimary}.
      </Paragraph>

      <Actions items={[{ label: `Call dispatch · ${BUSINESS.phonePrimary}`, href: BUSINESS.phonePrimaryHref }]} />
    </EmailLayout>
  )
}

// ---------- Contact message ----------

export type ContactMessage = Fields & { reference: string }

export const contactDispatchSubject = (m: ContactMessage) => `Website message · ${m.topic} · ${m.name}`

export function ContactDispatchEmail({ m, received }: { m: ContactMessage; received: Date }) {
  const first = firstName(m.name)
  return (
    <EmailLayout
      audience="dispatch"
      eyebrow="Website message"
      title={m.topic}
      preview={`${m.name}: ${m.message.slice(0, 120)}`}
    >
      <Paragraph>
        {m.name} sent a message from the Contact page. Reply to this email to answer {first} directly.
      </Paragraph>
      <Highlight label="Reference" value={m.reference} aside={`Received ${formatReceived(received)}`} />

      <SectionTitle>From</SectionTitle>
      <Details
        rows={[
          { label: 'Name', value: m.name },
          { label: 'Email', value: m.email, href: `mailto:${m.email}` },
          { label: 'Phone', value: m.phone, href: telHref(m.phone) },
          { label: 'Topic', value: m.topic },
          { label: 'Reservation', value: m.booking },
        ]}
      />

      <SectionTitle>Message</SectionTitle>
      <Note text={m.message} />

      <Actions
        items={[
          { label: `Reply to ${first}`, href: `mailto:${m.email}?subject=${encodeURIComponent(`Re: ${m.topic}`)}` },
          ...(telHref(m.phone) ? [{ label: `Call ${m.phone}`, href: telHref(m.phone)!, secondary: true }] : []),
        ]}
      />
    </EmailLayout>
  )
}

export const contactCustomerSubject = () => `We received your message · ${BUSINESS.name}`

export function ContactCustomerEmail({ m }: { m: ContactMessage }) {
  return (
    <EmailLayout audience="customer" eyebrow="Message received" title="Thank you for writing." preview="Dispatch has your message and will reply by email.">
      <Paragraph>
        Hello {firstName(m.name)}, dispatch has your message and will reply by email. If it is about a ride today, please
        call dispatch, available 24/7, at {BUSINESS.phonePrimary} so we can help right away.
      </Paragraph>

      <SectionTitle>Your message</SectionTitle>
      <Details
        rows={[
          { label: 'Topic', value: m.topic },
          { label: 'Reservation', value: m.booking },
          { label: 'Reference', value: m.reference },
        ]}
      />
      <div style={{ height: 12 }} />
      <Note text={m.message} />

      <Actions items={[{ label: `Call dispatch · ${BUSINESS.phonePrimary}`, href: BUSINESS.phonePrimaryHref }]} />
    </EmailLayout>
  )
}
