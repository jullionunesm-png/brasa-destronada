/* Coroa Partida: motor de ação em tempo real. Distâncias em blocos, tempos em segundos. */
/* ================= ESTADO ================= */
const $=i=>document.getElementById(i), R=n=>Math.floor(Math.random()*n), pick=a=>a[R(a.length)], rnd=(a,b)=>a+Math.random()*(b-a);
const shuf=a=>{a=[...a];for(let i=a.length;i>1;){const j=R(i--);[a[i],a[j]]=[a[j],a[i]]}return a};
const clamp=(v,a,b)=>v<a?a:v>b?b:v, TAU=Math.PI*2, difAng=(a,b)=>{const d=((a-b)%TAU+TAU*1.5)%TAU-Math.PI;return d}, dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y), angDe=(a,b)=>Math.atan2(b.y-a.y,b.x-a.x);
/* tamanho de cada área em blocos. As passagens ficam sempre no meio: VX0 a VX1 em cima e embaixo, VY0 a VY1 dos lados. Nada no jogo deve usar posição fixa: conte sempre a partir destas */
const W=30,H=17,VX0=W/2-2,VX1=VX0+4,VY0=(H-3)/2,VY1=VY0+3,VYM=H/2,DIRS=[[0,-1],[1,0],[0,1],[-1,0]];
let G=null, uid=1, pausado=false, naoSalva=false;
let meta={ash:0,own:{},cls:'ardan',skin:{},tem:{},moedas:0,bag:[],eq:{},npc:{},mem:{},wmax:0,start:0,mv:3,tut:0,pod:null,build:null}, tutGuarda=null; /* tutGuarda: o progresso de verdade enquanto o tutorial joga com uma cópia */
const OP0={dif:1,som:.8,mus:.55,tremor:1,flash:1,res:1440,fx:true,pix:0,numeros:true,mira:true,seta:true,maps:false,pag:true,cheia:true,contraste:false,vibra:true,deita:true,botoes:1,mini:1};
let op={...OP0}, tune={ehp:100,edmg:1,all:false,jan:0};
/* nome, texto, dano, janela, ritmo, corte final no dano, vida dos inimigos */
/* quanto cada dificuldade paga em moedas, runas e experiência da masmorra; o segundo número entra na sorte dos itens */
const PREMD=[[.7,-.08],[1,0],[1.7,.3]], premD=()=>PREMD[op.dif][0];
const DIF=[['Brando','Menos dano e janela maior para o contra-ataque. Paga 30% menos moedas e runas.',.6,.07,.8,.8,.88],['Normal','Difícil desde a primeira fase.',1,0,1,.86,.92],['Infernal','Mais dano, inimigos mais rápidos, janela curta. Paga 70% mais moedas e runas, e os itens vêm melhores.',1.5,-.04,1.15,1,1]];
try{const s=JSON.parse(localStorage.getItem('brasa1'));if(s){Object.assign(meta,s.meta);if(s.meta&&!s.meta.mv){meta.wmax=Math.min(4,meta.wmax||0)*5;meta.start=Math.min(4,meta.start||0)*5;meta.mv=2}if((s.meta?.mv||2)<3){/* v14: a panela virou um dos personagens, com as outras duas como roupa */const i=['trovejante','hemomante','ferreiro'].indexOf(meta.cls);if(i>=0){meta.skin={trovejante:i};meta.cls='ardan'}meta.mv=3}Object.assign(op,s.op);if((meta.pv|0)<16){meta.pv=16;op.pix=0}
if(meta.pv<17){meta.pv=17;op.res=Math.max(op.res,1440)}if(!s.op&&s.tune&&s.tune.maps)op.maps=true}}catch{}
/* até a v11 o corte automático de resolução ficava salvo e deixava tudo embaçado para sempre: desfaz uma vez */
if(!op.nit){op.res=Math.max(op.res,1440);op.nit=1}
const save=()=>{if(typeof naoSobe!=='undefined'&&naoSobe)return;/* vai recarregar com o progresso da conta */try{localStorage.setItem('brasa1',JSON.stringify({meta:tutGuarda||meta,op}));if(!tutGuarda&&typeof mudouSave==='function')mudouSave()}catch{}};
const has=c=>G.cards[c]||0, rl=k=>G.rel.includes(k);
const ehChefe=n=>n>0&&n%4===0&&n<=ROOMS, boss=e=>!!FOES[e.k].boss;
/* ---- equilíbrio ---- */
const hm=()=>{const n=G.room-1;return(1+.036*n+.0006*n*n)*1.9}, gr=()=>Math.floor(ph()/13);
/* o dano pode ser quebrado: a sobra fica em G.resto e entra no próximo golpe */
const harm=k=>{const d=(tune.edmg*(1+(ph()+4)/12))*(k||1)*DIF[op.dif][2];return tune.edmg?Math.max(1,Math.round(d))*(DURO.dano+DURO.fim*clamp((ph()-12)/24,0,1))*(1.15+GANHO.dano*ph())*DIF[op.dif][5]*(G.sup==='fragil'?1.5:1)*(G.masm?pesoM().d:1):0};
const ritmo=()=>(1-.0045*ph())*(mut('pressa')?.8:1)*(1-.12*aperto())/DIF[op.dif][4]; /* duração dos avisos */
const grau=()=>Math.min(5,Math.floor(G.combo/10)), /* brasa: a reserva vai de 1.000 no nível 1 a 10.000 no nível 40. Custo dos poderes e ganho acompanham o nível em CAL; a reserva cresce mais depressa que os dois */
 LVMAX=40, enBase=()=>1000+9000*(Math.min(LVMAX,G.lv)-1)/(LVMAX-1), CAL=()=>Math.pow(enBase()/1000,.7), enMax=()=>Math.min(10000,Math.round((enBase()*(1+.015*bon(G.at.mag)+.15*has('calor'))+eq('brasamax'))/10)*10);
/* quanto um poder custa agora: a força dele (POW.c), o nível dele e o nível do herói */
const custoP=(k,l=1)=>Math.min(enMax(),Math.round(POW[k].c*CAL()*(1+.12*(l-1))/10)*10);
/* afinidade: some 3 níveis de poder da mesma família (fusão conta para as duas) */
const famN=f=>G.pow.reduce((s,p)=>s+(POW[p.k].f===f||POW[p.k].f2===f?p.l:0),0), aff=f=>famN(f)>=3;
const danoArma=()=>PESO_J.arma*(2+bon(G.at.for)+(G.rage>0?2:0)+(rl('bigorna')?1:0)+(meta.own.m_dmg?1:0)+(G.up>0?1:0)+(G.up>2?1:0))*(1+.15*has('ataque'))*(1+eq('forca')/100)*armaRar()*(G.sup==='fragil'?1.5:1);
const need=()=>G.lv>=LVMAX?Infinity:3+G.lv*3.2;
/* ================= SAÍDA PARA A CENA: a lógica só empurra efeitos, quem desenha é cena.js ================= */
let fx=[], bits=[], trauma=0, aber=0, parada=0, lento={f:1,t:0}, clarao=0, zoom=0, avisoTxt={t:'',a:0}, faixa=null, agenda=[];
let efeito=o=>{if(fx.length>260)fx.splice(0,80);const n={t:0,d:.3,...o};fx.push(n);if(ecoa)ecoFx(n)};
const treme=n=>{trauma=Math.min(1,trauma+n*op.tremor)}, para=s=>{if(!emG())parada=Math.max(parada,s)}, devagar=(f,t)=>{if(!emG())lento={f,t}}, depois=(t,f)=>agenda.push({t,f:longeG()?(s=>()=>comHeroi(s,f))(GR.ctx):f});
const texto=(x,y,t,c='#fff',z=1)=>{if(typeof t==='number'&&!op.numeros)return;efeito({k:'txt',x:x+rnd(-.2,.2),y,txt:t,c,z,u:rnd(-.6,.6),d:z>1.2?.95:.7})};
const onda=(x,y,r,c,d=.4)=>efeito({k:'onda',x,y,r,c,d});
const faiscas=(x,y,n,c,v=6,ang)=>{if(bits.length>700)bits.splice(0,200);for(let i=0;i<n;i++){const a=ang!==undefined&&i%4?ang+rnd(-.8,.8):rnd(0,TAU),s=v*rnd(.25,1.2);bits.push({x,y,z:rnd(.2,.6),u:Math.cos(a)*s,v:Math.sin(a)*s*.8,w:rnd(1,4),l:1,d:rnd(1.5,3.2),c:pick(c),s:rnd(.03,.09),q:i%3,r:a})}};
const mancha=(x,y,k,a=0)=>{if(typeof pintaMancha==='function')pintaMancha(x,y,k,a)};
const toca=(k,o)=>{if(!calado&&typeof snd==='function')snd(k,o);if(ecoa===2)ecoSom(k)};
const aviso=t=>{avisoTxt={t,a:4}};
/* ================= ENTRADA (teclado, mouse e controle) ================= */
const seg={}, fila={}, IN={x:0,y:0,ax:0,ay:0,mouse:false,mx:0,my:0,controle:false};
const TECLAS={}; /* tecla -> ação; preenchida por montaTeclas, em teclas.js */
const aperta=a=>{if(!seg[a])fila[a]=.15;seg[a]=1}, solta=a=>{seg[a]=0};
const quer=a=>{if(fila[a]>0){fila[a]=0;return true}return false};
function lerEixos(){let x=(seg.dir?1:0)-(seg.esq?1:0)+(IN.gx||0),y=(seg.baixo?1:0)-(seg.cima?1:0)+(IN.gy||0);const m=Math.hypot(x,y);if(m>1){x/=m;y/=m}IN.x=x;IN.y=y;if(emG()&&(G.scr||pausado)){IN.x=IN.y=0;for(const k in fila)fila[k]=0;for(const k in seg)seg[k]=0}}
/* ================= PARTIDA ================= */
function novaPartida(M){
 const W0=M?MASM[M.D].F:op.maps||tune.all||meta.start<=meta.wmax?meta.start:0,S0=kit(W0),hp=PESO_J.vida+(meta.own.m_hp?1:0)+S0.hp;
 G={room:W0*4,saved:{},bonus:0,quente:1,v:15,lvP:0,pch:null,semente:0,feitas:[],achadas:[],usados:[],area:0,ini:undefined,espera:0,ponto:null,mis:[],prem:[],mfeitas:[],ultNpc:'',tf:0,tfF:-1,obj:null,npcs:[],sup:null,gaiola:null,perto:null,t0:0,dor:0,type:'inicio',t:0,hp,max:hp,get gold(){return meta.moedas},set gold(v){meta.moedas=Math.round(v)},cards:{},w:'poker',p:null,foes:[],allies:[],golpes:[],balas:[],itens:[],objs:[],poças:[],map:[],ondas:[],shield:0,shards:0,hits:0,vh:0,portas:null,scr:null,offer:null,fen:0,man:0,hist:[],vento:null,combo:0,combT:0,best:0,foco:0,cadeia:0,cadT:0,melhorCadeia:0,aparos:0,ecos:[],viva:0,cls:meta.cls,at:{for:0,vig:0,mag:0,san:0,agi:0},lv:1,xp:0,pts:0,pow:[],rel:[],en:0,tok:0,eqV:0,seca:0,fal:{},rage:0,up:meta.own.m_forja?1:0,ev:0,rev:meta.own.m_rev?1:0,kills:0,ash:0,res:0,crias:0,torres:0,vl:0,resto:0,troca:null};
 if(M){G.masm=M;G.semente=M.s;G.room=0;G.ini=0;mundo=null}
 if(W0){G.pts=S0.pts;G.lv=Math.min(LVMAX,1+S0.pts);G.up=Math.max(G.up,S0.up);G.rel=shuf(Object.keys(RELICS)).slice(0,S0.rel);for(let i=0;i<S0.cards;i++){const o=Object.keys(CARDS).filter(k=>okCarta(k)&&k!=='cura');if(o.length)take(pick(o))}}
 G.pow=montaPow(W0);G.bf=bonusF(W0);
 aplicaEq();G.hp=G.max;G.en=Math.round(enMax()*(meta.own.m_brasa?1:.5));
 M?entrar(undefined,1):entrar(pick(FS));
}
const okCarta=k=>k==='cura'?G.hp<G.max:has(k)<CARDS[k].max;
/* uma carta pode ser atributo ('ataque'), poder ('p:relampago') ou fusão ('f:hidra') */
const tipoC=k=>k[1]===':'?k[0]:'c', chaveC=k=>k[1]===':'?k.slice(2):k, temPow=k=>G.pow.find(p=>p.k===k);
const okPoder=k=>{const q=temPow(k);return(!q||q.l<NMAX)&&temCol(k)<NMAX}, prontas=()=>FUSOES.filter(k=>temCol(k)&&!temPow(k)&&POW[k].de.every(temPow));/* fusão só se compra: a partida só junta as que já são suas */
/* fusões que um poder pode formar, com o par que falta */
const pares=k=>FUSOES.filter(f=>POW[f].de.includes(k)).map(f=>({f,par:POW[f].de.find(x=>x!==k)}));
/* poder novo com os 4 espaços cheios: a tela pergunta qual sai */
const cheio=k=>tipoC(k)==='p'&&!temPow(chaveC(k))&&G.pow.length>3;
function take(k,sai=0){const t=tipoC(k),c=chaveC(k);
 if(t==='p'){const q=temPow(c),L=Math.min(NMAX,guardaPod(c)+(G.bf|0));if(q)q.l=Math.min(NMAX,q.l+1);else if(G.pow.length>3)G.pow[sai]={k:c,l:L};else G.pow.push({k:c,l:L});return}
 if(t==='f'){const d=POW[c].de,l=Math.max(...d.map(x=>temPow(x)?.l||1)),i=G.pow.findIndex(p=>d.includes(p.k));G.pow=G.pow.filter(p=>!d.includes(p.k));G.pow.splice(Math.max(0,i),0,{k:c,l});guardaPod(c,Math.max(1,...d.map(temCol)));G.fundiu=c;return}
 if(k==='cura'){curar(Math.ceil(G.max*.6),1);return}G.cards[k]=has(k)+1;if(k==='vida'){G.max+=2;curar(2,1)}}
