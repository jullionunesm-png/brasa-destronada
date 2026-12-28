/* Groundless King: o dragão solar. Corpo inteiro em volume (cabeça, pescoço, tronco, quatro patas, asas com dedos e pele, cauda),
   em 8 direções e 8 momentos do bater de asas. O corpo gira o que falta entre uma direção e outra. Também dá a cabeça do Sopro do dragão. */
const DRA_K=.98, DRA_P=.82, DRA_N=8;
const DRA_M=()=>({e:mt('#8f2417','escama',{r:.34,m:.35}),d:mt('#4a120f','escama',{r:.42,m:.2}),v:mt('#f2a83c','escama',{r:.4,e:.28}),ch:LI('#e9cf98',.28),os:LI('#7c2a18',.4),pe:mt('#8a1f12','asa',{e:.42,c2:'#ff9a24'}),pe2:mt('#7a1a10','asa',{e:.4,c2:'#f07c1a'}),un:LI('#2a1a14',.3),ol:LZ('#ffe66a',1),fo:LZ('#ff9a2a',1),bo:LZ('#c2300e',.8)});
/* cabeça: focinho comprido, mandíbula, chifres varridos para trás, crista e olhos acesos. b: boca de 0 a 1 */
function cabecaD(M,b){
 eli([0,.05,0],[.3,.27,.4],M.e);cap([0,.06,.2],[0,-.02,.98],.24,.14,M.e,{k:.1});eli([0,.1,.98],[.13,.08,.12],M.e,{k:.06});eli([0,-.04,.55],[.2,.06,.44],M.bo);
 for(const s of[-1,1]){cap([s*.13,.25,-.12],[s*.2,.2,.42],.095,.05,M.d,{k:.05});eli([s*.215,.12,.27],[.06,.065,.1],M.ol);eli([s*.06,.18,1.02],[.03,.025,.04],M.un);
  curva([[s*.17,.26,-.18],[s*.32,.5,-.55],[s*.42,.6,-1.05],[s*.36,.86,-1.5]],.115,.012,M.ch,{n:8});curva([[s*.25,.06,-.2],[s*.5,.1,-.5],[s*.6,.24,-.88]],.075,.008,M.ch,{n:5});curva([[s*.24,-.1,-.05],[s*.42,-.18,-.3],[s*.5,-.16,-.58]],.05,.006,M.ch);
  for(let i=0;i<4;i++)cone([s*(.165-i*.02),-.12,.42+i*.17],.085-(i%2)*.025,.004,.03,.003,M.ch,{rot:[3.05,0,0]});cone([s*.05,.3,.62],.09,.05,.006,.004,M.ch,{rot:[-.7,0,0]})}
 osso([0,-.12,.02],[.1+b*.55,0,0],()=>{cap([0,-.05,.05],[0,-.06,.86],.19,.09,M.e,{k:.05});cap([0,.02,.2],[0,.03,.7],.1,.05,M.fo,{f:.6});for(const s of[-1,1]){for(let i=0;i<3;i++)cone([s*(.14-i*.02),.07,.36+i*.18],.07,.026,.004,.003,M.ch);curva([[s*.1,-.12,.3],[s*.15,-.3,.05]],.04,.005,M.ch)}})}
/* asa: ombro, cotovelo, pulso e quatro dedos; a pele fica esticada entre eles. t: momento da batida, de 0 a 1 */
function asaD(M,s,t){const w=t*TAU,A=.2+.6*Math.cos(w),B=.12+.68*Math.cos(w-.55),D=-.05+.72*Math.cos(w-1.1),fe=Math.max(0,-Math.sin(w-.4))*.5,v=(a,b,l)=>[s*Math.cos(b)*Math.cos(a)*l,Math.cos(b)*Math.sin(a)*l,-Math.sin(b)*l],so=(p,q)=>p.map((x,i)=>x+q[i]);
 const O=[s*.42,.52,.62],E=so(O,v(A,.32-fe*.2,1.25)),P=so(E,v(B,-.42-fe*.25,1.45)),L=[3.1,3,2.6,2.05],F=[.02,.5,.96,1.42].map((f,i)=>so(P,v(D-.05*i,f+fe*.3,L[i]*(1-fe*.16)))),Q=[s*.3,.42,-1.15];
 cap(O,E,.2,.13,M.e);cap(E,P,.13,.09,M.e);eli(E,[.15,.15,.15],M.d);cone(so(P,[0,.12,.16]),.2,.07,.005,.004,M.ch,{rot:[1,0,0]});
 F.forEach((f,i)=>{const m=f.map((x,j)=>(x+P[j])/2+(j===1?.13:0));curva([P,m,f],.072,.016,M.os,{n:4})});
 for(let i=0;i<3;i++)memb(P,F[i],F[i+1],.42,i%2?M.pe2:M.pe);memb(E,P,F[3],.02,M.pe2);memb(E,F[3],Q,.5,M.pe);memb(O,E,Q,.05,M.pe2)}
