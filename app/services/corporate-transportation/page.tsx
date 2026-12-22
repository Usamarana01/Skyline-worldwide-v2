import { ROUTE_IMAGES, SCENES } from '@/lib/scenes'
import type { Metadata } from 'next'
import { DetailPage, type DetailPageData } from '@/components/detail-page'
import { BUSINESS, img } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Corporate Transportation Chauffeur & Black Car Service | Skyline Worldwide Chauffeured Transportation',
  description:
    'Executive and government ground transportation in Washington DC, Maryland and Virginia. 24/7 dispatch, corporate accounts and discreet chauffeurs since 2000.',
  alternates: { canonical: '/services/corporate-transportation' },
  openGraph: {
    title: 'Corporate Transportation | Skyline Worldwide Chauffeured Transportation',
    description:
      'Executive and government ground transportation in Washington DC, Maryland and Virginia. 24/7 dispatch, corporate accounts and discreet chauffeurs since 2000.',
    images: [{ url: img(ROUTE_IMAGES['/services/corporate-transportation'], 1200) }],
  },
}

const data: DetailPageData = {
  eyebrow: 'Corporate transportation',
  title: 'Executive travel,\nwithout friction.',
  intro:
    'A private ground-transportation desk for your organization — for leadership, visiting delegations and the recurring routes your team runs every week.',
  heroImage: ROUTE_IMAGES['/services/corporate-transportation'],
  breadcrumbs: [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'Corporate transportation' },
  ],
  stats: [
    { value: 'Since 2000', label: 'Serving the capital' },
    { value: '24/7', label: 'Priority dispatch' },
    { value: 'Corporate', label: 'Account billing' },
    { value: 'Nationwide', label: 'Affiliate network' },
  ],
  sections: [
    {
      image: SCENES.schedule,
      title: 'Traveler preferences',
      text: 'Share each executive’s preferences and special instructions when you book, and dispatch passes them to the chauffeur before pickup.',
    },
    {
      image: SCENES.dispatch,
      title: 'Priority dispatch',
      text: 'Your assistants reach people who already know the account, the travelers and the schedule. No scripts, no re-explaining — just a direct line to a decision-maker, around the clock.',
    },
    {
      image: SCENES.quote,
      title: 'Corporate account billing',
      text: 'Trips can be billed to your corporate account instead of a personal card. Ask dispatch about billing terms for your organization.',
    },
    {
      image: SCENES.roadshow,
      title: 'Visiting delegations',
      text: 'When clients, board members or officials come to Washington, we coordinate arrivals, hotel transfers and meeting runs as a single program, coordinated by 24/7 dispatch.',
    },
    {
      image: SCENES.point,
      title: 'Recurring routes',
      text: 'For the trips you make week after week — office to the Hill, headquarters to Dulles — we lock the timing and the vehicle so it simply happens without a phone call.',
    },
    {
      image: SCENES.rear,
      title: 'Confidentiality by default',
      text: 'Professional chauffeurs who treat every trip with discretion. Itineraries and conversations stay private.',
    },
  ],
  gallery: [
    { src: SCENES.corporate, alt: 'Black Cadillac outside a glass office building' },
    { src: SCENES.meeting, alt: 'Black passenger van on the highway' },
    { src: SCENES.executive, alt: 'Chauffeur opening the rear door of a black sedan' },
  ],
  faqs: [
    {
      q: 'Can you set up a corporate account for recurring travel?',
      a: 'Yes. Ask dispatch to set up a corporate account, and your team can book trips and bill them to it.',
    },
    {
      q: 'How do you handle confidentiality for sensitive travel?',
      a: 'Our professional chauffeurs treat passenger identities, destinations and conversations with discretion.',
    },
    {
      q: 'Can multiple assistants book under one account?',
      a: 'They can. Tell dispatch who may book for your organization, and each of them can reserve trips on the account.',
    },
    {
      q: 'Do you support travel beyond the Washington region?',
      a: 'When an executive’s itinerary leaves DC, Maryland or Virginia, our affiliate network can arrange chauffeured service in other US cities, booked through Skyline.',
    },
  ],
  related: [
    { eyebrow: 'Service', label: 'Airport transfers', href: '/services/airport-transfers' },
    { eyebrow: 'Service', label: 'Events & roadshows', href: '/services/events-roadshows' },
    { eyebrow: 'Fleet', label: 'Executive sedan', href: '/fleet/executive-sedan' },
  ],
  ctaTitle: 'Give your team\na transportation desk.',
  ctaText: 'Tell us how your organization travels and we will build an account around it.',
}

export default function Page() {
  return <DetailPage data={data} />
}
