/* Coroa Partida: golpes de perto. Combos de cada arma, golpes com pausa e saindo da esquiva, execução por tipo de arma, choque de lâminas, poses e rastros.
   Um golpe: {mv movimento, d duração, h instante do acerto, hh outros acertos, a arco, r alcance, m dano, e empurrão (negativo puxa), v avanço, f final, p estocada, g racha o chão, b bote, alt altura do pulo, volta giros, at atordoa} */
Object.assign(ARMAS,{
 poker:[{mv:'corte',d:.26,h:.07,a:2.4,r:1.8,m:1,e:3,v:5},{mv:'volta',d:.26,h:.07,a:2.4,r:1.8,m:1,e:3,v:5},{mv:'sobe',d:.3,h:.09,a:1.6,r:2.05,m:1.3,e:3,v:7},{mv:'giro',d:.44,h:.14,a:6.2,r:2.1,m:2,e:10,v:7,f:1}],
 tongs:[{mv:'corte',d:.14,h:.04,a:1.8,r:1.45,m:.55,e:1.5,v:4},{mv:'volta',d:.14,h:.04,a:1.8,r:1.45,m:.55,e:1.5,v:4},{mv:'estoca',d:.16,h:.05,a:.8,r:1.8,m:.6,e:1.5,v:6,p:1},{mv:'giro',d:.22,h:.07,a:7,r:1.55,m:.7,e:2,v:5},{mv:'cruz',d:.34,h:.1,a:2.4,r:1.85,m:1.55,e:9,v:8,f:1}],
 needle:[{mv:'estoca',d:.22,h:.05,a:.55,r:2.5,m:.85,e:2,v:7,p:1},{mv:'estoca',d:.2,h:.05,a:.55,r:2.5,m:.8,e:2,v:7,p:1},{mv:'volta',d:.27,h:.08,a:2.5,r:2.2,m:1,e:3,v:5},{mv:'passa',d:.38,h:.1,a:.7,r:3.1,m:1.8,e:6,v:14,p:1,f:1}],
 sledge:[{mv:'alto',d:.5,h:.21,a:2.6,r:2.1,m:2,e:7,v:3,g:1},{mv:'volta',d:.48,h:.19,a:3.8,r:2.25,m:1.95,e:8,v:4},{mv:'salto',d:.74,h:.34,a:7,r:2.55,m:3.6,e:13,v:8,g:1,f:1,alt:.95}],
 bolt:[{mv:'estoca',d:.23,h:.03,a:2,r:1.7,m:.95,e:1,v:17,b:1,p:1},{mv:'volta',d:.26,h:.05,a:2.8,r:1.9,m:1,e:2,v:12,b:1},{mv:'estoca',d:.23,h:.03,a:2,r:1.7,m:.95,e:1,v:17,b:1,p:1},{mv:'passa',d:.38,h:.05,a:3,r:2.05,m:1.75,e:5,v:24,b:1,f:1}],
 espada:[{mv:'corte',d:.25,h:.07,a:2.4,r:1.95,m:1,e:2.5,v:6},{mv:'volta',d:.25,h:.07,a:2.4,r:1.95,m:1,e:2.5,v:6},{mv:'estoca',d:.26,h:.07,a:.7,r:2.5,m:1.1,e:3,v:9,p:1},{mv:'sobe',d:.28,h:.09,a:1.7,r:2.15,m:1.15,e:3,v:6},{mv:'salto',d:.48,h:.19,a:3.4,r:2.3,m:2.15,e:10,v:9,f:1,alt:.55}],
 montante:[{mv:'corte',d:.46,h:.17,a:3.6,r:2.45,m:1.95,e:7,v:4},{mv:'sobe',d:.46,h:.18,a:2.2,r:2.6,m:1.95,e:5,v:5},{mv:'giro',d:.78,h:.22,hh:[.46],a:7,r:2.7,m:1.7,e:9,v:6,f:1,volta:2}],
 sabre:[{mv:'corte',d:.17,h:.05,a:2,r:1.7,m:.66,e:1.5,v:6},{mv:'volta',d:.17,h:.05,a:2,r:1.7,m:.66,e:1.5,v:6},{mv:'sobe',d:.19,h:.06,a:1.5,r:1.85,m:.74,e:1.5,v:6},{mv:'corte',d:.17,h:.05,a:2,r:1.7,m:.66,e:1.5,v:6},{mv:'passa',d:.34,h:.08,a:3,r:2.05,m:1.45,e:5,v:19,b:1,f:1}],
 machado:[{mv:'corte',d:.35,h:.13,a:2.6,r:1.85,m:1.42,e:6,v:5},{mv:'volta',d:.35,h:.13,a:2.6,r:1.85,m:1.42,e:6,v:5},{mv:'chute',d:.26,h:.09,a:1.3,r:1.55,m:.75,e:9,v:7,at:.4},{mv:'salto',d:.58,h:.25,a:2.8,r:2.2,m:2.95,e:12,v:12,f:1,g:1,alt:.75}],
 foice:[{mv:'corte',d:.33,h:.11,a:4.2,r:2.3,m:1.2,e:3,v:4},{mv:'volta',d:.33,h:.11,a:4.2,r:2.3,m:1.2,e:3,v:4},{mv:'sobe',d:.32,h:.11,a:2.4,r:2.7,m:1.05,e:-7,v:1},{mv:'giro',d:.5,h:.15,a:7,r:2.5,m:2.1,e:8,v:5,f:1}]});
