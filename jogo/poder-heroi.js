/* Coroa Partida: o poder próprio e a função de cada personagem, e a evolução dele (nível de 1 a 30 e talentos em três trilhas).
   O poder é uma ação à parte (tecla T), sem custo de mana, com tempo de recarga. Funciona sozinho e em grupo:
   apoia() passa o efeito para os companheiros; quem recebe aplica no próprio herói com recebeApoio(). */
const FUNC={
 ardan:{n:'Decreto',f:'Líder',i:'chefe',c:'#ffcf5a',cd:22,d:'Por 8 segundos, você e quem estiver perto batem 25% mais forte. Todos ganham mana na hora.'},
 vesper:{n:'Muralha',f:'Tanque',i:'crosta',c:'#6ad8ff',cd:18,d:'Chama os inimigos para você, empurra todos e dá 2 escudos. Quem estiver perto ganha 1. Por 5 segundos você leva 40% menos dano.'},
 cinza:{n:'Véu',f:'Assassino',i:'sombra',c:'#b9a0ff',cd:16,d:'Some por 3,5 segundos e os inimigos perdem você de vista. O primeiro golpe de arma depois disso é crítico e vale mais que o dobro.'},
 ignacia:{n:'Página ardente',f:'Maga de área',i:'aliado',c:'#ff8a3a',cd:17,d:'Abre um círculo de fogo onde você mira. Queima por 4 segundos e termina numa explosão.'},
 toco:{n:'Terremoto',f:'Controle',i:'forja',c:'#ffb06a',cd:18,d:'Bate no chão e deixa todos em volta tontos. Em vilão, quebra boa parte da postura.'},
 ticao:{n:'Frasco roubado',f:'Curandeira',i:'veneno',c:'#7dffb0',cd:24,d:'Quebra um frasco no chão: cura um quarto da vida de quem estiver perto e deixa um círculo que continua curando.'},
 trovejante:{n:'Corrente viva',f:'Condutor',i:'raio',c:'#7fd0ff',cd:16,d:'Um raio pula por até 7 inimigos. Você e quem estiver perto ganham 30% da mana.'}};
const funcH=(c=G.cls)=>FUNC[c]||FUNC.ardan;
/* ================= NÍVEL E TALENTOS ================= */
const NIVH=30, TALM=5;
const TAL={
 ataque:{n:'Ataque',c:'#ff7a5a',t:{forca:['Golpe pesado',4,v=>`+${v}% de dano com arma`],poder:['Magia afiada',4,v=>`+${v}% de dano dos poderes`],critico:['Olho bom',2,v=>`+${v}% de chance crítica`]}},
 defesa:{n:'Defesa',c:'#6ad8ff',t:{vida:['Corpo de pedra',15,v=>`+${v} de vida`],defesa:['Pele grossa',2,v=>`${v}% menos dano recebido`],corre:['Pé leve',2,v=>`${v}% mais rápido`]}},
 funcao:{n:'Função',c:'#ffd86a',t:{fr:['Volta logo',6,v=>`O poder do personagem recarrega ${v}% mais rápido`],ff:['Mão cheia',10,v=>`O poder do personagem fica ${v}% mais forte`],fg:['Companheiro',12,v=>`Você levanta quem caiu ${v}% mais rápido, e volta com mais vida`]}}};
