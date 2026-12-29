/* Coroa Partida: itens. Tipos, atributos, sorteio, mochila, armas novas e a arte de cada peça (no inventário, no chão e vestida no herói).
   Um item é {id, s: parte, t: tipo, r: raridade 0 a 4, f: fase em que caiu, a: [[atributo, valor], ...]}. Ficam em meta.bag (mochila) e meta.eq (vestidos). */
const BAG=40;
const SLOT={arma:'Arma',escudo:'Escudo',elmo:'Elmo',peito:'Peitoral',luvas:'Luvas',botas:'Botas',anel:'Anel'};
/* ================= ARMAS NOVAS ================= */
Object.assign(WEAPONS,{
 espada:{n:'Espada longa',d:'Quatro cortes equilibrados. O último é largo e pesado.',c:'#8d8d9c'},
 montante:{n:'Montante',d:'Espadão lento, de alcance enorme. Atordoa quem acerta.',c:'#8d8d9c'},
 sabre:{n:'Sabre',d:'Cortes rápidos que fazem sangrar.',c:'#8d8d9c'},
 machado:{n:'Machado',d:'Golpes pesados. Bate 35% mais forte em quem tem pouca vida.',c:'#8d8d9c'},
 foice:{n:'Foice',d:'Arcos muito largos. Cada acerto enche mais mana.',c:'#8d8d9c'},
 arco:{n:'Arco',d:'Flechas rápidas de longe. O terceiro tiro solta três.',c:'#7a4a1e'},
 besta:{n:'Besta',d:'Virote lento e muito forte, que atravessa a fila.',c:'#7a4a1e'},
 cajado:{n:'Cajado',d:'Esferas que perseguem o alvo. A terceira explode.',c:'#7a4a1e'}});
Object.assign(UP,{espada:'o golpe final lança uma lâmina de luz',montante:'atordoa pelo dobro do tempo',sabre:'o sangramento fica bem mais forte',machado:'bate 80% mais forte em quem tem pouca vida',foice:'o golpe final cura por inimigo atingido',arco:'atira duas flechas por vez',besta:'o virote explode',cajado:'solta duas esferas por vez'});
Object.assign(ARMAS,{
 espada:[{d:.25,h:.07,a:2.4,r:1.95,m:1,e:2.5,v:6},{d:.25,h:.07,a:2.4,r:1.95,m:1,e:2.5,v:6},{d:.28,h:.07,a:.7,r:2.5,m:1.15,e:3,v:9,p:1},{d:.44,h:.13,a:3.6,r:2.2,m:2,e:10,v:8,f:1}],
 montante:[{d:.46,h:.17,a:3.6,r:2.45,m:1.95,e:7,v:4},{d:.46,h:.17,a:3.6,r:2.45,m:1.95,e:7,v:4},{d:.72,h:.3,a:7,r:2.75,m:3.2,e:13,v:5,g:1,f:1}],
 sabre:[{d:.18,h:.05,a:2,r:1.65,m:.68,e:1.5,v:6},{d:.18,h:.05,a:2,r:1.65,m:.68,e:1.5,v:6},{d:.18,h:.05,a:2,r:1.65,m:.68,e:1.5,v:6},{d:.32,h:.08,a:2.8,r:1.9,m:1.35,e:6,v:12,f:1}],
 machado:[{d:.36,h:.13,a:2.6,r:1.8,m:1.45,e:6,v:5},{d:.36,h:.13,a:2.6,r:1.8,m:1.45,e:6,v:5},{d:.52,h:.2,a:3,r:2.05,m:2.5,e:12,v:7,f:1}],
 foice:[{d:.34,h:.11,a:4.2,r:2.3,m:1.2,e:3,v:4},{d:.34,h:.11,a:4.2,r:2.3,m:1.2,e:3,v:4},{d:.5,h:.16,a:7,r:2.5,m:1.95,e:8,v:5,f:1}],
 arco:[{d:.34,h:.14,t:1,m:.95,e:3,v:-1,V:21,vi:.7,rb:.16,c:'#ffe9b0',des:'flecha',fu:0},{d:.34,h:.14,t:1,m:.95,e:3,v:-1,V:21,vi:.7,rb:.16,c:'#ffe9b0',des:'flecha',fu:0},{d:.48,h:.2,t:3,m:.95,e:6,v:-3,V:22,vi:.7,rb:.16,c:'#ffd34d',des:'flecha',f:1,fu:1}],
 besta:[{d:.64,h:.1,t:1,m:2.35,e:9,v:-5,V:26,vi:.6,rb:.22,c:'#ffd98a',des:'virote',f:1,fu:4}],
 cajado:[{d:.32,h:.1,t:1,m:.85,e:2,v:0,V:11,vi:1.1,rb:.22,c:'#b98aff',des:'orbita',tg:1,fu:0},{d:.32,h:.1,t:1,m:.85,e:2,v:0,V:11,vi:1.1,rb:.22,c:'#b98aff',des:'orbita',tg:1,fu:0},{d:.46,h:.16,t:1,m:1.5,e:6,v:-2,V:11,vi:1.1,rb:.32,c:'#e0a0ff',des:'orbita',tg:1,fu:0,boom:1.5,f:1}]});
