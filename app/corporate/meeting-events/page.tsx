import { ROUTE_IMAGES, SCENES } from '@/lib/scenes'
import type { Metadata } from 'next'
import { DetailPage, type DetailPageData } from '@/components/detail-page'
import { BUSINESS, img } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Meetings & Corporate Events Transportation | Skyline Worldwide Chauffeured Transportation',
  description:
    'Ground transportation for executive meetings, conferences and hosted programs in Washington DC — hotel-to-venue shuttles, attendee movement and 24/7 dispatch.',
  alternates: { canonical: '/corporate/meeting-events' },
  openGraph: {
    title: 'Meetings & Events | Skyline Worldwide Chauffeured Transportation',
    description:
      'Executive meetings, conferences and hosted programs moved smoothly — shuttles between hotel and venue and coordinated attendee movement across the capital region.',
    images: [{ url: img(ROUTE_IMAGES['/corporate/meeting-events'], 1200) }],
  },
}

const data: DetailPageData = {
  eyebrow: 'Meetings & events',
  title: 'Programs that run\nexactly to plan.',
  intro:
    'From a single board meeting to a multi-day hosted program, we move executives and attendees between hotels, venues and airports so the agenda stays on time and your team stays focused on content.',
  heroImage: ROUTE_IMAGES['/corporate/meeting-events'],
  breadcrumbs: [
    { label: 'Home', href: '/' },
    { label: 'Corporate', href: '/corporate' },
    { label: 'Meetings & events' },
  ],
  stats: [
    { value: '24/7', label: 'Dispatch' },
    { value: 'Custom', label: 'Program quotes' },
    { value: 'Nationwide', label: 'Affiliate network' },
    { value: 'Since 2000', label: 'Capital region' },
  ],
  sections: [
    {
      image: SCENES.tysons,
      title: 'Executive meetings',
      text: 'For leadership gatherings and board days, we stage cars to arrive and depart on the agenda, so principals move between sessions, meals and the airport without a gap in the schedule.',
    },
    {
      image: SCENES.conference,
      title: 'Conference support',
      text: 'We handle the transportation layer of your conference — speaker cars, VIP arrivals and the steady movement of attendees — as one coordinated plan rather than a scramble of individual rides.',
    },
    {
      image: SCENES.events,
      title: 'Hosted programs',
      text: 'Multi-day programs with dinners, offsites and tours are built into a single timeline, with vehicles sized to each moment from an executive sedan to a full motor coach.',
    },
    {
      image: SCENES.chauffeurVan,
      title: 'Hotel-to-venue shuttles',
      text: 'Continuous shuttle loops between the host hotel and the venue keep attendees flowing on a published cadence, so no one waits and no session starts half-empty.',
    },
    {
      image: SCENES.van,
      title: 'Attendee movement',
      text: 'Arrivals, group transfers and departures are batched and timed together, matching vehicle capacity to the headcount so the whole group reaches the room together.',
    },
    {
      image: SCENES.dispatch,
      title: 'Dispatch that adapts',
      text: 'Skyline dispatch works with your planner and adjusts live, 24/7, when an agenda shifts on the day.',
    },
  ],
  gallery: [
    { src: SCENES.executive, alt: 'Chauffeur opening the rear door of a black sedan' },
    { src: SCENES.curb, alt: 'Black passenger van on the highway' },
    { src: SCENES.motorcoach, alt: 'Black motor coach at a convention center' },
  ],
  faqs: [
    {
      q: 'Can you run shuttles between our hotel and venue?',
      a: 'Yes. We operate continuous shuttle loops on a published cadence between the host hotel and the venue, sizing vehicles to your headcount so attendees move without waiting.',
    },
    {
      q: 'What vehicles are available for events?',
      a: 'The full fleet is available — executive sedans and SUVs for VIPs, vans for small groups and motor coaches for larger attendee movements — mixed to fit each part of the program.',
    },
  ],
  related: [
    { eyebrow: 'Corporate', label: 'Roadshows', href: '/corporate/roadshows' },
    { eyebrow: 'Service', label: 'Events & roadshows', href: '/services/events-roadshows' },
    { eyebrow: 'Fleet', label: 'Motor coach', href: '/fleet/motor-coach' },
  ],
  ctaTitle: 'Build your program\nan itinerary that holds.',
  ctaText: 'Share your agenda and we will return a transportation plan timed to every session.',
}

export default function Page() {
  return <DetailPage data={data} />
}
