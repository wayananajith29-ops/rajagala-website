const BRAHMI = [
  ["𑀫","Ma","U+1102B"],
  ["𑀅","A","U+11005"],
  ["𑀓","Ka","U+11013"]
];
const HOTSPOT_IMPORTANCE={
  inscription:["A published reading connects names and a stupa with the site’s early monastic history.","ප්‍රකාශිත කියවීම නම් හා ස්තූපය මුල් ආරාම ඉතිහාසයට සම්බන්ධ කරයි."],
  caves:["Shelters and dedication records help explain how monastic dwellings were provided.","ලෙන් හා පූජා වාර්තා ආරාම වාසස්ථාන සැලසුණු ආකාරය පැහැදිලි කරයි."],
  stupas:["The platforms help researchers understand the placement of sacred structures.","පූජනීය ගොඩනැගිලි පිහිටීම තේරුම් ගැනීමට වේදිකා උපකාරී වේ."],
  vessels:["The vessels help researchers interpret the practical needs of a forest monastery.","භාජන වනාන්තර ආරාමයක දෛනික අවශ්‍යතා තේරුම් ගැනීමට උපකාරී වේ."]
};
const HOTSPOTS=MONUMENTS.filter(m=>m.position);
const MEDIA_FALLBACK=[
  ["Exhibition film coming soon","ප්‍රදර්ශන වීඩියෝව ළඟදීම"],
  ["Explore the Rajagala photo collection while the exhibition film is being prepared.","ප්‍රදර්ශන වීඩියෝව සකසන අතර රජගල ඡායාරූප එකතුව බලන්න."]
];
function youtubeId(input) {
  if (!input) return "";
  try {
    const url=new URL(input);
    const allowed=["youtube.com","www.youtube.com","m.youtube.com","www.youtube-nocookie.com"];
    if (!["http:","https:"].includes(url.protocol)) return "";
    const id=url.hostname==="youtu.be" ? url.pathname.split("/")[1] :
      allowed.includes(url.hostname) ? url.searchParams.get("v") || (/^\/(embed|shorts)\//.test(url.pathname)?url.pathname.split("/")[2]:"") : "";
    return /^[A-Za-z0-9_-]{11}$/.test(id||"")?id:"";
  } catch { return ""; }
}
function videoMarkup() {
  const id=youtubeId(C.media.youtubeUrl);
  if (C.media.localVideo) {
    const track=C.media.captionsVtt?`<track kind="captions" srclang="en" label="English" src="${esc(C.media.captionsVtt)}">`:"";
    return `<div data-studio-slot="s-virtual-1ev" class="media-box" data-video-box><video data-studio-slot="s-virtual-1fz" controls preload="none" poster="${esc(C.media.hero)}" src="${esc(C.media.localVideo)}" aria-label="${x("Rajagala exhibition film","රජගල ප්‍රදර්ශන චිත්‍රපටය")}">${track}</video></div>${externalMediaCredit("video")}`;
  }
  if (id) return `<div data-studio-slot="s-virtual-1mq" class="media-box" data-video-box ${placeholderStyle()}><div data-studio-slot="s-virtual-1oe" class="media-message">${icon("play")}<h3 data-studio-slot="s-virtual-1pj">${x("Rajagala exhibition film","රජගල ප්‍රදර්ශන චිත්‍රපටය")}</h3>${window.StudioDesign.mark("c-virtual-1re",btn(x("Load YouTube video","YouTube වීඩියෝව පෙන්වන්න"),`data-youtube="${id}"`,"gold"))}</div></div><p data-studio-slot="s-virtual-1u6" class="small">${textLink("https://www.youtube.com/watch?v="+id,x("Watch on YouTube","YouTube හි බලන්න"))}</p>${externalMediaCredit("video")}`;
  return `<div data-studio-slot="s-virtual-1yk" class="stack"><div data-studio-slot="s-virtual-1z3" class="media-box" ${placeholderStyle()}>${conceptual(...MEDIA_FALLBACK,"play")}</div>${window.StudioDesign.mark("c-virtual-21j",pageLink("gallery",label("gallery"),"text-link"))}</div>`;
}
function renderVirtual() {
  const model = `<div data-studio-slot="s-virtual-24j" class="media-box" id="model-box" ${placeholderStyle()}>${conceptual(["Educational 3D preview","අධ්‍යාපනික ත්‍රිමාණ පෙරදසුන"],["A student model is included. If the preview cannot load, use the separate AR Atlas below.","ශිෂ්‍ය ආකෘතියක් ඇතුළත්ය. මෙය පූරණය නොවේ නම් පහත AR Atlas භාවිත කරන්න."])}</div>
    <div data-studio-slot="s-virtual-2cj" class="actions" id="model-actions" hidden>${window.StudioDesign.mark("c-virtual-2ds",btn(x("Reset view","දසුන යළි සකසන්න"),"id='model-reset'","outline"))}${window.StudioDesign.mark("c-virtual-2fq",btn(x("Fullscreen","සම්පූර්ණ තිරය"),"id='model-fullscreen' hidden","outline"))}${window.StudioDesign.mark("c-virtual-2hy",btn(x("View in Your Space","ඔබේ අවකාශයේ බලන්න"),"id='model-ar' hidden"))}</div>${localNotice("model-status")}`;
  const demo=!C.media.comparisonPast;
  const presentPath=C.media.comparisonPresent||PHOTOS.hero.path;
  const pastLabel=demo?["Illustration · slider demo","සංකල්ප චිත්‍රය · ආදර්ශය"]:["Hypothetical reconstruction","උපකල්පිත ප්‍රතිනිර්මාණය"];
  const slider=`<div data-studio-slot="s-virtual-2sb" class="stack"><div data-studio-slot="s-virtual-2su" class="compare" id="compare-stage">
    ${window.StudioDesign.mark("c-virtual-2u1",image("hero",{path:presentPath,alt:presentPath===PHOTOS.hero.path?PHOTOS.hero.alt:["Present-day Rajagala site view","වර්තමාන රජගල දසුන"]}))}
    ${window.StudioDesign.mark("c-virtual-2y3",image(null,{path:C.media.comparisonPast||C.media.placeholder,classes:"past",alt:pastLabel}))}
    <span data-studio-slot="s-virtual-30x" class="badge compare-label">${x(pastLabel)}</span><span data-studio-slot="s-virtual-32h" class="badge compare-label right">${x(presentPath===PHOTOS.hero.path?"Site photo · 2015":"Site photograph","ස්ථාන ඡායාරූපය")}</span></div>
    <label data-studio-slot="s-virtual-36n" class="field">${x("Move the comparison divider","සැසඳීමේ බෙදුම ගෙනයන්න")}<input class="range" id="compare-range" type="range" min="0" max="100" value="50"></label>
    ${presentPath===PHOTOS.hero.path?`<p data-studio-slot="s-virtual-3cc" class="small">${photoCredit(PHOTOS.hero,true)}</p>`:""}${externalMediaCredit("comparison")}</div>`;
  const panoramas=`<div data-studio-slot="s-virtual-3fs" class="stack">${C.media.panorama?`<div data-studio-slot="s-virtual-3gv" class="media-box" id="panorama-view" ${placeholderStyle()}>${conceptual(["360° panorama","360° පරිදර්ශනය"],["Drag to look around after loading the panorama.","පරිදර්ශනය පූරණය කළ පසු ඇද වටපිට බලන්න."],"camera")}</div>
    ${window.StudioDesign.mark("c-virtual-3n3",actions(window.StudioDesign.mark("c-virtual-3nb",btn(x("Load panorama","පරිදර්ශනය පෙන්වන්න"),"id='load-panorama'"))))}${localNotice("panorama-status")}${externalMediaCredit("panorama")}`:""}
    ${window.StudioDesign.mark("c-virtual-3rd",para(C.media.panorama?["The photo gallery is also available.","ඡායාරූප එකතුවත් ලබා ගත හැකිය."]:["An approved 360° capture is pending. Browse these photographs of the site.","අනුමත 360° ඡායාරූපයක් බලාපොරොත්තු වේ. මේ ස්ථාන ඡායාරූප බලන්න."]))}
    ${window.StudioDesign.mark("c-virtual-3y7",galleryGrid(["hero","cave","stupa"]))}${lightbox()}</div>`;
  const dots=HOTSPOTS.map((m,index)=>`<button data-studio-slot="s-virtual-413" type="button" class="pin" data-hotspot="${index}" aria-pressed="${index===0}" aria-label="${x(m.title)}" style="left:${m.position[0]}%;top:${m.position[1]}%">${index+1}</button>`).join("");
  const hotspots=`<div data-studio-slot="s-virtual-470" class="split"><div data-studio-slot="s-virtual-47j" class="stack"><div data-studio-slot="s-virtual-482" class="hotspots">${window.StudioDesign.mark("c-virtual-48m",image(null,{path:C.media.monumentDiagram,alt:["Conceptual landscape diagram with monument buttons","ස්මාරක බොත්තම් සහිත සංකල්ප භූ දර්ශනය"]}))}${dots}</div>
    ${groupButtons(HOTSPOTS.map(m=>m.title),"hotspots")}</div><div data-studio-slot="s-virtual-4er" class="panel stack" id="hotspot-detail" aria-live="polite"></div></div>`;
  const decode=`<div data-studio-slot="s-virtual-4he" class="split"><div data-studio-slot="s-virtual-4hx" class="stack">${window.StudioDesign.mark("c-virtual-4ie",para(["The Rajagala inscription is in early Brāhmī. Practise matching standardized Unicode Brāhmī letter shapes to their letter names, then read the published record for the actual Rajagala writing.","රජගල ලිපිය මුල් බ්‍රාහ්මී අකුරුවලිනි. සම්මත යුනිකෝඩ් බ්‍රාහ්මී හැඩ අකුරු නම් සමග ගළපා සැබෑ රජගල ලිපිය සඳහා ප්‍රකාශිත වාර්තාව කියවන්න."]))}${sourceLink(SIDDHAM_URL)}${textLink("https://www.unicode.org/charts/PDF/U11000.pdf",x("Unicode Brāhmī chart","යුනිකෝඩ් බ්‍රාහ්මී සටහන"))}</div>
    <div data-studio-slot="s-virtual-4w1" class="panel stack"><p data-studio-slot="s-virtual-4wo" id="brahmi-prompt"></p><p data-studio-slot="s-virtual-4xe" id="brahmi-glyph" class="brahmi"></p><div data-studio-slot="s-virtual-4yk" id="brahmi-choices" class="actions"></div>${localNotice("brahmi-feedback")}${window.StudioDesign.mark("c-virtual-50q",btn(label("next"),"id='brahmi-next' hidden","outline"))}</div></div>`;
  const sundial=`<div data-studio-slot="s-virtual-539" class="split"><div data-studio-slot="s-virtual-53s" class="stack">${window.StudioDesign.mark("c-virtual-549",para(["Move the sun across this simplified diagram to see the shadow change direction and length. The simulation uses an illustrative dial with no asserted readings, dimensions or historic layout.","සරල රූපයේ සූර්යයා ගෙන ගොස් සෙවණේ දිශාව හා දිග වෙනස් වන අයුරු බලන්න. මෙම සංකල්ප තැටියෙන් සැබෑ ඓතිහාසික කියවීම්, මිනුම් හෝ සැලැස්මක් නොදක්වයි."]))}${sourceLink(SUNDIAL_URL)}</div>
    <div data-studio-slot="s-virtual-5ex" class="panel stack"><svg class="sundial" viewBox="0 0 420 238" role="img" aria-label="${x("Illustrative sundial shadow","සංකල්පීය හිරු තැටි සෙවණ")}"><path d="M44 106Q210 -18 376 106" fill="none" stroke="#936b40" stroke-dasharray="4 7"/><ellipse cx="210" cy="179" rx="150" ry="39" fill="#c6b18b" stroke="#936b40"/><path d="M95 179h230M210 148v52" stroke="#876b49" opacity=".45"/><line id="shadow" x1="210" y1="171" x2="210" y2="187" stroke="#394136" stroke-linecap="round" stroke-width="8" opacity=".7"/><path d="M210 171v-49" stroke="#59432b" stroke-width="5"/><circle id="sim-sun" cx="210" cy="44" r="13" fill="#9e692f" stroke="#583d29"/></svg>
    <label data-studio-slot="s-virtual-5x6" class="field">${x("Sun position","සූර්යයාගේ පිහිටීම")}<input class="range" id="sun-range" type="range" min="0" max="100" value="50"></label><output id="sun-text"></output></div></div>`;
  return window.StudioDesign.mark("c-virtual-62m",subhero("virtual",["The digital heritage trail","ඩිජිටල් උරුම මඟ"],["Explore the evidence, zoom into photographs and learn how light and letters can tell a story.","සාක්ෂි ගවේෂණය කරන්න, ඡායාරූප විශාල කරන්න, ආලෝකය හා අකුරු කතා කියන අයුරු දැනගන්න."],"cave"))+
    window.StudioDesign.mark("c-virtual-69v",section(jumpLinks([["hotspots",["Monument explorer","ස්මාරක ගවේෂක"]],["model",["3D & AR","ත්‍රිමාණ හා AR"]],["comparison",["Past vs present","අතීතය හා වර්තමානය"]],["panorama",["360° views","360° දසුන්"]],["brahmi",["Brāhmī activity","බ්‍රාහ්මී අභ්‍යාසය"]],["sundial-sim",["Sundial","හිරු තැටිය"]],["quiz",LABELS.quiz]]),"sand tight"))+
    window.StudioDesign.mark("c-virtual-6ja",section(window.StudioDesign.mark("c-virtual-6ji",heading(["Virtual heritage explorer","අතථ්‍ය උරුම ගවේෂක"],["Select a monument. The diagram is an exhibition illustration and its positions are schematic.","ස්මාරකයක් තෝරන්න. රූපය ප්‍රදර්ශන සංකල්පයක් වන අතර පිහිටීම් සංකේතාත්මකයි."]))+hotspots,"","hotspots"))+
    window.StudioDesign.mark("c-virtual-6qr",section(window.StudioDesign.mark("c-virtual-6qz",heading(["3D & augmented reality","ත්‍රිමාණ හා වර්ධිත යථාර්ථය"],["Rotate and zoom the educational model in your browser, or open the eight-model AR Atlas. Camera AR needs a supported device and HTTPS.","අධ්‍යාපනික ආකෘතිය හරවා විශාල කරන්න හෝ ආකෘති අටක AR Atlas විවෘත කරන්න. කැමරා AR සඳහා ගැළපෙන උපාංගයක් හා HTTPS අවශ්‍යයි."]))+model+externalMediaCredit("model")+actions(href("experiences/ar/index.html",x("Open the 8-model AR Atlas","ආකෘති 8ක AR Atlas විවෘත කරන්න"),"btn gold")),"sand","model"))+
    window.StudioDesign.mark("c-virtual-70q",section(window.StudioDesign.mark("c-virtual-70y",heading(["Past vs present","අතීතය හා වර්තමානය"],demo?["Try the divider with a real Rajagala photograph and a generic illustration. A historical reconstruction can be added when supplied.","රජගල සැබෑ ඡායාරූපයක් සහ සාමාන්‍ය සංකල්ප චිත්‍රයක් සමග බෙදුම අත්හදා බලන්න. ඓතිහාසික ප්‍රතිනිර්මාණයක් ලැබුණු විට එක් කළ හැකිය."]:["Compare the present-day photograph with a hypothetical reconstruction.","වර්තමාන ඡායාරූපය උපකල්පිත ප්‍රතිනිර්මාණය සමග සසඳන්න."]))+slider,"","comparison"))+
    window.StudioDesign.mark("c-virtual-7e6",section(window.StudioDesign.mark("c-virtual-7ee",heading(["360° experience","360° අත්දැකීම"]))+panoramas,"sand","panorama"))+
    window.StudioDesign.mark("c-virtual-7gl",section(window.StudioDesign.mark("c-virtual-7gt",heading(["Decode the ancient inscription","පුරාණ ලිපිය කියවමු"]))+decode,"","brahmi"))+
    window.StudioDesign.mark("c-virtual-7jb",section(window.StudioDesign.mark("c-virtual-7jj",heading(["Ancient sundial · Conceptual simulation","පුරාණ හිරු තැටිය · සංකල්ප අනුකරණය"]))+sundial,"sand","sundial-sim"))+
    window.StudioDesign.mark("c-virtual-7mz",section(window.StudioDesign.mark("c-virtual-7n7",heading(LABELS.quiz,["Test what you learned about Rajagala’s archaeology.","රජගල පුරාවිද්‍යාව ගැන ඉගෙන ගත් දේ පරීක්ෂා කරන්න."]))+window.StudioDesign.mark("c-virtual-7qr",panel('<div data-studio-slot="s-virtual-7r2" id="quiz-root" class="stack"></div>')),"","quiz"));
}
function externalMediaCredit(name,inline=false) {
  const item=C.mediaCredits?.[name];
  if (!item?.text) return "";
  const credit=item.url?window.StudioDesign.mark("c-virtual-7wg",href(item.url,x(item.text))):x(item.text);
  return inline?credit:`<p data-studio-slot="s-virtual-7yc" class="small media-credit">${credit}</p>`;
}
function initializeVideo() {
  $$("[data-youtube]").forEach(button=>button.addEventListener("click",()=>{
    const frame=document.createElement("iframe");
    frame.title=t("Rajagala exhibition film","රජගල ප්‍රදර්ශන චිත්‍රපටය");
    frame.src="https://www.youtube-nocookie.com/embed/"+button.dataset.youtube;
    frame.allow="encrypted-media; picture-in-picture; fullscreen";
    frame.allowFullscreen=true;
    frame.referrerPolicy="strict-origin-when-cross-origin";
    button.closest("[data-video-box]").replaceChildren(frame);
    frame.focus();
  }));
  $$("[data-video-box] video").forEach(video=>video.addEventListener("error",()=>{
    video.closest("[data-video-box]").innerHTML=conceptual(LABELS.unavailable,MEDIA_FALLBACK[1],"play");
  }));
}
function initializeVirtual() {
  const compare=$("#compare-range");
  compare.addEventListener("input",()=>$("#compare-stage").style.setProperty("--cut",compare.value+"%"));
  const paintHotspot=index=>{
    const item=HOTSPOTS[index];
    $$("[data-hotspot], [data-switch=hotspots] button").forEach(button=>button.setAttribute("aria-pressed",String(Number(button.dataset.hotspot ?? button.dataset.choice)===index)));
    $("#hotspot-detail").innerHTML=`<h3 data-studio-slot="s-virtual-8wt">${x(item.title)}</h3>${item.photo?window.StudioDesign.mark("c-virtual-8xs",photoFigure(item.photo)):window.StudioDesign.mark("c-virtual-8yg",photoWrap(null))}${badge(x(STATUS[item.tag]))}${window.StudioDesign.mark("c-virtual-8zr",para(item.body))}
      <p data-studio-slot="s-virtual-90g"><strong>${x("Why it matters","වැදගත්කම")}</strong><br>${x(HOTSPOT_IMPORTANCE[item.id])}</p>${sourceLink(item.source)}`;
    window.StudioDesign.hotspot(item.id,$("#hotspot-detail"),language);
  };
  $$("[data-hotspot], [data-switch=hotspots] button").forEach(button=>button.addEventListener("click",()=>paintHotspot(Number(button.dataset.hotspot ?? button.dataset.choice))));
  paintHotspot(0);
  const sun=$("#sun-range");
  const setSun=()=>{
    const fraction=Number(sun.value)/100;
    const offset=2*fraction-1;
    $("#sim-sun").setAttribute("cx",String(44+332*fraction));
    $("#sim-sun").setAttribute("cy",String(106-248*fraction*(1-fraction)));
    $("#shadow").setAttribute("x2",String(210-109*offset));
    $("#shadow").setAttribute("y2",String(184-10*Math.abs(offset)));
    const descriptor=fraction<.34?["Sun on the left · Shadow extends right","හිරු වමේ · සෙවණ දකුණට"]:fraction>.66?["Sun on the right · Shadow extends left","හිරු දකුණේ · සෙවණ වමට"]:["Sun near the centre · Short shadow","හිරු මැදට ආසන්නයි · කෙටි සෙවණ"];
    $("#sun-text").textContent=t(descriptor);
    sun.setAttribute("aria-valuetext",t(descriptor));
  };
  sun.addEventListener("input",setSun);
  setSun();
  initializeBrahmi();
  initializeModel();
  initializePanorama();
}
function initializeBrahmi() {
  let step=0;
  const next=$("#brahmi-next");
  const paint=()=>{
    const [glyph,sound,code]=BRAHMI[step];
    $("#brahmi-prompt").textContent=t("Choose the letter name.","අකුරේ නම තෝරන්න.");
    $("#brahmi-glyph").textContent=glyph;
    $("#brahmi-glyph").setAttribute("aria-label",t("Brāhmī character","බ්‍රාහ්මී අකුර")+" "+code);
    $("#brahmi-feedback").textContent="";
    next.hidden=true;
    $("#brahmi-choices").innerHTML=[...BRAHMI].sort((a,b)=>a[1].localeCompare(b[1])).map(row=>window.StudioDesign.mark("c-virtual-ac4",btn(esc(row[1]),`data-letter="${row[1]}"`,"outline"))).join("");
    $$("[data-letter]").forEach(button=>button.addEventListener("click",()=>{
      const correct=button.dataset.letter===sound;
      $("#brahmi-feedback").textContent=correct?t("Correct!","නිවැරදියි!")+" "+sound+" · "+code:t("Try a different letter name.","වෙනත් අකුරු නමක් උත්සාහ කරන්න.");
      if (correct) { next.hidden=false; next.focus(); }
    }));
  };
  next.addEventListener("click",()=>{step=(step+1)%BRAHMI.length;paint();$("[data-letter]")?.focus();});
  paint();
}
function loadScript(source,type="") {
  return new Promise((resolve,reject)=>{
    const script=document.createElement("script");
    script.src=source;
    if (type) script.type=type;
    const timeout=setTimeout(()=>{script.remove();reject(new Error("Script timeout"));},12000);
    script.onload=()=>{clearTimeout(timeout);resolve();};
    script.onerror=()=>{clearTimeout(timeout);reject(new Error("Script could not load"));};
    document.head.append(script);
  });
}
async function initializeModel() {
  if (!C.media.enableModel || !C.media.model) return;
  const box=$("#model-box"), status=$("#model-status"), controls=$("#model-actions");
  const fallback=box.innerHTML;
  const unavailable=()=>{box.innerHTML=fallback;controls.hidden=true;status.textContent=t("The configured model could not load.","සකසා ඇති ත්‍රිමාණ ආකෘතිය පූරණය කළ නොහැකි විය.");};
  box.innerHTML=conceptual(["Loading 3D experience","ත්‍රිමාණ අත්දැකීම පූරණය වේ"],["This can take a moment on mobile internet.","ජංගම අන්තර්ජාලයෙන් මඳ වේලාවක් ගත විය හැකිය."]);
  try {
    if (!customElements.get("model-viewer")) await loadScript("experiences/ar/assets/model-viewer.min.js","module");
    if (!customElements.get("model-viewer")) throw new Error("Viewer unavailable");
    const model=document.createElement("model-viewer");
    model.setAttribute("alt",t("Educational 3D model of Rajagala","අධ්‍යාපනික රජගල ත්‍රිමාණ ආකෘතිය"));
    model.setAttribute("camera-controls","");
    model.setAttribute("touch-action","pan-y");
    model.setAttribute("interaction-prompt","none");
    model.setAttribute("loading","eager");
    const android=/Android/i.test(navigator.userAgent)&&/\.glb(?:$|[?#])/i.test(C.media.model);
    const ios=/iPhone|iPad|iPod/i.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
    if (android || (ios && C.media.enableIOSAR && C.media.iosModel)) {
      model.setAttribute("ar","");
      model.setAttribute("ar-modes",android?"webxr scene-viewer":"quick-look");
      if (ios) model.setAttribute("ios-src",C.media.iosModel);
    }
    // Use a custom button only after the model-viewer reports that AR is available.
    const hiddenAR=document.createElement("span");
    hiddenAR.slot="ar-button";
    hiddenAR.hidden=true;
    model.append(hiddenAR);
    const full=$("#model-fullscreen"), ar=$("#model-ar");
    const loadTimeout=setTimeout(unavailable,18000);
    model.addEventListener("error",()=>{clearTimeout(loadTimeout);unavailable();},{once:true});
    model.addEventListener("load",async()=>{
      clearTimeout(loadTimeout);
      const orbit=model.getAttribute("camera-orbit")||"auto auto auto";
      const target=model.getAttribute("camera-target")||"auto auto auto";
      const fov=model.getAttribute("field-of-view")||"auto";
      $("#model-reset").onclick=()=>{
        model.cameraOrbit=orbit;model.cameraTarget=target;model.fieldOfView=fov;model.jumpCameraToGoal();
      };
      full.hidden=!box.requestFullscreen;
      full.onclick=()=>{if (document.fullscreenElement) document.exitFullscreen()?.catch(()=>{}); else box.requestFullscreen()?.catch(()=>{});};
      controls.hidden=false;
      const arReady=async()=>{
        if (!model.canActivateAR) return;
        if (ios) {
          try {
            const response=await fetch(C.media.iosModel,{method:"HEAD"});
            if (!response.ok || response.headers.get("content-type")?.includes("text/html")) return;
          } catch { return; }
        }
        ar.hidden=false;
      };
      ar.onclick=()=>model.activateAR().catch(()=>{status.textContent=t("AR could not start. You can continue in 3D.","AR ආරම්භ කළ නොහැකි විය. ත්‍රිමාණ දසුන භාවිතා කරන්න.");});
      model.addEventListener("ar-status",arReady);
      arReady();
      setTimeout(arReady,450);
    },{once:true});
    box.replaceChildren(model);
    model.src=C.media.model;
  } catch { unavailable(); }
}
function initializePanorama() {
  const button=$("#load-panorama");
  if (!button) return;
  button.addEventListener("click",async()=>{
    button.disabled=true;
    const stage=$("#panorama-view"), status=$("#panorama-status");
    const fallback=stage.innerHTML;
    status.textContent=t("Loading panorama…","පරිදර්ශනය පූරණය වේ…");
    try {
      const css=document.createElement("link");
      css.rel="stylesheet";css.href="assets/vendor/pannellum.css";document.head.append(css);
      if (!window.pannellum) await loadScript("assets/vendor/pannellum.js");
      stage.replaceChildren();
      const viewer=window.pannellum.viewer(stage,{type:"equirectangular",panorama:C.media.panorama,autoLoad:true,keyboardZoom:true,mouseZoom:false,compass:false});
      viewer.on("error",()=>{
        viewer.destroy();stage.innerHTML=fallback;
        status.textContent=t("The panorama could not load. The photo gallery remains available.","පරිදර්ශනය පූරණය කළ නොහැක. ඡායාරූප එකතුව ලබා ගත හැකිය.");
      });
      viewer.on("load",()=>{status.textContent=t("Panorama loaded. Drag or use the arrow keys to look around.","පරිදර්ශනය පූරණය විය. ඇද හෝ ඊතල යතුරු භාවිතා කරන්න.");});
    } catch {
      stage.innerHTML=fallback;button.disabled=false;
      status.textContent=t("The panorama viewer is unavailable.","පරිදර්ශන දසුන නොලැබේ.");
    }
  });
}
