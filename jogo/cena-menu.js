/* Groundless King: cena do menu. O rei na beira do penhasco olha o castelo num mar de nuvens; o salão do trono,
   arrancado da torre, paira na frente da lua, preso por correntes. Cada camada anda sozinha (desMenuV). */
let JANM=[];/* onde ficou cada janela acesa, para a luz tremer */
const castV=()=>{JANM=[];const p=PD('#5c6068'),e=PD('#40444c'),t=ACO('#2a3440',.5),j=LZ('#ffb050'),J=LZ('#a8e0ff'),n=LI('#c8d2dc',.7),b=LI('#050608',.6);
 const torre=(x,z,r,h,o={})=>{cone([x,h/2,z],h/2,r*1.06,r,.02,p);cone([x,.12,z],.16,r*1.22,r*1.08,.03,e);cone([x,h,z],.09,r*1.05,r*1.25,.02,e);for(let i=0;i<10;i++){const g=i*.628;cxa([x+Math.sin(g)*r*1.13,h+.16,z+Math.cos(g)*r*1.13],[r*.17,.09,r*.1],.01,e,{rot:[0,g,0]})}
  if(o.te){cone([x,h+r*1.35,z],r*1.3,r*1.12,.015,.01,t);cone([x-.02,h+r*1.5,z-.02],r*1.18,r*.9,.012,.01,n);cap([x,h+r*2.6,z],[x,h+r*3.1,z],.018,.008,t)}
  if(o.q)cxa([x+r*.7,h+.02,z+r*.5],[r*.8,.5,r*.8],.02,p,{rot:[.4,.3,.5],menos:1});
  for(const[a,y,on]of o.j||[]){const X=x+Math.sin(a)*r,Z=z+Math.cos(a)*r;osso([X,y,Z],[0,a,0],()=>{cxa([0,0,0],[.09,.2,.06],.03,e);cxa([0,0,.045],[.05,.15,.03],.025,on===2?J:on?j:b);if(on){const w=MV[MV.length-1];JANM.push([w[3],w[7],w[11],on])}})}};
 const muro=(x0,z0,x1,z1,h)=>{const L=Math.hypot(x1-x0,z1-z0),g=Math.atan2(-(z1-z0),x1-x0);osso([(x0+x1)/2,0,(z0+z1)/2],[0,g,0],()=>{cxa([0,h/2,0],[L/2,h/2,.16],.02,p);cxa([0,h-.04,.06],[L/2,.05,.17],.01,e);const N=Math.round(L/.36);for(let i=0;i<N;i++)cxa([-L/2+(i+.5)*L/N,h+.09,.1],[L/N*.3,.09,.06],.01,e)})};
 /* rochedo */
 for(const[x,y,z,a,c,d,g]of[[0,-.9,0,4.4,.95,2.2,.03],[-3.3,-1.3,.6,2.1,1.0,1.5,.2],[3.4,-1.35,.4,2.3,1.0,1.6,-.18],[1.4,-1.6,1.9,2.2,.9,.9,.1],[-1.8,-1.7,1.7,1.9,.9,.9,-.12]])cxa([x,y,z],[a,c,d],.25,PD('#3a3c42'),{rot:[.1,g*2,g],k:.12});
 muro(-3.4,1.3,-1.0,1.7,1.25);muro(1.0,1.7,3.5,1.2,1.25);muro(-3.4,1.3,-3.0,-1.2,1.3);muro(3.5,1.2,3.0,-1.2,1.3);
 torre(-3.4,1.3,.5,2.0,{j:[[.2,1.3,0]]});torre(3.5,1.2,.52,2.2,{te:1,j:[[-.2,1.5,1]]});torre(-1.0,1.75,.42,1.9,{j:[[0,1.3,1]]});torre(1.0,1.75,.42,1.9,{j:[[0,1.3,0]]});
 cxa([0,.75,1.7],[.72,.75,.24],.03,p);cxa([0,.5,1.92],[.4,.5,.1],.03,b);for(let i=0;i<5;i++)cap([-.28+i*.14,0,1.93],[-.28+i*.14,1,1.93],.018,.018,ACO('#3a3a3e',.5));
 cxa([0,1.3,-.2],[1.9,1.3,1.0],.04,p);for(let i=0;i<6;i++)cxa([-1.55+i*.62,1.5,.82],[.07,1.05,.09],.02,e);for(let i=0;i<5;i++){cxa([-1.24+i*.62,1.75,.8],[.12,.34,.05],.05,i%3===1?j:b)}cxa([0,2.66,-.2],[2.0,.09,1.08],.02,e);
 torre(-2.2,-.5,.62,4.0,{te:1,j:[[.3,3.2,0],[.3,2.2,0]]});torre(2.15,-.6,.66,4.6,{te:1,j:[[-.2,3.8,1],[-.2,2.6,0]]});torre(-.95,-.9,.5,4.9,{te:1,j:[[.1,4.2,0]]});
 /* torre maior: o salão do trono foi arrancado de cima dela */
 torre(.55,-.7,.95,5.5,{q:1,j:[[0,4.4,2],[-.5,3.4,0],[.45,3.3,0]]});for(const[x,y,z,s]of[[.2,6.2,-.6,.22],[1.0,6.5,-.8,.3],[.6,7.1,-.7,.18],[1.3,7.3,-.7,.13]])cxa([x,y,z],[s,s*.7,s*.8],.03,p,{rot:[x,y,z]});
 for(const[x,z,h,a]of[[-4.3,1.6,1.7,-.3],[-3.9,2.0,1.1,.1],[4.4,1.5,1.9,.3],[4.0,1.9,1.2,-.05],[-2.6,2.1,.8,-.2],[2.4,2.1,.9,.2],[1.5,-.2,5.2,.12]])crist([x,h*.4,z],h*.62,.16+h*.045,GL('#7f9cb0'),{rot:[0,0,-a]})};
