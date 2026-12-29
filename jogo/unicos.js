/* Coroa Partida: um item único por vilão. UNI[i] é o do vilão da fase i+1.
   s parte, t tipo (a forma da peça), n nome, a atributos fixos, d o que ele faz, e o efeito: cada chave é um momento do jogo.
   acerta(e,dano,ang,crit) mata(e) apara(perfeito,e) perfeita() dash() ferido() sala() tempo(dt) poder(k)
   dano(e) e sofre() devolvem um multiplicador. O primeiro cai sempre; depois, a chance é CHANCE_U. */
const CHANCE_U=18;
const uCd={};const espU=(k,s)=>{if(uCd[k]>0)return false;uCd[k]=s;return true};
const uN={};const cadaU=(k,n)=>{uN[k]=(uN[k]||0)+1;if(uN[k]>=n){uN[k]=0;return true}return false};
const ondaU=(R0,m,c,v=9)=>{const p=G.p;G.golpes.push(novoGolpe({forma:'anel',heroi:1,x:p.x,y:p.y,tel:0,v,R:R0,dano:danoArma()*m,dur:1}));onda(p.x,p.y,R0,c,.45)};
const balaU=(a,m,c,o={})=>G.balas.push({heroi:1,x:G.p.x,y:G.p.y-.2,vx:Math.cos(a)*13,vy:Math.sin(a)*13,r:.2,dano:danoArma()*m,vida:1.1,c,poder:1,emp:3,...o});
const pertoU=(e,r)=>vivos().filter(o=>o!==e&&dist(o,e)<r);
const UNI=[
 {s:'arma',t:'machado',n:'Cutelo de Granizo',a:['gelo','forca'],d:'Inimigo comum com menos de 20% da vida é derrubado na hora.',acerta:e=>{if(!boss(e)&&e.hp>0&&e.hp<e.max*.2){texto(e.x,e.y-1.2,'CORTE LIMPO','#dff6ff',1.1);ferirInimigo(e,e.hp+1,0,'cenario',{pesado:1})}}},
 {s:'anel',t:'sinete',n:'Selo da Despensa',a:['brasamax','moedas'],d:'Toda sala nova começa com mais 25% da mana.',sala:()=>{G.en=Math.min(enMax(),G.en+enMax()*.25)}},
 {s:'anel',t:'olho',n:'Garrafa de Segredos',a:['sorte','critico'],d:'Quando você apanha, ela estoura: dez cacos voam em volta. Recarga de 4 s.',ferido:()=>{if(espU(2,4))for(let i=0;i<10;i++)balaU(i*TAU/10,1.3,'#7fe8c0')}},
 {s:'luvas',t:'garra',n:'Mãos de Cinzarrão',a:['fogo','forca'],d:'A cada 6 acertos, uma labareda explode no alvo.',acerta:e=>{if(cadaU(3,6))explode(e.x,e.y,1.8,danoArma()*1.4,'#ff8a2a',{heroi:1,som:0})}},
 {s:'escudo',t:'brasao',n:'Bronze do Batismo',a:['defesa','contra'],d:'Cada aparo toca o sino: uma onda fere todos em volta.',apara:perf=>ondaU(perf?5:3.6,perf?1.8:1.1,'#ffd98a')},
 {s:'escudo',t:'broquel',n:'Moldura Vazia',a:['escudo','critico'],d:'Esquiva perfeita deixa um retrato seu, que explode logo depois.',perfeita:()=>{const{x,y}=G.p;efeito({k:'fant',x,y,f:[...G.p.f],d:.6,c:1});depois(.55,()=>explode(x,y,2.6,danoArma()*3,'#c8b8ff',{heroi:1}))}},
 {s:'anel',t:'argola',n:'Molho do Porteiro',a:['moedas','sorte'],d:'Entrar numa sala nova cura 5% da vida.',sala:()=>curar(G.max*.05)},
 {s:'arma',t:'cajado',n:'Fôlego do Mestre',a:['fogo','critico'],d:'A cada 7 acertos, sopra uma bolha de vidro que persegue e explode.',acerta:(e,d,a)=>{if(cadaU(7,7))balaU(a,2,'#ffb36b',{r:.42,vx:Math.cos(a)*7,vy:Math.sin(a)*7,vida:2.4,boom:2,teleguia:e})}},
 {s:'luvas',t:'manopla',n:'Dedos da Titereira',a:['velo','critico'],d:'A cada 5 acertos, puxa o inimigo mais próximo do alvo pelo fio e fere os dois.',acerta:e=>{if(!cadaU(8,5))return;const o=pertoU(e,6).sort((a,b)=>dist(a,e)-dist(b,e))[0];if(!o)return;efeito({k:'elo',x:e.x,y:e.y,X:o.x,Y:o.y,d:.3});if(!boss(o)){const a=angDe(o,e);o.kx=Math.cos(a)*15;o.ky=Math.sin(a)*15}ferirInimigo(o,danoArma()*1.3,undefined,'poder');if(e.hp>0)ferirInimigo(e,danoArma()*.7,undefined,'poder')}},
 {s:'arma',t:'sabre',n:'Lâmina do Outro Eu',a:['critico','contra'],d:'A cada 4 acertos, o golpe se repete sozinho.',acerta:(e,d,a)=>{if(cadaU(9,4))depois(.16,()=>{if(e.hp>0){efeito({k:'talho',x:e.x,y:e.y-.2,ang:a+1.2,r:1.8,d:.3});ferirInimigo(e,d,a,'poder',{pesado:1})}})}},
 {s:'peito',t:'placa',n:'Carapaça do Barão',a:['defesa','espinhos'],d:'Parado, você sofre 35% menos dano.',sofre:()=>Math.hypot(G.p.vx,G.p.vy)<1?.65:1},
 {s:'elmo',t:'chifres',n:'Elmo do Vigésimo',a:['vida','critico'],d:'Inimigo derrotado planta um espinheiro, que estoura um segundo depois.',mata:e=>{const{x,y}=e;zona('selo',x,y,1,{c:'#a6d05a',f:'veneno',r:1.6});depois(1,()=>explode(x,y,1.9,danoArma()*1.6,'#a6d05a',{heroi:1,som:0}))}},
 {s:'arma',t:'foice',n:'Pá do Coveiro',a:['veneno','forca'],d:'A cada 10 inimigos derrotados, cura 10% da vida.',mata:()=>{if(cadaU(12,10))curar(G.max*.1)}},
 {s:'arma',t:'needle',n:'Ferrão de Cera',a:['veneno','velo'],d:'Acerto crítico solta três ferrões que perseguem.',acerta:(e,d,a,cr)=>{if(cr&&espU(13,.7)){envenena(e,5);for(const k of[-.5,0,.5])balaU(a+k,.6,'#ffd34d',{teleguia:pick(vivos().length?vivos():[e])})}}},
 {s:'anel',t:'olho',n:'Semente da Matriarca',a:['roubo','poder'],d:'Em luta, cura 1% da vida a cada 3 segundos.',tempo:()=>{if(G.foes.length&&espU(14,3))curar(G.max*.01,1)}},
 {s:'elmo',t:'tampa',n:'Boné do Capataz',a:['critico','vida'],d:'Com combo de 20 ou mais, você bate 25% mais forte.',dano:()=>G.combo>=20?1.25:1},
 {s:'botas',t:'greva',n:'Botas de Escória',a:['corre','stamina'],d:'Cada esquiva deixa um rastro que queima quem pisa.',dash:()=>{const p=G.p,a=p.dir;for(let i=0;i<3;i++)depois(.08+i*.09,()=>explode(p.x-Math.cos(a)*.3,p.y,1.15,danoArma()*.55,'#ff7a2a',{heroi:1,som:0,emp:1}))}},
 {s:'arma',t:'tongs',n:'Pinças de Faísca',a:['raio','critico'],d:'A cada 5 acertos, um raio salta por até quatro inimigos.',acerta:e=>{if(cadaU(17,5))[e,...pertoU(e,5)].slice(0,4).forEach((o,i)=>depois(i*.07,()=>raio(o,danoArma()*1.1)))}},
 {s:'luvas',t:'manopla',n:'Mão Emprestada',a:['forca','velo'],d:'Cada peça vestida aumenta o seu dano em 4%.',dano:()=>1+.04*Object.values(meta.eq).filter(Boolean).length},
 {s:'arma',t:'sledge',n:'Selo da Grande Prensa',a:['forca','contra'],d:'Golpe pesado abre uma onda de choque no chão.',pesado:()=>{if(espU(19,.8))ondaU(4.2,1.1,'#ffb36b')}},
 {s:'peito',t:'cinta',n:'Corrente do Capitão',a:['vida','defesa'],d:'O primeiro golpe que pegar você em cada sala não fere.',sala:()=>{uN.anc=1},sofre:()=>{if(uN.anc){uN.anc=0;texto(G.p.x,G.p.y-1.3,'FIRME','#9ae8ff',1.2);return 0}return 1}},
 {s:'arma',t:'sabre',n:'Dente da Moreia',a:['raio','velo'],d:'Depois de esquivar, o próximo golpe causa 70% a mais.',dash:()=>{uN.mor=1},dano:()=>{if(uN.mor){uN.mor=0;return 1.7}return 1}},
 {s:'arma',t:'besta',n:'Canhão da Almiranta',a:['forca','fogo'],d:'A cada 3 acertos, uma bordada: três balas que explodem.',acerta:(e,d,a)=>{if(cadaU(22,3))for(const k of[-.35,0,.35])balaU(a+k,.8,'#ffb36b',{r:.28,boom:1.4})}},
 {s:'peito',t:'escamas',n:'Pulmão do Afogado',a:['vida','roubo'],d:'Abaixo de 35% da vida, você sofre 40% menos dano.',sofre:()=>G.hp<G.max*.35?.6:1},
 {s:'arma',t:'cajado',n:'Voz da Maré',a:['gelo','raio'],d:'Usar um poder solta uma onda que varre a sala.',poder:()=>ondaU(6.5,1.5,'#3a9ad8',11)},
 {s:'anel',t:'argola',n:'Pena do Escriba',a:['poder','brasa'],d:'Cada poder usado tem 20% de chance de devolver a mana gasta.',poder:k=>{if(R(100)<20){G.en=Math.min(enMax(),G.en+custoP(k,temPow(k)?.l||1));texto(G.p.x,G.p.y-1.6,'REESCRITO','#ffcf6a',1.1)}}},
 {s:'arma',t:'foice',n:'Foice da Hora Marcada',a:['critico','forca'],d:'A cada 8 segundos, o próximo golpe causa o triplo.',dano:()=>{if(espU(26,8)){toca('crit');return 3}return 1}},
 {s:'elmo',t:'coroa',n:'Coroa dos Ponteiros',a:['poder','brasamax'],d:'A mana enche sozinha: 2% por segundo em luta.',tempo:dt=>{if(G.foes.length)G.en=Math.min(enMax(),G.en+enMax()*.02*dt)}},
 {s:'escudo',t:'torre',n:'Enigma de Latão',a:['defesa','vida'],d:'Aparo perfeito responde com uma de três coisas: vida, mana ou escudo.',apara:perf=>{if(!perf)return;const r=R(3);if(r===0)curar(G.max*.05);else if(r===1){calor(3);texto(G.p.x,G.p.y-1.7,'+mana','#b592ff')}else{G.shield=Math.min(3,G.shield+1);texto(G.p.x,G.p.y-1.7,'+escudo','#9ae8ff')}}},
 {s:'anel',t:'olho',n:'Segundo Roubado',a:['critico','sorte'],d:'Quando você apanha, o mundo para por um instante. Recarga de 10 s.',ferido:()=>{if(espU(29,10)){G.pausaMundo=Math.max(G.pausaMundo,2);onda(G.p.x,G.p.y,8,'#ffcf6a',.6);toca('sombra')}}},
 {s:'elmo',t:'tampa',n:'Garganta do Sineiro',a:['poder','critico'],d:'A cada 12 acertos, um grito fere todos em volta.',acerta:()=>{if(cadaU(30,12))ondaU(5.2,1.6,'#ff4ad8',12)}},
 {s:'botas',t:'greva',n:'Botas do Último Trem',a:['corre','defesa'],d:'A esquiva atropela: fere e empurra quem estiver no caminho.',dash:()=>{const p=G.p,ja=new Set();for(let i=0;i<5;i++)depois(.02+i*.05,()=>{for(const e of vivos())if(!ja.has(e)&&dist(e,p)<e.r+.8){ja.add(e);ferirInimigo(e,danoArma()*1.2,p.dir,'poder',{emp:11,pesado:1})}})}},
 {s:'anel',t:'sinete',n:'Cautela da Penhorista',a:['moedas','sorte'],d:'Causa 1% de dano a mais a cada 400 moedas guardadas, até 30%.',dano:()=>1+Math.min(.3,meta.moedas/40000)},
 {s:'escudo',t:'torre',n:'Olhar da Gárgula',a:['defesa','espinhos'],d:'Aparar transforma em pedra quem atacou, por dois segundos. Em vilão, abala a postura.',apara:(perf,e)=>{if(!e||e.hp<=0)return;if(boss(e))postura(e,16);else{tonteia(e,2);texto(e.x,e.y-1.3,'PEDRA','#d1cdc8',1.1)}}},
 {s:'arma',t:'arco',n:'Antena da Cidade',a:['raio','critico'],d:'A cada 6 segundos, raios caem em três inimigos.',tempo:()=>{const L=vivos();if(L.length&&espU(34,6))shuf([...L]).slice(0,3).forEach((e,i)=>depois(i*.12,()=>raio(e,danoArma()*1.8)))}},
 {s:'arma',t:'montante',n:'Vassoura da Estação',a:['forca','gelo'],d:'A cada 6 acertos, varre a sala: empurra todos e apaga os tiros inimigos.',acerta:()=>{if(!cadaU(35,6))return;const p=G.p;for(const b of G.balas)if(!b.heroi){b.vida=0;faiscas(b.x,b.y,4,['#fff',b.c||'#b8d0ff'],4)}for(const e of vivos())if(!boss(e)&&dist(e,p)<5){const a=angDe(p,e);e.kx+=Math.cos(a)*12;e.ky+=Math.sin(a)*12}onda(p.x,p.y,5,'#b8d0ff',.4)}},
 {s:'peito',t:'placa',n:'Muralha do Castelo Antigo',a:['vida','defesa'],d:'Em luta, você ganha um escudo a cada 14 segundos.',tempo:()=>{if(G.foes.length&&G.shield<2&&espU(36,14)){G.shield++;texto(G.p.x,G.p.y-1.4,'+escudo','#9ae8ff')}}},
 {s:'botas',t:'alada',n:'Passo da Lebre',a:['corre','stamina'],d:'Esquiva perfeita devolve toda a stamina.',perfeita:()=>{G.p.sta=staMax();texto(G.p.x,G.p.y-1.8,'FÔLEGO','#b8f06a',1.1)}},
 {s:'arma',t:'espada',n:'Presa do Portão',a:['fogo','critico'],d:'A cada 5 acertos, as três bocas mordem: três explosões de fogo no alvo.',acerta:e=>{if(cadaU(38,5))for(let i=0;i<3;i++)depois(.1+i*.13,()=>{if(e.hp>0)explode(e.x+rnd(-.5,.5),e.y+rnd(-.4,.4),1.5,danoArma()*.95,'#ff7a2a',{heroi:1,som:i?0:1})})}},
 {s:'anel',t:'olho',n:'Estrela da Manhã',a:['poder','critico'],d:'Uma vez por sala, quando você ia cair, volta com um terço da vida. A cada 8 s, uma lança de luz cai no inimigo mais forte.',tempo:()=>{const L=vivos();if(L.length&&espU(39,8)){const e=L.reduce((a,b)=>b.hp>a.hp?b:a);raio(e,danoArma()*2.6);onda(e.x,e.y,2,'#ffe9a0',.4)}},queda:()=>{if(G.anjo===G.room)return false;G.anjo=G.room;G.hp=Math.max(1,G.max/3);onda(G.p.x,G.p.y,6,'#ffe9a0',.6);texto(G.p.x,G.p.y-1.8,'DE PÉ','#ffe9a0',1.5);toca('viva');return true}}
];
let EQU=[];
const uni=(k,...a)=>{for(const o of EQU)o[k]&&o[k](...a)}, uniM=(k,...a)=>EQU.reduce((v,o)=>o[k]?v*o[k](...a):v,1);
const passoUni=dt=>{for(const k in uCd)if(uCd[k]>0)uCd[k]-=dt;uni('tempo',dt)};
/* valor fixo: o de um lendário bom daquela fase */
function novoUnico(i){const o=UNI[i];return{id:'u'+i+Date.now().toString(36)+(uid++).toString(36),s:o.s,t:o.t,r:4,f:i,u:i,nv:1,a:o.a.map(k=>{const q=ATR[k];let v=q.u?q.u[4]:q.b*FORCA_R[4]*(q.F?1+.022*i:1);return[k,q.u?v:v>=100?Math.round(v/10)*10:v>=40?Math.round(v/5)*5:Math.round(v)]})}}
function dropaUnico(e){const i=PHASES.findIndex(p=>p.key===e.k);if(i<0)return null;meta.uni=meta.uni||{};if(meta.uni[i]&&R(100)>=CHANCE_U)return null;meta.uni[i]=(meta.uni[i]||0)+1;return novoUnico(i)}
/* ================= TELA DOS VILÕES ================= */
let verV=null;
const viuV=i=>venceu(i)||(meta.vil||{})[i];
const itemPag=i=>{const o=UNI[i],q=novoUnico(i);return`<div class="fichaI uni" style="--r:${PHASES[i].c}">${fotoI(q)}<div><strong class="rar" style="--r:${PHASES[i].c}">Item único</strong><b>${o.n}</b><span>${TIPOS[o.s][o.t]}</span></div><ul>${linhasA(q)}</ul><p>${o.d}</p><p class="ch">${(meta.uni||{})[i]?`Você já pegou ${meta.uni[i]}. Chance de cair de novo: ${CHANCE_U}%.`:'Cai com certeza na primeira vitória. Depois, a chance é de '+CHANCE_U+'%.'}</p></div>`};
function TELA_VILOES(){const T=topoF();if(verV===null)verV=Math.min(meta.start,T);const i=verV,p=PHASES[i],v=VIL[i],u=viuV(i),w=venceu(i);
 return`<div class="codex"><nav class="vlista" aria-label="Vilões">${REALMS.map((r,k)=>`<h3>${r.n}</h3><div>${[0,1,2,3,4].map(j=>{const n=k*5+j,q=viuV(n);return`<button data-a="vilao" data-v="${n}" ${n===i?'data-on':''} style="--c:${PHASES[n].c}" aria-label="${q?FOES[PHASES[n].key].n:'Vilão da fase '+(n+1)+', ainda não encontrado'}">${q?fotoR(PHASES[n].key,150,150,1,''):svg('chefe')}<em>${n+1}</em></button>`}).join('')}</div>`).join('')}</nav>
 <article class="vfolha" style="--c:${p.c}">${u?`<header>${fotoR(p.key,620,620,1,'')}<div><h2>${FOES[p.key].n}</h2><p class="cargo">${v.c}</p><p>Fase ${i+1}, ${p.n}</p><p class="cit">“${p.q}”</p></div></header>
<section class="lore">${v.l.slice(0,w?9:2).map(t=>`<p>${t}</p>`).join('')}${w?'':'<p class="falta">O resto da história aparece depois da vitória.</p>'}</section>
 <aside><h3>Como luta</h3><p>${ALMA[i].t}</p><h3>O que só ele faz: ${MEC[i].n.toLowerCase()}</h3><p>${MEC[i].d}</p>${itemPag(i)}</aside>
 <h3>A conversa</h3><div class="papo">${[...v.a,...(w?v.d:[])].map(([q,t])=>`<p class="${['rainha','lucifer','tronoL','tronoR'].includes(q)?'vilao':q}"><b>${q==='vilao'?FOES[p.key].n:nomeH(q)}</b>${t}</p>`).join('')}</div>`:`<div class="cad">${svg('chefe')}<h2>Ainda não encontrado</h2><p>Chegue ao fim da fase ${i+1} para conhecer este vilão.</p></div>`}</article></div>`}
