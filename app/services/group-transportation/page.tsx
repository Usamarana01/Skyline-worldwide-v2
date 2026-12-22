import { ROUTE_IMAGES, SCENES } from '@/lib/scenes'
import type { Metadata } from 'next'
import { DetailPage, type DetailPageData } from '@/components/detail-page'
import { BUSINESS, img } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Group Transportation Chauffeur & Black Car Service | Skyline Worldwide',
  description:
    'Group transportation across Washington DC, Maryland and Virginia — vans, shuttles and motor coaches with a dedicated group coordinator and 24/7 dispatch since 2000.',
  alternates: { canonical: '/services/group-transportation' },
  openGraph: {
    title: 'Group Transportation | Skyline Worldwide',
    description:
      'Group transportation across Washington DC, Maryland and Virginia — vans, shuttles and motor coaches with a dedicated group coordinator and 24/7 dispatch since 2000.',
    images: [{ url: img(ROUTE_IMAGES['/services/group-transportation'], 1200) }],
  },
}

const data: DetailPageData = {
  eyebrow: 'Group transportation',
  title: 'Move the whole party\ntogether.',
  intro:
    'From a van to a full motor coach, we keep teams, delegations and guests moving as one — comfortably, on time and with a coordinator in charge.',
  heroImage: ROUTE_IMAGES['/services/group-transportation'],
  breadcrumbs: [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'Group transportation' },
  ],
  stats: [
    { value: 'Custom', label: 'Group size' },
    { value: '1', label: 'Group coordinator' },
    { value: '24/7', label: 'Dispatch' },
    { value: 'Since 2000', label: 'Moving groups' },
  ],
  sections: [
    {
      image: SCENES.van,
      title: 'Passenger vans',
      text: 'Shared airport transfers for teams travelling together between the office and the airport.',
    },
    {
      image: SCENES.motorcoach,
      title: 'Charter motor coaches',
      text: 'For a conference or an intercity charter, send the departure schedule, venue access instructions and equipment list.',
    },
    {
      image: SCENES.cabin,
      title: 'Capacity, matched',
      text: 'Give us the headcount and we size the vehicle — or the mix of vehicles — based on your schedule and luggage needs.',
    },
    {
      image: SCENES.luggage,
      title: 'Luggage and gear',
      text: 'Bags, conference materials, trade-show displays or extra luggage are planned for in advance, based on the storage available in the assigned vehicle.',
    },
    {
      image: SCENES.dispatch,
      title: 'A dedicated group coordinator',
      text: 'One coordinator builds the plan, manages pickups and keeps every vehicle in sequence, so your group leader makes a single call rather than chasing drivers.',
    },
    {
      image: SCENES.shuttle,
      title: 'Shuttle loops and transfers',
      text: 'For hotel-to-venue shuttles, share the busiest departure times so dispatch can plan the frequency of each loop.',
    },
  ],
  gallery: [
    { src: SCENES.conference, alt: 'Black shuttle bus outside a convention center' },
    { src: SCENES.springfield, alt: 'Black passenger van on the highway' },
    { src: SCENES.motorcoach, alt: 'Full-size coach outside a convention center' },
  ],
  groupReviews: true,
  faqs: [
    {
      q: 'How large a group can you move?',
      a: 'From small teams in a van up to full motor coaches, and larger still by combining vehicles. Share your headcount and we will size the fleet to it.',
    },
    {
      q: 'Is there room for everyone’s luggage?',
      a: 'Share your passenger count, number of bags and sizes of bulky items. Dispatch will check seating and luggage space with the operator before you book.',
    },
    {
      q: 'Can you run a shuttle loop between a hotel and a venue?',
      a: 'We do this often for conferences and weddings — a scheduled loop keeps guests flowing between hotel and venue so no one has to drive, park or wait long for the next run.',
    },
    {
      q: 'Can groups travel outside the Washington region?',
      a: 'Yes. For group travel beyond DC, Maryland and Virginia, our vetted affiliate network provides coaches and shuttles to the same standard across more than 500 cities.',
    },
  ],
  related: [
    { eyebrow: 'Service', label: 'Events & roadshows', href: '/services/events-roadshows' },
    { eyebrow: 'Service', label: 'Weddings', href: '/services/weddings' },
    { eyebrow: 'Fleet', label: 'Passenger Van', href: '/fleet/executive-sprinter' },
  ],
  ctaTitle: 'One group,\none plan, on time.',
  ctaText: 'Tell us your headcount, dates and route and we will match the right vehicles and a coordinator.',
}

export default function Page() {
  return <DetailPage data={data} />
}
