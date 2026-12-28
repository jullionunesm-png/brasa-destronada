/* Coroa Partida: masmorras. Um modo à parte da campanha, para 1 a 4 jogadores: três andares, lugares de apoio, um vilão e prêmio no fim.
   Uma por reino, com cinco graus. G.masm = {D reino, g grau, s semente, n jogadores}. Usa as fases da campanha como base de força,
   mas não mexe na partida guardada nem nas fases vencidas. A evolução (nível e talentos) fica em poder-heroi.js. */
const MASM=[
 {n:'Poço do Sino',d:'Debaixo da cozinha há uma escada que ninguém mandou fazer.',F:4,a:[1,2]},
 {n:'Galeria Trincada',d:'Os retratos do porão ainda piscam.',F:9,a:[5,7]},
 {n:'Colmeia Funda',d:'As abelhas de ferro cavaram até achar água quente.',F:13,a:[10,12]},
 {n:'Forno Morto',d:'Apagaram o forno com gente trabalhando dentro.',F:19,a:[15,17]},
 {n:'Porão da Maré',d:'A maré sobe por dentro das paredes.',F:24,a:[20,22]},
 {n:'Tumba dos Ponteiros',d:'Enterraram um relógio e ele não parou.',F:27,a:[25,26]},
 {n:'Subsolo do Barulho',d:'A festa acabou lá em cima. Aqui embaixo, não.',F:30,a:[31,33]},
 {n:'Cais da Lua Velha',d:'O último barco para o trono parte daqui.',F:38,a:[35,36]}];
const GRAUS=['I','II','III','IV','V'], GRAUM=GRAUS.length;
const emM=()=>!!(G&&G.masm), grauM=()=>meta.masm||(meta.masm={}), abertaM=d=>!d||(grauM()[d-1]||0)>0||op.maps||tune.all, grauAte=d=>op.maps||tune.all?GRAUM:Math.min(GRAUM,(grauM()[d]||0)+1);
/* quanto cada jogador e cada grau pesam: vida do inimigo comum, vida do vilão, dano e tamanho das ondas */
const pesoM=()=>{const m=G.masm;if(!m)return null;const x=m.n-1,t=m.g;return{v:(1+.65*x)*(1+.42*t),b:(1+.75*x)*(1+.42*t),d:(1+.08*x)*(1+.15*t),q:1+.35*x}};
/* o mapa: três andares em fila, com desvios. A primeira sala é de descanso e a última é a do vilão */
function geraMasm(s){return comSemente(s,()=>{const M=G.masm,Q=MASM[M.D],id={},pos=new Map(),k=(x,y)=>x+','+y;let x=0,y=0,i=0,ant=null,nid=100;
 const poe=a=>{id[a.id]=a;pos.set(k(a.x,a.y),a);return a},liga=(a,b)=>{for(const q in DR)if(a.x+DR[q][0]===b.x&&a.y+DR[q][1]===b.y){a.l[q]=b.id;b.l[OPO[q]]=a.id}};
 const passo=()=>{const L=[[1,0],[-1,0],[0,-1]].filter(([a,b])=>!pos.has(k(x+a,y+b)));const[a,b]=pick(L);x+=a;y+=b};
 const sala=(f,j,tipo,andar)=>{if(ant)passo();const a=poe({id:++i,n:f*4+j,x,y,l:{},tipo,andar});if(ant)liga(ant,a);ant=a;return a};
 const and=[[],[],[]];sala(Q.a[0],1,'fonte',0);for(let j=1;j<4;j++)and[0].push(sala(Q.a[0],j,pick(FS),0));for(let j=1;j<4;j++)and[1].push(sala(Q.a[1],j,pick(FS),1));for(let j=2;j<4;j++)and[2].push(sala(Q.F,j,pick(FS),2));sala(Q.F,4,'chefe',2);
 [['loja','covil'],['forja','covil'],['santuario']].forEach((T,f)=>{for(const t of T){const L=[];for(const a of and[f])for(const q in DR)if(!a.l[q]&&!pos.has(k(a.x+DR[q][0],a.y+DR[q][1])))L.push([a,q]);if(!L.length)continue;const[a,q]=pick(L);liga(a,poe({id:++nid,n:a.n,x:a.x+DR[q][0],y:a.y+DR[q][1],l:{},tipo:t,lado:1,andar:f}))}});
 return{s,id,total:i}})}
