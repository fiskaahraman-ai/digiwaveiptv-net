# digiwaveiptv.net: new project

- Status: **new project**, built by the domain pipeline (see ../../CLAUDE.md).
- Brand (domain without extension): **digiwaveiptv**. Write it as a readable brand name (for example "exampleiptv" becomes "Example IPTV") and use exactly that spelling everywhere, and as the <Brand> argument of qa-check.
- Domain: **digiwaveiptv.net**. Canonical URL: **https://www.digiwaveiptv.net** (always www, playbook §13).
- WhatsApp number: **+212753936672** (wa.me link: https://wa.me/212753936672). Never show the number as visible text (QA rule); use it only in WhatsApp links.
- Number given on 2026-12-22 from numbers.md.
- Movie & series posters section: **YES, as a small horizontal auto-scrolling strip** (about 75% of sites have it, so they don't all look alike).
- Images: mix freely from the whole pool (C:\pr\aagent atoumiotn\images and all its subfolders, C:\pr\aagent atoumiotn\design-library, the public/ image folders of the projects in C:\pr\aagent atoumiotn\bases and C:\pr\aagent atoumiotn\finished-sites), a mix no other site has; be creative in the design.
- Channel/player screenshots: a horizontal scrolling strip with smaller images (never a big grid), lightbox on click.
- Training file: C:\pr\aagent atoumiotn\IPTV-SITE-PLAYBOOK.md
- Pipeline folder (<PIPELINE_DIR>): C:\pr\aagent atoumiotn

## Batch of 7 (owner, 2026-12-22): assignment by the main session
- **Focus keyword (home):** digiwave iptv
- **Brand keyword:** digiwave iptv
- **Secondary keywords / brand variants:** digiwavetv (owner) and more variants: research them (digi wave iptv, digiwave tv, digiwave iptv 4k...). Map every variant in keyword-map.md. Variants never in titles, H1s or metas; they go in H2s, body, one FAQ, alt text and schema alternateName, naturally.
- **Country / language / currency:** NOT GIVEN: find it from keyword research (where "digiwave iptv" / "digiwavetv" are searched and sold most), write the choice + evidence first in RESEARCH-SUMMARY.md, then build for that country.
- **Site type:** seller. **Page minimum:** 30 indexable pages (rule 12). Blog: exactly 3 articles.
- **Prices:** after the country choice: playbook §3 (USD) for the USA; otherwise research local prices in the local currency and log them in price-research.md.
- **Search Console owner:** fiskaousama@gmail.com
- **Hero (rule 7, DESIGN-ARCHETYPES row 17):** type **A animated hero image**; layout: full-bleed photo, text + buttons BOTTOM-LEFT on a solid dark panel (not on the bare photo); effect: CSS scroll-driven parallax (the photo moves slower than the page) + a slow fade of the panel after first paint; off under reduced motion. Media from the owner's library first (images\, C:\pr\websits copies), Pexels/Unsplash only if nothing fits; never a hero already in hero-used.md.
- **Theme (reserved in design-used.md):** DARK page: deep indigo #14123A (alt #1B1948), main mint #3BE0B0 (dark text on mint buttons), white text. Fonts: Geologica (headings) + Commissioner (body).
- **Marketing DNA:** draft it yourself after the competitor research (MARKETING-DNA.md), check the registry so no other site (this batch included: surfi-ptv.ca, primo-iptv.us, ontario-iptv.shop, bossiptv4k.us, voisiptv.vip, fluxiptv.vip, digiwaveiptv.net) shares audience + promise + voice, write it here and append the registry row. Own title pattern (MARKETING-DNA §6), unlike every other site.
- **Images:** never use files whose names carry another brand (e.g. "Primo IPTV ...", "Dream4k", "Trendyscreen", "Genova", "Flash4k"): their source is another seller. One site per image (images-used.md + dHash).

## Owner decision (2026-12-25): BUILD, no skipping
- **Country:** Canada, English (en-CA, Canadian spelling), prices in CAD. Focus keyword (home) and brand keyword: **digiwave iptv**.
- Prices: research the Canadian market in price-research.md; your own CAD prices, different from surfi-ptv.ca (C$39/55/75, per-month display) and ontario-iptv.shop (C$49/75/109, plan total + per week). Pick a third display style.
- Brand spelling "Digiwave IPTV". The hardware brand Digiwave (digiwavetechnology.com) and the same-name sellers: never mention, copy or imitate them, never claim a link, no hardware sales, no "digiwave tv" targeting in titles. One plain sentence on About and in one FAQ that this is an independent IPTV service.
- Keep it apart from surfi and Ontario: troubleshooting-first, no city pages, no data-cap planner, no link to either site.
- Research is done: RESEARCH-SUMMARY.md, competitor-gap.md, seo-keywords.md, keyword-map.md (draft) in this folder. Continue from them. Finalise the DNA from RESEARCH-SUMMARY.md (Signal Check signature; title pattern home "B for Canada: hook", inner "K? remedy hook"), check the registry, write it here and append the registry rows.
- Theme and hero: as reserved in design-used.md and DESIGN-ARCHETYPES row 17 (DARK deep indigo #14123A / alt #1B1948, mint #3BE0B0 with dark text on buttons; Geologica + Commissioner; A animated photo hero: full-bleed, text + buttons bottom-left on a solid dark panel, scroll-driven parallax).
- Search Console owner: fiskaousama@gmail.com.

## Marketing DNA (final, 2026-12-25)
- Audience: Canadians checking a service before paying or renewing, after a picture stopped.
- Promise: know what to do when the picture stops, before you pay (proof: symptom pages with menu names, free test, 5-day refund).
- Enemy: silent sellers and guesswork. Levers: clarity, authority (fix pages), risk reversal.
- Framework: symptom, check, result; before/after/bridge as second. Offer framing: plan total plus the step to the next term.
- Voice: calm dispatcher. (1) short sentences, under 15 words where possible; (2) "if you see X, do Y"; (3) no adjectives of praise.
- Signature element: Signal Check (pick device and symptom, get three checks, send a ready WhatsApp ticket).
- CTA: "Get started", "Ask for a test line". Visual: deep indigo, mint, one scroll-driven photo.
- Title pattern: home "B for Canada: hook"; inner "K? remedy hook", no brand, question mark as divider (some pages use K plus verb where a question reads badly).
- Formats: symptom tables, numbered fix steps, menu-path diagrams, device table, province offset tables, short FAQs.
- Home order: hero, plans, Signal Check, what you get, broken-picture pages, sport strip, FAQ, next links, close.

## Techniques (Owner's rule 4)
- CSS scroll-driven animation (`animation-timeline: scroll(root)`) moves the hero photo slower than the page; off under reduced motion and on phones.
- Signal Check: small client-side picker that builds the support message.

## Deploy note (2026-12-25)
This site is deployed to Vercel by file upload (no Git link: the Vercel GitHub login connection is missing). Pushing to GitHub does NOT update the live site. After a change: rebuild, run the gate, push, then `node scripts/vercel-deploy.mjs digiwaveiptv-net --files --redeploy` from the pipeline folder.
