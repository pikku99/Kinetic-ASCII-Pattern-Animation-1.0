/* Inti: konstanta, homografi, transformasi 3D kanvas (place), fit layar, helper matematika */
const W=60,H=80,CW=360,CH=560,CX=CW/W,CY=CH/H,D=15,TAU=Math.PI*2;
const Q=[[331,511],[609,486],[598,920],[323,903]];
const cv=document.getElementById('cv'),ctx=cv.getContext('2d');
const off=document.createElement('canvas');off.width=W;off.height=H;
let o=off.getContext('2d',{willReadFrequently:true});
const M=10,W2=W+2*M,H2=H+2*M,OW=W2*CX,OH=H2*CY,off2=document.createElement('canvas');off2.width=W2;off2.height=H2;
const o2=off2.getContext('2d',{willReadFrequently:true}),fx=document.getElementById('fx'),ctx2=fx.getContext('2d');
const fitEl=document.getElementById('fit');
function hom(s,d){const A=[],b=[];for(let i=0;i<4;i++){const[x,y]=s[i],[X,Y]=d[i];A.push([x,y,1,0,0,0,-X*x,-X*y]);b.push(X);A.push([0,0,0,x,y,1,-Y*x,-Y*y]);b.push(Y)}
for(let i=0;i<8;i++){let m=i;for(let r=i+1;r<8;r++)if(Math.abs(A[r][i])>Math.abs(A[m][i]))m=r;[A[i],A[m]]=[A[m],A[i]];[b[i],b[m]]=[b[m],b[i]];for(let r=i+1;r<8;r++){const f=A[r][i]/A[i][i];for(let c=i;c<8;c++)A[r][c]-=f*A[i][c];b[r]-=f*b[i]}}
const h=Array(8);for(let i=7;i>=0;i--){let s2=b[i];for(let c=i+1;c<8;c++)s2-=A[i][c]*h[c];h[i]=s2/A[i][i]}return h}
const RECT=[[0,0],[CW,0],[CW,CH],[0,CH]];
const Hf=hom(RECT,Q);let Hi=hom(Q,RECT);
const rot={x:0,y:0,z:0},tgt={x:0,y:0,z:0},RD=Math.PI/180,FL=900;let auto=false,paused=false,yawP=0,hold=0,holdT=0;
function place(t){
 const w=TAU*t/D,ax=auto?Math.sin(w*2)*9:0,ay=auto?Math.sin(w)*34:0;
 for(const k in rot)rot[k]+=(tgt[k]-rot[k])*.14;
 const rx=(rot.x+ax)*RD,ry=(rot.y+ay)*RD,rz=rot.z*RD,cx=CW/2,cy=CH/2;yawP=Math.sin(ry);
 const cr=Math.cos(rz),sr=Math.sin(rz),cw=Math.cos(ry),sw=Math.sin(ry),cp=Math.cos(rx),sp=Math.sin(rx);
 const P=(u,v,z0)=>{const x=u-cx,y=v-cy,x1=x*cr-y*sr,y1=x*sr+y*cr,x2=x1*cw-z0*sw,z1=x1*sw+z0*cw,y2=y1*cp-z1*sp,z2=y1*sp+z1*cp,s=FL/(FL+z2);return app(Hf,cx+x2*s,cy+y2*s)};
 const mat=(src,q)=>{const h=hom(src,q);return `matrix3d(${h[0]},${h[3]},0,${h[6]},${h[1]},${h[4]},0,${h[7]},0,0,1,0,${h[2]},${h[5]},0,1)`};
 const q=RECT.map(([u,v])=>P(u,v,0));Hi=hom(q,RECT);cv.style.transform=mat(RECT,q);
 /* lapisan teks melayang: terangkat ke arah kamera (parallax 3D + pointer + mengambang) */
 const lift=150+25*Math.sin(w*2),du=(mx-30)*1.6,dv=(my-40)*1.6+Math.sin(w*2+1)*4,MX=M*CX,MY=M*CY;
 const q2=[[-MX,-MY],[CW+MX,-MY],[CW+MX,CH+MY],[-MX,CH+MY]].map(([u,v])=>P(u+du,v+dv,-lift));
 fx.style.transform=mat([[0,0],[OW,0],[OW,OH],[0,OH]],q2)}
const app=(h,x,y)=>{const w=h[6]*x+h[7]*y+1;return[(h[0]*x+h[1]*y+h[2])/w,(h[3]*x+h[4]*y+h[5])/w]};
function fit(){const st=document.getElementById('stage'),s=Math.min(st.clientWidth/720,st.clientHeight/960);fitEl.style.transform=`translate(-50%,-50%) scale(${s})`}
addEventListener('resize',fit);fit();

const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,t)=>a+(b-a)*t;
const seg=(t,a,b)=>clamp((t-a)/(b-a)),ease=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,out=x=>1-Math.pow(1-x,3);
const hash=(a,b)=>{const x=Math.sin(a*127.1+b*311.7)*43758.5453;return x-Math.floor(x)};
const RAMP=[' ','.',"'",':','-','+','=','x','#','%','@'],KJ='盛岡市†✠';
const LV=RAMP.map((_,i)=>`rgba(255,255,255,${(.14+.086*i).toFixed(2)})`);
                                      
