/* Brasa destronada: cena. Desenha o mundo: chão pintado uma vez por sala, luz, sprites guardados, efeitos e pós-processamento. */
const cv=$('cv');g=cv.getContext('2d',{alpha:false});
let VW=1920,VH=1080,cam={x:W/2,y:H/2,z:1},tR=0,fundo=null,fctx=null,texRuido=null;
const MX=6,MY=5,tela=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c};
const mexe=()=>!still, luzC=tela(8,8), lc=luzC.getContext('2d');
/* resAuto: corte de resolução em aparelho lento; vale só enquanto o jogo está aberto e nunca é salvo */
let resAuto=9999;
/* dentro de um quadro, a página pode abrir ainda sem tamanho: usa um de reserva e mede de novo depois */
function medir(){const iw=innerWidth||1280,ih=innerHeight||720,r=iw/ih,s=Math.min(op.res,resAuto,Math.round(Math.min(iw,ih)*(devicePixelRatio||1))),h=r<1?Math.round(s/r):s,w=r<1?s:Math.round(h*r);/* o limite vale para o lado curto: em pé também fica nítido */if(cv.width===w&&cv.height===h)return;cv.width=VW=w;cv.height=VH=h;C=Math.round(Math.max(h/10.4,Math.min(h/8,w/19)));if(r<1)C=Math.round(w/(IN.toque?9.8:10.5));luzC.width=Math.ceil(w/6);luzC.height=Math.ceil(h/6);cacheS.clear();g.imageSmoothingQuality='high';if(G)pintaSala()}
addEventListener('resize',medir);
/* ================= SPRITES GUARDADOS ================= */
/* cada desenho vetorial vira imagem uma vez, com contorno, luz de recorte e sombra própria */
const cacheS=new Map(), BX=-75,BY=-95,BW=250,BH=230;
function assa(chave,s,desenha){let q=cacheS.get(chave);if(q)return q;if(cacheS.size>760){for(const k of[...cacheS.keys()].filter(k=>k[0]!=='H'&&k[0]!=='W').slice(0,300))cacheS.delete(k)}
 const w=BW*s,h=BH*s,a=tela(w,h),o=g,oc=C;g=a.getContext('2d');g.scale(s,s);g.translate(-BX,-BY);semBrilho=true;try{desenha()}finally{semBrilho=false;const k=a.getContext('2d');g=o;C=oc;k.setTransform(1,0,0,1,0,0);
  k.globalCompositeOperation='source-atop';const l=k.createLinearGradient(w*.3,h*.25,w*.62,h*.86);l.addColorStop(0,'#ffffff3a');l.addColorStop(.38,'#ffffff00');l.addColorStop(.62,'#08021a00');l.addColorStop(1,'#08021a88');k.fillStyle=l;k.fillRect(0,0,w,h)}
 const c=tela(w,h),x=c.getContext('2d'),n=Math.max(1.2,s*2.6),z=tela(w,h),y=z.getContext('2d');y.drawImage(a,0,0);y.globalCompositeOperation='source-in';y.fillStyle='#0a0318';y.fillRect(0,0,w,h);x.globalAlpha=.85;for(let i=0;i<8;i++)x.drawImage(z,Math.cos(i*.785)*n,Math.sin(i*.785)*n);x.globalAlpha=1;x.drawImage(a,0,0);
 q={c,s};cacheS.set(chave,q);return q}
function branco(q,cor='#fff'){q.b=q.b||{};if(q.b[cor])return q.b[cor];const c=tela(q.c.width,q.c.height),x=c.getContext('2d');x.drawImage(q.c,0,0);x.globalCompositeOperation='source-in';x.fillStyle=cor;x.fillRect(0,0,c.width,c.height);return q.b[cor]=c}
/* desenha com os pés em (x,y) */
function poeS(q,x,y,{sx=1,sy=1,rot=0,a=1,cor,ca=1,skew=0}={}){g.save();g.translate(x*C,y*C);if(rot)g.rotate(rot);if(skew)g.transform(1,0,skew,1,0,0);g.scale(sx,sy);g.globalAlpha=a;const s=q.s;g.drawImage(q.c,(BX-50)*s,(BY-90)*s);if(cor){g.globalAlpha=a*ca;g.drawImage(branco(q,cor),(BX-50)*s,(BY-90)*s)}g.restore()}
const dir8=f=>((Math.round(Math.atan2(f[1],f[0])/.785398)%8)+8)%8, vet8=d=>[Math.round(Math.cos(d*.785398)*100)/100,Math.round(Math.sin(d*.785398)*100)/100];
function sprInim(e,D,Q){const d=D??dir8(e.f),q=Q??(mexe()?Math.floor(tR*24+e.id)%4:0),pis=Q===undefined&&mexe()&&(tR+e.id*.7)%3.4<.11?4:q,b=boss(e);
 return assa(`${e.k}|${d}|${pis}|${Math.round(e.esc*20)}|${e.cs>0?1:0}|${C}`,C*e.esc/100,()=>{relogio=pis===4?3640:4000+pis*35;noBlink=pis!==4;const p=G.p.f;ART[e.k](vet8(d),{...e,id:0,dg:1,stun:0});relogio=null;noBlink=false})}
function sprHeroi(p,D,Q){const d=D??dir8(p.f),q=Q??(mexe()?Math.floor(tR*14)%6:0);return assa(`H${G.cls}|${vesteChave()}|${d}|${q}|${C}`,C*1.02/100,()=>{relogio=5000+q*136;const f=p.f,ch=G.charge;G.semArma=1;p.f=vet8(d);G.charge=null;hero(relogio,0);p.f=f;G.charge=ch;G.semArma=0;relogio=null})}
const sprArma=()=>assa(`W${G.w}|${vestido('arma').r}|${C}`,C*1.05/100,()=>{g.translate(50,50);desArma({...vestido('arma'),t:G.w})});
const sprCoisa=(m,x,y)=>assa(`T${m}|${m==='#'||m==='%'||m==='Z'?x+','+y:hsh(x,y)*3|0}|${G.room}|${C}`,C/100,()=>{relogio=4000;const c=C;C=100;if(m==='#'&&pedestal(x,y)){const T=th();rr(2,72,96,34,10,'#06012299');rr(5,40,90,58,8,lg(0,40,0,98,T[4],T[2]));rr(1,34,98,20,7,lg(0,34,0,54,T[3],T[4]));rr(7,37,84,4,2,'#ffffff66');rr(16,66,68,5,2.5,T[5]);for(const k of[14,86])el(k,82,3.500,3.500,T[3]);el(50,43,34,7,'#05011a66');prop(ph(),50,46,104)}else thing(m,0,0,4000+x*300);C=c;relogio=null});
/* um pilar em cada três vira pedestal com o objeto da fase; os dois lados da sala combinam */
const pedestal=(x,y)=>x>0&&y>0&&x<W-1&&y<H-1&&hsh(Math.min(x,W-1-x),y,41+ph())>.62;
/* forno: prepara os sprites da sala aos poucos, antes de aparecerem, para não engasgar no meio da luta */
let forno=[];
function acende(){forno=[];for(let q=0;q<6;q++)for(let d=0;d<8;d++)forno.push(()=>branco(sprHeroi(G.p,d,q)));forno.push(()=>sprArma());
 const K=new Set([...(G.ondas||[]).flat().flatMap(k=>k==='*'?PH().pool:[k]),...G.foes.map(e=>e.k)]);if(PH().key&&G.type==='chefe')PH().pool.forEach(k=>K.add(k));
 for(const k of K){const b=FOES[k].boss,e={k,id:0,f:[0,1],esc:b?(k==='reflexo'?1.05:2.35):1.12,cs:!b&&mut('casco')?1:0,stun:0,fz:0};for(let q=0;q<(b?4:5);q++)for(let d=0;d<8;d++)forno.push(()=>{const w=sprInim(e,d,q);if(q<4)branco(w)})}}
function assaUmPouco(ms){const t=performance.now();while(forno.length&&performance.now()-t<ms)forno.shift()()}
/* primeira abertura: passa por todos os efeitos uma vez, atrás do menu */
let aquecido=0;
function aquece(){if(aquecido>7)return;aquecido++;if(aquecido===8){pintaSala();document.body.classList.add('pronto');return}const X=cam.x+aquecido-4,Y=cam.y,e={k:'guarda',id:0,f:[0,1],esc:1.12,cs:0,r:.36,x:X,y:Y,hp:9,max:10,stun:1,fz:1,sh:1,po:1,bl:1,qu:1,ps:4,pm:9,vx:0,vy:0,flash:.1,fdx:1,fdy:0,flz:1,quebrada:1,ar:0};
 g.setTransform(cam.z,0,0,cam.z,VW/2-cam.X*C*cam.z,VH/2-cam.Y*C*cam.z);for(const f of[{k:'onda',r:2},{k:'bola',r:2},{k:'impacto',z:1,ang:1},{k:'choque',z:1,ang:1},{k:'brilho',src:e},{k:'rastro',src:G.p,ang:0,a:2.3,r:2,lado:1},{k:'talho',ang:1,r:3},{k:'risco',X:X+2,Y},{k:'raio',X:X+2,Y},{k:'giro',r:2},{k:'fant',f:[0,1]},{k:'fant',f:[0,1],c:1},{k:'fantI',e},{k:'metade',e,s:1.12,ang:1,vx:0,vy:0},{k:'portal',r:1},{k:'poeira'},{k:'lascas'},{k:'eco',e:'corte'},{k:'puxa',src:e,r:4},{k:'txt',txt:'0123456789',z:1,u:0}])for(const t of[.05,.2,.35])desFx({x:X,y:Y,c:'#ffd98a',d:.4,t,...f});
 desInim(e);desInim({...e,fz:0,el:'veloz'});for(const h of[{forma:'circ',r:1,cai:1,cor:'rubro'},{forma:'arco',r:2,ab:2,ang:0,cor:'ouro'},{forma:'linha',L:9,w:1,ang:.5,cor:'rubro'},{forma:'anel',R:9,cor:'ouro',v:5}])for(const t of[.2,.55])desGolpe({x:X,y:Y,tel:.5,dur:.2,t,...h});
 for(const b of[{},{cometa:1,heroi:1},{lua:1,heroi:1},{lanca:1,heroi:1},{fogo:1}])desBala({x:X,y:Y,vx:3,vy:1,r:.3,c:'#ff8a2a',vida:1,...b});for(const k of['queima','racha','pingo'])pintaMancha(X,Y,k,0);aquecePoderes(X,Y);desAliado({x:X,y:Y,id:1,vx:0,f:[1,0]});desAliado({x:X,y:Y,tw:1,f:[1,0]});G.poças=[{x:X,y:Y,r:1,t:3,k:'x',c:'#a6ff3a'}];G.portas=[{x:X,t:'raio'},{x:X+3,t:'chefe'}];const m=G.map;G.map=m.map((l,y)=>l.map((c,x)=>'LRUD~^gphqk'[(x+y*3+aquecido)%11]));desPortas();chaoVivo(0,0,W-1,H-1);G.map=m;G.poças=[];G.portas=null;G.p.est='contra';desHeroi();G.p.est='livre';for(let i=0;i<30;i++)faiscas(X,Y,1,['#fff']);desBits(.01);bits=[];luzes=[]}
