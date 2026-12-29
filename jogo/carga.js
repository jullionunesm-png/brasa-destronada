/* Groundless King: recarga dos poderes pelo tipo deles e carga das armas de longe.
   Tipo do poder: TIPO_P. Tempo de cada tipo: REC, em segundos no nível 1; cada nível tira 4%.
   Arma de longe: segurar o ataque carrega, soltar dispara. CARGA[arma] diz quanto demora e quanto vale. */
/* ================= TIPOS DE PODER ================= */
const REC={
 ataque:{n:'Ataque',s:5,c:'#ffb070'},
 area:{n:'Área',s:9,c:'#ffd24a'},
 reforco:{n:'Reforço',s:14,c:'#ff8fb0'},
 controle:{n:'Controle',s:12,c:'#7fd4ff'},
 defesa:{n:'Defesa',s:14,c:'#9fb4d8'},
 invoca:{n:'Invocação',s:16,c:'#b8f06a'},
 regen:{n:'Regeneração',s:24,c:'#5fe0a0'},
 ult:{n:'Ultimate',s:38,c:'#e58aff'}};
const TIPO_P={};for(const[t,L]of Object.entries({
 ataque:'relampago passo cadeia talho lanca lancagelo salto leque dragao chicote rosa serra jorro azagaia b0 b1 b2 b3 b9 b10',
 area:'tempestade erupcao cometa praga orbe avalanche areia tremor canhao chuvalascas chuvaferro meteoros punho juizo b4 b15 b16 b17 b20 b21 b22 b26 b31 ceifador',
 reforco:'pacto lua laminas b27 b32 acoite',
 controle:'nevasca maldicao vinhas correntes vortice tentaculos aurora pendulo b5 b7 b8 b12 b19 b23 b24 b25 b28 b29',
 defesa:'manto muralha repulsa espelhos b6 b18 b33',
 invoca:'enxame nuvem torreta esfera serpente clone minas cogumelos corvos balista lanternas cristal solar carnivora b11 b13',
 regen:'drenar bencao rebobinar amanhecer constela b14',
 ult:'supernova fenix pausa hidra fortaleza mil vulcao cerco caleido rocha furacao zero eclipse exercito lancaceu horamorta ceupartido tita b30 b34 b35 b36 b37 b38 b39'}))for(const k of L.split(' '))TIPO_P[k]=t;
const tipoP=k=>REC[TIPO_P[k]||'area'], cdP=(k,l=1)=>tipoP(k).s*(1-.04*(l-1))*(tune.rec??1);
const segP=s=>(s>=10?Math.round(s)+'':s.toFixed(1).replace(/\.0$/,'').replace('.',','))+' s';
const tipoH=(k,l)=>`<i class="tpP" style="--tc:${tipoP(k).c}">${tipoP(k).n}, ${segP(cdP(k,l))}</i>`;
/* ================= CARGA ================= */
/* t segundos até encher; m dano sem carga e cheia (sobre a base da arma); V velocidade; vi vida do tiro; fu quantos atravessa; r espera depois do tiro */
const CARGA={
 arco:{t:.85,m:[.25,5.32],V:[13,27],vi:[.5,.85],fu:[0,3],r:.3},
 besta:{t:1.25,m:[.4,5.6],V:[16,31],vi:[.45,.7],fu:[1,7],r:.45},
 cajado:{t:1.2,m:[.25,4.1],V:[8,13],vi:[.8,1.3],fu:[0,0],r:.32},
 sling:{t:.6,m:[.22,2.4],V:[11,20],vi:[.5,.8],fu:[0,1],r:.24},
 bellows:{t:1.3,m:[.06,.36],V:[8,9],vi:[.24,.34],fu:[2,3],r:.55}};
const cargaDe=p=>{const c=CARGA[G.w];return c&&p.cg>0?clamp(p.cg/c.t,0,1):0};
const mist=(a,k)=>a[0]+(a[1]-a[0])*k;
function golpeCarga(k){const c=CARGA[G.w],L=ARMAS[G.w],b=k>=1?L[L.length-1]:L[0],q=k*k*.45+k*.55,up=G.up>1,s={...b,h:.03,d:.2,f:k>=1?1:0,m:mist(c.m,q),V:mist(c.V,k),vi:mist(c.vi,k),fu:Math.round(mist(c.fu,q)),e:2+7*q,v:-1-3*q,cg:k,rb:(b.rb||.17)*(.8+.55*k)};
 if(G.w==='bellows'&&k>=1)s.m*=2;/* só a carga cheia, pedido do usuário */
 s.n=G.w==='sling'?(k>=1&&up?3:1):up&&(G.w==='arco'||G.w==='cajado')?2:1;s.boom=G.w==='cajado'&&k>=1?1.5:up&&G.w==='besta'&&k>=1?1.5:0;
 if(G.w==='bellows'){const n=2+Math.round(8*k);s.hh=[...Array(n-1)].map((_,i)=>.08+(i+1)*.062);s.d=.16+n*.062;s.h=.08;s.vi*=up?1.35:1;s.e=1;s.v=0;s.f=0;s.n=1;s.sop=1}
 return s}