const curar=(n,q)=>{const a=G.hp;G.hp=Math.min(G.max,G.hp+n);if(G.hp>a&&!q&&G.p){texto(G.p.x,G.p.y-1,'+'+Nu((G.hp-a)*VV),'#7dffb0',1.3);onda(G.p.x,G.p.y,1.1,'#7dffb0');toca('item')}};
/* n nas unidades antigas: 1 vale 145 de mana no nível 1 */
const ganhaBrasa=n=>{n*=1+.2*has('calor');G.en=Math.min(enMax(),G.en+n);return n}, calor=n=>ganhaBrasa(n*145*CAL());
const aliada=()=>({id:uid++,x:G.p.x-1,y:G.p.y+.5,vx:0,vy:0,cd:rnd(.3,1),f:[0,1]}), torre=(x,y)=>({id:uid++,x,y,tw:1,cd:.8,f:[0,1]});
/* ---- mapa ---- */
const dentro=(x,y)=>x>=0&&y>=0&&x<W&&y<H, tile=(x,y)=>{const m=dentro(x|0,y|0)&&x>=0&&y>=0?G.map[y|0][x|0]:'#';return m==='#'&&(x<1||y<1||x>=W-1||y>=H-1)&&vao(x,y)?'.':m};
/* perto da boca de uma passagem: fica sempre livre */
const naBoca=(x,y)=>{const l=AQ().l;return x>=VX0&&x<VX1&&(y<3&&!!l.n||y>H-4)||y>=VY0&&y<VY1&&(x<3&&!!l.o||x>W-4&&!!l.l)};
const fechado=()=>G.foes.length>0&&G.t%6>3.4, soli=(x,y)=>{const m=tile(x,y);return'#cTVZz%'.includes(m)||(m==='g'&&fechado())};
const longe=(x,y,d)=>Math.hypot(x+.5-W/2,y+.5-(H-2.5))>d;
function poe(c,n,d=2.4){for(let i=0,k=0;i<n&&k<200;k++){const x=1+R(W-2),y=2+R(H-3);if(G.map[y][x]==='.'&&longe(x,y,d)&&!naBoca(x,y)){G.map[y][x]=c;i++}}}
function arena(chefe,quieta){
 const m=[...Array(H)].map((_,y)=>[...Array(W)].map((_,x)=>x<1||y<1||x>=W-1||y>=H-1?'#':'.'));G.map=m;
 const s=(c,L)=>L.forEach(([x,y])=>{if(m[y]&&m[y][x]==='.')m[y][x]=c}), esp=(c,L)=>s(c,L.flatMap(([x,y])=>[[x,y],[W-1-x,y]]));
 if(!quieta){
  if(chefe)esp('#',arenaV(ph()));
  else s('#',plantaF(ph()+(AQ().lado?11:0),(G.room-1)%4));
  if(!chefe){poe('c',8+R(5));if(R(100)<45)poe('%',1)}
  poe('^',chefe?0:6);
 }
 if(!quieta)for(const k of PH().tech){
  if(k==='gelo')for(let i=0;i<7;i++){const x=2+R(W-7),y=2+R(H-5);for(let a=0;a<4;a++)for(let b=0;b<2;b++)s('i',[[x+a,y+b]])}
  if(k==='portal')s('p',shuf([[2,2],[W-3,2],[2,H-3],[W-3,H-3]]).slice(0,2));
  if(k==='vagem')poe('V',8);if(k==='flor')poe('h',chefe?3:5);if(k==='ampulheta')poe('q',3);if(k==='bobina')poe('Z',6);if(k==='calor')poe('k',5);
  if(k==='esteira')for(const y of[VY0-2,VY1+1]){const c=pick('LR');for(let x=1;x<W-1;x++)s(c,[[x,y]])}
  if(k==='corrente')for(const x of[VX0-5,VX1+4]){const c=pick('UD');for(let y=1;y<H-1;y++)s(c,[[x,y]])}
  if(k==='portao')for(let x=1;x<W-1;x++)if(x%7<4)s('g',[[x,VYM|0]]);
  if(k==='lava')for(let i=0;i<7;i++){const x=2+R(W-5),y=2+R(H-5);if(longe(x,y,3.4))for(const[a,b]of[[0,0],[1,0],[0,1],[1,1]])if(R(5))s('~',[[x+a,y+b]])}
 }
 if(chefe)MEC[ph()].ch?.(s);
 /* lugares calmos: colunas nos cantos */
 if(quieta)esp('#',[[[4,4],[4,H-5],[9,3]],[[5,3],[5,H-4],[10,H-4]],[[7,3],[4,H-5],[9,H-3]],[[3,5],[7,H-3],[9,4]]][AQ().id%4]);
 /* bocas das passagens, entrada e centro ficam livres */
 for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++)if(naBoca(x,y)&&!'.i'.includes(m[y][x]))m[y][x]='.';
 for(let y=H-4;y<H-1;y++)for(let x=VX0;x<VX1;x++)if(!'.i'.includes(m[y][x]))m[y][x]='.';
 if(chefe)for(let y=2;y<6;y++)for(let x=VX0-1;x<=VX1;x++)if('#cV%Z'.includes(m[y][x]))m[y][x]='.';
}
function conexa(){const no=c=>'#Z'.includes(c),v=new Set(),s=[[W/2|0,H-3]];while(s.length){const[x,y]=s.pop(),k=y*W+x;if(v.has(k)||!dentro(x,y)||no(G.map[y][x]))continue;v.add(k);for(const[a,b]of DIRS)s.push([x+a,y+b])}let n=0;for(const l of G.map)for(const c of l)if(!no(c))n++;return v.size===n}
function ondasDe(n){if(G.masm)return ondasMasm();const p=PH(),k=(n-1)%4,i=ph(),v=p.mut==='vidro'?1:0;if(n===1)return[['guarda','guarda'],['guarda','arqueiro']];
 const q=2+Math.min(2,Math.floor(k*.6+i*.07)),tot=2+(k>0?1:0)+(i>14?1:0);return[...Array(tot)].map((_,j)=>[...Array(Math.min(7,q+Math.floor(j*.7)+v+Math.floor(i/14)))].map(()=>pick(p.pool)))}
/* ---- recompensa ---- */
/* sorteia uma raridade de poder; a sorte e as fases avançadas puxam para as melhores */
const sorteDe=()=>eq('sorte')/100+(meta.own.m_sorte?.1:0);
function rolaPeso(L,peso){let s=0;for(const x of L)s+=peso(x);let v=Math.random()*s;for(const x of L)if((v-=peso(x))<=0)return x;return L[L.length-1]}
const chanceR=(r,k='q',extra=0)=>{const w=i=>(RAR[i][k]||0)*Math.pow(1+PREMD[op.dif][1]+sorteDe()+ph()*.008+extra,i),s=RAR.reduce((a,_,i)=>a+w(i),0);return w(r)/s*100};
/* n poderes: o primeiro é da família da sala; os outros puxam para o que completa uma fusão. A raridade decide qual sai */
function sorteiaPoder(f,n,min=0){const o=[],ok=k=>okPoder(k)&&POW[k].r>=min&&!o.includes(k)&&!G.pow.some(p=>POW[p.k].de?.includes(k));for(let i=0;i<n;i++){const A=BASE.filter(ok),B=!i&&f&&(G.pow.length<4||R(100)<50)?A.filter(k=>POW[k].f===f):[],par=G.pow.flatMap(p=>pares(p.k).map(x=>x.par)).filter(k=>ok(k)&&!temPow(k)),L=B.length?B:par.length&&R(100)<40?par:G.pow.length>3&&R(100)<45?A.filter(temPow):A,Q=L.length?L:A;if(!Q.length)break;
 const q=rolaPeso([...new Set(Q.map(k=>POW[k].r))],r=>chanceR(r)),k=pick(Q.filter(k=>POW[k].r===q));o.push(k)}return o.map(k=>'p:'+k)}
/* fusão pronta não aparece sempre: a chance é a da raridade dela e sobe 20 pontos a cada vez que falha */
const chanceF=k=>Math.min(100,RAR[POW[k].r].f+sorteDe()*60+20*((G.fal||{})[k]||0));
function sorteiaFusao(extra=0){const o=[];G.fal=G.fal||{};for(const k of prontas()){if(o.length)break;if(Math.random()*100<chanceF(k)+extra){o.push('f:'+k);G.fal[k]=0}else G.fal[k]=(G.fal[k]||0)+1}return o}
function sorteiaCarta(n){const L=shuf(Object.keys(CARDS).filter(k=>k!=='cura'&&okCarta(k)));if(okCarta('cura')&&R(100)<(G.hp<=G.max/2?75:22))L.unshift('cura');return L.slice(0,n)}
/* depois da sala: só atributo. Poder vem de nível, loja, baú e vilão */
function ofertar(){G.offer=sorteiaCarta(3);if(!G.offer.length){G.gold+=100;curar(2);abrePortas();return}G.scr='card'}
function salaLimpa(){
 if(emG()){if(soG()&&!GR.rx)return;if(hostG()){despacha();manda(null,'limpa',0);levanta(.3)}}
 G.limpa=1;G.golpes=[];G.balas=G.balas.filter(b=>b.heroi);devagar(.25,.55);treme(.4);if(aff('sangue'))curar(1);
 const chefe=G.type==='chefe';if(chefe){conta('vilao');if(G.dor<=3)conta('vilaoLimpo');if(!G.masm){medalha();ganhaXpH(50+ph()*7)}}else{conta('salas');if(!G.dor)conta('ileso');if(G.t0<40){conta('tempo');if(sup('relampago')){const it=novoItem({min:1,sorte:.4});if(guarda(it))acha(it,'Contra o relógio')}}}
 if(chefe&&G.masm){depois(2.6,()=>{if(soG())return;if(hostG())manda(null,'fim',1);emG()?acabaG(1):fimMasm(1)});return}
 if(chefe){const f=ph()+1;if(f>meta.wmax)meta.wmax=Math.min(39,f);if(G.room%20===0){G.max++;curar(3)}save()}
 if(chefe){const d=poderDoVilao(ph());if(d){if(d.novo)G.pch=d.k;else depois(3.4,()=>aviso(`${POW[d.k].n} subiu para o nível ${temCol(d.k)}.`))}}
 const seg=()=>{if(chefe&&G.room>=ROOMS){if(G.pch){G.podeF=1;G.scr='podch'}else G.scr='win';save();return}if(G.pts>0){G.scr='level';return}recompensa()};depois(chefe?2.2:.9,()=>{if(chefe&&cenaFim(seg))return;seg()})}
