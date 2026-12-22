// Vehicle preference options for the quote form, in dispatch's order and wording,
// limited to vehicles in the fleet. `fleet` lists the fleet ids (lib/fleet.ts) each
// option covers, which also preselects it from /quote?vehicle=…
export type QuoteVehicle = { label: string; fleet: string[] }

export const NO_PREFERENCE = 'No preference'

export const QUOTE_VEHICLES: QuoteVehicle[] = [
  { label: 'Premium Sedan (SED)', fleet: ['cadillac-ct5', 'lincoln-continental'] },
  { label: 'S Class Mercedes-Benz (MERCEDES)', fleet: ['mercedes-s580'] },
  { label: 'Chevrolet Suburban (SUV CHEVROLET)', fleet: ['chevrolet-suburban'] },
  { label: 'GMC Yukon XL SLT (GMC SUV)', fleet: ['gmc-yukon-denali'] },
  { label: 'Cadillac Escalade Suv (SUV-ESCALADE)', fleet: ['cadillac-escalade'] },
  { label: 'Mercedes Sprinter Van (MERCEDES SPRINTER)', fleet: ['mercedes-sprinter-van'] },
  { label: 'Mercedes Sprinter Limo (LIMO SPRINTER)', fleet: ['sprinter-limousine'] },
  { label: 'Lincoln MKT Limousine (Black) (BLK MKT LIMO)', fleet: ['lincoln-limo'] },
  { label: 'Hummer Suv Limousine (HLSUV)', fleet: ['hummer-limo'] },
  { label: 'Cadillac Escalade Limousine (CADILLAC LIMOUSINE)', fleet: ['cadillac-escalade-limo'] },
  { label: 'Executive Bus (MINI BUS 24 PAX)', fleet: ['minibus'] },
  { label: 'Executive Bus (28 PASSENGERS)', fleet: ['shuttle-bus'] },
  { label: 'Executive Bus (32 PASSENGERS)', fleet: ['shuttle-bus'] },
  { label: 'Executive Bus (36 PASSENGERS)', fleet: ['shuttle-bus'] },
  { label: 'Executive Bus (39 PASSENGERS)', fleet: ['shuttle-bus'] },
  { label: 'Motor Coach (MOTOR COACH)', fleet: ['charter-bus'] },
]
