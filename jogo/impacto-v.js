/* Groundless King: o impacto. Cada elemento estoura com forma própria (raio em galhos, sangue em gotas, gelo em cristais, sombra em garras, pedra e lasca
   em estilhaços), sempre com contorno escuro para saltar do piso claro. Também: corte que fica no ar e abre no golpe final, fio de luz, vento em fios,
   raio contínuo de borda rasgada e o quadro de tinta da execução. Só aparência. Carrega depois de chefe-vivo.js. */
const lin_=(x,i)=>{const f=Math.floor(x),k=x-f,b=i*613+f;return RU[b&65535]*(1-k)+RU[(b+1)&65535]*k},rnd_=(i,k)=>RU[(i*97+k*1291+31)&65535];
/* estilhaços: n pontas compridas que saem do centro, a cauda corre atrás. leque: abertura em radianos; gota: cabeça redonda; faz: facetas; cur: curva */
const pontasM=(n,w,o={})=>{const P=[];for(let i=0;i<n;i++){const a=(o.leque?(rnd_(i,1)-.5)*o.leque*(1-.35*rnd_(i,5)):(i+1.7*rnd_(i,1))*TAU/n)+(o.s||0),G=Math.pow(rnd_(i,2),2.2);P.push({c:Math.cos(a),s:Math.sin(a),L:.4+.57*Math.pow(G,.6)+.1*(rnd_(i,6)-.5),w:w*(.5+1.7*G+.4*rnd_(i,3)),b:(o.cur||0)*(o.mao?1:rnd_(i,4)<.5?-1:1),i})}
 return{so:1,n:10,w:320,h:320,fim:1,f(u,v,t,out){const r2=u*u+v*v;if(r2>.98)return;const e=1-Math.pow(1-Math.min(1,.3+t*1.5),3),cd=Math.pow(clamp((t-.16)/.84,0,1),1.05);let m=0,K=0,S=0;
  for(const q of P){const p=u*q.c+v*q.s;if(p<=0)continue;const fr=q.L*e,b=(o.r0||0)*e+(fr-(o.r0||0)*e)*(o.gota?Math.min(.7,Math.pow(t,.7)*1.1):cd*.96),k=(p-b)/(fr-b);if(k<=0||k>=1)continue;const s=v*q.c-u*q.s+q.b*p*p;if(s>q.w*1.1||s<-q.w*1.1)continue;/* longe demais desta ponta: poupa a conta cara */const
    f=o.gota?Math.max(.7*Math.pow(k,1.6)*(k<.9?1:0),Math.sqrt(Math.max(0,1-Math.pow((k-.84)/.16,2)))):Math.pow(k,.5)*Math.pow(1-k,.85)*1.75,h=q.w*f*(1-.45*t)*(o.faz||o.gota?1:.62+.76*lin_(p*15,q.i+(s>0?40:0))),d=1-Math.abs(s)/Math.max(.001,h);if(d>m){m=d;K=k;S=s>0?1:0}}
  const nu=(o.nu??.34)*(1-t*2.4);if(nu>0&&r2<nu*nu*2.41){const r=Math.sqrt(r2),a=(Math.atan2(v,u)/TAU+1)*26,z=a%26,d=1-r/(nu*(.45+1.1*(lin_(z,77)*(1-suv(25,26,z))+lin_(0,77)*suv(25,26,z))));if(d>m){m=d;K=.1;S=1}}
  if(m<=0)return;out[1]=Math.min(1,m*7)*(1-.7*suv(.75,1,t));const rim=.27+.2*t;out[0]=m<rim?.05+.16*(m/rim):o.faz?(S?.86:.5)-.22*t+.12*(1-K):clamp(.34+.72*Math.pow((m-rim)/(1-rim),.9)+.3*(1-K)-.12-.5*t,.2,1)}}};
