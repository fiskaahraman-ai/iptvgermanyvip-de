# iptvgermanyvip.de: new project

- Status: **new project**, built by the domain pipeline (see ../../CLAUDE.md).
- Brand (domain without extension): **iptvgermanyvip**. Write it as a readable brand name (for example "exampleiptv" becomes "Example IPTV") and use exactly that spelling everywhere, and as the <Brand> argument of qa-check.
- Domain: **iptvgermanyvip.de**. Canonical URL: **https://www.iptvgermanyvip.de** (always www, playbook §13).
- WhatsApp number: **+212753936672** (wa.me link: https://wa.me/212753936672). Never show the number as visible text (QA rule); use it only in WhatsApp links.
- Number given on 2026-12-21 from numbers.md.
- Movie & series posters section: **YES, as a small horizontal auto-scrolling strip** (about 75% of sites have it, so they don't all look alike).
- Images: mix freely from the whole pool (C:\pr\aagent atoumiotn\images and all its subfolders, C:\pr\aagent atoumiotn\design-library, the public/ image folders of the projects in C:\pr\aagent atoumiotn\bases and C:\pr\aagent atoumiotn\finished-sites), a mix no other site has; be creative in the design.
- Channel/player screenshots: a horizontal scrolling strip with smaller images (never a big grid), lightbox on click.
- Training file: C:\pr\aagent atoumiotn\IPTV-SITE-PLAYBOOK.md
- Pipeline folder (<PIPELINE_DIR>): C:\pr\aagent atoumiotn

## Main session assignments (Dec 21 2026, owner: "start building both .de sites now")
- **What this site is:** the SELLER site for Germany.
  - It NEVER links to or mentions iptvstrafen4k.de, and never uses its keywords: strafe/strafen, illegal, legal, abmahnung, razzia, ermittlung, recht.
  - No Bundesliga / Sky / DAZN "alternative" or "günstiger als" angle (main-session decision, flagged to the owner).
  - Never state who holds channel rights; never "legal", "lizenziert", "offiziell", "autorisiert", "Partner", "sicher" as a promise, "risikofrei".
- **Research is done:** read C:\pr\aagent atoumiotn\site-brands\_research-de\iptvgermany-plan.md first (brand, pages, focus keywords, titles, metas) and build from it. Copy it into this project as keyword-map.md (SEO-SPEC §2 table format) and snippets-draft.md. Write competitor-gap.md (short, from the plan + your own check of the top results for "iptv deutschland", "iptv einrichten", "iptv abo preise"), seo-keywords.md, internal-links.md and snippets.md.
- **Brand:** **IPTV Germany VIP** (main spelling; qa-check brand). Variants only in alternateName, one FAQ, the About name sentence, alt text. Never imitate or mention germany-iptv4k.com / iptvgermany.com.
- **Language:** German only, native: `<html lang="de-DE">`, og:locale de_DE.
  - Sie-form.
  - Formats: prices "29,99 €", numbers "40.000+ Sender", dates "21. Dezember 2026".
- **Service facts (playbook §4, owner's service):** 40.000+ Live-Sender, 200.000+ Filme und Serien, 4K/FHD, EPG, Xtream Codes + M3U, 24/7 Hilfe per WhatsApp, kostenloser Test on request via WhatsApp, 5 Tage Rückerstattung for unresolved technical problems, 99,9 % Server-Verfügbarkeit.
  - Channel names (ARD, ZDF, RTL, ProSieben, Sat.1, VOX …) in text are allowed; logos are allowed per the owner's logo rule.
  - Never a relation claim.
- **Prices:** NOT confirmed by the owner yet. Research the EUR prices of 6-8 German-market IPTV sellers (3/6/12 months, 1 screen), write price-research.md with the median, and set this site's prices about at the median on 3 months and ~10 % under on 6 and 12. Screen pricing: 2 screens = 2 × 1 screen − 10 %; 3 screens = 2,5 × 1 screen.
  - Keep all prices in ONE config file (src/lib/plans.js) so the owner can change them in one place.
  - Show all 9 prices in the page text (schema rule).
  - Put the proposed prices in your final report: the main session sends them to the owner before upload.
- **Pricing UI:** 3 separate plan cards (3 / 6 / 12 Monate) with a 1/2/3-Geräte switch, never a table of rows. On the home page pricing comes 2nd or 3rd.
- **Legal pages:** Impressum + Datenschutz per C:\pr\aagent atoumiotn\site-brands\_research-de\LEGAL-PAGES-DECISION.md:
  - src/lib/legal.js with empty operator fields; empty fields are not rendered; no placeholder text;
  - email support@iptvgermanyvip.de plus the WhatsApp button;
  - IMPRESSUM-TODO.md.
  - Also /agb/ and /widerruf/: write a plain, standard German draft (Vertragsschluss per WhatsApp, Laufzeit, Zahlung, Widerrufsrecht 14 Tage with the Muster-Widerrufsformular, Hinweis zum vorzeitigen Erlöschen bei digitalen Inhalten mit Zustimmung). No invented company data (they read from legal.js). List "AGB and Widerruf: owner or lawyer to check" in IMPRESSUM-TODO.md.
  - All four legal pages are noindex,follow and out of the sitemap.
- **Logo:** ORIGINAL, per the logo section of LEGAL-PAGES-DECISION.md. Never use, copy, trace or recolour the "Germany IPTV PRO" files in images\.
- **Blog:** exactly 3 posts (iptv ruckelt, m3u playlist vs xtream codes, iptv bandbreite 4k).
- **Stack:** Next.js 16.5.3, React 19.3.1 (checked Dec 21 2026), JavaScript, App Router, static export, trailingSlash.
  - Technical skeleton from C:\pr\aagent atoumiotn\bases\player-hero-base.
  - Own class prefix `gv-`, own components, order, palette, fonts, copy, schema wording and image names.
- **Theme:** DARK.
  - Colours: page #131316 (anthracite), alt section #1B1B20, text #F3F1EC, main gold #F2C230 (buttons with dark text #131316), small accent red #D2202F (thin rules, small marks only, never big red areas).
  - Fonts: Urbanist (headings, variable: no weight array) + Albert Sans (body, variable: no weight array). Both have umlauts.
  - No glow, no neon.
- **Hero (Owner's rule 7, DESIGN-ARCHETYPES row 10): type C, strong 3D effect (CSS 3D, no Three.js needed).**
  - Layout: text centred on top (H1 + lead + 2 buttons side by side + a small facts row), and BELOW it a 3D "device stage": a TV, a tablet and a phone in CSS perspective, slightly rotated.
  - Each device frame shows a real image from the owner's library (images\devices, images\lifestyle, or another library image showing a TV/app screen; open them and pick sharp ones not listed in hero-used.md), transformed clearly (new crop, framing, grade) and renamed descriptively.
  - Motion: the stage tilts gently with pointer/scroll ONLY after the page is interactive (requestIdleCallback), via a small dynamic-imported script.
  - Static fallback: the same stage rendered flat as one WebP composite.
  - The LCP element is the H1 or the static composite image (< 150 KB, fetchpriority high), never a JS-dependent element.
  - Off under prefers-reduced-motion and on weak devices (deviceMemory ≤ 4 or hardwareConcurrency ≤ 4).
  - Reserve the hero images in hero-used.md at once with exact source paths.
- **Creative signature:**
  1. the 3D device stage;
  2. the signature element **"Gerät wählen, Anleitung starten"**: a device picker on home (after pricing) that jumps to the right setup guide with the first 3 steps shown inline (works without JS).
- **Port:** 3122.
- **Search Console:** verified by fiskaahraman@gmail.com; fiskaousama@gmail.com is added as Owner automatically (search-console-owners.md).

## Marketing DNA
- **Audience:** German-speaking households and Germans living abroad (Spain, Turkey, Mallorca …) who want deutsche Sender on Fire TV Stick, Smart TV or Android box and need clear steps in German.
- **Promise + proof:** IPTV Deutschland in minutes, with German setup guides for every device and German-speaking help on WhatsApp. Proof: step-by-step guides with real menu names, the free test before paying, the 5-day refund.
- **Enemy:** English-only setup pages, spam guides and sellers who leave the buyer alone after payment.
- **Levers:** ease (device picker, short steps), help (24/7 WhatsApp in German), risk reversal (kostenloser Test + 5 Tage Rückerstattung), clarity (all prices visible).
- **Framework:** BAB (before: an unsupported box; after: running in minutes; bridge: guide + help). Secondary: step lists.
- **Voice:** patient German technician, Sie-form.
  - Rules: menu names in quotes exactly as on the device; one step = one action; no hype words ("mega", "krass", "Hammer").
  - Example lines: "Öffnen Sie „Einstellungen" > „Mein Fire TV" > „Entwickleroptionen"." "Erst testen, dann entscheiden."
- **Offer framing:** 12 Monate as the main offer (lowest monthly price), kostenloser Test first.
- **Signature element:** "Gerät wählen, Anleitung starten" (see above).
- **CTA style:** calm and helpful: "Kostenlos testen", "Preise ansehen", "Anleitung öffnen".
- **Content angle:** setup-first; German channels; Germans abroad; fixing buffering and bandwidth.
- **Visual mood:** anthracite night, gold buttons, a thin red line; Urbanist + Albert Sans.
- **Snippet flavour:** device-and-step-led ("Fire TV Stick in 5 Schritten"), test-first.
- **Content formats (field M):** device step lists with screenshots, a compatibility table, a bandwidth table by resolution, a troubleshooting matrix, a channel category list, short FAQs.
  - Home order: hero → Preise → Gerät wählen (signature) → Deutsche Sender → So läuft der Test → Deutsches Fernsehen im Ausland → FAQ → CTA.
  - Intro style: what the reader gets in one sentence, then the first step.
- **Title pattern (MARKETING-DNA §6):** "<K>: <device or step hook>" without the brand on inner pages; home "<K>: <hook>" + the brand once at the end after " | " if it fits in 60 characters. Meta opens "IPTV Germany VIP: …" with the keyword once, a benefit and a call to action.
- **Title brand:** optional. Run qa-check with `--title-brand-optional`.

## Deployment: Vercel by CLI file upload (owner, Dec 22 2026)
- **How it was deployed:** with the Vercel token by file upload, NOT through the Git integration. The Vercel GitHub login connection was missing ("add a Login Connection to your GitHub account first").
- **The Vercel project has no Git link.** A push to GitHub does NOT deploy. The code stays on GitHub as usual.
- **Every future update:**
  1. Rebuild and pass all gates.
  2. Commit and push to GitHub.
  3. Deploy from the pipeline folder: `node scripts/vercel-deploy.mjs <folder> --files --redeploy` (uploads out/ as a new production deployment; domains and DNS stay as set).
- **Until when:** keep doing this until the owner reconnects GitHub in Vercel and the project is linked to its repo.

## Upgrade (owner, Dec 22 2026), more pages and visual rhythm
- **Brand keyword:** iptv germany
- Blog post count (owner exception, 2026-12-22): 6
- **Owner named this site:** work on it in place (finished-sites/iptvgermanyvip-de). Keep its .git folder, keep its live slugs (no URL of the live site may disappear without a reason), keep design, palette, fonts, prefix gv-, logo and prices.
- **Home:** focus stays "iptv deutschland". Add "iptv germany" as the main secondary, in natural German:
  - in the title or meta;
  - in one H2;
  - in the first 100 words;
  - in the hero image alt;
  - in the footer brand line.
- **Keywords:** research and map new pages, one focus keyword each, in keyword-map.md:
  - core: iptv anbieter deutschland, iptv abo, iptv kaufen, iptv test kostenlos (exists), iptv deutsche sender (exists as deutsche sender iptv);
  - devices and apps: iptv für fire tv stick (exists), iptv smart tv, iptv app, iptv box;
  - formats and quality: m3u liste deutsch, iptv 4k;
  - regions: iptv für deutsche im ausland (exists), iptv österreich, iptv schweiz.
  - "iptv germany" belongs to the home page only (no cannibalisation).
  - Never strafe / illegal / legal / Bundesliga / Sky / DAZN.
- **Target: 35+ indexable pages** (now 17):
  - **Device guides:** Fire TV Stick (exists), Samsung, LG, Android TV, Android Box (exists), Apple TV, MAG, Formuler, iPhone/Android (Handy), PC/Mac; /iptv-smart-tv/ becomes the Smart TV overview.
  - **App guides:** IPTV Smarters, TiviMate, IBO Player, Smart IPTV, with an /iptv-app/ hub comparing them.
  - **Channel pages by group:** ARD/ZDF and the public channels, RTL group, ProSiebenSat.1 group, news and documentaries, kids (the hub exists).
  - **DACH:** Austria, Switzerland.
  - **Commercial:** iptv anbieter deutschland, iptv kaufen / iptv abo, iptv 4k, m3u liste deutsch, iptv box.
  - **Blog:** 6 posts: ruckeln (exists), EPG, Bandbreite (exists), M3U vs Xtream (exists), VPN, beste IPTV-App 2027. The VPN post is about speed, privacy and access abroad only, never hiding anything.
  - **Content:** every page unique and researched (research-notes), information gain named. No thin pages, no padding.
- **Visual rhythm (Owner's rule 12):**
  - Break text walls into cards, tables, step lists, accordions and comparison grids. No text block over ~150 words without a visual break.
  - At least 1 relevant image per ~300 words; every device or app guide at least 3 images.
  - **Library images:**
    - movie/series posters (owner OK on this site; never from images\posters\_risky): one small posters marquee strip on home or the channel hub;
    - a channel logo grid (official logos from clean sources, Wikimedia Commons SVG; plain alts "<Brand> Logo");
    - device photos;
    - app screenshots without personal data;
    - setup step images.
  - Where no real step screenshot exists, a hand-drawn SVG menu-path diagram (e.g. "Einstellungen > Mein Fire TV") is allowed as a visual break, labelled as a diagram. Never AI. List every missing real-image spot in the final report.
- **Headings:** plan H3s become "IPTV Abo für 3 Monate" etc.; every H2/H3 descriptive.
- **Speed and checks:** Lighthouse mobile ≥ 90 and LCP ≤ 2.5 s stay. Posters, logos and images are lazy and small; nothing heavy above the fold except the existing hero.
- **Deploy:** by CLI (see the Deployment section above). The builder does NOT deploy, push or commit; the main session does.
