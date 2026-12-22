import { ROUTE_IMAGES, SCENES } from '@/lib/scenes'
import type { Metadata } from 'next'
import { DetailPage, type DetailPageData } from '@/components/detail-page'
import { BUSINESS, img } from '@/lib/site'

export const metadata: Metadata = {
  title: 'ORF Airport Black Car Transfer Service — Norfolk & Virginia Beach | Skyline Worldwide',
  description:
    'Top-tier ORF Airport Black Car Transfer Service to and from Norfolk International Airport (ORF). Serving Norfolk, Virginia Beach, Chesapeake, Newport News, and the Hampton Roads region.',
  alternates: { canonical: '/airports/orf' },
  openGraph: {
    title: 'ORF Airport Black Car Transfer Service | Skyline Worldwide',
    description:
      'Premier ORF Airport Black Car Transfer Service in Norfolk and Virginia Beach. Professional chauffeurs, real-time flight tracking, and luxury sedans, SUVs, and 14-passenger vans.',
    images: [{ url: img(ROUTE_IMAGES['/airports/orf'], 1200) }],
  },
}

const data: DetailPageData = {
  eyebrow: 'Airport Transfer Service · ORF (Norfolk · Virginia Beach · Hampton Roads)',
  title: 'Norfolk International\nchauffeur service.',
  intro:
    'Travel from Norfolk International to Virginia Beach, downtown Norfolk or another Hampton Roads destination with a private chauffeur.',
  heroImage: ROUTE_IMAGES['/airports/orf'],
  breadcrumbs: [
    { label: 'Home', href: '/' },
    { label: 'Airports', href: '/airports' },
    { label: 'Norfolk International · ORF' },
  ],
  stats: [
    { value: 'ORF', label: 'Norfolk International' },
    { value: '24/7', label: 'Flight Tracking & Dispatch' },
    { value: 'Hampton Roads', label: 'Norfolk · VA Beach · Newport News' },
    { value: 'Custom', label: 'Trip quotes' },
  ],
  lead:
    'We coordinate arrival times and return pickups around your flight and the road connections across Coastal Virginia.',
  sections: [
    {
      image: SCENES.transfer,
      title: 'Plan your ORF pickup',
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
      text: 'For a return trip to ORF, send your departure time and pickup address. We can plan the route around traffic and any intermediate stops.',
    },
    {
      image: SCENES.greeting,
      title: 'Arrival Protocol at Norfolk International',
      text:
        'Your suited chauffeur greets you inside the arrivals terminal at baggage claim holding a personalized nameboard, assists with your luggage, and escorts you directly to your vehicle stationed in the designated ground transportation area.',
    },
    {
      image: SCENES.suv,
      title: 'Connecting Virginia Beach & Maritime Commands',
      text:
        'We specialize in point-to-point and hourly service between Norfolk International, Naval Station Norfolk, Oceana NAS, Virginia Beach Oceanfront resorts, downtown Norfolk financial centers, Williamsburg, and Newport News shipyards.',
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
    { src: SCENES.dca, alt: 'Chauffeur and black sedan at an airport terminal' },
  ],
  faqs: [
    {
      q: 'Where does the chauffeur meet me at Norfolk International (ORF)?',
      a: 'We provide inside terminal greeting at baggage claim holding a personalized name sign. Curbside pickup outside the baggage claim doors is also available upon request via text message with your driver.',
    },
    {
      q: 'Do you provide black car service from ORF to Virginia Beach resorts?',
      a: 'Yes. Virginia Beach oceanfront hotels, private residences, and golf clubs are among our most requested destinations from Norfolk International. Typical drive time is approximately 25 to 35 minutes.',
    },
    {
      q: 'Can Skyline Worldwide accommodate base access for military or government facilities?',
      a: 'Yes. Our professional chauffeurs maintain proper commercial vetting and licensing, and we routinely handle transportation to Naval Station Norfolk, Little Creek, and regional defense contractor facilities.',
    },
    {
      q: 'What happens if my Norfolk flight arrives late?',
      a: 'We monitor your flight continuously through real-time radar data. Even if your flight is delayed hours or diverted, your chauffeur’s dispatch schedule updates automatically at zero added cost.',
    },
  ],
  related: [
    { label: 'Richmond International · RIC', href: '/airports/ric', eyebrow: 'Central Virginia' },
    { label: 'Reagan National · DCA', href: '/airports/dca', eyebrow: 'Capital Region' },
    { label: 'Washington Dulles · IAD', href: '/airports/iad', eyebrow: 'International Hub' },
    { label: 'All 6 Airport Hubs', href: '/airports', eyebrow: 'Directory' },
  ],
  ctaTitle: 'Plan your ORF\ntransfer.',
  ctaText: `Request a custom airport transfer quote or call dispatch at ${BUSINESS.phonePrimary} any time.`,
}

export default function ORFPage() {
  return <DetailPage data={data} />
}

