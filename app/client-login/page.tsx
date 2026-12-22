import type { Metadata } from 'next'
import { SkylinePage } from '@/components/skyline-pages'

export const metadata: Metadata = {
  title: 'Client Login — Book & Manage Reservations | Skyline Worldwide Chauffeured Transportation',
  description:
    'Sign in to the Skyline Worldwide Chauffeured Transportation client portal to book chauffeured rides and manage your reservations.',
  alternates: { canonical: '/client-login' },
}

export default function ClientLoginPage() { return <SkylinePage page="client-login" /> }
