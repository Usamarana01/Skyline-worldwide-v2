import { SiteHeader, SiteFooter } from '@/components/detail-page'
import { ReservationForm } from '@/components/reservation-form'

export const metadata = {
  title: 'Get a Quote | Skyline Worldwide Transportation',
  description: 'Send your itinerary to Skyline for a custom airport, hourly, group or charter transportation quote.',
  alternates: { canonical: '/quote' },
}

export default function QuotePage() {
  return (
    <div className="inner-page book-page">
      <SiteHeader />
      <main>
        <section className="quote-intro">
          <p className="eyebrow light">Skyline Worldwide Transportation</p>
          <h1>Get a Quote</h1>
          <p>Send your itinerary for review. Dispatch will respond with pricing and availability. Your ride is confirmed separately.</p>
        </section>
        <section className="reservation-section section-pad"><ReservationForm /></section>
      </main>
      <SiteFooter />
    </div>
  )
}
