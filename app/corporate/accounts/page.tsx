import { ROUTE_IMAGES, SCENES } from '@/lib/scenes'
import type { Metadata } from 'next'
import { DetailPage, type DetailPageData } from '@/components/detail-page'
import { BUSINESS, img } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Corporate Accounts & Traveler Profiles | Skyline Worldwide',
  description:
    'Open a corporate chauffeur account in Washington DC, Maryland and Virginia: saved traveler profiles, consolidated billing and a dedicated contact.',
  alternates: { canonical: '/corporate/accounts' },
  openGraph: {
    title: 'Corporate Accounts | Skyline Worldwide',
    description:
      'Saved traveler profiles, consolidated billing and a dedicated account contact for organizations across the capital region.',
    images: [{ url: img(ROUTE_IMAGES['/corporate/accounts'], 1200) }],
  },
}

const data: DetailPageData = {
  eyebrow: 'Corporate accounts',
  title: 'One account,\nthe whole company moving.',
  intro:
    'A single corporate account that holds your travelers, your preferences and your billing in one place — so booking takes seconds and reconciliation takes minutes.',
  heroImage: ROUTE_IMAGES['/corporate/accounts'],
  breadcrumbs: [
    { label: 'Home', href: '/' },
    { label: 'Corporate', href: '/corporate' },
    { label: 'Accounts' },
  ],
  stats: [
    { value: 'Since 2000', label: 'Capital region' },
    { value: '1', label: 'Monthly statement' },
    { value: '24/7', label: 'Dispatch' },
    { value: '1', label: 'Point of contact' },
  ],
  sections: [
    {
      image: SCENES.executive,
      title: 'Guided onboarding',
      text: 'We set up your account in one short conversation — travelers, approved bookers, billing terms and reporting needs — in one short conversation with dispatch.',
    },
    {
      image: SCENES.schedule,
      title: 'Traveler profiles',
      text: 'Each executive’s preferences, frequent addresses, vehicle choice and special instructions live on file. Every trip is prepared to their standard before a chauffeur is ever assigned.',
    },
    {
      image: SCENES.rear,
      title: 'Saved preferences',
      text: 'Temperature, route, newspaper, car seat, quiet cabin — whatever matters to a traveler is remembered, so the experience is identical whether they book or an assistant books for them.',
    },
    {
      image: SCENES.privacy,
      title: 'Authorized bookers',
      text: 'Tell us who may book for your organization, so assistants can reserve trips for the travelers on your account.',
    },
    {
      image: SCENES.estimate,
      title: 'One monthly statement',
      text: 'A drawer of loose receipts becomes a single clear invoice. Allocate by traveler, department or cost center.',
    },
    {
      image: SCENES.dispatch,
      title: 'A dedicated contact',
      text: 'You reach a named account contact who knows your travelers and your schedule — not a queue. Changes, exceptions and new travelers are handled by someone who already has context.',
    },
  ],
  gallery: [
    { src: SCENES.tysons, alt: 'Black Cadillac outside a glass office building' },
    { src: SCENES.roadshow, alt: 'Black sedan, SUV and passenger van near the Capitol' },
    { src: SCENES.sedan, alt: 'Black sedan on the highway' },
  ],
  faqs: [
    {
      q: 'How long does it take to open a corporate account?',
      a: 'Call dispatch with your travelers, approved bookers and billing details, and we will set the account up with you.',
    },
    {
      q: 'Can several assistants book under one account?',
      a: 'Yes. We authorize as many bookers as you need, each able to reserve against shared traveler profiles, while every trip rolls up to the same consolidated monthly statement.',
    },
    {
      q: 'What reporting can finance receive?',
      a: 'Statements can be broken out by traveler, department or cost center, with trip-level detail suitable for expense systems, internal allocation and audit.',
    },
  ],
  related: [
    { eyebrow: 'Corporate', label: 'Roadshows', href: '/corporate/roadshows' },
    { eyebrow: 'Service', label: 'Corporate transportation', href: '/services/corporate-transportation' },
    { eyebrow: 'Fleet', label: 'Executive sedan', href: '/fleet/executive-sedan' },
  ],
  ctaTitle: 'Give your team\na transportation desk.',
  ctaText: 'Tell us how your organization travels and we will build an account around it.',
}

export default function Page() {
  return <DetailPage data={data} />
}
