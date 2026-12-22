import { ROUTE_IMAGES, SCENES } from '@/lib/scenes'
import type { Metadata } from 'next'
import { DetailPage, type DetailPageData } from '@/components/detail-page'
import { BUSINESS, img } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Hourly Charter Chauffeur & Black Car Service | Skyline Worldwide Chauffeured Transportation',
  description:
    'Chauffeur by the hour across Washington DC, Maryland and Virginia — for meetings, shopping, shoots and full-day itineraries. Dedicated car, flexible stops and 24/7 dispatch since 2000.',
  alternates: { canonical: '/services/hourly-charter' },
  openGraph: {
    title: 'Hourly Charter | Skyline Worldwide Chauffeured Transportation',
    description:
      'Chauffeur by the hour across Washington DC, Maryland and Virginia — for meetings, shopping, shoots and full-day itineraries. Dedicated car, flexible stops and 24/7 dispatch since 2000.',
    images: [{ url: img(ROUTE_IMAGES['/services/hourly-charter'], 1200) }],
  },
}

const data: DetailPageData = {
  eyebrow: 'Hourly charter',
  title: 'A chauffeur\nat your disposal.',
  intro:
    'Keep a vehicle and driver on hand for the whole day — meetings, shopping, a shoot or a packed itinerary — without rebooking between every stop.',
  heroImage: ROUTE_IMAGES['/services/hourly-charter'],
  breadcrumbs: [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'Hourly charter' },
  ],
  stats: [
    { value: 'By the hour', label: 'Booked your way' },
    { value: '24/7', label: 'Dispatch' },
    { value: 'Unlimited', label: 'Stops within your hours' },
    { value: 'Since 2000', label: 'Capital expertise' },
  ],
  sections: [
    {
      image: SCENES.point,
      title: 'Your day, your way',
      text: 'The car and chauffeur stay with you for the block of time you reserve. Change the order of stops, linger at one or add a detour — it all happens within your hours.',
    },
    {
      image: SCENES.quote,
      title: 'How the minimum works',
      text: 'Hourly charter has a minimum booking. For sedans and SUVs in the Washington area it is three hours, billed in 30-minute increments. A positioning charge for the drive to and from your pickup may apply.',
    },
    {
      image: SCENES.tysons,
      title: 'Meetings across town',
      text: 'Hop between appointments on the Hill, in Georgetown and out to Tysons while your chauffeur handles parking and waits ready — your materials and calls stay with you between stops.',
    },
    {
      image: SCENES.alexandria,
      title: 'Shopping, shoots and errands',
      text: 'For a retail day, a photo or film shoot, or a run of personal errands, a waiting vehicle means bags, gear and schedule changes are never a problem.',
    },
    {
      image: SCENES.dispatch,
      title: 'How dispatch works',
      text: 'A real person confirms your start time, vehicle and chauffeur, then stays reachable all day. Running over? Dispatch extends the booking on the spot when the vehicle is free.',
    },
    {
      image: SCENES.schedule,
      title: 'Full-day itineraries',
      text: 'Hand us a loose plan and we will shape it into a workable day, advising on timing between venues so nothing feels rushed and nothing gets missed.',
    },
  ],
  gallery: [
    { src: SCENES.sedan, alt: 'Black sedan on the highway' },
    { src: SCENES.executive, alt: 'Chauffeur opening the rear door of a black sedan' },
    { src: SCENES.washington, alt: 'Black sedan near the US Capitol' },
  ],
  faqs: [
    {
      q: 'Is there a minimum number of hours?',
      a: 'Yes. Sedans and SUVs have a three-hour minimum in the Washington area. Other vehicles have their own minimums, which dispatch confirms with your quote.',
    },
    {
      q: 'What happens if I run over my booked hours?',
      a: 'Just let your chauffeur or dispatch know. As long as the vehicle has no conflicting reservation, we extend the booking in the moment and bill the additional time at the agreed rate.',
    },
    {
      q: 'Can the chauffeur wait between stops?',
      a: 'That is the point of hourly service. The vehicle and chauffeur remain dedicated to you throughout, waiting nearby and ready while you are in a meeting, a store or on set.',
    },
    {
      q: 'Which vehicles are available hourly?',
      a: 'Everything from an executive sedan to a luxury SUV or van can be chartered by the hour. Choose based on passengers, luggage and the kind of day you are planning.',
    },
    {
      q: 'Can I keep the same chauffeur all day?',
      a: 'For a single-day booking the same chauffeur stays with you throughout. For multi-day programs we aim for continuity and will tell you in advance if a change is needed.',
    },
  ],
  related: [
    { eyebrow: 'Service', label: 'Point-to-point', href: '/services/point-to-point' },
    { eyebrow: 'Service', label: 'Events & roadshows', href: '/services/events-roadshows' },
    { eyebrow: 'Fleet', label: 'Luxury SUV', href: '/fleet/luxury-suv' },
  ],
  ctaTitle: 'Plan your day\nwith a chauffeur.',
  ctaText: 'Tell us how your day looks and we will keep a chauffeur ready from first stop to last.',
}

export default function Page() {
  return <DetailPage data={data} />
}
