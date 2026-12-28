/* Coroa Partida: o que muda de uma fase para outra. Objetivo de cada sala, desenho da arena e surpresas.
   G.obj = {k, ok, ...}: a sala só termina quando ok é verdadeiro e não sobra inimigo. */
const OBJ={
 limpar:{n:'Derrote todos',i:'espada',d:'Acabe com todas as ondas de inimigos.'},
 resistir:{n:'Resista até o tempo acabar',i:'tempo',d:'Eles não param de chegar. Fique vivo.'},
 cacar:{n:'Cace o marcado',i:'alvo',d:'Derrube o alvo e o resto do bando foge.'},
 destruir:{n:'Quebre os selos',i:'santuario',d:'Cada selo inteiro chama mais guardas.'},
 acender:{n:'Acenda os cristais',i:'mana',d:'Fique perto de cada um até ele acender.'},
 levar:{n:'Leve os orbes ao altar',i:'mana',d:'Você solta o orbe se apanhar.'},
 tempestade:{n:'Lute dentro do calor',i:'gelo',d:'Fora do círculo, o tempo do reino machuca.'},
 resgatar:{n:'Abra a gaiola',i:'crosta',d:'Derrote os carcereiros e fique perto da gaiola.'},
 vilao:{n:'Derrote o vilão',i:'chefe',d:''}};
const LT={L:'limpar',R:'resistir',C:'cacar',D:'destruir',A:'acender',V:'levar',T:'tempestade'};
/* três salas por fase, sem repetir a mesma sequência em fases vizinhas; a quarta é o vilão */
const OBJS='LLA LTC LDR AVL LCT DLC RLV DAL ALR CDL LRD TLC ALV RCL DLT VLR LTD DLC ACL RVL TLA DRL LAC TVL CLD LRV CTL DLA TLR ACD RLC VRL DLV TCL DRA LTV RDL CLA VTL DCR'.split(' ');
const objsF=i=>[...OBJS[i]].map(c=>LT[c]).concat('vilao');
/* o tempo ruim de cada reino, para a sala de tempestade */
const TEMPO_=[['Nevasca','#bfe8ff'],['Frio dos espelhos','#ffb8f0'],['Nuvem de esporos','#c8f06a'],['Chuva de cinza','#ff9a5a'],['Pressão do fundo','#5fc8ff'],['Tempestade de areia','#ffd07a'],['Apagão','#ff7ae0'],['Vácuo','#b9a0ff']];
/* o desenho das arenas (plantaF, arenaV) e a marca de cada fase ficam em marcas.js */
/* ================= SURPRESAS ================= */
/* às vezes a sala tem uma regra extra, avisada na entrada */
const SURP={
 cofre:['Cofre aberto','Os inimigos soltam o dobro de moedas.','#ffd84a'],
 gigantes:['Gigantes','Menos inimigos, muito maiores. Soltam mais itens.','#ff8a5a'],
 enxame:['Enxame','O dobro de inimigos, com metade da vida.','#d8ff5a'],
 relampago:['Contra o relógio','Termine em 40 segundos e ganhe um item raro.','#8fe8ff'],
 fornalha:['Fornalha','Você ganha mana o tempo todo. Solte tudo.','#ffab2e'],
 fragil:['Vidro fino','Todos batem com 50% mais força, você também.','#ff8ae0']};