/* chamas do mapa: 1 venceu, 2 apanhou até 3 vezes do vilão, 4 fase inteira em menos de 4 minutos. Cada uma nova dá runas */
function medalha(){const f=ph(),a=(meta.rec[f]||0)|(f<meta.wmax?1:0),b=a|1|(G.dor<=3?2:0)|(G.tfF===f&&G.tf<240?4:0),n=[1,2,4].filter(k=>b&k&&!(a&k)).length;meta.rec[f]=b;if(n){const c=n*(6+(f/4|0));meta.ash+=c;G.ash+=c;depois(1.2,()=>aviso(`${n} selo${n>1?'s novos':' novo'} no mapa. +${c} runas.`))}}
function recompensa(){
 G.scr=null;
 if(G.prem.length&&!G.quente){G.scr='premio';return}
 if(G.quente){G.quente=0;cenaEntrada();return}
 if(G.pch){G.scr='podch';return}
 if(G.lvP>0){G.offer=sorteiaNivel();if(G.offer.length){G.scr='card';G.nvP=G.foiP=1;return}G.lvP=0}
 if(G.type==='chefe'&&!G.relDada){const o=shuf(Object.keys(RELICS).filter(k=>!rl(k))).slice(0,3);G.relDada=1;if(o.length){G.offer=o;G.scr='relic';return}}
 G.relDada=0;if(G.type==='covil'){G.foiP=0;premiaCovil();abrePortas();return}
 if(G.foiP){G.foiP=0;abrePortas();return}/* já escolheu um poder nesta sala */
 ofertar(FS.includes(G.type)?G.type:pick(FS))}
function xp(n){G.xp+=n;while(G.xp>=need()){G.xp-=need();G.lv++;G.pts++;G.lvP=(G.lvP|0)+1;if(G.lv>=LVMAX)G.xp=0;toca('level');texto(G.p.x,G.p.y-1.6,'NÍVEL '+G.lv,'#ffe27a',1.3);onda(G.p.x,G.p.y,2.2,'#ffe27a',.6)}}
/* ================= HERÓI ================= */
/* cada arma: sequência de golpes {d duração, h instante do acerto, a arco, r alcance, m dano, e empurrão, v avanço} */
const ARMAS={
 poker:[{d:.27,h:.07,a:2.3,r:1.75,m:1,e:3,v:5},{d:.27,h:.07,a:2.3,r:1.75,m:1,e:3,v:5},{d:.42,h:.12,a:3,r:2.1,m:2,e:10,v:8,f:1}],
 tongs:[{d:.15,h:.04,a:1.7,r:1.4,m:.55,e:1.5,v:4},{d:.15,h:.04,a:1.7,r:1.4,m:.55,e:1.5,v:4},{d:.15,h:.04,a:1.7,r:1.4,m:.55,e:1.5,v:4},{d:.15,h:.04,a:1.7,r:1.4,m:.55,e:1.5,v:4},{d:.36,h:.1,a:2.4,r:1.8,m:1.5,e:9,v:7,f:1}],
 needle:[{d:.22,h:.05,a:.55,r:2.5,m:.85,e:2,v:7,p:1},{d:.22,h:.05,a:.55,r:2.5,m:.85,e:2,v:7,p:1},{d:.36,h:.1,a:.6,r:3.1,m:1.7,e:6,v:13,p:1,f:1}],
 sledge:[{d:.52,h:.22,a:3.4,r:2.1,m:2.1,e:8,v:3,g:1},{d:.72,h:.32,a:7,r:2.5,m:3.4,e:13,v:3,g:1,f:1}],
 bolt:[{d:.24,h:.03,a:2,r:1.6,m:.95,e:1,v:17,b:1},{d:.24,h:.03,a:2,r:1.6,m:.95,e:1,v:17,b:1},{d:.38,h:.05,a:3,r:2,m:1.7,e:5,v:24,b:1,f:1}],
 sling:[{d:.21,h:.05,t:1,m:.75,e:2,v:-1},{d:.21,h:.05,t:1,m:.75,e:2,v:-1},{d:.38,h:.1,t:3,m:.8,e:5,v:-4,f:1}],
 bellows:[{d:.13,h:.03,t:0,m:.42,e:1,v:.5,s:1}]};
const heroiNovo=()=>({x:W/2,y:H-2,vx:0,vy:0,r:.33,f:[0,-1],ang:-Math.PI/2,est:'livre',t:0,inv:.8,cdEsq:0,cadeiaAtq:0,passoT:0,at:null,jan:0,cansa:0,rip:null,pend:null,dorT:0,saiEsq:0,reb:0,sta:staMax(),staT:0,semSta:0,anda:0,olha:-Math.PI/2,lentoT:0});
/* velocidade de ataque e de corrida */
const velAtq=()=>1+.1*has('veloz')+eq('velo')/100;
const janela=()=>Math.max(.09,.148+DIF[op.dif][3]+tune.jan+.025*has('calma')+.006*bon(G.at.agi)+(rl('ampulheta')?.03:0));
const PERF=.075;
/* stamina: cada esquiva gasta 1; volta sozinha depois de uma pausa e cada inimigo derrotado devolve 1. O passo fantasma é de graça */
const STA={max:5,volta:1.1,pausa:.7,morte:1}, staMax=()=>STA.max+eq('stamina')+(meta.own.m_sta?1:0);
/* golpes de arma batem mais forte em vilão */
const CHEFAO=1.2;
function alvoPerto(x,y,r,ang,ab){let m=null,md=1e9;for(const e of G.foes){if(e.hp<=0||e.nasce>0||e.some)continue;const d=Math.hypot(e.x-x,e.y-y)-e.r;if(d>r)continue;const a=ang===undefined?0:Math.abs(difAng(Math.atan2(e.y-y,e.x-x),ang));if(ang!==undefined&&a>ab)continue;const v=d+a*1.4;if(v<md){md=v;m=e}}return m}
const vivos=()=>G.foes.filter(e=>e.hp>0&&!(e.nasce>0)), porPerto=(p=G.p)=>vivos().sort((a,b)=>dist(a,p)-dist(b,p));
function heroi(dt){
 const p=G.p;p.t+=dt;p.inv-=dt;p.cdEsq-=dt;p.cansa-=dt;p.saiEsq-=dt;p.reb-=dt;p.lentoT-=dt;p.semSta-=dt;if((p.staT-=dt)<=0)p.sta=Math.min(staMax(),p.sta+dt/STA.volta);if(p.rip&&(p.rip.t-=dt)<=0)p.rip=null;
 if(p.est==='morto')return;
 if(p.pend&&(p.pend.t-=dt)<=0){const h=p.pend.h;p.pend=null;ferir(h.dano,h.src,h)}
 /* mira: mouse, analógico direito ou direção do movimento */
 if(IN.x||IN.y)p.olha=Math.atan2(IN.y,IN.x);
 const mira=IN.ax||IN.ay?Math.atan2(IN.ay,IN.ax):IN.mouse&&typeof mundoDoMouse==='function'?mundoDoMouse():IN.toque&&!IN.controle?miraToque(p):p.olha;
 if(p.est!=='atq'&&p.est!=='exec'&&p.est!=='esq')p.ang=mira;passoFuncao(dt,mira);for(const s of G.pow)if(s.cd>0)s.cd-=dt;
 /* ---- contra-ataque: vence qualquer estado, menos a esquiva em voo e a execução ---- */
 if(p.est!=='exec'&&p.est!=='dor'&&!(p.est==='esq'&&p.t<.1)&&!(p.est==='contra'&&p.t<.16)&&quer('contra')){
  if(p.rip&&p.rip.src){redemoinho();}
  else{p.jan=janela()*(p.cansa>0?.55:1);p.cansa=.5;p.est='contra';p.t=0;p.at=null;toca('guarda');
   if(p.pend){const h=p.pend.h;if(h.cor!=='rubro'){p.pend=null;aparar(h,true)}}}}
 /* ---- eco: devolve golpes guardados ---- */
 if(p.est!=='exec'&&p.est!=='dor'&&G.ecos.length&&!G.perto&&quer('eco'))soltarEco(mira);
 /* ---- esquiva ---- */
 if(p.est!=='exec'&&p.cdEsq<=0&&!(p.est==='dor'&&p.t<.12)&&quer('esquiva')){
  if(p.rip&&p.rip.src&&p.rip.src.hp>0)passoFantasma(p.rip.src);
  else if(p.sta<1){if(p.semSta<=0){p.semSta=.6;texto(p.x,p.y-1.2,'SEM STAMINA','#b8f06a',.9);toca('metal')}}
  else{p.sta--;p.staT=STA.pausa;const a=IN.x||IN.y?Math.atan2(IN.y,IN.x):p.ang;p.est='esq';p.t=0;p.at=null;p.saiEsq=.48;p.dir=a;uni('dash');p.perf=0;p.cdEsq=.52-Math.min(.14,.012*bon(G.at.agi));toca('dash');faiscas(p.x,p.y,7,['#ffd34d','#ff8a2a'],5,a+Math.PI);
   if(p.pend){const h=p.pend.h;p.pend=null;esquivaPerfeita(h)}}}
 /* ---- poderes e poção de vida ---- */
 if(p.est!=='exec'&&p.est!=='dor'){for(let i=0;i<4;i++)if(quer('p'+i))poder(i,mira);if(quer('cura')&&G.tok&&G.hp<G.max){G.tok--;curar(1+(rl('coracao')?1:0))}}
 /* ---- ataque ---- */
 const podeAtq=p.est==='livre'||(p.est==='esq'&&p.t>.2)||(p.est==='contra'&&p.t>.12&&p.rip);
 if(podeAtq&&(fila.atq>0||seg.atq)){
  const q=p.rip&&p.rip.src&&p.rip.src.hp>0?p.rip.src:G.foes.find(e=>e.quebrada>0&&e.hp>0&&dist(e,p)<e.r+2.6&&!e.executada);
  if(q){fila.atq=0;execucao(q)}else if(!CARGA[G.w]){fila.atq=0;atacar(mira)}}
 passoCarga(dt,mira);
 let vx=0,vy=0,ac=16;const VM=(4.9+.05*bon(G.at.agi)+(G.viva>0?1:0))*(1+.05*has('veloz')+eq('corre')/100)*(p.lentoT>0?.5:1)*(p.cg>0?.62:1);
 if(p.est==='livre'){vx=IN.x*VM;vy=IN.y*VM}
 if(p.est==='contra'){vx=IN.x*VM*.25;vy=IN.y*VM*.25;if(p.t>.3){p.est='livre';p.t=0}}
 if(p.est==='dor'){ac=5;if(p.t>.2){p.est='livre';p.t=0}}
 if(p.est==='esq'){const v=p.t<.23?10:5;p.vx=Math.cos(p.dir)*v;p.vy=Math.sin(p.dir)*v;ac=0;if((p.passoT-=dt)<0){p.passoT=.045;efeito({k:'fant',x:p.x,y:p.y,f:[...p.f],d:.28})}if(p.t>.3){p.est='livre';p.t=0}}
 if(p.est==='exec'){ac=0;p.exec(dt)}
 if(p.est==='atq'){const s=p.at.s;vx=IN.x*VM*.35;vy=IN.y*VM*.35;
  const n=p.at.feito;if(p.t>=(n?s.hh&&s.hh[n-1]||9:s.h)/p.at.v){p.at.feito++;acertar(s,p.at.ang,p.at.i)}
  if(p.t>=s.d/p.at.v){p.est='livre';p.t=0;p.at=null}}
 const gelo=tile(p.x,p.y)==='i'&&p.est==='livre';if(ac){const k=1-Math.exp(-(gelo?2.2:ac)*dt);p.vx+=(vx-p.vx)*k;p.vy+=(vy-p.vy)*k}
 anda(p,p.vx*dt,p.vy*dt);
 p.anda+=Math.hypot(p.vx,p.vy)*dt;p.f=[Math.cos(p.ang),Math.sin(p.ang)];
 if(p.est==='livre'&&Math.hypot(p.vx,p.vy)>2&&(p.passoT-=dt)<0){p.passoT=.16;efeito({k:'poeira',x:p.x-p.vx*.04,y:p.y,d:.4});toca('passo')}
}
/* move com colisão; devolve true se bateu */
function anda(o,dx,dy,voa){let b=false;const n=Math.ceil(Math.max(Math.abs(dx),Math.abs(dy))/.25)||1,r=o.r;const livre=(x,y)=>voa?x>1&&y>1&&x<W-1&&y<H-1:!soli(x-r,y-r*.7)&&!soli(x+r,y-r*.7)&&!soli(x-r,y+r*.5)&&!soli(x+r,y+r*.5);
 for(let i=0;i<n;i++){const x=o.x+dx/n,y=o.y+dy/n;if(livre(x,o.y))o.x=x;else b=true;if(livre(o.x,y))o.y=y;else b=true}
 if(b&&!livre(o.x,o.y))desprende(o,livre);return b}
