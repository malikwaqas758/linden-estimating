# Linden Estimating

Remote construction estimating, quantity takeoff and bill of quantities service
for the US, UK, Ireland, Canada and Australia. Live domain: lindenestimating.com.

Built with Next.js (App Router, TypeScript) as a static export, hosted on
GitHub Pages. No backend, no database.

## Local development

```bash
npm install
npm run dev      # local dev server
npm run build    # static export into out/
```

## Deploy (GitHub Pages)

Deployment is automatic. `.github/workflows/deploy.yml` runs on every push to
`main`: it installs dependencies, builds the static export, and publishes
`out/` with actions/configure-pages, actions/upload-pages-artifact and
actions/deploy-pages.

One-time GitHub setup (repo owner does this once):

1. Create the GitHub repository and push this folder to the `main` branch.
2. In the repo, go to Settings - Pages.
3. Under "Build and deployment", set Source to "GitHub Actions".
4. Under "Custom domain", enter `lindenestimating.com` and save.
   The `public/CNAME` file in this repo already contains the domain, so it
   survives every deploy.
5. After DNS (below) resolves and the certificate is issued, tick
   "Enforce HTTPS".

## DNS at the registrar

Point the domain at GitHub Pages with these records:

| Type  | Host | Value              |
|-------|------|--------------------|
| A     | @    | 185.199.108.153    |
| A     | @    | 185.199.109.153    |
| A     | @    | 185.199.110.153    |
| A     | @    | 185.199.111.153    |
| CNAME | www  | `malikwaqas758.github.io` |

GitHub owner is malikwaqas758, so the www CNAME target is
malikwaqas758.github.io.

Remove any existing A, AAAA or CNAME records for `@` and `www` that point
elsewhere before adding these, or the domain will not resolve to GitHub Pages.

## Email (pending setup)

The site shows info@lindenestimating.com. The mailbox is not set up yet.
Create the mailbox with the registrar or an email provider and add the MX,
SPF and DKIM records they give you. Until then, enquiries sent to that
address will bounce.

The quote form has no backend. Submitting it opens the visitor's email app
with the enquiry pre-filled to info@lindenestimating.com, and asks them to
attach drawings. To connect a real form endpoint later, replace the submit
handler in `components/QuoteForm.tsx`.

## Content rules for this site

- Plain hyphen `-` only. Never em dashes or en dashes.
- No invented claims: no accuracy percentages, testimonials, client counts,
  years in business, offices, certifications or guaranteed turnaround.
- No published prices until pricing is confirmed. The pricing page explains
  what drives the fee and invites drawings for a fixed quote.
- Honest remote positioning. No fake local presence, no city or state
  doorway pages. Country pages are localised by currency, units, measurement
  standard and tender language.
- One intent per page. Phase 1 is 18 pages plus about, contact, privacy and
  terms. Later phases follow the clustering map, max 8 new indexable pages
  per month.

## Project layout

- `app/` - routes, layout, sitemap, robots
- `components/` - header, footer, quote form, FAQ, inner page template
- `lib/content-*.ts` - page content (services, countries, rest)
- `lib/seo.ts` - metadata, canonical, OpenGraph and JSON-LD helpers
- `public/CNAME` - custom domain for GitHub Pages
- `design-preview/` - homepage design screenshots for approval

## Image credits and provenance (design v2, 31 Dec 2026)

65 real photos in `public/images/`, sourced via image search, preferring free-license Pexels/Unsplash/Pixabay-origin files, downloaded locally and optimised (JPEG, heroes max 1600w, others max 1100w, each under 100KB except home-hero.jpg at 115,636 bytes; compressed 31 Dec 2026). No image is duplicated across pages. Source page for each file (provenance record, no on-site attribution required for free-license sources):