/* ritmo e peso por arma (tempo, dano, empurrão), pedidos do usuário: adagas e sabre lentos, machado muito lento, malho e espada longa mais fracos */
const LAMINA={tongs:[1.65,1.85,1.3],sabre:[1.75,1.37,1.3],machado:[1.7,.88,1],sledge:[1,.9,1],espada:[1,.85,1]};
const ritmoA=(s,t,d,e=1)=>({...s,d:s.d*t,h:s.h*t,...(s.hh?{hh:s.hh.map(x=>x*t)}:{}),m:s.m*d,e:s.e*e});
for(const w in LAMINA)ARMAS[w]=ARMAS[w].map(s=>ritmoA(s,...LAMINA[w]));
/* solte o botão um instante no meio do combo e bata de novo: sai este golpe no lugar */
const PAUSA={poker:{mv:'salto',d:.5,h:.21,a:3,r:2.2,m:2.6,e:11,v:9,f:1,g:1,alt:.7},tongs:{mv:'passa',d:.4,h:.09,a:3,r:1.9,m:2.7,e:4,v:20,b:1,f:1},needle:{mv:'giro',d:.42,h:.13,a:7,r:2.4,m:2.1,e:8,v:4,f:1},
 sledge:{mv:'giro',d:.8,h:.24,hh:[.48],a:7,r:2.45,m:2.2,e:10,v:7,f:1,volta:2},bolt:{mv:'salto',d:.5,h:.2,a:7,r:2.3,m:2.5,e:9,v:12,b:1,f:1,g:1,alt:.9},espada:{mv:'giro',d:.56,h:.13,hh:[.32],a:7,r:2.15,m:1.4,e:6,v:7,f:1,volta:2},
 montante:{mv:'estoca',d:.52,h:.2,a:.6,r:3.6,m:3.6,e:10,v:12,p:1,f:1},sabre:{mv:'giro',d:.42,h:.09,hh:[.18,.27],a:7,r:1.85,m:.75,e:3,v:8,f:1,volta:2},machado:{mv:'giro',d:.68,h:.2,hh:[.4],a:7,r:2.05,m:1.8,e:8,v:9,f:1,volta:2},foice:{mv:'salto',d:.54,h:.22,a:3.6,r:2.7,m:2.8,e:-6,v:10,f:1,alt:.8}};