/* o salão do trono, arrancado inteiro: piso, parede do fundo com a rosácea, duas colunas e o trono vazio */
const tronoV=()=>{const p=PD('#6a6478'),e=PD('#46415a'),r=PD('#37334a'),o=ACO('#d8a03c',.26),v=PN('#6a1f34'),q=mt('#8f5cff','gelo',{r:.1,e:.7}),b=LI('#0a0714',.6);
 /* rocha rasgada por baixo */
 for(const[x,y,z,a,c,d,g]of[[0,-.42,0,1.75,.34,1.05,.02],[-.7,-.85,.05,.85,.42,.7,.18],[.65,-.95,0,.95,.5,.72,-.14],[-.1,-1.45,0,.62,.55,.5,.1],[.25,-2.05,.05,.32,.5,.3,-.1],[-1.35,-.62,.1,.45,.3,.5,.3],[1.45,-.68,.1,.42,.34,.45,-.32]])cxa([x,y,z],[a,c,d],.1,r,{rot:[.08,g*3,g],k:.1});
 for(const[x,y,z,h,a]of[[-.95,-1.35,.35,.42,.25],[.85,-1.6,.3,.5,-.2],[.05,-2.5,.2,.5,.04],[-.35,-1.95,.35,.34,.3],[.5,-2.1,.3,.3,-.35]])crist([x,y,z],h,h*.26,q,{rot:[0,.4,3.14+a]});
 cxa([0,-.06,0],[1.72,.08,1.02],.02,e);for(let i=0;i<7;i++)cxa([-1.5+i*.5,.03,.98],[.235,.05,.05],.015,i%3?p:o);
 /* degraus e tapete */
 for(let i=0;i<3;i++)cxa([0,.08+i*.13,-.2-i*.12],[.95-i*.16,.08,.7-i*.14],.015,p);cxa([0,.12,.62],[.26,.012,.4],.006,v);cxa([0,.32,.3],[.26,.2,.012],.006,v,{rot:[-.62,0,0]});
 /* parede do fundo quebrada, com a rosácea */
 cxa([-.95,1.15,-.82],[.42,1.15,.1],.03,p);cxa([.95,1.0,-.82],[.42,1.0,.1],.03,p);cxa([0,.6,-.84],[.6,.6,.09],.03,p);cxa([-.62,2.35,-.82],[.5,.42,.1],.03,p,{rot:[0,0,.12]});cxa([1.05,2.1,-.82],[.28,.22,.1],.03,p,{rot:[0,0,-.3]});
 anel([0,2.0,-.78],.62,.075,e,{rot:[1.57,0,0]});anel([0,2.0,-.74],.55,.028,o,{rot:[1.57,0,0]});for(let i=0;i<8;i++){const g=i*.785;cap([Math.sin(g)*.12,2+Math.cos(g)*.12,-.77],[Math.sin(g)*.56,2+Math.cos(g)*.56,-.77],.022,.022,e)}anel([0,2.0,-.76],.14,.03,o,{rot:[1.57,0,0]});
 for(const k of[-1,1]){const h=k<0?1.15:.72;cone([k*1.42,h,.45],h,.16,.14,.02,p);for(let i=0;i<8;i++){const g=i*.785;cap([k*1.42+Math.sin(g)*.15,.12,.45+Math.cos(g)*.15],[k*1.42+Math.sin(g)*.135,h*1.96,.45+Math.cos(g)*.135],.02,.02,e)}cone([k*1.42,.1,.45],.09,.24,.19,.02,e);if(k<0){cone([k*1.42,2.36,.45],.09,.17,.25,.02,e);cxa([k*1.42,2.5,.45],[.27,.06,.27],.015,p)}else cxa([1.5,1.5,.45],[.12,.1,.11],.03,p,{rot:[.4,.3,.5]})}
 /* trono */
 osso([0,.42,-.42],0,()=>{cxa([0,.2,.05],[.34,.2,.28],.02,o);cxa([0,.43,.06],[.29,.05,.25],.03,v);cxa([0,.95,-.2],[.33,.62,.05],.02,o);cxa([0,.98,-.14],[.25,.5,.03],.03,v);for(const k of[-1,1]){cap([k*.34,.2,-.18],[k*.36,1.62,-.2],.05,.035,o);crist([k*.36,1.76,-.2],.16,.05,q);cxa([k*.35,.62,.05],[.05,.045,.28],.02,o);cap([k*.35,.2,.3],[k*.35,.6,.3],.04,.045,o);eli([k*.35,.65,.34],[.065,.06,.065],o);curva([[k*.33,1.5,-.2],[k*.22,1.78,-.2],[0,1.92,-.2]],.035,.03,o,{n:5})}crist([0,2.08,-.18],.26,.1,q);for(let i=0;i<5;i++)eli([0,.68+i*.17,-.105],[.022,.022,.02],o)})};