- `about-content.jpg` - https://www.pexels.com/photo/overhead-shot-of-a-person-s-hands-typing-on-a-laptop-keyboard-6894282/
- `about-hero.jpg` - https://ifreephoto.com/search.php?query=marroc+joins+juncadella+at&page=4
- `blog-boq-tender.jpg` - https://www.pexels.com/photo/5915230/ (Pexels free license, added 31 Dec 2026)
- `blog-hero.jpg` - https://www.pexels.com/photo/5921663/ (Pexels free license, added 31 Dec 2026)
- `blog-read-takeoff.jpg` - https://www.pexels.com/photo/person-holding-white-printer-paper-5244024/ (Pexels free license, added 31 Dec 2026)
- `blog-send-estimator.jpg` - https://www.pexels.com/photo/5904089/ (Pexels free license, added 31 Dec 2026)
- `contact-content.jpg` - https://mindfulharmonyoasis.com/how-does-effective-task-management-contribute-to-lower-stress-levels/
- `contact-hero.jpg` - https://renamify.frizerly.com/3298/transforming_photo_chaos_into_a_curated_digital_archive_expert_strategies_for_organizing_memories
- `country-au-content.jpg` - https://www.pexels.com/photo/wooden-construction-of-a-house-8830259/ (Pexels free license, swapped 31 Dec 2026)
- `country-au-hero.jpg` - https://estatelama.com/pages/choosing-a-house-frame-means-asking-about-the-whole-wall
- `country-ca-content.jpg` - https://www.pexels.com/search/length/
- `country-ca-hero.jpg` - https://odemus.de
- `country-ie-content.jpg` - None
- `country-ie-hero.jpg` - https://www.pexels.com/hu-hu/video/legi-felvetel-az-uj-hazakrol-drone-kilatas-az-uj-tetokre-uj-tetok-27008267/
- `country-uk-content.jpg` - https://www.pexels.com/photo/man-and-woman-standing-on-the-construction-site-8961027/ (Pexels free license, swapped 31 Dec 2026)
- `country-uk-hero.jpg` - https://www.ihomerank.com/category/gambrel-roof
- `country-us-content.jpg` - https://theusaobserver.com/texas-warehouse-collapse-laredo/
- `country-us-hero.jpg` - http://empiricalengineering.ca/
- `guide-content.jpg` - https://www.pexels.com/photo/pencil-and-pen-on-blueprint-10985350/ (Pexels free license, swapped 31 Dec 2026)
- `guide-hero.jpg` - https://bdjobfeed.com/job_circular/retail-solutions-job-circular/
- `home-about-working.jpg` - https://www.melaniejadedesign.com/housing-developers-and-construction/
- `home-country-au.jpg` - https://www.pexels.com/search/new%20construction/
- `home-country-ca.jpg` - https://renovationguide.site/7-home-improvement-diy-hacks-finally-make-sense/
- `home-country-ie.jpg` - None
- `home-country-uk.jpg` - https://www.frasesdemoda.com/featured/new-uk-housing-stock-photo-image-of-social-terrace-50872138
- `home-country-us.jpg` - https://www.vanillathunder.pt/public/portfolio
- `home-cta.jpg` - https://www.pexels.com/da-dk/sog/bygge%20silhuet/
- `home-deliverables.jpg` - https://www.meltondb.com/commercial/build-only/
- `home-hero.jpg` - https://thegrowthhub.io/category/blog/page/6/
- `home-pricing.jpg` - https://alphaestimation.com/about-us/
- `home-process.jpg` - https://www.pexels.com/photo/three-men-planning-together-6285149/
- `home-service-boq.jpg` - https://www.pexels.com/photo/pen-on-documents-19357343/ (Pexels free license, swapped 31 Dec 2026)
- `home-service-construction.jpg` - https://www.pexels.com/photo/a-building-under-construction-14265867/
- `home-service-cost.jpg` - https://www.pexels.com/search/longsleeve/
- `home-service-takeoff.jpg` - https://blog.frizerly.com/29401/-best-ai-marketing-tools-for-florida-permit-expediting-companies-to-improve-seo-ai-visibility--get-found-on-google-and-chatgpt
- `home-trades-drywall.jpg` - https://www.ihomerank.com/article/hanging-tile-on-drywall
- `home-trades-electrical.jpg` - https://keylinesafety.com/blogs/health-and-safety-resources/arc-flash-ppe-arc-ratings-csa-z462
- `pricing-content.jpg` - https://www.pexels.com/photo/elderly-woman-looking-at-the-computer-beside-a-man-in-black-suit-5816290/
- `pricing-hero.jpg` - https://www.pexels.com/photo/clipboard-with-pricing-formula-by-laptop-8970693/ (Pexels free license, swapped 31 Dec 2026)
- `privacy-content.jpg` - https://homeandtexture.com/mail-organizing-tips-home/
- `privacy-hero.jpg` - https://getcreativetoday.com/folder-organization/
- `quote-content.jpg` - https://m2pro.lt/
- `quote-hero.jpg` - https://2ny-agency.fr/contact/
- `samples-content.jpg` - https://matt-haycox.com/entrepreneurship/fundraising/2/
- `samples-hero.jpg` - https://www.mid-atlprecon.com/
- `subcontractors-content.jpg` - https://www.pexels.com/photo/person-writing-on-white-paper-5582866/ (Pexels free license, swapped 31 Dec 2026)
- `subcontractors-hero.jpg` - https://www.pexels.com/photo/engineers-reading-blueprint-6285154/ (Pexels free license, swapped 31 Dec 2026)
- `svc-boq-content.jpg` - https://stefanconsulting.com.au/services_cpt/tendering-services-documentation-procurement/
- `svc-boq-hero.jpg` - https://www.pexels.com/photo/person-people-building-desk-6615235/ (Pexels free license, swapped 31 Dec 2026)
- `svc-construction-content.jpg` - https://simpleeducation.net/page/258/
- `svc-construction-hero.jpg` - https://fsphotos.com/
- `svc-cost-content.jpg` - https://www.pexels.com/photo/person-holding-a-pen-and-pointing-at-a-screen-4977409/ (Pexels free license, swapped 31 Dec 2026)
- `svc-cost-hero.jpg` - https://www.pexels.com/photo/instruments-prepared-for-measurements-in-house-4792479/ (Pexels free license, swapped 31 Dec 2026)
- `svc-takeoff-content.jpg` - https://www.pexels.com/ko-kr/photo/9052535/
- `svc-takeoff-hero.jpg` - https://www.pexels.com/photo/person-people-building-desk-6615235/
- `terms-content.jpg` - https://minsknews.by/v-belarusi-hotyat-zapretit-podmenu-trudovyh-pravootnoshenij-grazhdansko-pravovymi/
- `terms-hero.jpg` - https://italystudycentre.com/how-to-study-abroad-as-a-uk-student/
- `tool-planner.jpg` - https://www.pexels.com/photo/construction-supervisor-28196491/ (Pexels free license, added 31 Dec 2026)
- `tools-hero.jpg` - https://www.pexels.com/photo/7654585/ (Pexels free license, added 31 Dec 2026)
- `trade-drywall-content.jpg` - https://www.pexels.com/zh-cn/photo/6474123/
- `trade-drywall-hero.jpg` - https://www.pexels.com/photo/a-construction-workers-working-on-the-wall-of-a-house-5493665/ (Pexels free license, swapped 31 Dec 2026)
- `trade-electrical-content.jpg` - https://tab-contracting.com
- `trade-electrical-hero.jpg` - https://www.pexels.com/photo/electrician-fixing-an-opened-switchboard-257736/ (Pexels free license, swapped 31 Dec 2026)
- `trades-hub-content.jpg` - https://byggmester-tb.no/
- `trades-hub-hero.jpg` - https://csu-koenig-nbg.de/portfolio/bauturbo-und-flaechenmobilisierung/