for(const[w,t,d]of[['sabre',1.25,.9],['machado',1.7,.88],['sledge',1,.9],['espada',1,.85]])PAUSA[w]=ritmoA(PAUSA[w],t,d);
/* golpes mais longos para dar para ver o movimento; o dano sobe junto, então o dano por segundo não muda */
for(const w in ARMAS)ARMAS[w]=ARMAS[w].map(s=>ritmoA(s,1.2,1.2));for(const w in PAUSA)PAUSA[w]=ritmoA(PAUSA[w],1.2,1.2);
/* bater saindo da esquiva: um golpe de entrada, com 30% a mais que o primeiro do combo */
const ENTRA={poker:'passa',tongs:'cruz',needle:'passa',sledge:'sobe',bolt:'sobe',espada:'passa',montante:'passa',sabre:'sobe',machado:'sobe',foice:'giro'};
const GOLPE_E={};for(const w in ENTRA){const s=ARMAS[w][0];GOLPE_E[w]={...s,mv:ENTRA[w],p:0,d:s.d*1.15,m:s.m*1.3,r:s.r+.35,a:Math.max(2.4,s.a),v:14,e:s.e+2}}
/* quanto cada arma pesa no impacto: pausa, tremor e som */
const PESO={sledge:1.6,montante:1.45,machado:1.3,foice:1.05,tongs:.85,sabre:.85,bolt:.8,needle:.8};
/* como a arma executa: atravessa, esmaga pulando, retalha em volta ou atira à queima-roupa */
const EXEC={sledge:'esmaga',montante:'esmaga',machado:'esmaga',tongs:'retalha',foice:'retalha',sabre:'retalha',arco:'tiro',besta:'tiro',sling:'tiro',bellows:'tiro',cajado:'tiro'};
Object.assign(WEAPONS.poker,{d:'Corta dos dois lados, sobe e termina girando. Com pausa: salto esmagador.'});
Object.assign(WEAPONS.tongs,{d:'Cinco golpes curtos e pesados, no ritmo certo, com giro e corte em cruz. Com pausa: atravessa o alvo.'});
Object.assign(WEAPONS.needle,{d:'Estocadas longas e uma investida. Pelas costas, dano triplo. Com pausa: giro.'});
Object.assign(WEAPONS.sledge,{d:'Martelada, varrida e salto que esmaga em volta. Atordoa. Com pausa: giro duplo.'});
Object.assign(WEAPONS.bolt,{d:'Cada golpe é um bote que atravessa o alvo. Com pausa: queda de raio.'});
Object.assign(WEAPONS.espada,{d:'Dois cortes, estocada, corte de baixo e salto. Com pausa: giro duplo.'});
Object.assign(WEAPONS.montante,{d:'Espadão lento, de alcance enorme. Termina em giro duplo e atordoa. Com pausa: estocada longa.'});
Object.assign(WEAPONS.sabre,{d:'Cortes que fazem sangrar, até passar por dentro do alvo. Com pausa: três giros de lâmina.'});
Object.assign(WEAPONS.machado,{d:'Golpes pesados, um chute que atordoa e um salto. Bate 35% mais forte em quem tem pouca vida. Com pausa: giro duplo.'});
Object.assign(WEAPONS.foice,{d:'Arcos muito largos. O terceiro golpe puxa os inimigos. Cada acerto enche mais mana. Com pausa: salto que puxa.'});
/* ================= ATACAR ================= */
function atacar(mira,sc){
 const p=G.p,L=ARMAS[G.w],vao_=G.t-(p.ultT??-9),segue=p.t<.5&&p.ultI!==undefined&&vao_<.55;let i=segue?(p.ultI+1)%L.length:0,s=L[i],ang=mira,tipo='';
 if(p.saiEsq>0&&GOLPE_E[G.w]){s=GOLPE_E[G.w];i=0;tipo='entra'}
 else if(segue&&vao_>.2&&p.ultI>0&&p.ultI<L.length-1&&PAUSA[G.w]){s=PAUSA[G.w];i=L.length-1;tipo='pausa'}if(sc){s=sc;i=sc.cg>=1?2:0;tipo='carga'}p.saiEsq=0;
 const alc=(s.r||(s.t!==undefined?7:2))+1.5+(s.alt||0),q=op.mira&&alvoPerto(p.x,p.y,alc,mira,s.t!==undefined?.5:1.1);if(q)ang=angDe(p,q);
 const dq=q?dist(p,q)-q.r-p.r:9;p.est='atq';p.t=0;p.ang=ang;const vel=(G.viva>0?1.3:1)*(1+.03*grau())*velAtq();p.at={s,i,ang,feito:0,v:vel,tipo};p.ultI=i;p.ultT=G.t+s.d/vel;
 const v=s.b?s.v:Math.min(s.v,Math.max(0,dq)*9+1.5)*(s.v<0?0:1)+(s.v<0?s.v:0);p.vx=Math.cos(ang)*v;p.vy=Math.sin(ang)*v;
 if(s.sop){toca('sopro');efeito({k:'jatoA',src:p,ang,r:s.V*s.vi+1,d:s.d/vel+.12})}else if(sc)toca('solta');else toca(s.f?'corteF':'corte',i);if(tipo==='pausa')efeito({k:'anelP',src:p,d:.22});
 if(s.r&&s.mv!=='chute'){const at=p.at,R=()=>{if(p.at===at)efeito({k:'rastro',mv:s.mv,src:p,ang,a:s.a,r:s.r,lado:s.mv==='volta'?-1:1,f:s.f,p:s.p,n:s.volta||1,d:s.volta?(s.d-s.h*.6)/vel*1.12:Math.max(.32,s.d*.95/vel),g:s.g})},t0=(s.h-.06)/vel;t0>.02?depois(t0,R):R()}}