const fichaH=(c=G?G.cls:meta.cls)=>{meta.rpg=meta.rpg||{};return meta.rpg[c]=meta.rpg[c]||{n:1,x:0,t:{}}};
const xpH=n=>n>=NIVH?Infinity:80+n*45, tal=(k,c)=>fichaH(c).t[k]||0, gastosH=f=>Object.values(f.t).reduce((a,b)=>a+b,0), livresH=(c)=>{const f=fichaH(c);return Math.max(0,f.n-1-gastosH(f))};
const TALE=Object.values(TAL).flatMap(T=>Object.entries(T.t)), valT=(k,c)=>tal(k,c)*TALE.find(t=>t[0]===k)[1][1];
/* o que os talentos somam aos atributos do herói (chamado por aplicaEq) */
function somaTal(E,c){for(const k of['forca','poder','critico','vida','defesa','corre'])if(tal(k,c))E[k]=(E[k]||0)+valT(k,c)}
function ganhaXpH(v){const f=fichaH(),a=f.n;if(f.n>=NIVH)return 0;f.x+=Math.round(v);while(f.n<NIVH&&f.x>=xpH(f.n)){f.x-=xpH(f.n);f.n++}if(f.n>=NIVH)f.x=0;if(f.n>a){toca('level');depois(.6,()=>{aviso(`${CLASSES[G.cls].h} chegou ao nível ${f.n}. Você tem talento para escolher.`);if(G.p)onda(G.p.x,G.p.y,3,funcH().c,.6)})}save();return f.n-a}
function poeTal(k){if(!livresH()||tal(k)>=TALM)return;fichaH().t[k]=tal(k)+1;aplicaEq();toca('level')}
function tiraTal(){fichaH().t={};aplicaEq();toca('ok')}
/* ================= USAR ================= */
const cdF=()=>funcH().cd*(1-valT('fr')/100), forF=()=>1+valT('ff')/100;
/* quem está ajudando: aplica em mim e manda para o grupo */
function apoia(k,r,v){recebeApoio(k,v);const p=G.p;if(typeof mandaApoio==='function')mandaApoio(k,p.x,p.y,r,v)}
function recebeApoio(k,v,de){const p=G.p;if(!p||p.est==='morto')return;
 if(k==='decreto'){G.decreto=Math.max(G.decreto||0,8);G.decF=v;ganhaBrasa(enMax()*.2);efeito({k:'pilar',x:p.x,y:p.y,c:'#ffcf5a',r:.8,d:.6});texto(p.x,p.y-1.5,'DECRETO','#ffcf5a',1.15)}
 if(k==='escudo'){G.shield=Math.min(4,G.shield+v);onda(p.x,p.y,1.4,'#6ad8ff',.4);if(de)texto(p.x,p.y-1.4,'ESCUDO','#6ad8ff',1)}
 if(k==='cura'){curar(G.max*v);p.lentoT=0}
 if(k==='mana'){ganhaBrasa(enMax()*v);efeito({k:'pilar',x:p.x,y:p.y,c:'#7fd0ff',r:.6,d:.45});if(de)texto(p.x,p.y-1.4,'+mana','#9adcff',1)}}
