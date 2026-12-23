// ---------------------------------------------------------------------------
// Pure freight maths — air only. No React, no DOM, so it can be unit-tested
// directly (see scripts/freight-check.mjs).
// ---------------------------------------------------------------------------
import { MODES, RATES } from '../data/freight.js'
import { formatMoney } from './money.js'
import { pick } from './i18n.js'

const round = (value, places = 2) => {
  const factor = 10 ** places
  return Math.round(value * factor) / factor
}

/**
 * Estimates air freight cost for one consignment.
 *
 * @param {object} input
 * @param {string} input.originId   one of ORIGINS ids
 * @param {string} [input.mode]     kept for the config shape; always 'air'
 * @param {'standard'|'restricted'} [input.cargo]  batteries/liquids cost more
 * @param {number} input.pieces     number of identical parcels
 * @param {number} input.weightKg   TOTAL actual weight of all parcels
 * @param {number} input.lengthCm   per-parcel dimensions
 * @param {number} input.widthCm
 * @param {number} input.heightCm
 */
export function estimateFreight(input) {
  const origin = RATES[input.originId] ?? RATES.china
  const mode = MODES[0]
  const rate = origin.air
  const cargo = input.cargo === 'restricted' ? 'restricted' : 'standard'

  const pieces = Math.max(1, Math.floor(Number(input.pieces) || 1))
  const weightKg = Math.max(0, Number(input.weightKg) || 0)
  const lengthCm = Math.max(0, Number(input.lengthCm) || 0)
  const widthCm = Math.max(0, Number(input.widthCm) || 0)
  const heightCm = Math.max(0, Number(input.heightCm) || 0)

  const volumePerPiece = lengthCm * widthCm * heightCm // cm³
  const totalVolume = volumePerPiece * pieces

  const perKgCents = cargo === 'restricted' ? rate.restrictedPerKgCents : rate.standardPerKgCents
  const volumetricKg = mode.divisor ? totalVolume / mode.divisor : 0
  const chargeableKg = Math.max(weightKg, volumetricKg)
  const rawCents = Math.round(chargeableKg * perKgCents)
  const freightCents = Math.max(rate.minCents, rawCents)

  return {
    mode: mode.id,
    originId: input.originId,
    cargo,
    confirmed: Boolean(rate.confirmed),
    pieces,
    actualKg: round(weightKg, 2),
    volumetricKg: round(volumetricKg, 2),
    chargeableKg: round(chargeableKg, 2),
    billedOn: volumetricKg > weightKg ? 'volumetric' : 'actual',
    billedCents: freightCents,
    perKgCents,
    surchargeApplied: cargo === 'restricted',
    minimumApplied: rawCents < rate.minCents,
    rateLine: `${formatNum(chargeableKg)} kg × ${formatMoney(perKgCents)}/kg`,
  }
}

function formatNum(value, places = 2) {
  return Number(value.toFixed(places)).toString()
}

/** Human-readable note explaining why the billed weight differs. */
export function billingNote(result, lang = 'en') {
  if (result.billedOn === 'volumetric') {
    return pick(
      {
        en: `Light for its size — billed on volumetric weight (${result.volumetricKg} kg), not actual weight (${result.actualKg} kg).`,
        zh: `体积大但重量轻——按体积重量（${result.volumetricKg} kg）计费，而不是实际重量（${result.actualKg} kg）。`,
      },
      lang,
    )
  }

  return pick(
    {
      en: `Billed on actual weight (${result.actualKg} kg), which is heavier than its volumetric weight.`,
      zh: `按实际重量（${result.actualKg} kg）计费，它比体积重量更大。`,
    },
    lang,
  )
}
