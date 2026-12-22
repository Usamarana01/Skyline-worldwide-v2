import type { Metadata } from 'next'
import { SkylinePage } from '@/components/skyline-pages'

export const metadata: Metadata = {
  title: 'About Skyline Worldwide Chauffeured Transportation — Washington DC Since 2000',
  description:
    'Skyline Worldwide Chauffeured Transportation has provided chauffeured ground transportation in Washington DC, Maryland and Virginia since 2000, with professional chauffeurs and 24/7 dispatch.',
  alternates: { canonical: '/about' },
}

export default function AboutPage() { return <SkylinePage page="about" /> }
