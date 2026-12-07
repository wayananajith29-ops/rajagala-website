# Rediscover Rajagala V4.0 — Smart Tourism & Dynamic Pricing Edition

MTM 2234 · University exhibition prototype · Gateway to the Past

**Discover History. Embrace Nature. Find Peace.**

This version upgrades the uploaded V3.2 Branding Logo Updated Edition. The original design system, images, logo, fonts, AR models, games and main navigation structure are retained. New UI is additive and uses the existing components. A separate scoped stylesheet supports the new tools.

## Start here

1. Extract this ZIP completely. Keep all files and folders together.
2. From the extracted folder, run `py -m http.server 8000 --bind 127.0.0.1` on Windows, or `python3 -m http.server 8000 --bind 127.0.0.1` on macOS/Linux.
3. Open `http://localhost:8000/` in Chrome or Edge. Alternatively use your usual local server or HTTPS static hosting.
4. Open **Tour Packages** or **Plan Your Visit** and try dynamic pricing. Choose manual distance for offline testing.
5. Open **Marketing Strategy** for STP, 7Ps, the new measurement plan, and Smart Tourism Settings. Settings changes are browser-local; edit `data/smart-tour.js` to publish shared defaults.

## Important limitations

All prices are academic planning estimates, not verified current supplier or official rates. No actual booking, payment, live AI guide, or central analytics backend is included. Map lookup depends on public geocoding/routing service availability; use manual road distance as a fallback. AR requires compatible devices and appropriate HTTPS hosting. The 20 additional photos, final video, physical exhibit photos and verified contact details were not supplied. Existing media is retained. The public feedback form remains a demo unless an external form is configured.

## V4 guides

- `START_HERE_V4.0.txt` — demonstration checklist
- `UPDATE_REPORT.md` — file-by-file changes and scope
- `V4_TEST_REPORT.md` — actual tests and limitations
- `PRICING_CONFIGURATION_GUIDE.md` — pricing rules and local settings
- `PENDING_ASSETS.md` — missing assets and follow-up requirements
- `IMAGE_INTEGRATION_REPORT.md` — image integration status
- `DEPLOYMENT_GUIDE.md`, `EDITING_GUIDE.md`, `IMAGE_GUIDE.md`, `SOURCES.md` — original reference guides. V4 instructions supersede obsolete version and price references in historical docs.


## V4.1 – Cinematic Image Edition
Integrated ten user-supplied illustrative visuals, responsive variants, bilingual captions and gallery filter/swipe. Original sourced photos, CSS, logo, pricing and existing functionality retained. See IMAGE_INTEGRATION_REPORT.md and V4.1_IMAGE_TEST_REPORT.md.
