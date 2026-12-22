import { ROUTE_IMAGES, SCENES } from '@/lib/scenes'
import type { Metadata } from 'next'
import { DetailPage, type DetailPageData } from '@/components/detail-page'
import { BUSINESS, img } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Shuttle & Coach — Chauffeured | Skyline Worldwide',
  description:
    'Chauffeured shuttle bus and minibus seating 24–28. Ford F550-class coaches for employee shuttles, event groups and hotel transfers across the Washington region.',
  alternates: { canonical: '/fleet/shuttle-coach' },
  openGraph: {
    title: 'Shuttle & Coach — Chauffeured | Skyline Worldwide',
    description:
      'Chauffeured shuttle bus and minibus seating 24–28 — the dependable workhorse for employee shuttles, event groups and hotel transfers across the DC region.',
    images: [{ url: img(ROUTE_IMAGES['/fleet/shuttle-coach'], 1200) }],
  },
}

const data: DetailPageData = {
  eyebrow: 'The fleet · Shuttle & coach',
  title: 'Move your group\nlike they are one guest.',
  intro:
    'A Ford F550-class shuttle bus seating twenty-four to twenty-eight — the dependable middle ground that turns a crowd into a group arriving together, on time, at the same door.',
  heroImage: ROUTE_IMAGES['/fleet/shuttle-coach'],
  breadcrumbs: [
    { label: 'Home', href: '/' },
    { label: 'Fleet', href: '/fleet' },
    { label: 'Shuttle & coach' },
  ],
  stats: [
    { value: '24–28', label: 'Passengers' },
    { value: 'F550', label: 'Class coach' },
    { value: 'Loop', label: 'Or transfer' },
    { value: '24/7', label: 'Dispatch' },
  ],
  sections: [
    {
      image: SCENES.shuttle,
      title: 'The right size for the crowd',
      text: 'Too many for a 14-passenger van, not quite a full motor coach — the shuttle covers the twenty-four to twenty-eight range cleanly. One vehicle, one chauffeur, the whole group together.',
    },
    {
      image: SCENES.chauffeurVan,
      title: 'Employee & hotel shuttles',
      text: 'Run a fixed loop between office, parking and transit, or a continuous hotel-to-venue shuttle for an offsite. We build the schedule with you and keep it running without gaps.',
    },
    {
      image: SCENES.events,
      title: 'Event groups, handled',
      text: 'Conferences, weddings with a large party, sports teams and tour groups ride in a clean, climate-controlled cabin with ample room for bags, gear and gift bags underfoot.',
    },
    {
      image: SCENES.cabin,
      title: 'A comfortable, practical cabin',
      text: 'Forward-facing cushioned seating, climate control and easy step-in access for every guest. Straightforward, comfortable and sized to keep a large group moving smoothly.',
    },
    {
      image: SCENES.schedule,
      title: 'Who it suits',
      text: 'Corporate shuttles, event logistics and mid-size groups of up to twenty-eight. For a conference-scale party or long-distance charter, the full motor coach is the next step up.',
    },
    {
      image: SCENES.quote,
      title: 'How to request a quote',
      text: 'Send your dates, route, passenger count and luggage details. Dispatch will check availability and prepare a quote.',
    },
  ],
  gallery: [
    { src: SCENES.shuttle, alt: 'Black shuttle outside a convention center' },
    { src: SCENES.cabin, alt: 'Passenger cabin with individual seats' },
    { src: SCENES.chauffeurVan, alt: 'Black minibus near the Washington Monument' },
  ],
  faqs: [
    {
      q: 'How many passengers does the shuttle hold?',
      a: 'Between twenty-four and twenty-eight depending on the coach assigned. Share your headcount and we match you to the right-sized vehicle, or multiple shuttles for a larger group.',
    },
    {
      q: 'Can it run a continuous shuttle loop?',
      a: 'Yes. We regularly operate employee and hotel-to-venue loops on a fixed schedule, keeping the rotation gap-free so no one waits long between pickups.',
    },
    {
      q: 'Is there room for luggage?',
      a: 'There is ample space for bags, gear and event materials, with underfloor or rear storage depending on the coach. Tell us the load and we plan the layout.',
    },
    {
      q: 'Can I provide a child seat?',
      a: 'For individual children we can arrange appropriate seating — tell us ages and weights at booking. For family travel specifically, the luxury SUV is often the better fit.',
    },
  ],
  related: [
    { eyebrow: 'The fleet', label: 'Motor coach', href: '/fleet/motor-coach' },
    { eyebrow: 'Service', label: 'Group transportation', href: '/services/group-transportation' },
    { eyebrow: 'Airports', label: 'Dulles · IAD', href: '/airports/iad' },
  ],
  ctaTitle: 'One coach,\nthe whole group.',
  ctaText: `Get a quote for shuttle or minibus online or call ${BUSINESS.phonePrimary} — give us the headcount, route and hours.`,
}

export default function Page() {
  return <DetailPage data={data} />
}
