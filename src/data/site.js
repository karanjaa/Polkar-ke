// ---------------------------------------------------------------------------
// Everything you'd change to rebrand the business lives in this file.
// ---------------------------------------------------------------------------

export const BRAND = {
  name: 'Polkar.ke',
  // Small line printed under the wordmark in the header.
  byline: 'Your sourcing & shipping agent',
  tagline: 'Sourcing and shipping from China to Kenya.',
  // Shown in the footer. Change this if you are not based in Nairobi.
  location: 'Nairobi, Kenya',
  announcement: 'China → Kenya · air freight · you approve every cost before we spend',
}

// Currency used for any price shown on the site. Amounts are stored in cents,
// so 1250 renders as $12.50.
export const CURRENCY = {
  code: 'USD',
  locale: 'en-US',
}

// ---------------------------------------------------------------------------
// Sourcing requests.
//
// A static site cannot store anything, so a request has to be handed off. Fill
// in whichever route you want; empty values hide that option in the UI.
//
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
  responseNote: 'Briefs come straight to my WhatsApp. I reply within one working day.',
}

export const NAV = [
  { label: 'Home', to: '/' },
  { label: 'Shipping', to: '/shipping' },
  { label: 'Request', to: '/request' },
]

export const VALUE_PROPS = [
  {
    title: 'You approve before we spend',
    body: 'Every quoted cost is itemised and signed off by you before a supplier is paid or a shipment is booked.',
  },
  {
    title: 'One shipment, one invoice',
    body: 'Five suppliers, one consignment, one bill, one delivery to your door — coordinated by us, flown by a vetted carrier.',
  },
  {
    title: 'Chargeable weight, shown up front',
    body: 'Light bulky parcels are billed on size, not the scale — you see which number applies before you commit.',
  },
]

export const WHATSAPP_DIGITS = String(SOURCING.whatsapp).replace(/\D/g, '')
export const WHATSAPP_HREF = `https://wa.me/${WHATSAPP_DIGITS}`
export const MAILTO_HREF = `mailto:${SOURCING.email}`

export const FOOTER_LINKS = [
  {
    heading: 'Service',
    links: [
      { label: 'Shipping & estimates', to: '/shipping' },
      { label: 'Personal shopping', to: '/request?tier=personal-shopping' },
      { label: 'Bulk importing', to: '/request?tier=bulk-import' },
      { label: 'Market sourcing', to: '/request?tier=market-sourcing' },
    ],
  },
]
