/* Groundless King: o corpo vivo dos vilões. O corpo dobra (a cabeça puxa e o resto vem atrás), coisas da história de cada um giram em volta dele,
   se recolhem no aviso e se abrem no golpe, e a pisada racha o piso e levanta poeira. Só aparência; não muda golpe nem tempo. Carrega depois de sequencia.js. */
/* por vilão: o que gira, quantos, tamanho, cor da pisada, peso (0 não marca o chão). o: volume de viloes.js; w: arma em volume; t: textura; e outros desenhos vivos */
const ORB=[['t:bloco',5,.19,'#7fe0ff',1],['o:saca',3,.34,'#ffb070',1],['o:garrafa',4,.42,'#d97bff',.5],['fogo',5,.17,'#ff8a3a',1],['w:gelo',5,.42,'#7fe0ff',1],['o:quadro',3,.36,'#ff5fb0',0],['o:chave',4,.42,'#6b95ff',1],['bolha',5,.17,'#ffb46a',.6],
 ['o:carretel',4,.36,'#9d6bff',0],['o:caco',3,.13,'#b9a0ff',0],['t:rocha',5,.2,'#ffc46a',1],['o:semente',5,.36,'#a6ff3a',.8],['nevoa',4,.36,'#9d6bff',.7],['o:favo',4,.36,'#ffd21f',0],['o:semente',6,.4,'#a6ff3a',1],['o:sucata',4,.36,'#ff8a3a',1],
 ['t:rochaf',6,.18,'#ff8a3a',1],['raio',4,.19,'#ffd21f',.6],['o:sucata',6,.4,'#ff8a3a',1],['o:pistao',3,.36,'#ff6a3a',1],['o:ancora',3,.4,'#6b95ff',1],['raio',5,.17,'#7fe0ff',.6],['o:gancho',4,.42,'#7fe0ff',.8],['bolha',6,.17,'#7fe0ff',.7],
 ['bolha',4,.17,'#6b95ff',1],['o:pena',4,.42,'#ffc46a',.5],['o:lamina',3,.42,'#ff2e5f',1],['runa',8,.17,'#ffd21f',.7],['runa',8,.18,'#ffc46a',.8],['runa',12,.17,'#b9a0ff',0],['o:sinoM',3,.32,'#ffd21f',.8],['t:rochaf',5,.17,'#ff8a3a',1],
 ['o:ficha',5,.36,'#2fe08a',.6],['t:rocha',5,.19,'#9d8bff',1],['o:terminal',3,.3,'#ff5fb0',0],['bolha',6,.16,'#7fe0ff',.6],['t:rocha',7,.26,'#ffc46a',1],['lua',3,.3,'#b9a0ff',.4],['fogo',6,.19,'#ff5a2a',1],['w:espada',6,.3,'#ffd45c',.8]];
const iVil=e=>e.iV??(e.iV=Math.max(0,PHASES.findIndex(p=>p.key===e.k)));
const vivoB=new WeakMap(),molaB=e=>{let m=vivoB.get(e);if(!m)vivoB.set(e,m={o:e,x:0,v:0,t:tR,ab:1,pe:0,g:0,f:Math.random()*6.28});return m};
let marcasP=[];
/* a mola do corpo: um passo por quadro desenhado */
function passoB(e){const m=molaB(e),dt=clamp(tR-m.t,0,.05);m.t=tR;if(!mexe()){m.x=m.v=0;m.ab=1;return m}
 const h=G.golpes.find(h=>h.src===e&&!h.solto&&h.t<h.tel),avisa=h?clamp(h.t/h.tel,0,1):0,bate=e.golpeT>0,alvo=bate?e.f[0]*.34:h?-e.f[0]*.2*avisa:clamp(-e.vx*.05,-.3,.3)+(e.flash>0?(e.fdx||0)*.1:0);
 for(let k=0;k<2;k++){const d=dt/2;m.v+=((alvo-m.x)*150-m.v*11)*d;m.x+=m.v*d}m.x=clamp(m.x,-.5,.5);
 const abre=bate?1.55:h?1-.38*avisa:1;m.ab+=(abre-m.ab)*Math.min(1,dt*(bate?22:7));m.g+=dt*(h?1+3.2*avisa:1.05);return m}
