# V4 pricing configuration

Prices in `data/smart-tour.js` are editable proposal values from the project planning conversation, not current confirmed commercial quotes.

| Package | Base LKR/person | Cost assumption LKR/person | Typical group |
|---|---:|---:|---|
| Discover Rajagala | 3,400 | 2,800 | 8–12 |
| Eastern Heritage Trail | 18,250 | 14,250 | 8–10 |
| Young Archaeologist | 1,800 | 1,500 | 15–20 |
| Journey to Serenity | 1,900 | 1,550 | 8–10 |
| Interactive Heritage Tour | 3,900 | 3,300 | 8–12 |

The old Eastern total of 24,500 included 6,250 transport; V4 removes that embedded transport amount. No package base includes operator transport. Transport = max(configured minimum hire, road km × vehicle rate) + confirmed additional vehicle charges. Own transport removes operator transport charges. Final estimate = base × group + transport + additional services and confirmed charges − discount. Default per-km estimates are 130/150/180/200/260 for car/mini van/KDH/mini bus/bus respectively. Minimum hire is unconfigured (0) until a supplier quote is available. Unknown entry, park, safari and additional charges are excluded unless manually entered. Groups outside typical size are warned rather than given a guaranteed rate. Max group is 40 in this prototype.

**Marketing Strategy → Smart Tourism Settings** supports local editing, export/import of JSON, and reset. To publish rates for everyone, modify defaults in `data/smart-tour.js`, verify calculations, and redeploy. Do not treat the local editor as secure server administration. Optional enquiry email, WhatsApp and form must be supplied by the owner. A local draft is provided otherwise.

Road lookup uses Nominatim on explicit request (or a selected map point) and OSRM. Public services have usage limits and may be unavailable. No auto-complete requests. For heavy traffic, configure compliant production services. Manual mode requires real measured road distance, not an invented distance. Extra detour km must include all additional travel. The route pins are approximate, not confirmed site entrances.
