/* Coroa Partida: a marca de cada fase (algo que só acontece ali) e o desenho das salas.
   MARCA[i]: n nome, qt quantos, d aviso, t tipo (tabela TM), k peça, c cor, e o resto são ajustes do tipo. G.mar guarda o estado da sala. */
const danoMar=(m=5)=>m*Math.sqrt(hm());
const mA=(n,t,k,c,d,o={})=>({n,t,k,c,d,...o});
const MARCA=[
 mA('Ganchos soltos','cai','gancho','#c8d8e8','Os ganchos do teto caem. Eles também acertam os inimigos.'),
 mA('Barris de inverno','rola','tora','#b0885a','Barris rolam pela despensa. Saia da faixa vermelha.'),
 mA('Garrafões','toca','garrafao','#7fe8c0','Bata no garrafão: ele estoura e congela quem estiver perto.',{ef:'gelo'}),
 mA('Respiros do forno','jato','respiro','#ff7a2a','O fogo sobe pelas grades. Empurre os inimigos para cima delas.'),
 mA('Sino da mesa','toca','sinoM','#ffd98a','Bata no sino: todos ficam tontos por um instante.',{ef:'tonto'}),
 mA('Cacos do teto','cai','caco','#c8b8ff','Pedaços de espelho caem do teto. Fique de olho no chão.',{r:1.1,qt:3}),
 mA('Luz da vela','luz','','#ffd98a','Dentro do círculo de luz, você bate 50% mais forte.'),
 mA('Bola de vidro','rola','bolaV','#ffb36b','Vidro quente rola pela sala e atropela todo mundo.'),
 mA('Alçapões','poco','','#8a6ad0','Os alçapões puxam quem passa perto. Empurre os inimigos.'),
 mA('Estátua do rei','torre','canhao','#8ab8ff','Bata na estátua: ela dispara nos inimigos.'),
 mA('Flor de seiva','cura','planta','#8fe06a','Bata na flor para recuperar vida e mana.'),
 mA('Vapor da estufa','jato','respiro','#c8f06a','Vapor quente sobe do chão, de tempos em tempos.',{qt:5}),
 mA('Totem de raiz','totem','totem','#a6d05a','O totem cura os inimigos. Quebre primeiro.'),
 mA('Favos que caem','cai','favo','#ffc83a','Favos pesados caem do teto. Eles também acertam os inimigos.',{qt:3}),
 mA('Boca da mata','poco','','#b8e04a','O chão tem bocas que puxam. Não lute em cima delas.',{qt:3}),
 mA('Rolo de aço','rola','tora','#8a94a0','O rolo passa e não escolhe lado.',{ferro:1,w:2}),
 mA('Escória','jato','respiro','#ff5a2a','A escória espirra das grades.',{qt:5,cada:2.4}),
 mA('Bobina mestra','toca','bobinaM','#6ac8ff','Bata na bobina: os raios saltam nos inimigos.',{ef:'raio'}),
 mA('Guindaste','cai','caixa','#c98a4a','O guindaste solta caixas. Atraia os inimigos para baixo.',{qt:2,r:1.6}),
 mA('Sirene de turno','totem','totem','#ff8a3a','A sirene conserta as máquinas. Quebre primeiro.'),
 mA('Barris do porto','rola','tora','#6a8a9a','Barris rolam com a maré.'),
 mA('Coral vivo','torre','canhao','#ff8ab8','Bata no coral: ele solta espinhos nos inimigos.'),
 mA('Mastros podres','cai','tronco','#a08a68','Pedaços do navio despencam. Olhe para o chão.',{r:1.6}),
 mA('Fontes ferventes','jato','respiro','#7fd8ff','A água ferve e sobe. Veja onde ficam os buracos.',{qt:5}),
 mA('Redemoinhos','poco','','#3a9ad8','Os redemoinhos puxam para o meio.',{qt:3}),
 mA('Relógio de sol','luz','','#ffcf6a','A luz do relógio anda. Dentro dela, você bate 50% mais forte.'),
 mA('Pêndulo','rola','lamina','#d8c8b0','O pêndulo corta a sala de lado a lado.',{w:1.6,cada:5}),
 mA('Guarda da tumba','torre','canhao','#e3bb6a','Bata na estátua: ela acorda e atira nos inimigos.'),
 mA('Olho de água','cura','planta','#6ae0c0','Bata na planta do oásis para recuperar vida e mana.'),
 mA('Último sino','toca','sinoM','#c9aaff','Bata no sino: o tempo dos inimigos para.',{ef:'tempo'}),
 mA('Refletores','luz','','#ff7ae0','O refletor procura alguém. Dentro dele, você bate 50% mais forte.',{v:2.2}),
 mA('Trilho vivo','rola','vagao','#ff4ad8','O trem corta a estação. Ele também atropela os inimigos.',{w:2,cada:7}),
 mA('Caixa de memórias','cura','bau','#c9aaff','Bata na caixa: uma lembrança boa devolve vida e mana.'),
 mA('Prédio caindo','cai','caixa','#8a94a8','O prédio solta pedaços.',{qt:3}),
 mA('Antena','totem','totem','#4ad8ff','A antena conserta os inimigos. Quebre primeiro.'),
 mA('Alarme','toca','sinoM','#ff5a6a','Bata no alarme: a porta de ar empurra todo mundo para longe.',{ef:'empurra'}),
 mA('Pedras em órbita','rola','pedra','#b0a090','Pedras cruzam a sala.',{qt:2}),
 mA('Flores da lua','cura','planta','#c8b0ff','Bata na flor da lua para recuperar vida e mana.'),
 mA('Lente do sol','luz','','#ffe08a','A lente queima os inimigos dentro da luz e dá força a você.',{v:1.8,fogo:1}),
 mA('Buracos no céu','poco','','#a878ff','O vazio puxa tudo o que chega perto.',{qt:4})
];
const fixo=(n,k,o={})=>{const m=G.mar,L=[];for(let i=0;i<n;i++){const[x,y]=vago(3,99,G.p,4.2);const q={k:k.k+'~'+k.c,x,y,r:.55,hp:0,v:1e9,t:rnd(0,1),c:k.c,...o};m.o.push(q);L.push(q)}return L};
const golpeMar=(M,o)=>golpe({cor:'rubro',cenario:1,todos:danoMar(),solto:1,m:.65,c:M.c,mudo:1,...o});
/* i ao entrar na sala, p a cada passo */
const TM={
 cai:{p(m,M,dt){if((m.cd-=dt)>0)return;m.cd=M.cada||4.6;for(let i=0;i<(M.qt||2);i++){const p=G.p,x=clamp(i?rnd(2.5,W-2.5):p.x+rnd(-.8,.8),2,W-2),y=clamp(i?rnd(2.5,H-2.5):p.y+rnd(-.8,.8),2.2,H-2);m.q.push({x,y,t:0,T:1.25+i*.18});golpeMar(M,{x,y,r:M.r||1.35,tel:1.25+i*.18,exp:1,mudo:0})}}},
 rola:{p(m,M,dt){for(const q of m.q)q.t+=0;if((m.cd-=dt)>0)return;m.cd=M.cada||6;for(let i=0;i<(M.qt||1);i++){const y=clamp((i?rnd(2.4,H-2.4):G.p.y),2.4,H-2.2),s=pick([-1,1]),w=M.w||1.5;m.q.push({x:W/2,y,s,t:0,T:1.25,d:.7,rol:1});golpeMar(M,{forma:'linha',x:0,y,ang:0,L:W,w,tel:1.25,dur:.5,oc2:1,m:.75,bate:()=>{toca('boss');treme(.25)}})}toca('aviso')}},
 jato:{i(m,M){m.f=fixo(M.qt||4,M);m.u=0},p(m,M,dt){if((m.cd-=dt)>0)return;m.cd=M.cada||2.9;const n=m.f.length,q=m.f[m.u++%n],z=m.f[m.u%n];for(const o of n>4?[q,z]:[q])golpeMar(M,{x:o.x,y:o.y,r:1.3,tel:1,exp:1,mudo:0,m:.6,bate:()=>{faiscas(o.x,o.y,26,['#fff',M.c],9,-Math.PI/2);efeito({k:'fumo',x:o.x,y:o.y-.6,r:1.1,c:M.c,d:.6})}})}},
 poco:{i(m,M){for(let i=0;i<(M.qt||2);i++){const[x,y]=vago(3.4,99,G.p,5);m.o.push({k:'poco',x,y,r:1,hp:0,v:1e9,t:0,c:M.c})}},p(m,M,dt){for(const o of m.o){const pux=(q,f,voa)=>{const d=dist(q,o);if(d<3&&d>.15){const a=angDe(q,o),v=f*(1-d/3.4);anda(q,Math.cos(a)*v*dt,Math.sin(a)*v*dt,voa)}return d<.6};if(G.p.est!=='esq'&&pux(G.p,3.6)&&!(o.g>0)){o.g=1.1;recebe(.5)}if(o.g>0)o.g-=dt;o.h=(o.h||0)-dt;const bt=o.h<=0;if(bt)o.h=.6;for(const e of vivos())if(pux(e,2.6)&&bt)ferirInimigo(e,danoMar(1.2),undefined,'cenario',{dot:1})}}},
 toca:{i(m,M){fixo(2,M,{hp:1,rc:11,q:o=>efToca(M,o)})}},
 torre:{i(m,M){fixo(2,M,{hp:1,rc:8,q:o=>{for(let i=0;i<7;i++)depois(i*.09,()=>{const L=vivos();if(!L.length)return;const e=pick(L),a=angDe(o,e);G.balas.push({heroi:1,x:o.x,y:o.y-.4,vx:Math.cos(a)*13,vy:Math.sin(a)*13,r:.2,dano:danoArma()*.8,vida:1.4,c:M.c,poder:1,teleguia:e,emp:4});toca('s')})}})}},
 cura:{i(m,M){fixo(1,M,{hp:2,rc:22,q:o=>{curar(G.max*.05);calor(2);onda(o.x,o.y,2,M.c,.5);faiscas(o.x,o.y,22,['#fff',M.c],6)}})}},
 totem:{i(m,M){fixo(1,M,{hp:5,q:o=>{texto(o.x,o.y-1.2,'QUEBROU',M.c,1.2);for(const e of vivos())if(!boss(e)&&e.k!=='selo'){tonteia(e,1.8);ferirInimigo(e,danoMar(),undefined,'cenario')}calor(2)},mv:(o,dt)=>{for(const e of vivos())if(e.k!=='selo'&&e.hp<e.max)e.hp=Math.min(e.max,e.hp+e.max*.03*dt)}})}},
 luz:{i(m){m.x=W/2;m.y=H/2+1;m.a=rnd(0,6)},p(m,M,dt){m.a+=dt*(M.v||1)*.22;m.x=W/2+Math.cos(m.a)*(W*.29);m.y=H/2+.3+Math.sin(m.a*1.6)*(H*.24);m.on=dist(G.p,m)<2.3;if(M.fogo&&(m.cd-=dt)<0){m.cd=.5;for(const e of vivos())if(dist(e,m)<2.3)ferirInimigo(e,danoMar(.8),undefined,'fogo',{dot:1})}}}
};
function efToca(M,o){onda(o.x,o.y,M.ef==='tonto'||M.ef==='tempo'?9:4.5,M.c,.55);treme(.35);toca(M.k==='sinoM'?'boss':'brk');if(M.ef==='tempo'){G.pausaMundo=Math.max(G.pausaMundo,2.2);return}
 for(const e of vivos()){if(e.k==='selo')continue;const d=dist(e,o);if(M.ef==='tonto'){if(!boss(e))tonteia(e,1.6)}else if(M.ef==='raio'){if(d<8)raio(e,danoMar(4))}else if(d<4.5){if(M.ef==='gelo'){congela(e,2.4);ferirInimigo(e,danoMar(4),angDe(o,e),'gelo')}else{const a=angDe(o,e);e.kx+=Math.cos(a)*18;e.ky+=Math.sin(a)*18;ferirInimigo(e,danoMar(4),a,'cenario')}}}
 if(M.ef==='empurra')for(const b of G.balas)if(!b.heroi)b.vida=0}
