import { ROUTE_IMAGES, SCENES } from '@/lib/scenes'
import type { Metadata } from 'next'
import { DetailPage, type DetailPageData } from '@/components/detail-page'
import { BUSINESS, img } from '@/lib/site'

export const metadata: Metadata = {
  title: 'MTN Airport Black Car Transfer Service — Martin State Private Aviation | Skyline Worldwide Chauffeured Transportation',
  description:
    'Top-tier MTN Airport Black Car Transfer Service to and from Martin State Airport (MTN) in Baltimore County, MD. Private flight transfers, professional chauffeurs and a luxury fleet.',
  alternates: { canonical: '/airports/mtn' },
  openGraph: {
    title: 'MTN Airport Black Car Transfer Service | Skyline Worldwide Chauffeured Transportation',
    description:
      'Premier MTN Airport Black Car Transfer Service for private flights at Martin State Airport, MD. Professional chauffeurs and flight tracking.',
    images: [{ url: img(ROUTE_IMAGES['/airports/mtn'], 1200) }],
  },
}

const data: DetailPageData = {
  eyebrow: 'Airport Transfer Service · MTN (Baltimore County · Private Aviation)',
  title: 'Martin State\nchauffeur service.',
  intro:
    'For private flights into Martin State, share your tail number and flight operator so dispatch can coordinate your pickup with the terminal.',
  heroImage: ROUTE_IMAGES['/airports/mtn'],
  breadcrumbs: [
    { label: 'Home', href: '/' },
    { label: 'Airports', href: '/airports' },
    { label: 'Martin State · MTN' },
  ],
  stats: [
    { value: 'MTN', label: 'Martin State Airport' },
    { value: 'Private', label: 'Flight pickups' },
    { value: 'Custom', label: 'Trip quotes' },
    { value: '24/7', label: 'Live Executive Dispatch' },
  ],
  lead:
    'Your chauffeur meets you at the agreed location. Aircraft-side access depends on clearance from the facility.',
  sections: [
    {
      image: SCENES.greeting,
      title: 'Plan your MTN pickup',
      text: 'Share your flight details, destination and pickup preference. Dispatch will confirm where to meet your chauffeur before you travel.',
    },
    {
      image: SCENES.roadshow,
      title: 'Choose the right vehicle',
      text: 'Tell us your group size and luggage count so we can match an SUV, van or coach to your itinerary.',
    },
    {
      image: SCENES.flight,
      title: 'Departure timing',
      text: 'For a return trip to MTN, send your departure time and pickup address. We can plan the route around traffic and any intermediate stops.',
    },
    {
      image: SCENES.arrivals,
      title: 'Meeting point',
      text:
        'Dispatch confirms the meeting point before your flight. Your chauffeur waits at the agreed location, and access beyond it depends on the facility.',
    },
    {
      image: SCENES.point,
      title: 'Fast Highway Access to Baltimore & Annapolis',
      text:
        'Conveniently situated northeast of Baltimore, Martin State Airport provides rapid transit to downtown Baltimore’s Inner Harbor, Johns Hopkins medical centers, Annapolis maritime offices, and Washington DC via I-95 and I-695.',
    },
    {
      image: SCENES.rear,
      title: 'Discreet service',
      text:
        'Professional chauffeurs help with your luggage and treat your travel details with discretion, from arrival to your destination.',
    },
  ],
  gallery: [
    { src: SCENES.transfer, alt: 'Chauffeur with luggage beside a black SUV at the terminal' },
    { src: SCENES.luggage, alt: 'Luggage in the back of an airport SUV' },
    { src: SCENES.dca, alt: 'Chauffeur and black sedan at an airport terminal' },
  ],
  faqs: [
    {
      q: 'Where will my chauffeur meet me at Martin State?',
      a: 'Dispatch confirms the meeting point with you before the flight. Access beyond it depends on clearance from the facility.',
    },
    {
      q: 'What if my flight is early or late?',
      a: 'Share your flight details at booking. We track your flight and adjust pickup timing. Waiting charges may apply.',
    },
    {
      q: 'How far is Martin State Airport (MTN) from downtown Baltimore?',
      a: 'Martin State Airport is located approximately 11 miles east of downtown Baltimore. With an executive chauffeur, the drive to the Inner Harbor typically takes 18 to 25 minutes.',
    },
    {
      q: 'What vehicles are available for private aviation transfers at MTN?',
      a: 'Request a sedan, SUV or passenger van. For larger groups, send your headcount and luggage details so dispatch can check bus availability.',
    },
  ],
  related: [
    { label: 'Baltimore/Washington · BWI', href: '/airports/bwi', eyebrow: 'Commercial Hub' },
    { label: 'Reagan National · DCA', href: '/airports/dca', eyebrow: 'Capital Region' },
    { label: 'Washington Dulles · IAD', href: '/airports/iad', eyebrow: 'International Hub' },
    { label: 'All 6 Airport Hubs', href: '/airports', eyebrow: 'Directory' },
  ],
  ctaTitle: 'Plan your MTN\ntransfer.',
  ctaText: `Request a custom airport transfer quote or call dispatch at ${BUSINESS.phonePrimary} any time.`,
}

export default function MTNPage() {
  return <DetailPage data={data} />
}

