# Circuit & Glass Repair

A static website for an independent phone, tablet and laptop repair bench: a price guide with turnaround
times, how a repair works, and a repair quote enquiry form. The business, its address and its prices are
fictitious sample content for the Jamstacks gallery; replace them with your own.

Local development requires Node 24 or later and npm. Run `npm ci` and `npm run dev`, or `npm run check`
for the tests, typecheck and static export.

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Hero with the exploded-view drawing, the three repair families, turnaround rail, promises, steps, Find the bench, quote band |
| `/repairs/` | The price guide: every repair with price range, turnaround, stock stamp; family and device filters |
| `/how-it-works/` | Five steps, parts grades, warranty and data, swollen-battery safety, FAQ |
| `/contact/` | Repair quote enquiry: hosted support form when configured, visible email always |
| `/404.html` | "This page didn't survive the drop." |

## Make it yours

| What you want to change | Where |
| --- | --- |
| Business name | `site.config.json` → `name` (header, footer, titles and structured data all read it) |
| Email, phone, address, landmark sentence, hours, warranty days, board diagnostic fee | `content/business.ts` → `business` |
| Prices, turnaround, stock, adding or removing repairs | `content/repairs.ts` → `repairs` (see below) |
| Which six repairs hang on Home's turnaround rail | `content/repairs.ts` → `homeRail` |
| Family names and summaries | `content/repairs.ts` → `families` |
| Home headline, introduction and section copy | `app/page.tsx` (e.g. `<Hero.Heading>`) |
| Price guide heading and the "What a guide price covers" clauses | `app/repairs/page.tsx` |
| Steps, parts grades, warranty clauses, safety panel, FAQ | `app/how-it-works/page.tsx` |
| Contact heading, introduction and "What to put in your message" list | `content/business.ts` → `business.enquiries` |
| 404 copy | `app/not-found.tsx` |
| Footer disclaimer and nav | `components/site-footer.tsx` |
| Colours, fonts, textures | `app/tailwind.input.css` |
| Artwork | `components/art/` (exploded view, bench art, icons) |
| Structured data | `lib/structured-data.ts` (derived from content; no copy to edit) |

### The price guide (`content/repairs.ts`)

Each repair has:

| Field | Meaning |
| --- | --- |
| `id` | Unique kebab-case id, also the row anchor (`/repairs/#phone-battery`). Keep it stable. |
| `family` | `screen`, `battery` or `board` |
| `devices` | One or more of `phone`, `tablet`, `laptop` |
| `name`, `summary`, `note?` | Visible copy, written out in full |
| `priceFrom`, `priceTo?` | Whole US dollars, parts and labour included. Leave out `priceTo` for a fixed price. |
| `turnaround` | `{ min, max, unit }` with unit `minutes`, `hours` or `business-days` |
| `whileYouWait` | Shows "While you wait" or "Leave it with us" |
| `availability` | `in-stock`, `order-in` ("Part ordered on quote") or `paused` (greyed out, no price, left out of the schema) |

Home's from-prices, fastest turnarounds, repair counts and the rail positions are all calculated from
this list. A common edit, such as putting `laptop-display-panel` back `in-stock` with `priceTo: 499`,
needs no other file. `npm test` validates ids, references, price and turnaround bounds, and names
the repair to fix when something is wrong.

### Hours and the open-now badge

`business.hours` holds seven same-day intervals in `site.config.json`'s `timeZone`
(`America/Los_Angeles`). The badge and "today" highlight are computed in the browser and refresh
every minute; static and no-JavaScript output shows "See opening hours". Overnight hours are not
supported. Leave `phone` blank to hide every phone row; leave `address.street` blank to hide Find the
bench and the map; leave `hours` empty to hide the hours table and badge.

## Design

