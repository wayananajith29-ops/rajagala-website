# V4 Test Report

51/51 scripted checks passed.

**Method:** Chromium inline-render harness loaded the actual page scripts and styles in original order, with an isolated in-memory localStorage test double because direct browser navigation was blocked by this execution environment. The test harness did not load original relative image/font/media assets; mobile width tests therefore verify UI structure, not complete visual parity. A simulated network failure tested the manual fallback. Live geocoding/routing, actual download/print output, camera AR, full game/Brahmi interaction, real hosted performance and cross-device tests were not completed.

- PASS: index: en inline render, no JS errors
- PASS: index: si inline render, no JS errors
- PASS: index: 390px document width
- PASS: discover: en inline render, no JS errors
- PASS: discover: si inline render, no JS errors
- PASS: discover: 390px document width
- PASS: experiences: en inline render, no JS errors
- PASS: experiences: si inline render, no JS errors
- PASS: experiences: 390px document width
- PASS: nearby: en inline render, no JS errors
- PASS: nearby: si inline render, no JS errors
- PASS: nearby: 390px document width
- PASS: packages: en inline render, no JS errors
- PASS: packages: si inline render, no JS errors
- PASS: packages: 390px document width
- PASS: virtual: en inline render, no JS errors
- PASS: virtual: si inline render, no JS errors
- PASS: virtual: 390px document width
- PASS: plan: en inline render, no JS errors
- PASS: plan: si inline render, no JS errors
- PASS: plan: 390px document width
- PASS: responsible: en inline render, no JS errors
- PASS: responsible: si inline render, no JS errors
- PASS: responsible: 390px document width
- PASS: gallery: en inline render, no JS errors
- PASS: gallery: si inline render, no JS errors
- PASS: gallery: 390px document width
- PASS: marketing: en inline render, no JS errors
- PASS: marketing: si inline render, no JS errors
- PASS: marketing: 390px document width
- PASS: innovation: en inline render, no JS errors
- PASS: innovation: si inline render, no JS errors
- PASS: innovation: 390px document width
- PASS: contact: en inline render, no JS errors
- PASS: contact: si inline render, no JS errors
- PASS: contact: 390px document width
- PASS: 8 travellers + 200km KDH = 67,200 group / 8,400 person
- PASS: Own transport removes all transport cost
- PASS: Saved tour shows in browser
- PASS: Unconfigured enquiry creates draft (not booking)
- PASS: Eastern no duplicate transport (8 × 18,250)
- PASS: Eastern regional defaults
- PASS: Reject zero/negative travellers, invalid vehicle and excessive discount
- PASS: Five base prices and cost totals
- PASS: Failed route lookup falls back to manual without fabricated distance
- PASS: Pricing interactions no JS error
- PASS: Edited price updates quote and price data
- PASS: 5 package rows and calculator
- PASS: Package detail opens and includes price breakdown
- PASS: 14 new KPI rows with blank actuals
- PASS: Rate settings form

All original CSS, asset files, GLB models, and non-HTML sub-app files compared byte-for-byte with source ZIP: PASS. The original logo matches the supplied SVG. All main JavaScript files passed Node syntax checks.
