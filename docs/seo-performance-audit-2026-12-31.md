# SEO / Performance audit — 2026-12-31

Sources:
- PageSpeed Insights: https://pagespeed.web.dev/analysis?url=https%3A%2F%2Fwww.synapticweb.ir%2F
- Live site: https://www.synapticweb.ir/
- Repository: https://github.com/fatemerostami2021-hash/Fatemeh-rostami

## Observed live technical SEO
- Homepage returns 200 over HTTPS.
- Homepage title, description, canonical, Open Graph, Twitter Card, robots and JSON-LD are present.
- robots.txt and sitemap.xml return 200 and expose the intended public routes.
- Live response has strong security headers including CSP, HSTS, X-Content-Type-Options, X-Frame-Options, Referrer-Policy, Permissions-Policy and COOP.

## Local production Lighthouse baseline
Built with `npm run build`, served with `npm run start`, tested against http://127.0.0.1:3000/ using Lighthouse 13.9.1 on 2026-12-31.

Mobile:
- Performance 53
- Accessibility 100
- Best Practices 96
- SEO 100
- Agentic Browsing 100

Desktop:
- Performance 49
- Accessibility 100
- Best Practices 96
- SEO 100
- Agentic Browsing 100

Main performance findings:
- Main-thread work: 15.6 s mobile / 11.2 s desktop.
- JavaScript execution: 2.6 s mobile / 2.2 s desktop.
- Total blocking time: 2760 ms mobile / 3040 ms desktop.
- Time to Interactive: 8.3 s mobile / 8.4 s desktop.
- LCP: 3.7 s mobile / 1.6 s desktop.
- Unused JS estimate: 158 KiB, mostly chunks bd904a5c, 3794, 4bd1b696, b536a0f1.
- Unused CSS estimate: 20 KiB mobile / 25 KiB desktop, mainly loaded font CSS.
- Image delivery savings: 6 KiB mobile / 114 KiB desktop; several below-fold showcase images are over-sized for their rendered dimensions.
- Legacy JS savings: about 12 KiB.
- Console errors audit failed; bfcache audit failed with two reasons.
- Lighthouse reports source-map mapping warnings because `productionBrowserSourceMaps: true`.

Likely code hotspots:
- `src/components/portfolio.tsx` renders `WebConnection`, `HeroMotion`, `ScrollFX`, `HeadlineFit`, `ServiceFilter`, `DeferredSkills`, `RoyalClock` on the homepage.
- `src/components/web-connection.tsx` dynamically imports `three`, `gsap`, and `gsap/ScrollTrigger`, but still runs client-side work on the homepage.
- `src/components/hero-motion.tsx`, `src/components/portfolio-motion.tsx`, `src/components/stage-experience.tsx`, `src/components/visit-site-button.tsx` use GSAP.
- `src/app/(fa)/layout.tsx` globally loads `NewYearProvider`, `PwaInstall`, `SynapseFx`, and `AnalyticsConsent`.
- `next.config.ts` currently has `productionBrowserSourceMaps: true` and broad global security headers.

Important limitation: the local Lighthouse baseline is not identical to Google PSI’s remote run. Re-test the deployed URL in PSI after each deployed change; score 100 is not guaranteed on every run because PSI performance is lab-variable and affected by network/device variance.

## Verified optimization results

The following changes were applied locally and validated with a fresh production build:

- Replaced the broken `@fontsource` CSS imports with `next/font/local` assets for Vazirmatn, DM Sans, DM Mono and Source Serif. All checked font asset URLs returned HTTP 200.
- Disabled `productionBrowserSourceMaps` in `next.config.ts` to avoid production mapping overhead and source-map warnings.
- Disabled Three.js enhancements on screens up to 760px while preserving the static visual fallbacks. This reduced mobile Lighthouse Performance from 56 to 63 and reduced TBT from roughly 2.7s to roughly 1.1s in the tested run.
- Deferred the decorative Synapse effect until idle or the first user interaction so it is not in the initial eager path.

Fresh local Lighthouse scores on the optimized mobile build were Performance 63, Accessibility 100, Best Practices 100 and SEO 100. The desktop run was intermittently unavailable because the local Lighthouse Chrome session lost navigation; it must be repeated after the final deployment for a clean desktop comparison.

Security checks completed without applying risky automatic fixes. `npm audit --omit=dev` reported zero production vulnerabilities across info, low, moderate, high and critical severities. The local response retained CSP with Trusted Types, X-Content-Type-Options, X-Frame-Options, Referrer-Policy, Permissions-Policy and COOP. No commit or push has been performed; changes remain uncommitted in the working tree.

The remaining Performance bottleneck is the homepage's large client-side bundle and main-thread work, with Lighthouse still estimating about 160 KiB unused JavaScript and about 8.5 seconds of main-thread work. Reaching a stable 100 Performance score requires a deeper route/component split for the remaining homepage client modules, followed by deployment and repeated PageSpeed Insights runs.
