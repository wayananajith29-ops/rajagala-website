// Edit the English and Sinhala text together. Image ids refer to the list below.
const PROJECT_URL = "https://fhss.sjp.ac.lk/rajagala/";
const MONUMENTS_URL = PROJECT_URL + "rajagala-location-and-monuments/";
const SIGNIFICANCE_URL = PROJECT_URL + "significance-of-the-rajagala-archaeological-reserve-and-values-associated-with-it/";
const UNESCO_URL = "https://whc.unesco.org/en/tentativelists/6454/";
const SIDDHAM_URL = "https://siddham.network/inscription/in03222/";
const SUNDIAL_URL = "https://www.sjp.ac.lk/news/jayewardenepura-archaeologists-found-1000-years-old-tone-sundial-at-rajagala/";
const GSTC_URL = "https://www.gstc.org/gstc-criteria/gstc-destination-criteria/";
const LICENSE_CC = "https://creativecommons.org/licenses/by-sa/4.0/";
const INTRO = [
  "In the forested hills of Ampara, the remains of an ancient Buddhist monastery lie among rock shelters, stone stairways and trees. Rajagala brings early Sri Lankan history and the eastern landscape into the same walk.",
  "අම්පාරේ වනාන්තර කඳු අතර, ගල් ලෙන්, පියගැට හා ගස් මැද පුරාණ බෞද්ධ ආරාමයක නටබුන් හමුවේ. රජගලදී ශ්‍රී ලංකාවේ මුල් ඉතිහාසයත් නැගෙනහිර සොබාදහමත් එකම ගමනකින් දැකගත හැකිය."
];
const POSITION = [
  "Rajagala is an interactive heritage destination where ancient history, natural beauty, spiritual serenity and modern digital technology come together through personalized travel experiences.",
  "රජගල යනු පුරාණ ඉතිහාසය, ස්වභාවික සුන්දරත්වය, ආධ්‍යාත්මික නිස්කලංක බව සහ නවීන ඩිජිටල් තාක්ෂණය සහ පුද්ගලීකරණය කළ සංචාරක සැලසුම් එකට එක්වන අන්තර්ක්‍රියාකාරී උරුම ගමනාන්තයකි."
];
const VALUE_PROPOSITION = [
  "Discover over two millennia of Sri Lankan heritage through archaeology, forest landscapes and spiritual reflection, enriched by interactive 3D, Brāhmī name cards, learning games and personalized travel planning.",
  "පුරාවිද්‍යාව, වනාන්තර හා ආධ්‍යාත්මික නිස්කලංක බව ඔස්සේ වසර දෙදහසකට අධික උරුමයක් සොයන්න; ත්‍රිමාණ දසුන්, බ්‍රාහ්මී නාම කාඩ්පත් හා අධ්‍යාපනික ක්‍රීඩා මගින් එය අත්විඳින්න."
];
const rajagalaPhoto = (number, name, title, alt, categories) => ({
  path: "assets/images/" + name + ".webp", mobile: "assets/images/" + name + "-mobile.webp", width:1800, title, alt, categories, author:"L Manju",
  source:"https://commons.wikimedia.org/wiki/File:Rajagala_Archaeological_Site_" + number + ".jpg",
  license:"CC BY-SA 4.0", licenseUrl:LICENSE_CC, modified:true
});
const PHOTOS = {
  hero: rajagalaPhoto(1,"rajagala-hero",["Stone pillars at Rajagala","රජගල ගල් කණු"],["Rows of stone pillars on a low platform with trees behind them","ගස් අතර පහත් වේදිකාවක ඇති ගල් කණු පේළි"],["heritage","architecture"]),
  cave: rajagalaPhoto(2,"rajagala-cave",["Umbrella Cave","කුඩ ලෙන"],["Wide rock overhang above a shaded cave opening","සෙවණැති ලෙන් දොරටුව උඩින් විහිදුණු ගල් පර්වතය"],["heritage","nature","landscape"]),
  stone: rajagalaPhoto(3,"rajagala-stone",["Buddha sculpture at Rajagala","රජගල බුද්ධ ප්‍රතිමාව"],["Large carved stone Buddha sculpture lying under trees at Rajagala","රජගල ගස් යට තිරස්ව ඇති ගලින් කැටයම් කළ විශාල බුද්ධ ප්‍රතිමාව"],["heritage","technology"]),
  ruins: rajagalaPhoto(4,"rajagala-ruins",["Monastic remains","ආරාම නටබුන්"],["Standing stone pillars and scattered masonry against dense woodland","ඝන වනාන්තරය අසල ගල් කණු හා ගඩොල් නටබුන්"],["architecture","landscape","conservation"]),
  stupa: rajagalaPhoto(5,"rajagala-heritage",["Stupa remains","ස්තූප නටබුන්"],["Low brick stupa remains with wooded hills beyond","වනාන්තර කඳු ඉදිරියේ පහත් ගඩොල් ස්තූප නටබුන්"],["heritage","architecture","stories"])
};
// User-provided concept visuals; provenance/site accuracy not independently verified.
Object.assign(PHOTOS, {
  "visual-aerial": {
    "path": "assets/images/illustrations/aerial.webp",
    "mobile": "assets/images/illustrations/aerial-mobile.webp",
    "width": 1672,
    "title": [
      "A forest monastery from above",
      "වනාන්තර ආරාමයක ගුවන් දසුන"
    ],
    "alt": [
      "Illustrative aerial view of forested hills and stone foundations",
      "වනාන්තර කඳු සහ ගල් පදනම්වල සංකල්පිත ගුවන් දසුන"
    ],
    "categories": [
      "nature",
      "landscape",
      "architecture",
      "illustration"
    ],
    "illustration": true,
    "showInGallery": true
  },
  "visual-stupa": {
    "path": "assets/images/illustrations/stupa.webp",
    "mobile": "assets/images/illustrations/stupa-mobile.webp",
    "width": 1672,
    "title": [
      "Stupa and stone pillars",
      "ස්තූපය සහ ගල් කණු"
    ],
    "alt": [
      "Illustrative brick stupa surrounded by trees and stone pillars",
      "ගස් හා ගල් කණු අතර ගඩොල් ස්තූපයක සංකල්පිත දසුන"
    ],
    "categories": [
      "heritage",
      "architecture",
      "stories",
      "illustration"
    ],
    "illustration": true,
    "showInGallery": true
  },
  "visual-cave": {
    "path": "assets/images/illustrations/cave.webp",
    "mobile": "assets/images/illustrations/cave-mobile.webp",
    "width": 1672,
    "title": [
      "Quiet rock shelter",
      "නිස්කලංක ගල් ලෙන"
    ],
    "alt": [
      "Illustrative shaded rock shelter with stone platform",
      "ගල් වේදිකාවක් සහිත සෙවණැති ලෙනක සංකල්පිත දසුන"
    ],
    "categories": [
      "heritage",
      "nature",
      "stories",
      "illustration"
    ],
    "illustration": true,
    "showInGallery": true
  },
  "visual-pond": {
    "path": "assets/images/illustrations/pond.webp",
    "mobile": "assets/images/illustrations/pond-mobile.webp",
    "width": 1672,
    "title": [
      "Ancient water landscape",
      "පුරාණ ජල භූ දර්ශනය"
    ],
    "alt": [
      "Illustrative stone-lined pond reflecting green trees",
      "හරිත ගස් පරාවර්තනය වන ගල් බැම්මක් සහිත පොකුණක සංකල්පිත දසුන"
    ],
    "categories": [
      "heritage",
      "technology",
      "architecture",
      "nature",
      "illustration"
    ],
    "illustration": true,
    "showInGallery": true
  },
  "visual-ruins": {
    "path": "assets/images/illustrations/ruins.webp",
    "mobile": "assets/images/illustrations/ruins-mobile.webp",
    "width": 1672,
    "title": [
      "Monastic stone foundations",
      "ආරාම ගල් පදනම්"
    ],
    "alt": [
      "Illustrative stone foundations beside a wooded rock outcrop",
      "වනාන්තර ගල් පර්වතයක් අසල ගල් පදනම්වල සංකල්පිත දසුන"
    ],
    "categories": [
      "heritage",
      "architecture",
      "illustration"
    ],
    "illustration": true,
    "showInGallery": true
  },
  "visual-vista": {
    "path": "assets/images/illustrations/vista.webp",
    "mobile": "assets/images/illustrations/vista-mobile.webp",
    "width": 1672,
    "title": [
      "Eastern forest panorama",
      "නැගෙනහිර වනාන්තර පුළුල් දසුන"
    ],
    "alt": [
      "Illustrative panoramic landscape of forest and lakes from a rocky hill",
      "ගල් කන්දක සිට වනාන්තර හා ජලාශවල සංකල්පිත පුළුල් දසුන"
    ],
    "categories": [
      "nature",
      "landscape",
      "illustration"
    ],
    "illustration": true,
    "showInGallery": true
  },
  "visual-trail": {
    "path": "assets/images/illustrations/trail.webp",
    "mobile": "assets/images/illustrations/trail-mobile.webp",
    "width": 1672,
    "title": [
      "Forest stairway",
      "වනාන්තර පියගැට මඟ"
    ],
    "alt": [
      "Illustrative stone steps winding through shaded woodland",
      "සෙවණැති වනාන්තරය හරහා ගල් පියගැට මඟක සංකල්පිත දසුන"
    ],
    "categories": [
      "nature",
      "landscape",
      "heritage",
      "illustration"
    ],
    "illustration": true,
    "showInGallery": true
  },
  "visual-sunset": {
    "path": "assets/images/illustrations/sunset.webp",
    "mobile": "assets/images/illustrations/sunset-mobile.webp",
    "width": 1672,
    "title": [
      "Golden hour among the ruins",
      "නටබුන් අතර රන්වන් සැඳෑව"
    ],
    "alt": [
      "Illustrative sunset beyond a stone terrace and pillars",
      "ගල් වේදිකාව හා කණු අතර හිරු බැසයන සංකල්පිත දසුන"
    ],
    "categories": [
      "landscape",
      "nature",
      "stories",
      "illustration"
    ],
    "illustration": true,
    "showInGallery": true
  },
  "visual-moonstone": {
    "path": "assets/images/illustrations/moonstone.webp",
    "mobile": "assets/images/illustrations/moonstone-mobile.webp",
    "width": 1672,
    "title": [
      "Stone carving and sacred architecture",
      "ගල් කැටයම් සහ පූජනීය ගෘහ නිර්මාණය"
    ],
    "alt": [
      "Illustrative carved moonstone and stairway facing a stupa",
      "ස්තූපයක් ඉදිරිපිට සඳකඩපහණ හා ගල් පියගැට පෙළක සංකල්පිත දසුන"
    ],
    "categories": [
      "heritage",
      "architecture",
      "stories",
      "illustration"
    ],
    "illustration": true,
    "showInGallery": true
  },
  "visual-hero": {
    "path": "assets/images/illustrations/hero.webp",
    "mobile": "assets/images/illustrations/hero-mobile.webp",
    "width": 1672,
    "title": [
      "Heritage above the forest",
      "වනාන්තරයට ඉහළින් උරුම දසුන"
    ],
    "alt": [
      "Illustrative view of stupa, stone pillars and forested hills",
      "ස්තූපය, ගල් කණු සහ වනාන්තර කඳු සහිත සංකල්පිත දසුන"
    ],
    "categories": [
      "heritage",
      "architecture",
      "landscape",
      "illustration"
    ],
    "illustration": true,
    "showInGallery": true
  }
});
const SOURCES = [
  [PROJECT_URL,["University of Sri Jayewardenepura · Rajagala Archaeological Project","ශ්‍රී ජයවර්ධනපුර විශ්වවිද්‍යාලය · රජගල පුරාවිද්‍යා ව්‍යාපෘතිය"],["Research, excavation and conservation aims.","පර්යේෂණ, කැණීම් සහ සංරක්ෂණ අරමුණු."]],
  [MONUMENTS_URL,["Rajagala project · Location and monuments","රජගල ව්‍යාපෘතිය · පිහිටීම සහ ස්මාරක"],["Monastic setting, caves and built remains.","ආරාම භූමිය, ලෙන් සහ ගොඩනැගිලි නටබුන්."]],
  [SIGNIFICANCE_URL,["Rajagala project · Significance and values","රජගල ව්‍යාපෘතිය · වැදගත්කම සහ වටිනාකම්"],["Monuments, water structures and scholarly interpretations.","ස්මාරක, ජල ව්‍යුහ සහ ශාස්ත්‍රීය අර්ථකථන."]],
  [UNESCO_URL,["UNESCO World Heritage Centre · Sri Lanka’s Tentative List entry","යුනෙස්කෝ ලෝක උරුම මධ්‍යස්ථානය · ශ්‍රී ලංකාවේ යෝජිත ලැයිස්තුව"],["Sri Lanka’s 2020 tentative submission documents the reserve and its conservation programme.","2020 ශ්‍රී ලංකා යෝජනාව රක්ෂිතය හා සංරක්ෂණ වැඩසටහන විස්තර කරයි."]],
  [SIDDHAM_URL,["Siddham inscription database · IN03222","සිද්ධම් ශිලාලේඛන දත්ත ගබඩාව · IN03222"],["Scholarly record of the early Brāhmī inscription naming Mahinda and Ittiya.","මහින්ද හා ඉත්තිය නම් සඳහන් මුල් බ්‍රාහ්මී ලිපියේ ශාස්ත්‍රීය වාර්තාව."]],
  ["https://ir.lib.pdn.ac.lk/items/07f2ccd1-4977-4204-ba46-09ee6b22fd2d/full",["S. Paranavitana (1962) · Rajagala inscription study","එස්. පරණවිතාන (1962) · රජගල සෙල්ලිපි අධ්‍යයනය"],["Original epigraphic study, held by the University of Peradeniya.","පේරාදෙණිය විශ්වවිද්‍යාලයේ සුරැකෙන මුල් ශිලාලේඛන අධ්‍යයනය."]],
  [SUNDIAL_URL,["University of Sri Jayewardenepura · Stone sundial report","ශ්‍රී ජයවර්ධනපුර විශ්වවිද්‍යාලය · ගල් හිරු තැටි වාර්තාව"],["University report identifying the excavated object as a stone sundial.","කැණීමෙන් ලැබුණු වස්තුව ගල් හිරු තැටියක් ලෙස හඳුනාගත් වාර්තාව."]],
  ["https://doi.org/10.1016/S0261-5177(99)00095-3",["D. Buhalis (2000) · Marketing the competitive destination of the future","ඩී. බුහාලිස් (2000) · ගමනාන්ත අලෙවිකරණය"],["Destination marketing, visitor experiences and stakeholder coordination.","ගමනාන්ත අලෙවිකරණය, අත්දැකීම් හා පාර්ශ්ව සම්බන්ධීකරණය."]],
  [GSTC_URL,["Global Sustainable Tourism Council · Destination Standard","ගෝලීය තිරසාර සංචාරක කවුන්සිලය · ගමනාන්ත ප්‍රමිතිය"],["Framework for visitor management and cultural, environmental and community impacts.","අමුත්තන් කළමනාකරණය සහ සංස්කෘතික, පාරිසරික හා ප්‍රජා බලපෑම් සඳහා රාමුව."]]
];
const STATUS = {
  documented:["Documented feature","වාර්තාගත අංගය"], interpretation:["Archaeological interpretation","පුරාවිද්‍යාත්මක අර්ථකථනය"],
  tradition:["Traditional account","සාම්ප්‍රදායික වාර්තාව"], concept:["Exhibition concept","ප්‍රදර්ශන සංකල්පය"],
  verify:["Verification required","තහවුරු කිරීම අවශ්‍යයි"], visit:["Confirm before visiting","පිවිසීමට පෙර තහවුරු කරන්න"]
};
const MONUMENTS = [
  {id:"inscription", icon:"script", title:["Mahinda and Ittiya inscription","මහින්ද හා ඉත්තිය සෙල්ලිපිය"],tag:"documented",body:["The early Brāhmī inscription names Iḍika (Ittiya) and Mahida (Mahinda) in connection with a nearby stupa. Paranavitana proposed a date around 200 BCE on palaeographic and historical grounds.","මුල් බ්‍රාහ්මී ලිපියේ අසල ස්තූපයක් සම්බන්ධයෙන් ඉඩික (ඉත්තිය) හා මහිත (මහින්ද) සඳහන් වේ. අක්ෂර හැඩ හා ඉතිහාසය මත පරණවිතාන ක්‍රි.පූ. 200 පමණ කාලයක් යෝජනා කළේය."],source:SIDDHAM_URL, position:[30,54]},
  {id:"caves", icon:"mountain", title:["Stone caves","ගල් ලෙන්"],tag:"documented",body:["Natural rock shelters were adapted as monastic dwellings. Inscriptions record gifts of caves to the Buddhist monastic community.","ස්වභාවික ගල් ලෙන් ආරාම වාසස්ථාන බවට සකසා ඇත. බෞද්ධ සංඝයාට ලෙන් පූජා කළ බව ලිපිවල සඳහන් වේ."],source:SIGNIFICANCE_URL, photo:"cave",position:[69,30]},
  {id:"stupas", icon:"stupa", title:["Ancient stupas","පුරාණ ස්තූප"],tag:"documented",body:["Stupas are among the documented remains, including two that share a platform. Their position helps researchers read how movement and religious spaces were arranged.","වාර්තාගත නටබුන් අතර එකම වේදිකාවක ඇති ස්තූප දෙකක් ද ඇත. ඒවායේ පිහිටීම ආගමික අවකාශ හා ගමන් මාර්ග තේරුම් ගැනීමට උපකාරී වේ."],source:SIGNIFICANCE_URL,photo:"stupa",position:[47,34]},
  {id:"monastery", icon:"columns", title:["Monastic ruins","ආරාම නටබුන්"],tag:"interpretation",body:["The upper area includes common buildings. The project tentatively identifies one structure as a refectory, a communal dining space.","ඉහළ භූමියේ පොදු ගොඩනැගිලි තිබේ. එක් ගොඩනැගිල්ලක් පොදු ආහාර ශාලාවක් ලෙස ව්‍යාපෘතිය අර්ථකථනය කරයි."],source:SIGNIFICANCE_URL,photo:"hero"},
  {id:"sculpture",icon:"stone",title:["Unfinished Buddha sculpture","නිම නොකළ බුද්ධ ප්‍රතිමාව"],tag:"documented",body:["The project records an unfinished Buddha image. It offers an opportunity to discuss the process of carving stone and the evidence that survives.","නිම නොකළ බුද්ධ ප්‍රතිමාවක් ව්‍යාපෘතිය වාර්තා කරයි. ගල් කැටයම් ක්‍රියාවලිය හා ඉතිරි සාක්ෂි ගැන සාකච්ඡා කිරීමට එය අවස්ථාවකි."],source:SIGNIFICANCE_URL,photo:"stone"},
  {id:"vessels",icon:"water",title:["Stone water vessels","ගල් ජල භාජන"],tag:"interpretation",body:["The university project records large stone bowls and interprets them as collecting spring water associated with the monastic kitchen area.","විශ්වවිද්‍යාල ව්‍යාපෘතිය විශාල ගල් භාජන වාර්තා කරයි. ඒවා ආරාමයේ මුළුතැන්ගෙයට උල්පත් ජලය එකතු කිරීම සඳහා යොදා ගත් බවට අර්ථකථනය කරයි."],source:SIGNIFICANCE_URL,position:[59,65]},
  {id:"water",icon:"water",title:["Ancient water management","පුරාණ ජල කළමනාකරණය"],tag:"documented",body:["Researchers document a tank, spillway and rock-cut ponds. The remains show how water collection was incorporated into the monastic landscape.","වැවක්, පිටවානක් සහ ගලේ කැපූ පොකුණු පර්යේෂකයන් වාර්තා කරයි. ආරාම භූමියට ජලය එක්රැස් කිරීම සම්බන්ධ වූ අයුරු නටබුන් පෙන්වයි."],source:SIGNIFICANCE_URL},
  {id:"sundial",icon:"sun",title:["Stone sundial","ගල් හිරු තැටිය"],tag:"interpretation",body:["The university reported an excavated stone object interpreted as a sundial. Its precise date and how it was used should be treated as research questions.","හිරු තැටියක් ලෙස අර්ථකථනය කළ ගල් වස්තුවක් කැණීමෙන් ලැබුණු බව විශ්වවිද්‍යාලය වාර්තා කළේය. එහි නිශ්චිත කාලය හා භාවිතය පර්යේෂණ ප්‍රශ්න වේ."],source:SUNDIAL_URL},
  {id:"chronicles",icon:"script",title:["Mahinda in the chronicles","වංශකථාවල මහින්ද හිමි"],tag:"tradition",body:["The Buddhist chronicle tradition describes relics of Mahinda being distributed after his cremation. Scholars use this tradition as context for interpreting the inscription at Rajagala.","බෞද්ධ වංශකථා සම්ප්‍රදාය අනුව මහින්ද හිමියන්ගේ ආදාහනයෙන් පසු ධාතු බෙදා දී ඇත. රජගල සෙල්ලිපිය කියවීමට විද්වතුන් එම සම්ප්‍රදාය පසුබිමක් ලෙස සලකයි."],source:SIDDHAM_URL}
];
const TIMELINE = [
  [["Around 200 BCE","ක්‍රි.පූ. 200 පමණ"],["A proposed date for the inscription","ලිපිය සඳහා යෝජිත කාලය"],"interpretation",MONUMENTS[0].body,SIDDHAM_URL],
  [["1935","1935"],["The inscription was recorded","සෙල්ලිපිය වාර්තා කිරීම"],"documented",["Siddham identifies W. E. Fernando as the survey draughtsman who recorded the inscription in 1935.","1935දී ලිපිය වාර්තා කළ සමීක්ෂණ චිත්‍ර ශිල්පියා ලෙස ඩබ්. ඊ. ප්‍රනාන්දු සිද්ධම් දත්ත ගබඩාව හඳුනා ගනී."],SIDDHAM_URL],
  [["2012","2012"],["Joint conservation work","ඒකාබද්ධ සංරක්ෂණ කටයුතු"],"documented",["The Department of Archaeology and University of Sri Jayewardenepura began joint archaeological and conservation work at the reserve.","පුරාවිද්‍යා දෙපාර්තමේන්තුව හා ශ්‍රී ජයවර්ධනපුර විශ්වවිද්‍යාලය රක්ෂිතයේ ඒකාබද්ධ පුරාවිද්‍යා හා සංරක්ෂණ කටයුතු ඇරඹූහ."],UNESCO_URL],
  [["2018","2018"],["A new excavation session","නව කැණීම් අදියරක්"],"documented",["The university records a new excavation session with Deccan College from May to June 2018.","2018 මැයි සිට ජූනි දක්වා ඩෙකන් විද්‍යාලය සමග නව කැණීම් අදියරක් විශ්වවිද්‍යාලය වාර්තා කරයි."],PROJECT_URL],
  [["2020","2020"],["Sri Lanka’s UNESCO Tentative List entry","ශ්‍රී ලංකාවේ යුනෙස්කෝ යෝජිත ලැයිස්තු ඇතුළත් කිරීම"],"documented",["Sri Lanka submitted Ancient Ariyakara Viharaya to the Tentative List. The entry is a tentative submission.","ශ්‍රී ලංකාව පුරාණ අරියකර විහාරය යෝජිත ලැයිස්තුවට ඉදිරිපත් කළේය."],UNESCO_URL]
];
const INTERESTS = {
  heritage:["Heritage","උරුමය"], nature:["Nature","සොබාදහම"], adventure:["Adventure","ත්‍රාසජනක ගමන්"],
  spiritual:["Spiritual","ආධ්‍යාත්මික"], education:["Education","අධ්‍යාපනය"], photography:["Photography","ඡායාරූපකරණය"]
};
const TRAVELLERS = {
  solo:["Solo traveller","තනි සංචාරක"], couple:["Couple","යුවළ"], family:["Family","පවුල"],
  student:["Student group","ශිෂ්‍ය කණ්ඩායම"], group:["Tourist group","සංචාරක කණ්ඩායම"]
};
const DURATIONS = { half:["Half day","අර්ධ දිනය"], day:["One day","එක් දිනය"], two:["Two days","දින දෙක"] };
const EXPERIENCES = [
  ["heritage","visual-ruins",["Walk through the monastery","ආරාමය හරහා ගමනක්"],["Explore the building remains, stupa platforms and the relationship between the monastery and its forest setting.","ගොඩනැගිලි නටබුන්, ස්තූප වේදිකා හා ආරාමය වනාන්තරය සමග බැඳෙන ආකාරය බලන්න."],["Heritage travellers and curious first-time visitors","උරුම සංචාරකයන් සහ පළමු වරට එන අය"],["Allow a half day","අර්ධ දිනයක් වෙන් කරන්න"],["Moderate, with steps and uneven stone","පියගැට හා අසම මතුපිට සහිත මධ්‍යම මට්ටම"],["Stay on open paths and leave all stonework untouched.","විවෘත මාර්ගවල රැඳී ගල් නටබුන් අත නොතබන්න."],false,"https://www.themacollection.com/wild-glamping-gal-oya/experiences/trek-to-the-lost-monastery-of-rajagala/"],
  ["nature","visual-vista",["Walk the forest edge","වනාන්තර අද්දර පා ගමන"],["Take time to notice how rock, shade and vegetation shape the approach to the ruins.","ගල්, සෙවණ හා වෘක්ෂලතා නටබුන් වෙත යන මාර්ගය හැඩ කරන අයුරු නිරීක්ෂණය කරන්න."],["Nature travellers and small groups","සොබාදහමට කැමති අය සහ කුඩා කණ්ඩායම්"],["Allow a half day","අර්ධ දිනයක් වෙන් කරන්න"],["Moderate; check the route","මධ්‍යම මට්ටම; මාර්ගය විමසන්න"],["Keep your distance from wildlife and follow local instructions.","වන සතුන්ගෙන් ඈත්ව ප්‍රදේශීය උපදෙස් පිළිපදින්න."],false],
  ["adventure","visual-trail",["A hill walk to the ruins","නටබුන් වෙත කඳු පා ගමන"],["Follow an open approach on foot and take breaks where the route allows. The site project documents historic stairways.","විවෘත මාර්ගයකින් පා ගමනින් යමින් සුදුසු තැන්වල විවේක ගන්න. ව්‍යාපෘතිය පුරාණ පියගැට මාර්ග වාර්තා කරයි."],["Prepared walkers","සූදානම් වූ පයින් ගමන් කරන්නන්"],["Allow a half day","අර්ධ දිනයක් වෙන් කරන්න"],["Moderate to strenuous for some visitors","ඇතැම් අයට මධ්‍යම සිට දුෂ්කර මට්ටම"],["Check current access and weather and turn back if conditions change.","ප්‍රවේශය හා කාලගුණය විමසා තත්ත්වය වෙනස් වුවහොත් ආපසු හැරෙන්න."],false],
  ["spiritual","visual-cave",["A moment of quiet","නිස්කලංක මොහොතක්"],["A proposed self-led reflection stop near an appropriate space, subject to site guidance.","ස්ථාන උපදෙස් අනුව සුදුසු අවකාශයක ස්වයං මෙහෙයවන නිහඬ විරාමයක් යෝජනා කෙරේ."],["Cultural and spiritual travellers","සංස්කෘතික හා ආධ්‍යාත්මික සංචාරකයන්"],["Short stop within your visit","ගමන අතර කෙටි විරාමයක්"],["Adapt to your group","කණ්ඩායමට ගැළපෙන ලෙස සකසන්න"],["Keep voices low and respect worship and posted restrictions.","නිහඬව සිට වන්දනා කටයුතු සහ සීමා ගරු කරන්න."],true],
  ["education","stone",["Read the archaeology","පුරාවිද්‍යාව කියවමු"],["Use inscriptions, water features and architecture to compare an observation with a scholarly interpretation.","ලිපි, ජල ව්‍යුහ හා ගොඩනැගිලි ඔස්සේ නිරීක්ෂණ හා විද්වත් අර්ථකථන සසඳන්න."],["Schools, universities and learning groups","පාසල්, විශ්වවිද්‍යාල හා අධ්‍යයන කණ්ඩායම්"],["Half-day learning format","අර්ධ දින අධ්‍යයන ආකෘතිය"],["Adapt to your group","කණ්ඩායම අනුව සකසන්න"],["Get permission for group activities and use paper or digital notes rather than touching objects.","කණ්ඩායම් වැඩ සඳහා අවසර ලබා ගෙන වස්තු අල්ලන්නේ නැතිව සටහන් ගන්න."],true],
  ["photography","visual-sunset",["Photograph light and stone","ආලෝකය හා ගල් ඡායාරූපගත කිරීම"],["A proposed photo walk studying the contrast between weathered masonry and forest shade.","කාලගුණයට නිරාවරණය වූ ගල් හා වනාන්තර සෙවණ අතර වෙනස නිරීක්ෂණය කරන ඡායාරූප ගමනක්."],["Photographers and creative groups","ඡායාරූප ශිල්පීන් හා නිර්මාණ කණ්ඩායම්"],["Short stop within your visit","ගමන අතර කෙටි විරාමයක්"],["Adapt to your group","කණ්ඩායම අනුව සකසන්න"],["Check photography permissions and ask before photographing people.","ඡායාරූප අවසර විමසා පුද්ගලයන් ඡායාරූපගත කිරීමට පෙර කැමැත්ත ගන්න."],true]
];
const FAQ = [
  [["Where is Rajagala?","රජගල කොහේද?"],["Rajagala is in Ampara District in Sri Lanka’s Eastern Province. The approach is near Rajagalatenna, off the Ampara–Maha Oya road.","රජගල පිහිටා ඇත්තේ ශ්‍රී ලංකාවේ නැගෙනහිර පළාතේ අම්පාර දිස්ත්‍රික්කයේය. අම්පාර–මහඔය මාර්ගයේ රජගලතැන්න අසලින් ප්‍රවේශය ඇත."]],
  [["What are the hours, fees and guide arrangements?","වේලාවන්, ගාස්තු හා මාර්ගෝපදේශක සේවා මොනවාද?"],["Confirm before visiting. Check opening hours, entry fees, guide arrangements and closures directly with the site authority.","පිවිසීමට පෙර තහවුරු කරන්න. වේලාවන්, ගාස්තු, මාර්ගෝපදේශක සේවා හා වසා දැමීම් ස්ථාන බලධාරීන්ගෙන් විමසන්න."]],
  [["Is the climb accessible?","කඳු ගමනට ප්‍රවේශ පහසුකම් තිබේද?"],["The historical approach includes steps and uneven ground. Confirm current accessibility, toilets, resting points and drop-off options before travelling. The virtual experience is available from home.","පුරාණ ප්‍රවේශ මාර්ගයට පියගැට සහ අසම බිම ඇතුළත්ය. ප්‍රවේශ පහසුකම්, වැසිකිළි, විවේක ස්ථාන හා වාහන නවත්වන තැන් ගමනට පෙර විමසන්න. අතථ්‍ය අත්දැකීම නිවසේ සිට බලන්න." ]],
  [["Can I take photographs?","ඡායාරූප ගත හැකිද?"],["Ask about photography rules at entry. Get consent for portraits and confirm any special equipment or drone permissions with the relevant authority.","ඇතුළුවන විට ඡායාරූප නීති විමසන්න. පුද්ගල ඡායාරූප සඳහා කැමැත්ත ලබා ගෙන විශේෂ උපකරණ හෝ ඩ්‍රෝන සඳහා අදාළ අවසර තහවුරු කරන්න."]],
  [["Is this an official booking or visitor site?","මෙය නිල වෙන්කිරීමේ හෝ අමුත්තන්ගේ වෙබ් අඩවියක්ද?"],["Rediscover Rajagala is a university exhibition project. The suggested itineraries, packages, passport and certificate are exhibition activities.","රජගල යළි සොයා යමු විශ්වවිද්‍යාල ප්‍රදර්ශන ව්‍යාපෘතියකි. ගමන් සැලසුම්, පැකේජ, ගමන් බලපත්‍රය හා සහතිකය ප්‍රදර්ශන ක්‍රියාකාරකම් වේ."]]
];
