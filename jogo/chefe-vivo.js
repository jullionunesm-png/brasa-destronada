/* Groundless King: o corpo vivo dos vilões. O corpo dobra (a cabeça puxa e o resto vem atrás), coisas da história de cada um giram em volta dele,
   se recolhem no aviso e se abrem no golpe, e a pisada racha o piso e levanta poeira. Só aparência; não muda golpe nem tempo. Carrega depois de sequencia.js. */
/* por vilão: o que gira, quantos, tamanho, cor da pisada, peso (0 não marca o chão). o: volume de viloes.js; w: arma em volume; t: textura; e outros desenhos vivos */
const ORB=[['t:bloco',5,.19,'#7fe0ff',1],['o:saca',3,.34,'#ffb070',1],['o:garrafa',4,.42,'#d97bff',.5],['fogo',5,.17,'#ff8a3a',1],['w:gelo',5,.42,'#7fe0ff',1],['o:quadro',3,.36,'#ff5fb0',0],['o:chave',4,.42,'#6b95ff',1],['bolha',5,.17,'#ffb46a',.6],
 ['o:carretel',4,.36,'#9d6bff',0],['o:caco',3,.13,'#b9a0ff',0],['t:rocha',5,.2,'#ffc46a',1],['o:semente',5,.36,'#a6ff3a',.8],['nevoa',4,.36,'#9d6bff',.7],['o:favo',4,.36,'#ffd21f',0],['o:semente',6,.4,'#a6ff3a',1],['o:sucata',4,.36,'#ff8a3a',1],
 ['t:rochaf',6,.18,'#ff8a3a',1],['raio',4,.19,'#ffd21f',.6],['o:sucata',6,.4,'#ff8a3a',1],['o:pistao',3,.36,'#ff6a3a',1],['o:ancora',3,.4,'#6b95ff',1],['raio',5,.17,'#7fe0ff',.6],['o:gancho',4,.42,'#7fe0ff',.8],['bolha',6,.17,'#7fe0ff',.7],
 ['bolha',7,.22,'#6b95ff',1],['o:pena',4,.42,'#ffc46a',.5],['o:lamina',3,.42,'#ff2e5f',1],['runa',8,.17,'#ffd21f',.7],['runa',8,.18,'#ffc46a',.8],['runa',12,.17,'#b9a0ff',0],['o:sinoM',3,.32,'#ffd21f',.8],['t:rochaf',5,.17,'#ff8a3a',1],
 ['o:ficha',5,.36,'#2fe08a',.6],['t:rocha',5,.19,'#9d8bff',1],['o:terminal',3,.3,'#ff5fb0',0],['bolha',6,.16,'#7fe0ff',.6],['t:rocha',7,.26,'#ffc46a',1],['lua',3,.3,'#b9a0ff',.4],['fogo',6,.19,'#ff5a2a',1],['w:espada',6,.3,'#ffd45c',.8]];
const iVil=e=>e.iV??(e.iV=Math.max(0,PHASES.findIndex(p=>p.key===e.k)));
const vivoB=new WeakMap(),molaB=e=>{let m=vivoB.get(e);if(!m)vivoB.set(e,m={x:0,v:0,t:tR,ab:1,pe:0,g:0});return m};
let marcasP=[];
/* a mola do corpo: um passo por quadro desenhado */
function passoB(e){const m=molaB(e),dt=clamp(tR-m.t,0,.05);m.t=tR;if(!mexe()){m.x=m.v=0;m.ab=1;return m}
 const h=G.golpes.find(h=>h.src===e&&!h.solto&&h.t<h.tel),avisa=h?clamp(h.t/h.tel,0,1):0,bate=e.golpeT>0,alvo=bate?e.f[0]*.34:h?-e.f[0]*.2*avisa:clamp(-e.vx*.05,-.3,.3)+(e.flash>0?(e.fdx||0)*.1:0);
 for(let k=0;k<2;k++){const d=dt/2;m.v+=((alvo-m.x)*150-m.v*11)*d;m.x+=m.v*d}m.x=clamp(m.x,-.5,.5);
 const abre=bate?1.55:h?1-.38*avisa:1;m.ab+=(abre-m.ab)*Math.min(1,dt*(bate?22:7));m.g+=dt*(h?1+3.2*avisa:1.05);return m}
/* figura em faixas: cada uma anda um pouco mais que a de baixo, e o corpo dobra em vez de tombar duro */
function poeDobra(q,x,y,m,{sx=1,sy=1,rot=0,a=1,cor,ca=1}){const s=q.s,W=q.c.width,H=q.c.height,oy=(OY(q)-90)*s,ox=(OX(q)-50)*s,N=m.n||16,pe=-oy,alt=Math.max(1,pe);g.save();g.translate(x*C,y*C);if(rot)g.rotate(rot);g.scale(sx,sy);
 const faixa=im=>{for(let i=0;i<N;i++){const y0=Math.floor(H*i/N),y1=Math.min(H,Math.floor(H*(i+1)/N)+1),u=clamp((pe-(y0+y1)/2)/alt,0,1),d=C*(m.x*u*u*1.25+(mexe()?.035*Math.sin(tR*2.3-u*2.6)*u:0));g.drawImage(im,0,y0,W,y1-y0,ox+d,oy+y0,W,y1-y0)}};
 g.globalAlpha=a;faixa(q.c);if(cor){g.globalAlpha=a*ca;faixa(branco(q,cor))}g.restore()}
