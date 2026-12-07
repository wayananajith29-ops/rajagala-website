const PREP = [
  ["map",["Getting there","එහි යන ආකාරය"],["Rajagala is near Rajagalatenna off the Ampara–Maha Oya road. Consider a private vehicle or local driver. If using public transport, confirm the route and arrange the last stretch and return in advance.","රජගල අම්පාර–මහඔය මාර්ගයේ රජගලතැන්න අසලයි. පෞද්ගලික වාහනයක් හෝ ප්‍රදේශීය රියැදුරෙකු සලකා බලන්න. පොදු ප්‍රවාහනයේදී මාර්ගය හා අවසන් කොටස සහ ආපසු ගමන කලින් තහවුරු කරන්න."]],
  ["mountain",["Prepare for the walk","පා ගමනට සූදානම් වන්න"],["Wear shoes with good grip. Carry water, sun protection, a charged phone and a compact first-aid kit. Plan around daylight, weather and the pace of the slowest person.","හොඳ ග්‍රහණයක් සහිත සපත්තු පළඳින්න. ජලය, හිරු ආරක්ෂාව, ආරෝපිත දුරකථනයක් හා ප්‍රථමාධාර කට්ටලයක් ගන්න. දිවා ආලෝකය, කාලගුණය හා කණ්ඩායමේ මන්දගාමී පුද්ගලයා අනුව සැලසුම් කරන්න."]],
  ["stupa",["Dress and behave respectfully","ගෞරවාන්විත ඇඳුම් හා හැසිරීම"],["Wear clothing that covers shoulders and knees at sacred spaces. Follow instructions on footwear, keep your voice low and give worshippers space.","පූජනීය ස්ථානවල උරහිස් හා දණහිස් ආවරණය වන ඇඳුම් අඳින්න. පාවහන් පිළිබඳ උපදෙස් පිළිපදිමින් නිහඬව වන්දනාකරුවන්ට ඉඩ දෙන්න."]],
  ["camera",["Photography","ඡායාරූපකරණය"],FAQ[3][1]],
  ["compass",["Safety and access","ආරක්ෂාව සහ ප්‍රවේශය"],["Expect steps and uneven ground on historic approaches. Confirm available facilities and accessibility. Stay on approved paths, follow instructions about wildlife and turn back if conditions change.","පුරාණ මාර්ගවල පියගැට හා අසම බිම අපේක්ෂා කරන්න. පහසුකම් හා ප්‍රවේශය තහවුරු කරන්න. අවසර ලත් මාර්ගවලම සිට වනජීවී උපදෙස් පිළිපදින්න. තත්ත්වය වෙනස් වුවහොත් ආපසු හැරෙන්න."]],
  ["check",STATUS.visit,["Opening hours, entrance and guide fees, access restrictions, current facilities and official phone details should be checked before departure.","පිටත්වීමට පෙර විවෘත වේලාවන්, ප්‍රවේශ හා මාර්ගෝපදේශ ගාස්තු, සීමා, පහසුකම් හා නිල දුරකථන විස්තර විමසන්න."]]
];
const PREP_CHECKS = [
  ["access",["Confirm access and current visitor arrangements","ප්‍රවේශය හා අමුත්තන්ගේ වත්මන් විධිවිධාන තහවුරු කළා"]],
  ["water",["Pack water, footwear and sun protection","ජලය, පාවහන් හා හිරු ආරක්ෂාව සූදානම්"]],
  ["transport",["Arrange transport and a return plan","ප්‍රවාහනය හා ආපසු ගමන සකසා ඇත"]],
  ["weather",["Check the weather and daylight","කාලගුණය හා දිවා ආලෝකය විමසුවා"]],
  ["respect",["Bring suitable clothing for sacred spaces","පූජනීය ස්ථාන සඳහා සුදුසු ඇඳුම් ගත්තා"]],
  ["waste",["Bring a bag to take waste home","අපද්‍රව්‍ය ආපසු ගෙන යාමට මල්ලක් ගත්තා"]]
];
const RESPONSIBLE = [
  ["columns",["Protect archaeological remains","පුරාවිද්‍යා නටබුන් සුරකින්න"],["Leave inscriptions, stonework and artifacts in place. Use photos or written notes where allowed. Never climb on monuments or make rubbings.","ලිපි, ගල් නිර්මාණ හා පුරාවස්තු එතැනම තබන්න. අවසර ඇති විට ඡායාරූප හෝ ලිඛිත සටහන් ගන්න. ස්මාරකවලට නොනගින්න, ලිපි පිටපත් කිරීමට අතුල්ලන්න එපා."]],
  ["tree",["Give the forest room","වනාන්තරයට ඉඩ දෙන්න"],["Stay on designated trails, leave plants and stones in place, and observe wildlife from a distance. Keep food secured and carry out your waste.","නියමිත මාර්ගවල රැඳී පැළ හා ගල් එතැනම තබන්න. වනජීවීන් දුරින් බලන්න. ආහාර සුරක්ෂිත කර අපද්‍රව්‍ය ගෙන යන්න."]],
  ["stupa",["Respect living traditions","ජීවමාන සම්ප්‍රදායන්ට ගරු කරන්න"],["Keep voices low, cover shoulders and knees at sacred areas and ask before photographing people or religious practice.","පූජනීය තැන්වල නිහඬව සිට උරහිස් හා දණහිස් ආවරණය කරන්න. පුද්ගලයන් හෝ ආගමික කටයුතු ඡායාරූපගත කිරීමට පෙර අවසර ගන්න."]],
  ["heart",["Keep visitor spending local","සංචාරක වියදම් ප්‍රදේශයේ රඳවන්න"],["Consider locally run food stalls, guides, shops, accommodation and drivers. Invite community representatives to decide how they want to participate and benefit.","ප්‍රදේශීය ආහාර අලෙවිකරුවන්, මාර්ගෝපදේශකයන්, වෙළෙඳසැල්, නවාතැන් හා රියැදුරන් සලකා බලන්න. සහභාගි වන හා ප්‍රතිලාභ ලබන ආකාරය තීරණය කිරීමට ප්‍රජා නියෝජිතයන් එක් කරගන්න."]],
  ["compass",["Design for lower impact","අඩු බලපෑමක් සඳහා සැලසුම්"],["The campaign proposes small groups, site-led access limits, guide training that creates local work, and monitoring of path wear and litter before promoting higher visitor numbers.","අමුත්තන් වැඩි කිරීමට පෙර කුඩා කණ්ඩායම්, ස්ථාන බලධාරීන් විසින් සීමා, ප්‍රදේශීය රැකියා ඇති කරන පුහුණුව හා මාර්ග හා අපද්‍රව්‍ය නිරීක්ෂණය යෝජනා කරයි."]],
  ["water",["Reduce waste before arrival","පැමිණීමට පෙර අපද්‍රව්‍ය අඩු කරන්න"],["Carry a refillable bottle with enough water, decline unnecessary packaging and take your rubbish to an appropriate disposal point.","ප්‍රමාණවත් ජලය සහිත නැවත පිරවිය හැකි බෝතලයක් ගන්න. අනවශ්‍ය ඇසුරුම් ප්‍රතික්ෂේප කර කසළ සුදුසු ස්ථානයකට ගෙන යන්න."]]
];
const PLEDGE = [
  ["paths",["I will stay on open paths and respect signs.","විවෘත මාර්ගවල රැඳී පුවරුවලට ගරු කරමි."]],
  ["stone",["I will leave monuments and artifacts untouched.","ස්මාරක හා පුරාවස්තු අත නොතබමි."]],
  ["carry",["I will carry out my waste and give wildlife space.","අපද්‍රව්‍ය ආපසු ගෙන යමි. වන සතුන්ට ඉඩ දෙමි."]],
  ["culture",["I will respect worshippers, customs and photo permissions.","වන්දනාකරුවන්ට, සිරිත්වලට හා ඡායාරූප අවසරවලට ගරු කරමි."]],
  ["local",["I will look for ways to support local businesses.","ප්‍රදේශීය ව්‍යාපාරවලට සහය වීමට ක්‍රම සොයමි."]]
];
