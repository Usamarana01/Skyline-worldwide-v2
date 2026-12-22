import type { Metadata } from 'next'
import { FleetPageView } from '@/components/fleet-page-view'

export const metadata: Metadata = {
  title: 'Our Luxury Fleet — Sedans, SUVs, Limousines & vans | Skyline Worldwide',
  description:
    'Explore Skyline Worldwide sedans, SUVs, stretch limousines, passenger vans and charter motor coaches in Washington DC.',
  alternates: { canonical: '/fleet' },
}

export default function FleetPage() {
  return <FleetPageView />
}
