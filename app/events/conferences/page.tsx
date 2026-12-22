import { ROUTE_IMAGES, SCENES } from '@/lib/scenes'
import type { Metadata } from 'next'
import { DetailPage, type DetailPageData } from '@/components/detail-page'
import { BUSINESS, img } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Conference & Attendee Shuttle Transportation | Skyline Worldwide Chauffeured Transportation',
  description:
    'Conference transportation in Washington DC: attendee shuttles, batched airport arrivals, venue loops and motor coaches or vans with 24/7 dispatch.',
  alternates: { canonical: '/events/conferences' },
  openGraph: {
    title: 'Conference Transportation | Skyline Worldwide Chauffeured Transportation',
    description:
      'Attendee shuttles, batched airport arrivals and venue loops on motor coaches and vans, with 24/7 dispatch.',
    images: [{ url: img(ROUTE_IMAGES['/events/conferences'], 1200) }],
  },
}

const data: DetailPageData = {
  eyebrow: 'Conferences',
  title: 'Hundreds of attendees,\none moving plan.',
  intro:
    'Conference transportation that moves your attendees from the airport to the hotel to the venue and back on a reliable cadence — scaled to the room and run by our 24/7 dispatch team.',
  heroImage: ROUTE_IMAGES['/events/conferences'],
  breadcrumbs: [
    { label: 'Home', href: '/' },
    { label: 'Events', href: '/events' },
    { label: 'Conferences' },
  ],
  stats: [
    { value: '24/7', label: 'Dispatch' },
    { value: 'Custom', label: 'Conference quotes' },
    { value: '6', label: 'Capital airports' },
    { value: 'Nationwide', label: 'Affiliate network' },
  ],
  sections: [
    {
      image: SCENES.shuttle,
      title: 'Attendee shuttles',
      text: 'Continuous loops between host hotels and the venue keep attendees flowing on a published schedule, sized to the headcount so no one waits and sessions start full.',
    },
    {
      image: SCENES.transfer,
      title: 'Batched airport arrivals',
      text: 'We group arrivals by time across DCA, IAD, BWI and the region’s other airports, meeting attendees with flight monitoring and moving them together rather than one car at a time.',
    },
    {
      image: SCENES.chauffeurVan,
      title: 'Venue loops',
      text: 'For multi-site programs, scheduled loops connect the venue, hotels and offsite dinners, so attendees can step out knowing the next shuttle is minutes away.',
    },
    {
      image: SCENES.motorcoach,
      title: 'Motor coaches & vans',
      text: 'Motor coaches move large groups efficiently while vans handle VIPs, speakers and smaller breakouts — the right capacity matched to each part of the program.',
    },
    {
      image: SCENES.dispatch,
      title: 'Dispatch that adapts',
      text: 'Skyline dispatch works with your planner and reflows shuttles live, 24/7, when a session runs long.',
    },
    {
      image: SCENES.cabin,
      title: 'Capacity that scales',
      text: 'Whether it is fifty delegates or several hundred, we scale vehicle mix and frequency to demand and adjust on the day so the plan keeps pace with the actual crowd.',
    },
  ],
  gallery: [
    { src: SCENES.executive, alt: 'Chauffeur opening the rear door of a black sedan' },
    { src: SCENES.springfield, alt: 'Black passenger van on the highway' },
    { src: SCENES.transfer, alt: 'Chauffeur with luggage beside a black SUV at the terminal' },
  ],
  faqs: [
    {
      q: 'Can you shuttle conference attendees between hotels and the venue?',
      a: 'Yes. We run continuous shuttle loops on a published cadence between host hotels and the venue, sized to your headcount so attendees move steadily without waiting.',
    },
    {
      q: 'How do you handle hundreds of airport arrivals?',
      a: 'We batch arrivals by time across the region’s airports, monitor flights and group attendees onto coaches or vans, so a wave of arrivals becomes a handful of coordinated transfers.',
    },
    {
      q: 'What size groups can you move?',
      a: 'From small VIP and speaker groups in vans to several hundred attendees on motor coaches, we scale the vehicle mix and frequency to the size and shape of your program.',
    },
    {
      q: 'Who do we contact during the event?',
      a: 'Skyline dispatch, 24/7. Dispatch builds the shuttle schedule with your planner and adjusts it as the agenda moves.',
    },
    {
      q: 'How is conference transportation billed?',
      a: 'Ask dispatch to include billing terms in your conference quote.',
    },
  ],
  related: [
    { eyebrow: 'Request a proposal', label: 'Events & roadshows', href: '/services/events-roadshows' },
    { eyebrow: 'Fleet', label: 'Motor coach', href: '/fleet/motor-coach' },
    { eyebrow: 'Corporate', label: 'Meetings & events', href: '/corporate/meeting-events' },
  ],
  ctaTitle: 'Tell us the headcount.\nWe will build the shuttles.',
  ctaText: 'Share your venues, hotels and attendee numbers and we will send a conference proposal.',
}

export default function Page() {
  return <DetailPage data={data} />
}
