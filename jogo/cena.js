/* Coroa Partida: cena. Desenha o mundo: chão pintado uma vez por sala, luz, sprites guardados, efeitos e pós-processamento. */
const cv=$('cv');g=cv.getContext('2d',{alpha:false});
/* ESC: a resolução acompanha o peso da cena. O desenho continua em medidas de VW x VH; só a tela por baixo encolhe, e nenhum boneco precisa ser refeito */
let ESC=1;{const f=g.setTransform.bind(g);g.setTransform=(a,b,c,d,e,h)=>f(a*ESC,b*ESC,c*ESC,d*ESC,e*ESC,h*ESC)}
const DEGRAUS=[1,.87,.75,.66,.6];let degrau=0,ritT=[],calma=6,semCair=0,subiu=99,ritB=17;
function poeEsc(){const mi=SS>1.05?1/SS:.7;ESC=Math.max(mi,DEGRAUS[degrau]);const w=Math.round(VW*ESC),h=Math.round(VH*ESC);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;g.imageSmoothingQuality='low'}}
/* d: tempo do último quadro. Meio segundo atrasado desce um degrau; um tempo folgado sobe. Se subir não der certo, espera cada vez mais para tentar de novo */
function ritmoTela(d){ritT.push(d);semCair+=d/1000;subiu+=d/1000;if(ritT.length<30)return;const L=[...ritT].sort((a,b)=>a-b),m=ritT.reduce((a,b)=>a+b)/ritT.length;ritT=[];ritB=clamp(Math.min(ritB*1.01,L[15]),15.5,17.5);
 if(m>ritB*1.13&&L[24]>ritB*1.2){if(ESC>(SS>1.05?1/SS:.7)+.01){degrau++;if(subiu<5)calma=Math.min(120,calma*2.5);semCair=0;poeEsc()}}
 else if(m<ritB*1.05&&degrau&&semCair>calma){degrau--;semCair=0;subiu=0;poeEsc()}else if(m>ritB*1.05)semCair=Math.min(semCair,calma*.6)}
let VW=1920,VH=1080,cam={x:W/2,y:H/2,z:1},tR=0,fundo=null,fctx=null,texRuido=null;
const MX=3,MY=4,MB=2,tela=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c};
const mexe=()=>!still, luzC=tela(8,8), lc=luzC.getContext('2d');
/* resAuto: corte de resolução em aparelho lento; vale só enquanto o jogo está aberto e nunca é salvo */
let resAuto=9999;
const gfx={on:false,gl:null,n:0,s:0,trava:false};
/* dentro de um quadro, a página pode abrir ainda sem tamanho: usa um de reserva e mede de novo depois */
/* imagem em pixel: linhas no lado curto da tela, por opção */
const ESCB=3;
/* A cena é desenhada maior que a tela (SS vezes) e o pós-processamento reduz com filtro nítido: mais detalhe e nada de borrão quando a câmera anda.
   TW e TH: tamanho final, em pontos da tela. op.res é o alvo em linhas; 1,6 vez a tela é o teto. */
let SS=1,TW=1920,TH=1080;
let medida=0;function medir(){const iw=innerWidth||1280,ih=innerHeight||720,r=iw/ih,dv=Math.round(Math.min(iw,ih)*(devicePixelRatio||1)),teto=IN.toque||!gfx.on?dv:Math.round(dv*1.6),s=Math.min(op.res,resAuto,teto),lado=k=>r<1?[k,Math.round(k/r)]:[Math.round(k*r),k],[w,h]=lado(s);if(VW===w&&VH===h&&medida)return;medida=1;VW=w;VH=h;[TW,TH]=lado(Math.min(s,dv));SS=h/TH;poeEsc();/* o limite vale para o lado curto: em pé também fica nítido */
 C=Math.round(Math.max(h/10.4,Math.min(h/8,w/19)));if(r<1)C=Math.round(w/(IN.toque?9.8:10.5));luzC.width=Math.ceil(w/(6*SS));luzC.height=Math.ceil(h/(6*SS));cacheS.clear();/* 'low' de propósito: em 'high' o navegador refaz reduções da imagem a cada quadro (5 ms por imagem grande ampliada). Os bonecos já saem no tamanho exato */g.imageSmoothingQuality='low';if(G&&mundo)pintaSala()}
addEventListener('resize',medir);
/* ================= SPRITES GUARDADOS ================= */
/* cada desenho vetorial vira imagem uma vez, com contorno, luz de recorte e sombra própria */
const OX=q=>q.ox??BX, OY=q=>q.oy??BY;
const cacheS=new Map(), BX=-75,BY=-95,BW=250,BH=230;
function assa(chave,s,desenha){let q=cacheS.get(chave);if(q)return q;if(cacheS.size>1500){for(const k of[...cacheS.keys()].filter(k=>k[0]!=='H'&&k[0]!=='W').slice(0,300))cacheS.delete(k)}
 const w=BW*s,h=BH*s,a=tela(w,h),o=g,oc=C;g=a.getContext('2d');g.scale(s,s);g.translate(-BX,-BY);semBrilho=true;try{desenha()}finally{semBrilho=false;const k=a.getContext('2d');g=o;C=oc;k.setTransform(1,0,0,1,0,0);
  k.globalCompositeOperation='source-atop';const l=k.createLinearGradient(w*.3,h*.25,w*.62,h*.86);l.addColorStop(0,'#ffffff3a');l.addColorStop(.38,'#ffffff00');l.addColorStop(.62,'#08021a00');l.addColorStop(1,'#08021a88');k.fillStyle=l;k.fillRect(0,0,w,h)}
 const c=tela(w,h),x=c.getContext('2d'),n=Math.max(1.2,s*2.6),z=tela(w,h),y=z.getContext('2d');y.drawImage(a,0,0);y.globalCompositeOperation='source-in';y.fillStyle='#0a0318';y.fillRect(0,0,w,h);x.globalAlpha=.85;for(let i=0;i<8;i++)x.drawImage(z,Math.cos(i*.785)*n,Math.sin(i*.785)*n);x.globalAlpha=1;x.drawImage(a,0,0);
 q={c,s};cacheS.set(chave,q);return q}
/* figura em volume vira imagem recortada, com contorno fino. outra: chave de um quadro parecido, para não travar a luta quando o certo ainda não existe */
/* memória cheia: saem primeiro os bonecos mais antigos (chave em minúscula); o cenário só quando passa de 300 peças */
function limpaS(){if(cacheS.size<=1700)return;const K=[...cacheS.keys()],m=K.filter(k=>k[0]>='a'),c=K.filter(k=>k[0]<'a'&&k[0]!=='H'&&k[0]!=='W');for(const k of m.slice(0,Math.min(400,m.length-300)))cacheS.delete(k);if(c.length>300)for(const k of c.slice(0,c.length-200))cacheS.delete(k)}
let feitasV=0,aosPoucos=false,TRAB=null,verba=260000;const VAZIO={c:tela(1,1),s:1,ox:0,oy:0},pedidos=new Set();
/* ensaio: percorre um desenho sem pintar, só para anotar as figuras que faltam; elas são feitas aos poucos antes da pintura de verdade */
let ensaio=null;
function assaV(chave,s,monta,o={},outra){let q=cacheS.get(chave);if(q)return q;if(ensaio){if(!ensaio.has(chave))ensaio.set(chave,()=>assaV(chave,s,monta,o));return VAZIO}if(aosPoucos&&TRAB)return VAZIO;
 if(outra&&!aosPoucos){q=cacheS.get(outra);if(q){if(!pedidos.has(chave)){pedidos.add(chave);const h=G.cls+vesteChave();pressa.push(()=>{if(h===G.cls+vesteChave())assaV(chave,s,monta,o)})}return q}}
 feitasV++;const O={...o,px:s*(IN.toque?1.35:Math.max(1.18,1.9/SS))};
 if(aosPoucos){const p=fotoP(monta,O);if(p){TRAB={p,fim(){terminaV(chave,s,{...p,sx:0,sy:0})}};return VAZIO}}
 const f=fotoV(monta,O);return f?terminaV(chave,s,f):assa(chave,s,()=>{})}
function terminaV(chave,s,f){let q;pedidos.delete(chave);
 limpaS();
 const n=Math.max(.8,s*.5),w=f.W*s+n*2+2,h=f.H*s+n*2+2,a=tela(w,h),x=a.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(f.c,f.sx,f.sy,f.w,f.h,n+1,n+1,f.W*s,f.H*s);
 const z=tela(w,h),y=z.getContext('2d'),c=tela(w,h),k=c.getContext('2d');y.drawImage(a,0,0);y.globalCompositeOperation='source-in';y.fillStyle='#070508';y.fillRect(0,0,w,h);k.globalAlpha=.4;for(let i=0;i<6;i++)k.drawImage(z,Math.cos(i*1.047)*n,Math.sin(i*1.047)*n);k.globalAlpha=1;k.drawImage(a,0,0);
 q={c,s,ox:f.x-(n+1)/s,oy:f.y-(n+1)/s};cacheS.set(chave,q);return q}