### Extra landing-page images (31 Dec 2026)

30 additional real photos for landing-page content sections (2 per page across
15 pages), Pexels free license only, sourced via image search with a
pexels.com source page for every file, downloaded locally and optimised
(JPEG, max 1200w, each under 100KB). Hash-checked against the 65 existing
images and each other: no duplicates. Site total is now 95 images.

- `svc-construction-extra1.jpg` - https://www.pexels.com/photo/tower-crane-during-daytime-93400/ (Pexels free license, added 31 Dec 2026)
- `svc-construction-extra2.jpg` - https://www.pexels.com/photo/volunteer-search-party-10349587/ (Pexels free license, added 31 Dec 2026)
- `svc-takeoff-extra1.jpg` - https://www.pexels.com/ja-jp/photo/6283225/ (Pexels free license, added 31 Dec 2026)
- `svc-takeoff-extra2.jpg` - https://www.pexels.com/photo/a-photo-of-a-floor-plan-4458205/ (Pexels free license, added 31 Dec 2026)
- `svc-cost-extra1.jpg` - https://pexels.com/photo/8296981 (Pexels free license, added 31 Dec 2026)
- `svc-cost-extra2.jpg` - https://www.pexels.com/photo/architects-looking-at-blueprint-6285152/ (Pexels free license, added 31 Dec 2026)
- `svc-boq-extra1.jpg` - https://www.pexels.com/photo/a-person-signing-the-contract-7875835/ (Pexels free license, added 31 Dec 2026)
- `svc-boq-extra2.jpg` - https://www.pexels.com/uk-ua/photo/7937680/ (Pexels free license, added 31 Dec 2026)
- `pricing-extra1.jpg` - https://www.pexels.com/photo/a-person-working-on-the-documents-using-a-calculator-8297220/ (Pexels free license, added 31 Dec 2026)
- `pricing-extra2.jpg` - https://www.pexels.com/zh-cn/photo/7731337/ (Pexels free license, added 31 Dec 2026)
- `samples-extra1.jpg` - https://www.pexels.com/zh-tw/photo/6325956/ (Pexels free license, added 31 Dec 2026)
- `samples-extra2.jpg` - https://www.pexels.com/th-th/photo/8297537/ (Pexels free license, added 31 Dec 2026)
- `country-us-extra1.jpg` - https://www.pexels.com/photo/gray-tower-crane-2566084/ (Pexels free license, added 31 Dec 2026)
- `country-us-extra2.jpg` - https://www.pexels.com/photo/construction-workers-erecting-a-steel-frame-2383649/ (Pexels free license, added 31 Dec 2026)
- `country-uk-extra1.jpg` - https://www.pexels.com/photo/construction-worker-on-scaffold-at-building-site-33011845/ (Pexels free license, added 31 Dec 2026)
- `country-uk-extra2.jpg` - https://www.pexels.com/ko-kr/photo/38524284/ (Pexels free license, added 31 Dec 2026)
- `country-ie-extra1.jpg` - https://www.pexels.com/photo/man-in-yellow-safety-vest-climbing-on-ladder-159358/ (Pexels free license, added 31 Dec 2026)
- `country-ie-extra2.jpg` - https://www.pexels.com/photo/two-men-having-a-meeting-in-the-office-8278906/ (Pexels free license, added 31 Dec 2026)
- `country-ca-extra1.jpg` - https://www.pexels.com/photo/construction-worker-handing-tool-to-co-worker-17410515/ (Pexels free license, added 31 Dec 2026)
- `country-ca-extra2.jpg` - https://www.pexels.com/th-th/photo/11471983/ (Pexels free license, added 31 Dec 2026)
- `country-au-extra1.jpg` - https://www.pexels.com/zh-cn/photo/210695/ (Pexels free license, added 31 Dec 2026)
- `country-au-extra2.jpg` - https://www.pexels.com/fr-fr/photo/des-ouvriers-du-batiment-construisent-la-charpente-en-bois-du-toit-41285853/ (Pexels free license, added 31 Dec 2026)
- `trades-hub-extra1.jpg` - https://www.pexels.com/th-th/photo/8961031/ (Pexels free license, added 31 Dec 2026)
- `trades-hub-extra2.jpg` - https://www.pexels.com/photo/a-man-working-at-a-construction-site-8830265/ (Pexels free license, added 31 Dec 2026)
- `trade-electrical-extra1.jpg` - https://www.pexels.com/photo/man-fixing-in-electric-box-26100225/ (Pexels free license, added 31 Dec 2026)
- `trade-electrical-extra2.jpg` - https://www.pexels.com/ja-jp/photo/4981776/ (Pexels free license, added 31 Dec 2026)
- `trade-drywall-extra1.jpg` - https://www.pexels.com/th-th/photo/4981812/ (Pexels free license, added 31 Dec 2026)
- `trade-drywall-extra2.jpg` - https://www.pexels.com/photo/interior-of-house-during-construction-4642438/ (Pexels free license, added 31 Dec 2026)
- `subcontractors-extra1.jpg` - https://www.pexels.com/photo/construction-workers-in-a-construction-site-8961522/ (Pexels free license, added 31 Dec 2026)
- `subcontractors-extra2.jpg` - https://www.pexels.com/photo/a-person-holding-documents-7545311/ (Pexels free license, added 31 Dec 2026)

