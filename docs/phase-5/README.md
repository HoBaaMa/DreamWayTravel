# Phase 5 — frontend QA

| State | Desktop | Mobile |
|---|---|---|
| Traveler selection | [1280](builder-1280.jpg) | [390](builder-390.jpg) |
| Configurator | [1280](config-1280.jpg) | [390](config-390.jpg) |
| Inquiry review | [1280](summary-1280.jpg) | [390](summary-390.jpg) |

Production assets were exercised in Chromium at 375 (reduced motion), 390, 768 and 1280 CSS pixels. Google Fonts was blocked in this isolated browser; captures use fallback fonts. No runtime errors were observed. The separate Make preview console showed no errors on the builder.

Reproduction:

1. Open the builder from `/trips`. Check that Next requires a selection. Select couple, adventure and relaxation, May, 5–6 days, flexible dates, any accommodation and under EGP 15,000.
2. Choose outside Egypt and confirm the empty state. Edit to inside Egypt; Dahab should rank first. Follow the card into the detail page.
3. Open customization, verify missing date and zero travelers block review. Use 2032-05-10 and two travelers: EGP 23,000 base, 27,600 with the 20% upgrade, 33,350 with the 40% upgrade and 5% protection. Both percentages apply to the base, not each other.
4. Review, edit, dismiss with Escape, use browser Back, then restart. Verify `/destinations` links to the Red Sea detail page. Check RTL direction and horizontal overflow throughout.

No seasonal inventory or real upgrade/protection rates exist. Month and flexibility are brief fields, not availability filters. All estimates are illustrative; no inquiry is sent.