/* ================= CHÃO E MURALHAS ================= */
function ruido(){if(texRuido)return texRuido;const c=tela(256,256),x=c.getContext('2d'),d=x.createImageData(256,256);for(let i=0;i<d.data.length;i+=4){const px=i/4%256,py=i/1024|0;let v=128+(Math.random()-.5)*70+Math.sin(px*.0982+Math.sin(py*.0491)*2)*9;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}x.putImageData(d,0,0);return texRuido=c}
const mistura=(a,b,t)=>{const p=(s,i)=>parseInt(s.slice(i,i+2),16);return'#'+[1,3,5].map(i=>Math.round(p(a,i)*(1-t)+p(b,i)*t).toString(16).padStart(2,'0')).join('')};
let cortina=0;
function mudouSala(){cortina=1;campo=null;bits=[];if(typeof clima!=='undefined')semeia();for(const k of[...cacheS.keys()])if(k[0]==='T')cacheS.delete(k);cam.x=G.p.x;cam.y=G.p.y-2;pintaSala();acende()}
function pintaSala(){
 fundo=tela((W+MX*2)*C,(H+MY*2)*C);fctx=fundo.getContext('2d');const o=g;g=fctx;g.save();g.translate(MX*C,MY*C);const T=th(),r=realm(),esc=mistura(T[2],'#07021a',.45);
 /* fora da arena: o corpo do castelo */
 g.fillStyle=esc;g.fillRect(-MX*C,-MY*C,(W+MX*2)*C,(H+MY*2)*C);
 for(let y=-MY;y<H+MY;y++)for(let x=-MX-1;x<W+MX;x++){const u=(x+(y&1)*.5)*C,h=hsh(x,y,9);rr(u+2,y*C+2,C-4,C-4,C*.05,mistura(esc,T[2],.2+h*.5));g.fillStyle='#ffffff0a';g.fillRect(u+4,y*C+3,C-8,C*.04)}
 /* piso */
 g.save();g.beginPath();g.rect(0,0,W*C,H*C);g.clip();g.fillStyle=T[1];g.fillRect(0,0,W*C,H*C);
 for(let y=0;y<H;y+=2)for(let x=0;x<W;x+=2){const h=hsh(x,y,77),m=r===1?3:r===6?(h<.6?0:3):r===3?(h<.7?1:0):r===4?3:h<.28?0:h<.46?1:h<.64?2:3;if(m===0)laje(x,y,r,T,2,2);if(m===1){laje(x,y,r,T,2,1);laje(x,y+1,r,T,2,1)}if(m===2){laje(x,y,r,T,1,2);laje(x+1,y,r,T,1,2)}if(m===3)for(const[a,b]of[[0,0],[1,0],[0,1],[1,1]])laje(x+a,y+b,r,T)}
 enfeite(r,T);
 /* medalhão central */
 {const X=W/2*C,Y=(H/2+.2)*C,R0=C*2.5;g.globalAlpha=.55;g.lineWidth=C*.07;g.strokeStyle=T[2];for(const k of[1,.82,.5]){g.beginPath();g.arc(X,Y,R0*k,0,7);g.stroke()}g.lineWidth=C*.025;g.strokeStyle=T[5];g.globalAlpha=.4;for(const k of[.96,.86,.46]){g.beginPath();g.arc(X,Y,R0*k,0,7);g.stroke()}for(let i=0;i<24;i++){const a=i*Math.PI/12;poly([[X+Math.cos(a)*R0*.84,Y+Math.sin(a)*R0*.84],[X+Math.cos(a+.06)*R0*.94,Y+Math.sin(a+.06)*R0*.94],[X+Math.cos(a-.06)*R0*.94,Y+Math.sin(a-.06)*R0*.94]],T[5])}for(let i=0;i<8;i++){const a=i*Math.PI/4;poly([[X+Math.cos(a)*R0*.8,Y+Math.sin(a)*R0*.8],[X+Math.cos(a+.2)*R0*.52,Y+Math.sin(a+.2)*R0*.52],[X+Math.cos(a-.2)*R0*.52,Y+Math.sin(a-.2)*R0*.52]],i%2?T[3]:T[4])}const q=propChapa(ph(),R0*1.35,T[5]);g.globalAlpha=.34;g.drawImage(q.c,X-q.dx,Y-q.dy);g.globalAlpha=1}
 for(let y=0;y<H;y++)for(let x=0;x<W;x++)especial(G.map[y][x],x,y,T);
 /* sombra de contato das paredes */
 for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(G.map[y][x]==='#'&&x&&y&&x<W-1&&y<H-1){const q=g.createRadialGradient((x+.5)*C,(y+.7)*C,C*.3,(x+.5)*C,(y+.7)*C,C*1.15);q.addColorStop(0,'#05011acc');q.addColorStop(1,'#05011a00');g.fillStyle=q;g.fillRect((x-1)*C,(y-1)*C,C*3,C*3.2)}
 g.fillStyle=lg(0,C*.8,0,C*3.2,'#05011aaa','#05011a00');g.fillRect(0,C*.8,W*C,C*2.4);for(const[a,b]of[[C,C*2.3],[(W-1)*C,(W-2.3)*C]]){g.fillStyle=lg(a,0,b,0,'#05011a99','#05011a00');g.fillRect(Math.min(a,b),0,Math.abs(b-a),H*C)}
 g.restore();
 g.globalCompositeOperation='overlay';g.globalAlpha=.3;g.fillStyle=g.createPattern(ruido(),'repeat');g.fillRect(-MX*C,-MY*C,(W+MX*2)*C,(H+MY*2)*C);g.globalAlpha=1;g.globalCompositeOperation='source-over';
 muralha(r,T);
 /* objetos da fase: encostados no fundo e nas laterais */
 {const i=ph(),v=(x,y,s,f)=>{g.save();g.translate(x*C,y*C);el(0,C*.02,s*C*.42,s*C*.1,'#05011a88');g.scale(f,1);prop(i,0,0,s*C);g.restore()};const n=(W-4.1)/8;for(const[k,s]of[[0,1.45],[2,1.25],[5,1.25],[7,1.45]])v(2.05+(k+.5)*n,1.24+.05*hsh(k,G.room),s,k>3?-1:1);for(let y=2.6;y<H-1;y+=2.7)for(const f of[-1,1]){const h=hsh(y*9|0,f+3,G.room);v(f<0?-1.05-h*.5:W+1.05+h*.5,y+h*.6,1.5+h*.5,h>.5?1:-1)}}
 g.restore();g=o}
function laje(x,y,r,T,w=1,a=1){const h=hsh(x,y),h2=hsh(x,y,2),X=x*C,Y=y*C,b=C*.022,xd=(x+y)&1,lw=w*C,lh=a*C;
 let c=mistura(xd?T[0]:T[1],h>.5?T[3]:T[2],Math.abs(h-.5)*.5);c=mistura(c,'#6a6488',.16);if(r===1)c=xd?mistura(T[0],'#ffffff',.14):mistura(T[2],T[4],.5);
 rr(X,Y,lw+1,lh+1,0,mistura(T[2],'#05011a',.4));
 const v=r===2||r===5?C*.13:r===3||r===6?C*.03:C*.06;rr(X+b,Y+b,lw-b*2,lh-b*2,v,lg(X,Y,X+lw,Y+lh,mistura(c,'#ffffff',.1),c,mistura(c,'#05011a',.2)));
 g.lineWidth=C*.018;g.strokeStyle='#ffffff26';g.beginPath();g.moveTo(X+b+v,Y+b*1.8);g.lineTo(X+lw-b-v,Y+b*1.8);g.moveTo(X+b*1.8,Y+lh-b-v);g.lineTo(X+b*1.8,Y+b+v);g.stroke();
 g.strokeStyle='#05011a66';g.beginPath();g.moveTo(X+b+v,Y+lh-b*1.8);g.lineTo(X+lw-b-v,Y+lh-b*1.8);g.moveTo(X+lw-b*1.8,Y+lh-b-v);g.lineTo(X+lw-b*1.8,Y+b+v);g.stroke();
 if(w*a>1&&r!==6&&r!==3){g.strokeStyle='#05011a30';g.lineWidth=C*.02;g.beginPath();g.roundRect(X+C*.15,Y+C*.15,lw-C*.3,lh-C*.3,v);g.stroke();g.strokeStyle='#ffffff14';g.beginPath();g.roundRect(X+C*.165,Y+C*.165,lw-C*.3,lh-C*.3,v);g.stroke();if(w*a>2){const q=C*.32;poly([[X+C,Y+C-q],[X+C+q,Y+C],[X+C,Y+C+q],[X+C-q,Y+C]],'#05011a28');poly([[X+C,Y+C-q*.7],[X+C+q*.7,Y+C],[X+C,Y+C+q*.7],[X+C-q*.7,Y+C]],T[5]+'30')}}
 if(w*a>1&&r===3)for(const q of[.18,.82])for(let k=.25;k<w;k+=.5){el(X+k*C,Y+lh*q,C*.035,C*.035,'#05011a99');el(X+k*C-1,Y+lh*q-1.5,C*.024,C*.024,T[3])}
 for(let j=0;j<a;j++)for(let i=0;i<w;i++)grao(x+i,y+j,r,T)}
function grao(x,y,r,T){const h=hsh(x,y),h2=hsh(x,y,2),X=x*C,Y=y*C,b=C*.035,xd=(x+y)&1;
 for(let i=0;i<4;i++){g.fillStyle=hsh(x,y,20+i)>.5?'#ffffff14':'#05011a22';g.beginPath();g.ellipse(X+C*(.15+.7*hsh(x,y,30+i)),Y+C*(.15+.7*hsh(x,y,40+i)),C*.02+C*.05*hsh(x,y,50+i),C*.02+C*.025*hsh(x,y,60+i),h*3,0,7);g.fill()}
 if(h2>.74&&r!==6){let a=X+C*(.1+h*.8),d=Y+C*.05;const P=[[a,d]];for(let i=0;i<5;i++){a+=(hsh(x,y,70+i)-.5)*C*.36;d+=C*.17;P.push([clamp(a,X+b,X+C-b),d])}for(const[w,k,s]of[[.035,'#05011a88',0],[.012,'#ffffff44',.018]]){g.strokeStyle=k;g.lineWidth=C*w;g.lineJoin='round';g.beginPath();P.forEach(([p,q],i)=>i?g.lineTo(p+C*s,q+C*s):g.moveTo(p+C*s,q+C*s));g.stroke()}}
 if(r===3){for(const[p,q]of[[.14,.14],[.86,.14],[.14,.86],[.86,.86]]){el(X+C*p,Y+C*q,C*.045,C*.045,'#05011a88');el(X+C*p-1,Y+C*q-1.5,C*.032,C*.032,T[3])}if(h>.82)for(let i=0;i<4;i++)rr(X+C*.24,Y+C*(.27+i*.13),C*.52,C*.05,C*.02,'#05011a66')}
 if(r===6){g.strokeStyle=T[5];g.lineWidth=C*.018;g.globalAlpha=.34;if(h>.45){const y0=Y+C*(.25+.5*h2);g.beginPath();g.moveTo(X,y0);g.lineTo(X+C*.35,y0);g.lineTo(X+C*.55,y0+(h2>.5?-1:1)*C*.2);g.lineTo(X+C*.8,y0+(h2>.5?-1:1)*C*.2);g.stroke();el(X+C*.8,y0+(h2>.5?-1:1)*C*.2,C*.035,C*.035,T[5])}g.globalAlpha=1}
 if(r===7&&h>.6){g.globalAlpha=.6;el(X+C*h2,Y+C*h*.8,C*.018,C*.018,'#fff');g.globalAlpha=.22;g.strokeStyle='#fff';g.lineWidth=C*.012;g.beginPath();g.moveTo(X+C*h2,Y+C*h*.8);g.lineTo(X+C*(1-h2),Y+C*(1.1-h));g.stroke();g.globalAlpha=1}
 if(r===1&&xd){g.globalAlpha=.13;poly([[X+C*.1,Y+C*.62],[X+C*.62,Y+C*.1],[X+C*.8,Y+C*.1],[X+C*.1,Y+C*.8]],'#fff');g.globalAlpha=1}}
/* camadas soltas sobre o piso: neve, musgo, areia, raízes, ossos do reino */
function enfeite(r,T){
 const S=(i,k)=>hsh(i,k,90+r),borda=i=>{const q=S(i,1);return q<.4?[S(i,2)*W,1+S(i,3)*1.5]:q<.7?[1+S(i,2)*1.6,S(i,3)*H]:[W-1-S(i,2)*1.6,S(i,3)*H]};
 const nuvem=(n,c,a,m=1)=>{g.save();g.globalAlpha*=.22;for(let i=0;i<n;i++){const[x,y]=borda(i);for(let k=0;k<7;k++){const X=(x+(S(i,k+20)-.5)*1.3)*C,Y=(y+(S(i,k+30)-.5)*.7)*C,R0=C*(.12+S(i,k+40)*.42)*m,q=g.createRadialGradient(X,Y,0,X,Y,R0);q.addColorStop(0,c+a);q.addColorStop(.45,c+a);q.addColorStop(1,c+'00');g.fillStyle=q;g.fillRect(X-R0,Y-R0,R0*2,R0*2)}}g.restore()};
 if(r===0){nuvem(60,'#cfe2ff','4a');for(let i=0;i<34;i++){const x=S(i,5)*W*C,y=S(i,6)*H*C,l=C*(.2+S(i,7)*.35);g.strokeStyle='#ffffff40';g.lineWidth=C*.016;for(let k=0;k<6;k++){const a=k*1.047+i;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l*.8);g.moveTo(x+Math.cos(a)*l*.6,y+Math.sin(a)*l*.48);g.lineTo(x+Math.cos(a+.5)*l*.85,y+Math.sin(a+.5)*l*.68);g.stroke()}}}
 if(r===1){for(let i=0;i<40;i++){const x=S(i,5)*W*C,y=S(i,6)*H*C,s=C*(.06+S(i,7)*.16),a=S(i,8)*6;poly([[x+Math.cos(a)*s,y+Math.sin(a)*s],[x+Math.cos(a+2)*s*.7,y+Math.sin(a+2)*s*.7],[x+Math.cos(a+3.6)*s,y+Math.sin(a+3.6)*s]],['#ffffff88','#8fe8ff88','#ff8ae088'][i%3])}}
 if(r===2){nuvem(40,'#2f7a2a','77');for(let i=0;i<150;i++){const[x,y]=i%3?borda(i):[S(i,5)*W,S(i,6)*H],X=x*C,Y=y*C,h=C*(.1+S(i,7)*.22);for(let k=-1;k<2;k++){g.strokeStyle=i%2?'#7ad04a':'#2f8a3a';g.lineWidth=C*.03;g.beginPath();g.moveTo(X,Y);g.quadraticCurveTo(X+k*h*.3,Y-h*.6,X+k*h*.7,Y-h);g.stroke()}if(i%9===0){el(X,Y-h,C*.05,C*.05,'#ff8ae0');el(X,Y-h,C*.02,C*.02,'#fff27a')}}for(let i=0;i<7;i++){const x=S(i,1)*W*C,y=S(i,2)*H*C;for(const[w,c]of[[.13,'#05011a66'],[.09,'#3a4a5a'],[.03,'#8aa0b0']]){g.strokeStyle=c;g.lineWidth=C*w;g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x+C*2,y-C,x+C*1.500,y+C*2,x+C*4,y+C*.6);g.stroke()}}}
 if(r===3){nuvem(30,'#1a0a0a','66');for(let i=0;i<60;i++){const x=S(i,5)*W*C,y=S(i,6)*H*C;el(x,y,C*.02+C*.05*S(i,7),C*.015+C*.03*S(i,7),i%4?'#1a0a0a99':'#ff8a2a99')}for(const y of[1.02,H-1.24])for(let x=1;x<W-1;x+=.5){poly([[x*C,(y+.2)*C],[(x+.25)*C,(y+.2)*C],[(x+.4)*C,y*C],[(x+.15)*C,y*C]],'#ffc23a99')}}
 if(r===4){nuvem(34,'#c9b98a','66');for(let i=0;i<26;i++){const[x,y]=borda(i+90);for(let k=0;k<3;k++){g.strokeStyle=['#ff7ab0','#ff9a5a','#7ae0c0'][(i+k)%3];g.lineWidth=C*.06;g.lineCap='round';g.beginPath();g.moveTo(x*C,y*C);g.quadraticCurveTo((x+(k-1)*.1)*C,(y-.2)*C,(x+(k-1)*.24)*C,(y-.32)*C);g.stroke()}}}
 if(r===5){nuvem(50,'#f0c878','77',1.3);for(let i=0;i<16;i++){const x=S(i,5)*W*C,y=S(i,6)*H*C;g.strokeStyle='#fff0c033';g.lineWidth=C*.025;for(let k=0;k<4;k++){g.beginPath();g.ellipse(x,y+k*C*.12,C*(1-.15*k),C*.16,0,3.3,6.1);g.stroke()}}}
 if(r===6){for(let i=0;i<14;i++){const x=S(i,5)*W*C,y=S(i,6)*H*C,q=g.createRadialGradient(x,y,0,x,y,C);q.addColorStop(0,'#0a0630cc');q.addColorStop(.75,'#0a063099');q.addColorStop(1,'#0a063000');g.save();g.translate(x,y);g.scale(1,.45);g.translate(-x,-y);g.fillStyle=q;g.fillRect(x-C,y-C,C*2,C*2);g.restore();g.globalAlpha=.25;el(x-C*.2,y-C*.05,C*.3,C*.06,T[5]);g.globalAlpha=1}}
 if(r===7){for(let i=0;i<22;i++){const x=S(i,5)*W*C,y=S(i,6)*H*C,s=C*(.1+S(i,7)*.22);el(x,y,s,s*.6,'#05011a55');el(x,y+s*.12,s*.8,s*.42,'#ffffff18')}}}