/* pose de cada inimigo: parado, andando, armando o golpe ou batendo */
const GOLPE_I={duelista:'estoca',arqueiro:'estoca',guarda:'corte',escudo:'alto',bomba:'alto',sucata:'alto',prisma:'alto',ima:'alto',fornalha:'alto',sentinela:'estoca',colosso:'alto',sino:'alto',cronarca:'corte',rainha:'corte',cerbero:'alto',lucifer:'corte'}, golI=k=>GOLPE_I[k]||(FOES[k].boss&&'alto'||'corte');
/* figura que sabe a pose de dor: gente e quadrúpede */
const sofre={},temDor=k=>sofre[k]??(sofre[k]=/corpoV\(|bichoV\(/.test(FIG[k]));
function poseI(k,q){const t=golI(k);return q==='dor'?temDor(k)?{t:'recua'}:{r:1,q:1}:q[0]==='a'?{a:+q[1]/6,q:+q[1]}:q==='g0'?{t:t+'0'}:q==='g1'?{t:t+'1'}:{r:+q[1],q:+q[1],...(k==='vespa'&&{a:null})}}
function quadroI(e){if(e.golpeT>0)return'g1';if(G.golpes.some(h=>h.src===e&&!h.solto&&h.t<h.tel))return'g0';if(!mexe())return'r0';if(e.levou&&G.t-e.levou<.2)return'dor';if(Math.hypot(e.vx||0,e.vy||0)>.4)return'a'+((e.anda*.8*6|0)%6+6)%6;if((tR*.27+(e.id||0)*.31)%1<.16)return'r2';return'r'+((tR*1.6+(e.id||0)*.37|0)%2)}
/* pose do herói */
/* 'q<carga><passo>': arma sendo puxada, parado (s) ou andando */
const poseHV=q=>q[0]==='q'?(q[2]==='s'?{t:'carga'+q[1]}:{t:'carga'+q[1],a:+q[2]/8}):q[0]==='a'&&q.length===2?{a:+q[1]/8}:q[0]==='r'&&q.length===2?{r:+q[1]}:{t:q};
const temV=()=>!!volume();
function branco(q,cor='#ffe2c0'){q.b=q.b||{};if(q.b[cor])return q.b[cor];const c=tela(q.c.width,q.c.height),x=c.getContext('2d');x.drawImage(q.c,0,0);x.globalCompositeOperation='source-in';x.fillStyle=cor;x.fillRect(0,0,c.width,c.height);return q.b[cor]=c}
/* desenha com os pés em (x,y) */
function poeS(q,x,y,{sx=1,sy=1,rot=0,a=1,cor,ca=1,skew=0}={}){g.save();g.translate(x*C,y*C);if(rot)g.rotate(rot);if(skew)g.transform(1,0,skew,1,0,0);g.scale(sx,sy);g.globalAlpha=a;const s=q.s;g.drawImage(q.c,(OX(q)-50)*s,(OY(q)-90)*s);if(cor){g.globalAlpha=a*ca;g.drawImage(branco(q,cor),(OX(q)-50)*s,(OY(q)-90)*s)}g.restore()}
const dir8=f=>((Math.round(Math.atan2(f[1],f[0])/.785398)%8)+8)%8, vet8=d=>[Math.round(Math.cos(d*.785398)*100)/100,Math.round(Math.sin(d*.785398)*100)/100];
function sprInim(e,D,Q){if(temV()&&FIG[e.k]){const d=D??dir8(e.f),q=typeof Q==='string'?Q:quadroI(e),b=FOES[e.k].boss,s=C*e.esc*(b?1:1.1)/100,kk=`${e.k}|${Math.round(e.esc*20)}|${e.k==='reflexo'?G.cls:''}|${C}|${d}|`;return assaV(kk+q,s,()=>FIG[e.k](poseI(e.k,q),e),{yaw:yawDe(vet8(d))},D==null?kk+'r0':null)}const d=D??dir8(e.f),q=Q??(mexe()?Math.floor(tR*24+e.id)%4:0),pis=Q===undefined&&mexe()&&(tR+e.id*.7)%3.4<.11?4:q,b=boss(e);
 return assa(`${e.k}|${d}|${pis}|${Math.round(e.esc*20)}|${e.cs>0?1:0}|${C}`,C*e.esc/100,()=>{relogio=pis===4?3640:4000+pis*35;noBlink=pis!==4;const p=G.p.f;ART[e.k](vet8(d),{...e,id:0,dg:1,stun:0});relogio=null;noBlink=false})}
const TAMH={trovejante:1.02,toco:1.26}, tamH=()=>TAMH[G.cls]||1.2;
function sprHeroi(p,D,Q){if(temV()){const d=D??direcaoH(p),q=typeof Q==='string'?Q:quadroH(p),A={...vestido('arma'),t:G.w},tm=tomJ(),S=tm===null?skinV||skinH():pintaJ(skinV||skinH(),tm,G.cls),cl=G.cls,E={...meta.eq},kk=`H${G.cls}${meta.skin[G.cls]||0}${tm===null?'':'j'+tm}|${vesteChave()}|${A.t}${A.r}${A.u??''}|${C}|${d}|`;return assaV(kk+q,C*(V_ALT[G.cls]||1)*1.34/100,()=>heroiV(cl,S,E,A,poseHV(q)),{yaw:yawDe(vet8(d))},D==null||corJ!==null?kk+(cacheS.has(kk+baseH(q))?baseH(q):'r0'):null)}const d=D??dir8(p.f),an=Math.hypot(p.vx||0,p.vy||0)>.6||p.est==='esq',q=Q??(!mexe()?6:an?Math.floor(tR*12)%6:6+(tR*1.7|0)%2);return assa(`H${G.cls}${meta.skin[G.cls]||0}|${vesteChave()}|${d}|${q}|${C}`,C*tamH()/100,()=>{poseH=[q<6?1:0,q];const nb=noBlink;noBlink=true;relogio=5000+q*136;const f=p.f,ch=G.charge;G.semArma=1;p.f=vet8(d);G.charge=null;hero(relogio,0);p.f=f;G.charge=ch;G.semArma=0;relogio=null;noBlink=nb;poseH=[0,0]})}
const sprArma=()=>assa(`W${G.w}|${vestido('arma').r}|${C}`,C*1.05/100,()=>{g.translate(50,50);desArma({...vestido('arma'),t:G.w})});
const sprCoisa=(m,x,y)=>temO()&&(COISAV[m]||m==='#'||m==='%')?assaV(`T${m}|${m==='#'&&!pedestal(x,y)||m==='%'?'r'+realm():ph()}|${C}`,C/100,()=>{if(COISAV[m])COISAV[m](MO());else if(m==='#'&&pedestal(x,y))pedestalV(ph());else pilarV(realm())},{yaw:m==='#'||m==='%'?0:.3}):assa(`T${m}|${m==='#'||m==='%'||m==='Z'?x+','+y:hsh(x,y)*3|0}|${G.area}|${C}`,C/100,()=>{relogio=4000;const c=C;C=100;if(m==='#'&&pedestal(x,y)){const T=th();rr(2,72,96,34,10,'#06012299');rr(5,40,90,58,8,lg(0,40,0,98,T[4],T[2]));rr(1,34,98,20,7,lg(0,34,0,54,T[3],T[4]));rr(7,37,84,4,2,'#ffffff66');rr(16,66,68,5,2.5,T[5]);for(const k of[14,86])el(k,82,3.500,3.500,T[3]);el(50,43,34,7,'#07060966');prop(ph(),50,46,104)}else thing(m,0,0,4000+x*300);C=c;relogio=null});
/* um pilar em cada três vira pedestal com o objeto da fase; os dois lados da sala combinam */
const pedestal=(x,y)=>x>0&&y>0&&x<W-1&&y<H-1&&hsh(Math.min(x,W-1-x),y,41+ph())>.62;
/* forno: prepara os sprites da sala aos poucos, antes de aparecerem, para não engasgar no meio da luta */
let forno=[],pressa=[],preH='';
function acende(){forno=[];pressa=[];pedidos.clear();if(temV()){for(const q of quadrosH())for(let d=0;d<8;d++)forno.push(()=>branco(sprHeroi(G.p,d,q)));acendeInim();if(temO())forno.push(...aqueceCV());forno.push(...preparaPoderes(),...preparaEmb());return}for(const q of[6,7,0,1,2,3,4,5])for(let d=0;d<8;d++)forno.push(()=>branco(sprHeroi(G.p,d,q)));forno.push(()=>sprArma());acendeInim()}
/* os inimigos da área atual (ou da vizinha, quando chamada de dentro de comEst) */
function acendeInim(){if(G.room%4===3)aqueceBustos();if(PH().key&&G.type==='chefe'){const A=G.area;for(const k of MEC[ph()].k||[])forno.push(()=>{if(A===G.area)branco(sprMec(k))});if(ph()===38)for(let j=0;j<6;j++)forno.push(()=>bocaV(j>>1,j&1))}
 const A=G.area,K=new Set([...(G.ondas||[]).flat().flatMap(k=>k==='*'?PH().pool:[k]),...G.foes.map(e=>e.k)]);if(PH().key&&G.type==='chefe'){K.add(PH().key);PH().pool.forEach(k=>K.add(k))}
 for(const k of K){const b=FOES[k].boss,e={k,id:0,f:[0,1],esc:b?(k==='reflexo'?1.05:ESCB):1.12,cs:!b&&mut('casco')?1:0,stun:0,fz:0};for(const q of temV()&&FIG[k]?['r0','r1','a0','a2','a3','a5','a1','a4','g0','g1','dor']:[0,1,2,3,4].slice(0,b?4:5))for(let d=0;d<8;d++)forno.push(()=>{const a=mundo.id[A];if(A!==G.area&&!a.est)return;comEst(a,()=>{const w=sprInim(e,d,q);if(q==='r0'||q<4)branco(w)})})}}
/* a verba (pontos por quadro) segue a placa de vídeo: cai quando o quadro atrasa, sobe quando sobra, com teto baixo durante a luta. Figura grande sai em vários quadros.
   Ordem: o que a tela pediu agora, a área para onde o caminho segue, o resto da sala e por fim as outras vizinhas */
function assaUmPouco(ms){const t=performance.now(),fila=L=>{const f=L[0];aosPoucos=true;try{f()}finally{aosPoucos=false}f.n=(f.n||0)+1;if(!TRAB||f.n>30){const i=L.indexOf(f);if(i>=0)L.splice(i,1)}};let r;
 while(pontosV<verba&&(r=ms-performance.now()+t)>0){
  if(TRAB){if(TRAB.p.passo(verba-pontosV)){TRAB.fim();TRAB=null}continue}
  if(pressa.length){fila(pressa);continue}
  if(aquecido>7&&!(G.t<2.5&&forno.length)&&adianta(r,1))continue;
  if(forno.length){fila(forno);continue}
  if(!(aquecido>7&&adianta(r)))return}}
const emLuta=()=>G.foes.length&&!G.espera&&!G.scr&&!pausado;
const ajustaVerba=d=>{const teto=!G||!G.foes||G.scr||pausado?500000:emLuta()?34000:110000;verba=Math.min(teto,d>20.5?Math.max(12000,verba*.62):verba*1.05)};
/* primeira abertura: passa por todos os efeitos uma vez, atrás do menu */
let aquecido=0;
/* mostra o painel por trás da tela de carregamento: o navegador monta os cantos arredondados na primeira vez que os vê (até 350 ms) */
function ensaiaHud(on){const P=$('poderes');if(on)P.insertAdjacentHTML('beforeend',`<div class="fus ensaio" style="--c:#a878ff;--c2:#df793b">${foto_('furacao')}<small>9</small></div><div class="rec ensaio" style="--c:#a878ff">${foto_('talho')}<u>9</u><small>9</small></div><div class="no ensaio" style="--c:#a878ff">${foto_('talho')}<small>9</small></div>`);else for(const e of P.querySelectorAll('.ensaio'))e.remove()}
function aquece(){if(aquecido>7)return;aquecido++;if(aquecido===2)ensaiaHud(1);if(aquecido===8){ensaiaHud(0);pintaSala();document.body.classList.add('pronto');return}const X=cam.x+aquecido-4,Y=cam.y,e={k:'guarda',id:0,f:[0,1],esc:1.12,cs:0,r:.36,x:X,y:Y,hp:9,max:10,stun:1,fz:1,sh:1,po:1,bl:1,qu:1,ps:4,pm:9,vx:0,vy:0,flash:.1,fdx:1,fdy:0,flz:1,quebrada:1,ar:0};
 g.setTransform(cam.z,0,0,cam.z,VW/2-cam.X*C*cam.z,VH/2-cam.Y*C*cam.z);for(const f of[{k:'onda',r:2},{k:'bola',r:2},{k:'impacto',z:1,ang:1},{k:'choque',z:1,ang:1},{k:'brilho',src:e},{k:'rastro',src:G.p,ang:0,a:2.3,r:2,lado:1},{k:'rastro',mv:'salto',src:G.p,ang:0,a:2.3,r:2,lado:1},{k:'rastro',p:1,src:G.p,ang:0,a:2.3,r:2,lado:1},{k:'anelP',src:G.p},{k:'talho',ang:1,r:3},{k:'risco',X:X+2,Y},{k:'raio',X:X+2,Y},{k:'giro',r:2},{k:'fant',f:[0,1]},{k:'fant',f:[0,1],c:1},{k:'fantI',e},{k:'metade',e,s:1.12,ang:1,vx:0,vy:0},{k:'portal',r:1},{k:'poeira'},{k:'lascas'},{k:'eco',e:'corte'},{k:'puxa',src:e,r:4},{k:'txt',txt:'0123456789',z:1,u:0}])for(const t of[.05,.2,.35])desFx({x:X,y:Y,c:'#ffd98a',d:.4,t,...f});
 desInim(e);desInim({...e,fz:0,el:'veloz'});for(const h of[{forma:'circ',r:1,cai:1,cor:'rubro'},{forma:'arco',r:2,ab:2,ang:0,cor:'ouro'},{forma:'linha',L:9,w:1,ang:.5,cor:'rubro'},{forma:'anel',R:9,cor:'ouro',v:5}])for(const t of[.2,.55])desGolpe({x:X,y:Y,tel:.5,dur:.2,t,...h});
 for(const b of[{},{cometa:1,heroi:1},{lua:1,heroi:1},{lanca:1,heroi:1},{fogo:1}])desBala({x:X,y:Y,vx:3,vy:1,r:.3,c:'#ff8a2a',vida:1,...b});for(const k of['queima','racha','pingo'])pintaMancha(X,Y,k,0);aquecePoderes(X,Y);desAliado({x:X,y:Y,id:1,vx:0,f:[1,0]});desAliado({x:X,y:Y,tw:1,f:[1,0]});G.poças=[{x:X,y:Y,r:1,t:3,k:'x',c:'#a6ff3a'}];const m=G.map;G.map=m.map((l,y)=>l.map((c,x)=>'LRUD~^gphqk'[(x+y*3+aquecido)%11]));for(let i=0;i<8;i++)desBarreira('n',1,i);chaoVivo(0,0,W-1,H-1);G.map=m;G.poças=[];G.p.est='contra';desHeroi();G.p.est='livre';for(let i=0;i<30;i++)faiscas(X,Y,1,['#fff']);desBits(.01);bits=[];luzes=[]}
/* ================= CHÃO E MURALHAS ================= */
function ruido(){if(texRuido)return texRuido;const c=tela(256,256),x=c.getContext('2d'),d=x.createImageData(256,256);for(let i=0;i<d.data.length;i+=4){const px=i/4%256,py=i/1024|0;let v=128+(Math.random()-.5)*70+Math.sin(px*.0982+Math.sin(py*.0491)*2)*9;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}x.putImageData(d,0,0);return texRuido=c}
const mistura=(a,b,t)=>{const p=(s,i)=>parseInt(s.slice(i,i+2),16);return'#'+[1,3,5].map(i=>Math.round(p(a,i)*(1-t)+p(b,i)*t).toString(16).padStart(2,'0')).join('')};
let cortina=0;
function mudouSala(){cortina=1;campo=null;bits=[];if(typeof clima!=='undefined')semeia();if(!temV())for(const k of[...cacheS.keys()])if(k[0]==='T')cacheS.delete(k);cam.x=G.p.x;cam.y=G.p.y-2;AQ().trava=null;pintaSala();acende()}
/* ---- pedaços do mundo: cada área vira uma imagem, pintada um pouco por quadro e só quando vai aparecer ---- */
let pedacos=[];
const PEDMAX=()=>C>150?3:4;
/* com prazo (ms), primeiro anota as figuras que faltam e espera por elas; sem prazo, pinta tudo na hora */
function pintaArea(a,ms=1e9){let q=a.chao;if(q&&q.C===C&&q.pronto)return true;
 if(!q||q.C!==C){const c=tela((W+MX*2)*C,(H+MY+MB)*C);q=a.chao={c,x:c.getContext('2d'),C,tochas:[],pronto:0,ger:null};pedacos=pedacos.filter(p=>p!==a&&p.chao);pedacos.push(a);
  while(pedacos.length>PEDMAX()){const A=AQ(),l=pedacos.filter(p=>p!==A&&p!==a).sort((p,q)=>Math.hypot(q.x-A.x,q.y-A.y)-Math.hypot(p.x-A.x,p.y-A.y))[0];if(!l)break;l.chao.c.width=1;l.chao=null;pedacos=pedacos.filter(p=>p!==l)}}
 if(ms<1e8&&!q.ger&&temV()){const t0=performance.now();if(!q.falta){q.falta=new Map();q.ens=comEst(a,()=>ensaiaG())}
  if(q.ens){comEst(a,()=>{const o=g,t=tochas,l=luzes,b=bits;g=nada;ensaio=q.falta;luzes=[];bits=[];try{do{if(q.ens.next().done){q.ens=null;break}}while(performance.now()-t0<ms)}finally{ensaio=null;g=o;tochas=t;luzes=l;bits=b}});return false}
  for(const[k,f]of q.falta){if(cacheS.has(k)||(f.n=(f.n||0)+1)>40){q.falta.delete(k);continue}if(TRAB)return false;aosPoucos=true;try{comEst(a,f)}finally{aosPoucos=false}if(TRAB||performance.now()-t0>ms)return false}}
 comEst(a,()=>{const o=g,t=tochas,t0=performance.now();g=q.x;tochas=q.tochas;try{q.ger=q.ger||pintaG();do{if(q.ger.next().done){q.pronto=1;q.ger=null;break}}while(performance.now()-t0<ms)}finally{q.tochas=tochas;g=o;tochas=t}});return!!q.pronto}
const nada=tela(2,2).getContext('2d');
function* ensaiaG(){yield*pintaG();const f=G.foes,L=[];G.foes=[];try{coisasArea(L,0,0,W-1,H-1);coisasPassagem(L,0)}finally{G.foes=f}for(const q of L){q[1]();yield}}
function usaChao(){const q=AQ().chao;fundo=q.c;fctx=q.x;tochas=q.tochas}
function pintaSala(){const a=AQ();a.chao=null;pintaArea(a);usaChao()}
/* vizinhas na ordem em que devem aparecer: primeiro a do caminho */
function vizinhas(){const a=AQ(),r=rota();return Object.keys(a.l).filter(d=>vale(a,d)).sort((x,y)=>(y===r)-(x===r)).map(d=>[mundo.id[a.l[d]],d])}
/* a cada quadro, adianta um pouco do que vai aparecer: primeiro monta, depois pinta, depois prepara os inimigos. n: quantas vizinhas olhar. Devolve se havia o que fazer */
function adianta(ms,n=PEDMAX()-1){if(G.scr==='menu'||G.scr==='hub'||!mundo||!AQ())return false;for(const[b]of vizinhas().slice(0,Math.min(n,PEDMAX()-1))){if(!b.est){prepara(b);return true}if(!(b.chao&&b.chao.pronto&&b.chao.C===C)){pintaArea(b,ms);return true}if(!b.assado){b.assado=1;comEst(b,acendeInim);return true}}return false}
function trocouArea(a,b){pintaArea(b,12);usaChao();if((a.n-1)/20|0!==(b.n-1)/20|0)semeia()}
/* um segredo foi achado: abre a boca na pintura que já existe */
function abreNoChao(a,d){const q=a.chao;if(!q||!q.pronto)return;const o=g,t=tochas;g=q.x;g.save();g.translate(MX*C,MY*C);tochas=q.tochas;try{pintaVao(d,realm(),th())}finally{g.restore();q.tochas=tochas;g=o;tochas=t}usaChao()}
function* pintaG(){
 g.save();g.translate(MX*C,MY*C);
const T=th(),r=realm(),esc=mistura(T[2],'#07021a',.45);
 /* fora da arena: o corpo do castelo */
 g.fillStyle=esc;g.fillRect(-MX*C,-MY*C,(W+MX*2)*C,(H+MY+MB)*C);
 const VP_=temO()&&!!pedreira();if(!VP_)for(let y=-MY;y<H+MB;y++)for(let x=-MX-1;x<W+MX;x++){if(x>1&&x<W-2&&y>1&&y<H-2)continue;const u=(x+(y&1)*.5)*C,h=hsh(x,y,9);rr(u+2,y*C+2,C-4,C-4,C*.05,mistura(esc,T[2],.2+h*.5));g.fillStyle='#ffffff0a';g.fillRect(u+4,y*C+3,C-8,C*.04)}
 yield;
 /* piso */
 g.save();g.beginPath();g.rect(0,0,W*C,H*C);g.clip();g.fillStyle=T[1];g.fillRect(0,0,W*C,H*C);
 if(VP_){for(let x=0;x<W;x+=5.5)for(let y=0;y<H;y+=6.5){lajota(0,x,y,Math.min(5.5,W-x),Math.min(6.5,H-y),r,T,G.area%97);yield}}else for(let y=0;y<H;y+=2)for(let x=0;x<W;x+=2){if(x%6===0)yield;const h=hsh(x,y,77),m=r===1?3:r===6?(h<.6?0:3):r===3?(h<.7?1:0):r===4?3:h<.28?0:h<.46?1:h<.64?2:3;if(m===0)laje(x,y,r,T,2,2);if(m===1){laje(x,y,r,T,2,1);laje(x,y+1,r,T,2,1)}if(m===2){laje(x,y,r,T,1,2);laje(x+1,y,r,T,1,2)}if(m===3)for(const[a,b]of[[0,0],[1,0],[0,1],[1,1]])laje(x+a,y+b,r,T)}
 yield;if(!VP_)enfeite(r,T);yield;
 /* medalhão central */
 if(VP_){tapete(r);if(G.type==='chefe')circulo(W/2*C,(H/2+.2)*C,C*2.75,'#c9a04e');detritos()}
 else{const X=W/2*C,Y=(H/2+.2)*C,R0=C*2.5;g.globalAlpha=.55;g.lineWidth=C*.07;g.strokeStyle=T[2];for(const k of[1,.82,.5]){g.beginPath();g.arc(X,Y,R0*k,0,7);g.stroke()}g.lineWidth=C*.025;g.strokeStyle=T[5];g.globalAlpha=.4;for(const k of[.96,.86,.46]){g.beginPath();g.arc(X,Y,R0*k,0,7);g.stroke()}for(let i=0;i<24;i++){const a=i*Math.PI/12;poly([[X+Math.cos(a)*R0*.84,Y+Math.sin(a)*R0*.84],[X+Math.cos(a+.06)*R0*.94,Y+Math.sin(a+.06)*R0*.94],[X+Math.cos(a-.06)*R0*.94,Y+Math.sin(a-.06)*R0*.94]],T[5])}for(let i=0;i<8;i++){const a=i*Math.PI/4;poly([[X+Math.cos(a)*R0*.8,Y+Math.sin(a)*R0*.8],[X+Math.cos(a+.2)*R0*.52,Y+Math.sin(a+.2)*R0*.52],[X+Math.cos(a-.2)*R0*.52,Y+Math.sin(a-.2)*R0*.52]],i%2?T[3]:T[4])}const q=propChapa(ph(),R0*1.35,T[5]);g.globalAlpha=.34;g.drawImage(q.c,X-q.dx,Y-q.dy);g.globalAlpha=1}
 yield;for(let y=0;y<H;y++)for(let x=0;x<W;x++)especial(G.map[y][x],x,y,T);
 if(!ensaio)yield*lagoG();yield;
 /* sombra de contato das paredes */
 for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(G.map[y][x]==='#'&&x&&y&&x<W-1&&y<H-1){const q=g.createRadialGradient((x+.5)*C,(y+.7)*C,C*.3,(x+.5)*C,(y+.7)*C,C*1.15);q.addColorStop(0,'#070609cc');q.addColorStop(1,'#07060900');g.fillStyle=q;g.fillRect((x-1)*C,(y-1)*C,C*3,C*3.2)}
 /* sombra projetada de pilares e da muralha da esquerda, para o mesmo lado da sombra do herói */
 if(VG){g.save();for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const m=G.map[y][x];if(m!=='#'&&m!=='%')continue;poly([[x+.05,y+.92],[x+.95,y+.92],[x+1.78,y+.3],[x+1.78,y-.42],[x+.9,y-.5]].map(([a,b])=>[a*C,b*C]),'#05030c8c');sombraC(sprCoisa(m,x,y),x+.62,y+.72,.42)}g.restore();yield;
  poly([[.9,.9],[1.95,.9],...[...Array(H-1)].flatMap((_,i)=>[[i%2?1.62:1.98,i+1],[i%2?1.62:1.98,i+1.96]]),[.9,H]].map(([a,b])=>[a*C,b*C]),'#05030c78')}
 g.fillStyle=lg(0,C*.8,0,C*3.2,'#070609aa','#07060900');g.fillRect(0,C*.8,W*C,C*2.4);for(const[a,b]of[[C,C*2.3],[(W-1)*C,(W-2.3)*C]]){g.fillStyle=lg(a,0,b,0,'#07060999','#07060900');g.fillRect(Math.min(a,b),0,Math.abs(b-a),H*C)}
 g.restore();
 g.globalCompositeOperation='overlay';g.globalAlpha=.08;g.fillStyle=g.createPattern(ruido(),'repeat');yield;g.fillRect(-MX*C,-MY*C,(W+MX*2)*C,(H+MY+MB)*C);g.globalAlpha=1;g.globalCompositeOperation='source-over';
 yield*muralha(r,T);yield*beira();yield;
 /* objetos da fase: encostados no fundo e nas laterais */
 {const i=ph(),v=(x,y,s,f)=>{g.save();g.translate(x*C,y*C);el(0,C*.02,s*C*.42,s*C*.1,'#07060988');g.scale(f,1);prop(i,0,0,s*C);g.restore()};const n=(W-4.1)/8;for(const[k,s]of[[0,1.45],[2,1.25],[5,1.25],[7,1.45]])v(2.05+(k+.5)*n,1.24+.05*hsh(k,G.area),s,k>3?-1:1);for(let y=2.6;y<H-1;y+=2.7)for(const f of[-1,1]){if(AQ().l[f<0?'o':'l']&&y>VY0-.5&&y<VY1+2)continue;const h=hsh(y*9|0,f+3,G.area);v(f<0?-1.05-h*.5:W+1.05+h*.5,y+h*.6,1.5+h*.5,h>.5?1:-1)}}
 yield;{const a=AQ();for(const d in a.l)if(vale(a,d)||!mundo.id[a.l[d]].sec&&!(mundo.id[a.l[d]].n<G.ini))pintaVao(d,r,T)}
 g.restore()}
/* tapete gasto com bordado, na linha das portas */
function tapete(r){const K=[['#4a1220','#c69a4c'],['#231f4e','#b9b3d8'],0,0,0,['#5a2418','#d2a656'],0,['#2c1748','#c9a6f0']][r];if(!K)return;const x0=(VX0+.15)*C,w=3.7*C,y0=C*.9,h=(H-1.7)*C,[a,o]=K;
 g.save();g.fillStyle='#00000066';g.fillRect(x0-C*.05,y0,w+C*.14,h+C*.07);g.beginPath();g.rect(x0,y0,w,h);g.clip();g.fillStyle=lg(x0,0,x0+w,0,mistura(a,'#000000',.35),a,mistura(a,'#ffffff',.06),a,mistura(a,'#000000',.35));g.fillRect(x0,y0,w,h);
 g.strokeStyle=o;for(const[d,l,al]of[[.13,.045,.75],[.24,.016,.6],[.52,.022,.55]]){g.globalAlpha=al;g.lineWidth=C*l;for(const X of[x0+C*d,x0+w-C*d]){g.beginPath();g.moveTo(X,y0);g.lineTo(X,y0+h);g.stroke()}}
 g.lineWidth=C*.02;for(let y=y0+C*.3;y<y0+h;y+=C*.42)for(const X of[x0+C*.38,x0+w-C*.38]){g.globalAlpha=.6;g.beginPath();g.moveTo(X,y-C*.13);g.quadraticCurveTo(X+C*.1,y,X,y+C*.13);g.quadraticCurveTo(X-C*.1,y,X,y-C*.13);g.stroke()}
 for(let y=y0+C*1.1,i=0;y<y0+h;y+=C*1.9,i++){g.globalAlpha=.4;g.lineWidth=C*.025;const X=x0+w/2;for(const k of[1,.72]){g.beginPath();g.moveTo(X,y-C*.8*k);g.quadraticCurveTo(X+C*.18,y-C*.18,X+C*.8*k,y);g.quadraticCurveTo(X+C*.18,y+C*.18,X,y+C*.8*k);g.quadraticCurveTo(X-C*.18,y+C*.18,X-C*.8*k,y);g.quadraticCurveTo(X-C*.18,y-C*.18,X,y-C*.8*k);g.stroke()}}
 g.globalAlpha=.16;g.lineWidth=1;g.strokeStyle='#000000';g.beginPath();for(let y=y0;y<y0+h;y+=3){g.moveTo(x0,y);g.lineTo(x0+w,y)}g.stroke();
 for(let i=0;i<26;i++){const X=x0+hsh(i,1,G.area)*w,Y=y0+hsh(i,2,G.area)*h,R=C*(.2+hsh(i,3,G.area)*.6),q=g.createRadialGradient(X,Y,0,X,Y,R);q.addColorStop(0,i%3?'#0000004a':'#ffffff10');q.addColorStop(1,'#00000000');g.globalAlpha=1;g.fillStyle=q;g.fillRect(X-R,Y-R,R*2,R*2)}g.restore()}
/* círculo rúnico: metal incrustado na pedra; a luz dele é viva, em circuloVivo */
function runa(i,s){g.beginPath();for(let k=0;k<4;k++){const a=hsh(i,k,5),b=hsh(i,k,6),P=[[0,-1],[0,1],[-.6,-.4],[.6,-.4],[-.6,.5],[.6,.5],[0,0]];const u=P[a*7|0],v=P[(b*6|0)+((b*6|0)>=(a*7|0)?1:0)];g.moveTo(u[0]*s,u[1]*s);g.lineTo(v[0]*s,v[1]*s)}g.moveTo(0,-s);g.lineTo(0,s);g.stroke()}
function tracoC(R){for(const[k,l]of[[1,.02],[.95,.008],[.77,.008],[.73,.018],[.34,.012]]){g.lineWidth=R*l;g.beginPath();g.arc(0,0,R*k,0,7);g.stroke()}g.lineWidth=R*.009;for(const o of[0,Math.PI/4]){g.beginPath();for(let i=0;i<4;i++){const a=o+i*Math.PI/2;g.lineTo(Math.cos(a)*R*.73,Math.sin(a)*R*.73)}g.closePath();g.stroke()}
 g.lineCap='round';for(let i=0;i<20;i++){g.save();g.rotate(i*Math.PI/10);g.translate(0,-R*.86);g.lineWidth=R*.014;runa(i,R*.045);g.restore()}for(let i=0;i<8;i++){const a=i*Math.PI/4;g.beginPath();g.arc(Math.cos(a)*R*.73,Math.sin(a)*R*.73,R*.045,0,7);g.stroke()}}
function circulo(X,Y,R,c){g.save();g.translate(X,Y);g.scale(1,.8);for(const[d,k,a]of[[-.012,'#000000',.75],[.012,'#ffffff',.22],[0,'#a8843f',.6]]){g.save();g.translate(0,d*R);g.globalAlpha=a;g.strokeStyle=k;tracoC(R);g.restore()}g.restore()}
let circS=null;function circuloVivo(){if(!temO()||G.type!=='chefe')return;const c='#8f5cff',K=c+C;if(!circS||circS.K!==K){const n=Math.ceil(C*6.4),o=g;circS=tela(n,n);circS.K=K;g=circS.getContext('2d');g.translate(n/2,n/2);g.strokeStyle=c;for(const[b,a]of[[C*.16,.8],[C*.05,.9]]){g.shadowColor=c;g.shadowBlur=b;g.globalAlpha=a;tracoC(C*2.75)}g=o}
 const p=still?.2:.17+.07*Math.sin(tR*1.3)+(G.type==='chefe'?.1:0),n=circS.width;g.save();g.globalCompositeOperation='lighter';g.globalAlpha=p;g.drawImage(circS,W/2*C-n/2,(H/2+.2)*C-n*.4,n,n*.8);g.restore();luz(W/2,H/2+.2,4.6,'#b592ff',.35+p*.5)}
function laje(x,y,r,T,w=1,a=1){const h=hsh(x,y),h2=hsh(x,y,2),X=x*C,Y=y*C,b=C*.022,xd=(x+y)&1,lw=w*C,lh=a*C;
 let c=mistura(xd?T[0]:T[1],h>.5?T[3]:T[2],Math.abs(h-.5)*.5);c=mistura(c,'#6a6488',.16);if(r===1)c=xd?mistura(T[0],'#ffffff',.14):mistura(T[2],T[4],.5);
 rr(X,Y,lw+1,lh+1,0,mistura(T[2],'#070609',.4));
 const v=r===2||r===5?C*.13:r===3||r===6?C*.03:C*.06;rr(X+b,Y+b,lw-b*2,lh-b*2,v,lg(X,Y,X+lw,Y+lh,mistura(c,'#ffffff',.1),c,mistura(c,'#070609',.2)));
 g.lineWidth=C*.018;g.strokeStyle='#ffffff26';g.beginPath();g.moveTo(X+b+v,Y+b*1.8);g.lineTo(X+lw-b-v,Y+b*1.8);g.moveTo(X+b*1.8,Y+lh-b-v);g.lineTo(X+b*1.8,Y+b+v);g.stroke();
 g.strokeStyle='#07060966';g.beginPath();g.moveTo(X+b+v,Y+lh-b*1.8);g.lineTo(X+lw-b-v,Y+lh-b*1.8);g.moveTo(X+lw-b*1.8,Y+lh-b-v);g.lineTo(X+lw-b*1.8,Y+b+v);g.stroke();
 if(w*a>1&&r!==6&&r!==3){g.strokeStyle='#07060930';g.lineWidth=C*.02;g.beginPath();g.roundRect(X+C*.15,Y+C*.15,lw-C*.3,lh-C*.3,v);g.stroke();g.strokeStyle='#ffffff14';g.beginPath();g.roundRect(X+C*.165,Y+C*.165,lw-C*.3,lh-C*.3,v);g.stroke();if(w*a>2){const q=C*.32;poly([[X+C,Y+C-q],[X+C+q,Y+C],[X+C,Y+C+q],[X+C-q,Y+C]],'#07060928');poly([[X+C,Y+C-q*.7],[X+C+q*.7,Y+C],[X+C,Y+C+q*.7],[X+C-q*.7,Y+C]],T[5]+'30')}}
 if(w*a>1&&r===3)for(const q of[.18,.82])for(let k=.25;k<w;k+=.5){el(X+k*C,Y+lh*q,C*.035,C*.035,'#07060999');el(X+k*C-1,Y+lh*q-1.5,C*.024,C*.024,T[3])}
 for(let j=0;j<a;j++)for(let i=0;i<w;i++)grao(x+i,y+j,r,T)}
function grao(x,y,r,T){const h=hsh(x,y),h2=hsh(x,y,2),X=x*C,Y=y*C,b=C*.035,xd=(x+y)&1;
 for(let i=0;i<4;i++){g.fillStyle=hsh(x,y,20+i)>.5?'#ffffff14':'#07060922';g.beginPath();g.ellipse(X+C*(.15+.7*hsh(x,y,30+i)),Y+C*(.15+.7*hsh(x,y,40+i)),C*.02+C*.05*hsh(x,y,50+i),C*.02+C*.025*hsh(x,y,60+i),h*3,0,7);g.fill()}
 if(h2>.74&&r!==6){let a=X+C*(.1+h*.8),d=Y+C*.05;const P=[[a,d]];for(let i=0;i<5;i++){a+=(hsh(x,y,70+i)-.5)*C*.36;d+=C*.17;P.push([clamp(a,X+b,X+C-b),d])}for(const[w,k,s]of[[.035,'#07060988',0],[.012,'#ffffff44',.018]]){g.strokeStyle=k;g.lineWidth=C*w;g.lineJoin='round';g.beginPath();P.forEach(([p,q],i)=>i?g.lineTo(p+C*s,q+C*s):g.moveTo(p+C*s,q+C*s));g.stroke()}}
 if(r===3){for(const[p,q]of[[.14,.14],[.86,.14],[.14,.86],[.86,.86]]){el(X+C*p,Y+C*q,C*.045,C*.045,'#07060988');el(X+C*p-1,Y+C*q-1.5,C*.032,C*.032,T[3])}if(h>.82)for(let i=0;i<4;i++)rr(X+C*.24,Y+C*(.27+i*.13),C*.52,C*.05,C*.02,'#07060966')}
 if(r===6){g.strokeStyle=T[5];g.lineWidth=C*.018;g.globalAlpha=.34;if(h>.45){const y0=Y+C*(.25+.5*h2);g.beginPath();g.moveTo(X,y0);g.lineTo(X+C*.35,y0);g.lineTo(X+C*.55,y0+(h2>.5?-1:1)*C*.2);g.lineTo(X+C*.8,y0+(h2>.5?-1:1)*C*.2);g.stroke();el(X+C*.8,y0+(h2>.5?-1:1)*C*.2,C*.035,C*.035,T[5])}g.globalAlpha=1}
 if(r===7&&h>.6){g.globalAlpha=.6;el(X+C*h2,Y+C*h*.8,C*.018,C*.018,'#fff');g.globalAlpha=.22;g.strokeStyle='#fff';g.lineWidth=C*.012;g.beginPath();g.moveTo(X+C*h2,Y+C*h*.8);g.lineTo(X+C*(1-h2),Y+C*(1.1-h));g.stroke();g.globalAlpha=1}
 if(r===1&&xd){g.globalAlpha=.13;poly([[X+C*.1,Y+C*.62],[X+C*.62,Y+C*.1],[X+C*.8,Y+C*.1],[X+C*.1,Y+C*.8]],'#fff');g.globalAlpha=1}}
/* camadas soltas sobre o piso: neve, musgo, areia, raízes, ossos do reino */
function enfeite(r,T){
 const S=(i,k)=>hsh(i,k,90+r),borda=i=>{const q=S(i,1);return q<.4?[S(i,2)*W,1+S(i,3)*1.5]:q<.7?[1+S(i,2)*1.6,S(i,3)*H]:[W-1-S(i,2)*1.6,S(i,3)*H]};
 const nuvem=(n,c,a,m=1)=>{g.save();g.globalAlpha*=.22;for(let i=0;i<n;i++){const[x,y]=borda(i);for(let k=0;k<7;k++){const X=(x+(S(i,k+20)-.5)*1.3)*C,Y=(y+(S(i,k+30)-.5)*.7)*C,R0=C*(.12+S(i,k+40)*.42)*m,q=g.createRadialGradient(X,Y,0,X,Y,R0);q.addColorStop(0,c+a);q.addColorStop(.45,c+a);q.addColorStop(1,c+'00');g.fillStyle=q;g.fillRect(X-R0,Y-R0,R0*2,R0*2)}}g.restore()};
 if(r===0){nuvem(60,'#cfe2ff','4a');for(let i=0;i<34;i++){const x=S(i,5)*W*C,y=S(i,6)*H*C,l=C*(.2+S(i,7)*.35);g.strokeStyle='#ffffff40';g.lineWidth=C*.016;for(let k=0;k<6;k++){const a=k*1.047+i;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l*.8);g.moveTo(x+Math.cos(a)*l*.6,y+Math.sin(a)*l*.48);g.lineTo(x+Math.cos(a+.5)*l*.85,y+Math.sin(a+.5)*l*.68);g.stroke()}}}
 if(r===1){for(let i=0;i<40;i++){const x=S(i,5)*W*C,y=S(i,6)*H*C,s=C*(.06+S(i,7)*.16),a=S(i,8)*6;poly([[x+Math.cos(a)*s,y+Math.sin(a)*s],[x+Math.cos(a+2)*s*.7,y+Math.sin(a+2)*s*.7],[x+Math.cos(a+3.6)*s,y+Math.sin(a+3.6)*s]],['#ffffff88','#8fe8ff88','#ff8ae088'][i%3])}}
 if(r===2){nuvem(40,'#2f7a2a','77');for(let i=0;i<150;i++){const[x,y]=i%3?borda(i):[S(i,5)*W,S(i,6)*H],X=x*C,Y=y*C,h=C*(.1+S(i,7)*.22);for(let k=-1;k<2;k++){g.strokeStyle=i%2?'#7ad04a':'#2f8a3a';g.lineWidth=C*.03;g.beginPath();g.moveTo(X,Y);g.quadraticCurveTo(X+k*h*.3,Y-h*.6,X+k*h*.7,Y-h);g.stroke()}if(i%9===0){el(X,Y-h,C*.05,C*.05,'#ff8ae0');el(X,Y-h,C*.02,C*.02,'#fff27a')}}for(let i=0;i<7;i++){const x=S(i,1)*W*C,y=S(i,2)*H*C;for(const[w,c]of[[.13,'#07060966'],[.09,'#3a4a5a'],[.03,'#8aa0b0']]){g.strokeStyle=c;g.lineWidth=C*w;g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x+C*2,y-C,x+C*1.500,y+C*2,x+C*4,y+C*.6);g.stroke()}}}
 if(r===3){nuvem(30,'#1a0a0a','66');for(let i=0;i<60;i++){const x=S(i,5)*W*C,y=S(i,6)*H*C;el(x,y,C*.02+C*.05*S(i,7),C*.015+C*.03*S(i,7),i%4?'#1a0a0a99':'#ff8a2a99')}for(const y of[1.02,H-1.24])for(let x=1;x<W-1;x+=.5){poly([[x*C,(y+.2)*C],[(x+.25)*C,(y+.2)*C],[(x+.4)*C,y*C],[(x+.15)*C,y*C]],'#ffc23a99')}}
 if(r===4){nuvem(34,'#c9b98a','66');for(let i=0;i<26;i++){const[x,y]=borda(i+90);for(let k=0;k<3;k++){g.strokeStyle=['#ff7ab0','#ff9a5a','#7ae0c0'][(i+k)%3];g.lineWidth=C*.06;g.lineCap='round';g.beginPath();g.moveTo(x*C,y*C);g.quadraticCurveTo((x+(k-1)*.1)*C,(y-.2)*C,(x+(k-1)*.24)*C,(y-.32)*C);g.stroke()}}}
 if(r===5){nuvem(50,'#f0c878','77',1.3);for(let i=0;i<16;i++){const x=S(i,5)*W*C,y=S(i,6)*H*C;g.strokeStyle='#fff0c033';g.lineWidth=C*.025;for(let k=0;k<4;k++){g.beginPath();g.ellipse(x,y+k*C*.12,C*(1-.15*k),C*.16,0,3.3,6.1);g.stroke()}}}
 if(r===6){for(let i=0;i<14;i++){const x=S(i,5)*W*C,y=S(i,6)*H*C,q=g.createRadialGradient(x,y,0,x,y,C);q.addColorStop(0,'#0a0630cc');q.addColorStop(.75,'#0a063099');q.addColorStop(1,'#0a063000');g.save();g.translate(x,y);g.scale(1,.45);g.translate(-x,-y);g.fillStyle=q;g.fillRect(x-C,y-C,C*2,C*2);g.restore();g.globalAlpha=.25;el(x-C*.2,y-C*.05,C*.3,C*.06,T[5]);g.globalAlpha=1}}
 if(r===7){for(let i=0;i<22;i++){const x=S(i,5)*W*C,y=S(i,6)*H*C,s=C*(.1+S(i,7)*.22);el(x,y,s,s*.6,'#07060955');el(x,y+s*.12,s*.8,s*.42,'#ffffff18')}}}