const sup=k=>G.sup===k;
/* ================= REGRAS ================= */
const combate=()=>!QUIETA.includes(G.type)&&G.type!=='chefe', salaN=()=>(G.room-1)%4;
/* chão livre mais perto de (x,y) */
function livrePerto(x,y,folga=.42){for(let r=0;r<7;r+=.5)for(let i=0;i<(r?12:1);i++){const X=clamp(Math.floor(x+Math.cos(i*.5236)*r),2,W-3)+.5,Y=clamp(Math.floor(y+Math.sin(i*.5236)*r),2,H-3)+.5;if('.i'.includes(tile(X,Y))&&!soli(X-folga,Y-folga)&&!soli(X+folga,Y+folga)&&!soli(X-folga,Y+folga)&&!soli(X+folga,Y-folga))return{x:X,y:Y}}return{x,y}}
const CANTOS=[[6.5,4.5],[W-6.5,4.5],[6.5,H-4.5],[W-6.5,H-4.5]];
function armaObj(){
 G.sup=null;G.t0=0;G.dor=0;if(G.masm){G.obj=null;if(G.type==='covil'&&!faixa)faixa={t:'Covil',s:LUGARES.covil[1],a:0,d:2.4};return}if(!combate()){G.obj=null;return}
 const k=G.gaiola?'resgatar':G.type==='covil'?'limpar':objsF(ph())[salaN()],o=G.obj={k,t:0,cd:1.6,ok:0},i=ph();
 if(k==='limpar'||k==='tempestade')o.ok=1;
 if(k==='resistir'){o.T=o.falta=24+Math.min(16,i*.5);G.ondas=[G.ondas[0]]}
 if(k==='cacar')G.ondas=[G.ondas[0],['*','*']];
 if(k==='destruir'){o.pts=shuf(CANTOS).slice(0,i>19?4:3).map(([x,y])=>livrePerto(x,y));o.tot=o.pts.length;for(const q of o.pts)nascer('selo',q.x,q.y,.8);G.ondas=[G.ondas[0]]}
 if(k==='acender'){o.pts=(i>9?CANTOS:shuf(CANTOS).slice(0,3)).map(([x,y])=>({...livrePerto(x,y),q:0,on:0}));G.ondas=[G.ondas[0]]}
 if(k==='levar'){o.altar=livrePerto(W/2,3.4);o.pts=shuf([[6.5,4.5],[W-6.5,4.5],[6.5,H-4.5],[W-6.5,H-4.5]]).slice(0,i>14?3:2).map(([x,y])=>({...livrePerto(x,y),na:0,fim:0}));G.ondas=[G.ondas[0]]}
 if(k==='tempestade'){o.x=W/2;o.y=H/2+1;o.r=3.3;o.frio=0;o.a=rnd(0,6)}
 if(k==='resgatar'){o.x=W/2;o.y=4.5;o.q=0;for(let y=2;y<6;y++)for(let x=VX0-1;x<=VX1;x++)if(G.map[y][x]!=='#'||y>2)G.map[y][x]='.'}
 for(const q of[...(o.pts||[]),o.altar].filter(Boolean)){const c=G.map[q.y|0];if(c)c[q.x|0]='.'}
 if(G.room>3&&k!=='resgatar'&&G.type!=='covil'&&R(100)<26){const L=Object.keys(SURP).filter(s=>!(s==='relampago'&&k!=='limpar')&&!(s==='enxame'&&(k==='resistir'||k==='levar'))&&!(s==='gigantes'&&k!=='limpar'&&k!=='tempestade'));G.sup=pick(L);
  if(sup('enxame'))G.ondas=G.ondas.map(l=>l.flatMap(x=>x==='*'?[x]:[x,x]).slice(0,10));if(sup('gigantes'))G.ondas=G.ondas.map(l=>l.slice(0,Math.max(1,Math.ceil(l.length/2))))}
 if(!faixa||salaN()){const s=G.sup&&SURP[G.sup];faixa=G.type==='covil'?{t:'Covil',s:LUGARES.covil[1],a:0,d:2.4}:{t:OBJ[k].n,s:s?s[0]+'. '+s[1]:OBJ[k].d,h:k==='tempestade'?TEMPO_[realm()][0]:'',a:0,d:s?3:2.2}}}
