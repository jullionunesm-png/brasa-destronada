/* Coroa Partida: figuras em volume nas telas: retratos, ícones de item e bonecos do menu. */
/* encaixa a figura numa caixa w x h; busto: mostra só do peito para cima */
function quadroV(monta,w,h,o={}){const f=fotoV(monta,{pitch:.14,...o,px:4});if(!f)return null;const c=tela(w,h),x=c.getContext('2d');x.imageSmoothingQuality='high';
 let e,cxx,cyy;if(o.busto){const A=(o.busto===true?1:o.busto);e=h/(UM*.74*A);cxx=50+(o.dx||0)*UM;cyy=90-1.56*UM*A}else{e=Math.min(w*.96/f.W,h*.96/f.H);cxx=f.x+f.W/2;cyy=f.y+f.H/2}
 const k=Math.min(6,Math.max(1,e*1.6)),q=k>4.4||k<3?fotoV(monta,{pitch:.14,...o,px:k}):f;x.drawImage(q.c,q.sx,q.sy,q.w,q.h,w/2+(q.x-cxx)*e,h/2+(q.y-cyy)*e,q.W*e,q.H*e);return c}
const GENTE_V=['concha','lume','musgo','pinca','boia','corda','pixel','orbita','fuligem','bilhete','tico','ferrugem','brasilda','girino','sininho','nilo','rainha','arqueiro','boneca'];
const ALT_V={concha:.94,fuligem:.92,tico:.93,brasilda:.93,girino:.93,rainha:1.13,boia:1.04,ardan:1.03,ignacia:1.05,vesper:1.02};
function portraitV(k,t=440){return CLASSES[k]||FIG[k]?bustoV(k,t,t,1,corR(k)):null}
const corR=k=>(PHASES.find(p=>p.key===k)||{}).c||'#9a7aff';
/* retrato grande das conversas, na medida da tela. lado 1: fica à esquerda e olha para a direita */
function bustoO(k,w,h,lado,cor){const H=CLASSES[k],av=ALT_V[k]||1,q=BUSTO[k]||(k==='ardan'?[1.5*av,.92]:H?[1.45*av,.84]:[1.5*av,.95]),[yc,al,dx=0]=q,W=al*w/h;
 return[H?()=>heroiV(k,skinDe(k),meta.eq,null,{r:0}):()=>FIG[k]({r:0,t:FOES[k]?'arma':undefined},{}),{yaw:lado*.36,pitch:.06,px:Math.min(1.5,2300/Math.max(w,h))*h/(al*UM),borda:corL(cor).map(v=>v*1.05),luzc:[.84,.77,.69],quadro:[50+(dx*lado-W/2)*UM,90-(yc+al/2)*UM,W*UM,al*UM]}]}
function encolhe(f,w,h){const c=tela(w,h),x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(f.c,f.sx||0,f.sy||0,f.w,f.h,0,0,w,h);return c}
function bustoV(k,w,h,lado=1,cor='#8a6aff'){if(!temV())return null;const f=fotoV(...bustoO(k,w,h,+lado,cor));return f&&encolhe(f,w,h)}
/* retratos das telas: a tela escreve <canvas data-f> e a figura chega em seguida, um pedaço por quadro, sem travar */
const FCR=new Map();let filaF=[],trabF=null;
const chaveF=(k,w,h,lado,cor)=>`${k}|${Math.round(w)}|${Math.round(h)}|${lado}|${cor||corR(k)}|${CLASSES[k]?(meta.skin[k]||0)+vesteChave():''}`;
const fotoR=(k,w,h=w,lado=1,cls='foto',cor)=>{if(k==='rei')k='ardan';return temV()&&(CLASSES[k]||FIG[k])?`<canvas class="${cls}" aria-hidden="true" data-f="${chaveF(k,w,h,lado,cor)}"></canvas>`:`<img class="${cls} ok" alt="" src="${portrait(k)}">`};
function guardaF(q,c){FCR.set(q,c);let t=0;for(const v of FCR.values())t+=v.width*v.height;for(const[k,v]of FCR){if(t<24e6||k===q)break;t-=v.width*v.height;FCR.delete(k)}}
function trabalhoF(q){const[k,w,h,l,c]=q.split('|'),p=fotoP(...bustoO(k,+w,+h,+l,c));return{p,q,fim(){guardaF(q,p?encolhe(p,+w,+h):tela(1,1))}}}
/* usado pelo forno: prepara um retrato antes de ele ser preciso */
function aqueceF(q){if(FCR.has(q)||TRAB)return;const t=trabalhoF(q);if(t.p)TRAB=t}
const poeF=(i,c)=>{i.width=c.width;i.height=c.height;i.getContext('2d').drawImage(c,0,0);i.classList.add('ok')};
/* preenche o que já existe e põe o resto na fila, os grandes primeiro */
function encheF(el){filaF=filaF.filter(i=>i.isConnected);for(const i of el.querySelectorAll('canvas[data-f]:not(.ok)')){const q=i.dataset.f,u=FCR.get(q);if(u){FCR.delete(q);FCR.set(q,u);poeF(i,u)}else if(!filaF.includes(i))+q.split('|')[1]>300?filaF.unshift(i):filaF.push(i)}}
/* com uma tela aberta o jogo está parado: o retrato tem prioridade */
function passoF(){const vb=G&&G.scr?Math.max(verba,260000):verba;while(filaF.length&&pontosV<vb){const i=filaF[0],u=FCR.get(i.dataset.f);if(!i.isConnected||u){if(u&&i.isConnected){i.classList.add('chega');poeF(i,u)}filaF.shift();continue}
 if(!trabF)trabF=TRAB&&TRAB.q===i.dataset.f?TRAB:trabalhoF(i.dataset.f);if(TRAB===trabF)TRAB=null;if(!trabF.p||trabF.p.passo(vb-pontosV)){trabF.fim();trabF=null}}}
