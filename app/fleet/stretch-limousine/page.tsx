import { ROUTE_IMAGES, SCENES } from '@/lib/scenes'
import type { Metadata } from 'next'
import { DetailPage, type DetailPageData } from '@/components/detail-page'
import { BUSINESS, img } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Stretch Limousine — Chauffeured | Skyline Worldwide',
  description:
    'Chauffeured stretch limousine — Lincoln, Cadillac and Hummer options seating 8–20 by model. Leather seating, privacy partition, bar and mood lighting for weddings and nights out.',
  alternates: { canonical: '/fleet/stretch-limousine' },
  openGraph: {
    title: 'Stretch Limousine — Chauffeured | Skyline Worldwide',
    description:
      'Chauffeured stretch limousine seating 8–20 by model with leather bench seating, a privacy partition, bar and mood lighting — the centerpiece for weddings and celebrations.',
    images: [{ url: img(ROUTE_IMAGES['/fleet/stretch-limousine'], 1200) }],
  },
}

const data: DetailPageData = {
  eyebrow: 'The fleet · Stretch limousine',
  title: 'The occasion begins\nthe moment you step in.',
  intro:
    'A Lincoln MKT stretch — or its equivalent — where wraparound leather, a stocked bar and tuned lighting turn the drive itself into part of the celebration.',
  heroImage: ROUTE_IMAGES['/fleet/stretch-limousine'],
  breadcrumbs: [
    { label: 'Home', href: '/' },
    { label: 'Fleet', href: '/fleet' },
    { label: 'Stretch limousine' },
  ],
  stats: [
    { value: '8–20', label: 'Passengers by model' },
    { value: 'Bar', label: 'On board' },
    { value: 'Lincoln', label: 'MKT stretch' },
    { value: '24/7', label: 'Dispatch' },
  ],
  sections: [
    {
      image: SCENES.events,
      title: 'Made for the milestone',
      text: 'Weddings, anniversaries, prom, a milestone birthday or a night on the town — the stretch is the vehicle people remember. It makes an entrance before anyone has stepped out of it.',
    },
    {
      image: SCENES.limoCabin,
      title: 'An interior that sets the mood',
      text: 'Wraparound leather bench seating, a privacy partition, a stocked bar with glassware and color-tuned fiber-optic lighting you can set to the evening. The cabin is the party before the party.',
    },
    {
      image: SCENES.stretch,
      title: 'Presentation worth the photos',
      text: 'Mirror-polished black paint, flawless glass and a reset, immaculate interior before every booking — because the limousine lands in the wedding album and the group photo.',
    },
    {
      image: SCENES.wedding,
      title: 'Weddings, done right',
      text: 'We coordinate with planners on timing, build in a cushion for the ceremony running long, and hand the couple a calm, unhurried ride between venue and reception.',
    },
    {
      image: SCENES.limousine,
      title: 'Who it suits',
      text: 'Groups of eight to twenty who want the ride to be an event in itself. For a corporate group of the same size, the 14-passenger van is the more business-minded choice.',
    },
    {
      image: SCENES.quote,
      title: 'How to request a quote',
      text: 'Send your dates, route, passenger count and luggage details. Dispatch will check availability and prepare a quote.',
    },
  ],
  gallery: [
    { src: SCENES.events, alt: 'Stretch limousine on the red carpet' },
    { src: SCENES.limoCabin, alt: 'Wraparound seating inside a limousine' },
    { src: SCENES.stretch, alt: 'Black Lincoln stretch limousine' },
  ],
  faqs: [
    {
      q: 'How many passengers does the stretch seat?',
      a: 'Lincoln stretches seat 8–10, Cadillac stretches 14–18 and Hummer stretches 16–20. Share your final headcount at booking and we confirm the right coach and seating.',
    },
    {
      q: 'Can you provide a child seat?',
      a: 'The stretch is built for adult celebrations and is not the ideal fit for child seats; for family travel we recommend the luxury SUV. Ask dispatch and we will advise the best vehicle.',
    },
    {
      q: 'Is the limousine booked hourly or by the trip?',
      a: 'Most celebrations book by the hour so the car stays with you between stops, but a straight point-to-point transfer is also available. We tailor the reservation to your evening.',
    },
  ],
  related: [
    { eyebrow: 'The fleet', label: '14-passenger van', href: '/fleet/executive-sprinter' },
    { eyebrow: 'Service', label: 'Weddings & events', href: '/services/weddings' },
    { eyebrow: 'Airports', label: 'Reagan National · DCA', href: '/airports/dca' },
  ],
  ctaTitle: 'Make the arrival\nthe memory.',
  ctaText: `Get a quote for stretch limousine online or call ${BUSINESS.phonePrimary} — tell us the date and the occasion.`,
}

export default function Page() {
  return <DetailPage data={data} />
}