function especial(m,x,y,T){const X=x*C,Y=y*C;
 if(m==='i'){const v=(a,b)=>G.map[y+b]?.[x+a]==='i',R0=C*.42;g.beginPath();g.roundRect(X-(v(-1,0)?1:-C*.05),Y-(v(0,-1)?1:-C*.05),C+(v(-1,0)?1:-C*.05)+(v(1,0)?1:-C*.05),C+(v(0,-1)?1:-C*.05)+(v(0,1)?1:-C*.05),[v(-1,0)||v(0,-1)?0:R0,v(1,0)||v(0,-1)?0:R0,v(1,0)||v(0,1)?0:R0,v(-1,0)||v(0,1)?0:R0]);g.fillStyle='#8fc4e888';g.fill();g.save();g.clip();g.fillStyle=lg(Math.floor(x/4)*4*C,0,(Math.floor(x/4)*4+4)*C,C*4,'#ffffff30','#5f9fd020','#ffffff38');g.fillRect(X,Y,C+1,C+1);g.strokeStyle='#ffffff66';g.lineWidth=C*.014;for(let k=0;k<2;k++){const q=hsh(x,y,k)*C,w=hsh(x,y,k+3)*C;g.beginPath();g.moveTo(X+q,Y+w);g.lineTo(X+q-C*.3,Y+w+C*.34);g.lineTo(X+q-C*.22,Y+w+C*.6);g.stroke()}if((x+y)%3===0)poly([[X+C*.1,Y+C*.5],[X+C*.5,Y+C*.1],[X+C*.62,Y+C*.1],[X+C*.1,Y+C*.62]],'#ffffff40');g.restore()}
 if('LRUD'.includes(m)){rr(X,Y,C+1,C+1,0,m==='L'||m==='R'?'#1c2233':'#0a3a66');if(m==='L'||m==='R'){for(const q of[.02,.9])rr(X,Y+C*q,C+1,C*.09,0,lg(X,0,X+C,0,'#8593ad','#c3cfe3','#8593ad'))}}
 if(m==='^'){rr(X+C*.12,Y+C*.12,C*.76,C*.76,C*.1,'#0a0420cc');for(const[a,b]of[[.3,.3],[.7,.3],[.5,.5],[.3,.7],[.7,.7]]){el(X+C*a,Y+C*b,C*.085,C*.07,'#000');el(X+C*a,Y+C*b-1,C*.06,C*.045,'#3a3050')}}
 if(m==='~'){rr(X-C*.06,Y-C*.06,C*1.12,C*1.12,C*.2,'#1a0508')}}
/* paredes da borda, com altura, colunas, janelas, estandartes e tochas do reino */
let tochas=[];
function muralha(r,T){tochas=[];const alto=-2.6,cl=mistura(T[4],T[3],.25),md=T[4],es=mistura(T[2],'#05011a',.3);
 /* topo e laterais */
 const topo=mistura(T[2],'#0a0326',.5);
 for(const[x,w]of[[-MX,MX+.95],[W-.95,MX+.95]]){g.fillStyle=topo;g.fillRect(x*C,-MY*C,w*C,(H+MY*2)*C);const b=x<0?.95*C:(W-.95)*C;for(let y=-MY;y<H+MY;y++){for(let k=0;k<4;k++){const u=x<0?(-k-.05+(y&1)*.5)*C:(W-.95+k-(y&1)*.5)*C;rr(u+2,y*C+2,C-4,C-4,C*.06,mistura(topo,md,.16+.22*hsh(k,y,5)-(k*.04)));g.fillStyle='#ffffff12';g.fillRect(u+C*.08,y*C+C*.05,C*.84,C*.03)}}rr(x<0?b-C*.2:b,-MY*C,C*.2,(H+MY*2)*C,0,lg(b-C*.2,0,b+C*.2,0,es,cl,es));for(let y=0;y<H;y++){rr(x<0?b-C*.24:b-C*.03,(y+.4)*C,C*.27,C*.2,C*.04,T[3]);el(x<0?b-C*.1:b+C*.1,(y+.5)*C,C*.04,C*.04,T[5])}}
 g.fillStyle=topo;g.fillRect(-MX*C,-MY*C,(W+MX*2)*C,(MY+alto+.2)*C);for(let x=-MX;x<W+MX;x++)for(let y=0;y<3;y++)rr((x+(y&1)*.5)*C+2,(-MY+y*.8)*C+2,C-4,C*.76,C*.06,mistura(topo,md,.14+.2*hsh(x,y,7)));
 /* face do fundo */
 g.fillStyle=lg(0,alto*C,0,C,es,md,mistura(md,es,.4),es);g.fillRect(.95*C,alto*C,(W-1.9)*C,(1-alto)*C);
 for(let j=0;j<8;j++)for(let x=0;x<W+1;x++){const w=C,X=(x+(j&1)*.5+.45)*C,Y=(alto+.1+j*.44)*C;if(X<C*.95||X+w>(W-.95)*C)continue;const h=hsh(x,j,11);rr(X+1.500,Y+1.500,w-3,C*.44-3,C*.05,mistura(md,h>.5?cl:es,Math.abs(h-.5)*.75));g.fillStyle='#ffffff16';g.fillRect(X+C*.06,Y+C*.03,w-C*.12,C*.025);g.fillStyle='#05011a33';g.fillRect(X+C*.04,Y+C*.39,w-C*.08,C*.03)}
 g.fillStyle=lg(0,alto*C,0,1*C,'#05011a88','#05011a00','#05011a66');g.fillRect(.95*C,alto*C,(W-1.9)*C,(1-alto)*C);
 rr(.95*C,.72*C,(W-1.9)*C,C*.28,0,lg(0,.72*C,0,C,T[3],es));rr(.95*C,.66*C,(W-1.9)*C,C*.08,0,cl);rr(.95*C,alto*C,(W-1.9)*C,C*.2,0,lg(0,alto*C,0,(alto+.2)*C,T[3],md));
 for(let x=1;x<W-1;x+=.5)rr((x+.1)*C,(alto-.22)*C,C*.3,C*.24,C*.03,md);
 for(let i=0;i<9;i++){const x=2.05+i*(W-4.1)/8;
  /* coluna */
  const L=x*C;rr(L-C*.3,(alto+.1)*C,C*.6,(1-alto-.1)*C,C*.05,lg(L-C*.3,0,L+C*.3,0,es,cl,T[3],md,es));for(const k of[-.14,0,.14])rr(L+k*C-C*.012,(alto+.5)*C,C*.024,C*2.5,0,'#05011a55');rr(L-C*.38,(alto+.02)*C,C*.76,C*.3,C*.05,lg(0,alto*C,0,(alto+.3)*C,T[3],md));rr(L-C*.38,.62*C,C*.76,C*.42,C*.05,lg(0,.6*C,0,C,T[3],es));el(L,(alto+.17)*C,C*.07,C*.07,T[5]);
  if(i%2===0&&i!==4){const Y=-.55;rr(L-C*.05,Y*C,C*.1,C*.34,C*.02,'#2a1a14');poly([[L-C*.17,Y*C-C*.02],[L+C*.17,Y*C-C*.02],[L+C*.1,Y*C+C*.14],[L-C*.1,Y*C+C*.14]],'#6b3a26');tochas.push([x,Y-.08])}}
 for(let i=0;i<8;i++){const x=(2.05+(i+.5)*(W-4.1)/8),L=x*C;if([1,3,4,6].includes(i)){/* janela */
   const w=C*.58,y0=(alto+.5)*C,h=C*1.75;g.beginPath();g.moveTo(L-w,y0+h);g.lineTo(L-w,y0+w);g.arc(L,y0+w,w,Math.PI,0);g.lineTo(L+w,y0+h);g.closePath();g.fillStyle=es;g.fill();g.save();g.beginPath();const v=w*.84;g.moveTo(L-v,y0+h*.96);g.lineTo(L-v,y0+w);g.arc(L,y0+w,v,Math.PI,0);g.lineTo(L+v,y0+h*.96);g.closePath();g.clip();vista(r,T,L,y0,w,h,i);g.restore();g.beginPath();g.moveTo(L-v,y0+h*.96);g.lineTo(L-v,y0+w);g.arc(L,y0+w,v,Math.PI,0);g.lineTo(L+v,y0+h*.96);g.closePath();g.strokeStyle=mistura(T[3],'#ffffff',.2);g.lineWidth=C*.05;g.stroke();g.lineWidth=C*.035;g.strokeStyle=es;g.beginPath();g.moveTo(L,y0+w*.15);g.lineTo(L,y0+h*.96);g.moveTo(L-v,y0+h*.55);g.lineTo(L+v,y0+h*.55);g.stroke()}
  else{/* estandarte */const a=(alto+.45)*C,b=C*.42;rr(L-b*1.15,a-C*.05,b*2.3,C*.08,C*.03,'#ffd98a');poly([[L-b,a],[L+b,a],[L+b,a+C*1.75],[L,a+C*2.08],[L-b,a+C*1.75]],lg(L-b,a,L+b,a+C*2,T[5],mistura(T[5],'#1a0430',.62)));poly([[L-b*.82,a+C*.1],[L+b*.82,a+C*.1],[L+b*.82,a+C*1.68],[L,a+C*1.93],[L-b*.82,a+C*1.68]],'#05011a44');{const q=propChapa(ph(),C*.78,'#ffe9b0');g.drawImage(q.c,L-q.dx,a+C*.86-q.dy)};for(const k of[-.5,0,.5])rr(L+b*k-1,a,2,C*1.7,0,'#ffffff18')}}
 /* parapeito da frente */
 g.fillStyle=topo;g.fillRect(-MX*C,(H-.98)*C,(W+MX*2)*C,(MY+1)*C);for(let x=-MX;x<W+MX;x++)for(let y=0;y<5;y++)rr((x+(y&1)*.5)*C+2,(H-.9+y*.9)*C+2,C-4,C*.86,C*.06,mistura(topo,md,.2+.2*hsh(x,y,8)-y*.03));rr(0,(H-1.02)*C,W*C,C*.16,0,lg(0,(H-1)*C,0,(H-.86)*C,T[3],es));for(let x=.5;x<W;x+=1.5)el(x*C,(H-.94)*C,C*.04,C*.04,T[5]);
 g.fillStyle=lg(0,(H-.6)*C,0,(H+2.5)*C,'#05011a00','#05011a');g.fillRect(-MX*C,(H-.6)*C,(W+MX*2)*C,(MY+1)*C);g.fillStyle=lg(0,-MY*C,0,(alto-.2)*C,'#05011a','#05011a22');g.fillRect(-MX*C,-MY*C,(W+MX*2)*C,(MY+alto-.2)*C);for(const[a,b]of[[-MX,-.4],[W+MX,W+.4]]){g.fillStyle=lg(a*C,0,b*C,0,'#05011a','#05011a00');g.fillRect(Math.min(a,b)*C,-MY*C,Math.abs(b-a)*C,(H+MY*2)*C)}}