/* textura de rachaduras que se repete (lava e água), feita uma vez: distância entre as duas pedras mais próximas */
const rachaC={};
function rachaT(k){if(rachaC[k])return rachaC[k];const N=192,n=k==='lava'?26:34,P=[...Array(n)].map((_,i)=>[hsh(i,1,7)*N,hsh(i,2,7)*N,hsh(i,3,7)]),c=tela(N,N),x=c.getContext('2d'),im=x.createImageData(N,N),d=im.data;
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){let a=1e9,b=1e9,q=0;for(const p of P){let u=Math.abs(p[0]-i),v=Math.abs(p[1]-j);if(u>N/2)u=N-u;if(v>N/2)v=N-v;const e=u*u+v*v;if(e<a){b=a;a=e;q=p[2]}else if(e<b)b=e}const f=Math.sqrt(b)-Math.sqrt(a)+(hsh(i>>1,j>>1,3)-.5)*1.6,o=(j*N+i)*4;
  if(k==='lava'){const h=clamp(1-f/7,0,1),s=.55+.45*q,m=Math.pow(h,1.6);d[o]=26*s+229*m;d[o+1]=17*s+130*m*m;d[o+2]=15*s+46*m*m*m;d[o+3]=255}
  else{const h=Math.pow(clamp(1-f/5,0,1),2);d[o]=170;d[o+1]=205;d[o+2]=212;d[o+3]=h*110}}
 x.putImageData(im,0,0);return rachaC[k]=c}
/* cola a textura num quadrado do mapa, com deslocamento em blocos; a textura cobre 3 blocos */
function colaT(c,X,Y,x,y,dx,dy){const N=c.width,e=3,q=N/e,u=(((x+dx)%e)+e)%e,v=(((y+dy)%e)+e)%e;for(let i=0;i<2;i++)for(let j=0;j<2;j++){const x0=i?0:u,y0=j?0:v,w=i?u+1-e:Math.min(1,e-u),h=j?v+1-e:Math.min(1,e-v);if(w<=.001||h<=.001)continue;g.drawImage(c,x0*q,y0*q,w*q,h*q,X+(i?1-w:0)*C,Y+(j?1-h:0)*C,w*C+1,h*C+1)}}
/* lago congelado: uma folha só para a sala, com margem irregular, geada na beira, trincas finas e reflexo */
/* só a caixa que tem gelo, em fatias de linhas */
function* lagoG(){if(!G.map.some(l=>l.includes('i')))return;if(temO()&&pedreira()){for(let x=0;x<W;x+=5.5)for(let y=0;y<H;y+=6.5){geloP(x,y,Math.min(5.5,W-x),Math.min(6.5,H-y));yield}return}const E=30,w=G.map[0].length,h=G.map.length,N=w*E,M=h*E;let i0=N,i1=0,j0=M,j1=0;G.map.forEach((l,y)=>[...l].forEach((m,x)=>{if(m==='i'){i0=Math.min(i0,x*E-E);i1=Math.max(i1,x*E+E*2);j0=Math.min(j0,y*E-E);j1=Math.max(j1,y*E+E*2)}}));if(i1<=i0)return;i0=Math.max(0,i0);j0=Math.max(0,j0);i1=Math.min(N,i1);j1=Math.min(M,j1);const c=tela(N,M),x=c.getContext('2d'),im=x.createImageData(N,M),d=im.data,I=(a,b)=>G.map[b]?.[a]==='i'?1:0,sv=(a,b,s)=>{const X=Math.floor(a),Y=Math.floor(b),u=a-X,v=b-Y,p=u*u*(3-2*u),q=v*v*(3-2*v);return(hsh(X,Y,s)*(1-p)+hsh(X+1,Y,s)*p)*(1-q)+(hsh(X,Y+1,s)*(1-p)+hsh(X+1,Y+1,s)*p)*q};
 for(let j=j0;j<j1;j++){if(j%14===0)yield;for(let i=i0;i<i1;i++){const u=i/E,v=j/E,a=u-.5,b=v-.5,X=Math.floor(a),Y=Math.floor(b),p=a-X,q=b-Y,o=I(X,Y)*(1-p)*(1-q)+I(X+1,Y)*p*(1-q)+I(X,Y+1)*(1-p)*q+I(X+1,Y+1)*p*q;if(!o)continue;const f=o+(sv(u*2.3,v*2.3,5)-.5)*.42+(sv(u*7,v*7,6)-.5)*.16,k=(f-.44)*5;if(k<=0)continue;
  const n=sv(u*.8+sv(u*2,v*2,8)*.7,v*.8,9),t1=1-Math.abs(sv(u*1.1+n*.8,v*1.1,11)*2-1),t2=1-Math.abs(sv(u*2.4,v*2.4+n,12)*2-1),tr=Math.pow(t1,34)*.8+Math.pow(t2,40)*.35,ge=Math.pow(clamp(1-k/1.9,0,1),1.6),br=Math.pow(clamp(.5+.5*Math.sin((u*1.1+v*2.1)+n*2.4),0,1),7)*.34,z=(j*N+i)*4,L=clamp(ge*.85+tr+br,0,1),F=.75+.4*n;
  d[z]=(24*F)*(1-L)+226*L;d[z+1]=(74*F)*(1-L)+244*L;d[z+2]=(118*F)*(1-L)+255*L;d[z+3]=clamp(k*2.4,0,1)*(168+70*L)}}
 x.putImageData(im,0,0);g.save();g.imageSmoothingQuality='high';g.globalAlpha=.4;g.drawImage(fumo(c),0,C*.05,w*C,h*C);g.globalAlpha=1;g.drawImage(c,0,0,w*C,h*C);g.restore()}
/* a mesma forma em preto, para a sombra da borda */
const fumo=c=>{const k=tela(c.width,c.height),x=k.getContext('2d');x.drawImage(c,0,0);x.globalCompositeOperation='source-in';x.fillStyle='#030a18';x.fillRect(0,0,k.width,k.height);return k};
function especial(m,x,y,T){if(ensaio)return;const X=x*C,Y=y*C;
 if('LRUD'.includes(m)){rr(X,Y,C+1,C+1,0,m==='L'||m==='R'?'#1d1c1b':'#10272e');if(m==='L'||m==='R'){for(const q of[.02,.9])rr(X,Y+C*q,C+1,C*.09,0,lg(X,0,X+C,0,'#4b4845','#8d8983','#4b4845'))}}
 if(m==='^'){rr(X+C*.12,Y+C*.12,C*.76,C*.76,C*.05,'#0f0d0ce6');g.strokeStyle='#ffffff1c';g.lineWidth=C*.02;g.strokeRect(X+C*.13,Y+C*.13,C*.74,C*.74);for(const[a,b]of[[.3,.3],[.7,.3],[.5,.5],[.3,.7],[.7,.7]]){el(X+C*a,Y+C*b,C*.085,C*.07,'#000');el(X+C*a,Y+C*b-1,C*.06,C*.045,'#2c2623')}}
 if(m==='~'){rr(X-C*.06,Y-C*.06,C*1.12,C*1.12,C*.2,'#1a0508')}}
/* paredes da borda, com altura, colunas, janelas, estandartes e tochas do reino */
let tochas=[];
/* coluna de pedra em volume; h em blocos */
const colunaV=(x,y,h)=>{const q=assaV(`K${ph()}|${h}|${C}`,C/100,()=>{const m=MO(),t=h*1.82;cxa([0,.16,0],[.62,.17,.4],.03,m.se);cxa([0,.4,0],[.52,.08,.36],.03,m.st);cone([0,t/2,0],t/2-.2,.42,.38,.03,m.st);for(let i=0;i<7;i++){const g=(i-3)*.5;cap([Math.sin(g)*.42,.5,Math.cos(g)*.42],[Math.sin(g)*.385,t-.4,Math.cos(g)*.385],.028,.026,m.se)}cxa([0,t-.24,0],[.54,.09,.4],.03,m.st);cxa([0,t-.08,0],[.64,.09,.46],.03,m.se)},{pitch:.12});g.drawImage(q.c,x*C+(OX(q)-50)*q.s,y*C+(OY(q)-90)*q.s)};
/* restos de batalha encostados nas bordas */
/* tapete de ossos: montes com centenas de peças e sangue velho por baixo; nas salas de chefe, cobre a arena */
function detritos(){const M=MO();for(let i=0;i<20;i++){const S=k=>hsh(i,k,G.area),q=S(1),x=q<.4?1.2+S(2)*(W-2.4):q<.7?1.3+S(2)*1.8:W-1.3-S(2)*1.8,y=q<.4?(S(3)>.5?1.5+S(4)*.8:H-1.5-S(4)*.7):1.5+S(3)*(H-3),t=S(5)*5|0,a=(S(6)*6|0);if(G.map[y|0]?.[x|0]!=='.')continue;
 const s=assaV(`X${t}|${a}|${ph()}|${C}`,C/100,()=>{if(t<2){rochaV(M,0,0,.26+.05*a);rochaV(M,.32,.12,.14);rochaV(M,-.26,.16,.1)}else if(t===2){eli([0,.1,0],[.1,.11,.12],M.os);cxa([0,.03,.08],[.055,.03,.045],.015,M.os);for(const k of[-1,1])eli([k*.042,.1,.1],[.028,.026,.03],M.br);cap([.18,.03,-.05],[.45,.03,.1],.028,.028,M.os);cap([.2,.03,.14],[.42,.04,-.1],.024,.024,M.os)}else if(t===3)osso([0,.05,0],[1.5,0,1.2],()=>ARMV.espada({...BASE_M(),lamina:M.fr,ouro:M.fr}));else osso([0,.02,0],[1.35,0,.3],()=>{cone([0,.03,0],.03,.33,.36,.01,M.me);eli([0,.05,0],[.1,.07,.1],M.fr)})},{yaw:a*1.05});sombraM(x*C,y*C,C*.42,C*.2,.6);g.drawImage(s.c,x*C+(OX(s)-50)*s.s,y*C+(OY(s)-90)*s.s)}}