function desprende(o,livre){for(let r=.1;r<3;r+=.15)for(let i=0;i<12;i++){const x=o.x+Math.cos(i*.5236)*r,y=o.y+Math.sin(i*.5236)*r;if(livre(x,y)){o.x=x;o.y=y;return}}}
/* o instante em que a arma acerta */
function acertar(s,ang,i){
 const p=G.p,base=danoArma(),alc=(s.r||0)*(s.f&&G.up>1&&G.w==='poker'?1.25:1),arc=s.f&&G.up>1&&G.w==='poker'?7:s.a;
 if(s.t!==undefined){const n=s.n||1;for(let k=0;k<n;k++){const a=ang+(k-(n-1)/2)*.17+(s.s?rnd(-.24,.24):0);const V=s.V||(s.s?8.5:15);G.balas.push({heroi:1,x:p.x+Math.cos(a)*.5,y:p.y+Math.sin(a)*.5-.1,vx:Math.cos(a)*V,vy:Math.sin(a)*V,r:s.rb||(s.s?.34:.17),dano:base*s.m,vida:s.vi||.75,c:s.c||'#a06bff',arma:1,emp:s.e,fura:s.fu??(s.s?3:s.f?2:0),fogo:s.s,f:s.f,des:s.des,boom:s.boom||0,teleguia:s.tg?alvoPerto(p.x,p.y,9,a,1.4):null})}return}
 let n=0;for(const e of[...G.foes]){if(e.hp<=0||e.nasce>0)continue;const d=dist(p,e)-e.r;if(d>alc)continue;const a=angDe(p,e);if(arc<6.3&&d>.35&&Math.abs(difAng(a,ang))>arc/2+Math.atan2(e.r,Math.max(.5,d+e.r))*.7)continue;
  golpear(e,base*s.m,a,{pesado:s.f,emp:s.e});if(s.at&&e.hp>0&&!boss(e))tonteia(e,s.at);n++}
 for(const b of G.balas)if(!b.heroi&&b.cor==='ouro'&&Math.hypot(b.x-p.x,b.y-p.y)<alc*.8&&s.f&&Math.abs(difAng(angDe(p,b),ang))<arc/2){b.vida=0;faiscas(b.x,b.y,6,['#fff',b.c]);n++}
 baterCenario(p.x,p.y,alc,ang,arc,base);
 if(s.g){onda(p.x+Math.cos(ang)*1.1,p.y+Math.sin(ang)*1.1,alc,'#a878ff',.35);treme(.35);mancha(p.x+Math.cos(ang),p.y+Math.sin(ang),'racha');if(G.up>1)G.golpes.push(novoGolpe({forma:'anel',heroi:1,x:p.x,y:p.y,tel:0,v:9,R:4.6,dano:base*.8,dur:.5}))}
 if(n&&s.f&&G.up>1){if(G.w==='espada')G.balas.push({heroi:1,x:p.x,y:p.y,vx:Math.cos(ang)*13,vy:Math.sin(ang)*13,r:.7,dano:base*1.3,vida:.5,c:'#dff1ff',fura:99,lua:1,emp:4});if(G.w==='foice')curar(.25*n)}
 if(s.b&&n&&G.up>1)G.shield=Math.min(2,Math.max(G.shield,G.shield+1));
 if(s.f&&n&&G.w==='tongs'&&G.up>1)explode(p.x+Math.cos(ang)*1.3,p.y+Math.sin(ang)*1.3,1.5,base,'#ff8a2a');
 if(n){const k=PESO[G.w]||1;para((s.f?.075:.03)*k);treme((s.f?.16:.05)*k)}}
/* golpe de arma: aplica crítico, cartas e estados */
function golpear(e,d,ang,o={}){
 const costas=!boss(e)&&!e.nuca&&Math.abs(difAng(ang,Math.atan2(e.f[1],e.f[0])))<.8,foc=G.foco>0,tonto=e.stun>0&&!boss(e),agulha=G.w==='needle'&&costas;let crit=foc||tonto||costas||o.crit||Math.random()<.1*has('critico')+eq('critico')/100;
 let v=(d+grau()*(G.w==='bellows'?.05:.5)+(d>1?gr()*.3:0))*rnd(.92,1.08);if(agulha)v*=G.up>1?5/1.5:2;if(crit)v*=1.5;if(G.viva>0)v*=1.25;v*=uniM('dano',e)*marDano();if(G.p.veuG){v*=golpeVeu();crit=1}if(foc){G.foco=0}if(G.w==='machado'&&e.hp<e.max*.35)v*=G.up>1?1.8:1.35;
 const hp0=e.hp;ferirInimigo(e,v,ang,'arma',{...o,crit});if(e.hp===hp0)return;uni('acerta',e,v,ang,crit);if(o.pesado)uni('pesado',e);
 elementos(e,clamp(d/danoArma(),.3,3),ang);
 calor((o.pesado?.7:.35)*(G.w==='foice'?1.6:1));G.combo++;G.combT=3.2;G.best=Math.max(G.best,G.combo);conta('combo',0,G.combo);G.hits++;toca(crit?'crit':o.pesado?'heavy':'h');
 if(has('roubo')&&++G.vh>=15-3*has('roubo')){G.vh=0;curar(1);efeito({k:'elo2',x:e.x,y:e.y,c:'#ff2e5f',d:.4})}
 if(zonas.some(z=>z.k==='lua')&&++G.vl>=5){G.vl=0;luaCura(e)}
 if(e.hp>0){if(aff('aliado'))queima(e,1);if(G.w==='sledge'&&!boss(e))tonteia(e,.6);if(G.w==='bellows'&&d>danoArma()*.15&&Math.random()<.4)queima(e,1);if(G.w==='sabre')sangra(e,G.up>1?7:3);if(G.w==='montante'&&!boss(e))tonteia(e,G.up>1?.7:.35)}
 if(aff('lasca'))G.shards=Math.min(6,G.shards+.5)}
/* ================= CONTRA-ATAQUE =================
   Aparo no instante do golpe abre a RIPOSTE (0,8 s), com três saídas:
     atacar  = execução     esquivar = passo fantasma     contra de novo = redemoinho
   Aparo perfeito guarda o ECO do golpe recebido (até 3) para devolver depois.
   Aparos seguidos sem apanhar sobem a CADEIA (até 5); no 5º, a brasa fica viva. */
/* depois de usar uma saída do aparo, só abre outra passado este tempo: acaba a sequência de contra-ataques (pedido do usuário) */
const RIPCD=2.5;
/* na campanha até o Normal, nenhum golpe de vilão leva mais de 42% da vida cheia */
function atingir(h){if(!G.masm&&op.dif<2&&h.src&&boss(h.src))h.dano=Math.min(h.dano,G.max*.42);if(h.cenario&&!h.src&&G.type!=='chefe'&&!h.leve){h.leve=1;h.dano*=1-.5*clamp(ph()/14,0,1)}
 if(longeG()){manda(GR.ctx,'at',{dano:r3(h.dano),cor:h.cor,cenario:h.cenario,ang:h.ang,eco:h.eco,src:h.src&&h.src.id});return true}
 const p=G.p;if(p.est==='morto'||G.limpa)return false;
 if(p.est==='exec'||p.inv>0)return true;
 if(p.est==='esq'&&p.t<.29){if(!p.perf&&p.t<.15&&!h.cenario)esquivaPerfeita(h);return true}
 if(h.cor!=='rubro'&&!h.cenario&&(G.viva>0&&p.est==='contra'||p.est==='contra'&&p.t<=p.jan)){aparar(h,G.viva>0||p.t<=PERF+tune.jan*.5);return true}
 if(chocou(h)||segurou(h))return true;
 if(p.pend)return true;
 p.pend={t:h.cenario?0:.045,h};return true}
function aparar(h,perf){
 const p=G.p,s=h.src;p.est='contra';p.t=.14;p.reb=.24;p.ultT=G.t+.3;p.cansa=0;p.inv=perf?.4:.28;p.cdEsq=0;G.aparos++;conta('aparo');if(perf)conta('perf');G.cadeia=Math.min(5,G.cadeia+1);G.cadT=8;G.melhorCadeia=Math.max(G.melhorCadeia,G.cadeia);G.combo+=2;G.combT=3.2;
 const c=perf?'#ffe27a':'#2ff3ff',a=s?angDe(p,s):h.b?Math.atan2(-h.b.vy,-h.b.vx):p.ang,X=p.x+Math.cos(a)*.6,Y=p.y+Math.sin(a)*.6;p.ang=a;
 calor(perf?2:1);para(perf?.11:.06);treme(perf?.4:.22);aber=perf?.45:.25;if(perf){devagar(.22,.42);zoom=1}
 efeito({k:'choque',x:X,y:Y,ang:a,c,z:perf?1.25:.95,d:perf?.36:.26});onda(X,Y,perf?2.8:1.5,c,.4);faiscas(X,Y,perf?34:16,['#fff',c,'#ffb01f'],perf?11:7,a);
 toca('aparo',{p:perf,n:G.cadeia});texto(p.x,p.y-1.75,perf?'PERFEITO':'APARO',c,perf?1.15:.95);
 if(perf){const t=h.eco||'corte';if(G.ecos.length>2)G.ecos.shift();G.ecos.push(t);efeito({k:'eco',x:X,y:Y,e:t,d:.6})}
 const m=1+.2*(G.cadeia-1);
 if(h.b){/* projétil volta para quem atirou */const b=h.b,v=Math.hypot(b.vx,b.vy)*1.7+4,q=s&&s.hp>0?s:porPerto()[0],k=q?angDe(p,q):a;Object.assign(b,{heroi:1,vx:Math.cos(k)*v,vy:Math.sin(k)*v,vida:2,dano:danoArma()*(perf?2.6:1.5)*m,c:'#ffe27a',x:X,y:Y,emp:7,fura:perf?2:0,refl:1,teleguia:q})}
 if(s&&s.hp>0){postura(s,(perf?34:20)*m);if(!boss(s)){if(!h.b){cancela(s);tonteia(s,perf?1.5:1.0)}else if(perf)tonteia(s,.6);s.kx=Math.cos(a)*5;s.ky=Math.sin(a)*5}s.recuo=G.t;s.fdx=Math.cos(a);s.fdy=Math.sin(a);
  if((!h.b||dist(s,p)<5)&&!(p.ripCd>G.t))p.rip={src:s,t:perf?1.05:.75,perf}}
 if(G.cadeia>=3)explode(p.x,p.y,1.9+.2*G.cadeia,danoArma()*.7*m,'#2ff3ff',{heroi:1,som:0});
 if(G.cadeia>=5&&G.viva<=0){G.viva=7;faixa={t:'MAGIA VIVA',s:'Todo contra-ataque é perfeito enquanto a magia durar.',a:0,d:1.4,f:1};toca('viva');onda(p.x,p.y,7,'#ff8a2a',.7);treme(.6)}
 uni('apara',perf,s);if(h.apara)h.apara(perf);
 aprende('contra')}
function esquivaPerfeita(h){
 const p=G.p;conta('esq');p.perf=1;p.inv=.35;G.foco=1;calor(1.2);devagar(.28,aff('tempo')?1.1:.6);aber=.7;toca('perf');texto(p.x,p.y-1.35,'NO LIMITE','#b9a0ff',1.3);onda(p.x,p.y,2.2,'#9d6bff',.5);
 efeito({k:'fant',x:p.x,y:p.y,f:[...p.f],d:.7,c:1});if(aff('sombra'))G.shield=Math.min(2,G.shield+1);if(h.src&&h.src.hp>0&&dist(h.src,p)<6&&!(p.ripCd>G.t))p.rip={src:h.src,t:.95,esq:1};uni('perfeita')}