/* chamada a cada passo pelo herói. bate: pode atacar agora */
function passoCarga(dt,mira){const p=G.p,c=CARGA[G.w];p.recT=Math.max(0,(p.recT||0)-dt);if(!c||p.est==='dor'||p.est==='exec'||p.est==='contra'||G.scr){p.cg=0;return}
 if(p.est==='atq'&&p.at&&p.at.s.sop){p.at.ang+=clamp(difAng(mira,p.at.ang),-4*dt,4*dt);p.ang=p.at.ang}
 if(p.est!=='livre'||p.recT>0)return;
 if(seg.atq||(fila.atq>0&&!(p.cg>.1))){const a=p.cg||0;p.cg=Math.min(c.t,a+dt*velAtq()*(G.viva>0?1.3:1));if(!a)toca('puxa');
  if(a<c.t&&p.cg>=c.t){toca('cheia');efeito({k:'cheia',src:p,d:.3});faiscas(p.x+Math.cos(p.ang)*.6,p.y+Math.sin(p.ang)*.5-.2,8,['#fff','#ffe27a'],4)}return}
 if(p.cg>0){const k=cargaDe(p);p.cg=0;fila.atq=0;p.recT=c.r/velAtq();atacar(mira,golpeCarga(k))}}
Object.assign(SND,{puxa(){chia(.16,.16,500,1500,0,3)},cheia(){tom('triangle',1250,1280,.1,.14);tom('sine',2500,2500,.12,.05,.02)},solta(){tom('triangle',300,95,.12,.3);chia(.12,.5,2600,900)},sopro(){chia(.6,.75,260,1100,0,.7);tom('sawtooth',62,48,.5,.16)}});
/* textos */
Object.assign(WEAPONS.arco,{d:'Segure para puxar a corda e solte para atirar. Cheio, fere 8 vezes mais que um toque e atravessa 3.'});
Object.assign(WEAPONS.besta,{d:'Segure para armar. Demora mais que todas, e o virote cheio atravessa a fila inteira.'});
Object.assign(WEAPONS.cajado,{d:'Segure para juntar mana na ponta. A esfera persegue o alvo e, cheia, explode.'});
Object.assign(WEAPONS.sling,{d:'Segure para girar e solte a pedra. A carga mais rápida das armas de longe.'});
Object.assign(WEAPONS.bellows,{d:'Segure para encher o fole e solte o jato. Curto, queima todos na frente. Só aparece de Mítico para cima.'});
Object.assign(UP,{sling:'a carga cheia solta três pedras',bellows:'o jato alcança mais longe',besta:'o virote cheio explode'});
/* ================= DESENHO ================= */
/* medidor aos pés, brilho juntando na ponta da arma e a linha do tiro quando enche */
function desCarga(p){const k=cargaDe(p);if(!k)return;const cheia=k>=1,ca=Math.cos(p.ang),sa=Math.sin(p.ang),cor=G.w==='bellows'?'#ff9a3a':G.w==='cajado'?'#b98aff':'#ffe27a',X=(p.x+ca*.72)*C,Y=(p.y-.28+sa*.6)*C;
 g.save();if(cheia&&G.w!=='bellows'){const L=C*(G.w==='besta'?9:6);g.strokeStyle=lg(X,Y,X+ca*L,Y+sa*L,cor,cor+'00');g.globalAlpha=.55;g.lineWidth=C*.035;g.beginPath();g.moveTo(X,Y);g.lineTo(X+ca*L,Y+sa*L);g.stroke()}
 g.globalCompositeOperation='lighter';if(G.w==='bellows')fogoP(X,Y+C*.1,C*(.08+.12*k),C*(.25+.4*k),tR*2.2,'fogo',p.ang-1.571,.95);else{el(X,Y,C*(.05+.07*k),C*(.05+.07*k),cor);el(X,Y,C*(.025+.04*k),C*(.025+.04*k),'#fff');for(let i=0;i<4;i++){const u=1-(tR*2.2+i*.25)%1,a=i*1.7+tR;g.globalAlpha=k*(1-u);el(X+Math.cos(a)*u*C*.55,Y+Math.sin(a)*u*C*.55,C*.03,C*.03,cor)}}
 g.restore();const w=C*1.05,h=C*.1,x=p.x*C-w/2,y=(p.y+.66)*C;g.save();g.fillStyle='#0a0420';g.fillRect(x-C*.025,y-C*.025,w+C*.05,h+C*.05);g.fillStyle=cheia?'#ffffff':cor;g.fillRect(x,y,w*k,h);if(cheia){g.strokeStyle=cor;g.lineWidth=C*.03;g.strokeRect(x-C*.04,y-C*.04,w+C*.08,h+C*.08)}g.restore();luz(p.x+ca*.7,p.y+sa*.7,1+k,cor,.35*k)}