/* chama reforço enquanto o objetivo não acaba */
function reforco(n,pausa,dt){const o=G.obj;if(G.ondas.length)return;const L=vivos().filter(e=>e.k!=='selo').length+G.foes.filter(e=>e.nasce>0&&e.k!=='selo').length;if(L>=n){o.cd=Math.max(o.cd,.7);return}if((o.cd-=dt)<=0){o.cd=pausa;const m=Math.min(3,n-L);for(let i=0;i<m;i++)nasceu(nascer(pick(PH().pool),undefined,undefined,.6+i*.15))}}
/* ajustes de quem nasce, conforme a surpresa da sala */
function nasceu(e){if(!e||e.k==='selo')return e;if(sup('enxame')){e.hp=e.max*=.5;e.esc*=.86}if(sup('gigantes')){e.hp=e.max*=2.3;e.esc*=1.42;e.r*=1.3;e.pm*=1.6;e.gig=1}return e}
function marcaAlvo(e){const o=G.obj;o.m=e;e.el=pick(Object.keys(ELITE));e.marca=1;e.hp=e.max*=2.6;e.pm*=1.7;e.esc*=1.25;e.r*=1.15;if(e.el==='blindado')e.cs+=2;texto(e.x,e.y-1.6,'MARCADO','#ffd84a',1.2)}
/* acabou: quem sobrou foge numa nuvem */
function fogem(){for(const e of G.foes){if(boss(e))continue;cancela(e);efeito({k:'fumo',x:e.x,y:e.y,r:1.1,c:'#1a1030',d:.8});faiscas(e.x,e.y,12,['#cbbdff','#fff'],6);G.ash++;meta.ash++}G.foes=G.foes.filter(boss);G.golpes=G.golpes.filter(h=>h.heroi);G.balas=G.balas.filter(b=>b.heroi);G.ondas=[]}
function cumpre(t='OBJETIVO CUMPRIDO'){const o=G.obj;if(o.ok)return;o.ok=1;const p=G.p,m=Math.round((40+ph()*9)*(1+eq('moedas')/100)/5)*5;fogem();G.gold+=m;xp(4+(ph()/8|0));calor(4);toca('level');treme(.5);onda(p.x,p.y,6,'#ffe27a',.7);texto(p.x,p.y-1.8,t,'#ffe27a',1.35);texto(p.x,p.y-1.1,'+'+Nu(m)+' moedas','#ffd84a',1);
 if(R(100)<38)depois(.3,()=>G.itens.push({k:'eq',it:novoItem({sorte:.25}),x:clamp(p.x+rnd(-1,1),1.4,W-1.4),y:clamp(p.y-1,1.6,H-1.5),z:.4,vx:rnd(-2,2),vy:-2,vz:7,t:0}))}
