# Rediscover Rajagala V3.0 content integrity report

## Source and backup

The original ZIP was copied byte for byte before editing. Its SHA-256 is `90a2f1644f75f1c9afeee2e035e83b871c1c67f3203b1c861a4036773c71c201`. The original file inventory and SHA-256 for each extracted file are in the verification bundle.

| Check | Result |
| --- | --- |
| Original files still represented | 87 of 87 |
| Original asset files byte-identical | 44 of 44 |
| Original page files present | 12 of 12 |
| Data sources | Seven files byte-identical. The eighth updates `SITE_CONFIG.colors` and carries the original academic swatches under `SITE_CONFIG.exhibitionColors` |
| Studio export | Embedded settings and engine payloads byte-identical. An additive motion-ownership query is part of the runtime API |
| Core interactions | Original standalone handlers and storage implementation retained. Main adds menu accessibility and hooks for visitor motion |

Pages verified were 404.html, contact.html, discover.html, experiences.html, gallery.html, index.html, marketing.html, nearby.html, packages.html, plan.html, responsible.html, virtual.html. The list includes all eleven visitor pages and the original English 404 fallback.

## Rendered comparison

Chromium rendered the original and upgraded URLs on the same nested static origin. Each default snapshot used fresh browser storage and compared the DOM text, visible text, links, anchor IDs, image references and alternative text, control semantics, section counts, and Studio IDs and slots independently. The visible-text comparison neutralized CSS case transforms. It preserved exact words, punctuation and Sinhala text.

| Comparison | Result |
| --- | --- |
| Default route and language snapshots | 24 matched |
| Nonempty text nodes | 3587 matched |
| Hyperlink instances | 1026 matched |
| Internal page and fragment references | 876 verified |
| ID instances | 640 matched |
| Image and source instances | 174 matched |
| Control instances | 840 matched |
| Studio ID, slot or page records | 6588 matched |
| Dynamic content states | 216 matched |

Dynamic snapshots cover filter choices, map selections and fallbacks, guide search, timeline entries, monument and experience disclosures, package itineraries and interest state, gallery images and credits, planner output and saves, Brāhmī and quiz responses, pledge and passport results, KPI inputs, form validation and print targets. Live Leaflet tile URLs and tooltip IDs can vary with layout and were excluded from the successful tile snapshot. The check compared the destination panel and attribution separately. Markers, controls and tile outcomes had their own functional assertions.

The original `rediscover-rajagala:` storage keys for language, preparation, saved plans, interest, metrics, and stamps matched across interaction runs. The comparison included visible persisted state and tested reading existing values across navigation or reload. The HTML and JavaScript keep the same relative URLs and origin-based storage scheme.

## Original photo metadata requiring editorial review

| Studio photo keys | Supplied alternative text and caption override |
| --- | --- |
| `hero`, `stupa`, `cave` | `..` |
| `gal-oya`, `stone`, `ruins` | `,,` |

These six supplied records sometimes render punctuation as alternative text or credits. Decorative hero images retain an empty alternative text where the original template supplied one. The original gallery inclusion settings, photo files, and the source and license records in **SOURCES.md** were preserved. Use the latter to verify photographer and license information for any future editorial corrections.

The verification bundle contains the before-and-after viewer, source inventory and raw browser evidence. Runtime checks were limited to the supplied configuration and the states listed in the test report.