/* a beira do penhasco: lajes partidas, neve, colunas caídas */
const beiraV=()=>{const T=['#625d72','#565168','#6c6679','#4c475c'].map(PD),r=PD('#2e2a3c'),n=LI('#c9cde6',.75),e=PD('#3e394e'),o=ACO('#9a7434',.4);
 for(let i=0;i<13;i++){const x=-13+i*2.15;cxa([x,-1.5-.25*hs(i,41),.3+.3*hs(i,42)],[1.3,1.3,1.75+.35*hs(i,43)],.22,r,{rot:[.05*hs(i,44),(hs(i,45)-.5)*.35,(hs(i,46)-.5)*.08],k:.08})}
 for(let z=0;z<5;z++)for(let i=0;i<22;i++){const u=hs(i,51+z),x=-12.2+i*1.13+(z%2)*.55;if(z===0&&u<.45)continue;const y=-.07-(z===0?.05*u:0)-(z===4?.08*u:0);cxa([x,y,-1.35+z*.82],[.54,.1,.39],.035,T[(i*3+z*5+(u*4|0))%4],{rot:[(hs(i,61+z)-.5)*.05-(z===0?.1*u:0),(u-.5)*.1,(hs(i,71+z)-.5)*.05]})}
 for(let i=0;i<16;i++){const x=-12+hs(i,81)*24,z=-1.6+hs(i,82)*3.2;eli([x,.0,z],[.25+.5*hs(i,83),.045,.14+.2*hs(i,84)],n,{k:.03})}
 for(let i=0;i<22;i++){const x=-12+hs(i,85)*24,z=-1.75+hs(i,86)*.7,s=.04+.06*hs(i,87);cxa([x,s*.4,z],[s,s*.7,s*.8],s*.2,T[i%4],{rot:[i,i*2,i*3]})}
 for(const[x,z,h]of[[6.2,-1.2,1.5],[-6.4,-1.1,2.4],[9.4,-.9,2.6]]){cone([x,.1,z],.12,.42,.36,.03,e);cone([x,h/2+.2,z],h/2,.29,.26,.02,T[2]);for(let i=0;i<10;i++){const g=i*.628;cap([x+Math.sin(g)*.285,.24,z+Math.cos(g)*.285],[x+Math.sin(g)*.26,h+.1,z+Math.cos(g)*.26],.035,.03,T[0])}cxa([x+.1,h+.28,z],[.2,.14,.2],.04,T[2],{rot:[.3,.4,.35]});eli([x,h+.2,z],[.24,.07,.24],n)}
 osso([7.9,.22,.15],[0,.5,0],()=>{cap([-.9,0,0],[.8,0,0],.25,.24,T[2]);for(let i=0;i<8;i++){const g=i*.785;cap([-.88,Math.sin(g)*.24,Math.cos(g)*.24],[.78,Math.sin(g)*.23,Math.cos(g)*.23],.03,.03,T[0])}});
 /* espada de um guarda, fincada na laje */
 osso([3.9,0,-.55],[.12,.5,.16],()=>{lamin([0,.52,0],.55,.055,.014,ACO('#8d93ac',.28),{p:.9});cap([-.17,1.08,0],[.17,1.08,0],.022,.022,o);cap([0,1.08,0],[0,1.32,0],.02,.022,PN('#3a1a24'));eli([0,1.36,0],[.035,.035,.035],o)})};
