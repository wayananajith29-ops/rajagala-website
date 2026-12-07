const PAGE = document.body.dataset.page;
const RENDERERS = {
  home:renderHome, discover:renderDiscover, experiences:renderExperiences, nearby:renderNearby,
  packages:renderPackages, virtual:renderVirtual, plan:renderPlan, responsible:renderResponsible,
  gallery:renderGallery, marketing:renderMarketing, contact:renderContact, innovation:renderInnovation
};
function renderHeader() {
  const navItem=(page,classes="")=>`<li data-studio-slot="s-main-b1"><a data-studio-slot="s-main-b4" class="${classes}" href="${pageFile(page)}" ${PAGE===page?'aria-current="page"':""}>${label(page)}</a></li>`;
  const menu=(title,items)=>`<li data-studio-slot="s-main-f3"><details data-studio-slot="s-main-fc" class="nav-dropdown"><summary data-studio-slot="s-main-g6">${x(title)}${icon("chevron")}</summary><ul data-studio-slot="s-main-hd">${items.map(page=>navItem(page)).join("")}</ul></details></li>`;
  return `<div data-studio-slot="s-main-jl" class="nav-shell">${brand()}<nav data-studio-slot="s-main-ki" class="primary-nav" id="primary-nav" aria-label="${x("Primary navigation","ප්‍රධාන ගමන් මඟ")}"><ul data-studio-slot="s-main-n9">
    ${navItem("home")}${navItem("discover")}${navItem("experiences")}${menu(["Explore","ගවේෂණය"],["nearby","packages","gallery","responsible"])}
    ${navItem("virtual")}${menu(LABELS.project,["marketing","innovation","contact"])}${navItem("plan","btn gold nav-cta")}</ul></nav>
    <div data-studio-slot="s-main-ux" class="nav-tools"><label data-studio-slot="s-main-vm" class="language">${icon("globe")}<select id="site-language" aria-label="${x("Site language","වෙබ් අඩවියේ භාෂාව")}">
    <option value="en" lang="en" ${language==="en"?"selected":""}>English</option><option value="si" lang="si" ${language==="si"?"selected":""}>සිංහල</option></select>${icon("chevron")}</label>
    <button data-studio-slot="s-main-14k" class="nav-toggle" type="button" aria-label="${x("Toggle navigation","ගමන් මඟ විවෘත කිරීම")}" aria-controls="primary-nav" aria-expanded="false">${icon("menu")}</button></div></div>`;
}
function renderFooter() {
  const social=Object.entries(C.socialLinks).filter(([,url])=>url);
  return `<div data-studio-slot="s-main-1cq" class="wrap"><div data-studio-slot="s-main-1d8" class="footer-grid">
    <div data-studio-slot="s-main-1e2">${brand()}<p data-studio-slot="s-main-1ef">${x(C.tagline)}</p><p class="small">${x(C.campaign)}</p><p data-studio-slot="s-main-1f1" class="small">${esc(C.hashtag)}</p>${social.length?`<ul data-studio-slot="s-main-1gl" class="footer-links">${social.map(([name,url])=>`<li data-studio-slot="s-main-1i2">${textLink(url,esc(name))}</li>`).join("")}</ul>`:""}</div>
    <div data-studio-slot="s-main-1jz"><h3 data-studio-slot="s-main-1k3">${x("Explore the destination","ගමනාන්තය ගවේෂණය කරන්න")}</h3>${linkList(["discover","experiences","nearby","packages","virtual","gallery"])}</div>
    <div data-studio-slot="s-main-1oe"><h3 data-studio-slot="s-main-1oi">${x("Plan and participate","සැලසුම් කර සහභාගි වන්න")}</h3>${linkList(["plan","responsible"])}
      <ul data-studio-slot="s-main-1re" class="footer-links"><li data-studio-slot="s-main-1s3">${window.StudioDesign.mark("c-main-1s6",href("plan.html#saved",x("Saved experiences","සුරැකි අත්දැකීම්")))}</li><li data-studio-slot="s-main-1u8">${window.StudioDesign.mark("c-main-1ub",href("virtual.html#quiz",label("quiz")))}</li></ul>
      <div data-studio-slot="s-main-1w0" class="stack footer-actions">${window.StudioDesign.mark("c-main-1ww",btn(label("passport"),"data-open='passport-dialog'","outline"))}${window.StudioDesign.mark("c-main-1yp",btn(label("guide"),"data-open='guide-dialog'","outline"))}</div>
    </div>
    <div data-studio-slot="s-main-210"><h3 data-studio-slot="s-main-214">${label("project")}</h3><p data-studio-slot="s-main-21v" class="small" lang="en">${esc(C.project)}</p>${linkList(["marketing","innovation","contact"])}
      <ul data-studio-slot="s-main-24f" class="footer-links"><li data-studio-slot="s-main-254">${window.StudioDesign.mark("c-main-257",href("discover.html#references",label("sources")))}</li><li data-studio-slot="s-main-26t">${window.StudioDesign.mark("c-main-26w",href("gallery.html#credits",label("credit")))}</li></ul>
    </div></div><div data-studio-slot="s-main-290" class="footer-meta"><p data-studio-slot="s-main-29n" class="small">${label("siteNote")} ${x("For official visitor information, contact the relevant authority.","නිල අමුත්තන්ගේ තොරතුරු සඳහා අදාළ බලධාරීන් අමතන්න.")}</p>
    ${window.StudioDesign.mark("c-main-2ef",actions(window.StudioDesign.mark("c-main-2en",btn(icon("share")+label("share"),"data-share","outline")),window.StudioDesign.mark("c-main-2g8",btn(label("copyLink"),"data-copy-link","outline"))))}</div></div>`;
}
const guideMarkup=()=>dialog("guide-dialog",LABELS.guide,`<div data-studio-slot="s-main-2ju" class="stack">
  <label data-studio-slot="s-main-2ki" class="field">${x("Search visitor questions","අමුත්තන්ගේ ප්‍රශ්න සොයන්න")}<input type="search" id="guide-query" class="search-field"></label>
  <div data-studio-slot="s-main-2on" id="guide-answers" class="stack"></div>${window.StudioDesign.mark("c-main-2pt",pageLink("plan",label("plan"),"text-link"))}
  </div>`);
