import { ROUTE_IMAGES, SCENES } from '@/lib/scenes'
import type { Metadata } from 'next'
import { DetailPage, type DetailPageData } from '@/components/detail-page'
import { BUSINESS, img } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Point-to-Point Chauffeur & Black Car Service | Skyline Worldwide Chauffeured Transportation',
  description:
    'One-way and return chauffeured journeys across Washington DC, Maryland and Northern Virginia. Custom quotes, the right vehicle for the trip and 24/7 dispatch since 2000.',
  alternates: { canonical: '/services/point-to-point' },
  openGraph: {
    title: 'Point-to-Point | Skyline Worldwide Chauffeured Transportation',
    description:
      'One-way and return chauffeured journeys across Washington DC, Maryland and Northern Virginia. Custom quotes, the right vehicle for the trip and 24/7 dispatch since 2000.',
    images: [{ url: img(ROUTE_IMAGES['/services/point-to-point'], 1200) }],
  },
}

const data: DetailPageData = {
  eyebrow: 'Point-to-point',
  title: 'One address\nto the next.',
  intro:
    'A single, direct journey done properly — the right vehicle, a professional chauffeur and a clear rate agreed before you ride, anywhere across the capital region.',
  heroImage: ROUTE_IMAGES['/services/point-to-point'],
  breadcrumbs: [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'Point-to-point' },
  ],
  stats: [
    { value: 'Custom', label: 'Trip quotes' },
    { value: '24/7', label: 'Dispatch' },
    { value: 'DC · MD · VA', label: 'Core service area' },
    { value: 'Since 2000', label: 'On these roads' },
  ],
  sections: [
    {
      image: SCENES.point,
      title: 'One-way or return',
      text: 'Book a single run to a dinner or a meeting, or arrange the return the moment you are ready to leave. Either way the pricing and the plan stay simple.',
    },
    {
      image: SCENES.roadshow,
      title: 'The right vehicle',
      text: 'Tell us the passenger count and the luggage and we recommend the class — a discreet executive sedan for one or two, a luxury SUV when there is more to carry.',
    },
    {
      image: SCENES.washington,
      title: 'Local road knowledge',
      text: 'Our chauffeurs know the capital’s rhythm: which bridge to take at rush hour, where the venue entrance really is and how long Beltway traffic will actually cost you.',
    },
    {
      image: SCENES.quote,
      title: 'A fare you can trust',
      text: 'Share your pickup time, destination and passenger count for a custom quote. Tolls and applicable taxes are additional to the base price.',
    },
    {
      image: SCENES.schedule,
      title: 'A simple reservation',
      text: 'Give us the two addresses, the time and the passenger count. Dispatch confirms with a real person and sends your chauffeur and vehicle details ahead of pickup.',
    },
    {
      image: SCENES.sedan,
      title: 'Beyond the region',
      text: 'Need to reach a city outside DC, Maryland or Virginia? Our affiliate network can arrange point-to-point service in other US cities.',
    },
  ],
  gallery: [
    { src: SCENES.sedan, alt: 'Black sedan on the highway' },
    { src: SCENES.tysons, alt: 'Black Cadillac outside a glass office building' },
    { src: SCENES.alexandria, alt: 'Black sedan on a tree-lined brick street' },
  ],
  faqs: [
    {
      q: 'How is point-to-point priced?',
      a: 'We price the route and vehicle class for your itinerary. Tolls and applicable taxes are additional.',
    },
    {
      q: 'Can I add a stop along the way?',
      a: 'Yes. Tell us about any intermediate stop when you book and we will factor it into the plan and the rate. For several stops, hourly charter is often the better fit.',
    },
    {
      q: 'Which vehicle should I choose?',
      a: 'For trips with light luggage an executive sedan is ideal; add passengers or bags and we will suggest a luxury SUV. Share the details and we recommend the class.',
    },
    {
      q: 'How far in advance should I book?',
      a: 'Reserving a day ahead gives dispatch the best chance of matching your preferred vehicle, and our 24/7 dispatch handles same-day and last-minute point-to-point requests whenever a car is available.',
    },
    {
      q: 'Do you cover trips outside Washington?',
      a: 'Our core coverage is DC, Maryland and Northern Virginia, and for journeys beyond the region our affiliate network can arrange service in other US cities.',
    },
  ],
  related: [
    { eyebrow: 'Service', label: 'Airport transfers', href: '/services/airport-transfers' },
    { eyebrow: 'Service', label: 'Hourly charter', href: '/services/hourly-charter' },
    { eyebrow: 'Fleet', label: 'Executive sedan', href: '/fleet/executive-sedan' },
  ],
  ctaTitle: 'Two addresses,\none easy ride.',
  ctaText: 'Send us the pickup, the destination and the time — we will take care of the rest.',
}

export default function Page() {
  return <DetailPage data={data} />
}
