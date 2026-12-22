import { ROUTE_IMAGES, SCENES } from '@/lib/scenes'
import type { Metadata } from 'next'
import { DetailPage, type DetailPageData } from '@/components/detail-page'
import { BUSINESS, img } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Motor Coach — Chauffeured | Skyline Worldwide',
  description:
    'Chauffeured full-size motor coach seating 50–56 with onboard restroom, reclining seats, climate, luggage bays and PA — for conferences and long-distance group charters.',
  alternates: { canonical: '/fleet/motor-coach' },
  openGraph: {
    title: 'Motor Coach — Chauffeured | Skyline Worldwide',
    description:
      'Chauffeured full-size motor coach seating 50–56 with onboard restroom, reclining seats, climate control, luggage bays and PA — built for conferences and long-haul charters.',
    images: [{ url: img(ROUTE_IMAGES['/fleet/motor-coach'], 1200) }],
  },
}

const data: DetailPageData = {
  eyebrow: 'The fleet · Motor coach',
  title: 'The whole conference,\non the move.',
  intro:
    'Choose a 50-seat Grand Charter Bus or a 56-seat Executive Motor Coach, with an onboard restroom, reclining seats, deep luggage bays and a PA — built for the long haul and the large group.',
  heroImage: ROUTE_IMAGES['/fleet/motor-coach'],
  breadcrumbs: [
    { label: 'Home', href: '/' },
    { label: 'Fleet', href: '/fleet' },
    { label: 'Motor coach' },
  ],
  stats: [
    { value: '50–56', label: 'Passengers' },
    { value: 'Restroom', label: 'On board' },
    { value: '45–56', label: 'Bags by model' },
    { value: '24/7', label: 'Dispatch' },
  ],
  sections: [
    {
      image: SCENES.motorcoach,
      title: 'Built for the largest groups',
      text: 'When fifty-plus people need to arrive together, the motor coach is the only sensible answer. Conferences, conventions, large weddings and association trips move as a single, coordinated party.',
    },
    {
      image: SCENES.coachDetail,
      title: 'Long-distance in comfort',
      text: 'Reclining seats, an onboard restroom, full climate control and a smooth, quiet ride make hours on the highway genuinely comfortable. The trip becomes rest, not an ordeal.',
    },
    {
      image: SCENES.schedule,
      title: 'Everything a charter needs',
      text: 'A driver PA system for tour commentary and announcements, deep underfloor luggage bays for a coach-full of bags, reading lights and overhead storage — the full-service touring setup.',
    },
    {
      image: SCENES.charter,
      title: 'Conferences & long-haul charters',
      text: 'From a day shuttle between a hotel block and a convention center to a multi-day charter across state lines, we plan the route, the stops and the timing around your agenda.',
    },
    {
      image: SCENES.dispatch,
      title: 'Who it suits',
      text: 'Conferences, large wedding parties, tour operators and any group of up to 56. For mid-size groups the shuttle coach is more nimble; for executives, the 14-passenger van.',
    },
    {
      image: SCENES.quote,
      title: 'How to request a quote',
      text: 'Send your dates, route, passenger count and luggage details. Dispatch will check availability and prepare a quote.',
    },
  ],
  gallery: [
    { src: SCENES.motorcoach, alt: 'Motor coach at the curb' },
    { src: SCENES.charter, alt: 'Black charter bus downtown' },
    { src: SCENES.coachDetail, alt: 'Touring coach on a Washington street' },
  ],
  faqs: [
    {
      q: 'How many passengers and bags does the motor coach hold?',
      a: 'Up to 56 passengers, with deep underfloor luggage bays that take a full coach-load of checked bags plus overhead storage for carry-ons.',
    },
    {
      q: 'Does it have a restroom and other amenities?',
      a: 'Yes. The coach carries an onboard restroom, reclining seats, full climate control, a driver PA system and reading lights — the complete long-distance touring setup.',
    },
    {
      q: 'Can you handle multi-day, long-distance charters?',
      a: 'Absolutely. We regularly run conferences, tours and long-haul charters beyond the region, planning routes, rest stops and timing around your agenda.',
    },
    {
      q: 'Can I provide a child seat?',
      a: 'For individual children we can arrange appropriate seating — share ages and weights at booking. For a small family, however, the luxury SUV is usually the better fit.',
    },
  ],
  related: [
    { eyebrow: 'The fleet', label: 'Shuttle & coach', href: '/fleet/shuttle-coach' },
    { eyebrow: 'Service', label: 'Group transportation', href: '/services/group-transportation' },
    { eyebrow: 'Airports', label: 'Baltimore · BWI', href: '/airports/bwi' },
  ],
  ctaTitle: 'One group,\none seamless charter.',
  ctaText: `Get a quote for motor coach online or call ${BUSINESS.phonePrimary} — send us the headcount, dates and itinerary.`,
}

export default function Page() {
  return <DetailPage data={data} />
}
