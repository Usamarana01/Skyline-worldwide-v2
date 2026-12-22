import { ROUTE_IMAGES, SCENES } from '@/lib/scenes'
import type { Metadata } from 'next'
import { DetailPage, type DetailPageData } from '@/components/detail-page'
import { BUSINESS, img } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Investor Roadshow Transportation | Skyline Worldwide Chauffeured Transportation',
  description:
    'Multi-city roadshow ground transportation with one plan, tight timing between meetings and 24/7 dispatch, with an affiliate network for other US cities.',
  alternates: { canonical: '/corporate/roadshows' },
  openGraph: {
    title: 'Roadshows | Skyline Worldwide Chauffeured Transportation',
    description:
      'One plan and tight timing between meetings — dispatch that keeps step with your roadshow across every city on the itinerary.',
    images: [{ url: img(ROUTE_IMAGES['/corporate/roadshows'], 1200) }],
  },
}

const data: DetailPageData = {
  eyebrow: 'Roadshows',
  title: 'Many cities,\none seamless program.',
  intro:
    'When the schedule is unforgiving and the cities keep changing, we run the ground transportation as a single coordinated program so the principals only have to think about the room they are walking into.',
  heroImage: ROUTE_IMAGES['/corporate/roadshows'],
  breadcrumbs: [
    { label: 'Home', href: '/' },
    { label: 'Corporate', href: '/corporate' },
    { label: 'Roadshows' },
  ],
  stats: [
    { value: 'Nationwide', label: 'Affiliate network' },
    { value: '24/7', label: 'Dispatch' },
    { value: 'Multi-stop', label: 'Itineraries' },
    { value: 'Since 2000', label: 'Capital region' },
  ],
  sections: [
    {
      image: SCENES.washington,
      title: 'One plan, every city',
      text: 'Your itinerary becomes a single transportation plan rather than a dozen separate bookings. Dispatch owns it end to end, so a change in one city does not unravel the rest.',
    },
    {
      image: SCENES.estimate,
      title: 'Clear timing for every leg',
      text: 'Every leg is planned with its pickup, vehicle, timing and destination, and dispatch keeps your team updated as it changes.',
    },
    {
      image: SCENES.schedule,
      title: 'Timing between meetings',
      text: 'We build in the realistic drive times, traffic patterns and buffers that keep a packed day on schedule, so back-to-back meetings across town stay on the clock.',
    },
    {
      image: SCENES.dispatch,
      title: 'Dispatch that keeps step',
      text: 'Our 24/7 dispatch tracks the program live. When a meeting runs long or an order flips, cars and timing are adjusted before it becomes a problem.',
    },
    {
      image: SCENES.roadshow,
      title: 'Consistency across cities',
      text: 'Through our affiliate network, dispatch can arrange cars in other US cities on the itinerary and keep them on the same plan.',
    },
    {
      image: SCENES.rear,
      title: 'Discreet principals',
      text: 'Bankers, executives and their guests travel quietly. Itineraries, identities and movements stay confidential, handled by professional, discreet chauffeurs.',
    },
  ],
  gallery: [
    { src: SCENES.executive, alt: 'Chauffeur opening the rear door of a black sedan' },
    { src: SCENES.meeting, alt: 'Black passenger van on the highway' },
    { src: SCENES.corporate, alt: 'Black Cadillac outside a glass office building' },
  ],
  faqs: [
    {
      q: 'Can you handle a roadshow across multiple cities?',
      a: 'Yes. We coordinate the full itinerary as one program through our affiliate network, with Skyline dispatch owning the plan from the first pickup to the last.',
    },
    {
      q: 'Will our team get the schedule?',
      a: 'Yes. Dispatch confirms pickup times, vehicles and destinations for every leg and updates you as the schedule changes.',
    },
    {
      q: 'What happens if a meeting runs over?',
      a: 'Our 24/7 dispatch monitors the day live and adjusts cars and timing in real time, reflowing the remaining legs so a late finish in one meeting does not cascade through the schedule.',
    },
    {
      q: 'How do you keep the experience consistent city to city?',
      a: 'We request the same vehicle class from affiliates and coordinate every city through Skyline dispatch, so the program is managed as one plan.',
    },
    {
      q: 'Can the roadshow be billed to one account?',
      a: 'Trips can be billed to your corporate account. Ask dispatch about billing terms for your roadshow.',
    },
  ],
  related: [
    { eyebrow: 'Corporate', label: 'Accounts', href: '/corporate/accounts' },
    { eyebrow: 'Service', label: 'Events & roadshows', href: '/services/events-roadshows' },
    { eyebrow: 'Fleet', label: 'Executive sedan', href: '/fleet/executive-sedan' },
  ],
  ctaTitle: 'Plan the whole tour\nas one program.',
  ctaText: 'Send us the itinerary and we will return a single plan with timing for every leg.',
}

export default function Page() {
  return <DetailPage data={data} />
}
