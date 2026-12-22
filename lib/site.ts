// Central business facts + curated image library for Skyline Worldwide Chauffeured Transportation.
// Sourced from skylineworldwidetrans.com. Keep this the single source of truth so every
// page shares the same phone numbers, service areas and imagery.

// The production domain. Used for canonical URLs, the sitemap and structured data.
export const SITE_URL = 'https://skylineworldwidetrans.com'

const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '17035016008'

export const BUSINESS = {
  name: 'Skyline Worldwide Chauffeured Transportation',
  since: 2000,
  tagline: 'Competitive rates · Professional drivers · 24/7',
  phonePrimary: '(866) 787-3318',
  phonePrimaryHref: 'tel:+18667873318',
  whatsappHref: /^[1-9]\d{7,14}$/.test(whatsapp) ? `https://wa.me/${whatsapp}` : null,
  phoneLocal: '(202) 964-2112',
  phoneLocalHref: 'tel:+12029642112',
  email: 'contact@skylineworldwidetrans.com',
  emailHref: 'mailto:contact@skylineworldwidetrans.com',
  address: '7406 Alban Station Ct, Springfield, VA 22150',
  addressLines: ['7406 Alban Station Ct', 'Springfield, VA 22150'],
  airports: ['DCA', 'IAD', 'BWI', 'RIC', 'ORF', 'MTN'],
} as const

// Topics offered on the Contact page form.
export const CONTACT_TOPICS: string[] = ['General question', 'Existing reservation', 'Corporate account', 'Feedback', 'Something else']

export const PRIMARY_NAV = [
  {
    label: 'Services',
    href: '/services',
    children: [
      ['Airport transfers', '/services/airport-transfers'],
      ['Corporate travel', '/services/corporate-transportation'],
      ['Events & roadshows', '/services/events-roadshows'],
      ['Groups & charter', '/services/group-transportation'],
      ['Hourly charter', '/services/hourly-charter'],
      ['Point to point', '/services/point-to-point'],
      ['Wedding service', '/services/weddings'],
    ],
  },
  {
    label: 'Fleet',
    href: '/fleet',
    children: [
      ['Executive sedan', '/fleet/executive-sedan'],
      ['Luxury SUV', '/fleet/luxury-suv'],
      ['Stretch limousine', '/fleet/stretch-limousine'],
      ['Executive Sprinter', '/fleet/executive-sprinter'],
      ['Shuttles & minibuses', '/fleet/shuttle-coach'],
      ['Motor coaches', '/fleet/motor-coach'],
    ],
  },
  {
    label: 'Airports',
    href: '/airports',
    children: [
      ['DCA · Reagan National', '/airports/dca'],
      ['IAD · Dulles', '/airports/iad'],
      ['BWI · Baltimore', '/airports/bwi'],
      ['RIC · Richmond', '/airports/ric'],
      ['ORF · Norfolk', '/airports/orf'],
      ['MTN · Martin State', '/airports/mtn'],
      ['Meet and greet', '/airports/airport-meet-and-greet'],
    ],
  },
  {
    label: 'Locations',
    href: '/locations',
    children: [
      ['Washington, DC', '/locations/washington-dc'],
      ['Alexandria', '/locations/alexandria-va'],
      ['Arlington', '/locations/arlington-va'],
      ['McLean', '/locations/mclean-va'],
      ['Reston', '/locations/reston-va'],
      ['Springfield', '/locations/springfield-va'],
      ['Tysons', '/locations/tysons-va'],
      ['Baltimore', '/locations/baltimore-md'],
      ['Bethesda', '/locations/bethesda-md'],
      ['Chevy Chase', '/locations/chevy-chase-md'],
      ['Rockville', '/locations/rockville-md'],
      ['Silver Spring', '/locations/silver-spring-md'],
    ],
  },
  {
    label: 'Corporate',
    href: '/corporate',
    children: [
      ['Corporate accounts', '/corporate/accounts'],
      ['Government', '/corporate/government'],
      ['Meetings & events', '/corporate/meeting-events'],
      ['Investor roadshows', '/corporate/roadshows'],
    ],
  },
  {
    label: 'Events',
    href: '/events',
    children: [
      ['Weddings', '/events/weddings'],
      ['Conferences', '/events/conferences'],
      ['Galas', '/events/galas'],
      ['Private events', '/events/private-events'],
    ],
  },
  {
    label: 'About',
    href: '/about',
    children: [
      ['Contact dispatch', '/contact'],
      ['Client access', '/client-login'],
      ['Blog', '/blog'],
      ['Privacy', '/privacy'],
      ['Terms', '/terms'],
    ],
  },
] as const

// Resolve an image reference to a URL. Local paths ("/images/..") and absolute
// URLs are returned as-is; a bare Unsplash id is expanded. `w` applies to Unsplash only.
export const img = (ref: string, w = 1800) =>
  ref.startsWith('/') || ref.startsWith('http')
    ? ref
    : `https://images.unsplash.com/${ref}?auto=format&fit=crop&w=${w}&q=85`

// Skyline's online booking portal (LimoAnywhere), the same one the old site
// linked to. Accounts, logins and new reservations all live there.
const PORTAL_BASE = 'https://book.mylimobiz.com/v4/skylineworldwide'

export const PORTAL = {
  newReservation: PORTAL_BASE,
  login: `${PORTAL_BASE}/Account/LoginNow`,
  createAccount: `${PORTAL_BASE}/Account/Registration`,
} as const
