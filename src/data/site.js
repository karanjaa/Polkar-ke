// ---------------------------------------------------------------------------
// Everything you'd change to rebrand the business lives in this file.
//
// User-facing text is bilingual: a plain string, or { en, zh }. Components
// render it through t() from src/i18n.jsx; pure lib code uses pick().
// ---------------------------------------------------------------------------

export const BRAND = {
  name: 'Polkar.ke',
  // Small line printed under the wordmark in the header.
  byline: { en: 'Your sourcing & shipping agent', zh: '您的采购与货运代理' },
  tagline: { en: 'Sourcing and shipping from China to Kenya.', zh: '从中国到肯尼亚的采购与空运服务。' },
  // Shown in the footer. Change this if you are not based in Nairobi.
  location: { en: 'Nairobi, Kenya', zh: '肯尼亚 · 内罗毕' },
  announcement: {
    en: 'China → Kenya · air freight · you approve every cost before we spend',
    zh: '中国 → 肯尼亚 · 空运 · 每笔费用经您确认后才支出',
  },
}

// Currency used for any price shown on the site. Amounts are stored in cents,
// so 1250 renders as $12.50.
export const CURRENCY = {
  code: 'USD',
  locale: 'en-US',
}

// ---------------------------------------------------------------------------
// Where requests actually go.
//
// WhatsApp is the primary channel — briefs arrive pre-filled in a chat, and a
// quote is sent back there. Email stays as a fallback contact only.
//
//   whatsapp          — digits only, country code, no "+" and no spaces.
//                       Displayed to visitors using `whatsappDisplay`.
//   formspreeEndpoint — optional silent POST if you ever want a form inbox too.
// ---------------------------------------------------------------------------
export const SOURCING = {
  email: 'rkaranja096@gmail.com',
  whatsapp: '254797822655',
  whatsappDisplay: '+254 797 822 655',
  formspreeEndpoint: '',
  responseNote: {
    en: 'Briefs come straight to my WhatsApp. I reply within one working day.',
    zh: '需求单会直接发到我的 WhatsApp，一个工作日内回复。',
  },
}

export const NAV = [
  { label: { en: 'Home', zh: '首页' }, to: '/' },
  { label: { en: 'Shipping', zh: '运费' }, to: '/shipping' },
  { label: { en: 'Request', zh: '需求单' }, to: '/request' },
]

export const VALUE_PROPS = [
  {
    title: { en: 'You approve before we spend', zh: '您确认后，我们才付款' },
    body: {
      en: 'Every quoted cost is itemised and signed off by you before a supplier is paid or a shipment is booked.',
      zh: '每一项报价费用都会逐项列明，经您确认后才支付供应商或预订舱位。',
    },
  },
  {
    title: { en: 'One shipment, one invoice', zh: '一次发运，一张账单' },
    body: {
      en: 'Five suppliers, one consignment, one bill, one delivery to your door — coordinated by us, flown by a vetted carrier.',
      zh: '五家供应商，合并成一票货、一张账单、一次送货上门——由我们统筹，交给经过筛选的承运人空运。',
    },
  },
  {
    title: { en: 'Chargeable weight, shown up front', zh: '计费重量，事先说明' },
    body: {
      en: 'Light bulky parcels are billed on size, not the scale — you see which number applies before you commit.',
      zh: '体积大但很轻的包裹按体积计费，而不是按秤重——您在确认前就知道按哪个数字计费。',
    },
  },
]

export const WHATSAPP_DIGITS = String(SOURCING.whatsapp).replace(/\D/g, '')
export const WHATSAPP_HREF = `https://wa.me/${WHATSAPP_DIGITS}`
export const MAILTO_HREF = `mailto:${SOURCING.email}`

export const FOOTER_LINKS = [
  {
    heading: { en: 'Service', zh: '服务' },
    links: [
      { label: { en: 'Shipping & estimates', zh: '运费与估算' }, to: '/shipping' },
      { label: { en: 'Personal shopping', zh: '个人代购' }, to: '/request?tier=personal-shopping' },
      { label: { en: 'Bulk importing', zh: '批量进口' }, to: '/request?tier=bulk-import' },
      { label: { en: 'Market sourcing', zh: '市场寻源' }, to: '/request?tier=market-sourcing' },
    ],
  },
]
