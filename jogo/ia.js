/* Coroa Partida: inimigos e vilões em tempo real.
   Cada ataque é um gerador: "yield n" espera n segundos (já ajustados pelo ritmo da fase).
   Cor do aviso: ouro = dá para contra-atacar; rubro = só esquivando. */
const rt=e=>ritmo()*(e.vel||1);
/* av = golpe com aviso preso ao inimigo; tiro = projétil */
const av=(e,o)=>golpe({src:e,x:e.x,y:e.y,...o,tel:(o.tel??.5)*rt(e)});
const tiro=(e,a,v,o={})=>{bala({src:e,x:e.x+Math.cos(a)*(e.r+.15),y:e.y-.1+Math.sin(a)*(e.r+.15),vx:Math.cos(a)*v,vy:Math.sin(a)*v,...o})};
const mira=e=>angDe(e,G.p), encara=e=>{const a=mira(e);e.f=[Math.cos(a),Math.sin(a)];return a};
const corre=(e,a,v)=>dt=>{e.bateu=anda(e,Math.cos(a)*v*dt,Math.sin(a)*v*dt,e.voa)||e.bateu};
const leque=(e,n,ab,v,o,a=mira(e))=>{for(let i=0;i<n;i++)tiro(e,a+(n>1?(i/(n-1)-.5)*ab:0),v,o)};
const roda=(e,n,v,o,a0=rnd(0,TAU))=>{for(let i=0;i<n;i++)tiro(e,a0+i*TAU/n,v,o)};
/* corte padrão: arco na frente com passo adiante */
function* corte(e,{tel=.5,r=1.5,ab=2,m=1,v=5,cor='ouro',eco='corte',fim=.28}={}){const a=encara(e);av(e,{forma:'arco',segue:1,vira:1,ang:a,ab,r:r+e.r,tel,m,cor,eco});e.arm=0;yield tel-.12;const b=encara(e);e.golpeT=.2;e.mov=corre(e,b,v);yield .12;toca('corte');yield .06;e.mov=null;yield fim}
/* investida: linha de aviso e corrida */
function* bote(e,{tel=.6,L=6,v=15,m=1,cor='ouro',w,fim=.4,quica=0}={}){
 let a=encara(e);const W0=w||e.r*1.7;av(e,{forma:'linha',segue:1,vira:1,ang:a,L,w:W0,tel,dano:0,nulo:1,mudo:1,cor});yield tel-.14;a=encara(e);yield .14;
 for(let q=0;q<=quica;q++){e.bateu=false;e.mov=corre(e,a,v);e.ar=e.voa?0:.01;toca('dash');const h=golpe({src:e,forma:'circ',segue:1,x:e.x,y:e.y,r:e.r+.15,tel:0,dur:L/v,cor,eco:'investida',mudo:1,m});let t=0;while(t<L/v&&!e.bateu){t+=.03;yield .03/rt(e)}h.t=9;e.mov=null;if(e.bateu){treme(.2);faiscas(e.x,e.y,10,['#fff','#cbbdff'],5);if(!quica&&!boss(e)){e.stun=.7}a=mira(e)}else break}
 e.ar=0;yield fim}