const faixaMasm=a=>({t:MASM[G.masm.D].n,s:a.andar?'':MASM[G.masm.D].d,h:`Andar ${a.andar+1} de 3, grau ${GRAUS[G.masm.g]}`,a:0,d:3.2});
const linhaMasm=n=>[OBJ.limpar.i,`Derrote todos: ${n}`];
/* ondas próprias: crescem com o andar, o grau e o tamanho do grupo */
function ondasMasm(){const a=AQ(),P=pesoM(),p=PH().pool,n=2+(a.andar>0?1:0)+(G.masm.g>2?1:0);return[...Array(n)].map((_,j)=>[...Array(Math.min(13,Math.round((2.4+a.andar*.6+j*.6+G.masm.g*.35)*P.q)))].map(()=>pick(p)))}
function comecaMasm(M,naLista){if(IN.toque&&op.cheia)cheia(true);novaPartida(M);if(!G.pts)recompensa();ui();return naLista}
/* prêmio: moedas, runas, experiência do personagem e item garantido. Quem cai leva parte, pelo que andou */
function fimMasm(ganhou){if(!G.masm||G.masm.fim)return;const m=G.masm,Q=MASM[m.D],salas=G.feitas.filter(i=>i>1).length,q=ganhou?1:.35*Math.min(1,salas/Math.max(1,mundo.total)),X=Math.round(260*(1+m.D*.55)*(1+.45*m.g)*q),O=Math.round(700*(1+m.D*.7)*(1+.5*m.g)*q/10)*10,A=Math.round((14+m.D*5)*(1+.4*m.g)*q),L=[];
 const nv=ganhaXpH(X);G.gold+=O;G.ash+=A;meta.ash+=A;
 if(ganhou){for(let i=0;i<(m.g>2?2:1);i++){const it=novoItem({min:Math.min(4,1+(m.g+1>>1)+(m.D>4?1:0)),sorte:.4+.2*m.g,f:Q.F});guarda(it);L.push(it)}const R_=grauM();if((R_[m.D]||0)<m.g+1){R_[m.D]=m.g+1;m.novo=1}}
 m.fim={ganhou:ganhou?1:0,X,O,A,L,nv,salas};G.scr='masmF';save();ui()}
