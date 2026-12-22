import { ROUTE_IMAGES } from '@/lib/scenes'
import { fleetDetails } from '@/lib/fleet'
import type { Metadata } from 'next'
import { DetailPage, type DetailPageData } from '@/components/detail-page'
import { BUSINESS, img } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Luxury SUV — Chauffeured | Skyline Worldwide Chauffeured Transportation',
  description: 'Luxury SUV service in the Washington DC region. Share your passenger count, number of bags and sizes of bulky items. Dispatch will check seating and luggage space with the operator before you book.',
  alternates: { canonical: '/fleet/luxury-suv' },
  openGraph: {
    title: 'Luxury SUV — Chauffeured | Skyline Worldwide Chauffeured Transportation',
    description: 'Luxury SUV service in the Washington DC region. Share your passenger count, number of bags and sizes of bulky items. Dispatch will check seating and luggage space with the operator before you book.',
    images: [{ url: img(ROUTE_IMAGES['/fleet/luxury-suv'], 1200) }],
  },
}

const data: DetailPageData = {
  eyebrow: 'The fleet · Luxury SUV',
  title: 'Room for the party\nand all of its bags.',
  intro: 'Luxury SUV service in the Washington DC region. Share your passenger count, number of bags and sizes of bulky items. Dispatch will check seating and luggage space with the operator before you book.',
  heroImage: ROUTE_IMAGES['/fleet/luxury-suv'],
  breadcrumbs: [
    { label: 'Home', href: '/' },
    { label: 'Fleet', href: '/fleet' },
    { label: 'Luxury SUV' },
  ],
  ...fleetDetails('/fleet/luxury-suv'),
  related: [
    { eyebrow: 'The fleet', label: 'Executive sedan', href: '/fleet/executive-sedan' },
    { eyebrow: 'Service', label: 'Airport transfers', href: '/services/airport-transfers' },
    { eyebrow: 'Airports', label: 'Dulles · IAD', href: '/airports/iad' },
  ],
  ctaTitle: 'Everyone together,\nnothing left behind.',
  ctaText: `Get a quote for a luxury SUV online or call ${BUSINESS.phonePrimary} — give us the headcount and the bag count.`,
}

export default function Page() {
  return <DetailPage data={data} />
}