function showStatus(message) {
  const target=$("#global-status");
  if (!target) return;
  clearTimeout(showStatus.timer);
  target.textContent=message;
  target.classList.toggle("visible",Boolean(message));
  showStatus.timer=setTimeout(()=>{target.classList.remove("visible");target.textContent="";},3600);
}
const renderSavedStatus=()=>showStatus(t("Saved items are available in Plan Your Visit.","සුරැකි දේ ගමන සැලසුම් පිටුවේ ඇත."));
function paintSavedButtons() {
  const entries=readStore("saved",[]);
  $$("[data-save]").forEach(button=>{
    const exists=entries.some(item=>item.type===button.dataset.save&&item.id===button.dataset.id);
    button.setAttribute("aria-pressed",String(exists));
    button.textContent=exists?t(LABELS.saved):button.dataset.unsaved;
    if (exists) button.setAttribute("aria-label",t("Saved · Select to remove","සුරකින ලදී · ඉවත් කිරීමට තෝරන්න"));
    else button.removeAttribute("aria-label");
  });
}
function updateSaved(button,plan) {
  const entries=readStore("saved",[]);
  const {save:type,id}=button.dataset;
  const index=entries.findIndex(item=>item.type===type&&item.id===id);
  if (index>=0) entries.splice(index,1);
  else entries.push(plan?{type,id,plan}:{type,id});
  if (!writeStore("saved",entries)) return false;
  paintSavedButtons();
  if (index<0) renderSavedStatus();
  else showStatus(t("Removed from saved items.","සුරැකි දේවලින් ඉවත් කළා."));
  return true;
}
async function copyText(value,status) {
  const write=message=>{if (status) status.textContent=message; else showStatus(message);};
  try {
    if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
    await navigator.clipboard.writeText(value);
    write(t("Copied to clipboard.","පසුරු පුවරුවට පිටපත් කළා."));
  } catch {
    const field=document.createElement("textarea");
    field.readOnly=true;
    field.value=value;
    field.rows=4;
    field.className="search-field";
    field.setAttribute("aria-label",t("Text to copy","පිටපත් කළ යුතු පෙළ"));
    const host=status || $("#manual-copy");
    host.replaceChildren(document.createTextNode(t("Select and copy this text.","මෙම පෙළ තෝරා පිටපත් කරන්න.")),field);
    if (!status && !$("#copy-dialog").open) $("#copy-dialog").showModal();
    field.focus();
    field.select();
  }
}
function initializeNavigation() {
  const nav=$("#primary-nav"), toggle=$(".nav-toggle"), header=$(".site-header");
  const menus=$$(".nav-dropdown");
  const desktop=window.matchMedia("(min-width:1070px)");
  nav.inert=!desktop.matches;
  const close=(returnFocus=false)=>{
    const open=toggle.getAttribute("aria-expanded")==="true";
    if (!open) return;
    nav.classList.remove("open");nav.inert=!desktop.matches;toggle.setAttribute("aria-expanded","false");
    menus.forEach(menu=>{menu.open=false;});
    if (returnFocus) toggle.focus();
  };
  toggle.addEventListener("click",()=>{
    if (nav.classList.contains("open")) close();
    else {nav.inert=false;nav.classList.add("open");toggle.setAttribute("aria-expanded","true");}
  });
  menus.forEach(menu=>menu.addEventListener("toggle",()=>{if(menu.open)menus.forEach(other=>{if(other!==menu)other.open=false;});}));
  document.addEventListener("click",event=>{
    if (!header.contains(event.target)) {close();menus.forEach(menu=>{menu.open=false;});}
  });
  document.addEventListener("keydown",event=>{
    if (event.key!=="Escape"||$("dialog[open]")) return;
    const open=menus.find(menu=>menu.open);
    if (open) {open.open=false;$("summary",open).focus();}
    else close(true);
  });
  desktop.addEventListener("change",()=>{close();nav.inert=!desktop.matches;});
  $("#site-language").addEventListener("change",event=>changeLanguage(event.target.value));
  if (PAGE==="home") {
    const parallax=window.matchMedia("(min-width:850px) and (hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)");
    const heroImage=$(".home-hero .hero-media");
    let pending=false;
    const paint=()=>{
      header.classList.toggle("scrolled",window.scrollY>28);
      if (heroImage?.hasAttribute("data-heritage-entrance")) {
        const reducedData=navigator.connection?.saveData || navigator.connection?.effectiveType?.endsWith("2g");
        const distance=parallax.matches && !reducedData ? Math.min(window.scrollY*.032,16) : 0;
        heroImage.style.setProperty("--hero-shift",distance+"px");
      }
      pending=false;
    };
    window.addEventListener("scroll",()=>{if(!pending){pending=true;requestAnimationFrame(paint);}},{passive:true});
    parallax.addEventListener("change",paint);
    paint();
  }
}
function initializeControls() {
  $$("[data-filter]").forEach(bar=>{
    const buttons=$$("button",bar), cards=$$('[data-items="'+bar.dataset.filter+'"]');
    buttons.forEach(button=>button.addEventListener("click",()=>{
      buttons.forEach(item=>item.setAttribute("aria-pressed",String(item===button)));
      const key=button.dataset.category;
      cards.forEach(card=>{card.hidden=key!=="all"&&!card.dataset.tags.split(" ").includes(key);});
    }));
  });
  $$("[data-disclosure]").forEach(button=>button.addEventListener("click",()=>{
    const content=document.getElementById(button.dataset.disclosure);
    content.hidden=!content.hidden;
    button.setAttribute("aria-expanded",String(!content.hidden));
    button.textContent=content.hidden?t("Explore more","තව බලන්න"):t("Show less","අඩුවෙන් පෙන්වන්න");
  }));
  document.addEventListener("click",event=>{
    const button=event.target.closest("button");
    if (!button) return;
    if (button.dataset.open) document.getElementById(button.dataset.open)?.showModal();
    if (button.hasAttribute("data-close-dialog")) button.closest("dialog").close();
    if (button.dataset.save && button.dataset.save!=="plan" && !updateSaved(button)) showStatus(t(LABELS.storageError));
    if (button.dataset.print) {
      const target=document.getElementById(button.dataset.print);
      if (!target) return;
      $("#print-content")?.remove();
      const printContent=document.createElement("div");
      printContent.id="print-content";
      const copy=target.cloneNode(true);
      copy.removeAttribute("id");
      copy.removeAttribute("tabindex");
      $$("[id]",copy).forEach(element=>element.removeAttribute("id"));
      $$(".actions,.notice",copy).forEach(element=>element.remove());
      printContent.append(copy);
      document.body.append(printContent);
      document.body.classList.add("print-target");
      const clear=()=>{printContent.remove();document.body.classList.remove("print-target");};
      window.addEventListener("afterprint",clear,{once:true});
      try { window.print(); }
      catch {window.removeEventListener("afterprint",clear);clear();}
    }
  });
  document.addEventListener("error",event=>{
    const img=event.target;
    if (!(img instanceof HTMLImageElement)||!img.hasAttribute("data-image")||img.dataset.fallback) return;
    img.dataset.fallback="true";img.removeAttribute("srcset");img.src="assets/images/landscape-placeholder.svg";
    if (img.alt) img.alt=t("Conceptual illustration · Image unavailable","සංකල්ප චිත්‍රය · ඡායාරූපය නොලැබේ");
    const wrapper=img.closest(".photo-wrap");
    const caption=img.closest("figure,.hero")?.querySelector("figcaption,.photo-credit");
    if (caption) caption.textContent=t("Image unavailable · Conceptual illustration","ඡායාරූපය නොලැබේ · සංකල්ප චිත්‍රය");
    if (wrapper&&!$(".labelled-image",wrapper)) wrapper.insertAdjacentHTML("beforeend",`<span data-studio-slot="s-main-86a" class="badge labelled-image">${x("Conceptual illustration","සංකල්ප චිත්‍රය")}</span>`);
  },true);
  const shareUrl=()=>{const url=new URL(location.href);url.search="";url.hash="";return url.href;};
  $("[data-copy-link]").addEventListener("click",()=>copyText(shareUrl()));
  $("[data-share]").addEventListener("click",async()=>{
    if (navigator.share && ["https:","http:"].includes(location.protocol)) {
      try { await navigator.share({title:t(C.name),url:shareUrl()});return; }
      catch(error) { if(error.name==="AbortError") return; }
    }
    await copyText(shareUrl());
  });
  paintSavedButtons();
}
function initializeGuide() {
  const field=$("#guide-query"), body=$("#guide-answers");
  const paint=()=>{
    const query=field.value.trim().toLowerCase();
    const pairs=FAQ.filter(([q,a])=>[q,a].flat().join(" ").toLowerCase().includes(query));
    body.innerHTML=pairs.length?pairs.map(([q,a])=>window.StudioDesign.mark("c-main-8vr",accordion(q,window.StudioDesign.mark("c-main-8w3",para(a))))).join(""):window.StudioDesign.mark("c-main-8wm",para(["No matching questions. Try a word like access, fees or photography.","ගැළපෙන ප්‍රශ්න නැත. ප්‍රවේශය, ගාස්තු හෝ ඡායාරූප වැනි වචනයක් උත්සාහ කරන්න."]));
  };
  field.addEventListener("input",paint);paint();
}
function initializeTimeline() {
  const body=$("#timeline-detail");
  if (!body) return;
  const paint=index=>{
    const [date,title,status,desc,source]=TIMELINE[index];
    body.innerHTML=`<div data-studio-slot="s-main-97w" class="stack">${badge(x(STATUS[status]))}<h3 data-studio-slot="s-main-995">${x(title)}</h3><p data-studio-slot="s-main-99o" class="small muted">${x(date)}</p>${window.StudioDesign.mark("c-main-9ap",para(desc))}${sourceLink(source)}</div>`;
  };
  initializeSwitch("timeline",paint);
}
function initializeSwitch(name,render) {
  const buttons=$$('[data-switch="'+name+'"] button');
  buttons.forEach((button,index)=>button.addEventListener("click",()=>{
    buttons.forEach(item=>item.setAttribute("aria-pressed",String(item===button)));render(index);
  }));
  render(0);
}
function initializePackages() {
  if (PAGE!=="packages") return;
  const showPackage=pack=>{
    $("#package-detail").innerHTML=`<div class="smart-print-brand"><img src="${esc(C.logo)}" alt="${x(C.name)}"><div><h3>${x(C.name)}</h3><p>${x(C.tagline)}</p><p>${x(C.campaign)}</p></div></div><h3 data-studio-slot="s-main-9or">${x(pack.name)}</h3>${badge(x(PACKAGE_STATUS))}${list(pack.stops,true)}
      ${facts([[["Proposed inclusions","යෝජිත ඇතුළත් දේ"],pack.inclusions],[["Visitor guidelines","අමුත්තන්ගේ උපදෙස්"],pack.rule],[["Price","මිල"],packagePrice(pack)]])}${packageBudget(pack)}${smartPackageDetail(pack)}${actions(btn(x("Calculate tour price","සංචාර මිල ගණනය කරන්න"),`data-smart-package="${pack.id}"`,"gold"),btn(x("Print itinerary / PDF","ගමන් සැලැස්ම මුද්‍රණය / PDF"),"data-print='package-detail'","outline"))}
      ${window.StudioDesign.mark("c-main-9vl",actions(savedButton("package",pack.id,["Save itinerary","ගමන් සැලැස්ම සුරකින්න"])))}`;
    paintSavedButtons();$("#package-dialog").showModal();
  };
  $$("[data-package]").forEach(button=>button.addEventListener("click",()=>showPackage(PACKAGES.find(p=>p.id===button.dataset.package))));
  $$("[data-interest]").forEach(button=>button.addEventListener("click",()=>{
    const pack=PACKAGES.find(p=>p.id===button.dataset.interest);
    const box=$("#interest-detail");
    box.innerHTML=`<h3 data-studio-slot="s-main-a97">${x(pack.name)}</h3>${badge(x(PACKAGE_STATUS))}${C.packageInterestUrl
      ? window.StudioDesign.mark("c-main-abe",href(C.packageInterestUrl,x("Open the interest form","උනන්දුවේ පෝරමය විවෘත කරන්න"),"btn"))+
        window.StudioDesign.mark("c-main-ae5",para(["The external form handles your enquiry. The package is an exhibition concept.","බාහිර පෝරමය ඔබේ විමසීම හසුරුවයි. පැකේජය ප්‍රදර්ශන සංකල්පයකි."]))
      : window.StudioDesign.mark("c-main-aik",para(["Save a private interest marker in this browser. The exhibition team receives no message.","මෙම බ්‍රවුසරයේ පෞද්ගලික උනන්දුව සලකුණු කරන්න. ප්‍රදර්ශන කණ්ඩායමට පණිවිඩයක් නොයයි."]))+
        window.StudioDesign.mark("c-main-anw",btn(x("Save interest on this device","මෙම උපාංගයේ උනන්දුව සුරකින්න"),"data-confirm-interest"))+
        localNotice("interest-status")}`;
    const confirm=$("[data-confirm-interest]",box);
    if (confirm) {
      const paint=()=>{
        const active=readStore("interest",[]).includes(pack.id);
        confirm.textContent=active?t("Remove saved interest","සුරැකි උනන්දුව ඉවත් කරන්න"):t("Save interest on this device","මෙම උපාංගයේ උනන්දුව සුරකින්න");
        $("#interest-status").textContent=active?t("Interest saved in this browser only.","උනන්දුව මෙම බ්‍රවුසරයේ පමණක් සුරකින ලදී."):"";
      };
      confirm.addEventListener("click",()=>{
        const current=readStore("interest",[]);
        const next=current.includes(pack.id)?current.filter(id=>id!==pack.id):[...current,pack.id];
        if (writeStore("interest",next)) paint();else $("#interest-status").textContent=t(LABELS.storageError);
      });
      paint();
    }
    $("#interest-dialog").showModal();
  }));
}
function initializeMarketing() {
  if (PAGE!=="marketing") return;
  initializeSwitch("partners",index=>{
    const [name,body]=PARTNERS[index];
    $("#partner-detail").innerHTML=`<div data-studio-slot="s-main-bkd" class="stack"><h3 data-studio-slot="s-main-bkv">${x(name)}</h3>${window.StudioDesign.mark("c-main-bld",para(body))}</div>`;
  });
  const rows=$$("[data-metric]");
  const values=readStore("metrics",{});
  const paint=(row)=>{
    const goal=$("[data-goal]",row), sample=$("[data-sample]",row);
    const ratio=goal.valueAsNumber>0&&sample.validity.valid&&goal.validity.valid?sample.valueAsNumber/goal.valueAsNumber:NaN;
    $("output",row).textContent=Number.isFinite(ratio)?Math.round(ratio*100)+"%":"—";
    $(".metric-track span",row).style.width=Number.isFinite(ratio)?Math.min(100,ratio*100)+"%":"0";
  };
  rows.forEach(row=>{
    const goal=$("[data-goal]",row),sample=$("[data-sample]",row);
    [goal,sample].forEach((field,i)=>{
      field.value=values[row.dataset.metric]?.[i]??field.defaultValue;
      field.addEventListener("input",()=>{
        paint(row);
        if (goal.value!==""&&sample.value!==""&&goal.validity.valid&&sample.validity.valid) {
          values[row.dataset.metric]=[goal.valueAsNumber,sample.valueAsNumber];
          if (!writeStore("metrics",values)) $("#metric-status").textContent=t(LABELS.storageError);
        }
      });
    });
    paint(row);
  });
  $("#reset-metrics").addEventListener("click",()=>{
    rows.forEach(row=>{$$("input",row).forEach(input=>{input.value=input.defaultValue;});paint(row);});
    Object.keys(values).forEach(key=>delete values[key]);
    $("#metric-status").textContent=writeStore("metrics",values)?t("Demonstration values restored.","ආදර්ශ අගයන් නැවත සකසන ලදී."):t(LABELS.storageError);
  });
}
function initializeFeedback() {
  const form=$("#feedback-form");
  if (form) form.addEventListener("submit",event=>{
    event.preventDefault();
    $("#feedback-status").textContent=t("Demo validation complete. No response was sent or stored.","ආදර්ශ පරීක්ෂාව අවසන්. ප්‍රතිචාරයක් යැවීම හෝ සුරැකීම සිදු නොවීය.");
  });
}
function handleHash() {
  const id=location.hash.slice(1);
  if (!id) return;
  const target=document.getElementById(id);
  if (!target) return;
  const details=$("details",target);
  if (PAGE==="discover"&&details&&MONUMENTS.some(m=>m.id===id)) details.open=true;
  if (PAGE==="packages" && PACKAGES.some(pack=>pack.id===id) && !$("#package-dialog").open) {
    $("[data-package]",target).click();
  }
  requestAnimationFrame(()=>target.scrollIntoView({block:"start",behavior:"instant"}));
}
for (const [key,value] of Object.entries(C.colors)) {
  if (/^#[0-9a-f]{6}$/i.test(value)) document.documentElement.style.setProperty("--"+key,value);
}
const fontOptions = {
  heading: {"Instrument Serif":'"Instrument Serif", Georgia, serif', "Playfair Display":'"Playfair Display", Georgia, serif', "Cormorant Garamond":'"Cormorant Garamond", Georgia, serif', Georgia:"Georgia, serif", System:"system-ui, sans-serif"},
  body: {"DM Sans":'"DM Sans", system-ui, sans-serif', System:"system-ui, sans-serif", Arial:"Arial, sans-serif"},
  sinhala: {"Noto Sans Sinhala":'"Noto Sans Sinhala", sans-serif', System:'system-ui, "Noto Sans Sinhala", sans-serif'}
};
for (const [role, name] of Object.entries(C.fonts ?? {})) {
  const options = fontOptions[role];
  // The default Instrument Serif comes from CSS so editorial roles can set their own default.
  if (role === "heading" && name === "Instrument Serif") continue;
  if (options && Object.hasOwn(options,name)) {
    document.documentElement.style.setProperty("--cms-"+role,options[name]);
  }
}
if (!document.querySelector("title[data-cms-title]")) document.title=(PAGE==="home"?t(C.name):t(LABELS[PAGE])+" | "+t(C.name));
$("#skip-link").textContent=t("Skip to content","අන්තර්ගතයට යන්න");
$(".site-header").innerHTML=renderHeader();
$("#main").innerHTML=RENDERERS[PAGE]();
$(".site-footer").innerHTML=renderFooter();
$("#overlays").innerHTML=passportMarkup()+guideMarkup()+
  dialog("copy-dialog",LABELS.copyLink,'<div data-studio-slot="s-main-el2" id="manual-copy" class="stack"></div>')+
  '<div data-studio-slot="s-main-emf" id="global-status" role="status"></div>';
window.StudioDesign.setup(PAGE,language);
appendExhibitionContent(PAGE);
appendSmartTour(PAGE);
initializeNavigation();
initializeControls();
initializeGuide();
initializeMaps();
initializeTimeline();
initializePackages();
initializePlanner();
initializePledge();
initializeGallery();
initializeVideo();
initializeExhibition();
initializeQuiz();
initializeMarketing();
initializeFeedback();
initializeSmartTour();
initializePassport(PAGE);
if (PAGE==="virtual") initializeVirtual();
handleHash();
window.addEventListener("hashchange",handleHash);
window.HeritageMotion?.initialize();
