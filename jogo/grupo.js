/* Coroa Partida: jogo em grupo (só nas masmorras), até 4 pessoas.
   Cada um simula o próprio herói: vida, cartas, itens e contra-ataque são exatos e só dele.
   Quem lidera (lugar 0) roda os inimigos, as ondas e o vilão. Para mirar em outra pessoa, G.p vira o boneco dela por um instante (comHeroi).
   Golpes, projéteis e poças do inimigo são avisados na criação; cada um confere só se acertaram o próprio herói.
   O dano nos inimigos sai na hora na tela de quem bateu e segue como diferença; a vida certa volta de quem lidera.
   GR = {eu, on, sala, J:[quem está em cada lugar]}. O transporte fica em rede.js: manda(para, tipo, dados, rápido) e chegou(de, tipo, dados). */
const CORG=[{n:'Dourado',c:'#ffcf5a',r:['#ffe9a8','#c8902a','#4a2c08'],k:['#e0a838','#5a3608']},{n:'Azul',c:'#4fb8ff',r:['#a8dcff','#2a78c8','#0a2850'],k:['#3a98e8','#0c3468']},{n:'Verde',c:'#6be07a',r:['#b8f4b8','#2e9a48','#0c3c1c'],k:['#48c060','#10481e']},{n:'Rosa',c:'#ff6fae',r:['#ffc4dc','#c83a7a','#4e0c2c'],k:['#e8508e','#5e1036']}];
let GR=null;
const emG=()=>!!(GR&&GR.on), soG=()=>emG()&&GR.eu>0, hostG=()=>emG()&&GR.eu===0, euSou=()=>GR?GR.eu:0;
const vivosG=()=>GR?GR.J.filter(j=>j&&!j.saiu&&!(GR.on&&j.fora)):[], outrosG=()=>vivosG().filter(j=>j.s!==GR.eu), dePe=()=>vivosG().filter(j=>!(j.s===GR.eu?G.p.est==='morto':j.caido));
const minhaCor=()=>emG()?CORG[GR.eu].c:'#ffffff', pDe=s=>s===GR.eu?G.p:GR.J[s]&&GR.J[s].p, r2=v=>Math.round(v*100)/100, r3=v=>Math.round(v*1000)/1000;
/* o que os outros precisam para me desenhar */
const minhaCara=()=>{const q={};for(const s of Object.keys(SLOT)){const i=vestido(s);if(i)q[s]={t:s==='arma'&&G&&G.p?G.w:i.t,r:i.r,u:i.u,s}}return{cls:meta.cls,skin:meta.skin[meta.cls]||0,eq:q,nv:fichaH(meta.cls).n}};
const bonecoG=s=>({...heroiNovo(),$J:s,x:W/2,y:H-3.2,tx:W/2,ty:H-3.2,q:'r0',d:6,veu:0});
/* ================= COMEÇAR E ACABAR ================= */
/* só quem lidera chama: avisa todos e começa junto */
function partidaG(M){if(!GR||GR.eu)return;M.n=vivosG().length;M.dif=op.dif;M.J=vivosG().map(j=>j.s);for(const j of vivosG())j.ok=0;manda(null,'comeca',{M});entraG(M)}
function entraG(M){GR.on=1;GR.M=M;GR.fila=[];GR.fx=[];GR.nid=1;GR.vivos=new Map();GR.som=new Set();GR.seq=0;GR.pend=[];GR.tP=GR.tE=0;GR.ctx=GR.eu;GR.fim=0;GR.dif0=op.dif;for(const j of GR.J)if(j)j.fora=M.J&&!M.J.includes(j.s);op.dif=M.dif??op.dif;for(const j of vivosG()){j.p=bonecoG(j.s);j.caido=0;j.hp=j.max=1;j.pronto=0;j.ack=0;j.visto=performance.now()}
 pausado=false;novaSalaG();comecaMasm(M)}
function saiJogoG(){if(!GR||!GR.on)return;GR.on=0;if(GR.dif0!==undefined)op.dif=GR.dif0}
/* volta para a sala de espera, com o grupo ainda ligado */
function voltaSala(){saiJogoG();menuInicial();G.scr='grupo'}
function largaGrupo(){if(!GR)return;manda(null,'tchau',0);if(canal)canal.manda({de:GR.eu,para:null,l:[['tchau',0]]});saiJogoG();fechaRede();GR=null}
/* alguém caiu da conexão ou saiu */
function saiuG(s){if(!GR||!GR.J[s]||GR.J[s].saiu)return;const j=GR.J[s];j.saiu=1;if(!GR.eu&&!modoAba&&ses)rpc('tira_membro',{p_lugar:s}).catch(()=>{});if(GR.on){aviso(j.nome+' saiu do grupo.');if(G.masm&&!j.fora)G.masm.n=Math.max(1,vivosG().length);/* quem chega depois vem mais fraco */if(s===0){aviso('Quem liderava saiu. A masmorra acabou aqui.');fimMasm(0)}else if(GR.eu===0){confereG()}}else if(s===0){GR=null;fechaRede();recadoG='Quem liderava fechou o grupo.'}if(telaAnt)ui(true)}
function novaSalaG(){GR.sala=0;GR.abre=0;GR.pronto=0;GR.espT=0;GR.net=new Map();GR.mortos=new Set();GR.gol=new Map();GR.pend=[];GR.fila=[];GR.fx=[];GR.mapa=null;GR.mecA='';GR.faixaA=null;GR.pz=0;GR.rev=null;for(const j of vivosG()){j.pronto=0;j.campo=null}}
/* ================= ALVO ================= */
function alvoDe(e){const L=dePe();if(!L.length)return GR.eu;if(e.prov>0&&L.some(j=>j.s===e.provD))return e.alvoG=e.provD;let a=e.alvoG;const vale=s=>{const j=L.find(j=>j.s===s);return j&&!(pDe(s).veu>0)};
 if(a!==undefined&&(e.co||(e.alvoT||0)>G.t)&&L.some(j=>j.s===a))return a;e.alvoT=G.t+.6;let m=null,md=1e9;for(const j of L){const p=pDe(j.s),d=dist(e,p)*(j.s===a?.72:1)+(p.veu>0?40:0);if(d<md){md=d;m=j.s}}return e.alvoG=m}
