// Vehicle preference options for the quote form, in dispatch's order and wording.
// `fleet` lists the fleet ids (lib/fleet.ts) that preselect the option from /quote?vehicle=…
export type QuoteVehicle = { label: string; fleet?: string[] }

export const NO_PREFERENCE = 'No preference'

export const QUOTE_VEHICLES: QuoteVehicle[] = [
  { label: 'Premium Sedan (SED)', fleet: ['cadillac-ct5', 'lincoln-continental'] },
  { label: 'S Class Mercedes-Benz (MERCEDES)', fleet: ['mercedes-s580'] },
  { label: 'BMW 7 Series Luxury Sedan (BMW)' },
  { label: 'SUV (SUV)' },
  { label: 'Chevrolet Suburban (SUV CHEVROLET)', fleet: ['chevrolet-suburban'] },
  { label: 'GMC Yukon XL SLT (GMC SUV)', fleet: ['gmc-yukon-denali'] },
  { label: 'Cadillac Escalade Suv (SUV-ESCALADE)', fleet: ['cadillac-escalade'] },
  { label: 'Executive Van (VAN)' },
  { label: 'Mercedes Sprinter Van (MERCEDES SPRINTER)', fleet: ['mercedes-sprinter-van'] },
  { label: 'Limousine (LIMOUSINE)' },
  { label: 'Mercedes Sprinter Limo (LIMO SPRINTER)', fleet: ['sprinter-limousine'] },
  { label: 'Lincoln MKT Limousine (Black) (BLK MKT LIMO)', fleet: ['lincoln-limo'] },
  { label: 'Lincoln MKT Limousine (White) (MKT LIMO)' },
  { label: 'Hummer Suv Limousine (HLSUV)', fleet: ['hummer-limo'] },
  { label: 'White Hummer Limousine (WHITEHL)' },
  { label: 'Cadillac Escalade Limousine (CADILLAC LIMOUSINE)', fleet: ['cadillac-escalade-limo'] },
  { label: 'Cadillac Escalade Limousine (ESCALADE LIMO 14 PAX)' },
  { label: 'Cadillac Escalade Limousine (ESCALADE LIMO 20 PAX)' },
  { label: 'Bus (BUS)' },
  { label: 'Executive Bus (MINI BUS 24 PAX)', fleet: ['minibus'] },
  { label: 'Executive Bus (28 PASSENGERS)', fleet: ['shuttle-bus'] },
  { label: 'Executive Bus (32 PASSENGERS)' },
  { label: 'Executive Bus (36 PASSENGERS)' },
  { label: 'Executive Bus (39 PASSENGERS)' },
  { label: 'Motor Coach (MOTOR COACH)', fleet: ['charter-bus'] },
  { label: 'Party Bus (14 PASSENGER)' },
  { label: 'Limo Bus (LIMO BUS 20 PAX)' },
  { label: 'Party Bus (PARTY BUS 18-24)' },
  { label: 'Party Bus (PARTY BUS)' },
  { label: 'Party Bus (PARTY BUS 32 PAX)' },
  { label: 'Party Bus (PARTY BUS 40 PAX)' },
  { label: 'Armored Suv (ARMORED VEHICLE)' },
  { label: 'Cargo Van (CARGO VAN)' },
  { label: 'Wheelchair Accessible Vehicles (ADA VEHICLE)' },
]
