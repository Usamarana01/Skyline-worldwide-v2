import { ROUTE_IMAGES, SCENES } from '@/lib/scenes'
import type { Metadata } from 'next'
import { DetailPage, type DetailPageData } from '@/components/detail-page'
import { BUSINESS, img } from '@/lib/site'

export const metadata: Metadata = {
  title: '14-passenger van — Chauffeured | Skyline Worldwide',
  description:
    'Chauffeured 14-passenger van seating up to 14 with generous luggage. A mobile meeting room for corporate groups, roadshows and team travel in the DC region.',
  alternates: { canonical: '/fleet/executive-sprinter' },
  openGraph: {
    title: '14-passenger van — Chauffeured | Skyline Worldwide',
    description:
      'Chauffeured 14-passenger van seating up to 14 with generous luggage space — a mobile meeting room for corporate groups and multi-stop roadshows.',
    images: [{ url: img(ROUTE_IMAGES['/fleet/executive-sprinter'], 1200) }],
  },
}

const data: DetailPageData = {
  eyebrow: 'The fleet · 14-passenger van',
  title: 'The meeting travels\nwith the team.',
  intro:
    'A 14-passenger van seating up to fourteen in a stand-up cabin built for working, briefing and arriving together — luggage and all.',
  heroImage: ROUTE_IMAGES['/fleet/executive-sprinter'],
  breadcrumbs: [
    { label: 'Home', href: '/' },
    { label: 'Fleet', href: '/fleet' },
    { label: '14-passenger van' },
  ],
  stats: [
    { value: '14', label: 'Passengers' },
    { value: 'Generous', label: 'Luggage' },
    { value: 'Mercedes', label: 'Executive van' },
    { value: '24/7', label: 'Dispatch' },
  ],
  sections: [
    {
      image: SCENES.van,
      title: 'Built for the corporate group',
      text: 'When the whole team needs to move as one — to the conference, the client site, the dinner — the 14-passenger van keeps the group together and the schedule intact across every stop.',
    },
    {
      image: SCENES.cabin,
      title: 'A mobile meeting room',
      text: 'High-back executive seating faces inward around work surfaces, with device charging, climate control and room to stand. Hold the pre-meeting briefing on the way in and the debrief on the way out.',
    },
    {
      image: SCENES.roadshow,
      title: 'Roadshows, stop after stop',
      text: 'For investor days and multi-site roadshows, one chauffeured 14-passenger van replaces a convoy of cars. Everyone arrives on the same clock, with the same notes, to the same door.',
    },
    {
      image: SCENES.luggage,
      title: 'Luggage without the squeeze',
      text: 'Generous dedicated cargo space takes the team’s roller bags, pitch materials and gear without piling anything on seats — a genuine advantage on the IAD and BWI group run.',
    },
    {
      image: SCENES.schedule,
      title: 'Who it suits',
      text: 'Corporate teams, production crews and extended families of up to fourteen. Below eight, the luxury SUV is tidier; above fourteen, step up to the shuttle coach.',
    },
    {
      image: SCENES.quote,
      title: 'How to request a quote',
      text: 'Send your dates, route, passenger count and luggage details. Dispatch will check availability and prepare a quote.',
    },
  ],
  gallery: [
    { src: SCENES.van, alt: 'High-roof passenger van' },
    { src: SCENES.cabin, alt: 'Passenger cabin with individual seats' },
    { src: SCENES.schedule, alt: 'Itinerary for a chauffeured trip' },
  ],
  faqs: [
    {
      q: 'How many passengers and bags does the 14-passenger van hold?',
      a: 'Up to fourteen passengers with generous dedicated luggage space — enough for the team’s roller bags and materials without stacking anything on seats.',
    },
    {
      q: 'Can you provide child seats?',
      a: 'Yes. Tell us the number of children and each one’s age and weight when you book and we install the appropriate seats before pickup.',
    },
    {
      q: 'Is the 14-passenger van hourly or transfer-based?',
      a: 'Either. Book a single group transfer to or from the airport, or reserve the van and chauffeur by the hour for a full day of meetings and roadshow stops.',
    },
  ],
  related: [
    { eyebrow: 'The fleet', label: 'Shuttle & coach', href: '/fleet/shuttle-coach' },
    { eyebrow: 'Service', label: 'Group transportation', href: '/services/group-transportation' },
    { eyebrow: 'Airports', label: 'Baltimore · BWI', href: '/airports/bwi' },
  ],
  ctaTitle: 'Move the whole team\non one clock.',
  ctaText: `Get a quote for 14-passenger van online or call ${BUSINESS.phonePrimary} — send us the headcount and the itinerary.`,
}

export default function Page() {
  return <DetailPage data={data} />
}
