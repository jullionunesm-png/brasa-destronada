/* Coroa Partida: o mundo contínuo. Todas as áreas já existem num mapa só, feito a partir de G.semente;
   cada uma só é montada e pintada quando está para aparecer. Dentro de uma área as contas continuam em blocos de 0 a W e 0 a H;
   ao atravessar uma passagem, tudo é deslocado junto (desloca) e ninguém percebe a troca.
   a = {id, n (número da área principal, 1 a 160), tipo, x, y (lugar na grade), l:{n,s,l,o} (vizinhas), lado, sec, est (estado), chao (pintura)} */
const PASX=W+6, PASY=H+6, DR={n:[0,-1],l:[1,0],s:[0,1],o:[-1,0]}, OPO={n:'s',s:'n',l:'o',o:'l'};
/* lugares sem luta: não trancam e ficam prontos na chegada */
const QUIETA=[...SP,'secreta','memoria','acampamento'];
let mundo=null, calado=0;
const sorteador=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
/* roda fn com sorteio fixo: a mesma semente dá sempre o mesmo lugar */
function comSemente(s,fn){const o=Math.random;Math.random=sorteador(s);try{return fn()}finally{Math.random=o}}
function geraMundo(s){if(G&&G.masm)return geraMasm(s);return comSemente(s,()=>{const id={},pos=new Map(),k=(x,y)=>x+','+y;let x=0,y=0,d=1,h=1+R(3),v=0;
 const poeA=(a)=>{id[a.id]=a;pos.set(k(a.x,a.y),a);return a},liga=(a,b)=>{for(const q in DR)if(a.x+DR[q][0]===b.x&&a.y+DR[q][1]===b.y){a.l[q]=b.id;b.l[OPO[q]]=a.id}};
 let ant=null;for(let n=1;n<=ROOMS;n++){const a=poeA({id:n,n,x,y,l:{},tipo:n%4===0?'chefe':pick(FS)});if(ant)liga(ant,a);ant=a;if(h>0){x+=d;h--;if(!h)v=2}else{y--;if(!--v){d=pick([-1,1]);h=1+R(3)}}}
 /* desvios: cada fase tem um lugar de serviço e um de conteúdo; às vezes, um segredo atrás de uma parede rachada */
 let nid=1000,saco=[];const EX=['covil','memoria','acampamento','covil','memoria'];
 for(let i=0;i<PHASES.length;i++){if(!saco.length)saco=shuf(SP);const T=[i?saco.pop():'fonte',EX[i%5]];if(R(100)<50)T.push('secreta');
  for(const t of T){const L=[];for(let j=1;j<4;j++){const a=id[i*4+j];for(const q in DR)if(!a.l[q]&&!pos.has(k(a.x+DR[q][0],a.y+DR[q][1])))L.push([a,q])}if(!L.length)continue;const[a,q]=pick(L);liga(a,poeA({id:++nid,n:a.n,x:a.x+DR[q][0],y:a.y+DR[q][1],l:{},tipo:t,lado:1,sec:t==='secreta'}))}}
 /* mais um lugar por fase. Vem depois e com sorteio próprio, para as partidas já guardadas não mudarem de caminho */
 const EX2=['acampamento','covil','evento','covil','loja'];comSemente(s^0x51ED27,()=>{for(let i=0;i<PHASES.length;i++){const L=[];for(let j=1;j<4;j++){const a=id[i*4+j];for(const q in DR)if(!a.l[q]&&!pos.has(k(a.x+DR[q][0],a.y+DR[q][1])))L.push([a,q])}if(!L.length)continue;const[a,q]=pick(L);liga(a,poeA({id:2000+i,n:a.n,x:a.x+DR[q][0],y:a.y+DR[q][1],l:{},tipo:EX2[i%5],lado:1,sec:false}))}});
 return{s,id}})}