function* muralha(r,T){const VP_=temO()&&!!pedreira();tochas=[];const alto=-2.6,cl=mistura(T[4],T[3],.25),md=T[4],es=mistura(T[2],'#070609',.3);
 /* topo e laterais */
 const topo=mistura(T[2],'#0b0a0d',.5);
 for(const[x,w]of[[-MX,MX+.95],[W-.95,MX+.95]]){g.fillStyle=topo;g.fillRect(x*C,-MY*C,w*C,(H+MY+MB)*C);const b=x<0?.95*C:(W-.95)*C;if(VP_)lajota(2,x,-MY,w,H+MY+MB,r,T,3);else for(let y=-MY;y<H+MB;y++){for(let k=0;k<4;k++){const u=x<0?(-k-.05+(y&1)*.5)*C:(W-.95+k-(y&1)*.5)*C;rr(u+2,y*C+2,C-4,C-4,C*.06,mistura(topo,md,.16+.22*hsh(k,y,5)-(k*.04)));g.fillStyle='#ffffff12';g.fillRect(u+C*.08,y*C+C*.05,C*.84,C*.03)}}rr(x<0?b-C*.2:b,-MY*C,C*.2,(H+MY+MB)*C,0,lg(b-C*.2,0,b+C*.2,0,es,cl,es));if(!VP_)for(let y=0;y<H;y++){rr(x<0?b-C*.24:b-C*.03,(y+.4)*C,C*.27,C*.2,C*.04,T[3]);el(x<0?b-C*.1:b+C*.1,(y+.5)*C,C*.04,C*.04,T[5])}}
 g.fillStyle=topo;g.fillRect(-MX*C,-MY*C,(W+MX*2)*C,(MY+alto+.2)*C);if(VP_){for(let x=-MX;x<W+MX;x+=6)lajota(2,x,-MY,Math.min(6,W+MX-x),MY+alto+.2,r,T,3)}else for(let x=-MX;x<W+MX;x++)for(let y=0;y<3;y++)rr((x+(y&1)*.5)*C+2,(-MY+y*.8)*C+2,C-4,C*.76,C*.06,mistura(topo,md,.14+.2*hsh(x,y,7)));
 yield;
 /* face do fundo */
 g.fillStyle=lg(0,alto*C,0,C,es,md,mistura(md,es,.4),es);g.fillRect(.95*C,alto*C,(W-1.9)*C,(1-alto)*C);
 if(VP_){for(let x=.95;x<W-.95;x+=5.05)lajota(1,x,alto,Math.min(5.05,W-.95-x),1-alto,r,T,8)}else for(let j=0;j<8;j++)for(let x=0;x<W+1;x++){const w=C,X=(x+(j&1)*.5+.45)*C,Y=(alto+.1+j*.44)*C;if(X<C*.95||X+w>(W-.95)*C)continue;const h=hsh(x,j,11);rr(X+1.500,Y+1.500,w-3,C*.44-3,C*.05,mistura(md,h>.5?cl:es,Math.abs(h-.5)*.75));g.fillStyle='#ffffff16';g.fillRect(X+C*.06,Y+C*.03,w-C*.12,C*.025);g.fillStyle='#07060933';g.fillRect(X+C*.04,Y+C*.39,w-C*.08,C*.03)}
 g.fillStyle=lg(0,alto*C,0,1*C,'#07060988','#07060900','#07060966');g.fillRect(.95*C,alto*C,(W-1.9)*C,(1-alto)*C);
 rr(.95*C,.72*C,(W-1.9)*C,C*.28,0,lg(0,.72*C,0,C,T[3],es));rr(.95*C,.66*C,(W-1.9)*C,C*.08,0,cl);rr(.95*C,alto*C,(W-1.9)*C,C*.2,0,lg(0,alto*C,0,(alto+.2)*C,T[3],md));
 for(let x=1;x<W-1;x+=.5)rr((x+.1)*C,(alto-.22)*C,C*.3,C*.24,C*.03,md);
 for(let i=0;i<9;i++){const x=2.05+i*(W-4.1)/8;
  yield;/* coluna */
  const L=x*C;if(VP_)colunaV(x,1.02,3.5);else rr(L-C*.3,(alto+.1)*C,C*.6,(1-alto-.1)*C,C*.05,lg(L-C*.3,0,L+C*.3,0,es,cl,T[3],md,es));if(!VP_){for(const k of[-.14,0,.14])rr(L+k*C-C*.012,(alto+.5)*C,C*.024,C*2.5,0,'#07060955');rr(L-C*.38,(alto+.02)*C,C*.76,C*.3,C*.05,lg(0,alto*C,0,(alto+.3)*C,T[3],md));rr(L-C*.38,.62*C,C*.76,C*.42,C*.05,lg(0,.6*C,0,C,T[3],es));el(L,(alto+.17)*C,C*.07,C*.07,T[5])}
  if(i%2===0&&i!==4){const Y=-.55;rr(L-C*.05,Y*C,C*.1,C*.34,C*.02,'#2a1a14');poly([[L-C*.17,Y*C-C*.02],[L+C*.17,Y*C-C*.02],[L+C*.1,Y*C+C*.14],[L-C*.1,Y*C+C*.14]],'#6b3a26');tochas.push([x,Y-.08])}}
 for(let i=0;i<8;i++){const x=(2.05+(i+.5)*(W-4.1)/8),L=x*C;yield;if([1,3,4,6].includes(i)){/* janela */
   const w=C*.58,y0=(alto+.5)*C,h=C*1.75;g.beginPath();g.moveTo(L-w,y0+h);g.lineTo(L-w,y0+w);g.arc(L,y0+w,w,Math.PI,0);g.lineTo(L+w,y0+h);g.closePath();g.fillStyle=es;g.fill();g.save();g.beginPath();const v=w*.84;g.moveTo(L-v,y0+h*.96);g.lineTo(L-v,y0+w);g.arc(L,y0+w,v,Math.PI,0);g.lineTo(L+v,y0+h*.96);g.closePath();g.clip();vista(r,T,L,y0,w,h,i);g.restore();g.beginPath();g.moveTo(L-v,y0+h*.96);g.lineTo(L-v,y0+w);g.arc(L,y0+w,v,Math.PI,0);g.lineTo(L+v,y0+h*.96);g.closePath();g.strokeStyle=mistura(T[3],'#ffffff',.2);g.lineWidth=C*.05;g.stroke();g.lineWidth=C*.035;g.strokeStyle=es;g.beginPath();g.moveTo(L,y0+w*.15);g.lineTo(L,y0+h*.96);g.moveTo(L-v,y0+h*.55);g.lineTo(L+v,y0+h*.55);g.stroke()}
  else{/* estandarte */const a=(alto+.45)*C,b=C*.42;rr(L-b*1.15,a-C*.05,b*2.3,C*.08,C*.03,'#7a6238');poly([[L-b,a],[L+b,a],[L+b,a+C*1.75],[L,a+C*2.08],[L-b,a+C*1.75]],lg(L-b,a,L+b,a+C*2,corT(T[5],.6,.5),corT(T[5],.5,.2)));poly([[L-b*.82,a+C*.1],[L+b*.82,a+C*.1],[L+b*.82,a+C*1.68],[L,a+C*1.93],[L-b*.82,a+C*1.68]],'#07060944');{const q=propChapa(ph(),C*.78,'#ffe9b0');g.drawImage(q.c,L-q.dx,a+C*.86-q.dy)};for(const k of[-.5,0,.5])rr(L+b*k-1,a,2,C*1.7,0,'#ffffff18')}}
 yield;/* parapeito da frente */
 g.fillStyle=topo;g.fillRect(-MX*C,(H-.98)*C,(W+MX*2)*C,(MB+1)*C);if(VP_){for(let x=-MX;x<W+MX;x+=6)lajota(2,x,H-.98,Math.min(6,W+MX-x),MB+1,r,T,3)}else for(let x=-MX;x<W+MX;x++)for(let y=0;y<4;y++)rr((x+(y&1)*.5)*C+2,(H-.9+y*.9)*C+2,C-4,C*.86,C*.06,mistura(topo,md,.2+.2*hsh(x,y,8)-y*.03));if(VP_)rr(0,(H-1.04)*C,W*C,C*.26,0,lg(0,(H-1.04)*C,0,(H-.78)*C,mistura(T[4],T[3],.3),es,'#070609'));else rr(0,(H-1.02)*C,W*C,C*.16,0,lg(0,(H-1)*C,0,(H-.86)*C,T[3],es));if(!VP_)for(let x=.5;x<W;x+=1.5)el(x*C,(H-.94)*C,C*.04,C*.04,T[5]);
 g.fillStyle=lg(0,(H-.3)*C,0,(H+MB)*C,'#07060900','#070609');g.fillRect(-MX*C,(H-.3)*C,(W+MX*2)*C,(MB+1)*C);g.fillStyle=lg(0,-MY*C,0,(alto-.2)*C,'#070609','#07060922');g.fillRect(-MX*C,-MY*C,(W+MX*2)*C,(MY+alto-.2)*C);for(const[a,b]of[[-MX,-.4],[W+MX,W+.4]]){g.fillStyle=lg(a*C,0,b*C,0,'#070609','#07060900');g.fillRect(Math.min(a,b)*C,-MY*C,Math.abs(b-a)*C,(H+MY+MB)*C)}}
/* o que dá altura à beira da sala: ameias, braseiros acesos e, na frente, o objeto da fase entre eles */
const ameiaV=(x,y)=>{const q=assaV(`Y${ph()}|${C}`,C/100,()=>{const m=MO();cxa([0,.3,0],[.74,.32,.42],.05,m.se);cxa([0,.66,0],[.8,.08,.48],.03,m.st)});sombraM((x+.12)*C,y*C,C*.62,C*.26,.8);g.drawImage(q.c,x*C+(OX(q)-50)*q.s,y*C+(OY(q)-90)*q.s)};
const braseiroV=(x,y)=>{const q=assaV(`B${ph()}|${C}`,C/100,()=>{const m=MO();cxa([0,.1,0],[.42,.11,.42],.03,m.se);cone([0,.55,0],.42,.2,.13,.03,m.st);cone([0,1.06,0],.13,.16,.42,.03,m.fe);anel([0,1.18,0],.42,.045,m.ou);for(let i=0;i<4;i++){const a=i*1.571+.78;cap([Math.sin(a)*.42,1.14,Math.cos(a)*.42],[Math.sin(a)*.5,1.42,Math.cos(a)*.5],.035,.012,m.fe)}eli([0,1.17,0],[.34,.07,.34],LZ('#ff7a2a',.8))});sombraM((x+.1)*C,y*C,C*.5,C*.22,.9);sombraC(q,x,y,.45);g.drawImage(q.c,x*C+(OX(q)-50)*q.s,y*C+(OY(q)-90)*q.s);if(!ensaio)tochas.push([x,y-.78])};
function* beira(){if(!VG)return;const a=AQ(),tem=d=>a.l[d]!=null,meio=x=>tem('s')&&x>VX0-1&&x<VX1+1,lado=(d,y)=>tem(d)&&y>VY0-2.2&&y<VY1+1;
 for(const d of['o','l'])for(let y=1.7;y<H-1.2;y+=1.55)if(!lado(d,y))ameiaV(d==='o'?.42:W-.42,y);yield;
 for(const d of['o','l'])for(const y of[4.05,H-3.3])if(!lado(d,y))braseiroV(d==='o'?.62:W-.62,y);yield;
 const n=Math.round((W-2)/1.9);for(let i=0;i<=n;i++){const x=1+i*(W-2)/n;if(!meio(x))ameiaV(x,H-.34);if(i%6===5)yield}
 for(const x of[4.2,W/2-5.4,W/2+5.4,W-4.2])if(!meio(x))braseiroV(x,H-.12);yield;
 for(const[x,s]of[[6.9,1.2],[W-6.9,1.2],[1.9,1.35],[W-1.9,1.35]]){sombraM(x*C,(H+.02)*C,C*.7,C*.25,.8);prop(ph(),x*C,(H+.05)*C,s*C)}}
/* corredor que liga duas áreas: piso de verdade, com a parede cortada e colunas na boca */
function pintaVao(d,r,T){const es=mistura(T[2],'#070609',.3),cl=mistura(T[4],T[3],.25),md=T[4],VP_=temO()&&!!pedreira(),col=(x,y,h)=>{if(VP_){colunaV(x,y,h);return}const L=x*C;rr(L-C*.3,(y-h)*C,C*.6,h*C,C*.05,lg(L-C*.3,0,L+C*.3,0,es,cl,T[3],md,es));rr(L-C*.38,(y-h-.08)*C,C*.76,C*.3,C*.05,lg(0,(y-h)*C,0,(y-h+.3)*C,T[3],md));rr(L-C*.38,(y-.36)*C,C*.76,C*.42,C*.05,lg(0,(y-.4)*C,0,y*C,T[3],es));el(L,(y-h+.07)*C,C*.07,C*.07,T[5])};
 const V=d==='n'||d==='s',X=V?VX0:d==='l'?W-1:-MX,Y=d==='n'?-MY:d==='s'?H-1:VY0,w=V?4:MX+1,h=V?(d==='n'?MY+1:MB+1):3;
 g.save();g.beginPath();g.rect(X*C,Y*C,w*C,h*C);g.clip();rr(X*C,Y*C,w*C,h*C,0,T[1]);if(VP_)lajota(0,X,Y,w,h,r,T,G.area%97);else for(let y=Y;y<Y+h;y++)for(let x=X;x<X+w;x++)laje(x,y,r,T);
 /* faixa gasta no meio e sombra das paredes */
 if(V){g.fillStyle=lg(VX0*C,0,VX1*C,0,'#070609bb','#07060922','#07060900','#07060922','#070609bb');g.fillRect(X*C,Y*C,w*C,h*C)}else{g.fillStyle=lg(0,VY0*C,0,VY1*C,'#070609cc','#07060933','#07060900','#07060900','#07060966');g.fillRect(X*C,Y*C,w*C,h*C)}
 const ex=d==='n'?-MY:d==='s'?H+MB:d==='o'?-MX:W+MX;/* soleira na divisa das duas */if(V){const u=d==='n'?ex:ex-.14;rr(VX0*C,u*C,4*C,C*.14,0,T[3]);rr(VX0*C,(u+.05)*C,4*C,C*.03,0,T[5])}else{const u=d==='o'?ex:ex-.14;rr(u*C,VY0*C,C*.14,3*C,0,T[3]);rr((u+.05)*C,VY0*C,C*.03,3*C,0,T[5])}
 g.restore();
 if(d==='n'){for(const k of[VX0,VX1]){g.fillStyle=lg((k-.14)*C,0,(k+.14)*C,0,es,cl,es);g.fillRect((k-.1)*C,-MY*C,C*.2,(MY-2.6)*C)}col(VX0-.24,1,3.5);col(VX1+.24,1,3.5);for(const x of[VX0-.24,VX1+.24]){rr(x*C-C*.05,-.55*C,C*.1,C*.34,C*.02,'#2a1a14');poly([[x*C-C*.17,-.57*C],[x*C+C*.17,-.57*C],[x*C+C*.1,-.41*C],[x*C-C*.1,-.41*C]],'#6b3a26');tochas.push([x,-.63])}}
 if(d==='s')for(const x of[VX0-.26,VX1+.26]){g.fillStyle=es;g.fillRect((x<W/2?VX0-.1:VX1-.02)*C,(H-1)*C,C*.12,(MB+1)*C);col(x,H-.35,1.15)}
 if(!V){/* parede cortada: a face aparece por cima do corredor */const x0=d==='l'?W-.95:-MX,x1=d==='l'?W+MX:.95;g.fillStyle=lg(0,(VY0-1.8)*C,0,VY0*C,es,md,es);g.fillRect(x0*C,(VY0-1.8)*C,(x1-x0)*C,1.8*C);if(VP_)lajota(1,x0,VY0-1.8,x1-x0,1.8,r,T,8);else for(let j=0;j<4;j++)for(let x=x0-1;x<x1;x++){const a=Math.max(x0,x+(j&1)*.5),b=Math.min(x1,x+1+(j&1)*.5);if(b-a<.12)continue;rr(a*C+1.5,(VY0-1.72+j*.43)*C,(b-a)*C-3,C*.4,C*.05,mistura(md,hsh(x|0,j,31)>.5?cl:es,.3));g.fillStyle='#ffffff16';g.fillRect(a*C+C*.05,(VY0-1.69+j*.43)*C,(b-a)*C-C*.1,C*.025)}
  rr(x0*C,(VY0-1.92)*C,(x1-x0)*C,C*.18,0,lg(0,(VY0-1.92)*C,0,(VY0-1.74)*C,T[3],md));rr(x0*C,(VY0-.2)*C,(x1-x0)*C,C*.2,0,lg(0,(VY0-.2)*C,0,VY0*C,T[3],es));rr(x0*C,(VY1-.02)*C,(x1-x0)*C,C*.16,0,lg(0,VY1*C,0,(VY1+.16)*C,T[3],es));const c=d==='l'?W-.72:.72;col(c,VY0+.02,1.95);col(c,VY1+.5,1.1);tochas.push([c,VY0-1.25])}}
/* o que se vê pelas janelas */
function vista(r,T,L,y,w,h,i){const P=[['#1a2a6a','#8fd0ff'],['#3a1a7a','#ff9ae0'],['#0a4a3a','#d8ff8a'],['#4a0a1a','#ff9a3a'],['#04305a','#3ad0d8'],['#6a2a4a','#ffd07a'],['#12083a','#ff4ad8'],['#05021a','#3a2a8a']][r].map(c=>corT(c,.4,.55));g.fillStyle=lg(0,y,0,y+h,P[0],P[1]);g.fillRect(L-w,y,w*2,h);
 for(let k=0;k<(r===7?26:9);k++){el(L-w+hsh(i,k,3)*w*2,y+hsh(i,k,4)*h*.7,C*.012+C*.012*hsh(i,k,5),C*.012+C*.012*hsh(i,k,5),'#ffffffcc')}
 if(r===7||r===5)el(L+w*.25,y+h*.35,w*.42,w*.42,r===7?'#c8b8ff':'#fff0b0');for(let k=0;k<5;k++){const b=C*(.14+.1*hsh(i,k,6)),x=L-w+k*w*.45,t=y+h*(.45+.3*hsh(i,k,7));if(r===2)el(x,y+h,b*2,h*.45,'#063a2a');else if(r===5)poly([[x-b*2,y+h],[x+b,t+h*.1],[x+b*4,y+h]],'#8a4a3a');else{g.fillStyle=mistura(P[0],'#070609',.45);g.fillRect(x,t,b*1.5,h);poly([[x-b*.2,t],[x+b*.75,t-b*1.4],[x+b*1.7,t]],mistura(P[0],'#070609',.45));if(k%2)rr(x+b*.5,t+b,b*.35,b*.5,1,'#ffd98a')}}}
/* marcas permanentes */
function pintaMancha(x,y,k,a){if(!fctx||x<1||y<1||x>W-1||y>H-1)return;const o=g;g=fctx;g.save();g.translate((MX+x)*C,(MY+y)*C);
 if(k==='queima'){const R0=C*rnd(.5,.9),q=g.createRadialGradient(0,0,0,0,0,R0);q.addColorStop(0,'#05010fa0');q.addColorStop(.5,'#05010f66');q.addColorStop(1,'#05010f00');g.scale(1,.7);g.fillStyle=q;g.beginPath();g.arc(0,0,R0,0,7);g.fill();g.fillStyle='#ff7a2a88';for(let i=0;i<7;i++){const b=rnd(0,6.3),d=rnd(0,R0*.7);g.fillRect(Math.cos(b)*d,Math.sin(b)*d,C*.02,C*.02)}}
 if(k==='racha'){g.scale(1,.75);for(let i=0;i<8;i++){let b=i*.785+rnd(-.3,.3),X=0,Y=0;g.strokeStyle='#05010fbb';g.beginPath();g.moveTo(0,0);for(let j=0;j<4;j++){b+=rnd(-.4,.4);X+=Math.cos(b)*C*rnd(.08,.24);Y+=Math.sin(b)*C*rnd(.08,.24);g.lineTo(X,Y)}g.lineWidth=C*.028;g.stroke();g.strokeStyle='#ffffff30';g.lineWidth=C*.008;g.stroke()}}
 if(k==='pingo'){for(let i=0;i<2;i++)el(rnd(-.3,.3)*C,rnd(-.1,.3)*C,C*rnd(.02,.06),C*rnd(.015,.035),'#8a0f35aa')}
 g.restore();g=o}
/* ================= PARTÍCULAS DE CLIMA ================= */
let clima=[];const CL=[{n:90,c:['#fff','#cfeeff'],v:[-.5,1.5],s:.045},{n:46,c:['#ffb0f0','#9ff0ff','#fff'],v:[.15,-.25],s:.06,q:1},{n:70,c:['#eaff7a','#8be04a','#ff9ae0'],v:[.25,-.35],s:.04,g:1},{n:80,c:['#ff8a1f','#ffd21f','#ff4a1a'],v:[.2,-1.3],s:.035,g:1},{n:60,c:['#bff4ff','#7fe0ff'],v:[.05,-.8],s:.06,b:1},{n:120,c:['#ffe2a0','#fff0c8'],v:[2.6,.3],s:.03},{n:80,c:['#7fd0ff','#ff5fd8'],v:[-.3,8],s:.018,l:1},{n:80,c:['#fff','#cbbdff','#ffd86a'],v:[-.12,-.12],s:.035,g:1}];
function semeia(){const q=CL[realm()];clima=[...Array(still?0:q.n*.5|0)].map(()=>({x:rnd(0,1),y:rnd(0,1),p:rnd(.6,1.5),f:rnd(0,7),c:pick(q.c)}))}
/* partícula redonda já pronta por cor: copiar é bem mais leve que traçar um círculo por quadro */
const pontosC={},pontoC=c=>{let d=pontosC[c];if(!d){d=pontosC[c]=tela(48,48);const x=d.getContext('2d');x.fillStyle=c;x.beginPath();x.arc(24,24,21.5,0,7);x.fill()}return d};
function desClima(dt){const q=CL[realm()],vw=VW/C,vh=VH/C;g.save();g.setTransform(1,0,0,1,0,0);for(const p of clima){p.f+=dt*2;p.x+=((q.v[0]+Math.sin(p.f)*.3)*p.p*dt)/vw;p.y+=q.v[1]*p.p*dt/vh;const x=((p.x-cam.x*p.p/vw)%1+1)%1*VW,y=((p.y-cam.y*p.p/vh)%1+1)%1*VH,s=q.s*C*p.p;g.globalAlpha=.35+.35*Math.sin(p.f*1.7);
  if(q.l){g.strokeStyle=p.c;g.lineWidth=s;g.beginPath();g.moveTo(x,y);g.lineTo(x+C*.02,y-C*.35*p.p);g.stroke()}else if(q.b){g.strokeStyle=p.c;g.lineWidth=C*.01;g.beginPath();g.arc(x,y,s,0,7);g.stroke();el(x-s*.3,y-s*.3,s*.2,s*.2,'#fff')}else if(q.q){g.save();g.translate(x,y);g.rotate(p.f);poly([[-s,0],[0,-s*1.4],[s,0],[0,s*.7]],p.c);g.restore()}else{const d=pontoC(p.c),z=s*1.12;g.drawImage(d,x-z,y-z,z*2,z*2)}}
 g.globalAlpha=1;g.restore()}