/* salto até um ponto com impacto no chão */
function* salto(e,X,Y,{tel=.65,r=1.6,m=1,cor='rubro',eco='area',fim=.35}={}){const x0=e.x,y0=e.y,T=tel*rt(e);X=clamp(X,1.4,W-1.4);Y=clamp(Y,1.5,H-1.5);let t=0;e.arT=T;av(e,{x:X,y:Y,r,tel,m,cor,eco,exp:1});toca('dash');e.mov=dt=>{t+=dt;const q=Math.min(1,t/T);e.x=x0+(X-x0)*q;e.y=y0+(Y-y0)*q;e.ar=Math.max(.001,Math.sin(q*Math.PI)*2.2)};yield tel;e.mov=null;e.ar=0;e.x=X;e.y=Y;anda(e,.001,.001,e.voa);yield fim}
/* v velocidade, d distância que procura manter, a alcance para atacar, cd pausa entre ataques, s escala */
const IA={
 guarda:{v:2.9,a:2,cd:1.1,*f(e){yield*corte(e,{tel:.55});if(ph()>7||R(3)===0)yield*corte(e,{tel:.34,ab:2.4})}},
 arqueiro:{v:2.5,d:5.5,a:9,cd:1.6,*f(e){encara(e);av(e,{forma:'linha',segue:1,vira:1,ang:mira(e),L:11,w:.12,tel:.7,nulo:1,mudo:1});yield .7;tiro(e,encara(e),11,{eco:'tiro'});toca('s');if(ph()>5){yield .18;tiro(e,encara(e),11)}yield .3}},
 bomba:{v:2.3,d:4.8,a:7,cd:2,*f(e){encara(e);yield .25;const n=1+gr();for(let i=0;i<n;i++)av(e,{x:clamp(G.p.x+(i?rnd(-2,2):0),1.5,W-1.5),y:clamp(G.p.y+(i?rnd(-2,2):0),1.5,H-1.5),r:1.35,tel:1,cor:'rubro',solto:1,exp:1,cai:1});toca('dash');yield .5}},
 carneiro:{v:2.7,a:6,cd:1.7,r:.42,*f(e){yield*bote(e,{tel:.7,L:7.5,v:15})}},
 escudo:{v:2.2,a:1.9,cd:1.4,r:.42,*f(e){yield*corte(e,{tel:.62,ab:1.5,v:8});yield .25}},
 duelista:{v:3.7,a:2.4,cd:.9,*f(e){yield*corte(e,{tel:.4,ab:1.2,r:1.9,v:9,fim:.05});yield*corte(e,{tel:.28,ab:1.2,r:1.9,v:9,fim:.1});if(R(2)){yield .22;yield*corte(e,{tel:.4,ab:2.6,v:10,fim:.5})}}},
 prisma:{v:2,d:4.5,a:8,cd:1.9,*f(e){const a=encara(e);for(const k of[-.32,0,.32])av(e,{forma:'linha',ang:a+k,L:12,w:.42,tel:.8,dur:.22,eco:'feixe'});yield 1.1}},
 vulto:{v:3,d:3.5,a:8,cd:1.5,*f(e){e.some=1;faiscas(e.x,e.y,14,['#6a4ad0','#1a0a4a'],4);toca('sombra');yield .45;const a=Math.atan2(-Math.sin(G.p.ang),-Math.cos(G.p.ang)),x=G.p.x+Math.cos(a)*1.2,y=G.p.y+Math.sin(a)*1.2;if(!soli(x-.3,y-.3)&&!soli(x+.3,y+.3)&&x>1.3&&y>1.3&&x<W-1.3&&y<H-1.3){e.x=x;e.y=y}e.some=0;faiscas(e.x,e.y,14,['#6a4ad0','#ff4ad8'],4);yield*corte(e,{tel:.46,ab:2.2,fim:.5})}},
 boneca:{v:2.8,a:3,cd:1.8,*f(e){encara(e);e.gira=1;av(e,{segue:1,r:1.5+e.r,tel:.6,eco:'corte'});yield .6;const a=mira(e);e.mov=corre(e,a,4);for(let i=0;i<2;i++){av(e,{segue:1,r:1.4+e.r,tel:.34,eco:'corte'});yield .34}e.mov=null;e.gira=0;yield .5}},
 broto:{v:3.2,a:1.4,cd:.5,*f(e){encara(e);e.pisca=1;av(e,{segue:1,r:1.9,tel:.8,cor:'rubro',exp:1,solto:0,todos:3*hm()});e.mov=dt=>{const a=mira(e);anda(e,Math.cos(a)*1.6*dt,Math.sin(a)*1.6*dt)};yield .82;e.pisca=0;e.mov=null;e.hp=Math.min(e.hp,.01);ferirInimigo(e,1,0,'cenario')}},
 vespa:{v:3.8,d:3.4,a:6,cd:1.2,voa:1,r:.3,*f(e){yield*bote(e,{tel:.42,L:5,v:14,fim:.2})}},
 sapo:{v:1.6,a:6.5,cd:1.3,pula:1,*f(e){encara(e);yield .15;yield*salto(e,G.p.x,G.p.y,{tel:.72,r:1.4})}},
 sucata:{v:1.9,a:2.1,cd:1.6,r:.46,*f(e){yield*corte(e,{tel:.8,r:1.8,ab:2.6,m:1.3,fim:.1});yield*corte(e,{tel:.5,r:1.8,ab:2.6,m:1.3,fim:.5})}},
 ima:{v:2,d:3.2,a:7,cd:2.2,*f(e){encara(e);yield .2;efeito({k:'puxa',src:e,d:.8,r:6});let t=0;e.mov=dt=>{const p=G.p,d=dist(e,p);if(d<7&&d>.8&&p.est!=='esq'&&p.est!=='exec'){const a=angDe(p,e);anda(p,Math.cos(a)*3.2*dt,Math.sin(a)*3.2*dt)}};yield .4;av(e,{segue:1,r:1.9,tel:.62,eco:'area'});yield .7;e.mov=null;yield .4}},
 fornalha:{v:1.9,d:3,a:4.4,cd:1.8,*f(e){encara(e);yield .55;toca('dash');for(let i=0;i<9;i++){const a=encara(e)+Math.sin(i*1.1)*.4;tiro(e,a,6.5,{r:.24,vida:.75,fogo:1,c:'#ff8a2a'});yield .07}yield .4}},
 sentinela:{v:1.7,d:5,a:10,cd:2.2,*f(e){const a=encara(e);av(e,{forma:'linha',segue:1,vira:1,ang:a,L:20,w:.7,tel:1.1,dur:.28,eco:'feixe'});yield 1.6}},
 astro:{v:2,d:5,a:9,cd:2,*f(e){encara(e);yield .4;for(let i=0;i<3;i++){tiro(e,mira(e)+(i-1)*.9,5,{teleguia2:1.6,r:.2,vida:3.2});yield .12}yield .3}},
 medusa:{v:1.8,d:2.6,a:3.2,cd:1.9,voa:1,*f(e){av(e,{segue:1,r:2.1,tel:.75,eco:'area',c:'#9ae8ff'});yield .8;roda(e,6,4.5,{r:.15});yield .4}},
 lanterna:{v:2.6,a:3.2,cd:1.4,*f(e){encara(e);e.isca=1;yield .4;e.isca=0;yield*bote(e,{tel:.35,L:4.5,v:16,fim:.35})}},
 caranguejo:{v:2.3,a:1.9,cd:1.2,r:.44,*f(e){yield*corte(e,{tel:.45,ab:1.6,fim:.04});yield*corte(e,{tel:.45,ab:1.6,fim:.04});yield*corte(e,{tel:.6,ab:2.8,m:1.3,cor:'rubro',r:1.8})}},
 escaravelho:{v:2.2,a:7,cd:1.7,*f(e){yield*bote(e,{tel:.6,L:7,v:12,quica:2,fim:.5})}},
 mumia:{v:1.8,d:2.4,a:6,cd:1.6,*f(e){const a=encara(e);av(e,{forma:'linha',ang:a,L:6,w:.5,tel:.6,dur:.16,eco:'corte'});yield .62;if(G.p.est!=='contra'&&dist(e,G.p)<6&&Math.abs(difAng(mira(e),a))<.12)G.p.lentoT=.8;yield .25;yield*corte(e,{tel:.45})}},
 ampulheto:{v:2,d:4.6,a:8,cd:2.3,*f(e){encara(e);yield .4;G.poças.push({x:G.p.x,y:G.p.y,r:1.7,t:3.6,k:'areia',c:'#ffd07a',tick:0});yield .35;leque(e,3,.5,7);yield .3}},
 drone:{v:3.1,d:4.4,a:8,cd:1.6,voa:1,*f(e){encara(e);yield .4;for(let i=0;i<4;i++){tiro(e,encara(e)+rnd(-.08,.08),9.5,{r:.14});toca('s');yield .11}yield .2}},
 moto:{v:3.4,d:4,a:8,cd:1.5,r:.42,*f(e){yield*bote(e,{tel:.55,L:9,v:17,fim:.1});yield*bote(e,{tel:.38,L:9,v:17,fim:.4})}},
 hacker:{v:2.3,d:5.2,a:9,cd:2.4,*f(e){encara(e);yield .3;const a=rnd(0,TAU);for(let i=0;i<3;i++)av(e,{x:G.p.x+Math.cos(a+i*2.1)*1.2,y:G.p.y+Math.sin(a+i*2.1)*1.2,r:.95,tel:.75+i*.16,cor:'rubro',solto:1});yield .5;roda(e,8,5,{r:.15});yield .3}}};
