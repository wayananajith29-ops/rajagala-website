# Rediscover Rajagala V3.0 performance report

## Chromium lab measurements

Five cold-context runs per edition and width used Chromium 156 on managed Linux, with normal motion enabled and a fixed 900px viewport height. The browser requested the actual home page files through a local in-process Playwright HTTPS fixture. The fixture used uncompressed response bodies and no emulated network or CPU throttling. The browser decoded the hero image and the observer sampled for 1.6 seconds after load. Request totals cover distinct local resources fetched in that window, including images fetched into the browser's lazy-loading margin. They represent source bytes, so deployed transfer totals will vary with compression, caching and the served viewport.

| Edition | Width | Median LCP | Median CLS | Median DOM ready | Local requests | Uncompressed bytes |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Original | 390px | 0.440 s | 0.077 | 0.389 s | 34 | 784 KiB |
| Original | 1440px | 0.756 s | 0.077 | 0.469 s | 34 | 995 KiB |
| V3.0 | 390px | 0.580 s | 0.001 | 0.446 s | 37 | 827 KiB |
| V3.0 | 1440px | 0.632 s | 0.002 | 0.425 s | 37 | 1038 KiB |

The browser chose the supplied mobile hero WebP at 390px and the desktop WebP at 1440px. The original photo files, early hero fetch priority, lazy loading of noncritical images, and local font and vendor files remain in use. The added assets are a stylesheet and a small motion script. The editorial type also loads the local Instrument Serif fonts used by the hero. Empty footer styling prevents its pre-render placeholder from shifting visible layout when the page renderer runs.

Measurements represent the fixture and device above. Lighthouse scores, field Core Web Vitals and INP were outside this measurement. Approved video, model, and panorama assets were unavailable, so their transfer and rendering costs are outside the sample. Individual run values are available in the verification bundle.