function passoObj(dt){
 const o=G.obj,p=G.p;if(G.espera)return;if(!G.limpa){G.t0+=dt;G.tf+=dt}if(!o||G.limpa||p.est==='morto')return;o.t+=dt;const i=ph();
 if(sup('fornalha'))ganhaBrasa(55*CAL()*dt);
 if(o.k==='resistir'&&!o.ok){if(o.t>1.2)o.falta-=dt;reforco(3+Math.min(3,(o.t/9|0)+(i>14)),1.5,dt);if(o.falta<=0)cumpre('VOCÊ RESISTIU')}
 if(o.k==='cacar'&&o.m&&o.m.hp<=0)cumpre('ALVO DERRUBADO');
 if(o.k==='destruir'&&!o.ok){const n=G.foes.filter(e=>e.k==='selo').length;if(n<o.tot-(o.q||0)){o.q=o.tot-n;treme(.5);aviso(n?`Selo quebrado. ${n===1?'Falta 1':'Faltam '+n}.`:'')}reforco(2+(i>9)+(i>24),3.2,dt);if(!n&&o.t>1)cumpre('SELOS QUEBRADOS')}
 if(o.k==='acender'&&!o.ok){for(const b of o.pts){if(b.on)continue;const d=dist(b,p);if(d<1.25){b.q+=dt/1.15;if(Math.random()<dt*18)faiscas(b.x,b.y-.7,1,['#d9c4ff','#8a4dff'],3)}else b.q=Math.max(0,b.q-dt*.35);if(b.q>=1){b.on=1;toca('viva');onda(b.x,b.y,3,'#8a4dff',.5);explode(b.x,b.y,2.2,danoArma()*1.4,'#8a4dff',{heroi:1,som:0});const n=o.pts.filter(b=>!b.on).length;if(n)aviso(n===1?'Falta 1 cristal.':`Faltam ${n} cristais.`)}}
  reforco(3+(i>14),2.4,dt);if(o.pts.every(b=>b.on))cumpre('TUDO ACESO')}
 if(o.k==='levar'&&!o.ok){const c=o.pts.find(b=>b.na);if(c){c.x=p.x;c.y=p.y;p.lentoT=0;if(p.est==='dor'){c.na=0;const q=livrePerto(p.x,p.y);c.x=q.x;c.y=q.y;c.cd=.7;texto(p.x,p.y-1.6,'O ORBE CAIU','#ff8a5a',1);toca('metal')}else if(dist(p,o.altar)<1.3){c.na=0;c.fim=1;toca('viva');onda(o.altar.x,o.altar.y,3,'#a878ff',.5);faiscas(o.altar.x,o.altar.y-.6,30,['#fff','#a878ff'],8);const n=o.pts.filter(b=>!b.fim).length;if(n)aviso(n===1?'Falta 1 orbe.':`Faltam ${n} orbes.`)}}
  else for(const b of o.pts){if(b.cd>0)b.cd-=dt;if(!b.fim&&!(b.cd>0)&&dist(b,p)<.8){b.na=1;toca('item');texto(p.x,p.y-1.6,'LEVE AO ALTAR','#ffb01f',1);break}}
  reforco(3+(i>14),2.2,dt);if(o.pts.every(b=>b.fim))cumpre('ALTAR ACESO')}
 if(o.k==='tempestade'){o.a+=dt*.32;const X=W/2+Math.cos(o.a)*5.4,Y=H/2+.6+Math.sin(o.a*1.7)*2.6,k=Math.min(1,dt*1.2);o.x+=(X-o.x)*k;o.y+=(Y-o.y)*k;const fora=dist(o,p)>o.r;o.frio=clamp(o.frio+(fora?dt/2.4:-dt*1.3),0,1);if(o.frio>=1){o.frio=.35;atingir({dano:harm(.7),cor:'rubro',cenario:1,ang:angDe(p,o)});texto(p.x,p.y-1.6,'VOLTE PARA O CALOR','#bfe8ff',1)}if(!fora)ganhaBrasa(14*CAL()*dt)}
 if(o.k==='resgatar'&&!o.ok&&!G.ondas.length&&!G.foes.length&&o.t>1){if(dist(o,p)<1.9){o.q+=dt/1.1;if(Math.random()<dt*16)faiscas(o.x+rnd(-.6,.6),o.y-.6,1,['#ffe27a','#fff'],3)}if(o.q>=1){o.ok=1;soltaPreso()}}}
