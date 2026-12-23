// Render smoke test: boots the whole app with MemoryRouter and renders each
// route to a string, exactly as React would on a client's first paint. Catches
// undefined components, bad props, hooks misuse, and route wiring mistakes —
// things `vite build` cannot see.
import { renderToString } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import App from '../src/App.jsx'
import { I18nProvider } from '../src/i18n.jsx'

// `expect` = must appear. `absent` = must NOT appear (guards against removed
// features quietly coming back).
//
// BANNED applies to every route: this is a China → Kenya service, so no page
// may mention the routes that were removed.
const BANNED = ['UAE', 'USA', 'UK', 'Dubai', 'United Kingdom', 'New Jersey', 'London']
const bannedPattern = new RegExp('\\b(' + BANNED.join('|') + ')\\b')

const routes = [
  {
    path: '/',
    expect: ['Polkar.ke', 'Buy it there', 'Three ways to work with us', 'sourcing &amp; shipping agent', 'Know the cost before you commit', 'wa.me/254797822655', '+254 797 822 655', '/images/container-ship.jpg', 'picsum.photos/seed/lumen-hero-consolidation'],
    absent: ['Ready stock', 'In stock now', 'Add to bag', 'air & sea', 'Air or sea', 'Sea freight', 'Lumen'],
  },
  // China air, standard: 2 kg actual, 40×30×25 = 30,000 cm³ ÷ 6000 = 5 kg
  // volumetric -> 5 kg × $12.50 = $62.50
  {
    path: '/shipping',
    expect: ['Know the cost before you commit', 'Chargeable weight', 'What the estimate excludes', '$62.50', '$12.50/kg', 'Battery / liquid', 'China — Guangzhou / Yiwu'],
    // Sea freight was removed on purpose — nothing may advertise it again.
    absent: ['Sea freight', 'sea freight', 'CBM', 'air & sea', 'Air or sea'],
  },
  {
    path: '/request',
    expect: ['Tell us what you need', 'Personal shopping', 'What happens next', 'Send on WhatsApp', 'wa.me/254797822655', 'Your WhatsApp number'],
    absent: ['Send by email', 'Email or WhatsApp'],
  },
  { path: '/request?tier=bulk-import', expect: ['Bulk importing', 'What do you need imported', 'Multi-supplier consolidation'] },
  { path: '/request?tier=market-sourcing', expect: ['Market sourcing', 'Describe the product', 'Supplier verification'] },
  // The shop was deleted on purpose — these must fall through to the 404 page.
  { path: '/shop', expect: ['Nothing here'] },
  { path: '/product/arc-desk-lamp', expect: ['Nothing here'] },
  { path: '/checkout', expect: ['Nothing here'] },

  // ------------------------------ 中文 (zh) --------------------------------
  {
    path: '/',
    lang: 'zh',
    expect: ['Polkar.ke', '您的采购与货运代理', '三种合作方式', '先算清费用，再决定下单', '提交采购需求', '中国 → 内罗毕', '10–15 个工作日'],
    absent: ['Three ways to work with us', 'Buy it there', 'Ready stock', 'Sea freight'],
  },
  {
    path: '/shipping',
    lang: 'zh',
    expect: ['先算清费用，再决定下单', '计费重量', '估算不包含什么', '$62.50', '$12.50/kg', '电池 / 液体', '中国 — 广州 / 义乌'],
    absent: ['Chargeable weight', 'Know the cost before you commit', 'Sea freight'],
  },
  {
    path: '/request',
    lang: 'zh',
    expect: ['告诉我们您需要什么', '个人代购', '接下来会发生什么', '通过 WhatsApp 发送', '您的 WhatsApp 号码', 'wa.me/254797822655'],
    absent: ['Send on WhatsApp', 'Send by email'],
  },
  { path: '/request?tier=bulk-import', lang: 'zh', expect: ['批量进口', '您需要进口什么', '多供应商合并发货'] },
  { path: '/request?tier=market-sourcing', lang: 'zh', expect: ['市场寻源', '描述产品和规格', '供应商核实'] },
]

let failures = 0

for (const route of routes) {
  const label = route.lang && route.lang !== 'en' ? `${route.path} [${route.lang}]` : route.path
  try {
    const html = renderToString(
      <MemoryRouter initialEntries={[route.path]}>
        <I18nProvider initialLang={route.lang ?? 'en'}>
          <App />
        </I18nProvider>
      </MemoryRouter>,
    )

    const missing = route.expect.filter((needle) => !html.includes(needle))
    const unexpected = (route.absent ?? []).filter((needle) => html.includes(needle))
    const banned = bannedPattern.test(html) ? [html.match(bannedPattern)[0]] : []

    if (missing.length > 0 || unexpected.length > 0 || banned.length > 0) {
      failures++
      const problems = [
        missing.length > 0 ? `missing: ${missing.join(', ')}` : null,
        unexpected.length > 0 ? `should not be present: ${unexpected.join(', ')}` : null,
        banned.length > 0 ? `mentions a removed route: ${banned.join(', ')}` : null,
      ]
        .filter(Boolean)
        .join(' | ')
      console.log(`FAIL ${label} — ${problems}`)
    } else {
      console.log(`ok   ${label} — ${html.length} bytes`)
    }
  } catch (error) {
    failures++
    console.log(`FAIL ${label} — threw: ${error.message}`)
  }
}

console.log(failures === 0 ? '\nALL ROUTES RENDER' : `\n${failures} FAILURE(S)`)
process.exit(failures === 0 ? 0 : 1)