/* ================= NASCER E VIVER ================= */
/* vida do inimigo comum, por cima de hm(): o usuário achou todos fracos. Ajudante de vilão ganha menos */
/* pedido do usuário: no Infernal e no grau V o vilão fica ainda mais duro (vida h, dano d); os dois juntos se somam */
const chefeX=()=>{const i=op.dif===2,v=!!(G.masm&&G.masm.g===GRAUV);return{h:(i?1.5:1)*(v?1.5:1),d:(i?1.3:1)*(v?1.3:1)}};
const VIDA_C=1.9, vidaC=k=>k==='selo'?1:G.type==='chefe'?1.3:VIDA_C;
function nascer(k,x,y,espera=.6){
 const f=FOES[k],b=f.boss,q=IA[k]||{},i=ph();
 if(x===undefined)for(let n=0;n<240;n++){x=1.5+R(W-2);y=1.5+R(H-3);if(!soli(x-.5,y-.4)&&!soli(x+.5,y+.4)&&!'^~g'.includes(tile(x,y))&&Math.hypot(x-G.p.x,y-G.p.y)>4.2&&(n>160||Math.hypot(x-G.p.x,y-G.p.y)<13)&&!G.foes.some(e=>dist(e,{x,y})<1))break}
 const hp=b?f.hp*tune.ehp/100*(20-i*.17)*(1-.38*clamp((ph()-16)/18,0,1))*(1+.15*aperto())*DURO.vida*(1.1+GANHO.vida*ph())*DIF[op.dif][6]*chefeX().h:Math.max(2,f.hp*tune.ehp/100*hm()*vidaC(k)*(1+.2*aperto())*(mut('vidro')?.5:1)*DURO.vida*(1.1+GANHO.vida*ph())*DIF[op.dif][6]);
 const e={id:uid++,k,x,y,s:b?2:1,r:q.r||(b?(k==='reflexo'?.36:.9):.36),esc:b?(k==='reflexo'?1.05:ESCB):1.12,hp,max:hp,f:[0,1],vx:0,vy:0,kx:0,ky:0,stun:0,fz:0,sh:0,po:0,bl:0,qu:0,ps:0,pm:b?110+i*2.6:44,psT:0,cs:!b&&mut('casco')?1:0,cd:rnd(.5,1.4),co:null,esp:0,mov:null,nasce:espera,nasceT:espera,ar:0,voa:q.voa||0,cdE:0,flash:0,lanc:0,quebrada:0,imune:0,imu:0,dot:.5,giro:pick([-1,1]),giroT:rnd(1,3),anda:0,vel:1,fase:0};if(G.masm){const w=pesoM();e.hp=e.max=hp*(b?w.b:w.v);e.pm*=1+.3*(G.masm.n-1)}
 G.foes.push(e);if(!b){if(aff('veneno'))e.po=4}
 if(soG()){G.foes.pop();return e}/* no grupo, só quem lidera põe inimigo na sala */
 efeito({k:'portal',x,y,d:espera+.25,r:b?1.8:.8});return e}