/* ================= TIPOS E ATRIBUTOS ================= */
const TIPOS={arma:Object.fromEntries(Object.entries(WEAPONS).map(([k,w])=>[k,w.n])),
 escudo:{broquel:'Broquel',torre:'Escudo-torre',brasao:'Escudo de brasão'},elmo:{tampa:'Elmo fechado',chifres:'Elmo de chifres',coroa:'Coroa de ferro'},
 peito:{placa:'Couraça de placas',escamas:'Cota de escamas',cinta:'Couraça de cintas'},luvas:{manopla:'Manoplas',garra:'Luvas de garra'},botas:{greva:'Grevas',alada:'Botas aladas'},anel:{sinete:'Sinete',argola:'Argola',olho:'Anel do olho'}};
/* n nome no resumo, t texto, s complemento do nome, b valor base, F cresce com a fase, u valores fixos por raridade, i ícone, c cor */
const ATR={
 fogo:{n:'Dano de fogo',t:v=>`+${v} de dano de fogo`,s:'das chamas',b:10,F:1,i:'aliado',c:'#ff8a3a'},
 gelo:{n:'Dano de gelo',t:v=>`+${v} de dano de gelo, e às vezes congela`,s:'da geada',b:9,F:1,i:'gelo',c:'#7fe0ff'},
 raio:{n:'Dano de raio',t:v=>`+${v} de dano de raio, que salta para outro`,s:'do trovão',b:9,F:1,i:'raio',c:'#ffd21f'},
 veneno:{n:'Dano de veneno',t:v=>`+${v} de dano de veneno, e envenena`,s:'do brejo',b:8,F:1,i:'veneno',c:'#a6ff3a'},
 forca:{n:'Dano com arma',t:v=>`+${v}% de dano com arma`,s:'da bigorna',b:6,i:'espada',c:'#ffd98a'},
 poder:{n:'Dano dos poderes',t:v=>`+${v}% de dano dos poderes`,s:'da centelha',b:6,i:'santuario',c:'#c79bff'},
 critico:{n:'Chance crítica',t:v=>`+${v}% de chance crítica`,s:'do olho certeiro',b:3,i:'alvo',c:'#ffe27a'},
 velo:{n:'Velocidade de ataque',t:v=>`+${v}% de velocidade de ataque`,s:'da fúria',b:4,i:'tempo',c:'#9ae8ff'},
 contra:{n:'Contra-ataque',t:v=>`+${v}% de dano no contra-ataque`,s:'do revide',b:8,i:'lasca',c:'#2ff3ff'},
 vida:{n:'Vida',t:v=>`+${v} de vida`,s:'do coração',b:31,F:1,i:'fonte',c:'#ff6a80'},
 defesa:{n:'Defesa',t:v=>`${v}% menos dano sofrido`,s:'da muralha',b:3,i:'crosta',c:'#ffb070'},
 escudo:{n:'Escudos por sala',t:v=>`+${v} escudo${v>1?'s':''} no começo de cada sala`,s:'do guardião',u:[1,1,1,2,2],m:1,i:'crosta',c:'#9ae8ff'},
 espinhos:{n:'Espinhos',t:v=>`Quem fere você leva ${v} de dano`,s:'do ouriço',b:40,F:1,i:'lasca',c:'#ffc46a'},
 roubo:{n:'Vida por derrota',t:v=>`+${v} de vida por inimigo derrotado`,s:'da sanguessuga',b:1.5,i:'sangue',c:'#ff2e5f'},
 brasa:{n:'Mana por derrota',t:v=>`+${v} de mana por inimigo derrotado`,s:'da ametista',b:35,F:1,i:'mana',c:'#a878ff'},
 brasamax:{n:'Mana máxima',t:v=>`+${v} de mana máxima`,s:'do arcano',b:110,F:1,i:'mana',c:'#a878ff'},
 corre:{n:'Velocidade de corrida',t:v=>`+${v}% de velocidade de corrida`,s:'do vento',b:3,i:'bota',c:'#2fe08a'},
 stamina:{n:'Stamina',t:v=>`+${v} de stamina`,s:'do fôlego',u:[1,1,1,2,2],m:1,i:'bota',c:'#b8f06a'},
 sorte:{n:'Sorte',t:v=>`+${v}% de sorte`,s:'do trevo',b:6,i:'mais',c:'#7dffb0'},
 moedas:{n:'Moedas',t:v=>`+${v}% de moedas`,s:'do cobrador',b:10,i:'loja',c:'#ffd84a'}};