/* galhos: raízes quebradas que saem do centro, com forquilhas. parado: rachadura de piso, larga e escura na borda */
const galhos=(n,w,amp,nq)=>({so:1,n:nq,w:320,h:320,fim:nq>1,f(u,v,t,out){const r=Math.hypot(u,v);if(r>.99||r<.004)return;const a=Math.atan2(v,u),z=nq>1?(t*nq/2|0)*19:0,al=nq>1?1-Math.pow(1-Math.min(1,.4+t*2),3):1;let m=0,q=0;
  for(let i=0;i<n;i++){const j=i+z,A=(i+.6*rnd_(j,1))*TAU/n,L=(i%2?.55+.25*rnd_(j,2):.8+.18*rnd_(j,2))*al,D=a-A,ab=Math.abs(Math.atan2(Math.sin(D),Math.cos(D)));if(r>L||ab>1.3||ab*r>amp*.8+w*2+r*.6)continue;for(let k=0;k<3;k++){const r0=k?.2+.3*rnd_(j,6+k):0;if(r<r0||r>L||!k&&ab*r>amp*.5+w*2)continue;let d=Math.atan2(Math.sin(D),Math.cos(D));if(d>1.3||d<-1.3)continue;d=Math.abs(d*r-(lin_(r*9+3,j*3)-.5)*amp*Math.min(1,r*5)-(k?(k>1?-1:1)*(r-r0)*(.35+.4*rnd_(j,8+k))+(lin_(r*15,j*3+k)-.5)*amp*.6*Math.min(1,(r-r0)*9):0));const h=w*(k?.6:1)*(1.15-r/L)*(nq>1?1-.6*t:.5+lin_(r*22,j+50)),x=1-d/h;if(x>m){m=x;q=r}}}
  if(m<=0)return;if(nq>1){out[0]=m<.3?.1+.5*m:.5+.75*(m-.3)-.2*t;out[1]=Math.min(1,m*4)*(1-suv(.6,1,t))}else{out[0]=m<.42?.05+.15*m:.42+1.1*(m-.42)*(1.1-.7*q);out[1]=Math.min(1,m*5)*subida_(1,.7,r)}}});
const formasB=()=>({bLasca:pontasM(24,.085,{nu:.42}),bPedra:pontasM(15,.13,{s:.4,nu:.42}),bGelo:pontasM(20,.085,{faz:1,s:.2,nu:.24}),bSangue:pontasM(26,.052,{gota:1,cur:.5,s:.7,nu:.52}),bAcido:pontasM(19,.07,{gota:1,s:1.1,nu:.56}),bGarra:pontasM(9,.13,{cur:1.15,mao:1,nu:.2}),bLuz:pontasM(34,.034,{nu:.26}),bAnel:pontasM(30,.06,{r0:.4,nu:0}),talhada:pontasM(24,.075,{leque:2.3,nu:.24}),
 bRaio:galhos(10,.05,.3,10),racha:galhos(8,.075,.26,1)});
Object.assign(MATERIA,formasB(),{
 /* estrela de quatro pontas, dura */
 astro:{so:1,n:1,w:256,h:256,f(u,v,t,o){const r=Math.hypot(u,v);if(r>1)return;const k=(1-r)*1.25-Math.sqrt(Math.abs(u*v))*5.2;if(k<=0)return;o[0]=k<.1?.45:1;o[1]=Math.min(1,k*9)}},
 /* fio de corte: lente fina, branca no meio, cor em volta e contorno escuro */
 fio:{so:1,n:1,w:512,h:64,f(u,v,t,o){const x=(u+1)/2,w=Math.pow(Math.sin(Math.min(1,x)*Math.PI),.7)*(.72+.4*(lin_(x*26,v>0?5:9)-.5)),d=1-Math.abs(v)/Math.max(.01,w);if(d<=0)return;o[0]=d<.22?.08:d<.52?.5:1;o[1]=Math.min(1,d*6)}}});
/* anel de choque: borda viva e cerdas para dentro, no lugar das contas */
MATERIA.onda.f=(u,v,t,o)=>{const r=Math.hypot(u,v);if(r>.985||r<.5)return;const a=Math.atan2(v,u)/TAU+.5,g=ruL(a*7,3,7),b=.96-.05*ruL(a*5,8,5),x=(b-r)/(.1+.34*g*g);if(x<0||x>1)return;const c=ruL(a*9+r*2,r*52,9),k=c-(.2+.75*x);if(x>.13&&k<=0)return;const f=x<.13;o[0]=f?(x<.03?.3:.92):clamp(.3+.9*k,.15,.8);o[1]=(f?Math.min(1,x*40):Math.min(1,k*7))*(.4+.6*suv(.2,.55,g))};
/* arcos das armas: cerdas que correm pelo corte, vãos por dentro e tinta escura na borda de trás */
for(const k of['golpe1','golpe2','golpe4','golpeG'])MATERIA[k].f=(f0=>(u,v,t,o)=>{f0(u,v,t,o);if(!(o[1]>0))return;const r=Math.hypot(u,v),a=Math.atan2(v,u)/TAU+.5,x=(.965-r)/.6;if(x<.045)return;const c=.65*ruL(a*9,r*44,9)+.35*ruL(a*17+r*3,r*90,17),k=c-(.02+.5*x*x+.12*x+.22*t);if(k<=0){o[1]=0;return}o[0]=k<.08?.1:clamp(o[0]*.55+.75*k+.12*(1-x),.12,.97);o[1]*=Math.min(1,k*12)})(MATERIA[k].f);
MATERIA.estocada.f=(f0=>(u,v,t,o)=>{f0(u,v,t,o);if(!(o[1]>0))return;const y=Math.abs(v);if(y<.09)return;const k=ruL(u*3+9,v*13+40,64)-(.05+.55*y+.2*t);if(k<=0){o[1]=0;return}o[0]=k<.07?.1:clamp(o[0]*.6+.7*k,.12,1);o[1]*=Math.min(1,k*12)})(MATERIA.estocada.f);
/* vento: fios que sobem em espiral, com vão entre eles; o topo se desfaz */
MATERIA.tufao.f=(u,v,t,o)=>{const h=(1-v)/2,R=.12+.74*Math.pow(h,1.2),X=u-Math.sin(h*4+t*TAU)*.09*(.3+h),s=X/R;if(s*s>=1)return;const an=Math.asin(s)/TAU,z=Math.sqrt(1-s*s),fi=(m,y,l,i)=>{const n=ruL(m*an*2+t*4+h*2,(h+m*an*i*(.3+h))*l+y,4);return Math.max(0,n*1.55-.32)},a=fi(1,3,27,.42),b=fi(1,33,58,.42),c=fi(-1,60,25,.42),top=subida_(1.1,.72,h+.35*(ruL((an*3+t)*4,7,4)-.5)),k=Math.max(a*a,b*b*.92)-(.3+.5*(1-top)+.16*(1-h)),K=c*c-(.36+.5*(1-top));if(k<=0&&K<=0)return;
 if(k>0){o[0]=k<.06?.12:clamp(.24+.95*k+.22*z*z-.1*h,.18,.95);o[1]=Math.min(1,k*11)*top}else{o[0]=.2+.5*K;o[1]=Math.min(1,K*8)*.8*top}o[1]*=subida_(0,.03,h)*subida_(.02,.3,z+.25*(ruL(h*22,s>0?3:9,64)-.5))};
