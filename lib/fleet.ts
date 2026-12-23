export type Vehicle = {
  id: string
  categoryId: 'sedan' | 'suv' | 'limo' | 'sprinter'
  categoryLabel: string
  name: string
  image: string
  description: string
  detailHref: string
  /** Seats and bags as confirmed by Skyline (Dec 2026). A range is written as text, e.g. '28–39'. */
  passengers?: number | string
  /** Left out where Skyline asked not to show a bag count. */
  bags?: number | string
  /** Cleaned-up photos of this vehicle's own interior, shown in the gallery on its detail page. */
  interiors?: string[]
}

export function passengerLabel(car: Pick<Vehicle, 'passengers'>) {
  return car.passengers ? `${car.passengers} passengers` : null
}

export function bagLabel(car: Pick<Vehicle, 'bags'>) {
  return car.bags ? `${car.bags} bags` : null
}

export function capacityText(car: Pick<Vehicle, 'passengers' | 'bags'>) {
  if (car.passengers && car.bags) return `Seats ${typeof car.passengers === 'number' ? 'up to ' : ''}${car.passengers} passengers with room for ${car.bags} bags.`
  if (car.passengers) return `Seats ${typeof car.passengers === 'number' ? 'up to ' : ''}${car.passengers} passengers.`
  return ''
}

