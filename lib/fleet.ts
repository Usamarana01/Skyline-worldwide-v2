export type Vehicle = {
  id: string
  categoryId: 'sedan' | 'suv' | 'limo' | 'sprinter'
  categoryLabel: string
  name: string
  image: string
  description: string
  detailHref: string
  /** Seats and bags as listed on the old site's DC fleet page. Left out where it gives none. */
  passengers?: number
  bags?: number
}

export function passengerLabel(car: Pick<Vehicle, 'passengers'>) {
  return car.passengers ? `${car.passengers} passengers` : 'Passengers · Ask dispatch'
}

export function bagLabel(car: Pick<Vehicle, 'bags'>) {
  return car.bags ? `${car.bags} bags` : 'Luggage · Ask dispatch'
}

export function capacityText(car: Pick<Vehicle, 'passengers' | 'bags'>) {
  if (car.passengers && car.bags) return `Seats up to ${car.passengers} passengers with room for ${car.bags} bags.`
  if (car.passengers) return `Seats up to ${car.passengers} passengers.`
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
    name: 'Flagship Sedan',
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
    name: 'Executive Sedan',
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
    name: 'Classic Sedan',
    image: '/fleet/continental.webp',
    description: 'For a private hotel pickup, dinner reservation or evening return.',
    detailHref: '/fleet/executive-sedan',
    passengers: 3,
    bags: 3,
  },

  // ------------------------------------------------------------------------
  // CATEGORY 02: LUXURY SUVS (4)
  // ------------------------------------------------------------------------
  {
    id: 'cadillac-xt6',
    categoryId: 'suv',
    categoryLabel: 'Luxury SUV',
    name: 'Crossover SUV',
    image: '/fleet/xt6.webp',
    description: 'For city trips with a mix of carry-ons and personal bags.',
    detailHref: '/fleet/luxury-suv',
  },
  {
    id: 'cadillac-escalade',
    categoryId: 'suv',
    categoryLabel: 'Luxury SUV',
    name: 'Luxury SUV',
    image: '/fleet/escalade.webp',
    description: 'For family airport arrivals. Tell us about strollers or child seats when requesting a quote.',
    detailHref: '/fleet/luxury-suv',
    passengers: 7,
    bags: 7,
  },
  {
    id: 'chevrolet-suburban',
    categoryId: 'suv',
    categoryLabel: 'Luxury SUV',
    name: 'Full-Size SUV',
    image: '/fleet/suburban.webp',
    description: 'For teams traveling with checked luggage between the terminal and hotel.',
    detailHref: '/fleet/luxury-suv',
    passengers: 7,
    bags: 7,
  },
  {
    id: 'gmc-yukon-denali',
    categoryId: 'suv',
    categoryLabel: 'Luxury SUV',
    name: 'Extended SUV',
    image: '/fleet/yukon.webp',
    description: 'For longer itineraries with bulky gear. Send dimensions so dispatch can check cargo space.',
    detailHref: '/fleet/luxury-suv',
    passengers: 7,
    bags: 7,
  },

  // ------------------------------------------------------------------------
  // CATEGORY 03: STRETCH LIMOUSINES (3)
  // ------------------------------------------------------------------------
  {
    id: 'cadillac-escalade-limo',
    categoryId: 'limo',
    categoryLabel: 'Stretch Limousine',
    name: 'Stretch SUV Limousine',
    image: '/fleet/escalade-stretch.webp',
    description: 'For wedding parties traveling from the ceremony to a reception or photo stop.',
    detailHref: '/fleet/stretch-limousine',
    passengers: 18,
  },
  {
    id: 'hummer-limo',
    categoryId: 'limo',
    categoryLabel: 'Stretch Limousine',
    name: 'Super-Stretch Limousine',
    image: '/fleet/hummer.webp',
    description: 'For celebrations with multiple pickups. Check venue access and turning space with dispatch.',
    detailHref: '/fleet/stretch-limousine',
    passengers: 18,
  },
  {
    id: 'lincoln-limo',
    categoryId: 'limo',
    categoryLabel: 'Stretch Limousine',
    name: 'Classic Stretch Limousine',
    image: '/fleet/lincoln.webp',
    description: 'For a formal arrival at a wedding, anniversary dinner or gala.',
    detailHref: '/fleet/stretch-limousine',
    passengers: 8,
    bags: 3,
  },

  // ------------------------------------------------------------------------
  // CATEGORY 04: SPRINTERS, COACHES & SHUTTLES (5)
  // ------------------------------------------------------------------------
  {
    id: 'mercedes-sprinter-van',
    categoryId: 'sprinter',
    categoryLabel: 'Passenger Van',
    name: 'Passenger Van',
    image: '/fleet/van.webp',
    description: 'For a team arriving on the same flight. Include arrival times and checked bags so dispatch can plan a shared pickup.',
    detailHref: '/fleet/executive-sprinter',
    passengers: 14,
    bags: 14,
  },
  {
    id: 'shuttle-bus',
    categoryId: 'sprinter',
    categoryLabel: 'Executive Shuttle',
    name: 'Executive Shuttle Bus',
    image: '/fleet/executive-shuttle-dc.webp',
    description: 'For recurring trips between hotels, conference venues and offices. Share peak boarding times and the desired interval between departures.',
    detailHref: '/fleet/shuttle-coach',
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
  },
  {
    id: 'charter-bus',
    categoryId: 'sprinter',
    categoryLabel: 'Charter Motor Coach',
    name: 'Grand Charter Bus',
    image: '/fleet/grand-charter-dc.webp',
    description: 'For a large group traveling to a convention or tournament. Include equipment sizes and the venue’s bus loading instructions.',
    detailHref: '/fleet/motor-coach',
    passengers: 56,
    bags: 56,
  },
  {
    id: 'executive-motor-coach',
    categoryId: 'sprinter',
    categoryLabel: 'Flagship Motor Coach',
    name: 'Executive Touring Motor Coach',
    image: '/fleet/coach.webp',
    description: 'For multi-day tours and intercity trips. Share overnight stops, daily departure times and any onboard amenities you need.',
    detailHref: '/fleet/motor-coach',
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
    faqs: [
      { q: 'How many passengers and bags can travel together?', a: 'Share your passenger count, number of bags and sizes of bulky items. Dispatch will check seating and luggage space with the operator before you book.' },
      { q: 'Can I request a specific vehicle?', a: 'Tell dispatch which features you need. Photos are illustrative and the model and equipment depend on operator availability.' },
      { q: 'What costs are separate from the base quote?', a: 'Tolls and applicable taxes are charged separately from the quoted base price. Ask dispatch about any other fees for your itinerary.' },
    ],
  }
}