/* ================= TELAS ================= */
let verM=0, verG=0;
const premioM=(d,g)=>`${Nu(Math.round(700*(1+d*.7)*(1+.5*g)/10)*10)} moedas, ${Nu(Math.round(260*(1+d*.55)*(1+.45*g)))} de experiência e ${g>2?'dois itens':'um item'}, no mínimo ${RAR[Math.min(4,1+(g+1>>1)+(d>4?1:0))].n.toLowerCase()}`;
function TELA_MASM(){if(!abertaM(verM))verM=0;verG=Math.min(verG,grauAte(verM)-1);const Q=MASM[verM],b=PHASES[Q.F].key,emGrupo=typeof GR!=='undefined'&&GR,lider=!emGrupo||GR.eu===0,n=emGrupo?vivosG().length:1;
 return`<div class="masT"><div class="masL" role="listbox" aria-label="Masmorras">${MASM.map((q,i)=>{const a=abertaM(i),f=grauM()[i]||0;return`<button data-a="verM" data-v="${i}" role="option" aria-selected="${i===verM}" class="${a?'':'tranca'}" ${a?'':'disabled'} style="--c:${THEME[q.F][5]}"><b>${q.n}</b><span>${a?REALMS[i].n:'Vença a anterior'}</span><u>${GRAUS.map((_,g)=>`<i class="${g<f?'on':''}"></i>`).join('')}</u></button>`}).join('')}</div>
 <section class="masD" style="--c:${THEME[Q.F][5]}"><img src="${portrait(b)}" alt=""><h3>${Q.n}</h3><p>${Q.d}</p><p>Três andares. No fim, <b>${FOES[b].n}</b>. ${MEC[Q.F].d}</p>
 <div class="grausM">${GRAUS.map((r,i)=>`<button data-a="verG" data-v="${i}" ${i<grauAte(verM)?'':'disabled'} aria-pressed="${i===verG}">Grau ${r}</button>`).join('')}</div>
 <p class="prM"><b>Prêmio</b>${premioM(verM,verG)}.</p>${n>1?`<p class="mut">${n} jogadores: inimigos com ${Math.round((1+.65*(n-1))*100)}% da vida, vilão com ${Math.round((1+.75*(n-1))*100)}%, e ondas maiores.</p>`:''}
 <nav class="lista">${lider?bt('masm',`${verM}:${verG}`,emGrupo?`Entrar com o grupo (${n})`:'Entrar sozinho',emGrupo&&vivosG().some(j=>j.s&&!j.ok)?'Ainda tem gente que não marcou pronto.':'','class="ir"'):'<p>Quem lidera o grupo escolhe a masmorra.</p>'}${emGrupo?'':bt('grupo','','Jogar em grupo','Até 4 pessoas pela internet.')}</nav></section></div>`}
const TELA_MASMF=()=>{const m=G.masm,f=m.fim,F=fichaH();return`${emb(f.ganhou?'chefe':'evento')}<h2>${f.ganhou?'Masmorra vencida':'O grupo caiu'}</h2><p>${MASM[m.D].n}, grau ${GRAUS[m.g]}. ${f.ganhou?m.novo&&m.g<GRAUM-1?`O grau ${GRAUS[m.g+1]} está aberto.`:'':`${f.salas} ${f.salas===1?'sala vencida':'salas vencidas'}. Parte do prêmio é sua mesmo assim.`}</p>
 <div class="ganhos"><p><b>+${Nu(f.O)}</b>moedas</p><p><b>+${Nu(f.X)}</b>de experiência</p><p><b>+${f.A}</b>runas</p></div>${f.L.length?`<div class="premI">${f.L.map(i=>`<p style="--c:${RAR[i.r].c}">${fotoI(i)}<b>${nomeItem(i)}</b><span>${RAR[i.r].n}</span></p>`).join('')}</div>`:''}
 <div class="nvF"><p>${CLASSES[G.cls].h}, nível ${F.n}${f.nv?`. Subiu ${f.nv}!`:''}</p><div class="barX" style="--q:${(F.n>=NIVH?1:F.x/xpH(F.n)).toFixed(3)}"><i></i></div></div>
 <nav class="lista">${livresH()?bt('talentosF','','Escolher talentos',`${livresH()} para gastar`,'class="ir"'):''}${typeof GR!=='undefined'&&GR?bt('voltaGrupo','','Voltar para o grupo'):bt('masm',`${m.D}:${m.g}`,'Entrar de novo')+bt('oficina','masmorras','Masmorras')}${bt('menu','','Menu')}</nav>`};
const MAC={verM(v){verM=+v;verG=Math.min(verG,grauAte(verM)-1)},verG(v){verG=+v},masm(v){const[D,g]=v.split(':').map(Number);if(!abertaM(D)||g>=grauAte(D))return;const M={D,g,s:2e9+R(1e8),n:1};if(typeof GR!=='undefined'&&GR){partidaG(M);return}comecaMasm(M)},talentosF(){if(typeof GR!=='undefined'&&GR)voltaSala();else menuInicial();aba='talentos';G.scr='hub'}};