/* o que se vê pelas janelas */
function vista(r,T,L,y,w,h,i){const P=[['#1a2a6a','#8fd0ff'],['#3a1a7a','#ff9ae0'],['#0a4a3a','#d8ff8a'],['#4a0a1a','#ff9a3a'],['#04305a','#3ad0d8'],['#6a2a4a','#ffd07a'],['#12083a','#ff4ad8'],['#05021a','#3a2a8a']][r];g.fillStyle=lg(0,y,0,y+h,P[0],P[1]);g.fillRect(L-w,y,w*2,h);
 for(let k=0;k<(r===7?26:9);k++){el(L-w+hsh(i,k,3)*w*2,y+hsh(i,k,4)*h*.7,C*.012+C*.012*hsh(i,k,5),C*.012+C*.012*hsh(i,k,5),'#ffffffcc')}
 if(r===7||r===5)el(L+w*.25,y+h*.35,w*.42,w*.42,r===7?'#c8b8ff':'#fff0b0');for(let k=0;k<5;k++){const b=C*(.14+.1*hsh(i,k,6)),x=L-w+k*w*.45,t=y+h*(.45+.3*hsh(i,k,7));if(r===2)el(x,y+h,b*2,h*.45,'#063a2a');else if(r===5)poly([[x-b*2,y+h],[x+b,t+h*.1],[x+b*4,y+h]],'#8a4a3a');else{g.fillStyle=mistura(P[0],'#05011a',.45);g.fillRect(x,t,b*1.5,h);poly([[x-b*.2,t],[x+b*.75,t-b*1.4],[x+b*1.7,t]],mistura(P[0],'#05011a',.45));if(k%2)rr(x+b*.5,t+b,b*.35,b*.5,1,'#ffd98a')}}}
/* marcas permanentes */
function pintaMancha(x,y,k,a){if(!fctx||x<1||y<1||x>W-1||y>H-1)return;const o=g;g=fctx;g.save();g.translate((MX+x)*C,(MY+y)*C);
 if(k==='queima'){const R0=C*rnd(.5,.9),q=g.createRadialGradient(0,0,0,0,0,R0);q.addColorStop(0,'#05010fa0');q.addColorStop(.5,'#05010f66');q.addColorStop(1,'#05010f00');g.scale(1,.7);g.fillStyle=q;g.beginPath();g.arc(0,0,R0,0,7);g.fill();g.fillStyle='#ff7a2a88';for(let i=0;i<7;i++){const b=rnd(0,6.3),d=rnd(0,R0*.7);g.fillRect(Math.cos(b)*d,Math.sin(b)*d,C*.02,C*.02)}}
 if(k==='racha'){g.scale(1,.75);for(let i=0;i<8;i++){let b=i*.785+rnd(-.3,.3),X=0,Y=0;g.strokeStyle='#05010fbb';g.beginPath();g.moveTo(0,0);for(let j=0;j<4;j++){b+=rnd(-.4,.4);X+=Math.cos(b)*C*rnd(.08,.24);Y+=Math.sin(b)*C*rnd(.08,.24);g.lineTo(X,Y)}g.lineWidth=C*.028;g.stroke();g.strokeStyle='#ffffff30';g.lineWidth=C*.008;g.stroke()}}
 if(k==='pingo'){for(let i=0;i<2;i++)el(rnd(-.3,.3)*C,rnd(-.1,.3)*C,C*rnd(.02,.06),C*rnd(.015,.035),'#8a0f35aa')}
 g.restore();g=o}
/* ================= PARTÍCULAS DE CLIMA ================= */
let clima=[];const CL=[{n:90,c:['#fff','#cfeeff'],v:[-.5,1.5],s:.045},{n:46,c:['#ffb0f0','#9ff0ff','#fff'],v:[.15,-.25],s:.06,q:1},{n:70,c:['#eaff7a','#8be04a','#ff9ae0'],v:[.25,-.35],s:.04,g:1},{n:80,c:['#ff8a1f','#ffd21f','#ff4a1a'],v:[.2,-1.3],s:.035,g:1},{n:60,c:['#bff4ff','#7fe0ff'],v:[.05,-.8],s:.06,b:1},{n:120,c:['#ffe2a0','#fff0c8'],v:[2.6,.3],s:.03},{n:80,c:['#7fd0ff','#ff5fd8'],v:[-.3,8],s:.018,l:1},{n:80,c:['#fff','#cbbdff','#ffd86a'],v:[-.12,-.12],s:.035,g:1}];
function semeia(){const q=CL[realm()];clima=[...Array(still?0:q.n)].map(()=>({x:rnd(0,1),y:rnd(0,1),p:rnd(.6,1.5),f:rnd(0,7),c:pick(q.c)}))}
function desClima(dt){const q=CL[realm()],vw=VW/C,vh=VH/C;g.save();g.setTransform(1,0,0,1,0,0);for(const p of clima){p.f+=dt*2;p.x+=((q.v[0]+Math.sin(p.f)*.3)*p.p*dt)/vw;p.y+=q.v[1]*p.p*dt/vh;const x=((p.x-cam.x*p.p/vw)%1+1)%1*VW,y=((p.y-cam.y*p.p/vh)%1+1)%1*VH,s=q.s*C*p.p;g.globalAlpha=.35+.35*Math.sin(p.f*1.7);
  if(q.l){g.strokeStyle=p.c;g.lineWidth=s;g.beginPath();g.moveTo(x,y);g.lineTo(x+C*.02,y-C*.35*p.p);g.stroke()}else if(q.b){g.strokeStyle=p.c;g.lineWidth=C*.01;g.beginPath();g.arc(x,y,s,0,7);g.stroke();el(x-s*.3,y-s*.3,s*.2,s*.2,'#fff')}else if(q.q){g.save();g.translate(x,y);g.rotate(p.f);poly([[-s,0],[0,-s*1.4],[s,0],[0,s*.7]],p.c);g.restore()}else{el(x,y,s,s,p.c);if(q.g)glow(x,y,s*4,p.c,.5)}}
 g.globalAlpha=1;g.restore()}
/* fachos de luz que entram pelo alto e neblina rasteira */
const FACHO=['#9fc4ff','#ffb8f0','#d8ff9a','#ff9a4a','#7fe8ff','#ffdf9a','#ff7ae0','#cbbdff'],NEBL=['#8fb0ff','#c07bff','#4a9a4a','#5a2030','#2a8ab0','#d0a060','#3a2a8a','#6a4ab0'];
function desAr(){const r=realm(),t=still?0:tR,x0=cam.X-VW/C/2-3,w=VW/C+6;g.save();for(let i=0;i<7;i++){const q=((i*.31+t*.008*(1+i%3)-cam.X*.004)%1+1)%1,y=H*(.15+.8*hsh(i,11))+Math.sin(t*.3+i)*.5;nevoa((x0+q*w)*C,y*C,C*(2.6+2*hsh(i,12)),NEBL[r],.05*Math.sin(q*3.14))}
 if(!tec('escuro')){g.globalCompositeOperation='lighter';for(let i=0;i<5;i++){const x=2.5+i*4.6+Math.sin(t*.15+i*2)*.4,a=.03+.015*Math.sin(t*.5+i*1.9),k=.6+.35*hsh(i,13);g.globalAlpha=Math.max(0,a);g.fillStyle=lg(0,-1.5*C,0,7.5*C,FACHO[r],FACHO[r]+'00');g.beginPath();g.moveTo((x-k*.5)*C,-1.6*C);g.lineTo((x+k*.5)*C,-1.6*C);g.lineTo((x+k*1.5+2.6)*C,7.6*C);g.lineTo((x-k*1.3+2)*C,7.6*C);g.fill()}}g.restore()}
/* ================= LUZ ================= */
let luzes=[];const luz=(x,y,r,c,a=1)=>luzes.push([x,y,r*.9,c,a*.62]);
function aplicaLuz(){const s=C*cam.z/6,ox=VW/12-cam.X*s,oy=VH/12-cam.Y*s,esc=tec('escuro'),am=esc?'#231d48':mistura(['#9a9ed8','#a89ad8','#8fb0a4','#b08a90','#84a4d0','#c0a894','#8078c0','#8f86cc'][realm()],'#ffffff',.36);
 lc.setTransform(1,0,0,1,0,0);lc.globalCompositeOperation='source-over';lc.globalAlpha=1;lc.fillStyle=am;lc.fillRect(0,0,luzC.width,luzC.height);
 const o=g;g=lc;const P=G.p;/* sombras das paredes a partir do fogo do herói */
 for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){if(!'#%cVZz'.includes(G.map[y][x]))continue;const d=Math.hypot(x+.5-P.x,y+.5-P.y);if(d>6||d<.7)continue;const m=Math.atan2(y+.5-P.y,x+.5-P.x),K=[[x+.08,y+.2],[x+.92,y+.2],[x+.92,y+.95],[x+.08,y+.95]].map(([a,b])=>[a,b,difAng(Math.atan2(b-P.y,a-P.x),m)]).sort((a,b)=>a[2]-b[2]),u=K[0],v=K[3],F=([a,b])=>[ox+(a+(a-P.x)/d*2.4)*s,oy+(b+(b-P.y)/d*2.4)*s];lc.globalAlpha=.55*(1-d/6);poly([[ox+u[0]*s,oy+u[1]*s],F(u),F(v),[ox+v[0]*s,oy+v[1]*s]],'#1a1440')}
 lc.globalAlpha=1;for(const[x,y,r,c,a]of luzes)glow(ox+x*s,oy+y*s,r*s,c,a);g=o;luzes=[];
 g.save();g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='multiply';g.drawImage(luzC,0,0,VW,VH);g.restore()}
/* ================= AVISOS DE GOLPE ================= */
let hach=null;function hachura(){if(hach)return hach;const c=tela(24,24),x=c.getContext('2d');x.strokeStyle='#ff2e55';x.lineWidth=5;for(const k of[-24,0,24]){x.beginPath();x.moveTo(k-4,28);x.lineTo(k+28,-4);x.stroke()}return hach=g.createPattern(c,'repeat')}
function forma(h,k=1){g.beginPath();const X=h.x*C,Y=h.y*C;if(h.forma==='circ')g.arc(X,Y,h.r*C*k,0,7);else if(h.forma==='arco'){g.moveTo(X,Y);g.arc(X,Y,h.r*C*k,h.ang-h.ab/2,h.ang+h.ab/2);g.closePath()}else if(h.forma==='linha'){const c=Math.cos(h.ang),s=Math.sin(h.ang),w=h.w/2*C,L=h.L*C*k;g.moveTo(X-s*w,Y+c*w);g.lineTo(X-s*w+c*L,Y+c*w+s*L);g.lineTo(X+s*w+c*L,Y-c*w+s*L);g.lineTo(X+s*w,Y-c*w);g.closePath()}else if(h.forma==='anel')g.arc(X,Y,Math.max(.1,(h.raio||.4))*C,0,7)}
function desGolpe(h){const q=clamp(h.t/(h.tel||.01),0,1),ru=h.cor==='rubro',c=ru?'#ff2e55':op.contraste?'#3fc8ff':'#ffcf3a',on=h.t>=h.tel;g.save();
 if(h.heroi){if(h.forma==='linha'&&on){const a=1-(h.t-h.tel)/h.dur;g.globalCompositeOperation='lighter';for(const[w,k,al]of[[1,h.c||'#ffb01f',.5],[.55,h.c||'#ffb01f',.8],[.22,'#ffffff',1]]){const w0=h.w;h.w=w0*w*a*1.3;forma(h);h.w=w0;g.globalAlpha=al*a;g.fillStyle=k;g.fill()}}if(h.forma==='anel'){forma(h);g.globalCompositeOperation='lighter';g.globalAlpha=.8*(1-h.raio/h.R);g.lineWidth=C*.35;g.strokeStyle='#ff8a2a';g.stroke();g.lineWidth=C*.1;g.strokeStyle='#fff';g.stroke()}g.restore();return}
 if(!on){if(h.forma==='anel'){g.globalAlpha=.35+q*.5;g.strokeStyle=c;g.lineWidth=C*.06;h.raio=.5+q*.8;forma(h);g.stroke();h.raio=.2;g.restore();return}
  forma(h);g.globalAlpha=.10+.16*q;g.fillStyle=c;g.fill();if(ru){g.globalAlpha=.2+.2*q;g.fillStyle=hachura();g.fill()}g.globalAlpha=.25+.3*q;forma(h,Math.max(.02,q));g.fillStyle=c;g.fill();
  forma(h);g.globalAlpha=.55+.45*q;g.lineWidth=C*(q>.78?.075:.04);g.strokeStyle=q>.78&&(tR*30|0)%2?'#fff':c;g.lineJoin='round';g.stroke();
  if(h.cai){const y=(1-q)*-7;g.globalAlpha=1;const X=h.x*C,Y=(h.y+y)*C;glow(X,Y,C*.9,ru?'#ff5a1c':c,.9);el(X,Y,C*.26,C*.26,'#3a1a2a');el(X-C*.06,Y-C*.07,C*.12,C*.12,'#ffb01f');luz(h.x,h.y+y,1.6,'#ff7a2a',.6)}}
 else{const a=clamp(1-(h.t-h.tel)/Math.max(.14,h.dur),0,1);g.globalCompositeOperation='lighter';
  if(h.forma==='anel'){forma(h);g.globalAlpha=clamp(1.4-h.raio/h.R,0,1);for(const[w,k]of[[.5,c+'66'],[.26,c],[.08,'#ffffff']]){g.lineWidth=C*w;g.strokeStyle=k;g.stroke()}luz(h.x,h.y,h.raio+1.5,c,.4)}
  else if(h.forma==='arco'){lamina(h.x,h.y,h.ang,h.ab*1.25,h.r*1.02,.16+.84*(1-a),1,ru?'#ff2e55':'#ffb84a',.95,h.r*.36);luz(h.x,h.y,h.r*1.6,c,.8*a)}
  else if(!h.nulo){forma(h);g.globalAlpha=.42*a;g.fillStyle=h.c||(ru?'#ff3a4a':'#ffc24a');g.fill();if(h.forma==='linha'){const w0=h.w;h.w*=.45*a+.05;forma(h);h.w=w0;g.globalAlpha=a;g.fillStyle='#fff';g.fill();luz(h.x+Math.cos(h.ang)*h.L*.3,h.y+Math.sin(h.ang)*h.L*.3,h.L*.5,c,.5)}else luz(h.x,h.y,(h.r||1)*1.6,c,.8*a)}}
 g.restore()}
