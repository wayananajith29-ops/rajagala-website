# Rediscover Rajagala V3.0 test report

## Browser and layout

Chromium 156.0.8078.79 on managed Linux ran through Playwright. The harness fulfilled requests at a nested HTTPS path from the actual static files. Tests used browser viewport and touch emulation. The original baseline covered 48 route, language, and viewport cases at 390px and 1440px. V3.0 covered 408 cases across English and Sinhala at 320, 360, 375, 390, 412, 430, 480, 580, 767, 768, 850, 1024, 1070, 1100, 1280, 1440 and 1920px.

- All eleven main pages and the 404 page loaded. All internal links and fragments in the compared snapshots resolved. The sweep found zero document-level horizontal overflow, uncaught JavaScript exceptions, or missing default bundled resources.
- Captures at 320, 390, 768, 1024, 1440 and 1920px record both languages. A separate 844×390 touchscreen configuration exercised the landscape menu and Sinhala home hero. The visual comparison bundle includes initial and settled home-motion captures.
- axe-core 4.10.3 ran 48 default-route scans across both languages at 390px and 1440px, yielding zero automated violations for the selected WCAG 2.0, 2.1 and 2.2 A/AA rules. The scans leave some photographic and interactive colour combinations to manual review. Keyboard and focus checks covered skip links, menus, links, dialogs and relevant control results.

## Interaction and regression checks

The comparison ran 26 interaction groups across English and Sinhala. Browser history, language persistence, mobile and desktop navigation, Escape handling, FAQ search, gallery filters and arrows, timeline disclosure, regional and package filters, saved itineraries and interest, local feedback, the clipboard, and editable KPI calculations passed.

The map scenarios used controlled successful and failed tile responses. They exercised five regional pins, destination selection, attribution, preserved location links and offline messaging. Live OpenStreetMap tiles are subject to the operator's network policy.

The virtual experience checks covered monument hotspots, comparison and sundial controls, Brāhmī answers, the quiz, and the default optional-media states. A separate fixture configured unavailable hero and comparison images, video and panorama files, and a blocked 3D viewer. The corresponding fallbacks worked. The supplied model and iOS AR flags remain disabled.

The planner and pledge checks generated one-page print PDFs for a two-day itinerary and certificate in each language. The package interest marker, completed passport and saved planner data exercised the original storage keys. The sample certificate included literal angle brackets to check that the visitor name remained text.

A Studio fixture confirmed that a custom heading, a font override, and Studio animation ownership take priority. Tests checked the desktop entrance and scroll-triggered effects, the small desktop parallax offset, live reduced-motion changes, touch parallax suppression, and mobile menu inertness. All eleven routes provided their original fallback headings and navigation with JavaScript disabled. The main tools still worked when the motion script alone was unavailable.

## Verification scope

Chromium and emulation provided the current checks. Firefox, WebKit, Safari, physical Android and iOS devices, real AR, approved optional media playback, native sharing, and manual assistive-technology testing remain unverified for V3.0. The private managed preview relay failed to start. The static files were exercised directly in the test harness. This release was packaged for deployment.

## Supplied baseline test report

Below is the original report from the uploaded archive.

---

# Rediscover Rajagala test report

## Test environment

Chromium 156 in a managed Linux environment, driven by Playwright. The browser harness served the actual static files at an isolated nested HTTPS path to exercise relative URLs. It did not publish the site. Browser widths were 360, 390, 768, 1024 and 1440 px. The English and Sinhala layouts were checked on all 11 pages, for 110 page, language and viewport combinations.

## Passed checks

| Area | Checks performed |
| --- | --- |
| Pages and navigation | All 11 pages opened with page-specific titles, descriptions and one main heading. All rendered internal page and fragment targets resolved under the nested path. The 404 page and its home link were exercised independently. |
| Responsive presentation | No full-page horizontal overflow at the five widths in either language. The desktop and 390 px home hero were visually reviewed. Extra navigation checks at 1070 and 1100 px exercised both languages at the desktop breakpoint. |
| Navigation and language | Desktop dropdown navigation, mobile menu, Escape handling, return focus and persisted English/Sinhala switching across pages. |
| Heritage and virtual activities | Historical timeline, deep-linked monument details, hotspot selection, comparison range, Brāhmī letter check, sundial control, quiz progress, answers, score and restart. |
| Experience, package and gallery discovery | Experience and package filters, experience disclosures, package itinerary dialog, local interest save and removal, gallery filter, next/previous keyboard behaviour and Escape. |
| Maps | Five regional pins, marker and button selection, destination filters and location links. Simulated tile success and outage exercised the normal and fallback states. A separate request confirmed one live OpenStreetMap tile was available. |
| Planner, pledge and passport | Required planner interests, duration and student-group rules, clipboard copy, local saving, reloading and removal. Pledge validation, escaped certificate name, souvenir label and printable output. All five passport stamps, persistence between pages and reset. |
| Marketing, guide and feedback | Expandable 7Ps, partnership roles, editable KPI sample values, persistence and reset, FAQ search, required form fields, and the demo’s no-transmission result. Copy-link used the browser clipboard. |
| Accessibility | Keyboard focus and skip link, reduced-motion behaviour, native labels and interactions. axe-core 4.10.3 reported zero automatic violations across the 11 English pages for the WCAG 2.0/2.1 A and AA rules run. Manual assistive-technology testing remains separate. |
| Default media and console | No missing bundled assets or uncaught page exceptions in the final default-route sweep. The only browser console error in the interaction run was the deliberately failed tile request used to check fallback behaviour. |
| Optional media | Chromium used synthetic GLB, GLTF, MP4 and panorama files to exercise model load/reset, playback and panorama rendering. A stub verified the click-to-load YouTube embed. Configured missing image, film, model and panorama paths showed their fallbacks. Test fixtures are excluded from the project package. |
| Print files | Generated PDFs for the sample itinerary and pledge certificate were checked for text and page count. Both short examples printed to one page. |

The first QA pass exposed a narrow-screen overflow caused by media panel sizing and a Leaflet load-event timing error during a tile outage. A print check also found trailing blank pages. The layout, tile fallback and print styles were repaired and the checks rerun.

## Known limits and setup still required

- Testing used Chromium viewport emulation. Physical Android and iPhone, Safari, Firefox, screen readers, device-native sharing and real-device AR require separate testing.
- The managed shared-preview relay timed out, and the shared browser’s URL policy disallowed opening local files. Automated Chromium QA used an isolated in-process route fixture instead.
- WebXR, Android Scene Viewer and iOS Quick Look require approved models, compatible hardware and a supported serving environment. The default project shows an honest media fallback until configured.
- The comparison demonstration uses a licensed 2015 photo and an original generic landscape illustration. Supply a recent matching photograph and approved hypothetical reconstruction for the historical comparison.
- An approved exhibition film, 360° panorama and model were unavailable. The media guide lists expected formats and paths. Actual YouTube playback depends on the supplied video’s embedding permissions.
- Feedback and package interest use local demonstration flows until the owner supplies verified respondent URLs. Native sharing depends on device support. Hosting account setup and a public deployment were outside this test run.
- Map pins use documented locations and named Google Maps searches. Confirm entrances, access, facilities, visitor hours and fees independently before distributing travel details.