const ATR_S={arma:['fogo','gelo','raio','veneno','forca','critico','velo','contra'],escudo:['defesa','vida','escudo','espinhos','contra'],elmo:['vida','poder','brasamax','critico','sorte'],peito:['vida','defesa','espinhos','roubo'],luvas:['velo','critico','forca','fogo','gelo','raio','veneno'],botas:['corre','stamina','defesa','moedas'],anel:['poder','brasa','sorte','moedas','roubo','fogo','critico']};
const LENDA={arma:['Última Fornalha','Aurora Partida','Dente do Vulcão','Promessa de Ametista','Sol de Bolso'],escudo:['Porta do Castelo','Teimosia','Meio-Dia de Ferro'],elmo:['Elmo do Último Muro','Juízo Quente','Noite de Coroa'],peito:['Casca do Dragão Velho','Coração de Caldeira','Parede Viva'],luvas:['Mãos do Ferreiro Morto','Cinco Relâmpagos'],botas:['Passo Arcano','Rastro do Cometa'],anel:['Promessa da Rainha','Olho do Inverno','Aliança Queimada']};
const FORCA_R=[1,1.6,2.4,3.4,3.6], VENDA=[25,70,180,450,1200];
const faseItem=()=>G&&G.room?ph():0;
function novoAtr(s,r,f,fora=[]){const L=ATR_S[s].filter(k=>!fora.includes(k)&&r>=(ATR[k].m||0)),k=pick(L),o=ATR[k];let v=o.u?o.u[r]:o.b*FORCA_R[r]*(o.F?1+.022*f:1)*rnd(.88,1.12);if(!o.u)v=v>=100?Math.round(v/10)*10:v>=40?Math.round(v/5)*5:Math.max(1,Math.round(v));return[k,v]}
/* sorteia um item. min: raridade mínima; sorte: empurrão a mais nas raridades boas */
function novoItem({s,t,r,min=0,sorte=0,f=faseItem()}={}){s=s||pick(['arma','arma',...Object.keys(SLOT)]);const sorteT=!t;t=t||pick(Object.keys(TIPOS[s]));if(r===undefined)r=rolaPeso([0,1,2,3,4].filter(i=>i>=min),i=>chanceR(i,'p',sorte));if(sorteT&&t==='bellows'&&(r<3||R(2)))t=pick(Object.keys(TIPOS.arma).filter(k=>k!=='bellows'));
 /* até 1 atributo; só lendário passa disso: 2 a 4. Arma comum pode vir sem nenhum */
 const n=r===4?rolaPeso([2,3,4],i=>[0,0,50,33,17][i]):s==='arma'&&r===0&&R(2)?0:1,a=[];for(let i=0;i<n;i++)a.push(novoAtr(s,r,f,a.map(x=>x[0])));
 return{id:Date.now().toString(36)+(uid++).toString(36)+R(1296).toString(36),s,t,r,f,a,nv:1}}
const INICIAL={id:'inicial',s:'arma',t:'poker',r:0,f:0,a:[]};
const nomeItem=it=>{if(it.u!==undefined&&UNI[it.u])return UNI[it.u].n;if(it.r===4){const L=LENDA[it.s];let h=0;for(const c of it.id)h=(h*31+c.charCodeAt(0))%997;return L[h%L.length]}return TIPOS[it.s][it.t]+(it.a[0]?' '+ATR[it.a[0][0]].s:'')};
const valor=it=>Math.round(VENDA[it.r]*(1+.02*it.f)*(1+.15*Math.max(0,it.a.length-1))*(meta.own.m_vende?1.25:1)/10)*10, preco=it=>Math.round(VENDA[it.r]*(1+.02*it.f)*10/50)*50;
/* ================= VESTIR, GUARDAR E VENDER ================= */
const EQ={};
const eq=k=>EQ[k]||0, vestido=s=>meta.eq[s]||(s==='arma'?INICIAL:null), armaRar=()=>RW[vestido('arma').r]||1, danoTela=()=>danoArma()*DD;
const vesteChave=()=>Object.keys(SLOT).filter(s=>s!=='arma'&&s!=='anel').map(s=>{const i=meta.eq[s];return i?i.t+i.r+(i.u??''):'-'}).join()
/* soma os atributos vestidos e passa para o herói; a vida sobe ou desce na mesma proporção */
function aplicaEq(){for(const k in EQ)delete EQ[k];for(const s in SLOT){const i=meta.eq[s];if(i)for(const[k,v]of i.a)EQ[k]=(EQ[k]||0)+v}EQ.vida=(EQ.vida||0)+5*Object.keys(meta.mem||{}).length;for(const[k,v]of Object.entries(CLASSES[G.cls]?.eq||{}))EQ[k]=(EQ[k]||0)+v;if(typeof somaTal==='function')somaTal(EQ,G.cls);
 if(typeof AMIGOS!=='undefined')for(const a in AMIGOS)if(capDe(a)>2){const[,k,v]=AMIGOS[a].dom;EQ[k]=(EQ[k]||0)+v} /* dons dos amigos */
 if(typeof UNI!=='undefined')EQU=Object.values(meta.eq).filter(i=>i&&i.u!==undefined).map(i=>UNI[i.u]).filter(Boolean);
 if(!G)return;G.w=vestido('arma').t;const v=eq('vida')/VV,q=G.hp/G.max;if(v!==G.eqV){G.max+=v-(G.eqV||0);G.eqV=v;G.hp=Math.max(.1,G.max*Math.min(1,q))}G.en=Math.min(G.en,enMax());if(G.p&&G.p.sta>staMax())G.p.sta=staMax();
 if(typeof cacheS!=='undefined'){for(const k of[...cacheS.keys()])if(k[0]==='W'||k[0]==='H'&&!k.includes(vesteChave()))cacheS.delete(k);if(G.p&&G.map.length)acende()}}
