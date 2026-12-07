function renderMarketing() {
  const sections=[
    ["overview",["Destination overview","ගමනාන්ත හැඳින්වීම"]],["swot",["SWOT","SWOT"]],["stp",["STP","STP"]],["mix",["Marketing mix","අලෙවිකරණ මිශ්‍රණය"]],
    ["brand",["Branding","සන්නාමකරණය"]],["partnerships",["Partnerships","හවුල්කාරිත්ව"]],["cluster",["Cluster strategy","ගමනාන්ත සමූහය"]],
    ["campaign",["Digital campaign","ඩිජිටල් ප්‍රචාරණය"]],["journey",["Visitor journey","අමුත්තාගේ ගමන"]],["metrics",["Objectives and KPIs","අරමුණු සහ KPI"]],
    ["alignment",["Assessment alignment","ඇගයීම් ගැළපීම"]],["references",LABELS.sources]
  ];
  const title=id=>sections.find(([key])=>key===id)[1];
  const metrics = METRICS.map(([id,name,definition,target,sample,unit])=>`<tr data-metric="${id}">
    <th scope="row">${x(name)}<div data-studio-slot="s-marketing-ls" class="small muted">${x(definition)}</div></th>
    <td><input type="number" min="0" ${unit?'max="100" step="0.1"':'step="1"'} value="${target}" data-goal aria-label="${x(name)} · ${x("Proposed target","යෝජිත ඉලක්කය")}">${unit}</td>
    <td><input type="number" min="0" ${unit?'max="100" step="0.1"':'step="1"'} value="${sample}" data-sample aria-label="${x(name)} · ${x("Sample value","ආදර්ශ අගය")}">${unit}</td>
    <td><div data-studio-slot="s-marketing-xn" class="metric-track" aria-hidden="true"><span data-studio-slot="s-marketing-yx"></span></div><output></output></td>
  </tr>`).join("");
  const assessment = [
  [
    [
      "Structure & content · 25/100",
      "ව්‍යුහය හා අන්තර්ගතය · 25/100"
    ],
    [
      "Accurate, organized destination and cluster information with sources.",
      "නිවැරදි හා සංවිධානාත්මක ගමනාන්ත හා සමූහ තොරතුරු, මූලාශ්‍ර සහිතව."
    ]
  ],
  [
    [
      "Knowledge of STP & 7Ps · 20/100",
      "STP හා 7Ps දැනුම · 20/100"
    ],
    [
      "Every member can explain segmentation, targeting, positioning and all seven Ps.",
      "සියලු සාමාජිකයන්ට STP සහ 7Ps හතම පැහැදිලි කළ හැකි විය යුතුය."
    ]
  ],
  [
    [
      "Uniqueness of branding · 15/100",
      "සන්නාමයේ සුවිශේෂීත්වය · 15/100"
    ],
    [
      "Distinctive logo, tagline and value proposition.",
      "සුවිශේෂී ලාංඡනය, තේමා පාඨය හා වටිනාකම් යෝජනාව."
    ]
  ],
  [
    [
      "Creativity & presentation · 25/100",
      "නිර්මාණශීලීත්වය හා ඉදිරිපත් කිරීම · 25/100"
    ],
    [
      "Creative, professional, academic physical and digital exhibit materials.",
      "නිර්මාණශීලී, වෘත්තීය හා අධ්‍යයන ගුණාත්මක භෞතික හා ඩිජිටල් නිර්මාණ."
    ]
  ],
  [
    [
      "Active individual contribution · 15/100",
      "පෞද්ගලික දායකත්වය · 15/100"
    ],
    [
      "Each student describes their actual preparation, setup, rehearsal and teamwork. Individual marks may differ.",
      "තමන් කළ සූදානම, සැකසුම, පුහුණුව හා කණ්ඩායම් වැඩ සඳහන් කරන්න. පුද්ගල ලකුණු වෙනස් විය හැකිය."
    ]
  ]
];
  return window.StudioDesign.mark("c-marketing-1qz",subhero("marketing",LABELS.project,["An applied destination marketing strategy for the MTM 2234 group exhibition.","MTM 2234 කණ්ඩායම් ප්‍රදර්ශනය සඳහා ප්‍රායෝගික ගමනාන්ත අලෙවිකරණ උපායමාර්ගයකි."]))+
    window.StudioDesign.mark("c-marketing-1wj",section(jumpLinks(sections),"sand tight"))+
    window.StudioDesign.mark("c-marketing-1xu",section(window.StudioDesign.mark("c-marketing-1y2",heading(title("overview")))+`<div data-studio-slot="s-marketing-1yy" class="split"><div data-studio-slot="s-marketing-1zh" class="stack">${window.StudioDesign.mark("c-marketing-1zy",para(INTRO))}${window.StudioDesign.mark("c-marketing-20c",para(["The campaign proposes that education, forest walking and Buddhist culture can broaden interest in the east. Limited awareness, route readiness and infrastructure are research questions. Use stall feedback and site consultation to test these assumptions before expanding promotion.","අධ්‍යයනය, වනාන්තර පා ගමන් හා බෞද්ධ සංස්කෘතිය නැගෙනහිර ගැන උනන්දුව වැඩි කළ හැකි බව යෝජනා කරයි. දැනුවත්භාවය, මාර්ග සූදානම හා යටිතල පහසුකම් පර්යේෂණ ප්‍රශ්න වේ. ප්‍රවර්ධනය වැඩි කිරීමට පෙර ප්‍රතිචාර හා ස්ථාන උපදේශන භාවිතා කරන්න."]))}${sourceLink(PROJECT_URL)}</div>${window.StudioDesign.mark("c-marketing-2fn",photoFigure("hero"))}</div>`,"","overview"))+
    window.StudioDesign.mark("c-marketing-2gz",section(window.StudioDesign.mark("c-marketing-2h7",heading(title("swot"),["Documented strengths are drawn from the university project. Weaknesses, opportunities and threats are proposed planning hypotheses to validate with visitors, residents and site staff.","වාර්තාගත ශක්තීන් විශ්වවිද්‍යාල ව්‍යාපෘතියෙන් ලැබේ. දුර්වලතා, අවස්ථා සහ තර්ජන අමුත්තන්, ප්‍රදේශවාසීන් හා කාර්ය මණ්ඩලය සමග පරීක්ෂා කළ යුතු උපකල්පන වේ."]))+window.StudioDesign.mark("c-marketing-2r9",grid(SWOT.map(([name,items])=>window.StudioDesign.mark("c-marketing-2s3",card(name,list(items)))),2))+sourceLink(SIGNIFICANCE_URL),"sand","swot"))+
    window.StudioDesign.mark("c-marketing-2u7",section(window.StudioDesign.mark("c-marketing-2uf",heading(title("stp")))+window.StudioDesign.mark("c-marketing-2v1",grid([...STP.map(([name,items])=>window.StudioDesign.mark("c-marketing-2vy",card(name,facts(items)))),window.StudioDesign.mark("c-marketing-2wn",card(["Positioning","ස්ථානගත කිරීම"],window.StudioDesign.mark("c-marketing-2xo",para(POSITION))))])),"","stp"))+
    window.StudioDesign.mark("c-marketing-2yl",section(window.StudioDesign.mark("c-marketing-2yt",heading(title("mix")))+window.StudioDesign.mark("c-marketing-2zf",grid(MIX.map(([name,body])=>`<div data-studio-slot="s-marketing-30c" class="panel">${window.StudioDesign.mark("c-marketing-30t",accordion(name,window.StudioDesign.mark("c-marketing-318",para(body))))}</div>`),2)),"sand","mix"))+
    window.StudioDesign.mark("c-marketing-32f",section(window.StudioDesign.mark("c-marketing-32n",heading(title("brand")))+`<div data-studio-slot="s-marketing-33g" class="split"><div data-studio-slot="s-marketing-33z" class="panel stack">${brand()}${window.StudioDesign.mark("c-marketing-34w",para(C.tagline))}${window.StudioDesign.mark("c-marketing-35e",para(C.campaign))}${para(C.exhibitionTagline)}${window.StudioDesign.mark("c-marketing-35x",para(["The stupa represents Rajagala’s ancient Buddhist heritage; the mountains represent nature and adventure. The brown and gold colours reflect its history, archaeology and cultural heritage.","චෛත්‍යය රජගල පුරාණ බෞද්ධ උරුමය නියෝජනය කරයි. කඳු මගින් ස්වභාවික පරිසරය සහ ගවේෂණය නිරූපණය වේ. දුඹුරු සහ රන් පැහැය ඉතිහාසය, පුරාවිද්‍යාව සහ සංස්කෘතික උරුමය නියෝජනය කරයි."]))}${facts([[["Typography","අකුරු"],["Instrument Serif, DM Sans and Noto Sans Sinhala","Instrument Serif, DM Sans සහ Noto Sans Sinhala"]],[["Personality","පෞරුෂය"],["Authentic, peaceful, premium, cultural, adventurous, educational and environmentally responsible","අව්‍යාජ, සාමකාමී, උසස්, සංස්කෘතික, ගවේෂණාත්මක, අධ්‍යාපනික හා පරිසර වගකීමෙන් යුතු"]],[["Pillars","කුලුනු"],["Heritage, nature, spirituality, adventure and education","උරුමය, සොබාදහම, ආධ්‍යාත්මිකත්වය, ගවේෂණය හා අධ්‍යාපනය"]]])}</div><div data-studio-slot="s-marketing-3o4" class="stack"><h3 data-studio-slot="s-marketing-3om">${x("Unique value proposition","අද්විතීය වටිනාකම")}</h3>${window.StudioDesign.mark("c-marketing-3q9",para(VALUE_PROPOSITION))}<h3 data-studio-slot="s-marketing-3r0">${x("Positioning statement","ස්ථානගත කිරීමේ ප්‍රකාශය")}</h3>${window.StudioDesign.mark("c-marketing-3sr",para(POSITION))}<div data-studio-slot="s-marketing-3ta" class="swatches">${Object.values(C.exhibitionColors ?? C.colors).map(color=>`<span data-studio-slot="s-marketing-3uz" class="swatch" style="background:${esc(color)}"><span data-studio-slot="s-marketing-3wh">${esc(color)}</span></span>`).join("")}</div></div></div>`,"","brand"))+
    window.StudioDesign.mark("c-marketing-3ym",section(window.StudioDesign.mark("c-marketing-3yu",heading(title("partnerships"),["This proposed partnership model places Rajagala at the centre. Select a potential partner to see its role. Each role would require consultation and agreement.","මෙම යෝජිත හවුල්කාරිත්ව ආකෘතියේ මධ්‍යස්ථානය රජගලයි. භූමිකාව බැලීමට හවුල්කරුවෙකු තෝරන්න. සෑම භූමිකාවකටම සාකච්ඡා හා එකඟතාව අවශ්‍යයි."]))+
      `<div data-studio-slot="s-marketing-488" class="network"><div data-studio-slot="s-marketing-48t" class="network-core">${icon("stupa")} <strong>${x(DESTINATIONS[0].name)}</strong></div>${groupButtons(PARTNERS.map(row=>row[0]),"partners")}</div>`+window.StudioDesign.mark("c-marketing-4cy",panel('<div data-studio-slot="s-marketing-4d9" id="partner-detail" aria-live="polite"></div>')),"sand","partnerships"))+
    window.StudioDesign.mark("c-marketing-4fe",section(window.StudioDesign.mark("c-marketing-4fm",heading(title("cluster")))+`<div data-studio-slot="s-marketing-4gh" class="split"><div data-studio-slot="s-marketing-4h0" class="stack"><h3 data-studio-slot="s-marketing-4hi">${x(CLUSTER)}</h3>${window.StudioDesign.mark("c-marketing-4i3",para(["With Rajagala as the anchor, combining forest monastery heritage, pilgrimage, wildlife and geothermal landscapes gives the east a regional identity. Longer suggestions can create demand for overnight stays, local meals, guides and transport. Start with small groups and check each partner’s capacity.","රජගල මධ්‍යස්ථානය කර ආරණ්‍ය උරුමය, වන්දනා, වනජීවී හා භූතාප භූ දර්ශන එක් කිරීම නැගෙනහිරට කලාපීය අනන්‍යතාවයක් දෙයි. දිගු ගමන් ප්‍රදේශීය නවාතැන්, ආහාර, මාර්ගෝපදේශ හා ප්‍රවාහන ඉල්ලුම ඇති කළ හැකිය. කුඩා කණ්ඩායම්වලින් ආරම්භ කර ධාරිතාව විමසන්න."]))}${window.StudioDesign.mark("c-marketing-4xf",pageLink("nearby",label("nearby"),"btn outline"))}</div>${window.StudioDesign.mark("c-marketing-4z0",photoFigure("gal-oya"))}</div>`,"","cluster"))+
    window.StudioDesign.mark("c-marketing-50e",section(window.StudioDesign.mark("c-marketing-50m",heading(title("campaign"),["Proposed campaign · Connect each asset to a useful next step on the website.","යෝජිත ව්‍යාපාරය · සෑම ප්‍රචාරක අංගයක්ම වෙබ් අඩවියේ ඊළඟ පියවරකට සම්බන්ධ කරන්න."]))+
      `<div data-studio-slot="s-marketing-566" class="grid grid-2"><article data-studio-slot="s-marketing-56z" class="sample-post" style="background-image:linear-gradient(#10271e9e,#10271ee8),url('assets/images/rajagala-cave.webp');background-size:cover"><span data-studio-slot="s-marketing-5b5" class="badge">${x("Proposed Instagram carousel","යෝජිත Instagram රූප මාලාව")}</span><h3 data-studio-slot="s-marketing-5dl">${x("What does a forest monastery leave behind?","වනාන්තර ආරාමයකින් ඉතිරි වන්නේ මොනවාද?")}</h3><p data-studio-slot="s-marketing-5gb">${esc(C.hashtag)} · ${label("discover")}</p></article>
      <article data-studio-slot="s-marketing-5i9" class="sample-post" style="background-image:linear-gradient(#10271e9e,#10271ee8),url('assets/images/rajagala-ruins.webp');background-size:cover"><span data-studio-slot="s-marketing-5mg" class="badge">${x("Proposed TikTok / YouTube short","යෝජිත TikTok / YouTube කෙටි වීඩියෝ")}</span><h3 data-studio-slot="s-marketing-5p9">${x("Follow the stone steps into the forest","ගල් පියගැට ඔස්සේ වනයට යන්න")}</h3><p data-studio-slot="s-marketing-5rk">${esc(C.hashtag)} · ${label("virtual")}</p></article></div>
      <div data-studio-slot="s-marketing-5tj" class="panel">${facts([[["Facebook and Instagram","Facebook හා Instagram"],["Share visitor preparation posts, photo essays and carousel highlights.","ගමන් සූදානම, ඡායාරූප කතා හා රූප මාලා බෙදන්න."]],[["TikTok and YouTube","TikTok හා YouTube"],["Use short clips and a captioned exhibition film.","කෙටි වීඩියෝ හා උපසිරැසි සහිත ප්‍රදර්ශන චිත්‍රපටයක් භාවිතා කරන්න."]],[["Website and QR codes","වෙබ් අඩවිය හා QR කේත"],["Link stall and brochure QR codes to planning tools or virtual activities.","කුටිය හා පත්‍රිකා QR කේත සැලසුම් හෝ අතථ්‍ය වැඩවලට සම්බන්ධ කරන්න."]],[["Creators and tourism partners","නිර්මාණකරුවන් හා සංචාරක හවුල්කරුවන්"],["Propose a locally reviewed story brief and shared responsible travel guidance.","ප්‍රදේශීයව සමාලෝචිත කතා මාර්ගෝපදේශ හා වගකීම් උපදෙස් යෝජනා කරන්න."]]])}</div>`,"sand","campaign"))+
    window.StudioDesign.mark("c-marketing-6g8",section(window.StudioDesign.mark("c-marketing-6gg",heading(title("journey"),["The exhibition stall starts the journey with a story and an activity. The website supports deeper exploration, independent planning and feedback.","ප්‍රදර්ශන කුටිය කතාවකින් හා ක්‍රියාකාරකමකින් ගමන අරඹයි. වෙබ් අඩවිය ගැඹුරු ගවේෂණයට, ස්වාධීන සැලසුමට හා ප්‍රතිචාරයට උපකාරී වේ."]))+
      `<ol data-studio-slot="s-marketing-6p6" class="journey">${JOURNEY.map(([name,body])=>`<li data-studio-slot="s-marketing-6qk"><strong>${x(name)}</strong><br>${x(body)}</li>`).join("")}</ol>`,"","journey"))+
    window.StudioDesign.mark("c-marketing-6sx",section(window.StudioDesign.mark("c-marketing-6t5",heading(title("metrics"),["Measure campaign awareness, qualified interest and visit intention during the exhibition campaign. The editable targets and values below are demonstration data. Collection and consent procedures would need to be agreed before measuring real visitors.","ප්‍රදර්ශන ප්‍රචාරණය තුළ දැනුවත්භාවය, උනන්දුව හා යාමේ අදහස මැනීම යෝජනා කරයි. පහත ඉලක්ක හා අගයන් සංස්කරණය කළ හැකි ආදර්ශ දත්ත වේ. සැබෑ අමුත්තන් මැනීමට පෙර දත්ත හා කැමැත්ත පිළිබඳ ක්‍රම එකඟ විය යුතුයි."]))+
      `<div data-studio-slot="s-marketing-76t" class="table-scroll panel" tabindex="0" role="region" aria-label="${x("Editable demonstration dashboard","සංස්කරණය කළ හැකි ආදර්ශ පුවරුව")}"><table data-studio-slot="s-marketing-7aw"><thead><tr><th scope="col">KPI</th><th scope="col">${x("Proposed target","යෝජිත ඉලක්කය")}</th><th scope="col">${x("Sample value","ආදර්ශ අගය")}</th><th scope="col">${x("Sample vs target","ඉලක්කයට සාපේක්ෂව")}</th></tr></thead><tbody>${metrics}</tbody></table></div>`+
      window.StudioDesign.mark("c-marketing-7ih",actions(window.StudioDesign.mark("c-marketing-7ip",btn(x("Reset sample dashboard","ආදර්ශ පුවරුව යළි සකසන්න"),"id='reset-metrics'","outline"))))+localNotice("metric-status")+actions(href("#smart-metrics",x("Open V4 measurement plan (verified actuals)","V4 සැබෑ ප්‍රතිඵල මිනුම් සැලැස්ම"),"btn gold"),href("#smart-settings",x("Edit smart pricing settings","මිල සැකසුම් සංස්කරණය"),"btn outline")),"sand","metrics"))+
    window.StudioDesign.mark("c-marketing-7mo",section(window.StudioDesign.mark("c-marketing-7mw",heading(title("alignment")))+window.StudioDesign.mark("c-marketing-7no",grid(assessment.map(([name,body])=>window.StudioDesign.mark("c-marketing-7on",card(name,window.StudioDesign.mark("c-marketing-7ox",para(body))))),2)),"","alignment"))+
    window.StudioDesign.mark("c-marketing-7py",section(window.StudioDesign.mark("c-marketing-7q6",heading(title("references")))+refList(),"sand","references"));
}
