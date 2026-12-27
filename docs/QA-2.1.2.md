# DreamWay Travel — Phase 2.1.2 QA

**In progress · 2026-12-27 UTC (runner clock).** Do not start Phase 3.

## Baseline and release target

- Initially clean `main`, `9ca92ab97dc12fd3f8c95126369671c46159758d`, four commits ahead of `upstream/main`. Those four commits include homepage and trip preview changes not present on GitHub. No package test script. `pnpm build` passed before and after the fixes (121 modules; existing >500 kB chunk warning).
- GitHub `HoBaaMa/DreamWayTravel` default branch `main` reported `f09daf943b23a386b0a47e47f3d6d8cb2e09ab3d`. Its [Vercel check](https://vercel.com/ehab-4f56/dream-way-travel/FZ9cpRn6RLtkULfNNByDC1B6NDWW) reported success. The supplied immutable URL redirected to Vercel login.
- Repository homepage [dream-way-travel-gamma.vercel.app](https://dream-way-travel-gamma.vercel.app/) served Arabic RTL DreamWay HTML (HTTP 200). `/trips`, `/trips/siwa-salt-and-sand` and `/trips/qa-unknown` returned the identical SPA shell. Entry JS and CSS returned 200. CSS matched a temporary build of `f09daf9` byte-for-byte, JS did not. This does not prove the alias's exact SHA or client rendering.
- **Not deployed.** Author identity: Figma Make. GitHub CLI unauthenticated; write access not confirmed. No authenticated Vercel project access to verify the production mapping. Confirm the release scope of the four earlier commits before publishing; do not push them incidentally. Recheck the alias, deployed SHA and browser flows after release.

## Local browser results

Debian 13, headless Chromium 156.0.8078.149, preinstalled Playwright. Production files served via browser request interception with SPA fallback, no throttling. Final matrix used cached Google font resources; Amiri, IBM Plex Sans Arabic and Noto Kufi Arabic loaded. Not a network performance test. Touch emulation at 375×812, 390×844 and 768×1024; mouse at 1366×768 and 1440×900.

| Area | Evidence |
|---|---|
| Reduced motion | Pass in Chromium emulation. Fresh `reduce` navigation at all five sizes: autoplay paused, no hidden or clipped reveal targets or long animations at sampled checkpoints. Live change retested below. Native OS preference not tested. |
| Responsive | Automated checks passed at all five sizes on home, listing and refreshed detail: RTL, zero document overflow, one H1 and footer, no completed broken images or missing alt attributes, no visible links/buttons/inputs/selects below 24 px in either dimension. Not a visual sign-off. |
| Functional | Passed sampled flows at all sizes: menu where visible with Escape and focus return, feeling and direction selection, RTL carousel movement, preview open/Escape, listing CTA, empty search/reset, ascending price selection, destination filtering to one result including mobile sheet, two-item comparison and Escape, detail reload, Enter and pointer/touch itinerary controls, gallery ArrowLeft, previous button, Escape and focus return, related trip, logo home and Arabic 404. No browser console errors or page exceptions observed. |
| Additional smoke | 390×844 and 1440×900 reduced, 1366×768 normal: manual hero selection, header Trips link, search `سيوة` reduced ten results to one, direct Siwa detail and disabled inquiry. |
| Accessibility — automated | H1–H3 present, no unnamed buttons in page samples, first Tab had a solid outline, Shift+Tab stayed inside comparison. No dedicated axe scan or screen reader run. |
| Accessibility — manual review | Reviewed motion, focus styles, navigation and gallery key handling in source. Solid charcoal/paper and indigo/paper contrast approximately 16:1 and 11.5:1. Not a full contrast or WCAG audit. |

## Reproducible regression checks

Chromium as above, 1200×800. Each check failed before and passed after the local corrections.

1. **Medium — hero continued rotating.** Open `/` without reduction, leave pointer and focus outside the hero, enable `reduce` without reloading. Expected an immediate pause; the active destination changed from Luxor/Aswan to Siwa within 6.5 s. `src/components/HeroShowcase.tsx` sampled the preference only on mount. Initialize playback from the preference and subscribe to changes for autoplay and video eligibility. Retest: pause state became true and the same destination remained selected after 6.5 s.
2. **Medium — parallax continued scrolling.** After the same live switch, scroll down twice by 150 px. Expected a stationary layer; computed `[data-parallax]` translate changed from 7.4 to 14.5 px vertically. The existing scroll hook still wrote inline offsets. `src/index.css` now overrides translation under reduction. Retest: `none` both times.
3. **Low — delayed listing visibility.** Load `/trips` with reduction enabled and inspect the last `.card-in` as cards mount. Expected immediate visibility; the stagger delay survived the duration override (0.54 s, opacity 0). Clear animation and transition delays in the existing reduced-motion rule in `src/index.css`. Retest: 0 s, opacity 1.

## Outstanding decision

Safari (macOS/iOS), Firefox and physical phones were **not tested**: no corresponding browsers or devices available. Arrange access or explicitly decide how to handle these gaps. Check native reduction, feature fallback, actual touch responsiveness, background tabs, stutter, layout shifts, slow networks, CPU and battery on hardware. Still open: full visual review of Arabic shaping, wrapping, crops and sticky positioning; screen reader and complete focus order, contrast over imagery, color-only signals and alt quality; exhaustive filter combinations, ordering, all assets/routes and production interaction tests. No FPS or device claims.