let achados=[];
const acha=(it,x='')=>{achados.unshift({it,x,a:4});achados.length=Math.min(4,achados.length)};
function guarda(it){if(meta.bag.length>=BAG)return false;meta.bag.push(it);save();return true}
/* pega do chão. Parte vazia veste na hora, menos arma: trocar de arma é escolha sua */
function pegaItem(i){const it=i.it;if(it.s!=='arma'&&!meta.eq[it.s]){it.nv=0;meta.eq[it.s]=it;aplicaEq();acha(it,'Vestido')}
 else if(guarda(it))acha(it,it.s==='arma'?'Arma nova':'');else{if(!(G.cheiaT>G.t)){G.cheiaT=G.t+5;aviso('Mochila cheia: 40 de 40. Abra o inventário ('+tecla('ficha')+') e venda alguma coisa.')}return}
 i.fim=1;toca(it.r>2?'level':'item');onda(G.p.x,G.p.y,1+it.r*.4,RAR[it.r].c,.4);if(!meta.viuItem){meta.viuItem=1;aviso('Seu primeiro item! Abra o inventário com '+tecla('ficha')+'.')}save()}
/* ao sair da sala, o que ficou no chão vai para a mochila enquanto couber */
function recolhe(){for(const i of G.itens)if(i.k==='eq'&&!i.fim){const it=i.it;if(it.s!=='arma'&&!meta.eq[it.s]){meta.eq[it.s]=it;aplicaEq();acha(it,'Vestido')}else if(guarda(it))acha(it)}}
function equipa(id){const i=meta.bag.findIndex(x=>x.id===id);if(i<0)return;const it=meta.bag[i],a=meta.eq[it.s];it.nv=0;if(a)meta.bag[i]=a;else meta.bag.splice(i,1);meta.eq[it.s]=it;aplicaEq();save()}
function tira(s){const it=meta.eq[s];if(!it)return;if(!guarda(it)){aviso('Mochila cheia.');return}delete meta.eq[s];aplicaEq();save()}
function vende(id){const i=meta.bag.findIndex(x=>x.id===id);if(i<0)return 0;const v=valor(meta.bag[i]);meta.bag.splice(i,1);meta.moedas+=v;save();return v}
function vendeRar(r){let v=0;for(const it of[...meta.bag])if(it.r===r)v+=vende(it.id);return v}
/* ================= O QUE O INIMIGO SOLTA ================= */
function dropa(e){const b=boss(e);if(e.kid)return;const n=[];
 if(b){const esp=meta.own.m_item&&!G.esp;G.esp=1;const U=dropaUnico(e);if(U)n.push(U);n.push(novoItem({min:esp?2:1,sorte:.35}));if(R(2))n.push(novoItem({min:0,sorte:.35}))}
 else if(e.el){if(R(100)<60)n.push(novoItem({sorte:.3}))}
 else{G.seca=(G.seca||0)+1;if(R(1000)<45+G.seca*12||!meta.viuItem&&G.kills>=3)n.push(novoItem())}
 if(!b&&n.length)G.seca=0;
 for(const it of n)depois(b?1.2:0,()=>{G.itens.push({k:'eq',it,x:clamp(e.x,1.4,W-1.4),y:clamp(e.y,1.6,H-1.5),z:.4,vx:rnd(-3,3),vy:rnd(-2,3),vz:7,t:0});if(it.r>1){toca(it.r>3?'viva':'level');onda(e.x,e.y,1.5+it.r*.5,RAR[it.r].c,.6)}if(it.r>2)faixa={t:it.u!==undefined?'ITEM ÚNICO':RAR[it.r].n.toUpperCase(),s:nomeItem(it),a:0,d:1.6,f:1}})}
/* elementos da arma: entram junto de cada golpe, na proporção do golpe */
function elementos(e,m,ang){for(const[k,src]of[['fogo','fogo'],['gelo','gelo'],['raio','raio'],['veneno','veneno']]){const v=eq(k);if(!v||e.hp<=0)continue;const d=v/DD*m;ferirInimigo(e,d,undefined,src,{dot:1,exato:1});
 if(k==='fogo')queima(e,1);if(k==='veneno')envenena(e,2);if(k==='gelo'&&(G.gN=(G.gN||0)+1)>=9){G.gN=0;congela(e,.8)}
 if(k==='raio'){const o=porPerto(e).find(o=>o!==e&&dist(o,e)<3.2);if(o){efeito({k:'elo',x:e.x,y:e.y,X:o.x,Y:o.y,d:.25});ferirInimigo(o,d*.6,undefined,'raio',{dot:1,exato:1})}}}}