/* raio contínuo: miolo branco, corpo em fios, línguas rasgadas e contorno escuro. Repete a cada 8 casas em x */
MATERIA.feixe.f=(u,v,t,o)=>{const x=(u+1)*4,y=Math.abs(v),w=.4+.62*Math.pow(ruL(x*2,v>0?3:9,16),1.4)+.2*(ruL(x*6,v>0?13:19,48)-.5),e=1-y/w;if(e<=0)return;const c=ruL(x*1,v*13+30,8);if(y>.3&&c<.3+.35*(y-.3))return;o[0]=e<.13?.08:y<.17?1:clamp(.98-1.15*y+(c-.5)*.6,.25,1);o[1]=Math.min(1,e*9)};
/* ===== estouro de cada elemento ===== */
const ESTOURO={raio:'bRaio',sangue:'bSangue',gelo:'bGelo',veneno:'bAcido',fogo:'bLasca',aliado:'bLasca',forja:'bLasca',lasca:'bLasca',crosta:'bPedra',sombra:'bGarra',tempo:'bAnel',ima:'bAnel',torre:'bLuz',fonte:'bLuz',evento:'bLuz'};
let famPod='evento',alvoI=null,srcI='';
{const p0=poder;poder=function(i,...a){const s=G.pow[i];if(s&&POW[s.k])famPod=POW[s.k].f;return p0.call(this,i,...a)}}
{const t0=toqueAlvo;toqueAlvo=function(e,src,dot){alvoI=dot?null:e;srcI=src;return t0(e,src,dot)}}
const astroP=(c,X,Y,R,a,rot=0)=>{matP('astro',0,c,X,Y,R,R*.72,rot,a);matP('astro',0,c,X,Y,R*.5,R*.42,rot+.785,a)};
FXP.rompe=function(f,q,s,X,Y){const m=f.m||(f.m=ESTOURO[ALVO_F(f)]||'bLuz'),R=f.r*C*1.22,fogo=corM(f.c)==='fogo';g.save();
 if(q>.22&&q<.95){const u=(q-.22)/.73;for(let i=0;i<2;i++)puf('#2a2436',X+(i?-1:1)*R*(.14+.12*u),Y-R*(.1+.32*u)-i*C*.08,R*(.2+.16*u),.42*Math.sin(u*3.14),f.s+i*2,i)}
 if(fogo)matP('estouro',clamp(q*1.15,0,.999),'fogo',X,Y-C*.1*q,R*.72,R*.66,f.s,Math.min(1,s*2.6));
 g.save();g.translate(X,Y);g.scale(1,.86);g.rotate(f.s);g.drawImage(golpeT(m,clamp(q*1.06,0,.999),f.c),-R,-R,R*2,R*2);g.restore();
 if(q<.24)astroP(f.c,X,Y,R*(1.25-q*2.2),Math.min(1,(1-q/.24)*2),f.s*.1);g.restore();
 if(f.p&&mexe())for(let i=0;i<f.p;i++){const a=i*TAU/f.p+f.s,d=R*(.2+.75*Math.sqrt(q))*(.6+.6*hsh(i,3+(f.s*9|0))),z=Math.sin(Math.min(1,q*1.12)*3.14)*R*(.4+.6*hsh(i,5));poeT(tex(m==='bGelo'?'bloco'+i%3:'rocha'+i%3),X+Math.cos(a)*d,Y+C*.25+Math.sin(a)*d*.62-z,C*(.06+.09*hsh(i,7)),undefined,q*8+i,clamp(s*4,0,1))}
 luz(f.x,f.y,f.r*2.4,f.c,.9*s*s)};
