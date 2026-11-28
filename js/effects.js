/* Efek: pop in/out teks, cincin portal, partikel, burung, bara pointer, kanji rain, berkas cahaya */
let EM=[];
const PE=[[3.2,0,1],[6.4,1,1],[10.2,2,1],[13.3,0,-1],[13.45,1,-1],[13.6,2,-1]];
function popOf(i,t){const p=[ease(seg(t,3.2,4.2)),ease(seg(t,6.4,7.4)),ease(seg(t,10.2,11.2))][i],idle=seg(t,12.4,13)*(1-seg(t,13.4,14));
 return p*(1-ease(seg(t,13.3+i*.15,14.3+i*.15)))*(1-.22*idle*(.5+.5*Math.sin(t*4+i*2)))*(1-hold)}
function ring(x,y,r,a){if(a<=0)return;o.globalAlpha=a;o.strokeStyle='#fff';o.lineWidth=1;o.beginPath();o.arc(x,y,r,0,TAU);o.stroke();o.globalAlpha=1}
function fxBase(t,w,boot,GS){o.fillStyle='#fff';
 for(let b=0;b<3;b++){const sw=Math.sin(w+b*2.1);o.globalAlpha=.07*boot;o.beginPath();o.moveTo(27+b*3+sw*4,22);o.lineTo(33+b*3+sw*4,22);o.lineTo(33+(b-1)*26+sw*10,H);o.lineTo(21+(b-1)*26+sw*10,H);o.fill()}
 o.font='5px "Noto Serif JP",serif';o.textAlign='center';o.textBaseline='middle';
 for(let i=0;i<6;i++){const x=[3.5,9,15,45,51,56.5][i],y0=hash(i,9)*H+t/D*H*(1+i%2);for(let k=0;k<5;k++){o.globalAlpha=(1-k/5)*.4*boot;o.fillText('盛岡市'[(k+i)%3],x,((y0-k*5)%H+H)%H)}}
 for(const[e,i,dir]of PE){const age=t-e;if(age>0&&age<1.2&&GS[i]){const f=age/1.2,r=dir>0?f*30:(1-f)*30;ring(GS[i][0],GS[i][1],r,1-f);ring(GS[i][0],GS[i][1],r*.6,(1-f)*.6)}}
 o.globalAlpha=1}
function fxFloat(t,w,boot,GS,PP){o.fillStyle='#fff';o.strokeStyle='#fff';const lite=A.lite,mp=Math.max(...PP)*boot,nm=lite?12:28;o.globalAlpha=.75*boot;
 for(let i=0;i<nm;i++){const y=((hash(i,4)*H2-t/D*H2*(1+i%3))%H2+H2)%H2-M,x=hash(i,3)*W2-M+Math.sin(w*(1+i%2)+i)*3;o.fillRect(x,y,1,1)}
 if(mp>.02){o.globalAlpha=.5*mp;o.lineWidth=.6;o.beginPath();o.ellipse(30,40,34,9,.35,0,TAU);o.stroke();
  o.font='6px "Noto Serif JP",serif';o.textAlign='center';o.textBaseline='middle';o.globalAlpha=.9*mp;
  for(let k=0;k<3;k++){const a=w*2+k*TAU/3,ex=34*Math.cos(a),ey=9*Math.sin(a);o.fillText('†✠†'[k],30+ex*Math.cos(.35)-ey*Math.sin(.35),40+ex*Math.sin(.35)+ey*Math.cos(.35))}}
 if(!lite){o.globalAlpha=.9*boot;o.lineWidth=1;for(let i=0;i<4;i++){const x=((i*.27+t/D*(1+i%2))%1)*(W2+30)-M-15,y=-M+8+i*9+Math.sin(w*2+i)*3,f=Math.sin(t*9+i)*3;o.beginPath();o.moveTo(x-4,y+f);o.lineTo(x,y);o.lineTo(x+4,y+f);o.stroke()}}
 for(const[e,i,dir]of PE){const age=t-e;if(age>0&&age<1.6&&GS[i]){const f=age/1.6,n=lite?6:14,d=dir>0?f:1-f;o.globalAlpha=(1-f)*boot;for(let k=0;k<n;k++){const an=hash(k,i)*TAU,sp=14+hash(k,i+5)*22;o.fillRect(GS[i][0]+Math.cos(an)*sp*d*1.2,GS[i][1]+Math.sin(an)*sp*d*1.2-f*f*8,1.4,1.4)}}}
 o.fillStyle='#fff';for(const e of EM){o.globalAlpha=Math.max(0,1-e.a/1.3);o.fillRect(e.x,e.y,1.5,1.5)}o.globalAlpha=1}