/* campo de caminho até o herói, refeito 5 vezes por segundo */
let campo=null,campoT=0;
function fazCampo(){campo=new Int16Array(W*H).fill(999);const s=[[clamp(G.p.x|0,0,W-1),clamp(G.p.y|0,0,H-1)]];campo[s[0][1]*W+s[0][0]]=0;for(let i=0;i<s.length;i++){const[x,y]=s[i],d=campo[y*W+x];for(const[a,b]of DIRS){const X=x+a,Y=y+b;if(dentro(X,Y)&&!soli(X+.5,Y+.5)&&G.map[Y][X]!=='~'&&campo[Y*W+X]===999){campo[Y*W+X]=d+1;s.push([X,Y])}}}}
const veLimpo=(a,b)=>{const n=Math.ceil(dist(a,b)/.4);for(let i=1;i<n;i++)if(soli(a.x+(b.x-a.x)*i/n,a.y+(b.y-a.y)*i/n))return false;return true};
function rumo(e){if(e.voa||veLimpo(e,G.p))return mira(e);if(!campo)fazCampo();const x=e.x|0,y=e.y|0;let m=999,r=null;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){if(!a&&!b||!dentro(x+a,y+b))continue;if(a&&b&&(soli(x+a+.5,y+.5)||soli(x+.5,y+b+.5)))continue;const v=campo[(y+b)*W+x+a]+(a&&b?.4:0);if(v<m){m=v;r=[x+a+.5,y+b+.5]}}return r?Math.atan2(r[1]-e.y,r[0]-e.x):mira(e)}
function inimigo(e,dt){
 if(e.hp<=0)return;if(e.nasce>0){e.nasce-=dt;if(e.nasce<=0){onda(e.x,e.y,boss(e)?4:1.3,th0()[5],.35);toca('nasce');if(boss(e)){treme(.8);faiscas(e.x,e.y,50,['#fff',PH().c],9)}}return}
 const b=boss(e);e.flash-=dt;e.cdE-=dt;e.golpeT=(e.golpeT||0)-dt;e.imu-=dt;e.imune-=dt;e.bloq=(e.bloq||0)-dt;if(e.sh>0)e.sh-=dt;if((e.psT-=dt)<0&&e.ps>0)e.ps=Math.max(0,e.ps-(b?7:12)*dt);if(e.quebrada>0)e.quebrada-=dt;
 if((e.dot-=dt)<0){e.dot=.5;if(e.po>0){e.po--;ferirInimigo(e,.6+gr()*.8,undefined,'veneno',{dot:1})}if(e.bl>0&&e.hp>0){e.bl--;ferirInimigo(e,.6+gr()*.8,undefined,'sangue',{dot:1});mancha(e.x,e.y,'pingo')}if(e.qu>0&&e.hp>0){e.qu--;ferirInimigo(e,.5+gr()*.7,undefined,'fogo',{dot:1})}if(e.hp<=0)return;
  if(mut('cura')&&!b&&e.hp<e.max)e.hp=Math.min(e.max,e.hp+e.max*.012)}
 if(e.k==='selo')e.kx=e.ky=0;
 if(Math.abs(e.kx)+Math.abs(e.ky)>.2){const v=Math.hypot(e.kx,e.ky),bate=anda(e,e.kx*dt,e.ky*dt,e.voa),k=Math.exp(-(e.lanc>0?4.5:9)*dt);e.lanc-=dt;
  if(!b&&e.lanc>0&&v>5){const o=vivos().find(o=>o!==e&&dist(o,e)<o.r+e.r);if(bate||o){e.lanc=0;const d=2+hm()*.9;e.kx*=-.25;e.ky*=-.25;texto(e.x,e.y-1,'IMPACTO','#ffb36b',.9);treme(.25);para(.04);toca('n');faiscas(e.x,e.y,12,['#fff','#cbbdff'],6);tonteia(e,1);baterCenario(e.x,e.y,.9,0,7,d);ferirInimigo(e,d,undefined,'cenario');if(o)ferirInimigo(o,d,angDe(e,o),'cenario',{emp:6});if(e.hp<=0)return}}
  e.kx*=k;e.ky*=k}else e.kx=e.ky=0;
 if(e.fz>0){e.fz-=dt;return}if(e.stun>0){e.stun-=dt;return}
 if(G.p.est==='morto'||G.limpa){return}
 if(e.k==='selo')return;
 if(b&&!e.co&&ordemChefe(e))return;
 if(e.co){e.esp-=dt;for(let n=0;e.esp<=0&&e.co&&n<8;n++){const q=e.co.next();if(q.done){e.co=null;e.mov=null;e.ar=0;e.some=0;e.gira=0;e.cd=(b?(e.cdB||.6)*(1-.5*aperto())*rt(e):(IA[e.k].cd+rnd(0,.7))*(1-.35*aperto())*rt(e)*(e.el==='veloz'?.3:1))*DURO.pausa}else {e.esp+=(q.value+(e.atraso||0))*rt(e);e.atraso=0}if(e.hp<=0)return}if(e.mov)e.mov(dt);e.vx=e.vy=0;return}
 if(e.prov>0)e.prov-=dt;if(G.p.veu>0&&!(b&&G.p.veu<1.9)){/* não vê ninguém: anda à toa */e.cd=Math.max(e.cd,.45);if((e.giroT-=dt)<0){e.giroT=rnd(.8,1.8);e.toa=rnd(0,TAU)}const k=1-Math.exp(-5*dt);e.vx+=(Math.cos(e.toa||0)*1.1-e.vx)*k;e.vy+=(Math.sin(e.toa||0)*1.1-e.vy)*k;if(anda(e,e.vx*dt,e.vy*dt,e.voa))e.toa=rnd(0,TAU);e.anda+=Math.hypot(e.vx,e.vy)*dt;return}
 if(e.sl>0){e.sl-=dt;dt*=b?.75:.5} /* lentidão: só o andar e a espera */
 e.cd-=dt;const A=b?almaDe(e):null,q=IA[e.k]||(A?{v:2.5*(A.v||1),a:3,d:A.d}:{v:2.2,a:3}),p=G.p,d=dist(e,p)-(b?e.r*.5:0);encara(e);
 if(b){if(e.cd<=0){e.co=ataqueChefe(e);e.esp=0;return}}
 else if(e.cd<=0&&d<q.a+e.r&&(e.voa||veLimpo(e,p)||q.pula)){const n=G.foes.filter(o=>o.co).length;if(n<2+(ph()>9||aperto()>0)+(G.masm&&aperto()>0?2:0)+(ph()>24)+(G.room>4?DURO.juntos:0)||e.el){e.co=q.f(e);e.esp=0;return}e.cd=.25}
 /* deslocamento: aproxima, mantém distância ou circula */
 if((e.giroT-=dt)<0){e.giroT=rnd(1,3);e.giro*=-1}
 let a=rumo(e),v=q.v*(e.el?1.12:1)*(mut('pressa')?1.12:1)*(b?1:e.quieto||1);const dd=q.d||(b?2.4:1.25);
 if(d<dd-.7){a+=Math.PI;v*=.75}else if(d<dd+.4||(e.cd>.3&&d<dd+1.4&&!b)){a+=e.giro*1.45;v*=.6}
 if(q.pula)v*=Math.max(0,Math.sin(G.t*7+e.id))*1.8;
 let sx=0,sy=0;for(const o of G.foes)if(o!==e&&o.hp>0){const s=dist(o,e),m=o.r+e.r+.25;if(s<m&&s>.01){sx+=(e.x-o.x)/s*(m-s)*6;sy+=(e.y-o.y)/s*(m-s)*6}}
 const k=1-Math.exp(-8*dt);e.vx+=(Math.cos(a)*v+sx-e.vx)*k;e.vy+=(Math.sin(a)*v+sy-e.vy)*k;if(anda(e,e.vx*dt,e.vy*dt,e.voa))e.giro*=-1;e.anda+=Math.hypot(e.vx,e.vy)*dt}
