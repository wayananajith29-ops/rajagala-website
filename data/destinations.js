// Pins identify mapped places, not official entrances. Use null for an unverified pin.
const CLUSTER = ["Eastern Heritage & Nature Trail","නැගෙනහිර උරුම හා සොබා මඟ"];
const DESTINATIONS = [
  {id:"rajagala",name:["Rajagala","රජගල"],tags:["heritage","nature"],pin:[7.49034,81.61632],place:"Rajagala Archaeological Site, Rajagalathenna, Sri Lanka",source:"https://www.openstreetmap.org/node/7274264687",photo:"hero",description:["The anchor of the trail, an ancient forest monastery and archaeological reserve near Rajagalatenna.","රජගලතැන්න අසල පිහිටි පුරාණ වනාන්තර ආරාමය හා පුරාවිද්‍යා රක්ෂිතය මෙම ගමන් මඟේ මධ්‍යස්ථානයයි."]},
  {id:"gal-oya",name:["Gal Oya National Park","ගල්ඔය ජාතික වනෝද්‍යානය"],tags:["wildlife","nature"],pin:[7.16667,81.41667],place:"Gal Oya National Park, Inginiyagala, Sri Lanka",source:"https://mapcarta.com/14838070",photo:"gal-oya",description:["A protected landscape associated with Senanayake Samudraya. Confirm the visitor entrance and park arrangements separately.","සේනානායක සමුද්‍රය හා බැඳුණු ආරක්ෂිත භූ දර්ශනයකි. අමුත්තන්ගේ පිවිසුම හා වනෝද්‍යාන විධිවිධාන වෙනම තහවුරු කරන්න."]},
  {id:"deegavapi",name:["Deegavapi","දීඝවාපිය"],tags:["heritage","religious"],pin:[7.28487,81.78574],place:"Deeghavapi Rajamaha Viharaya, Sri Lanka",source:"https://www.openstreetmap.org/way/324914738",photo:"deegavapi",description:["A Buddhist pilgrimage and archaeological site centred on its stupa and living temple.","ස්තූපය හා වර්තමාන විහාරය කේන්ද්‍ර කරගත් බෞද්ධ වන්දනා සහ පුරාවිද්‍යා ස්ථානයකි."]},
  {id:"buddhangala",name:["Buddhangala Monastery","බුද්ධංගල ආරණ්‍යය"],tags:["religious","nature"],pin:[7.33188,81.7039],place:"Buddhangala Raja Maha Viharaya, Ampara, Sri Lanka",source:"https://www.openstreetmap.org/way/492601399",photo:"buddhangala",description:["A forest monastery near Ampara. Observe local etiquette and give space to religious practice.","අම්පාර අසල ආරණ්‍ය සේනාසනයකි. ස්ථාන සිරිත් පිළිපදිමින් ආගමික කටයුතුවලට ඉඩ දෙන්න."]},
  {id:"maha-oya",name:["Maha Oya Hot Springs","මහඔය උණුදිය උල්පත්"],tags:["nature","leisure"],pin:[7.552172,81.353044],place:"Maha Oya Hot Water Springs, Sri Lanka",source:"https://dl.lib.uom.lk/server/api/core/bitstreams/f85685c6-470c-4563-94a2-49afb25b841f/content",photo:"maha-oya",description:["A geothermal stop near Maha Oya. Check access and on-site guidance before including it in a trip.","මහඔය අසල භූතාප ස්ථානයකි. ගමනට එක් කිරීමට පෙර ප්‍රවේශය හා ස්ථාන උපදෙස් විමසන්න."]}
];
const EXTERNAL_PHOTOS = {
  "gal-oya":["Senanayake_Samudra.jpg","G.Kiruthikan",["Senanayake Samudraya and the Gal Oya landscape","සේනානායක සමුද්‍රය හා ගල්ඔය භූ දර්ශනය"]],
  "deegavapi":["Deegawapiya.jpg","Limiotp1",["The stupa at Deegavapi","දීඝවාපි ස්තූපය"]],
  "buddhangala":["Buddhangala_Raja_Maha_Viharaya_1.jpg","L Manju",["Buddhangala Raja Maha Viharaya","බුද්ධංගල රජමහා විහාරය"]],
  "maha-oya":["Maha_oya_Hot_water_springs.jpg","L Manju",["Maha Oya hot spring site","මහඔය උණුදිය උල්පත් භූමිය"]]
};
for (const [id,[file,author,title]] of Object.entries(EXTERNAL_PHOTOS)) {
  PHOTOS[id] = {path:"assets/images/"+id+".webp",mobile:"assets/images/"+id+"-mobile.webp",width:id==="deegavapi"?1560:1800,title,alt:title,author,source:"https://commons.wikimedia.org/wiki/File:"+file,license:"CC BY-SA 4.0",licenseUrl:LICENSE_CC,modified:true};
}
const DEST_TAGS = {...INTERESTS,wildlife:["Wildlife","වනජීවී"],religious:["Religious tourism","ආගමික සංචාර"],leisure:["Leisure","විවේකය"]};
const CLUSTER_ROUTES = [
  [["Two landscapes, two days","භූ දර්ශන දෙකක්, දින දෙකක්"],["Day one: Rajagala and a meal near your overnight base. Day two: Gal Oya, with park access arranged independently.","පළමු දිනය: රජගල සහ නවාතැන අසල ආහාර වේලක්. දෙවැනි දිනය: ප්‍රවේශය වෙනම සකසා ගල්ඔය බලන්න."]],
  [["Buddhist heritage route","බෞද්ධ උරුම මඟ"],["Pair Rajagala with Deegavapi or Buddhangala. Allow time for worshippers and a locally prepared meal.","රජගල සමග දීඝවාපිය හෝ බුද්ධංගල එක් කරන්න. වන්දනාකරුවන්ට ඉඩ දී ප්‍රදේශීය ආහාර වේලකට කාලය වෙන් කරන්න."]],
  [["A geology and archaeology pairing","භූ විද්‍යාව හා පුරාවිද්‍යාව"],["Explore Rajagala’s rock shelters and consider Maha Oya as a separate stop, subject to access.","රජගල ගල් ලෙන් බලා, ප්‍රවේශය අනුව මහඔය වෙනම නැවතුමක් ලෙස සලකා බලන්න."]]
];
