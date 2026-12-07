// Use paths relative to the folder containing index.html.
// Text pairs are English first, Sinhala second.
window.SITE_CONFIG = {
  name: ["Rediscover Rajagala", "රජගල යළි සොයා යමු"],
  tagline: ["Discover History. Embrace Nature. Find Peace.", "ඉතිහාසය සොයන්න. සොබාදහම විඳින්න. සැනසීම ලබන්න."],
  campaign: ["Gateway to the Past", "අතීතයට පිවිසෙන දොරටුව"],
  exhibitionTagline: ["Gateway to the Past", "අතීතයට පිවිසෙන දොරටුව"],
  hashtag: "#RediscoverRajagala",
  logo: "assets/icons/logo.svg",
  colors: { forest: "#211710", green: "#3D291E", gold: "#D6B77B", earth: "#704B32", sand: "#EFE4D1", white: "#FFFFFF", paper: "#F9F5ED", ink: "#30241C", muted: "#645245", line: "#D9C8B3" },
  // Keep the original academic branding sample and its printed hex values.
  exhibitionColors: { forest: "#40533D", green: "#40533D", gold: "#B69868", earth: "#503725", sand: "#F4ECDC", white: "#FFFFFF" },
  fonts: { heading: "Instrument Serif", body: "DM Sans", sinhala: "Noto Sans Sinhala" },
  project: "MTM 2234 – Tourism, Hospitality and Event Marketing",
  university: ["University group exhibition project", "විශ්වවිද්‍යාල කණ්ඩායම් ප්‍රදර්ශන ව්‍යාපෘතිය"],
  contactEmail: "",
  contactDetails: ["Use the exhibition feedback activity to share your impressions.", "ඔබේ අදහස් ප්‍රදර්ශන ප්‍රතිචාර ක්‍රියාකාරකම හරහා බෙදාගන්න."],
  googleFormsUrl: "",
  packageInterestUrl: "",
  socialLinks: { Facebook: "", Instagram: "", TikTok: "", YouTube: "" },
  // Add credits as { text: ["English credit", "Sinhala credit"], url: "https://…" }.
  mediaCredits: { hero: null, video: null, model: { text: ["Student-created educational 3D model; not an authenticated reconstruction.", "සිසුන් නිර්මාණය කළ අධ්‍යාපනික ත්‍රිමාණ ආකෘතියකි; තහවුරු කළ ප්‍රතිනිර්මාණයක් නොවේ."], url: "" }, comparison: null, panorama: null },
  media: {
    hero: "assets/images/illustrations/hero.webp",
    placeholder: "assets/images/landscape-placeholder.svg",
    monumentDiagram: "assets/images/monument-diagram.svg",
    localVideo: "",
    captionsVtt: "",
    youtubeUrl: "",
    model: "assets/models/rajagala.glb",
    enableModel: true,
    enableIOSAR: false,
    iosModel: "assets/models/rajagala.usdz",
    comparisonPresent: "assets/images/rajagala-hero.webp",
    comparisonPast: "",
    panorama: ""
  }
};

// Managed photo descriptions and credits from Rajagala Admin Studio.
window.SITE_CONFIG.cmsPhotos = {
  "hero": {
    "title": [
      "Stone pillars at Rajagala",
      "Stone pillars at Rajagala"
    ],
    "alt": [
      "..",
      ".."
    ],
    "cmsCredit": "..",
    "source": "",
    "removed": false,
    "showInGallery": false
  },
  "stupa": {
    "title": [
      "Stupa remains",
      "Stupa remains"
    ],
    "alt": [
      "..",
      ".."
    ],
    "cmsCredit": "..",
    "source": "",
    "removed": false,
    "showInGallery": false
  },
  "gal-oya": {
    "title": [
      "Senanayake Samudraya",
      "Senanayake Samudraya"
    ],
    "alt": [
      ",,",
      ",,"
    ],
    "cmsCredit": ",,",
    "source": "",
    "removed": false,
    "showInGallery": false
  },
  "cave": {
    "title": [
      "Umbrella Cave",
      "Umbrella Cave"
    ],
    "alt": [
      "..",
      ".."
    ],
    "cmsCredit": "..",
    "source": "",
    "removed": false,
    "showInGallery": false
  },
  "stone": {
    "title": [
      "Buddha sculpture at Rajagala",
      "Buddha sculpture at Rajagala"
    ],
    "alt": [
      ",,",
      ",,"
    ],
    "cmsCredit": ",,",
    "source": "",
    "removed": false,
    "showInGallery": false
  },
  "ruins": {
    "title": [
      "Monastic remains",
      "Monastic remains"
    ],
    "alt": [
      "..",
      ".."
    ],
    "cmsCredit": "..",
    "source": "",
    "removed": false,
    "showInGallery": false
  }
};

// Keep original source records rather than punctuation-only Studio overrides.
for (const [id, photo] of Object.entries(window.SITE_CONFIG.cmsPhotos)) {
  if (photo.alt?.every(value => /^[.,\s]*$/.test(value))) delete photo.alt;
  if (/^[.,\s]*$/.test(photo.cmsCredit || "")) delete photo.cmsCredit;
  if (!photo.source) delete photo.source;
  if (photo.title?.[0] === photo.title?.[1]) delete photo.title;
}
// Optional approved project media: set these paths only after adding real files.
window.SITE_CONFIG.exhibition = {
  physicalStupaPhoto: "",
  physicalMapPhoto: "",
  filmStatus: ["In production — AI-assisted promotional film", "සකස් කරමින් පවතින AI ප්‍රචාරණ වීඩියෝව"],
  team: [], // {name: "...", role: ["English role", "Sinhala role"]}
  clusterConfirmed: false
};