/* seu golpe e o do inimigo se encontram no ar: ninguém se fere e os dois recuam */
function chocou(h){const p=G.p,s=h.src;if(p.est!=='atq'||h.b||h.cor==='rubro'||h.cenario||!s||s.hp<=0||!p.at.s.r||p.choque>G.t||Math.abs(p.t*p.at.v-p.at.s.h)>.05||Math.abs(difAng(angDe(p,s),p.at.ang))>.9)return false;
 const a=angDe(p,s),X=(p.x+s.x)/2,Y=(p.y+s.y)/2-.2;p.choque=G.t+1.2;p.inv=.3;para(.09);treme(.35);aber=.5;efeito({k:'choque',x:X,y:Y,ang:a,c:'#ffffff',z:1.4,d:.3});faiscas(X,Y,26,['#fff','#ffe27a','#ffb01f'],9,a+1.57);faiscas(X,Y,12,['#fff','#ffe27a'],7,a-1.57);
 toca('aparo',{p:0,n:1});toca('metal');texto(p.x,p.y-1.35,'CHOQUE','#ffffff',1.2);p.vx=-Math.cos(a)*5;p.vy=-Math.sin(a)*5;postura(s,14);s.recuo=G.t;s.fdx=Math.cos(a);s.fdy=Math.sin(a);if(!boss(s)){s.kx=Math.cos(a)*4;s.ky=Math.sin(a)*4;tonteia(s,.35)}calor(.6);G.combT=3.2;return true}
