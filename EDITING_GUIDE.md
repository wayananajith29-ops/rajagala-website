# Edit Rediscover Rajagala

Make a copy of the extracted folder before editing. Open files in a plain-text editor such as Visual Studio Code, Notepad or TextEdit in plain-text mode. Save as UTF-8 so Sinhala letters stay intact.

**සිංහල:** ෆෝල්ඩරයේ පිටපතක් තබා ගන්න. සරල පෙළ සංස්කාරකයකින් ගොනු විවෘත කර UTF-8 ලෙස සුරකින්න. වෙනසක් කළ පසු බ්‍රවුසරය නැවත පූරණය කරන්න.

## 1. Start with data/config.js

1. Open **data/config.js** and find the field by name. Edit the words inside quotation marks. Keep the quotation marks, brackets and commas.
2. Most display text values have two entries, English first and Sinhala second. For example, `["New English text", "නව සිංහල පෙළ"]`.
3. To add quotes inside a string, use typographic quotation marks like “Rajagala”. Use an empty string `""` for a link you do not have yet.
4. Save, refresh the local preview and check the same page in English and Sinhala.

| Change | Field |
| --- | --- |
| Exhibition name, taglines and hashtag | `name`, `tagline`, `campaign`, `hashtag` |
| Logo and colours | `logo` and `colors` in hex such as `"#142E24"`. Replace **assets/icons/logo.svg** too if you want to update the browser icon everywhere. |
| University module and project details | `project`, `university`, `contactDetails`, `contactEmail` |
| Social profile links | `socialLinks`. Add the full approved profile URL. An empty value leaves that profile hidden. |
| Feedback and tour enquiries | `googleFormsUrl` and `packageInterestUrl`. Add approved public respondent links, then test each as a visitor. |
| Hero and virtual assets | `media` and `mediaCredits`. Follow the [media guide](IMAGE_GUIDE.md). |

**සිංහල:** **data/config.js** තුළ නම, සටන් පාඨ, වර්ණ, ලාංඡනය හා සබැඳි වෙනස් කරන්න. ඉංග්‍රීසි පළමුවත් සිංහල දෙවැනියටත් යොදන්න. සබැඳියක් නැති නම් `""` තබන්න.

## 2. Update descriptions and editable activities

| Content | File |
| --- | --- |
| Site introduction, monuments, timelines, experience cards, photo captions, citations and guide answers | `data/content.js` |
| Regional destination names, source links, verified pins and suggested routes | `data/destinations.js` |
| Tour names, audience, durations, steps and proposed inclusions | `data/packages.js` |
| Visit preparation and responsible pledge | `data/visit.js` |
| Standard navigation and interface labels | `data/translations.js` |
| Quiz questions, options and explanations | `data/quiz-data.js` |
| Workshop dashboard values and strategy lists | `data/strategy.js` |

To edit a pin, verify its latitude and longitude from a mapping or official source, keep them in that order and update its `source`. Use `pin: null` if a location is awaiting verification. The location button and map search link still work.

To edit a quiz answer, count the correct option from zero. The first option is 0, the second is 1, and the third is 2. Keep a credible citation with each explanation.

To edit a KPI, change its proposed target and sample value in `data/strategy.js`. Reset the demonstration dashboard in your browser to pick up the new defaults. Put real analytics in your project’s authorized reporting process.

**සිංහල:** විස්තර සඳහා **data/content.js**, ගමනාන්ත සඳහා **data/destinations.js** හා පැකේජ සඳහා **data/packages.js** සංස්කරණය කරන්න. තහවුරු නොකළ ස්ථාන සඳහා `pin: null` තබන්න. ප්‍රශ්න පිළිතුරු ගණන් කිරීම 0 සිට ආරම්භ වේ.

## 3. Change a page title or description

Open that page’s HTML file. Update its heading or search description in the metadata and preview text. The on-screen headings and short sections come from **data/translations.js**, **js/pages.js**, **js/marketing.js** or **js/virtual.js**. Search for the existing phrase, replace only quoted text and keep the two language versions together.

**සිංහල:** පිටුවේ නාමය හා විස්තර සඳහා අදාළ HTML ගොනුව බලන්න. තිරයේ පෙළ සඳහා පැරණි වාක්‍යය **data/** හෝ **js/** ගොනුවල සොයන්න.

## 4. Check your change

- Open the updated page in both languages and try its links first.
- If a whole page shows just a heading and a short description after an edit, restore the most recently edited file from your copy and reapply the change one line at a time.
- Check the site from another browser or a phone before the exhibition.

**සිංහල:** භාෂා දෙකෙන්ම පිටුව හා සබැඳි පරීක්ෂා කරන්න. පිටුව පූරණය නොවේ නම් අවසන් සංස්කරණය කළ ගොනුව පිටපතෙන් නැවත ගන්න.

## V3.0 heritage styling and motion

Change the six established brand aliases and the paper, ink, muted text and border colours in `SITE_CONFIG.colors` in **data/config.js**. Use six-digit hex values. Keep the fallback values in **css/style.css** in sync because the HTML fallback can render before JavaScript. **css/heritage.css** owns the component palette, typography, photography and responsive layout. **Marketing Strategy** shows the original exhibition swatches using `SITE_CONFIG.exhibitionColors`. **css/animations.css** and **js/heritage-motion.js** own the shared visitor motion and timing.

Default heading, body and Sinhala families remain editable under `SITE_CONFIG.fonts`. Put Studio-specific style overrides in **css/studio-overrides.css**, which loads after the heritage styles. Keep the generated Studio identifiers, placement metadata and animation records when updating the Studio export. The heritage script skips targets assigned to Studio motion. Check both standard and reduced motion after a Studio export.

The supplied Studio alt text, photo punctuation placeholders and caption overrides are preserved verbatim. See **CONTENT_INTEGRITY_REPORT.md** for the six affected photo records and consult **SOURCES.md** when verifying future credit edits.