const FAM_S={raio:'raio',sangue:'sangue',gelo:'gelo',veneno:'veneno',fogo:'fogo'},ALVO_F=f=>{for(const k in CORB)if(CORB[k]===f.c)return FAM_S[k];return famPod};
/* piso: rachadura em galhos que sai do ponto do impacto, acesa e depois fria */
ZC.quebra=function(z,X,Y,q,v){const r=z.r*C*1.15*Math.min(1,.5+q*7),a=clamp((1-q)*3,0,1),u=suv(.1,.5,q);g.save();g.translate(X,Y+C*.12);g.scale(1,.66);g.globalAlpha*=a;g.fillStyle=rgC(0,0,r*.6,'rgba(8,5,14,.6)','rgba(8,5,14,0)');g.beginPath();g.arc(0,0,r*.6,0,7);g.fill();if(u<1)matP('racha',0,z.c,0,0,r,r,z.s,1);matP('racha',0,'terra',0,0,r,r,z.s,u);g.restore();if(q<.4)luz(z.x,z.y,z.r*2.2,z.c,.75*(1-q/.4))};
/* ===== golpe de arma: estilhaço na direção do corte, estrela e o fio que fica no ar ===== */
const fioP=(c,X,Y,L,w,rot,a)=>matP('fio',0,c,X,Y,L,w,rot,a),cicA=new WeakMap();
{const e0=efeito;efeito=function(f){if(f.k==='impacto'&&alvoI){const e=alvoI,forte=f.z>1.2;alvoI=null;f.arma=srcI==='arma'||srcI==='riposta';f.c=f.arma?corH():CORB[srcI]||(G.t<poderAte?corPod:f.c);
  if(f.arma&&mexe()){const L=(cicA.get(e)||[]).filter(c=>c.t<c.d&&!c.abre);if(!forte){if(L.length<4){const c={k:'cic',e,x:e.x,y:e.y-e.r*.6,ox:rnd(-.12,.12),oy:-e.r*.6+rnd(-.15,.15),ang:(f.ang||0)+(L.length%2?-1:1)*rnd(.5,1.1),r:Math.min(1.5,.75+e.r*.8),c:corH(),d:1.3,t:0};fx.push(c);L.push(c);cicA.set(e,L)}}
   else if(L.length>1){/* silêncio curto e todos abrem juntos */cicA.delete(e);for(const c of L){c.abre=c.t+.1;c.d=c.t+.52}depois(.1,()=>{e0({k:'rompe',x:e.x,y:e.y-e.r*.5,c:corH(),r:Math.min(2.4,1.2+.25*L.length+e.r*.4),s:rnd(0,6.28),m:'bLasca',p:5,d:.45})})}
   if(srcI==='riposta'&&forte&&G.t<tintaT&&!(tintaT=0))fx.push({k:'tinta',x:e.x,y:e.y,t:0,d:.1})}}
  return e0.call(this,f)}}
FXP.cic=function(f,q,s,X,Y){const e=f.e;if(e.hp>0){f.x=e.x;f.y=e.y}const x=(f.x+f.ox)*C,y=(f.y+f.oy)*C,L=f.r*C;if(f.abre===undefined){const u=Math.min(1,f.t/.07);fioP(f.c,x,y,L*u,C*.1*(f.t<.12?1.8:1),f.ang,clamp((f.d-f.t)*3,0,.9));return}
 const u=(f.t-f.abre)/(f.d-f.abre);if(u<0){fioP(f.c,x,y,L*1.15,C*.035,f.ang,1);return}const o=1-Math.pow(1-u,3);fioP(f.c,x,y,L*(1.2+.7*o),C*.3*(1-u)*Math.min(1,.4+u*5),f.ang,1);luz(f.x,f.y,2.4,f.c,1-u)};
{const f0=desFx;desFx=function(f){const q=clamp(f.t/f.d,0,1),s=1-q,X=f.x*C,Y=f.y*C;
 if(f.k==='impacto'){const forte=f.z>1.2,c=f.c,R=C*(forte?1.75:1.05);g.save();g.translate(X,Y);g.scale(1,.9);g.rotate((f.ang||0)+hsh(f.x*9|0,f.y*9|0)*.5-.25);g.drawImage(golpeT('talhada',clamp(q*.98,0,.999),c),-R,-R,R*2,R*2);g.restore();if(q<.5){g.save();astroP(c,X,Y,C*(forte?1.05:.6)*(1-q),Math.min(1,(1-q*2)*2),.2);g.restore()}luz(f.x,f.y,1.7*f.z,c,.8*s);return}
 if(f.k==='risco'){const dx=(f.X-f.x)*C,dy=(f.Y-f.y)*C,L=Math.hypot(dx,dy)/2;if(L>1){g.save();fioP(f.c,X+dx/2,Y+dy/2,L*1.06,C*.24*(f.z||1)*Math.pow(s,1.3),Math.atan2(dy,dx),Math.min(1,s*2.5));g.restore()}luz(f.X,f.Y,3,f.c,.7*s);return}
 if(f.k==='choque'){const R=C*1.7*f.z;g.save();g.save();g.translate(X,Y);g.rotate(f.ang);g.drawImage(golpeT('bLuz',q*.98,f.c),-R,-R*.86,R*2,R*1.72);g.restore();fioP(f.c,X,Y,R*(.7+.7*q),C*.16*s,f.ang+1.571,1);if(q<.5)astroP(f.c,X,Y,R*(1-q),1-q*2,0);g.restore();luz(f.x,f.y,5*f.z,f.c,.7*s);return}
 return f0(f)}}