/* apertou contra cedo demais, mas a guarda ainda está de pé: segura com stamina e passa só parte do dano */
function segurou(h){const p=G.p;if(p.est!=='contra'||p.t>.3||h.cor==='rubro'||h.cenario||p.sta<1)return false;p.sta--;p.staT=STA.pausa;const x=p.x,y=p.y,c=G.cadeia;ferir(h.dano*.4,h.src,h);if(p.est!=='morto'){G.cadeia=Math.max(0,c-1);p.est='contra';p.t=.18;texto(x,y-1.6,'BLOQUEIO','#9ae8ff',1.05);toca('metal');faiscas(x+Math.cos(p.ang)*.5,y+Math.sin(p.ang)*.5,12,['#fff','#9ae8ff'],6,p.ang)}return true}
/* ================= SAÍDA 1 DO APARO: EXECUÇÃO ================= */
function execucao(e){
 const p=G.p,a=angDe(p,e),perf=p.rip&&p.rip.perf,queb=e.quebrada>0,tipo=EXEC[G.w]||'fura',X0=p.x,Y0=p.y;if(p.rip)conta('exec');if(p.rip)p.ripCd=G.t+RIPCD;p.rip=null;p.est='exec';p.t=0;p.inv=.75;p.ang=a;p.vx=p.vy=0;p.at=null;p.ex=tipo;cancela(e);e.stun=Math.max(e.stun,.6);
 const total=forcaRip()*(queb?7:boss(e)?(perf?3.2:2.2):perf?6:4.2),cabe=(x,y)=>!soli(x-.25,y-.2)&&!soli(x+.25,y+.2)&&x>1.3&&x<W-1.3&&y>1.4&&y<H-1.3,vaiA=(x,y)=>{if(cabe(x,y)){p.x=x;p.y=y;return true}return false};
 toca('saque');zoom=1.6;devagar(.35,.22);let fase=0;
 const fere=(k,ang,o={})=>{if(e.hp<=0)return;ferirInimigo(e,total*k,ang,'riposta',{crit:1,pesado:o.f,emp:o.f?12:1})},corta=(ang,r=1.6,d=.42)=>efeito({k:'talho',x:e.x,y:e.y-.2,ang,r:e.r*2+r,d}),forte=()=>{para(.13);treme(.65);aber=.5;toca('execucao');if(queb)e.executada=1;G.combo+=3;G.combT=3.2;calor(1)};
 const fim=t=>{if(p.t<=t)return;p.est='livre';p.t=0;p.exec=null;p.ex=null;p.ultT=G.t};
 if(tipo==='fura')p.exec=()=>{const q=Math.min(1,p.t/.1),X=e.x+Math.cos(a)*(e.r+.95),Y=e.y+Math.sin(a)*(e.r+.95);if(fase===0){p.x=X0+(X-X0)*q;p.y=Y0+(Y-Y0)*q;if(q>=1){fase=1;if(!vaiA(X,Y)){p.x=e.x-Math.cos(a)*(e.r+.7);p.y=e.y-Math.sin(a)*(e.r+.7);if(soli(p.x,p.y)){p.x=X0;p.y=Y0}}
   efeito({k:'risco',x:X0,y:Y0,X:p.x,Y:p.y,c:'#fff',d:.4});corta(a+rnd(-.4,.4));forte();fere(1,a,{f:1})}}fim(.34)};
 if(tipo==='esmaga')p.exec=()=>{const T=.17,q=Math.min(1,p.t/T),X=e.x-Math.cos(a)*(e.r+.75),Y=e.y-Math.sin(a)*(e.r+.75);p.pulo=Math.sin(q*3.14)*1.25;if(fase===0){p.x=X0+(X-X0)*q;p.y=Y0+(Y-Y0)*q;if(q>=1){fase=1;p.pulo=0;if(soli(p.x,p.y)){p.x=X0;p.y=Y0}forte();treme(.5);efeito({k:'rastro',mv:'salto',src:p,ang:a,a:3,r:2.4,lado:1,f:1,n:1,d:.26});mancha(e.x,e.y,'racha');onda(e.x,e.y,2.8,'#ffd98a',.4);faiscas(e.x,e.y,26,['#fff','#ffd98a','#a08a70'],9);
   for(const o of vivos())if(o!==e&&dist(o,e)<2.6+o.r)ferirInimigo(o,total*.35,angDe(e,o),'riposta',{pesado:1,emp:9});fere(1,a,{f:1})}}fim(.42)};
 if(tipo==='retalha'){const N=[[.07,2.5,.25],[.15,-2.1,.25],[.23,.2,.5]];p.exec=()=>{while(fase<3&&p.t>=N[fase][0]){const[,g,k]=N[fase],b=a+g,ox=p.x,oy=p.y,X=e.x+Math.cos(b)*(e.r+.85),Y=e.y+Math.sin(b)*(e.r+.85);if(vaiA(X,Y))efeito({k:'risco',x:ox,y:oy,X:p.x,Y:p.y,c:'#ffffff',d:.28});p.ang=angDe(p,e);fase++;corta(p.ang+(fase===2?.9:-.6),fase===3?1.8:1.1,.34);toca('corteF');if(fase===3)forte();else{para(.045);treme(.25)}fere(k,p.ang,{f:fase===3})}fim(.42)}}
 if(tipo==='tiro')p.exec=()=>{if(fase===0&&p.t>=.1){fase=1;const X=e.x+Math.cos(a)*5,Y=e.y+Math.sin(a)*5;efeito({k:'risco',x:p.x+Math.cos(a)*.6,y:p.y+Math.sin(a)*.6-.15,X,Y,c:'#fff',d:.4,z:2.2});corta(a,1.2);forte();for(const o of vivos())if(o!==e){const u=(o.x-p.x)*Math.cos(a)+(o.y-p.y)*Math.sin(a),v=Math.abs(-(o.x-p.x)*Math.sin(a)+(o.y-p.y)*Math.cos(a));if(u>0&&u<dist(p,e)+5&&v<o.r+.35)ferirInimigo(o,total*.45,a,'riposta',{pesado:1,emp:8})}fere(1,a,{f:1});p.vx=-Math.cos(a)*5;p.vy=-Math.sin(a)*5}p.vx*=.93;p.vy*=.93;fim(.36)}}
/* ================= POSES =================
   cada movimento tem três poses (recuo, acerto, fim) e duas no meio do caminho; a quinta posição guarda mão esquerda, pés e altura */
