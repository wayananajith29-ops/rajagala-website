// Sample values illustrate the exhibit dashboard. Replace with targets you have agreed with your group.
const METRICS = [
  ["views",["Website visits","වෙබ් පිවිසුම්"],["Visits during the exhibition campaign","ප්‍රදර්ශන ව්‍යාපාරය තුළ පිවිසුම්"],750,320,""],
  ["qr",["QR code scans","QR කේත ස්කෑන්"],["Scans from the stall and brochures","කුටිය හා පත්‍රිකා ස්කෑන්"],180,66,""],
  ["reach",["Social media reach","සමාජ මාධ්‍ය ළඟාවීම"],["Unique accounts reached, per platform","වේදිකාව අනුව ළඟා වූ ගිණුම්"],3000,1060,""],
  ["engagement",["Engagement rate","සහභාගීත්ව අනුපාතය"],["Interactions ÷ reach × 100","අන්තර්ක්‍රියා ÷ ළඟාවීම × 100"],5,3.2,"%"],
  ["interest",["Tour package interest","පැකේජ උනන්දුව"],["Unique expressions of interest via an authorized form","අනුමත පෝරමයකින් ලැබෙන උනන්දුව"],50,18,""],
  ["feedback",["Visitor feedback","අමුත්තන්ගේ ප්‍රතිචාර"],["Completed exhibition responses","සම්පූර්ණ ප්‍රදර්ශන ප්‍රතිචාර"],60,24,""],
  ["intention",["Destination visit intention","ගමනාන්තයට යාමේ අදහස"],["Likely to visit ÷ valid answers × 100","යාමට කැමති ÷ වලංගු පිළිතුරු × 100"],70,52,"%"]
];
const MIX = [
  [
    [
      "Product",
      "නිෂ්පාදනය"
    ],
    [
      "Proposed guided heritage walks, nature and spiritual experiences, 3D/AR, Brāhmī souvenir cards and educational mini games. The interactive website is a student prototype, not a live tour operator.",
      "යෝජිත උරුම පා ගමන්, සොබා හා ආධ්‍යාත්මික අත්දැකීම්, ත්‍රිමාණ/AR, බ්‍රාහ්මී සිහිවටන කාඩ්පත් හා අධ්‍යාපනික ක්‍රීඩා. වෙබ් අඩවිය ශිෂ්‍ය මූලාකෘතියකි; ක්‍රියාත්මක සංචාරක සේවාවක් නොවේ."
    ]
  ],
  [
    [
      "Price",
      "මිල"
    ],
    [
      "Use value-based and cost-based pricing: student, family and group options. Sample budgets are planning assumptions; validate fees, group size, supplier quotations and willingness to pay before selling.",
      "වටිනාකම හා වියදම මත මිල නියම කරන්න. ශිෂ්‍ය, පවුල් හා කණ්ඩායම් විකල්ප සලසන්න. ආදර්ශ මිල උපකල්පන පමණි; විකිණීමට පෙර ගාස්තු, කණ්ඩායම් ප්‍රමාණය හා ගෙවීමට කැමැත්ත තහවුරු කරන්න."
    ]
  ],
  [
    [
      "Place",
      "බෙදාහැරීම"
    ],
    [
      "Distribute information through the website and exhibition QR codes. Propose local guide, hotel, travel agency and regional partner referrals; confirm access and agreements before sale.",
      "වෙබ් අඩවිය සහ QR කේත මගින් තොරතුරු ලබාදෙන්න. දේශීය මාර්ගෝපදේශක, හෝටල්, සංචාරක නියෝජිත හා කලාපීය හවුල්කරුවන් යෝජනා කර ගිවිසුම් තහවුරු කරන්න."
    ]
  ],
  [
    [
      "Promotion",
      "ප්‍රවර්ධනය"
    ],
    [
      "Differentiation through digital marketing, AR demonstrations, interactive Brāhmī cards, gamification, the planned AI-assisted film, exhibition events and consistent heritage branding.",
      "ඩිජිටල් අලෙවිකරණය, AR ප්‍රදර්ශන, බ්‍රාහ්මී කාඩ්පත්, ක්‍රීඩා, සැලසුම් කරන AI වීඩියෝව හා සන්නාමකරණය මගින් විභේදනය කරන්න."
    ]
  ],
  [
    [
      "People",
      "පුද්ගලයන්"
    ],
    [
      "Propose trained local guides, community food and transport providers, tourism and archaeological authorities, and a student technology team. Agree training, safety and fair local benefits.",
      "පුහුණු දේශීය මාර්ගෝපදේශකයන්, ආහාර හා ප්‍රවාහන සපයන්නන්, සංචාරක හා පුරාවිද්‍යා බලධාරීන් සහ ශිෂ්‍ය තාක්ෂණ කණ්ඩායම සම්බන්ධ කිරීමට යෝජනා කරන්න."
    ]
  ],
  [
    [
      "Process",
      "ක්‍රියාවලිය"
    ],
    [
      "Awareness via video or poster → website → itinerary and access checks → enquiry → guided visit → AR, Brāhmī and games → souvenir and feedback. Keep a non-digital alternative.",
      "වීඩියෝ හෝ පෝස්ටරය → වෙබ් අඩවිය → සැලසුම හා ප්‍රවේශ පරීක්ෂාව → විමසීම → මාර්ගෝපදේශිත සංචාරය → AR, බ්‍රාහ්මී හා ක්‍රීඩා → සිහිවටන හා ප්‍රතිචාර. ඩිජිටල් නොවන විකල්පයක් තබන්න."
    ]
  ],
  [
    [
      "Physical evidence",
      "භෞතික සාක්ෂි"
    ],
    [
      "Handmade stupa model, physical map, consistent logo, posters, exhibition stall, digital website, and approved interpretation signs and visitor facilities. The prototypes support interpretation rather than altering protected ruins.",
      "අතින් නිර්මාණය කළ ස්තූප ආකෘතිය, භෞතික සිතියම, ලාංඡනය, පෝස්ටර්, ප්‍රදර්ශන කුටිය, වෙබ් අඩවිය හා අනුමත තොරතුරු පුවරු. මේ මූලාකෘති උරුමයට හානි නොකර අවබෝධය ලබාදෙයි."
    ]
  ]
];
const PARTNERS = [
  [["Archaeological authorities","පුරාවිද්‍යා බලධාරීන්"],["Review historical interpretation, conservation priorities and appropriate access.","ඉතිහාස අර්ථකථන, සංරක්ෂණ ප්‍රමුඛතා හා ප්‍රවේශය සමාලෝචනය කරන්න."]],
  [["Tourism authorities","සංචාරක බලධාරීන්"],["Coordinate destination information and align regional promotion.","ගමනාන්ත තොරතුරු හා කලාපීය ප්‍රවර්ධනය සම්බන්ධීකරණය කරන්න."]],
  [["Local communities","ප්‍රදේශීය ප්‍රජාවන්"],["Set participation priorities and agree how visitor benefit should be shared.","සහභාගීත්ව ප්‍රමුඛතා හා ප්‍රතිලාභ බෙදීම එකඟ කර ගන්න."]],
  [["Tour guides","මාර්ගෝපදේශකයන්"],["Lead small groups and explain heritage with source-based materials.","කුඩා කණ්ඩායම් මෙහෙයවා මූලාශ්‍ර මත උරුමය පැහැදිලි කරන්න."]],
  [["Hotels and homestays","හෝටල් හා නිවාස නවාතැන්"],["Offer overnight options and share careful visitor guidance.","රාත්‍රී නවාතැන් හා සැලකිලිමත් අමුත්තන්ගේ උපදෙස් දෙන්න."]],
  [["Travel agencies","සංචාරක නියෝජිත ආයතන"],["Design multi-stop routes around confirmed access and visitor needs.","තහවුරු කළ ප්‍රවේශය හා අමුත්තන්ගේ අවශ්‍යතා අනුව බහු නැවතුම් මඟ සකසන්න."]],
  [["Transport providers","ප්‍රවාහන සපයන්නන්"],["Coordinate safe drop-off and return arrangements.","ආරක්ෂිත බැස්සවීම සහ ආපසු ගමන් සම්බන්ධීකරණය කරන්න."]],
  [["Local businesses","ප්‍රදේශීය ව්‍යාපාර"],["Provide opportunities for local food and other visitor services.","ප්‍රදේශීය ආහාර හා වෙනත් අමුත්තන්ගේ සේවා සඳහා අවස්ථා සලසන්න."]]
];
const SWOT = [
  [["Strengths","ශක්තීන්"],[["Documented archaeology and a forest setting","වාර්තාගත පුරාවිද්‍යාව හා වනාන්තර පරිසරය"],["Buddhist cultural significance","බෞද්ධ සංස්කෘතික වැදගත්කම"],["Potential for heritage, nature and learning experiences","උරුම, සොබා හා අධ්‍යයන අත්දැකීම් සඳහා හැකියාව"]]],
  [["Weaknesses","දුර්වලතා"],[["Limited awareness is a campaign hypothesis","සීමිත දැනුවත්භාවය ප්‍රචාරක උපකල්පනයකි"],["Visitor infrastructure and last-mile access need an audit","අමුත්තන්ගේ පහසුකම් හා අවසන් ප්‍රවේශය පරීක්ෂා කළ යුතුයි"],["Conservation and terrain may limit access","සංරක්ෂණය හා භූමිය ප්‍රවේශය සීමා කළ හැකිය"]]],
  [["Opportunities","අවස්ථා"],[["Test digital promotion and QR-led exhibition discovery","ඩිජිටල් ප්‍රවර්ධනය හා QR හරහා ප්‍රදර්ශනය පරීක්ෂා කරන්න"],["Develop heritage and educational visits","උරුම හා අධ්‍යාපන ගමන් සංවර්ධනය කරන්න"],["Co-design a low-impact regional trail","අඩු බලපෑම් සහිත කලාපීය මඟක් එක්ව සකසන්න"]]],
  [["Threats","තර්ජන"],[["Litter, path wear and damage to remains are plausible risks","කසළ, මාර්ග ගෙවීම හා නටබුන් හානි ඇතිවිය හැකිය"],["Unmanaged visitor pressure could compromise conservation","පාලනය නොකළ අමුත්තන්ගේ පීඩනය සංරක්ෂණයට හානි කළ හැකිය"],["Established destinations may compete for attention","ප්‍රසිද්ධ ගමනාන්ත සමග අවධානය සඳහා තරඟයක් විය හැකිය"]]]
];
const STP = [
  [["Segmentation","වෙළෙඳපොළ කොටස්"],[
    [["Geographic","භූගෝලීය"],["Domestic and international visitors","දේශීය හා ජාත්‍යන්තර අමුත්තන්"]],
    [["Demographic","ජනගහන"],["Students, young adults, adults, families, heritage enthusiasts and educational groups","සිසුන්, තරුණ හා වැඩිහිටියන්, පවුල්, උරුම ලෝලීන් හා අධ්‍යයන කණ්ඩායම්"]],
    [["Psychographic","මානසික රුචි"],["Culture, nature, history, adventure and spirituality","සංස්කෘතිය, සොබාදහම, ඉතිහාසය, ත්‍රාසය හා ආධ්‍යාත්මිකත්වය"]],
    [["Behavioural","හැසිරීම්"],["Heritage visits, hiking, photography, research and educational travel","උරුම ගමන්, කඳු ගමන්, ඡායාරූප, පර්යේෂණ හා අධ්‍යයන ගමන්"]]
  ]],
  [["Targeting","ඉලක්ක කිරීම"],[
    [["Primary","ප්‍රධාන"],["Cultural and heritage tourists","සංස්කෘතික හා උරුම සංචාරකයන්"]],
    [["Secondary","ද්විතීයික"],["Nature and adventure tourists","සොබා හා ත්‍රාසජනක සංචාරකයන්"]],
    [["Additional","අතිරේක"],["Educational and spiritual visitors","අධ්‍යයන හා ආධ්‍යාත්මික අමුත්තන්"]]
  ]]
];
const JOURNEY = [
  [
    [
      "Awareness",
      "දැනුවත්භාවය"
    ],
    [
      "Posters, social media and the planned AI-assisted film introduce Rajagala.",
      "පෝස්ටර්, සමාජ මාධ්‍ය හා යෝජිත AI වීඩියෝව රජගල හඳුන්වයි."
    ]
  ],
  [
    [
      "Interest",
      "උනන්දුව"
    ],
    [
      "An exhibition demonstration or QR code invites exploration.",
      "ප්‍රදර්ශන අත්දැකීම හෝ QR කේතය ගවේෂණයට ආරාධනා කරයි."
    ]
  ],
  [
    [
      "Website exploration",
      "වෙබ් ගවේෂණය"
    ],
    [
      "Explore the map, 3D models, Brāhmī cards and mini games.",
      "සිතියම, ත්‍රිමාණ ආකෘති, බ්‍රාහ්මී කාඩ්පත් හා ක්‍රීඩා බලන්න."
    ]
  ],
  [
    [
      "Trip planning",
      "ගමන් සැලසුම"
    ],
    [
      "Compare proposed packages, confirm access and enquire before travel.",
      "යෝජිත පැකේජ සසඳා ප්‍රවේශය තහවුරු කර ගමනට පෙර විමසන්න."
    ]
  ],
  [
    [
      "Destination visit",
      "ගමනාන්තයට පැමිණීම"
    ],
    [
      "Follow permitted paths and local guidance.",
      "අවසර ලත් මාර්ග හා දේශීය උපදෙස් අනුගමනය කරන්න."
    ]
  ],
  [
    [
      "Experience",
      "අත්දැකීම"
    ],
    [
      "Learn through heritage, optional AR, activities and community services.",
      "උරුමය, විකල්ප AR, ක්‍රියාකාරකම් හා ප්‍රජා සේවා හරහා ඉගෙනගන්න."
    ]
  ],
  [
    [
      "Feedback",
      "ප්‍රතිචාර"
    ],
    [
      "Share feedback through an approved channel; keep personal data private.",
      "අනුමත මාර්ගයකින් ප්‍රතිචාර දෙන්න; පෞද්ගලික දත්ත ආරක්ෂා කරන්න."
    ]
  ],
  [
    [
      "Recommendation",
      "නිර්දේශය"
    ],
    [
      "Share your digital souvenir and responsible visit tips.",
      "ඩිජිටල් සිහිවටනය හා වගකීම් සහිත සංචාර උපදෙස් බෙදාගන්න."
    ]
  ]
];

