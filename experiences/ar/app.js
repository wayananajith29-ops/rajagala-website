const records = [
  ['Mihindu Stupa','Mihindu_Stupa_Historical_HQ.glb',74,34],
  ['Ancient Pond','Rajagala_Ancient_Pond_Realistic.glb',78,45],
  ['Ancient Refectory','Rajagala_Ancient_Refectory_50cm_V2_Realistic.glb',50,46],
  ['Jantaghara','Rajagala_Jantaghara_V3_Historical.glb',65,47],
  ['Seetha Lena','Rajagala_Seetha_Lena_Realistic_AR.glb'],
  ['Stone Bowl Building','Rajagala_Stone_Bowl_Building_AR.glb',61,39],
  ['Rajagala Stupa','Rajagala_Stupa_AR.glb',26,47],
  ['Ancient Sundial','Rajagala_Sundial_Ancient_Clean.glb']
];
const $ = selector => document.querySelector(selector);
const dialog = $('dialog');
let generation = 0;
let current;
function clearViewer(){
  generation++;
  $('#stage').replaceChildren();
}
async function select(record){
  clearViewer();
  const ticket = generation;
  current = record;
  $('#launch').disabled = true;
  $('#qr').hidden = true;
  $('#share').hidden = !shareable;
  const [name,file] = record;
  $('#title').textContent = name;
  $('#status').textContent = 'Opening model…';
  $('#reset').hidden = $('#retry').hidden = true;
  $('progress').hidden = false;
  $('progress').value = 0;
  if(!dialog.open) dialog.showModal();
  function fail(){
    if(ticket !== generation) return;
    $('#status').textContent = 'Could not open this model. Check models/' + file + ' and try again.';
    $('progress').hidden = true;
    $('#retry').hidden = false;
    $('#launch').disabled = true;
  }
  try {
    await import('./assets/model-viewer.min.js');
    if(ticket !== generation) return;
    customElements.get('model-viewer').modelCacheSize = 0;
    const viewer = document.createElement('model-viewer');
    for(const attribute of ['ar','camera-controls']) viewer.setAttribute(attribute,'');
    viewer.setAttribute('ar-scale','auto');
    viewer.setAttribute('ar-modes','webxr scene-viewer quick-look');
    viewer.setAttribute('touch-action','pan-y');
    viewer.alt = name;
    const nativeSlot = document.createElement('span');
    nativeSlot.slot = 'ar-button';
    viewer.append(nativeSlot);
    $('#launch').onclick = async () => {
      if (!viewer.canActivateAR) {
        if (shareable) showQR();
        $('#status').textContent = shareable
          ? 'Open this landmark on an AR-capable phone in Safari or Chrome. Scan the QR below.'
          : 'Laptop preview: upload the site folder with your models to HTTPS hosting, then open that address on an AR-capable phone.';
        return;
      }
      try { await viewer.activateAR(); }
      catch { $('#status').textContent = 'AR could not start. Check camera permission and try again on a supported phone.'; }
    };
    viewer.addEventListener('progress',e=>{if(ticket===generation) $('progress').value=e.detail.totalProgress});
    viewer.addEventListener('error',fail);
    viewer.addEventListener('load',()=>{
      if(ticket!==generation) return;
      $('progress').hidden = true;
      $('#reset').hidden = false;
      $('#launch').disabled = false;
      $('#status').textContent = viewer.canActivateAR ? 'Drag to rotate. Choose View in AR, then pinch to resize on a surface.' : 'Drag to rotate. Scroll or pinch to zoom. For camera AR, open via HTTPS on a supported phone.';
    });
    viewer.addEventListener('ar-status',e=>{if(e.detail.status==='failed') $('#status').textContent='AR could not start. Check camera access and device support.'});
    $('#reset').onclick=()=>{viewer.cameraOrbit='auto auto auto'; viewer.cameraTarget='auto auto auto';viewer.fieldOfView='auto';viewer.jumpCameraToGoal()};
    $('#stage').append(viewer);
    viewer.src='models/'+encodeURIComponent(file);
  } catch { fail(); }
}
records.forEach((record,i)=>{
  const [name,,x,y]=record;
  const item=document.createElement('button');
  item.textContent=(i+1)+' · '+name;
  item.onclick=()=>select(record);
  $('#list').append(item);
  if(x===undefined) return;
  const pin=item.cloneNode();
  pin.className='pin';
  pin.textContent=i+1;
  pin.title=name;
  pin.setAttribute('aria-label',name);
  pin.style.left=x+'%';
  pin.style.top=y+'%';
  pin.onclick=item.onclick;
  $('#map').append(pin);
});
$('#retry').onclick=()=>select(current);
$('#close').onclick=()=>dialog.close();
dialog.addEventListener('close',clearViewer);

const shareable = location.protocol === 'https:' && !['localhost','127.0.0.1','[::1]'].includes(location.hostname);
function showQR(){
  const url = new URL(location.href);
  url.hash = 'model=' + (records.indexOf(current) + 1);
  const code = qrcode(0, 'M');
  code.addData(url.href);
  code.make();
  const img = new Image();
  img.src = code.createDataURL(6, 24);
  img.alt = 'Scan to open ' + current[0] + ' on your phone';
  $('#qr').replaceChildren(img, document.createTextNode(img.alt));
  $('#qr').hidden = false;
}
$('#share').onclick = showQR;
$('#startAR').onclick = () => {
  $('#pick').hidden = false;
  $('#landmarks').focus();
  $('#landmarks').scrollIntoView({block:'center'});
};
const match = /^#model=([1-8])$/.exec(location.hash);
if(match) select(records[Number(match[1]) - 1]);