function usaFuncao(mira){
 const p=G.p,o=funcH(),K=forF(),c=o.c;if(G.fnT>0){toca('nao');texto(p.x,p.y-1.2,Math.ceil(G.fnT)+' s',c,.85);return}if(G.limpa&&G.cls!=='ticao')return;
 G.fnT=cdF();conta('funcao');texto(p.x,p.y-1.8,o.n.toUpperCase(),c,1.25);zona('selo',p.x,p.y,1,{c,f:{chefe:'aliado',forja:'crosta',veneno:'fonte'}[o.i]||o.i,r:2});toca('viva');
 const D=forcaF()*K,perto=(x,y,r,f)=>{for(const e of vivos())if(dist(e,{x,y})<r+e.r)f(e)};
 switch(G.cls){
  case'ardan':onda(p.x,p.y,7,c,.7);faiscas(p.x,p.y,40,['#fff',c,'#ffe9a8'],9);aber=.5;treme(.3);apoia('decreto',7,.25*K);break;
  case'vesper':onda(p.x,p.y,6,c,.5);efeito({k:'domo',x:p.x,y:p.y,r:3,c,d:.7});treme(.45);toca('guarda');G.duroT=5;perto(p.x,p.y,7,e=>provoca(e,5));perto(p.x,p.y,3,e=>{cancela(e);ferirInimigo(e,D*1.4,angDe(p,e),'poder',{emp:13})});apoia('escudo',7,1);G.shield=Math.min(4,G.shield+1);break;
  case'cinza':p.veu=3.5;p.veuG=1;for(let i=0;i<3;i++)efeito({k:'fant',x:p.x+rnd(-.4,.4),y:p.y+rnd(-.3,.3),f:[...p.f],d:.4+i*.15,c:1});efeito({k:'fumo',x:p.x,y:p.y,r:1.6,c:'#3a2a6a',d:1});faiscas(p.x,p.y,26,['#6a4ad0','#b9a0ff'],5);p.inv=Math.max(p.inv,.4);break;
  case'ignacia':{let x=p.x,y=p.y;const q=alvoPerto(p.x,p.y,8,mira,.7),d=q?Math.min(7,dist(p,q)):4;const a=q?angDe(p,q):mira;for(let n=0;n<d*4;n++){const X=x+Math.cos(a)*.25,Y=y+Math.sin(a)*.25;if(soli(X,Y))break;x=X;y=Y}zona('pagina',x,y,4,{r:2.7,d:D*.55,c,tick:.25});break}
  case'toco':G.duroT=4;mancha(p.x,p.y,'racha');efeito({k:'pedras',x:p.x,y:p.y,r:3.4,d:.9});for(let i=0;i<3;i++)depois(i*.12,()=>onda(p.x,p.y,2.4+i*1.6,c,.45));treme(.9);para(.06);toca('n');perto(p.x,p.y,5.4,e=>{ferirInimigo(e,D*2.2,angDe(p,e),'poder',{emp:5,pesado:1});if(e.hp<=0)return;if(boss(e))postura(e,34*K);else tonteia(e,2.1*K)});break;
  case'ticao':efeito({k:'pilar',x:p.x,y:p.y,c,r:1.2,d:.7});faiscas(p.x,p.y,34,['#fff',c],7);toca('item');zona('frasco',p.x,p.y,5,{r:2.6,v:.03*K,c,tick:1});apoia('cura',4.5,.25*K);break;
  case'trovejante':{let de=p;const v=new Set();for(let n=0;n<7;n++){const e=vivos().filter(e=>!v.has(e)&&dist(e,de)<8).sort((a,b)=>dist(a,de)-dist(b,de))[0];if(!e)break;v.add(e);const o=de;depois(n*.06,()=>{efeito({k:'elo',x:o.x,y:o.y,X:e.x,Y:e.y,d:.5});raio(e,D*1.7,o);tonteia(e,.5)});de=e}apoia('mana',8,.3);aber=.4;break}}}
const forcaF=()=>danoArma()*(1.6+ph()*.03);
/* o inimigo só olha para quem provocou */
function provoca(e,t){e.prov=t;e.provD=typeof euSou==='function'?euSou():0;texto(e.x,e.y-e.r*2-.6,'!','#6ad8ff',1.3)}
/* passa o tempo: chamado por heroi() */
function passoFuncao(dt,mira){const p=G.p;G.fnT=(G.fnT||0)-dt;if(G.decreto>0)G.decreto-=dt;if(G.duroT>0)G.duroT-=dt;if(p.veu>0&&(p.veu-=dt)<=0)faiscas(p.x,p.y,12,['#6a4ad0','#b9a0ff'],4);
 if(p.est!=='exec'&&p.est!=='dor'&&quer('funcao'))usaFuncao(mira)}
/* quanto o golpe de arma ganha do véu; gasta o efeito */
function golpeVeu(){const p=G.p;if(!p.veuG)return 1;p.veuG=0;p.veu=0;efeito({k:'raios',x:p.x+Math.cos(p.ang),y:p.y+Math.sin(p.ang),c:'#b9a0ff',r:1.8,d:.35});return 1.25+1*forF()}
const danoDecreto=()=>G.decreto>0?1+(G.decF||.25):1, sofreF=()=>G.duroT>0?.6:1;
/* ---- zonas dos poderes ---- */
Object.assign(ZP,{
 pagina(z,dt,bate,em){if(bate){z.tick=.42;em(z.r,e=>{ferirInimigo(e,z.d,undefined,'fogo',{dot:1});queima(e,1)})}if(z.t<.1&&!z.fimP){z.fimP=1;efeito({k:'raios',x:z.x,y:z.y,c:'#ff8a3a',r:3.4,d:.5});explode(z.x,z.y,z.r+.3,z.d*3.4,'#ff8a3a',{src:'fogo'});treme(.4)}},
 frasco(z,dt,bate){if(!bate)return;z.tick=1;if(dist(G.p,z)<z.r&&G.hp<G.max&&G.p.est!=='morto')curar(G.max*z.v)}});