/* retrato de corpo inteiro para a tela de personagens */
function retratoV(c,i,itens){return quadroV(()=>heroiV(c,CLASSES[c].s[i],itens?meta.eq:{},{t:vestido('arma').t,r:vestido('arma').r},{r:0}),520,600,{yaw:.36,pitch:.13})}
/* peça de armadura sozinha */
function itemV(it){const r=RMAT(it),m={...BASE_M(),...r},t=it.t;if(it.s==='arma')return()=>(ARMV[t]||ARMV.poker)(m);if(it.s==='escudo')return()=>escudoV[t](m);
 if(it.s==='elmo')return()=>{if(t==='coroa')cabeca({semRosto:1,coroa:2},{...m,ouro:r.metal,gema:r.brasa},1.1);else elmoV(t==='chifres'?'chifre':'aberto',m,1.1)};
 if(it.s==='peito')return()=>{const M=t==='placa'?m.metal:t==='escamas'?{...m.metal,t:TEX.escama}:mt('#3a2517','couro');cap([0,.05,0],[0,.34,0],.16,.175,M,{f:.74,k:.03});eli([0,.36,.005],[.218,.175,.145],M,{k:.05});eli([0,.5,.0],[.1,.07,.1],m.breu,{menos:1});for(const k of[-1,1]){eli([k*.21,.47,0],[.085,.06,.09],t==='cinta'?M:m.metal,{k:.01});anel([k*.21,.44,0],.08,.01,m.ouro)}if(t==='cinta')for(const y of[.12,.22,.32])cone([0,y,.004],.026,.182,.19,.01,m.metal);cone([0,.03,0],.03,.168,.165,.012,m.couro);cxa([0,.03,.125],[.034,.034,.014],.008,m.ouro);crist([0,.4,.145],.05,.022,m.brasa)};
 if(it.s==='luvas')return()=>{for(const k of[-1,1])osso([k*.13,0,0],[0,0,k*-.12],()=>{cone([0,-.1,0],.12,.085,.055,.015,m.metal);anel([0,-.21,0],.085,.011,m.ouro);eli([0,.07,.0],[.058,.065,.04],m.metal,{k:.02});for(let i=0;i<4;i++)curva([[(i-1.5)*.028,.1,.0],[(i-1.5)*.031,.17,.008],[(i-1.5)*.031,.215,.03]],.0165,t==='garra'?.004:.014,t==='garra'?m.lamina:m.metal);cap([k*-.05,.05,.01],[k*-.09,.12,.03],.018,.014,m.metal)})};
 if(it.s==='botas')return()=>{for(const k of[-1,1])osso([k*.1,0,0],[0,k*.3,0],()=>{cap([0,.05,-.03],[0,.36,-.02],.06,.082,m.metal);cap([0,.03,-.03],[0,.02,.13],.055,.045,m.metal,{k:.03});eli([0,.4,.01],[.075,.07,.075],m.metal);anel([0,.32,-.02],.085,.011,m.ouro);for(let i=0;i<3;i++)anel([0,.045,.02+i*.035],.05-i*.003,.008,m.ouro,{rot:[1.57,0,0]});if(t==='alada')for(let i=0;i<3;i++)osso([k*.08,.22+i*.03,-.05],[-1-i*.25,0,k*-.5],()=>lamin([0,.09,0],.11-i*.02,.03,.007,m.ouro,{p:.2}))})};
 return()=>{anel([0,0,0],.1,.017,m.metal,{rot:[1.2,0,0]});if(t==='argola'){for(let i=0;i<8;i++){const g=i*.785;eli([Math.sin(g)*.1,Math.cos(g)*.094,-Math.cos(g)*.036],[.021,.021,.021],i%2?m.ouro:m.metal)}}else{cone([0,.1,-.03],.02,.045,.05,.006,m.ouro,{rot:[-.35,0,0]});t==='olho'?(eli([0,.125,-.022],[.042,.032,.042],m.brasa),eli([0,.14,.008],[.012,.018,.012],m.breu)):crist([0,.13,-.03],.045,.036,m.brasa)}}}
function iconeV(it){const L=it.s==='arma',c=quadroV(itemV(it),180,180,{yaw:L?0:it.s==='anel'?0:.4,pitch:L?0:.2,pt:3});if(!L||!c)return c;/* arma em diagonal, para caber grande no quadro */const longa=quadroV(itemV(it),110,230,{yaw:it.t==='arco'?1.57:.0,pitch:0,liso:1}),d=tela(180,180),x=d.getContext('2d');x.imageSmoothingQuality='high';x.translate(90,90);x.rotate(.72);x.drawImage(longa,-55,-115);return d}
