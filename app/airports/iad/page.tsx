import { ROUTE_IMAGES, SCENES } from '@/lib/scenes'
import type { Metadata } from 'next'
import { DetailPage, type DetailPageData } from '@/components/detail-page'
import { BUSINESS, img } from '@/lib/site'

export const metadata: Metadata = {
  title: 'IAD Airport Black Car Transfer Service — Washington Dulles | Skyline Worldwide',
  description:
    'Top-tier IAD Airport Black Car Transfer Service to and from Washington Dulles International Airport (IAD). Professional chauffeurs, real-time flight tracking, and luxury sedans, SUVs, and 14-passenger vans.',
  alternates: { canonical: '/airports/iad' },
  openGraph: {
    title: 'IAD Airport Black Car Transfer Service | Skyline Worldwide',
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
    { value: 'Main & FBO', label: 'Commercial & Private Aprons' },
    { value: 'Custom', label: 'Trip quotes' },
  ],
  lead:
    'From the main terminal to the private aviation facilities, we plan your pickup around your arrival details.',
  sections: [
    {
      image: SCENES.iad,
      title: 'Plan your IAD pickup',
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
      text: 'For a return trip to IAD, send your departure time and pickup address. We can plan the route around traffic and any intermediate stops.',
    },
    {
      image: SCENES.greeting,
      title: 'Main Terminal & Baggage Level Meet',
      text:
        'For domestic and international arrivals at Dulles Main Terminal, your suited chauffeur greets you inside baggage claim with an executive digital nameboard, handles your luggage, and escorts you directly to your waiting vehicle in the reserved chauffeur lane.',
    },
    {
      image: SCENES.arrivals,
      title: 'Signature Flight Support & Jet Aviation FBOs',
      text:
        'Flying via private jet or corporate charter into IAD? Skyline Worldwide provides direct tarmac-side escort and executive terminal greeting at Signature Flight Support (East & West) and Jet Aviation FBOs, timed to your tail number.',
    },
    {
      image: SCENES.point,
      title: 'Direct Toll Road Transit to DC & Northern Virginia',
      text:
        'Our chauffeurs utilize the dedicated Dulles Access Corridor and express lanes to bypass local Virginia traffic, delivering quiet, uninterrupted transit directly to Tysons, Reston, Arlington, Bethesda, and downtown DC.',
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
      a: 'We offer inside meet-and-greet at the baggage-claim level corresponding to your airline, holding a personalized greeting sign. If you prefer curbside pickup, your chauffeur stages in the cellphone holding area and pulls directly to the outer arrivals curb when you text upon luggage retrieval.',
    },
    {
      q: 'How do you handle international arrivals with customs and immigration at IAD?',
      a: 'International flights at Dulles frequently experience variable customs lines. Skyline Worldwide tracks your flight touchdown and provides a complimentary 60-minute domestic / 90-minute international wait window to ensure you never feel rushed.',
    },
    {
      q: 'Do you provide car service to private FBO terminals at Dulles?',
      a: 'Yes. We service both Signature Flight Support and Jet Aviation FBOs at IAD. We coordinate directly with ground line service for plane-side or lounge pickups.',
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
