// The offline editor adds verified media information to the existing photo records.
for (const [id, changes] of Object.entries(C.cmsPhotos ?? {})) {
  PHOTOS[id] = {...PHOTOS[id], ...changes};
}

const ICONS = {
  mountain:"<path d='m2 19 7-11 4 6 3-4 6 9H2Zm5-8 2 2 2-2'/>",
  tree:"<path d='m12 2 5 7h-2l4 6h-3l4 4H4l4-4H5l4-6H7l5-7Zm0 17v3'/>",
  stupa:"<path d='M3 20h18M5 17h14M7 17v-2a5 5 0 0 1 10 0v2m-5-7V5m-2 2h4'/>",
  script:"<rect x='4' y='3' width='16' height='18' rx='2'/><path d='M8 8h8m-8 4h8m-8 4h5'/>",
  columns:"<path d='m3 8 9-5 9 5v2H3V8Zm2 12h14m-12-8v6m5-6v6m5-6v6'/>",
  compass:"<circle cx='12' cy='12' r='9'/><path d='m16 8-2 6-6 2 2-6 6-2Z'/>",
  water:"<path d='M12 2c2 4 6 8 6 13a6 6 0 0 1-12 0c0-4 4-9 6-13Z'/>",
  sun:"<circle cx='12' cy='12' r='4'/><path d='M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2'/>",
  stone:"<path d='m3 16 4-9 8-2 5 7 1 6-10 2-8-4Z'/>",
  map:"<path d='m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Zm6-3v15m6-12v15'/>",
  pin:"<path d='M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z'/><circle cx='12' cy='10' r='2.5'/>",
  box:"<path d='m12 2 9 5v10l-9 5-9-5V7l9-5Zm-9 5 9 5 9-5m-9 5v10'/>",
  play:"<circle cx='12' cy='12' r='9'/><path d='m10 8 6 4-6 4V8Z'/>",
  menu:"<path d='M3 6h18M3 12h18M3 18h18'/>",
  chevron:"<path d='m7 10 5 5 5-5'/>",
  globe:"<circle cx='12' cy='12' r='9'/><path d='M3 12h18m-9-9c5 5 5 13 0 18-5-5-5-13 0-18Z'/>",
  check:"<path d='m5 12 4 4L19 6'/>",
  heart:"<path d='M20 5c-2-2-6-1-8 2-2-3-6-4-8-2-4 4 0 9 8 15 8-6 12-11 8-15Z'/>",
  camera:"<path d='M3 7h5l2-3h4l2 3h5v12H3V7Z'/><circle cx='12' cy='13' r='3'/>",
  share:"<path d='M12 15V3m-4 4 4-4 4 4m3 4h2v10H3V11h2'/>"
};
const icon = name => `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24">${ICONS[name] || ICONS.compass}</svg>`;
const pageFile = page => (page === "home" ? "index" : page) + ".html";
const href = (url,text,classes="") => `<a data-studio-slot="s-ui-1h2" class="${classes}" href="${esc(url)}">${text}</a>`;
const pageLink = (page, text=label(page), classes="") => href(pageFile(page),text,classes);
const btn = (text, attribute, flavor="") => `<button data-studio-slot="s-ui-1mj" type="button" class="btn ${flavor}" ${attribute}>${text}</button>`;
const textLink = (url,text) => href(url,text,"text-link");
const badge = text => `<span data-studio-slot="s-ui-1qv" class="badge">${text}</span>`;
const actions = (...items) => `<div data-studio-slot="s-ui-1sq" class="actions">${items.join("")}</div>`;
const para = pair => `<p data-studio-slot="s-ui-1ul">${x(pair)}</p>`;
const list = (items,ordered=false) => `<${ordered?"ol":"ul"}>${items.map(item=>`<li data-studio-slot="s-ui-1xe">${x(item)}</li>`).join("")}</${ordered?"ol":"ul"}>`;
const heading = (title,description="",kicker="") => `<header data-studio-slot="s-ui-20k" class="heading">${kicker?`<p data-studio-slot="s-ui-21d" class="kicker">${x(kicker)}</p>`:""}<h2 data-studio-slot="s-ui-22h">${x(title)}</h2>${description?para(description):""}</header>`;
const section = (body, classes="",id="") => `<section data-studio-slot="s-ui-25q" class="section ${classes}"${id?` id="${id}"`:""}><div data-studio-slot="s-ui-278" class="wrap reveal">${body}</div></section>`;
const grid = (cards,columns=3,attrs="") => `<div data-studio-slot="s-ui-29v" class="grid grid-${columns}" ${attrs}>${cards.join("")}</div>`;
const panel = content => `<div data-studio-slot="s-ui-2ci" class="panel">${content}</div>`;
const photoCredit = (photo, full=false) => photo?.illustration ? x("Illustrative visual · User-supplied; site accuracy unverified","සංකල්පිත දසුන · ලබාදුන් රූපයකි; ස්ථානය තහවුරු කර නැත") : photo?.cmsCredit ? (photo.source ? href(photo.source,esc(photo.cmsCredit)) : esc(photo.cmsCredit)) : photo?.source ? `${href(photo.source,esc(photo.author))} · ${href(photo.licenseUrl,esc(photo.license))}${full && photo.modified ? " · "+x("Resized / WebP","ප්‍රමාණය වෙනස් කර WebP කළා") : ""}` : x("Conceptual illustration","සංකල්ප චිත්‍රය");
const image = (p,options={}) => {
  const photo = typeof p === "string" ? PHOTOS[p] : p;
  const path = options.path || photo?.path || C.media.placeholder;
  const alt = options.alt || photo?.alt || ["Conceptual landscape illustration","භූ දර්ශන සංකල්ප චිත්‍රය"];
  const mobilePath = path===photo?.path ? photo.mobile : "";
  const srcset = mobilePath ? ` srcset="${esc(mobilePath)} 800w, ${esc(path)} ${photo.width||1800}w" sizes="${options.eager?"100vw":"(min-width: 850px) 50vw, 100vw"}"` : "";
  return `<img data-studio-slot="s-ui-32e" class="${options.classes||""}" src="${esc(path)}"${srcset} alt="${options.decorative?"":x(alt)}" ${options.eager?'fetchpriority="high"':'loading="lazy"'} decoding="async" data-image>`;
};
const photoWrap = (photo, opts={}) => `<div data-studio-slot="s-ui-38u" class="photo-wrap">${image(photo,opts)}${!photo||PHOTOS[photo]?.illustration?`<span data-studio-slot="s-ui-3ad" class="badge labelled-image">${x("Illustrative visual","සංකල්පිත දසුන")}</span>`:""}</div>`;
const photoFigure = key => `<figure data-studio-slot="s-ui-3e3" class="frame">${image(key)}<figcaption data-studio-slot="s-ui-3f6">${PHOTOS[key]?x(PHOTOS[key].title)+" · ":""}${photoCredit(PHOTOS[key],true)}</figcaption></figure>`;
const card = (title,content,photo="",attrs="") => `<article data-studio-slot="s-ui-3jn" class="card" ${attrs}>${photo?photoWrap(photo):""}<div data-studio-slot="s-ui-3l6" class="card-body"><h3 data-studio-slot="s-ui-3ls">${x(title)}</h3>${content}</div></article>`;
const facts = items => `<dl class="facts">${items.map(([name,value])=>`<div data-studio-slot="s-ui-3p5"><dt>${x(name)}</dt><dd>${x(value)}</dd></div>`).join("")}</dl>`;
const accordion = (title,body,open=false) => `<details data-studio-slot="s-ui-3sh" class="accordion" ${open?"open":""}><summary data-studio-slot="s-ui-3tq">${x(title)}</summary><div data-studio-slot="s-ui-3ug">${body}</div></details>`;
const faqList = () => FAQ.map(([question,answer])=>accordion(question,para(answer))).join("");
const refList = (sources=SOURCES) => `<ul data-studio-slot="s-ui-3yz" class="stack">${sources.map(([url,title,desc])=>`<li data-studio-slot="s-ui-40g">${textLink(url,x(title))}<p data-studio-slot="s-ui-418">${x(desc)}</p></li>`).join("")}</ul>`;
const options = (data,placeholder=false) => `${placeholder?`<option value="">${label("select")}</option>`:""}${Object.entries(data).map(([key,value])=>`<option value="${esc(key)}">${x(value)}</option>`).join("")}`;
const filterBar = (data, name) => `<div data-studio-slot="s-ui-49e" class="tabs" role="group" aria-label="${x("Filter by category","කාණ්ඩය අනුව පෙරන්න")}" data-filter="${name}">${Object.entries({all:LABELS.all,...data}).map(([key,value])=>`<button data-studio-slot="s-ui-4ee" class="pill" type="button" data-category="${key}" aria-pressed="${key==="all"}">${x(value)}</button>`).join("")}</div>`;
const groupButtons = (items,group,active=0) => `<div data-studio-slot="s-ui-4j8" class="tabs" role="group" aria-label="${x("Choose a topic","මාතෘකාවක් තෝරන්න")}" data-switch="${group}">${items.map((item,index)=>`<button data-studio-slot="s-ui-4n3" class="pill" type="button" data-choice="${index}" aria-pressed="${index===active}">${x(item)}</button>`).join("")}</div>`;
const linkList = pages => `<ul data-studio-slot="s-ui-4rd" class="footer-links">${pages.map(p=>`<li data-studio-slot="s-ui-4si">${pageLink(p)}</li>`).join("")}</ul>`;
const localNotice = id => `<p data-studio-slot="s-ui-4uf" id="${id}" class="notice small" role="status"></p>`;
const conceptual = (title,body,symbol="box") => `<div data-studio-slot="s-ui-4xe" class="media-message">${icon(symbol)}<h3 data-studio-slot="s-ui-4yj">${x(title)}</h3>${para(body)}</div>`;
const sourceLink = url => textLink(url,label("read"));
const placeholderStyle = () => `style="background-image:url('${esc(C.media.placeholder)}')"`;
const subhero = (page,kicker,description, photo) => `<section data-studio-slot="s-ui-55g" class="hero subhero ${photo?"":"plain"}">${image(photo,{classes:"hero-media",eager:true,decorative:true})}<div data-studio-slot="s-ui-58j" class="wrap hero-inner"><p data-studio-slot="s-ui-59a" class="kicker">${x(kicker)}</p><h1 data-studio-slot="s-ui-5a9">${label(page)}</h1><p data-studio-slot="s-ui-5av" class="lead">${x(description)}</p>${photo?`<p data-studio-slot="s-ui-5c5" class="photo-credit">${photoCredit(PHOTOS[photo])}</p>`:""}</div></section>`;
const jumpLinks = items => `<ul data-studio-slot="s-ui-5f7" class="anchor-links">${items.map(([id,text])=>`<li data-studio-slot="s-ui-5gm">${href("#"+id,x(text))}</li>`).join("")}</ul>`;
const checklist = (items,name) => items.map(([id,text])=>`<label data-studio-slot="s-ui-5jr" class="check"><input type="checkbox" name="${name}" value="${id}"><span data-studio-slot="s-ui-5lr">${x(text)}</span></label>`).join("");
const dialog = (id,title,body="",classes="") => `<dialog id="${id}" class="${classes}" aria-labelledby="${id}-title"><div data-studio-slot="s-ui-5q7" class="dialog-body"><div data-studio-slot="s-ui-5qw" class="dialog-header"><h2 data-studio-slot="s-ui-5rm" id="${id}-title">${x(title)}</h2>${btn(label("close"),"data-close-dialog","outline dialog-close")}</div>${body}</div></dialog>`;
const savedButton = (type,id,text=LABELS.save) => btn(x(text),`data-save="${type}" data-id="${id}" data-unsaved="${x(text)}" aria-pressed="false"`,"outline");
const brand = () => `<a data-studio-slot="s-ui-60a" class="brand" href="index.html"><img data-studio-slot="s-ui-61b" src="${esc(C.logo)}" alt="" width="43" height="43"><span data-studio-slot="s-ui-62w">${x(C.name)}</span></a>`;
const directions = destination => "https://www.google.com/maps/dir/?api=1&destination="+encodeURIComponent(destination.place);
const googleMap = destination => "https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(destination.place);