/* roda fn com o herói de outra pessoa no lugar do meu, e manda para ela o que mudou */
function comHeroi(s,fn){if(s===GR.eu||!GR.J[s]){const c=GR.ctx;GR.ctx=GR.eu;try{return fn()}finally{GR.ctx=c}}const j=GR.J[s],p=j.p,p0=G.p,c0=GR.ctx,k0=campo,x=p.x,y=p.y,u=p.vx,v=p.vy;p.lentoT=0;G.p=p;GR.ctx=s;campo=j.campo;
 try{return fn()}finally{G.p=p0;GR.ctx=c0;j.campo=campo;campo=k0;if(p.x!==x||p.y!==y||p.vx!==u||p.vy!==v||p.lentoT>0){const q=j.emp=j.emp||[0,0,0,0,0];q[0]+=p.x-x;q[1]+=p.y-y;q[2]+=p.vx-u;q[3]+=p.vy-v;q[4]=Math.max(q[4],p.lentoT)}}}
const longeG=()=>emG()&&GR.ctx!==GR.eu;
/* no lugar de "for e of foes: inimigo(e)" */
function passoInimigosG(dm){if(GR.eu===0){const f=faixa,a=avisoTxt;ecoa=2;for(const e of[...G.foes])comHeroi(alvoDe(e),()=>inimigo(e,dm));ecoa=0;if(faixa!==f&&faixa)poeFila('fa',{...faixa});if(avisoTxt!==a&&avisoTxt)poeFila('av',avisoTxt.t)}
 else for(const e of G.foes)segueI(e,dm)}
function camposG(){for(const j of dePe())comHeroi(j.s,fazCampo)}
/* inimigo na tela de quem não lidera: segue a posição recebida */
const DECAI=['stun','fz','sh','quebrada','guarda','nasce','prov','imune','ab','golpeT'];
function segueI(e,dt){e.flash-=dt;for(const k of DECAI)if(e[k]>0){const v=e[k]-dt;if(k==='nasce'&&v<=0){onda(e.x,e.y,boss(e)?4:1.3,th0()[5],.35);toca('nasce');if(boss(e))treme(.8)}e[k]=v;if(e._v&&e._v[k]>0)e._v[k]-=dt}if(e.quebrada<=0&&e.executada)e.executada=0;
 if(e.tx===undefined)return;const d=Math.hypot(e.tx-e.x,e.ty-e.y),x=e.x,y=e.y,k=d>3.5?1:1-Math.exp(-15*dt);e.x+=(e.tx-e.x)*k;e.y+=(e.ty-e.y)*k;e.ar+=((e.tar||0)-e.ar)*Math.min(1,20*dt);if(Math.abs(e.ar)<.005)e.ar=0;const q=Math.min(1,10*dt);if(d<=3.5){e.vx+=((e.x-x)/dt-e.vx)*q;e.vy+=((e.y-y)/dt-e.vy)*q;e.anda+=Math.hypot(e.x-x,e.y-y)}if(e.ta!==undefined){const a=Math.atan2(e.f[1],e.f[0]),b=a+difAng(e.ta,a)*Math.min(1,14*dt);e.f=[Math.cos(b),Math.sin(b)]}}
/* ================= TRADUÇÃO: só dados simples passam pela rede ================= */
function limpo(o,n=0){const r={};for(const k in o){if(k[0]==='_'||k[0]==='$'||k==='ja'||k==='jm')continue;const v=o[k],t=typeof v;if(t==='number'){if(isFinite(v))r[k]=r3(v)}else if(t==='string'||t==='boolean')r[k]=v;else if(v&&t==='object'){if(v.$J!==undefined)r[k]={$j:v.$J};else if(v===G.p)r[k]={$j:GR.eu};else if(Array.isArray(v)){if(v.length<48&&n<3)r[k]=v.filter(x=>typeof x!=='function').map(x=>typeof x==='number'?r3(x):x&&typeof x==='object'?Array.isArray(x)?x.map(y=>typeof y==='number'?r3(y):typeof y==='string'?y:0):limpo(x,n+1):x)}else if(v instanceof Set||v instanceof Map)continue;else if(v.k&&v.id!==undefined&&FOES[v.k])r[k]={$e:v.id};else if(n<2)r[k]=limpo(v,n+1)}}return r}
function volta_(o){for(const k in o){const v=o[k];if(v&&typeof v==='object'){if(v.$e!==undefined)o[k]=G.foes.find(e=>e.id===v.$e);else if(v.$j!==undefined)o[k]=pDe(v.$j);else if(!Array.isArray(v))volta_(v)}}return o}
const poeFila=(t,d)=>{GR.fila.push([t,d])};
/* efeitos que eu causo e os outros também veem (chamado por efeito, faiscas e toca quando ecoa está ligado) */
let ecoa=0;const SEMECO=new Set(['alvo_','txt','poeira','brilho','metade','fant','portal']);
function ecoFx(o){if(!emG()||SEMECO.has(o.k)||GR.fx.length>26)return;GR.fx.push(limpo(o))}
function ecoSom(k){if(ecoa===2&&emG()&&GR.som.size<6)GR.som.add(k)}
/* ================= O QUE MUDOU DESDE O ÚLTIMO ENVIO ================= */
/* a cada passo: dá número ao que nasceu agora e tira o que não é daqui */
function marcaG(){const h=GR.eu===0;for(const[L,t]of[[G.golpes,'g'],[G.balas,'b'],[G.poças,'c'],[zonas,'z']])for(const o of L){if(o._n||o.vis)continue;const meu=t==='z'||o.heroi;if(!meu&&!h){o._x=1;continue}o._n=GR.eu*1e6+GR.nid++;o._h=!o.heroi&&t!=='z';o._F=G.t+(o.t||0);GR.vivos.set(o._n,o);o._t=t;GR.fila.push([t,o])}
 if(!h){G.golpes=G.golpes.filter(o=>!o._x);G.balas=G.balas.filter(o=>!o._x);G.poças=G.poças.filter(o=>!o._x)}}
