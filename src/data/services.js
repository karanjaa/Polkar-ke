// ---------------------------------------------------------------------------
// The three services, and the questions each one needs.
//
// The request form is generated from this file — add a field here and it shows
// up in the form, in the validation, and in the message that gets sent. No
// component edits needed.
// ---------------------------------------------------------------------------

export const BUDGETS = ['Under $25', '$25–50', '$50–100', '$100–250', '$250+', 'Not sure yet']
export const QUANTITIES_PERSONAL = ['1', '2–5', '6–20']
export const QUANTITIES_BULK = ['50–200 units', '200–1,000 units', '1,000+ units', 'Full container']

// Asked of everyone, regardless of service.
export const COMMON_FIELDS = [
  {
    name: 'name',
    label: 'Your name',
    type: 'text',
    required: true,
    placeholder: 'Alex Tan',
    autocomplete: 'name',
  },
  {
    name: 'contact',
    label: 'Your WhatsApp number',
    type: 'tel',
    required: true,
    placeholder: '+254 7XX XXX XXX',
    hint: 'Include the country code — this is where the quote goes.',
    autocomplete: 'tel',
  },
]

export const SERVICES = [
  {
    id: 'personal-shopping',
    name: 'Personal shopping',
    audience: 'For individuals',
    tagline: 'One item, sourced and delivered.',
    summary:
      'Send a link, a photo, or a plain description. We buy it on your behalf, check it before it ships, consolidate it with anything else you have coming, and get it to your door.',
    includes: ['No minimum order', 'Buying help on the ground', 'Item checked before shipping'],
    cta: 'Start a personal request',
    fields: [
      {
        name: 'item',
        label: 'What do you want us to buy?',
        type: 'textarea',
        required: true,
        wide: true,
        placeholder:
          'A 20 cm cast-iron skillet, no non-stick coating, with a helper handle. Matte black, not enamel.',
      },
      {
        name: 'link',
        label: 'Reference link (optional)',
        type: 'url',
        wide: true,
        placeholder: 'https://… a product page or photo of something similar',
      },
      {
        name: 'budget',
        label: 'Budget per item',
        type: 'select',
        options: BUDGETS,
        default: 'Not sure yet',
      },
      {
        name: 'quantity',
        label: 'How many',
        type: 'select',
        options: QUANTITIES_PERSONAL,
        default: '1',
      },
      { name: 'neededBy', label: 'Needed by (optional)', type: 'date' },
    ],
  },
  {
    id: 'bulk-import',
    name: 'Bulk importing',
    audience: 'For businesses',
    tagline: 'Commercial volume, one accountable team.',
    summary:
      'Bring in inventory by air with suppliers, freight, customs and delivery coordinated in one place. Built for repeat orders rather than one-offs.',
    includes: ['LCL and container consolidation', 'Customs planning and clearance', 'Pricing for repeat volume'],
    cta: 'Start an import enquiry',
    fields: [
      {
        name: 'item',
        label: 'What do you need imported?',
        type: 'textarea',
        required: true,
        wide: true,
        placeholder:
          'Silicone kitchen utensils, 6 SKUs, roughly 400 units per SKU per quarter. Need supplier options and landed cost.',
      },
      {
        name: 'category',
        label: 'Category',
        type: 'select',
        options: ['Home & Kitchen', 'Tech & Gadgets', 'Outdoors', 'Apparel', 'Packaging', 'Other'],
        default: 'Home & Kitchen',
      },
      {
        name: 'quantity',
        label: 'Volume',
        type: 'select',
        options: QUANTITIES_BULK,
        default: '200–1,000 units',
      },
      {
        name: 'targetPrice',
        label: 'Target unit cost (optional)',
        type: 'text',
        placeholder: 'e.g. under $2.50 per unit, excluding freight',
      },
      { name: 'neededBy', label: 'When do you need it in hand?', type: 'date' },
    ],
  },
  {
    id: 'market-sourcing',
    name: 'Market sourcing',
    audience: 'For custom requirements',
    tagline: 'We go looking, you approve the supplier.',
    summary:
      'For products that do not exist in a catalogue yet. We search manufacturing and wholesale markets, verify who you would actually be dealing with, and coordinate samples before you commit to stock.',
    includes: ['Supplier verification', 'Sample coordination', 'Factory-direct negotiation'],
    cta: 'Start a sourcing brief',
    fields: [
      {
        name: 'item',
        label: 'Describe the product and specification',
        type: 'textarea',
        required: true,
        wide: true,
        placeholder:
          'Insulated 500 ml bottle, bamboo lid, laser-engraved logo, food-grade 304 steel. Need 300 for a launch.',
      },
      {
        name: 'quantity',
        label: 'Target quantity',
        type: 'select',
        options: QUANTITIES_BULK,
        default: '200–1,000 units',
      },
      {
        name: 'targetPrice',
        label: 'Target unit cost (optional)',
        type: 'text',
        placeholder: 'e.g. $4.20 per unit at 300 units',
      },
      {
        name: 'verification',
        label: 'I want the supplier or factory verified before ordering',
        type: 'checkbox',
        default: true,
      },
      {
        name: 'samples',
        label: 'I want samples before committing to stock',
        type: 'checkbox',
        default: true,
      },
      { name: 'neededBy', label: 'Target date (optional)', type: 'date' },
    ],
  },
]

export function getService(serviceId) {
  return SERVICES.find((service) => service.id === serviceId) ?? SERVICES[0]
}

/** Every field for a service, common ones last so contact details land at the end. */
export function fieldsFor(serviceId) {
  const service = getService(serviceId)
  return [...service.fields, ...COMMON_FIELDS]
}
