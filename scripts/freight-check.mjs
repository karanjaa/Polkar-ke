// Unit check for the air freight maths. Hand-computed expectations, no test runner.
import { estimateFreight, billingNote } from '../src/lib/freight.js'

let failures = 0

function check(label, actual, expected, tolerance = 0) {
  const ok =
    typeof expected === 'number'
      ? Math.abs(actual - expected) <= tolerance
      : actual === expected
  if (!ok) {
    failures++
    console.log(`FAIL ${label}: got ${actual}, expected ${expected}`)
  } else {
    console.log(`ok   ${label} = ${actual}`)
  }
}

const base = { originId: 'china', pieces: 1, weightKg: 8, lengthCm: 50, widthCm: 40, heightCm: 30 }

// A. Standard: 8 kg actual, 50×40×30 = 60,000 cm³ / 6000 = 10 kg volumetric.
//    chargeable = max(8, 10) = 10 kg × $12.50 = $125.00
const a = estimateFreight({ ...base, cargo: 'standard' })
check('A volumetric kg', a.volumetricKg, 10)
check('A chargeable kg', a.chargeableKg, 10)
check('A billed cents', a.billedCents, 12500)
check('A billed on volumetric', a.billedOn, 'volumetric')
check('A rate per kg cents', a.perKgCents, 1250)
check('A no surcharge', a.surchargeApplied, false)

// B. Restricted (batteries/liquids): same parcel at $14.00/kg = $140.00.
const b = estimateFreight({ ...base, cargo: 'restricted' })
check('B chargeable kg', b.chargeableKg, 10)
check('B rate per kg cents', b.perKgCents, 1400)
check('B billed cents', b.billedCents, 14000)
check('B surcharge applied', b.surchargeApplied, true)

// C. Heavy and small: 20 kg, 20×20×20 = 8,000/6000 = 1.33 kg.
//    chargeable = 20 kg × $12.50 = $250.00
const c = estimateFreight({
  originId: 'china', cargo: 'standard', pieces: 1, weightKg: 20,
  lengthCm: 20, widthCm: 20, heightCm: 20,
})
check('C chargeable kg', c.chargeableKg, 20)
check('C billed cents', c.billedCents, 25000)
check('C billed on actual', c.billedOn, 'actual')

// D. Minimum charge, standard: 1 kg, 10×10×10 → $12.50, lifted to $25.00.
const d = estimateFreight({
  originId: 'china', cargo: 'standard', pieces: 1, weightKg: 1,
  lengthCm: 10, widthCm: 10, heightCm: 10,
})
check('D minimum applied', d.minimumApplied, true)
check('D billed cents', d.billedCents, 2500)

// E. Minimum charge, restricted: $14.00 raw, still under the minimum.
const e = estimateFreight({
  originId: 'china', cargo: 'restricted', pieces: 1, weightKg: 1,
  lengthCm: 10, widthCm: 10, heightCm: 10,
})
check('E billed cents', e.billedCents, 2500)

// F. Three parcels: volumetric scales with pieces, weight is the total.
//    3 × 60,000 = 180,000 / 6000 = 30 kg × $12.50 = $375.00
const f = estimateFreight({ ...base, cargo: 'standard', pieces: 3 })
check('F volumetric kg', f.volumetricKg, 30)
check('F billed cents', f.billedCents, 37500)

// G. Unknown origins fall back to the China rate rather than returning NaN.
const g = estimateFreight({ ...base, originId: 'atlantis' })
check('G unknown origin falls back', g.billedCents, a.billedCents)

// H. The China air rate is flagged as confirmed.
check('H china air confirmed', a.confirmed, true)

// I. Only one mode exists — sea freight was removed on purpose.
check('I modes hard-coded to air', a.mode, 'air')

console.log('\nnotes:')
console.log(' -', billingNote(a))
console.log(' -', billingNote(c))

console.log(failures === 0 ? '\nFREIGHT MATHS OK' : `\n${failures} FAILURE(S)`)
process.exit(failures === 0 ? 0 : 1)