let tintaT=0;{const x0=execucao;execucao=function(e){tintaT=G.t+1.2;return x0(e)}}
/* ===== quadro de tinta: preto e vermelho por um instante, só na execução ===== */
FXP.tinta=function(){const a=op.flash;if(!a||!mexe())return;g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=Math.min(1,a);for(const[m,c]of[['saturation','#808080'],['color-dodge','#a8a8a8'],['multiply','#ff1436']]){g.globalCompositeOperation=m;g.fillStyle=c;g.fillRect(0,0,VW,VH)}g.restore()};
/* ===== raio contínuo: coice ao sair, chão aceso, e a explosão que vem depois do silêncio ===== */
ZT.feixe=(d0=>function(z,X,Y,q,v){const p=G.p,c=Math.cos(z.ang),s=Math.sin(z.ang);if(!z.cc){z.cc=1;if(mexe()){camF.x-=c*.5;camF.y-=s*.4}}d0.call(this,z,X,Y,q,v);if(z.t<.06&&!z.boom){z.boom=1;const x=p.x,y=p.y;for(let i=0;i<5;i++)depois(.2+i*.05,()=>{const a=x+c*(1.8+i*1.7),b=y+s*(1.8+i*1.7);if(a<1||b<1||a>W-1||b>H-1)return;efeito({k:'bola',x:a,y:b,r:1.35,c:'#ff8a3a',d:.5});zona('quebra',a,b,1.4,{c:'#ff8a3a',r:1.3,s:i});if(!i)treme(.35)})}})(ZT.feixe);
/* ===== sombra, sangue e lanças ===== */
GESTO.sombra=function(q,s,X,Y){const u=Math.sqrt(q);g.save();g.translate(X,Y);g.scale(1,.62);for(let i=0;i<2;i++){g.save();g.rotate((i?-3:4)*u+i);const r=C*(1+1.5*u)*(i?.7:1);g.globalAlpha=Math.min(1,s*2.2)*(i?.8:1);g.drawImage(golpeT('bGarra',.15+.6*q,'#7a3cff'),-r,-r,r*2,r*2);g.restore()}g.restore();for(let i=0;i<5;i++){const a=i*1.257+q*4;fogoP(X+Math.cos(a)*C*(.5+u*.6),Y+Math.sin(a)*C*(.3+u*.4),C*.2*s,C*1.1*s,tR*1.6+i*.3,'#4a22b8',-.5*Math.cos(a),s)}};
/* manto: línguas de sombra que sobem do corpo e duas lâminas que giram, no lugar da bola roxa */
{const a0=auraHeroi;auraHeroi=function(k){const m=G.man;if(!(m>0))return a0(k);const p=G.p,X=p.x*C,Y=p.y*C;G.man=0;try{a0(k)}finally{G.man=m}
 for(let i=0;i<9;i++){const a=i*.698+tR*.8,y=Math.sin(a);if(y>0!==!!k)continue;fogoP(X+Math.cos(a)*C*.44,Y+y*C*.2+C*.16,C*(.16+.05*hsh(i,2)),C*(k?.5:1.25+.35*hsh(i,4)),tR*1.3+i*.37,'#4a22b8',.35*Math.cos(a),k?.8:.95)}
 for(let i=0;i<2;i++){const a=tR*3.4+i*3.14,y=Math.sin(a);if(y>0===!!k)crescente(X+Math.cos(a)*C*.85,Y-C*.25+y*C*.4,a+1.4,C*.3,'#8a4aff',.95)}}}