/* lâmina: o arco luminoso de um corte */
function lamina(x,y,ang,ab,r,q,lado,c,a=1,esp=.42){g.save();g.translate(x*C,y*C);g.scale(1,.86);g.globalCompositeOperation='lighter';const e=1-Math.pow(1-clamp(q*1.6,0,1),3),f=clamp(q*1.5-.5,0,1),A=ang-lado*ab/2+lado*ab*f,B=ang-lado*ab/2+lado*ab*e,n=22;
 for(const[k,cor,al]of[[1,c,.55],[.62,c,.8],[.28,'#ffffff',1]]){g.beginPath();for(let i=0;i<=n;i++){const z=A+(B-A)*i/n;g.lineTo(Math.cos(z)*r*C,Math.sin(z)*r*C)}for(let i=n;i>=0;i--){const z=A+(B-A)*i/n,w=Math.sin(i/n*2.6)*esp*k;g.lineTo(Math.cos(z)*(r-w)*C,Math.sin(z)*(r-w)*C)}g.closePath();g.globalAlpha=al*a;g.fillStyle=cor;g.fill()}g.restore()}
const CORH={trovejante:'#ff9a2a',hemomante:'#ff2e6a',ferreiro:'#3fb0ff'}, corH=()=>G.viva>0?'#ffe27a':CORH[G.cls]||'#ff9a2a';
/* ================= PERSONAGENS ================= */
const sombra=(x,y,r,a=.5)=>{g.globalAlpha=a;el(x*C+r*C*.12,(y+.16)*C,r*C*1.12,r*C*.5,'#05011a');g.globalAlpha=1};
function desInim(e){
 if(e.nasce>0||e.some)return;const b=boss(e),q=sprInim(e),pe=e.y+.18+(b?.4:.1),alt=(e.ar||0)+(e.voa?.35+Math.sin(tR*5+e.id)*.08:0);sombra(e.x,pe-.14,e.r*(b?1.3:1.15)*(1-alt*.12),.55-alt*.08);
 const mov=Math.hypot(e.vx,e.vy),pas=mexe()?Math.sin(e.anda*5):0,idle=mexe()?Math.sin(tR*3.2+e.id)*.02:0;let sx=1-idle,sy=1+idle+Math.abs(pas)*.05*(mov>.4),rot=clamp(e.vx*.022,-.12,.12)+pas*.035*(mov>.4),dx=0,dy=-Math.abs(pas)*.06*(mov>.4);
 const h=G.golpes.find(h=>h.src===e&&!h.solto&&h.t<h.tel);if(h&&!h.exp){const z=h.t/h.tel;sx+=.1*z;sy-=.1*z;dx-=e.f[0]*.16*z;dy-=e.f[1]*.1*z;if(z>.6)dx+=rnd(-.02,.02)}
 if(e.golpeT>0){const z=e.golpeT/.2;dx+=e.f[0]*.35*z;dy+=e.f[1]*.25*z;sx+=.08*z;sy-=.03*z;rot+=e.f[0]*.25*z}if(e.gira)sx*=Math.cos(tR*22);if(e.pisca)sx=sy=1+.14*Math.abs(Math.sin(tR*18));
 if(e.flash>0){const z=e.flash/.11;dx+=(e.fdx||0)*.14*z;dy+=(e.fdy||0)*.1*z;sx+=.14*z*e.flz;sy-=.12*z*e.flz}if(e.stun>0&&!(e.fz>0))rot+=Math.sin(tR*9)*.09;
 if(e.el)glow(e.x*C,(e.y-.2)*C,C*1.5,ELITE[e.el][2],.45+Math.sin(tR*5)*.1);
 if(realm()%6<2&&!alt)poeS(q,e.x,pe+.06,{sy:-.55,a:.1});
 const cor=e.flash>.03?'#ffffff':e.fz>0?'#bfeeff':e.pisca&&(tR*14|0)%2?'#ff5a4a':e.imune>0&&b?'#ffd98a':null;
 poeS(q,e.x+dx,pe+dy-alt,{sx,sy,rot,a:e.k==='reflexo'?.92:1,cor,ca:e.flash>.03?.85:.5});
 if(e.guarda>0){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.7;g.strokeStyle='#7fd0ff';g.lineWidth=C*.06;g.beginPath();g.arc(e.x*C,(e.y-.25)*C,C*.85,0,7);g.stroke();glow(e.x*C,(e.y-.25)*C,C*1.4,'#7fd0ff',.5);g.restore()}
 if(e.cs>0){g.save();g.globalAlpha=.6;g.strokeStyle='#9ae8ff';g.lineWidth=C*.04;g.beginPath();for(let i=0;i<=6;i++)g.lineTo((e.x+Math.cos(i*1.0472+tR)*(e.r+.35))*C,(e.y-.25+Math.sin(i*1.0472+tR)*(e.r+.3))*C);g.stroke();g.restore()}
 if(e.fz>0){g.globalAlpha=.8;for(let i=0;i<4;i++){const x=(e.x+(i-1.5)*e.r*.6)*C,y=pe*C,u=C*e.r*(.8+i%2*.5);poly([[x-u*.22,y],[x,y-u],[x+u*.22,y]],'#d8f6ff')}g.globalAlpha=1}
 const cab=e.y-e.esc*.95-alt;if(e.stun>0&&!(e.fz>0))for(let i=0;i<3;i++){const a=tR*4+i*2.1;estrela((e.x+Math.cos(a)*e.r*1.2)*C,(cab+Math.sin(a)*.12)*C,C*.1,'#ffe27a')}
 if(e.sh>0&&mexe()&&(tR*20|0)%3===0)zigue(e.x+rnd(-.4,.4),e.y-rnd(0,.8),e.x+rnd(-.4,.4),e.y-rnd(0,.8),'#ffe27a',.03);if(e.po>0&&Math.random()<.12)bits.push({x:e.x+rnd(-.3,.3),y:e.y,z:.4,u:0,v:0,w:1.3,l:1,d:1.6,c:'#a6ff3a',s:.05,q:0,r:0,leve:1});if(e.qu>0&&Math.random()<.25)bits.push({x:e.x+rnd(-.3,.3),y:e.y,z:.3,u:0,v:0,w:2.5,l:1,d:2.2,c:pick(['#ff8a2a','#ffd34d']),s:.06,q:0,r:0,leve:1});
 if(!b&&(e.hp<e.max||e.el)){const w=.9*e.esc,x=e.x-w/2;rr(x*C-2,cab*C-2,w*C+4,C*.09+4,3,'#0a0318dd');rr(x*C,cab*C,w*C*Math.max(0,e.hp/e.max),C*.09,2,e.el?ELITE[e.el][2]:'#ff5f7a');if(e.ps>1)rr(x*C,(cab+.11)*C,w*C*Math.min(1,e.ps/e.pm),C*.035,1,'#ffd21f')}
 if(e.quebrada>0&&!e.executada&&dist(e,G.p)<5){const z=1+.12*Math.sin(tR*12);g.save();g.translate(e.x*C,(cab-.35)*C);g.scale(z,z);rotulo('EXECUTAR','#ffd21f',.24);g.restore()}
 if(b)luz(e.x,e.y,3.2,PH().c,.4)}
const rotulo=(t,c,s)=>{g.font=`700 ${Math.round(s*C)}px Bahnschrift,"Arial Black",sans-serif`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=s*C*.32;g.strokeStyle='#0a0318';g.strokeText(t,0,0);g.fillStyle=c;g.fillText(t,0,0)};
const estrela=(x,y,r,c)=>{const p=[];for(let i=0;i<10;i++){const a=i*.6283-1.57,q=i%2?r*.45:r;p.push([x+Math.cos(a)*q,y+Math.sin(a)*q])}poly(p,c)};
function zigue(x,y,X,Y,c,w){const n=Math.max(3,Math.hypot(X-x,Y-y)*2.2|0),P=[];for(let i=0;i<=n;i++){const q=i/n,j=i&&i<n?.22:0;P.push([(x+(X-x)*q+rnd(-j,j))*C,(y+(Y-y)*q+rnd(-j,j))*C])}g.save();g.globalCompositeOperation='lighter';g.lineJoin='round';for(const[k,cor,a]of[[4,c,.3],[1.8,c,.8],[.8,'#fff',1]]){g.globalAlpha=a;g.lineWidth=C*w*k;g.strokeStyle=cor;g.beginPath();P.forEach(([a,b],i)=>i?g.lineTo(a,b):g.moveTo(a,b));g.stroke()}g.restore()}
function desHeroi(){
 const p=G.p,q=sprHeroi(p),pe=p.y+.24,c=corH();
 /* stamina nos pés, só enquanto não está cheia */
 if(p.sta<staMax()&&p.est!=='morto')for(let i=0;i<staMax();i++){const k=clamp(p.sta-i,0,1),X=(p.x+(i-(staMax()-1)/2)*.2-.08)*C,Y=(p.y+.52)*C;g.globalAlpha=.75;g.fillStyle='#0a0420';g.fillRect(X-C*.015,Y-C*.015,C*.19,C*.09);g.globalAlpha=k<1?.6:1;g.fillStyle=p.sta<1?'#ff5f7a':'#b8f06a';g.fillRect(X,Y,C*.16*k,C*.06);g.globalAlpha=1}if(p.est==='morto'){const z=clamp(1-p.t*.7,0,1);if(z>0)poeS(q,p.x,pe,{sx:1+.4*(1-z),sy:z,a:z});return}
 const mov=Math.hypot(p.vx,p.vy),pas=mexe()&&p.est==='livre'?Math.sin(p.anda*4.6):0,id=mexe()?Math.sin(tR*4)*.025:0;let sx=1-id,sy=1+id+Math.abs(pas)*.06*(mov>1),rot=clamp(p.vx*.018,-.14,.14),dy=-Math.abs(pas)*.09*(mov>1),a=1,dx=0;
 if(p.est==='esq'){const z=1-p.t/.23;sx=1+.28*z*Math.abs(Math.cos(p.dir))-.1*z;sy=1-.2*z;rot=Math.cos(p.dir)*.35*z;a=.8}
 if(p.est==='dor')rot=Math.sin(p.t*40)*.15;if(p.at){const z=Math.min(1,p.t*p.at.v/p.at.s.d);dx=Math.cos(p.at.ang)*.12*Math.sin(z*3.1);sx+=.06*Math.sin(z*3.1);rot+=Math.cos(p.at.ang)*.12*Math.sin(z*3.1)}
 if(p.inv>0&&p.est!=='esq'&&p.est!=='exec'&&(tR*22|0)%2)a=.55;
 sombra(p.x,pe-.08,.4,.6);if(realm()%6<2)poeS(q,p.x,pe+.05,{sy:-.55,a:.12});auraHeroi(0);
 const am=()=>{const w=sprArma();let ang=p.ang+.95,r=.42,esc=1;if(p.at){const s=p.at.s,z=clamp(p.t*p.at.v/s.d,0,1),l=p.at.i%2?-1:1,e=1-Math.pow(1-clamp(z*1.9,0,1),3);if(s.r&&!s.p)ang=p.at.ang+l*(-s.a/2+Math.min(6.3,s.a)*e);else{ang=p.at.ang;r=.25+.55*Math.sin(Math.min(1,z*1.4)*3.14)}esc=1.12}else if(p.est==='contra'){ang=p.ang-1.35+p.t*3;r=.5;esc=1.1}else if(p.est==='exec'){ang=p.ang+(p.t<.12?-2.2:1.6);r=.55;esc=1.3}
  g.save();g.translate((p.x+dx+Math.cos(ang)*r)*C,(p.y-.22+dy+Math.sin(ang)*r*.8)*C);g.rotate(ang+Math.PI/2);g.scale(esc,esc);const s=w.s;g.drawImage(w.c,(BX-50)*s,(BY-50)*s);g.restore()};
 const tras=Math.sin(p.at?p.at.ang:p.ang)<-.25;if(tras)am();
 poeS(q,p.x+dx,pe+dy,{sx,sy,rot,a,cor:p.est==='dor'?'#ff5f7a':G.viva>0?'#ffe27a':G.pausaMundo>0?'#b9a0ff':null,ca:p.est==='dor'?.6:.22});if(!tras)am();
 g.save();g.globalCompositeOperation='lighter';
 if(p.est==='contra'){const z=p.t<=p.jan?1:clamp(1-(p.t-p.jan)/.15,0,1),pf=p.t<PERF;g.globalAlpha=z*.9;g.strokeStyle=pf?'#ffe27a':'#2ff3ff';g.lineWidth=C*(pf?.11:.06);g.beginPath();g.arc(p.x*C,(p.y-.2)*C,C*.78,p.ang-1.25,p.ang+1.25);g.stroke();g.globalAlpha=z*.25;g.fillStyle=pf?'#ffe27a':'#2ff3ff';g.beginPath();g.moveTo(p.x*C,(p.y-.2)*C);g.arc(p.x*C,(p.y-.2)*C,C*.78,p.ang-1.25,p.ang+1.25);g.fill()}
 if(p.rip){const z=clamp(p.rip.t/.9,0,1);g.globalAlpha=.9;g.strokeStyle='#fff';g.lineWidth=C*.05;g.beginPath();g.arc(p.x*C,(p.y-.2)*C,C*.92,-1.57,-1.57+z*TAU);g.stroke()}
 if(G.foco){glow(p.x*C,(p.y-.2)*C,C*1.1,'#9d6bff',.55)}if(G.shield)for(let i=0;i<G.shield;i++){const a=tR*1.8+i*TAU/G.shield;g.globalAlpha=.9;const x=(p.x+Math.cos(a)*.78)*C,y=(p.y-.2+Math.sin(a)*.5)*C;poly([[x,y-C*.14],[x+C*.1,y],[x,y+C*.14],[x-C*.1,y]],'#9ae8ff')}
 for(let i=0;i<Math.floor(G.shards);i++){const a=-tR*2.4+i*TAU/Math.floor(G.shards);el((p.x+Math.cos(a)*.62)*C,(p.y-.25+Math.sin(a)*.36)*C,C*.05,C*.05,'#ff8a3a')}
 auraHeroi(1);G.ecos.forEach((t,i)=>{const a=tR*1.2+i*2.1,x=(p.x+Math.cos(a)*1.02)*C,y=(p.y-.3+Math.sin(a)*.55)*C;glow(x,y,C*.42,ECO[t][1],.9);g.globalAlpha=1;poly([[x,y-C*.12],[x+C*.09,y],[x,y+C*.12],[x-C*.09,y]],'#fff')});g.restore();
 if(mexe()&&Math.random()<(mov>3?.55:.1))bits.push({x:p.x-p.vx*.04+rnd(-.2,.2),y:p.y+.1,z:rnd(.2,.7),u:-p.vx*.12,v:-p.vy*.12,w:1.6,l:1,d:1.7,c:pick([c,'#ffd34d','#ff8a2a']),s:rnd(.03,.06),q:0,r:0,leve:1});
 luz(p.x,p.y-.2,5.2+Math.sin(tR*9)*.15,'#ffb86a',.95);luz(p.x,p.y-.2,2.2,'#fff0d0',.7);if(G.viva>0&&mexe())faiscas(p.x+rnd(-.3,.3),p.y,1,['#ffe27a','#ff8a2a'],2)}