Object.assign(GOLPE,{
 sobe0:[[-.42,.72,-.12],[-.5,-.5,-.65],-.6,.2],sobe1:[[-.04,1.18,.58],[.08,.3,.95],.22,.02],sobe2:[[.16,1.8,.1],[.3,.88,-.35],.6,-.16],sobe01:[[-.32,.84,.4],[-.3,-.4,.86],-.12,.14],sobe12:[[.08,1.58,.42],[.25,.85,.45],.46,-.08],
 giro0:[[.26,1.12,.14],[.82,.08,-.5],.75,.08],giro1:[[-.52,1.12,.3],[-.94,-.03,.32],-.1,.14,{me:[.46,1.08,-.14]}],giro2:[[-.5,1,-.06],[-.88,-.2,-.38],-.5,.12],
 salto0:[[-.1,1.88,-.1],[0,.7,-.72],-.1,-.14,{pe:[[-.13,.34,-.26],[.13,.46,.14]],y:.04}],salto1:[[-.1,.74,.62],[0,-.42,.9],.1,.5,{pe:[[-.2,.07,-.26],[.2,.07,.24]],y:-.2}],salto2:[[-.12,.78,.56],[0,-.5,.84],.12,.4,{pe:[[-.2,.07,-.24],[.2,.07,.24]],y:-.14}],salto01:[[-.1,1.56,.46],[0,.5,.86],.02,.2,{pe:[[-.15,.2,-.26],[.16,.26,.2]],y:-.04}],
 cruz0:[[-.5,1.36,.02],[-.5,.72,-.3],0,-.08,{me:[.5,1.36,.02]}],cruz1:[[.14,1.08,.56],[.74,-.2,.6],0,.28,{me:[-.14,1.14,.54]}],cruz2:[[.42,.84,.24],[.85,-.35,.1],0,.24,{me:[-.42,.84,.24]}],
 chute0:[[-.44,1.08,-.06],[-.4,.75,.2],-.3,.02,{pe:[[-.12,.07,-.06],[.1,.52,.26]]}],chute1:[[-.46,1.12,-.12],[-.5,.7,-.1],-.15,-.3,{pe:[[-.12,.07,-.1],[.04,.84,.72]],y:.04}],chute2:[[-.42,1.05,.02],[-.4,.7,.35],0,.02,{pe:[[-.12,.07,-.1],[.1,.3,.42]]}],
 passa01:[[.02,1.02,.46],[.5,-.02,.86],.4,.4,{pe:[[-.13,.07,-.1],[.13,.07,.05]],y:-.125}],passa0:[[.24,.94,-.06],[.55,-.1,-.8],.8,.36,{pe:[[-.13,.07,.28],[.13,.1,-.34]],y:-.12}],passa1:[[-.3,1.08,.52],[-.7,.04,.7],0,.42,{pe:[[-.13,.07,-.38],[.13,.07,.36]],y:-.13}],passa2:[[-.62,1.16,.04],[-.92,.14,-.3],-.5,.32,{pe:[[-.13,.07,-.4],[.14,.07,.36]],y:-.11}],
 estoca2:[[-.26,1.14,.44],[-.06,.16,.98],.18,.14],alto2:[[-.12,.8,.58],[0,-.58,.8],.16,.4],
 corte01:[[-.42,1.32,.34],[-.6,.36,.7],-.2,.1],corte12:[[.2,1.08,.5],[.9,-.05,.45],.6,.2],volta01:[[.18,1.24,.44],[.62,.3,.72],.42,.14],volta12:[[-.36,1.1,.44],[-.9,-.03,.42],-.28,.18],
 rebate:[[.3,1.4,.42],[.8,.5,-.3],.55,-.06],desliza:[[-.42,.92,-.32],[-.32,-.08,-.94],-.35,.6,{pe:[[-.12,.17,-.46],[.12,.07,.36]],y:-.14}]});
const meioP=(a,b)=>[a[0].map((v,i)=>(v+b[0][i])/2),V3.n(a[1].map((v,i)=>(v+b[1][i])/2)),(a[2]+b[2])/2,(a[3]+b[3])/2,a[4]&&b[4]?{pe:a[4].pe&&b[4].pe&&a[4].pe.map((v,i)=>v.map((q,j)=>(q+b[4].pe[i][j])/2)),me:a[4].me&&b[4].me&&a[4].me.map((v,i)=>(v+b[4].me[i])/2),y:((a[4].y||0)+(b[4].y||0))/2}:undefined];
const MOVS=['corte','volta','sobe','alto','estoca','passa','salto','cruz','chute'];
for(const m of MOVS){if(!GOLPE[m+'01'])GOLPE[m+'01']=meioP(GOLPE[m+0],GOLPE[m+1]);if(!GOLPE[m+'12'])GOLPE[m+'12']=meioP(GOLPE[m+1],GOLPE[m+2])}
const LONGE=()=>ARMAS[G.w][0].t!==undefined, girou=p=>{const s=p.at.s;return clamp((p.t*p.at.v-s.h*.55)/(s.d*.74-s.h*.55),0,1)};
/* pose do herói neste instante: o acerto cai sempre na pose do meio */
function quadroH(p){if(p.cg>0&&p.est==='livre'){const k=cargaDe(p);return'q'+(k<.34?0:k<1?1:2)+(mexe()&&Math.hypot(p.vx||0,p.vy||0)>.6?((p.anda*.9*4|0)%4)*2:'s')}if(p.at){const s=p.at.s,u=p.t*p.at.v,h=s.h;if(s.t!==undefined)return u<h*.9?'estoca0':'estoca1';if(s.mv==='giro'){const k=girou(p);return k<=0?'giro0':k<1?'giro1':'giro2'}
  let k=u<h*.6?'0':u<h*.92?'01':u<h+.045?'1':u<h+.1?'12':'2';if(IN.toque&&k.length>1)k=k[0];return s.mv+k}
 if(p.est==='contra')return p.reb>0?'rebate':'contra';if(p.est==='exec'){const x=p.ex;if(x==='tiro')return p.t<.1?'estoca0':'estoca1';if(x==='esmaga')return p.t<.13?'salto0':p.t<.3?'salto1':'salto2';if(x==='retalha')return p.t<.07?'corte0':p.t<.15?'corte1':p.t<.23?'volta1':p.t<.32?'corte1':'corte2';return p.t<.07?'passa0':p.t<.12?'passa1':'passa2'}
 if(p.est==='dor')return'recua';if(!mexe())return'r0';if(p.est==='esq')return'desliza';if(Math.hypot(p.vx||0,p.vy||0)>.6)return'a'+((p.anda*.72*8|0)%8+8)%8;return tR*.21%1<.12?'r2':'r'+((tR*1.4|0)%2)}
