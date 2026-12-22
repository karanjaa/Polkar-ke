// ---------------------------------------------------------------------------
// Freight calculation model — AIR FREIGHT ONLY, China → Kenya.
//
// Air is billed on CHARGEABLE weight = max(actual, volumetric). Volumetric is
// L×W×H ÷ 6000 for parcels in cm. Light bulky things cost more than they weigh,
// which surprises everybody on arrival.
//
// Sea freight was removed on purpose (2026-12-13): the rate varies too much to
// quote from a static page. To bring it back, add a mode here and a matching
// branch in src/lib/freight.js.
//
// AIR RATES ARE CONFIRMED (RK, 2026-11-29):
//   $12.50/kg standard goods
//   $14.00/kg batteries or liquids (restricted cargo surcharge)
//
// All money is in CENTS (1250 = $12.50) to match the rest of the app.
// ---------------------------------------------------------------------------

export const MODES = [
  {
    id: 'air',
    label: 'Air freight',
    short: 'Air',
    note: '10–15 working days · billed on chargeable weight',
    divisor: 6000, // cm³ per kg
  },
]

// Cargo class only changes the air rate (batteries and liquids are restricted
// cargo: more paperwork, higher handling risk, sometimes a different routing).
export const CARGO_CLASSES = [
  {
    id: 'standard',
    label: 'Standard goods',
    short: 'Standard',
    note: 'Clothing, accessories, plastic, metal, wood, paper.',
  },
  {
    id: 'restricted',
    label: 'Batteries or liquids',
    short: 'Battery / liquid',
    note: 'Power banks, devices with cells, cosmetics, perfume, oils.',
  },
]

// China → Kenya only. Add another origin here (with a matching entry in RATES)
// if you ever start shipping from somewhere else.
export const ORIGINS = [
  { id: 'china', label: 'China — Guangzhou / Yiwu', short: 'China' },
]

export const RATES = {
  china: {
    air: {
      standardPerKgCents: 1250,
      restrictedPerKgCents: 1400,
      minCents: 2500,
      confirmed: true,
    },
  },
}

export const ESTIMATOR_DEFAULTS = {
  originId: 'china',
  mode: 'air',
  cargo: 'standard',
  pieces: 1,
  weightKg: 2,
  lengthCm: 40,
  widthCm: 30,
  heightCm: 25,
}