const forcaRip=()=>danoArma()*(1+.22*Math.max(0,G.cadeia-1))*(rl('espelho')?1.5:1)*(1+eq('contra')/100);
/* saída 1: execucao, em combate.js */
/* saída 2: some, surge nas costas e deixa um clone que explode */
function passoFantasma(e){
 const p=G.p;p.rip=null;p.ripCd=G.t+RIPCD;p.cdEsq=.3;const X=p.x,Y=p.y,a=Math.atan2(-e.f[1],-e.f[0]);for(const k of[0,.7,-.7,1.6,-1.6,3.1]){const x=e.x+Math.cos(a+k)*(e.r+.8),y=e.y+Math.sin(a+k)*(e.r+.8);if(!soli(x-.3,y-.2)&&!soli(x+.3,y+.2)&&x>1.3&&x<W-1.3&&y>1.3&&y<H-1.3){p.x=x;p.y=y;break}}
 p.inv=.5;p.est='livre';p.t=0;p.ang=p.olha=angDe(p,e);G.foco=1;devagar(.3,.9);toca('sombra');efeito({k:'fant',x:X,y:Y,f:[...p.f],d:.5,c:1});efeito({k:'risco',x:X,y:Y,X:p.x,Y:p.y,c:'#9d6bff',d:.35});texto(p.x,p.y-1.3,'FANTASMA','#b9a0ff',1.1);
 depois(.45,()=>explode(X,Y,2.4,forcaRip()*1.8,'#9d6bff',{heroi:1}))}
/* saída 3: puxa quem está perto e estoura */
function redemoinho(){
 const p=G.p;p.rip=null;p.ripCd=G.t+RIPCD;p.est='contra';p.t=.1;p.inv=.6;toca('vortice');onda(p.x,p.y,4.5,'#2ff3ff',.35);efeito({k:'giro',x:p.x,y:p.y,r:3,d:.45});for(const e of vivos())if(dist(e,p)<5&&!boss(e)){const a=angDe(e,p),d=dist(e,p);e.kx=Math.cos(a)*d*7;e.ky=Math.sin(a)*d*7;cancela(e);tonteia(e,.7)}
 texto(p.x,p.y-1.3,'REDEMOINHO','#2ff3ff',1.1);depois(.3,()=>{explode(p.x,p.y,2.9,forcaRip()*3.2,'#2ff3ff',{heroi:1});para(.08);treme(.5)})}
/* devolve o eco mais novo; com três guardados, solta todos em sequência */
const ECO={corte:['Lua','#ffe27a'],tiro:['Rajada','#7fe0ff'],area:['Tremor','#ff8a2a'],investida:['Aríete','#ff5fd8'],feixe:['Clarão','#b9a0ff']};
function soltarEco(ang){
 const p=G.p;conta('eco',G.ecos.length>2?3:1);const todos=G.ecos.length>2,L=todos?G.ecos.splice(0):[G.ecos.pop()],m=(todos?1.35:1)*(p.rip?1.5:1)*(1+.12*G.cadeia);p.rip=null;p.est='livre';p.t=0;
 const q=alvoPerto(p.x,p.y,8,ang,1.2);if(q)ang=angDe(p,q);p.ang=ang;if(todos){faixa={t:'ECO TRIPLO',s:'',a:0,d:.9,f:1};toca('viva');p.inv=Math.max(p.inv,.8)}
 L.forEach((t,i)=>depois(i*.17,()=>{const d=forcaRip()*m,a=q&&q.hp>0?angDe(p,q):ang,c=ECO[t][1];p.ang=a;toca('eco',i);treme(.25);texto(p.x,p.y-1.2-i*.3,ECO[t][0].toUpperCase(),c,1);
  if(t==='corte')G.balas.push({heroi:1,x:p.x,y:p.y,vx:Math.cos(a)*13,vy:Math.sin(a)*13,r:.95,dano:d*2.4,vida:.7,c,fura:99,lua:1,emp:8,eco:1});
  if(t==='tiro')for(let k=0;k<8;k++){const b=a+(k-3.5)*.2;G.balas.push({heroi:1,x:p.x,y:p.y,vx:Math.cos(b)*11,vy:Math.sin(b)*11,r:.2,dano:d*.75,vida:1.2,c,teleguia:porPerto()[k%Math.max(1,vivos().length)],emp:3,eco:1})}
  if(t==='area')explode(p.x,p.y,3.5,d*2.2,c,{heroi:1});
  if(t==='feixe'){G.golpes.push(novoGolpe({forma:'linha',heroi:1,x:p.x,y:p.y,ang:a,L:20,w:.75,tel:.02,dur:.3,dano:d*2.6,c}));treme(.4)}
  if(t==='investida'){const L=Math.min(6,7);let x=p.x,y=p.y;const X=x,Y=y;for(let n=0;n<L*4;n++){const u=x+Math.cos(a)*.25,v=y+Math.sin(a)*.25;if(soli(u-.3,v-.2)||soli(u+.3,v+.2)||u<1.3||u>W-1.3||v<1.3||v>H-1.3)break;x=u;y=v}p.x=x;p.y=y;p.inv=.4;efeito({k:'risco',x:X,y:Y,X:x,Y:y,c,d:.45,z:3});for(const e of vivos()){const L2=Math.hypot(x-X,y-Y)||1,k=clamp(((e.x-X)*(x-X)+(e.y-Y)*(y-Y))/(L2*L2),0,1);if(Math.hypot(e.x-X-(x-X)*k,e.y-Y-(y-Y)*k)<e.r+.8)ferirInimigo(e,d*2.3,a,'riposta',{pesado:1,emp:10})}}}))}
/* ---- o herói leva dano ---- */
function ferir(n,src,h){
 if(longeG()){atingir({dano:n,src,...h});return}
 const p=G.p;if(!n||p.est==='morto'||p.inv>0||G.limpa)return;if(G.type==='chefe')n*=chefeX().d;
 if(G.man>0){G.man--;p.inv=.6;texto(p.x,p.y-1.2,'MANTO','#b9a0ff');toca('sombra');return}
 if(G.shield>0){G.shield-=1;n=Math.max(0,n-1.25);p.inv=.6;texto(p.x,p.y-1.2,'ESCUDO','#9ae8ff');toca('brk');onda(p.x,p.y,1.4,'#9ae8ff');faiscas(p.x,p.y-.3,12,['#9ae8ff','#fff']);if(!n)return}
 const uS=uniM('sofre');if(!uS){p.inv=.7;toca('brk');onda(p.x,p.y,1.4,'#9ae8ff');return}n*=uS*sofreF();G.dor=(G.dor||0)+1;n*=1-Math.min(.75,.1*has('defesa')+eq('defesa')/100);G.hp-=n;p.inv=.85;p.rip=null;const a=src?angDe(src,p):h&&h.ang!==undefined?h.ang:rnd(0,TAU);p.est='dor';p.t=0;p.at=null;p.vx=Math.cos(a)*7;p.vy=Math.sin(a)*7;
 if(src&&src.el==='vampiro'&&src.hp>0){src.hp=Math.min(src.max,src.hp+src.max*.2);texto(src.x,src.y-1,'curou','#7dffb0')}
 G.combo=Math.floor(G.combo/2);G.cadeia=0;toca('hurt');para(.09);treme(.7);aber=1;clarao=.1;faiscas(p.x,p.y-.2,18,['#ff5f7a','#ffb36b','#fff'],8,a);texto(p.x,p.y-1.1,'-'+Nu(n*VV),'#ff5f7a',1.3);
 h&&h.pega&&h.pega();uni('ferido');
 if(eq('espinhos')&&src&&src.hp>0)ferirInimigo(src,eq('espinhos')/DD,a+Math.PI,'reacao',{emp:4});
 if(G.hp<.05){if(EQU.some(o=>o.queda&&o.queda())){p.est='livre';p.inv=2}else if(G.fen>0){G.fen=0;renasce('FÊNIX')}else if(G.rev){G.rev=0;renasce('REACENDER')}else{G.hp=0;p.est='morto';p.t=0;devagar(.15,1.1);treme(1);toca('morte');faiscas(p.x,p.y,60,['#ff8a2a','#ffd34d','#fff'],10);onda(p.x,p.y,6,'#ff5a1c',.9);if(emG())caiG();else depois(1.6,()=>{if(G.masm){fimMasm(0);return}G.scr='dead';save()})}}}