/* o giro troca de direção em vez de pose: oito lados já prontos dão a volta inteira */
const direcaoH=p=>{if(!p.at)return dir8(p.f);const s=p.at.s;let a=p.at.ang;if(s.mv==='giro')a+=girou(p)*TAU*(s.volta||1);return dir8([Math.cos(a),Math.sin(a)])};
/* poses que a arma atual usa, das mais importantes para as do meio do caminho */
function quadrosH(){const A=['r0','r1','a0','a1','a2','a3','a4','a5','a6','a7','contra','rebate','desliza','recua'],x=EXEC[G.w]||'fura';if(LONGE())return[...A,'estoca0','estoca1',...[0,1,2].flatMap(k=>['s',0,2,4,6].map(n=>'q'+k+n))];
 const M=new Set([...ARMAS[G.w],PAUSA[G.w],GOLPE_E[G.w]].map(s=>s.mv).concat(x==='fura'?'passa':x==='esmaga'?'salto':['corte','volta'])),L=[...M];return[...A,...L.flatMap(m=>[m+0,m+1,m+2]),...(IN.toque?[]:L.filter(m=>m!=='giro').flatMap(m=>[m+'01',m+'12']))]}
const baseH=q=>/^[a-z]+(01|12)$/.test(q)?q.slice(0,-1):q;
/* ================= RASTROS ================= */
/* crescente em pé: desce de trás da cabeça até o chão, ou sobe do chão */
function arcoAlto(x,y,ang,r,q,sobe,c,al,esp){g.save();g.globalCompositeOperation='lighter';const e=1-Math.pow(1-clamp(q*1.6,0,1),3),f=clamp(q*1.5-.5,0,1),Z0=-.55,Z1=1.95,n=20,ca=Math.cos(ang),sa=Math.sin(ang),P=(k,R)=>{const z=sobe?Z1+(Z0-Z1)*k:Z0+(Z1-Z0)*k;return[(x+ca*R*Math.sin(z))*C,(y-.32+sa*R*.86*Math.sin(z)-R*.82*Math.cos(z))*C]};
 for(const[k,cor,op_]of[[1,c,.5],[.6,c,.8],[.24,'#ffffff',1]]){g.beginPath();for(let i=0;i<=n;i++)g.lineTo(...P(f+(e-f)*i/n,r));for(let i=n;i>=0;i--)g.lineTo(...P(f+(e-f)*i/n,r-Math.sin(i/n*2.6)*esp*k));g.closePath();g.globalAlpha=op_*al;g.fillStyle=cor;g.fill()}g.restore()}