"Exploded view on the anti-static mat": devices drawn as service-manual exploded diagrams on a dotted
ESD bench mat, with chamfered plates, copper traces and repair tags. Fonts are Chakra Petch (display),
IBM Plex Sans (body) and IBM Plex Mono (prices, codes), self-hosted from Fontsource under the SIL Open
Font License. Each section sits on a different bench surface with its own edge: a bare circuit
board with castellated half-hole edges (Home's repair families), an oscilloscope screen under a ribbon
cable with snap-off mouse bites (turnaround rail), a screw-sorting project mat (steps), a cutting mat with
angle guides (Find the bench, Contact) and a tear-off ticket edge (quote bands). Inner page heads are
framed as engineering drawing sheets with a title block; the price guide has ring-binder punch holes.
These live in `components/decor.tsx` and the "Bench decorations" block of `app/tailwind.input.css`, and
are hidden in print. The artwork contains no business name or contact details; the name shown on the site is
live text from `site.config.json`.

## Appearance and optional local-business features

The starter uses system fonts, neutral Tailwind v4 tokens and the published `jamstacks` package's
ThemeProvider, ThemeScript and DarkModeToggle. No font download or font licence file is needed for
system fonts. Each designed template chooses and documents self-hosted font packages and their licences.
Utilities live in components; colours originate in CSS tokens with light, automatic-dark and explicit-dark
values plus `@theme inline` mappings. Keep the hosted form's primary fill dark enough for white text.
Keyboard focus, reduced motion and print styles are included. The footer credit is yours to keep,
reword or remove.

For a business with visiting hours, add address/directions/hours to typed content, set the IANA `timeZone`
in site.config.json and use optional `GoogleMap`, `TimeZoneNote` and `OpenBadge` components. GoogleMap
accepts an address and descriptive title; map helpers need no key. `OpenBadge` accepts seven
`OpeningHours` records, uses the business zone and refreshes each minute in the browser; static/no-JS
output is neutral. Same-day intervals only: overnight hours fail validation and need a tested extension
before use. The baseline home page does not load a map or assert opening hours.

## Public configuration

```json
{
  "name": "Business name",
  "description": "Public description",
  "domain": "next-business-minimal.jamstacks.net",
  "timeZone": "America/New_York",
  "jamstacks": { "siteId": "", "cdnUrl": "https://cdn.jamstacks.net" }
}
```

The starter itself leaves domain/timeZone unset. Gallery templates use their folder name plus
`.jamstacks.net`; customers replace the demo domain with their own. Do not invent canonical URLs when
the deployed address is unknown.

| Environment variable | Public build-time meaning |
| --- | --- |
| `JAMSTACKS_SITE` | Website ID; blank retains file default, absent ID gives email fallback |
| `NEXT_PUBLIC_JAMSTACKS_CDN_URL` | CDN asset base; default `https://cdn.jamstacks.net` |
| `NEXT_PUBLIC_SITE_DOMAIN` | Hostname overriding config domain |
| `SITE_TIME_ZONE` | IANA zone overriding config timeZone |
| `PAGES_BASE_PATH` | Project path such as `/preview`; blank for custom domain/root |
| `PAGES_BASE_URL` | Actual Pages origin and path; takes precedence for canonical URLs |
| `JAMSTACKS_ALLOW_LOCAL_CDN` | Explicit localhost-only testing opt-in; disallowed in Actions |

Copy .env.example to .env.local for Next.js local work. All listed values are public. Never add tokens,
SMTP credentials or publishing keys. Newer dependencies should stay within reviewed majors; update
package.json and package-lock.json together, then run the full checks.

## Contact contract

The real `<jamstacks-support-form>` host and one `{cdn}/sites/{siteId}/embed.js` bootstrap appear only
on Contact when configured. Without a site ID there is no embed host/request. Email remains visible
in either case. The hosted runtime owns name/email/message fields, validation, submission and results.
Never register the element locally, substitute a form or intercept submission. Contact navigation uses
full document loads via SiteLink because the runtime has no remount API. Copy must describe an enquiry,
not a confirmed booking/order/payment; no attachments or extra input fields.

For local Jamstacks development, configure an explicit local CDN URL and
`JAMSTACKS_ALLOW_LOCAL_CDN=1`; remote builds reject localhost. A locally loaded component does not prove
real message delivery. Test delivery separately against a configured site/backend.

## Checks and preview

```sh
npm run check
PAGES_BASE_PATH=/preview PAGES_BASE_URL=https://owner.github.io/preview npm run build
npm start -- --base /preview --port 3000
```

Tests cover config/provisioner compatibility, embed state, content rules, optional opening hours,
and structured-data escaping. Typecheck uses Next's generated route types.
When changing the Contact integration, base paths or canonical URLs, check the exported HTML and
sitemap. Verify both configured and unconfigured Contact with the corresponding build settings.
Test light/dark at desktop and mobile widths, keyboard navigation, unknown routes, repeated Contact
navigation and any added browser interactions. Return to a normal build before capturing final assets.

## GitHub Pages deployment

`.github/workflows/pages.yml` uses npm ci, tests, typecheck and static export. It preserves Jamstacks'
`provisioning_id` dispatch input
and correlated run name. It builds pull requests without deploying, and publishes main/manual runs.
Configure Pages to use GitHub Actions. GitHub ignores a CNAME file for Actions deployments, so do not
add public/CNAME; the custom domain is a repository setting. The workflow sets it before building
when a `PAGES_ADMIN_TOKEN` secret is available (a fine-grained token with Administration and Pages
write access to the repository, e.g. as an organisation secret). The domain is the `SITE_DOMAIN`
variable, else site.config.json's `domain`, else `<repo-name>.jamstacks.net` for JamstackTemplates
repositories. Once the domain is set and its certificate is issued, a later deploy also enforces HTTPS.
Without the secret the step only prints a notice; set the custom domain and HTTPS in Settings → Pages.
DNS is managed separately; for template demos the CNAME targets `jamstacktemplates.github.io`.

## Content Security Policy

A host-level CSP must permit same-origin Next.js scripts/assets, the inline theme bootstrap (using an
appropriate hash/nonce policy), the configured Jamstacks CDN scripts/assets and the published form's
API connection origin. Derive actual directives from the deployed component. Optional maps require
`frame-src https://www.google.com`. Apply CSP at the host; static export cannot set response headers
through a running Next.js server. Do not put private credentials into CSP or relax policies blindly.

## Publishing assets and structure

`app/`, `components/`, `content/`, `lib/` and `types/` are the website. `scripts/` includes static
preview and verification, `tests/` covers customer behavior, and `.github/` supplies deployment.
`jamstacks/` is removable gallery-only source metadata. Ordinary builds, tests and Pages work after
it is deleted. To publish a gallery template, create [its manifest](jamstacks/README.md) and capture
genuine screenshots before running its separate publishing test:

```sh
node /home/mythz/src/mythz/jamstacks.net/tools/template-screenshots/capture.mjs \
  --template /path/to/next-type-style --modes light,dark --executable /usr/bin/chromium
node --test jamstacks/config.test.mjs
```

Before publication: replace neutral content and shell; validate industry data/schema and all links;
choose licensed fonts; verify both themes/base-path/embed states; create a neutral 1200×630 public/og.png
from the finished design and wire metadata; replace the icon; generate gallery captures and validate;
confirm domain/Pages settings and HTTPS; remove `plan/` and `.claude/skills/` after review. The website must not import or
link the planning folder. No stock screenshot or OG image is supplied as if it were final.