/* para onde ir agora: seta na tela, dica e robô de teste */
function destinos(){const o=G.obj;if(!o||G.limpa||G.espera)return[];if(o.k==='acender')return o.pts.filter(b=>!b.on);if(o.k==='levar'){return o.pts.some(b=>b.na)?[o.altar]:o.pts.filter(b=>!b.fim)}if(o.k==='tempestade')return dist(o,G.p)>o.r-.4?[o]:[];if(o.k==='destruir')return G.foes.filter(e=>e.k==='selo');if(o.k==='cacar')return o.m&&o.m.hp>0?[o.m]:[];if(o.k==='resgatar')return!G.foes.length&&!G.ondas.length?[o]:[];return[]}
/* linha do objetivo no alto da tela: [ícone, texto, barra de 0 a 1 ou nada] */
function linhaObj(){if(G.masm&&!G.limpa&&!G.espera&&combate()){const n=G.foes.length+(soG()?GR.falta|0:G.ondas.flat().length);return n?linhaMasm(n):null}const o=G.obj;if(!o||G.limpa||G.espera)return null;const D=OBJ[o.k],r=G.foes.length+G.ondas.flat().length;
 if(o.k==='limpar')return sup('relampago')?['tempo',`Derrote todos. ${Math.max(0,Math.ceil(40-G.t0))} s para o prêmio`,clamp(1-G.t0/40,0,1)]:[D.i,`Derrote todos: ${r}`];
 if(o.k==='resistir')return[D.i,`Resista ${Math.max(0,Math.ceil(o.falta))} s`,clamp(1-o.falta/o.T,0,1)];
 if(o.k==='cacar')return[D.i,o.m?`Derrube o marcado: ${FOES[o.m.k].n}`:'O alvo está chegando',o.m?clamp(o.m.hp/o.m.max,0,1):undefined];
 if(o.k==='destruir'){const n=G.foes.filter(e=>e.k==='selo').length;return[D.i,`Quebre os selos: ${o.tot-n} de ${o.tot}`,(o.tot-n)/o.tot]}
 if(o.k==='acender'){const n=o.pts.filter(b=>b.on).length;return[D.i,`Acenda os cristais: ${n} de ${o.pts.length}`,(n+Math.max(0,...o.pts.filter(b=>!b.on).map(b=>b.q)))/o.pts.length]}
 if(o.k==='levar'){const n=o.pts.filter(b=>b.fim).length;return[D.i,o.pts.some(b=>b.na)?'Leve o orbe ao altar':`Pegue os orbes: ${n} de ${o.pts.length}`,n/o.pts.length]}
 if(o.k==='tempestade')return[D.i,o.frio>.02?`${TEMPO_[realm()][0]}: volte para o calor`:`${TEMPO_[realm()][0]}. Restam ${r}`,1-o.frio];
 if(o.k==='resgatar')return[D.i,r?`Derrote os carcereiros: ${r}`:'Fique perto da gaiola',r?undefined:o.q]}