function desAliado(a){sombra(a.x,a.y,.2);const X=a.x*C,Y=a.y*C;if(a.tw){rr(X-C*.24,Y-C*.1,C*.48,C*.28,C*.06,lg(X-C*.24,0,X+C*.24,0,'#8a4a2a','#d98a5a','#5a2418'));g.save();g.translate(X,Y-C*.26);const k=Math.atan2(a.f[1],a.f[0]);g.rotate(k);rr(-C*.1,-C*.1,C*.48,C*.2,C*.05,lg(0,-C*.1,0,C*.1,'#e8ecf8','#6a6280'));el(C*.38,0,C*.05,C*.08,'#1a0515');g.restore();el(X,Y-C*.26,C*.17,C*.17,rg(X,Y-C*.26,C*.17,'#ffe9b0','#ff8a2a','#8a2a18'));glow(X,Y-C*.26,C*.5,'#ff8a2a',.6)}
 else{const o=Math.sin(tR*7+a.id)*C*.05;flame(X,Y-C*.1+o,C*.3,tR*1000+a.id*90,G.cls);el(X,Y-C*.14+o,C*.2,C*.19,rg(X,Y-C*.14+o,C*.2,'#fff3c4','#ffb01f','#e0451e'));for(const k of[-1,1])el(X+k*C*.07+a.vx*.6,Y-C*.15+o,C*.032,C*.05,'#3b0f12');luz(a.x,a.y,1.4,'#ffb01f',.7)}}
/* ================= EFEITOS ================= */
function desFx(f){const q=f.t/f.d,X=f.x*C,Y=f.y*C,s=1-q;g.save();
 switch(f.k){
 case'onda':{const r=f.r*(1-Math.pow(1-q,3))*C;g.globalCompositeOperation='lighter';for(const[w,c,a]of[[.34,f.c,.35],[.16,f.c,.8],[.05,'#ffffff',1]]){g.globalAlpha=a*s;g.lineWidth=C*w*s+1;g.strokeStyle=c;g.beginPath();g.ellipse(X,Y,r,r*.82,0,0,7);g.stroke()}luz(f.x,f.y,f.r*1.2,f.c,.7*s);break}
 case'bola':{g.globalCompositeOperation='lighter';const r=f.r*C*(.5+.5*Math.sqrt(q)),m=Math.min(1,3.2/f.r);for(let i=0;i<7;i++){const a=i*.9+f.x*9,d=r*.45*q;glow(X+Math.cos(a)*d,Y+Math.sin(a)*d,r*.75*s+4,i%2?f.c:'#ffd98a',.75*s*m)}glow(X,Y,r*Math.sqrt(m),'#ffffff',.8*s*s*m);luz(f.x,f.y,f.r*2.2,f.c,s*Math.sqrt(m));break}
 case'impacto':{g.translate(X,Y);g.rotate((f.ang||0)+.3);g.globalCompositeOperation='lighter';const r=C*.95*f.z*(.4+.6*q);for(let i=0;i<8;i++){g.rotate(TAU/8+(i%3)*.12);const L=r*(i%2?.62:1.15);poly([[L*.2,-C*.075*s*f.z],[L,0],[L*.2,C*.075*s*f.z]],i%2?f.c:'#ffffff')}glow(0,0,r*.8,f.c,.8*s);luz(f.x,f.y,1.8*f.z,f.c,s);break}
 case'choque':{g.translate(X,Y);g.rotate(f.ang);g.globalCompositeOperation='lighter';const r=C*2.1*f.z;g.globalAlpha=s;for(const k of[-1,1]){poly([[0,-C*.12*s],[C*.05,k*r*(.4+q)],[0,C*.12*s]],'#fff');poly([[-C*.1*s,0],[k*r*.6*(.4+q),k*r*.6*(.4+q)*.6],[C*.1*s,0]],f.c)}glow(0,0,r*.42,f.c,.6*s);glow(0,0,r*.16,'#ffffff',.9*s);luz(f.x,f.y,5*f.z,f.c,.7*s);break}
 case'brilho':{const e=f.src;if(e.hp<=0)break;const x=(e.x+e.f[0]*e.r)*C,y=(e.y-.35*e.esc+e.f[1]*.2)*C,z=Math.sin(q*3.14)*C*(boss(e)?.95:.62);g.globalCompositeOperation='lighter';for(const a of[0,1.571]){g.save();g.translate(x,y);g.rotate(a+q*.5);poly([[-z,0],[0,-z*.09],[z,0],[0,z*.09]],'#fff');g.restore()}glow(x,y,z*.8,'#ffcf3a',.9);break}
 case'rastro':{const p=f.src;if(f.p){const L=f.r*C*Math.min(1,q*3);g.translate(p.x*C,(p.y-.15)*C);g.rotate(f.ang);g.globalCompositeOperation='lighter';g.globalAlpha=s;poly([[C*.3,-C*.13*s],[L,0],[C*.3,C*.13*s]],corH());poly([[C*.4,-C*.05*s],[L*1.05,0],[C*.4,C*.05*s]],'#fff')}else lamina(p.x,p.y-.15,f.ang,Math.min(6.2,f.a),f.r,q,f.lado,corH(),1-q*q,f.f?.62:.42);luz(p.x+Math.cos(f.ang),p.y+Math.sin(f.ang),2.2,corH(),.7*s);break}
 case'talho':{g.translate(X,Y);g.rotate(f.ang);g.globalCompositeOperation='lighter';const L=f.r*C*Math.min(1,q*7),w=C*.2*Math.pow(s,1.6);poly([[-L,0],[0,-w],[L,0],[0,w]],'#ff5f7a');poly([[-L*1.1,0],[0,-w*.45],[L*1.1,0],[0,w*.45]],'#fff');luz(f.x,f.y,5,'#ffffff',s);break}
 case'risco':{g.globalCompositeOperation='lighter';const A=Math.atan2(f.Y-f.y,f.X-f.x),w=C*.13*(f.z||1)*s,n=[-Math.sin(A)*w,Math.cos(A)*w];g.globalAlpha=s;poly([[X,Y],[f.X*C+n[0],f.Y*C+n[1]],[f.X*C-n[0],f.Y*C-n[1]]],f.c);poly([[X,Y],[f.X*C+n[0]*.35,f.Y*C+n[1]*.35],[f.X*C-n[0]*.35,f.Y*C-n[1]*.35]],'#fff');luz(f.X,f.Y,3,f.c,.7*s);break}
 case'raio':zigue(f.x,f.y,f.X,f.Y,'#ffd24a',.045*s+.01);luz(f.X,f.Y,3,'#ffe27a',s);break;
 case'giro':for(const k of[0,2.1,4.2])lamina(f.x,f.y,q*9+k,1.9,f.r*(.6+.4*q),.5,1,f.c||'#2ff3ff',s,.5);break;
 case'fant':{const p=G.p,o=p.f;p.f=f.f;const w=sprHeroi(p);p.f=o;g.globalCompositeOperation='lighter';poeS(w,f.x,f.y+.24,{a:0});g.globalAlpha=.5*s;g.drawImage(branco(w,f.c?'#9d6bff':corH()),X+(BX-50)*w.s,Y+.24*C+(BY-90)*w.s);break}
 case'fantI':poeS(sprInim(f.e),f.x??f.e.x,f.e.y+.28,{a:.5*s,cor:'#9ae8ff',ca:.8});break;
 case'metade':{const w=sprInim({...f.e,esc:f.s,cs:0});for(const k of[-1,1]){g.save();const d=q*1.5;g.translate((f.x+f.vx*d*1.3-Math.sin(f.ang)*k*d*.7)*C,(f.y+.28+f.vy*d+Math.cos(f.ang)*k*d*.5-Math.sin(q*3)*.5)*C);g.rotate(k*q*1.3);g.globalAlpha=clamp(1.7*s,0,1);const m=.45*f.s*C;g.beginPath();g.save();g.translate(0,-m);g.rotate(f.ang);g.rect(-C*4,k>0?0:-C*4,C*8,C*4);g.restore();g.clip();g.drawImage(w.c,(BX-50)*w.s,(BY-90)*w.s);if(q<.45){g.globalAlpha=(1-q/.45)*.9;g.drawImage(branco(w),(BX-50)*w.s,(BY-90)*w.s)}g.restore()}break}
 case'portal':{const r=f.r*C*Math.min(1,q*3)*(q>.8?(1-q)*5:1);g.translate(X,Y+C*.1);g.scale(1,.55);g.globalCompositeOperation='lighter';glow(0,0,r*2,th()[5],.7);g.strokeStyle=th()[5];for(let i=0;i<3;i++){g.lineWidth=C*.05;g.globalAlpha=.9;g.beginPath();g.arc(0,0,r*(1-i*.24),tR*(3+i)+i,tR*(3+i)+i+4.4);g.stroke()}g.scale(1,1.8);g.globalAlpha=.35*s;g.fillStyle=lg(0,-C*2.4,0,0,th()[5]+'00',th()[5]);g.fillRect(-r*.8,-C*2.4,r*1.6,C*2.4);luz(f.x,f.y,2.5,th()[5],.8);break}
 case'poeira':g.globalAlpha=.3*s;for(const k of[-1,1])el(X+k*C*.1*q+k*3,Y+C*.22-q*C*.1,C*(.05+.09*q),C*(.04+.05*q),'#e8dcff');break;
 case'lascas':for(let i=0;i<6;i++){const a=i*1.05+f.x,d=(q*1.5)*C;g.save();g.translate(X+Math.cos(a)*d,Y+Math.sin(a)*d*.6-Math.sin(q*3.1)*C*.6);g.rotate(q*8+i);g.globalAlpha=clamp(s*2,0,1);rr(-C*.16,-C*.05,C*.32,C*.1,2,i%2?'#c67d45':'#eab276');g.restore()}break;
 case'eco':{const p=G.p,x=X+(p.x*C-X)*q,y=Y+(p.y*C-Y)*q-Math.sin(q*3.1)*C;g.globalCompositeOperation='lighter';glow(x,y,C*.8,ECO[f.e][1],1);break}
 case'puxa':{const e=f.src;g.globalCompositeOperation='lighter';g.strokeStyle='#ff5fd8';for(let i=0;i<3;i++){const z=((i/3-tR*1.6)%1+1)%1;g.globalAlpha=(1-z)*.6;g.lineWidth=C*.05;g.beginPath();g.arc(e.x*C,e.y*C,f.r*C*z,0,7);g.stroke()}break}
 case'txt':{const z=q<.14?.5+q/.14*.75:q<.24?1.25-(q-.14)*2.5:1;g.translate(X+f.u*C*q,Y-C*(.2+1.0*(1-Math.pow(1-q,2.4))));g.scale(z,z);g.globalAlpha=q>.65?(1-q)/.35:1;rotulo(typeof f.txt==='number'?Nu(f.txt):f.txt,f.c,.36*f.z);break}
 default:fxPoder(f,q,s,X,Y)}
 g.restore()}