/* golpes e projéteis do inimigo que acabaram antes da hora: avisa para sumirem das outras telas */
function sumiuG(){const L=[];for(const[n,o]of GR.vivos){const lista=o._t==='g'?G.golpes:o._t==='b'?G.balas:null;if(lista?lista.includes(o)&&!o.heroi===o._h:o.t>0)continue;GR.vivos.delete(n);if(o._t==='g'&&o._h&&o.t<o.tel+o.dur-.05&&!(o.forma==='anel'&&o.raio>o.R)||o._t==='b'&&o._h&&(o.heroi||o.vida===0||o.vida>.1)||o._t==='z'&&G.t<o._F-.3)L.push(n)}if(L.length)poeFila('sx',L)}
const MARCA_=['hp','ps','cs'], MAXI=['stun','fz','sh'], DOSE=['po','bl','qu'];
/* o que eu fiz com cada inimigo desde o último envio (quem não lidera) */
function meuDano(){const L=[];for(const e of G.foes){const v=e._v;if(!v)continue;const o={};let n=0;for(const k of MARCA_){const d=e[k]-v[k];if(Math.abs(d)>.001){o[k]=r3(d);v[k]=e[k];n=1}}for(const k of MAXI)if(e[k]>(v[k]||0)+.05){o[k]=r2(e[k]);v[k]=e[k];n=1}for(const k of DOSE)if(e[k]!==v[k]){o[k]=e[k];v[k]=e[k];n=1}
  if(e.quebrada>(v.quebrada||0)+.3){o.qb=r2(e.quebrada);v.quebrada=e.quebrada;n=1}if(v.guarda>0&&!(e.guarda>0)&&e._gd){o.gd=1;n=1}e._gd=0;if(e.prov>(v.prov||0)+.2){o.pv=r2(e.prov);v.prov=e.prov;n=1}if(e.kx||e.ky){o.k=[r2(e.kx),r2(e.ky)];if(e.lanc>0)o.l=1;e.kx=e.ky=0;n=1}if(e._cx){o.cx=1;e._cx=0;n=1}if(e._src){o.s=e._src;e._src=null;n=1}if(n)L.push([e.id,o])}
 for(const[id,m]of GR.matei||[])L.push([id,m]);GR.matei=[];return L}
/* quem lidera recebe o dano dos outros */
function danoG(de,q){if(q.a!==G.area)return;GR.J[de].ack=q.s;for(const[id,o]of q.e){const e=G.foes.find(e=>e.id===id);if(!e||e.hp<=0)continue;comHeroi(de,()=>{const m=G.mec;if(o.s&&m&&boss(e))for(const[s,d,x]of o.s)MEC[m.i].f?.(m,e,d,s,{dot:x&1,pesado:x&2});if(o.cx)cancela(e);for(const k of MAXI)if(o[k])e[k]=Math.max(e[k],o[k]);for(const k of DOSE)if(o[k]!==undefined)e[k]=o[k]?Math.max(e[k],o[k]):0;if(o.cs)e.cs=Math.max(0,e.cs+o.cs);if(o.qb){e.ps=0;e.quebrada=o.qb;e.executada=0;e.stun=Math.max(e.stun,o.qb)}else if(o.ps){e.ps=Math.max(0,e.ps+o.ps);e.psT=2.5;if(e.ps>=e.pm)postura(e,.01)}if(o.k){e.kx+=o.k[0];e.ky+=o.k[1];if(o.l)e.lanc=.35}if(o.gd){e.guarda=0;if(!e.co){e.co=corte(e,{tel:.34,r:2,v:11});e.esp=0}}if(o.pv){e.prov=o.pv;e.provD=de}
  if(o.hp){e.hp-=-o.hp;e.flash=.1;e.levou=G.t;e.ult=o.u||'arma';e.flz=1}if(o.mt&&!boss(e))e.hp=0;if(e.hp<=0&&!e.morto){const a=o.k?Math.atan2(o.k[1],o.k[0]):o.an||0;e.hp=0;morre(e,a,1)}})}}