// V4 strategy updates, aligned with the live pricing prototype.
MIX[0][1]=["Five proposed packages, customizable itineraries, heritage, nature, spirituality, education, hiking, photography, AR, Brahmi cards, games and digital souvenirs.","යෝජිත පැකේජ පහ, පුද්ගලීකරණය කළ ගමන්, උරුමය, සොබාදහම, ආධ්‍යාත්මිකත්වය, අධ්‍යාපනය, කඳු නැගීම, ඡායාරූප, AR, බ්‍රාහ්මී හා ක්‍රීඩා."];
MIX[1][1]=["Cost-based, value-based, segmented, bundle, optional-service, group-based and distance-based dynamic pricing. Separate package base and road transport. All prices are estimates, subject to supplier confirmation.","වියදම් හා වටිනාකම් මත මිල, වෙළෙඳපොළ කොටස්, පැකේජ, අමතර සේවා, කණ්ඩායම් හා මාර්ග දුර අනුව වෙනස්වන මිල. මූලික මිල හා ප්‍රවාහනය වෙනමයි. සියලු මිල තහවුරු කළ යුතුයි."];
MIX[2][1]=["Website, online planner, QR codes and exhibition. Propose local guides, hotels, homestays, travel agencies and regional partners; confirm agreements.","වෙබ් අඩවිය, ගමන් සැලසුම, QR කේත හා ප්‍රදර්ශනය. දේශීය මාර්ගෝපදේශක, හෝටල්, නවාතැන් හා සංචාරක නියෝජිත හවුල්කාරීත්ව තහවුරු කරන්න."];
MIX[3][1]=["Differentiation, digital and experiential marketing, interactive Brahmi cards, gamification, destination branding, social media, planned AI film, exhibition and personalized tour promotion.","විභේදනය, ඩිජිටල් හා අත්දැකීම් අලෙවිකරණය, බ්‍රාහ්මී කාඩ්පත්, ක්‍රීඩා, සන්නාමය, සමාජ මාධ්‍ය, යෝජිත AI වීඩියෝව හා පුද්ගලීකරණය කළ ප්‍රවර්ධනය."];
MIX[4][1]=["Local community, guides, drivers, food and accommodation providers, tourism and archaeological authorities, student and technology teams. Partnerships are proposed.","ප්‍රජාව, මාර්ගෝපදේශක, රියදුරන්, ආහාර හා නවාතැන් සපයන්නන්, සංචාරක හා පුරාවිද්‍යා බලධාරීන්, ශිෂ්‍ය හා තාක්ෂණ කණ්ඩායම්. හවුල්කාරීත්ව යෝජිතයි."];
MIX[5][1]=["Awareness → interest → website → package selection → trip plan → dynamic quote → enquiry → supplier confirmation → visit → experience → feedback → recommendation.","දැනුවත්භාවය → උනන්දුව → වෙබ් අඩවිය → පැකේජය → සැලසුම → මිල ඇස්තමේන්තුව → විමසීම → තහවුරු කිරීම → ගමන → අත්දැකීම → ප්‍රතිචාර → නිර්දේශය."];
MIX[6][1]=["Physical stupa, map, logo, posters, stall, website, digital quotations, printable itineraries, passport and Brahmi souvenirs.","ස්තූප ආකෘතිය, සිතියම, ලාංඡනය, පෝස්ටර්, කුටිය, වෙබ් අඩවිය, මිල ඇස්තමේන්තු, මුද්‍රිත සැලසුම්, පාස්පෝට් හා බ්‍රාහ්මී සිහිවටන."];
STP[0][1][0][1]=["Domestic and international visitors; nearby and long-distance travellers.","දේශීය හා ජාත්‍යන්තර අමුත්තන්; ආසන්න හා දුර ගමන්."];
STP[0][1][1][1]=["Students, young adults, adults, families, educational groups and budget segments.","සිසුන්, තරුණ හා වැඩිහිටියන්, පවුල්, අධ්‍යයන කණ්ඩායම් හා අයවැය කොටස්."];
STP[0][1][2][1]=["Culture, nature, history, adventure, spirituality and technology.","සංස්කෘතිය, සොබාදහම, ඉතිහාසය, ත්‍රාසය, ආධ්‍යාත්මිකත්වය හා තාක්ෂණය."];
STP[0][1][3][1]=["Heritage visits, hiking, photography, education, digital experiences, group and budget travel.","උරුම, කඳු ගමන්, ඡායාරූප, අධ්‍යයන, ඩිජිටල්, කණ්ඩායම් හා අයවැය සංචාර."];
STP[1][1][0][1]=["Cultural and heritage tourists — Discover Rajagala / Interactive Heritage Tour.","සංස්කෘතික හා උරුම සංචාරකයන් — Discover Rajagala / Interactive Heritage Tour."];
STP[1][1][1][1]=["Nature and adventure tourists — Eastern Heritage Trail.","සොබා හා ත්‍රාසජනක සංචාරකයන් — Eastern Heritage Trail."];
STP[1][1][2][1]=["Educational and spiritual visitors — Young Archaeologist / Journey to Serenity. Technology-oriented travellers cross segments.","අධ්‍යයන හා ආධ්‍යාත්මික අමුත්තන් — Young Archaeologist / Journey to Serenity. තාක්ෂණ රුචි අය සියලු කොටස්වලට අදාළයි."];
