import { ROUTE_IMAGES, SCENES } from '@/lib/scenes'
import type { Metadata } from 'next'
import { DetailPage, type DetailPageData } from '@/components/detail-page'
import { BUSINESS, img } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Government Chauffeur Service | Skyline Worldwide Chauffeured Transportation',
  description:
    'Discreet ground transportation for government offices, visiting delegations and officials in Washington DC, Maryland and Virginia with professional chauffeurs.',
  alternates: { canonical: '/corporate/government' },
  openGraph: {
    title: 'Government Transportation | Skyline Worldwide Chauffeured Transportation',
    description:
      'Discreet chauffeur service for government offices, visiting delegations and officials across the capital region.',
    images: [{ url: img(ROUTE_IMAGES['/corporate/government'], 1200) }],
  },
}

const data: DetailPageData = {
  eyebrow: 'Government & delegations',
  title: 'Discretion first,\nevery mile.',
  intro:
    'Discreet ground transportation for government offices, agencies and the delegations they host, with professional chauffeurs and 24/7 dispatch.',
  heroImage: ROUTE_IMAGES['/corporate/government'],
  breadcrumbs: [
    { label: 'Home', href: '/' },
    { label: 'Corporate', href: '/corporate' },
    { label: 'Government' },
  ],
  stats: [
    { value: 'Since 2000', label: 'Serving the capital' },
    { value: '24/7', label: 'Dispatch' },
    { value: '6', label: 'Capital airports' },
    { value: 'DC · MD · VA', label: 'Service area' },
  ],
  sections: [
    {
      image: SCENES.rear,
      title: 'Confidential by default',
      text: 'Identities, destinations and conversations stay private. Itinerary detail is shared only with the people who need it to run the trip.',
    },
    {
      image: SCENES.washington,
      title: 'Punctual arrivals',
      text: 'Pickups are timed around the schedule, with the vehicle in position before the principal is ready to leave.',
    },
    {
      image: SCENES.roadshow,
      title: 'Visiting delegations',
      text: 'When delegations and dignitaries come to Washington, we coordinate airport arrivals, hotel transfers and meeting runs as one program coordinated through Skyline dispatch.',
    },
    {
      image: SCENES.executive,
      title: 'Professional chauffeurs',
      text: 'Experienced, professional chauffeurs in business attire who carry officials and their guests with discretion.',
    },
    {
      image: SCENES.privacy,
      title: 'Limited itinerary sharing',
      text: 'Tell us how much itinerary detail may be shared, and dispatch will keep it to the people who need it.',
    },
    {
      image: SCENES.tysons,
      title: 'Capital-region fluency',
      text: 'Since 2000 we have driven between offices across the District and DCA, IAD and BWI, so timing allows for traffic, closures and the realities of moving through Washington.',
    },
  ],
  gallery: [
    { src: SCENES.roadshow, alt: 'Black sedan, SUV and passenger van near the Capitol' },
    { src: SCENES.executive, alt: 'Chauffeur opening the rear door of a black sedan' },
    { src: SCENES.suv, alt: 'Black SUV on the highway' },
  ],
  faqs: [
    {
      q: 'How do you protect confidentiality for sensitive travel?',
      a: 'Our professional chauffeurs treat passenger identities, destinations and conversations with discretion, and we can limit how much itinerary detail is shared.',
    },
    {
      q: 'Can you support visiting delegations and dignitaries?',
      a: 'Yes. We coordinate arrivals, hotel transfers and meeting runs for delegations and dignitaries as a single program, with dispatch managing timing and vehicles throughout the visit.',
    },
    {
      q: 'Which airports do you cover for arrivals?',
      a: 'We meet delegations at all six capital-region airports — DCA, IAD, BWI, RIC, ORF and MTN — with flight monitoring so pickups adjust to the actual arrival time.',
    },
  ],
  related: [
    { eyebrow: 'Corporate', label: 'Accounts', href: '/corporate/accounts' },
    { eyebrow: 'Service', label: 'Corporate transportation', href: '/services/corporate-transportation' },
    { eyebrow: 'Fleet', label: 'Executive sedan', href: '/fleet/executive-sedan' },
  ],
  ctaTitle: 'Arrange discreet\nofficial transportation.',
  ctaText: 'Tell us about the visit and we will plan discreet ground transportation around it.',
}

export default function Page() {
  return <DetailPage data={data} />
}