/* ================= DESENHO ================= */
FOES.selo={n:'Selo',hp:7,g:6};IA.selo={v:0,a:0,cd:99,r:.46,fixo:1,*f(){yield 1}};
ART.selo=(f,e)=>{const h=bob(700,2),X=PH().c,K=mistura(X,'#0b0a0d',.6);el(50,90,30,8,'#07060966');poly([[30,92],[38,70],[62,70],[70,92]],lg(30,70,70,92,'#8a86a8','#3a3658'));for(const k of[-1,1])pa(`M${50+k*18} 74Q${50+k*40} 60 ${50+k*34} 30`,'#6a6690',6);poly([[50,-6+h],[74,30+h],[50,74+h],[26,30+h]],lg(26,0,74,74,mistura(X,'#ffffff',.55),X,K));poly([[50,-6+h],[50,74+h],[26,30+h]],'#ffffff44');poly([[50,8+h],[62,30+h],[50,56+h],[38,30+h]],'#0b0a0daa');pathIcon('chefe',50,30+h,16,'#fff')};
/* prato de ferro com fogo: apagado, pegando e aceso */
const braseiro=on=>temV()?assaV(`Tbras${on}|${C}`,C/100,()=>{const p=PD('#4c4a5a'),u=ACO('#b88a3c',.3);cone([0,.1,0],.1,.36,.3,.03,p);cone([0,.24,0],.06,.27,.24,.02,p);anel([0,.31,0],.23,.018,u);for(let i=0;i<4;i++){const a=i*1.571+.78;cap([Math.sin(a)*.22,.3,Math.cos(a)*.22],[Math.sin(a)*.17,.52,Math.cos(a)*.17],.02,.008,u)}osso([0,.24,0],[0,0,0],()=>cristalV(.62,on))}):assa(`Tbras${on}|${C}`,C/100,()=>{el(50,92,26,7,'#07060966');pa('M34 92L44 62M66 92L56 62M50 92V62','#4a4664',6);poly([[14,44],[86,44],[72,68],[28,68]],lg(14,44,86,68,'#a29cc0','#5a5478','#2a2642'));rr(10,38,80,9,4,lg(10,0,90,0,'#c8c2e0','#6a6488'));for(let i=0;i<5;i++)el(30+i*10,38,8,5,on?['#ff7a2a','#ffd34d'][i%2]:['#3a2a34','#5a4450'][i%2])});
const altar_=()=>assa(`Taltar|${realm()}|${C}`,C*1.5/100,()=>{const T=th();el(50,92,46,9,'#07060966');rr(8,72,84,20,4,lg(8,72,92,92,T[3],T[2]));rr(18,56,64,18,4,lg(18,56,82,74,T[4],T[2]));rr(28,40,44,18,4,lg(28,40,72,58,T[3],T[4]));el(50,40,24,8,'#1a0a1e');el(50,40,18,5.500,'#4a1a1a');pathIcon('aliado',50,82,15,T[5]);for(const k of[-1,1]){rr(50+k*38-4,34,8,40,2,T[4]);el(50+k*38,32,6,6,T[5])}});
const gaiola_=()=>assa(`Tgaiola|${C}`,C*1.75/100,()=>{for(let i=0;i<7;i++)rr(18+i*10,20,4,68,2,lg(18+i*10,0,22+i*10,0,'#c8c2e0','#5a5478'));rr(12,84,76,10,4,lg(12,84,12,94,'#a29cc0','#3a3658'));pa('M14 24Q16 -4 50 -6Q84 -4 86 24z',lg(14,-6,86,24,'#c8c2e0','#5a5478','#2a2642'));el(50,-10,6,6,'#ffd86a');rr(42,48,16,16,3,'#ffd86a');el(50,55,3,3,'#3a1a0a')});
function anelQ(x,y,r,q,c){const X=x*C,Y=y*C;g.lineCap='round';g.strokeStyle='#070609aa';g.lineWidth=C*.14;g.beginPath();g.ellipse(X,Y,r*C,r*C*.62,0,0,7);g.stroke();g.strokeStyle=c;g.lineWidth=C*.08;g.beginPath();g.ellipse(X,Y,r*C,r*C*.62,0,-1.57,-1.57+6.283*q);g.stroke()}
function chaoObj(){const o=G.obj;if(!o)return;
 if(o.k==='acender')for(const b of o.pts)if(!b.on){g.globalAlpha=.55;anelQ(b.x,b.y+.12,1.25,0,'#fff');g.globalAlpha=1;g.setLineDash([C*.18,C*.14]);g.strokeStyle='#a878ff';g.lineWidth=C*.04;g.beginPath();g.ellipse(b.x*C,(b.y+.12)*C,1.25*C,.78*C,0,0,7);g.stroke();g.setLineDash([]);if(b.q>0)anelQ(b.x,b.y+.12,1.25,b.q,'#d9c4ff')}
 if(o.k==='levar'&&!G.limpa){g.setLineDash([C*.18,C*.14]);g.strokeStyle='#a878ff';g.lineWidth=C*.04;g.beginPath();g.ellipse(o.altar.x*C,(o.altar.y+.15)*C,1.3*C,.8*C,0,0,7);g.stroke();g.setLineDash([])}
 if(o.k==='resgatar'&&!o.ok){anelQ(o.x,o.y+.1,1.5,o.q,'#ffe27a')}
 if(o.k==='tempestade'&&!G.limpa){const X=o.x*C,Y=o.y*C,R0=o.r*C*(1+.012*Math.sin(tR*4)),c=TEMPO_[realm()][1];g.save();g.fillStyle=(()=>{const q=g.createRadialGradient(X,Y,R0*.1,X,Y,R0);q.addColorStop(0,'#ff9a3a2e');q.addColorStop(.85,'#ff9a3a1c');q.addColorStop(1,'#ff9a3a55');return q})();g.beginPath();g.arc(X,Y,R0,0,7);g.fill();g.lineWidth=C*.07;g.strokeStyle='#ffc46a';g.stroke();for(let i=0;i<14;i++){const a=i*TAU/14+tR*.25;flame(X+Math.cos(a)*R0,Y+Math.sin(a)*R0+C*.08,C*.13,tR*1000+i*90,'trovejante')}
  g.beginPath();g.rect(0,0,W*C,H*C);g.arc(X,Y,R0,0,TAU,true);g.clip();g.fillStyle=c;g.globalAlpha=.13;g.fillRect(0,0,W*C,H*C);g.globalAlpha=.55;g.strokeStyle=c;g.lineWidth=C*.025;g.beginPath();for(let i=0;i<54;i++){const q=(tR*(.7+hsh(i,3)*.6)+hsh(i,5))%1,x=((hsh(i,7)*1.3-q*.3)*W)*C,y=(q*1.2-.1)*H*C;g.moveTo(x,y);g.lineTo(x+C*.2,y-C*.5)}g.stroke();g.restore();luz(o.x,o.y,o.r*1.5,'#ffb46a',.7)}}