/* ================= VILÕES ================= */
/* três fases de luta: em 66% e 33% da vida, o vilão se enfurece */
/* no meio da luta: ele fala e Ardan responde */
function falaMeio(e,f){const m=VIL[ph()]?.m[f-1],n=FOES[e.k].n;faixa=m?{q:e.k,t:n,h:f>1?'Última fúria':'Fúria',s:m[0],b:1,a:0,d:2.8}:{t:f>1?'MAGIA FINAL':'FÚRIA',s:n+(f>1?' luta com tudo.':' acelera.'),b:1,a:0,d:2};if(m)depois(2.9,()=>{if(e.hp>0&&!G.scr)faixa={q:'ardan',t:'Ardan',s:m[1],a:0,d:2.4}})}
function ordemChefe(e){const q=e.hp/e.max,f=q<.33?2:q<.66?1:0;if(f>e.fase){e.fase=f;e.vel=[1,.88,.77][f];e.imune=1.1;G.golpes=G.golpes.filter(h=>h.heroi);G.balas=G.balas.filter(b=>b.heroi);falaMeio(e,f);toca('boss');treme(.8);onda(e.x,e.y,6,PH().c,.6);faiscas(e.x,e.y,40,['#fff',PH().c],11);const a=angDe(e,G.p);if(dist(e,G.p)<4){G.p.vx=Math.cos(a)*14;G.p.vy=Math.sin(a)*14}
  e.co=(function*(){yield .9;if(e.k!=='reflexo'){for(let i=0;i<=f;i++)nascer(pick(PH().pool),undefined,undefined,.9);roda(e,10+f*4,5)}yield .4})();e.esp=0;return true}return false}