/* ================= LUZ ================= */
let luzes=[],luzP=[],LX=0,LY=0,amA=null;const luz=(x,y,r,c,a=1)=>luzes.push([x+LX,y+LY,r*1.05,c,a*.8]);
/* cada luz forte da cena projeta a sombra de pilar, caixote e corpo: num mapa à parte, a luz é pintada, a sombra recortada e o resultado somado */
const luzSom=tela(8,8),lsx=luzSom.getContext('2d');
function somaLuzes(L,s,ox,oy){const w=luzC.width,h=luzC.height,aw=w*3;if(luzSom.width!==aw||luzSom.height!==h){luzSom.width=aw;luzSom.height=h}
 const F=L.map(l=>[l,l[4]*l[2]]).filter(q=>q[1]>1.5&&q[0][2]>1.7).sort((a,b)=>b[1]-a[1]).slice(0,IN.toque?2:5),S=new Set,K=[],R=[];let ax=0;
 /* as luzes ficam lado a lado na mesma tela: ler e escrever nela uma vez por quadro, e não uma por luz, é o que a deixa barata */
 for(const[l,f]of F){const z=l[2]*s,x0=ox+l[0]*s,y0=oy+l[1]*s,a=Math.max(0,x0-z|0),b=Math.max(0,y0-z|0),W1=Math.min(w,Math.ceil(x0+z))-a,H1=Math.min(h,Math.ceil(y0+z))-b;if(W1<1||H1<1){S.add(l);continue}if(ax+W1>aw)continue;S.add(l);R.push([l,f,a,b,W1,H1,ax]);ax+=W1+1}
 for(const l of L)if(!S.has(l))glow(ox+l[0]*s,oy+l[1]*s,l[2]*s,l[3],l[4]);if(!R.length)return;
 for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++)if('#%cVZzT'.includes(G.map[y][x]))K.push([x+.5,y+.55,.42,2.6]);
 for(const e of G.foes)if(e.hp>0)K.push([e.x,e.y+.1,e.r*.8,boss(e)?4:1.7]);K.push([G.p.x,G.p.y+.1,.24,1.7]);
 g=lsx;g.clearRect(0,0,aw,h);
 for(const[[X,Y,r,c,a],f,a0,b0,W1,H1,px]of R){const x0=ox+X*s,y0=oy+Y*s,z=r*s;g.save();g.translate(px-a0,-b0);g.beginPath();g.rect(a0,b0,W1,H1);g.clip();glow(x0,y0,z,c,a);
  /* luz que acaba de nascer entra com a sombra fraca: nada pula na tela */g.globalCompositeOperation='destination-out';g.globalAlpha=.75*clamp((f-1.5)/1.6,0,1);g.fillStyle='#000';g.beginPath();
  for(const[kx,ky,kr,al]of K){const dx=kx-X,dy=ky-Y,d=Math.hypot(dx,dy);if(d<kr+.25||d>r)continue;const nx=-dy/d,ny=dx/d,q=Math.min(al,r-d+.6),u=dx/d*q,v=dy/d*q,b=kr*(1+q/d*.7);
   g.moveTo(x0+(dx+nx*kr)*s,y0+(dy+ny*kr)*s);g.lineTo(x0+(dx+u+nx*b)*s,y0+(dy+v+ny*b)*s);g.lineTo(x0+(dx+u-nx*b)*s,y0+(dy+v-ny*b)*s);g.lineTo(x0+(dx-nx*kr)*s,y0+(dy-ny*kr)*s);g.closePath()}
  g.fill();g.restore()}
 g=lc;g.save();g.globalAlpha=1;g.globalCompositeOperation='lighter';for(const[,,a0,b0,W1,H1,px]of R)g.drawImage(luzSom,px,0,W1,H1,a0,b0,W1,H1);g.restore()}
let luzQ=0;/* quadro em que o mapa de luz foi pintado: o acabamento só usa mapa fresco */
let camA=1;const camF={x:0,y:0,z:0,bx:0,by:0,b:null};
function aplicaLuz(){const s=C*cam.z/(6*SS),ox=VW/(12*SS)-cam.X*s,oy=VH/(12*SS)-cam.Y*s,esc=tec('escuro'),am=esc?['#5c6270','#5c5c6a','#586258','#665a54','#566270','#645c50','#5a5964','#5a5c6a'][realm()]:mistura(['#a3b4d6','#b8aee0','#a2c4a4','#d0a090','#8fbcd0','#dcbc92','#aca2dc','#a8a6e0'][realm()],'#0c0a24',.21);luzQ=tR;
 amA=amA?amA.map((v,i)=>v+(parseInt(am.slice(1+i*2,3+i*2),16)-v)*.05):[0,1,2].map(i=>parseInt(am.slice(1+i*2,3+i*2),16));const amb=`rgb(${amA.map(Math.round)})`;
 lc.setTransform(1,0,0,1,0,0);lc.globalCompositeOperation='source-over';lc.globalAlpha=1;lc.fillStyle=amb;lc.fillRect(0,0,luzC.width,luzC.height);
 const o=g;g=lc;
 /* as sombras saem de somaLuzes */
 lc.globalAlpha=1;somaLuzes(luzes,s,ox,oy);g=o;luzP=luzes.filter(l=>l[4]>.12&&l[3][0]==='#'&&l[3].length>=7).sort((a,b)=>b[4]*b[2]-a[4]*a[2]).slice(0,10);luzes=[];
 g.save();g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='multiply';g.drawImage(luzC,0,0,VW,VH);g.restore()}
/* ================= AVISOS DE GOLPE ================= */
let hach=null;function hachura(){if(hach)return hach;const c=tela(24,24),x=c.getContext('2d');x.strokeStyle='#e2281c';x.lineWidth=5;for(const k of[-24,0,24]){x.beginPath();x.moveTo(k-4,28);x.lineTo(k+28,-4);x.stroke()}return hach=g.createPattern(c,'repeat')}
function forma(h,k=1){g.beginPath();const X=h.x*C,Y=h.y*C;if(h.forma==='circ')g.arc(X,Y,h.r*C*k,0,7);else if(h.forma==='arco'){g.moveTo(X,Y);g.arc(X,Y,h.r*C*k,h.ang-h.ab/2,h.ang+h.ab/2);g.closePath()}else if(h.forma==='linha'){const c=Math.cos(h.ang),s=Math.sin(h.ang),w=h.w/2*C,L=h.L*C*k;g.moveTo(X-s*w,Y+c*w);g.lineTo(X-s*w+c*L,Y+c*w+s*L);g.lineTo(X+s*w+c*L,Y-c*w+s*L);g.lineTo(X+s*w,Y-c*w);g.closePath()}else if(h.forma==='anel'){if(h.vao&&!h.heroi)g.arc(X,Y,Math.max(.1,(h.raio||.4))*C,h.vao+.5,h.vao-.5+TAU);else g.arc(X,Y,Math.max(.1,(h.raio||.4))*C,0,7)}}
function desGolpe(h){if(h.forma==='sala')return desSala(h);if(h.oculto)return;const q=clamp(h.t/(h.tel||.01),0,1),ru=h.cor==='rubro',c=ru?'#e2281c':op.contraste?'#3fc8ff':'#ffcf3a',on=h.t>=h.tel;g.save();
 if(h.heroi){if(h.forma==='linha'&&on){const a=1-(h.t-h.tel)/h.dur;g.globalCompositeOperation='lighter';for(const[w,k,al]of[[1,h.c||'#8a4dff',.5],[.55,h.c||'#a878ff',.8],[.22,'#ffffff',1]]){const w0=h.w;h.w=w0*w*a*1.3;forma(h);h.w=w0;g.globalAlpha=al*a;g.fillStyle=k;g.fill()}}if(h.forma==='anel'){forma(h);g.globalCompositeOperation='lighter';g.globalAlpha=.8*(1-h.raio/h.R);g.lineWidth=C*.35;g.strokeStyle='#ff8a2a';g.stroke();g.lineWidth=C*.1;g.strokeStyle='#fff';g.stroke()}g.restore();return}
 if(!on){if(h.forma==='anel'){g.globalAlpha=.35+q*.5;g.strokeStyle=c;g.lineWidth=C*.06;h.raio=.5+q*.8;forma(h);g.stroke();h.raio=.2;g.restore();return}
  forma(h);g.globalAlpha=.10+.16*q;g.fillStyle=c;g.fill();if(ru){g.globalAlpha=.2+.2*q;g.fillStyle=hachura();g.fill()}g.globalAlpha=.25+.3*q;forma(h,Math.max(.02,q));g.fillStyle=c;g.fill();
  forma(h);g.globalAlpha=.55+.45*q;g.lineWidth=C*(q>.78?.075:.04);g.strokeStyle=q>.78&&(tR*30|0)%2?'#fff':c;g.lineJoin='round';g.stroke();
  if(h.cai){const y=(1-q)*-7;g.globalAlpha=1;const X=h.x*C,Y=(h.y+y)*C;glow(X,Y,C*.9,ru?'#ff5a1c':c,.9);el(X,Y,C*.26,C*.26,'#3a1a2a');el(X-C*.06,Y-C*.07,C*.12,C*.12,'#ffb01f');luz(h.x,h.y+y,1.6,'#ff7a2a',.6)}}
 else{const a=h.fixo?.8:clamp(1-(h.t-h.tel)/Math.max(.14,h.dur),0,1);g.globalCompositeOperation='lighter';
  if(h.forma==='anel'){forma(h);g.globalAlpha=clamp(1.4-h.raio/h.R,0,1);for(const[w,k]of[[.5,c+'66'],[.26,c],[.08,'#ffffff']]){g.lineWidth=C*w;g.strokeStyle=k;g.stroke()}luz(h.x,h.y,h.raio+1.5,c,.4)}
  else if(h.forma==='arco'){if(!h.arde)lamina(h.x,h.y,h.ang,h.ab*1.25,h.r*1.02,.16+.84*(1-a),1,ru?'#e2281c':'#ffb84a',.95,h.r*.36);luz(h.x,h.y,h.r*1.6,c,.8*a)}
  else if(!h.nulo){forma(h);g.globalAlpha=.42*a;g.fillStyle=h.c||(ru?'#ff3a4a':'#ffc24a');g.fill();if(h.forma==='linha'){const w0=h.w;h.w*=.45*a+.05;forma(h);h.w=w0;g.globalAlpha=a;g.fillStyle='#fff';g.fill();luz(h.x+Math.cos(h.ang)*h.L*.3,h.y+Math.sin(h.ang)*h.L*.3,h.L*.5,c,.5)}else luz(h.x,h.y,(h.r||1)*1.6,c,.8*a)}}
 g.restore()}
/* lâmina: o arco luminoso de um corte */
function lamina(x,y,ang,ab,r,q,lado,c,a=1,esp=.42){g.save();g.translate(x*C,y*C);g.scale(1,.86);g.globalCompositeOperation='lighter';const e=1-Math.pow(1-clamp(q*1.6,0,1),3),f=clamp(q*1.5-.5,0,1),A=ang-lado*ab/2+lado*ab*f,B=ang-lado*ab/2+lado*ab*e,n=22;
 for(const[k,cor,al]of[[1,c,.55],[.62,c,.8],[.28,'#ffffff',1]]){g.beginPath();for(let i=0;i<=n;i++){const z=A+(B-A)*i/n;g.lineTo(Math.cos(z)*r*C,Math.sin(z)*r*C)}for(let i=n;i>=0;i--){const z=A+(B-A)*i/n,w=Math.sin(i/n*2.6)*esp*k;g.lineTo(Math.cos(z)*(r-w)*C,Math.sin(z)*(r-w)*C)}g.closePath();g.globalAlpha=al*a;g.fillStyle=cor;g.fill()}g.restore()}
const corH=()=>G.viva>0?'#ffe27a':skinH().a;
/* ================= PERSONAGENS ================= */
let manchaS=null;const sombraM=(X,Y,rx,ry,a)=>{if(!manchaS){manchaS=tela(64,64);const x=manchaS.getContext('2d'),q=x.createRadialGradient(32,32,2,32,32,32);q.addColorStop(0,'#000000ff');q.addColorStop(.45,'#000000bb');q.addColorStop(1,'#00000000');x.fillStyle=q;x.fillRect(0,0,64,64)}const o=g.globalAlpha;g.globalAlpha=o*a;g.drawImage(manchaS,X-rx,Y-ry,rx*2,ry*2);g.globalAlpha=o};
const sombra=(x,y,r,a=.5)=>{if(VG){sombraM(x*C+r*C*.35,(y+.1)*C,r*C*1.75,r*C*.72,Math.min(1,a*1.25));return}g.globalAlpha=a;el(x*C+r*C*.12,(y+.16)*C,r*C*1.12,r*C*.5,'#070609');g.globalAlpha=1};
/* sombra do próprio corpo deitada no chão, para o lado oposto da luz */
const sombraC=(q,x,y,a=.42)=>{if(!VG)return;const m=sombraD(q),s=q.s;g.save();g.translate(x*C,y*C);g.transform(1,0,-.62,.4,0,0);g.globalAlpha=a;g.drawImage(m,(OX(q)-50)*s,(OY(q)-90)*s,q.c.width,q.c.height);g.restore()};
/* mola do corpo dos comuns e do herói: menos faixas que a dos vilões */
const molaC=(o,vx,puxa=0)=>{const m=molaB(o),dt=clamp(tR-m.t,0,.05);m.t=tR;m.n=6;if(!mexe()){m.x=m.v=0;return m}m.v+=((clamp(-vx*.03,-.16,.16)+puxa-m.x)*170-m.v*13)*dt;m.x=clamp(m.x+m.v*dt,-.3,.3);return m};
let dobraE=null;/* corpo de vilão que dobra: ver chefe-vivo.js */
function desInim(e){
 if(e.nasce>0||e.some)return;const b=boss(e),q=sprInim(e),pe=e.y+.18+(b?.4:.1),alt=(e.ar||0)+(e.voa?.35+Math.sin(tR*5+e.id)*.08:0);sombra(e.x,pe-.14,e.r*(b?1.3:1.15)*(1-alt*.12),.55-alt*.08);
 const mov=Math.hypot(e.vx,e.vy),pas=mexe()?Math.sin(e.anda*5):0,idle=mexe()?Math.sin(tR*3.2+e.id)*.02:0;let sx=1-idle,sy=1+idle+Math.abs(pas)*.05*(mov>.4),rot=clamp(e.vx*.022,-.12,.12)+pas*.035*(mov>.4),dx=0,dy=-Math.abs(pas)*.06*(mov>.4);
 const h=G.golpes.find(h=>h.src===e&&!h.solto&&h.t<h.tel);if(h&&!h.exp){const z=h.t/h.tel;sx+=.1*z;sy-=.1*z;dx-=e.f[0]*.16*z;dy-=e.f[1]*.1*z;if(z>.6)dx+=rnd(-.02,.02)}
 if(e.golpeT>0){const z=e.golpeT/.2;dx+=e.f[0]*.35*z;dy+=e.f[1]*.25*z;sx+=.08*z;sy-=.03*z;rot+=e.f[0]*.25*z}if(e.gira)sx*=Math.cos(tR*22);if(e.pisca)sx=sy=1+.14*Math.abs(Math.sin(tR*18));
 if(e.flash>0){const z=e.flash/.11;dx+=(e.fdx||0)*.14*z;dy+=(e.fdy||0)*.1*z;sx+=.14*z*e.flz;sy-=.12*z*e.flz}if(e.stun>0&&!(e.fz>0))rot+=Math.sin(tR*9)*.09;
 if(FIG[e.k]&&VG){if(!e.gira){sx=1+(sx-1)*.18;sy=1+(sy-1)*.18}rot*=.3;dy*=.2}rot+=cedeI(e);
 if(e.el)glow(e.x*C,(e.y-.2)*C,C*1.5,ELITE[e.el][2],.45+Math.sin(tR*5)*.1);
 if(realm()%6<2&&!alt)poeS(q,e.x,pe+.06,{sy:-.55,a:.1});
 const cor=e.flash>.03?'#ffe2c0':e.fz>0?'#bfeeff':e.pisca&&(tR*14|0)%2?'#ff5a4a':e.imune>0&&b?'#ffd98a':e.tom||null;
 sombraC(q,e.x+dx+alt*.5,pe-.04-alt*.2,.42-alt*.1);
 if(b)sombraM(e.x*C,(pe-.05)*C,C*2.1,C*1.05,.7);
 const mD=dobraE||(VG&&!e.gira?molaC(e,e.vx,e.flash>0?(e.fdx||0)*.16:e.golpeT>0?e.f[0]*.12:0):null);(mD?(q,x,y,o)=>poeDobra(q,x,y,mD,o):poeS)(q,e.x+dx,pe+dy-alt,{sx,sy,rot,a:e.k==='reflexo'?.92:1,cor,ca:.5});
 if(e.guarda>0){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.7;g.strokeStyle='#7fd0ff';g.lineWidth=C*.06;g.beginPath();g.arc(e.x*C,(e.y-.25)*C,C*.85,0,7);g.stroke();glow(e.x*C,(e.y-.25)*C,C*1.4,'#7fd0ff',.5);g.restore()}
 if(e.cs>0){g.save();g.globalAlpha=.6;g.strokeStyle='#9ae8ff';g.lineWidth=C*.04;g.beginPath();for(let i=0;i<=6;i++)g.lineTo((e.x+Math.cos(i*1.0472+tR)*(e.r+.35))*C,(e.y-.25+Math.sin(i*1.0472+tR)*(e.r+.3))*C);g.stroke();g.restore()}
 if(e.fz>0){g.globalAlpha=.92;geloPe(e.x*C,pe*C,C*e.r*1.15);g.globalAlpha=1}
 const cab=e.y-e.esc*.95-alt;if(e.stun>0&&!(e.fz>0))for(let i=0;i<3;i++){const a=tR*4+i*2.1;el((e.x+Math.cos(a)*e.r)*C,(cab+Math.sin(a)*.12)*C,C*.045,C*.035,'#d4c292')}
 if(e.sh>0&&mexe()&&(tR*20|0)%3===0)zigue(e.x+rnd(-.4,.4),e.y-rnd(0,.8),e.x+rnd(-.4,.4),e.y-rnd(0,.8),'#ffe27a',.03);if(e.po>0&&Math.random()<.12)bits.push({x:e.x+rnd(-.3,.3),y:e.y,z:.4,u:0,v:0,w:1.3,l:1,d:1.6,c:'#a6ff3a',s:.05,q:0,r:0,leve:1});if(e.qu>0&&Math.random()<.25)bits.push({x:e.x+rnd(-.3,.3),y:e.y,z:.3,u:0,v:0,w:2.5,l:1,d:2.2,c:pick(['#ff8a2a','#ffd34d']),s:.06,q:0,r:0,leve:1});
 if(!b&&(e.hp<e.max||e.el)){const w=.9*e.esc,x=e.x-w/2;rr(x*C-2,cab*C-2,w*C+4,C*.09+4,3,'#0a0318dd');rr(x*C,cab*C,w*C*Math.max(0,e.hp/e.max),C*.09,2,e.el?ELITE[e.el][2]:'#ff5f7a');if(e.ps>1)rr(x*C,(cab+.11)*C,w*C*Math.min(1,e.ps/e.pm),C*.035,1,'#ffd21f')}
 if(e.quebrada>0&&!e.executada&&dist(e,G.p)<5){const z=1+.12*Math.sin(tR*12);g.save();g.translate(e.x*C,(cab-.35)*C);g.scale(z,z);rotulo('EXECUTAR','#ffd21f',.24);g.restore()}
 if(b)luz(e.x,e.y-.6,5,'#e8d8c0',.75)}
