import type { Metadata } from 'next'
import { SkylineHomepage } from '@/components/skyline-homepage'

export const metadata: Metadata = {
  title: 'Chauffeur & Black Car Service in Washington DC | Skyline Worldwide Chauffeured Transportation',
  description:
    'Chauffeured black car, limousine and airport transfer service in Washington DC, Maryland and Virginia since 2000. DCA, IAD and BWI transfers, 24/7 dispatch.',
  alternates: { canonical: '/' },
}

export default function Page() {
  return <SkylineHomepage />
}