const pedraM=i=>()=>{const p=PD(['#6a6478','#575268','#7a7488'][i%3]);cxa([0,.3,0],[.3,.2+.05*(i%3),.24],.05,p,{rot:[i,i*1.7,i*.6],k:.05});cxa([.12,.42,.04],[.16,.14,.17],.03,p,{rot:[i*2,i,1],k:.05});if(i%2)crist([-.05,.55,.08],.2,.06,mt('#8f5cff','gelo',{r:.1,e:.6}),{rot:[0,0,.4]})};
const eloM=()=>{const o=ACO('#8a86a4',.35);anel([0,.3,0],.13,.035,o,{rot:[1.57,0,0]})};
/* pinturas do fundo do menu, prontas em fundos-menu.js (geradas por testes/fundos.js); calcular aqui custava 2 s na abertura */
let FM=null;
function fundosM(){if(FM)return FM;FM={};let n=Object.keys(FUNDOS).length;for(const k in FUNDOS){const[N,M,u]=FUNDOS[k],c=FM[k]=tela(N,M),i=new Image;i.onload=()=>{c.getContext('2d').drawImage(i,0,0);if(!--n)cenaM=null/* o céu pintado antes disso saiu sem a lua: pinta de novo */};i.src=u}return FM}
/* emenda uma textura que se repete, do lado a lado da tela; e: altura em centésimos */
const faixaM=(c,x,y,H,L)=>{const w=c.width/c.height*H;x=((x%w)+w)%w-w;for(;x<L;x+=w)g.drawImage(c,x,y,w+1,H)};
let abreM=null;/* a câmera desce da lua até o rei uma vez, quando o jogo abre */
function pintaMenuV(){const{w,h,e,y:y0,cx:XC}=caixaM(),u=h/100,m=w*.12,L=w+m*2,X=L*XC,F=fundosM(),k=u*(e?.088:.1),q=Math.min(3,k*1.05),pq=u*.24;
 const H=VH+u*12,Y0=y0+u*6,ceu=emTela(L,H,()=>{g.fillStyle=lg(0,0,0,Y0+h*.7,'#07051a','#110e36','#241f5c','#544694');g.fillRect(0,0,L,H);g.globalCompositeOperation='lighter';g.imageSmoothingQuality='high';g.drawImage(F.poeira,0,0,L,Y0+h*.62);g.globalCompositeOperation='source-over';for(let i=0;i<520;i++){const b=hs(i,5)*hs(i,6);g.globalAlpha=.25+.75*b;const s=Math.max(.5,u*(.035+.1*Math.pow(hs(i,4),5)));el(hs(i,1)*L,hs(i,2)*(Y0+h*.55),s,s,i%7?'#e8e4ff':'#ffd9b8')}g.globalAlpha=1;
  const Mx=X+u*3,My=Y0+u*21,r=u*17,a=g.createRadialGradient(Mx,My,r*.9,Mx,My,r*2.6);a.addColorStop(0,'#c9b8ff66');a.addColorStop(.35,'#9a86e022');a.addColorStop(1,'#9a86e000');g.fillStyle=a;g.fillRect(0,0,L,H);g.drawImage(F.lua,Mx-r,My-r,r*2,r*2)});
 const foto=(f,K,X,Y)=>g.drawImage(f.c,f.sx,f.sy,f.w,f.h,X+(f.x-50)*K,Y+(f.y-90)*K,f.W*K,f.H*K),noite=(a,b,c)=>{g.globalCompositeOperation='source-atop';g.fillStyle=lg(0,a,0,b,...c);g.fillRect(0,0,L,h);g.globalCompositeOperation='source-over'};
 let f=fotoV(castV,{pitch:.08,yaw:-.22,px:q,luzc:[.86,.84,1.08],borda:[.35,.3,.62]});const jan=JANM.map(([x,y,z,on])=>[x*55*k,-(y*Math.cos(.08)-z*Math.sin(.08))*55*k,on]),BY=u*76;
 const castelo=emTela(L,h,()=>{g.imageSmoothingQuality='high';foto(f,k,X,BY);noite(u*40,u*90,['#1a144000','#1a144044','#2a2360e6'])});
 const kt=u*(e?.076:.082);f=fotoV(tronoV,{pitch:-.04,yaw:-.3,px:Math.min(3,kt*1.05),luzc:[.95,.9,1.1],borda:[.75,.62,1.2],fogo:[.3,.12,.7]});const tw=Math.ceil(f.W*kt),th=Math.ceil(f.H*kt),trono={x:(f.x-50)*kt,y:(f.y-90)*kt,c:emTela(tw,th,()=>{g.imageSmoothingQuality='high';g.drawImage(f.c,f.sx,f.sy,f.w,f.h,0,0,tw,th)})};
 const bw=L/pq,bh=34*u/pq;f=fotoV(beiraV,{pitch:.2,px:Math.min(3,2380/bw,pq*1.02),luzc:[.8,.78,1.05],borda:[.3,.24,.55],quadro:[50-bw/2,90-20*u/pq,bw,bh]});
 const chao=emTela(L,h+u*3,()=>{g.imageSmoothingQuality='high';foto(f,pq,L/2,u*91.4);g.globalCompositeOperation='source-atop';g.fillStyle=lg(0,u*82,0,u*103,'#140f3000','#0c091c33','#07050fdd');g.fillRect(0,0,L,h+u*3);g.globalCompositeOperation='source-over'});
 cenaM={k:VW+'x'+VH,m,L,ceu,castelo,trono,chao,jan,BY,Y0};neveM=[...Array(still?30:120)].map((_,i)=>({x:hs(i,81),y:hs(i,82),p:.3+hs(i,83)*1.1,f:hs(i,84)*6}))}
