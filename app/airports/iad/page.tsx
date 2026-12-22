import { ROUTE_IMAGES, SCENES } from '@/lib/scenes'
import type { Metadata } from 'next'
import { DetailPage, type DetailPageData } from '@/components/detail-page'
import { BUSINESS, img } from '@/lib/site'

export const metadata: Metadata = {
  title: 'IAD Airport Black Car Transfer Service — Washington Dulles | Skyline Worldwide Chauffeured Transportation',
  description:
    'Top-tier IAD Airport Black Car Transfer Service to and from Washington Dulles International Airport (IAD). Professional chauffeurs, real-time flight tracking, and luxury sedans, SUVs, and vans.',
  alternates: { canonical: '/airports/iad' },
  openGraph: {
    title: 'IAD Airport Black Car Transfer Service | Skyline Worldwide Chauffeured Transportation',
    description:
      'Premier IAD Airport Black Car Transfer Service serving Northern Virginia, Washington DC, and Maryland with 24/7 flight tracking and executive fleet.',
    images: [{ url: img(ROUTE_IMAGES['/airports/iad'], 1200) }],
  },
}

const data: DetailPageData = {
  eyebrow: 'Airport Transfer Service · IAD',
  title: 'Dulles International\nchauffeur service.',
  intro:
    'For domestic and international flights, dispatch coordinates the meeting point with your chauffeur and allows for baggage collection and customs.',
  heroImage: ROUTE_IMAGES['/airports/iad'],
  breadcrumbs: [
    { label: 'Home', href: '/' },
    { label: 'Airports', href: '/airports' },
    { label: 'Washington Dulles · IAD' },
  ],
  stats: [
    { value: 'IAD', label: 'International Airport' },
    { value: '24/7', label: 'Real-Time Flight Tracking' },
    { value: 'Main Terminal', label: 'Domestic & international' },
    { value: 'Custom', label: 'Trip quotes' },
  ],
  lead:
    'For arrivals at the main terminal, we plan your pickup around your flight details.',
  sections: [
    {
      image: SCENES.iad,
      title: 'Plan your IAD pickup',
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
      text: 'For a return trip to IAD, send your departure time and pickup address. We can plan the route around traffic and any intermediate stops.',
    },
    {
      image: SCENES.greeting,
      title: 'Main Terminal & Baggage Level Meet',
      text:
        'For domestic and international arrivals at Dulles Main Terminal, your chauffeur can meet you at baggage claim with a name sign, help with your luggage and walk you to the vehicle. International arrivals are met outside the customs exit.',
    },
    {
      image: SCENES.arrivals,
      title: 'Private flights',
      text:
        'Flying privately into IAD? Share your flight and the facility you are arriving at, and dispatch will confirm where your chauffeur will meet you.',
    },
    {
      image: SCENES.point,
      title: 'Direct Toll Road Transit to DC & Northern Virginia',
      text:
        'Your chauffeur plans the best route for the time of day, via the Dulles Access Road and I-66 or the Toll Road, directly to Tysons, Reston, Arlington, Bethesda, and downtown DC.',
    },
  ],
  gallery: [
    { src: SCENES.transfer, alt: 'Chauffeur with luggage beside a black SUV at the terminal' },
    { src: SCENES.arrivals, alt: 'Chauffeur and black SUV next to a private jet' },
    { src: SCENES.dca, alt: 'Chauffeur and black sedan at an airport terminal' },
  ],
  faqs: [
    {
      q: 'Where do I meet my chauffeur at Dulles (IAD)?',
      a: 'We offer inside meet-and-greet at the baggage-claim level corresponding to your airline, holding a name sign. If you prefer curbside pickup, your chauffeur waits nearby and pulls directly to the outer arrivals curb when you text upon luggage retrieval.',
    },
    {
      q: 'How do you handle international arrivals with customs and immigration at IAD?',
      a: 'We track your flight and adjust pickup timing. Waiting charges may apply. Ask dispatch about the waiting policy for your pickup.',
    },
    {
      q: 'Can you pick up from a private flight at Dulles?',
      a: 'Share your flight details and arrival facility when you request a quote, and dispatch will confirm the meeting point with you.',
    },
    {
      q: 'How long is the drive from IAD to downtown Washington DC?',
      a: 'Via the dedicated Dulles Access Road and I-66, the drive is approximately 26 miles, typically taking 35 to 50 minutes depending on the time of day.',
    },
  ],
  related: [
    { label: 'Reagan National · DCA', href: '/airports/dca', eyebrow: 'Regional Hub' },
    { label: 'Baltimore/Washington · BWI', href: '/airports/bwi', eyebrow: 'Regional Hub' },
    { label: 'Richmond International · RIC', href: '/airports/ric', eyebrow: 'Virginia Gateway' },
    { label: 'All 6 Airport Hubs', href: '/airports', eyebrow: 'Directory' },
  ],
  ctaTitle: 'Plan your IAD\ntransfer.',
  ctaText: `Request a custom airport transfer quote or call dispatch at ${BUSINESS.phonePrimary} any time.`,
}

export default function IADPage() {
  return <DetailPage data={data} />
}
