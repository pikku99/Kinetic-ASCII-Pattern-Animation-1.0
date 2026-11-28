/* Render loop: timeline 15 detik, ASCII shader, lapisan teks melayang, HUD, start */
const LABS=[[0,'IN · 盛 — depth spin'],[4.6,'岡 — echo tunnel'],[8.4,'市 — glitch slice'],[12.4,'IDLE · 盛岡市 — sentuh kanvas'],[13.4,'OUT · dissolve']];
const lab=document.getElementById('lab'),tm=document.getElementById('tm'),bar=document.querySelector('#bar i');let lastL=-1;
let t0=0,clock=0,last=0;
function frame(now){
 const dtF=now-last;if(!paused)clock+=Math.min(dtF,250);last=now;A.slow=A.slow*.95+Math.min(dtF,200)*.05;if(A.slow>45&&!A.lite&&!A.noAuto&&now-t0>3000){A.lite=true;$('lt').checked=true}
 const t=(clock/1000)%D,w=TAU*t/D,boot=Math.min(seg(t,0,1),1-seg(t,14.2,15));
 hold+=(holdT-hold)*.08;place(t);fire(t);audioTick(t,boot,now);mx+=(tx-mx)*.12;my+=(ty-my)*.12;ptr+=(ptrT-ptr)*.1;if(!ptrT){tx+=(30-tx)*.02;ty+=(40-ty)*.02}
 o.globalAlpha=1;o.fillStyle='#000';o.fillRect(0,0,W,H);
 drawBG(t,w,boot);
 const GS=[0,1,2].map(i=>st(i,t)),PP=[0,1,2].map(i=>popOf(i,t));fxBase(t,w,boot,GS);
 GS.forEach((s,i)=>{if(!s)return;const b=s.slice();b[4]*=1-PP[i];G('盛岡市'[i],b);const g=s.slice();g[4]*=PP[i];Gs('盛岡市'[i],g)});
 const img=o.getImageData(0,0,W,H).data,ga=gAmp(t,now),fr=Math.floor(t*14),bt=(now-bT)/1000;
 const L=RAMP.map(()=>[]);
 for(let r=0;r<H;r++){
  const sh=hash(r,fr)>.72?Math.round(ga*Math.sin(r*1.7+fr*3.1)):0;
  for(let c=0;c<W;c++){
   const cc=(c+sh+W)%W;let v=img[(r*W+cc)*4]/255;
   v+=(.5+.5*Math.sin(c*.32+Math.sin(r*.21+w*2)*2+w*3))*.13*boot;
   const dx=c-mx,dy=(r-my)*.85,d=Math.sqrt(dx*dx+dy*dy);
   if(ptr>.01)v+=ptr*Math.max(0,1-d/9)*.38*(.6+.4*Math.sin(d*1.6-now/120));
   if(bt<1.2)v+=Math.max(0,1-Math.abs(d-bt*35)/2.5)*(1-bt/1.2)*.9;
   const lv=clamp(Math.floor(v*10.99),0,10);if(!lv)continue;
   let ch=RAMP[lv];if(lv>=10&&hash(c*3+fr,r)<.07)ch=KJ[Math.floor(hash(r,c+fr)*KJ.length)];
   L[lv].push(c*CX+CX/2,r*CY+CY/2+.5,ch)}}
 ctx.fillStyle='#040404';ctx.fillRect(0,0,CW,CH);
 ctx.font='bold 9px ui-monospace,Menlo,Consolas,monospace';ctx.textAlign='center';ctx.textBaseline='middle';
 for(let lv=1;lv<=10;lv++){ctx.fillStyle=LV[lv];const a=L[lv];for(let i=0;i<a.length;i+=3)ctx.fillText(a[i+2],a[i],a[i+1])}
 ctx.fillStyle='rgba(0,0,0,.2)';for(let y=0;y<CH;y+=3)ctx.fillRect(0,y,CW,1);
 const g=ctx.createRadialGradient(CW/2,CH/2,CH*.25,CW/2,CH/2,CH*.65);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.65)');
 ctx.fillStyle=g;ctx.fillRect(0,0,CW,CH);
 ctx.strokeStyle='#fff';ctx.lineWidth=3;ctx.strokeRect(1.5,1.5,CW-3,CH-3);
 ctx.strokeStyle='rgba(255,255,255,.35)';ctx.lineWidth=1;ctx.strokeRect(10.5,10.5,CW-21,CH-21);
 ctx.strokeStyle='#fff';ctx.lineWidth=2;
 for(const[a,b]of[[10.5,10.5],[CW-10.5,10.5],[10.5,CH-10.5],[CW-10.5,CH-10.5]]){const sx2=a<CW/2?1:-1,sy2=b<CH/2?1:-1;ctx.beginPath();ctx.moveTo(a+sx2*24,b);ctx.lineTo(a,b);ctx.lineTo(a,b+sy2*24);ctx.stroke()}
 const dts=Math.min(dtF,50)/1000;if(ptr>.3&&!A.lite&&!drag&&hash(fr,7)>.3&&EM.length<40)EM.push({x:mx,y:my,vx:(Math.random()-.5)*10,vy:-6-Math.random()*10,a:0});for(const e of EM){e.a+=dts;e.x+=e.vx*dts;e.y+=e.vy*dts}EM=EM.filter(e=>e.a<1.3);
 {const ob=o;o=o2;o.globalAlpha=1;o.fillStyle='#000';o.fillRect(0,0,W2,H2);o.save();o.translate(M,M);
  fxFloat(t,w,boot,GS,PP);GS.forEach((s,i)=>{if(s){const q=s.slice();q[2]*=lerp(.8,1.25,PP[i]);q[4]*=Math.min(1,PP[i]*1.6);G('盛岡市'[i],q)}});o.restore();o=ob;
  const d2=o2.getImageData(0,0,W2,H2).data,L2=RAMP.map(()=>[]);
  for(let r=0;r<H2;r++){const sh=hash(r,fr)>.72?Math.round(ga*Math.sin(r*1.7+fr*3.1)):0;
   for(let c=0;c<W2;c++){const v=d2[(r*W2+(c+sh+W2)%W2)*4]/255*1.15,lv=clamp(Math.floor(v*10.99),0,10);if(lv<2)continue;
    let ch=RAMP[lv];if(lv>=10&&hash(c*3+fr,r)<.07)ch=KJ[Math.floor(hash(r,c+fr)*KJ.length)];L2[lv].push(c*CX+CX/2,r*CY+CY/2+.5,ch)}}
  ctx2.clearRect(0,0,OW,OH);ctx2.font='bold 9px ui-monospace,Menlo,Consolas,monospace';ctx2.textAlign='center';ctx2.textBaseline='middle';
  if(!A.lite){ctx2.fillStyle='rgba(0,0,0,.4)';for(let lv=3;lv<=10;lv++){const a=L2[lv];for(let i=0;i<a.length;i+=3)ctx2.fillText(a[i+2],a[i]+1.5,a[i+1]+2.5)}}
  for(let lv=2;lv<=10;lv++){ctx2.fillStyle=`rgba(255,255,255,${(.3+.07*lv).toFixed(2)})`;const a=L2[lv];for(let i=0;i<a.length;i+=3)ctx2.fillText(a[i+2],a[i],a[i+1])}}
 let li=0;LABS.forEach((l,i)=>{if(t>=l[0])li=i});
 if(li!==lastL){lab.textContent=LABS[li][1];lastL=li}
 tm.textContent=t.toFixed(1)+' / 15s';bar.style.width=(t/D*100)+'%';
 requestAnimationFrame(frame)}
Promise.race([document.fonts.load('900 40px "Noto Serif JP"','盛岡市'),new Promise(r=>setTimeout(r,2500))]).catch(()=>{}).then(()=>{
 o.font='bold 5px "Noto Serif JP",serif';uw=o.measureText('盛岡市 ✠ 盛岡市 ✠ ').width;
 last=t0=performance.now();bindUI();setSound(true);requestAnimationFrame(frame)});