export const FLEET_VEHICLES: Vehicle[] = [
  // ------------------------------------------------------------------------
  // CATEGORY 01: EXECUTIVE SEDANS (3)
  // ------------------------------------------------------------------------
  {
    id: 'mercedes-s580',
    categoryId: 'sedan',
    categoryLabel: 'Executive Sedan',
    name: 'Mercedes S580',
    image: '/fleet/s580.webp',
    description: 'For visiting executives traveling between the airport, hotel and a formal engagement.',
    detailHref: '/fleet/executive-sedan',
    passengers: 3,
    bags: 3,
  },
  {
    id: 'cadillac-ct5',
    categoryId: 'sedan',
    categoryLabel: 'Executive Sedan',
    name: 'Cadillac CT5 Sedan',
    image: '/fleet/ct5.webp',
    description: 'For a direct transfer to a meeting or a series of downtown appointments.',
    detailHref: '/fleet/executive-sedan',
    passengers: 3,
    bags: 3,
  },
  {
    id: 'lincoln-continental',
    categoryId: 'sedan',
    categoryLabel: 'Executive Sedan',
    name: 'Lincoln Continental',
    image: '/fleet/continental.webp',
    description: 'For a private hotel pickup, dinner reservation or evening return.',
    detailHref: '/fleet/executive-sedan',
    passengers: 3,
    bags: 3,
  },

  // ------------------------------------------------------------------------
  // CATEGORY 02: LUXURY SUVS (3)
  // ------------------------------------------------------------------------
  {
    id: 'cadillac-escalade',
    categoryId: 'suv',
    categoryLabel: 'Luxury SUV',
    name: 'Cadillac Escalade',
    image: '/fleet/escalade.webp',
    description: 'For family airport arrivals. Tell us about strollers or child seats when requesting a quote.',
    detailHref: '/fleet/luxury-suv',
    passengers: 6,
    bags: 6,
  },
  {
    id: 'chevrolet-suburban',
    categoryId: 'suv',
    categoryLabel: 'Luxury SUV',
    name: 'Chevrolet Suburban',
    image: '/fleet/suburban.webp',
    description: 'For teams traveling with checked luggage between the terminal and hotel.',
    detailHref: '/fleet/luxury-suv',
    passengers: 6,
    bags: 6,
  },
  {
    id: 'gmc-yukon-denali',
    categoryId: 'suv',
    categoryLabel: 'Luxury SUV',
    name: 'GMC Yukon',
    image: '/fleet/yukon.webp',
    description: 'For longer itineraries with bulky gear. Send dimensions so dispatch can check cargo space.',
    detailHref: '/fleet/luxury-suv',
    passengers: 6,
    bags: 6,
  },

  // ------------------------------------------------------------------------
  // CATEGORY 03: STRETCH LIMOUSINES (3)
  // ------------------------------------------------------------------------
  {
    id: 'cadillac-escalade-limo',
    categoryId: 'limo',
    categoryLabel: 'Stretch Limousine',
    name: 'Cadillac Escalade Limousine',
    image: '/fleet/escalade-stretch.webp',
    description: 'For wedding parties traveling from the ceremony to a reception or photo stop.',
    detailHref: '/fleet/stretch-limousine',
    passengers: 18,
    interiors: ['/fleet/interiors/escalade-limo-1.webp', '/fleet/interiors/escalade-limo-2.webp'],
  },
  {
    id: 'hummer-limo',
    categoryId: 'limo',
    categoryLabel: 'Stretch Limousine',
    name: 'Hummer Limousine',
    image: '/fleet/hummer.webp',
    description: 'For celebrations with multiple pickups. Check venue access and turning space with dispatch.',
    detailHref: '/fleet/stretch-limousine',
    passengers: 18,
    interiors: ['/fleet/interiors/hummer-limo-1.webp', '/fleet/interiors/hummer-limo-2.webp', '/fleet/interiors/hummer-limo-3.webp'],
  },
  {
    id: 'lincoln-limo',
    categoryId: 'limo',
    categoryLabel: 'Stretch Limousine',
    name: 'Lincoln MKT Limousine',
    image: '/fleet/lincoln.webp',
    description: 'For a formal arrival at a wedding, anniversary dinner or gala.',
    detailHref: '/fleet/stretch-limousine',
    passengers: 8,
    bags: 3,
    interiors: ['/fleet/interiors/lincoln-mkt-1.webp', '/fleet/interiors/lincoln-mkt-2.webp'],
  },

  // ------------------------------------------------------------------------
  // CATEGORY 04: SPRINTERS, COACHES & SHUTTLES (6)
  // ------------------------------------------------------------------------
  {
    id: 'mercedes-sprinter-van',
    categoryId: 'sprinter',
    categoryLabel: 'Executive Sprinter',
    name: 'Sprinter Van',
    image: '/fleet/van.webp',
    description: 'For a team arriving on the same flight. Include arrival times and checked bags so dispatch can plan a shared pickup.',
    detailHref: '/fleet/executive-sprinter',
    passengers: 14,
    bags: 14,
    interiors: ['/fleet/interiors/sprinter-van-2.webp', '/fleet/interiors/sprinter-van-1.webp'],
  },
  {
    id: 'sprinter-limousine',
    categoryId: 'sprinter',
    categoryLabel: 'Sprinter Limousine',
    name: 'Sprinter Limousine',
    image: '/fleet/sprinter-limo.webp',
    description: 'For a group night out, wedding party or celebration that wants limousine seating, custom lighting and a TV with surround sound in one van.',
    detailHref: '/fleet/executive-sprinter',
    passengers: 14,
    interiors: ['/fleet/interiors/sprinter-limo-1.webp', '/fleet/interiors/sprinter-limo-2.webp'],
  },
  {
    id: 'shuttle-bus',
    categoryId: 'sprinter',
    categoryLabel: 'Executive Shuttle',
    name: 'Executive Shuttle Bus',
    image: '/fleet/executive-shuttle-dc.webp',
    description: 'For recurring trips between hotels, conference venues and offices. Share peak boarding times and the desired interval between departures.',
    detailHref: '/fleet/shuttle-coach',
    passengers: '28–39',
    bags: '28–39',
    interiors: ['/fleet/interiors/shuttle-bus-1.webp', '/fleet/interiors/shuttle-bus-2.webp'],
  },
  {
    id: 'minibus',
    categoryId: 'sprinter',
    categoryLabel: 'Executive Mini Bus',
    name: 'Luxury Mini Bus',
    image: '/fleet/shuttle.webp',
    description: 'For wedding guests or a team heading to a single venue. Send the pickup list and any restrictions at the entrance.',
    detailHref: '/fleet/shuttle-coach',
    passengers: 24,
    bags: 24,
    interiors: ['/fleet/interiors/minibus-1.webp'],
  },
  {
    id: 'party-bus',
    categoryId: 'sprinter',
    categoryLabel: 'Party Bus',
    name: 'Party Bus',
    image: '/fleet/party-bus.webp',
    description: 'For birthdays, proms, bachelor and bachelorette parties and nights out, with wraparound lounge seating and party lighting.',
    detailHref: '/fleet/shuttle-coach',
    passengers: 36,
    interiors: ['/fleet/interiors/party-bus-1.webp', '/fleet/interiors/party-bus-2.webp'],
  },
  {
    id: 'charter-bus',
    categoryId: 'sprinter',
    categoryLabel: 'Charter Motor Coach',
    name: 'Grand Charter Bus',
    image: '/fleet/grand-charter-dc.webp',
    description: 'For a large group traveling to a convention or tournament. Include equipment sizes and the venue’s bus loading instructions.',
    detailHref: '/fleet/motor-coach',
    passengers: 55,
    bags: 55,
    interiors: ['/fleet/interiors/charter-bus-1.webp', '/fleet/interiors/charter-bus-2.webp'],
  },
]

export function fleetDetails(route: string) {
  return {
    sections: FLEET_VEHICLES.filter(car => car.detailHref === route).map(car => ({
      id: car.id,
      title: car.name,
      image: car.image,
      text: [car.description, capacityText(car)].filter(Boolean).join(' '),
    })),
    gallery: FLEET_VEHICLES.filter(car => car.detailHref === route).flatMap(car =>
      (car.interiors ?? []).map((src, i) => ({ src, alt: `${car.name} interior, photo ${i + 1}`, caption: car.name })),
    ),
    galleryHeading: { eyebrow: 'Inside the vehicles', title: 'Step inside', em: 'before you book.' },
    faqs: [
      { q: 'How many passengers and bags can travel together?', a: 'Share your passenger count, number of bags and sizes of bulky items. Dispatch will check seating and luggage space with the operator before you book.' },
      { q: 'Can I request a specific vehicle?', a: 'Tell dispatch which features you need. Photos are illustrative and the model and equipment depend on operator availability.' },
      { q: 'What costs are separate from the base quote?', a: 'Tolls and applicable taxes are charged separately from the quoted base price. Ask dispatch about any other fees for your itinerary.' },
    ],
  }
}
