(function studioRuntime(config,placementEngine,motionEngine,motionFrames,makeGradeFilters) {
  const design=config.design;
  const nodes=new Map();
  const placement=placementEngine(design,config);
  const byId=id=>nodes.get(id);
  const isOwn=(object,key)=>Object.hasOwn(object,key);
  const part=(pair,language)=>Array.isArray(pair)?(language==="si"?pair[1]||pair[0]:pair[0]):"";
  const label=(en,si,language)=>language==="si"?si:en;
  const escape=value=>String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
  const safeExternal=url=>{try{const link=new URL(url);return ["https:","http:"].includes(link.protocol)&&!link.username&&!link.password;}catch{return false;}};
  const safeHref=value=>/^#[a-z0-9_-]+$/i.test(value)||/^[a-z][a-z0-9-]*\.html(?:#[a-z0-9_-]+)?$|^assets\/[a-z0-9_.\/-]+$/i.test(value)||safeExternal(value);
  const useLink=(text,href,cls="text-link")=>safeHref(href)?'<a class="'+cls+'" href="'+escape(href)+'">'+escape(text)+'</a>':"";
  const snippets={tree:"♧",sun:"☀",mountain:"△",compass:"◎",heart:"♡",camera:"▧",pin:"◉",check:"✓",stupa:"⌂",columns:"▤",water:"≈"};
  const rich=value=>escape(value).split(/\r?\n/).map(line=>line
    .replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>").replace(/\*([^*]+)\*/g,"<em>$1</em>")
    .replace(/__([^_]+)__/g,"<u>$1</u>").replace(/~~([^~]+)~~/g,"<s>$1</s>")).join("<br>");
  const hash=text=>{
    let h=2166136261;
    for(let i=0;i<text.length;i++){h^=text.charCodeAt(i);h=Math.imul(h,16777619);}
    return (h>>>0).toString(36);
  };
  const mark=(slot,html)=>typeof html==="string"?html.replace(/^(\s*<[a-z][\w-]*)(?=[\s>\/])/i,'$1 data-studio-scope="'+slot+'"'):html;
  const kind=node=>{
    const tag=node.tagName.toLowerCase();
    if(node.matches(".site-header"))return "Header";
    if(node.matches(".site-footer"))return "Footer";
    if(node.matches("svg.icon"))return "Icon";
    if(node.matches("nav"))return "Navigation";
    if(node.matches(".grid,.features,.studio-row,.studio-layout-grid"))return "Grid";
    if(node.matches(".card"))return "Card";
    return ({section:"Section",article:"Card",h1:"Heading",h2:"Heading",h3:"Heading",h4:"Heading",p:"Text",figcaption:"Caption",summary:"Heading",
      img:"Image",a:node.classList.contains("btn")?"Link button":"Link",button:"Button",video:"Video",form:"Form",div:"Container",main:"Page"})[tag]||"Container";
  };
  const matchTags="[data-studio-slot],[data-studio-scope],[data-studio-id]";
  function useful(node){
    if(node.matches("main,.site-header,.site-footer,svg.icon")||/url\(/i.test(node.style.backgroundImage))return true;
    if(node.matches("section,a,img,figure,figcaption,nav,h1,h2,h3,h4,h5,h6,p,button,summary,article,form,video,table"))return true;
    return node.matches(".wrap,.split,.grid,.map-block,.feature,.card-body,.actions,.photo-wrap,.hero-inner,.footer-grid,.nav-shell,.studio-content,.studio-row,[data-studio-id]");
  }
  function semantic(node) {
    if(node.matches(".card,[data-items]")){
      const target=node.querySelector("[data-lightbox],[data-map-dest],[data-disclosure],[data-package],[data-id]");
      if(target){
        const key=["data-lightbox","data-map-dest","data-disclosure","data-package","data-id"].find(name=>target.hasAttribute(name));
        return key+"="+target.getAttribute(key);
      }
    }
    for(const name of ["id","data-lightbox","data-items","data-tags","data-tour","data-package","data-pin","data-map","data-category","data-feature","data-choice","data-hotspot","data-share","data-open","data-disclosure","data-save","data-id","data-map-dest","name"]){
      if(node.hasAttribute(name))return name+"="+node.getAttribute(name);
    }
    if(node.tagName==="A"&&node.getAttribute("href"))return "link="+node.getAttribute("href");
    const child=node.firstElementChild;
    if(child?.tagName==="A"&&child.getAttribute("href"))return "link="+child.getAttribute("href");

    return "";
  }
  function isProtected(node) {
    return node.matches("main,.site-header,.site-footer,.primary-nav,form,#quiz,#credits,#references,.leaflet-container,.virtual-map,model-viewer")||
      node.matches(".photo-credit,[data-default-disclosure],.footer-meta,.badge")||
      node.matches("section")&&Boolean(node.querySelector("form,#quiz,#credits,#references,.map-block,.leaflet-container,model-viewer"));
  }
  function stamp(page) {
    nodes.clear();
    const root=document.body;
    const seen=new Map();
    const visit=(node,parentId="",zone=page,context="")=>{
      if(node.nodeType!==1||node.matches("script,style,#studio-selection,dialog")||node.matches("svg:not(.icon)"))return;
        const slot=node.getAttribute("data-studio-slot")||"";
      const scope=node.getAttribute("data-studio-scope")||"";
      const sem=semantic(node);
      const mix=[slot,scope,sem,node.matches("svg.icon")?"icon":""].filter(Boolean).join("/");
      let id=node.getAttribute("data-studio-id");
      const rootKind=node.matches("main,.site-header,.site-footer");
      if((mix||id||rootKind)&&useful(node)){
        const basis=zone+"/"+parentId+"/"+context+"/"+(mix||node.tagName)+(rootKind?":"+kind(node):"");
        const count=seen.get(basis)||0;
        seen.set(basis,count+1);
        // Authored slots are the primary identity. Occurrences disambiguate identical unkeyed repeats.
        id=id||"e-"+zone+"-"+hash(basis)+(count?"-r"+count:"");
        node.setAttribute("data-studio-id",id);
        node.setAttribute("data-studio-type",kind(node));
        if(parentId)node.setAttribute("data-studio-parent",parentId);
        if(isProtected(node))node.setAttribute("data-studio-protected","");
        nodes.set(id,node);
        parentId=id;context="";
      }else if(mix)context+=(context?"/":"")+mix;
      for(const child of node.children)visit(child,parentId,zone,context);
    };
    visit(root);
  }
  function image(path,alt,credit="",mobile="") {
    if(!path)return '<div class="callout">'+escape(alt||"Choose an image")+'</div>';
    const content='<img data-studio-slot="custom-photo" loading="lazy" src="'+escape(path)+'" alt="'+escape(alt)+'">';
    const responsive=mobile?'<picture><source media="(max-width:767px)" srcset="'+escape(mobile)+'">'+content+'</picture>':content;
    return responsive+(credit?'<small data-studio-credit>'+escape(credit)+'</small>':"");
  }
  const rowsOf=block=>block.rows?.map(item=>item.split("|"))??[];
  function embedURL(input,type){
    try{
      const url=new URL(input);
      if(url.protocol!=="https:")return "";
      if(type==="forms"){
        return url.hostname==="docs.google.com"&&/^\/forms\/d\/(?:e\/)?[\w-]+\/viewform$/.test(url.pathname)?
          "https://docs.google.com"+url.pathname+"?embedded=true":"";
      }
      if(["www.youtube.com","youtube.com","youtu.be","www.youtube-nocookie.com"].includes(url.hostname)){
        const code=url.searchParams.get("v")||url.pathname.split("/").at(-1);
        if(/^[\w-]{11}$/.test(code))return "https://www.youtube-nocookie.com/embed/"+code;
      }
      if(["vimeo.com","player.vimeo.com"].includes(url.hostname)&&/^\d{6,12}$/.test(url.pathname.split("/").at(-1)))
        return "https://player.vimeo.com/video/"+url.pathname.split("/").at(-1);
    }catch{}
    return "";
  }
  function blockTag(record,id,lang,nesting){
    const title=part(record.title,lang),body=part(record.body,lang),textLabel=part(record.label,lang);
    const read=label("Learn more","වැඩි විස්තර",lang);
    const credit=record.rows?.[0]??"";
    const details=rich(body);
    const heading=title?'<h3>'+escape(title)+'</h3>':"";
    const para=body?'<p>'+details+'</p>':"";
    const className='studio-block studio-block-'+record.kind+(record.kind==="row"?" studio-row":"")+
      (["section","container","column"].includes(record.kind)?" studio-content":"");
    let tag="div",content="",attributes="";
    switch(record.kind){
      case "section":tag="section";content=(title?"<h2>"+escape(title)+"</h2>":"")+para+nesting;break;
      case "row":case "column":case "container":content=nesting;break;
      case "heading":tag="h2";content=rich(title||body);break;
      case "paragraph":case "rich":tag="p";content=rich(body||title);break;
      case "image":case "caption":
        tag="figure";content=image(record.image,body,credit,record.mobile)+(record.kind==="caption"&&title?'<figcaption>'+escape(title)+'</figcaption>':"");break;
      case "button":case "download":{
        const url=record.kind==="download"?(record.asset||record.url):record.url;
        tag=safeHref(url)?"a":"span";
        if(tag==="a")attributes=' href="'+escape(url)+'"';
        content=escape(textLabel||title||read);
        break;
      }

      case "icon":content='<span aria-hidden="true">'+(snippets[record.icon]||snippets.tree)+'</span> '+escape(title);break;
      case "divider":content='<hr>';break;
      case "spacer":break;
      case "gallery":
        content=heading+'<div class="studio-layout-grid">'+rowsOf(record).filter(row=>row[0]&&/^assets\//.test(row[0])).map(([asset,alt,credit])=>'<figure>'+image(asset,alt,credit)+'</figure>').join("")+'</div>';break;
      case "destination":case "package":case "cta":case "info":case "stat":
        content='<div class="panel stack">'+(record.image?image(record.image,textLabel,credit,record.mobile):"")+heading+para+
          (record.kind==="package"?'<p class="small">'+escape(label("Proposed package. Confirm all details before booking.","යෝජිත පැකේජයකි. වෙන් කිරීමට පෙර විස්තර තහවුරු කරන්න.",lang))+'</p>':"")+
          (record.url?useLink(textLabel||read,record.url,"btn outline"):"")+'</div>';break;
      case "faq":content=heading+rowsOf(record).map(([question,answer])=>'<details class="accordion"><summary>'+escape(question)+'</summary><p>'+escape(answer)+'</p></details>').join("");break;
      case "tabs":content=heading+'<div class="studio-tabs" role="tablist">'+rowsOf(record).map(([title],i)=>'<button class="pill" type="button" id="'+id+'-tab-'+i+'" aria-controls="'+id+'-panel-'+i+'" role="tab" aria-selected="'+(i===0)+'" tabindex="'+(i===0?0:-1)+'">'+escape(title)+'</button>').join("")+'</div>'+
        rowsOf(record).map(([,answer],i)=>'<div id="'+id+'-panel-'+i+'" role="tabpanel" aria-labelledby="'+id+'-tab-'+i+'" '+(i?"hidden":"")+'><p>'+escape(answer)+'</p></div>').join("");break;
      case "table":content=heading+'<div class="studio-table"><table>'+rowsOf(record).map((row,i)=>'<tr>'+row.map(cell=>i===0?'<th scope="col">'+escape(cell)+'</th>':'<td>'+escape(cell)+'</td>').join("")+'</tr>').join("")+'</table></div>';break;
      case "timeline":content=heading+'<ol>'+rowsOf(record).map(([date,event])=>'<li><strong>'+escape(date)+'</strong> '+escape(event)+'</li>').join("")+'</ol>';break;
      case "social":content=heading+'<div class="actions">'+rowsOf(record).map(([text,url])=>useLink(text,url,"btn outline")).join("")+'</div>';break;
      case "compare":content=heading+'<div class="studio-block-compare"><figure>'+image(record.image,body,record.rows?.[0])+'</figure><figure>'+image(record.image2,textLabel,record.rows?.[1])+'</figure></div><label>'+escape(label("Compare","සසඳන්න",lang))+' <input type="range" min="20" max="80" value="50" data-studio-compare></label>';break;
      case "qr":content=heading+'<div data-studio-qr="'+escape(record.url??"")+'"></div>'+useLink(textLabel||read,record.url);break;
      case "map":content=heading+para+'<div data-studio-map role="region" aria-label="'+escape(title||label("Map","සිතියම",lang))+'" style="min-height:260px"></div>'+
        '<p class="small">© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a></p>'+useLink(textLabel||label("Directions","මාර්ග විස්තර",lang),record.url,"btn outline");break;
      case "video":
        if(record.asset){content=heading+'<video controls preload="metadata" src="'+escape(record.asset)+'" aria-label="'+escape(title||"Video")+'"></video>';break;}
        // A URL video uses the same approved embed logic as external embeds.
      case "embed":case "forms":{
        const frame=embedURL(record.url,record.kind);
        content=heading+para+(frame?'<div class="studio-embed"><iframe loading="lazy" referrerpolicy="strict-origin-when-cross-origin" sandbox="allow-scripts allow-forms allow-presentation" allowfullscreen title="'+escape(title||"Embedded media")+'" src="'+escape(frame)+'"></iframe></div>':"")+useLink(textLabel||read,record.url);break;
      }
      case "model":content=heading+para+(record.asset?.endsWith(".glb")?'<button type="button" class="btn" data-studio-model="'+escape(record.asset)+'">'+escape(label("Load 3D model","ත්‍රිමාණ ආකෘතිය විවෘත කරන්න",lang))+'</button>':"")+useLink(textLabel||read,record.url);break;
    }
    return '<'+tag+' class="'+className+(['button','download'].includes(record.kind)?' btn':'')+'"'+attributes+' id="'+id+'" data-studio-id="'+id+'" data-studio-custom="'+record.kind+'"'+(record.hidden?' hidden':'')+'>'+content+'</'+tag+'>';
  }
  function sortBy(ids,order){
    if(!order?.length)return ids;
    const orderSet=new Set(order);
    return order.filter(id=>ids.includes(id)).concat(ids.filter(id=>!orderSet.has(id)));
  }
  function blockRows(page,parent,lang){
    const rows=Object.entries(design.blocks).filter(([,block])=>block.page===page&&block.parent===parent);
    return sortBy(rows.map(([id])=>id),design.orders[parent]).map(id=>{
      const row=design.blocks[id];
      return blockTag(row,id,lang,blockRows(page,id,lang));
    }).join("");
  }
  function insertBlocks(page,lang){
    const main=document.querySelector("main");
    if(!main)return;
    const settings=design.pages[page];
    if(settings&&!settings.copyOf){
      main.replaceChildren();
      const h1=document.createElement("h1");
      h1.textContent=part(settings.title,lang);
      h1.className="wrap";
      h1.setAttribute("data-studio-slot","custom-page-title");
      h1.style.marginBlock="3rem .5rem";
      main.append(h1);
    }
    for(const [id,block] of Object.entries(design.blocks)){
      if(block.page!==page||block.parent)continue;
      const section=document.createElement("section");
      section.className=block.kind==="section"?"section studio-added-section":"section tight studio-added-section";
      section.dataset.studioSlot="placed-"+id;
      const wrap=document.createElement("div");
      wrap.className="wrap";
      wrap.innerHTML=blockTag(block,id,lang,blockRows(page,id,lang));
      section.append(wrap);main.append(section);
    }
  }
  function resetText(node,text,format){
    if(node.matches("img,figure,form,nav,.site-header,.site-footer,section,article,main,.grid,.container"))return;
    if(node.querySelector("input,select,textarea,[href],button,details,svg")&& !node.matches("button,a,summary"))return;
    // Preserve the link/button element itself, and therefore its visitor event listeners.
    for(const child of [...node.childNodes])if(!(child.nodeType===1&&child.matches("svg,.icon")))child.remove();
    node.insertAdjacentHTML("afterbegin",format?rich(text):escape(text));
  }
  function applyElement(node,record,lang){
    if(!record)return;
    if(record.hidden&&!node.hasAttribute("data-studio-protected"))node.classList.add("studio-hidden");
    if(record.copy?.[lang==="si"?1:0]&&!node.hasAttribute("data-studio-protected"))resetText(node,record.copy[lang==="si"?1:0],true);
    if(record.link&&node.matches("a")&&safeHref(record.link.url)){
      node.href=record.link.url;
      if(record.link.blank){node.target="_blank";node.rel="noopener noreferrer";}
      else node.removeAttribute("target");
    }
    if(record.image&&node.matches("img")){
      const {desktop,mobile,alt,credit}=record.image;
      if(desktop||mobile){
        const original=node.getAttribute("src");
        node.removeAttribute("srcset");node.removeAttribute("sizes");
        if(desktop)node.setAttribute("src",desktop);
        if(mobile){
          let picture=node.parentElement.matches("picture")?node.parentElement:null;
          if(!picture){
            picture=document.createElement("picture");
            picture.style.display="contents";
            node.before(picture);picture.append(node);
          }
          const source=document.createElement("source");
          source.media="(max-width:767px)";
          source.srcset=mobile;
          picture.prepend(source);
          if(!desktop)node.setAttribute("src",original);
        }
      }
      if(alt?.[lang==="si"?1:0])node.alt=alt[lang==="si"?1:0];
      if(credit){
        const creditNode=(node.closest("figure")?.querySelector("figcaption")||node.closest(".hero")?.querySelector(".photo-credit"));
        if(creditNode)creditNode.textContent=credit;
        else{
          const caption=document.createElement("small");caption.dataset.studioCredit="true";caption.textContent=credit;
          const target=node.closest(".photo-wrap")||node.closest("picture")||node;
          target.after(caption);
        }
      }
    }
  }
  function nav(page,lang){
    const settings=design.nav;
    const menu=document.querySelector(".primary-nav > ul");
    if(!menu)return;
    const original={
      index:"home","404":"missing",...Object.fromEntries([...menu.querySelectorAll("a[href]")].map(link=>{
        const base=link.getAttribute("href").split(".html")[0];return [base,base==="index"?"home":base];
      }))
    };
    const newLink=(slug,title,url)=>{
      const li=document.createElement("li");
      const anchor=document.createElement("a");
      anchor.textContent=title;anchor.href=url;li.append(anchor);
      if(slug===page)anchor.setAttribute("aria-current","page");
      return li;
    };
    const groupList={};
    [...menu.querySelectorAll(":scope > li > details")].forEach((details,i)=>{groupList[i?"About the Project":"Explore"]=details.querySelector("ul");});
    const allLinks=new Map([...menu.querySelectorAll("a[href]")].map(anchor=>[original[anchor.getAttribute("href").split(".html")[0]],anchor.closest("li")]));
    for(const [slug,record] of Object.entries(design.pages))if(record.inNav){
      const added=newLink(slug,part(record.label,lang)||part(record.title,lang),slug+".html");
      menu.append(added);allLinks.set(slug,added);
    }
    for(const [id,record] of Object.entries(settings.links))if(safeHref(record.url)){
      const added=newLink(id,part(record.label,lang),record.url);
      menu.append(added);allLinks.set(id,added);
    }
    for(const [id,item] of Object.entries(settings.items)){
      const entry=allLinks.get(id);if(!entry)continue;
      if(item.hidden&&id!=="home")entry.hidden=true;
      if(item.label)entry.querySelector("a").textContent=part(item.label,lang);
      if(item.group&&groupList[item.group]&&id!=="home")groupList[item.group].append(entry);
    }
    if(settings.order.length){
      for(const list of [menu,...Object.values(groupList)]){
        const items=Array.from(list.children);
        const ids=settings.order.flatMap(name=>{
          const item=allLinks.get(name);return item?.parentElement===list?[item]:[];
        });
        if(!ids.length)continue;
        const ordered=[...ids,...items.filter(item=>allLinksHas(item)&&!ids.includes(item))];
        // Preserve the dropdown positions and rearrange the existing list items.
        const anchors=items.filter(allLinksHas).map(item=>{const marker=document.createComment("navigation item");item.before(marker);return marker;});
        anchors.forEach((marker,i)=>marker.replaceWith(ordered[i]));
      }
    }
    function allLinksHas(item){return [...allLinks.values()].includes(item);}
  }
  function reorder(page){
    const main=document.querySelector("main");
    const order=design.orders[page];
    if(!main||!order?.length)return;
    const sections=[...main.children].filter(node=>node.matches("section"));
    const by=(section)=>section.querySelector(":scope > .wrap > [data-studio-custom]")?.dataset.studioId||section.dataset.studioId;
    const map=new Map(sections.map(section=>[by(section),section]));
    const arranged=sortBy([...map.keys()],order);
    const markers=sections.map(section=>{const marker=document.createComment("section");section.before(marker);return marker;});
    markers.forEach((marker,i)=>marker.replaceWith(map.get(arranged[i])));
  }
  function customInteractions(){
    document.querySelectorAll("[data-studio-custom]").forEach(container=>{
      const tabs=[...container.querySelectorAll(":scope > [role=tablist] > [role=tab]")];
      const choose=index=>{
        tabs.forEach((tab,i)=>{
          tab.setAttribute("aria-selected",String(i===index));tab.tabIndex=i===index?0:-1;
          document.getElementById(tab.getAttribute("aria-controls")).hidden=i!==index;
        });
      };
      tabs.forEach((tab,i)=>{
        tab.addEventListener("click",()=>choose(i));
        tab.addEventListener("keydown",event=>{
          const next=({ArrowLeft:(i-1+tabs.length)%tabs.length,ArrowRight:(i+1)%tabs.length,Home:0,End:tabs.length-1})[event.key];
          if(next!==undefined){event.preventDefault();choose(next);tabs[next].focus();}
        });
      });
      const range=container.querySelector("[data-studio-compare]");
      if(range)range.addEventListener("input",()=>{
        container.querySelector(".studio-block-compare").style.gridTemplateColumns=range.value+"fr "+(100-range.value)+"fr";
      });
      const qr=container.querySelector("[data-studio-qr]");
      if(qr){
        const value=qr.dataset.studioQr;
        if(value&&typeof qrcode==="function"){
          try{const code=qrcode(0,"M");code.addData(value);code.make();qr.innerHTML=code.createSvgTag(4,12);}
          catch{qr.textContent="The link is too long for this QR code.";}
        }
      }
      const mapBox=container.querySelector("[data-studio-map]");
      if(mapBox){
        const record=design.blocks[container.dataset.studioId];
        const markers=rowsOf(record).map(([lat,lon,title])=>[lat?.trim()?Number(lat):NaN,lon?.trim()?Number(lon):NaN,title])
          .filter(([lat,lon])=>Number.isFinite(lat)&&Math.abs(lat)<=90&&Number.isFinite(lon)&&Math.abs(lon)<=180);
        if(window.L&&markers.length){
          const map=L.map(mapBox,{scrollWheelZoom:false});
          L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(map);
          for(const [lat,lon,title] of markers){
            const caption=document.createElement("span");caption.textContent=title||"Location";
            L.marker([lat,lon],{keyboard:true}).addTo(map).bindPopup(caption);
          }
          if(markers.length===1)map.setView(markers[0].slice(0,2),12);
          else map.fitBounds(markers.map(marker=>marker.slice(0,2)),{maxZoom:14,padding:[18,18]});
        }else{mapBox.style.minHeight="0";mapBox.textContent="Use the directions link to view the location.";}
      }
      const modelButton=container.querySelector("[data-studio-model]");
      modelButton?.addEventListener("click",()=>{
        const viewer=document.createElement("model-viewer");
        viewer.setAttribute("src",modelButton.dataset.studioModel);
        viewer.setAttribute("alt","3D exhibit model");
        viewer.setAttribute("camera-controls","");
        viewer.setAttribute("touch-action","pan-y");
        if(!customElements.get("model-viewer")&&!document.querySelector("script[data-studio-model-loader]")){
          const script=document.createElement("script");
          script.type="module";script.dataset.studioModelLoader="true";
          script.src="https://cdn.jsdelivr.net/npm/@google/model-viewer@4.0.0/dist/model-viewer.min.js";
          script.addEventListener("error",()=>{viewer.replaceWith(modelButton);modelButton.textContent="Model preview unavailable. Try again.";},{once:true});
          document.head.append(script);
        }
        modelButton.replaceWith(viewer);
      });
    });
  }
  function setup(page,language){
    if(document.documentElement.classList.contains("studio-designed"))return;
    document.documentElement.classList.add("studio-designed");
    const group=document.body.dataset.studioPage||page;
    const profile=design.pages[group];
    if(profile){
      document.title=part(profile.title,language);
      document.body.dataset.studioCustomPage=group;
    }
    if(group==="missing")Array.from(document.querySelector("main")?.children||[]).forEach((node,i)=>{
      node.dataset.studioSlot=["error-brand","error-title","error-detail","error-link"][i]||"error-extra";
    });
    if(Object.keys(design.tones??{}).length)document.body.append(makeGradeFilters(design.tones,""));
    insertBlocks(group,language);
    nav(group,language);
    stamp(group);
    reorder(group);
    for(const [id,record] of Object.entries(design.elements)){
      const node=byId(id);
      if(node)applyElement(node,record,language);
    }
    placement.initialize(group,language,nodes,hash);
    customInteractions();
    if(Object.keys(design.motion??{}).length)motionEngine(design.motion,byId,motionFrames,config.preview);
    if("IntersectionObserver" in window&&!matchMedia("(prefers-reduced-motion: reduce)").matches){
      const observer=new IntersectionObserver(items=>items.forEach(item=>{
        if(item.isIntersecting){item.target.classList.add("studio-seen");observer.unobserve(item.target);}
      }),{threshold:.12});
      for(const [id,element] of Object.entries(design.elements))
        if(element.animation?.trigger==="view"&&byId(id))observer.observe(byId(id));
    }
  }
  function ownsMotion(node) {
    // A Studio stagger track can animate direct children of its target.
    const id=node.dataset.studioId;
    const parentId=node.parentElement?.dataset.studioId;
    return Boolean(design.elements[id]?.animation || design.motion?.[id] ||
      Object.values(design.motion?.[parentId] ?? {}).some(tracks =>
        Array.isArray(tracks) && tracks.some(track=>track.stagger)));
  }
  window.StudioDesign={mark,setup,byId,nodes,kind,ownsMotion,gallery:placement.gallery,hotspot:placement.hotspot};
  document.addEventListener("DOMContentLoaded",()=>{
    if(!document.documentElement.classList.contains("studio-designed")&&document.body?.dataset.studioPage)
      setup(document.body.dataset.studioPage,config.language||document.documentElement.lang||"en");
  });
})({"design":{"pages":{},"blocks":{"b-0906f3dccfcb78165eb94290":{"kind":"section","page":"home","parent":null,"title":["Cinematic hero",""],"body":["",""],"label":["",""]},"b-eeba6798ff80bb234a80e695":{"kind":"heading","page":"home","parent":"b-0906f3dccfcb78165eb94290","title":["Heading",""],"body":["",""],"label":["",""]},"b-8e1b08f0441087766cdabe67":{"kind":"paragraph","page":"home","parent":"b-0906f3dccfcb78165eb94290","title":["Paragraph",""],"body":["Add your English text.","ඔබේ සිංහල පෙළ එක් කරන්න."],"label":["",""]},"b-69d4445ad1bd499a83c93448":{"kind":"image","page":"home","parent":"b-0906f3dccfcb78165eb94290","title":["Image",""],"body":["Rajagala archaeological site","රජගල පුරාවිද්‍යා භූමිය"],"label":["",""],"image":"assets/images/rajagala-hero.webp","rows":["L Manju · CC BY-SA 4.0"]},"b-bf2375c780e9d14ecc2be8d0":{"kind":"button","page":"home","parent":"b-0906f3dccfcb78165eb94290","title":["Button",""],"body":["",""],"label":["Plan your visit","සංචාරය සැලසුම් කරන්න"],"url":"plan.html"},"b-197bcf9ec82395b8e9c365a1":{"kind":"section","page":"home","parent":null,"title":["Two-column introduction",""],"body":["",""],"label":["",""]},"b-291483cebb47930b5158e9e4":{"kind":"row","page":"home","parent":"b-197bcf9ec82395b8e9c365a1","title":["Row",""],"body":["",""],"label":["",""]},"b-7fd2385f844d3ac133588c6e":{"kind":"heading","page":"home","parent":"b-291483cebb47930b5158e9e4","title":["Heading",""],"body":["",""],"label":["",""]},"b-0251e428076224c68a8ce173":{"kind":"paragraph","page":"home","parent":"b-291483cebb47930b5158e9e4","title":["Paragraph",""],"body":["Add your English text.","ඔබේ සිංහල පෙළ එක් කරන්න."],"label":["",""]},"b-27a1e0dd20f9e46389b28b0e":{"kind":"image","page":"home","parent":"b-291483cebb47930b5158e9e4","title":["Image",""],"body":["Rajagala archaeological site","රජගල පුරාවිද්‍යා භූමිය"],"label":["",""],"image":"assets/images/rajagala-hero.webp","rows":["L Manju · CC BY-SA 4.0"]},"b-a594a65489da7e7ef04de965":{"kind":"section","page":"home","parent":null,"title":["Image and text",""],"body":["",""],"label":["",""]},"b-89ff4f589f6f488fa39b0310":{"kind":"image","page":"home","parent":"b-a594a65489da7e7ef04de965","title":["Image",""],"body":["Rajagala archaeological site","රජගල පුරාවිද්‍යා භූමිය"],"label":["",""],"image":"assets/images/rajagala-hero.webp","rows":["L Manju · CC BY-SA 4.0"]},"b-2268c8df586ee084ade2623e":{"kind":"rich","page":"home","parent":"b-a594a65489da7e7ef04de965","title":["Rich text",""],"body":["Add **formatted text**.","ආකෘතිගත පෙළ එක් කරන්න."],"label":["",""]}},"elements":{"e-home-1jn32cp":{"animation":{"kind":"fade","trigger":"load","easing":"ease","duration":450,"delay":0}},"e-home-1kxcxpf":{"animation":{"kind":"down","trigger":"load","easing":"ease","duration":487,"delay":0}},"e-home-1ag8h5c-r1":{"animation":{"kind":"none","trigger":"load","easing":"ease","duration":450,"delay":12}},"e-home-11jxdpl":{"animation":{"kind":"zoom","trigger":"view","easing":"ease","duration":450,"delay":0}},"e-home-10p6shs":{"animation":{"kind":"scale","trigger":"load","easing":"ease","duration":450,"delay":0}},"e-home-1a2v9lb":{"animation":{"kind":"fade","trigger":"load","easing":"ease","duration":450,"delay":0}}},"orders":{},"nav":{"items":{},"links":{},"order":[],"header":{},"solid":false,"unstick":false},"placements":{},"sharedImages":{},"motion":{},"colorEffects":{},"tones":{}},"language":"","preview":false},(function studioPlacements(design,context){
  const fullImages=new Map(),hotspots=new Map();
  const imageKind=node=>node.dataset.studioImageKind||(node.matches("img")?"image":node.matches("video[poster]")?"poster":
    /url\(/i.test(node.style.backgroundImage)?"background":"");
  const originalSource=node=>{
    const kind=imageKind(node);
    if(kind==="image")return node.getAttribute("src")||"";
    if(kind==="poster")return node.getAttribute("poster")||"";
    if(kind==="background")return /url\(["']?([^()"']+)["']?\)/i.exec(node.style.backgroundImage)?.[1]||"";
    return node.dataset.studioImageSrc||"";
  };
  const publicUrl=path=>typeof path==="string"&&(/^(?:assets\/[a-z0-9_.\/-]+|https:\/\/[^\s"'<>]+)$/i.test(path));
  const resolve=(row,language)=>{
    const combined={...row?.sources?.all,...row?.sources?.[language]};
    const device=innerWidth<768?"mobile":innerWidth<1024?"tablet":"desktop";
    return {original:combined.base,override:combined[device]};
  };
  const inherit=(parent,child)=>{
    if(!(parent&&child))return child||parent;
    return {...parent,...child,sources:Object.fromEntries(["all","en","si"].map(l=>[l,{...parent.sources[l],...child.sources[l]}]))};
  };
  const creditText=(row,language)=>[row.credit,row.license,row.generated?(language==="si"?"ජනනය කළ රූපයකි":"Generated illustration"):""].filter(Boolean).join(" · ");
  function appendCredit(node,row,language){
    const host=node.closest(".hero,.frame,figure,.card,.media-box")||node.parentElement;
    if(!host||host.matches(".brand")||node.closest(".brand"))return;
    const old=[...host.querySelectorAll("[data-studio-credit-for]")].find(item=>item.dataset.studioCreditFor===node.dataset.studioId);
    if(old){old.textContent=creditText(row,language);return;}
    const small=document.createElement("small");
    small.dataset.studioCreditFor=node.dataset.studioId;small.className="studio-placement-credit";
    small.textContent=creditText(row,language);host.append(small);
  }
  function setImage(node,row,language,showCredit=true){
    if(!row)return;
    const kind=imageKind(node),chosen=resolve(row,language);
    const next=chosen.override||chosen.original;
    if(publicUrl(next)){
      if(kind==="background"){
        const previous=node.dataset.studioBackground||node.style.backgroundImage;
        node.dataset.studioBackground=previous;
        const option='url("'+next.replaceAll("\\","%5C")+'")';
        node.style.backgroundImage=previous.includes("url(")?previous.replace(/url\(["']?([^()"']+)["']?\)/i,()=>option):option;
      }else if(kind==="poster"){
        node.setAttribute("poster",next);
      }else{
        node.removeAttribute("srcset");node.src=next;node.closest("picture")?.querySelectorAll("source").forEach(source=>source.remove());
      }
      if(showCredit)appendCredit(node,row,language);
    }
    if(kind==="image"&&row.alt?.[language==="si"?1:0])node.alt=row.alt[language==="si"?1:0];
  }
  function addEffect(node,id){
    if(node.matches("#lightbox-img"))return;
    const record=design.colorEffects?.[id];
    if(!record)return;
    if(imageKind(node)==="background"&&record.grade){
      const backdrop=document.createElement("span");
      backdrop.className="studio-graded-background";
      backdrop.dataset.studioBackgroundFor=id;
      backdrop.setAttribute("aria-hidden","true");
      backdrop.style.backgroundImage=node.style.backgroundImage;
      node.dataset.studioGradedBackground="";
      node.prepend(backdrop);
    }
    if(!record.overlay||!node.matches("img"))return;
    const overlay=document.createElement("span");
    overlay.className="studio-placement-effect";
    overlay.dataset.studioEffectFor=id;
    overlay.setAttribute("aria-hidden","true");
    const host=node.closest("picture")||node;
    if(node.classList.contains("hero-media")){
      overlay.classList.add("studio-hero-effect");
      host.after(overlay);
    }else if(node.parentElement&&["FIGURE","BUTTON","DIV"].includes(node.parentElement.tagName)){
      // Anchor the blend to the image box without changing the visitor DOM hierarchy.
      const pin=()=>{
        const rect=node.getBoundingClientRect(),parent=overlay.offsetParent?.getBoundingClientRect();
        if(!parent)return;
        Object.assign(overlay.style,{width:rect.width+"px",height:rect.height+"px",top:rect.top-parent.top+"px",left:rect.left-parent.left+"px"});
      };
      host.after(overlay);
      if(getComputedStyle(host.parentElement).position==="static")host.parentElement.style.position="relative";
      new ResizeObserver(pin).observe(node);
      requestAnimationFrame(pin);
    }
  }
  function initialize(page,language,nodes,hash){
    const proxy=(id,kind,src,title,parent,related="")=>{
      if(!context.preview)return;
      const meta=document.createElement("div");
      meta.hidden=true;meta.dataset.studioProxy="true";meta.dataset.studioId=id;
      meta.dataset.studioImageKind=kind;meta.dataset.studioImageSrc=src;
      meta.dataset.studioType="Image";meta.dataset.studioParent=parent||"";
      meta.dataset.studioProxyLabel=title;meta.dataset.studioRelatedImage=related;nodes.set(id,meta);document.body.append(meta);
    };
    if(document.querySelector("#hotspot-detail")&&typeof HOTSPOTS!=="undefined"){
      const parent=document.querySelector("#hotspot-detail").dataset.studioId;
      for(const item of HOTSPOTS){
        const id="e-"+page+"-"+hash("hotspot/"+item.id);
        hotspots.set(item.id,id);
        proxy(id,"image",PHOTOS[item.photo]?.path||C.media.placeholder,item.title[language==="si"?1:0],parent);
      }
    }

    for(const [id,node] of nodes){
      const kind=imageKind(node);
      if(!kind||node.matches("#lightbox-img"))continue;
      node.dataset.studioImageKind=kind;
      node.dataset.studioImageSrc=originalSource(node);
      const sharedId=node.closest(".brand")?(node.closest(".site-header")?"e-global-header-logo":"e-global-footer-logo"):"";
      if(sharedId)node.dataset.studioImageGlobal=sharedId;
      const row=inherit(inherit(design.sharedImages?.[node.dataset.studioImageSrc],design.placements?.[sharedId]),design.placements?.[id]);
      if(row){
        node.dataset.studioOriginalSrcset=node.getAttribute("srcset")||"";
        setImage(node,row,language);
        if(Object.values(row.sources).some(bag=>bag.desktop||bag.tablet||bag.mobile)){
          const orig={src:node.dataset.studioImageSrc,srcset:node.dataset.studioOriginalSrcset||null};
          const reset=()=>{
            if(kind==="image"&&orig.src){
              node.src=orig.src;
              if(orig.srcset)node.srcset=orig.srcset;else node.removeAttribute("srcset");
            }
            if(kind==="poster"&&orig.src)node.poster=orig.src;
            if(kind==="background"&&node.dataset.studioBackground)node.style.backgroundImage=node.dataset.studioBackground;
            setImage(node,row,language);
          };
          for(const width of [767,1023])matchMedia("(max-width:"+width+"px)").addEventListener("change",reset);
        }
      }
      addEffect(node,id);
    }
    for(const trigger of document.querySelectorAll("[data-lightbox]")){
      const key=trigger.dataset.lightbox;
      if(fullImages.has(key))continue;
      const id="e-"+page+"-"+hash("lightbox/"+key);
      const thumb=trigger.querySelector("img");
      if(!thumb)continue;
      const photo=typeof PHOTOS==="object"?PHOTOS[key]:null;
      fullImages.set(key,id);
        proxy(id,"lightbox",photo?.path||thumb.dataset.studioImageSrc||"",photo?photo.title[language==="si"?1:0]:"Full-size image",trigger.dataset.studioId);
    }
  }
  function hotspot(key,host,language){
    const img=host.querySelector("img"),id=hotspots.get(key);
    if(!img||!id)return;
    img.dataset.studioId=id;
    img.dataset.studioImageKind="image";
    img.dataset.studioImageSrc=img.getAttribute("src")||"";
    img.dataset.studioType="Image";
    setImage(img,inherit(design.sharedImages?.[img.dataset.studioImageSrc],design.placements[id]),language);
  }
  function gallery(key,img,caption,language){
    const id=fullImages.get(key);
    if(!id)return;
    img.dataset.studioId=id;
    // Restored by the gallery renderer on each navigation step before applying this override.
    const row=inherit(design.sharedImages?.[img.getAttribute("src")],design.placements?.[id]);
    if(row){setImage(img,row,language,false);if(row.credit)caption.append(document.createTextNode(" · "+creditText(row,language)));}
  }
  return {imageKind,originalSource,initialize,gallery,hotspot};
}),(function motionRuntime(design,find,frames,preview=false){
  const reduced=matchMedia("(prefers-reduced-motion: reduce)");
  const devices=()=>innerWidth<768?"mobile":innerWidth<1024?"tablet":"desktop";
  let dispose=()=>{};
  function reset(){
    dispose();
    const clean=[],animations=new Set(),paused=new Set();
    dispose=()=>{
      for(const stop of clean)stop();
      for(const animation of animations)animation.cancel();
    };
    if(reduced.matches||!("animate" in Element.prototype))return;
    for(const [id,options] of Object.entries(design)){
      const node=find(id);
      if(!node||node.hidden||node.hasAttribute("data-studio-protected")&&!node.matches(".site-header,.site-footer"))continue;
      const tracks=options[devices()]??options.base??[];
      const listen=(host,type,fn)=>{host.addEventListener(type,fn,{passive:true});clean.push(()=>host.removeEventListener(type,fn));};
      const play=(track,target=node,extraDelay=0,previous=0)=>{
        const animation=target.animate(frames(track,getComputedStyle(target)),{
          duration:track.duration,delay:track.delay+extraDelay+previous,direction:track.direction,easing:track.easing,
          iterations:track.repeat==="infinite"?Infinity:track.repeat,fill:"forwards"
        });
        animations.add(animation);
        if(track.repeat==="infinite"&&"IntersectionObserver" in window){
          const observer=new IntersectionObserver(([entry])=>{if(entry.isIntersecting&&!paused.has(animation))animation.play();else animation.pause();});
          observer.observe(target);clean.push(()=>observer.disconnect());
        }
        return animation;
      };
      let cumulative=0;
      for(const track of tracks){
        const delay=cumulative;
        if(track.trigger==="load")cumulative+=track.delay+track.duration*(track.repeat==="infinite"?1:track.repeat);
        let active=[];
        const start=()=>{
          active.forEach(animation=>{animation.cancel();animations.delete(animation);});
          const targets=track.stagger?Array.from(node.children).filter(el=>el instanceof HTMLElement).slice(0,24):[node];
          active=(targets.length?targets:[node]).map((target,i)=>play(track,target,i*track.stagger,delay));
        };
        if(track.trigger==="load"){start();continue;}
        if(track.trigger==="view"){
          if(!("IntersectionObserver" in window)){start();continue;}
          const observer=new IntersectionObserver(([entry])=>{if(entry.isIntersecting){start();observer.disconnect();}},{threshold:.15});
          observer.observe(node);clean.push(()=>observer.disconnect());continue;
        }
        if(track.trigger==="hover"){
          const back=()=>{active.forEach(animation=>{if(animation.playState==="finished"||animation.currentTime>0)animation.reverse();});};
          listen(node,"pointerenter",start);listen(node,"pointerleave",back);
          listen(node,"focusin",start);listen(node,"focusout",back);continue;
        }
        if(track.trigger==="click"){listen(node,"click",start);continue;}
        if(track.trigger==="pointer"&&!matchMedia("(pointer:fine)").matches){listen(node,"click",start);continue;}
        const animation=play(track);
        animation.pause();paused.add(animation);
        const seek=p=>{
          const from=track.start/100,to=track.end/100,part=to>from?(p-from)/(to-from):p;
          animation.currentTime=track.delay+Math.max(0,Math.min(1,part))*track.duration;
        };
        if(track.trigger==="pointer"){
          listen(node,"pointermove",event=>{const rect=node.getBoundingClientRect();seek((event.clientX-rect.left)/Math.max(1,rect.width));});
        }else{
          let tick=0;
          const update=()=>{if(tick)return;tick=requestAnimationFrame(()=>{tick=0;const r=node.getBoundingClientRect();seek((innerHeight-r.top)/Math.max(1,innerHeight+r.height));});};
          listen(window,"scroll",update);listen(window,"resize",update);clean.push(()=>cancelAnimationFrame(tick));update();
        }
      }
      if(preview)node.dataset.studioMotion="active";
    }
  }
  for(const media of [reduced,matchMedia("(max-width:767px)"),matchMedia("(max-width:1023px)")])media.addEventListener("change",reset);
  reset();
}),(function motionFrames(motion,computed){
  const set=new Set(motion.frames.flatMap(frame=>Object.keys(frame)));
  return motion.frames.map(row=>{
    const out={offset:row.time/100,transformOrigin:motion.origin};
    if(row.easing)out.easing=row.easing;
    if(set.has("x")||set.has("y"))out.translate=(row.x??0)+"px "+(row.y??0)+"px";
    if(set.has("scale"))out.scale=String(row.scale??1);
    if(set.has("rotate"))out.rotate=(row.rotate??0)+"deg";
    if(set.has("opacity"))out.opacity=row.opacity??Number(computed?.opacity||1);
    if(set.has("clip"))out.clipPath="inset(0 "+(row.clip??0)+"% 0 0)";
    if(set.has("blur"))out.filter=((computed?.filter??"none")==="none"?"":computed.filter+" ")+"blur("+(row.blur??0)+"px)";
    if(set.has("color"))out.color=row.color??computed?.color;
    if(set.has("background"))out.backgroundColor=row.background??computed?.backgroundColor;
    if(set.has("border"))out.borderColor=row.border??computed?.borderColor;
    if(set.has("shadow"))out.boxShadow="0 0 16px "+(row.shadow??"#00000000");
    return out;
  });
}),(function gradeFilterSVG(definitions,uid){
  const ns="http://www.w3.org/2000/svg";
  const svg=document.createElementNS(ns,"svg");
  svg.setAttribute("aria-hidden","true");svg.setAttribute("width","0");svg.setAttribute("height","0");
  svg.style.position="absolute";svg.style.pointerEvents="none";
  for(const [key,plan] of Object.entries(definitions)){
    const filter=document.createElementNS(ns,"filter");
    filter.id=uid+key;filter.setAttribute("color-interpolation-filters","linearRGB");
    const balance=document.createElementNS(ns,"feColorMatrix");
    const [r,g,b]=plan.channelGain.map(n=>n.toFixed(4));
    balance.setAttribute("type","matrix");balance.setAttribute("values",r+" 0 0 0 0 0 "+g+" 0 0 0 0 0 "+b+" 0 0 0 0 0 1 0");
    const transfer=document.createElementNS(ns,"feComponentTransfer");
    for(const channel of ["R","G","B"]){
      const curve=document.createElementNS(ns,"feFunc"+channel);
      curve.setAttribute("type","table");curve.setAttribute("tableValues",plan.table);transfer.append(curve);
    }
    const saturation=document.createElementNS(ns,"feColorMatrix");
    saturation.setAttribute("type","saturate");saturation.setAttribute("values",plan.vibrance.toFixed(4));
    filter.append(balance,transfer,saturation);svg.append(filter);
  }
  return svg;
}));