const renasce=t=>{const p=G.p;G.hp=Math.min(G.max,3);p.inv=2;p.est='livre';texto(p.x,p.y-1.4,t,'#ffb01f',1.6);explode(p.x,p.y,3.6,danoArma()*3,'#ffb01f',{heroi:1});G.balas=G.balas.filter(b=>b.heroi);devagar(.3,.7);toca('viva')};
const aprende=k=>{if(k==='contra'&&meta.tut<3){meta.tut++;if(meta.tut===1)aviso('Aparou! Agora ataque para executar, esquive para surgir nas costas, ou aperte contra de novo.');save()}};
/* ================= DANO NOS INIMIGOS ================= */
const COR={arma:'#ffd98a',raio:'#ffe27a',sangue:'#ff5f7a',veneno:'#a6ff3a',fogo:'#ff8a2a',gelo:'#9df4ff',riposta:'#ffffff',carta:'#ffb0e8',poder:'#ffc6ff',cenario:'#ffb36b',reacao:'#ffffff'};
function cancela(e){if(soG())e._cx=1;e.co=null;e.esp=0;e.mov=null;e.ar=0;e.cd=Math.max(e.cd,.6);G.golpes=G.golpes.filter(h=>h.src!==e||h.solto)}
function postura(e,n){if(e.quebrada>0||e.hp<=0)return;e.ps+=n;e.psT=2.5;if(e.ps>=e.pm){e.ps=0;e.quebrada=boss(e)?3.6:2.2;e.executada=0;cancela(e);e.stun=e.quebrada;toca('brk');para(.12);treme(.7);onda(e.x,e.y,3.4,'#ffd21f',.6);faiscas(e.x,e.y-.4,36,['#ffd21f','#fff','#ff8a2a'],10);texto(e.x,e.y-e.r*2-1.3,'POSTURA QUEBRADA','#ffd21f',1.25)}}
function ferirInimigo(e,d,ang,src,o={}){
 if(e.hp<=0||e.nasce>0)return;
 if(FOES[e.k].boss&&e.imune>0)return;
 if(boss(e)){if(soG())(e._src=e._src||[]).push([src,r2(d),(o.dot?1:0)|(o.pesado?2:0)]);d=mecFere(e,d,src,o);if(!d)return}
 if((e.k==='escudo'||e.k==='caranguejo')&&src==='arma'&&!o.pesado&&!(e.stun>0)&&!(e.fz>0)&&Math.abs(difAng(ang+Math.PI,Math.atan2(e.f[1],e.f[0])))<(e.k==='escudo'?1.1:.6)){texto(e.x,e.y-1,'BLOQUEIO','#9ae8ff',.8);faiscas(e.x-Math.cos(ang)*.5,e.y-Math.sin(ang)*.5,8,['#fff','#e7c06a'],6,ang+Math.PI);toca('metal');postura(e,12);e.bloq=.2;return}
 if(e.k==='duelista'&&src==='arma'&&e.cdE<=0&&!(e.stun>0)&&!e.co&&!(e.fz>0)){e.cdE=2.4;const a=ang+pick([1.4,-1.4]);e.kx=Math.cos(a)*11;e.ky=Math.sin(a)*11;texto(e.x,e.y-1,'ESQUIVOU','#9ae8ff',.8);efeito({k:'fantI',e:{...e},d:.3});toca('dash');return}
 if(e.guarda>0&&(src==='arma'||src==='carta')&&!(e.stun>0)){e.guarda=0;e._gd=1;const p=G.p;toca('aparo',{p:0,n:1});para(.08);efeito({k:'choque',x:(e.x+p.x)/2,y:(e.y+p.y)/2,ang,c:'#7fd0ff',z:1.3,d:.35});texto(e.x,e.y-1.2,'APAROU VOCÊ','#7fd0ff',1.1);p.vx-=Math.cos(ang)*6;p.vy-=Math.sin(ang)*6;e.co=corte(e,{tel:.34,r:2,v:11});e.esp=0;return}
 if(e.cs>0&&d>.5){e.cs--;texto(e.x,e.y-1,'CASCO','#9ae8ff',.8);toca('brk');onda(e.x,e.y,.9,'#9ae8ff',.3);return}
 if(src==='arma'&&boss(e))d*=CHEFAO;if(src!=='cenario')d*=danoDecreto();if(e.quebrada>0)d*=boss(e)?1.6:1.3;if(e.k==='sucata'&&src==='arma'&&!(e.stun>0)&&!o.pesado)d*=.6;if(e.sh>0&&src!=='raio')d+=1+gr()*.5;
 let re=null;
 if(e.fz>0&&!boss(e)&&(src==='raio'||o.pesado)){e.fz=0;d*=1.5;re=['ESTILHAÇO','#9df4ff',3+gr()*4,'gelo']}
 else if(e.po>0&&(src==='fogo'||o.pesado&&src!=='arma')){re=['EXPLOSÃO TÓXICA','#a6ff3a',2+e.po+gr()*3,'veneno'];e.po=0}
 else if(e.bl>0&&src==='raio'){re=['SANGUE FERVENTE','#ff2e55',2+e.bl*(1+gr()*.5),'sangue'];e.bl=0}
 d=Math.max(o.exato?.05:.5,d);aoFerir(e,d);e.hp-=d;e.flash=.11;e.fdx=Math.cos(ang||0);e.fdy=Math.sin(ang||0);e.flz=o.crit||o.pesado?1.6:1;if(!o.dot)e.levou=G.t;
 const c=COR[src]||'#ffd98a',X=e.x,Y=e.y-e.r*.7,forte=o.crit||o.pesado,dot=o.dot;
 texto(X+(o.exato?pick([-.75,.75]):0),Y-(o.exato?.1:.5),Math.max(1,Math.round(d*DD)),o.crit?'#ffe27a':c,(o.crit?1.45:o.pesado?1.25:dot?.7:.95));
 toqueAlvo(e,src,dot);
 if(!dot){efeito({k:'impacto',x:X-Math.cos(ang||0)*e.r*.5,y:Y,ang,c,z:forte?1.5:.9,d:forte?.28:.2});faiscas(X,Y,forte?16:7,['#fff',c,'#ff8a2a'],forte?9:6,ang)}
 if(!dot&&ang!==undefined&&!boss(e)&&e.k!=='selo'){const m=e.el?.5:1;e.kx+=Math.cos(ang)*(o.emp||2)*m;e.ky+=Math.sin(ang)*(o.emp||2)*m;e.lanc=o.emp>7?.35:e.lanc}
 if(src==='arma'){treme(o.crit?.16:o.pesado?.22:.05);postura(e,o.pesado?9:4);if(!boss(e)&&!e.el&&o.pesado&&e.co&&!e.arm)cancela(e)}else if(src==='riposta')postura(e,30);else if(src==='poder'||src==='cenario')postura(e,14);
 if(re){texto(X,Y-1.1,re[0],re[1],1.1);onda(X,e.y,2.1,re[1],.4);faiscas(X,Y,24,['#fff',re[1]],10);para(.05);treme(.3);toca('crit');for(const q of vivos())if(q!==e&&dist(q,e)<2.2)ferirInimigo(q,re[2],angDe(e,q),'reacao',{emp:5})}
 if(e.hp<=0&&!e.morto&&!soG()&&e.k==='lucifer'&&!e.vida2){voltaV(e);return}
 if(e.hp<=0&&!e.morto&&soG()&&boss(e)){if(e._v)e._v.hp+=.5-e.hp;e.hp=.01;return}/* o vilão só cai quando quem lidera confirma */
 if(e.hp<=0&&!e.morto){e.ult=src;morre(e,ang,forte)}}
function morre(e,ang,forte){
 if(emG())avisaMorte(e,ang,forte); e.morto=1;e.hp=0;cancela(e);aoMorrer(e);if(e.k!=='selo')uni('mata',e);const f=FOES[e.k],b=f.boss,g=(f.g+(aff('ima')?1:0))*(e.el?3:1),a=Math.floor((b?10:1)*premD()+Math.random());G.gold+=g*6*premD()*(G.sup==='cofre'?2:1)*(1+eq('moedas')/100+(meta.own.m_gold?.15:0));G.ash+=a;meta.ash+=a;G.kills++;if(e.k!=='selo'){conta('kill');if(e.el)conta('elite');if(e.ult==='poder')conta('poder');if(e.ult==='cenario')conta('cenario');const q=G.mis.map(q=>MISS[q.id]).find(m=>m&&m.o.t==='coleta');if(q&&R(100)<58)G.itens.push({k:'mis',c:q.o.c,ic:q.o.i,x:e.x,y:e.y,z:.3,vx:rnd(-2,2),vy:rnd(-2,2),vz:5,t:0})}
 efeito({k:'metade',e:{k:e.k,f:e.f,id:e.id},x:e.x,y:e.y,s:e.esc,ang:(ang||0)+rnd(-.5,.5),d:b?1.5:.55,vx:Math.cos(ang||0),vy:Math.sin(ang||0)});faiscas(e.x,e.y-.4,b?90:24,['#fff','#ffd98a','#ff8a2a',PH().c],b?14:8,ang);onda(e.x,e.y,b?7:1.4,e.el?ELITE[e.el][2]:'#ffd98a',b?.9:.32);mancha(e.x,e.y,'queima');
 for(let i=0;i<Math.min(b?26:6,3+g/2);i++)G.itens.push({k:'ouro',x:e.x,y:e.y,z:.3,vx:rnd(-4,4),vy:rnd(-4,4),vz:rnd(3,6),t:0});
 if(b){para(.28);devagar(.12,1.3);treme(1);aber=1;clarao=.4;toca('mortechefe');zoom=2;G.golpes=G.golpes.filter(h=>h.heroi);G.balas=G.balas.filter(q=>q.heroi);for(let i=0;i<9;i++)depois(.12+i*.11,()=>{const x=e.x+rnd(-1.2,1.2),y=e.y+rnd(-1.2,.8);onda(x,y,2,'#ffb01f',.4);faiscas(x,y,16,['#fff','#ffd34d','#ff8a2a'],9);toca('n');treme(.3)})}
 else{para(forte?.05:.025);toca('kill')}
 {const v=calor((b?8:e.el?3:1)*PESO_J.mana)+ganhaBrasa(eq('brasa'));if(!b)texto(e.x,e.y+.35,'+'+Nu(v)+' mana','#b592ff',.62)}if(eq('roubo'))curar(eq('roubo')/VV,1);dropa(e);
 if(R(100)<(e.el?100:9+G.at.san*2.5))item(R(3)?'vida':'furia',e);if(R(100)<7)item('calor',e);
 if(e.k==='broto'||!b&&(mut('estopim')||e.el==='ardente'))G.golpes.push(novoGolpe({forma:'circ',x:e.x,y:e.y,r:1.9,tel:.75,cor:'rubro',dano:harm(),todos:4*hm(),solto:1,exp:1}));
 if(!b&&!e.kid&&e.k!=='selo'&&mut('ninhada')&&R(100)<40)for(const k of[-1,1]){const q=nascer(e.k,e.x+k*.4,e.y,.3);q.max=q.hp=e.max*.35;q.kid=1;q.esc*=.72;q.r*=.75}
 
 xp((b?6:e.el?3:1)+(rl('pena')?1:0));if(G.kills%5===0)curar(rl('presa')?2:1);G.p.sta=Math.min(staMax(),G.p.sta+STA.morte);save()}