const letra=s=>Math.max(13,Math.round(s*C));
const rotulo=(t,c,s)=>{g.font=`${letra(s)}px "Bahnschrift","DIN Alternate",sans-serif`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='miter';g.miterLimit=2;g.lineWidth=letra(s)*.2;g.strokeStyle='#0a0710';g.strokeText(t,0,0);g.fillStyle=c;g.fillText(t,0,0)};
const estrela=(x,y,r,c)=>{const p=[];for(let i=0;i<10;i++){const a=i*.6283-1.57,q=i%2?r*.45:r;p.push([x+Math.cos(a)*q,y+Math.sin(a)*q])}poly(p,c)};
function zigue(x,y,X,Y,c,w){const n=Math.max(3,Math.hypot(X-x,Y-y)*2.2|0),P=[];for(let i=0;i<=n;i++){const q=i/n,j=i&&i<n?.22:0;P.push([(x+(X-x)*q+rnd(-j,j))*C,(y+(Y-y)*q+rnd(-j,j))*C])}g.save();g.globalCompositeOperation='lighter';g.lineJoin='round';for(const[k,cor,a]of[[4,c,.3],[1.8,c,.8],[.8,'#fff',1]]){g.globalAlpha=a;g.lineWidth=C*w*k;g.strokeStyle=cor;g.beginPath();P.forEach(([a,b],i)=>i?g.lineTo(a,b):g.moveTo(a,b));g.stroke()}g.restore()}
function desHeroi(){
 const p=G.p,q=sprHeroi(p),pe=p.y+.24,c=corH();
 desCarga(p);
 /* stamina nos pés, só enquanto não está cheia */
 if(p.sta<staMax()&&p.est!=='morto')for(let i=0;i<staMax();i++){const k=clamp(p.sta-i,0,1),X=(p.x+(i-(staMax()-1)/2)*.2-.08)*C,Y=(p.y+.52)*C;g.globalAlpha=.75;g.fillStyle='#0a0420';g.fillRect(X-C*.015,Y-C*.015,C*.19,C*.09);g.globalAlpha=k<1?.6:1;g.fillStyle=p.sta<1?'#ff5f7a':'#b8f06a';g.fillRect(X,Y,C*.16*k,C*.06);g.globalAlpha=1}if(emG()){if(p.est==='morto'){sombra(p.x,p.y+.16,.5,.5);poeS(sprHeroi(p,0,'r0'),p.x-.35,pe-.12,{rot:-1.45,sx:.96,sy:.96,cor:'#4a4460',ca:.45});socorro(p,Math.max(0,...outrosG().map(o=>o.rev&&o.rev[0]===GR.eu?o.rev[1]:0)),minhaCor());return}anelJ(p,minhaCor())}if(p.est==='morto'){const z=clamp(1-p.t*.7,0,1);if(z>0)poeS(q,p.x,pe,{sx:1+.4*(1-z),sy:z,a:z});return}
 const mov=Math.hypot(p.vx,p.vy),pas=mexe()&&p.est==='livre'?Math.sin(p.anda*4.6):0,id=mexe()?Math.sin(tR*4)*.025:0;let sx=1-id,sy=1+id+Math.abs(pas)*.06*(mov>1),rot=clamp(p.vx*.018,-.14,.14),dy=-Math.abs(pas)*.09*(mov>1),a=1,dx=0;
 if(p.veu>0)a=.38+.08*Math.sin(tR*8);if(p.est==='esq'){const z=1-p.t/.3;sx=1+.28*z*Math.abs(Math.cos(p.dir))-.1*z;sy=1-.2*z;rot=Math.cos(p.dir)*.35*z;a=.8}
 if(p.est==='dor')rot=Math.sin(p.t*40)*.15;if(p.at){const z=Math.min(1,p.t*p.at.v/p.at.s.d);dx=Math.cos(p.at.ang)*.12*Math.sin(z*3.1);sx+=.06*Math.sin(z*3.1);rot+=Math.cos(p.at.ang)*.12*Math.sin(z*3.1)}
 if(p.inv>0&&p.est!=='esq'&&p.est!=='exec'&&(tR*22|0)%2)a=.55;
 if(VG){sx=1+(sx-1)*.12;sy=1+(sy-1)*.12;rot*=.3;if(p.at)dx=0;const o={sx,sy,rot,dx,dy:0};balancoH(p,o);({sx,sy,rot,dx,dy}=o)}
 sombra(p.x,pe-.08,.4,.6);if(realm()%6<2)poeS(q,p.x,pe+.05,{sy:-.55,a:.12});auraHeroi(0);
 const am=()=>{if(VG)return;const w=sprArma();let ang=p.ang+.95,r=.42,esc=1;if(p.at){const s=p.at.s,z=clamp(p.t*p.at.v/s.d,0,1),l=p.at.i%2?-1:1,e=1-Math.pow(1-clamp(z*1.9,0,1),3);if(s.r&&!s.p)ang=p.at.ang+l*(-s.a/2+Math.min(6.3,s.a)*e);else{ang=p.at.ang;r=.25+.55*Math.sin(Math.min(1,z*1.4)*3.14)}esc=1.12}else if(p.est==='contra'){ang=p.ang-1.35+p.t*3;r=.5;esc=1.1}else if(p.est==='exec'){ang=p.ang+(p.t<.12?-2.2:1.6);r=.55;esc=1.3}
  g.save();g.translate((p.x+dx+Math.cos(ang)*r)*C,(p.y-.22+dy+Math.sin(ang)*r*.8)*C);g.rotate(ang+Math.PI/2);g.scale(esc,esc);const s=w.s;g.drawImage(w.c,(BX-50)*s,(BY-50)*s);g.restore()};
 if(p.est!=='esq')sombraC(q,p.x+dx,pe+dy-.02);const tras=Math.sin(p.at?p.at.ang:p.ang)<-.25;if(tras)am();
 (VG&&p.est==='livre'&&!p.at?(q,x,y,o)=>poeDobra(q,x,y,molaC(p,p.vx),o):poeS)(q,p.x+dx,pe+dy,{sx,sy,rot,a,cor:p.est==='dor'?'#ff5f7a':G.viva>0?'#ffe27a':G.pausaMundo>0?'#b9a0ff':null,ca:p.est==='dor'?.6:.22});if(!tras)am();
 g.save();g.globalCompositeOperation='lighter';
 if(p.est==='contra'){const z=p.t<=p.jan?1:clamp(1-(p.t-p.jan)/.15,0,1),pf=p.t<PERF;g.globalAlpha=z*.9;g.strokeStyle=pf?'#ffe27a':'#2ff3ff';g.lineWidth=C*(pf?.11:.06);g.beginPath();g.arc(p.x*C,(p.y-.2)*C,C*.78,p.ang-1.25,p.ang+1.25);g.stroke();g.globalAlpha=z*.25;g.fillStyle=pf?'#ffe27a':'#2ff3ff';g.beginPath();g.moveTo(p.x*C,(p.y-.2)*C);g.arc(p.x*C,(p.y-.2)*C,C*.78,p.ang-1.25,p.ang+1.25);g.fill()}
 if(p.rip){const z=clamp(p.rip.t/.9,0,1);g.globalAlpha=.9;g.strokeStyle='#fff';g.lineWidth=C*.05;g.beginPath();g.arc(p.x*C,(p.y-.2)*C,C*.92,-1.57,-1.57+z*TAU);g.stroke()}
 if(G.foco){glow(p.x*C,(p.y-.2)*C,C*1.1,'#9d6bff',.55)}if(G.shield)for(let i=0;i<G.shield;i++){const a=tR*1.8+i*TAU/G.shield;g.globalAlpha=.9;const x=(p.x+Math.cos(a)*.78)*C,y=(p.y-.2+Math.sin(a)*.5)*C;poly([[x,y-C*.14],[x+C*.1,y],[x,y+C*.14],[x-C*.1,y]],'#9ae8ff')}
 for(let i=0;i<Math.floor(G.shards);i++){const a=-tR*2.4+i*TAU/Math.floor(G.shards);glow((p.x+Math.cos(a)*.62)*C,(p.y-.25+Math.sin(a)*.36)*C,C*.13,'#ff8a3a',.8)}
 auraHeroi(1);G.ecos.forEach((t,i)=>{const a=tR*1.2+i*2.1,x=(p.x+Math.cos(a)*1.02)*C,y=(p.y-.3+Math.sin(a)*.55)*C;glow(x,y,C*.42,ECO[t][1],.9);g.globalAlpha=1;poly([[x,y-C*.12],[x+C*.09,y],[x,y+C*.12],[x-C*.09,y]],'#fff')});g.restore();
 if(mexe()&&Math.random()<(mov>3?.55:.1))bits.push({x:p.x-p.vx*.04+rnd(-.2,.2),y:p.y+.1,z:rnd(.2,.7),u:-p.vx*.12,v:-p.vy*.12,w:1.6,l:1,d:1.7,c:pick([c,'#d9c4ff','#8a4dff']),s:rnd(.03,.06),q:0,r:0,leve:1});
 luz(p.x,p.y-.2,5.2+Math.sin(tR*9)*.15,'#ffb86a',.95);luz(p.x,p.y-.2,2.2,'#fff0d0',.7);if(G.viva>0&&mexe())faiscas(p.x+rnd(-.3,.3),p.y,1,['#ffe27a','#ff8a2a'],2)}
function desAliado(a){sombra(a.x,a.y,.2);const X=a.x*C,Y=a.y*C;if(a.tw){rr(X-C*.24,Y-C*.1,C*.48,C*.28,C*.06,lg(X-C*.24,0,X+C*.24,0,'#8a4a2a','#d98a5a','#5a2418'));g.save();g.translate(X,Y-C*.26);const k=Math.atan2(a.f[1],a.f[0]);g.rotate(k);rr(-C*.1,-C*.1,C*.48,C*.2,C*.05,lg(0,-C*.1,0,C*.1,'#e8ecf8','#6a6280'));el(C*.38,0,C*.05,C*.08,'#1a0515');g.restore();el(X,Y-C*.26,C*.17,C*.17,rg(X,Y-C*.26,C*.17,'#efe4ff','#8a4dff','#34147a'));glow(X,Y-C*.26,C*.5,'#ff8a2a',.6)}
 else{const o=Math.sin(tR*7+a.id)*C*.05;flame(X,Y-C*.1+o,C*.3,tR*1000+a.id*90,G.cls);if(!VG){el(X,Y-C*.14+o,C*.2,C*.19,rg(X,Y-C*.14+o,C*.2,'#f4ecff','#a878ff','#4a1fb0'));for(const k of[-1,1])el(X+k*C*.07+a.vx*.6,Y-C*.15+o,C*.032,C*.05,'#3b0f12')}luz(a.x,a.y,1.4,'#ffb01f',.7)}}
/* ================= EFEITOS ================= */
function desFx(f){const q=f.t/f.d,X=f.x*C,Y=f.y*C,s=1-q;g.save();
 switch(f.k){
 case'onda':{const r=f.r*(1-Math.pow(1-q,3))*C;g.globalCompositeOperation='lighter';for(const[w,c,a]of[[.34,f.c,.35],[.16,f.c,.8],[.05,'#ffffff',1]]){g.globalAlpha=a*s;g.lineWidth=C*w*s+1;g.strokeStyle=c;g.beginPath();g.ellipse(X,Y,r,r*.82,0,0,7);g.stroke()}luz(f.x,f.y,f.r*1.2,f.c,.7*s);break}
 case'bola':{g.globalCompositeOperation='lighter';const r=f.r*C*(.5+.5*Math.sqrt(q)),m=Math.min(1,3.2/f.r);for(let i=0;i<7;i++){const a=i*.9+f.x*9,d=r*.45*q;glow(X+Math.cos(a)*d,Y+Math.sin(a)*d,r*.75*s+4,i%2?f.c:'#ffd98a',.75*s*m)}glow(X,Y,r*Math.sqrt(m),'#ffffff',.8*s*s*m);luz(f.x,f.y,f.r*2.2,f.c,s*Math.sqrt(m));break}
 case'impacto':{g.translate(X,Y);g.rotate((f.ang||0)+.3);g.globalCompositeOperation='lighter';const r=C*.95*f.z*(.4+.6*q);for(let i=0;i<8;i++){g.rotate(TAU/8+(i%3)*.12);const L=r*(i%2?.62:1.15);poly([[L*.2,-C*.075*s*f.z],[L,0],[L*.2,C*.075*s*f.z]],i%2?f.c:'#ffffff')}glow(0,0,r*.8,f.c,.8*s);luz(f.x,f.y,1.8*f.z,f.c,s);break}
 case'choque':{g.translate(X,Y);g.rotate(f.ang);g.globalCompositeOperation='lighter';const r=C*2.1*f.z;g.globalAlpha=s;for(const k of[-1,1]){poly([[0,-C*.12*s],[C*.05,k*r*(.4+q)],[0,C*.12*s]],'#fff');poly([[-C*.1*s,0],[k*r*.6*(.4+q),k*r*.6*(.4+q)*.6],[C*.1*s,0]],f.c)}glow(0,0,r*.42,f.c,.6*s);glow(0,0,r*.16,'#ffffff',.9*s);luz(f.x,f.y,5*f.z,f.c,.7*s);break}
 case'brilho':{const e=f.src;if(e.hp<=0)break;const x=(e.x+e.f[0]*e.r)*C,y=(e.y-.35*e.esc+e.f[1]*.2)*C,z=Math.sin(q*3.14)*C*(boss(e)?.95:.62);g.globalCompositeOperation='lighter';for(const a of[0,1.571]){g.save();g.translate(x,y);g.rotate(a+q*.5);poly([[-z,0],[0,-z*.09],[z,0],[0,z*.09]],'#fff');g.restore()}glow(x,y,z*.8,'#ffcf3a',.9);break}
 case'rastro':desRastro(f,q);break;case'anelP':{const p=f.src;g.globalCompositeOperation='lighter';g.globalAlpha=1-q;g.strokeStyle='#fff';g.lineWidth=C*.05*(1-q);g.beginPath();g.arc(p.x*C,(p.y-.2)*C,C*(1.25-.8*q),0,7);g.stroke();break}
 case'talho':{g.translate(X,Y);g.rotate(f.ang);g.globalCompositeOperation='lighter';const L=f.r*C*Math.min(1,q*7),w=C*.2*Math.pow(s,1.6);poly([[-L,0],[0,-w],[L,0],[0,w]],'#ff5f7a');poly([[-L*1.1,0],[0,-w*.45],[L*1.1,0],[0,w*.45]],'#fff');luz(f.x,f.y,5,'#ffffff',s);break}
 case'risco':{g.globalCompositeOperation='lighter';const A=Math.atan2(f.Y-f.y,f.X-f.x),w=C*.13*(f.z||1)*s,n=[-Math.sin(A)*w,Math.cos(A)*w];g.globalAlpha=s;poly([[X,Y],[f.X*C+n[0],f.Y*C+n[1]],[f.X*C-n[0],f.Y*C-n[1]]],f.c);poly([[X,Y],[f.X*C+n[0]*.35,f.Y*C+n[1]*.35],[f.X*C-n[0]*.35,f.Y*C-n[1]*.35]],'#fff');luz(f.X,f.Y,3,f.c,.7*s);break}
 case'raio':zigue(f.x,f.y,f.X,f.Y,'#ffd24a',.045*s+.01);luz(f.X,f.Y,3,'#ffe27a',s);break;
 case'giro':for(const k of[0,2.1,4.2])lamina(f.x,f.y,q*9+k,1.9,f.r*(.6+.4*q),.5,1,f.c||'#2ff3ff',s,.5);break;
 case'fant':{const p=G.p,o=p.f;p.f=f.f;const w=sprHeroi(p);p.f=o;g.globalCompositeOperation='lighter';poeS(w,f.x,f.y+.24,{a:0});g.globalAlpha=.5*s;g.drawImage(branco(w,f.c?'#9d6bff':corH()),X+(OX(w)-50)*w.s,Y+.24*C+(OY(w)-90)*w.s);break}
 case'fantI':poeS(sprInim(f.e),f.x??f.e.x,f.e.y+.28,{a:.5*s,cor:'#9ae8ff',ca:.8});break;
 case'metade':{const w=sprInim({...f.e,esc:f.s,cs:0});for(const k of[-1,1]){g.save();const d=q*1.5;g.translate((f.x+f.vx*d*1.3-Math.sin(f.ang)*k*d*.7)*C,(f.y+.28+f.vy*d+Math.cos(f.ang)*k*d*.5-Math.sin(q*3)*.5)*C);g.rotate(k*q*1.3);g.globalAlpha=clamp(1.7*s,0,1);const m=.45*f.s*C;g.beginPath();g.save();g.translate(0,-m);g.rotate(f.ang);g.rect(-C*4,k>0?0:-C*4,C*8,C*4);g.restore();g.clip();g.drawImage(w.c,(OX(w)-50)*w.s,(OY(w)-90)*w.s);if(q<.45){g.globalAlpha=(1-q/.45)*.9;g.drawImage(branco(w),(OX(w)-50)*w.s,(OY(w)-90)*w.s)}g.restore()}break}
 case'portal':{const r=f.r*C*Math.min(1,q*3)*(q>.8?(1-q)*5:1);g.translate(X,Y+C*.1);g.scale(1,.55);g.globalCompositeOperation='lighter';glow(0,0,r*2,th()[5],.7);g.strokeStyle=th()[5];for(let i=0;i<3;i++){g.lineWidth=C*.05;g.globalAlpha=.9;g.beginPath();g.arc(0,0,r*(1-i*.24),tR*(3+i)+i,tR*(3+i)+i+4.4);g.stroke()}g.scale(1,1.8);g.globalAlpha=.35*s;g.fillStyle=lg(0,-C*2.4,0,0,th()[5]+'00',th()[5]);g.fillRect(-r*.8,-C*2.4,r*1.6,C*2.4);luz(f.x,f.y,2.5,th()[5],.8);break}
 case'poeira':g.globalAlpha=.3*s;for(const k of[-1,1])el(X+k*C*.1*q+k*3,Y+C*.22-q*C*.1,C*(.05+.09*q),C*(.04+.05*q),'#e8dcff');break;
 case'lascas':for(let i=0;i<6;i++){const a=i*1.05+f.x,d=(q*1.5)*C;g.save();g.translate(X+Math.cos(a)*d,Y+Math.sin(a)*d*.6-Math.sin(q*3.1)*C*.6);g.rotate(q*8+i);g.globalAlpha=clamp(s*2,0,1);rr(-C*.16,-C*.05,C*.32,C*.1,2,i%2?'#c67d45':'#eab276');g.restore()}break;
 case'eco':{const p=G.p,x=X+(p.x*C-X)*q,y=Y+(p.y*C-Y)*q-Math.sin(q*3.1)*C;g.globalCompositeOperation='lighter';glow(x,y,C*.8,ECO[f.e][1],1);break}
 case'puxa':{const e=f.src;g.globalCompositeOperation='lighter';g.strokeStyle='#ff5fd8';for(let i=0;i<3;i++){const z=((i/3-tR*1.6)%1+1)%1;g.globalAlpha=(1-z)*.6;g.lineWidth=C*.05;g.beginPath();g.arc(e.x*C,e.y*C,f.r*C*z,0,7);g.stroke()}break}
 case'txt':{const z=q<.14?.5+q/.14*.75:q<.24?1.25-(q-.14)*2.5:1;g.translate(X+f.u*C*q,Y-C*(.2+1.0*(1-Math.pow(1-q,2.4))));g.scale(z,z);g.globalAlpha=q>.65?(1-q)/.35:1;rotulo(typeof f.txt==='number'?Nu(f.txt):f.txt,f.c,.36*f.z);break}
 default:fxPoder(f,q,s,X,Y)}
 g.restore()}
function desBits(dt){g.save();g.globalCompositeOperation='lighter';for(const b of bits){b.l-=dt*b.d;b.x+=b.u*dt;b.y+=b.v*dt;b.z+=b.w*dt;b.w-=(b.leve?-.6:11)*dt;if(b.z<0){b.z=0;b.w*=-.4;b.u*=.6;b.v*=.6}b.u*=.985;b.v*=.985;if(b.l<=0)continue;const x=b.x*C,y=(b.y-b.z)*C,r=b.s*C*(.4+b.l*.6);g.globalAlpha=Math.min(1,b.l*1.6);if(b.q===0){const v=Math.hypot(b.u,b.v);if(v>2){const L=Math.min(.42,v*.036)*C,a=Math.atan2(b.v,b.u),w=r*.3;poly([[x+Math.cos(a)*r,y+Math.sin(a)*r],[x-Math.sin(a)*w,y+Math.cos(a)*w],[x-Math.cos(a)*L,y-Math.sin(a)*L],[x+Math.sin(a)*w,y-Math.cos(a)*w]],b.c)}else el(x,y,r,r,b.c)}else if(b.q===1)poly([[x,y-r*1.4],[x+r,y],[x,y+r*1.4],[x-r,y]],b.c);else el(x,y,r,r,b.c)}bits=bits.filter(b=>b.l>0);g.restore()}
function desBala(b){const X=b.x*C,Y=(b.y-.1)*C,a=Math.atan2(b.vy,b.vx),r=b.r*C;g.save();if(b.lua){lamina(b.x-Math.cos(a)*.9,b.y-Math.sin(a)*.9,a,2.1,1.5,.42,1,b.c,Math.min(1,b.vida*4),.75);luz(b.x,b.y,3,b.c,.8);g.restore();return}
 g.globalAlpha=.35;if(!b.heroi)el(X,Y+C*.32,r,r*.45,'#070609');g.globalAlpha=1;g.translate(X,Y);g.rotate(a);const v=Math.hypot(b.vx,b.vy);g.globalCompositeOperation='lighter';
 if(b.cometa){for(let i=5;i>=0;i--)glow(-i*r*.42,rnd(-.08,.08)*C,r*(1.5-i*.16),i%2?'#ff5a1c':'#ffb01f',.7);g.globalCompositeOperation='source-over';el(0,0,r*.62,r*.62,rg(0,0,r*.62,'#fff8d0','#ffb01f','#c4203c'))}
 else if(BP[b.des])BP[b.des](b,r);
 else if(b.lanca){lancaSangue(r)}
 else{const c=b.fogo?'#ff8a2a':b.c,L=Math.min(C*1.1,v*C*.07);g.globalAlpha=.55;poly([[-L,0],[0,-r*.85],[r*.6,0],[0,r*.85]],c);g.globalAlpha=1;glow(0,0,r*3,c,.85);g.globalCompositeOperation='source-over';if(b.heroi)el(0,0,r,r*.8,'#fff3c4');else{el(0,0,r*1.12,r*1.12,'#1a0420');el(0,0,r*.95,r*.95,c);el(-r*.1,-r*.15,r*.5,r*.5,'#fff')}if(b.cor==='ouro'&&!b.heroi&&dist(b,G.p)<1.7){g.globalCompositeOperation='lighter';g.strokeStyle='#ffe27a';g.lineWidth=C*.03;g.beginPath();g.arc(0,0,r*1.9,0,7);g.stroke()}}
 g.restore();luz(b.x,b.y,b.cometa?3.4:1.3+b.r,b.c,.65)}
