/* Groundless King: a aparência dos golpes de perto. O arco da arma é uma textura calculada ponto a ponto, grossa, com fio claro por fora e
   borda rasgada por dentro: nasce da lâmina, varre, fica no ar e se desfaz. Carrega depois de poderes-materia.js e troca os rastros anteriores. */
const suv=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
/* arco aberto de S radianos. p vai de 0 (começo do corte) a 1 (fim); a ponta corre na frente e a cauda vem atrás */
const arcoM=S=>({so:1,n:12,w:384,h:384,fim:1,f(u,v,t,o){const r=Math.hypot(u,v);if(r<.3||r>.99)return;const p=(Math.atan2(v,u)+S/2)/S;if(p<-.02||p>1.02)return;
 const h=1.02*(1-Math.pow(1-clamp(.22+t*2.1,0,1),2.4)),f=1.02*Math.pow(clamp((t-.3)/.7,0,1),1.5)*.94-.02,k=(p-f)/(h-f);if(k<=0||k>=1)return;
 const vel=suv(.3,1,t),w=.64*(1-.6*vel)*Math.pow(k,.6)*Math.min(1,Math.pow((1-k)/.1,.55)),L=S*2.2,n=fbL(p*L-t*.5+20,r*9+3,64,4),m=fbL(p*L*1.7+40,r*26+9,64,3),x=(.965-r)/Math.max(.01,w);if(x<0)return;
 const borda=.5+.95*(n-.28)*(.55+.45*k),e=borda-x;if(e<=0)return;if(m<vel*.62-.06*k)return;
 const fio=Math.exp(-Math.pow((.965-r)/(.022+.016*(1-vel)),2));o[0]=clamp(.6-.5*x+(m-.5)*.55+.16*k*k-.16*vel+fio*.5,.12,1);o[1]=clamp(e*7,0,1)*Math.min(1,.35+.65*Math.pow(k,.7)+fio*.4)*clamp((.965-r)*190,0,1)*(1-.55*suv(.72,1,t))}});
/* volta inteira: a ponta fica no ângulo 0 e a cauda dá quase a volta; quem desenha gira a figura */
MATERIA.golpe1=arcoM(1.6);MATERIA.golpe2=arcoM(2.7);MATERIA.golpe4=arcoM(4.1);
MATERIA.golpeG={so:1,n:8,w:416,h:416,fim:1,f(u,v,t,o){const r=Math.hypot(u,v);if(r<.3||r>.99)return;const a=(TAU-Math.atan2(v,u))%TAU,k=1-a/(5.4-3.4*t);if(k<=0)return;const p=1-a/TAU,w=.6*(1-.5*t)*Math.pow(k,.68)*Math.min(1,Math.pow((1-k)/.05,.55)),n=fbL(p*12,r*9+3,12,4),m=fbL(p*20,r*26+9,20,3),x=(.965-r)/Math.max(.01,w);if(x<0)return;const e=.5+.95*(n-.28)*(.55+.45*k)-x;if(e<=0||m<t*.6-.06*k)return;
 const fio=Math.exp(-Math.pow((.965-r)/(.034-.012*t),2));o[0]=clamp(.6-.5*x+(m-.5)*.55+.16*k*k-.14*t+fio*.5,.12,1);o[1]=clamp(e*7,0,1)*Math.min(1,.3+.7*Math.pow(k,.7)+fio*.4)*clamp((.965-r)*190,0,1)*(1-.5*suv(.7,1,t))}};
/* estocada: lança de luz com a ponta fina, corpo torcido e cauda que se rasga */
MATERIA.estocada={so:1,n:12,w:512,h:176,fim:1,f(u,v,t,o){const x=(u+1)/2,h=1-Math.pow(1-clamp(.3+t*2.4,0,1),2.4),f=Math.pow(clamp((t-.22)/.78,0,1),1.4)*.92,k=(x-f)/(h-f);if(k<=0||k>=1)return;const vel=suv(.3,1,t),w=.74*(1-.55*vel)*Math.pow(k,.5)*Math.pow(Math.min(1,(1-k)/.62),.95),n=fbL(x*5-t+9,v*3.2+Math.sin(x*9-t*5)*.5+4,64,4),m=fbL(x*9-t*2+30,v*11+7,64,3),y=Math.abs(v)/Math.max(.008,w),e=.62+.8*(n-.3)-y*(.62+.4*(1-k));if(e<=0||m<vel*.6-.05)return;
 const mi=Math.exp(-Math.pow(y/.2,2));o[0]=clamp(.34+(m-.5)*.6+.2*(1-y)+mi*.5-.14*vel,.12,1);o[1]=clamp(e*5,0,1)*Math.min(1,.2+k*1.5)*(1-.5*suv(.7,1,t))}};
