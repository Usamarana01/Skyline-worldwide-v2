import { ROUTE_IMAGES } from '@/lib/scenes'
import { fleetDetails } from '@/lib/fleet'
import type { Metadata } from 'next'
import { DetailPage, type DetailPageData } from '@/components/detail-page'
import { BUSINESS, img } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Motor Coach — Chauffeured | Skyline Worldwide Chauffeured Transportation',
  description: 'Motor coach service in the Washington DC region. Share your passenger count, number of bags and sizes of bulky items. Dispatch will check seating and luggage space with the operator before you book.',
  alternates: { canonical: '/fleet/motor-coach' },
  openGraph: {
    title: 'Motor Coach — Chauffeured | Skyline Worldwide Chauffeured Transportation',
    description: 'Motor coach service in the Washington DC region. Share your passenger count, number of bags and sizes of bulky items. Dispatch will check seating and luggage space with the operator before you book.',
    images: [{ url: img(ROUTE_IMAGES['/fleet/motor-coach'], 1200) }],
  },
}

const data: DetailPageData = {
  eyebrow: 'The fleet · Motor coach',
  title: 'The whole conference,\non the move.',
  intro: 'Motor coach service in the Washington DC region. Share your passenger count, number of bags and sizes of bulky items. Dispatch will check seating and luggage space with the operator before you book.',
  heroImage: ROUTE_IMAGES['/fleet/motor-coach'],
  breadcrumbs: [
    { label: 'Home', href: '/' },
    { label: 'Fleet', href: '/fleet' },
    { label: 'Motor coach' },
  ],
  ...fleetDetails('/fleet/motor-coach'),
  related: [
    { eyebrow: 'The fleet', label: 'Shuttle & coach', href: '/fleet/shuttle-coach' },
    { eyebrow: 'Service', label: 'Group transportation', href: '/services/group-transportation' },
    { eyebrow: 'Airports', label: 'Baltimore · BWI', href: '/airports/bwi' },
  ],
  ctaTitle: 'One group,\none seamless charter.',
  ctaText: `Get a quote for a motor coach online or call ${BUSINESS.phonePrimary} — send us the headcount, dates and itinerary.`,
}

export default function Page() {
  return <DetailPage data={data} />
}