function desRastro(f,q){const p=f.src,X=p.x,Y=p.y-.15-(p.pulo||0)*.6,c=corH(),al=1-q*q,m=f.mv,esp=f.f?.62:.42;
 if(m==='alto'||m==='salto'){arcoAlto(X,Y,f.ang,f.r*.95,q,0,c,al,esp*1.1)}
 else if(m==='sobe')arcoAlto(X,Y,f.ang,f.r*.95,q,1,c,al,esp);
 else if(m==='cruz'){for(const k of[-1,1])lamina(X,Y,f.ang+k*.22,2,f.r,q,k,c,al,esp*.8)}
 else if(m==='giro'){const n=f.n,z=q*n,i=Math.min(n-1,z|0),k=z-i;lamina(X,Y,f.ang,6.2,f.r,k*.75,1,c,1-k*k*k,esp);if(i)lamina(X,Y+.12,f.ang,6.2,f.r*.92,Math.min(1,.62+k*.6),1,c,Math.max(0,.5-k),esp*.7)}
 else if(f.p){const L=f.r*C*Math.min(1,q*3),s=1-q;g.save();g.translate(X*C,Y*C);g.rotate(f.ang);g.globalCompositeOperation='lighter';g.globalAlpha=s;poly([[C*.3,-C*.13*s],[L,0],[C*.3,C*.13*s]],c);poly([[C*.4,-C*.05*s],[L*1.05,0],[C*.4,C*.05*s]],'#fff');g.lineCap='round';g.strokeStyle=c;g.lineWidth=C*.02;for(const k of[-.24,.24]){g.beginPath();g.moveTo(L*.35+L*q*.3,k*C);g.lineTo(L*(.7+q*.2),k*C*.7);g.stroke()}g.restore()}
 else lamina(X,Y,f.ang,Math.min(6.2,f.a),f.r,q,f.lado,c,al,esp);
 luz(p.x+Math.cos(f.ang),p.y+Math.sin(f.ang),2.2,c,.7*(1-q))}
/* balanço do corpo: recua e agacha antes do golpe, estica no acerto, assenta passando um pouco do ponto. Arma pesada mexe mais */
function balancoH(p,o){const W_=PESO[G.w]||1;
 if(p.at){const s=p.at.s,u=p.t*p.at.v,h=s.h,cx=Math.cos(p.at.ang),cy=Math.sin(p.at.ang),alto=s.mv==='alto'||s.mv==='salto',estoca=s.mv==='estoca'||s.mv==='passa';let k,sx=0,sy=0,rot=0;
  if(u<h){const a=u/h,r=Math.sin(a*1.5708);k=-.7*r;/* preparo */if(alto){sy=.07*r;sx=-.04*r}else{sy=-.07*r;sx=.05*r}rot=-.09*r*(s.mv==='volta'?-1:1)}
  else{const b=clamp((u-h)/Math.max(.01,s.d-h),0,1),soco=Math.exp(-b*7);k=1.35*soco+Math.sin(b*3.14)*.35-.12*Math.sin(b*6.28)*(1-b);/* acerto e assentamento */
   if(estoca){sx=.13*soco*Math.abs(cx)-.06*soco*Math.abs(cy);sy=.13*soco*Math.abs(cy)-.06*soco*Math.abs(cx)}else if(alto){sy=-.14*soco;sx=.11*soco}else{sx=.08*soco;sy=-.04*soco}rot=.13*soco*(s.mv==='volta'?-1:1)}
  o.dx+=cx*.15*k*W_;o.dy+=cy*.1*k*W_;o.rot+=(cx*.05*k+(still?0:rot))*W_;if(!still){o.sx+=sx*W_;o.sy+=sy*W_}
  if(s.mv==='giro'&&!still){const q=girou(p);o.dy-=Math.sin(q*3.14)*.16*W_}
  if(s.alt&&u<h)o.dy-=Math.sin(u/h*3.14)*s.alt;if(s.alt&&u>=h){const z=Math.max(0,1-(u-h)/.14);o.sy-=.1*z;o.sx+=.08*z}}
 else if(p.cg>0&&p.est==='livre'){const k=cargaDe(p),t=k>=1&&!still?Math.sin(tR*47)*.018:0;o.dx-=Math.cos(p.ang)*.14*k-t;o.dy-=Math.sin(p.ang)*.09*k;o.rot-=Math.cos(p.ang)*.07*k;if(!still){o.sy-=.05*k;o.sx+=.03*k}}
 if(p.est==='exec'&&p.pulo>0)o.dy-=p.pulo;if(p.est==='contra'&&p.reb>0){const z=p.reb/.24;o.dx-=Math.cos(p.ang)*.12*z;o.dy-=Math.sin(p.ang)*.08*z;o.rot-=Math.cos(p.ang)*.09*z}}
/* inimigo que levou: o corpo cede na direção do golpe e volta; aparado, cede bem mais */
function cedeI(e){let r=0;if(e.levou){const t=G.t-e.levou;if(t<.3)r+=(e.fdx||0)*(e.flz>1?.24:.13)*Math.exp(-t*11)*Math.cos(t*20)}if(e.recuo){const t=G.t-e.recuo;if(t<.55)r+=(e.fdx||0)*.34*Math.exp(-t*5)*Math.cos(t*8)}return boss(e)?r*.4:r}