/* estado dos inimigos para quem não lidera: só o que mudou */
const FORAE=new Set(['x','y','f','vx','vy','kx','ky','co','mov','cd','esp','giro','giroT','dot','psT','imu','cdE','lanc','anda','arT','ar','atraso','sg','last','toa','flash','fdx','fdy','flz','levou','bloq','recuo','lavaT','espT','nasceT','alvoG','alvoT','bateu','tom0','provD','id','ult','cdB']);
function difE(e){let v=GR.net.get(e.id);if(!v){v={t:G.t};for(const k in e)if(!FORAE.has(k)&&k[0]!=='_'&&typeof e[k]!=='function'&&typeof e[k]!=='object')v[k]=e[k];GR.net.set(e.id,v);return{novo:{...limpo(e),co:undefined,x:r2(e.x),y:r2(e.y)}}}
 const o={},dt=G.t-v.t;let n=0;v.t=G.t;for(const k in e){if(FORAE.has(k)||k[0]==='_')continue;const a=e[k],b=v[k],t=typeof a;if(t==='object'&&a||t==='function')continue;if(DECAI.includes(k)){const pv=(b||0)-dt;if(a>0||pv>0){if(Math.abs((a||0)-pv)>.12&&!(a<=0&&pv<.12)){o[k]=r2(a||0);n=1;v[k]=a}else v[k]=pv}else v[k]=a}else if(k==='ps'){if(Math.abs(a-(b||0))>2.5){o[k]=r2(a);v[k]=a;n=1}}else if(t==='number'?Math.abs(a-(b??1e9))>(k==='hp'?.02:.001):a!==b){o[k]=t==='number'?r3(a):a===undefined?null:a;v[k]=a;n=1}}return n?{dif:o}:null}
function pacoteE(){const n=[],d=[],q={o:G.ondas.flat().length,a:G.area,k:vivosG().map(j=>[j.s,j.ack||0])};for(const e of G.foes){const r=difE(e);if(r)r.novo?n.push(r.novo):d.push([e.id,r.dif])}if(n.length)q.n=n;if(d.length)q.d=d;if((GR.nv=(GR.nv||0)+1)%20===0)q.v=G.foes.map(e=>e.id);if(G.mec){const m={};for(const k in G.mec){const v=G.mec[k];if(typeof v==='number')m[k]=r2(v);else if(typeof v==='string')m[k]=v}const t=m.t;delete m.t;const s=JSON.stringify(m);if(s!==GR.mecA||GR.nv%30===0){GR.mecA=s;m.t=t;q.m=m}}return q}
function recebeE(q){if(q.a!==G.area)return;GR.falta=q.o;const ac=(q.k.find(k=>k[0]===GR.eu)||[0,0])[1];GR.pend=GR.pend.filter(p=>p.s>ac);
 for(const o of q.n||[]){if(G.foes.some(e=>e.id===o.id)||GR.mortos.has(o.id))continue;const e={...o,f:o.f||[0,1],co:null,mov:null,vx:0,vy:0,kx:0,ky:0,ar:o.ar||0,tx:o.x,ty:o.y,anda:o.anda||0,flash:0};e._v={hp:e.hp,ps:e.ps,cs:e.cs,stun:e.stun,fz:e.fz,sh:e.sh,po:e.po,bl:e.bl,qu:e.qu,quebrada:e.quebrada,guarda:e.guarda,prov:e.prov};G.foes.push(e);if(e.nasce>0)efeito({k:'portal',x:e.x,y:e.y,d:e.nasce+.25,r:boss(e)?1.8:.8})}
 for(const[id,o]of q.d||[]){const e=G.foes.find(e=>e.id===id);if(!e)continue;for(const k in o){let v=o[k];if(MARCA_.includes(k)){let p=0;for(const q of GR.pend)for(const[i,d]of q.e)if(i===id&&d[k])p+=d[k];/* o que ainda não saiu daqui continua valendo */const meu=e[k]-e._v[k];if(k==='hp'&&v<e._v.hp-.05)e.flash=Math.max(e.flash,.07);v+=p;e._v[k]=v;e[k]=v+meu;if(k!=='hp')e[k]=Math.max(0,e[k]);else if(e.hp<=0)e.hp=.01;continue}
   if(k==='guarda')e._gd=0;e[k]=v===null?undefined:v;if(k in e._v)e._v[k]=v}}
 if(q.v)for(const e of G.foes)if(!q.v.includes(e.id))e._some=(e._some||0)+1;else e._some=0;if(q.v&&G.foes.some(e=>e._some>1))G.foes=G.foes.filter(e=>!(e._some>1));if(q.m&&G.mec)Object.assign(G.mec,q.m)}
/* morreu para quem lidera: cada um roda a própria recompensa */
function avisaMorte(e,ang,forte){if(GR.eu===0)poeFila('mo',[e.id,r2(ang||0),forte?1:0,r2(e.x),r2(e.y)]);else{GR.mortos.add(e.id);if(!GR.rx)(GR.matei=GR.matei||[]).push([e.id,{mt:1,hp:-9999,an:r2(ang||0),u:e.ult}])}}
/* ================= ENVIO ================= */
const RITMO={p:1/20,e:1/16};
function tickG(dt){if(!emG()||!G||!G.p)return;const lenta=redeLenta()?2.6:1;G.p.$J=GR.eu;
 GR.tP-=dt;if(GR.tP<=0){GR.tP=RITMO.p*lenta;poseG();if(GR.eu===0)poeRapidoE()}
 GR.tE-=dt;if(GR.tE<=0){GR.tE=RITMO.e*lenta;despacha()}}