const temMar=()=>combate()&&G.obj&&!G.limpa&&!G.espera;
function passoMar(dt){if(!temMar()||G.p.est==='morto'){if(G.mar&&G.limpa)G.mar=null;return}const M=MARCA[ph()];
 if(!G.mar){G.mar={o:[],q:[],cd:3,t:0};TM[M.t].i?.(G.mar,M);if(typeof forno!=='undefined'&&M.k&&TM[M.t].p&&!TM[M.t].i)forno.push(()=>branco(sprMec(M.k+'~'+M.c)));if(G.marV!==ph()){G.marV=ph();depois(3.2,()=>{if(G.mar)aviso(M.n+'. '+M.d)})}}
 const m=G.mar;m.t+=dt;TM[M.t].p?.(m,M,dt);
 for(const q of m.q)q.t+=dt;m.q=m.q.filter(q=>q.t<q.T+(q.d||.25));
 for(const o of m.o){o.t+=dt;if(o.inv>0)o.inv-=dt;if(o.fl>0)o.fl-=dt;if(o.dorme>0){o.dorme-=dt;if(o.dorme<=0){onda(o.x,o.y,.9,o.c,.4)}continue}o.mv?.(o,dt);
  if(o.hp>0&&!(o.inv>0))for(const b of G.balas)if(b.heroi&&b.vida>0&&!(b.jm&&b.jm.has(o))&&Math.hypot(o.x-b.x,o.y-.3-b.y)<o.r+b.r+.1){(b.jm=b.jm||new Set()).add(o);bateO(o);break}}
 m.o=m.o.filter(o=>!o.fim)}
