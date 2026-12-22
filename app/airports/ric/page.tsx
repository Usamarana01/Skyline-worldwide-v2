import { ROUTE_IMAGES, SCENES } from '@/lib/scenes'
import type { Metadata } from 'next'
import { DetailPage, type DetailPageData } from '@/components/detail-page'
import { BUSINESS, img } from '@/lib/site'

export const metadata: Metadata = {
  title: 'RIC Airport Black Car Transfer Service — Richmond International | Skyline Worldwide',
  description:
    'Top-tier RIC Airport Black Car Transfer Service to and from Richmond International Airport (RIC), serving Central Virginia, the State Capitol, and intercity connections to Washington DC.',
  alternates: { canonical: '/airports/ric' },
  openGraph: {
    title: 'RIC Airport Black Car Transfer Service | Skyline Worldwide',
    description:
      'Premier RIC Airport Black Car Transfer Service in Richmond, Virginia. Professional chauffeurs, real-time flight tracking, and luxury sedans, SUVs, and 14-passenger vans.',
    images: [{ url: img(ROUTE_IMAGES['/airports/ric'], 1200) }],
  },
}

const data: DetailPageData = {
  eyebrow: 'Airport Transfer Service · RIC (Richmond · Central Virginia)',
  title: 'Richmond International\nchauffeur service.',
  intro:
    'Arrange a private ride between the airport, downtown Richmond and the State Capitol, or continue to Washington with the same chauffeur.',
  heroImage: ROUTE_IMAGES['/airports/ric'],
  breadcrumbs: [
    { label: 'Home', href: '/' },
    { label: 'Airports', href: '/airports' },
    { label: 'Richmond International · RIC' },
  ],
  stats: [
    { value: 'RIC', label: 'Richmond International' },
    { value: '24/7', label: 'Flight Tracking & Dispatch' },
    { value: 'Central VA', label: 'Capitol & Corporate Hubs' },
    { value: 'Custom', label: 'Trip quotes' },
  ],
  lead:
    'For a day of meetings in Richmond, include each stop and your return flight time in the quote request.',
  sections: [
    {
      image: SCENES.transfer,
      title: 'Plan your RIC pickup',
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
      text: 'For a return trip to RIC, send your departure time and pickup address. We can plan the route around traffic and any intermediate stops.',
    },
    {
      image: SCENES.greeting,
      title: 'Richmond Terminal & FBO Meet Services',
      text:
        'Your chauffeur meets you promptly inside the lower baggage claim terminal with an executive digital greeting sign or provides coordinated curbside pickup along the outer arrivals roadway. We also service Richmond Executive Aviation and private FBOs with tarmac-side coordination.',
    },
    {
      image: SCENES.washington,
      title: 'Intercity Route Between Richmond & Washington DC',
      text:
        'Skyline Worldwide frequently handles seamless, quiet intercity highway transfers between Richmond, Fredericksburg, Quantico, Northern Virginia, and Washington DC. Avoid Amtrak delays and crowded airports with door-to-door chauffeured privacy.',
    },
    {
      image: SCENES.quote,
      title: 'Corporate Billing & Transparent Quotes',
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
      q: 'Where will my chauffeur meet me at Richmond International (RIC)?',
      a: 'We offer inside meet-and-greet on the baggage-claim level holding a personalized name sign, or streamlined curbside pickup directly outside the terminal exit doors coordinated via real-time SMS.',
    },
    {
      q: 'Do you offer chauffeured car service from RIC to Washington DC?',
      a: 'Yes. We provide direct point-to-point transfers between Richmond and Washington DC, Reagan National (DCA), Dulles (IAD), and Baltimore (BWI).',
    },
    {
      q: 'How does Skyline Worldwide track incoming RIC flights?',
      a: 'Our dispatch team connects directly to live FAA and satellite flight tracking systems. Whether your commercial flight arrives early or encounters weather delays, your chauffeur is positioned when your flight lands.',
    },
    {
      q: 'What types of vehicles can I book at Richmond International?',
      a: 'Our fleet in the region includes Mercedes-Benz S-Class and Cadillac sedans, Cadillac Escalade and Chevy Suburban SUVs, 14-passenger vans, and luxury mini buses for group travel.',
    },
  ],
  related: [
    { label: 'Norfolk International · ORF', href: '/airports/orf', eyebrow: 'Coastal Virginia' },
    { label: 'Reagan National · DCA', href: '/airports/dca', eyebrow: 'Capital Region' },
    { label: 'Washington Dulles · IAD', href: '/airports/iad', eyebrow: 'International Hub' },
    { label: 'All 6 Airport Hubs', href: '/airports', eyebrow: 'Directory' },
  ],
  ctaTitle: 'Plan your RIC\ntransfer.',
  ctaText: `Request a custom airport transfer quote or call dispatch at ${BUSINESS.phonePrimary} any time.`,
}

export default function RICPage() {
  return <DetailPage data={data} />
}

