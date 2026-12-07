function mapMarkup(context) {
  const places=context==="plan"?DESTINATIONS.slice(0,1):DESTINATIONS;
  return `<div data-studio-slot="s-maps-36" class="map-layout" data-map="${context}"><div data-studio-slot="s-maps-4g" class="map-box">
    <div data-studio-slot="s-maps-56" class="geo-map" role="region" aria-label="${x("Interactive destination map","අන්තර්ක්‍රියාකාරී ගමනාන්ත සිතියම")}"></div>
    <p data-studio-slot="s-maps-8q" class="map-message">${x("Location pins · Load the street map for geographic context.","ස්ථාන ලකුණු · භූගෝලීය පසුබිමට මාර්ග සිතියම පෙන්වන්න.")}</p>
  </div><div data-studio-slot="s-maps-d6" class="panel stack"><div data-studio-slot="s-maps-dv" class="tabs" role="group" aria-label="${x("Map destinations","සිතියම් ගමනාන්ත")}">
    ${places.map((d,i)=>`<button data-studio-slot="s-maps-h3" type="button" class="pill" data-map-dest="${i}" aria-pressed="${i===0}">${x(d.name)}</button>`).join("")}</div>
    <div data-studio-slot="s-maps-kg" class="stack" data-map-info aria-live="polite"></div>
    ${window.StudioDesign.mark("c-maps-m5",btn(x("Load OpenStreetMap","OpenStreetMap පෙන්වන්න"),"data-tiles","outline"))}<p data-studio-slot="s-maps-oc" class="small muted">${window.StudioDesign.mark("c-maps-oz",href("https://www.openstreetmap.org/copyright","© OpenStreetMap contributors"))}</p>
  </div></div>`;
}
function initializeMaps() {
  $$("[data-map]").forEach(container=>{
    const places=container.dataset.map==="plan"?DESTINATIONS.slice(0,1):DESTINATIONS;
    const message=$(".map-message",container), mapHost=$(".geo-map",container);
    const buttons=$$("[data-map-dest]",container);
    let map, markers=[];
    const paint = (index,focus=false) => {
      const item=places[index];
      buttons.forEach((button,i)=>button.setAttribute("aria-pressed",String(i===index)));
      $("[data-map-info]",container).innerHTML=`<h3 data-studio-slot="s-maps-16g">${x(item.name)}</h3>${window.StudioDesign.mark("c-maps-173",para(item.description))}${!item.pin?badge(x(STATUS.verify)):""}${textLink(googleMap(item),x("Open Google Maps","Google Maps විවෘත කරන්න"))}`;
      if (focus && markers[index]) {
        if (!map.getBounds().pad(-.08).contains(item.pin)) map.panTo(item.pin,{animate:false});
        markers[index].openTooltip();
      }
    };
    paint(0);
    buttons.forEach(button=>button.addEventListener("click",()=>paint(Number(button.dataset.mapDest),true)));
    if (!window.L || !places.some(item=>item.pin)) {
      message.textContent=t("Map unavailable. Select a destination for its link.","සිතියම නොලැබේ. සබැඳිය සඳහා ගමනාන්තයක් තෝරන්න.");
      $("[data-tiles]",container).hidden=true;
      return;
    }
    map=L.map(mapHost,{scrollWheelZoom:false,minZoom:6,maxZoom:17,zoomControl:false});
    L.control.zoom({position:"bottomleft",zoomInTitle:t("Zoom in","විශාල කරන්න"),zoomOutTitle:t("Zoom out","කුඩා කරන්න")}).addTo(map);
    const pins=places.map(item=>item.pin).filter(Boolean);
    if (pins.length===1) map.setView(pins[0],13);
    else map.fitBounds(pins,{padding:[34,62],maxZoom:13});
    markers=places.map((item,index)=>{
      if (!item.pin) return null;
      const marker=L.marker(item.pin,{title:t(item.name),alt:t(item.name),icon:L.divIcon({
        className:"map-mark"+(index===0?" core":""),iconSize:[20,20],iconAnchor:[10,10]
      })}).addTo(map);
      marker.getElement()?.setAttribute("aria-label",t(item.name));
      marker.bindTooltip(x(item.name),{direction:"top",offset:[0,-8]});
      marker.on("click",()=>paint(index,true));
      return marker;
    });
    $("[data-tiles]",container).addEventListener("click",event=>{
      if (location.protocol==="file:") {
        message.textContent=t("Use a local web server to load street tiles.","මාර්ග සිතියම සඳහා දේශීය වෙබ් සේවාදායකයක් භාවිතා කරන්න.");
        return;
      }
      const button=event.currentTarget;
      button.disabled=true;
      message.hidden=false;
      message.textContent=t("Loading the street map…","මාර්ග සිතියම පූරණය වේ…");
      const tiles=L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{
        attribution:'&copy; <a data-studio-slot="s-maps-2uj" href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>',
        maxZoom:17, keepBuffer:1, updateWhenIdle:true
      });
      let loaded=false;
      const finish = () => {
        clearTimeout(timeout);
        if (loaded) { message.hidden=true; button.hidden=true; }
        else {
          map.removeLayer(tiles);
          button.disabled=false;
          message.textContent=t("Street tiles unavailable. Pins and location links still work.","මාර්ග සිතියම නොලැබේ. ස්ථාන ලකුණු සහ සබැඳි භාවිතා කළ හැකිය.");
        }
      };
      const timeout=setTimeout(finish,7000);
      tiles.on("tileload",()=>{loaded=true;});
      tiles.once("load",()=>queueMicrotask(finish));
      tiles.addTo(map);
    });
  });
}