const AQ=()=>mundo.id[G.area], feita=i=>G.feitas.includes(i), achada=i=>G.achadas.includes(i);
/* a passagem existe e pode ser usada um dia (não é segredo escondido nem caminho anterior ao começo da partida) */
const vale=(a,d)=>{const b=mundo.id[a.l[d]];return!!b&&!(b.sec&&!achada(b.id))&&!(b.n<G.ini&&!b.lado)};
const aberta=d=>{const a=AQ();return!!a&&!!a.l[d]&&vale(a,d)&&(!!G.portas||QUIETA.includes(G.type)||!!G.espera&&feita(a.l[d]))};
/* corredor entre duas áreas: 4 blocos de largura em pé, 3 deitado */
const vao=(x,y)=>x>=VX0&&x<VX1?(y<1?y>=-5&&aberta('n'):y>=H-1&&y<H+3&&aberta('s')):y>=VY0&&y<VY1?(x<1?x>=-4&&aberta('o'):x>=W-1&&x<W+4&&aberta('l')):false;
const BOCA={n:[W/2,.5],s:[W/2,H-.5],l:[W-.5,VYM],o:[.5,VYM]};
/* ================= ESTADO DE CADA ÁREA ================= */
const EST=['map','foes','objs','ondas','obj','npcs','sup','gaiola','room','type','area','limpa','portas','poças','golpes','balas','vento','prox','espera','t0','dor','secreta','ev','vitrine','ponto','faixaA','mec','mar'];
const tiraEst=()=>{const o={};for(const k of EST)o[k]=G[k];return o}, poeEst=e=>{for(const k of EST)G[k]=e[k]};
function comEst(a,fn){if(a.id===G.area)return fn();const s=tiraEst();poeEst(a.est);try{return fn()}finally{a.est=tiraEst();poeEst(s)}}
function limpaSala(){Object.assign(G,{portas:null,golpes:[],balas:[],foes:[],objs:[],poças:[],ondas:[],vento:null,limpa:0,obj:null,npcs:[],sup:null,secreta:0,gaiola:null,espera:0,t0:0,dor:0,ponto:null,faixaA:null,prox:.7,mec:null,mar:null})}
/* paredes rachadas na boca de um segredo ainda não achado */
function racha(a){for(const d in a.l){const b=mundo.id[a.l[d]];if(!b.sec||achada(b.id))continue;if(d==='n'||d==='s')for(let x=VX0;x<VX1;x++)G.map[d==='n'?0:H-1][x]='%';else for(let y=VY0;y<VY1;y++)G.map[y][d==='o'?0:W-1]='%'}}
function achaSegredo(j,i){const a=AQ();for(const d in a.l){const b=mundo.id[a.l[d]];if(!b.sec||achada(b.id))continue;if(d==='n'&&j===0||d==='s'&&j===H-1||d==='o'&&i===0||d==='l'&&i===W-1){G.achadas.push(b.id);for(const[y,x]of d==='n'||d==='s'?[0,1,2,3].map(x=>x+VX0).map(x=>[d==='n'?0:H-1,x]):[0,1,2].map(y=>y+VY0).map(y=>[y,d==='o'?0:W-1]))G.map[y][x]='#';conta('segredo');aviso('Você achou uma passagem secreta!');toca('viva');if(G.portas)G.portas=saidas();if(typeof abreNoChao==='function')abreNoChao(a,d);return}}}
/* monta o lugar: paredes, barris, objetivo e, se "antes", a primeira onda já parada esperando */
function montaSala(type,antes){const a=AQ(),chefe=type==='chefe'&&ehChefe(G.room)&&PH().key,quieta=QUIETA.includes(type);
 comSemente(mundo.s^a.id*7919,()=>{let n=0;do arena(chefe,quieta);while(!conexa()&&++n<60);if(n>=60)arena(chefe,true);
  if(!quieta){const q=tec('barril')?9:chefe?3:5;for(let i=0,k=0;i<q&&k<90;k++){const x=1+R(W-2),y=2+R(H-4);if(G.map[y][x]==='.'&&longe(x,y,3)&&!naBoca(x,y)){G.objs.push({id:uid++,n:i,x:x+.5,y:y+.5,vx:0,vy:0,hp:1});i++}}}});
 racha(a);const us=(G.usados||[]).includes(a.id);
 if(type==='secreta'&&!us)for(const x of[-5,0,5])G.map[VY0-1][W/2+x]='T';
 if(quieta&&type!=='secreta'&&type!=='acampamento')G.ponto={k:type,x:W/2,y:VYM-1,us:us?1:0};if(type==='acampamento')G.ponto={k:type,x:W/2,y:VYM,us:1};
 if(quieta&&type==='evento')G.ev=!G.saved[realm()]&&R(10)<8?realm():8+R(2);
 if(antes&&feita(a.id)){G.limpa=1;G.portas=saidas();if(!quieta)G.objs=G.objs.slice(0,2);return chefe}
 if(G.masm)G.gaiola=null;else if(typeof antesDaSala==='function')antesDaSala(quieta||chefe||a.lado);
 if(quieta){if(type==='acampamento')gente();return chefe}
 if(antes)G.espera=1;if(soG())return chefe;/* os inimigos chegam de quem lidera */
 if(!chefe){G.ondas=type==='covil'?ondasCovil():ondasDe(G.room);const f=faixa;if(antes){faixa=null;armaObj();G.faixaA=faixa;faixa=f;if(G.ondas.length)soltaOnda();for(const e of G.foes){e.nasce=0;e.cd=rnd(.9,1.9)}}}
 return chefe}