/* cada cor custa memória: ficam só as figuras de golpe usadas por último */
const usoG=new Map(),golpeT=(k,t,c)=>{const m=MATERIA[k],i=Math.min(m.n-1,Math.max(0,t)*m.n|0),q=corM(c),ch=k+i+q;usoG.delete(ch);usoG.set(ch,1);if(usoG.size>140){const v=usoG.keys().next().value;usoG.delete(v);delete matC[v]}return quadroM(k,i,q)};
const figA=ab=>ab<2.05?'golpe1':ab<3.35?'golpe2':'golpe4';
/* deitado no chão, visto de cima */
function arcoG(x,y,ang,ab,r,q,lado,c,a=1){if(a<=.01||r<.05)return;const R=r*C*1.035;g.save();g.translate(x*C,y*C);g.scale(1,.86);g.globalAlpha*=Math.min(1,a);if(ab>5){const e=1-Math.pow(1-clamp(q*1.35,0,1),1.8);g.rotate(ang-lado*ab/2+lado*ab*e);g.scale(1,lado);g.drawImage(golpeT('golpeG',suv(.45,1,q)*.99,c),-R,-R,R*2,R*2)}else{g.rotate(ang);g.scale(1,lado);g.drawImage(golpeT(figA(ab),q,c),-R,-R,R*2,R*2)}g.restore()}
/* em pé: o plano do corte sobe à frente do corpo; de costas ou de frente ele abre um pouco para não virar uma linha */
function arcoP(x,y,ang,r,q,sobe,c,a=1){const R=r*C*1.035,ca=Math.cos(ang),sa=Math.sin(ang),l=ca<0?-1:1,ab=.8*Math.abs(sa);g.save();g.translate(x*C,(y-.32)*C);g.transform(ca,sa*.86,-l*ab,.84,0,0);g.globalAlpha*=Math.min(1,a);/* no plano, ângulo 0 é para a frente e -90 para cima */g.rotate(sobe?-.12:-.42);if(sobe)g.scale(1,-1);g.drawImage(golpeT('golpe2',q,c),-R,-R,R*2,R*2);g.restore()}
lamina=function(x,y,ang,ab,r,q,lado,c,a=1){arcoG(x,y,ang,ab,r,clamp(q,0,.999),lado,c,Math.min(1,a*1.35))};
/* faíscas que escapam pela ponta do corte, na direção em que ela corre */
function soltaF(X,Y,a,r,lado,c,n){if(!mexe())return;const ta=a+lado*1.5708;for(let i=0;i<n;i++){const v=rnd(2,6.5),b=ta+rnd(-.35,.35);bits.push({x:X+Math.cos(a)*r*rnd(.8,1),y:Y+Math.sin(a)*r*.86*rnd(.8,1),z:rnd(.2,.5),u:Math.cos(b)*v,v:Math.sin(b)*v*.8,w:rnd(.5,2.4),l:1,d:rnd(2.4,4.2),c:pick(['#ffffff',c,c]),s:rnd(.025,.06),q:i%3,r:b})}}
const PESADA={sledge:1,montante:1,machado:1};
desRastro=function(f,q){const p=f.src;/* segue o corpo enquanto a lâmina corre; depois fica no ar, onde o corte passou */if(q<.34||f.gx===undefined){f.gx=p.x;f.gy=p.y-.15-(p.pulo||0)*.6}
 const X=f.gx,Y=f.gy,c=corH(),m=f.mv,novo=f.uq===undefined?0:f.uq,al=1,A=f.ang;f.uq=q;const passou=k=>novo<k&&q>=k||k===0&&f.uq===q&&!f.fa0&&(f.fa0=1);
 if(f.p){const L=f.r*C*1.12,w=C*(f.f?.78:.6);g.save();g.translate(X*C,(Y-.12)*C);g.rotate(A);g.drawImage(golpeT('estocada',q,c),C*.18,-w,L,w*2);g.restore();const s=clamp((q-.1)/.45,0,1);if(s>0&&s<1){g.save();g.translate((X+Math.cos(A)*f.r*.96)*C,(Y-.12+Math.sin(A)*f.r*.96)*C);g.rotate(A);g.globalAlpha=1-s;g.strokeStyle='#ffffff';g.lineWidth=C*.05*(1-s);g.beginPath();g.ellipse(0,0,C*.1*(1+s),C*(.12+.42*s),0,0,7);g.stroke();g.restore()}if(!f.fa){f.fa=1;for(let i=0;i<6;i++)soltaF(X,Y,A+rnd(-.12,.12),f.r,i%2?1:-1,c,1)}}
 else if(m==='alto'||m==='salto'||m==='sobe'){const s=m==='sobe';arcoP(X,Y,A,f.r*.98,q,s,c,al);if(f.f&&Math.abs(Math.sin(A))<.6)arcoP(X,Y,A,f.r*.7,clamp(q-.1,0,1),s,c,q>.1?.6:0)}
 else if(m==='cruz'){for(const k of[-1,1])arcoG(X,Y,A+k*.2,2.4,f.r,clamp(q-(k>0?.07:0),0,1),k,c,al)}
 else if(m==='giro'){/* uma volta ou duas, sem apagar entre elas: a cauda só se desfaz no fim */const e=f.n>1?clamp(q*1.4,0,1):1-Math.pow(1-clamp(q*1.35,0,1),1.8),R=f.r*C*1.035,vira=(raio,k,al)=>{if(k<=0)return;g.save();g.translate(X*C,Y*C);g.scale(1,.86);g.globalAlpha*=al;g.rotate(A-3.14+6.283*f.n*k);g.drawImage(golpeT('golpeG',suv(f.n>1?.66:.45,1,q)*.99,c),-raio,-raio,raio*2,raio*2);g.restore()};vira(R,e,1);vira(R*.7,e-.12,.55)}
 else{arcoG(X,Y,A,f.a,f.r,q,f.lado,c,al);if(f.f)arcoG(X,Y,A,f.a,f.r*.72,clamp(q-.08,0,1),f.lado,c,q>.08?.6:0)}
 if(!f.p&&q<.36){const pr=1-Math.pow(1-clamp(.22+q*2.1,0,1),2.4),ab=m==='giro'?6.28:Math.min(4.1,f.a);if(m!=='alto'&&m!=='salto'&&m!=='sobe'&&Math.random()<.8)soltaF(X,Y,A+f.lado*ab*(pr-.5),f.r,f.lado,c,f.f?3:2)}
 luz(X+Math.cos(A)*.8,Y+Math.sin(A)*.8,2.4,c,.6*(1-q)*(1-q))};