const marDano=()=>G.mar&&G.mar.on?1.5:1;
/* peças novas: a cor vem depois do ~ no nome */
Object.assign(OM,{
 gancho:(m,c)=>{for(let i=0;i<5;i++)anel([0,1.9-i*.2,0],.07,.022,m.fe,{rot:[1.57,i%2?1.57:0,0]});curva([[0,1,0],[.02,.6,0],[.3,.34,0],[.5,.6,0],[.42,.84,0]],.07,.03,m.fe);eli([0,.62,.05],[.2,.42,.18],mt('#9a4a42','couro'))},
 caco:(m,c)=>{for(const[x,h,a]of[[0,1.2,0],[-.25,.8,.4],[.24,.9,-.35]])osso([x,.2,0],[0,0,a],()=>crist([0,h/2,0],h*.62,.17,mt(c,'gelo',{r:.05})))},
 favo:(m,c)=>{for(const[x,y]of[[0,.5],[.42,.75],[-.42,.75],[0,1],[.42,.27],[-.42,.27]]){cone([x,y,0],.2,.25,.25,.02,mt(c,'couro'),{rot:[1.57,0,0]});cone([x,y,.17],.06,.15,.15,.01,mt('#6a3a10','couro'),{rot:[1.57,0,0]})}},
 caixa:(m,c)=>{cxa([0,.5,0],[.55,.45,.45],.03,m.md);for(const x of[-.5,.5])cxa([x,.5,.45],[.06,.48,.03],.01,mt(c,'aco'));cxa([0,.5,.47],[.5,.06,.02],.01,mt(c,'aco'),{rot:[0,0,.6]})},
 tronco:(m,c)=>{osso([0,.5,0],[0,0,1.2],()=>{cone([0,0,0],1,.26,.2,.03,mt(c,'madeira'));for(const y of[-.6,0,.6])anel([0,y,0],.24,.04,m.fr)})},
 tora:(m,c)=>{const t=mt(c,c==='#8a94a0'?'aco':'madeira');osso([0,.55,0],[0,0,1.57],()=>{cone([0,-.35,0],.36,.42,.52,.03,t);cone([0,.35,0],.36,.52,.42,.03,t);for(const y of[-.5,0,.5])anel([0,y,0],y?.48:.53,.045,m.fr)})},
 bolaV:(m,c)=>{eli([0,.65,0],[.62,.62,.62],mt(c,'gelo',{r:.05}));eli([.1,.7,.2],[.3,.3,.3],LZ(c))},
 lamina:(m,c)=>{cap([0,1.2,0],[0,2.2,0],.05,.05,m.fe);osso([0,.65,0],[1.57,0,0],()=>cone([0,0,0],.03,.75,.75,.01,m.fe));cxa([0,1.15,0],[.3,.1,.09],.02,m.ou)},
 pedra:m=>{eli([0,.7,0],[.72,.62,.6],m.st,{k:.12});eli([.35,.95,.2],[.3,.28,.28],m.st,{k:.1});crist([-.2,1.1,.35],.18,.08,LZ('#a878ff'))},
 garrafao:(m,c)=>{const v=mt('#2f6a5a','gelo',{r:.08});eli([0,.6,0],[.5,.55,.5],v);cone([0,1.3,0],.25,.15,.12,.03,v);cone([0,1.55,0],.07,.12,.12,.02,m.md);eli([0,.5,.1],[.3,.3,.3],LZ(c));for(const y of[.3,.8])anel([0,y,0],.46,.03,m.ou)},
 sinoM:(m,c)=>{for(const k of[-1,1])cap([k*.6,0,0],[k*.5,1.7,0],.07,.06,m.md);cap([-.6,1.7,0],[.6,1.7,0],.07,.07,m.md);cone([0,1.05,0],.36,.42,.2,.05,m.ou);anel([0,.7,0],.42,.05,m.ou);eli([0,1.42,0],[.2,.14,.2],m.ou);eli([0,.62,0],[.1,.1,.1],LZ(c))},
 bobinaM:(m,c)=>{cone([0,.12,0],.12,.45,.4,.03,m.fe);cone([0,.75,0],.55,.14,.12,.02,m.fe);for(let i=0;i<6;i++)anel([0,.36+i*.15,0],.24,.045,m.ou);eli([0,1.5,0],[.28,.22,.28],LZ(c))},
 planta:(m,c)=>{const f=mt('#3a6a34','couro');for(let i=0;i<7;i++){const a=i*.898;lamin([Math.sin(a)*.35,.3,Math.cos(a)*.35],.42,.13,.015,f,{rot:[.9*Math.cos(a),0,-.9*Math.sin(a)]})}cap([0,.1,0],[0,.9,0],.07,.05,f);for(let i=0;i<6;i++){const a=i*1.047;lamin([Math.sin(a)*.2,1.1,Math.cos(a)*.2],.28,.13,.015,mt(c,'pano'),{rot:[.7*Math.cos(a),0,-.7*Math.sin(a)]})}eli([0,1.08,0],[.14,.16,.14],LZ(c))},
 totem:(m,c)=>{for(let i=0;i<3;i++){cxa([0,.35+i*.55,0],[.32-i*.03,.25,.28-i*.03],.05,i%2?m.md:m.st,{rot:[0,i*.25,0]});for(const k of[-1,1])cxa([k*.12,.4+i*.55,.29-i*.02],[.05,.035,.02],.01,LZ(c))}for(const k of[-1,1])cap([k*.25,1.75,0],[k*.6,2.1,0],.08,.03,m.os);anel([0,.08,0],.45,.05,m.fe)},
 respiro:(m,c)=>{cone([0,.05,0],.05,.62,.58,.02,m.fe);for(let i=-2;i<3;i++)cap([i*.2,.13,-.45],[i*.2,.13,.45],.035,.035,m.fr);cone([0,.08,0],.03,.5,.5,.01,LZ(c));anel([0,.12,0],.56,.06,m.fe)},
 canhao:(m,c)=>{cone([0,.15,0],.15,.48,.42,.03,m.st);cxa([0,.6,0],[.24,.35,.2],.06,m.st);eli([0,1.2,0],[.2,.24,.2],m.st);for(const k of[-1,1]){cap([k*.3,.85,0],[k*.3,.5,.3],.1,.08,m.st);cxa([k*.08,1.22,.18],[.035,.025,.02],.005,LZ(c))}for(let i=-1;i<2;i++)crist([i*.13,1.5,0],.14,.06,m.ou);crist([0,.62,.34],.2,.12,LZ(c))},
 bau:(m,c)=>{cxa([0,.35,0],[.55,.3,.35],.04,m.md);osso([0,.65,-.3],[-.7,0,0],()=>cxa([0,.05,.3],[.55,.1,.35],.05,m.md));for(const k of[-.45,.45])cxa([k,.35,.02],[.05,.32,.36],.01,m.ou);eli([0,.7,.02],[.4,.1,.24],LZ(c))}
});
/* chão: poços e luz */
function marChao(){const m=G.mar;if(!m)return;const M=MARCA[ph()];for(const o of m.o)if(o.k==='poco'){const X=o.x*C,Y=o.y*C;g.globalAlpha=.85;el(X,Y,C*.95,C*.8,rg(X,Y,C,'#020104','#0a0612',M.c+'00'));g.lineCap='round';for(let i=0;i<9;i++){const a=i*.698+tR*2.4,q=(tR*.55+i*.11)%1,r=C*2.3*(1-q);g.globalAlpha=Math.sin(q*Math.PI)*.6;g.strokeStyle=M.c;g.lineWidth=C*.05*(1-q*.5);g.beginPath();g.ellipse(X,Y,r,r*.86,0,a,a+.75);g.stroke()}g.globalAlpha=1}
 if(m.x!==undefined&&M.t==='luz'){const X=m.x*C,Y=m.y*C;g.globalCompositeOperation='lighter';g.globalAlpha=m.on?.34:.2;el(X,Y,C*2.3,C*2.3,rg(X,Y,C*2.3,M.c,M.c+'99',M.c+'00'));g.globalCompositeOperation='source-over';g.globalAlpha=.75;g.strokeStyle=M.c;g.lineWidth=C*.045;g.setLineDash([C*.3,C*.2]);g.lineDashOffset=-tR*C*.4;g.beginPath();g.arc(X,Y,C*2.3,0,7);g.stroke();g.setLineDash([]);g.globalAlpha=1;luz(m.x,m.y,4.2,M.c,.9)}}