function* ataqueChefe(e){
 {const M=vezMec(e);if(M){e.cdB=[.75,.6,.45][e.fase];yield*M;return}}
 if(e.k==='reflexo'){yield*espelho(e);return}
 const d=dist(e,G.p),L=PH().pt.filter(p=>p!==e.last&&p!=='anda'),f=e.fase;e.n=(e.n||0)+1;e.cdB=[.75,.6,.45][f];
 const A=almaDe(e);if(A){e.cdB*=A.cd||1;if(e.n%3||G.mec&&G.mec.rea){e.last='';yield*combo(e,escolheG(e,A));return}}
 else if(d<4&&e.n%2){e.last='';yield*duelo(e);return}
 const c=pick(L.length?L:PH().pt.filter(p=>p!=='anda'));e.last=c;encara(e);
 if(c)yield*PAD[c](e,f);if(f===2&&PH().final){yield .25;yield*PAD.cacada(e,f)}
 if(d>6&&R(2))yield*duelo(e)}
/* sequência corpo a corpo com ritmo quebrado: é o teste de contra-ataque */
function* duelo(e){
 const f=e.fase,T=[[.62,.42,.42],[.55,.32,.32,.7],[.7,.3,.55,.3],[.5,.5,.26,.26,.8]],s=pick(T.slice(0,2+f)),i0=ph();if(dist(e,G.p)>3)yield*bote(e,{tel:.55,L:Math.min(7,dist(e,G.p)-1),v:13,fim:.1});
 for(let i=0;i<s.length;i++){const u=i===s.length-1,ru=u&&(f>0||i0>12)&&R(2);yield*corte(e,{tel:s[i],r:u?2.5:2.1,ab:u?3:2.2,v:u?9:7,m:u?1.3:1,fim:.02,cor:ru?'rubro':'ouro'});if(e.stun>0)return}
 yield .55}