function poseG(){const p=G.p,D=[G.area,r2(p.x),r2(p.y),r2(p.vx),r2(p.vy),r2(p.ang),VG?direcaoH(p):dir8(p.f),VG?quadroH(p):'r0',(p.est==='morto'?1:0)|(p.veu>0?2:0)|(p.inv>0?4:0)|(p.est==='esq'?8:0)|(p.est==='contra'?16:0)|(G.scr||pausado?32:0)|(G.decreto>0?64:0)|(G.duroT>0?128:0),r2(G.hp),r2(G.max),G.shield|0,GR.rev?[GR.rev.s,r2(GR.rev.t)]:0,zonas.filter(z=>z._n&&!z.vis&&ANDAZ.has(z.k)).slice(0,6).map(z=>[z._n,r2(z.x),r2(z.y),r2(z.a||0),r2(z.ang||0)]),G.allies.slice(0,6).map(a=>[r2(a.x),r2(a.y),a.tw?1:0]),Math.round(G.en/enMax()*100)];
 const m={d:D};if(GR.fx.length){m.f=GR.fx;GR.fx=[]}if(GR.som.size){m.s=[...GR.som];GR.som.clear()}manda(null,'p',m,1)}
const ANDAZ=new Set(['nuvem','furacao','serra','laminas','feixe','mil','trilha']);
function poeRapidoE(){if(!G.foes.length||G.espera&&GR.nv%6)return;manda(null,'x',[G.area,G.foes.map(e=>[e.id,r2(e.x),r2(e.y),r2(Math.atan2(e.f[1],e.f[0])),r2(e.ar||0)])],1)}
/* tudo o que precisa chegar, na ordem certa, num pacote só */
function despacha(){if(!GR||!GR.on)return;const h=GR.eu===0;
 /* chão e paredes que mudaram, barris acesos, tempo parado e vento */
 const M=G.map;if(M&&M.length){if(!GR.mapa||GR.mapa.a!==G.area)GR.mapa={a:G.area,m:M.map(l=>[...l])};else{const L=[];for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(M[y][x]!==GR.mapa.m[y][x]){GR.mapa.m[y][x]=M[y][x];L.push([x,y,M[y][x]])}if(L.length)poeFila('mc',L)}}
 for(const b of G.objs)if(b.fogo>0&&!b._f){b._f=1;poeFila('bo',[b.n,r2(b.x),r2(b.y),r2(b.vx),r2(b.vy),r2(b.fogo)])}
 if(G.pausaMundo>(GR.pz||0)+.2)poeFila('te',r2(G.pausaMundo));GR.pz=Math.max(0,G.pausaMundo-1/16);if(h&&G.vento&&!G.vento._n){G.vento._n=1;poeFila('ve',G.vento.d)}
 sumiuG();const F=GR.fila.map(([t,o])=>{if(o&&o._t){if(o._t==='z'&&!(o.t>0))return null;const L=[o._n,limpo(o)];if(t==='g'&&!o.heroi)L.push((o.pega?1:0)|(o.apara?2:0));return[t,L]}return[t,o]}).filter(Boolean);GR.fila=[];
 if(F.length)manda(null,'L',{a:G.area,l:F});
 if(h){manda(null,'e',pacoteE());for(const j of outrosG())if(j.emp){manda(j.s,'emp',j.emp.map(r3));j.emp=null}}
 else{const e=meuDano();if(e.length){const q={a:G.area,s:++GR.seq,e};GR.pend.push(q);manda(0,'dl',q)}}
 const c=JSON.stringify(minhaCara());if(c!==GR.cara){GR.cara=c;manda(null,'cara',minhaCara())}}
/* ================= CHEGADA ================= */
const LISTA={g(j,[n,o,f]){const h=volta_(o);if(!h.heroi&&h.segue&&!h.src)return;h._n=n;h._h=!h.heroi;h._t='g';if(h.heroi)h.vis=1;else{if(h.forma==='sala')h.salvo=p=>(h.marca||[]).some(s=>noAbrigo(s,p));if(f&1)h.pega=()=>manda(0,'pg',[n,'pega']);if(f&2)h.apara=q=>manda(0,'pg',[n,'apara',q?1:0]);GR.vivos.set(n,h)}G.golpes.push(h)},
 b(j,[n,o]){const b=volta_(o);b._n=n;b._t='b';b._h=!b.heroi;if(b.heroi)b.vis=1;else GR.vivos.set(n,b);G.balas.push(b)},c(j,[n,o]){o._n=n;G.poças.push(o)},z(j,[n,o]){const z=volta_(o);z._n=n;z.vis=1;z.de=j.s;zonas.push(z);if(zonas.length>90)zonas.shift()},
 sx(j,L){for(const n of L){const o=GR.vivos.get(n);if(!o){const z=zonas.find(z=>z._n===n);if(z)z.t=0;continue}GR.vivos.delete(n);if(o._t==='g')G.golpes=G.golpes.filter(h=>h!==o);else if(!o.heroi)o.vida=0}},
 mo(j,[id,a,f,x,y]){if(GR.eu===0)return;const e=G.foes.find(e=>e.id===id);if(!e||GR.mortos.has(id))return;e.x=x;e.y=y;GR.rx=1;try{e.hp=0;morre(e,a,f)}finally{GR.rx=0}G.foes=G.foes.filter(q=>q!==e)},
 mc(j,L){for(const[x,y,c]of L){if(!G.map[y])continue;G.map[y][x]=c;if(GR.mapa&&GR.mapa.a===G.area)GR.mapa.m[y][x]=c;faiscas(x+.5,y+.5,8,['#eab276','#b56d3b'],5)}},
 bo(j,[n,x,y,u,v,f]){const b=G.objs.find(b=>b.n===n);if(!b||b.fogo>0)return;b._f=1;b.vis=1;b.x=x;b.y=y;b.vx=u;b.vy=v;b.fogo=f},te(j,t){G.pausaMundo=Math.max(G.pausaMundo,t);GR.pz=Math.max(GR.pz,t)},ve(j,d){G.vento={d,t:-1,_n:1};aviso('Rajada chegando!')},fa(j,f){faixa={...f,a:0}},av(j,t){aviso(t)}};