/* o que tem altura entra na fila de profundidade */
function coisasObj(L){const o=G.obj;if(!o)return;
 if(o.k==='acender')for(const b of o.pts)L.push([b.y,()=>{sombra(b.x,b.y,.3);poeS(braseiro(b.on),b.x,b.y+.1);if(b.on||b.q>0){const k=b.on?1:b.q;flame(b.x*C,(b.y-.42)*C,C*.42*k,tR*1000+b.x*99,'arcano');luz(b.x,b.y,3.6*k,'#a878ff',.9)}}]);
 if(o.k==='levar'){const a=o.altar,n=o.pts.filter(b=>b.fim).length;L.push([a.y,()=>{sombra(a.x,a.y,.6);poeS(altar_(),a.x,a.y+.15);if(n){flame(a.x*C,(a.y-.6)*C,C*(.3+.16*n),tR*1000,'arcano');luz(a.x,a.y,3+n,'#a878ff',.9)}}]);for(const b of o.pts)if(!b.fim)L.push([b.y+(b.na?.02:0),()=>{const h=b.na?1.05:.12+Math.sin(tR*3+b.x)*.05,x=b.x*C,y=(b.y-h)*C;if(!b.na)sombra(b.x,b.y,.24);glow(x,y,C*.8,'#8a4dff',.7);flame(x,y+C*.08,C*.34,tR*1000+b.y*70,'arcano');el(x,y,C*.2,C*.18,rg(x,y,C*.2,'#f4ecff','#9a62ff','#3c1a8a'));luz(b.x,b.y-h,2.4,'#a878ff',.9)}])}
 if(o.k==='resgatar'&&G.gaiola)L.push([o.y+.2,()=>{sombra(o.x,o.y,.7);if(!o.ok){const q=spNpc(G.gaiola,0);poeS(q,o.x,o.y+.05)}if(!o.ok)poeS(gaiola_(),o.x+(o.q>0&&mexe()?Math.sin(tR*50)*.03:0),o.y+.2);luz(o.x,o.y,2.4,'#ffe27a',.6)}])}
/* setas em volta do herói para o que está longe, e marca sobre o alvo da caçada */
function setasObj(){if(op.seta!==false)setasFora();const p=G.p,S=G.portas&&G.portas[0]?[G.portas[0]]:[];for(const d of[...destinos().slice(0,4),...S]){const q=dist(d,p),X=p.x*C,Y=(p.y-.3)*C;if(q<3.4)continue;const a=Math.atan2(d.y-p.y,d.x-p.x),r=C*(1.55+.08*Math.sin(tR*6));g.save();g.translate(X+Math.cos(a)*r,Y+Math.sin(a)*r);g.rotate(a);poly([[C*.28,0],[-C*.14,-C*.2],[-C*.05,0],[-C*.14,C*.2]],'#070609');poly([[C*.2,0],[-C*.09,-C*.13],[-C*.02,0],[-C*.09,C*.13]],'#ffd34d');g.restore()}
 const m=G.obj&&G.obj.m;if(m&&m.hp>0&&!m.some){const y=(m.y-m.esc*1.15-.35+Math.sin(tR*5)*.06)*C;pathIcon('alvo',m.x*C,y,C*.56,'#070609');pathIcon('alvo',m.x*C,y,C*.46,'#ffd34d')}}