/* o que gira: metade passa por trás do corpo, metade pela frente */
function orbeB(e,m,frente){const O=ORB[iVil(e)];if(!O||e.some)return;const[t,n,tm,c]=O,tam=tm*1.4,k=t.slice(2),R=(e.r*1.85+.3)*m.ab,cy=e.y-e.esc*.3-(e.ar||0),bai=.36;g.save();
 for(let i=0;i<n;i++){const a=m.g+i*TAU/n,sn=Math.sin(a);if(frente?sn<0:sn>=0)continue;const p=.86+.14*sn,x=(e.x+Math.cos(a)*R)*C,y=(cy+sn*R*bai+Math.sin(tR*2.1+i*1.9)*.12)*C,r=tam*C*p,al=(frente?1:.82);
  if(t[1]===':'){if(t[0]==='o'){const q=sprMec(k);poeS(q,x/C,y/C+tam*.9,{sx:tam*1.35*p,sy:tam*1.35*p,rot:Math.sin(tR*1.7+i*2)*.35,a:al})}else if(t[0]==='w')poeArma(k,x,y,t==='w:espada'?1.571+Math.cos(a)*.5:-1.571+Math.cos(a)*.35,tam*p,al);else poeT(tex(k==='rochaf'?k:k+i%3),x,y,r,r,tR*1.3+i*2,al)}
  else if(t==='fogo')fogoP(x,y+r,r*1.1,r*3.4,tR*1.7+i*.21,c,-Math.cos(a+1.57)*.35,al);
  else if(t==='raio'){poeT(tex('plasma'),x,y,r,r,tR*3+i,al);if(mexe()&&((tR*9|0)+i)%3===0)zigue(x/C,y/C,e.x+Math.cos(a)*e.r*.4,cy,c,.025)}
  else if(t==='nevoa')puf('sombra',x,y,r*.95,.42*al,a,i);
  else if(t==='lua')crescente(x,y,a+1.3,r,c,al);
  else if(t==='runa'){g.globalAlpha=al;runaP(i*5+1,x,y,r,'#1a0f2c',C*.1);runaP(i*5+1,x,y,r,c,C*.045);g.globalAlpha=1}
  else if(t==='bolha'){g.globalAlpha=al*.9;const G_=g.createRadialGradient(x-r*.3,y-r*.35,r*.05,x,y,r);G_.addColorStop(0,'#ffffff');G_.addColorStop(.25,mistura(c,'#ffffff',.45)+'88');G_.addColorStop(.75,c+'44');G_.addColorStop(1,mistura(c,'#ffffff',.6));g.fillStyle=G_;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.globalAlpha=1}}
 g.restore()}
/* pisada: uma por passo do corpo */
function pisaB(e,m){const O=ORB[iVil(e)],n=Math.floor((e.anda||0)*5/Math.PI);if(n===m.pe)return;const p=m.pe;m.pe=n;if(!p||!O[4]||(e.ar||0)>.1||e.voa||Math.hypot(e.vx,e.vy)<.5||!mexe())return;const lado=n%2?1:-1,x=e.x+lado*e.r*.45,y=e.y+.2;marcasP.push({x,y,t:tR,r:e.r*(.75+.35*O[4]),c:O[3],s:n*1.7});if(marcasP.length>7)marcasP.shift();
 for(let i=0;i<4;i++)bits.push({x:x+rnd(-.3,.3),y:y+rnd(-.1,.1),z:.05,u:rnd(-1.6,1.6),v:rnd(-.8,.8),w:rnd(1.5,3.4),l:1,d:2.2,c:O[3],s:rnd(.025,.05),q:i%3,r:i})}
{const z0=zonasChao;zonasChao=function(){if(marcasP.length){marcasP=marcasP.filter(k=>tR-k.t<1.3&&tR>=k.t);for(const k of marcasP){const q=(tR-k.t)/1.3,X=k.x*C,Y=k.y*C,r=k.r*C;g.save();ZC.quebra({x:k.x,y:k.y,r:k.r,c:k.c,s:k.s},X,Y-C*.12,q,1);if(q<.5)for(let i=0;i<4;i++){const a=i*1.571+k.s;puf('poeira',X+Math.cos(a)*r*(.5+q),Y+Math.sin(a)*r*.45,C*(.18+.35*q),.55*(1-q*2),a,i)}g.restore()}}return z0.apply(this,arguments)}}
{const d0=desInim;desInim=function(e){if(!boss(e)||e.nasce>0||e.some)return d0(e);const m=passoB(e);pisaB(e,m);orbeB(e,m,0);dobraE=m;try{d0(e)}finally{dobraE=null}orbeB(e,m,1)}}
{const p0=preparaPoderes;preparaPoderes=function(){const L=p0(),i=typeof G==='object'&&G&&G.foes?G.foes.filter(boss).map(iVil):[];for(const k of i){const t=ORB[k][0];if(t[0]==='o'&&t[1]===':')L.push(()=>sprMec(t.slice(2)));if(t[0]==='w'&&t[1]===':')L.push(()=>armaV(t.slice(2)))}return L}}