const ondasCovil=()=>{const p=PH().pool,n=2+Math.min(3,ph()/12|0);return[[...Array(n+1)].map(()=>pick(p)),[...Array(n)].map(()=>pick(p))]};
/* prepara uma vizinha sem mexer em nada do que está na tela */
function prepara(b){if(b.est)return;const s=tiraEst(),A=[fx,faixa,avisoTxt,agenda,G.p,G.scr];calado=1;fx=[];agenda=[];
 try{poeEst({});G.area=b.id;G.room=b.n;G.type=b.tipo;limpaSala();const d=Object.keys(b.l).find(d=>b.l[d]===s.area)||'s';G.p={...heroiNovo(),x:BOCA[d][0],y:BOCA[d][1]};montaSala(b.tipo,1);b.est=tiraEst()}
 finally{[fx,faixa,avisoTxt,agenda,G.p,G.scr]=A;calado=0;poeEst(s)}}
/* a missão de resgate mudou o que há nas vizinhas ainda não visitadas */
function esqueceVizinhas(){const a=AQ();for(const d in a.l){const b=mundo.id[a.l[d]];if(!feita(b.id)&&!b.lado){b.est=null;b.chao=null}}}
/* ================= ANDAR PELO MUNDO ================= */
/* o caminho para a próxima área principal que falta: devolve a direção */
function rota(){const a=AQ(),q=[[a,null]],v=new Set([a.id]);while(q.length){const[b,d0]=q.shift();if(b.id!==a.id&&!b.lado&&!feita(b.id)&&b.n>=G.ini)return d0;for(const d in b.l)if(vale(b,d)&&!v.has(b.l[d])){v.add(b.l[d]);q.push([mundo.id[b.l[d]],d0||d])}}return null}
/* saídas que interessam: a do caminho principal vem primeiro */
function saidas(){const a=AQ(),r=rota(),L=[];for(const d in a.l){if(!vale(a,d))continue;const b=mundo.id[a.l[d]];if(d!==r&&feita(b.id))continue;const q={d,x:BOCA[d][0],y:BOCA[d][1],t:b.tipo,id:b.id,lado:b.lado?1:0};d===r?L.unshift(q):L.push(q)}return L}
/* a área acabou: as barreiras caem */
function abrePortas(){if(emG()&&!GR.abre&&!QUIETA.includes(G.type)&&!feita(G.area)){prontoG();return}const nova=!feita(G.area);G.limpa=1;if(nova){G.feitas.push(G.area);if(!AQ().lado&&!G.masm)npcSala()}const tinha=G.portas;G.portas=saidas();if(!tinha)toca('porta');guardaP()}
const guardaP=()=>{if(typeof salvaPartida==='function'&&!naoSalva&&!G.masm)salvaPartida(G.type)};
function desloca(dx,dy){const p=G.p;for(const o of[p,cam,...bits,...G.itens,...G.allies]){o.x+=dx;o.y+=dy}for(const f of fx){if(f.x!==undefined){f.x+=dx;f.y+=dy}if(f.X!==undefined){f.X+=dx;f.Y+=dy}}}
/* passa para a vizinha: quem sai fica guardado como está */
let a0A=-1;/* andar de onde se veio */
function atravessa(d){const a=AQ(),b=mundo.id[a.l[d]];if(!b)return;a0A=a.andar;prepara(b);a.est=tiraEst();G.allies=G.allies.filter(q=>!q.tw);a.est.golpes=[];a.est.balas=[];a.est.poças=[];poeEst(b.est);b.est=null;desloca(-DR[d][0]*PASX,-DR[d][1]*PASY);zonas=[];campo=null;G.t_laser=G.t_meteoro=G.t_vento=undefined;G.vento=null;
 if(typeof trocouArea==='function')trocouArea(a,b);chega(b)}