/* quem tinha comprado armas na oficina antiga recebe as runas de volta */
if(!meta.itv){meta.itv=1;meta.bag=meta.bag||[];meta.eq=meta.eq||{};meta.moedas=meta.moedas||0;for(const[k,c]of Object.entries({tongs:6,needle:6,sledge:12,sling:12,bolt:20,bellows:20}))if(meta.own[k]){meta.ash+=c;delete meta.own[k]}delete meta.w;save()}
/* ================= ARTE ================= */
/* a claro, b meio, c escuro, t enfeite, j joia */
const MAT=[{a:'#e4e1ec',b:'#8f8a9f',c:'#474355',t:'#a9764a',j:'#d8d2e8'},{a:'#eaf6ff',b:'#5f9fe6',c:'#1d4688',t:'#dbe9f7',j:'#4aa8ff'},{a:'#f3e2ff',b:'#9c5cec',c:'#3f1c88',t:'#f0c65a',j:'#e09bff'},{a:'#ffe0e8',b:'#ee466f',c:'#7a1038',t:'#ffd9a8',j:'#ffb3c8'},{a:'#fff8d6',b:'#ffb92a',c:'#a64f0c',t:'#fffdf2',j:'#6ff2ff'}];
let mat=MAT[0];
const lam=(x,y,X,Y)=>lg(x,y,X,Y,mat.a,mat.b,mat.c), joia=(x,y,r)=>{el(x,y,r*1.35,r*1.35,mat.c);el(x,y,r,r,rg(x,y,r,'#fff',mat.j,mat.c))};
Object.assign(WP,{
 espada(){poly([[-6,10],[-7,-34],[0,-48],[7,-34],[6,10]],lam(-7,0,7,0));pa('M0-38V8',mat.c,2);pa('M-4-32V8','#ffffffaa',1.6);pa('M-18 8Q-14 14 0 12Q14 14 18 8L16 17Q0 20-16 17z',mat.t);rr(-3.5,16,7,20,3,ST);joia(0,14,3.4);el(0,38,5,5,mat.t)},
 montante(){poly([[-10,8],[-13,-30],[-9,-40],[0,-54],[9,-40],[13,-30],[10,8]],lam(-13,0,13,0));pa('M-4-36V6M4-36V6',mat.c,2);poly([[-10,2],[-20,-4],[-11,-10]],mat.b);poly([[10,2],[20,-4],[11,-10]],mat.b);rr(-22,8,44,7,3,mat.t);rr(-4,14,8,27,3,ST);pa('M-4 20L4 24M-4 28L4 32',mat.t,2);joia(0,11,4)},
 sabre(){pa('M-5 11Q-16-16 11-48Q13-16 7 11z',lam(-10,0,12,0));pa('M-1 6Q-8-16 8-40','#ffffffaa',2);pa('M-13 10H14Q20 24 6 34',mat.t,4);rr(-3.5,12,8,24,3,ST);joia(0,12,3)},
 machado(){rr(-3.5,-40,7,80,3,lg(-4,0,4,0,STL,ST));pa('M-2-38Q-34-46-34-14Q-24-24-2-14zM2-38Q34-46 34-14Q24-24 2-14z',lam(-34,-40,34,-14));pa('M-32-18Q-33-36-14-38M32-18Q33-36 14-38','#ffffffcc',2);poly([[-6,-40],[0,-52],[6,-40]],mat.t);joia(0,-26,5)},
 foice(){rr(-3,-42,6,84,3,lg(-3,0,3,0,STL,ST));pa('M4-44Q-40-52-46-6Q-30-32 4-30z',lam(-44,-48,4,-28));pa('M-40-16Q-32-42 0-42','#ffffffbb',2);rr(-6,-46,13,18,4,mat.t);joia(0,-37,3.6);rr(-4,18,8,16,3,mat.c)},
 arco(){pa('M-42 10Q-34-4-24-10Q-12-26 0-24Q12-26 24-10Q34-4 42 10',mat.c,9);pa('M-42 10Q-34-4-24-10Q-12-26 0-24Q12-26 24-10Q34-4 42 10',mat.b,5.5);pa('M-38 3Q-30-10-14-19','#ffffffaa',2);pa('M-42 10L0 20L42 10','#fff4e2',1.6);rr(-6,-30,12,13,4,mat.t);pa('M0 22V-40','#c98a52',3);poly([[-5,-38],[0,-52],[5,-38]],mat.a);poly([[-5,24],[0,12],[5,24]],mat.j);joia(0,-23,3)},
 besta(){rr(-5,-26,10,66,4,lg(-5,0,5,0,STL,ST));pa('M-36-8Q-22-30 0-30Q22-30 36-8',mat.c,9);pa('M-36-8Q-22-30 0-30Q22-30 36-8',mat.b,5.5);pa('M-36-8L0-2L36-8','#fff4e2',1.6);pa('M0 0V-40',mat.t,3.5);poly([[-6,-38],[0,-52],[6,-38]],mat.a);rr(-7,8,14,7,3,mat.t);pa('M4 22Q14 24 12 32',mat.c,4);joia(0,11,2.6)},
 cajado(){rr(-3.5,-24,7,66,3,lg(-4,0,4,0,STL,ST));pa('M-4-20Q-22-34-10-50M4-20Q22-34 10-50',mat.b,5);pa('M-4-20Q-20-34-10-48','#ffffff88',1.6);el(0,-36,11,11,rg(0,-36,12,'#fff',mat.j,mat.c));glow(0,-36,26,mat.j,.8);rr(-6,-22,12,7,3,mat.t);rr(-4.5,28,9,6,3,mat.t)}});
