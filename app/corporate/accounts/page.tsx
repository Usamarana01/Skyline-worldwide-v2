import { ROUTE_IMAGES, SCENES } from '@/lib/scenes'
import type { Metadata } from 'next'
import { DetailPage, type DetailPageData } from '@/components/detail-page'
import { BUSINESS, img } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Corporate Accounts | Skyline Worldwide Chauffeured Transportation',
  description:
    'Open a corporate chauffeur account in Washington DC, Maryland and Virginia: authorized bookers, account billing and 24/7 dispatch.',
  alternates: { canonical: '/corporate/accounts' },
  openGraph: {
    title: 'Corporate Accounts | Skyline Worldwide Chauffeured Transportation',
    description:
      'Authorized bookers, account billing and 24/7 dispatch for organizations across the capital region.',
    images: [{ url: img(ROUTE_IMAGES['/corporate/accounts'], 1200) }],
  },
}

const data: DetailPageData = {
  eyebrow: 'Corporate accounts',
  title: 'One account,\nthe whole company moving.',
  intro:
    'A corporate account lets your team book chauffeured trips across the capital region and bill them to the company.',
  heroImage: ROUTE_IMAGES['/corporate/accounts'],
  breadcrumbs: [
    { label: 'Home', href: '/' },
    { label: 'Corporate', href: '/corporate' },
    { label: 'Accounts' },
  ],
  stats: [
    { value: 'Since 2000', label: 'Capital region' },
    { value: 'Account', label: 'Billing' },
    { value: '24/7', label: 'Dispatch' },
    { value: 'DC · MD · VA', label: 'Service area' },
  ],
  sections: [
    {
      image: SCENES.executive,
      title: 'Guided onboarding',
      text: 'We set up your account in one short conversation — travelers, approved bookers and billing terms — in one short conversation with dispatch.',
    },
    {
      image: SCENES.rear,
      title: 'Traveler preferences',
      text: 'Note what matters to each traveler — vehicle class, a quiet cabin, a child seat — when you book, and dispatch passes it to the chauffeur.',
    },
    {
      image: SCENES.privacy,
      title: 'Authorized bookers',
      text: 'Tell us who may book for your organization, so assistants can reserve trips for the travelers on your account.',
    },
    {
      image: SCENES.estimate,
      title: 'Account billing',
      text: 'Trips can be billed to your corporate account instead of a personal card. Ask dispatch about billing terms.',
    },
    {
      image: SCENES.dispatch,
      title: 'Human dispatch, 24/7',
      text: 'Your team reaches a real dispatcher at any hour for changes, exceptions and new travelers.',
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
      a: 'Yes. Tell us who may book for your organization, and each of them can reserve trips on the account.',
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
