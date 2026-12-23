# Polkar.ke — sourcing & shipping site

A React + Vite site for a **sourcing and shipping agent** moving goods from **China to Kenya**:
service-led home page, a freight cost estimator, and tiered sourcing requests.

Positioning baked into the site: *request → quote → **you approve before we spend** → ship →
deliver*. Nothing in the copy promises a purchase before a quote is accepted.

Routes: `/` · `/shipping` · `/request` (3 tiers) · 404

**There is no shop.** A demo catalogue with carts, product pages and checkout was removed on
2026-11-30 — it was placeholder data and it diluted the service positioning. Past-sourcing case
studies are planned once there are real orders to show.

---

## ⚠️ Before this goes live

1. **Freight is air only.** Both air rates are real ($12.50/kg standard, $14.00/kg batteries or
   liquids). Sea freight was deliberately removed on 2026-12-13 — its rate varies too much to
   quote from a static page. Nothing on the site mentions it.
2. **China is the only origin.** `ORIGINS` has a single route; the estimator shows it as static
   text rather than a dropdown. Add an origin there plus a matching `RATES` entry to bring back
   a selector.
3. **Your email and WhatsApp are public in the HTML** (`SOURCING` in `src/data/site.js`).
   Expected for a contact route, but expect scrapers.

---

## Run it

```powershell
# node isn't on PATH in this setup, so point at the bundled one
$node = "C:\Users\RK\.dsh\dsh-runtimes\dsh-primary-runtime\dependencies\node\bin\node.exe"
$pnpm = "C:\Users\RK\.dsh\dsh-runtimes\dsh-primary-runtime\dependencies\pnpm\bin\pnpm.mjs"

& $node $pnpm install     # once
& $node $pnpm dev         # http://localhost:5173
& $node $pnpm build       # production bundle in dist/
```

On a machine with Node installed, plain `npm install && npm run dev` works.

## Tests

```powershell
& $node scripts\freight-check.mjs      # 28 freight assertions vs hand-computed cases
& $node scripts\run-smoke.mjs          # renders every route, asserts what must and must not appear
```

The smoke test boots the app with `MemoryRouter` + `renderToString`, so it catches undefined
components, bad props and route wiring that `vite build` cannot see. It also asserts `absent`
content — `/shop`, `/product/*` and `/checkout` must 404, and the home page must not contain
"Ready stock". It writes `.smoke/generated-bundle.mjs`; **that file is build output, never edit
it** — edit `scripts/smoke.jsx`.

---

## Where to change things

| You want to change | Edit |
| --- | --- |
| Brand name, byline, announcement, contact details | `BRAND` / `SOURCING` in `src/data/site.js` |
| Freight rates, routes, volumetric divisor | `src/data/freight.js` |
| The three services and their form fields | `src/data/services.js` |
| Home page copy and journey steps | `src/pages/Home.jsx` |
| Colours, type, spacing | CSS variables at the top of `src/styles.css` |

Money is stored in **cents** everywhere (`1250` → `$12.50`), so totals never drift.

---

## Languages (English / 中文)

A toggle in the header switches the whole site between English and Chinese. The choice is saved
in `localStorage` (`polkar-lang`); first-time visitors get Chinese if their browser language is
Chinese, otherwise English.

How text is stored: any user-facing value can be a plain string or `{ en, zh }`. React components
render it with `t()` from `src/i18n.jsx`; pure library code (used by node scripts) calls `pick()`
from `src/lib/i18n.js`. Select options in `src/data/services.js` are `{ value, label }` — `value`
is the stable stored value, `label` is the bilingual display text.

Adding a language: add it to `LANGS` in `src/lib/i18n.js`, then add that language's key to the
`{ en, zh }` objects and the `TITLES` / `DESCRIPTIONS` map in `src/i18n.jsx`.

The WhatsApp brief is generated in the visitor's chosen language too (`buildRequestText`,
`whatsappLink`, `validateRequest` all take an optional `lang` argument — default `'en'`).

## The freight estimator

`src/lib/freight.js` is pure maths (no React), so it is directly unit-testable:

```
volumetric = L × W × H (cm) ÷ 6000      (÷5000 on some carriers — change `divisor`)
chargeable = max(actual, volumetric)
cost       = max(minimum, chargeable × perKg)     perKg depends on cargo class
```

Cargo class matters: **batteries and liquids are restricted cargo** and price higher.
`CARGO_CLASSES` in `src/data/freight.js` drives the selector.

**Positioning constraint — keep this in mind when editing copy.** Polkar.ke *sources* the goods and
*arranges* the freight with a partner carrier; it does not own the aircraft or the China warehouse.
So the site must never claim to carry, fly or warehouse anything itself — say "booked with a vetted
carrier", "our partner warehouse", "coordinated by us". That keeps the promises matched to what is
actually controlled, which matters the day a shipment goes missing.