/* peças desenhadas no espaço do herói (100x100), para servir vestidas e no inventário */
const PECA={
 elmo(t){const M=mat;if(t==='coroa'){pa('M12 24L6-6L27 9L36-14L50 5L64-14L73 9L94-6L88 24Q50 12 12 24z',lam(8,-14,92,24));pa('M12 24Q50 12 88 24V30Q50 18 12 30z',M.t);joia(50,15,5);joia(25,19,3.4);joia(75,19,3.4);for(const[x,y]of[[6,-7],[36,-15],[64,-15],[94,-7]])el(x,y,3.6,3.6,M.j);return}
  if(t==='chifres')for(const k of[-1,1]){g.save();g.translate(50,0);g.scale(k,1);pa('M30 16Q58 16 56-22Q44-2 26 2z',lg(30,-20,56,16,'#fff8e8','#e0c79a','#7a5a38'));pa('M34 11Q50 8 52-10','#ffffff99',2);g.restore()}
  pa('M10 25Q12-8 50-10Q88-8 90 25Q50 12 10 25z',lam(10,-10,90,26));pa('M22 12Q28-3 46-5','#ffffffb0',4);pa('M10 25Q50 12 90 25V31Q50 18 10 31z',M.t);for(const x of[20,35,65,80])el(x,24-(1-Math.abs(x-50)/50)*4,1.8,1.8,M.c);
  if(t==='tampa'){rr(43,-20,14,12,4,M.t);el(50,-21,9,6,lam(41,-24,59,-16))}else pa('M46-11H54L52 20H48z',M.t);joia(50,8,t==='tampa'?5:4)},
 peito(t,costas){const M=mat;for(const k of[-1,1]){g.save();g.translate(50,0);g.scale(k,1);pa('M43 33L27 33Q31 66 6 90Q-2 91 0 91Q50 88 43 33z',lam(43,33,8,92));
   if(t==='escamas')for(const[x,y]of[[38,44],[32,54],[39,58],[33,68],[26,76],[34,78],[19,84]]){el(x,y,5.5,5,M.c);el(x,y-1.4,4.4,3.8,M.b);el(x-1,y-2.4,2,1.4,M.a)}
   else if(t==='cinta')for(const y of[44,58,72])pa(`M${44-(y-44)*.12} ${y}L${30-(y-44)*.3} ${y+4}`,M.t,4.5);
   else{pa('M39 37Q40 62 22 82','#ffffff99',3);for(const[x,y]of[[36,42],[35,58],[27,74]])el(x,y,2.2,2.2,M.t)}
   pa('M27 33Q31 66 6 90',M.t,2.6);g.restore()}
  if(costas){pa('M22 34H78L72 78Q50 88 28 78z',lam(22,34,78,84));pa('M50 40V80M30 56H70',M.t,3)}poly([[50,80],[59,86],[50,95],[41,86]],M.t);joia(50,87,3.6)},
 luvas(t){for(const k of[-1,1]){g.save();g.translate(50,0);g.scale(k,1);rr(39,42,15,24,7,lam(39,42,54,66));rr(38,41,16,6,3,mat.t);pa('M42 52V62','#ffffff99',2);if(t==='garra')for(const y of[48,55,62])poly([[52,y-3],[64,y+4],[52,y+4]],mat.a);else{for(const y of[51,57,63])el(53,y,3.4,3,mat.b);joia(46,56,2.6)}g.restore()}},
 botas(t){for(const x of[27,73]){const k=x<50?-1:1;rr(x-9,72,18,20,6,lam(x-9,72,x+9,92));rr(x-11,86,22,8,4,mat.c);rr(x-10,72,20,5,2.5,mat.t);pa(`M${x-5} 79V86`,'#ffffff99',2);if(t==='alada'){g.save();g.translate(x+k*8,78);g.scale(k,1);pa('M0 6Q2-8 20-14Q16-6 20-5Q13-1 15 2Q8 2 0 6z','#fffdf2');pa('M3 2Q8-6 16-10',mat.b,1.5);g.restore()}else el(x,82,2.6,2.6,mat.t)}},
 escudo(t){const M=mat;if(t==='broquel'){el(0,0,29,29,M.c);el(0,0,26.500,26.5,lam(-26,-26,26,26));g.strokeStyle=M.t;g.lineWidth=4;g.beginPath();g.arc(0,0,18,0,7);g.stroke();for(let i=0;i<8;i++)el(Math.cos(i*.785)*23.5,Math.sin(i*.785)*23.5,2,2,M.t);pa('M-18-10Q-12-20 0-21','#ffffffaa',3);joia(0,0,8);return}
  const d=t==='torre'?'M-23-34Q0-42 23-34V30Q0 42-23 30z':'M-28-32Q0-26 28-32Q30 14 0 40Q-30 14-28-32z',e=t==='torre'?'M-18-29Q0-36 18-29V26Q0 35-18 26z':'M-22-26Q0-21 22-26Q23 11 0 32Q-23 11-22-26z';pa(d,M.t);pa(e,lam(-24,-34,24,34));
  if(t==='torre'){pa('M0-32V31M-18 0H18',M.t,4);for(const[x,y]of[[-11,-18],[11,-18],[-11,18],[11,18]])el(x,y,2.6,2.6,M.t);joia(0,0,7)}else{pa('M0-14Q5-4 13-2Q17 12 0 22Q-17 12-9 0Q-4 2-3 4Q2-4 0-14z',M.t);pa('M0 2Q8 10 0 18Q-8 10 0 2z',M.j)}pa(t==='torre'?'M-14-24Q-6-28-4-28V-6H-14z':'M-18-21Q-10-20-6-19Q-8 0-12 6Q-18-4-18-21z','#ffffff44')},
 anel(t){const M=mat;g.lineWidth=11;g.strokeStyle=M.c;g.beginPath();g.ellipse(0,12,24,25,0,0,7);g.stroke();g.lineWidth=7.5;g.strokeStyle=lam(-26,-10,26,36);g.beginPath();g.ellipse(0,12,24,25,0,0,7);g.stroke();
  if(t==='sinete'){rr(-15,-27,30,22,6,M.t);rr(-11,-23,22,14,4,M.c);pathIcon('aliado',0,-16,13,M.j)}else if(t==='olho'){pa('M-21-16Q0-36 21-16Q0 3-21-16z',M.t);joia(0,-16,8);el(0,-16,2.4,6,'#12061f')}else{poly([[0,-36],[14,-22],[0,-5],[-14,-22]],M.c);poly([[0,-32],[10,-22],[0,-9],[-10,-22]],lg(-10,-30,10,-9,'#fff',M.j,M.b));for(const k of[-1,1])joia(k*17,-9,3)}}};
