export type Vehicle = {
  id: string
  categoryId: 'sedan' | 'suv' | 'limo' | 'sprinter'
  categoryLabel: string
  name: string
  subtitle: string
  image: string
  passengers: number | string
  luggage: number | string
  highlights: string[]
  description: string
  detailHref: string
}

export const FLEET_VEHICLES: Vehicle[] = [
  // ------------------------------------------------------------------------
  // CATEGORY 01: EXECUTIVE SEDANS (3)
  // ------------------------------------------------------------------------
  {
    id: 'mercedes-s580',
    categoryId: 'sedan',
    categoryLabel: 'Executive Sedan',
    name: 'Mercedes-Benz S580',
    subtitle: 'Flagship Executive Sedan',
    image: '/fleet/s580.webp',
    passengers: 3,
    luggage: 3,
    highlights: ['Acoustic Privacy Glass', 'Heated & Reclining Rear Seats', 'On-Board Wi-Fi', 'Bottled Mineral Water'],
    description:
      'The undisputed global benchmark of chauffeured luxury. Features whisper-quiet cabin insulation, executive rear climate zones, and unmatched prestige for diplomatic missions and corporate travel.',
    detailHref: '/fleet/executive-sedan',
  },
  {
    id: 'cadillac-ct5',
    categoryId: 'sedan',
    categoryLabel: 'Executive Sedan',
    name: 'Cadillac CT5',
    subtitle: 'Modern American Luxury Sedan',
    image: '/fleet/ct5.webp',
    passengers: 3,
    luggage: 2,
    highlights: ['Supple Leather Seating', 'Bose Studio Audio', 'High-Speed USB-C Power', 'Quiet Cabin Protocol'],
    description:
      'Athletic refinement with sharp executive poise. Designed for agile point-to-point transfers across downtown Washington, Capitol Hill meetings, and airport connections.',
    detailHref: '/fleet/executive-sedan',
  },
  {
    id: 'lincoln-continental',
    categoryId: 'sedan',
    categoryLabel: 'Executive Sedan',
    name: 'Lincoln Continental',
    subtitle: 'Presidential Heritage Sedan',
    image: '/fleet/continental.webp',
    passengers: 3,
    luggage: 3,
    highlights: ['Expansive Rear Legroom', 'Bridge of Weir Leather', 'Dual-Zone Climate Control', 'Active Noise Damping'],
    description:
      'Timeless presidential elegance featuring exceptional rear cabin space. Built for relaxed travel, seamless airport transfers, and quiet composure between engagements.',
    detailHref: '/fleet/executive-sedan',
  },

  // ------------------------------------------------------------------------
  // CATEGORY 02: LUXURY SUVS (3)
  // ------------------------------------------------------------------------
  {
    id: 'cadillac-xt6',
    categoryId: 'suv',
    categoryLabel: 'Luxury SUV',
    name: 'Cadillac XT6',
    subtitle: 'By request',
    image: '/fleet/xt6.webp',
    passengers: 'Ask',
    luggage: 'Ask',
    highlights: ['By request'],
    description: 'Share your passenger count and luggage sizes. Dispatch will confirm availability and seating for your trip.',
    detailHref: '/fleet/luxury-suv',
  },
  {
    id: 'cadillac-escalade',
    categoryId: 'suv',
    categoryLabel: 'Luxury SUV',
    name: 'Cadillac Escalade ESV',
    subtitle: 'The Capital’s Flagship SUV',
    image: '/fleet/escalade.webp',
    passengers: 6,
    luggage: 6,
    highlights: ['Curved OLED Displays', 'AKG Studio Sound', 'Tri-Zone Climate Control', 'Power Retractable Steps'],
    description:
      'The definitive prestige vehicle of the capital region. Extended ESV wheelbase delivers commanding passenger room and generous luggage volume for executive teams and family delegations.',
    detailHref: '/fleet/luxury-suv',
  },
  {
    id: 'chevrolet-suburban',
    categoryId: 'suv',
    categoryLabel: 'Luxury SUV',
    name: 'Chevrolet Suburban Premier',
    subtitle: 'Executive Full-Size SUV',
    image: '/fleet/suburban.webp',
    passengers: 6,
    luggage: 6,
    highlights: ['Magnetic Ride Control', 'Generous 3rd Row Space', 'Rear Power Outlets', 'Deep Privacy Tint'],
    description:
      'Discreet, dependable executive transportation trusted by government institutions and corporate leaders. Combines maximum luggage utility with refined road manners.',
    detailHref: '/fleet/luxury-suv',
  },
  {
    id: 'gmc-yukon-denali',
    categoryId: 'suv',
    categoryLabel: 'Luxury SUV',
    name: 'GMC Yukon Denali XL',
    subtitle: 'First-Class Luxury SUV',
    image: '/fleet/yukon.webp',
    passengers: 6,
    luggage: 6,
    highlights: ['Galvano Chrome Accents', 'Executive Captain’s Chairs', 'Panoramic Vista Roof', 'Rear Seat Entertainment'],
    description:
      'First-class luxury appointments paired with robust performance. Delivers a composed, quiet cabin experience with generous cargo space for extended itineraries.',
    detailHref: '/fleet/luxury-suv',
  },

  // ------------------------------------------------------------------------
  // CATEGORY 03: STRETCH LIMOUSINES (3)
  // ------------------------------------------------------------------------
  {
    id: 'cadillac-escalade-limo',
    categoryId: 'limo',
    categoryLabel: 'Stretch Limousine',
    name: 'Cadillac Escalade Stretch Limousine',
    subtitle: 'Ultra-Luxury VIP Stretch SUV',
    image: '/fleet/escalade-stretch.webp',
    passengers: '14–18',
    luggage: 6,
    highlights: ['Starlight Fiber-Optic Ceiling', 'Dual Ice Wells & Crystal Glassware', 'Surround Sound Media', 'Chauffeur Privacy Partition'],
    description:
      'An extraordinary VIP statement for galas, red-carpet events, and high-profile milestone celebrations. Custom interior lounge styling with ambient starlight headliner.',
    detailHref: '/fleet/stretch-limousine',
  },
  {
    id: 'hummer-limo',
    categoryId: 'limo',
    categoryLabel: 'Stretch Limousine',
    name: 'Hummer H2 Super-Stretch Limousine',
    subtitle: 'Show-Stopping Milestone Limousine',
    image: '/fleet/hummer.webp',
    passengers: '16–20',
    luggage: 6,
    highlights: ['Color-Changing Neon Ambiance', 'VIP Rear Lounge Quarters', 'Subwoofer Audio System', 'Dual Champagne Chillers'],
    description:
      'Unmatched visual impact and room for the whole party. Tailored for landmark wedding celebrations, graduation galas, and festive evenings across the DC area.',
    detailHref: '/fleet/stretch-limousine',
  },
  {
    id: 'lincoln-limo',
    categoryId: 'limo',
    categoryLabel: 'Stretch Limousine',
    name: 'Lincoln MKT Stretch Limousine',
    subtitle: 'Classic Red-Carpet Limousine',
    image: '/fleet/lincoln.webp',
    passengers: '8–10',
    luggage: 4,
    highlights: ['Solid Privacy Partition', 'Champagne Flutes & Decanters', 'Subtle Mood Lighting', 'Premium Leather J-Seating'],
    description:
      'The quintessential silhouette of traditional chauffeured elegance. Understated exterior charm with an intimate, private cabin designed for weddings and black-tie evenings.',
    detailHref: '/fleet/stretch-limousine',
  },

  // ------------------------------------------------------------------------
  // CATEGORY 04: SPRINTERS, COACHES & SHUTTLES (7)
  // ------------------------------------------------------------------------
  {
    id: 'mercedes-sprinter-van',
    categoryId: 'sprinter',
    categoryLabel: 'Passenger Van',
    name: '14-Passenger Van',
    subtitle: 'Corporate Group Van',
    image: '/fleet/van.webp',
    passengers: 14,
    luggage: 14,
    highlights: ['High-Roof Stand-Up Cabin', 'Forward-Facing Reclining Seats', 'Dedicated Rear Luggage Bay', 'Individual USB Outlets'],
    description:
      'Stand-up walk-in headroom engineered for corporate roadshows, team airport movements, and conference batching. Clean presentation and ample luggage hold.',
    detailHref: '/fleet/executive-sprinter',
  },
  {
    id: 'shuttle-bus',
    categoryId: 'sprinter',
    categoryLabel: 'Executive Shuttle',
    name: 'Executive Shuttle Bus',
    subtitle: 'Punctual Event & Airport Shuttle',
    image: '/heroes/shuttle.webp',
    passengers: 28,
    luggage: 24,
    highlights: ['Dedicated Rear Luggage Compartment', 'Overhead Climate Vents', 'Low-Step Entryway', 'PA Audio System'],
    description:
      'Punctual, comfortable group transport for convention loop shuttles, wedding guest transfers, and corporate campus connectors.',
    detailHref: '/fleet/shuttle-coach',
  },
  {
    id: 'minibus',
    categoryId: 'sprinter',
    categoryLabel: 'Executive Mini Bus',
    name: 'Luxury Mini Bus',
    subtitle: 'Agile Group Charter',
    image: '/fleet/minibus.webp',
    passengers: 24,
    luggage: 20,
    highlights: ['Panoramic Tinted Windows', 'Overhead Parcel Racks', 'Wide Access Aisle', 'Plush Ergonomic Seating'],
    description:
      'Balanced group transit navigating urban capital boulevards with ease while providing generous legroom and luggage hold for mid-sized groups.',
    detailHref: '/fleet/shuttle-coach',
  },
  {
    id: 'charter-bus',
    categoryId: 'sprinter',
    categoryLabel: 'Charter Motor Coach',
    name: 'Grand Charter Bus',
    subtitle: 'Long-Range Group Charter',
    image: '/fleet/charter.webp',
    passengers: 50,
    luggage: 45,
    highlights: ['Pass-Through Luggage Bays', 'Reclining Seats with Footrests', 'On-Board Restroom Facility', 'Overhead Video Monitors'],
    description:
      'Heavy-duty long-distance luxury group transit. Equipped for intercity delegation travel, university athletic charters, and major conference movements.',
    detailHref: '/fleet/motor-coach',
  },
  {
    id: 'executive-motor-coach',
    categoryId: 'sprinter',
    categoryLabel: 'Flagship Motor Coach',
    name: 'Executive Motor Coach',
    subtitle: '56-Passenger Flagship Coach',
    image: '/fleet/coach.webp',
    passengers: 56,
    luggage: 56,
    highlights: ['Lavatory On-Board', 'Expansive Underbelly Cargo Holds', 'Individual Climate & Reading Lights', 'Complete AV Presentation System'],
    description:
      'The pinnacle of group charter movement. Flagship touring coach aesthetics, colossal luggage capacity, clean onboard restroom, and supreme highway smoothness.',
    detailHref: '/fleet/motor-coach',
  },
]