Two inputs are easy to confuse, and the UI states it: **dimensions are per parcel, weight is the
whole consignment**. Getting this wrong is the fastest way to quote a customer badly.

The estimator appears twice — full page at `/shipping`, compact on the home page — from one
component, `<FreightEstimator compact />`.

## The three services

`SERVICES` in `src/data/services.js` is the single source of truth for the tiers **and** their
form fields. Adding a field there adds it to the form, the validation, and the outbound message
automatically:

```js
{
  name: 'targetPrice',
  label: 'Target unit cost (optional)',
  type: 'text',              // text | textarea | url | date | select | checkbox
  placeholder: 'e.g. $4.20 per unit at 300 units',
  wide: false,               // span the full form width
  required: false,
  options: [...],            // only for select
  default: 'Not sure yet',   // pre-filled value
}
```

`buildRequestText(form, serviceId)` turns them into the message that gets emailed, sent on
WhatsApp, or copied.

## How requests actually leave the site

A static site cannot store a submission, so `/request` hands off — **to WhatsApp, by design**.
The visitor fills the brief, presses "Send on WhatsApp", and the whole thing opens in a chat
pre-filled. Configure in `SOURCING` (`src/data/site.js`):

| Key | Behaviour |
| --- | --- |
| `whatsapp` | Primary channel. `wa.me` link with the brief pre-filled. **Digits only, country code, no `+`** (`254797822655`) |
| `whatsappDisplay` | How the number is shown to visitors (`+254 797 822 655`) |
| `email` | Fallback contact only — appears in the footer, and becomes the send button *only* if `whatsapp` is empty |
| `formspreeEndpoint` | Optional silent POST if you ever also want a form inbox |
| `responseNote` | The promise printed under the contact details |

`sendRequest()` in `src/lib/sourcing.js` is the seam to replace for Web3Forms, your own API, or
a real inbox.

## Deploying the static build

`npm run build` → `dist/`. Any static host works. Recommended: **Cloudflare Pages** (free, fast,
free HTTPS, free DNS).

- Build command: `npm run build`
- Output directory: `dist`
- Node version: 20 or newer

**Do not re-add a `public/_redirects` file.** The SPA fallback comes from
`not_found_handling = "single-page-application"` in `wrangler.toml`. A `/* → /index.html 200`
rule looks right but Cloudflare rejects it at deploy time with *"Infinite loop detected in this
rule"* (the `.html` stripping re-triggers it), which fails the build after everything else has
succeeded. This project deploys as **Workers static assets**, not Pages.

**`pnpm-workspace.yaml` is deliberately NOT committed.** It exists only for this OneDrive
machine (hoisted linker, local store) and is in `.gitignore`. When Cloudflare's build sees a
workspace file it treats the repo as a monorepo and runs the build as
`pnpm --filter <name>... run build`, which matches nothing and produces an empty `dist/` — the
build reports success in 3 seconds and the deploy then fails. If you clone this repo fresh on
Windows, recreate the file with:

```yaml
packages:
  - '.'
nodeLinker: hoisted
storeDir: .pnpm-store
verifyDepsBeforeRun: false
onlyBuiltDependencies:
  - esbuild
```

`wrangler.toml` is the deploy contract and must stay in step with how the project is wired:

```toml
name = "polkar-ke"                 # must match the Cloudflare project name
compatibility_date = "2026-12-14"

[assets]
directory = "./dist"
not_found_handling = "single-page-application"
```

Deployment on this project uses `npx wrangler deploy` (Workers Builds), **not** `wrangler pages
deploy`. If the build succeeds but the deploy fails with *"Missing entry-point to Worker script
or to assets directory"*, the `[assets]` block is missing or the directory is wrong. If it fails
with *"The 'assets' property is missing the required 'directory' property"*, same cause.

`not_found_handling = "single-page-application"` provides the SPA fallback on Workers. There is no
`_redirects` file — Workers parses that format and rejects the usual SPA rule as an infinite loop.

GitHub Pages would need `base: '/repo-name/'` in `vite.config.js` and a `404.html` copy of
`index.html`.

## Going live on polkar.ke

**Which domain:** register **`polkar.ke`** — the direct `.ke`, not `.co.ke`.

- The wordmark already ends in `.ke`, so `polkar.ke` *is* the name. `polkar.co.ke` would make
  every mention of "Polkar.ke" point at a URL you do not own.
- `polkar.com` and `polkar.net` were already taken when checked (2026-12-13); `polkar.ke` and
  `polkar.co.ke` had no DNS at all, so both looked available.
- `.ke` runs roughly KES 3,000–4,000/year (≈ $23–31) through Kenyan registrars. `.co.ke` is
  cheaper (from ~KES 563 first year) but see the mismatch above.
- KeNIC requires no documents for `.ke` or `.co.ke`. Use a **KeNIC-accredited registrar** that
  takes M-Pesa — SiteBoma, Braysons, Truehost, HostGuru all advertise it. International options:
  101domain, Nominus, Domgate (USD pricing).

