/* Coroa Partida: a mecânica própria de cada vilão. MEC[i] vale para a fase i+1.
   n nome, d como vencer (aviso na tela e tela Vilões), a ataque especial (gerador, como na ia.js), p roda a cada passo,
   d() muda o dano que ele leva, b barras na tela, z desenho no chão, k coisas que ele põe na sala (para o forno).
   G.mec guarda o estado da luta; G.mec.o são as coisas na sala: hp>0 dá para quebrar, tq pega encostando. */
const vilaoM=()=>G.foes.find(e=>boss(e)&&e.hp>0);
function armaMec(){G.mec={i:ph(),o:[],t:0,q:0,vz:0};MEC[ph()].i?.(G.mec)}
/* deixa o vilão aberto: é o prêmio de quem entendeu a mecânica */
function zonzo(e,t,txt){if(!e||e.hp<=0)return;cancela(e);e.some=0;e.imune=0;e.gira=0;e.stun=Math.max(e.stun,t);e.ab=t;toca('brk');para(.08);treme(.5);onda(e.x,e.y,3,'#ffd21f',.5);faiscas(e.x,e.y-.4,26,['#ffd21f','#fff',PH().c],9);texto(e.x,e.y-e.r*2-1.2,txt,'#ffd21f',1.25);poeLivre(e)}
function poeLivre(e){e.x=clamp(e.x,2,W-2);e.y=clamp(e.y,2,H-2);if(!soli(e.x-.5,e.y-.4)&&!soli(e.x+.5,e.y+.4))return;for(let r=.5;r<5;r+=.5)for(let i=0;i<12;i++){const x=e.x+Math.cos(i*.524)*r,y=e.y+Math.sin(i*.524)*r;if(x>2&&y>2&&x<W-2&&y<H-2&&!soli(x-.7,y-.6)&&!soli(x+.7,y+.5)){e.x=x;e.y=y;return}}}
const mo=(k,x,y,o={})=>{const q={k,x:clamp(x,1.5,W-1.5),y:clamp(y,1.8,H-1.6),r:.5,hp:0,v:99,t:0,c:PH().c,...o};G.mec.o.push(q);onda(q.x,q.y,.9,q.c,.35);return q};
const coisasDe=k=>G.mec?G.mec.o.filter(o=>o.k===k&&!o.fim):[];
/* lugar livre a certa distância de um ponto */
function vago(min=2.5,max=99,ref=G.p,sep=2){let m=null;for(let n=0;n<120;n++){const x=rnd(2,W-2),y=rnd(2.3,H-2.2),d=dist(ref,{x,y});if(soli(x-.5,y-.4)||soli(x+.5,y+.4)||'~^g'.includes(tile(x,y)))continue;m=m||[x,y];if(d>=min&&d<=max&&!(G.mec||G.mar).o.some(o=>dist(o,{x,y})<sep))return[x,y]}return m||[W/2,H/2]}
function quebraO(o){if(o.fim)return;if(o.rc){o.dorme=o.rc;o.hp=o.h0||1}else o.fim=1;faiscas(o.x,o.y-.3,22,['#fff',o.c],7);onda(o.x,o.y,1.4,o.c,.35);toca(o.tq?'item':'brk');o.q&&o.q(o)}
function bateMec(x,y,r,ang,arc){const m=G.mec||G.mar;if(!m)return;for(const o of[...m.o])if(o.hp>0&&!o.fim&&!(o.dorme>0)&&!(o.inv>0)&&Math.hypot(o.x-x,o.y-y)<r+o.r&&!(arc<6.3&&Math.hypot(o.x-x,o.y-y)>.5&&Math.abs(difAng(Math.atan2(o.y-y,o.x-x),ang))>arc/2+.35))bateO(o)}
const bateO=o=>{o.h0=o.h0||o.hp;o.hp--;o.inv=.16;o.fl=.12;toca('metal');faiscas(o.x,o.y-.3,8,['#fff',o.c],5);if(o.hp<=0)quebraO(o)};
/* golpe que pega a sala inteira, menos os lugares marcados: círculos {x,y,r}, faixas {x0,y0,x1,y1} ou polígonos {P} com salvo próprio */
const noAbrigo=(s,p)=>s.r?dist(s,p)<s.r:s.P?false:p.x>s.x0&&p.x<s.x1&&p.y>s.y0&&p.y<s.y1;
/* quanto falta andar até o abrigo mais perto: se não dá tempo, o golpe espera (e quem o lança também) */
const faltaA=marca=>marca.reduce((m,s)=>s.P?0:Math.min(m,s.r?dist(s,G.p)-s.r*.6:Math.hypot(Math.max(0,s.x0+.5-G.p.x,G.p.x-s.x1+.5),Math.max(0,s.y0+.5-G.p.y,G.p.y-s.y1+.5))),99);
const sala=(e,marca,tel,o={})=>{const a=Math.max(0,faltaA(marca)/4.4+.55-tel);e.atraso=(e.atraso||0)+a;return av(e,{forma:'sala',x:W/2,y:H/2,marca,salvo:p=>marca.some(s=>noAbrigo(s,p)),tel,dur:.16,cor:'rubro',eco:'area',mudo:1,solto:1,bate:()=>{treme(.4);toca('n');clarao=Math.max(clarao,.08)},...o,tel:tel+a})};
const recebe=(m=.7)=>atingir({dano:harm(m)*CHD(),cor:'rubro',cenario:1});
const cristalBala=(x,y,a,v,o={})=>bala({src:vilaoM(),x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,...o});
const devolve=(o,m=1.6)=>{const e=vilaoM();if(!e)return;const a=angDe(o,e);G.balas.push({heroi:1,x:o.x,y:o.y,vx:Math.cos(a)*14,vy:Math.sin(a)*14,r:.3,dano:danoArma()*m,vida:2,c:'#ffe27a',poder:1,teleguia:e,emp:4})};
const PERG=[['Quantos meses durava o inverno?',['Três','Seis','Doze']],['Quem mandou acabar com o inverno?',['O rei','A Rainha','A lua']],['O que rachou no dia do decreto?',['O sino','A ponte','O mar']],['Quantas cartas o almirante escreveu?',['Três','Uma','Dez']],['O que some quando alguém diz o nome dele?',['O silêncio','O rei','O frio']],['O que anda o dia todo e não tem pés?',['O tempo','A porta','A mesa']],['O que fica maior quanto mais se tira dele?',['O buraco','O pão','O trono']],['Quem ficou do lado de fora na noite do cerco?',['O povo da neve','A guarda','O barão']]];
const barraQ=(l,q,c)=>[{l,q:clamp(q,0,1),c}];
const MEC=[
/* ----- Castelo ----- */
{n:'Gancho',d:'Ele lança uma corrente dourada. Apare para prender o gancho e deixar Granizo aberto. Se pegar, saia de perto na hora.',
 *a(e,f,m){for(let q=0;q<1+(f>0);q++){let pegou=0;encara(e);av(e,{forma:'linha',segue:1,vira:1,ang:mira(e),L:11,w:.75,tel:.85,dur:.14,eco:'investida',pega:()=>{pegou=1;m.px={t:.32,a:e};m.fio=.5},apara:()=>zonzo(e,2.2,'GANCHO PRESO')});yield 1.05;if(pegou){yield .2;av(e,{x:e.x,y:e.y,r:2.5,tel:.85,cor:'rubro',exp:1,m:1.2});yield 1}}yield .3}},
{n:'Confisco',d:'Os selos dourados tomam a sua mana e guardam numa saca. Quebre a saca para receber tudo de volta, com juros.',k:['saca'],
 *a(e,f,m){for(let q=0;q<3+f;q++){av(e,{x:G.p.x,y:G.p.y,r:1.5,tel:.85,persegue:3,solto:1,pega:()=>{const n=Math.min(G.en,enMax()*.25),[x,y]=vago(2.5,7);G.en-=n;texto(G.p.x,G.p.y-1.5,'-'+Nu(n)+' mana','#b592ff',1.1);mo('saca',x,y,{hp:1,v:14,q:()=>{ganhaBrasa(n*1.5+20);texto(x,y-.8,'MANA DE VOLTA','#b592ff',1.1);devolve({x,y},2)}})}});yield .55}yield .7}},
{n:'Garrafas de segredos',d:'As garrafas estouram em cacos depois de alguns segundos. Quebre antes, e os cacos voam nele.',k:['garrafa'],
 *a(e,f){encara(e);for(let q=0;q<3+f;q++){const[x,y]=vago(2,8);mo('garrafa',x,y,{hp:1,v:4.6,q:o=>devolve(o,2),f:o=>{for(let i=0;i<9;i++)cristalBala(o.x,o.y,i*TAU/9,5.5);faiscas(o.x,o.y,20,['#fff','#7fd0c0'],7);toca('brk')}});toca('dash');yield .22}yield .4;leque(e,4+f,.9,7);yield .5}},
{n:'Calor da fornalha',d:'A sala esquenta sem parar. Pise no gelo para esfriar antes que a barra encha.',b:m=>barraQ('Calor',m.q,'#ff7a2a'),
 ch:s=>{for(const[x,y]of[[4,4],[W-7,4],[4,H-5],[W-7,H-5]])for(let a=0;a<3;a++)for(let b=0;b<2;b++)s('i',[[x+a,y+b]])},
 p(m,e,dt){const g=tile(G.p.x,G.p.y)==='i';m.q=clamp(m.q+dt*(g?-.55:.05+.02*e.fase),0,1);if(g&&m.q>.05&&(m.vz-=dt)<0){m.vz=.12;faiscas(G.p.x,G.p.y,3,['#dff6ff','#9df4ff'],3)}if(m.q>=1){recebe();m.q=.55;texto(G.p.x,G.p.y-1.5,'QUENTE DEMAIS','#ff7a2a',1.2)}},
 *a(e,f,m){for(let q=0;q<1+f;q++){const a=encara(e);av(e,{forma:'arco',segue:1,ang:a,ab:1.5,r:5.2,tel:.8,m:.9,pega:()=>{m.q=Math.min(1,m.q+.2)}});yield .85;for(const d of[2,3.4,4.8])G.poças.push({k:'fogo',x:clamp(e.x+Math.cos(a)*d,1.5,W-1.5),y:clamp(e.y+Math.sin(a)*d,1.5,H-1.5),r:.75,t:4,tick:.4,c:'#ff7a2a'});yield .45}}},
{n:'Três badaladas',d:'Os anéis vermelhos têm uma abertura: passe por ela. O último é dourado e pode ser aparado.',
 *a(e,f){const n=3+(f>1);let v=mira(e);for(let q=0;q<n;q++){const u=q===n-1;v+=pick([-1,1])*rnd(.6,1.1);av(e,{forma:'anel',tel:q?.25:.8,v:5.6+f*.5,R:15,dur:3,cor:u?'ouro':'rubro',vao:u?0:v||.01,eco:'area',apara:u?()=>zonzo(e,1.6,'FORA DO TOM'):null});toca('boss');texto(e.x,e.y-e.r*2-1,['Uma','Duas','Três','Quatro'][q],'#d8f0ff',1.1);yield q?1:1.45}yield .4}},
/* ----- Palácio dos Espelhos ----- */
{n:'Quatro molduras',d:'Ela se esconde num dos quadros. O verdadeiro é iluminado pela esquerda. Bata nele: se errar, todos atiram.',k:['quadro'],
 *a(e,f,m){e.some=1;e.imune=9;faiscas(e.x,e.y,30,['#fff','#c8b8ff'],8);toca('sombra');const c=R(4),L=[];for(let i=0;i<4;i++){const[x,y]=vago(2.4,9,G.p,3);const o=mo('quadro',x,y,{hp:1,v:7,r:.7,real:i===c,q:o=>{if(o.real){e.x=o.x;e.y=o.y+.6;L.forEach(z=>z.fim=1);zonzo(e,2.6,'RETRATO CERTO')}else{texto(o.x,o.y-1,'FALSO','#ff5f7a',1.1);for(const z of L)if(!z.fim)for(const k of[-.18,0,.18])cristalBala(z.x,z.y,angDe(z,G.p)+k,6.5)}}});L.push(o)}
  for(let t=0;t<6;t+=.9){yield .9;const v=L.filter(o=>!o.fim);if(!v.some(o=>o.real))break;const o=pick(v);cristalBala(o.x,o.y,angDe(o,G.p),6)}
  const o=L[c];e.x=o.x;e.y=o.y+.6;L.forEach(z=>z.fim=1);e.some=0;e.imune=0;poeLivre(e);yield .4}},
{n:'Porta trancada',d:'Trancado, ele quase não sente os golpes. Pegue a chave no chão para destrancar.',k:['chave'],r:m=>m.tr>0?'Trancado':'',
 p(m,e,dt){m.tr=(m.tr||0)-dt},f:(m,e,d)=>m.tr>0?d*.3:d,
 *a(e,f,m){if(!coisasDe('chave').length){m.tr=12;const[x,y]=vago(6);mo('chave',x,y,{tq:1,v:12,c:'#e3bb6a',q:()=>{m.tr=0;zonzo(e,2.2,'DESTRANCADO')}});toca('metal');texto(e.x,e.y-e.r*2-1,'TRANCADO','#cbbdff',1.2)}yield .4;for(let q=0;q<2+f;q++){leque(e,3+f,.7,7);yield .5}yield*corte(e,{tel:.5,r:2.2})}},
{n:'Bolha de vidro',d:'A bolha cresce atrás de você. Fure cedo: ela estoura em cima de quem estiver perto, inclusive dele.',k:[],
 *a(e,f,m){for(let q=0;q<1+(f>0);q++){const a=encara(e)+q*.8;const o=mo('bolha',e.x+Math.cos(a)*1.4,e.y+Math.sin(a)*1.4,{hp:3,v:5,c:'#ffb36b',mv:(o,dt)=>{o.r=.5+o.t*.3;if(o.v-o.t>1){const b=angDe(o,G.p);o.x+=Math.cos(b)*1.5*dt;o.y+=Math.sin(b)*1.5*dt}else if(!o.g)o.g=golpe({src:e,x:o.x,y:o.y,r:3.1,tel:.98,cor:'rubro',exp:1,solto:1,m:1.2})},q:o=>{if(o.g)o.g.t=99;explode(o.x,o.y,1.6+o.r,danoArma()*2.2,'#ffb36b',{heroi:1});if(dist(o,e)<2.6+o.r)zonzo(e,1.5,'CACOS DE VOLTA')}});yield .7}yield .4;leque(e,4,.8,7);yield .6}},
{n:'Fios de marionete',d:'Três carretéis puxam você. Corte os fios antes do fim, ou eles fecham todos juntos.',k:['carretel'],
 *a(e,f,m){for(let i=0;i<3;i++){const[x,y]=vago(2.6,5.5);mo('carretel',x,y,{hp:1,v:6,mv:(o,dt)=>{if(G.p.est!=='esq'&&dist(o,G.p)>1){const a=angDe(G.p,o);anda(G.p,Math.cos(a)*1.1*dt,Math.sin(a)*1.1*dt)}},f:o=>golpe({src:e,x:G.p.x,y:G.p.y,r:1.5,tel:.7,solto:1,exp:1}),q:()=>{if(!coisasDe('carretel').length)zonzo(e,1.9,'FIOS CORTADOS')}})}toca('s');for(let q=0;q<4+f;q++){yield .75;leque(e,2+(q%2),.4,7.5)}yield .4}},
{n:'O seu próprio golpe',d:'Ele copia a última coisa que feriu ele: arma, poder ou contra-ataque. Varie para saber o que vem.',r:m=>m.u?'Vai copiar: '+({arma:'a sua arma',tiro:'os seus tiros',poder:'o seu poder',riposta:'o seu contra-ataque'})[m.u]:'',
 f:(m,e,d,src)=>{if(src==='arma')m.u=ARMAS[G.w][0].t!==undefined?'tiro':'arma';else if(src==='riposta')m.u='riposta';else if(['poder','carta','fogo','gelo','raio','veneno'].includes(src)&&d>2)m.u='poder';return d},
 *a(e,f,m){texto(e.x,e.y-1.4,'ESSE É MEU','#7fd0ff',1.1);efeito({k:'fantI',e:{...e},d:.5});yield .3;if(m.u==='poder'){for(let q=0;q<2+f;q++){const a=mira(e);for(const k of[-.6,0,.6])av(e,{forma:'linha',ang:a+k,L:20,w:.9,tel:.65,dur:.25,eco:'feixe'});yield .8}}else if(m.u==='tiro')for(let q=0;q<4+f;q++){leque(e,3,.4,10);toca('s');yield .28}else if(m.u==='riposta'){e.guarda=1.2;toca('guarda');yield 1.2;e.guarda=0;yield*bote(e,{tel:.4,L:6,v:18})}else for(const t of[.42,.28,.28,.55])yield*corte(e,{tel:t,r:1.8,v:9,fim:.02})}},
/* ----- Mata Faminta ----- */
{n:'Por baixo da terra',d:'Ele cava atrás de você. Quando a terra tremer em vermelho, esquive: se errar o bote, ele fica tonto.',
 *a(e,f,m){for(let q=0;q<1+(f>1);q++){e.some=1;e.imune=4;toca('madeira');faiscas(e.x,e.y,26,['#6a5a3a','#3a2a1a'],7);let n=0;e.mov=dt=>{const a=mira(e);if(dist(e,G.p)>.3)anda(e,Math.cos(a)*(5+f)*dt,Math.sin(a)*(5+f)*dt,1);if((n-=dt)<0){n=.13;mancha(e.x,e.y,'racha');faiscas(e.x,e.y,4,['#6a5a3a','#8a7a4a'],3)}};yield 1.7;e.mov=null;let pegou=0;av(e,{x:e.x,y:e.y,r:2.1,tel:.62,cor:'rubro',exp:1,m:1.2,pega:()=>{pegou=1}});yield .66;e.some=0;e.imune=0;poeLivre(e);if(!pegou){zonzo(e,1.7,'ERROU O BOTE');return}yield .5}}},
{n:'Semear soldados',d:'As sementes viram soldados em poucos segundos. Quebre antes de brotarem.',k:['semente'],
 *a(e,f){encara(e);for(let q=0;q<3+f;q++){const[x,y]=vago(2,8);mo('semente',x,y,{hp:1,v:4.8,r:.4,c:'#a6d05a',q:o=>calor(.8),f:o=>{if(G.foes.length<6){const n=nascer(pick(PH().pool),o.x,o.y,.4);n.max=n.hp*=.5;n.kid=1}}});toca('dash');yield .2}yield .3;yield*bote(e,{tel:.6,L:7,v:15})}},
{n:'Covas abertas',d:'As covas prendem quem pisa. Atraia o Coveiro para cima de uma e ele cai nela.',
 p(m){m.cd=Math.max(0,(m.cd||0)-1/120)},
 *a(e,f,m){const L=[[G.p.x,G.p.y],vago(2,5),vago(3,7)];if(f>1)L.push(vago(3,8));for(const[x,y]of L){av(e,{x,y,r:1.05,tel:1,cor:'rubro',solto:1});mo('cova',x,y,{v:9,r:.9,mv:o=>{if(o.t<1.1)return;const p=G.p;if(dist(p,o)<.75&&p.est!=='esq'){p.lentoT=.2;if(!(o.g>o.t)){o.g=o.t+1.3;recebe(.6)}}if(!e.some&&!(e.stun>0)&&dist(e,o)<1.05&&m.cd<=0){o.fim=1;m.cd=7;zonzo(e,2.4,'CAIU NA COVA')}}})}yield 1.3;leque(e,3+f,.6,7);yield .4}},
{n:'Favos fechados',d:'A colmeia inteira vira ferrão, menos os favos de cera dourada. Corra para um deles.',
 *a(e,f){for(let q=0;q<1+(f>0);q++){const L=[];for(let i=0;i<(f>1?1:2);i++){const[x,y]=vago(1.5,5.5+i*2,G.p,3);L.push({x,y,r:1.35,hex:1})}sala(e,L,2);toca('boss');yield 2.3}roda(e,8+f*2,5);yield .5}},
{n:'Raízes que alimentam',d:'Três raízes curam a Matriarca. Corte as três para deixar ela com fome e sem defesa.',k:['raiz'],
 *a(e,f){if(!coisasDe('raiz').length)for(let i=0;i<3;i++){const[x,y]=vago(2.5,10,G.p,3.5);mo('raiz',x,y,{hp:2,v:16,c:'#d8ff5a',mv:(o,dt)=>{if(e.hp>0&&!(e.stun>0))e.hp=Math.min(e.max,e.hp+e.max*.004*dt)},q:()=>{if(!coisasDe('raiz').length)zonzo(e,3,'COM FOME')}})}yield .5;yield*PAD.raizes(e,f)}},
/* ----- Fundição ----- */
{n:'Linha de montagem',d:'Os pistões batem a sala inteira, menos uma faixa. A faixa livre anda um passo por vez: acompanhe.',
 *a(e,f){const n=7,T=(W-2)/n;let g=clamp(Math.floor((G.p.x-1)/T)+pick([-1,1]),0,n-1);const s=g>3?-1:1;for(let q=0;q<4+f;q++){sala(e,[{x0:1+g*T,x1:1+(g+1)*T,y0:0,y1:H}],q?.95:1.5);yield q?1:1.55;g+=s;if(g<0||g>=n)break}yield .4}},
{n:'Rastro de escória',d:'Ele deixa metal quente por onde anda. Quando correr em linha, fique perto de uma parede: a batida esfria e abre a crosta.',
 p(m,e,dt){if((m.vz-=dt)<0&&Math.hypot(e.vx,e.vy)>.5){m.vz=.45;G.poças.push({k:'fogo',x:e.x,y:e.y+.2,r:.6,t:3.2,tick:.5,c:'#ff7a2a'})}},
 *a(e,f){for(let q=0;q<1+(f>1);q++){yield*bote(e,{tel:.85,L:17,v:16+f,cor:'rubro',m:1.2,fim:.05});if(e.bateu){zonzo(e,2.4,'ESFRIOU');return}yield .4}}},
{n:'Polos trocados',d:'Olhe o sinal em cima de você. Quando a sala carregar, fique no lado de sinal igual ao seu.',
 *a(e,f,m){for(let q=0;q<2+(f>0);q++){const eu=pick([1,-1]),lado=pick([1,-1]);m.pl={eu,lado,t:2};sala(e,[lado===eu?{x0:0,x1:W/2,y0:0,y1:H}:{x0:W/2,x1:W,y0:0,y1:H}],q?1.5:1.9,{surdo:1});toca('z');yield q?1.75:2.15}m.pl=null;leque(e,4+f,.8,8);yield .5},
 z(m){const o=m.pl;if(!o)return;for(const s of[1,-1])rotuloM(s>0?W*.25:W*.75,H/2,s*o.lado>0?'+':'−',s*o.lado>0?'#ff7a6a':'#6ab8ff',2.6,.65);rotuloM(G.p.x,G.p.y-1.7,o.eu>0?'+':'−',o.eu>0?'#ff7a6a':'#6ab8ff',1.1,1)}},
{n:'Vestir sucata',d:'Ele anda até a sucata para virar couraça e se curar. Quebre os montes antes dele chegar.',k:['sucata'],
 *a(e,f){for(let i=0;i<3;i++){const[x,y]=vago(2,9,G.p,3);mo('sucata',x,y,{hp:1,v:14,c:'#c98a4a',q:()=>{G.gold+=15+ph();postura(e,24)}})}yield .5;for(let n=0;n<3;n++){const L=coisasDe('sucata').sort((a,b)=>dist(a,e)-dist(b,e)),o=L[0];if(!o){zonzo(e,1.8,'SEM PEÇAS');return}let ch=0;e.mov=dt=>{const a=angDe(e,o);anda(e,Math.cos(a)*(3.6+f*.5)*dt,Math.sin(a)*(3.6+f*.5)*dt,1);if(dist(e,o)<.7)ch=1};for(let t=0;t<3&&!ch&&!o.fim;t+=.06)yield .06;e.mov=null;if(ch&&!o.fim){o.fim=1;e.cs=Math.min(4,e.cs+2);e.hp=Math.min(e.max,e.hp+e.max*.015);toca('metal');texto(e.x,e.y-e.r*2-1,'VESTIU','#c98a4a',1.2);yield .4}}poeLivre(e);yield .3}},
{n:'As placas',d:'As paredes fecham dos dois lados. Fique no centro, apare o golpe dourado e a máquina trava.',
 *a(e,f){const n=5,T=(W/2-2.4)/n;for(let k=0;k<n;k++)for(const s of[0,1])av(e,{forma:'linha',x:s?W-(k+.5)*T:(k+.5)*T,y:0,ang:Math.PI/2,L:H,w:T*.98,tel:.8+k*.45,dur:.3,cor:'rubro',mudo:k%2,solto:1,m:1.2});yield 3;av(e,{forma:'linha',x:W/2,y:0,ang:Math.PI/2,L:H,w:4.8,tel:.65,dur:.16,m:1.2,eco:'area'});yield .85;zonzo(e,2.2,'TRAVOU')}},
/* ----- Cidade Afundada ----- */
{n:'Âncora',d:'Ele prende você a uma âncora. Quebre a âncora para se soltar.',k:['ancora'],
 *a(e,f){mo('ancora',G.p.x,G.p.y,{hp:3,v:8,c:'#8ab0c8',ps:1,mv:o=>{const p=G.p,d=dist(p,o);if(d>2.9){const a=angDe(o,p);p.x=o.x+Math.cos(a)*2.9;p.y=o.y+Math.sin(a)*2.9}},q:()=>zonzo(e,1.8,'SOLTOU')});toca('metal');treme(.3);yield .6;yield*duelo(e);if(f&&coisasDe('ancora').length)yield*PAD.cacada(e,0)}},
{n:'Tocas do recife',d:'A Moreia entra numa toca e sai por outra. A toca que brilha é a próxima: espere e apare.',k:['toca'],
 *a(e,f){const L=[];for(let i=0;i<5;i++){const[x,y]=vago(2.5,12,G.p,3);L.push(mo('toca',x,y,{v:15,c:'#7fffd0'}))}e.some=1;e.imune=12;yield .5;let u=null;for(let q=0;q<3+f;q++){const o=pick(L.filter(o=>o!==u));u=o;o.br=1;toca('aviso');yield .7;o.br=0;e.x=o.x;e.y=o.y;e.some=0;e.imune=0;let ab=0;const a=encara(e);av(e,{forma:'linha',ang:a,L:8,w:1.3,tel:.38,dur:.16,eco:'investida',apara:()=>{ab=1}});yield .4;e.mov=corre(e,a,20);yield .3;e.mov=null;if(ab){L.forEach(o=>o.fim=1);zonzo(e,2.3,'FORA DA TOCA');return}yield .15;if(q<2+f){e.some=1;e.imune=5}}e.some=0;e.imune=0;L.forEach(o=>o.fim=1);poeLivre(e);yield .6}},
{n:'Bordada',d:'Os canhões varrem a sala em fileiras. Uma fileira sempre falha: corra para ela.',
 *a(e,f){const n=5,T=(H-2)/n;let u=-1;for(let q=0;q<2+f;q++){let s;do s=R(n);while(s===u||Math.abs(1+(s+.5)*T-G.p.y)>6.5);u=s;sala(e,[{x0:0,x1:W,y0:1+s*T,y1:1+(s+1)*T}],q?1.35:1.7);yield q?1.55:1.95}leque(e,5,1,7);yield .4}},
{n:'Sem fôlego',d:'O ar acaba aos poucos. Encoste nas bolhas para respirar.',b:m=>barraQ('Fôlego',1-m.q,'#7fd8ff'),
 p(m,e,dt){m.q=clamp(m.q+dt*(.032+.01*e.fase),0,1);if((m.vz-=dt)<0){m.vz=3.6;const[x,y]=vago(2,9);mo('ar',x,y,{tq:1,v:8,r:.6,c:'#bfeeff',q:()=>{m.q=Math.max(0,m.q-.35)}})}if(m.q>=1&&!((m.s=(m.s||0)-dt)>0)){m.s=1.5;recebe(.6);texto(G.p.x,G.p.y-1.5,'SEM AR','#7fd8ff',1.2)}},
 *a(e,f,m){texto(e.x,e.y-e.r*2-1,'INSPIROU','#7fd8ff',1.2);toca('sombra');e.mov=dt=>{const p=G.p;if(p.est!=='esq'&&dist(p,e)>1.6){const a=angDe(p,e);anda(p,Math.cos(a)*2.7*dt,Math.sin(a)*2.7*dt)}m.q=Math.min(1,m.q+.07*dt)};yield 1.7;e.mov=null;for(let q=0;q<1+f;q++){av(e,{forma:'anel',tel:q?.3:.5,v:6.5,R:13,dur:2.6,eco:'area'});yield .75}yield .4}},
{n:'Maré cheia',d:'Uma onda atravessa a sala de lado a lado. Passe pela brecha.',
 *a(e,f){for(let q=0;q<1+(f>0)+(f>1);q++){const s=q%2?-1:1,c=clamp(G.p.y+pick([-3,3]),2.4,H-2.4),b=1.25,v=7.6+f*.7;for(const[y,L]of[[0,c-b],[c+b,H-c-b]])av(e,{forma:'linha',x:s>0?.6:W-.6,y,ang:Math.PI/2,L,w:1.3,tel:1.15,dur:(W-1)/v,vx:s*v,cor:'rubro',fixo:1,solto:1,m:1.2,c:'#3a9ad8',mudo:1});toca('boss');yield 2.5}yield .8}},
/* ----- Deserto do Tempo ----- */
{n:'Escrever o seu nome',d:'As letras explodem quando a frase termina. Pise nelas para apagar.',
 *a(e,f){const L=shuf([...'ARDAN']);for(let i=0;i<4+(f>0);i++){const[x,y]=vago(1.6,7,G.p,1.8);mo('letra',x,y,{tq:1,v:4.6,l:L[i],c:'#ffcf6a',f:o=>golpe({src:e,x:o.x,y:o.y,r:1.9,tel:.55,cor:'rubro',exp:1,solto:1}),q:()=>{if(!coisasDe('letra').length)zonzo(e,1.7,'APAGADO')}});yield .14}leque(e,3+f,.7,6.5);yield 1.6;leque(e,3+f,.7,6.5);yield .6}},
{n:'Sentença',d:'Ele lê a sentença. Tire a vida marcada na barra antes do tempo acabar, e ele abaixa a foice.',b:m=>m.se?[{l:'Dano para se livrar',q:m.se.n/m.se.al,c:'#ffd34d'},{l:'Tempo',q:m.se.t/7,c:'#ff5f7a'}]:[],
 p(m,e,dt){if(m.se){m.se.t-=dt;m.se.n=m.se.h0-e.hp}},
 *a(e,f,m){m.se={t:7,n:0,h0:e.hp,al:e.max*(.06+.015*f)};toca('boss');texto(e.x,e.y-e.r*2-1,'SENTENÇA','#ffd34d',1.4);for(let n=0;m.se&&m.se.t>0;n++){if(m.se.n>=m.se.al){m.se=null;zonzo(e,2.6,'ABSOLVIDO');return}yield .1;if(n%15===14)leque(e,2,.3,6)}m.se=null;for(let q=0;q<3;q++)yield*corte(e,{tel:q?.45:.7,r:3.4,ab:3.4,m:1.3,v:10,cor:'rubro',fim:.05});yield .5}},
{n:'Ponteiros',d:'Dois ponteiros giram a partir dele. Ande no mesmo sentido, sem parar.',
 *a(e,f){let t0=.5;e.mov=dt=>{const a=angDe(e,{x:W/2,y:H/2});if(dist(e,{x:W/2,y:H/2})>.2)anda(e,Math.cos(a)*9*dt,Math.sin(a)*9*dt,1)};yield t0;e.mov=null;const a=mira(e)+1.2,s=pick([-1,1]);for(const k of f>1?[0,2.094,4.189]:[0,Math.PI])av(e,{forma:'linha',ang:a+k,L:13,w:.6,tel:1,dur:4+f*.6,gr:s*(.85+f*.1),cor:'rubro',fixo:1,mudo:1});yield 2;for(let q=0;q<3;q++){roda(e,6,4.5);yield .9}yield .5}},
{n:'A pergunta',d:'Leia a pergunta e fique em cima da resposta certa quando o tempo acabar.',
 *a(e,f,m){const[t,L]=pick(PERG.filter(p=>p[0]!==m.ja)),o=shuf([0,1,2]),X=[W/2-6.5,W/2,W/2+6.5],y=VYM+.5,c=o.indexOf(0),tel=[5.5,4.8,4.2][f];m.ja=t;m.per={t,L:o.map((k,i)=>({x:X[i],y,l:L[k]})),d:tel*rt(e),t0:m.t};sala(e,[{x:X[c],y,r:1.6}],tel,{oculto:1,m:1.2,bate:()=>{treme(.4);toca('n');m.per=null;if(dist(G.p,{x:X[c],y})<1.6)zonzo(e,3,'RESPOSTA CERTA');else texto(G.p.x,G.p.y-1.6,'ERA: '+L[0].toUpperCase(),'#ff5f7a',1.2)}});yield tel+.3},
 z(m){const o=m.per;if(!o)return;for(const r of o.L){const X=r.x*C,Y=r.y*C,d=dist(G.p,r)<1.6;g.globalAlpha=d?.5:.26;g.fillStyle='#e3bb6a';g.beginPath();g.ellipse(X,Y,1.6*C,1.6*C,0,0,7);g.fill();g.globalAlpha=1;g.lineWidth=C*.07;g.strokeStyle=d?'#fff':'#e3bb6a';g.stroke();rotuloM(r.x,r.y,r.l,'#fff',.5,1)}}},
{n:'Três segundos atrás',d:'Ele bate onde você estava há três segundos. Não volte pelo mesmo caminho.',
 p(m,e,dt){m.h=m.h||[];if((m.vz-=dt)<0){m.vz=.1;m.h.push({x:G.p.x,y:G.p.y,a:G.p.ang});if(m.h.length>30)m.h.shift()}},
 *a(e,f,m){for(let q=0;q<9+f*3;q++){const h=q%4===3?G.p:m.h?.[0]||G.p;av(e,{x:h.x,y:h.y,r:1.3,tel:.62,cor:'rubro',exp:1,solto:1});yield .3}yield .5},
 z(m){const h=m.h&&m.h[0];if(!h||dist(h,G.p)<.8)return;g.globalAlpha=.55;g.lineWidth=C*.05;g.strokeStyle='#ffcf6a';g.setLineDash([C*.2,C*.14]);g.beginPath();g.arc(h.x*C,h.y*C,C*.55,0,7);g.stroke();g.setLineDash([]);el(h.x*C,(h.y-.45)*C,C*.13,C*.13,'#ffcf6a');rr((h.x-.13)*C,(h.y-.3)*C,C*.26,C*.42,C*.08,'#ffcf6a');g.globalAlpha=1}},
/* ----- Cidade que não dorme ----- */
{n:'Volume',d:'Cada golpe seu aumenta o volume dele. Se a barra encher, ele grita. Bata forte e espere baixar.',b:m=>barraQ('Volume',m.q,'#ff4ad8'),
 f:(m,e,d,src,o)=>{if(!o.dot)m.q=Math.min(1,m.q+.028);return d},
 p(m,e,dt){m.q=Math.max(0,m.q-.075*dt);if(m.q>=1&&!e.co&&!(e.stun>0)){m.q=.25;e.co=(function*(){texto(e.x,e.y-e.r*2-1,'GRITO','#ff4ad8',1.5);for(let i=0;i<3;i++){av(e,{forma:'anel',tel:i?.12:.7,v:8,R:15,dur:2.4,eco:'area',m:1.1});yield i?.42:1}yield .6})();e.esp=0}},
 *a(e,f,m){const n=2+Math.round(m.q*3);for(let q=0;q<n;q++){av(e,{forma:'anel',tel:q?.15:.6,v:5.5+m.q*3,R:14,dur:2.8,eco:'area'});yield q?.6-m.q*.15:1}yield .5}},
{n:'O último trem',d:'O trem passa pela faixa vermelha. Saia dela, e deixe o Maquinista na frente: o trem não freia nem para ele.',k:['vagao'],
 *a(e,f,m){for(let q=0;q<2+f;q++){const y=clamp(G.p.y,2.2,H-2.2),s=pick([-1,1]);av(e,{forma:'linha',x:0,y,ang:0,L:W,w:2.2,tel:q?1:1.25,dur:.5,cor:'rubro',solto:1,mudo:1,oc2:1,m:1.3,bate:()=>{m.tm={y,s,t:0};treme(.6);toca('boss');for(const q of vivos())if(Math.abs(q.y-y)<1.35){if(boss(q)){ferirInimigo(q,danoArma()*4,s>0?0:Math.PI,'cenario',{pesado:1});zonzo(q,1.9,'ATROPELADO')}else ferirInimigo(q,8*Math.sqrt(hm()),s>0?0:Math.PI,'cenario',{emp:12})}}});toca('aviso');yield q?1.25:1.5}yield .5},
 z(m){const o=m.tm;if(!o)return;const x0=o.s>0?-7+o.t*52:W+7-o.t*52;for(let i=0;i<4;i++){const x=x0-o.s*i*2.6;if(x>-3&&x<W+3)poeS(sprMec('vagao'),x,o.y+.7,{sx:o.s})}if(o.t>.9)m.tm=null},p(m,e,dt){if(m.tm)m.tm.t+=dt}},
{n:'Penhor',d:'O círculo dourado leva a sua força, e você passa a bater mais fraco. Quebre a ficha para pegar de volta.',k:['ficha'],r:m=>m.pn>0?'Sua força está penhorada':'',
 p(m,e,dt){m.pn=(m.pn||0)-dt},f:(m,e,d)=>m.pn>0?d*.6:d,
 *a(e,f,m){for(let q=0;q<2+f;q++){av(e,{x:G.p.x,y:G.p.y,r:1.45,tel:.8,persegue:3.4,solto:1,pega:()=>{if(m.pn>0)return;m.pn=15;const[x,y]=vago(3,8);texto(G.p.x,G.p.y-1.6,'FORÇA PENHORADA','#ff5f7a',1.2);mo('ficha',x,y,{hp:2,v:15,c:'#ffd34d',q:()=>{m.pn=0;zonzo(e,1.8,'RESGATADA')}})},apara:()=>postura(e,30)});yield .7}leque(e,5,1,7);yield .5}},
{n:'Virar pedra',d:'De pedra, ele quase não leva dano, mas racha. Golpe pesado conta três, contra-ataque conta quatro.',r:m=>m.pd>0?'Pedra: '+Math.ceil(m.pd)+' para rachar':'',
 f:(m,e,d,src,o)=>{if(!(m.pd>0))return d;if(o.dot)return d*.2;m.pd-=src==='riposta'?4:o.pesado||src==='poder'?3:1;e.tom='#b8b4ae';if(m.pd<=0){e.tom=null;setTimeout0(()=>zonzo(e,3,'RACHOU'))}return d*.25},
 p(m,e,dt){if(m.pd>0&&(m.pt-=dt)<0){m.pd=0;e.tom=null}},
 *a(e,f,m){if(!(m.pd>0)){m.pd=9+f*2;m.pt=11;e.tom='#b8b4ae';toca('brk');onda(e.x,e.y,2,'#d1cdc8',.5);texto(e.x,e.y-e.r*2-1,'PEDRA','#d1cdc8',1.3)}yield .5;yield*salto(e,G.p.x,G.p.y,{tel:.75,r:2.4,m:1.2});yield*salto(e,G.p.x,G.p.y,{tel:.65,r:2.4,m:1.2})}},
{n:'Terminais',d:'Bata nos terminais na ordem: um, dois, três. A ordem certa desliga as defesas. A errada recomeça.',k:['terminal'],r:m=>coisasDe('terminal').length?'Protegida. Próximo terminal: '+(m.tn||1):'',
 f:(m,e,d)=>coisasDe('terminal').length?d*.45:d,
 *a(e,f,m){const P=[];const arma=()=>{m.tn=1;P.forEach(([x,y],i)=>mo('terminal',x,y,{n:i+1,hp:1,v:16-(m.t-m.t1),inv:.4,c:'#4ad8ff',q:o=>{if(o.n===m.tn){m.tn++;texto(o.x,o.y-1.2,'OK','#7dffb0',1.2);if(m.tn>3)zonzo(e,3.2,'DESLIGADA')}else{m.o.forEach(z=>{if(z.k==='terminal')z.fim=1});texto(o.x,o.y-1.2,'ORDEM ERRADA','#ff5f7a',1.2);for(let i=0;i<10;i++)cristalBala(o.x,o.y,i*TAU/10,5);depois(.6,()=>{if(G.mec===m&&vilaoM())arma()})}}}))};if(!coisasDe('terminal').length){m.t1=m.t;for(let i=0;i<3;i++){let q;for(let n=0;n<30;n++){q=vago(2.4,11,G.p,3);if(!P.some(p=>Math.hypot(p[0]-q[0],p[1]-q[1])<3))break}P.push(q)}arma()}yield .7;yield*PAD.faixas(e,0);yield*PAD.mira(e,f)}},
/* ----- Céu ----- */
{n:'Cada coisa no lugar',d:'Ele marca onde você está e traz você de volta para lá. Prepare o contra-ataque para a chegada.',
 *a(e,f,m){for(let q=0;q<1+(f>0);q++){m.mk={x:G.p.x,y:G.p.y,t:2,T:2};toca('aviso');for(let i=0;i<3;i++){yield .65;leque(e,2+f,.5,6.5)}const k=m.mk,p=G.p;m.mk=null;if(p.est==='morto')return;efeito({k:'fant',x:p.x,y:p.y,f:[...p.f],d:.5,c:1});p.x=k.x;p.y=k.y;p.inv=Math.max(p.inv,.25);toca('sombra');onda(k.x,k.y,1.6,'#b8d0ff',.4);const a=rnd(0,TAU);e.x=k.x+Math.cos(a)*2.4;e.y=k.y+Math.sin(a)*2.4;poeLivre(e);yield*corte(e,{tel:.62,r:2.4,ab:2.4});yield*corte(e,{tel:.36,r:2.4,ab:2.4})}yield .3},
 p(m,e,dt){if(m.mk)m.mk.t-=dt},z(m){const k=m.mk;if(!k)return;const q=k.t/k.T;g.globalAlpha=.8;g.strokeStyle='#b8d0ff';g.lineWidth=C*.06;g.setLineDash([C*.18,C*.12]);g.beginPath();g.arc(k.x*C,k.y*C,C*(.5+q*.8),0,7);g.stroke();g.setLineDash([]);g.beginPath();g.moveTo(k.x*C,k.y*C);g.lineTo(G.p.x*C,G.p.y*C);g.globalAlpha=.3;g.stroke();g.globalAlpha=1}},
{n:'Luz forte',d:'Antes do clarão, três rochas caem. Esconda-se na sombra de uma delas.',k:['rocha'],
 *a(e,f){for(let q=0;q<1+(f>1);q++){const L=[],b=mira(e);for(let i=0;i<3;i++){const a=b+(i-1)*1.15+rnd(-.15,.15),d=rnd(2.6,3.6);L.push(mo('rocha',e.x+Math.cos(a)*d,e.y+Math.sin(a)*d,{v:3.3,r:.7}))}const X=e.x,Y=e.y,marca=L.map(o=>{const a=angDe({x:X,y:Y},o),d=dist({x:X,y:Y},o),w=.95,ab=Math.atan2(w,d),R=26,c=k=>[X+Math.cos(a+k*ab)*d,Y+Math.sin(a+k*ab)*d],z=k=>[X+Math.cos(a+k*ab)*R,Y+Math.sin(a+k*ab)*R];o.a=a;o.d=d;o.b=ab;return{P:[c(-1),z(-1),z(1),c(1)]}});sala(e,marca,2.3,{salvo:p=>L.some(o=>dist({x:X,y:Y},p)>o.d&&Math.abs(difAng(angDe({x:X,y:Y},p),o.a))<o.b),alvo:L.map(o=>({x:X+Math.cos(o.a)*(o.d+1.1),y:Y+Math.sin(o.a)*(o.d+1.1)})),bate:()=>{clarao=.3;treme(.5);toca('n');L.forEach(o=>o.fim=1)}});e.imune=0;yield 2.6}yield .5}},
{n:'Pega-pega',d:'Ela foge por alguns segundos. Acerte um golpe de arma na corrida e a Lebre tropeça.',r:m=>m.fg>0?'Pegue a Lebre':'',
 p(m,e,dt){m.fg=(m.fg||0)-dt},f:(m,e,d,src)=>{if(m.fg>0&&(src==='arma'||src==='riposta')){m.fg=0;setTimeout0(()=>zonzo(e,2.6,'PEGOU'))}return d},
 *a(e,f,m){m.fg=4.6;texto(e.x,e.y-e.r*2-1,'ME PEGA','#dfe8ff',1.3);while(m.fg>0){const[x,y]=vago(4.5,12);let ok=0;e.mov=dt=>{const a=angDe(e,{x,y});anda(e,Math.cos(a)*8.6*dt,Math.sin(a)*8.6*dt,1);e.f=[Math.cos(a),Math.sin(a)];if(dist(e,{x,y})<.4)ok=1};for(let t=0;t<1.6&&!ok;t+=.05)yield .05;e.mov=null;leque(e,2,.4,6);yield .42-f*.06}for(let q=0;q<3;q++)yield*bote(e,{tel:q?.36:.55,L:9,v:19,fim:.1});yield .4}},
{n:'Três cabeças',d:'Cada cabeça tem um ataque e termina com uma mordida dourada. Apare a mordida e aquela cabeça dorme. Com as três dormindo, ele cai.',
 r:m=>{const n=[0,1,2].filter(i=>!(m['h'+i]>0)).length;return`Cabeças acordadas: ${n} de 3`},b:m=>['Fiel','Ronco','Migalha'].map((l,i)=>({l:m['h'+i]>0?l+' dorme':l,q:m['h'+i]>0?1-m['h'+i]/16:1,c:m['h'+i]>0?'#5f6690':'#ff7a2a'})),
 i(m){m.h0=m.h1=m.h2=0},p(m,e,dt){for(const k of['h0','h1','h2'])if(m[k]>0&&(m[k]-=dt)<=0){m[k]=0;texto(e.x,e.y-e.r*2-1,['Fiel','Ronco','Migalha'][+k[1]]+' acordou','#ff9a5a',1);toca('boss')}},
 *a(e,f,m){for(const i of shuf([0,1,2])){if(m['h'+i]>0)continue;encara(e);
  if(i===0){/* Fiel: o fogo varre de um lado ao outro */const a=encara(e),s=pick([-1,1]);toca('boss');for(let q=-1;q<2;q++)av(e,{forma:'arco',ang:a+q*s*.72,ab:.8,r:7,tel:.8+(q+1)*.24,cor:'rubro',solto:1,m:.9,eco:'fogo',bate:()=>{for(const d of[2.4,4.2,6])G.poças.push({k:'fogo',x:clamp(e.x+Math.cos(a+q*s*.72)*d,1.5,W-1.5),y:clamp(e.y+Math.sin(a+q*s*.72)*d,1.5,H-1.5),r:.8,t:2.6,tick:.4,c:'#ff7a2a'});treme(.15)}});yield 1.45}
  if(i===1){/* Ronco: uivo em anel, com uma abertura */for(let q=0;q<1+(f>0);q++){av(e,{forma:'anel',tel:q?.12:.7,v:6.4+f*.5,R:14,dur:2.8,cor:'rubro',vao:mira(e)+pick([-1,1])*rnd(.5,1.1)||.01,eco:'area'});toca('boss');yield q?.9:1.2}}
  if(i===2)/* Migalha: bote comprido */yield*bote(e,{tel:.6,L:9,v:20,cor:'rubro',fim:.12});
  /* a mordida */e.mov=corre(e,mira(e),6.5);yield .22;e.mov=null;encara(e);av(e,{forma:'arco',segue:1,vira:1,ang:mira(e),ab:1.7,r:3.1,tel:.6-f*.05,m:1.25,eco:'corte',apara:()=>{m['h'+i]=16-f*2;texto(e.x,e.y-e.r*2-1.1,['FIEL','RONCO','MIGALHA'][i]+' DORMIU','#9fd0ff',1.15);if(m.h0>0&&m.h1>0&&m.h2>0){m.h0=m.h1=m.h2=5.5;zonzo(e,4,'AS TRÊS DORMIRAM')}}});yield .72;if(e.stun>0)return}yield .35}},
{n:'A estrela que caiu',d:'Penas: quebre antes que disparem. Queda: fuja da sombra e apare o anel dourado. Estrela: corra para os círculos claros.',k:['pena'],
 r:m=>m.v2?'Segunda vida':'',
 *a(e,f,m){m.tn=((m.tn??-1)+1)%(f>1?3:f+1);
  if(m.tn===0){/* penas cravadas no chão */const n=4+f,L=[];texto(e.x,e.y-e.r*2-1,'PENAS','#ffe9a0',1.2);toca('dash');let ok=0;for(let q=0;q<n;q++){const[x,y]=vago(2.4,8.5);L.push(mo('pena',x,y,{hp:1,v:4.4+q*.3,c:'#ffe08a',q:o=>{devolve(o,1.8);if(++ok===n)setTimeout0(()=>zonzo(e,3,'SEM PENAS'))},f:o=>av(e,{forma:'linha',x:o.x,y:o.y,ang:angDe(o,G.p),L:26,w:.85,tel:.6,dur:.2,cor:'rubro',solto:1,eco:'feixe'})}));yield .12}for(const s of f?['r','r','C']:['c','C'])yield*golpeA(e,s,f);yield .9;return}
  if(m.tn===1){/* a queda */for(let q=0;q<1+(f>1);q++){e.some=1;e.imune=9;faiscas(e.x,e.y,34,['#fff','#ffe08a','#c8302a'],10);onda(e.x,e.y,3,'#ffe08a',.35);toca('sombra');let n=0;e.mov=dt=>{const a=mira(e);if(dist(e,G.p)>.25)anda(e,Math.cos(a)*(5.4+f*.6)*dt,Math.sin(a)*(5.4+f*.6)*dt,1);if((n-=dt)<0){n=.1;faiscas(e.x,e.y,3,['#ffe08a','#ff5a2a'],2.4)}};yield q?1:1.5;e.mov=null;av(e,{x:e.x,y:e.y,r:2.7,tel:.68,cor:'rubro',exp:1,m:1.45,eco:'area'});yield .72;e.some=0;e.imune=0;poeLivre(e);treme(.8);mancha(e.x,e.y,'racha');let pre=0;av(e,{forma:'anel',tel:.34,v:7.4,R:11,dur:1.8,eco:'area',apara:()=>{pre=1;zonzo(e,2.3,'NO CHÃO')}});yield .85;if(pre)return}yield*golpeA(e,'C',f);return}
  /* estrela da manhã: só a sombra das asas protege */const L=[];for(let i=0;i<3;i++){const[x,y]=vago(1,9,G.p,3);L.push({x,y,r:1.75})}sala(e,L,2.3,{bate:()=>{clarao=.35;treme(.7);toca('n')}});toca('boss');texto(e.x,e.y-e.r*2-1,'ESTRELA DA MANHÃ','#fff0a8',1.4);yield 2.6;roda(e,14,5.6);yield .4;yield*golpeA(e,'d',f);yield*golpeA(e,'C',f)}}
];
const setTimeout0=f=>depois(.01,f);
/* passo da mecânica: roda junto do mundo */
function passoMec(dt){const m=G.mec;if(!m)return;const e=vilaoM(),p=G.p;if(!e||G.limpa){if(m.o.length)m.o=[];if(!e)m.per=m.pl=m.mk=m.se=null;return}
 if(e.nasce>0||p.est==='morto')return;m.t+=dt;if(m.fio>0)m.fio-=dt;if(!e.co&&e.some){e.some=0;e.imune=0;poeLivre(e)}if(!e.co)m.se=null;if(e.ab>0)e.ab-=dt;
 if(m.px){m.px.t-=dt;const d=dist(p,m.px.a),a=angDe(p,m.px.a);if(d>1.5)anda(p,Math.cos(a)*22*dt,Math.sin(a)*22*dt);if(m.px.t<=0||d<=1.5)m.px=null}
 MEC[m.i].p?.(m,e,dt);passoAlma(m,e,dt);
 for(const o of[...m.o]){if(o.fim)continue;o.t+=dt;if(o.inv>0)o.inv-=dt;if(o.fl>0)o.fl-=dt;o.mv?.(o,dt);if(o.fim)continue;
  if(o.tq&&o.t>.25&&dist(o,p)<.85){quebraO(o);continue}
  if(o.hp>0&&!(o.inv>0))for(const b of G.balas)if(b.heroi&&b.vida>0&&!(b.jm&&b.jm.has(o))&&Math.hypot(o.x-b.x,o.y-.3-b.y)<o.r+b.r+.15){(b.jm=b.jm||new Set()).add(o);bateO(o);if(!(b.fura-->0))b.vida=0;break}
  if(!o.fim&&o.t>o.v){o.fim=1;o.f&&o.f(o)}}
 m.o=m.o.filter(o=>!o.fim)}