const PAD={
 *cruz(e,f){for(let q=0;q<1+(f>0);q++){const a=q*Math.PI/4;for(let i=0;i<4;i++)av(e,{forma:'linha',ang:a+i*Math.PI/2,L:20,w:1,tel:.85,dur:.3,eco:'feixe'});yield .95;roda(e,8+f*2,5.5,{},a+.4);yield .35}},
 *xis(e,f){for(let q=0;q<2+(f>1);q++){const a=mira(e);for(const k of[-.45,.45])av(e,{forma:'linha',ang:a+k,L:20,w:.9,tel:.7,dur:.25,eco:'feixe'});yield .45;leque(e,3+f,.7,8);yield .45}},
 *petalas(e,f){for(let q=0;q<3+f;q++){roda(e,9+f*2+(ph()>19?3:0),4.6+q*.3,{curva:q%2?.5:-.5},q*.3);toca('s');yield .38}yield .3},
 *anel(e,f){for(let q=0;q<2+f;q++){av(e,{forma:'anel',tel:q?.1:.6,v:6.2,R:13,dur:2.6,eco:'area'});yield q?.62:1.1}yield .3},
 *prensa(e,f){for(let q=0;q<2+(f>0);q++){const v=q%2;av(e,{forma:'linha',x:v?G.p.x:0,y:v?0:G.p.y,ang:v?Math.PI/2:0,L:v?H:W,w:2.6,tel:.95,dur:.22,cor:'rubro',eco:'area',m:1.2});yield .75}yield*salto(e,G.p.x,G.p.y,{tel:.7,r:2.3,m:1.2})},
 *mira(e,f){const n=3+f;for(let q=0;q<n;q++){av(e,{forma:'linha',segue:1,vira:1,ang:mira(e),L:22,w:.75,tel:q?.5:.8,dur:.18,eco:'feixe'});yield q?.62:.95}},
 *onda(e,f){const v=R(2),r=R(2),n=6;for(let k=0;k<n;k++){const c=r?n-1-k:k,T=v?H/n:W/n;av(e,{forma:'linha',x:v?0:(c+.5)*T,y:v?(c+.5)*T:0,ang:v?0:Math.PI/2,L:v?W:H,w:T*.92,tel:.7+k*.24,dur:.16,cor:'rubro',eco:'area'})}yield 1.2;leque(e,5+f*2,1.4,6.5);yield .9},
 *cacada(e,f){for(let q=0;q<4+f*2;q++){av(e,{x:G.p.x+G.p.vx*.25,y:G.p.y+G.p.vy*.25,r:1.3,tel:.75,cor:'rubro',exp:1,cai:1,solto:1});yield .26}yield .5},
 *cerco(e,f){const n=10,p={x:G.p.x,y:G.p.y},v=rnd(0,TAU);for(let i=0;i<n;i++){const a=v+i*TAU/n;if(i<2)continue;const x=p.x+Math.cos(a)*3.6,y=p.y+Math.sin(a)*3.6;bala({src:e,x,y,vx:-Math.cos(a)*.01,vy:-Math.sin(a)*.01,r:.2,vida:3.4,arma2:[.75*rt(e),5+f]})}yield 1;av(e,{x:p.x,y:p.y,r:1.7,tel:.6,cor:'rubro',exp:1});yield .8},
 *diagonal(e,f){for(let q=0;q<2;q++){const s=q?1:-1;for(let i=-3;i<9;i++){const h=av(e,{forma:'linha',x:i*4-(s>0?4:0),y:s>0?0:H,ang:s*Math.PI/4,L:26,w:1.15,tel:.95,dur:.22,cor:'rubro'});h.quietoSom=1}yield 1}leque(e,5,.9,7);yield .3},
 *chuva(e,f){for(let q=0;q<9+f*3;q++){av(e,{x:q%3?rnd(1.5,W-1.5):G.p.x,y:q%3?rnd(1.5,H-1.5):G.p.y,r:1.25,tel:.95,cor:'rubro',exp:1,cai:1,solto:1});if(q%4===3)tiro(e,mira(e),8);yield .16}yield .6},
 *espiral(e,f){const s=pick([1,-1]),n=26+f*8,a0=mira(e)+1.2;for(let q=0;q<n;q++){for(let k=0;k<2+(f>1);k++)tiro(e,a0+s*q*.29+k*TAU/(2+(f>1)),5.4,{r:.18});if(q%3===0)toca('s');yield .075}yield .4},
 *investida(e,f){for(let q=0;q<2+f;q++)yield*bote(e,{tel:q?.42:.7,L:9,v:17+f*2,fim:.16,m:1.2});yield .5},
 *raizes(e,f){const v=R(2);for(let q=0;q<2;q++)for(let k=-2;k<3;k++){const c=(v?G.p.x:G.p.y)+k*2.6+q*1.3;av(e,{forma:'linha',x:v?c:0,y:v?0:c,ang:v?Math.PI/2:0,L:v?H:W,w:1.05,tel:.85+q*.75,dur:.24,cor:'rubro'})}yield 1.2;leque(e,3+f,.6,8);yield .7},
 *carga(e,f){for(let q=0;q<2+f;q++){const x=clamp(G.p.x+rnd(-3,3),2,W-2),y=clamp(G.p.y+rnd(-2,2),2,H-2);if(!soli(x,y)&&G.objs.length<9)G.objs.push({id:uid++,x,y,vx:0,vy:0,hp:1,cai:.4});av(e,{x,y,r:1,tel:.6,cor:'rubro',solto:1});yield .3}yield .3;leque(e,5,1,7.5);yield .4},
 *faixas(e,f){const v=R(2),o=R(2),n=v?6:4,T=v?W/(n*2):H/(n*2);for(let q=0;q<2+(f>1);q++){for(let k=0;k<n;k++){const c=(k*2+(q+o)%2+.5)*T;av(e,{forma:'linha',x:v?c:0,y:v?0:c,ang:v?Math.PI/2:0,L:v?H:W,w:T*.94,tel:.95,dur:.22,cor:'rubro'})}yield .9}yield .3},
 *xadrez(e,f){for(let q=0;q<2;q++){for(let y=0;y<4;y++)for(let x=0;x<7;x++)if((x+y+q)%2)av(e,{x:x*3.3+1.2,y:y*3.3+1.6,r:1.35,tel:1,cor:'rubro',solto:1,mudo:(x+y)%3?1:0});yield .95}roda(e,10+f*2,5.5);yield .4}};