/* drenar: veias grossas que pulsam do inimigo até o herói */
const veias=(z,p,a)=>{g.save();g.lineCap='round';g.globalAlpha=a;for(const[w,c]of[[.26,'#1c0208'],[.17,'#b3123c'],[.06,'#ff9ab0']])for(let k=0;k<3;k++){const m=(k-1)*1.1+Math.sin(tR*6+k*2)*.4,mx=(z.x+p.x)/2-(p.y-z.y)*.25*m,my=(z.y+p.y)/2+(p.x-z.x)*.25*m;let x0=z.x,y0=z.y-.3;g.strokeStyle=c;for(let i=1;i<17;i++){const u=i/16,v=1-u,o=Math.sin(u*17+k-tR*9)*.07*Math.sin(u*3.14),x=v*v*z.x+2*u*v*mx+u*u*p.x+o,y=v*v*(z.y-.3)+2*u*v*my+u*u*(p.y-.3)+o;g.lineWidth=C*w*(.45+.75*Math.pow(.5+.5*Math.sin(u*13-tR*15+k*2),2));g.beginPath();g.moveTo(x0*C,y0*C);g.lineTo(x*C,y*C);g.stroke();x0=x;y0=y}}g.restore()};
{const d0=desBala;desBala=function(b){if(b.lanca)rastroM('hemomante',b.x*C,(b.y-.1)*C,Math.atan2(b.vy,b.vx),C*3.6,C*.5,1);return d0(b)}}
/* aquecimento: as formas entram na fila da tela de carregamento */
/* as formas são calculadas em segundo plano; sem isso eram 5 s de processador na linha do jogo. Bloqueado ou com erro, o forno faz como antes */
let obrB=null;{const semObra=()=>{obrB=null;if(typeof forno==='object')forno.push(...preparaPoderes())};try{const cod=`const TAU=Math.PI*2,clamp=${clamp},suv=${suv},subida_=${subida_},lin_=${lin_},rnd_=${rnd_},pontasM=${pontasM},galhos=${galhos};let RU;onmessage=e=>{RU=e.data;const M=(${formasB})();for(const k in M){const m=M[k],N=m.w*m.h;for(let i=0;i<m.n;i++){const T=new Uint8Array(N),A=new Uint8Array(N),o=[0,0],t=m.n>1?i/(m.n-1):0;for(let y=0,p=0;y<m.h;y++)for(let x=0;x<m.w;x++,p++){o[1]=0;m.f((x+.5)/m.w*2-1,(y+.5)/m.h*2-1,t,o);if(o[1]>0){T[p]=clamp(o[0],0,1)*255;A[p]=Math.min(1,o[1])*255}}postMessage([k,i,T,A],[T.buffer,A.buffer])}}close()}`;
 obrB=new Worker(URL.createObjectURL(new Blob([cod])));obrB.onerror=semObra;obrB.onmessage=({data:[k,i,T,A]})=>{matB[k+i]=matB[k+i]||{T,A};if(k==='talhada')forno.push(()=>quadroM(k,i,corM(corH())))};obrB.postMessage(RU)}catch{obrB=null}}
const FORMAS_I=['talhada','bRaio','bLasca','bSangue','bGelo','bAcido','bGarra','bPedra','bAnel','bLuz'];
{const p0=preparaPoderes;preparaPoderes=function(){const L=p0(),c=corM(G&&CLASSES[G.cls]?corH():'#a06bff');if(!obrB)for(const k of FORMAS_I)for(let i=0;i<MATERIA[k].n;i++)if(!matB[k+i])L.push(()=>{baseM(k,i);if(k==='talhada')quadroM(k,i,c)});for(const[k,q]of[['astro',c],['fio',c],['racha','terra'],...Object.values(CORB).flatMap(x=>[['astro',x],['racha',x]])])L.push(()=>{if(k!=='racha'||matB.racha0||!obrB)matT(k,0,q)});for(const[k,q]of[['chama','#4a22b8'],['tufao','terra']])for(let i=0;i<MATERIA[k].n;i++)L.push(()=>matT(k,(i+.5)/MATERIA[k].n,q));return L}}