const reiM=q=>{const h=caixaM().h,S=skinH(),A=vestido('arma'),K=`M${G.cls}${meta.skin[G.cls]||0}|${vesteChave()}|${A.t}${A.r}${A.u??''}|${C}|`;return assaV(K+q,25*h/1e4,()=>heroiV(G.cls,S,meta.eq,A,{r:q%8<4?0:1,vento:q/12}),{yaw:2.72,pitch:.16,luzc:[.95,.86,1.05],borda:[.5,.4,.95]},K+0)};
function desMenuV(dt){if(!cenaM||cenaM.k!==VW+'x'+VH)pintaMenuV();const{w,h,e,y:y0,cx:XC}=caixaM(),u=h/100,{m,L,trono:T,BY}=cenaM,F=FM,t=still?0:tR,kk=1-Math.exp(-3*dt),X=L*XC;
 if(!still&&IN.mx){paX+=((IN.mx/innerWidth-.5)*2-paX)*kk;paY+=((IN.my/innerHeight-.5)*2-paY)*kk}
 if(abreM===null){abreM=still||navigator.webdriver&&!window.verAbertura?1:0;if(!abreM)document.body.classList.add('abrindo')}if(abreM<1&&document.body.classList.contains('pronto')){abreM=Math.min(1,abreM+Math.min(dt,.05)/3.4);if(abreM===1)document.body.classList.remove('abrindo')}const ab=1-Math.pow(1-abreM,4),fx=X-m,fy=u*22;
 /* d: distância da camada. 0 é o céu, 1 é o chão onde o rei pisa */
 const cam_=d=>{const z=1+(1-ab)*(.1+d*.5);g.setTransform(z,0,0,z,fx*(1-z)-(m+paX*m*d*.8)*z,y0+fy*(1-z)+(1-ab)*u*(4+46*d)-paY*u*d*1.4)};
 const lum=f=>{g.save();g.globalCompositeOperation='lighter';f();g.restore()};
 g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.imageSmoothingQuality='low';g.fillStyle='#07051a';g.fillRect(0,0,VW,VH);
 cam_(.03);g.drawImage(cenaM.ceu,0,-cenaM.Y0);
 /* estrelas que piscam */
 for(let i=0;i<14;i++){const a=Math.sin(t*(.7+hs(i,14))+i*2);if(a>0){g.globalAlpha=a*.9;const x=hs(i,11)*L,y=hs(i,12)*u*48,s=u*(.18+.2*hs(i,13));g.fillStyle='#fff';g.beginPath();for(let j=0;j<8;j++){const q=j*.785,r=j%2?s*.16:s;g.lineTo(x+Math.cos(q)*r,y+Math.sin(q)*r)}g.fill()}}g.globalAlpha=1;
 /* aurora: cortinas de luz por trás do castelo */
 if(!cenaM.veu)cenaM.veu=['#7a4dff','#3fc8c0','#d060e0'].map(c=>emTela(4,200,()=>{const q=lg(0,0,0,200,c+'00',c+'55',c,'#ffffff');g.fillStyle=q;g.fillRect(0,0,4,196);g.globalCompositeOperation='destination-out';g.fillStyle=lg(0,176,0,200,'#0000','#000');g.fillRect(0,176,4,24)}));
 if(!cenaM.aur){cenaM.aur=tela(260,90);cenaM.aux=cenaM.aur.getContext('2d')}{const x=cenaM.aux;x.globalCompositeOperation='source-over';x.clearRect(0,0,260,90);x.globalCompositeOperation='lighter';for(let j=0;j<3;j++)for(let i=0;i<260;i++){const q=i/10+j*9,b=48+j*8+Math.sin(q*.33+t*.13+j*1.7)*11+Math.sin(q*.9-t*.2)*2.6,r=.5+.5*Math.sin(q*1.7+t*.5+j)*Math.sin(q*.7-t*.21)*(.75+.25*Math.sin(q*6.3)),H=16+32*r;x.globalAlpha=.05+.17*r;x.drawImage(cenaM.veu[j],i,b-H,1,H)}lum(()=>{g.imageSmoothingQuality='high';g.drawImage(cenaM.aur,0,0,L,u*58)})}
 cam_(.1);faixaM(F.longe,L*.2,u*44,u*34,L);
 cam_(.14);g.globalAlpha=.8;faixaM(F.na,L*.4-t*u*.35,u*61,u*26,L);g.globalAlpha=1;
 cam_(.18);faixaM(F.perto,L*.05,u*55,u*32,L);
 cam_(.24);faixaM(F.nb,L*.1-t*u*.6,u*69,u*27,L);
 /* castelo e janelas */
 cam_(.32);g.drawImage(cenaM.castelo,0,0);lum(()=>{cenaM.jan.forEach(([x,y,on],i)=>{const f=.55+.25*Math.sin(t*5+i*2.4)*Math.sin(t*3.1+i)+.2*Math.sin(t*1.3+i*4);glow(X+x,BY+y,u*(on===2?3.4:2.4),on===2?'#8a7cff':'#ff9a3c',.55*f)})});
 /* corvos em volta da torre */
 if(!still)for(let i=0;i<7;i++){const a=t*(.22+.05*hs(i,31))+i*.93,x=X+Math.cos(a)*u*(20+9*hs(i,32)),y=u*(38+10*hs(i,33))+Math.sin(a)*u*3.2,b=Math.sin(t*9+i*1.7)*(Math.sin(t*.8+i)>-.2?1:.15),s=u*(.75+.3*Math.sin(a)),d=-Math.sign(Math.sin(a))||1;g.fillStyle='#0c0a1e';g.beginPath();g.moveTo(x-d*s*.5,y);g.quadraticCurveTo(x-s*.7,y-b*s*.9-s*.1,x-s*1.5,y-b*s*.7+s*.18);g.quadraticCurveTo(x-s*.6,y-b*s*.3+s*.12,x,y+s*.22);g.quadraticCurveTo(x+s*.6,y-b*s*.3+s*.12,x+s*1.5,y-b*s*.7+s*.18);g.quadraticCurveTo(x+s*.7,y-b*s*.9-s*.1,x+d*s*.6,y-s*.08);g.fill()}
 /* o salão do trono, preso por correntes à torre de onde saiu */
 const TX=X+u*3+Math.sin(t*.31)*u*.4,TY=u*27.5+Math.sin(t*.52)*u*.75,tx=X+u*(e?2.4:2.8),ty=u*(e?52:48);
 lum(()=>{for(let i=0;i<9;i++){const s=(hs(i,24)+t*.02*(i%2?1:-1)+9)%1,x=(s-.5)*u*9;g.globalAlpha=.05+.09*(1-Math.abs(s*2-1))*(1+Math.sin(t*1.1+i*2));g.fillStyle=lg(0,TY,0,ty+u*2,'#b79aff','#7a4dff22','#7a4dff00');g.beginPath();g.moveTo(TX+x*.8-u*.7,TY+u*6);g.lineTo(TX+x*.8+u*.7,TY+u*6);g.lineTo(tx+x*.7+u*.35,ty+u*3);g.lineTo(tx+x*.7-u*.35,ty+u*3);g.fill()}});
 const elo=assaV('Melo|'+C,u*.075,eloM,{pitch:0,yaw:0}),elo2=assaV('Melo2|'+C,u*.075,eloM,{pitch:0,yaw:1.35});
 for(const[a,b,s]of[[-5.4,-2.6,1],[5.6,2.9,-1],[-1.2,-.4,1.6]]){const N=15,x0=TX+a*u,y1=TY+u*(Math.abs(a)>2?3.4:8),x2=tx+b*u,y2=ty+u*.6;let px=x0,py=y1;for(let i=1;i<=N;i++){const v=i/N,c=Math.sin(v*3.1416)*u*(1.5+.45*Math.sin(t*.8+a+v*2))*-s,x=x0+(x2-x0)*v+c,y=y1+(y2-y1)*v,q=i%2?elo:elo2;g.save();g.translate((x+px)/2,(y+py)/2);g.rotate(Math.atan2(y-py,x-px)-1.5708);g.drawImage(q.c,(OX(q)-50)*q.s,(OY(q)-90+.3*55)*q.s);g.restore();px=x;py=y}}
 for(let i=0;i<9;i++){const q=assaV(`Mped${i%5}|`+C,u*(.045+.03*hs(i%5,3)),pedraM(i%5),{yaw:i%5,pitch:.1,borda:[.5,.4,.9]}),a=t*(.1+.05*hs(i,8))+i*2.3,v=hs(i,9);solta_(q,TX+Math.cos(a)*u*(6+5*hs(i,10)),TY+u*(3+13*v)+Math.sin(t*.7+i*1.9)*u*.8+u)}
 g.drawImage(T.c,TX+T.x,TY+T.y);lum(()=>{glow(TX,TY-u*7.5,u*5,'#a878ff',.35+.12*Math.sin(t*1.4));for(let i=0;i<26;i++){const v=(hs(i,15)+t*(.03+.05*hs(i,16)))%1,x=tx+(TX-tx)*v+Math.sin(t*.9+i*2)*u*(1+2.6*v),y=ty+(TY-ty)*v,s=u*(.1+.16*hs(i,17));g.globalAlpha=Math.sin(v*3.14)*.9;el(x,y,s,s,i%3?'#d9c6ff':'#fff')}});
 /* mar de nuvens na frente do castelo */
 cam_(.46);faixaM(F.na,L*.7-t*u*1.0,u*74,u*24,L);
 cam_(.62);faixaM(F.nb,L*.3-t*u*1.7,u*81,u*23,L);
 /* chão, cristal, gente */
 cam_(1);g.drawImage(cenaM.chao,0,0);if(e){g.fillStyle='#07050f';g.fillRect(0,u*102.5,L,VH)}
 const cy=u*88,pf=f=>f*w+m,FX=pf(e?.66:.6),HX=pf(e?.4:.485),pis=.9+.1*Math.sin(t*2.1)*Math.sin(t*1.3);
 lum(()=>{g.translate(FX,cy+u*3);g.scale(1,.2);glow(0,0,u*34*pis,'#7a3cff',.75)});
 const bon=(q,x,y,a)=>{g.globalAlpha=.55;el(x,y+u*.1,u*4.2,u*.85,'#0a0716');g.globalAlpha=1;solta_(q,x,y);if(a)solta_({...q,c:branco(q,'#a878ff')},x,y,a)};
 REALMS.forEach((r,i)=>{if(!amigo(r.npc))return;const s=LUGAR[i][1],x=pf(e?LUGARP[i]:LUGAR[i][0]);bon(bonecoM(r.npc,s,mexe()?Math.floor(tR*5+i)%4:0),x,cy+u*(1.6+(i%3)*1.5)+Math.sin(t*2+i)*u*.1,.08)});
 bon(reiM(mexe()?Math.floor(tR*11)%12:0),HX,cy+u*3.4,.05);
 solta_(assaV('Mfogo|'+C,u*13/100,()=>LUGV.fonte(MO()),{pitch:.24}),FX,cy+u*3.6);glow(FX,cy-u*5,u*15*pis,'#7a3cff',.5);
 lum(()=>{g.strokeStyle='#c9aaff';g.lineCap='round';for(let i=0;i<9;i++){const a=t*.5+i*.698,z=Math.sin(a);g.save();g.translate(FX+Math.cos(a)*u*9,cy-u*(6+2.6*Math.sin(i*2.1+t*.6))+z*u*2);g.globalAlpha=.35+.4*(z*.5+.5);g.lineWidth=u*.16;g.scale(.55+.45*Math.abs(z),1);runa(i+3,u*(1+.25*z));g.restore()}
  if(mexe()&&faisM.length<46&&Math.random()<.5)faisM.push({x:FX+rnd(-3,3)*u,y:cy-u*2,v:rnd(6,15)*u,f:rnd(0,6),l:1,s:rnd(.12,.34)*u});for(const q of faisM){q.l-=dt*.42;q.y-=q.v*dt;q.x+=(Math.sin(t*2+q.f)*4-3)*u*dt;g.globalAlpha=Math.max(0,q.l);el(q.x,q.y,q.s,q.s,q.l>.5?'#e3d3ff':'#8a4dff')}faisM=faisM.filter(q=>q.l>0)});
 /* névoa rala que passa rente à laje e neve no vento */
 g.globalAlpha=.32;faixaM(F.nb,-t*u*4,u*93,u*13,L);g.globalAlpha=1;
 g.setTransform(1,0,0,1,0,0);for(const n of neveM){n.y+=n.p*.04*dt;n.x-=n.p*.05*dt;const x=(((n.x+Math.sin(t*.7+n.f)*.006-paX*.03*n.p)%1)+1)%1*VW,y=(n.y%1)*VH,s=Math.min(u,VW/90)*.16*n.p;g.globalAlpha=.4+.35*n.p/1.4;g.beginPath();g.ellipse(x,y,s*1.7,s*.8,-.62,0,7);g.fillStyle='#f2eeff';g.fill()}g.globalAlpha=1}
