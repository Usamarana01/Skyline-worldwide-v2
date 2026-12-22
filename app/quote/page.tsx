import { SiteHeader, SiteFooter } from '@/components/detail-page'
import { ReservationForm } from '@/components/reservation-form'
import { PORTAL } from '@/lib/site'

export const metadata = {
  title: 'Get a Quote | Skyline Worldwide Chauffeured Transportation',
  description: 'Send your itinerary to Skyline for a custom airport, hourly, group or charter transportation quote.',
  alternates: { canonical: '/quote' },
}

export default function QuotePage() {
  return (
    <div className="inner-page book-page">
      <SiteHeader />
      <main>
        <section className="quote-intro">
          <p className="eyebrow light">Skyline Worldwide Chauffeured Transportation</p>
          <h1>Get a Quote</h1>
          <p>Send your itinerary for review. Dispatch will respond with pricing and availability. Your ride is confirmed separately.</p>
          <p className="quote-portal">
            Have an account? <a href={PORTAL.newReservation}>Book a new reservation online</a> or <a href={PORTAL.login}>sign in</a>.
          </p>
        </section>
        <section className="reservation-section section-pad"><ReservationForm /></section>
      </main>
      <SiteFooter />
    </div>
  )
}