**Registrar vs host: they are two separate purchases.** Buy the *domain* from a registrar
(HostAfrica, SiteBoma, Braysons, 101domain — all sell `.ke`), but *host* on Cloudflare Pages.
HostAfrica is ICANN-accredited and lists `.ke` at roughly $20–26 first year / $20–34 renewal
depending on currency and VAT — check the cart, not the marketing page, and check the **renewal**
price separately from the first-year price. Their shared hosting works for a static site too
(upload `dist/` to `public_html` over FTP), but it is a monthly fee for something Cloudflare Pages
does for free, on a faster network, with automatic HTTPS.

If you buy the domain at HostAfrica, the cleanest split is: keep the domain and renewals there,
move its **nameservers to Cloudflare**, and let Cloudflare Pages serve the site. Apex domains
(`polkar.ke` without `www`) need CNAME flattening, which Cloudflare's DNS does automatically and
most registrar DNS panels do not.

**Steps once the domain is bought**

1. Deploy to Cloudflare Pages first, so you have a `*.pages.dev` URL that already works.
2. Move the domain's nameservers to Cloudflare (free) — this makes apex (`polkar.ke` without
   `www`) work cleanly and gives one place for DNS.
3. Cloudflare Pages → Custom domains → add `polkar.ke` and `www.polkar.ke`. Add a redirect rule
   `www → apex` so one canonical URL wins.
4. Confirm HTTPS issues automatically, then test: `/`, `/shipping`, `/request?tier=bulk-import`,
   and a hard refresh on a deep link (the `_redirects` test).

**Free extras worth doing at the same time**

- **Email:** Cloudflare Email Routing (free) forwards `hello@polkar.ke` to your Gmail. A branded
  address beats a Gmail one on an invoice.
- **Analytics:** Cloudflare Web Analytics is cookieless and free — no consent banner needed.

**Before it is public**, replace the placeholders: the hero image is still a random picsum photo,
`BRAND.location` says "Nairobi, Kenya" (assumed, not confirmed), and the partner warehouse address
on `/shipping` is still unnamed.

## Still unbuilt (deliberately)

- **Payments / invoicing.** No shop, so no checkout. When you start taking money, an agent earns
  it through deposits and invoices, not a cart.
- **Warehouse addresses and shipping marks.** The strongest idea borrowed from competitor
  research (Kith): the client gets *your* warehouse address plus a personal mark so parcels can
  be consolidated. Described on `/shipping`, but there is no per-client address page yet.
- **Founder / About page.** Highest-conversion page missing. Competitors lead with a named
  founder, years in China, client counts and social proof.
- **Past-sourcing examples.** Deferred by choice until real orders exist.

---

## Project layout

```
index.html
scripts/
  smoke.jsx                # SSR render test for every route
  run-smoke.mjs            # bundles it with esbuild, then runs it
  freight-check.mjs        # freight maths unit checks
src/
  main.jsx                 # root render + router
  App.jsx                  # routes, scroll reset
  styles.css               # all styling, design tokens at the top
  data/
    site.js                # brand, byline, nav, footer, SOURCING config
    services.js            # the 3 tiers + their form fields
    freight.js             # routes, rate card, cargo classes, divisor
  lib/
    money.js               # cents -> formatted currency
    sourcing.js            # request text, mailto/WhatsApp links, validation, POST
    freight.js             # chargeable weight maths (pure)
  components/
    Header.jsx  Footer.jsx  SeedImage.jsx
    FreightEstimator.jsx
  pages/
    Home.jsx  Shipping.jsx  Request.jsx  NotFound.jsx
```

## Known environment quirks

- **`git` is at `C:\Program Files\Git\cmd\git.exe`** but may not be on the PATH of a shell that
  was already open when it was installed. If `git` is "not recognized", prefix commands with
  `$env:PATH = "C:\Program Files\Git\cmd;" + $env:PATH`.
- **JSX is compiled by esbuild, not `@vitejs/plugin-react`** (see the comment in
  `vite.config.js`). The React plugin routes every transform through `@babel`, which lazily
  loads hundreds of small files from `node_modules`; on OneDrive one of them regularly gets
  locked mid-read and the whole app fails with `EBUSY: resource busy or locked`, leaving a blank
  page. esbuild is a single native binary, so there is nothing to lock. Trade-off: **no React
  Fast Refresh** — editing a component does a full page reload. The
  `@vitejs/plugin-react` entry in `package.json` is unused and can be removed on the next clean
  install.
- `vite.config.js` uses **polling** for the file watcher. On OneDrive, editors write via a temp
  dir + rename and watching those paths crashes the dev server with `EBUSY`.
- `.npmrc` + `pnpm-workspace.yaml` force a **hoisted** `node_modules`; pnpm's default
  symlink/junction layout breaks Node's ESM resolver on this path.
- Saving while the dev server is running can throw `ReplaceFileW EIO` — stop the server, save,
  restart (or just retry).
