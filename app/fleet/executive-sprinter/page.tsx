import { ROUTE_IMAGES } from '@/lib/scenes'
import { fleetDetails } from '@/lib/fleet'
import type { Metadata } from 'next'
import { DetailPage, type DetailPageData } from '@/components/detail-page'
import { BUSINESS, img } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Passenger Van — Chauffeured | Skyline Worldwide Chauffeured Transportation',
  description: 'Passenger van service in the Washington DC region. Share your passenger count, number of bags and sizes of bulky items. Dispatch will check seating and luggage space with the operator before you book.',
  alternates: { canonical: '/fleet/executive-sprinter' },
  openGraph: {
    title: 'Passenger Van — Chauffeured | Skyline Worldwide Chauffeured Transportation',
    description: 'Passenger van service in the Washington DC region. Share your passenger count, number of bags and sizes of bulky items. Dispatch will check seating and luggage space with the operator before you book.',
    images: [{ url: img(ROUTE_IMAGES['/fleet/executive-sprinter'], 1200) }],
  },
}

const data: DetailPageData = {
  eyebrow: 'The fleet · Passenger van',
  title: 'The meeting travels\nwith the team.',
  intro: 'Passenger van service in the Washington DC region. Share your passenger count, number of bags and sizes of bulky items. Dispatch will check seating and luggage space with the operator before you book.',
  heroImage: ROUTE_IMAGES['/fleet/executive-sprinter'],
  breadcrumbs: [
    { label: 'Home', href: '/' },
    { label: 'Fleet', href: '/fleet' },
    { label: 'Passenger van' },
  ],
  ...fleetDetails('/fleet/executive-sprinter'),
  related: [
    { eyebrow: 'The fleet', label: 'Shuttle & coach', href: '/fleet/shuttle-coach' },
    { eyebrow: 'Service', label: 'Group transportation', href: '/services/group-transportation' },
    { eyebrow: 'Airports', label: 'Baltimore · BWI', href: '/airports/bwi' },
  ],
  ctaTitle: 'Move the whole team\non one clock.',
  ctaText: `Get a quote for a passenger van online or call ${BUSINESS.phonePrimary} — send us the headcount and the itinerary.`,
}

export default function Page() {
  return <DetailPage data={data} />
}