/* dano que o vilão leva: a mecânica pode mudar */
function mecFere(e,d,src,o){const m=G.mec;if(!m||!boss(e))return d;const f=MEC[m.i].f;if(src==='arma')m.ng=(m.ng||0)+1;if(f)d=f(m,e,d,src,o);return e.ab>0&&e.stun>0?d*1.25:d}
/* a cada poucos ataques, o golpe que é só dele */
function vezMec(e){const m=G.mec;if(!m)return null;e.sg=(e.sg??1)-1;if(e.sg>=0)return null;e.sg=e.fase>1?1:2;e.last='';if((m.av=(m.av||0)+1)<3)aviso(MEC[m.i].d);return MEC[m.i].a(e,e.fase,m)}
/* ================= DESENHO ================= */
const rotuloM=(x,y,t,c,z=.6,a=1)=>{g.save();g.globalAlpha=a;g.font=`700 ${letra(z)}px Bahnschrift,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=letra(z)*.16;g.strokeStyle='#070609';g.strokeText(t,x*C,y*C);g.fillStyle=c;g.fillText(t,x*C,y*C);g.restore()};
/* volumes das coisas que os vilões põem na sala */
const OM={
 pena:m=>{const p=mt('#f6eeda','pelo'),d=mt('#d8b878','pelo');osso([0,0,0],[.1,0,.2],()=>{cap([0,-.05,0],[0,1.75,0],.026,.01,m.ou);lamin([0,1.02,0],.74,.21,.02,p,{p:.5});for(let i=0;i<5;i++)for(const k of[-1,1])lamin([k*.1,.62+i*.2,.012],.17,.045,.012,i%2?d:p,{p:.3,rot:[0,0,k*-.55]});crist([0,.2,0],.13,.07,LZ('#ffd24a'))})},
 saca:m=>{const p=mt('#7a6444','pano');eli([0,.36,0],[.38,.38,.34],p,{k:.05});cone([0,.74,0],.09,.12,.2,.02,p);anel([0,.68,0],.12,.03,m.ou);crist([0,.38,.33],.1,.08,LZ('#a878ff'))},
 garrafa:m=>{const v=mt('#2f6a5a','gelo',{r:.08});cone([0,.34,0],.32,.23,.22,.03,v);cone([0,.74,0],.12,.2,.08,.03,v);cone([0,.94,0],.12,.075,.075,.01,v);cone([0,1.08,0],.05,.07,.06,.01,m.me);cxa([0,.36,.22],[.13,.12,.02],.01,m.os);eli([0,.3,0],[.12,.16,.12],LZ('#7fe8c0'))},
 quadro:m=>{for(const[x,y,a,b]of[[0,1.72,.62,.08],[0,.34,.62,.08],[-.55,1.03,.08,.72],[.55,1.03,.08,.72]])cxa([x,y,0],[a,b,.07],.025,m.ou);cxa([0,1.03,-.02],[.5,.64,.03],.005,mt('#2a2440','pano'));cone([0,.95,.03],.3,.24,.12,.03,mt('#5a2a4a','pano'));eli([0,1.36,.05],[.13,.17,.07],mt('#c9a088','pele'));for(const k of[-1,1])cap([k*.4,.28,0],[k*.5,0,.12],.05,.04,m.me)},
 chave:m=>{osso([0,.75,0],[0,0,.5],()=>{anel([0,.3,0],.2,.055,m.ou,{rot:[1.57,0,0]});cap([0,.12,0],[0,-.5,0],.05,.05,m.ou);cxa([.13,-.42,0],[.1,.045,.035],.01,m.ou);cxa([.11,-.25,0],[.08,.045,.035],.01,m.ou)})},
 carretel:m=>{cone([0,.08,0],.08,.36,.36,.02,m.me);cone([0,.46,0],.32,.2,.2,.03,mt('#a02a3a','pano'));for(let i=0;i<6;i++)anel([0,.2+i*.1,0],.21,.03,mt('#c23a4a','pano'));cone([0,.84,0],.08,.36,.36,.02,m.me);cap([0,.88,0],[0,1.12,0],.04,.03,m.fe)},
 semente:m=>{eli([0,.3,0],[.26,.32,.26],mt('#5a4a24','madeira'));for(let i=0;i<5;i++){const a=i*1.257;lamin([Math.sin(a)*.12,.6,Math.cos(a)*.12],.26,.09,.012,mt('#7da03a','couro'),{rot:[.5*Math.cos(a),0,-.5*Math.sin(a)]})}eli([0,.34,.22],[.08,.12,.07],LZ('#d8ff5a'))},
 raiz:m=>{const c=mt('#4a3826','madeira');for(let i=0;i<5;i++){const a=i*1.257+.3;curva([[Math.sin(a)*.65,0,Math.cos(a)*.6],[Math.sin(a)*.4,.3,Math.cos(a)*.34],[Math.sin(a)*.12,.7,Math.cos(a)*.1],[Math.sin(a+2)*.22,1.25,Math.cos(a+2)*.16]],.14,.05,c)}eli([0,.75,0],[.2,.28,.2],LZ('#c8ff4a'));for(let i=0;i<4;i++)crist([Math.sin(i*1.6)*.3,1.15,Math.cos(i*1.6)*.2],.14,.04,c)},
 sucata:m=>{for(const[x,y,z,a]of[[-.25,.18,.1,.2],[.3,.2,-.05,.9],[0,.42,0,.5]])cxa([x,y,z],[.26,.12,.2],.02,m.fr,{rot:[a*.3,a,a*.4]});for(const[x,y,z,r]of[[-.1,.62,.1,.2],[.32,.44,.16,.16],[-.38,.38,.2,.14]]){anel([x,y,z],r,.05,m.fe,{rot:[1.2,.3,.2]});for(let i=0;i<8;i++)cxa([x+Math.sin(i*.785)*r*1.25,y+Math.cos(i*.785)*r*1.2,z+.02],[.035,.035,.04],.005,m.fe)}cap([-.45,.1,-.1],[.1,.95,-.12],.045,.035,m.ou)},
 ancora:m=>{osso([0,.1,0],[0,0,.18],()=>{cap([0,.15,0],[0,1.3,0],.075,.06,m.fe);anel([0,1.45,0],.15,.045,m.fe,{rot:[1.57,0,0]});cap([-.36,1.12,0],[.36,1.12,0],.055,.055,m.fr);curva([[-.62,.5,0],[-.5,.16,0],[0,.02,0],[.5,.16,0],[.62,.5,0]],.07,.07,m.fe);for(const k of[-1,1])crist([k*.62,.6,0],.18,.11,m.fe)})},
 toca:m=>{const c=mt('#6a4a52','pedra');for(let i=0;i<10;i++){const a=i*.628;eli([Math.sin(a)*.62,.12+.06*(i%3),Math.cos(a)*.5],[.22,.2+.05*(i%2),.2],i%3?c:mt('#a85a5a','pedra'),{k:.04})}eli([0,.1,0],[.46,.05,.38],m.br);for(let i=0;i<4;i++)cap([Math.sin(i*1.6+.4)*.75,.1,Math.cos(i*1.6+.4)*.55],[Math.sin(i*1.6+.4)*.88,.6,Math.cos(i*1.6+.4)*.6],.06,.03,mt('#c8705a','pedra'))},
 ficha:m=>{cone([0,.1,0],.1,.4,.34,.02,m.md);cap([0,.15,0],[0,.6,0],.05,.05,m.ou);cone([0,1,0],.08,.42,.42,.02,m.ou,{rot:[1.45,0,0]});crist([0,1,.12],.18,.13,LZ('#ff4a5a'))},
 rocha:m=>{for(const[x,y,z,a,b,c]of[[0,.55,0,.62,.62,.5],[-.35,.3,.15,.4,.34,.36],[.38,.32,.1,.36,.36,.34],[.05,1.05,-.05,.36,.34,.3]])cxa([x,y,z],[a*.8,b*.8,c*.8],.16,m.st,{rot:[.2*x,x*2+.4,.15]});crist([.2,1,.3],.2,.06,LZ('#8fd8ff'))},
 lumen:m=>{cone([0,.1,0],.1,.46,.38,.03,m.st);cone([0,.24,0],.05,.3,.26,.02,m.ou);osso([0,.24,0],0,()=>cristalV(1.15,1))},
 terminal:m=>{cone([0,.08,0],.08,.4,.36,.02,m.fe);cxa([0,.5,0],[.15,.4,.12],.03,m.fe);osso([0,1.05,.05],[-.35,0,0],()=>{cxa([0,0,0],[.42,.3,.07],.03,m.fe);cxa([0,0,.07],[.35,.23,.02],.01,LZ('#2aa8d8'))})},
 vagao:m=>{cxa([0,.95,0],[1.25,.6,.5],.08,mt('#3a2a5a','aco'));cxa([0,1.6,0],[1.2,.07,.44],.03,m.fe);for(let i=-1;i<2;i++)cxa([i*.75,1.08,.51],[.27,.22,.02],.02,LZ('#ffd98a'));cxa([0,.6,.52],[1.25,.05,.02],.01,LZ('#ff4ad8'));for(const x of[-.8,-.3,.3,.8])cone([x,.24,.42],.05,.22,.22,.02,m.fe,{rot:[1.57,0,0]});cxa([1.25,.55,0],[.12,.12,.12],.02,m.fr)}
};
const sprMec=K=>{const[k,c]=K.split('~');return temO()&&OM[k]?assaV(`Y${K}|${ph()}|${C}`,C/(k==='vagao'||c?88:74),()=>OM[k](MO(),c||PH().c),{yaw:k==='vagao'?0:.28}):assa(`Y${K}|${C}`,C/100,()=>{el(50,70,26,30,'#3a3560');pa('M50 30L70 62L50 88L30 62Z','#a878ff');pa('M50 38L60 62L50 78L42 62Z','#e0d0ff')})};
/* o que fica no chão, por baixo das figuras */
function mecChao(){const m=G.mec;if(!m)return;for(const o of m.o){const X=o.x*C,Y=o.y*C,q=o.t/o.v;
  if(o.k==='cova'){const a=clamp(o.t-.8,0,.3)/.3*clamp(o.v-o.t,0,1);g.globalAlpha=a;const w=o.r*C;rr(X-w,Y-w*.72,w*2,w*1.44,w*.22,'#4a3a2a');rr(X-w*.86,Y-w*.58,w*1.72,w*1.2,w*.16,lg(X,Y-w*.6,X,Y+w*.6,'#050308','#1c140e'));g.globalAlpha=a*.5;pa(`M${X-w} ${Y-w*.7}h${w*2}`,'#8a7458',C*.05);g.globalAlpha=1}
  else if(o.k==='letra'){g.globalAlpha=.9;el(X,Y,C*.62,C*.5,q>.7&&(tR*12|0)%2?'#e2281c55':'#ffcf6a2a');g.lineWidth=C*.04;g.strokeStyle=q>.7?'#ff6a4a':'#ffcf6a';g.stroke();g.globalAlpha=1;rotuloM(o.x,o.y,o.l,q>.7?'#ff9a7a':'#ffe3a0',.95,1)}
  else if(o.br){glow(X,Y,C*1.7,'#7fffd0',.9)}}
 MEC[m.i].z?.(m)}
const linhaM=(a,b,c,w,n=1)=>{for(let i=0;i<n;i++){g.beginPath();const s=(i-(n-1)/2)*C*.06;g.moveTo(a.x*C,(a.y-.4)*C+s);g.quadraticCurveTo((a.x+b.x)/2*C,((a.y+b.y)/2)*C+s,b.x*C,(b.y-.4)*C+s);g.lineWidth=C*w;g.strokeStyle=c;g.stroke()}};
/* coisas em pé: entram na ordem de profundidade */
function mecCoisas(L){const m=G.mec;if(!m)return;const e=vilaoM(),p=G.p;
 for(const o of m.o){if(o.k==='cova'||o.k==='letra')continue;L.push([o.y,()=>{const X=o.x*C,Y=o.y*C,s=Math.min(1,o.t/.22),fim=o.v-o.t<1.2&&o.v<50&&!o.tq&&(tR*10|0)%2,bo=o.tq?Math.sin(tR*4)*.08:0;
  if(o.k==='bolha'||o.k==='ar'){const r=o.r*C*s,k=o.k==='ar'?'#bfeeff':'#ffb36b',y=Y-r*.7+bo*C;sombra(o.x,o.y,o.r*.8,.4);g.globalAlpha=.32;el(X,y,r,r,k);g.globalAlpha=.95;g.lineWidth=C*.05;g.strokeStyle=fim?'#ff5a4a':k;g.beginPath();g.arc(X,y,r,0,7);g.stroke();g.lineWidth=C*.07;g.strokeStyle='#ffffff';g.beginPath();g.arc(X,y,r*.74,3.5,4.5);g.stroke();el(X+r*.35,y+r*.4,r*.1,r*.07,'#ffffffaa');g.globalAlpha=1;luz(o.x,o.y-.5,o.r*2,k,.6);return}
  if(o.k==='carretel'){linhaM(o,p,'#e0485a',.035);linhaM(o,p,'#ffb0b8',.012)}if(o.k==='ancora')linhaM(o,p,'#9aa8b8',.06,1);if(o.k==='raiz'&&e)linhaM(o,e,'#b8e04a',.05,2);
  if(o.k==='toca'){poeS(sprMec('toca'),o.x,o.y+.35,{sx:s,sy:s});if(o.br)luz(o.x,o.y,2.4,'#7fffd0',1);return}
  if(o.k==='rocha'){const y=o.t<.35?(1-o.t/.35)*-6:0;sombra(o.x,o.y,.8,.5);poeS(sprMec('rocha'),o.x,o.y+.3+y);return}
  sombra(o.x,o.y+.1,.5,.5);poeS(sprMec(o.k),o.x,o.y+.3+bo,{sx:s,sy:s*(o.fl>0?.9:1),cor:o.fl>0?'#ffffff':fim?'#ff5a4a':null,ca:o.fl>0?.7:.45});
  if(o.k==='quadro'){const d=o.real?-1:1;g.globalCompositeOperation='lighter';glow(X+d*C*.72,Y-C*.75,C*.75,'#ffd98a',.95);g.globalCompositeOperation='source-over';luz(o.x+d*.7,o.y-.7,1.3,'#ffd98a',.8)}else luz(o.x,o.y-.4,1.5,o.c,.65);
  if(o.n)rotuloM(o.x,o.y-1.95,''+o.n,o.n===m.tn?'#7dffb0':'#fff',.7);
  if(o.hp>0||o.tq){g.globalAlpha=.75;g.strokeStyle=o.tq?'#7dffb0':'#ffffff';g.lineWidth=C*.035;g.setLineDash([C*.14,C*.12]);g.lineDashOffset=-tR*C*.5;g.beginPath();g.ellipse(X,Y+C*.12,C*.62,C*.3,0,0,7);g.stroke();g.setLineDash([]);g.globalAlpha=1}}])}
 if(m.fio>0&&e)L.push([Math.max(e.y,p.y),()=>{linhaM(e,p,'#c8c4cc',.09);linhaM(e,p,'#5a5660',.03)}]);
 if(e&&e.dz&&!e.some)L.push([H+2,()=>rotuloM(e.x,e.y-e.r*2-1.75,e.dz,'#fff4dc',.62)])}
/* golpe de sala inteira */
function desSala(h){const q=clamp(h.t/h.tel,0,1),on=h.t>=h.tel;if(h.oculto&&!on)return;g.save();const cam_=()=>{g.beginPath();g.rect(C,C,(W-2)*C,(H-2)*C);for(const s of h.marca){if(s.r){if(s.hex){for(let i=0;i<6;i++)g[i?'lineTo':'moveTo']((s.x+Math.cos(i*1.0472)*s.r*1.08)*C,(s.y+Math.sin(i*1.0472)*s.r*1.08)*C);g.closePath()}else{g.moveTo((s.x+s.r)*C,s.y*C);g.arc(s.x*C,s.y*C,s.r*C,0,7)}}else if(s.P){s.P.forEach(([x,y],i)=>g[i?'lineTo':'moveTo'](x*C,y*C));g.closePath()}else g.rect(Math.max(1,s.x0)*C,Math.max(1,s.y0)*C,(Math.min(W-1,s.x1)-Math.max(1,s.x0))*C,(Math.min(H-1,s.y1)-Math.max(1,s.y0))*C)}};
 g.beginPath();g.rect(C,C,(W-2)*C,(H-2)*C);g.clip();cam_();
 if(on){g.globalCompositeOperation='lighter';g.globalAlpha=.6*(1-(h.t-h.tel)/h.dur);g.fillStyle='#ff5a3a';g.fill('evenodd');g.restore();return}
 g.globalAlpha=.1+.2*q;g.fillStyle='#e2281c';g.fill('evenodd');g.globalAlpha=.16+.2*q;g.fillStyle=hachura();g.fill('evenodd');
 g.globalAlpha=1;g.strokeStyle='#ffe08a';g.lineWidth=C*(.05+.04*q);g.beginPath();for(const s of h.marca)if(s.r){g.moveTo((s.x+s.r)*C,s.y*C);g.arc(s.x*C,s.y*C,s.r*C,0,7)}else if(s.P){s.P.forEach(([x,y],i)=>g[i?'lineTo':'moveTo'](x*C,y*C));g.closePath()}else g.rect(s.x0*C,s.y0*C,(s.x1-s.x0)*C,(s.y1-s.y0)*C);g.stroke();
 g.globalAlpha=.16+.1*Math.sin(tR*8);g.fillStyle='#ffd34d';g.fill();g.restore();for(const s of h.marca)if(s.r)luz(s.x,s.y,s.r*1.8,'#ffd98a',.8)}
/* barras e estado da mecânica, embaixo do nome do vilão */
function hudMec(){const m=G.mec,e=m&&vilaoM();if(!e||e.nasce>0||G.scr)return'';const M=MEC[m.i],r=M.r?M.r(m):'';return(m.per?`<p class="per">${m.per.t} <b>${Math.max(0,Math.ceil(m.per.d-(m.t-m.per.t0)))}</b></p>`:'')+(r?`<p>${r}</p>`:'')+(M.b?(L=>L.length>2?`<div class="mq3">${L.join('')}</div>`:L.join(''))(M.b(m).map(b=>`<div class="mq" style="--q:${b.q.toFixed(2)};--c:${b.c}"><i></i><span>${b.l}</span></div>`)):'')}