/* cor da raridade por cima das armas antigas, que têm cor própria */
const tinge=(r,a)=>{if(!r)return;const m=g.globalCompositeOperation;g.globalCompositeOperation='source-atop';g.globalAlpha=a;g.fillStyle=lg(-30,-50,30,40,MAT[r].a,MAT[r].b);g.fillRect(-80,-80,160,160);g.globalAlpha=1;g.globalCompositeOperation=m};
const NOVAS_=['espada','montante','sabre','machado','foice','arco','besta','cajado'];
function desArma(it){mat=MAT[it.r];WP[it.t]();if(!NOVAS_.includes(it.t))tinge(it.r,.42)}
/* imagem de um item sozinho, 128 de lado */
const icones=new Map();
const kI=it=>it.s+'|'+it.t+'|'+it.r+'|'+(it.u??'');
function icone(it){const k=kI(it);let c=icones.get(k);if(c)return c;if(temV()&&(c=iconeV(it))){icones.set(k,c);return c}c=document.createElement('canvas');c.width=c.height=128;const o=g,oc=C,sb=semBrilho;g=c.getContext('2d');semBrilho=true;g.translate(64,64);mat=MAT[it.r];
 if(it.s==='arma'){g.rotate(.7);g.scale(1.12,1.12);desArma(it)}else if(it.s==='escudo'){g.scale(1.42,1.42);PECA.escudo(it.t)}else if(it.s==='anel'){g.scale(1.3,1.3);g.translate(0,-2);PECA.anel(it.t)}
 else if(it.s==='elmo'){g.scale(1.12,1.12);g.translate(-50,-6);PECA.elmo(it.t)}else if(it.s==='luvas'||it.s==='botas'){const L=it.s==='luvas',e=L?1.85:2,junta=L?31:9;/* aproxima o par */for(const k of[-1,1]){g.save();g.beginPath();g.rect(k<0?-64:0,-64,64,128);g.clip();g.scale(e,e);g.translate(-50-k*junta,L?-54:-81);PECA[it.s](it.t);g.restore()}}
 else{g.scale(1.3,1.3);g.translate(-50,-62);PECA.peito(it.t,1)}
 g=o;C=oc;semBrilho=sb;
 const f=document.createElement('canvas');f.width=f.height=128;const x=f.getContext('2d');x.shadowColor='#0a0318';x.shadowBlur=5;for(let i=0;i<3;i++)x.drawImage(c,0,0);x.shadowBlur=0;x.drawImage(c,0,0);icones.set(k,f);return f}