const dragaoM=(q)=>()=>{const M=DRA_M(),t=q/DRA_N,w=t*TAU,s1=Math.sin(w),so=.1*Math.cos(w+2.6);osso([0,so,0],[0,0,0],()=>{
 /* tronco: peito largo, cintura e quadril */
 eli([0,.1,.55],[.62,.92,.66],M.e,{rot:[1.571,0,0]});eli([0,.02,-.55],[.47,.95,.5],M.e,{k:.12,rot:[1.571,0,0]});for(const s of[-1,1])for(let i=0;i<4;i++){const z=1.05-i*.42,r=.62-i*.045;curva([[s*r*.62,.62-i*.07,z-.05],[s*r*.97,.28-i*.03,z-.16],[s*r*.95,-.08,z-.1]],.02,.034,M.fo)};for(let i=0;i<5;i++)eli([0,-.3+.02*i,1.05-i*.42],[.4-i*.035,.3,.3],M.v,{k:.03});
 /* pescoço em S e cabeça */
 const N=[[0,.2,1.15],[.03*s1,.52,1.75],[.08*s1,.86,2.3],[.06*s1,.92,2.85]];curva(N,.46,.25,M.e,{n:7});for(let i=0;i<4;i++){const u=N[Math.min(3,i)];eli([u[0],u[1]-.17+.02*i,u[2]+.05],[.3-i*.035,.24,.26],M.v,{k:.03})}
 osso([.05*s1,.93,3.05],[.12,.1*s1,0],()=>cabecaD(M,.65+.2*s1));
 /* cauda: onda que corre para trás e ponta de lança */
 const R=[];for(let i=0;i<=6;i++){const u=i/6;R.push([Math.sin(w-u*3.4)*u*.75,.05-u*.2+.12*Math.cos(w-u*3)*u,-1.2-u*4.1])}curva(R,.38,.055,M.e,{n:13});const a=R[6],b=R[5],an=Math.atan2(a[0]-b[0],-(a[2]-b[2]));osso(a,[0,-an,0],()=>{memb([0,0,.15],[0,.03,-.95],[.42,.02,-.2],.12,M.pe);memb([0,0,.15],[0,.03,-.95],[-.42,.02,-.2],.12,M.pe);curva([[0,0,.2],[0,.04,-.98]],.06,.012,M.ch)});
 /* espinhos do dorso, da nuca à cauda */
 for(let i=0;i<4;i++){const u=N[i];cone([u[0],u[1]+.42-i*.04,u[2]-.15],.3,.1,.006,.005,M.ch,{rot:[-.85,0,0]})}for(let i=0;i<5;i++)cone([0,.8-i*.07,.75-i*.42],.34-.025*i,.12,.006,.005,M.ch,{rot:[-.75,0,0]});const Rn=suave(R,9);for(let i=1;i<8;i++){const p=Rn[i];cone([p[0],p[1]+.36-i*.032,p[2]],.26-i*.022,.08-i*.005,.005,.004,M.ch,{rot:[-.95,0,0]})}
 for(const s of[-1,1]){
  /* patas recolhidas no voo, com garras */
  cap([s*.46,-.1,.95],[s*.68,-.42,.5],.22,.14,M.e,{k:.06});cap([s*.68,-.42,.5],[s*.6,-.62,1.02],.13,.09,M.e);cap([s*.4,-.05,-.85],[s*.66,-.3,-1.25],.29,.17,M.e,{k:.08});cap([s*.66,-.3,-1.25],[s*.6,-.42,-1.95],.15,.09,M.e);
  for(let j=-1;j<2;j++){curva([[s*.6+j*.08,-.64,1.05],[s*.6+j*.12,-.7,1.27],[s*.6+j*.12,-.84,1.36]],.05,.008,M.ch);curva([[s*.6+j*.08,-.42,-1.98],[s*.6+j*.12,-.42,-2.2],[s*.6+j*.12,-.54,-2.36]],.05,.008,M.ch)}
  asaD(M,s,t)}})};