function chega(b){const nova=!feita(b.id);if(nova&&!b.lado&&G.tfF!==ph()&&(G.room-1)%4===0){G.tf=0;G.tfF=ph()}
 if(G.masm){if(nova&&!b.lado&&a0A!==b.andar)faixa=faixaMasm(b)}else if(nova&&!b.lado&&(b.n-1)%4===0)faixa=faixaFase();
 if(QUIETA.includes(G.type)){if(nova){if(!G.masm||b.lado)faixa={t:LUGARES[G.type][0],s:LUGARES[G.type][1],a:0,d:2.4};conta('lugar')}abrePortas()}else if(!nova)G.portas=saidas();else guardaP()}
const faixaFase=()=>({t:PH().n,s:PH().lore,h:REALMS[realm()].n+', fase '+(ph()+1),a:0,d:3.6});
const LUGARES={loja:['Loja','Alguém ainda vende, mesmo em guerra.'],fonte:['Fonte de magia','Chegue perto da fonte para se curar.'],forja:['Forja','O carvão continua quente.'],evento:['Encontro','Tem alguém aqui.'],santuario:['Santuário','Um poder espera por dono.'],secreta:['Sala secreta','Só um dos três baús pode ser aberto.'],memoria:['Memória do rei','Este lugar lembra de você.'],acampamento:['Acampamento','Gente do seu reino se esconde aqui.'],covil:['Covil','Campeões guardam um tesouro.'],chefe:['Vilão','']};
/* a luta começa quando o herói está mesmo dentro */
function comeca(){const p=G.p,fora=p.x<1.5||p.x>W-1.5||p.y<1.8||p.y>H-1.6;G.espera=0;G.t0=0;G.dor=0;if(fora){p.x=clamp(p.x,1.7,W-1.7);p.y=clamp(p.y,2,H-1.9);onda(p.x,p.y,1.6,corH(),.4)}
 aoEntrar();const chefe=G.type==='chefe'&&PH().key;if(chefe)chamaVilao(chefe);else{if(G.faixaA)faixa=G.faixaA;for(const e of G.foes){if(e.k!=='selo')texto(e.x,e.y-e.esc-.2,'!','#ffd34d',1.3);e.cd=Math.max(e.cd,.7)}}
 toca('nasce');if(!G.quente&&!G.masm)cenaEntrada()}
function chamaVilao(k){nascer(k,W/2,5,0);const b=G.foes[G.foes.length-1];if(b)b.nasce=2.2;armaMec();meta.vil=meta.vil||{};meta.vil[ph()]=1;faixa={t:FOES[k].n,s:PH().q,b:1,a:0,d:2.6};toca('boss')}
/* escudo e torres de quem está entrando numa luta */
function aoEntrar(){if(!feita(G.area))uni('sala');G.shield=has('escudo')+eq('escudo')+(aff('crosta')?1:0)+G.bonus;G.bonus=0;G.allies=G.allies.filter(a=>!a.tw);while(G.allies.length<Math.min(3,G.crias))G.allies.push(aliada());
 for(let i=0;i<Math.min(3,G.torres+(aff('torre')?1:0));i++)G.allies.push(torre(W/2+[-5,5,0][i]+.5,VYM+[2,2,0][i]));for(const a of G.allies)if(a.tw&&G.map[a.y|0][a.x|0]!=='.')G.map[a.y|0][a.x|0]='.'}
