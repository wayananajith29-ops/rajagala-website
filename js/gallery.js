function initializeGallery() {
  const lightbox=$("#lightbox");
  if (!lightbox) return;
  let group=[],current=0;
  const paint=()=>{
    const photo=PHOTOS[group[current]];
    const img=$("#lightbox-img");
    img.onerror=()=>{img.onerror=null;img.src=C.media.placeholder;img.alt=t("Conceptual illustration","සංකල්ප චිත්‍රය");};
    img.src=photo.path;
    img.alt=t(photo.alt);
    $("#lightbox-caption").innerHTML=`<strong>${x(photo.title)}</strong> · ${photoCredit(photo,true)} · ${current+1} / ${group.length}`;
    window.StudioDesign.gallery(group[current],img,$("#lightbox-caption"),language);
    $$("[data-lightbox-step]",lightbox).forEach(button=>{button.disabled=group.length<2;});
  };
  const step=amount=>{current=(current+amount+group.length)%group.length;paint();};
  $$("[data-lightbox]").forEach(button=>button.addEventListener("click",()=>{
    const key=button.dataset.lightbox;
    group=[...new Set($$("[data-lightbox]").filter(item=>!item.closest("[hidden]")).map(item=>item.dataset.lightbox))];
    current=group.indexOf(key);
    paint();
    lightbox.showModal();
    awardStamp("culture");
  }));
  $$("[data-lightbox-step]",lightbox).forEach(button=>button.addEventListener("click",()=>step(Number(button.dataset.lightboxStep))));
  let touchStart=null;
  const lightboxImage=$("#lightbox-img");
  lightboxImage.addEventListener("touchstart",e=>{touchStart=e.touches.length===1?{x:e.touches[0].clientX,y:e.touches[0].clientY}:null;},{passive:true});
  lightboxImage.addEventListener("touchend",e=>{if(!touchStart||!e.changedTouches.length)return;const dx=e.changedTouches[0].clientX-touchStart.x,dy=e.changedTouches[0].clientY-touchStart.y;touchStart=null;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.4&&group.length>1)step(dx<0?1:-1);},{passive:true});
  lightboxImage.addEventListener("touchcancel",()=>{touchStart=null;});
  lightbox.addEventListener("keydown",event=>{
    if (event.key==="ArrowRight"||event.key==="ArrowLeft") {
      event.preventDefault();step(event.key==="ArrowRight"?1:-1);
    }
  });
}