/* metade das direções é espelho da outra: 3 vira 1, 4 vira 0, 5 vira 7 */
const DRA_E={3:1,4:0,5:7}, dragaoS=(d,q)=>assaV(`Vdr${d}|${q}|${C}`,cvK()*DRA_K,dragaoM(q),{yaw:yaw8(d),pitch:DRA_P,borda:[1,.42,.12],fogo:[.5,.18,.05]},`Vdr${d}|0|${C}`);
const cabDV=(d,b)=>assaV(`Vdc${d}|${b}|${C}`,cvK(),()=>{const M=DRA_M();curva([[0,.55,-1.5],[0,.5,-1],[0,.3,-.5],[0,.22,0]],.1,.25,M.e,{n:7});for(let i=0;i<4;i++)cone([0,.66-i*.03,-.95+i*.3],.24,.08,.006,.005,M.ch,{rot:[-.85,0,0]});osso([0,.2,.1],[.05,0,0],()=>cabecaD(M,b))},{yaw:yaw8(d),pitch:.7,borda:[1,.42,.12],fogo:[.5,.18,.05]});
/* sombra com o contorno do próprio bicho */
const sombraD=q=>{if(q.sm)return q.sm;const w=Math.max(1,q.c.width>>2),h=Math.max(1,q.c.height>>2),c=tela(w,h),x=c.getContext('2d');x.drawImage(q.c,0,0,w,h);x.globalCompositeOperation='source-in';x.fillStyle='#07040c';x.fillRect(0,0,w,h);return q.sm=c};
/* de metros do corpo para pontos da tela */
const pontoD=(a,x,y,z)=>{const X=Math.cos(a)*z-Math.sin(a)*x,Z=Math.sin(a)*z+Math.cos(a)*x,u=C*.55*DRA_K;return[X*u,-(y*Math.cos(DRA_P)-Z*Math.sin(DRA_P))*u]};
const batida=t=>{const u=t*1.15%1;return(u<.4?u/.4*.5:.5+(u-.4)/.6*.5)};/* desce depressa, sobe devagar */
{const d0=ZT.dragao;ZT.dragao=function(z,X,Y,q,v){if(!temO()||z.h.length<2)return d0.call(this,z,X,Y,q,v);
 /* a direção do corpo segue a curva sem trancos */
 const de=difAng(z.ang,z.rv??z.ang);z.rv=(z.rv??z.ang)+clamp(de,-.09,.09);const a=z.rv,d=rumo8(a),e=DRA_E[d],D=e??d,re=difAng(a,d*TAU/8),q0=mexe()?batida(tR)*DRA_N|0:1,S=dragaoS(D,q0%DRA_N),al=C*(1.05+.12*Math.sin(tR*7)),k=v*(1+.0*q),s=S.s,ox=(OX(S)-50)*s,oy=(OY(S)-90)*s;
 const poe=(im,x,y,al2,kk,ky=1)=>{g.save();g.translate(x,y);g.globalAlpha=al2;g.scale(kk,kk*ky);g.rotate(re);if(e!==undefined)g.scale(-1,1);g.drawImage(im,ox,oy,S.c.width,S.c.height);g.restore()};
 if(S!==VAZIO)poe(sombraD(S),X+C*.35,Y+C*.55,.42*v,k*.94,.8);
 const cx=X,cy=Y-al*.7;
 for(let i=0;i<z.h.length;i+=9){const p=z.h[i];if(i)luz(p[0],p[1],1.9,'#ff8a3a',.35*v)}
 /* rastro de fogo saindo da cauda */
 for(let i=0;i<5;i++){const p=pontoD(a,Math.sin(tR*6-i)*.4,0,-4.6-i*.75),r=C*(.52-.07*i)*v;matP('jato',tR*1.6+i*.37,'fogo',cx+p[0],cy+p[1],r*1.5,r,a+3.14+.3*Math.sin(tR*9+i),.75-.12*i)}
 if(S!==VAZIO)poe(S.c,cx,cy,v,k);
 /* fogo na boca, e um sopro longo quando morde */
 const b=pontoD(a,0,.72,4.35),so=z.solta>0?1:.55,R=C*(1.05+.75*so)*v;matP('jato',tR*1.7,'fogo',cx+b[0]+Math.cos(a)*R*.72,cy+b[1]+Math.sin(a)*R*.62,R,R*.5,a,.95);matP('jato',tR*2.1+.4,'sol',cx+b[0]+Math.cos(a)*R*.4,cy+b[1]+Math.sin(a)*R*.34,R*.55,R*.26,a,.9);
 luz(z.x+Math.cos(a)*1.6,z.y+Math.sin(a)*1.4-.5,4.2,'#ff9a3a',.55*v);luz(z.x,z.y,3.4,'#ff7a2a',.4*v)}}
/* 40 imagens grandes: só são feitas para quem tem o poder */
const DRA_USA=()=>temO()&&G.pow?.some(p=>p.k==='solar');
const aqueceDra=()=>[0,1,2,6,7].flatMap(d=>Array.from({length:DRA_N},(_,q)=>()=>dragaoS(d,q)));
{const p0=preparaPoderes;preparaPoderes=()=>[...p0(),...(temO()?[0,1,2,3,4,5,6,7].map(i=>()=>cabDV(i,1)):[]),...(DRA_USA()?aqueceDra():[])];const t0=take;take=function(...a){const r=t0.apply(this,a);if(DRA_USA()&&!cacheS.has(`Vdr0|0|${C}`))forno.push(...aqueceDra());return r}}