function marCoisas(L){const m=G.mar;if(!m)return;const M=MARCA[ph()];
 for(const o of m.o)if(o.k!=='poco'){const plano=M.k==='respiro';L.push([plano?-1:o.y,()=>{const X=o.x*C,Y=o.y*C,z=o.dorme>0;if(!plano)sombra(o.x,o.y+.1,.6,.5);poeS(sprMec(o.k),o.x,o.y+.3,{cor:o.fl>0?'#fff':z?'#14101e':null,ca:o.fl>0?.7:.65});if(z)return;luz(o.x,o.y-.4,1.8,M.c,.6);if(o.hp>0){g.globalAlpha=.7;g.strokeStyle=M.t==='totem'?'#ff8a7a':'#ffffff';g.lineWidth=C*.035;g.setLineDash([C*.14,C*.12]);g.lineDashOffset=-tR*C*.5;g.beginPath();g.ellipse(X,Y+C*.12,C*.7,C*.34,0,0,7);g.stroke();g.setLineDash([]);g.globalAlpha=1}}])}
 for(const q of m.q){const s=()=>sprMec(M.k+'~'+M.c);if(q.rol){if(q.t<q.T-.05)continue;const u=(q.t-q.T)/.5,x=q.s>0?-1.5+u*(W+3):W+1.5-u*(W+3);L.push([q.y+.3,()=>{sombra(x,q.y+.2,.9,.5);if(M.k==='vagao')for(let i=0;i<3;i++)poeS(s(),x-q.s*i*2.6,q.y+.7,{sx:q.s});else poeS(s(),x,q.y+.5,{rot:M.k==='lamina'?q.s*.3:x*1.1*1})}])}
  else{const u=q.t/q.T;if(u<.55)continue;const h=u<1?(1-u)/.45*7:0;L.push([q.y+.2,()=>{g.globalAlpha=q.t>q.T?1-(q.t-q.T)/.25:1;poeS(s(),q.x,q.y+.4-h);g.globalAlpha=1}])}}}