/* título: ouro com serifa, partido por uma rachadura de magia, como a coroa do rei */
let logoURL='';
function logo(){if(!logoURL){const s=5,h=108*s,F=`700 ${54*s}px Constantia,"Palatino Linotype","Book Antiqua",Georgia,"Noto Serif",serif`,m=tela(1,1).getContext('2d');m.font=F;const w=Math.ceil(Math.max(m.measureText('Groundless').width,m.measureText('King').width)+26*s),L=[['Groundless',42*s],['King',90*s]];
 const cam_=(f,dx=0,dy=0)=>{const c=tela(w,h),x=c.getContext('2d');x.font=F;x.textBaseline='alphabetic';x.lineJoin='round';for(const[t,y]of L){x.save();x.translate(9*s+dx,y+dy);f(x,t);x.restore()}return c};
 const face=cam_((x,t)=>{const q=x.createLinearGradient(0,-38*s,0,2*s);for(const[p,c]of[[0,'#fff6da'],[.3,'#f0d08a'],[.52,'#c8933e'],[.56,'#8a5a22'],[.74,'#d9a850'],[1,'#fbe6b0']])q.addColorStop(p,c);x.fillStyle=q;x.fillText(t,0,0)});
 const luzT=cam_((x,t)=>{x.fillStyle='#fffbe8';x.fillText(t,0,0);x.globalCompositeOperation='destination-out';x.fillText(t,.55*s,.65*s)}),somT=cam_((x,t)=>{x.fillStyle='#3a1f0c';x.fillText(t,0,0);x.globalCompositeOperation='destination-out';x.fillText(t,-.5*s,-.6*s)}),base=cam_((x,t)=>{x.strokeStyle='#120a22';x.lineWidth=2.6*s;x.strokeText(t,0,0);x.fillStyle='#120a22';x.fillText(t,0,1.6*s)});
 const T=tela(w,h),y=T.getContext('2d');for(const c of[base,face,luzT,somT]){y.globalAlpha=c===luzT?.85:c===somT?.7:1;y.drawImage(c,0,0)}
 const R=[[.42,-.02],[.36,.12],[.405,.2],[.335,.33],[.38,.42],[.29,.56],[.34,.65],[.26,.8],[.3,.88],[.23,1.02]].map(([a,b])=>[a*w,b*h]),c=tela(w,h),x=c.getContext('2d'),lado=(d,dx,dy)=>{x.save();x.beginPath();R.forEach(([a,b],i)=>i?x.lineTo(a+d,b):x.moveTo(a+d,b));x.lineTo(d<0?-9:w+9,h*1.02);x.lineTo(d<0?-9:w+9,-9);x.closePath();x.clip();x.drawImage(T,dx,dy);x.restore()};lado(-.9*s,0,1.2*s);lado(.9*s,1.6*s,-1.2*s);
 x.globalCompositeOperation='destination-over';for(const[l,k,b]of[[.9*s,'#f4ecff',2*s],[2*s,'#8a4dff',7*s]]){x.shadowColor='#8a4dff';x.shadowBlur=b;x.strokeStyle=k;x.lineWidth=l;x.lineJoin='miter';x.beginPath();R.slice(1,-1).forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.stroke()}logoURL=c.toDataURL()}
 return`<img class="logo" src="${logoURL}" alt="Groundless King">`}
