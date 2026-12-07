const SUGGESTION = ["Suggested exhibition itinerary · Confirm access before travelling.","යෝජිත ප්‍රදර්ශන ගමන් සැලැස්ම · ගමනට පෙර ප්‍රවේශය තහවුරු කරන්න."];
const TRIP_STOPS = {
  heritage:["Review the stupa platforms and common buildings along open paths.","විවෘත මාර්ග ඔස්සේ ස්තූප වේදිකා හා පොදු ගොඩනැගිලි බලන්න."],
  nature:["Pause along the permitted forest approach to observe plants and shade from the path.","අවසර ලත් වනාන්තර මාර්ගයක නවතා පැළ හා සෙවණ මඟේ සිට නිරීක්ෂණය කරන්න."],
  adventure:["Choose a permitted stairway with the group’s fitness and daylight in mind.","කණ්ඩායමේ ශාරීරික හැකියාව හා දිවා ආලෝකය අනුව අවසර ලත් පියගැට මඟක් තෝරන්න."],
  spiritual:["Take a quiet pause in a permitted space and leave room for worshippers.","අවසර ලත් තැනක නිහඬ විරාමයක් ගෙන වන්දනාකරුවන්ට ඉඩ දෙන්න."],
  education:["Compare a published inscription reading with observations of the site. Finish with the heritage quiz.","ප්‍රකාශිත සෙල්ලිපි කියවීමක් ස්ථානයේ නිරීක්ෂණ සමග සසඳන්න. උරුම ප්‍රශ්නාවලියෙන් අවසන් කරන්න."],
  photography:["Check photo permission and compose a few views of stone and forest from permitted paths.","ඡායාරූප අවසර විමසා අවසර ලත් මාර්ගවලින් ගල් හා වනාන්තර දසුන් සකසන්න."]
};
const TRIP_GROUPS = {
  solo:["Share your route and return plan with someone before starting.","ආරම්භයට පෙර ගමන් මඟ හා ආපසු සැලැස්ම කෙනෙකුට දන්වන්න."],
  couple:["Choose a shared pace and agree on when to turn back.","දෙදෙනාටම ගැළපෙන වේගය හා ආපසු හැරෙන වේලාව එකඟ වන්න."],
  family:["Use the shortest feasible route, with extra rest and water breaks.","වැඩි විවේක හා ජල විරාම සමඟ කෙටිම සුදුසු මඟ තෝරන්න."],
  student:["Arrange supervision and permission. Use observation sheets and a group recap.","අධීක්ෂණය හා අවසර සකසන්න. නිරීක්ෂණ පත්‍රිකා හා කණ්ඩායම් සමාලෝචනය භාවිතා කරන්න."],
  group:["Arrange a meeting point, confirm group access and follow any group-size guidance.","හමුවන තැනක් සකසා කණ්ඩායම් ප්‍රවේශය තහවුරු කර ප්‍රමාණ උපදෙස් පිළිපදින්න."]
};
function itinerary(plan) {
  const start=["Check access, permitted paths and daylight. Carry water and wear suitable shoes and clothing.","ප්‍රවේශය, අවසර ලත් මාර්ග හා දිවා ආලෝකය විමසන්න. ජලය හා සුදුසු සපත්තු සහ ඇඳුම් ගන්න."];
  const meal=["Add a locally prepared lunch and time to rest. Keep the afternoon flexible for conditions.","ප්‍රදේශීය දිවා ආහාරයක් හා විවේකයක් එක් කරන්න. තත්ත්වය අනුව දහවලෙන් පසු සැලැස්ම වෙනස් කරන්න."];
  const overnight=["Stay with a local accommodation provider, subject to availability.","පහසුකම් අනුව ප්‍රදේශීය නවාතැනක් තෝරන්න."];
  const group=TRIP_GROUPS[plan.traveller];
  const selected=plan.interests.map(key=>TRIP_STOPS[key]).filter(Boolean);
  const dayOne=[start,group,...selected.slice(0,plan.duration==="half"?2:4)];
  if (plan.duration!=="half") dayOne.push(meal);
  const sections=[[plan.duration==="two"?["Day 1 · Rajagala","දින 1 · රජගල"]:["Rajagala visit","රජගල ගමන"],dayOne]];
  if (plan.duration==="half" && selected.length>2) sections.push([["If you have time or want to visit virtually","කාලය තිබේ නම් හෝ අතථ්‍යව බැලීමට"],selected.slice(2)]);
  if (plan.duration==="day" && selected.length>4) sections.push([["Optional stops","විකල්ප නැවතුම්"],selected.slice(4)]);
  if (plan.duration==="two") {
    dayOne.push(overnight);
    const natureInterest=plan.interests.some(key=>["nature","adventure","photography"].includes(key));
    const next=natureInterest
      ? ["Consider Gal Oya. Confirm entry arrangements independently before travel.","ගල්ඔය සලකා බලන්න. ගමනට පෙර එහි ප්‍රවේශය වෙනම තහවුරු කරන්න."]
      : ["Consider Deegavapi or Buddhangala for Buddhist heritage. Follow each site’s guidance.","බෞද්ධ උරුමයට දීඝවාපිය හෝ බුද්ධංගල සලකා බලන්න. සෑම ස්ථානයකම උපදෙස් පිළිපදින්න."];
    sections.push([["Day 2 · Eastern Heritage & Nature Trail","දින 2 · නැගෙනහිර උරුම හා සොබා මඟ"],[...selected.slice(4),next]]);
  }
  return sections;
}
function itineraryText(plan) {
  return [t(C.name),t(SUGGESTION),t(DURATIONS[plan.duration])+" · "+t(TRAVELLERS[plan.traveller]),...itinerary(plan).flatMap(([name,stops])=>["",t(name),...stops.map((stop,i)=>`${i+1}. ${t(stop)}`)] )].join("\n");
}
function renderPlanResult(plan) {
  const id=[plan.duration,plan.traveller,...plan.interests].join("-");
  $("#plan-output").innerHTML=`<article class="panel stack" id="print-itinerary"><h3>${x(DURATIONS[plan.duration])} · ${x(TRAVELLERS[plan.traveller])}</h3>${para(SUGGESTION)}
    ${itinerary(plan).map(([name,stops])=>`<div><h4>${x(name)}</h4>${list(stops,true)}</div>`).join("")}
    ${actions(savedButton("plan",id,["Save itinerary","ගමන් සැලැස්ම සුරකින්න"]),btn(label("copy"),"id='copy-plan'","outline"),btn(label("print"),"data-print='print-itinerary'","outline"))}${localNotice("copy-plan-status")}</article>`;
  $("#copy-plan").addEventListener("click",()=>copyText(itineraryText(plan),$("#copy-plan-status")));
  $("#plan-output [data-save]").addEventListener("click",event=>{
    if (!updateSaved(event.currentTarget,plan)) $("#copy-plan-status").textContent=t(LABELS.storageError);
    renderSavedList();
  });
  paintSavedButtons();
}
function renderSavedList() {
  const root=$("#saved-list");
  if (!root) return;
  const rows=readStore("saved",[]);
  root.innerHTML=rows.length ? rows.map((item,index)=>{
    if(item.type==="experience"){
      const experience=EXPERIENCES.find(row=>row[0]===item.id);
      if (!experience) return "";
      return `<div class="stack"><h3>${x(experience[2])}</h3>${actions(href("experiences.html#choose",label("explore"),"btn outline"),btn(label("remove"),`data-remove="${index}"`,"outline"))}</div>`;
    }
    if(item.type==="package"){
      const pack=PACKAGES.find(p=>p.id===item.id);
      if (!pack) return "";
      return `<div class="stack"><h3>${x(pack.name)}</h3>${actions(href("packages.html#"+pack.id,x("View itinerary","ගමන් සැලැස්ම බලන්න"),"btn outline"),btn(label("remove"),`data-remove="${index}"`,"outline"))}</div>`;
    }
    if (!item.plan) return "";
    return `<div class="stack"><h3>${x(DURATIONS[item.plan.duration])} · ${x(TRAVELLERS[item.plan.traveller])}</h3>${actions(btn(x("View itinerary","ගමන් සැලැස්ම බලන්න"),`data-load-plan="${index}"`),btn(label("remove"),`data-remove="${index}"`,"outline"))}</div>`;
  }).join("") : para(["You have no saved items yet.","තවම සුරැකි දේ නැත."]);
  $$("[data-remove]",root).forEach(button=>button.addEventListener("click",()=>{
    if (!writeStore("saved",rows.filter((_,index)=>index!==Number(button.dataset.remove)))) {
      showStatus(t(LABELS.storageError));return;
    }
    renderSavedList();paintSavedButtons();
    ($("[data-remove]",root)||$("#saved h2")).focus();
  }));
  $$("[data-load-plan]",root).forEach(button=>button.addEventListener("click",()=>{
    const plan=rows[Number(button.dataset.loadPlan)].plan;
    const form=$("#planner-form");
    form.elements.duration.value=plan.duration;
    form.elements.traveller.value=plan.traveller;
    $$("[name=interest]",form).forEach(input=>{input.checked=plan.interests.includes(input.value);});
    renderPlanResult(plan);
    const target=$("#print-itinerary");target.tabIndex=-1;target.focus();
  }));
}
function initializePlanner() {
  const prep=$("#prep-checks");
  if (!prep) return;
  const previous=readStore("preparation",[]);
  $$("input",prep).forEach(input=>{input.checked=previous.includes(input.value);});
  prep.addEventListener("change",()=>{if(!writeStore("preparation",$$("input:checked",prep).map(input=>input.value)))showStatus(t(LABELS.storageError));});
  const form=$("#planner-form");
  form.addEventListener("submit",event=>{
    event.preventDefault();
    const data=new FormData(form);
    const interests=data.getAll("interest");
    if (!interests.length) {
      $("#planner-notice").textContent=t("Choose at least one interest.","අවම වශයෙන් එක් රුචියක් තෝරන්න.");
      $("[name=interest]",form).focus();
      return;
    }
    $("#planner-notice").textContent="";
    const plan={interests,duration:data.get("duration"),traveller:data.get("traveller")};
    renderPlanResult(plan);
    const target=$("#print-itinerary"); target.tabIndex=-1; target.focus();
  });
  $("#saved h2").tabIndex=-1;
  renderSavedList();
}
