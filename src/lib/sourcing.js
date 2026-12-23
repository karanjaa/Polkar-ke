// ---------------------------------------------------------------------------
// Sourcing requests. Pure functions only, so the message format can be tested
// or reused (e.g. to post to a different form service) without touching React.
//
// Every text-producing function takes an optional `lang` ('en' | 'zh'); the
// brief is generated in the visitor's chosen language.
// ---------------------------------------------------------------------------
import { BRAND, SOURCING } from '../data/site.js'
import { COMMON_FIELDS, fieldsFor, getService } from '../data/services.js'
import { pick } from './i18n.js'

export { BUDGETS, QUANTITIES_BULK, QUANTITIES_PERSONAL, SERVICES, getService } from '../data/services.js'

const OPTIONAL_SUFFIX = /\s*[（(](optional|可选)[）)]\s*$/i
const TRAILING_PUNCT = /[?:：？]\s*$/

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
export function buildRequestText(form, serviceId, lang = 'en') {
  const service = getService(serviceId)
  const t = (value) => pick(value, lang)
  const sep = lang === 'zh' ? '：' : ': '
  const lines = [
    lang === 'zh'
      ? `新的${t(service.name)}需求 — ${BRAND.name}`
      : `New ${t(service.name).toLowerCase()} request — ${BRAND.name}`,
    '',
  ]

  // Substance first: what they want.
  for (const field of service.fields) {
    let value = ''
    if (field.type === 'checkbox') {
      value = form[field.name] ? (lang === 'zh' ? '是' : 'Yes') : ''
    } else if (field.type === 'select') {
      const selected = String(form[field.name] ?? '')
      const option = (field.options ?? []).find((item) => item.value === selected)
      value = option ? t(option.label) : selected
    } else {
      value = String(form[field.name] ?? '')
    }
    if (!value.trim()) continue
    lines.push(`${cleanLabel(t(field.label))}${sep}${value.trim()}`)
  }

  lines.push('')
  for (const field of COMMON_FIELDS) {
    const value = String(form[field.name] ?? '').trim()
    if (!value) continue
    lines.push(`${field.name === 'contact' ? 'WhatsApp' : t(field.label)}${sep}${value}`)
  }

  lines.push(
    '',
    lang === 'zh' ? `服务：${t(service.name)}` : `Service: ${t(service.name)}`,
    lang === 'zh'
      ? `提交日期：${new Date().toISOString().slice(0, 10)}`
      : `Sent: ${new Date().toISOString().slice(0, 10)}`,
  )

  return lines.join('\n')
}

export function mailtoLink(form, serviceId, lang = 'en') {
  const service = getService(serviceId)
  const name = pick(service.name, lang)
  const brief = String(form.item ?? '').trim().slice(0, 60)
  const subject =
    lang === 'zh' ? `${name}需求：${brief || '新需求'}` : `${name} request: ${brief || 'new brief'}`
  return `mailto:${SOURCING.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
    buildRequestText(form, serviceId, lang),
  )}`
}

export function whatsappLink(form, serviceId, lang = 'en') {
  const digits = String(SOURCING.whatsapp).replace(/\D/g, '')
  return `https://wa.me/${digits}?text=${encodeURIComponent(buildRequestText(form, serviceId, lang))}`
}

/**
 * WhatsApp numbers only. Accepts "+254 797 822 655", "0797822655" or
 * "254797822655" — anything with 9 to 15 digits in it (E.164 allows at most 15).
 */
export function isValidWhatsApp(value) {
  const digits = String(value).replace(/\D/g, '')
  return digits.length >= 9 && digits.length <= 15
}

const MESSAGES = {
  itemRequired: { en: 'Tell us what you are looking for.', zh: '请告诉我们您想找什么。' },
  contactRequired: { en: 'Add your WhatsApp number so we can reply.', zh: '请留下您的 WhatsApp 号码，方便我们回复。' },
  required: { en: 'This one is required.', zh: '此项为必填。' },
  itemShort: { en: 'A few more details would help.', zh: '请再多提供一些细节。' },
  contactInvalid: {
    en: 'That does not look like a WhatsApp number — include the country code.',
    zh: '这看起来不像有效的 WhatsApp 号码——请包含国家区号。',
  },
}

export function validateRequest(form, serviceId, lang = 'en') {
  const errors = {}

  for (const field of fieldsFor(serviceId)) {
    if (!field.required) continue
    const value = form[field.name]
    if (String(value ?? '').trim()) continue

    errors[field.name] = pick(
      field.name === 'item'
        ? MESSAGES.itemRequired
        : field.name === 'contact'
          ? MESSAGES.contactRequired
          : MESSAGES.required,
      lang,
    )
  }

  if (form.item && String(form.item).trim().length > 0 && String(form.item).trim().length < 8) {
    errors.item = pick(MESSAGES.itemShort, lang)
  }

  if (String(form.contact ?? '').trim() && !isValidWhatsApp(form.contact)) {
    errors.contact = pick(MESSAGES.contactInvalid, lang)
  }

  return errors
}

/**
 * Posts to Formspree (or any endpoint that accepts JSON). Only used when
 * SOURCING.formspreeEndpoint is configured; otherwise the UI offers mailto,
 * WhatsApp, and copy.
 */
export async function sendRequest(endpoint, form, serviceId, lang = 'en') {
  const service = getService(serviceId)
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      ...form,
      service: pick(service.name, lang),
      _subject: `${pick(service.name, lang)} request: ${String(form.item ?? '').trim().slice(0, 60)}`,
      message: buildRequestText(form, serviceId, lang),
    }),
  })

  if (!response.ok) {
    throw new Error(
      pick(
        {
          en: `Send failed (${response.status}). You can still email or copy the request.`,
          zh: `发送失败（${response.status}）。您仍可通过邮件发送或复制需求单。`,
        },
        lang,
      ),
    )
  }
  return true
}
