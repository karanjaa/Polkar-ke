// ---------------------------------------------------------------------------
// The three services, and the questions each one needs.
//
// The request form is generated from this file — add a field here and it shows
// up in the form, in the validation, and in the message that gets sent. No
// component edits needed.
//
// User-facing text is bilingual: plain string or { en, zh }. Select options are
// { value, label } — `value` is the stable stored value, `label` is displayed.
// ---------------------------------------------------------------------------

export const BUDGETS = [
  { value: 'Under $25', label: { en: 'Under $25', zh: '$25 以下' } },
  { value: '$25–50', label: { en: '$25–50', zh: '$25–50' } },
  { value: '$50–100', label: { en: '$50–100', zh: '$50–100' } },
  { value: '$100–250', label: { en: '$100–250', zh: '$100–250' } },
  { value: '$250+', label: { en: '$250+', zh: '$250 以上' } },
  { value: 'Not sure yet', label: { en: 'Not sure yet', zh: '还不确定' } },
]

export const QUANTITIES_PERSONAL = [
  { value: '1', label: { en: '1', zh: '1 件' } },
  { value: '2–5', label: { en: '2–5', zh: '2–5 件' } },
  { value: '6–20', label: { en: '6–20', zh: '6–20 件' } },
]

export const QUANTITIES_BULK = [
  { value: '50–200 units', label: { en: '50–200 units', zh: '50–200 件' } },
  { value: '200–1,000 units', label: { en: '200–1,000 units', zh: '200–1,000 件' } },
  { value: '1,000+ units', label: { en: '1,000+ units', zh: '1,000 件以上' } },
  { value: '5,000+ units', label: { en: '5,000+ units', zh: '5,000 件以上' } },
]

const CATEGORIES = [
  { value: 'Home & Kitchen', label: { en: 'Home & Kitchen', zh: '家居与厨房' } },
  { value: 'Tech & Gadgets', label: { en: 'Tech & Gadgets', zh: '数码与电子' } },
  { value: 'Outdoors', label: { en: 'Outdoors', zh: '户外' } },
  { value: 'Apparel', label: { en: 'Apparel', zh: '服装' } },
  { value: 'Packaging', label: { en: 'Packaging', zh: '包装' } },
  { value: 'Other', label: { en: 'Other', zh: '其他' } },
]

// Asked of everyone, regardless of service.
export const COMMON_FIELDS = [
  {
    name: 'name',
    label: { en: 'Your name', zh: '您的姓名' },
    type: 'text',
    required: true,
    placeholder: 'Alex Tan',
    autocomplete: 'name',
  },
  {
    name: 'contact',
    label: { en: 'Your WhatsApp number', zh: '您的 WhatsApp 号码' },
    type: 'tel',
    required: true,
    placeholder: '+254 7XX XXX XXX',
    hint: {
      en: 'Include the country code — this is where the quote goes.',
      zh: '请包含国家区号——报价会发到这个号码。',
    },
    autocomplete: 'tel',
  },
]