Object.assign(ZC,{
 pagina(z,X,Y,q,vida){const r=z.r*C;g.translate(X,Y);g.scale(1,.68);g.globalCompositeOperation='lighter';glow(0,0,r*1.15,'#ff5a1c',.45*vida);selo(z.r,'#ffb04a','aliado',.8*vida,tR*.7);traco(.03,'#ffe27a',.7*vida);for(let i=0;i<12;i++){const a=i*TAU/12-tR*.4;g.beginPath();g.moveTo(Math.cos(a)*r*.62,Math.sin(a)*r*.62);g.lineTo(Math.cos(a+.12)*r*.8,Math.sin(a+.12)*r*.8);g.stroke()}g.scale(1,1/.68);g.globalCompositeOperation='source-over';for(let i=0;i<9;i++){const a=i*.698+z.x,d=.35+.6*hsh(i,3);flame(Math.cos(a)*r*d,Math.sin(a)*r*d*.68,C*(.2+.06*Math.sin(tR*9+i*2))*vida,tR*1000+i*170,'trovejante')}luz(z.x,z.y,z.r*2,'#ff7a2a',.95*vida)},
 frasco(z,X,Y,q,vida){g.translate(X,Y);g.scale(1,.68);g.globalCompositeOperation='lighter';glow(0,0,z.r*C*1.1,'#2fe08a',.35*vida);selo(z.r,'#7dffb0','fonte',.7*vida,tR*.35);luz(z.x,z.y,3.6,'#7dffb0',.8*vida);if(mexe()&&Math.random()<.2)bits.push({x:z.x+rnd(-2,2),y:z.y+rnd(-1.2,1.2),z:.1,u:0,v:0,w:1.4,l:1,d:.9,c:pick(['#b8ffd4','#2fe08a']),s:.05,q:0,r:0,leve:1})}});
/* ================= TELAS ================= */
const blocoFuncao=c=>{const o=FUNC[c];return`<div class="func" style="--c:${o.c}"><i>${svg(o.i)}</i><p><b>${o.n}</b><em>${o.f}, recarga de ${Math.round(o.cd*(1-valT('fr',c)/100))} s</em>${o.d}</p></div>`};
const TELA_TALENTOS=()=>{const c=G.cls,f=fichaH(),L=livresH(),H_=CLASSES[c];
 return`<div class="talT"><section class="talQ"><img src="${retrato(c,meta.skin[c]||0)}" alt=""><h3>${H_.h}</h3><p class="niv"><b>Nível ${f.n}</b> de ${NIVH}</p><div class="barX" style="--q:${(f.n>=NIVH?1:f.x/xpH(f.n)).toFixed(3)}"><i></i></div><p class="mut">${f.n>=NIVH?'Nível máximo.':`${Nu(f.x)} de ${Nu(xpH(f.n))} de experiência`}</p>${blocoFuncao(c)}</section>
 <section class="talL"><p class="pts">${L?`<b>${L}</b> ${L===1?'talento para escolher':'talentos para escolher'}.`:'Nenhum talento para escolher agora.'} Cada nível dá um. A experiência vem das masmorras e dos vilões.</p><div class="trilhas">${Object.values(TAL).map(T=>`<div style="--c:${T.c}"><h4>${T.n}${T.n==='Função'?`: ${FUNC[c].f.toLowerCase()}`:''}</h4>${Object.entries(T.t).map(([k,t])=>{const n=tal(k);return`<button data-a="tal" data-v="${k}" ${!L||n>=TALM?'disabled':''} class="${n?'tem':''}"><b>${t[0]}</b><span>${t[2](t[1]*Math.max(1,n))}${n&&n<TALM?`. Próximo: ${t[1]*(n+1)}`:''}</span><u>${[...Array(TALM)].map((_,i)=>`<i class="${i<n?'on':''}"></i>`).join('')}</u></button>`}).join('')}</div>`).join('')}</div>${gastosH(f)?bt('talZ','','Desfazer tudo e escolher de novo','É de graça.'):''}</section></div>`};