/* chamada a cada passo; devolve verdadeiro se trocou de área */
function passoMundo(dt){const p=G.p;if(emG()&&G.espera&&hostG()&&dentroG())comecaG();if(p.est==='morto')return false;const d=p.x<-3?'o':p.x>W+3?'l':p.y<-4?'n':p.y>H+2?'s':null;if(d){if(emG()){cruzaG(d);return hostG()}atravessa(d);return true}
 if(G.espera){for(const e of G.foes)if(e.k!=='selo'&&dist(e,p)<11){const a=angDe(e,p);e.f=[Math.cos(a),Math.sin(a)]}if(!emG()&&(p.x>1.9&&p.x<W-1.9&&p.y>2.3&&p.y<H-2||G.foes.some(e=>e.hp<e.max)))comeca()}
 return false}
/* aparece direto numa área: começo da partida, partida guardada e testes */
function entrar(type,id){lento={f:1,t:0};parada=0;for(const k in fila)fila[k]=0;if(G.itens)recolhe();
 if(!G.semente){G.semente=1+R(1e9);G.feitas=[];G.achadas=[];G.usados=[]}if(!mundo||mundo.s!==G.semente){if(typeof pedacos!=='undefined'){for(const a of pedacos)if(a.chao){a.chao.c.width=1;a.chao=null}pedacos=[]}/* solta a memória do mapa antigo */mundo=geraMundo(G.semente)}
 if(id===undefined){G.room++;id=G.room}const a=mundo.id[id];G.area=id;G.room=a.n;G.type=type=type||a.tipo;if(G.ini===undefined||G.room<G.ini)G.ini=G.room;a.est=null;
 if((G.room-1)%4===0&&!a.lado){G.tf=0;G.tfF=ph()}Object.assign(G,{itens:[],allies:[],scr:null,t:0,pausaMundo:0,nT:0});limpaSala();agenda=[];zonas=[];G.p=heroiNovo();G.p.y=H-3.2;
 const volta=feita(id),chefe=montaSala(type,volta);aoEntrar();
 if(volta||QUIETA.includes(type)){abrePortas()}
 else if(chefe)chamaVilao(chefe);
 else{faixa=G.masm?faixaMasm(a):(G.room-1)%4===0&&!a.lado?faixaFase():null;G.prox=faixa?1.6:.7;armaObj()}
 if(!volta)guardaP();if(typeof mudouSala==='function')mudouSala();
 if(G.pts>0&&G.quente)G.scr='level';else if(!G.quente&&!volta&&!G.masm)cenaEntrada();if(G.masm&&!volta)faixa=faixaMasm(a)}
/* ================= PONTOS DE PARADA ================= */
const FALA_P={loja:'Abrir a loja',forja:'Usar a forja',santuario:'Tocar no santuário',evento:'Falar',memoria:'Lembrar'};
function passoPonto(dt){const o=G.ponto,p=G.p;if(!o||p.est==='morto')return;const d=dist(o,p);if(d<.95){const a=angDe(o,p);anda(p,Math.cos(a)*(.95-d),Math.sin(a)*(.95-d))}
 if(o.k==='fonte'){if(!o.us&&d<2.3){o.us=1;usou();curar(G.max*.5);G.tok=Math.min(3,G.tok+1);toca('viva');onda(o.x,o.y,3,'#a878ff',.6);aviso('Metade da vida de volta, e uma poção de vida para o caminho.')}return}
 if(o.us||o.k==='acampamento'||d>2)return;G.perto=o;if(quer('eco'))usaPonto()}
const usou=()=>{if(!G.usados.includes(G.area))G.usados.push(G.area);guardaP()};
function usaPonto(){const o=G.ponto;toca('ok');
 if(o.k==='loja'){if(!o.offer){o.offer=[...sorteiaPoder(null,1),...sorteiaCarta(2)];G.vitrine=[novoItem({min:0,sorte:.5}),novoItem({min:1,sorte:.5})]}G.offer=o.offer;G.scr='shop';return}
 o.us=1;usou();if(o.k==='forja')G.scr='forge';if(o.k==='evento')G.scr='event';if(o.k==='santuario'){G.offer=[...sorteiaFusao(100),...shuf(G.pow.filter(p=>p.l<NMAX&&temCol(p.k)<NMAX)).map(p=>'p:'+p.k)].slice(0,4);if(G.offer.length)G.scr='shrine';else{curar(3);G.gold+=300;aviso('Seus poderes já estão no máximo. O santuário curou você e deu 300 moedas.');abrePortas()}}if(o.k==='memoria')lembra()}