const CHEGA={
 p(j,m){const d=m.d,p=j.p;if(!p)return;j.visto=performance.now();const era=j.caido;j.area=d[0];j.hp=d[9];j.max=d[10];j.sh=d[11];j.en=d[15];j.menu=d[8]&32;j.caido=d[8]&1;p.est=j.caido?'morto':d[8]&8?'esq':d[8]&16?'contra':'livre';p.veu=d[8]&2?1:0;j.inv=d[8]&4;j.dec=d[8]&64;j.dur=d[8]&128;if(j.caido&&!era){aviso(j.nome+' caiu. Fique perto por 3 segundos para levantar.');toca('morte');if(GR.eu===0)confereG()}
  if(d[0]!==G.area)return;p.tx=d[1];p.ty=d[2];p.tvx=d[3];p.tvy=d[4];p.ang=d[5];p.f=[Math.cos(d[5]),Math.sin(d[5])];p.d=d[6];p.q=d[7];j.rev=d[12]||null;j.al=d[14];if(d[13])for(const[n,x,y,a,g]of d[13]){const z=zonas.find(z=>z._n===n);if(z){z.x=x;z.y=y;z.a=a;z.ang=g}}
  if(m.f)for(const o of m.f){const q=volta_(o);if('e'in o&&!q.e||'src'in o&&!q.src)continue;fx.push({t:0,d:.3,...q})}if(m.s)for(const k of m.s)toca(k)},
 x(j,[a,L]){if(a!==G.area||j.s)return;for(const[id,x,y,g,ar]of L){const e=G.foes.find(e=>e.id===id);if(!e)continue;e.tx=x;e.ty=y;e.ta=g;e.tar=ar}},
 L(j,q){if(q.a!==G.area)return;for(const[t,d]of q.l)LISTA[t]?.(j,d)},e(j,q){if(!j.s)recebeE(q)},dl(j,q){if(GR.eu===0)danoG(j.s,q)},
 pg(j,[n,t,q]){if(GR.eu)return;const h=GR.gol.get(n)||GR.vivos.get(n);if(h&&h[t])comHeroi(j.s,()=>h[t](q))},
 at(j,o){const src=G.foes.find(e=>e.id===o.src);atingir({...o,src})},emp(j,[x,y,u,v,l]){const p=G.p;if(p.est==='morto')return;if(x||y)anda(p,x,y);p.vx+=u;p.vy+=v;if(l>0)p.lentoT=Math.max(p.lentoT,l)},
 ap(j,[k,x,y,r,v,a]){if(a===G.area&&dist(G.p,{x,y})<r)recebeApoio(k,v,j)},
 cara(j,c){Object.assign(j,caraD(c));j.sk=null},ini(j){if(!j.s&&G.espera)comecaG()},limpa(j){if(!j.s&&!G.limpa){G.foes=[];GR.rx=1;try{salaLimpa()}finally{GR.rx=0}levanta(.3)}},
 pronto(j,a){if(a===G.area)j.pronto=1;if(GR.eu===0)confereG();else if(G.scr)ui(true)},abre(j){if(!j.s)abreG()},cruza(j,[a,d]){if(GR.eu===0&&a===G.area&&aberta(d))todosVao(d)},vai(j,[a,d]){if(!j.s)vaiG(d)},
 lev(j,v){levanta(v,j)},fim(j,g){if(!j.s)acabaG(g)}};
function jogoChegou(s,t,d){const j=GR.J[s];if(!j||!GR.on)return;CHEGA[t]?.(j,d)}
/* ================= ANDAR, LIMPAR E ABRIR EM GRUPO ================= */
function cruzaG(d){if(GR.eu===0){todosVao(d);return}if((GR.pede||0)>performance.now())return;GR.pede=performance.now()+400;manda(0,'cruza',[G.area,d])}
function todosVao(d){despacha();manda(null,'vai',[G.area,d]);vaiG(d)}
function vaiG(d){const a=AQ();if(!mundo.id[a.l[d]])return;if(G.scr){G.scr=null;telaAnt=telaAnt||1}avisoTxt.a=0;novaSalaG();GR.rx=1;try{atravessa(d)}finally{GR.rx=0}const e=OPO[d],p=G.p,B=BOCA[e],lado=(GR.eu-1.5)*.75,X=B[0]+(DR[d][0]?DR[d][0]*-.6:lado),Y=B[1]+(DR[d][1]?DR[d][1]*-.6:lado*.7);
 if(p.est==='morto'||Math.hypot(p.x-B[0],p.y-B[1])>4.6){p.x=X;p.y=Y;p.vx=p.vy=0;cam.x=X;cam.y=Y;efeito({k:'fumo',x:X,y:Y,r:1,c:'#3a2a6a',d:.6})}for(const j of outrosG()){j.p.x=j.p.tx=B[0];j.p.y=j.p.ty=B[1]}ui()}
