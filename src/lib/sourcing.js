// ---------------------------------------------------------------------------
// Sourcing requests. Pure functions only, so the message format can be tested
// or reused (e.g. to post to a different form service) without touching React.
// ---------------------------------------------------------------------------
import { BRAND, SOURCING } from '../data/site.js'
import { COMMON_FIELDS, fieldsFor, getService } from '../data/services.js'

export { BUDGETS, QUANTITIES_BULK, QUANTITIES_PERSONAL, SERVICES, getService } from '../data/services.js'

const OPTIONAL_SUFFIX = /\s*\(optional\)$/i
const TRAILING_PUNCT = /[?:]\s*$/

/** "What do you need imported?" -> "What do you need imported" */
function cleanLabel(label) {
  return label.replace(OPTIONAL_SUFFIX, '').replace(TRAILING_PUNCT, '')
}

export function emptyRequest(serviceId) {
  const service = getService(serviceId)
  const form = {}
  for (const field of [...COMMON_FIELDS, ...service.fields]) {
    form[field.name] = field.type === 'checkbox' ? Boolean(field.default) : (field.default ?? '')
  }
  return form
}

/**
 * The exact text that gets sent. Plain text on purpose — it survives mailto,
 * WhatsApp, and a copy-paste into anything else.
 */
export function buildRequestText(form, serviceId) {
  const service = getService(serviceId)
  const lines = [`New ${service.name.toLowerCase()} request — ${BRAND.name}`, '']

  // Substance first: what they want.
  for (const field of service.fields) {
    const value = field.type === 'checkbox' ? (form[field.name] ? 'Yes' : '') : String(form[field.name] ?? '')
    if (!value.trim()) continue
    lines.push(`${cleanLabel(field.label)}: ${value.trim()}`)
  }

  lines.push('')
  for (const field of COMMON_FIELDS) {
    const value = String(form[field.name] ?? '').trim()
    if (!value) continue
    lines.push(`${field.name === 'contact' ? 'WhatsApp' : field.label}: ${value}`)
  }

  lines.push('', `Service: ${service.name}`, `Sent: ${new Date().toISOString().slice(0, 10)}`)

  return lines.join('\n')
}

export function mailtoLink(form, serviceId) {
  const service = getService(serviceId)
  const subject = `${service.name} request: ${String(form.item ?? '').trim().slice(0, 60) || 'new brief'}`
  return `mailto:${SOURCING.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
    buildRequestText(form, serviceId),
  )}`
}

export function whatsappLink(form, serviceId) {
  const digits = String(SOURCING.whatsapp).replace(/\D/g, '')
  return `https://wa.me/${digits}?text=${encodeURIComponent(buildRequestText(form, serviceId))}`
}

/**
 * WhatsApp numbers only. Accepts "+254 797 822 655", "0797822655" or
 * "254797822655" — anything with 9 to 15 digits in it (E.164 allows at most 15).
 */
export function isValidWhatsApp(value) {
  const digits = String(value).replace(/\D/g, '')
  return digits.length >= 9 && digits.length <= 15
}

export function validateRequest(form, serviceId) {
  const errors = {}

  for (const field of fieldsFor(serviceId)) {
    if (!field.required) continue
    const value = form[field.name]
    if (String(value ?? '').trim()) continue

    errors[field.name] =
      field.name === 'item'
        ? 'Tell us what you are looking for.'
        : field.name === 'contact'
          ? 'Add your WhatsApp number so we can reply.'
          : 'This one is required.'
  }

  if (form.item && String(form.item).trim().length > 0 && String(form.item).trim().length < 8) {
    errors.item = 'A few more details would help.'
  }

  if (String(form.contact ?? '').trim() && !isValidWhatsApp(form.contact)) {
    errors.contact = 'That does not look like a WhatsApp number — include the country code.'
  }

  return errors
}

/**
 * Posts to Formspree (or any endpoint that accepts JSON). Only used when
 * SOURCING.formspreeEndpoint is configured; otherwise the UI offers mailto,
 * WhatsApp, and copy.
 */
export async function sendRequest(endpoint, form, serviceId) {
  const service = getService(serviceId)
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      ...form,
      service: service.name,
      _subject: `${service.name} request: ${String(form.item ?? '').trim().slice(0, 60)}`,
      message: buildRequestText(form, serviceId),
    }),
  })

  if (!response.ok) {
    throw new Error(`Send failed (${response.status}). You can still email or copy the request.`)
  }
  return true
}