export const SERVICES = [
  {
    id: 'personal-shopping',
    name: { en: 'Personal shopping', zh: '个人代购' },
    audience: { en: 'For individuals', zh: '适合个人' },
    tagline: { en: 'One item, sourced and delivered.', zh: '一件商品，帮您找到并送到家。' },
    summary: {
      en: 'Send a link, a photo, or a plain description. We buy it on your behalf, check it before it ships, consolidate it with anything else you have coming, and get it to your door.',
      zh: '发来链接、照片或一段简单描述即可。我们代您购买，发货前先验货，并和您其他在途的货物合并，最后送到您家门口。',
    },
    includes: [
      { en: 'No minimum order', zh: '无最低起订量' },
      { en: 'Buying help on the ground', zh: '当地采购协助' },
      { en: 'Item checked before shipping', zh: '发货前逐件检查' },
    ],
    cta: { en: 'Start a personal request', zh: '提交个人代购需求' },
    fields: [
      {
        name: 'item',
        label: { en: 'What do you want us to buy?', zh: '您想让我们买什么？' },
        type: 'textarea',
        required: true,
        wide: true,
        placeholder: {
          en: 'A 20 cm cast-iron skillet, no non-stick coating, with a helper handle. Matte black, not enamel.',
          zh: '20 厘米铸铁煎锅，不要不粘涂层，带辅助手柄。哑光黑，不要搪瓷。',
        },
      },
      {
        name: 'link',
        label: { en: 'Reference link (optional)', zh: '参考链接（可选）' },
        type: 'url',
        wide: true,
        placeholder: {
          en: 'https://… a product page or photo of something similar',
          zh: 'https://…… 相似产品的页面或照片',
        },
      },
      {
        name: 'budget',
        label: { en: 'Budget per item', zh: '单件预算' },
        type: 'select',
        options: BUDGETS,
        default: 'Not sure yet',
      },
      {
        name: 'quantity',
        label: { en: 'How many', zh: '数量' },
        type: 'select',
        options: QUANTITIES_PERSONAL,
        default: '1',
      },
      { name: 'neededBy', label: { en: 'Needed by (optional)', zh: '需要到货日期（可选）' }, type: 'date' },
    ],
  },
  {
    id: 'bulk-import',
    name: { en: 'Bulk importing', zh: '批量进口' },
    audience: { en: 'For businesses', zh: '适合企业' },
    tagline: { en: 'Commercial volume, one accountable team.', zh: '商业级货量，一个对您负责的团队。' },
    summary: {
      en: 'Bring in inventory by air with suppliers, freight, customs and delivery coordinated in one place. Built for repeat orders rather than one-offs.',
      zh: '通过空运进口库存，供应商、运费、清关和送货在一处统筹。专为长期反复下单而设，而不是一次性生意。',
    },
    includes: [
      { en: 'Multi-supplier consolidation', zh: '多供应商合并发货' },
      { en: 'Customs planning and clearance', zh: '清关规划与代办' },
      { en: 'Pricing for repeat volume', zh: '批量复购价格' },
    ],
    cta: { en: 'Start an import enquiry', zh: '提交进口询价' },
    fields: [
      {
        name: 'item',
        label: { en: 'What do you need imported?', zh: '您需要进口什么？' },
        type: 'textarea',
        required: true,
        wide: true,
        placeholder: {
          en: 'Silicone kitchen utensils, 6 SKUs, roughly 400 units per SKU per quarter. Need supplier options and landed cost.',
          zh: '硅胶厨具，6 个款式，每款每季度约 400 件。需要供应商方案和到岸成本。',
        },
      },
      {
        name: 'category',
        label: { en: 'Category', zh: '品类' },
        type: 'select',
        options: CATEGORIES,
        default: 'Home & Kitchen',
      },
      {
        name: 'quantity',
        label: { en: 'Volume', zh: '货量' },
        type: 'select',
        options: QUANTITIES_BULK,
        default: '200–1,000 units',
      },
      {
        name: 'targetPrice',
        label: { en: 'Target unit cost (optional)', zh: '目标单件成本（可选）' },
        type: 'text',
        placeholder: {
          en: 'e.g. under $2.50 per unit, excluding freight',
          zh: '例如：每件 2.50 美元以内，不含运费',
        },
      },
      { name: 'neededBy', label: { en: 'When do you need it in hand?', zh: '您希望什么时候到货？' }, type: 'date' },
    ],
  },
  {
    id: 'market-sourcing',
    name: { en: 'Market sourcing', zh: '市场寻源' },
    audience: { en: 'For custom requirements', zh: '适合定制需求' },
    tagline: { en: 'We go looking, you approve the supplier.', zh: '我们去找，供应商由您来定。' },
    summary: {
      en: 'For products that do not exist in a catalogue yet. We search manufacturing and wholesale markets, verify who you would actually be dealing with, and coordinate samples before you commit to stock.',
      zh: '适合目录里还找不到的产品。我们深入工厂和批发市场寻找，核实您真正要打交道的对象，并在您决定备货前协调样品。',
    },
    includes: [
      { en: 'Supplier verification', zh: '供应商核实' },
      { en: 'Sample coordination', zh: '样品协调' },
      { en: 'Factory-direct negotiation', zh: '工厂直谈价格' },
    ],
    cta: { en: 'Start a sourcing brief', zh: '提交寻源需求' },
    fields: [
      {
        name: 'item',
        label: { en: 'Describe the product and specification', zh: '描述产品和规格' },
        type: 'textarea',
        required: true,
        wide: true,
        placeholder: {
          en: 'Insulated 500 ml bottle, bamboo lid, laser-engraved logo, food-grade 304 steel. Need 300 for a launch.',
          zh: '500 毫升保温瓶，竹盖，激光刻字 logo，食品级 304 不锈钢。首发需要 300 个。',
        },
      },
      {
        name: 'quantity',
        label: { en: 'Target quantity', zh: '目标数量' },
        type: 'select',
        options: QUANTITIES_BULK,
        default: '200–1,000 units',
      },
      {
        name: 'targetPrice',
        label: { en: 'Target unit cost (optional)', zh: '目标单件成本（可选）' },
        type: 'text',
        placeholder: { en: 'e.g. $4.20 per unit at 300 units', zh: '例如：300 件时每件 4.20 美元' },
      },
      {
        name: 'verification',
        label: { en: 'I want the supplier or factory verified before ordering', zh: '下单前我希望先核实供应商或工厂' },
        type: 'checkbox',
        default: true,
      },
      {
        name: 'samples',
        label: { en: 'I want samples before committing to stock', zh: '备货前我希望先看样品' },
        type: 'checkbox',
        default: true,
      },
      { name: 'neededBy', label: { en: 'Target date (optional)', zh: '目标日期（可选）' }, type: 'date' },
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