/* a luta começa quando alguém entra de verdade; os outros vêm junto para dentro */
function dentroG(){return dePe().some(j=>{const p=pDe(j.s);return(j.s===GR.eu||j.area===G.area)&&p.x>1.9&&p.x<W-1.9&&p.y>2.3&&p.y<H-2})||G.foes.some(e=>e.hp<e.max)}
function comecaG(){const p=G.p;p.x=clamp(p.x,1.7,W-1.7);p.y=clamp(p.y,2,H-1.9);if(soli(p.x-p.r,p.y)||soli(p.x+p.r,p.y))anda(p,.001,.001);if(GR.eu===0)manda(null,'ini',0);comeca()}
function prontoG(){if(GR.pronto)return;GR.pronto=1;GR.J[GR.eu].pronto=1;manda(null,'pronto',G.area);if(GR.eu===0)confereG();else if(outrosG().length)aviso('Esperando os outros escolherem.')}
/* quem lidera confere se a porta pode abrir e se ainda tem alguém de pé */
function confereG(){if(GR.eu||!GR.on)return;if(!dePe().length){if(!GR.fim){GR.fim=1;depois(1.4,()=>{if(!GR||!GR.on)return;if(dePe().length){GR.fim=0;return}manda(null,'fim',0);acabaG(0)})}return}if(G.limpa&&!GR.abre&&G.type!=='chefe'&&vivosG().every(j=>j.pronto)){manda(null,'abre',0);abreG()}}
function abreG(){if(GR.abre)return;GR.abre=1;if(G.scr&&!['shop','forge','event','shrine'].includes(G.scr)){const s=G.scr;if(s==='troca'&&G.troca)G.troca=null;if(s==='card'&&G.offer){const c=G.offer.find(c=>!cheio(c));if(c)take(c);if(G.nvP){G.nvP=0;G.lvP--}G.foiP=0;aviso('O tempo acabou: a primeira carta foi escolhida.')}G.scr=null;ui()}abrePortas()}
function acabaG(g){if(!G.masm||G.masm.fim)return;levanta(.5);fimMasm(g)}
/* ================= CAIR E LEVANTAR ================= */
function caiG(){aviso(outrosG().length?'Você caiu. Alguém do grupo pode levantar você.':'Você caiu.');poseG();if(GR.eu===0)confereG()}
function levanta(v,j){const p=G.p;if(p.est!=='morto')return;G.hp=Math.max(1,G.max*v);p.est='livre';p.t=0;p.inv=2.2;p.lentoT=0;onda(p.x,p.y,3,'#7dffb0',.6);faiscas(p.x,p.y,34,['#fff','#7dffb0'],7);toca('viva');texto(p.x,p.y-1.4,'DE PÉ','#7dffb0',1.3);if(j)aviso(j.nome+' levantou você.');poseG()}
const LEVA=2.8;
/* no fim de cada passo do jogo */
function passoG(dt){const p=G.p,t=performance.now();marcaG();if(GR.eu===0)for(const[n,o]of GR.vivos)if(o._t==='g'&&(o.pega||o.apara)&&!GR.gol.has(n))GR.gol.set(n,o);
 for(const j of outrosG()){const q=j.p;if(j.area!==G.area)continue;const d=Math.hypot(q.tx-q.x,q.ty-q.y),k=d>4?1:1-Math.exp(-16*dt);q.x+=(q.tx-q.x)*k;q.y+=(q.ty-q.y)*k;q.vx=q.tvx||0;q.vy=q.tvy||0;q.tx+=q.vx*dt*.6;q.ty+=q.vy*dt*.6;q.anda+=Math.hypot(q.vx,q.vy)*dt;if(j.rev&&j.rev[0]===GR.eu)j.revT=t}
 /* levantar quem caiu: basta ficar perto */
 const c=p.est!=='morto'&&outrosG().filter(j=>j.caido&&j.area===G.area&&dist(j.p,p)<1.5).sort((a,b)=>dist(a.p,p)-dist(b.p,p))[0];
 if(c){if(!GR.rev||GR.rev.s!==c.s)GR.rev={s:c.s,t:0};GR.rev.t+=dt*(1+valT('fg')/100)/LEVA;if(GR.rev.t>=1){GR.rev=null;manda(c.s,'lev',.35+valT('fg')/200);c.caido=0;c.p.est='livre';onda(c.p.x,c.p.y,2.4,'#7dffb0',.5);toca('viva');conta('salva')}}else if(GR.rev&&(GR.rev.t-=dt*.8)<=0)GR.rev=null;
 if(GR.eu===0&&G.limpa&&!GR.abre&&G.type!=='chefe'&&vivosG().some(j=>j.pronto)&&(GR.espT+=dt)>40){manda(null,'abre',0);abreG()}}
