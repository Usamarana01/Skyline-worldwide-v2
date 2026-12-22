import { BUSINESS, SITE_URL } from '@/lib/site'

// schema.org LocalBusiness data so Google can match the site to Skyline's business
// listing (name, address, phone, hours, service area). Keep it in step with BUSINESS
// and with the Google Business Profile. Add profile URLs (Google, Yelp, Facebook…)
// to `sameAs` once they exist.
const AREAS_SERVED = [
  'Washington, DC',
  'Alexandria, VA',
  'Arlington, VA',
  'McLean, VA',
  'Reston, VA',
  'Springfield, VA',
  'Tysons, VA',
  'Baltimore, MD',
  'Bethesda, MD',
  'Chevy Chase, MD',
  'Rockville, MD',
  'Silver Spring, MD',
]

const schema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${SITE_URL}/#business`,
  name: BUSINESS.name,
  description:
    'Chauffeured black car, limousine, airport transfer and charter transportation in Washington DC, Maryland and Virginia since 2000.',
  url: SITE_URL,
  logo: `${SITE_URL}/apple-touch-icon.png`,
  image: `${SITE_URL}/heroes/capitol-fleet.webp`,
  telephone: '+1-202-964-2112',
  email: BUSINESS.email,
  foundingDate: String(BUSINESS.since),
  address: {
    '@type': 'PostalAddress',
    streetAddress: '7406 Alban Station Ct',
    addressLocality: 'Springfield',
    addressRegion: 'VA',
    postalCode: '22150',
    addressCountry: 'US',
  },
  areaServed: AREAS_SERVED.map((name) => ({ '@type': 'City', name })),
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens: '00:00',
    closes: '23:59',
  },
  contactPoint: [
    { '@type': 'ContactPoint', telephone: '+1-202-964-2112', contactType: 'reservations', areaServed: 'US' },
    { '@type': 'ContactPoint', telephone: '+1-866-787-3318', contactType: 'reservations', contactOption: 'TollFree', areaServed: 'US' },
  ],
}

export function LocalBusinessSchema() {
  return (
    <script
      type="application/ld+json"
      // JSON.stringify output is static and contains no user input; escape "<" so it can never close the tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
    />
  )
}
