BRAHMI TIME MACHINE – Rediscover Rajagala
Extract all files, double-click index.html in Chrome or Edge. No server required for basic use. Clipboard and sharing depend on browser permissions; HTTPS hosting recommended. Upload the extracted files to a static host such as GitHub Pages. The app uses general Unicode Brahmi and approximate phonetic rules, not exact historical Rajagala glyphs. Modern clusters use Unicode virama. Names are processed locally. Edit index.html for content, style.css for design, script.js for logic. Embedded webfonts are from the supplied Rajagala project; applicable license notices included. Eight Node assertions passed for basic transliteration. Real phone and share interaction tests not performed.

HERITAGE SOUVENIR UPDATE
- Enter a Sinhala or phonetic English name as before; the original converter remains unchanged.
- Upload an optional visitor photo (JPG or PNG recommended), switch the heritage tone on/off, or remove it. Photos are processed locally and not uploaded.
- Front / Back switches the preview. Print / Save PDF prints two A6 portrait pages (105 x 148 mm). Choose A6 paper, 100% / actual size, no margins, no browser headers/footers, and background graphics. For duplex printing select long-edge binding, or print each side manually. Test alignment on your printer first.
- Download Front PNG saves the complete personalized front, including the optional photo. Download Back PNG saves the information side. Download Full Card PDF saves both sides in one two-page A6 PDF without opening the print dialog. PNG exports are 1240 x 1748 pixels (approximately 300 pixels per inch at A6); PDF embeds high-resolution raster pages. Export uses the same content and theme as the preview, with minor typography and spacing differences.
- The stupa illustration is decorative artwork cropped from the supplied design reference, not a verified archaeological photograph. The card uses general Unicode Brahmi and preserves the original educational caveat.
- Update testing: original converter smoke checks passed; Chromium inlined-resource test passed for name changes, optional photo, preview switching, photo removal, empty name handling and mobile width. Test PDF contained exactly two A6 pages. Direct file navigation was blocked by the test environment; real printer output and duplex alignment have not been tested.

DOWNLOAD FIX: Chromium inlined-resource browser tests successfully downloaded front PNG with Sinhala name and uploaded test photo, back PNG, two-page PDF, and front PNG without photo. PDF page size verified at 105 x 148 mm. Local file navigation is blocked by the automated test environment; extracted-file testing on your own Chrome/Edge and printer remains recommended. All export assets are included; no CDN or internet is required.

V3: Rock sketch, stone-surface illustration, faded rock landscape and stupa illustration are adapted from the user-supplied visual reference; they are decorative illustrations, not verified photographs of Rajagala. All artwork is bundled for offline downloads.

V4 — Interactive Heritage Experience
====================================
1. Extract every file together. Open index.html in Chrome or Edge.
2. For the exhibition, enter a visitor name, upload a photo or open the camera,
   select a finish and click Reveal. The card receives a random 40-bit Heritage ID.
3. Use the front/back controls or 3D flip. PNG and two-page A6 PDF download
   work locally; Print and Quick print open the browser print dialog.
4. Enable personal QR only with the visitor's permission. Offline QR contains
   the name and Unicode Brahmi text. On a publicly hosted website, it carries a
   URL fragment that recreates the name, finish and ID on another device.
   The portrait is deliberately NOT shared or uploaded. A public URL can be
   entered manually. Long names/links may exceed practical QR capacity; use a
   shorter name and test scanning on your actual printed card.
5. Camera: requires a compatible browser, permission and a secure context.
   If direct file access is blocked, serve this folder at localhost or use HTTPS.
   If Python is installed, run `python -m http.server 8000` in this folder and
   open http://localhost:8000/ in Chrome. Stop the server with Ctrl+C.
6. Voice input: availability and Sinhala accuracy depend on browser speech
   recognition; an internet connection and permission may be required.
   A browser speech service may process audio remotely. Typing is the fallback.
7. Kiosk hides educational sections, requests fullscreen and enables 2-minute
   idle reset. Next visitor clears the current name, portrait, ID, QR and drawing.
   The session/card counts are stored locally if browser storage is available;
   they are not distinct-person counts, centrally shared, or server analytics.
8. Play & learn includes a letter challenge, a drawable stone tablet and a
   historical timeline. The language switch translates key operational controls
   and headings; the full archival prose and some labels remain English/bilingual.
9. All artwork is illustrative, not authenticated site photography. The original
   transliterator is an educational general Unicode Brahmi approximation.
10. Print A6, portrait, 100%, background graphics enabled, headers/footers off;
    duplex long edge. Check the first physical print for alignment and QR scan.

Validation: browser tests used an inlined copy due to restricted file navigation
in the test environment. Name conversion, ID, photo upload, quiz, timeline,
language controls, reset and all three downloads were tested. Real webcam,
microphone, public hosting and physical print require on-site testing.