const mandaApoio=(k,x,y,r,v)=>{if(emG())manda(null,'ap',[k,r2(x),r2(y),r,r3(v),G.area])};
/* ================= DESENHO DOS OUTROS ================= */
/* troca, por um instante, tudo o que o desenho do herói consulta */
function comCara(j,fn){const a=[G.p,G.cls,G.w,meta.eq,meta.skin],eq={};for(const s in j.eq)if(j.eq[s])eq[s]={a:[],id:0,f:0,...j.eq[s]};G.p=j.p;G.cls=j.cls;G.w=j.eq.arma?.t||'cetro';meta.eq=eq;meta.skin={[j.cls]:j.skin};const c=corJ;corJ=j.s;try{return fn()}finally{[G.p,G.cls,G.w,meta.eq,meta.skin]=a;corJ=c}}
let corJ=null;
/* mesma classe no grupo: a roupa e a capa vão para a cor do lugar */
const lugarJ=()=>corJ??(emG()?GR.eu:null);
const repete=s=>{const c=s===GR.eu?meta.cls:GR.J[s]?.cls;return vivosG().some(j=>j.s<s&&(j.s===GR.eu?meta.cls:j.cls)===c)};
const tomJ=()=>{const s=lugarJ();return s!==null&&emG()&&repete(s)?s:null};
const memoTom=new Map();CORG.forEach((c,i)=>{HEROES['jog'+i]=['#ffffff',c.r[0],c.r[1],c.r[2],c.k[0],c.k[1]]});/* cor de cada lugar por personagem: o cabelo fica como é; no golem muda a pedra, na sombra o capuz */
function pintaJ(S,s,cl){const k=s+cl+S.n+S.a;let r=memoTom.get(k);if(!r){const c=CORG[s],p=cl==='toco'?c.r:S.p||c.r;r={...S,p,r:c.r,k:cl==='ignacia'?[c.k[0],c.r[1]]:c.k,c:cl==='cinza'?c.r:S.c||S.p,a:c.c,b:'jog'+s};memoTom.set(k,r)}return r}
function desOutro(j){const p=j.p,c=CORG[j.s].c,Y=p.y+.24;if(j.caido){sombra(p.x,p.y+.16,.5,.5);comCara(j,()=>poeS(sprHeroi(p,0,'r0'),p.x-.35,Y-.12,{rot:-1.45,sx:.96,sy:.96,cor:'#4a4460',ca:.45}));const q=GR.rev&&GR.rev.s===j.s?GR.rev.t:Math.max(0,...outrosG().map(o=>o.rev&&o.rev[0]===j.s?o.rev[1]:0));socorro(p,q,c);return}
 sombra(p.x,Y-.08,.4,.6);anelJ(p,c);comCara(j,()=>{const q=sprHeroi(p,p.d,p.q);poeS(q,p.x,Y,{a:p.veu>0?.35:j.inv&&p.est!=='esq'&&(tR*22|0)%2?.55:1,rot:p.est==='esq'?Math.sign(p.vx)*.2:0})});
 if(j.dec)glow(p.x*C,(p.y-.2)*C,C*1.1,'#ffcf5a',.4);if(j.dur){g.save();g.globalAlpha=.6;g.strokeStyle='#6ad8ff';g.lineWidth=C*.05;g.beginPath();g.arc(p.x*C,(p.y-.25)*C,C*.8,0,7);g.stroke();g.restore()}for(let i=0;i<(j.sh||0);i++){const a=tR*1.8+i*TAU/j.sh;const x=(p.x+Math.cos(a)*.78)*C,y=(p.y-.2+Math.sin(a)*.5)*C;poly([[x,y-C*.12],[x+C*.09,y],[x,y+C*.12],[x-C*.09,y]],'#9ae8ff')}
 luz(p.x,p.y-.2,4.4,c,.55)}
const anelJ=(p,c)=>{g.save();g.globalAlpha=.85;g.strokeStyle=c;g.lineWidth=C*.055;g.beginPath();g.ellipse(p.x*C,(p.y+.2)*C,C*.46,C*.23,0,0,7);g.stroke();g.restore()};
function socorro(p,q,c){g.save();g.lineWidth=C*.09;g.globalAlpha=.55;g.strokeStyle='#0a0318';g.beginPath();g.arc(p.x*C,(p.y-.1)*C,C*.85,0,7);g.stroke();g.globalAlpha=1;g.strokeStyle=q>0?'#7dffb0':c;g.beginPath();g.arc(p.x*C,(p.y-.1)*C,C*.85,-1.57,-1.57+TAU*(q>0?q:1));g.stroke();g.restore()}
/* nome e vida por cima de tudo */
function nomesG(){for(const j of outrosG()){if(j.area!==G.area)continue;const p=j.p,X=p.x*C,Y=(p.y-1.42)*C,w=C*1.05,c=CORG[j.s].c;g.save();rotuloM(p.x,p.y-1.62,j.nome,c,.27);g.fillStyle='#0a0318d0';g.fillRect(X-w/2-1,Y-1,w+2,C*.1+2);g.fillStyle=j.caido?'#6a6480':c;g.fillRect(X-w/2,Y,w*clamp(j.hp/(j.max||1),0,1),C*.1);g.restore();if(j.menu&&!j.caido)rotuloM(p.x,p.y-1.95,'no menu','#cfc8e0',.2)}}
/* seta na borda para companheiro fora da tela e ponto no mapa pequeno */
function outrosM(x,X,Y){for(const j of outrosG())if(j.area===G.area)setaM(x,X(j.p.x),Y(j.p.y),j.caido?3:4,j.p.ang,j.caido?'#8a8498':CORG[j.s].c)}
/* quadro do grupo na tela */
function hudGrupo(){return emG()?outrosG().map(j=>`<div class="${j.caido?'caiu':''}" style="--c:${CORG[j.s].c};--q:${clamp(j.hp/(j.max||1),0,1).toFixed(2)};--m:${((j.en||0)/100).toFixed(2)}"><s style="background-image:url(${caraJ(j)})"></s><p><b>${escapa(j.nome)}</b><i></i><u></u><span>${j.caido?'Caiu':GR.pronto&&!j.pronto&&G.limpa&&!GR.abre?'Escolhendo':FUNC[j.cls]?.f||''}</span></p></div>`).join(''):''}
const fotosJ=new Map(), caraJ=j=>{const t=repete(j.s)&&temV(),c=j.s===GR.eu?meta.cls:j.cls,i=j.skin,k=c+i+(t?'j'+j.s:'');if(!t)return retrato(c,i);let f=fotosJ.get(k);if(!f){f=quadroV(()=>heroiV(c,pintaJ(CLASSES[c].s[i],j.s,c),{},{t:WEAPONS[c]?c:'cetro',r:0},{r:0}),520,600,{yaw:.36,pitch:.13}).toDataURL();fotosJ.set(k,f)}return f};
const escapa=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