/* ================= DESENHO DAS SALAS ================= */
/* doze composições; a fase e a sala mudam as medidas. Metade esquerda: a outra é espelho (ou gira, se o último número for 1) */
const faixaN=(a,b,p=1)=>{const L=[];for(let i=a;i<=b;i+=p)L.push(i);return L};
const COMPO=[
 a=>[3+a,7+a%2].flatMap(x=>faixaN(3,9,2+a%2).map(y=>[x,y])),
 a=>[3,9].flatMap(y=>faixaN(3+a%2,8,1).filter(x=>x%(3+a%2)).map(x=>[x,y])),
 a=>[[6-a%2,4],[5-a%2,5],[4,6],[5-a%2,7],[6-a%2,8]].concat(a>1?[[9,3]]:[]),
 a=>faixaN(0,4).map(i=>[3+i,(a%2?8-i:3+i)]).concat(a>1?[[9,9-a]]:[]),
 a=>[[3+a%2,3],[4+a%2,3],[3+a%2,4],[4+a%2,4],[6+a%2,8],[7+a%2,8],[6+a%2,9]].concat(a>1?[[3,9]]:[]),
 a=>[[4,3],[5,3],[6,3],[4,4],[4,8],[4,9],[5,9],[6,9]].map(([x,y])=>[x+a%3-1,y]),
 a=>faixaN(2,8,2).flatMap(x=>[3,6,9].map(y=>[x+(y/3+a)%2,y])).filter((_,i)=>(i+a)%4!==3),
 a=>faixaN(2,10).filter(y=>Math.abs(y-(4+a))>1).map(y=>[5+a%2,y]),
 a=>[[8,3],[6,4],[4,6],[6,8],[8,9]].map(([x,y])=>[x-a%2,y]).concat(a>1?[[2,3],[2,9]]:[[4,3]]),
 a=>[[3,6],[4,6],[5,6],[6,6]].slice(a%2).concat([[8,2+a],[8,3+a],[8,9]]),
 a=>faixaN(3,9,3).flatMap(y=>[[2,y],[3,y],...(a%2?[[4,y]]:[])]).concat([[8,4+a]]),
 a=>[[3,4],[3,5],[3,7],[3,8],[4,3],[5,3+(a>1)],[7,3],[4,9],[7,9]].map(([x,y])=>[x+a%2,y])
];
const EXTRA=[[],[[9,2]],[[2,2]],[[2,10]],[[9,10]],[[2,6]],[[7,2],[7,10]],[[2,2],[2,10]],[[6,2]],[[6,10]]];
/* os desenhos têm 11 blocos de meia largura por 13 de altura. Na sala grande cada um ocupa um lado da metade (perto da parede ou perto do centro) e um motivo menor preenche o outro */
const SX=W/2-11,SY=(H-13)/2;
const MOTIVO=[[[0,3],[1,3],[0,H-4],[1,H-4]],[[0,4],[0,5],[1,H-5]],[[1,2],[0,VY0-2],[0,VY1+1],[1,H-3]],[[0,3],[1,4],[1,H-5],[0,H-4]],[[1,3],[1,4],[1,H-4],[1,H-5]],[[0,2],[1,VY0-2],[1,VY1+1],[0,H-3]],[[1,5],[0,H-4],[1,H-4]]];
const plantaF=(i,j)=>{const u=((i%40)*3+j)*31%120,a=u%12,v=u/12|0,fora=(u+v)%2,L=COMPO[a](v%4).concat(EXTRA[v]).map(([x,y])=>[x+(fora?0:SX),y+SY]).concat(MOTIVO[(u+i)%7].map(([x,y])=>[x+(fora?W/2-4:2+(u%2)),y])).filter(([x,y])=>x>1&&y>1&&x<W/2&&y<H-2);return L.flatMap(([x,y])=>[[x,y],v%3===1?[W-1-x,H-1-y]:[W-1-x,y]])};
/* arena de cada vilão: o miolo fica livre para a luta */
const ARV=[[[3,3],[3,9]],[[2,4],[2,8]],[[4,2],[4,10]],[[3,6]],[[2,3],[3,10],[5,10]],[[5,2],[2,6],[5,10]],[[2,2],[3,2],[2,10],[3,10]],[[6,2],[6,10]],[[3,4],[3,8]],[[4,3],[2,9]]], ARX=[[],[[7,10]],[[7,2]],[[1,3],[1,9]]];
const arenaV=i=>ARV[(i*3)%10].concat(ARX[(i/10|0)%4]).map(([x,y])=>[x+1,y<5?y+1:y>7?y+H-14:y+SY]);