/* jato do Cospe-fogo: o mesmo fogo do sopro do dragão, preso ao bocal enquanto o golpe dura */
FXP.jatoA=function(f,q){const p=f.src||G.p,ang=p.at&&p.at.s.sop?p.at.ang:f.ang,s1=Math.min(1,q*7),v=Math.min(1,(1-q)*5),c=Math.cos(ang),s=Math.sin(ang),R=f.r*C*s1,bx=(p.x+c*.85)*C,by=(p.y-.26+s*.7)*C;
 g.save();g.globalCompositeOperation='source-over';for(let i=1;i<4;i++){const d=.6+i*.25*f.r;poeT(tex('lavaq'),(p.x+c*d)*C,(p.y+s*d)*C+C*.12,C*(.2+.12*i),C*(.13+.08*i),i*2,.6*v*s1)}
 g.save();g.translate(bx,by);g.rotate(ang);g.globalAlpha=v;g.drawImage(matT('jato',tR*2.1,'fogo'),0,-R*.34,R,R*.68);g.globalAlpha=.9*v;g.scale(1,-1);g.drawImage(matT('jato',tR*2.6+.4,'fogo'),0,-R*.2,R*.78,R*.4);g.restore();
 for(let i=0;i<6;i++){const u=(i/6+tR*1.5)%1,a=ang+(hsh(i,2)-.5)*.62;fogoP(bx+Math.cos(a)*R*(.35+.68*u),by+Math.sin(a)*R*(.35+.68*u),C*.17*(1-u*.7),C*.5*(1-u*.7),tR*2+i*.3,'fogo',(hsh(i,5)-.5)*.5,v*(1-u*.6))}
 g.restore();for(let i=1;i<4;i++)luz(p.x+c*i*f.r*.3,p.y+s*i*f.r*.3,1.6+i*.3,'#ff9a3a',.6*v)};
/* a fagulha que fere quase não aparece: quem se vê é o jato */
BP.bafo=()=>{};
/* anel rápido quando a carga enche */
FXP.cheia=function(f,q){const p=f.src||G.p;g.save();g.globalAlpha=1-q;g.strokeStyle='#fff6d0';g.lineWidth=C*.05*(1-q)+1;g.beginPath();g.arc((p.x+Math.cos(p.ang)*.7)*C,(p.y-.28+Math.sin(p.ang)*.6)*C,C*(.15+.4*q),0,7);g.stroke();g.restore()};
ARMAS.bellows=[{d:.13,h:.03,t:0,m:.2,e:1,v:.5,s:1,des:'bafo'}];
/* o Cospe-fogo em volume: cabeça de dragão de bronze na ponta de um cano, fole de couro embaixo e garganta acesa */
ARMV.bellows=m=>{cap([0,-.16,0],[0,.1,0],.022,.024,m.couro);cone([0,-.18,0],.02,.034,.026,.008,m.ouro);
 for(let i=0;i<5;i++){const z=-.055-.012*i;cxa([0,.12+i*.034,z],[.062+.007*(i%2),.013,.05],.01,i%2?m.couro:m.metal)}cxa([0,.3,-.09],[.07,.012,.06],.01,m.ouro);
 cap([0,.08,.0],[0,.52,.0],.034,.03,m.metal);for(const y of[.16,.3,.44])anel([0,y,0],.036,.01,m.ouro,{alt:1.4});for(const k of[-1,1])curva([[k*.03,.14,.03],[k*.06,.28,.045],[k*.035,.46,.035]],.007,.007,m.ouro,{n:7});
 eli([0,.57,-.012],[.062,.075,.062],m.metal,{k:.02});cxa([0,.665,.022],[.04,.075,.02],.014,m.metal,{k:.02,rot:[.12,0,0]});cxa([0,.655,-.04],[.036,.06,.014],.012,m.metal,{k:.015,rot:[-.34,0,0]});eli([0,.66,-.008],[.026,.06,.02],m.brasa);eli([0,.6,-.005],[.04,.03,.034],m.brasa);
 for(const k of[-1,1]){curva([[k*.042,.56,.035],[k*.085,.5,.06],[k*.105,.41,.055],[k*.095,.33,.03]],.016,.004,m.ouro,{n:8});eli([k*.042,.605,.036],[.012,.017,.01],m.brasa);for(const y of[.7,.725])cone([k*.026,y,.004],.018,.006,.001,.001,m.lamina,{rot:[-1.5,0,0]});lamin([k*.066,.55,-.01],.05,.018,.005,m.metal,{p:.2,rot:[0,0,k*2.4]})}
 for(let i=0;i<4;i++)lamin([0,.5-i*.055,.05-i*.004],.028-.003*i,.012,.005,m.ouro,{p:.2,rot:[.8,0,0]})};
