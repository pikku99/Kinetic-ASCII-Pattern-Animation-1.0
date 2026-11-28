/* Suara: sintesis Web Audio (tanpa file), jadwal event 15 detik, unlock gesture pertama */
/* sound: sintesis murni (tanpa file/unduhan), terjadwal di jam audio */
const A={c:null,on:false,lite:false,vol:.6,slow:16,noAuto:false,off:0},SC=[220,246.9,261.6,329.6,349.2];
function sInit(){if(A.c)return;const c=A.c=new(window.AudioContext||window.webkitAudioContext)();
 c.onstatechange=()=>$('snd').classList.toggle('wait',A.on&&c.state!=='running');A.o=c.createGain();A.o.gain.value=0;A.o.connect(c.destination);
 const d=c.createDelay(1),fb=c.createGain(),lp=c.createBiquadFilter(),wt=c.createGain();d.delayTime.value=.34;fb.gain.value=.36;lp.type='lowpass';lp.frequency.value=1600;wt.gain.value=.5;
 d.connect(lp);lp.connect(fb);fb.connect(d);lp.connect(wt);wt.connect(A.o);A.s=c.createGain();A.s.connect(d);
 A.n=c.createBuffer(1,c.sampleRate,c.sampleRate);const b=A.n.getChannelData(0);for(let i=0;i<b.length;i++)b[i]=Math.random()*2-1;
 A.dg=c.createGain();A.dg.gain.value=0;A.df=c.createBiquadFilter();A.df.type='lowpass';A.df.frequency.value=240;A.df.connect(A.dg);A.dg.connect(A.o);A.dg.connect(A.s);
 [[55,'sine'],[82.6,'triangle']].forEach(([f,ty])=>{const q=c.createOscillator();q.type=ty;q.frequency.value=f;q.connect(A.df);q.start()})}
function bus(e,sd){e.connect(A.o);if(sd){const x=A.c.createGain();x.gain.value=sd;e.connect(x);x.connect(A.s)}}
function tone(f,dur,ty,g,f2,atk,sd){const c=A.c,t=c.currentTime+A.off,o=c.createOscillator(),e=c.createGain();o.type=ty;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+dur);
 e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(g,t+atk);e.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(e);bus(e,sd);o.start(t);o.stop(t+dur+.05)}
function noise(dur,g,ty,f0,f1,q,sd){if(A.lite)return;const c=A.c,t=c.currentTime+A.off,s=c.createBufferSource(),f=c.createBiquadFilter(),e=c.createGain();s.buffer=A.n;s.loop=true;f.type=ty;f.Q.value=q;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+dur);
 e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(g,t+dur*.35);e.gain.linearRampToValueAtTime(0,t+dur);s.connect(f);f.connect(e);bus(e,sd);s.start(t);s.stop(t+dur+.05)}
function glitch(){if(A.lite)return;[0,.2,.35,.7,.85,1.3,1.6].forEach(d=>{A.off=d;noise(.05,.07,'highpass',3000,6000,1,0);tone(900+Math.random()*1400,.05,'square',.03,0,.002,0)});A.off=0}
const EV=[
[.4,()=>{tone(52,2,'sine',.5,30,.02,.2);noise(2.8,.07,'bandpass',200,2200,2,.5)}],
[3.2,()=>noise(1.4,.1,'bandpass',500,2400,3,.4)],
[3.25,()=>tone(180,.5,'sine',.15,520,.02,.3)],[6.45,()=>tone(200,.5,'sine',.15,600,.02,.3)],[10.25,()=>tone(220,.5,'sine',.15,660,.02,.3)],[13.35,()=>tone(520,.9,'sine',.12,120,.02,.4)],
[4.7,()=>tone(60,.4,'sine',.4,38,.005,.1)],
[4.8,()=>tone(SC[3]*4,1.4,'triangle',.1,0,.005,.7)],
[5.25,()=>tone(SC[2]*4,1.4,'triangle',.09,0,.005,.7)],
[5.75,()=>tone(SC[0]*4,1.8,'triangle',.08,0,.005,.7)],
[8.8,()=>{tone(330,.5,'sine',.25,100,.005,.2);glitch()}],
[11.4,()=>[SC[0],SC[2],SC[3]].forEach(f=>tone(f,3.2,'sine',.06,0,.9,.6))],
[13.4,()=>{noise(1.6,.1,'lowpass',3200,120,.7,.3);tone(440,1.6,'sine',.07,110,.05,.4)}]];
let pT=-1,lastA=0;
function fire(t){if(pT<0){pT=t;return}
 if(A.on&&A.c&&A.c.state==='running')for(const[e,fn]of EV){const lag=(t-e+D)%D,cr=pT<=t?(e>pT&&e<=t):(e>pT||e<=t);if(cr&&lag<.6)fn()}pT=t}
function audioTick(t,boot,now){if(!A.on||!A.c||now-lastA<100)return;lastA=now;const c=A.c.currentTime,idle=seg(t,12.4,13)*(1-seg(t,13.4,14));
 A.dg.gain.setTargetAtTime(boot*(.05+.04*seg(t,4.6,9)+.03*idle),c,.2);
 A.df.frequency.setTargetAtTime(200+260*Math.abs(yawP)+120*seg(t,8.4,12),c,.2)}
function sfxTap(c,r){if(!A.on||!A.c)return;tone(SC[Math.min(4,Math.floor(c/W*5))]*(r<H/2?4:2),1.2,'triangle',.14,0,.004,.6);noise(.08,.06,'highpass',4000,7000,1,0)}
function setSound(on){A.on=on;const b=$('snd');b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',on?'Matikan suara':'Nyalakan suara');
 if(on){sInit();if(!paused)A.c.resume().catch(()=>{});b.classList.toggle('wait',A.c.state!=='running');A.o.gain.setTargetAtTime(A.vol,A.c.currentTime,.1)}
 else if(A.c){A.o.gain.setTargetAtTime(0,A.c.currentTime,.05);setTimeout(()=>{if(!A.on)A.c.suspend()},300)}}
function unlock(e){if(!A.on||!A.c||paused||(e.target.closest&&e.target.closest('#snd')))return;
 if(A.c.state!=='running'){if(e.type==='pointerdown')A.unl=true;A.c.resume().catch(()=>{})}}
['pointerdown','pointerup','touchend','click','keydown'].forEach(n=>addEventListener(n,unlock,true));
function audioPause(){if(A.on&&A.c)paused?A.c.suspend():A.c.resume()}
document.addEventListener('visibilitychange',()=>{if(A.on&&A.c){document.hidden?A.c.suspend():(!paused&&A.c.resume())}});
