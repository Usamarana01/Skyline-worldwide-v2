import { ROUTE_IMAGES, SCENES } from '@/lib/scenes'
import type { Metadata } from 'next'
import { DetailPage, type DetailPageData } from '@/components/detail-page'
import { BUSINESS, img } from '@/lib/site'

export const metadata: Metadata = {
  title: 'MTN Airport Black Car Transfer Service — Martin State Private Aviation | Skyline Worldwide',
  description:
    'Top-tier MTN Airport Black Car Transfer Service to and from Martin State Airport (MTN) in Baltimore County, MD. Specialized private jet FBO transfers, tarmac-side meets, and luxury fleet.',
  alternates: { canonical: '/airports/mtn' },
  openGraph: {
    title: 'MTN Airport Black Car Transfer Service | Skyline Worldwide',
    description:
      'Premier MTN Airport Black Car Transfer Service for private aviation and corporate FBOs at Martin State Airport, MD. Professional chauffeurs and tail-number tracking.',
    images: [{ url: img(ROUTE_IMAGES['/airports/mtn'], 1200) }],
  },
}

const data: DetailPageData = {
  eyebrow: 'Airport Transfer Service · MTN (Baltimore County · Private Aviation & FBO)',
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
    { value: 'Tail Number', label: 'Private Jet Flight Tracking' },
    { value: 'Tarmac-Side', label: 'Plane-Side Apron Escorts' },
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
      text: 'A sedan suits one to three travelers. For larger parties, tell us your group size and luggage count so we can match an SUV, van or coach to your itinerary.',
    },
    {
      image: SCENES.flight,
      title: 'Departure timing',
      text: 'For a return trip to MTN, send your departure time and pickup address. We can plan the route around traffic and any intermediate stops.',
    },
    {
      image: SCENES.arrivals,
      title: 'Direct FBO & Tarmac Plane-Side Escorts',
      text:
        'We coordinate directly with Martin State FBO line services and your flight crew. Where airport security permits, your chauffeur stages directly on the apron beside your private jet or waits inside the private executive terminal lounge before wheels touch down.',
    },
    {
      image: SCENES.point,
      title: 'Fast Highway Access to Baltimore & Annapolis',
      text:
        'Conveniently situated northeast of Baltimore, Martin State Airport provides rapid transit to downtown Baltimore’s Inner Harbor, Johns Hopkins medical centers, Annapolis maritime offices, and Washington DC via I-95 and I-695.',
    },
    {
      image: SCENES.rear,
      title: 'Discreet Private Aviation Protocols',
      text:
        'All chauffeurs assigned to Martin State transfers are vetted, confidentiality-bound, and experienced in private aviation protocols — handling luggage with utmost care, maintaining strict passenger privacy, and executing smooth departures without delay.',
    },
  ],
  gallery: [
    { src: SCENES.transfer, alt: 'Chauffeur with luggage beside a black SUV at the terminal' },
    { src: SCENES.luggage, alt: 'Luggage in the back of an airport SUV' },
    { src: SCENES.dca, alt: 'Chauffeur and black sedan at an airport terminal' },
  ],
  faqs: [
    {
      q: 'Can my chauffeur pick me up directly plane-side on the tarmac at Martin State?',
      a: 'Yes. In coordination with Martin State Airport FBO operations and TSA security protocol, plane-side tarmac access is available for private jet passengers. Alternatively, we meet you immediately inside the executive terminal lounge.',
    },
    {
      q: 'Do you track private flights by tail number?',
      a: 'Yes. Provide your aircraft tail number at booking, and our dispatch desk monitors your flight status continuously via satellite tracking, adjusting for winds and revised flight plans in real time.',
    },
    {
      q: 'How far is Martin State Airport (MTN) from downtown Baltimore?',
      a: 'Martin State Airport is located approximately 11 miles east of downtown Baltimore. With an executive chauffeur, the drive to the Inner Harbor typically takes 18 to 25 minutes.',
    },
    {
      q: 'What vehicles are available for private aviation transfers at MTN?',
      a: 'We offer Mercedes-Benz S-Class sedans, Cadillac Escalade ESV and Chevrolet Suburban SUVs, and executive Mercedes 14-passenger vans.',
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