/* ================= CHÃO VIVO E OBJETOS ================= */
function chaoVivo(x0,y0,x1,y1){const t=tR;for(let y=Math.max(0,y0);y<=Math.min(H-1,y1);y++)for(let x=Math.max(0,x0);x<=Math.min(W-1,x1);x++){const m=G.map[y][x],X=x*C,Y=y*C;if(m==='.'||m==='#')continue;
 if('LRUD'.includes(m)){const d='RD'.includes(m)?1:-1,h='LR'.includes(m),o=((t*(h?2.1:2.3)*d)%1+1)%1;g.save();g.beginPath();g.rect(X,Y,C+1,C+1);g.clip();g.globalAlpha=.6;if(!h){const c=rachaT('agua');colaT(c,X,Y,x,y,Math.sin(t*.5)*.1,-t*.9*d);g.globalAlpha=.35;colaT(c,X,Y,x+1.3,y+.7,.2,-t*1.5*d)}else for(let k=-1;k<2;k++){const u=(k+o)*C;if(h)poly([[X+u+C*(d>0?.35:.65),Y+C*.25],[X+u+C*(d>0?.65:.35),Y+C*.5],[X+u+C*(d>0?.35:.65),Y+C*.75],[X+u+C*(d>0?.48:.52),Y+C*.5]],'#b98a3c');else{g.strokeStyle='#9fe8ff';g.lineWidth=C*.05;for(const q of[.25,.6]){g.beginPath();g.moveTo(X,Y+u+C*q);g.quadraticCurveTo(X+C*.5,Y+u+C*(q+.18*d),X+C,Y+u+C*q);g.stroke()}}}g.restore()}
 if(m==='~'){const n=Math.sin(t*2+x*1.3+y)*.04;colaT(rachaT('lava'),X,Y,x,y,t*.05,Math.sin(t*.2)*.15);g.save();g.globalCompositeOperation='lighter';glow(X+C/2,Y+C/2,C*.9,'#c2410c',.28+.12*Math.sin(t*1.3+x*.7+y));g.restore();if(0)for(let k=0;k<4;k++)el(X+C*(.18+hsh(x,y,k)*.64+Math.sin(t*.9+k*2+x)*.05),Y+C*(.2+hsh(x,y,k+5)*.6),C*(.09+.06*hsh(x,y,k+9)),C*(.05+n),'#4a0a14');const b=(t*.8+hsh(x,y))%1;g.globalAlpha=1-b;el(X+C*(.25+hsh(x,y,4)*.5),Y+C*.55,C*.1*b,C*.09*b,'#fff2b0');g.globalAlpha=1;luz(x+.5,y+.5,1.7,'#ff6a1c',.75);if(mexe()&&Math.random()<.01)bits.push({x:x+Math.random(),y:y+.5,z:.1,u:0,v:0,w:2.5,l:1,d:1,c:'#ffb01f',s:.05,q:0,r:0,leve:1})}
 if(m==='^'){const c=G.t%3.2,s=c>2.2?1:c>1.7?.25+.1*Math.sin(t*50):0;if(s)for(const[a,b]of[[.3,.3],[.7,.3],[.5,.5],[.3,.7],[.7,.7]]){const T_=[X+C*a,Y+C*(b-.5*s)];poly([[X+C*(a-.055),Y+C*b],T_,[X+C*(a+.012),Y+C*(b+.025)]],'#a39d95');poly([[X+C*(a+.012),Y+C*(b+.025)],T_,[X+C*(a+.055),Y+C*b]],'#4a4541')};if(c>1.700&&c<2.2){g.globalAlpha=.35;rr(X+C*.12,Y+C*.12,C*.76,C*.76,C*.1,'#e2281c');g.globalAlpha=1}}
 if(m==='g'){rr(X,Y+C*.42,C+1,C*.18,0,'#12182a');const f=fechado(),p=!f&&G.foes.length&&G.t%6>2.7;for(const k of[.2,.5,.8])el(X+C*k,Y+C*.51,C*.045,C*.045,p&&(t*8|0)%2?'#fff':th()[5]);if(f){g.save();g.globalCompositeOperation='lighter';for(let i=0;i<4;i++){g.globalAlpha=.8;rr(X,Y+C*(.5-i*.26)+Math.sin(t*14+i)*2,C+1,C*.07,2,th()[5]);rr(X,Y+C*(.52-i*.26)+Math.sin(t*14+i)*2,C+1,C*.02,1,'#fff')}g.restore();luz(x+.5,y,1.8,th()[5],.6)}}
 if(m==='p'){g.save();g.translate(X+C/2,Y+C/2);g.scale(1,.7);g.globalCompositeOperation='lighter';glow(0,0,C*.9,'#7d62a3',.7);for(let i=0;i<4;i++){g.strokeStyle=['#efe9f5','#9c86b8','#5d4a86','#b59ac0'][i];g.lineWidth=C*.05;g.beginPath();g.arc(0,0,C*(.12+i*.1),t*(4-i)+i,t*(4-i)+i+3.6);g.stroke()}g.restore();luz(x+.5,y+.5,2,'#c07bff',.8)}
 if('hqk'.includes(m)){const cX=X+C/2,cY=Y+C*.5+Math.sin(t*3+x)*C*.05;g.globalAlpha=.4;el(cX,Y+C*.78,C*.22,C*.09,'#070609');g.globalAlpha=1;const c={h:'#c8413a',q:'#d9b06a',k:'#ff7a1f'}[m];glow(cX,cY,C*.6,c,.45);if(VG){const s=assaV(`M${m}|${C}`,C/100,()=>{if(m==='h'){eli([0,.22,0],[.17,.18,.17],LZ('#a01c1c',.5));cap([0,.36,0],[0,.5,0],.06,.05,GL('#8d9a98'));cap([0,.5,0],[0,.57,0],.05,.045,mt('#4a3524','madeira'));anel([0,.4,0],.075,.014,ACO('#8a744a'))}else if(m==='k'){crist([0,.3,0],.26,.17,LZ('#ff6a1a',.9),{rot:[.3,.6,.2]});eli([.1,.14,.05],[.12,.1,.11],PD('#1d1816'))}else{for(const y of[.05,.65])cxa([0,y,0],[.2,.035,.2],.015,ACO('#8a6a3a'));for(const k of[-1,1])cap([k*.16,.05,0],[k*.16,.65,0],.018,.018,ACO('#8a6a3a'));cone([0,.2,0],.13,.14,.02,.01,GL('#a89a78'));cone([0,.5,0],.13,.02,.14,.01,GL('#a89a78'));cone([0,.15,0],.07,.11,.02,.01,LZ('#c98a30',.5))}},{yaw:.4});g.drawImage(s.c,cX+(OX(s)-50)*s.s,cY+C*.25+(OY(s)-90)*s.s)}else{if(m==='h'){for(let i=0;i<6;i++){const a=i*1.047+t*.4;el(cX+Math.cos(a)*C*.14,cY+Math.sin(a)*C*.13,C*.09,C*.08,i%2?'#ff8ae0':'#ffc6f0')}el(cX,cY,C*.075,C*.075,'#fff27a')}if(m==='k'){poly([[cX,cY-C*.28],[cX+C*.15,cY-C*.03],[cX,cY+C*.24],[cX-C*.15,cY-C*.03]],lg(cX-C*.15,cY-C*.2,cX+C*.15,cY+C*.2,'#fff2b0','#ff8a1f','#c4203c'));poly([[cX,cY-C*.28],[cX,cY+C*.24],[cX-C*.15,cY-C*.03]],'#ffffff44')}if(m==='q'){for(const k of[-1,1]){rr(cX-C*.17,cY+k*C*.25-C*.03,C*.34,C*.06,2,'#b3762f');poly([[cX-C*.13,cY+k*C*.22],[cX+C*.13,cY+k*C*.22],[cX,cY]],k>0?'#ffd07a':'#e8f6ff')}}}luz(x+.5,y+.5,1.4,c,.7)}}
 for(const z of G.poças){g.save();g.globalAlpha=Math.min(1,z.t)*.42;for(let i=0;i<7;i++){const a=i*.9+t*.5;glow((z.x+Math.cos(a)*z.r*.5)*C,(z.y+Math.sin(a)*z.r*.4)*C,z.r*C*.62,z.c,.5)}g.globalAlpha=.7;g.strokeStyle=z.c;g.lineWidth=C*.03;g.setLineDash([C*.2,C*.12]);g.lineDashOffset=-t*C*.5;g.beginPath();g.arc(z.x*C,z.y*C,z.r*C,0,7);g.stroke();g.restore()}}
/* ================= PASSAGENS ================= */
/* o que fecha as passagens durante a luta, no jeito de cada reino: cristais, espinhos ou grades. k: 1 fechado, 0 aberto; i: qual peça */
const BARR=[['cristal','#d8f4ff','#5fb4f0','#1d4688'],['cristal','#ffd8f6','#c07bff','#4a1a8a'],['espinho','#a8e06a','#3f8a3a','#143a1a'],['grade','#ffc46a','#8a7a8a','#2a2030'],['espinho','#ff9ac0','#c84a7a','#4a1238'],['cristal','#ffe9b0','#d9a24a','#6a3a14'],['raio','#ffffff','#ff5fd8','#7a1a8a'],['cristal','#ffffff','#b9a0ff','#3a2a8a']];
function desBarreira(d,k,i){const[t,a,b,c]=BARR[realm()],V=d==='n'||d==='s',n=V?8:7,x=(V?VX0+.25+i*3.5/(n-1):d==='l'?W-.62:.62)*C,y=(V?(d==='n'?.95:H-.55):VY0+.35+i*2.5/(n-1))*C,h=C*(1.25+.35*hsh(i,3))*k,w=C*.26,m=mexe()?Math.sin(tR*2+i)*.03*C:0;if(k<.02)return;if(VG&&t!=='feixe'&&(t==='cristal'||t==='espinho'||t==='grade')){const v=i%4,q=assaV(`J${t}|${v}|${realm()}|${C}`,C/100,()=>{const M=MO();if(t==='cristal'){const c=GL(hexT(PH().pal[3],20,44));crist([0,.95,0],1.0+v*.12,.2,c,{rot:[.05,v,(v-1.5)*.08]});crist([.2,.4,.12],.5,.12,c,{rot:[.1,v,-.35]});crist([-.2,.35,.08],.42,.11,c,{rot:[.1,v,.4]})}else if(t==='espinho'){const w=mt('#33291f','madeira');for(let j=0;j<4;j++){const a=j*1.57+v;curva([[Math.sin(a)*.3,0,Math.cos(a)*.25],[Math.sin(a+1)*.34,.8,Math.cos(a+1)*.25],[Math.sin(a+2)*.2,1.5,Math.cos(a+2)*.2],[Math.sin(a+2.6)*.4,2.1,0]],.075,.015,w);for(let z=1;z<4;z++)cone([Math.sin(a+z*.6)*.34,z*.48,Math.cos(a+z*.6)*.28],.09,.02,.001,.001,M.os,{rot:[0,0,z%2?1.2:-1.2]})}}else{cap([0,0,0],[0,2.0,0],.05,.05,M.fe);cone([0,2.15,0],.16,.08,.003,.003,M.fe);for(const y of[.45,1.4])cxa([0,y,0],V?[.46,.05,.035]:[.035,.05,.46],.01,M.fr)}},{yaw:0});g.save();g.beginPath();g.rect(x-C,y-C*2,C*2,C*2.4);g.clip();sombraM(x,y,C*.4,C*.16,.7);g.drawImage(q.c,x+(OX(q)-50)*q.s,y+(OY(q)-90)*q.s+(1-k)*C*1.5);g.restore();return}g.save();g.globalAlpha=Math.min(1,k*1.5);el(x,y,w*1.1,C*.09,'#07060999');
 if(t==='cristal'){const v=(hsh(i,8)-.5)*C*.3;poly([[x-w*.6,y],[x-w*.5+v*.6,y-h*.7],[x+v,y-h],[x+w*.5+v*.6,y-h*.62],[x+w*.6,y]],lg(x-w,y-h,x+w,y,a,b,c));poly([[x-w*.6,y],[x-w*.5+v*.6,y-h*.7],[x+v,y-h],[x-w*.05,y]],'#ffffff55')}
 else if(t==='espinho'){for(const q of[-1,1]){pa(`M${x} ${y}Q${x+q*w*1.6} ${y-h*.5} ${x+m+q*w*.1} ${y-h}`,c,C*.17);pa(`M${x} ${y}Q${x+q*w*1.6} ${y-h*.5} ${x+m+q*w*.1} ${y-h}`,b,C*.1);for(const z of[.3,.6]){const X=x+q*w*(z<.5?.75:.8),Y=y-h*z;poly([[X,Y-C*.06],[X+q*C*.2,Y-C*.12],[X,Y+C*.06]],a)}}}
 else if(t==='grade'){rr(x-C*.05,y-h,C*.1,h,C*.03,lg(x-C*.05,0,x+C*.05,0,c,a,b,c));poly([[x-C*.09,y-h],[x,y-h-C*.22*k],[x+C*.09,y-h]],a);if(V)for(const z of[.25,.7])rr(x-C*.25,y-h*z,C*.5,C*.07,0,lg(0,y-h*z,0,y-h*z+C*.07,b,c));else rr(x-C*.04,y-h*.5-C*.2,C*.08,C*.44,0,b)}
 else{g.globalCompositeOperation='lighter';const z=.7+.3*Math.sin(tR*18+i*2);g.globalAlpha=k*z;rr(x-C*.06,y-h,C*.12,h,C*.06,b);rr(x-C*.02,y-h,C*.04,h,C*.02,'#fff');g.globalCompositeOperation='source-over';g.globalAlpha=1;rr(x-C*.12,y-C*.1,C*.24,C*.14,C*.03,'#12182a')}
 g.restore();if(i%3===1)luz(x/C,y/C-.5,1.5,b,.5*k)}
/* mexe as barreiras e põe cada peça na ordem de profundidade */
function coisasPassagem(L,dt){const a=AQ(),trava=a.trava||(a.trava={});for(const d in a.l){const b=mundo.id[a.l[d]];if(b.sec&&!achada(b.id)||b.n<G.ini&&!b.lado)continue;const alvo=aberta(d)?0:1,v=trava[d]??alvo;trava[d]=v+clamp(alvo-v,-dt*2.6,dt*5);const k=trava[d];if(k<.02)continue;const V=d==='n'||d==='s',n=V?8:7;for(let i=0;i<n;i++){const y=V?(d==='n'?.95:H-.55):VY0+.35+i*2.5/(n-1);L.push([y,()=>desBarreira(d,clamp(k*1.7-((i*5)%n)/n*.7,0,1),i)])}}}
/* placa sobre as saídas: o que tem do outro lado */
const PLACA={loja:'Loja',fonte:'Fonte de magia',forja:'Forja',evento:'Encontro',santuario:'Santuário',secreta:'Segredo',memoria:'Memória',acampamento:'Acampamento',covil:'Covil',chefe:'Vilão'}, ICOP={memoria:'evento',acampamento:'aliado',covil:'chefe',secreta:'secreta'}, corP=t=>FAM[t]?.c||{memoria:'#ffe27a',acampamento:'#7dffb0',covil:'#ff5a5a',chefe:'#ff4a5a'}[t]||'#ffcf5a';
/* desPlacas mora em emblemas.js */
/* ================= QUADRO ================= */
/* cor do fogo de cada reino: contrasta com o piso dele */
const FOGO_R=[['fogo','#ff9a40'],['hemomante','#ff5a9a'],['fogo','#ffb04a'],['fogo','#ff7a2a'],['fogo','#ffb04a'],['ferreiro','#4ab4ff'],['hemomante','#ff3f8a'],['fogo','#ffb45a']];
function desTochas(T){const vx=VW/C/2/cam.z+3.5,vy=VH/C/2/cam.z+3.5,[fk,fc]=FOGO_R[realm()];for(const[x,y]of T){if(Math.abs(x+LX-cam.X)>vx||Math.abs(y+LY-cam.Y)>vy)continue;const f=mexe()?Math.sin(tR*11+x*7)*.12:0;flame(x*C,(y+.02)*C,C*.36,tR*1000+x*200,fk);luz(x,y+.3,4.3+f*2,fc,.85);glow(x*C,y*C,C*1.2,fc,.22+f)}}
/* o que tem altura numa área: pilares, barris, inimigos, objetivo e gente */
function coisasArea(L,x0,y0,x1,y1){for(let y=Math.max(0,y0);y<=Math.min(H-1,y1);y++)for(let x=Math.max(0,x0);x<=Math.min(W-1,x1);x++){const m=G.map[y][x];if(!'#%cVZzT'.includes(m)||m!=='%'&&(!x||!y||x===W-1||y===H-1))continue;L.push([y+.72,()=>{const w=sprCoisa(m,x,y);if(m!=='#'&&m!=='%'){sombraM((x+.62)*C,(y+.82)*C,C*.62,C*.26,.8);sombraC(w,x+.55,y+.84,.5)}poeS(w,x+.5,y+.9);if(m==='#')luz(x+.5,y+.1,1.6,th()[5],.4);if(m==='%'){glow((x+.5)*C,(y+.4)*C,C*.7,'#ffd21f',.4+.25*Math.sin(tR*5))}if(m==='Z')luz(x+.5,y,2,'#ffe27a',.6);if(m==='V'||m==='T')luz(x+.5,y+.4,1.5,m==='T'?'#ffcf5a':'#d8ff3a',.6)}])}
 for(const b of G.objs)L.push([b.y,()=>{sombra(b.x,b.y,.3);if(!b.fogo)sombraC(sprCoisa('b',0,0),b.x,b.y+.22,.45);poeS(sprCoisa('b',0,0),b.x,b.y+.28,{rot:b.fogo?Math.sin(tR*40)*.3+tR*12*Math.sign(b.vx||1):0});luz(b.x,b.y,1.3,'#ffb01f',.5)}]);
 for(const e of G.foes)L.push([e.y+(e.ar>0?.6:0),()=>desInim(e)]);coisasObj(L);coisasNpc(L);coisasPonto(L)}
