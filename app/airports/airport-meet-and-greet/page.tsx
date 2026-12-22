import { ROUTE_IMAGES, SCENES } from '@/lib/scenes'
import type { Metadata } from 'next'
import { DetailPage, type DetailPageData } from '@/components/detail-page'
import { BUSINESS, img } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Airport Meet-and-Greet Car Service & Chauffeur | Skyline Worldwide',
  description:
    'How Skyline’s airport meet-and-greet works, step by step: 24/7 flight tracking, a chauffeur waiting in arrivals with a name board, luggage assistance and a quiet ride home.',
  alternates: { canonical: '/airports/airport-meet-and-greet' },
  openGraph: {
    title: 'Airport Meet-and-Greet Car Service & Chauffeur | Skyline Worldwide',
    description:
      'A step-by-step look at Skyline’s airport meet-and-greet — flight tracking, a chauffeur waiting in arrivals, luggage assistance and the drive to your door.',
    images: [{ url: img(ROUTE_IMAGES['/airports/airport-meet-and-greet'], 1200) }],
  },
}

const data: DetailPageData = {
  eyebrow: 'The arrival experience',
  title: 'Someone is\nalways waiting.',
  intro:
    'A meet-and-greet is the opposite of a curbside scramble: your chauffeur is inside the terminal, named board in hand, before you have collected a single bag. Here is exactly how the arrival unfolds.',
  heroImage: ROUTE_IMAGES['/airports/airport-meet-and-greet'],
  breadcrumbs: [
    { label: 'Home', href: '/' },
    { label: 'Airports', href: '/airports' },
    { label: 'Meet-and-greet' },
  ],
  stats: [
    { value: '24/7', label: 'flight tracking & dispatch' },
    { value: 'In arrivals', label: 'greeted, not texted' },
    { value: 'Custom', label: 'Trip quotes' },
    { value: 'Since 2000', label: 'perfecting the arrival' },
  ],
  sections: [
    {
      image: SCENES.flight,
      title: '01 · We track your flight',
      text: 'From the moment your aircraft pushes back at the origin, dispatch is watching it by flight number. Delays, early landings and gate changes all reach us first, so your pickup is timed to the real arrival — never the booking.',
    },
    {
      image: SCENES.dca,
      title: '02 · Your chauffeur parks and waits',
      text: 'Rather than circling the roadway, your chauffeur parks and walks inside to the arrivals or baggage-claim area, taking position before you reach it. Wait time is already included, so there is no meter running on a delay.',
    },
    {
      image: SCENES.greeting,
      title: '03 · Greeted by name',
      text: 'You are met with a name board and a professional greeting inside the terminal. No searching the curb, no phone tag, no wondering which lane — the chauffeur finds you and confirms your party.',
    },
    {
      image: SCENES.luggage,
      title: '04 · Luggage assistance',
      text: 'Your chauffeur helps gather the bags from the carousel and carries them out to the vehicle. Oversized cases or a group’s luggage are planned for in advance by matching you to the right class of vehicle.',
    },
    {
      image: SCENES.executive,
      title: '05 · Escorted to the vehicle',
      text: 'Together you walk to the car, staged close by. The chauffeur loads the luggage, opens the door and settles you into a clean, climate-set cabin — the transition from terminal to seat is seamless.',
    },
    {
      image: SCENES.point,
      title: '06 · The drive to your door',
      text: 'From there it is a quiet, direct ride to your destination along the best route for the time of day.',
    },
  ],
  gallery: [
    { src: SCENES.iad, alt: 'Chauffeur and black sedan at an airport terminal' },
    { src: SCENES.bwi, alt: 'Chauffeur with luggage beside a black SUV at the terminal' },
    { src: SCENES.greeting, alt: 'Chauffeur waiting in the terminal' },
  ],
  faqs: [
    {
      q: 'What is the difference between meet-and-greet and a curbside pickup?',
      a: 'With meet-and-greet your chauffeur parks and waits for you inside the terminal with a name board. A curbside pickup stages the car at the arrivals roadway and coordinates by text — faster for light travellers, but without the in-terminal escort.',
    },
    {
      q: 'Where will the chauffeur be standing?',
      a: 'Inside the arrivals or baggage-claim area for your flight, holding a sign with your name. The exact spot depends on the airport and terminal, and we confirm it with you before the day of travel.',
    },
    {
      q: 'What if my flight is delayed?',
      a: 'It is covered. We track the flight live by number and your chauffeur adjusts to the actual landing time. Wait time is included in the rate, so a delay never costs you extra.',
    },
    {
      q: 'Does meet-and-greet cost more?',
      a: 'Ask dispatch to include your preferred meeting point and any associated charges in the quote.',
    },
    {
      q: 'Which airports offer meet-and-greet?',
      a: `We provide it at every airport we serve — ${BUSINESS.airports.join(', ')} — with DCA, IAD and BWI being the busiest for our capital-region clients.`,
    },
    {
      q: 'How far in advance should I arrange it?',
      a: 'A few hours’ notice lets us confirm the chauffeur, vehicle and meeting point, though our 24/7 dispatch handles same-day and last-minute arrivals whenever possible.',
    },
  ],
  related: [
    { label: 'Reagan National · DCA', href: '/airports/dca', eyebrow: 'Airport' },
    { label: 'Washington Dulles · IAD', href: '/airports/iad', eyebrow: 'Airport' },
    { label: 'Baltimore · BWI', href: '/airports/bwi', eyebrow: 'Airport' },
  ],
  ctaTitle: 'Arrive to a name board,\nnot a scramble.',
  ctaText: `Request a custom airport transfer quote or call dispatch at ${BUSINESS.phonePrimary} any time.`,
}

export default function Page() {
  return <DetailPage data={data} />
}