/* imagem de item nas telas: o quadro entra vazio e o desenho chega em seguida (volume-telas.js), sem parar o jogo */
const fotoI=it=>`<canvas data-i="${kI(it)}" width="1" height="1" aria-hidden="true"></canvas>`;
/* partes vestidas: chamadas de dentro de hero(). z 0: atrás do corpo; 1: sobre o corpo; 2: sobre tudo */
function veste(z,f,sd){const E=meta.eq,p=(s,...x)=>{const i=E[s];if(i){mat=MAT[i.r];PECA[s](i.t,...x)}},costas=f[1]<-.3&&Math.abs(f[0])<.5;
 const esc=()=>{const i=E.escudo;if(!i)return;g.save();g.translate(50-sd*45,66);g.scale(.74*(Math.abs(f[0])>.9?.8:1),.74);mat=MAT[i.r];PECA.escudo(i.t);g.restore()};
 if(z===0){p('botas');if(f[1]<0)esc()}if(z===1)p('peito',costas);if(z===2){p('elmo');p('luvas')}if(z===3&&f[1]>=0)esc()}
/* flecha, virote e esfera do cajado */
Object.assign(BP,{
 flecha(b,r){g.globalAlpha=.5;poly([[-r*7,0],[0,-r*.5],[r,0],[0,r*.5]],b.c);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.fillStyle='#a9703c';g.fillRect(-r*3,-r*.16,r*4.4,r*.32);poly([[r*1.2,-r*.55],[r*2.8,0],[r*1.2,r*.55]],'#f4f1fb');poly([[-r*3.4,-r*.6],[-r*2.2,0],[-r*3.4,r*.6]],b.c)},
 virote(b,r){g.globalAlpha=.6;poly([[-r*7,0],[0,-r*.7],[r*2,0],[0,r*.7]],b.c);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.fillStyle='#5a4a55';g.fillRect(-r*2,-r*.24,r*3.4,r*.48);poly([[r*1,-r*.7],[r*3,0],[r*1,r*.7]],'#fff')},
 orbita(b,r){glow(0,0,r*3,b.c,.8);g.globalCompositeOperation='source-over';el(0,0,r,r,rg(0,0,r,'#fff',b.c,'#4a1f9a'));g.globalCompositeOperation='lighter';g.strokeStyle='#ffffff';g.lineWidth=C*.025;g.globalAlpha=.8;for(const k of[0,1.6]){g.beginPath();g.ellipse(0,0,r*1.55,r*.55,k+tR*6,0,7);g.stroke()}}});
/* item no chão: a cor do facho é a da raridade */
function desItemChao(i){const c=RAR[i.it.r].c,r=i.it.r,x=i.x*C,y=(i.y-i.z)*C,b=mexe()?Math.sin(tR*3+i.x)*.05*C:0;g.save();g.globalAlpha=.45;el(x,i.y*C+C*.16,C*.26,C*.1,'#070609');g.globalAlpha=1;
 g.globalCompositeOperation='lighter';g.strokeStyle=c;g.lineWidth=C*.03;g.globalAlpha=.8;g.beginPath();g.ellipse(x,i.y*C+C*.14,C*(.34+.04*Math.sin(tR*4)),C*.17,0,0,7);g.stroke();
 if(r&&i.t>.35){const h=C*(1+r*.45),w=C*(.09+r*.025);g.globalAlpha=.75;g.fillStyle=lg(0,y-h,0,y+C*.15,c+'00',c);g.beginPath();g.moveTo(x-w*.4,y-h);g.lineTo(x+w*.4,y-h);g.lineTo(x+w,y+C*.12);g.lineTo(x-w,y+C*.12);g.fill();g.fillStyle=lg(0,y-h*.8,0,y+C*.15,'#ffffff00','#ffffff');g.globalAlpha=.6;g.fillRect(x-w*.2,y-h*.8,w*.4,h*.8+C*.12)}
 g.restore();const s=C*.82,ic=icones.get(kI(i.it));if(ic)g.drawImage(ic,x-s/2,y-s*.62+b,s,s);else pedeI(i.it);luz(i.x,i.y,1.2+r*.35,c,.7);
 if(r>2&&mexe()&&Math.random()<.2)bits.push({x:i.x+rnd(-.3,.3),y:i.y,z:rnd(.1,.8),u:0,v:0,w:1.8,l:1,d:1.3,c,s:.05,q:1,r:0,leve:1});
 if(dist(i,G.p)<2.6){g.save();g.translate(x,y-s*.78);rotulo(nomeItem(i.it),c,.24);g.restore()}}
