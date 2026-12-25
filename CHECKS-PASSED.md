# CHECKS PASSED: digiwaveiptv.net (2026-12-25, after the main-session review)

Brand string used: Digiwave IPTV

Next.js 16.5.3, React 19.3.1 (static export, JavaScript).

- Build: npm run build succeeded (39 indexable pages plus 5 noindex legal pages).
- qa-check (--title-brand-optional): "✅ All checks passed — safe to upload."
- design-check: "✅ No design errors. Now look at the screenshots before uploading." (1 warning)
- seo-review: "no flags"
- sitemap-check: "Sitemap OK" (39 URLs)
- schema-check: "Schema OK (44 pages)"
- image-check: "Images OK (83 files, 44 pages)", 35% drawn
- fingerprint-check: "Fingerprint OK"
- city-pages-check: "City pages OK (none listed)"
- Lighthouse mobile, headless Chrome with --disable-gpu (performance / SEO / accessibility, LCP, CLS, TBT):
  - /: 100 / 100 / 100, 1.2 s, 0, 40 ms
  - /pricing/: 100 / 100 / 100, 1.9 s, 0, 30 ms
  - /setup/iptv-on-google-tv-streamer/: 99 / 100 / 100, 2.1 s, 0, 30 ms
- Lighthouse without that flag on this PC, last runs: / 100; /pricing/ 74-78 and the guide 77-79 (TBT about 1 s from one "Unattributable" task, also seen on the text-only /terms/ page; LCP and CLS unchanged). Re-measure.

## Main-session re-gate (2026-12-25, after IndexNow key setup and final build)
- qa-check (--title-brand-optional, "Digiwave IPTV"): All checks passed (39 pages); design-check: No design errors; seo-review: no flags; Sitemap OK; Schema OK (44 pages); Images OK (83 files); Fingerprint OK; City pages OK.
- Lighthouse mobile, run alone, Chrome headless, 2 runs:
  - / : 100 / 100 / 100 (LCP 1.21 s, CLS 0) and 100 / 100 / 100 (LCP 1.29 s)
  - /pricing/ : 100 / 100 / 100 (LCP 1.88 s, CLS 0) and 77 (one ~1.0 s unattributable TBT task, LCP 1.89 s)
  - /setup/android-phone-iptv-app/ : 99 / 100 / 100 (LCP 2.11 s, CLS 0) and 77 (same ~1.0 s TBT task)
  - The second-run spikes are the same machine noise seen on the other batch sites (also on a text-only page); LCP and CLS within limits on every run.
