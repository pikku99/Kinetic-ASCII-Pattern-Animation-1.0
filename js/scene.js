/* Adegan: latar terowongan gotik, rose window, debu, marquee, state glyph 盛岡市, glitch */
/* background: gothic arch tunnel, rose window, dust, marquee */
function arch(cx,b,w,h){const ys=b-h*.55,ya=b-h;o.beginPath();o.moveTo(cx-w,b);o.lineTo(cx-w,ys);o.quadraticCurveTo(cx-w,ya+h*.12,cx,ya);o.quadraticCurveTo(cx+w,ya+h*.12,cx+w,ys);o.lineTo(cx+w,b);o.stroke()}
let uw=40;
function drawBG(t,w,boot){
 const sx=(mx-30)+yawP*18;o.strokeStyle='#fff';o.fillStyle='#fff';o.lineCap='round';
 o.globalAlpha=boot*.16;o.lineWidth=.5;
 for(let i=-5;i<=5;i++){o.beginPath();o.moveTo(30+sx*-.05,47);o.lineTo(30+i*18,H);o.stroke()}
 const N=6,ph=t/D*N;
 for(let k=0;k<N;k++){const z=((k+ph)%N)/N,s=.1+z*z*2.4,a=(z<.15?z/.15:1)*(z>.78?(1-z)/.22:1)*.65;
  o.globalAlpha=boot*a;o.lineWidth=.5+s*.9;
  const cx=30-sx*(.04+s*.05),b=47+30*s;arch(cx,b,20*s,58*s);o.globalAlpha=boot*a*.6;arch(cx,b,14*s,46*s)}
 o.globalAlpha=boot*.4;o.lineWidth=.45;const rx=30-sx*.03,ry=22;
 o.beginPath();o.arc(rx,ry,10,0,TAU);o.stroke();o.beginPath();o.arc(rx,ry,3.4,0,TAU);o.stroke();
 for(let i=0;i<8;i++){const g=w+i*TAU/8;o.beginPath();o.arc(rx+Math.cos(g)*6.7,ry+Math.sin(g)*6.7,3.3,0,TAU);o.stroke()}
 o.globalAlpha=boot*.85;
 for(let i=0;i<34;i++){const sp=1+i%3,y=(hash(i,1)*H+t/D*H*sp)%H,x=hash(i,2)*W+Math.sin(w*(1+i%2)+i)*2;o.fillRect(x,y,1,1)}
 o.globalAlpha=boot*.55;o.font='bold 5px "Noto Serif JP",serif';o.textBaseline='middle';o.textAlign='left';
 const u='盛岡市 ✠ 盛岡市 ✠ ',sh=(t/D*3*uw)%uw;
 for(let i=-1;i<3;i++){o.fillText(u,i*uw-sh,3.5);o.fillText(u,i*uw+sh-uw,76.5)}
 o.globalAlpha=1}

/* glyph states */
const SL=[14,40,66],HY=44,HS=44;
function st(i,t){
 const idle=seg(t,12.4,13)*(1-seg(t,13.4,14)),outp=ease(seg(t,13.4,14.8));
 let x=30,y,sz,ry=0,a=1,ext=3,ec=0;
 if(i==0){if(t<.4)return null;const p=out(seg(t,.4,3.2)),mv=ease(seg(t,4.6,5.6));
  sz=lerp(lerp(6,HS,p),24,mv);y=lerp(HY,SL[0],mv);ry=(1-p)*-4.7+ease(seg(t,3.2,4.6))*TAU;a=p;ext=lerp(9,3,mv);ec=p*(1-mv)*3}
 else if(i==1){if(t<4.8)return null;const p=out(seg(t,4.8,6.4)),mv=ease(seg(t,8.4,9.4));
  x=30+(1-p)*40*(1-mv);sz=lerp(lerp(10,HS,p),24,mv);y=lerp(HY,SL[1],mv);
  ry=(1-p)*TAU+Math.sin((t-6.4)*2.2)*.5*(1-mv)*seg(t,6.4,7);a=p;ext=lerp(7,3,mv);ec=p*(1-mv)*5}
 else{if(t<8.8)return null;const p=out(seg(t,8.8,10.2)),mv=ease(seg(t,11.4,12.4));
  sz=lerp(HS*(.8+.2*p),24,mv);y=lerp(lerp(-12,HY,p),SL[2],mv);ry=(1-p)*Math.PI*.9;a=p;ext=lerp(10,3,mv);ec=p*(1-mv)*2}
 y+=Math.sin(t*2.1+i*1.7)*1.3*idle+(i-1)*outp*10;
 ry+=Math.sin(t*1.5+i)*.5*idle+(mx-30)/30*.25*idle+outp*Math.PI;
 x+=(mx-30)*.03*(i+1);sz*=1-outp*.7;a*=1-outp;
 return[x,y,sz,ry,a,ext,ec]}
function G(ch,s){if(!s)return;let[x,y,sz,ry,a,ext,ec]=s;if(a<.02||sz<1)return;
 let c=Math.cos(ry);if(Math.abs(c)<.06)c=c<0?-.06:.06;const sn=Math.sin(ry);
 o.save();o.translate(x,y);o.scale(c,1);
 o.font=`900 ${sz}px "Noto Serif JP","Yu Mincho","Hiragino Mincho ProN",serif`;o.textAlign='center';o.textBaseline='middle';
 o.strokeStyle='#fff';o.fillStyle='#fff';o.lineWidth=.6;
 for(let k=Math.ceil(ec);k>=1;k--){o.globalAlpha=a*.55/k*Math.min(1,ec-k+1);o.save();o.scale(1+k*.16,1+k*.16);o.strokeText(ch,0,0);o.restore()}
 for(let i=Math.round(ext);i>=1;i--){o.globalAlpha=a*.2;o.fillText(ch,(sn*.9+.5)*i*.45/c,i*.2)}
 o.globalAlpha=a;o.strokeStyle='#000';o.lineWidth=2.5;o.strokeText(ch,0,0);o.fillText(ch,0,0);
 o.restore();o.globalAlpha=1}
function Gs(ch,s){const[x,y,sz,ry,a]=s;if(a<.02||sz<1)return;let c=Math.cos(ry);if(Math.abs(c)<.06)c=c<0?-.06:.06;
 o.save();o.translate(x+3-yawP*5,y+5);o.scale(c,1);o.font=`900 ${sz}px "Noto Serif JP","Yu Mincho","Hiragino Mincho ProN",serif`;o.textAlign='center';o.textBaseline='middle';
 o.globalAlpha=a*.8;o.fillStyle='#000';o.strokeStyle='#000';o.lineWidth=5;o.strokeText(ch,0,0);o.fillText(ch,0,0);o.restore();o.globalAlpha=1}
function gAmp(t,now){let g=0;if(t>8.8&&t<10.8)g=2.5*(.5+.5*Math.sin(t*23));if(t>13.7&&t<14.6)g=1.8*(.5+.5*Math.sin(t*19));if(t>4.7&&t<5)g=1.5;return g+Math.max(0,1-(now-bT)/600)*3}
