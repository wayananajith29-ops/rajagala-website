# Image and media guide

Five licensed Rajagala photographs and four licensed regional destination photographs are included. Credits and license links are displayed on the site. They document the sites at the time of photography. If you obtain newer media, retain source, date, creator and license records.

## Media checklist

| Supply | Recommended file and size | Where it appears |
| --- | --- | --- |
| Wide Rajagala landscape, plus a close mobile composition | `assets/images/rajagala-hero.webp`, at least 1800×1050. Mobile WebP around 800 px wide. | Home hero, plan page and social previews |
| Caves, stupa and monastery views | WebP around 1200–1600 px wide, with useful detail near the centre | Discover, experiences, package cards, gallery and panorama fallback |
| Approved close-ups of the inscription, water vessels and sundial, and a newer sculpture photo | `rajagala-inscription.webp`, `rajagala-sculpture.webp`, `rajagala-water-vessels.webp`, `rajagala-sundial.webp` around 1200 px wide | Monument accordions and relevant virtual hotspots after you add records |
| Newer approved regional photographs | `gal-oya.webp`, `deegavapi.webp`, `buddhangala.webp`, `maha-oya.webp` around 1200 px wide | Nearby page and regional tour cards |
| Exhibition film with permission and captions | `assets/videos/rajagala-film.mp4`, H.264/AAC, 720p or 1080p, plus `rajagala-en.vtt`; or an embeddable YouTube URL | Home film and gallery video sections |
| Accurate, approved site model | `assets/models/rajagala.glb`; optional `rajagala.usdz` for iOS. Prefer a compact GLB with textures included. | Interactive 3D and compatible AR |
| Recent matched photograph and approved illustrative reconstruction | Two landscape WebP files, same frame/aspect ratio, about 1600 px wide | Past versus present slider |
| Real 360° panorama with publication permission | Equirectangular JPEG in a 2:1 ratio, starting around 4096×2048. Keep exposure and horizon consistent. | 360° experience |
| Historical and visitor verification | Official or academic source links for new readings, identifications, opening hours, fees, accessibility, parking, route and contact details | Discover and Plan Your Visit |

## Replace a photo

1. Put the optimized file into **assets/images/**. Lowercase names with hyphens are easiest to maintain.
2. In **data/config.js**, update the `media.hero` path for a new home photo. To activate the bundled responsive file convention for a new hero with the same name, replace **both** **rajagala-hero.webp** and **rajagala-hero-mobile.webp**. Keep credits for the homepage and the shared `PHOTOS.hero` record consistent with the files you use.
3. In **data/content.js**, edit the relevant `PHOTOS` record, or add a new photo object using an existing object as a model. Include English and Sinhala alt text, the title, creator, source, license and whether the image was edited. For responsive images, provide the 800 px-wide `mobile` variant and set `width` to the large file’s actual width. If replacing a file in place, replace its mobile version too. For gallery placement, add the matching key to `RAJAGALA_PHOTOS` in **js/pages.js** and assign one or more of the existing `categories`. Add a photo key to a monument record to show it in the accordion and its hotspot, where applicable.
4. Refresh the page and check the crop at phone and desktop sizes. For a photo displayed on a different page, use the correct site label and update its credit.

## Enable optional media

- **Film.** Set `media.localVideo` and `media.captionsVtt` to the relative MP4 and WebVTT paths, or set `media.youtubeUrl` to the full approved YouTube URL. A local video takes priority. Add `mediaCredits.video`.
- **3D and AR.** Put your approved GLB in **assets/models/** and set `enableModel: true` in **data/config.js**. A GLTF file can be displayed with its supporting textures and buffer beside it. For iOS Quick Look, add a separate USDZ file, set `enableIOSAR: true` and check `iosModel`. Test models over HTTPS or localhost. The Android AR pathway expects a GLB. Add `mediaCredits.model`.
- **Comparison.** Set `comparisonPresent` and `comparisonPast` to the matching files. Keep the historical image labelled as a hypothetical reconstruction and credit both images in `mediaCredits.comparison`. The bundled comparison demonstrates the control with a real 2015 photograph and a generic illustration.
- **Panorama.** Set `panorama` to the equirectangular JPEG and add `mediaCredits.panorama`. Test panning and zooming. The licensed gallery remains as a fallback.
- **Monument diagram.** Update `monumentDiagram` to change the schematic, and change the matching monument’s `position: [horizontal%, vertical%]` in **data/content.js**. Confirm any real monument locations before using a surveyed base.

Use your own approved photos or images with licenses permitting your use. For Creative Commons works, include creator, title, original source, license, and what changed. When the license requires ShareAlike, share derivatives under the same or a compatible license. Ask the relevant site authority about photography, drone, scanning and recording permission before collecting media. Clearly label illustrations, generated images and reconstructions as such.