function desBits(dt){g.save();g.globalCompositeOperation='lighter';for(const b of bits){b.l-=dt*b.d;b.x+=b.u*dt;b.y+=b.v*dt;b.z+=b.w*dt;b.w-=(b.leve?-.6:11)*dt;if(b.z<0){b.z=0;b.w*=-.4;b.u*=.6;b.v*=.6}b.u*=.985;b.v*=.985;if(b.l<=0)continue;const x=b.x*C,y=(b.y-b.z)*C,r=b.s*C*(.4+b.l*.6);g.globalAlpha=Math.min(1,b.l*1.6);if(b.q===0){const v=Math.hypot(b.u,b.v);if(v>2){const L=Math.min(.35,v*.03)*C,a=Math.atan2(b.v,b.u);poly([[x+Math.cos(a)*r,y+Math.sin(a)*r],[x-Math.sin(a)*r*.6,y+Math.cos(a)*r*.6],[x-Math.cos(a)*L,y-Math.sin(a)*L],[x+Math.sin(a)*r*.6,y-Math.cos(a)*r*.6]],b.c)}else el(x,y,r,r,b.c)}else if(b.q===1)poly([[x,y-r*1.4],[x+r,y],[x,y+r*1.4],[x-r,y]],b.c);else el(x,y,r,r,b.c)}bits=bits.filter(b=>b.l>0);g.restore()}
function desBala(b){const X=b.x*C,Y=(b.y-.1)*C,a=Math.atan2(b.vy,b.vx),r=b.r*C;g.save();if(b.lua){lamina(b.x-Math.cos(a)*.9,b.y-Math.sin(a)*.9,a,2.1,1.5,.42,1,b.c,Math.min(1,b.vida*4),.75);luz(b.x,b.y,3,b.c,.8);g.restore();return}
 g.globalAlpha=.35;if(!b.heroi)el(X,Y+C*.32,r,r*.45,'#05011a');g.globalAlpha=1;g.translate(X,Y);g.rotate(a);const v=Math.hypot(b.vx,b.vy);g.globalCompositeOperation='lighter';
 if(b.cometa){for(let i=5;i>=0;i--)glow(-i*r*.42,rnd(-.08,.08)*C,r*(1.5-i*.16),i%2?'#ff5a1c':'#ffb01f',.7);g.globalCompositeOperation='source-over';el(0,0,r*.62,r*.62,rg(0,0,r*.62,'#fff8d0','#ffb01f','#c4203c'))}
 else if(BP[b.des])BP[b.des](b,r);
 else if(b.lanca){poly([[-r*5,0],[0,-r*.4],[r*2.4,0],[0,r*.4]],'#ff2e55');poly([[-r*3,0],[0,-r*.16],[r*2,0],[0,r*.16]],'#fff')}
 else{const c=b.fogo?'#ff8a2a':b.c,L=Math.min(C*1.1,v*C*.07);g.globalAlpha=.55;poly([[-L,0],[0,-r*.85],[r*.6,0],[0,r*.85]],c);g.globalAlpha=1;glow(0,0,r*3,c,.85);g.globalCompositeOperation='source-over';if(b.heroi)el(0,0,r,r*.8,'#fff3c4');else{el(0,0,r*1.12,r*1.12,'#1a0420');el(0,0,r*.95,r*.95,c);el(-r*.1,-r*.15,r*.5,r*.5,'#fff')}if(b.cor==='ouro'&&!b.heroi&&dist(b,G.p)<1.7){g.globalCompositeOperation='lighter';g.strokeStyle='#ffe27a';g.lineWidth=C*.03;g.beginPath();g.arc(0,0,r*1.9,0,7);g.stroke()}}
 g.restore();luz(b.x,b.y,b.cometa?3.4:1.3+b.r,b.c,.65)}
/* ================= CHÃO VIVO E OBJETOS ================= */
function chaoVivo(x0,y0,x1,y1){const t=tR;for(let y=Math.max(0,y0);y<=Math.min(H-1,y1);y++)for(let x=Math.max(0,x0);x<=Math.min(W-1,x1);x++){const m=G.map[y][x],X=x*C,Y=y*C;if(m==='.'||m==='#')continue;
 if('LRUD'.includes(m)){const d='RD'.includes(m)?1:-1,h='LR'.includes(m),o=((t*(h?2.1:2.3)*d)%1+1)%1;g.save();g.beginPath();g.rect(X,Y,C+1,C+1);g.clip();g.globalAlpha=.6;for(let k=-1;k<2;k++){const u=(k+o)*C;if(h)poly([[X+u+C*(d>0?.35:.65),Y+C*.25],[X+u+C*(d>0?.65:.35),Y+C*.5],[X+u+C*(d>0?.35:.65),Y+C*.75],[X+u+C*(d>0?.48:.52),Y+C*.5]],'#ffc23a');else{g.strokeStyle='#9fe8ff';g.lineWidth=C*.05;for(const q of[.25,.6]){g.beginPath();g.moveTo(X,Y+u+C*q);g.quadraticCurveTo(X+C*.5,Y+u+C*(q+.18*d),X+C,Y+u+C*q);g.stroke()}}}g.restore()}
 if(m==='~'){const n=Math.sin(t*2+x*1.3+y)*.04;rr(X+C*.02,Y+C*.02,C*.98,C*.98,C*.16,lg(X,Y,X+C,Y+C,'#ffc83a','#ff5a1c','#c4203c'));for(let k=0;k<4;k++)el(X+C*(.18+hsh(x,y,k)*.64+Math.sin(t*.9+k*2+x)*.05),Y+C*(.2+hsh(x,y,k+5)*.6),C*(.09+.06*hsh(x,y,k+9)),C*(.05+n),'#4a0a14');const b=(t*.8+hsh(x,y))%1;g.globalAlpha=1-b;el(X+C*(.25+hsh(x,y,4)*.5),Y+C*.55,C*.1*b,C*.09*b,'#fff2b0');g.globalAlpha=1;luz(x+.5,y+.5,1.7,'#ff6a1c',.75);if(mexe()&&Math.random()<.01)bits.push({x:x+Math.random(),y:y+.5,z:.1,u:0,v:0,w:2.5,l:1,d:1,c:'#ffb01f',s:.05,q:0,r:0,leve:1})}
 if(m==='^'){const c=G.t%3.2,s=c>2.2?1:c>1.7?.25+.1*Math.sin(t*50):0;if(s)for(const[a,b]of[[.3,.3],[.7,.3],[.5,.5],[.3,.7],[.7,.7]])poly([[X+C*(a-.07),Y+C*b],[X+C*a,Y+C*(b-.42*s)],[X+C*(a+.07),Y+C*b]],lg(0,Y+C*(b-.42),0,Y+C*b,'#fff','#8a86b0'));if(c>1.700&&c<2.2){g.globalAlpha=.35;rr(X+C*.12,Y+C*.12,C*.76,C*.76,C*.1,'#ff2e55');g.globalAlpha=1}}
 if(m==='g'){rr(X,Y+C*.42,C+1,C*.18,0,'#12182a');const f=fechado(),p=!f&&G.foes.length&&G.t%6>2.7;for(const k of[.2,.5,.8])el(X+C*k,Y+C*.51,C*.045,C*.045,p&&(t*8|0)%2?'#fff':th()[5]);if(f){g.save();g.globalCompositeOperation='lighter';for(let i=0;i<4;i++){g.globalAlpha=.8;rr(X,Y+C*(.5-i*.26)+Math.sin(t*14+i)*2,C+1,C*.07,2,th()[5]);rr(X,Y+C*(.52-i*.26)+Math.sin(t*14+i)*2,C+1,C*.02,1,'#fff')}g.restore();luz(x+.5,y,1.8,th()[5],.6)}}
 if(m==='p'){g.save();g.translate(X+C/2,Y+C/2);g.scale(1,.7);g.globalCompositeOperation='lighter';glow(0,0,C*.9,'#c07bff',.8);for(let i=0;i<4;i++){g.strokeStyle=['#fff','#c07bff','#7a3aff','#ff8aff'][i];g.lineWidth=C*.05;g.beginPath();g.arc(0,0,C*(.12+i*.1),t*(4-i)+i,t*(4-i)+i+3.6);g.stroke()}g.restore();luz(x+.5,y+.5,2,'#c07bff',.8)}
 if('hqk'.includes(m)){const cX=X+C/2,cY=Y+C*.5+Math.sin(t*3+x)*C*.05;g.globalAlpha=.4;el(cX,Y+C*.78,C*.22,C*.09,'#05011a');g.globalAlpha=1;const c={h:'#ff8ae0',q:'#ffd07a',k:'#ff8a1f'}[m];glow(cX,cY,C*.7,c,.7);if(m==='h'){for(let i=0;i<6;i++){const a=i*1.047+t*.4;el(cX+Math.cos(a)*C*.14,cY+Math.sin(a)*C*.13,C*.09,C*.08,i%2?'#ff8ae0':'#ffc6f0')}el(cX,cY,C*.075,C*.075,'#fff27a')}if(m==='k'){poly([[cX,cY-C*.28],[cX+C*.15,cY-C*.03],[cX,cY+C*.24],[cX-C*.15,cY-C*.03]],lg(cX-C*.15,cY-C*.2,cX+C*.15,cY+C*.2,'#fff2b0','#ff8a1f','#c4203c'));poly([[cX,cY-C*.28],[cX,cY+C*.24],[cX-C*.15,cY-C*.03]],'#ffffff44')}if(m==='q'){for(const k of[-1,1]){rr(cX-C*.17,cY+k*C*.25-C*.03,C*.34,C*.06,2,'#b3762f');poly([[cX-C*.13,cY+k*C*.22],[cX+C*.13,cY+k*C*.22],[cX,cY]],k>0?'#ffd07a':'#e8f6ff')}}luz(x+.5,y+.5,1.4,c,.7)}}
 for(const z of G.poças){g.save();g.globalAlpha=Math.min(1,z.t)*.42;for(let i=0;i<7;i++){const a=i*.9+t*.5;glow((z.x+Math.cos(a)*z.r*.5)*C,(z.y+Math.sin(a)*z.r*.4)*C,z.r*C*.62,z.c,.5)}g.globalAlpha=.7;g.strokeStyle=z.c;g.lineWidth=C*.03;g.setLineDash([C*.2,C*.12]);g.lineDashOffset=-t*C*.5;g.beginPath();g.arc(z.x*C,z.y*C,z.r*C,0,7);g.stroke();g.restore()}}
const NOMEP={chefe:'VILÃO',secreta:'SECRETA'};
function desPortas(){for(const d of G.portas||[]){const X=d.x*C,c=FAM[d.t]?.c||(d.t==='chefe'?'#ff4a5a':'#ffcf5a'),w=C*.82,p=dist(G.p,{x:d.x,y:1.3}),q=clamp(1.5-p*.25,0,1);g.save();
  const arco=(k,cor)=>{g.beginPath();g.moveTo(X-w*k,C*1.02);g.lineTo(X-w*k,-C*.35);g.arc(X,-C*.35,w*k,Math.PI,0);g.lineTo(X+w*k,C*1.02);g.closePath();g.fillStyle=cor;g.fill()};arco(1.18,lg(0,-C*1.3,0,C,'#ffe9b0','#8a5a2a'));arco(1.04,'#1a0515');arco(.94,lg(0,-C*1.2,0,C,mistura(c,'#ffffff',.35),c,mistura(c,'#0a0318',.55)));
  g.globalCompositeOperation='lighter';for(let i=0;i<4;i++){const z=((tR*.5+i/4)%1);g.globalAlpha=(1-z)*.5;g.strokeStyle='#fff';g.lineWidth=C*.03;g.beginPath();g.arc(X,C*.1,w*z*.9,0,7);g.stroke()}glow(X,C*.2,C*2,c,.6);g.globalCompositeOperation='source-over';g.globalAlpha=1;pathIcon(ICON[d.t]?d.t:'chefe',X,-C*.1,C*.75,'#fff');
  g.fillStyle=lg(0,C,0,C*3,c+'88',c+'00');poly([[X-w,C],[X+w,C],[X+w*1.7,C*3],[X-w*1.7,C*3]],g.fillStyle);g.translate(X,C*(1.55+Math.sin(tR*3)*.03));rotulo((FAM[d.t]?.n||NOMEP[d.t]||d.t).toUpperCase(),'#fff',.27+.05*q);g.restore();luz(d.x,1,3.4,c,.9)}}
