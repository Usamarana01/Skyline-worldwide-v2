// Options for the quote form (/quote). Trip types and the extra vehicles follow
// dispatch's own lists, reworded for customers.

export const TRIP_TYPES = [
  'From Airport',
  'To Airport',
  'Point-to-Point',
  'Hourly / As Directed',
  'Minibus Rental / Charter Motor Coach',
  'Mercedes Sprinter / Executive Van',
  'Round Trip',
  'Prom',
] as const

export const AIRPORT_TRIPS: readonly string[] = ['From Airport', 'To Airport']
export const HOURLY_TRIP = 'Hourly / As Directed'
export const SPRINTER_TRIP = 'Mercedes Sprinter / Executive Van'
export const BUS_TRIP = 'Minibus Rental / Charter Motor Coach'

/** Older ?trip= values that still open the form on a sensible trip type. */
export const TRIP_ALIASES: Record<string, string> = {
  airport: 'From Airport',
  hourly: HOURLY_TRIP,
  group: BUS_TRIP,
}

/**
 * Vehicles dispatch can arrange that are not in the fleet pages (lib/fleet.ts).
 * Fleet vehicles are listed from lib/fleet.ts, so nothing here repeats them.
 */
export const OTHER_VEHICLES: { name: string; passengers?: number | string }[] = [
  { name: 'Any SUV' },
  { name: 'Any limousine' },
  { name: 'Any bus' },
  { name: 'BMW 7 Series Luxury Sedan' },
  { name: 'Executive Van' },
  { name: 'Lincoln MKT Limousine (White)' },
  { name: 'White Hummer Limousine' },
  { name: 'Cadillac Escalade Limousine', passengers: 14 },
  { name: 'Cadillac Escalade Limousine', passengers: 20 },
  { name: 'Party Bus', passengers: 14 },
  { name: 'Limo Bus', passengers: 20 },
  { name: 'Party Bus', passengers: '18–24' },
  { name: 'Party Bus', passengers: 32 },
  { name: 'Party Bus', passengers: 40 },
  { name: 'Armored SUV' },
  { name: 'Cargo Van' },
  { name: 'Wheelchair Accessible Vehicle' },
]