function desItem(i){if(i.k==='eq'){desItemChao(i);return}const x=i.x*C,y=(i.y-i.z-.08+Math.sin(tR*6+i.x)*.03)*C;g.globalAlpha=.4;el(i.x*C,i.y*C+C*.1,C*.1,C*.04,'#070609');g.globalAlpha=1;if(i.k==='ouro'){const w=Math.abs(Math.cos(tR*7+i.x*3));el(x,y,C*.095*(.25+.75*w),C*.095,'#8a5a10');el(x,y,C*.075*(.2+.8*w),C*.075,'#ffd84a')}else{const c=i.c||{vida:'#2fe08a',furia:'#ff4a3a',calor:'#a878ff'}[i.k];glow(x,y,C*.55,c,.9);if(!i.c)flame(x,y+C*.05,C*.24,tR*1000,i.k==='furia'?'hemomante':'arcano');el(x,y,C*(i.c?.2:.15),C*(i.c?.2:.15),rg(x,y,C*.15,'#fff',c,mistura(c,'#0a0318',.5)));pathIcon(i.ic||{vida:'aliado',furia:'sangue',calor:'mana'}[i.k],x,y,C*(i.c?.24:.18),i.c?'#1a0a2e':'#fff');luz(i.x,i.y,1.4,c,.7)}}
function desenha(dt){feitasV=0;
 tR+=dt;pontosV=0;passoF();if(!G||!G.p)return;assaUmPouco(G.scr||pausado?9:emLuta()?2.5:6);{const a=mundo&&AQ();if(a&&a.chao&&!a.chao.pronto&&G.scr!=='menu'&&G.scr!=='hub'){pintaArea(a,8);usaChao()}}const p=G.p,B=G.foes.find(e=>boss(e)&&e.hp>0);
 if(G.scr==='menu'||G.scr==='hub'){cam.X=cam.x;cam.Y=cam.y;cam.z=1;if(aquecido<8)aquece();else if(!forno.length&&temV()){const k=G.cls+vesteChave()+C;if(k!==preH){preH=k;for(const q of quadrosH())for(let d=0;d<8;d++)forno.push(()=>branco(sprHeroi(G.p,d,q)));forno.push(...preparaPoderes(),...preparaEmb())}}/* o herói e as texturas dos poderes fica pronto já no menu */cortina=0;desMenu(dt);if(typeof post==='function')post(dt);return}
 /* a câmera olha um pouco à frente da mira, amaciada: no golpe a mira pula de alvo e o bote dá um tranco de velocidade, e a imagem pulava junto */
 {const anda_=p.est==='livre',k=1-Math.exp(-3.5*dt);camF.x+=(Math.cos(p.ang)*.55+(anda_?p.vx*.05:0)-camF.x)*k;camF.y+=(Math.sin(p.ang)*.4+(anda_?p.vy*.04:0)-camF.y)*k}
 let X=p.x+camF.x,Y=p.y-.3+camF.y;if(B){/* o vilão é alto: a câmera olha para o peito dele, sem tirar o herói da tela; o salto ou sumiço dele não arrasta a imagem de uma vez */const h=VH/C/2,w=VW/C/2,k=1-Math.exp(-4*dt);if(camF.b!==B){camF.b=B;camF.bx=B.x;camF.by=B.y}camF.bx+=(B.x-camF.bx)*k;camF.by+=(B.y-camF.by)*k;X=clamp(X*.66+camF.bx*.34,p.x-w+3,Math.max(p.x-w+3,p.x+w-3));Y=clamp(Y*.62+(camF.by-(B.k==='reflexo'?.5:2.2))*.38,p.y-h+2.4,Math.max(p.y-h+2.4,p.y+h-2.4))}
 /* luta com vilão: a câmera se afasta para caber a arena e o corpo dele */const zB=B?B.k==='lucifer'||B.k==='cerbero'?.86:.94:1;camA+=(zB-camA)*(1-Math.exp(-2.2*dt));if(Math.abs(zB-camA)<.001)camA=zB;const vw=VW/C/2/camA,vh=VH/C/2/camA,lim=(v,a,b)=>a>b?(a+b)/2:clamp(v,a,b);/* fora da sala, no corredor, a câmera se solta aos poucos */const sO=Math.max(0,1.6-p.x)*3,sL=Math.max(0,p.x-W+1.6)*3,sN=Math.max(0,1.6-p.y)*1.7,sS=Math.max(0,p.y-H+2)*2.2;X=lim(X,vw-1.5-sO,W+1.5-vw+sL);const pe=IN.toque&&VH>VW?VH/C*.27:0;/* em pé, os botões ficam embaixo: a sala sobe */Y=lim(Y+pe/2,vh-(B&&B.k!=='reflexo'?4.4:2.75)-sN,H+.9+pe-vh+sS);const k=1-Math.exp(-6*dt);cam.x+=(X-cam.x)*k;cam.y+=(Y-cam.y)*k;zoom=Math.max(0,zoom-dt*2.4);camF.z+=((still?0:zoom*op.tremor)-camF.z)*(1-Math.exp(-14*dt));cam.z=camA*(1+.03*camF.z);trauma=Math.max(0,trauma-dt*2.1);aber=Math.max(0,aber-dt*2.6);clarao=Math.max(0,clarao-dt*2);
 const tr=trauma*trauma*(still?0:1);cam.X=cam.x+Math.sin(tR*43)*tr*.22;cam.Y=cam.y+Math.cos(tR*37)*tr*.22;const Z=C*cam.z,ox=VW/2-cam.X*Z,oy=VH/2-cam.Y*Z;
 g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.fillStyle='#070609';g.fillRect(0,0,VW,VH);g.setTransform(cam.z,0,0,cam.z,ox,oy);const x0=Math.floor(cam.x-vw-1),x1=Math.ceil(cam.x+vw+1),y0=Math.floor(cam.y-vh-1),y1=Math.ceil(cam.y+vh+1);
 /* vizinhas à vista */
 {const a=AQ(),nb=bits.length;for(const d in a.l){const dx=DR[d][0]*PASX,dy=DR[d][1]*PASY;if(!vale(a,d)||x1<dx-MX+1||x0>dx+W+MX-1||y1<dy-MY+1||y0>dy+H+MB-1)continue;const b=mundo.id[a.l[d]];prepara(b);pintaArea(b,emLuta()?3:7);comEst(b,()=>{const q=b.chao;LX=dx;LY=dy;g.save();g.translate(dx*C,dy*C);g.drawImage(q.c,-MX*C,-MY*C);desTochas(q.tochas);chaoVivo(x0-dx,y0-dy,x1-dx,y1-dy);chaoObj();const L=[];coisasArea(L,x0-dx,y0-dy,x1-dx,y1-dy);coisasPassagem(L,dt);L.sort((a,b)=>a[0]-b[0]);for(const[,f]of L)f();g.restore();LX=LY=0})}bits.length=Math.min(bits.length,nb)}
 if(fundo)g.drawImage(fundo,-MX*C,-MY*C);desTochas(tochas);
 circuloVivo();chaoVivo(x0,y0,x1,y1);chaoObj();mecChao();marChao();zonasChao();for(const h of G.golpes)desGolpe(h);
 /* ordenação por profundidade */
 const L=[];coisasArea(L,x0,y0,x1,y1);coisasPassagem(L,dt);for(const a of G.allies)L.push([a.y,()=>desAliado(a)]);L.push([p.y,desHeroi]);if(emG())for(const j of outrosG())if(j.area===G.area){L.push([j.p.y,()=>desOutro(j)]);for(const[x,y,tw]of j.al||[])L.push([y,()=>desAliado({x,y,tw,vx:0,vy:0,f:[0,1],id:x*7|0})])}mecCoisas(L);marCoisas(L);
 for(const i of G.itens)L.push([i.y,()=>desItem(i)]);
 L.sort((a,b)=>a[0]-b[0]);for(const[,f]of L)f();desPlacas();
 for(const b of G.balas)desBala(b);
 const cima=fx.filter(f=>f.k==='txt');for(const f of fx)if(f.k!=='txt')desFx(f);zonasCima();desBits(dt);
 aplicaLuz();g.setTransform(cam.z,0,0,cam.z,ox,oy);for(const f of cima)desFx(f);if(emG())nomesG();setasObj();cimaNpc();cimaPonto();
 if(G.vento&&G.vento.t>0){const[a,b]=G.vento.d;g.strokeStyle='#ffffff';for(let i=0;i<26;i++){const q=(tR*1.4+i*.137)%1,u=i*.618%1,x=(a?(a>0?q:1-q)*W:u*W)*C,y=(b?(b>0?q:1-q)*H:u*H)*C;g.globalAlpha=.4*Math.sin(q*3.14);g.lineWidth=C*.03;g.beginPath();g.moveTo(x,y);g.lineTo(x-a*C*1.8,y-b*C*1.8);g.stroke()}g.globalAlpha=1}
 desClima(dt);g.setTransform(1,0,0,1,0,0);
 if(clarao>0&&op.flash){g.globalAlpha=Math.min(.5,clarao)*op.flash;g.fillStyle='#fff';g.fillRect(0,0,VW,VH);g.globalAlpha=1}
 if(G.pausaMundo>0){g.globalAlpha=.16;g.globalCompositeOperation='screen';g.fillStyle='#7a4aff';g.fillRect(0,0,VW,VH);g.globalAlpha=1;g.globalCompositeOperation='source-over'}
 if(lento.t>0&&lento.f<.5){const h=VH*.045*Math.min(1,lento.t*5);g.fillStyle='#070609';g.fillRect(0,0,VW,h);g.fillRect(0,VH-h,VW,h)}
 if(G.hp<=G.max*.28&&p.est!=='morto'){const a=(.3+.15*Math.sin(tR*6)),q=g.createRadialGradient(VW/2,VH/2,VH*.4,VW/2,VH/2,VW*.62);q.addColorStop(0,'#ff003300');q.addColorStop(1,'#ff0033');g.globalAlpha=a;g.fillStyle=q;g.fillRect(0,0,VW,VH);g.globalAlpha=1}
 if(cortina>0){const q=clamp(cortina*1.4,0,1);g.fillStyle='#070609';g.beginPath();g.rect(0,0,VW,VH);if(q<1){const[x,y]=paraTela(p.x,p.y-.2),r=Math.max(1,VW*.75*(1-q));g.moveTo(x+r,y);g.arc(x,y,r,0,TAU,true)}g.fill();cortina-=dt*2.6}
 if(aquecido<8)aquece();
 const df=dt*(lento.t>0?Math.max(.45,lento.f):1);for(const f of fx)f.t+=df;fx=fx.filter(f=>f.t<f.d);
 if(typeof post==='function')post(dt)}
const paraTela=(x,y)=>[VW/2+(x-cam.X)*C*cam.z,VH/2+(y-cam.Y)*C*cam.z];
const mundoDoMouse=()=>{const r=cv.getBoundingClientRect(),x=cam.x+((IN.mx-r.left)/r.width*VW-VW/2)/C,y=cam.y+((IN.my-r.top)/r.height*VH-VH/2)/C;return Math.atan2(y-G.p.y+.15,x-G.p.x)};
/* ================= PÓS-PROCESSAMENTO (WebGL2; sem ele, o jogo mostra a cena direta) ================= */
const FS_POST=`#version 300 es
precision highp float;in vec2 v;out vec4 o;uniform sampler2D T;uniform float t,ab,px,as,pz,ss;uniform vec4 O[6];uniform vec3 cor;uniform vec3 H;uniform float calor;uniform vec4 Q[10];uniform vec3 QC[10];uniform sampler2D M;uniform vec4 MA;
float lm(vec2 p){return dot(textureLod(T,p,1.+log2(ss)).rgb,vec3(.3,.59,.11));}
/* a cena vem ss vezes maior: quatro leituras fazem a média exata dos pontos que cabem em um ponto da tela */
vec3 cp(vec2 u,float l){if(ss<1.05||l>0.)return textureLod(T,u,l).rgb;vec2 e=(ss-1.)*.5/(ss*vec2(px*as,px));return(textureLod(T,u+e,0.).rgb+textureLod(T,u-e,0.).rgb+textureLod(T,u+vec2(e.x,-e.y),0.).rgb+textureLod(T,u+vec2(-e.x,e.y),0.).rgb)*.25;}
vec3 lod(vec2 u,float l){l+=log2(ss);vec2 e=exp2(l)/ss/vec2(px*as,px)*.5;return(textureLod(T,u+e,l).rgb+textureLod(T,u+vec2(-e.x,e.y),l).rgb+textureLod(T,u+vec2(e.x,-e.y),l).rgb+textureLod(T,u-e,l).rgb)*.25;}
float by(vec2 p){vec2 a=mod(p,2.),b=mod(floor(p/2.),2.);return(mod(a.x*2.+a.y*3.,4.)*4.+mod(b.x*2.+b.y*3.,4.)+.5)/16.-.5;}
void main(){vec2 gp=vec2(px*as,px)/max(pz,1.),u=pz>1.?(floor(v*gp)+.5)/gp:v,v0=u,A=vec2(as,1.);float vz1=max(pz,1.)/px;float luz=0.;
 for(int i=0;i<6;i++){vec2 d=(v-O[i].xy)*A;float l=length(d),w=l-O[i].z,k=O[i].w*exp(-w*w*900.);u-=d/max(l,.001)/A*k*sign(w)*.6;luz+=abs(k)*4.;}
 vec2 h=(v-H.xy)*A;float q=exp(-dot(h*vec2(1.6,1.),h*vec2(1.6,1.))*150.)*H.z;u.x+=(sin(v.y*170.-t*9.)*.0011)*(q+calor*.55*smoothstep(.9,.1,v.y));
 vec2 c=v-.5;float a=ab*.0032;
 float nl=log2(max(pz,1.));vec3 s=cp(u,nl);if(a>.00001){s.r=cp(u+c*a,nl).r;s.b=cp(u-c*a,nl).b;}
 vec3 vz=(textureLod(T,u+vec2(0.,vz1),nl).rgb+textureLod(T,u-vec2(0.,vz1),nl).rgb+textureLod(T,u+vec2(vz1/as,0.),nl).rgb+textureLod(T,u-vec2(vz1/as,0.),nl).rgb)*.25;vec3 nz=s-vz;/* nitidez: realça só a diferença para os vizinhos, com teto para não criar halo */s+=clamp(nz*NIT*smoothstep(.004,.03,length(nz)),-.16,.16);
 vec2 lv=(H.xy-u)*A;float ld=length(lv);vec2 e1=vec2(1.8/px/as,1.8/px),gr=vec2(lm(u+vec2(e1.x,0.))-lm(u-vec2(e1.x,0.)),lm(u+vec2(0.,e1.y))-lm(u-vec2(0.,e1.y)));gr*=smoothstep(.008,.04,length(gr));float rel=-dot(gr,lv/max(ld,.02))*H.z*exp(-ld*2.4)*smoothstep(.03,.14,ld);s*=1.+clamp(rel*1.1,-.2,.3);s+=vec3(.78,.62,1.)*max(rel,0.)*.08;
 /* cada luz da cena bate no relevo: a borda virada para ela acende na cor dela */
 for(int i=0;i<10;i++){if(Q[i].w<=0.)break;vec2 z=(Q[i].xy-u)*A;float l=length(z),f=1.-smoothstep(0.,Q[i].z,l);if(f<=0.)continue;float k=-dot(gr,z/max(l,.02))*f*f*Q[i].w;s*=1.+clamp(k*.9,-.16,.2);s+=QC[i]*max(k,0.)*.24;}
 /* luz de verdade no cenário: onde uma tocha ou poder ilumina, a pedra passa do tom normal e toma a cor dele */
 if(MA.a>0.){vec3 lz=max(texture(M,v).rgb-MA.rgb,0.);float lg=dot(lz,vec3(.33));lz=max(mix(vec3(lg),lz,1.35),0.);lz/=1.+lz*.9;s*=1.+lz*MA.a*(1.-smoothstep(.25,.85,max(s.r,max(s.g,s.b))));}
 vec3 b=max(lod(u,2.)-.8,0.)*.5+max(lod(u,3.)-.74,0.)*.5+max(lod(u,4.)-.68,0.)*.4;
 s+=b*mix(vec3(1.),cor*1.5,.3)*.55+luz*cor*.16;s=max(s,0.);s=min(s,.82)+.18*(1.-exp(-max(s-.82,0.)/.18));
 float y=dot(s,vec3(.3,.59,.11));/* cor viva: levanta os tons médios sem clarear o preto e satura mais o que está apagado, para o vermelho e o ouro não estourarem */ float mx=max(s.r,max(s.g,s.b)),st=(mx-min(s.r,min(s.g,s.b)))/max(mx,.001);s=mix(vec3(y),s,1.24+.6*(1.-st));s=clamp(s,0.,1.);s=pow(s,vec3(.74));s=mix(s,s*s*(3.-2.*s),.5);s+=(cor-.5)*.045*(1.-y);
 s*=1.-smoothstep(.4,.95,length(c*vec2(1.05,1.1)))*.26;
 s+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233))+t)*43758.5)-.5)*.008*step(pz,1.);
 /* textura de pixel: grão fino e cor em degraus curtos, com pontilhado leve só na passagem de um tom para o outro */
 if(pz>1.){float L=28.;s=floor(s*L+.5+by(floor(v*gp))*.62)/L;}o=vec4(s,1.);}`.replace('NIT','.62');
function gfxInit(){const c=$('gl'),x=c.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'high-performance',preserveDrawingBuffer:true});if(!x)return false;
 const sh=(k,s)=>{const o=x.createShader(k);x.shaderSource(o,s);x.compileShader(o);if(!x.getShaderParameter(o,x.COMPILE_STATUS))throw Error(x.getShaderInfoLog(o));return o};
 const p=x.createProgram();x.attachShader(p,sh(x.VERTEX_SHADER,'#version 300 es\nout vec2 v;void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=p;gl_Position=vec4(p*2.-1.,0,1);}'));x.attachShader(p,sh(x.FRAGMENT_SHADER,FS_POST));x.linkProgram(p);if(!x.getProgramParameter(p,x.LINK_STATUS))throw Error(x.getProgramInfoLog(p));x.useProgram(p);
 gfx.tm=x.createTexture();x.activeTexture(x.TEXTURE1);x.bindTexture(x.TEXTURE_2D,gfx.tm);for(const[k,v]of[[x.TEXTURE_MIN_FILTER,x.LINEAR],[x.TEXTURE_MAG_FILTER,x.LINEAR],[x.TEXTURE_WRAP_S,x.CLAMP_TO_EDGE],[x.TEXTURE_WRAP_T,x.CLAMP_TO_EDGE]])x.texParameteri(x.TEXTURE_2D,k,v);x.activeTexture(x.TEXTURE0);gfx.tx=null;x.pixelStorei(x.UNPACK_FLIP_Y_WEBGL,true);
 gfx.u={};for(const k of['ss','t','ab','px','as','pz','O','cor','H','calor','Q','QC','M','MA'])gfx.u[k]=x.getUniformLocation(p,k);x.uniform1i(gfx.u.M,1);gfx.gl=x;c.addEventListener('webglcontextlost',e=>{e.preventDefault();gfx.gl=null;gfxSet(false)});return true}
/* textura de tamanho fixo: reaproveita a memória em vez de pedir de novo a cada quadro, e só faz as reduções que o brilho usa */
function texPost(x){const w=cv.width,h=cv.height;if(gfx.tx&&gfx.tw===w&&gfx.th===h)return;if(gfx.tx)x.deleteTexture(gfx.tx);gfx.tx=x.createTexture();gfx.tw=w;gfx.th=h;x.bindTexture(x.TEXTURE_2D,gfx.tx);x.texStorage2D(x.TEXTURE_2D,Math.min(6,1+Math.floor(Math.log2(Math.max(w,h)))),x.RGBA8,w,h);x.texParameteri(x.TEXTURE_2D,x.TEXTURE_MIN_FILTER,x.LINEAR_MIPMAP_LINEAR);for(const k of[x.TEXTURE_WRAP_S,x.TEXTURE_WRAP_T])x.texParameteri(x.TEXTURE_2D,k,x.CLAMP_TO_EDGE)}
function gfxSet(v){try{gfx.on=!!v&&!!(gfx.gl||gfxInit())}catch(e){console.warn('Efeitos avançados indisponíveis:',e.message);gfx.on=false}gfx.n=gfx.s=0;$('gl').hidden=!gfx.on;if(typeof G!=='undefined'&&C)medir()}
/* tamanho do ponto da textura de pixel, em pontos da imagem: 540 linhas na fina, 360 na média */
const pontoPx=()=>op.pix?Math.max(1,Math.round(Math.min(TW,TH)/(op.pix>1?360:540))):1;
function post(){if(!gfx.on)return;const x=gfx.gl,c=x.canvas,U=gfx.u;if(c.width!==TW||c.height!==TH){c.width=TW;c.height=TH}x.viewport(0,0,TW,TH);x.uniform1f(U.ss,cv.height/TH);{const q=new Float32Array(40),k=new Float32Array(30);luzP.forEach(([X,Y,R,cc,a],i)=>{const[u,v]=paraTela(X,Y);q.set([u/VW,1-v/VH,R*C*cam.z/VH,Math.min(1.3,a*1.6)],i*4);for(let j=0;j<3;j++)k[i*3+j]=parseInt(cc.slice(1+j*2,3+j*2),16)/255});x.uniform1f(U.pz,pontoPx());{const on=luzQ===tR&&amA&&G.scr!=='menu'&&G.scr!=='hub';if(on){x.activeTexture(x.TEXTURE1);x.texImage2D(x.TEXTURE_2D,0,x.RGBA,x.RGBA,x.UNSIGNED_BYTE,luzC);x.activeTexture(x.TEXTURE0)}x.uniform4f(U.MA,...(amA||[0,0,0]).map(v=>v/255),on?1.15:0)}x.uniform4fv(U.Q,q);x.uniform3fv(U.QC,k)}texPost(x);x.texSubImage2D(x.TEXTURE_2D,0,0,0,x.RGBA,x.UNSIGNED_BYTE,cv);x.generateMipmap(x.TEXTURE_2D);
 const w=new Float32Array(24);if(!still)fx.filter(f=>f.k==='onda'&&f.r>1.6).slice(-6).forEach((f,i)=>{const q=f.t/f.d,[X,Y]=paraTela(f.x,f.y);w.set([X/VW,1-Y/VH,f.r*C*(1-Math.pow(1-q,3))/VH,.02*Math.min(1.7,f.r*.42)*(1-q)*op.tremor],i*4)});
 const[X,Y]=paraTela(G.p.x,G.p.y-.5),cc=th()[5],r=k=>parseInt(cc.slice(k,k+2),16)/255;x.uniform4fv(U.O,w);x.uniform1f(U.t,still?0:tR%600);x.uniform1f(U.ab,still?0:aber*op.tremor+trauma*.3*op.tremor);x.uniform1f(U.px,TH);x.uniform1f(U.as,VW/VH);x.uniform1f(U.calor,still?0:[0,0,.2,1,.5,.7,0,0][realm()]);x.uniform3f(U.cor,r(1),r(3),r(5));x.uniform3f(U.H,X/VW,1-Y/VH,!still&&G.hp>0&&G.scr!=='menu'&&G.scr!=='hub'?1:0);x.drawArrays(x.TRIANGLES,0,3)}
