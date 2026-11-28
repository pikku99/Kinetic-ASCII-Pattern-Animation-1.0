/* Input: pointer, drag rotasi 3D, tombol/slider kontrol (bindUI), toggle teks masuk/keluar */
/* pointer + 3D drag */
const $=id=>document.getElementById(id),panel=$('panel'),dot=$('dot'),stage=$('stage');
let tx=30,ty=40,mx=30,my=40,ptr=0,ptrT=0,bT=-1e5,drag=null;
function toCell(e){const r=fitEl.getBoundingClientRect();const p=app(Hi,(e.clientX-r.left)/r.width*720,(e.clientY-r.top)/r.height*960);return[p[0]/CX,p[1]/CY]}
const inside=(c,r,m=0)=>c>-m&&c<W+m&&r>-m&&r<H+m;
function syncSl(){$('sx').value=tgt.x;$('sy').value=tgt.y;$('sz').value=tgt.z}
stage.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,rx:tgt.x,ry:tgt.y,moved:false,cell:toCell(e)};cv.style.cursor='grabbing'});
addEventListener('pointermove',e=>{
 if(drag){const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(!drag.moved&&Math.hypot(dx,dy)>6)drag.moved=true;
  if(drag.moved){tgt.y=clamp(drag.ry+dx*.35,-75,75);tgt.x=clamp(drag.rx+dy*.3,-60,60);syncSl();ptrT=0;return}}
 const[c,r]=toCell(e);if(inside(c,r,6)){tx=c;ty=r;ptrT=1}else ptrT=0});
addEventListener('pointerup',e=>{cv.style.cursor='grab';if(drag&&!drag.moved){const[c,r]=drag.cell;if(inside(c,r)){tx=c;ty=r;ptrT=1;bT=performance.now();if(!A.unl){sfxTap(c,r);toggleIn()}}}A.unl=false;drag=null;if(e.pointerType!=='mouse')ptrT=0});
function toggleIn(){holdT=1-holdT;$('io').textContent=holdT?'Teks keluar':'Teks masuk';if(A.on&&A.c)tone(holdT?520:180,.5,'sine',.12,holdT?150:520,.01,.3)}
function bindUI(){
 dot.onclick=()=>{const s=panel.hidden;panel.hidden=!s;dot.setAttribute('aria-expanded',s);dot.setAttribute('aria-label',s?'Tutup kontrol':'Buka kontrol')};
 [['sx','x'],['sy','y'],['sz','z']].forEach(([id,k])=>$(id).oninput=e=>tgt[k]=+e.target.value);
 $('pp').onclick=e=>{paused=!paused;e.target.textContent=paused?'Putar':'Jeda';audioPause()};
 $('rs').onclick=()=>{tgt.x=tgt.y=tgt.z=0;syncSl()};
 $('au').onchange=e=>auto=e.target.checked;
 $('snd').onclick=()=>{if(A.on&&A.c&&A.c.state!=='running'){A.c.resume().catch(()=>{});return}setSound(!A.on)};$('io').onclick=toggleIn;
 $('vo').oninput=e=>{A.vol=+e.target.value;if(A.on)A.o.gain.setTargetAtTime(A.vol,A.c.currentTime,.05)};
 $('lt').onchange=e=>{A.lite=e.target.checked;A.noAuto=true}}
