import { ROUTE_IMAGES } from '@/lib/scenes'
import { fleetDetails } from '@/lib/fleet'
import type { Metadata } from 'next'
import { DetailPage, type DetailPageData } from '@/components/detail-page'
import { BUSINESS, img } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Shuttle & Coach — Chauffeured | Skyline Worldwide Chauffeured Transportation',
  description: 'Shuttle bus and minibus service in the Washington DC region. Share your passenger count, number of bags and sizes of bulky items. Dispatch will check seating and luggage space with the operator before you book.',
  alternates: { canonical: '/fleet/shuttle-coach' },
  openGraph: {
    title: 'Shuttle & Coach — Chauffeured | Skyline Worldwide Chauffeured Transportation',
    description: 'Shuttle bus and minibus service in the Washington DC region. Share your passenger count, number of bags and sizes of bulky items. Dispatch will check seating and luggage space with the operator before you book.',
    images: [{ url: img(ROUTE_IMAGES['/fleet/shuttle-coach'], 1200) }],
  },
}

const data: DetailPageData = {
  eyebrow: 'The fleet · Shuttle & coach',
  title: 'Move your group\nlike they are one guest.',
  intro: 'Shuttle bus and minibus service in the Washington DC region. Share your passenger count, number of bags and sizes of bulky items. Dispatch will check seating and luggage space with the operator before you book.',
  heroImage: ROUTE_IMAGES['/fleet/shuttle-coach'],
  breadcrumbs: [
    { label: 'Home', href: '/' },
    { label: 'Fleet', href: '/fleet' },
    { label: 'Shuttle & coach' },
  ],
  ...fleetDetails('/fleet/shuttle-coach'),
  related: [
    { eyebrow: 'The fleet', label: 'Motor coach', href: '/fleet/motor-coach' },
    { eyebrow: 'Service', label: 'Group transportation', href: '/services/group-transportation' },
    { eyebrow: 'Airports', label: 'Dulles · IAD', href: '/airports/iad' },
  ],
  ctaTitle: 'One coach,\nthe whole group.',
  ctaText: `Get a quote for a shuttle or minibus online or call ${BUSINESS.phonePrimary} — give us the headcount, route and hours.`,
}

export default function Page() {
  return <DetailPage data={data} />
}