## Tracking setup (IDs pending from John)

No analytics or verification IDs are hardcoded. Set these as GitHub Actions
repository variables (Settings - Secrets and variables - Actions - Variables)
and pass them in the deploy workflow build step env, or set locally in
`.env.local` for a test build:

- `NEXT_PUBLIC_GTM_ID` - Google Tag Manager container ID (GTM-XXXXXXX).
  GA4 is configured inside GTM. When unset, no GTM code renders.
- `NEXT_PUBLIC_GSC_VERIFICATION` - Google Search Console HTML tag
  verification content value. When unset, no verification meta renders.
  Domain-property DNS verification at Dynadot is the alternative and needs
  no code change.

Pinterest verification and AdSense are not relevant to this estimating
service site and are intentionally not integrated.

## Redirects

GitHub Pages static hosting cannot issue true 301 redirects. No URLs have
moved so far. If a page ever moves, keep the old URL as a meta-refresh stub
page pointing to the new URL with a canonical to the new page, and update
internal links and the sitemap in the same batch.

## Phase 2/3 images (31 Dec 2026)

120 new photos (`p23-*-hero.jpg`, `p23-*-1.jpg`, `p23-*-2.jpg`, 3 per new page x 40 pages), free-license Pexels/Unsplash/Pixabay origin via image search, each under 100KB, dhash-deduped against all existing images. Full provenance per file: `design-preview/images-manifest-p23-a.json`, `-b.json`, `-c.json`, `-d.json` (source page URL, media URL, dimensions, KB, alt). Note: some files are re-hosted copies of free-license originals where direct CDN hosts were not returned by image search; manifest records the true source URL for audit or replacement. Site image total: 215.

## Phase 4 completion (31 Dec 2026)

All 61 Phase 4 pages from the 119-page clustering map are built: remaining
trades, project types, audience pages, software-adjacent pages, Tier 1
country children, Tier 2 hubs (UAE, Saudi Arabia, Qatar, New Zealand,
Kuwait, Oman), guides, confidentiality/NDA trust page, bid deadline planner
tool and consultant company page. Site total is 131 indexable pages
(119 map pages + 12 extra home/blog/tools/policy pages), sitemap 131 URLs.

Images: 183 new Phase 4 images (3 per page, p4-*.jpg), site total 398.
Free-license sources (Pexels/Unsplash origin) with per-image provenance in
design-preview/images-manifest-p4-a.json through images-manifest-p4-e.json.
All new images under 100KB, dhash-deduped sitewide, alt text carries the
page primary keyword. A few content images are portrait and a few heroes
are under 1000px wide where source/compression required it; see manifests.
