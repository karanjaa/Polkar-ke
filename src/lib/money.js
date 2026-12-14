import { CURRENCY } from '../data/site.js'

const formatter = new Intl.NumberFormat(CURRENCY.locale, {
  style: 'currency',
  currency: CURRENCY.code,
  minimumFractionDigits: 2,
})

/**
 * Prices are stored in cents so totals never drift on floating point.
 * formatMoney(4800) -> "$48.00"
 */
export function formatMoney(cents) {
  return formatter.format(cents / 100)
}
