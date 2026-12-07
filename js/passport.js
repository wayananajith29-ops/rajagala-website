const STAMPS = {
  heritage:["columns",["Heritage Explorer","උරුම ගවේෂක"],["Open Discover Rajagala.","රජගල හඳුනාගැනීමේ පිටුව විවෘත කරන්න."],"discover.html"],
  nature:["tree",["Nature Explorer","සොබා ගවේෂක"],["Open the regional trail.","කලාපීය ගමන් මඟ විවෘත කරන්න."],"nearby.html"],
  history:["script",["History Explorer","ඉතිහාස ගවේෂක"],["Complete the heritage quiz.","උරුම ප්‍රශ්නාවලිය සම්පූර්ණ කරන්න."],"virtual.html#quiz"],
  culture:["stupa",["Culture Explorer","සංස්කෘතික ගවේෂක"],["Open a gallery photograph or choose a monument hotspot.","ඡායාරූපයක් හෝ ස්මාරක සලකුණක් විවෘත කරන්න."],"gallery.html#photos"],
  responsible:["heart",["Responsible Traveller","වගකීම් සහිත සංචාරක"],["Complete the responsible visitor pledge.","වගකීම් ප්‍රතිඥාව සම්පූර්ණ කරන්න."],"responsible.html#pledge"]
};
function awardStamp(key) {
  const previous=readStore("stamps",[]);
  if (previous.includes(key)) return;
  if (writeStore("stamps",[...previous,key])) {
    renderPassport();
    showStatus(t(STAMPS[key][1])+" · "+t("Passport stamp earned","ගමන් බලපත්‍ර මුද්‍රාව ලැබුණි"));
  }
}
function passportMarkup() {
  return dialog("passport-dialog",LABELS.passport,
    `<div class="stack"><div class="smart-print-brand"><img src="${esc(C.logo)}" alt=""><div><strong>${x(C.name)}</strong><p>${x(C.tagline)}</p><p class="small">${x(C.campaign)}</p></div></div>${para(["Collect these five digital stamps by exploring the exhibition website. Progress stays in this browser.","ප්‍රදර්ශන වෙබ් අඩවිය ගවේෂණය කර ඩිජිටල් මුද්‍රා පහ එකතු කරන්න. ප්‍රගතිය මෙම බ්‍රවුසරයේ රැඳේ."])}
    <div id="passport-progress" role="status"></div><ul class="stamps" id="stamps-list"></ul>${actions(btn(x("Reset passport","ගමන් බලපත්‍රය යළි සකසන්න"),"id='reset-passport'","outline"))}</div>`);
}
function renderPassport() {
  const root=$("#stamps-list");
  if (!root) return;
  const stamps=readStore("stamps",[]);
  $("#passport-progress").textContent=`${stamps.length} / 5 · ${t("Stamps collected","එකතු කළ මුද්‍රා")}`;
  root.innerHTML=Object.entries(STAMPS).map(([id,[symbol,name,hint,url]])=>{
    const earned=stamps.includes(id);
    return `<li class="stamp ${earned?"earned":""}">${icon(symbol)}<strong>${x(name)}</strong><span class="small">${earned?x("Earned","ලැබිණි"):textLink(url,x(hint))}</span></li>`;
  }).join("");
}
function initializePassport(page) {
  $("#reset-passport").addEventListener("click",()=>{
    if (writeStore("stamps",[])) renderPassport();
    else showStatus(t(LABELS.storageError));
  });
  const pageStamps={discover:"heritage",nearby:"nature"};
  if (pageStamps[page]) awardStamp(pageStamps[page]);
  $$("[data-hotspot],[data-switch=hotspots] button").forEach(button=>button.addEventListener("click",()=>awardStamp("culture")));
  renderPassport();
}
function initializePledge() {
  const form=$("#pledge-form");
  if (!form) return;
  form.addEventListener("submit",event=>{
    event.preventDefault();
    const data=new FormData(form);
    if (data.getAll("pledge").length!==PLEDGE.length) {
      $("#pledge-notice").textContent=t("Select all commitments to generate the souvenir.","සිහිවටනයට සියලු කැපවීම් තෝරන්න.");
      $("input[name=pledge]:not(:checked)",form).focus();
      return;
    }
    $("#pledge-notice").textContent="";
    const visitor=data.get("visitor").trim()||t("Rajagala visitor","රජගල අමුත්තා");
    $("#certificate-output").innerHTML=`<article id="certificate" class="certificate stack" tabindex="-1">
      <img src="${esc(C.logo)}" alt="" width="70" height="70"><p>${x(C.name)}</p><p class="small">${x(C.tagline)} · ${x(C.campaign)}</p>
      <h3>${x("Responsible Rajagala Explorer","වගකීම් සහිත රජගල ගවේෂක")}</h3><p class="lead">${esc(visitor)}</p>
      ${para(["Completed the responsible visitor pledge.","වගකීම් සහිත අමුත්තන්ගේ ප්‍රතිඥාව සම්පූර්ණ කළා."])}
      <p class="small">${x("Promotional exhibition souvenir","ප්‍රවර්ධන ප්‍රදර්ශන සිහිවටනය")} · ${x(C.university)}</p>
      </article>${actions(btn(label("print"),"data-print='certificate'","outline"))}`;
    awardStamp("responsible");
    $("#certificate").focus();
  });
}
