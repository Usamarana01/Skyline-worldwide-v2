import { ROUTE_IMAGES, SCENES } from '@/lib/scenes'
import type { Metadata } from 'next'
import { DetailPage, type DetailPageData } from '@/components/detail-page'
import { BUSINESS, img } from '@/lib/site'

export const metadata: Metadata = {
  title: 'DCA Airport Black Car Transfer Service — Washington DC, Maryland & Virginia | Skyline Worldwide',
  description:
    'Premier DCA Airport Black Car Transfer Service to and from Ronald Reagan Washington National Airport (DCA), serving Washington DC, Maryland, and Virginia with professional chauffeurs and 24/7 flight tracking.',
  alternates: { canonical: '/airports/dca' },
  openGraph: {
    title: 'DCA Airport Black Car Transfer Service | Skyline Worldwide',
    description:
      'Executive DCA Airport Black Car Transfer Service. Real-time flight tracking, curbside and baggage claim meet, serving Washington DC, Maryland, and Northern Virginia.',
    images: [{ url: img(ROUTE_IMAGES['/airports/dca'], 1200) }],
  },
}

const data: DetailPageData = {
  eyebrow: 'Airport Transfer Service · DCA (Washington DC · Maryland · Virginia)',
  title: 'Reagan National\nchauffeur service.',
  intro:
    'Your chauffeur can meet you at baggage claim or at a confirmed curbside pickup point for the short ride into Washington or Arlington.',
  heroImage: ROUTE_IMAGES['/airports/dca'],
  breadcrumbs: [
    { label: 'Home', href: '/' },
    { label: 'Airports', href: '/airports' },
    { label: 'Reagan National · DCA' },
  ],
  stats: [
    { value: 'DCA', label: 'Reagan National Airport' },
    { value: 'DC · MD · VA', label: 'Tri-State Capital Coverage' },
    { value: '24/7', label: 'Flight Tracking & Dispatch' },
    { value: 'Minutes', label: 'To Capitol Hill & K Street' },
  ],
  lead:
    'Send your flight number and tell us whether you prefer an inside greeting or curbside pickup.',
  sections: [
    {
      image: SCENES.transfer,
      title: 'Plan your DCA pickup',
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
      text: 'For a return trip to DCA, send your departure time and pickup address. We can plan the route around traffic and any intermediate stops.',
    },
    {
      image: SCENES.greeting,
      title: 'Curbside & Terminal Baggage Claim Greeting',
      text:
        'Reagan National’s compact layout allows prompt curbside pickup at Terminals 1 and 2 or traditional inside baggage-claim meet and greet with an executive nameboard. Your chauffeur communicates via text as soon as your aircraft wheels touch down.',
    },
    {
      image: SCENES.washington,
      title: 'Serving the Entire Capital Corridor',
      text:
        'Direct, rapid transfers between DCA and Capitol Hill, the White House corridor, downtown DC hotels, Arlington, Alexandria, Tysons, Bethesda, and Chevy Chase. Our chauffeurs possess deep local knowledge of George Washington Parkway and 14th Street Bridge traffic patterns.',
    },
    {
      image: SCENES.quote,
      title: 'Custom quotes',
      text:
        'Share your pickup time, destination and passenger count for a custom quote. Tolls and applicable taxes are additional to the base price.',
    },
  ],
  gallery: [
    { src: SCENES.transfer, alt: 'Chauffeur with luggage beside a black SUV at the terminal' },
    { src: SCENES.arrivals, alt: 'Chauffeur and black SUV next to a private jet' },
    { src: SCENES.iad, alt: 'Chauffeur and black sedan at an airport terminal' },
  ],
  faqs: [
    {
      q: 'Where do I meet my chauffeur at Reagan National (DCA)?',
      a: 'We offer two convenient options: Inside Baggage Claim (your chauffeur meets you near the baggage carousel holding a personalized sign) or Curbside Outer Lanes (your chauffeur coordinates by SMS and pulls up to the curbside pickup zone the moment you step outside).',
    },
    {
      q: 'Does Skyline Worldwide monitor DCA flight delays?',
      a: 'Yes. Every reservation is tethered to your flight number and monitored 24/7 in real time. If your DCA flight arrives early or is delayed by air traffic control, your chauffeur’s dispatch time adjusts automatically.',
    },
    {
      q: 'How quickly can I reach downtown Washington DC from DCA?',
      a: 'DCA is uniquely situated just 4 to 5 miles from downtown DC, the National Mall, and Capitol Hill. Typical drive time with a professional chauffeur is approximately 12 to 20 minutes depending on peak traffic.',
    },
    {
      q: 'Can you handle group transportation from DCA for conferences or summits?',
      a: 'Yes. In addition to luxury sedans and SUVs, our fleet includes 14-passenger vans, 28-passenger executive shuttles, and 56-passenger motor coaches for delegations and corporate groups.',
    },
  ],
  related: [
    { label: 'Washington Dulles · IAD', href: '/airports/iad', eyebrow: 'International Hub' },
    { label: 'Baltimore/Washington · BWI', href: '/airports/bwi', eyebrow: 'Regional Hub' },
    { label: 'Richmond International · RIC', href: '/airports/ric', eyebrow: 'Virginia Gateway' },
    { label: 'All 6 Airport Hubs', href: '/airports', eyebrow: 'Directory' },
  ],
  ctaTitle: 'Plan your DCA\ntransfer.',
  ctaText: `Request a custom airport transfer quote or call dispatch at ${BUSINESS.phonePrimary} any time.`,
}

export default function DCAPage() {
  return <DetailPage data={data} />
}