/* Reflexo: luta como você. Defende com o próprio contra-ataque e pune quem bate sem olhar. */
function* espelho(e){
 const f=e.fase,d=dist(e,G.p),q=R(10);e.cdB=[.55,.42,.3][f];
 if(d>4.5||q<2){e.some=1;faiscas(e.x,e.y,20,['#7fd0ff','#fff'],6);toca('sombra');yield .3;const a=G.p.ang+Math.PI,x=clamp(G.p.x+Math.cos(a)*1.6,1.5,W-1.5),y=clamp(G.p.y+Math.sin(a)*1.6,1.5,H-1.5);if(!soli(x-.4,y-.4)&&!soli(x+.4,y+.4)){e.x=x;e.y=y}e.some=0;yield*corte(e,{tel:.4,r:1.7,v:10,fim:.1})}
 else if(q<5){e.guarda=1.1;toca('guarda');yield 1.1;e.guarda=0;yield*corte(e,{tel:.4,r:1.8})}
 else if(q<7){for(let i=0;i<3+f;i++){leque(e,3,.35,10);toca('s');yield .24}}
 else for(const t of[[.42,.28,.28,.6],[.36,.36,.24,.24]][R(2)])yield*corte(e,{tel:t,r:1.7,ab:2.4,v:9,fim:.02});
 yield .3}