const item=(k,e)=>G.itens.push({k,x:e.x,y:e.y,z:.3,vx:rnd(-2,2),vy:rnd(-2,2),vz:4,t:0});
const congela=(e,t)=>{if(e.hp<=0||e.imu>0)return;e.fz=Math.max(e.fz,boss(e)?t*.4:t);if(!boss(e)||e.fz>.5)cancela(e);faiscas(e.x,e.y-.3,10,['#fff','#9df4ff'],4);toca('gelo');if(boss(e))e.imu=6},sangra=(e,n)=>{e.bl=Math.min(12,Math.max(e.bl,n+Math.floor(G.at.san/2)))},envenena=(e,n)=>{e.po=Math.min(12,Math.max(e.po,n))},queima=(e,n)=>{e.qu=Math.min(8,e.qu+n)},tonteia=(e,t)=>{if(boss(e))return;e.stun=Math.max(e.stun,t);if(t>.4)cancela(e)};
function raio(e,d,de){if(!e||e.hp<=0)return;const o=de||{x:e.x+rnd(-1,1),y:e.y-7};efeito({k:'raio',x:o.x,y:o.y-.3,X:e.x,Y:e.y-.3,d:.22});e.sh=4;ferirInimigo(e,d,angDe(o,e),'raio',{emp:1});toca('z')}
function explode(x,y,r,d,c,o={}){onda(x,y,r,c,.38);efeito({k:'bola',x,y,r,c,d:.55});faiscas(x,y,20,['#fff',c],r*3.2);efeito({k:'fumo',x,y,r:Math.min(3,r)*.8,c:/^#[0-9a-f]{6}$/i.test(c)?mistura(c,'#1c1826',.72):'#1c1826',an:1,d:.8});treme(.25);if(o.som!==0)toca('n');mancha(x,y,'queima');if(o.vis)return;for(const e of vivos())if(dist(e,{x,y})<r+e.r)ferirInimigo(e,d,angDe({x,y},e),o.src||'poder',{emp:o.emp||6,pesado:o.pesado});baterCenario(x,y,r,0,7,d);if(o.fere&&dist(G.p,{x,y})<r+.2)atingir({dano:harm(),cor:'rubro',cenario:1,ang:angDe({x,y},G.p)})}
/* objetos golpeáveis: caixa, vagem, bobina, parede rachada, baú e barril */
function baterCenario(x,y,r,ang,arc,d){bateMec(x,y,r,ang,arc);
 for(let j=Math.max(0,(y-r)|0);j<=Math.min(H-1,y+r);j++)for(let i=Math.max(0,(x-r)|0);i<=Math.min(W-1,x+r);i++){const m=G.map[j][i];if(!'cVZ%T'.includes(m))continue;const X=i+.5,Y=j+.5,q=Math.hypot(X-x,Y-y);if(q>r+.4||(arc<6.3&&Math.abs(difAng(Math.atan2(Y-y,X-x),ang))>arc/2+.4))continue;
  if(m==='c'){G.map[j][i]='.';conta('caixa');toca('madeira');faiscas(X,Y,16,['#eab276','#b56d3b','#5a2a1a'],6);efeito({k:'lascas',x:X,y:Y,d:.7});if(R(100)<30)item(pick(['calor','calor','vida']),{x:X,y:Y});if(R(100)<50)G.itens.push({k:'ouro',x:X,y:Y,z:.2,vx:rnd(-2,2),vy:rnd(-2,2),vz:4,t:0}),G.gold+=20}
  if(m==='V'){G.map[j][i]='.';onda(X,Y,2.8,'#d8ff3a',.5);faiscas(X,Y,30,['#d8ff3a','#fff27a'],7);toca('n');for(const e of vivos())if(dist(e,{x:X,y:Y})<2.8+e.r){if(boss(e))postura(e,30);else tonteia(e,2)}}
  if(m==='Z'){G.map[j][i]='z';depois(6,()=>{if(G.map[j][i]==='z')G.map[j][i]='Z'});for(const e of vivos())if(dist(e,{x:X,y:Y})<4+e.r)raio(e,3*Math.sqrt(hm()),{x:X,y:Y});treme(.3)}
  if(m==='%'){toca('brk');faiscas(X,Y,30,['#ffd21f','#8a7ac0'],7);if(j===0||i===0||j===H-1||i===W-1)achaSegredo(j,i);else{G.map[j][i]='.';conta('segredo');aviso('Um esconderijo! Tinha moedas atrás da parede.');for(let k=0;k<6;k++)G.itens.push({k:'ouro',x:X,y:Y,z:.2,vx:rnd(-3,3),vy:rnd(-3,3),vz:5,t:0}),G.gold+=20+ph()*3;if(R(100)<45)G.itens.push({k:'eq',it:novoItem({min:1,sorte:.3}),x:X,y:Y,z:.4,vx:0,vy:1,vz:6,t:0})}}
  if(m==='T'){usou();conta('bau');for(const l of G.map)for(let k=0;k<W;k++)if(l[k]==='T')l[k]='.';faiscas(X,Y,40,['#ffe08a','#fff'],8);toca('level');const o=Object.keys(RELICS).filter(k=>!rl(k)),v=R(3);const Pb=R(100)<CHANCE_B&&sorteiaPoder(null,1)[0];if(Pb)ganhaPoder(chaveC(Pb),'Baú raro');else if(v===0&&o.length){const k=pick(o);G.rel.push(k);aviso('Amuleto: '+RELICS[k][0]+'. '+RELICS[k][1])}else if(v===1){{const it=novoItem({min:2});guarda(it);aviso('Baú: '+nomeItem(it)+'. '+RAR[it.r].n+'.')}}else{const c=Object.keys(CARDS).filter(k=>k!=='cura'&&okCarta(k));if(c.length){const k=pick(c);take(k);aviso('Carta: '+CARDS[k].n+'. '+CARDS[k].d)}}}}
 for(const b of G.objs){const q=Math.hypot(b.x-x,b.y-y);if(b.fogo||q>r+.35||(arc<6.3&&Math.abs(difAng(Math.atan2(b.y-y,b.x-x),ang))>arc/2+.3))continue;const a=arc<6.3?ang:Math.atan2(b.y-y,b.x-x);b.vx=Math.cos(a)*13;b.vy=Math.sin(a)*13;b.fogo=.9;toca('metal')}}
/* os poderes ficam em poderes.js */
/* ================= UM PASSO DO MUNDO ================= */
function passo(dt){
 for(const k in fila)if(fila[k]>0)fila[k]-=dt;
 if(lento.t>0&&(lento.t-=dt)<=0)lento.f=1;const f=lento.t>0?lento.f:1,dm=dt*f*(G.pausaMundo>0?.25:1),dh=dt*(f<1?Math.pow(f,.55):1);
 G.t+=dm;G.pausaMundo-=dt;lerEixos();
 for(const a of agenda)a.t-=dt*(f<1?Math.max(f,.5):1);const L=agenda.filter(a=>a.t<=0);if(L.length){agenda=agenda.filter(a=>a.t>0);for(const a of L)a.f()}
 if(G.scr&&!emG())return;
 G.combT-=dh;if(G.combT<=0&&G.combo){G.combo=0}G.cadT-=dh;if(G.cadT<=0)G.cadeia=0;if(G.viva>0&&(G.viva-=dh)<=0)G.cadeia=0;if(G.rage>0)G.rage-=dh;if(G.fen>0)G.fen-=dh;
 ecoa=emG()?1:0;heroi(dh);ecoa=0;if(passoMundo(dh))return;
 if((campoT-=dt)<0){campoT=.2;if(!emG())fazCampo();else if(hostG())camposG()}if(emG()){if(hostG())for(const e of G.foes)if(e.guarda>0)e.guarda-=dm;if(!G.espera||soG())passoInimigosG(dm)}else if(!G.espera){for(const e of G.foes)if(e.guarda>0)e.guarda-=dm;for(const e of[...G.foes])inimigo(e,dm)}G.foes=G.foes.filter(e=>e.hp>0);if(emG())marcaG();
 golpes(dm);balas(dm,dh);objetos(dm);aliados(dh);itens(dh);terreno(dm);ecoa=emG()?1:0;passoZonas(dh);ecoa=0;if(!emG())passoMec(dm);else if(hostG()){const v=vilaoM();ecoa=2;comHeroi(v?alvoDe(v):GR.eu,()=>passoMec(dm));ecoa=0}else if(G.mec)G.mec.t+=dm;passoMar(dm);passoUni(dh);passoObj(dm);passoNpc(dh);passoPonto(dh);if(emG()){passoG(dt);if(soG()||G.espera)return}else if(G.scr||G.espera)return;
 if(!G.limpa&&(emG()?dePe().length:G.p.est!=='morto')&&G.foes.length===0){if(G.ondas.length){if((G.prox-=dm)<=0){soltaOnda();G.prox=.5}}else if(!QUIETA.includes(G.type)&&(!G.obj||G.obj.ok))salaLimpa()}
 else if(!G.limpa&&G.ondas.length&&G.foes.length<=1&&G.type!=='chefe'){if((G.prox-=dm)<=0){soltaOnda();G.prox=1.2}}
}
/* uma onda entra na sala; '*' é lugar para um inimigo qualquer da fase */
function soltaOnda(){const L=G.ondas.shift().map((k,i)=>nasceu(nascer(k==='*'?pick(PH().pool):k,undefined,undefined,.55+i*.12)));if(G.obj&&G.obj.k==='cacar'){if(!G.ondas.length&&!G.obj.m)marcaAlvo(L[0])}else if(G.type==='covil'){if(!G.ondas.length)for(const e of L.slice(0,2))viraElite(e)}else campeao()}
function viraElite(e){e.el=pick(Object.keys(ELITE));e.hp=e.max*=2.1;e.pm*=1.6;e.esc*=1.22;e.r*=1.15;if(e.el==='blindado')e.cs+=2}
function campeao(){if(G.room>4&&!G.ondas.length&&R(100)<34+gr()*8){const e=pick(G.foes);viraElite(e);aviso('Campeão: '+FOES[e.k].n+' '+ELITE[e.el][0].toLowerCase()+', '+ELITE[e.el][1]+'.')}}
/* golpes com aviso: círculo, arco, linha e anel */
function novoGolpe(o){return{alvo:emG()?GR.ctx:undefined,t:0,tel:.5,dur:.12,dano:1,cor:'ouro',forma:'circ',ang:0,feito:0,...o}}
/* golpe de vilão pesa mais */
/* aperto: 1 na fase 1 e 0 na fase 31. Deixa o começo tão duro quanto o resto. Não vale no Brando nem na masmorra, que tem grau próprio */
const aperto=()=>G.masm?(G.masm.g===GRAUM-1?[.6,1,1.25][op.dif]:0):op.dif?clamp(1-ph()/30,0,1):0;
const CHD=()=>1.2-.42*clamp(ph()/39,0,1)+.4*aperto(), SALD=()=>(1+.5*aperto())*(1-.42*clamp(ph()/14,0,1)); /* golpe de vilão e de inimigo comum: cada erro contra vilão custa cerca de um terço da vida */
function golpe(o){const h=novoGolpe({dano:harm(o.m)*(o.src&&boss(o.src)?CHD():SALD()),...o});G.golpes.push(h);return h}
const dentroDe=(h,q,r)=>{const dx=q.x-h.x,dy=q.y-h.y,d=Math.hypot(dx,dy);
 if(h.forma==='sala')return !h.salvo(q);if(h.forma==='circ')return d<h.r+r;if(h.forma==='arco')return d<h.r+r&&(d<.4||Math.abs(difAng(Math.atan2(dy,dx),h.ang))<h.ab/2+.12);
 if(h.forma==='linha'){const c=Math.cos(h.ang),s=Math.sin(h.ang),u=dx*c+dy*s,v=-dx*s+dy*c;return u>-r&&u<h.L+r&&Math.abs(v)<h.w/2+r}
 if(h.forma==='anel')return Math.abs(d-(h.raio||0))<.28+r&&!(h.vao&&Math.abs(difAng(Math.atan2(dy,dx),h.vao))<.5);return false};
function golpes(dt){
 for(const h of G.golpes){const A=emG()&&h.alvo!==undefined&&pDe(h.alvo)||G.p;
  h.t+=dt;if(h.segue&&h.src){h.x=h.src.x;h.y=h.src.y;if(h.vira&&h.t<h.tel-.14)h.ang=angDe(h.src,A)}
  if(h.persegue&&h.t<h.tel-.25){const d=dist(h,A),v=Math.min(1,h.persegue*dt/(d||1));h.x+=(A.x-h.x)*v;h.y+=(A.y-h.y)*v}
  if(!h.heroi&&h.src&&!h.brilho&&h.cor!=='rubro'&&h.t>h.tel-.22){h.brilho=1;efeito({k:'brilho',src:h.src,d:.24});toca('aviso')}
  if(h.t<h.tel)continue;
  if(!h.on){h.on=1;h.raio=.2;if(h.bate)emG()&&h.alvo!==undefined&&!h.heroi?comHeroi(h.alvo,()=>h.bate(h)):h.bate(h);if(!h.mudo){if(h.exp||h.forma==='circ'&&!h.heroi){onda(h.x,h.y,h.r,h.c||(h.cor==='rubro'?'#ff3a5a':'#ffd98a'),.3);faiscas(h.x,h.y,10,['#fff','#ff8a2a'],h.r*3);treme(h.r>1.6?.28:.12);toca('n');mancha(h.x,h.y,h.exp?'queima':'racha')}if(h.forma==='linha'){treme(.12);if(!h.heroi)toca('z')}}
   if(h.todos&&!soG())for(const e of vivos())if(dentroDe(h,e,e.r*.7))ferirInimigo(e,h.todos,angDe(h,e),'cenario',{emp:5})}
  if(h.forma==='anel')h.raio+=h.v*dt;if(h.vx)h.x+=h.vx*dt;if(h.gr)h.ang+=h.gr*dt;
  if(h.vis)continue;if(h.heroi){h.ja=h.ja||new Set();for(const e of vivos())if(!h.ja.has(e)&&dentroDe(h,e,e.r)){h.ja.add(e);ferirInimigo(e,h.dano,h.forma==='linha'?h.ang:angDe(h,e),h.src2||'poder',{emp:6})}}
  else if(!h.feito&&!h.nulo&&dentroDe(h,G.p,.24)&&atingir({dano:h.dano,cor:h.cor,src:h.src,pega:h.pega,apara:h.apara,eco:h.eco||(h.forma==='circ'||h.forma==='anel'||h.forma==='sala'?'area':h.forma==='linha'?'feixe':'corte'),cenario:h.cenario,ang:angDe(h,G.p)}))h.feito=1;
 }
 G.golpes=G.golpes.filter(h=>h.t<h.tel+h.dur&&!(h.forma==='anel'&&h.raio>h.R));
}
function bala(o){G.balas.push({alvo:emG()?GR.ctx:undefined,r:.17,vida:5,cor:'ouro',dano:harm()*(o.src&&boss(o.src)?CHD():SALD()*(o.src?(o.fogo?.6:1):.55)),c:th0()[5],...o})}
const th0=()=>THEME[ph()];
function balas(dm,dh){
 for(const b of G.balas){const dt=b.heroi?dh:dm;b.vida-=dt;b.t=(b.t||0)+dt;const A=emG()&&b.alvo!==undefined&&pDe(b.alvo)||G.p;
  if(b.teleguia&&b.teleguia.hp>0){const a=angDe(b,b.teleguia),c=Math.atan2(b.vy,b.vx),v=Math.hypot(b.vx,b.vy),n=c+clamp(difAng(a,c),-9*dt,9*dt);b.vx=Math.cos(n)*v;b.vy=Math.sin(n)*v}
  if(b.arma2){b.arma2[0]-=dt;if(b.arma2[0]<=0){const a=angDe(b,A),v=b.arma2[1];b.vx=Math.cos(a)*v;b.vy=Math.sin(a)*v;b.arma2=null}}
  if(b.teleguia2&&b.t<1.8){const a=angDe(b,A),c=Math.atan2(b.vy,b.vx),v=Math.hypot(b.vx,b.vy),n=c+clamp(difAng(a,c),-b.teleguia2*dt,b.teleguia2*dt);b.vx=Math.cos(n)*v;b.vy=Math.sin(n)*v}
  if(b.curva){const c=Math.atan2(b.vy,b.vx)+b.curva*dt,v=Math.hypot(b.vx,b.vy);b.vx=Math.cos(c)*v;b.vy=Math.sin(c)*v}
  b.x+=b.vx*dt;b.y+=b.vy*dt;if(b.cometa){faiscas(b.x,b.y,2,['#ffd34d','#ff5a1c'],4)}
  const m=tile(b.x,b.y);if(m==='#'||'%cVZT'.includes(m)&&b.heroi||(m==='g'&&fechado())){if(b.quica>0&&!b.heroi){b.quica--;const px=b.x-b.vx*dt,py=b.y-b.vy*dt;if(tile(b.x,py)==='#')b.vx*=-1;if(tile(px,b.y)==='#')b.vy*=-1;b.x=px;b.y=py}
   else{if(b.heroi&&m!=='#'&&!b.vis)baterCenario(b.x,b.y,.6,0,7,b.dano);if(b.volta)retorna(b);else if(!(b.cometa||b.lua||b.livre)){b.vida=0;faiscas(b.x-b.vx*.02,b.y-b.vy*.02,5,['#fff',b.c],4)}}}
  if(b.vida<=0)continue;if(b.vis){for(const e of vivos())if(Math.hypot(e.x-b.x,e.y-e.r*.3-b.y)<e.r+b.r&&!(b._u===e)){b._u=e;faiscas(b.x,b.y,5,['#fff',b.c],5);if(!(b.fura-->0)){b.vida=0;break}}continue}
  if(b.heroi){b.ja=b.ja||new Set();for(const e of vivos())if(!b.ja.has(e)&&Math.hypot(e.x-b.x,e.y-e.r*.3-b.y)<e.r+b.r){b.ja.add(e);const a=Math.atan2(b.vy,b.vx);if(b.arma)golpear(e,b.dano,a,{emp:b.emp,pesado:b.f});else ferirInimigo(e,b.dano,a,b.eco||b.refl?'riposta':b.poder?'poder':'carta',{emp:b.emp,pesado:b.eco||b.refl});if(b.sang)sangra(e,b.sang);if(b.boom)explode(b.x,b.y,b.boom,b.dano*.6,b.c,{som:0,emp:3});if(!(b.fura-->0)){b.vida=0;break}}
   for(const o of G.objs)if(!o.fogo&&Math.hypot(o.x-b.x,o.y-b.y)<.5+b.r){const a=Math.atan2(b.vy,b.vx);o.vx=Math.cos(a)*11;o.vy=Math.sin(a)*11;o.fogo=.9}}
  else if(Math.hypot(G.p.x-b.x,G.p.y-.15-b.y)<b.r+.27&&atingir({dano:b.dano,cor:b.cor,src:b.src,b,eco:'tiro',ang:Math.atan2(b.vy,b.vx)})){if(!b.heroi)b.vida=G.p.est==='esq'||G.p.inv>0?b.vida:0}
 }
 if(G.balas.length>260)G.balas.splice(0,G.balas.length-260);G.balas=G.balas.filter(b=>b.vida>0&&b.x>-5&&b.y>-6&&b.x<W+5&&b.y<H+4)}
function objetos(dt){
 for(const b of G.objs){b.r=.34;if(b.fogo>0){b.fogo-=dt;const bate=anda(b,b.vx*dt,b.vy*dt),e=vivos().find(e=>dist(e,b)<e.r+.4);faiscas(b.x,b.y-.4,1,['#ffd34d','#ff5a1c'],3);if(bate||e||b.fogo<=0){b.hp=0;explode(b.x,b.y,2.2,5*hm()**.75+danoArma(),'#ff8a2a',{src:'cenario',emp:12,fere:0,vis:b.vis});treme(.45);para(.05);for(const o of G.objs)if(o!==b&&!o.fogo&&dist(o,b)<2.4){const a=angDe(b,o);o.vx=Math.cos(a)*5;o.vy=Math.sin(a)*5;o.fogo=.25}}}
  else{const p=G.p,d=dist(p,b);if(d<.62&&d>0){const a=angDe(b,p);anda(p,Math.cos(a)*(.62-d),Math.sin(a)*(.62-d))}}}
 G.objs=G.objs.filter(b=>b.hp>0)}
function aliados(dt){
 let i=0;for(const a of G.allies){a.cd-=dt;const L=porPerto(a),e=L[0];
  if(a.tw){if(e&&a.cd<=0&&dist(a,e)<(aff('torre')?30:7)){a.cd=1.1;const k0=angDe(a,e);a.f=[Math.cos(k0),Math.sin(k0)];a.n=(a.n||0)+1;for(const k of a.salva&&a.n%3===0?[k0-.22,k0,k0+.22]:[k0])G.balas.push({heroi:1,x:a.x,y:a.y-.5,vx:Math.cos(k)*13,vy:Math.sin(k)*13,r:.15,dano:(1.6+gr()*2)*(1+.15*has('centelha')),vida:1.6,c:'#ffb0a0',emp:1.5});toca('s')}continue}
  i++;const al=e&&dist(e,G.p)<8?e:null,k=G.t*1.6+i*2.1,X=al?al.x:G.p.x+Math.cos(k)*1.2,Y=al?al.y:G.p.y+Math.sin(k)*.8,d=Math.hypot(X-a.x,Y-a.y);if(d>(al?al.r+.3:.1)){a.vx+=((X-a.x)/d*6.2-a.vx)*Math.min(1,dt*6);a.vy+=((Y-a.y)/d*6.2-a.vy)*Math.min(1,dt*6);a.x+=a.vx*dt;a.y+=a.vy*dt}
  if(al&&d<al.r+.7&&a.cd<=0){a.cd=.95;ferirInimigo(al,(1.4+gr()*1.5)*(1+.15*has('centelha')),angDe(a,al),'carta',{emp:1})}}
 if(G.shards>=1&&(G.lt=(G.lt||0)-dt)<0){const e=porPerto()[0];if(e&&dist(e,G.p)<8){G.lt=.5;G.shards--;const a=angDe(G.p,e)+rnd(-.6,.6);G.balas.push({heroi:1,x:G.p.x,y:G.p.y-.3,vx:Math.cos(a)*12,vy:Math.sin(a)*12,r:.14,dano:1.6+gr()*2,vida:1.4,c:'#ff7a2e',teleguia:e,emp:1})}}}
function itens(dt){const p=G.p;
 for(const i of G.itens){i.t+=dt;if(i.t<.45){if(!soli(i.x+i.vx*dt,i.y))i.x+=i.vx*dt;if(!soli(i.x,i.y+i.vy*dt))i.y+=i.vy*dt;i.vz-=14*dt;i.z=Math.max(0,i.z+i.vz*dt);i.vx*=.96;i.vy*=.96}
  else{const d=Math.hypot(p.x-i.x,p.y-i.y),R0=i.k==='ouro'||G.limpa?99:i.k==='eq'?2.4:3;if(i.k==='eq'&&meta.bag.length>=BAG&&d>=.7)continue;if(d<R0){const v=Math.min(18,(i.k==='ouro'?4:2)+i.t*9)*dt/(d||1);i.x+=(p.x-i.x)*Math.min(1,v);i.y+=(p.y-i.y)*Math.min(1,v)}
   if(d<.5){if(i.k==='eq'){pegaItem(i);continue}i.fim=1;if(i.k==='ouro')toca('ouro');if(i.k==='mis'){toca('item');conta('coleta')}if(i.k==='vida'){if(G.hp<G.max)curar(1+(rl('coracao')?1:0));else{G.tok=Math.min(3,G.tok+1);toca('item');texto(p.x,p.y-1,'guardada','#7dffb0',.8)}}if(i.k==='calor'){calor(3);toca('item');texto(p.x,p.y-1,'+mana','#b592ff',.8)}if(i.k==='furia'){G.rage=8;toca('viva');texto(p.x,p.y-1.1,'FÚRIA','#ff5f3a',1.2)}}}}
 G.itens=G.itens.filter(i=>!i.fim)}
/* o chão e as tecnologias de cada fase */
function terreno(dt){
 const p=G.p,ts=[p,...G.foes.filter(e=>!e.voa&&!(e.ar>0))];
 for(const o of ts){const m=tile(o.x,o.y),her=o===p;
  if(m==='L'||m==='R')anda(o,(m==='R'?1:-1)*2.1*dt,0);if(m==='U'||m==='D')anda(o,0,(m==='D'?1:-1)*2.3*dt);
  if(m==='~'){o.lavaT=(o.lavaT||0)+dt;if(her){if(o.lavaT>.35&&o.est!=='esq'){o.lavaT=0;atingir({dano:harm(.7),cor:'rubro',cenario:1})}}else if(o.lavaT>.6){o.lavaT=0;ferirInimigo(o,2*Math.sqrt(hm()),undefined,'fogo',{dot:1})}}else o.lavaT=0;
  if(m==='^'&&G.t%3.2>2.2&&!(o.espT>G.t)){o.espT=G.t+1;if(her)atingir({dano:harm(.7),cor:'rubro',cenario:1});else ferirInimigo(o,2*Math.sqrt(hm()),undefined,'cenario')}
  if(her){const X=p.x|0,Y=p.y|0;if(m==='h'){G.map[Y][X]='.';curar(1);faiscas(p.x,p.y,16,['#ff8ae0','#fff'],5)}if(m==='k'){G.map[Y][X]='.';calor(3);toca('item');faiscas(p.x,p.y,16,['#ff8a1f','#fff'],5)}if(m==='q'){G.map[Y][X]='.';G.pausaMundo=3.5;toca('sombra');onda(p.x,p.y,9,'#b9a0ff',.7)}
   if(m==='p'){if(!p.portal){for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(G.map[y][x]==='p'&&(x!==X||y!==Y)){onda(p.x,p.y,1.4,'#c07bff');p.x=x+.5;p.y=y+.5;p.portal=1;p.inv=Math.max(p.inv,.3);onda(p.x,p.y,1.4,'#c07bff');toca('sombra');y=H;break}}}else p.portal=0}}
 for(const z of G.poças){z.t-=dt;z.tick-=dt;if(z.k==='veneno'&&z.tick<=0&&!soG()){z.tick=.6;for(const e of vivos())if(dist(e,z)<z.r+e.r*.5)envenena(e,4)}if(z.k==='areia'){if(dist(p,z)<z.r)p.lentoT=.15}if(z.k==='fogo'&&z.tick<=0&&dist(p,z)<z.r){z.tick=.6;atingir({dano:harm(.7),cor:'rubro',cenario:1})}}G.poças=G.poças.filter(z=>z.t>0);
 if((G.histT=(G.histT||0)-dt)<0){G.histT=1;G.hist.push(G.hp);if(G.hist.length>8)G.hist.shift()}
 if(rl('bobina')&&(G.bobT=(G.bobT||4)-dt)<0){G.bobT=4;calor(1)}
 if(!G.foes.length||G.limpa||G.espera)return;
 if(has('regen')&&(G.regT=(G.regT||[20,14,9][has('regen')-1])-dt)<0){G.regT=[20,14,9][has('regen')-1];curar(1)}
 if(aff('raio')&&(G.afR=(G.afR||5)-dt)<0){G.afR=5;raio(pick(vivos()),4+gr()*3)}if(aff('gelo')&&(G.afG=(G.afG||7)-dt)<0){G.afG=7;const e=porPerto()[0];if(e)congela(e,1.3)}
 const T=(k,n)=>{G['t_'+k]=(G['t_'+k]||n)-dt;if(G['t_'+k]<0){G['t_'+k]=n;return true}};
 if(soG()){const v=G.vento;if(v){v.t+=dt;if(v.t>1.7)G.vento=null;else if(v.t>0)anda(p,v.d[0]*2.9*dt,v.d[1]*2.9*dt)}return}
 if(tec('laser')&&T('laser',4.5)){const v=R(2);golpe({forma:'linha',x:v?p.x:0,y:v?0:p.y,ang:v?Math.PI/2:0,L:v?H:W,w:.55,tel:1.1,dur:.35,cor:'rubro',cenario:1,todos:4*Math.sqrt(hm()),solto:1})}
 if(tec('meteoro')&&T('meteoro',2.3))for(let i=0;i<2;i++)golpe({x:i?rnd(2,W-2):p.x+rnd(-1,1),y:i?rnd(2,H-2):p.y+rnd(-1,1),r:1.25,tel:1.15,cor:'rubro',cenario:1,todos:4*Math.sqrt(hm()),solto:1,exp:1,cai:1});
 if(tec('vento')){if(T('vento',7)){G.vento={d:pick(DIRS),t:-1};aviso('Rajada chegando!')}if(G.vento){const v=G.vento;v.t+=dt;if(v.t>1.7)G.vento=null;else if(v.t>0)for(const o of ts)anda(o,v.d[0]*2.9*dt,v.d[1]*2.9*dt)}}
}