/* ================= POSES: o corpo inteiro bate =================
   base larga, joelho dobrado, quadril baixo, a outra mão equilibra do lado contrário */
{const pose=(k,tw,inc,y,E,D,me)=>{const a=GOLPE[k];a[2]=tw;a[3]=inc;a[4]={...(a[4]||{}),pe:[E,D],y,...(me?{me}:{})}};
 pose('corte0',-1.02,-.08,-.07,[-.17,.07,-.34],[.17,.09,.14],[.3,1.2,.4]);pose('corte1',.42,.3,-.15,[-.17,.07,-.44],[.18,.07,.42],[.48,1.02,-.3]);pose('corte2',1.12,.28,-.13,[-.17,.09,-.42],[.18,.07,.42],[.46,.98,-.36]);
 pose('volta0',1.08,.04,-.08,[-.17,.07,-.36],[.17,.09,.18],[.46,1.0,-.3]);pose('volta1',-.05,.32,-.15,[-.18,.07,.42],[.17,.07,-.44],[.4,1.1,.12]);pose('volta2',-.95,.24,-.13,[-.18,.07,.42],[.17,.09,-.42],[.34,1.18,.38]);
 pose('alto0',-.3,-.24,-.02,[-.16,.07,-.32],[.16,.16,.16]);pose('alto1',.22,.5,-.19,[-.19,.07,-.42],[.2,.07,.38]);pose('alto2',.24,.54,-.2,[-.19,.07,-.42],[.2,.07,.38]);
 pose('estoca0',-.85,-.06,-.1,[-.15,.07,-.36],[.15,.09,.12],[.24,1.22,.46]);pose('estoca1',.55,.36,-.2,[-.16,.07,-.54],[.17,.07,.48],[.42,1.1,-.42]);pose('estoca2',.3,.26,-.15,[-.16,.07,-.48],[.17,.07,.42],[.42,1.04,-.3]);
 pose('sobe0',-.9,.36,-.2,[-.18,.07,-.4],[.18,.07,.28],[.36,1.0,.38]);pose('sobe1',.28,.02,-.08,[-.16,.07,-.36],[.17,.07,.32],[.46,1.0,-.24]);pose('sobe2',.86,-.22,0,[-.14,.14,-.3],[.16,.07,.24],[.44,.92,-.3]);
 pose('giro0',1.05,.16,-.13,[-.2,.07,-.26],[.2,.07,.24]);pose('giro1',-.3,.2,-.17,[-.26,.07,-.16],[.24,.1,.26],[.5,1.1,-.2]);pose('giro2',-.8,.18,-.14,[-.2,.07,.34],[.2,.07,-.36],[.44,1.0,.2]);
 pose('cruz0',0,-.14,-.06,[-.18,.07,-.34],[.18,.09,.14]);pose('cruz1',0,.38,-.18,[-.19,.07,-.42],[.2,.07,.4]);pose('cruz2',0,.34,-.16,[-.19,.07,-.42],[.2,.07,.4]);
 for(const m of MOVS)for(const[k,a,b]of[['01',0,1],['12',1,2]]){const q=GOLPE[m+k],h=meioP(GOLPE[m+a],GOLPE[m+b]);if(m==='passa'||m==='salto'||m==='chute')continue;q[2]=h[2];q[3]=h[3];q[4]=h[4]}}
{const p0=preparaPoderes;preparaPoderes=function(){const L=p0(),c=corM(G&&CLASSES[G.cls]?corH():'#a06bff');for(const k of['golpe2','golpeG','estocada','golpe4','golpe1'])for(let i=0;i<MATERIA[k].n;i++)if(!matB[k+i])L.push(()=>{baseM(k,i);if(k!=='golpe1')quadroM(k,i,c)});return L}}
