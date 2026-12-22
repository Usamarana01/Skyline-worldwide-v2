import { ROUTE_IMAGES, SCENES } from '@/lib/scenes'
import type { Metadata } from 'next'
import { DetailPage, type DetailPageData } from '@/components/detail-page'
import { BUSINESS, img } from '@/lib/site'

export const metadata: Metadata = {
  title: 'BWI Airport Black Car Transfer Service & Chauffeured Transportation | Skyline Worldwide',
  description:
    'Top-tier BWI Airport Black Car Transfer Service to and from Baltimore-Washington International Airport (BWI). Professional chauffeurs, real-time flight tracking, and competitive pricing.',
  alternates: { canonical: '/airports/bwi' },
  openGraph: {
    title: 'BWI Airport Black Car Transfer Service | Skyline Worldwide',
    description:
      'Premier BWI Airport Black Car Transfer Service. Real-time flight tracking, 24/7 human dispatch, and luxury sedans, SUVs, and 14-passenger vans for Baltimore and Washington DC.',
    images: [{ url: img(ROUTE_IMAGES['/airports/bwi'], 1200) }],
  },
}

const data: DetailPageData = {
  eyebrow: 'Airport Transfer Service · BWI',
  title: 'BWI airport\nchauffeur service.',
  intro:
    'Meet your chauffeur at Baltimore/Washington International for a ride to the Inner Harbor, Bethesda or downtown Washington.',
  heroImage: ROUTE_IMAGES['/airports/bwi'],
  breadcrumbs: [
    { label: 'Home', href: '/' },
    { label: 'Airports', href: '/airports' },
    { label: 'Baltimore/Washington · BWI' },
  ],
  stats: [
    { value: 'BWI', label: 'International Airport' },
    { value: '24/7', label: 'Real-Time Flight Tracking' },
    { value: 'Custom', label: 'Trip quotes' },
    { value: 'USA', label: 'Affiliate network' },
  ],
  lead:
    'Tell us your airline and destination so we can confirm your meeting point and plan the drive along the Baltimore–Washington corridor.',
  sections: [
    {
      image: SCENES.transfer,
      title: 'Plan your BWI pickup',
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
      text: 'For a return trip to BWI, send your departure time and pickup address. We can plan the route around traffic and any intermediate stops.',
    },
    {
      image: SCENES.greeting,
      title: 'Meet-and-Greet in Baggage Claim',
      text:
        'Your suited chauffeur waits on the baggage-claim level of your concourse with an executive nameboard. BWI’s lower level keeps arrivals close together, so you are greeted immediately as you reach the carousels with luggage assistance directly to your staged vehicle.',
    },
    {
      image: SCENES.baltimore,
      title: 'Connecting Baltimore, Bethesda, Silver Spring & DC',
      text:
        'BWI sits in an ideal corridor connecting Baltimore, Bethesda, Silver Spring, Columbia, and downtown Washington DC. Dispatch plans optimal routes avoiding I-95 and BW Parkway bottlenecks so you arrive comfortably on time.',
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
      q: 'Where will my chauffeur meet me at BWI Airport?',
      a: 'Your chauffeur greets you inside the terminal at the baggage-claim level corresponding to your airline, holding a personalized greeting sign. If you prefer a quick curbside pickup, simply let us know at booking and text your chauffeur upon collecting your bags.',
    },
    {
      q: 'What happens if my BWI flight is delayed or arrives early?',
      a: 'Skyline Worldwide monitors all commercial and charter flights in real time. If your flight is delayed or arrives early, your chauffeur’s dispatch schedule automatically adjusts to your actual wheels-down time.',
    },
    {
      q: 'What vehicle options are available for BWI airport transfers?',
      a: 'Our diverse fleet includes executive sedans (Mercedes-Benz S580, Cadillac CT5), luxury SUVs (Cadillac Escalade, Chevy Suburban), 14-passenger vans, mini buses, and 56-passenger motor coaches.',
    },
    {
      q: 'Can you accommodate early morning or late night BWI flights?',
      a: 'Absolutely. Skyline Worldwide operates a 24/7 human dispatch desk and can handle red-eye arrivals and crack-of-dawn departures with guaranteed punctuality.',
    },
  ],
  related: [
    { label: 'Reagan National · DCA', href: '/airports/dca', eyebrow: 'Regional Hub' },
    { label: 'Washington Dulles · IAD', href: '/airports/iad', eyebrow: 'Regional Hub' },
    { label: 'Martin State Airport · MTN', href: '/airports/mtn', eyebrow: 'Private Aviation FBO' },
    { label: 'All 6 Airport Hubs', href: '/airports', eyebrow: 'Directory' },
  ],
  ctaTitle: 'Plan your BWI\ntransfer.',
  ctaText: `Request a custom airport transfer quote or call dispatch at ${BUSINESS.phonePrimary} any time.`,
}

export default function BWIPage() {
  return <DetailPage data={data} />
}