/* ===== v23.7: carga, luz no corpo, final em faíscas, piso em placas e fitas que puxam ===== */
/* carga: fios de energia caem de fora para dentro do herói antes do giro abrir */
{const v0=FXP.volta_;FXP.volta_=function(f,q,s,X,Y){v0(f,q,s,X,Y);if(q>.42||!mexe())return;const p=G.p,x=f.meu?p.x*C:X,y=(f.meu?p.y*C:Y)-C*.3;g.save();for(let i=0;i<14;i++){const u=clamp((q-.12*hsh(i,4))/.28,0,1);if(u<=0||u>=1)continue;const a=i*TAU/14+hsh(i,9),r=C*(1.5+.9*hsh(i,2))*(1-u*u)+C*.12,L=C*(.16+.34*u);fioP(f.c,x+Math.cos(a)*r,y+Math.sin(a)*r*.8,L,C*.07,Math.atan2(Math.sin(a)*.8,Math.cos(a)),Math.min(1,u*5))}if(q>.2&&q<.4)astroP('#ffffff',x,y,C*.75*Math.sin((q-.2)/.2*3.14),1,.4);g.restore()}}
/* luz do poder no corpo: o lado virado para o poder acende na cor dele. Pinta uma cópia da figura; a guardada não muda */
let banho=null;const banhoC=new Map();
const banhoDe=(x,y,eu)=>{let m=null,A=.12;for(const f of fx){if(f.k!=='rompe'&&!(eu&&f.k==='volta_'&&f.meu))continue;const dx=f.x-x,dy=f.y-y,d=Math.hypot(dx,dy),a=(1-f.t/f.d)*(f.k==='volta_'?1:clamp(1.35-d/(f.r*1.7),0,1));if(a>A){A=a;const p=G.p,k=d<.7;m={c:f.c,a:Math.min(.85,a),x:f.meu?0:k&&!eu?p.x-x:dx,y:f.meu?1:k&&!eu?p.y-y:dy}}}return m};
const banhada=q=>{const w=q.c.width,h=q.c.height,k=w+'|'+h;let c=banhoC.get(k);if(!c){if(banhoC.size>30)banhoC.clear();banhoC.set(k,c=tela(w,h))}const x=c.getContext('2d'),n=Math.hypot(banho.x,banho.y)||1,X=banho.x/n,Y=banho.y/n,cx=w/2,cy=h*.55,R=Math.min(w,h)*.36;x.globalCompositeOperation='copy';x.globalAlpha=1;x.drawImage(q.c,0,0);x.globalCompositeOperation='source-atop';x.globalAlpha=banho.a;const G_=x.createLinearGradient(cx+X*R,cy+Y*R,cx-X*R*.7,cy-Y*R*.7);G_.addColorStop(0,banho.c);G_.addColorStop(.45,banho.c+'99');G_.addColorStop(1,banho.c+'00');x.fillStyle=G_;x.fillRect(0,0,w,h);q.b=q.b||{};return{...q,c}};
const comBanho=f=>function(q,x,y,...r){const o=r[r.length-1]||{};return f(banho&&banho.a>(IN.toque?.3:.12)&&(o.a??1)>.35&&!(o.sy<0)?banhada(q):q,x,y,...r)};
poeS=comBanho(poeS);poeDobra=comBanho(poeDobra);
{const d0=desInim;desInim=function(e){banho=banhoDe(e.x,e.y,0);try{return d0(e)}finally{banho=null}}}
{const d0=desHeroi;desHeroi=function(){banho=banhoDe(G.p.x,G.p.y,1);try{return d0()}finally{banho=null}}}
/* final: em vez de sumir, o efeito se desfaz em pontos de luz que sobem */
const desfaz=(x,y,r,c,n)=>{if(!mexe()||bits.length>450)return;for(let i=0;i<n;i++){const a=Math.random()*TAU,d=r*Math.sqrt(rnd(.1,1)),v=rnd(.2,1.4);bits.push({x:x+Math.cos(a)*d,y:y+Math.sin(a)*d*.66,z:rnd(.05,.5),u:Math.cos(a)*v,v:Math.sin(a)*v*.7,w:rnd(.5,2),l:1,d:rnd(1,2),c:i%4?c:'#ffffff',s:rnd(.025,.06),q:i%3?1:0,r:0,leve:1})}};
{const r0=FXP.rompe;FXP.rompe=function(f,q,s,X,Y){r0.call(this,f,q,s,X,Y);if(q>.55&&!f.po){f.po=1;desfaz(f.x,f.y,f.r*.8,f.c,14)}}}
/* piso em placas: cada placa é um recorte do próprio chão da sala, erguida do lado do impacto */
const placasDe=s=>[...Array(6)].map((_,i)=>{const a0=i*TAU/6+s+.09,a1=a0+TAU/6-.18-.12*hsh(i,s+3),L=.62+.3*hsh(i,s+1);return[[a0,.17],[a0-.03,L*.62],[a0+.12,L],[(a0+a1)/2,L*(.84+.25*hsh(i,s+5))],[a1-.05,L*.9],[a1,.2]].map(([a,r])=>[Math.cos(a)*r,Math.sin(a)*r*.66,1-suv(.15,.95,r)])});
/* fora da zona: o que fica nela vai pela rede e chega cortado nos outros do grupo */
const placaZ=new WeakMap();
{const q0=ZC.quebra;ZC.quebra=function(z,X,Y,q,v){q0.call(this,z,X,Y,q,v);if(!z.T)return;/* pisada de vilão não tem tempo próprio */let L=placaZ.get(z);if(L===undefined)placaZ.set(z,L=fundo&&mexe()&&zonas.filter(o=>placaZ.get(o)).length<(IN.toque?2:4)?placasDe(z.s||0):0);if(!L)return;
 const t=z.T-z.t,r=z.r*C*1.05,sobe=Math.min(1,t/.07),h=C*.62*sobe*(.45+.58*Math.exp(-t*5)*Math.cos(t*9))*clamp(z.t*2.5,0,1),a=clamp(z.t*2.2,0,1);if(h<.5)return;Y+=C*.12;
 L.forEach((P,i)=>{const H=h*(.7+.6*hsh(i,7)),via=(k,e)=>{g.beginPath();for(const[x,y,d]of P)g.lineTo(X+x*r*e,Y+y*r*e-H*d*k);g.closePath()};g.save();g.globalAlpha*=a;via(0,1);g.fillStyle='#07050c';g.fill();for(const k of IN.toque?[.5]:[.2,.4,.6,.8]){via(k,1);g.fillStyle=k<.3?'#120f1a':k<.5?'#231d2e':k<.7?'#372f44':'#4a4058';g.fill()}
  via(1,1);g.save();g.clip();const m=r*1.2,sx=X-m+MX*C,sy=Y-m+MY*C;g.drawImage(fundo,sx,sy,m*2,m*2,X-m,Y-m-H*.6,m*2,m*2);const lu=g.createLinearGradient(X,Y-H,X+(P[2][0]+P[3][0])/2*r,Y+(P[2][1]+P[3][1])/2*r);lu.addColorStop(0,`rgba(255,240,222,${.6*Math.min(1,H/C/.3)})`);lu.addColorStop(1,'rgba(8,5,16,.1)');g.fillStyle=lu;g.fillRect(X-m,Y-m,m*2,m*2);g.restore();
  if(q<.5){const[A,B]=[P[0],P[5]];g.globalAlpha*=1-q*2;g.strokeStyle=z.c;g.lineWidth=C*.05;g.lineCap='round';g.beginPath();for(const[x,y,d]of[P[1],A,B,P[4]])g.lineTo(X+x*r,Y+y*r-H*d);g.stroke()}g.restore()})}}