/* ================= QUADRO ================= */
function desenha(dt){
 tR+=dt;if(!G||!G.p)return;assaUmPouco(G.scr?9:G.foes.some(e=>!(e.nasce>0))?1.5:5);const p=G.p,B=G.foes.find(e=>boss(e)&&e.hp>0);
 if(G.scr==='menu'||G.scr==='hub'){cam.X=cam.x;cam.Y=cam.y;cam.z=1;if(aquecido<8)aquece();cortina=0;desMenu(dt);if(typeof post==='function')post(dt);return}
 let X=p.x+Math.cos(p.ang)*.7+p.vx*.05,Y=p.y-.3+Math.sin(p.ang)*.5+p.vy*.04;if(B){X=X*.72+B.x*.28;Y=Y*.76+B.y*.24}if(G.portas){Y-=.6}
 const vw=VW/C/2,vh=VH/C/2,lim=(v,a,b)=>a>b?(a+b)/2:clamp(v,a,b);X=lim(X,vw-1.5,W+1.5-vw);const pe=IN.toque&&VH>VW?VH/C*.27:0;/* em pé, os botões ficam embaixo: a sala sobe */Y=lim(Y+pe/2,vh-2.75,H+.9+pe-vh);const k=1-Math.exp(-6*dt);cam.x+=(X-cam.x)*k;cam.y+=(Y-cam.y)*k;zoom=Math.max(0,zoom-dt*2.4);cam.z=1+.045*(still?0:zoom*op.tremor);trauma=Math.max(0,trauma-dt*2.1);aber=Math.max(0,aber-dt*2.6);clarao=Math.max(0,clarao-dt*2);
 const tr=trauma*trauma*(still?0:1);cam.X=cam.x+Math.sin(tR*61)*tr*.32;cam.Y=cam.y+Math.cos(tR*53)*tr*.32;const Z=C*cam.z,ox=VW/2-cam.X*Z,oy=VH/2-cam.Y*Z;
 g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.fillStyle='#05011a';g.fillRect(0,0,VW,VH);g.setTransform(cam.z,0,0,cam.z,ox,oy);if(fundo)g.drawImage(fundo,-MX*C,-MY*C);
 const x0=Math.floor(cam.x-vw-1),x1=Math.ceil(cam.x+vw+1),y0=Math.floor(cam.y-vh-1),y1=Math.ceil(cam.y+vh+1);
 for(const[x,y]of tochas){const f=mexe()?Math.sin(tR*11+x*7)*.12:0;flame(x*C,(y+.02)*C,C*.36,tR*1000+x*200,'trovejante');luz(x,y+.3,3.6+f*2,'#ffa04a',.8);glow(x*C,y*C,C*1.5,'#ff8a2a',.35+f)}
 desPortas();chaoVivo(x0,y0,x1,y1);chaoObj();zonasChao();for(const h of G.golpes)desGolpe(h);
 /* ordenação por profundidade */
 const L=[];for(let y=Math.max(1,y0);y<=Math.min(H-2,y1);y++)for(let x=Math.max(1,x0);x<=Math.min(W-2,x1);x++){const m=G.map[y][x];if('#%cVZzT'.includes(m))L.push([y+.72,()=>{poeS(sprCoisa(m,x,y),x+.5,y+.9);if(m==='#')luz(x+.5,y+.1,1.6,th()[5],.4);if(m==='%'){glow((x+.5)*C,(y+.4)*C,C*.7,'#ffd21f',.4+.25*Math.sin(tR*5))}if(m==='Z')luz(x+.5,y,2,'#ffe27a',.6);if(m==='V'||m==='T')luz(x+.5,y+.4,1.5,m==='T'?'#ffcf5a':'#d8ff3a',.6)}])}
 for(const b of G.objs)L.push([b.y,()=>{sombra(b.x,b.y,.3);poeS(sprCoisa('b',0,0),b.x,b.y+.28,{rot:b.fogo?Math.sin(tR*40)*.3+tR*12*Math.sign(b.vx||1):0});luz(b.x,b.y,1.3,'#ffb01f',.5)}]);
 for(const e of G.foes)L.push([e.y+(e.ar>0?.6:0),()=>desInim(e)]);for(const a of G.allies)L.push([a.y,()=>desAliado(a)]);L.push([p.y,desHeroi]);
 for(const i of G.itens)L.push([i.y,()=>{if(i.k==='eq'){desItemChao(i);return}const x=i.x*C,y=(i.y-i.z-.08+Math.sin(tR*6+i.x)*.03)*C;g.globalAlpha=.4;el(i.x*C,i.y*C+C*.1,C*.1,C*.04,'#05011a');g.globalAlpha=1;if(i.k==='ouro'){const w=Math.abs(Math.cos(tR*7+i.x*3));el(x,y,C*.095*(.25+.75*w),C*.095,'#8a5a10');el(x,y,C*.075*(.2+.8*w),C*.075,'#ffd84a')}else{const c=i.c||{vida:'#2fe08a',furia:'#ff4a3a',calor:'#ffb01f'}[i.k];glow(x,y,C*.55,c,.9);if(!i.c)flame(x,y+C*.05,C*.24,tR*1000,'trovejante');el(x,y,C*(i.c?.2:.15),C*(i.c?.2:.15),rg(x,y,C*.15,'#fff',c,mistura(c,'#0a0318',.5)));pathIcon(i.ic||{vida:'aliado',furia:'sangue',calor:'raio'}[i.k],x,y,C*(i.c?.24:.18),i.c?'#1a0a2e':'#fff');luz(i.x,i.y,1.4,c,.7)}}]);
 coisasObj(L);coisasNpc(L);L.sort((a,b)=>a[0]-b[0]);for(const[,f]of L)f();
 for(const b of G.balas)desBala(b);
 const cima=fx.filter(f=>f.k==='txt');for(const f of fx)if(f.k!=='txt')desFx(f);zonasCima();desBits(dt);
 aplicaLuz();g.setTransform(cam.z,0,0,cam.z,ox,oy);desAr();g.setTransform(cam.z,0,0,cam.z,ox,oy);for(const f of cima)desFx(f);setasObj();cimaNpc();
 if(G.vento&&G.vento.t>0){const[a,b]=G.vento.d;g.strokeStyle='#ffffff';for(let i=0;i<26;i++){const q=(tR*1.4+i*.137)%1,u=i*.618%1,x=(a?(a>0?q:1-q)*W:u*W)*C,y=(b?(b>0?q:1-q)*H:u*H)*C;g.globalAlpha=.4*Math.sin(q*3.14);g.lineWidth=C*.03;g.beginPath();g.moveTo(x,y);g.lineTo(x-a*C*1.8,y-b*C*1.8);g.stroke()}g.globalAlpha=1}
 desClima(dt);g.setTransform(1,0,0,1,0,0);
 if(clarao>0&&op.flash){g.globalAlpha=Math.min(.5,clarao)*op.flash;g.fillStyle='#fff';g.fillRect(0,0,VW,VH);g.globalAlpha=1}
 if(G.pausaMundo>0){g.globalAlpha=.16;g.globalCompositeOperation='screen';g.fillStyle='#7a4aff';g.fillRect(0,0,VW,VH);g.globalAlpha=1;g.globalCompositeOperation='source-over'}
 if(lento.t>0&&lento.f<.5){const h=VH*.045*Math.min(1,lento.t*5);g.fillStyle='#05011a';g.fillRect(0,0,VW,h);g.fillRect(0,VH-h,VW,h)}
 if(G.hp<=G.max*.28&&p.est!=='morto'){const a=(.3+.15*Math.sin(tR*6)),q=g.createRadialGradient(VW/2,VH/2,VH*.4,VW/2,VH/2,VW*.62);q.addColorStop(0,'#ff003300');q.addColorStop(1,'#ff0033');g.globalAlpha=a;g.fillStyle=q;g.fillRect(0,0,VW,VH);g.globalAlpha=1}
 if(cortina>0){const q=clamp(cortina*1.4,0,1);g.fillStyle='#05011a';g.beginPath();g.rect(0,0,VW,VH);if(q<1){const[x,y]=paraTela(p.x,p.y-.2),r=Math.max(1,VW*.75*(1-q));g.moveTo(x+r,y);g.arc(x,y,r,0,TAU,true)}g.fill();cortina-=dt*2.6}
 if(aquecido<8)aquece();
 const df=dt*(lento.t>0?Math.max(.45,lento.f):1);for(const f of fx)f.t+=df;fx=fx.filter(f=>f.t<f.d);
 if(typeof post==='function')post(dt)}
const paraTela=(x,y)=>[VW/2+(x-cam.X)*C*cam.z,VH/2+(y-cam.Y)*C*cam.z];
const mundoDoMouse=()=>{const r=cv.getBoundingClientRect(),x=cam.x+((IN.mx-r.left)/r.width*VW-VW/2)/C,y=cam.y+((IN.my-r.top)/r.height*VH-VH/2)/C;return Math.atan2(y-G.p.y+.15,x-G.p.x)};
/* ================= PÓS-PROCESSAMENTO (WebGL2; sem ele, o jogo mostra a cena direta) ================= */
const gfx={on:false,gl:null,n:0,s:0,trava:false};
const FS_POST=`#version 300 es
precision highp float;in vec2 v;out vec4 o;uniform sampler2D T;uniform float t,ab,px,as;uniform vec4 O[6];uniform vec3 cor;uniform vec3 H;uniform float calor;
float lm(vec2 p){return dot(textureLod(T,p,1.2).rgb,vec3(.3,.59,.11));}
vec3 lod(vec2 u,float l){vec2 e=exp2(l)/vec2(px*as,px)*.5;return(textureLod(T,u+e,l).rgb+textureLod(T,u+vec2(-e.x,e.y),l).rgb+textureLod(T,u+vec2(e.x,-e.y),l).rgb+textureLod(T,u-e,l).rgb)*.25;}
void main(){vec2 u=v,A=vec2(as,1.);float luz=0.;
 for(int i=0;i<6;i++){vec2 d=(v-O[i].xy)*A;float l=length(d),w=l-O[i].z,k=O[i].w*exp(-w*w*900.);u-=d/max(l,.001)/A*k*sign(w)*.6;luz+=abs(k)*4.;}
 vec2 h=(v-H.xy)*A;float q=exp(-dot(h*vec2(1.6,1.),h*vec2(1.6,1.))*150.)*H.z;u.x+=(sin(v.y*170.-t*9.)*.0011)*(q+calor*.55*smoothstep(.9,.1,v.y));
 vec2 c=v-.5;float a=ab*.0032;
 vec3 s=vec3(texture(T,u+c*a).r,texture(T,u).g,texture(T,u-c*a).b);
 vec3 vz=(texture(T,u+vec2(0.,1.2/px)).rgb+texture(T,u-vec2(0.,1.2/px)).rgb+texture(T,u+vec2(1.2/px/as,0.)).rgb+texture(T,u-vec2(1.2/px/as,0.)).rgb)*.25;s+=(s-vz)*.5;
 vec2 lv=(H.xy-u)*A;float ld=length(lv);vec2 e1=vec2(1.8/px/as,1.8/px),gr=vec2(lm(u+vec2(e1.x,0.))-lm(u-vec2(e1.x,0.)),lm(u+vec2(0.,e1.y))-lm(u-vec2(0.,e1.y)));float rel=-dot(gr,lv/max(ld,.02))*H.z*exp(-ld*2.4)*smoothstep(.03,.14,ld);s*=1.+clamp(rel*2.2,-.38,.6);s+=vec3(1.,.66,.34)*max(rel,0.)*.22;
 vec3 b=max(lod(u,2.)-.8,0.)*.5+max(lod(u,3.)-.74,0.)*.5+max(lod(u,4.)-.68,0.)*.4;
 s+=b*mix(vec3(1.),cor*1.5,.3)*.55+luz*cor*.16;s=max(s,0.);s=min(s,.82)+.18*(1.-exp(-max(s-.82,0.)/.18));
 float y=dot(s,vec3(.3,.59,.11));s=mix(vec3(y),s,1.12);s=clamp(s,0.,1.);s=mix(s,s*s*(3.-2.*s),.42);s+=(cor-.5)*.045*(1.-y);
 s*=1.-smoothstep(.4,.95,length(c*vec2(1.05,1.1)))*.45;
 s+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233))+t)*43758.5)-.5)*.018;o=vec4(s,1.);}`;
function gfxInit(){const c=$('gl'),x=c.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'high-performance',preserveDrawingBuffer:true});if(!x)return false;
 const sh=(k,s)=>{const o=x.createShader(k);x.shaderSource(o,s);x.compileShader(o);if(!x.getShaderParameter(o,x.COMPILE_STATUS))throw Error(x.getShaderInfoLog(o));return o};
 const p=x.createProgram();x.attachShader(p,sh(x.VERTEX_SHADER,'#version 300 es\nout vec2 v;void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=p;gl_Position=vec4(p*2.-1.,0,1);}'));x.attachShader(p,sh(x.FRAGMENT_SHADER,FS_POST));x.linkProgram(p);if(!x.getProgramParameter(p,x.LINK_STATUS))throw Error(x.getProgramInfoLog(p));x.useProgram(p);
 x.bindTexture(x.TEXTURE_2D,x.createTexture());x.texParameteri(x.TEXTURE_2D,x.TEXTURE_MIN_FILTER,x.LINEAR_MIPMAP_LINEAR);for(const k of[x.TEXTURE_WRAP_S,x.TEXTURE_WRAP_T])x.texParameteri(x.TEXTURE_2D,k,x.CLAMP_TO_EDGE);x.pixelStorei(x.UNPACK_FLIP_Y_WEBGL,true);
 gfx.u={};for(const k of['t','ab','px','as','O','cor','H','calor'])gfx.u[k]=x.getUniformLocation(p,k);gfx.gl=x;c.addEventListener('webglcontextlost',e=>{e.preventDefault();gfx.gl=null;gfxSet(false)});return true}
function gfxSet(v){try{gfx.on=!!v&&!!(gfx.gl||gfxInit())}catch(e){console.warn('Efeitos avançados indisponíveis:',e.message);gfx.on=false}gfx.n=gfx.s=0;$('gl').hidden=!gfx.on}
function post(){if(!gfx.on)return;const x=gfx.gl,c=x.canvas,U=gfx.u;if(c.width!==VW||c.height!==VH){c.width=VW;c.height=VH}x.viewport(0,0,VW,VH);x.texImage2D(x.TEXTURE_2D,0,x.RGBA,x.RGBA,x.UNSIGNED_BYTE,cv);x.generateMipmap(x.TEXTURE_2D);
 const w=new Float32Array(24);if(!still)fx.filter(f=>f.k==='onda'&&f.r>1.6).slice(-6).forEach((f,i)=>{const q=f.t/f.d,[X,Y]=paraTela(f.x,f.y);w.set([X/VW,1-Y/VH,f.r*C*(1-Math.pow(1-q,3))/VH,.02*Math.min(1.7,f.r*.42)*(1-q)*op.tremor],i*4)});
 const[X,Y]=paraTela(G.p.x,G.p.y-.5),cc=th()[5],r=k=>parseInt(cc.slice(k,k+2),16)/255;x.uniform4fv(U.O,w);x.uniform1f(U.t,still?0:tR%600);x.uniform1f(U.ab,still?0:aber*op.tremor+trauma*.3*op.tremor);x.uniform1f(U.px,VH);x.uniform1f(U.as,VW/VH);x.uniform1f(U.calor,still?0:[0,0,.2,1,.5,.7,0,0][realm()]);x.uniform3f(U.cor,r(1),r(3),r(5));x.uniform3f(U.H,X/VW,1-Y/VH,!still&&G.hp>0&&G.scr!=='menu'&&G.scr!=='hub'?1:0);x.drawArrays(x.TRIANGLES,0,3)}