/* corpo vivo (desenho animado): a figura vira uma malha e cada parte anda no seu tempo. Pernas dobram com os pés presos, o tronco sobe e desce,
   cabeça, ombros e a mão da arma vêm atrasados, capa e panos ondulam. A mola do corpo (m.x) puxa o alto nos golpes. Movimento reduzido: nada disso */
/* ritmo (rad/s) e força por corpo: pesado é lento, leve é rápido */
const PESADO='colosso sino fornalha ima prisma sapo mainframe cerbero v0 v1 v3 v15 v18 v30 v36 toco', LEVE='vespa vulto boneca duelista arqueiro hacker moto escaravelho caranguejo';
const jeito=k=>k==='medusa'?[4.2,1,1]:k==='drone'||k==='vespa'?[5.5,1,2]:k==='leviata'?[2,.25,0]:PESADO.split(' ').includes(k)?[2.6,.9,3]:LEVE.split(' ').includes(k)?[6,.85,0]:[3.9,1,0];
const liso=t=>{t=t<0?0:t>1?1:t;return t*t*(3-2*t)};
function poeDobra(q,x,y,m,{sx=1,sy=1,rot=0,a=1,cor,ca=1}){const s=q.s,W=q.c.width,H=q.c.height,oy=(OY(q)-90)*s,ox=(OX(q)-50)*s,alt=Math.max(1,-oy),v=mexe()?1:0,f=m.f??(m.f=Math.random()*6.28),o=m.o,
  [w,forca,tipo]=jeito(o&&o.k),luta=o&&(o.golpeT>0||o.at||G.golpes.some(h=>h.src===o&&!h.solto&&h.t<h.tel)),anda=o&&Math.hypot(o.vx||0,o.vy||0)>.4,
  A=v*forca*(luta?.25:anda?.55:1)*.07,ph=tR*w+f,onda=p=>{const n=Math.sin(p);return tipo===3?Math.sign(n)*Math.pow(Math.abs(n),.6):n},B=onda(ph),L=onda(ph-1.2),E=onda(ph-1.7),D_=onda(ph+.5),lento=Math.sin(ph*.5),lentoT=Math.sin(ph*.5-1.2),est=clamp((m.v||0)*.025,-.07,.07)*v,cx=-ox,meia=alt*.42;
 g.save();g.translate(x*C,y*C);if(tipo===2)rot+=.14*Math.sin(ph*.45)*v;if(rot)g.rotate(rot);g.scale(sx*(1-est*.7),sy*(1+est));
 /* para onde vai o ponto (px,py) da figura */
 const vai=(px,py)=>{const u=clamp((-oy-py)/alt,0,1),l=clamp((px-cx)/meia,-1,1);let dx=m.x*C*u*u*1.25,dy=0;
  if(v){if(tipo===1){/* medusa: o sino abre e fecha, os tentáculos vêm depois */const sino=liso((u-.45)/.2);dx+=l*meia*.2*B*sino*forca+(1-sino)*alt*.075*Math.sin(ph-(1-u)*7+l)*forca;dy-=alt*(.09*onda(ph-.9)+sino*(u-.55)*.3*B-(1-sino)*.05*Math.sin(ph-1.5-(1-u)*5))*forca}
   else if(tipo===2){dy-=alt*(.1*Math.sin(ph*.7)+Math.abs(l)*.05*B)*forca;dx+=alt*.05*lentoT*forca}
   else{const joelho=liso((u-.06)/.34),cabeca=liso((u-.62)/.2),lado=liso((Math.abs(l)-.25)/.5)*liso((u-.18)/.25);
    dy-=A*alt*(B*joelho+.9*(L-B)*cabeca+lado*1.7*(l>0?E:D_));
    dx+=A*alt*(.8*lento*joelho+.9*lentoT*u*u+lado*.9*Math.sin(ph-u*7+l))+l*meia*A*1.6*B*liso(1-Math.abs(u-.55)*3.5)}}
  if(m.desce){const z=liso((u-.3)/.6);dy+=alt*m.desce*.42*z}
  return[ox+px+dx,oy+py+dy]};
 const X=[0,...[-.5,0,.5].map(l=>Math.round(clamp(cx+l*meia,1,W-1))),W],N=m.n===6?6:9,Y=[...Array(N+1)].map((_,i)=>Math.round(H*i/N)),P=Y.map(py=>X.map(px=>vai(px,py))),so=a>.9?1:0;
 /* o setTransform do jogo multiplica pela resolução interna (ESC, cena.js): aqui precisa o original, senão o corpo sai do lugar */const T=g.getTransform(),poeT_=CanvasRenderingContext2D.prototype.setTransform,malha=im=>{for(let i=0;i<N;i++)for(let j=0;j<X.length-1;j++){const w_=X[j+1]-X[j],h=Y[i+1]-Y[i];if(w_<=0||h<=0)continue;const p=P[i][j],d=P[i][j+1],b=P[i+1][j],c=P[i+1][j+1];
   /* bordas médias, para as células vizinhas se encontrarem */const ux=(d[0]-p[0]+c[0]-b[0])/2/w_,uy=(d[1]-p[1]+c[1]-b[1])/2/w_,vx=(b[0]-p[0]+c[0]-d[0])/2/h,vy=(b[1]-p[1]+c[1]-d[1])/2/h,mx=(p[0]+d[0]+b[0]+c[0])/4,my=(p[1]+d[1]+b[1]+c[1])/4;
   const ex=mx-ux*w_/2-vx*h/2,ey=my-uy*w_/2-vy*h/2;poeT_.call(g,T.a*ux+T.c*uy,T.b*ux+T.d*uy,T.a*vx+T.c*vy,T.b*vx+T.d*vy,T.a*ex+T.c*ey+T.e,T.b*ex+T.d*ey+T.f);const mw=Math.min(so,W-X[j+1]),mh=Math.min(so,H-Y[i+1]);g.drawImage(im,X[j],Y[i],w_+mw,h+mh,0,0,w_+mw,h+mh)}};
 g.globalAlpha=a;malha(q.c);if(cor){g.globalAlpha=a*ca;malha(branco(q,cor))}g.restore()}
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
{const d0=desInim;desInim=function(e){if(e.k==='leviata'&&!e.some)focoL(e);if(!boss(e)||e.nasce>0||e.some)return d0(e);const m=passoB(e);m.desce=e.k==='leviata'?sobraL(e):0;pisaB(e,m);orbeB(e,m,0);dobraE=m;try{d0(e)}finally{dobraE=null}orbeB(e,m,1)}}
/* Leviatã: 16 quadros do ciclo do pescoço (viloes-v.js), contados da entrada em cena; a faixa de cima completa o movimento entre um quadro e outro */
const QL=16,cicloDe=e=>{const m=molaB(e);return((tR-(m.t0??(m.t0=tR)))/3.4%1+1)%1};
const sobraL=e=>{if(!mexe()||e.golpeT>0||G.golpes.some(h=>h.src===e&&!h.solto&&h.t<h.tel))return 0;const c=cicloDe(e);return mergulhoL(c)-mergulhoL((c*QL|0)/QL)};
{const q0=quadroI;quadroI=function(e){const r=q0(e);return e.k!=='leviata'||!mexe()||r[0]==='g'||r==='dor'?r:'c'+(cicloDe(e)*QL|0)}}
{const p0=poseI;poseI=function(k,q){return q[0]==='c'?{c:+q.slice(1)/QL}:p0(k,q)}}
{const s0=sprInim;sprInim=function(e,D,Q){if(e.k==='leviata'&&typeof Q==='string'&&(Q[0]==='a'||Q[0]==='r'&&Q!=='r0'))Q='c0';return s0(e,D,Q)}}
{const a0=acendeInim;acendeInim=function(){a0();if(PH().key!=='leviata'&&!G.foes.some(e=>e.k==='leviata'))return;const e={k:'leviata',id:0,f:[0,1],esc:ESCB,cs:0,stun:0,fz:0};for(const q of['r0','g0','g1','dor',...Array.from({length:QL},(_,i)=>'c'+i)])for(const d of[2,1,3,0,4,7,5,6])forno.push(()=>{const w=sprInim(e,d,q);if(q==='r0')branco(w)})}}
/* luz de contorno no dragão, e marca de gente (herói e moradores) para o balanço em poeS */
{const a0=assaV;assaV=function(k,s,m,o,outra){if(k.startsWith('leviata|'))o={...o,borda:[.1,.4,.58]};const q=a0(k,s,m,o,outra);if((k[0]==='N'||k[0]==='H')&&q!==VAZIO)q.gente=1;return q}}
const genteM=new WeakMap();
{const s0=poeS;poeS=function(q,x,y,o={}){if(!q.gente||!mexe()||Math.abs(o.rot||0)>=1||o.sy<0||o.a<.9)return s0(q,x,y,o);let m=genteM.get(q);if(!m)genteM.set(q,m={x:0,v:0});m.f=x*1.7+y*2.3;return poeDobra(q,x,y,m,o)}}
/* foco de luz do Leviatã: poça no chão e facho fino, que acompanham a cabeça e acendem no mergulho. Baixa quando há aviso de golpe, para o dourado e o vermelho continuarem limpos */
function focoL(e){const c=mexe()?cicloDe(e):0,D=mexe()?mergulhoL(c):0,avisa=G.golpes.some(h=>!h.solto&&h.t<h.tel),F=(avisa?.4:1)*(e.nasce>0?.7:1),I=F*(.75+.35*Math.max(0,D)),X=(e.x+e.f[0]*.55*D)*C,Y=(e.y+.45)*C,hx=(h,a)=>h+Math.round(clamp(a,0,1)*255).toString(16).padStart(2,'0');
 g.save();g.globalCompositeOperation='lighter';
 const L=g.createLinearGradient(0,Y-C*5.5,0,Y);L.addColorStop(0,'#8fe8ff00');L.addColorStop(1,hx('#8fe8ff',.17*I));g.fillStyle=L;g.beginPath();g.moveTo(X-C*.35,Y-C*5.5);g.lineTo(X+C*.35,Y-C*5.5);g.lineTo(X+C*1.9,Y);g.lineTo(X-C*1.9,Y);g.fill();
 g.translate(X,Y);g.scale(1,.45);const R=g.createRadialGradient(0,0,0,0,0,C*2.6);R.addColorStop(0,hx('#8fe8ff',.24*I));R.addColorStop(.7,hx('#3ab8e0',.12*I));R.addColorStop(1,'#3ab8e000');g.fillStyle=R;g.beginPath();g.arc(0,0,C*2.6,0,7);g.fill();
 if(mexe())for(let i=0;i<3;i++){const q=(tR*.55+i/3)%1;g.strokeStyle=hx('#aef2ff',.4*(1-q)*F);g.lineWidth=C*.05;g.beginPath();g.arc(0,0,C*(1.2+1.5*q),0,7);g.stroke()}
 g.restore();luz(e.x,e.y-.8,5.5,'#8fe8ff',.6*I)}

{const p0=preparaPoderes;preparaPoderes=function(){const L=p0(),i=typeof G==='object'&&G&&G.foes?G.foes.filter(boss).map(iVil):[];for(const k of i){const t=ORB[k][0];if(t[0]==='o'&&t[1]===':')L.push(()=>sprMec(t.slice(2)));if(t[0]==='w'&&t[1]===':')L.push(()=>armaV(t.slice(2)))}return L}}