/* fitas: agarram o corpo primeiro e só depois ele é arrastado */
const PUXAM={buraco:'#9a5cff',estrela:'#ffc53a',tentaculos:'#7a3cff',cbquad:0,cbbolha:0,cbcova:0};
const fita=(x0,y0,x1,y1,c,u,k,a)=>{const m=Math.sin(tR*5+k*2.1)*.22+(k%2?.28:-.28),mx=(x0+x1)/2-(y1-y0)*m,my=(y0+y1)/2+(x1-x0)*m,N=IN.toque?11:20,T=matT('feixe',(tR*1.7+k*.37)%1,c),w=T.width/N,pt=t=>{const v=1-t;return[(v*v*x0+2*v*t*mx+t*t*x1)*C,(v*v*y0+2*v*t*my+t*t*y1)*C]};
 g.globalAlpha=a;let[X,Y]=pt(0);for(let i=0;i<N;i++){const[A,B]=pt((i+1)/N*u),L=Math.hypot(A-X,B-Y),h=C*(.12+.5*Math.pow(1-i/N,.6))*(.85+.2*Math.sin(i*.55+tR*13+k));g.save();g.translate(X,Y);g.rotate(Math.atan2(B-Y,A-X));g.drawImage(T,i*w,0,w,T.height,-.5,-h/2,L+1.5,h);g.restore();X=A;Y=B}};
{const z0=zonasCima;zonasCima=function(){for(const z of zonas){if(!(z.k in PUXAM)||!(z.r>0||z.e))continue;const c=PUXAM[z.k]||z.c||corPod,a=clamp(z.t*4,0,1),u=clamp((z.T-z.t)/.16,0,1),V=z.e?[z.e]:vivos().filter(e=>dist(e,z)<=z.r).slice(0,IN.toque?4:8);g.save();g.lineCap='round';V.forEach((e,i)=>{if(!e.k||boss(e)||e.hp<=0||dist(e,z)<.5)return;for(let k=0;k<(IN.toque?1:2);k++)fita(z.x,z.y-.1,e.x,e.y-.15-k*.3,c,u,i*2+k,a);if(u<1)return;for(let k=0;k<2;k++)crescente(e.x*C,(e.y-.2-k*.3)*C,1.571+(k?.2:-.2),e.r*C*.95,c,a)});g.restore()}
 z0();for(const z of zonas)if(z.t<.28&&z.T>.6&&!z.po&&z.k!=='selo'){z.po=1;desfaz(z.x,z.y,clamp(z.r||.8,.5,3),z.c||PUXAM[z.k]||corPod,Math.min(26,8+(z.r||1)*6|0))}}}
{const p0=preparaPoderes;preparaPoderes=function(){const L=p0();for(const c of Object.values(PUXAM))if(c)for(let i=0;i<MATERIA.feixe.n;i++)L.push(()=>matT('feixe',(i+.5)/MATERIA.feixe.n,c));return L}}
