RAJAGALA PLAY | Heritage Arcade | v1.0
======================================

QUICK START (Windows / Mac / Linux)
1. Extract the ZIP. Do not run the files from inside the ZIP.
2. Open index.html in Chrome, Edge or Firefox.
3. Enter an explorer name (optional), choose a game and press Start game.

No API key, installation, internet connection, external library or server is
needed for the three games when opened locally. Keep all files together.
Browser storage support for file:// varies; for reliable persistence, host it
or run a local HTTP server. The service worker and installable mode require
HTTPS (or localhost); the first hosted visit must finish loading before
playing offline. Scores are local to each browser/device, not a shared online
leaderboard. Browser data clearing or private mode may reset scores.

GAMES
- Rajagala Run (60 sec): tap/Space/Up to jump, avoid rocks/logs, collect markers.
- Ancient Discovery (75 sec): drag a finger or mouse over the marked soil.
  Keyboard: focus game canvas, arrows move brush, Space brushes.
- Stone Builder (90 sec): tap/Space/Up to align and place the moving stone.
  Finish ten layers. Small alignment errors narrow the next layer.

Use Pause, Restart, Sound and Fullscreen (where the browser supports it).
For phones, landscape is recommended for the largest gameplay view.

FREE HOSTING - GITHUB PAGES
1. Create a public repository (e.g. rajagala-play).
2. Upload the CONTENTS of the extracted folder to the repository root, including
   index.html, styles.css, app.js, sw.js, manifest.webmanifest and assets/.
   Do not upload only the ZIP or put index.html one level deeper.
3. Repository Settings > Pages > Deploy from a branch > main > / (root) > Save.
4. After deployment, use the Pages link shown in Settings > Pages.
5. Test the HTTPS link on your phone. Generate a QR code from that URL for your stall.

PROJECT STRUCTURE
index.html          Accessible game lobby and gameplay shell
styles.css          Responsive layout, typography and controls
app.js              Game loops, input, illustrations, audio and local scores
assets/             Original SVG illustrations and app icons
manifest.webmanifest Installable web app metadata
sw.js               Offline asset cache (HTTPS/localhost)

For developers: no build step. Test using a static server, e.g.
  python -m http.server 8000
Then open http://localhost:8000. Update the cache version in sw.js when changing
assets after deployment. Do not add sensitive information to localStorage.

HERITAGE NOTE
All game scenes and artifacts are fictional learning illustrations inspired by
Rajagala. They are not accurate archaeological reconstructions. No real artifacts
should be touched, moved, excavated, or climbed on. The games have no tracking,
network analytics, advertising, online accounts or third-party services.
