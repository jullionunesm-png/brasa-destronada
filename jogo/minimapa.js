/* Coroa Partida: a miniatura do mapa. Cada área pintada vira uma foto pequena (a.foto), com paredes, caixas, lava e água de verdade.
   As fotos têm o tamanho de uma área com as bordas (PASX por PASY blocos), então encaixam umas nas outras como no mundo.
   Área conhecida que ainda não foi pintada (partida guardada) ganha uma planta simples, feita das paredes dela. */
const FOTO=12, FOTOS=36; /* pontos por bloco e quantas fotos ficam guardadas */
const marcaF=a=>(a.id===G.area?G.map:a.est?a.est.map:[]).map(l=>l.join('')).join('');
let fotosA=[];
function fotoArea(a){if(!a.est&&a.id!==G.area)prepara(a);const q=a.chao,sig=a.foto&&a.foto.sig;if(!q||!q.pronto)return a.foto||plantaA(a);const s=marcaF(a);if(a.foto&&!a.foto.pl&&sig===s)return a.foto;
 const c=a.foto&&!a.foto.pl?a.foto.c:tela(PASX*FOTO,PASY*FOTO),x=c.getContext('2d');x.setTransform(1,0,0,1,0,0);x.imageSmoothingQuality='high';x.filter='brightness(1.4) saturate(1.25)';x.drawImage(q.c,0,0,c.width,c.height);x.filter='none';
 comEst(a,()=>{const o=g,f=G.foes,b=G.objs,l=luzes,bt_=bits,L=[];g=x;G.foes=[];G.objs=[];luzes=[];bits=[];x.setTransform(FOTO/C,0,0,FOTO/C,MX*FOTO,MY*FOTO);try{coisasArea(L,0,0,W-1,H-1);L.sort((p,q)=>p[0]-q[0]);for(const[,d]of L)d()}finally{g=o;G.foes=f;G.objs=b;luzes=l;bits=bt_;x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over'}});
 a.foto={c,sig:s};guardaFoto(a);return a.foto}
function guardaFoto(a){fotosA=fotosA.filter(b=>b!==a&&b.foto);fotosA.push(a);while(fotosA.length>FOTOS){const v=fotosA.find(b=>b.id!==G.area&&b!==a);if(!v)break;v.foto=null;fotosA=fotosA.filter(b=>b!==v)}}
/* planta: chão, paredes e perigos em cores chapadas, no mesmo tamanho da foto */
const CHAO_P={'~':'#ff7a2a',i:'#a8e4ff','^':'#8a90a8',p:'#c07bff',L:'#5a6488',R:'#5a6488',U:'#5a6488',D:'#5a6488',c:'#b57a48',V:'#b8d83a',Z:'#ffe27a',z:'#8a7a3a',T:'#ffcf5a'};
function plantaA(a){if(a.foto)return a.foto;if(!a.est&&a.id!==G.area)prepara(a);const c=tela(PASX*FOTO,PASY*FOTO),x=c.getContext('2d'),T=THEME[(a.n-1)/4|0],e=T[2];x.fillStyle=mistura(e,'#07060a',.55);x.fillRect(0,0,c.width,c.height);const m=a.id===G.area?G.map:a.est.map;
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){const k=m[j][i],X=(i+MX)*FOTO,Y=(j+MY)*FOTO,p=k==='#'||k==='%';x.fillStyle=p?mistura(T[3],'#07060a',.25):CHAO_P[k]||mistura(T[1],T[4],(i+j&1)*.08);x.fillRect(X,Y,FOTO,FOTO);if(p){x.fillStyle=mistura(T[4],'#ffffff',.12);x.fillRect(X,Y-FOTO*.45,FOTO,FOTO*.9)}}
 for(const d in a.l)if(vale(a,d)){x.fillStyle=mistura(T[1],T[4],.1);if(d==='n'||d==='s')x.fillRect((VX0+MX)*FOTO,d==='n'?0:(H-1+MY)*FOTO,(VX1-VX0)*FOTO,(d==='n'?MY+1:MB+1)*FOTO);else x.fillRect(d==='o'?0:(W-1+MX)*FOTO,(VY0+MY)*FOTO,(MX+1)*FOTO,(VY1-VY0)*FOTO)}
 a.foto={c,sig:'',pl:1};guardaFoto(a);return a.foto}
const cruPt=(x,X,Y,r,c)=>{x.fillStyle='#070609';x.beginPath();x.arc(X,Y,r+Math.min(1.4,r*.5),0,7);x.fill();x.fillStyle=c;x.beginPath();x.arc(X,Y,r,0,7);x.fill()};
/* seta de quem joga: ponta para onde olha */
function setaM(x,X,Y,r,a,c){x.save();x.translate(X,Y);x.rotate(a);for(const[k,q]of[[1.45,'#070609'],[1,c]]){x.fillStyle=q;x.beginPath();x.moveTo(r*1.25*k,0);x.lineTo(-r*.95*k,-r*.95*k);x.lineTo(-r*.45*k,0);x.lineTo(-r*.95*k,r*.95*k);x.closePath();x.fill()}x.restore()}
let miniT=0;
function minimapa(dt){const c=$('mini');if(!c)return;const on=!G.scr&&!pausado&&mundo;c.classList.toggle('on',!!on);if(!on||(miniT-=dt)>0)return;miniT=.08;
 const a=AQ(),d=Math.min(2,devicePixelRatio||1),w=c.clientWidth,h=c.clientHeight;if(!w)return;if(c.width!==Math.round(w*d)){c.width=Math.round(w*d);c.height=Math.round(h*d)}
 const x=c.getContext('2d'),k=clamp(w/170,.62,1),e=Math.max(w/39,h/25),p=G.p,cx=W/2+(p.x-W/2)*.55,cy=H/2-1+(p.y-H/2)*.55,X=v=>w/2+(v-cx)*e,Y=v=>h/2+(v-cy)*e;x.setTransform(d,0,0,d,0,0);x.fillStyle='#0a0810';x.fillRect(0,0,w,h);x.imageSmoothingQuality='high';
 const poe=(b,dx,dy,esc)=>{const f=b.foto;if(!f)return;x.drawImage(f.c,X(dx-MX),Y(dy-MY),PASX*e+.6,PASY*e+.6);if(esc){x.fillStyle=`rgba(8,6,14,${esc})`;x.fillRect(X(dx-MX),Y(dy-MY),PASX*e+.6,PASY*e+.6)}};
 for(const k in a.l){const b=mundo.id[a.l[k]];if(!vale(a,k)||!b.est)continue;/* uma foto nova por vez, e nunca no meio da luta */if(!b.foto||b.foto.pl&&b.chao&&b.chao.pronto){if(emLuta())continue;fotoArea(b)}poe(b,DR[k][0]*PASX,DR[k][1]*PASY,feita(b.id)?.25:.5)}
 fotoArea(a);poe(a,0,0,0);
 for(const s of G.portas||[]){const r=Math.max(8*k,w*.042)*(s.lado?1:1.12+.1*Math.sin(tR*4)),y=clamp(Y(s.y),r,h-r),q=clamp(X(s.x),r,w-r);x.drawImage(emblema(s.t),q-r,y-r,r*2,r*2)}
 for(const n of G.npcs)cruPt(x,X(n.x),Y(n.y),(2.6)*k,'#7dffb0');if(G.ponto&&!G.ponto.us)cruPt(x,X(G.ponto.x),Y(G.ponto.y),(3.2)*k,'#ffe27a');
 for(const o of G.objs)cruPt(x,X(o.x),Y(o.y),(1.5)*k,'#ffb01f');for(const i of G.itens)if(i.k==='eq')cruPt(x,X(i.x),Y(i.y),(2.4)*k,RAR[i.it.r].c);
 for(const o of destinos())cruPt(x,X(o.x),Y(o.y),(3.4)*k,'#ffd34d');
 for(const q of G.foes){if(q.hp<=0||q.nasce>0||q.some)continue;cruPt(x,X(q.x),Y(q.y),(boss(q)?5:q.el?3.4:2.5)*k,q.el&&!boss(q)?'#ffb04a':'#ff4a5e')}
 if(typeof outrosM==='function')outrosM(x,X,Y);
 if(p.est!=='morto')setaM(x,X(p.x),Y(p.y),Math.max(4.4*k,w*.024),p.ang,typeof minhaCor==='function'?minhaCor():'#ffffff')}
