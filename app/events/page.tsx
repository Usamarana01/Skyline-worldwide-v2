import { SkylinePage } from '@/components/skyline-pages'

export const metadata = {
  title: 'Events & Weddings | Skyline Worldwide Chauffeured Transportation',
  description: 'Plan black car, shuttle and charter transportation for weddings, conferences, galas and private events.',
  alternates: { canonical: '/events' },
}

export default function EventsPage() {
  return <SkylinePage page="events" />
}
