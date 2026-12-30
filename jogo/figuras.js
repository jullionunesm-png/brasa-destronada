/* Coroa Partida: figuras em volume. Medidas em metros: adulto de 1,80 com os pés em y=0 e a frente em +z.
   pose: {a: fase do passo (0 a 1) ou null, r: respiração (0 ou 1), t: 'arma','corte0','corte1','corte2','estoca','contra','recua','bate'} */
const V3={s:(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],m:(a,b,q)=>a.map((v,i)=>v+(b[i]-v)*q),l:a=>Math.hypot(...a),n:a=>{const l=Math.hypot(...a)||1;return a.map(v=>v/l)}};
/* joelho e cotovelo: ponto do meio entre A e B, dobrando para o lado P */
function dobra(A,B,a,b,P){let d=V3.s(B,A),l=Math.min(V3.l(d),a+b-.002);d=V3.n(d);const c=(a*a-b*b+l*l)/(2*l),h=Math.sqrt(Math.max(0,a*a-c*c)),k=P[0]*d[0]+P[1]*d[1]+P[2]*d[2],p=V3.n(P.map((v,i)=>v-k*d[i]));return A.map((v,i)=>v+d[i]*c+p[i]*h)}
/* quadro com o eixo y na direção D */
function alinha(P,D,f,gir=0){const y=V3.n(D);let z=Math.abs(y[2])>.94?[0,1,0]:[0,0,1];const q=z[0]*y[0]+z[1]*y[1]+z[2]*y[2];z=V3.n(z.map((v,i)=>v-q*y[i]));const x=[y[1]*z[2]-y[2]*z[1],y[2]*z[0]-y[0]*z[2],y[0]*z[1]-y[1]*z[0]];MV.push(mul(MV[MV.length-1],[x[0],y[0],z[0],P[0],x[1],y[1],z[1],P[1],x[2],y[2],z[2],P[2]]));osso([0,0,0],[0,gir,0],f);MV.pop()}
const sinT=x=>Math.sin(x*6.2832);
/* mãos em cada golpe: [mão direita, direção da arma, giro do tronco, inclinação] */
const GOLPE={
 arma:[[-.34,1.0,.2],[-.35,.75,.62],.12,.06],
 corte0:[[-.5,1.42,-.08],[-.72,.62,-.45],-.65,-.04],corte1:[[-.02,1.2,.55],[.55,.12,.85],.35,.2],corte2:[[.36,.98,.3],[.92,-.22,-.05],.75,.16],
 volta0:[[.3,1.25,.2],[.85,.5,-.35],.7,.04],volta1:[[-.05,1.18,.55],[-.55,.1,.85],.05,.2],volta2:[[-.56,1.02,.16],[-.95,-.15,-.1],-.5,.12],
 alto0:[[-.24,1.86,-.06],[0,.75,-.7],-.15,-.16],alto1:[[-.12,1.0,.56],[0,-.42,.9],.15,.36],
 estoca0:[[-.4,1.15,-.12],[.05,.05,1],-.5,-.03],estoca1:[[-.12,1.24,.7],[.03,-.03,1],.4,.24],
 contra:[[-.2,1.32,.44],[.9,.55,.1],.1,-.02],
 /* puxando o tiro: três estágios, o corpo vai torcendo e jogando o peso para trás */
 carga0:[[-.36,1.14,.06],[.05,.06,1],-.28,0],carga1:[[-.42,1.18,-.14],[.03,.1,1],-.55,-.07],carga2:[[-.46,1.24,-.28],[0,.16,1],-.82,-.14],recua:[[-.52,1.16,-.02],[-.6,.5,-.3],-.34,-.34,{me:[.52,1.2,.12],pe:[[-.17,.07,-.3],[.15,.07,.14]]}]};
/* mão fechada em volta do cabo (eixo A) ou aberta e solta; E é o cotovelo */
function maoV(H,E,A,m,g=1){const X=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],so=(...L)=>H.map((v,i)=>v+L.reduce((s,[d,k])=>s+d[i]*k*g,0)),D=V3.n(V3.s(H,E)),o={k:.006};
 if(A){A=V3.n(A);let e=V3.s(E,H),q=e[0]*A[0]+e[1]*A[1]+e[2]*A[2];e=V3.n(e.map((v,i)=>v-q*A[i]));const c=X(A,e),R=(t,h,k=.036)=>so([A,h],[e,Math.cos(t)*k],[c,Math.sin(t)*k]);cap(so([e,.034],[A,-.03]),so([e,.034],[A,.032]),.03*g,.03*g,m,{k:.012});
  for(let i=0;i<4;i++){const h=(i-1.5)*.024,P=[R(.5,h,.044),R(1.5,h,.041),R(2.6,h),R(3.5,h,.03)];curva(P,.0145*g,.0115*g,m,o)}curva([R(-.5,.03,.044),R(-1.5,.034,.041),R(-2.5,.026,.035)],.0155*g,.0125*g,m,o);return}
 let s=X(D,[0,0,1]);s=V3.l(s)<.2?[1,0,0]:V3.n(s);const f=X(s,D);eli(so([D,.03]),[.042*g,.045*g,.03*g],m,{k:.015});for(let i=0;i<4;i++){const h=(i-1.5)*.021,l=i===0||i===3?.85:1;curva([so([D,.062],[s,h]),so([D,.062+.032*l],[s,h*1.1],[f,.006]),so([D,.062+.058*l],[s,h*1.1],[f,.024])],.0135*g,.0095*g,m,o)}
 for(const k of[-1,1])if(Math.sign(s[0]*k)===-Math.sign(H[0]||1))curva([so([D,.02],[s,k*.035],[f,.01]),so([D,.05],[s,k*.05],[f,.03]),so([D,.075],[s,k*.045],[f,.045])],.0145*g,.0105*g,m,o)}
/* corpo de gente. o: medidas e peças; devolve os pontos para quem quiser pendurar mais coisa */
function corpoV(o,p){
 const MU=M=>M&&M.t===TEX.pele?{...M,t:TEX.musc}:M,m=o.nu?{...o.m,peito:MU(o.m.peito),manga:MU(o.m.manga),ante:MU(o.m.ante),perna:MU(o.m.perna)}:o.m,L=(o.larg||1)*1.06,A=o.alt||1,G_=(o.gros||1)*1.1*(p.r===1?1.025:1),Fo=o.fem?.55:1,desl=(v,x,y,z)=>[v[0]+x,v[1]+y,v[2]+z],mP=m.metalP||m.metal,mB=m.metalB||m.metal,mL=m.metalL||m.metal,a=p.a,an=a!=null,gp=GOLPE[p.t]||GOLPE.arma,ata=p.t&&p.t!=='arma',bob=an?-Math.abs(sinT(a))*.035+.01:p.r?-.008:0,mais=ata&&gp[4]||{},yp=(.93+bob+(mais.y||0)-(ata?.07:.02))*A;
 let tw=ata?gp[2]:an?sinT(a)*.16:.1,inc=(ata?gp[3]:an?.14:.04)+(o.curvo||0);
 /* pernas */
 const pe=k=>{if(an){const s=sinT(a+(k>0?0:.5)),c=Math.cos((a+(k>0?0:.5))*6.2832);return[k*.095*L,.075+Math.max(0,c)*.17,s*.31]}if(mais.pe){const q=mais.pe[k>0?1:0];return[q[0]*L,q[1],q[2]]}if(ata)return[k*.15*L,.07,k>0?.26:-.24];return[k*.135*L,.07,k>0?.1:-.07]};
 const per=o.saia?null:1;
 for(const k of[-1,1]){const H=[k*.095*L,yp,0],P=pe(k),J=dobra(H,P,.45*A,.44*A,[k*.18,0,1]),g=G_;
  if(!o.semPernas){cap(H,J,.094*g,.064*g,m.perna,{k:.01});cap(J,P,.062*g,.045*g,m.bota,{k:.02});
   /* coxa, joelho e panturrilha */cap(desl(V3.m(H,J,.12),k*.016,0,.02*Fo),desl(V3.m(H,J,.6),k*.01,0,.032*Fo),.092*g,.064*g,m.perna,{k:.022});if(!o.greva)eli(desl(J,0,.004,.026),[.049*g,.05*g,.042*g],m.perna,{k:.016});cap(desl(V3.m(J,P,.12),k*.008,0,-.022*Fo),desl(V3.m(J,P,.46),k*.006,0,-.026*Fo),.06*g,.042*g,m.bota,{k:.018});
   cap([P[0],P[1]-.018,P[2]-.045],[P[0]+k*.018,P[1]-.03,P[2]+.125],.055*g,.043*g,m.bota,{k:.025});
   if(o.greva){const M=V3.m(J,P,.45);cap(V3.m(J,P,.12).map((v,i)=>i===2?v+.022:v),V3.m(J,P,.8).map((v,i)=>i===2?v+.02:v),.07*g,.052*g,mB);eli([J[0],J[1],J[2]+.03],[.06*g,.068*g,.055*g],mB);cap(V3.m(H,J,.35).map((v,i)=>i===2?v+.025:v),V3.m(H,J,.85).map((v,i)=>i===2?v+.02:v),.1*g,.076*g,mB,{f:.8})}
   else{const M=V3.m(J,P,.25);anel(M,.062*g,.017,m.couro,{alt:1.6});anel(V3.m(J,P,.75),.054*g,.014,m.couro,{alt:1.5})}}}
 const T={};
 osso([0,yp,0],[inc,tw,0],()=>{T.M=MV[MV.length-1];
  eli([0,0,0],[.165*L*G_,.115,.125*G_],m.perna);
  /* tronco */
  cap([0,.05,0],[0,.34*A,.0],(o.fem?.134:o.pança?.152:.139)*L*G_,(o.fem?.156:.165)*L*G_,m.peito,{f:.74,k:.03});eli([0,.37*A,.005],[(o.fem?.208:o.placa?.2:.22)*L*G_,.17,.137*G_],m.peito,{k:.05});
  /* trapézio, costas e peito por baixo da roupa */if(!o.fem)for(const k of[-1,1]){cap([k*.045,.555*A,-.022],[k*.185*L*G_,.465*A,-.018],.044*G_,.056*G_,m.peito,{k:.025});if(!o.placa&&!o.nu){cap([k*.05*L,.41*A,.094*G_],[k*.18*L*G_,.45*A,.055*G_],.066*G_,.056*G_,m.peito,{k:.016,f:.72});eli([k*.155*L*G_,.28*A,-.015],[.052,.12,.08],m.peito,{k:.05})}}eli([0,.485*A,-.015],[.17*L,.075,.095],m.peito,{k:.05});
  if(o.placa){eli([0,.37*A,.022],[.2*L*G_,.17,.142*G_],mP);cone([0,.19*A,.005],.075,.158*L*G_,.168*L*G_,.02,mP);cap([0,.24,.135*G_],[0,.47,.115*G_],.02,.012,mP,{k:.03});anel([0,.5*A,-.005],.1,.022,mP,{alt:1.5,rot:[.12,0,0]});anel([0,.535*A,-.004],.1,.008,m.ouro||mP,{rot:[.12,0,0]});for(const k of[-1,1])curva([[0,.27*A,.158*G_],[k*.07*L,.33*A,.16*G_],[k*.13*L,.42*A,.13*G_]],.0065,.005,m.ouro||mP,{n:5});
   if(o.saiote)for(let i=0;i<7;i++){const g=(i-3)*.62;osso([0,-.02,0],[0,g,0],()=>{cxa([0,-.1,.155*G_],[.062,.115,.011],.01,mP,{rot:[-.24,0,0]});cxa([0,-.2,.182*G_],[.058,.07,.01],.01,mP,{rot:[-.2,0,0]})})}}
  if(o.malha){pano([0,-.13,0],.16,.225*L*G_,.17*L*G_,m.malha,{e:.014});}
  if(o.tabardo){for(const z of[1,-1])cxa([0,.02,z*.158*G_],[.1,.34,.01],.01,m.capa,{rot:[z*-.04,0,0]})}
  if(o.saia){pano([0,-.4*A,0],.46*A,o.saia*L,.16*L*G_,m.saia||m.peito,{e:.016,ab:o.fenda||0,rot:[an?-.06:0,0,0]})}
  if(o.nu){const M=m.peito;for(const k of[-1,1]){cap([k*.034*L,.455*A,.098*G_],[k*.19*L*G_,.47*A,.05*G_],.05*G_,.046*G_,M,{k:.02,f:.8});cap([k*.045*L,.385*A,.104*G_],[k*.178*L*G_,.43*A,.062*G_],.052*G_,.044*G_,M,{k:.01,f:.8});cap([k*.02,.5*A,.075*G_],[k*.17*L*G_,.515*A,.03],.015,.018,M,{k:.009});if(!o.pança)for(let i=0;i<3;i++)cap([k*(.158-i*.012)*L*G_,(.315-i*.06)*A,.045],[k*(.115-i*.008)*L*G_,(.285-i*.06)*A,.092*G_],.023,.016,M,{k:.007});eli([k*.15*L,.51*A,-.03],[.1*L,.05,.075],M,{k:.05});eli([k*.165*L,.3*A,-.02],[.055,.13,.085],M,{k:.05});if(!o.pança)for(let i=0;i<4;i++)eli([k*.038*L,(.295-i*.062)*A,.119*G_],[.037*L,.031,.031],M,{k:.005})}
   if(o.pança){eli([0,.15,.1*G_],[.2*L*G_,.2,.17*G_],M,{k:.035});eli([0,.13,.27*G_],[.014,.018,.03],M,{menos:1});for(const k of[-1,1])cap([k*.17*L*G_,.02,.1*G_],[k*.09*L,-.035,.19*G_],.035,.035,M,{k:.04})}}
  /* cinto */
  cone([0,.045,0],.03,(o.fem?.15:.162)*L*G_,(o.fem?.148:.16)*L*G_,.012,m.couro);cxa([0,.045,.158*L*G_],[.034,.034,.014],.008,m.ouro||m.metal);cxa([.13*L,-.01,.1],[.045,.055,.035],.02,m.couro);cap([-.02,.03,.16*G_],[-.045,-.12,.17*G_],.012,.01,m.couro);
  if(o.faixa)cap([-.17*L,.44,.09],[.15*L,.08,.135*G_],.02,.02,m.couro,{f:.5});
  /* capa e gola */
  if(o.capa&&p.vento!=null){const f=p.vento*6.2832,P=(i,j)=>{const v=j/5,s=Math.pow(v,1.25);return[i*(.082+.05*v)*L+s*(.5+.1*Math.sin(f-j*.95+i*.45)),(.47-1.0*v+s*(.22+.07*Math.sin(f-j*.95+i*.45+1.2)))*A,-.125-.05*(2-Math.abs(i))/2-s*(.3+.075*Math.sin(f*1-j*1.1+i*1.7))]};for(let i=-2;i<3;i++)for(let j=0;j<5;j++)cap(P(i,j),P(i,j+1),.058+.007*j,.065+.007*j,m.capa,{f:.42,k:.05})}
  else if(o.capa){pano([0,-.0*A,-.045],.52*A,.4*L,.19*L,m.capa,{e:.011,ab:1.15,rot:[(an?.3:.1)+(ata?.12:0)-inc*.4,0,0]})}
  if(o.gola){const r=.175*L*Math.max(1,G_*.96);osso([0,.505*A,-.012],[.16,0,0],()=>anel([0,0,0],r*.86,.05,m.gola,{alt:.8,k:.02}));for(let c=0;c<2;c++)for(let i=0;i<17-c*2;i++){const g=((i+c*.5)/(17-c)-.5)*5.5+3.1416,R=r*(c?.9:1.08);osso([Math.sin(g)*R*1.08,(c?.52:.49)*A-Math.cos(g)*.03,Math.cos(g)*R*.86-.012],[0,g,0],()=>osso([0,0,0],[2.35+.2*(i%3-1),0,.25*(i%2?1:-1)],()=>cone([0,.022,0],.05+.01*(i%3),.034,.008,.006,m.gola,{k:.026})))}}
  if(o.capuzCaido)eli([0,.49*A,-.1],[.14,.07,.08],m.capa,{k:.03});
  /* cabeça */
  osso([0,(.50+(o.sobe||0))*A,-.012+(o.sobe||0)*.7],[-inc*.75-(o.queixo||0),-tw*.8+(o.vira||0)+(p.r===2?.6:0),0],()=>{const s=o.cab||1.1;cap([0,-.03,0],[0,.09,.012],(o.fem?.047:.056)*G_,(o.fem?.044:.052)*G_,m.pele,{k:.02});osso([0,.165*s,.018],0,()=>cabeca(o,m,s))});
  if(o.extra)o.extra(m,p)});
 /* braços: ombros no espaço da raiz */
 const X=(M,q)=>[0,1,2].map(i=>M[i*4]*q[0]+M[i*4+1]*q[1]+M[i*4+2]*q[2]+M[i*4+3]),RT=mpos([0,yp,0],[inc,tw,0]);
 let md=gp[0].slice(),me=o.escudo?[.33,1.06,.3]:ata?[.32,1.02,-.1]:[.31,.93,.1];if(mais.me&&!o.escudo)me=mais.me.slice();if(p.t==='contra'||p.t==='rebate')me=o.escudo?[.12,1.28,.45]:[.12,1.2,.42];if(o.duas){me=p.t==='arma'||!ata?null:null}
 if(an&&!ata){const s=sinT(a);md=[-.33,.98,.12-s*.16];me=o.escudo?[.33,1.04,.26]:[.31,.95,.02+s*.22]}if(o.maos)[md,me]=o.maos(p,md,me);
 const dirA=o.dirA?o.dirA(p):an&&!ata?[-.3,.62,.72]:gp[1];if(o.duas&&!o.maos){const d=V3.n(dirA);me=md.map((v,i)=>v*A+d[i]*o.duas).map(v=>v/A)}
 md=[md[0]*L,md[1]*A,md[2]];if(me)me=[me[0]*L,me[1]*A,me[2]];
 for(const[k,Q]of[[-1,md],[1,me]]){if(!Q)continue;const S=X(RT,[k*(o.fem?.208:.225)*L*G_,.44*A,-.005]),g=G_;const d=V3.s(Q,S),l=V3.l(d),mx=.585*A;const H=l>mx?S.map((v,i)=>v+d[i]*mx/l):Q,E=dobra(S,H,.3*A,.29*A,[k*.32,-.35,-1]);
  cap(desl(S,k*.004,.004,0),desl(V3.m(S,E,.5),k*.016,0,.004),(o.fem?.076:.088)*g,.046*g,m.manga,{k:.026});if(!o.fem)cap(desl(S,-k*.012,.012,.03),desl(V3.m(S,E,.36),0,0,.034),.056*g,.034*g,m.manga,{k:.012});cap(S,E,.06*g,.048*g,m.manga,{k:.02});
  /* bíceps, tríceps e antebraço */cap(desl(V3.m(S,E,.42),0,0,.02*Fo),desl(V3.m(S,E,.76),0,0,.02*Fo),.06*g,.048*g,m.manga,{k:.01});cap(desl(V3.m(S,E,.3),k*.012,0,-.022*Fo),desl(V3.m(S,E,.66),k*.012,0,-.024*Fo),.058*g,.042*g,m.manga,{k:.01});if(!o.brac)cap(V3.m(E,H,.08),V3.m(E,H,.36),.064*g,.05*g,m.ante||m.manga,{k:.012});cap(E,H,.05*g,.037*g,m.ante||m.manga,{k:.015});
  if(o.brac){cap(V3.m(E,H,.12),V3.m(E,H,.82),.064*g,.05*g,mL);eli(E,[.062*g,.06*g,.062*g],mL)}else cap(V3.m(E,H,.35),V3.m(E,H,.88),.055*g,.046*g,m.couro);
  if(o.garra){const D=V3.n(V3.s(H,E));eli(H,[.055*g,.05*g,.055*g],m.mao||m.pele,{k:.02});for(const j of[-1,0,1]){const B=H.map((v,i)=>v+D[i]*.05+(i===0?j*.032:0));curva([B,B.map((v,i)=>v+D[i]*.09+(i===1?.01:0)),B.map((v,i)=>v+D[i]*.16-(i===1?.03:0))],.019,.004,m.garra||m.metal)}}
  else maoV(H,E,k<0?(o.arma?dirA:null):o.arma2?o.dir2||[-dirA[0],dirA[1],dirA[2]]:o.escudo?[.08,1,-.06]:null,m.mao||m.pele,g*1.08);
  if(o.ombro){const T_=o.ombro;alinha(S,[k*.62,.75,0],()=>{for(let i=2;i>=0;i--)osso([0,-.048*i,0],[0,0,k*.12*i],()=>{cupula([0,-.045,0],(.118-.006*i)*T_,.015,.009,mP);anel([0,-.03,0],(.121-.006*i)*T_,.0075,m.ouro||mP,{alt:1.3})});eli([0,.02,0],[.1*T_,.055*T_,.1*T_],mP,{k:.02});for(let i=0;i<5;i++){const a=(i-2)*.62;eli([Math.sin(a)*.1*T_,.012,Math.cos(a)*.1*T_],[.009,.009,.009],m.ouro||mP)}if(o.espinho)cone([0,.12,0],.07,.03,.002,.002,mP)})}
  T[k<0?'md':'me']=H;T[k<0?'ed':'ee']=E;T[k<0?'sd':'se']=S}
 if(o.arma)alinha(T.md,dirA,()=>o.arma(m),o.giroA||0);
 if(o.arma2&&T.me)alinha(T.me,o.dir2||[-dirA[0],dirA[1],dirA[2]],()=>o.arma2(m));
 if(o.escudo&&T.me)alinha(T.me.map((v,i)=>v+[.03,0,.05][i]),[.08,1,-.06],()=>o.escudo(m),.38);
 return T}
/* rosto de mulher: cada uma passa as suas medidas em o.rosto. w largura, j queixada, q queixo (qy desce), ma maçã do rosto, ox/ow/oh/ot olho (afasta, largura, altura, inclina),
   pal pálpebra caída, ir íris, cil cílio, se/sa/sy/sl sobrancelha (grossura, arco, altura, uma erguida), nl/ny/np nariz (largura, desce, ponta erguida), lw/lh/ls boca (largura, volume, canto) */
function rostoF(o,m,s){const R={w:1,j:1,jy:0,q:1,qy:0,ma:1,ox:0,ow:1,oh:1,ot:.14,pal:.3,ir:1,cil:1,se:1,sa:1,sy:0,sl:0,nl:1,ny:0,np:0,lw:1,lh:1,ls:0,...o.rosto},w=R.w,br=o.bravo??.5,P_=m.pele,ru=m.rubor||P_,so=m.sombra||m.orbita;
 const e=(c,r,M,q={})=>eli(c.map(v=>v*s),r.map(v=>v*s),M,q),c=(a,b,x,y,M,q={})=>cap(a.map(v=>v*s),b.map(v=>v*s),x*s,y*s,M,q);
 const zf=(x,y)=>.1*Math.sqrt(Math.max(.05,1-(x/(.086*w))**2-((y-.035)/.1)**2))-.008,L=(P,a,b,M,q={})=>curva(P.map(v=>[v[0]*s,v[1]*s,(v[2]??zf(v[0],v[1])+(q.d||0))*s]),a*s,b*s,M,{n:7,...q});
 e([0,.035,-.008],[.086*w,.1,.1],P_);e([0,-.018,.026],[.06*w,.064,.065],P_,{k:.036});e([0,-.079+R.qy,.06],[.015*R.q,.013,.017],P_,{k:.028});
 /* nariz: ponte fina, ponta e abas */
 const ny=-.0085+R.ny,nw=R.nl;c([0,.034,.085],[0,ny+.008,.099],.0052*nw,.006*nw,P_,{k:.014});e([0,ny+R.np,.1045],[.0082*nw,.0074,.0088],P_,{k:.008});
 const cx=.0345+R.ox,zo=zf(cx,.0185)-.0125,lz=.094,ly=-.0415+R.ny*.6;
 for(const k of[-1,1]){
  e([k*.033*R.j,-.04+R.jy,.018],[.019,.028,.03],P_,{k:.03});e([k*.045*w,-.01,.06],[.02,.0165*R.ma,.0175*R.ma],ru,{k:.032});
  /* olho: u vai do canto de dentro (-1) ao de fora (1), v da pálpebra de baixo à de cima */
  const ca=Math.cos(R.ot),sa=Math.sin(R.ot),E=(u,v)=>{const a=u*.0225*R.ow,b=v*.0135*R.oh;return[k*(cx+a*ca-b*sa),.0185+a*sa+b*ca]},rot=[0,0,k*R.ot],t=.85-R.pal*.6;
  e([k*cx,.0195,zo+.0305],[.0235*R.ow,.0145*R.oh,.0195],so,{menos:1,k:.008,rot});e([k*cx,.0185,zo],[.0218*R.ow,.017*R.oh,.0185],m.branco||m.olho,{rot:[0,k*.38,k*R.ot]});
  const ix=k*(cx-.0008),iy=.0195,q=R.ir;e([ix,iy,zo+.0098],[.0136*q,.0142*q,.0097],m.aro||m.breu);e([ix,iy,zo+.0101],[.0118*q,.0124*q,.0103],m.olho);e([ix,iy,zo+.0174],[.0056*q,.0062*q,.0042],m.breu);e([ix+.0042,iy+.0048,zo+.0181],[.0029,.0031,.0033],m.brilhoO||(m.brilhoO=LZ('#ffffff')));
  L([E(-.98,.1),E(-.5,t+.42),E(.1,t+.62),E(.65,t+.42),E(1,.6)],.0052,.0032,so,{k:.005,d:.0032});
  L([E(-1,-.2),E(-.55,t-.18),E(0,t),E(.55,t-.1),E(1,.28),E(1.12+.16*R.cil,.45+.25*R.cil)],.0022,.0009,m.breu,{d:.0082,n:9});
  L([E(-.95,-.5),E(-.35,-1.02),E(.35,-1),E(1,-.12)],.0026,.002,P_,{k:.005,d:.0024});
  if(!o.careca){const u=R.sy+(k>0?R.sl:0),S_=[[.0135,.0505-.005*br+u],[.03,.0575+.002*R.sa+u],[.05,.0585+.004*R.sa+u],[.0705*w,.05+.003*br+u]].map(([x,y])=>[k*x,y]);L(S_,.0031*R.se,.0011,lisoF(m.sobr||m.cabelo),{d:.0032,n:6,k:.002})}
  e([k*.0082*nw,ny-.0025,.098],[.0054*nw,.005,.0068],P_,{k:.006});e([k*.005*nw,ny-.0085,.1035],[.0026,.0018,.0034],m.orbita,{menos:1});e([k*.086*w,.01,-.008],[.01,.024,.016],P_,{k:.006});
  /* lábio de cima com arco, canto conforme a expressão */
  L([[0,ly+.0012*R.lh,lz],[k*.0058*R.lw,ly+.0034*R.lh,lz],[k*.0145*R.lw,ly+.0004,lz-.0042],[k*.0245*R.lw,ly-.0032+R.ls,lz-.0125]],.0034*R.lh,.0014,m.labio||P_,{k:.0045,n:9})}
 e([0,ly-.0092-.001*R.lh,lz-.0058],[.0175*R.lw,.006*R.lh,.0085],m.labio||P_,{k:.004});
 L([[-.0238*R.lw,ly-.0034+R.ls,lz-.0112],[-.009*R.lw,ly-.0042,lz+.0006],[0,ly-.0052,lz+.0022],[.009*R.lw,ly-.0042,lz+.0006],[.0238*R.lw,ly-.0034+R.ls,lz-.0112]],.0011,.0011,m.boca,{n:6});
 /* pintas e sardas: [x, y, raio, material] */
 for(const[x,y,r,M]of R.pt||[])e([x,y,y<-.02?.0885-Math.abs(x)*.55:zf(x,y)+.001],[r,r,r*.8],M)}
/* cabelo repartido: mechas do risco até a têmpora, para a testa não acabar num boné. x: lugar do risco; b: quanto cobre a testa */
const lisoF=M=>({...M,t:TEX.liso,r:.4});
function penteF(m,s,x=0,b=0){for(const k of[-1,1])for(let i=0;i<5;i++)curva([[x+k*.004,.118-b*.2+(i?.016:0),.054-.026*i],[(x+k*.092)*.56+k*.006,.1-b+.02*Math.min(i,2)-.004*i,.056-.03*i],[k*.09,.042-b*.6,.03-.024*i],[k*.09,-.01,.0-.02*i]].map(v=>v.map(q=>q*s)),.0195*s,.013*s,lisoF(m.cabelo),{n:9,k:.0003})}
/* mecha solta feita de fios grossos trançados em volta do mesmo caminho */
function fiosF(m,s,P,r,n=3){const Q=suave(P,12);for(let i=0;i<n;i++)curva(Q.map((v,j)=>{const g=i/n*6.283+j*.28;return[(v[0]+Math.sin(g)*r*.62)*s,v[1]*s,(v[2]+Math.cos(g)*r*.62)*s]}),r*.72*s,r*.2*s,lisoF(m.cabelo),{k:.0003})}
/* cabeça: crânio, rosto, cabelo e o que vai por cima */
function cabeca(o,m,s){const e=(c,r,M,q={})=>eli(c.map(v=>v*s),r.map(v=>v*s),M,q),c=(a,b,x,y,M,q={})=>cap(a.map(v=>v*s),b.map(v=>v*s),x*s,y*s,M,q);
 if(!o.semRosto&&o.fem)rostoF(o,m,s);else if(!o.semRosto){const v=o.velho||0,br=o.bravo??.5;e([0,.035,-.008],[.088,.1,.104],m.pele);e([0,-.045,.024],[.066,.068,.064],m.pele,{k:.035});e([0,-.094,.066],[.027,.021,.022],m.pele,{k:.022});
  for(const k of[-1,1]){e([k*(.052),-.058,.008],[.014,.024,.03],m.pele,{k:.035});e([k*.052,-.01,.066],[.026,.02,.02],m.pele,{k:.028});e([k*.034,.02,.103],[.025,.0155,.024],m.orbita,{menos:1,k:.004});
   c([k*.01,.047-.008*br,.1],[k*.06,.05+.008*br,.078],.0145,.0115,m.pele,{k:.012});e([k*.0335,.019,.0765],[.0165,.0165,.0165],m.branco||m.olho);e([k*.033,.0185,.0868],[.0098,.0098,.0078],m.olho);e([k*.033,.0185,.0925],[.0045,.0045,.003],m.breu);
   curva([[k*.014,.024,.0925],[k*.026,.0325,.0965],[k*.042,.0325,.0925],[k*.055,.02,.082]].map(p=>p.map(x=>x*s)),.0062*s,.0052*s,m.pele,{k:.003});curva([[k*.016,.011,.0925],[k*.034,.0045,.0935],[k*.053,.013,.083]].map(p=>p.map(x=>x*s)),.0055*s,.005*s,m.pele,{k:.004});
   if(!o.careca)c([k*.011,.054-.008*br,.108],[k*.062,.061+.007*br,.083],.0088,.0045,m.cabelo,{k:.004});
   e([k*.0145,-.0125,.111],[.0095,.0085,.0115],m.pele,{k:.007});e([k*.009,-.0215,.118],[.0048,.0045,.006],m.orbita,{menos:1});
   e([k*.09,.012,-.008],[.013,.029,.02],m.pele,{k:.006});e([k*.1,.013,-.002],[.008,.017,.01],m.orbita,{menos:1,k:.004});
   if(v){c([k*.022,-.012,.109],[k*.043,-.052,.086],.0035,.0035,m.pele,{menos:1,k:.006});c([k*.018,.002,.094],[k*.052,-.003,.082],.0025,.0025,m.pele,{menos:1,k:.005});c([k*.004,.05,.108],[k*.008,.068,.103],.0028,.0025,m.pele,{menos:1,k:.005})}}
  if(v)for(const y of[.078,.092])c([-.045,y,.082],[.045,y,.082],.0028,.0028,m.pele,{menos:1,k:.006});
  c([0,.042,.097],[0,.002,.114],.0105,.0125,m.pele,{k:.012});e([0,-.0105,.1205],[.0135,.0125,.0125],m.pele,{k:.009});const L_=m.labio||m.pele;for(const k of[-1,1]){c([k*.005,-.0405,.0985],[k*.023,-.0465,.091],.0052,.003,L_,{k:.004});}c([-.013,-.0555,.0945],[.013,-.0555,.0945],.0068,.0068,L_,{k:.005});c([-.026,-.0485,.097],[.026,-.0485,.097],.0024,.0024,m.boca,{menos:1})}
 if(o.lenco){e([0,-.05,.05],[.076,.06,.07],m.lenco||m.capa,{k:.015});cone([0,-.09*s,.015*s],.035*s,.09*s,.085*s,.02,m.lenco||m.capa,{k:.02})}
 if(o.barba){const b=o.barba;e([0,-.075,.05],[.078,.07*b,.06],m.cabelo,{k:.02});e([0,-.13-.06*b,.062],[.062,.1*b,.046],m.cabelo,{k:.04});for(let i=0;i<9;i++){const q=(i-4)/4,l=.13*b*(1-.45*q*q),y=-.1+.045*q*q;c([q*.066,y,.088-.045*q*q],[q*.03+(i%2?.008:-.008),y-l-.05*b,.075-.02*q*q],.019,.004,m.cabelo,{k:.012})}for(let i=0;i<5;i++){const q=(i-2)/2;c([q*.036,-.068,.107-.014*q*q],[q*.026,-.14-.05*b*(1-q*q),.1-.012*q*q],.013,.005,m.cabelo,{k:.01})}for(const k of[-1,1]){c([k*.006,-.03,.112],[k*.046,-.052,.09],.0145,.008,m.cabelo,{k:.01});c([k*.046,-.052,.092],[k*.06,-.082,.082],.008,.003,m.cabelo,{k:.008});e([k*.066,-.045,.03],[.022,.05,.036],m.cabelo,{k:.035})}}
 if(o.cabelo){const h=o.cabelo;e([0,.068,-.03],[.097,.088,.1],m.cabelo,{k:o.fem?.003:.012});e([0,.0-.05*h,-.066],[.088,.06+.09*h,.05],m.cabelo,{k:.03});for(const k of[-1,1])o.fem?e([k*.078,.02-.045*h,-.04],[.02,.055+.06*h,.035],m.cabelo,{k:.004}):e([k*.078,.02-.045*h,-.018],[.024,.055+.06*h,.045],m.cabelo,{k:.02})}
 if(o.trança)curva([[.03,-.02,-.11],[.06,-.16,-.12],[.09,-.32,-.08],[.1,-.42,-.03]].map(v=>v.map(x=>x*s)),.026*s,.014*s,m.cabelo);
 if(o.coroa){const n=7,ou=m.ouro;cone([0,.088*s,-.012*s],.017*s,.101*s,.103*s,.006,ou,{rot:[-.1,0,0]});anel([0,.073*s,-.01*s],.106*s,.008*s,ou,{rot:[-.1,0,0]});for(let i=0;i<n;i++){const g=i/n*6.283,q=o.coroa===2||i!==1&&i!==4,h=q?.038:.014;osso([Math.sin(g)*.106*s,(.118+(q?.006:-.004)-Math.cos(g)*-.011)*s,(Math.cos(g)*.106-.014)*s],[.1*Math.cos(g),g,q?0:.3],()=>{cone([0,(q?.012:0)*s,0],h*s,.021*s,.0045*s,.002,ou);if(q){eli([0,(h+.016)*s,0],[.0095*s,.0095*s,.0095*s],ou);eli([0,-.012*s,.02*s],[.006*s,.009*s,.006*s],m.gema||m.brasa)}})}
  e([0,.098,.098],[.017,.02,.013],m.brasa);for(const k of[-1,1])e([k*.06,.09,.075],[.008,.01,.008],m.gema||m.brasa)}
 if(o.capuz){const t=m.capuz||m.capa;osso([0,.02*s,-.02*s],[-.12,0,0],()=>{cupula([0,0,0],.14*s,-.2,.012,t,{ab:.72});eli([0,.1*s,-.075*s],[.07*s,.055*s,.09*s],t,{k:.04})});cone([0,-.135*s,-.012],.045,.185*s,.115*s,.03,t,{k:.03});if(o.semRosto)e([0,.0,-.0],[.1,.12,.1],m.breu)}
 if(o.elmo)elmoV(o.elmo,o.elmoM||m,s);if(o.chapeu)o.chapeu(m,s)}
/* elmos: cada um cobre a cabeça de um jeito */
function elmoV(t,m,s){const M=m.metal,O=m.ouro||M,e=(c,r,M,q)=>eli(c.map(v=>v*s),r.map(v=>v*s),M,q);
 if(t==='fechado'||t==='chifre'||t==='pluma'||t==='asa'){e([0,.045,-.008],[.108,.125,.122],M);cone([0,-.05*s,.006*s],.055*s,.088*s,.107*s,.03*s,M,{k:.02});cap([0,-.09*s,.115*s],[0,.11*s,.108*s],.009*s,.012*s,M,{k:.02});for(const k of[-1,1]){cxa([k*.045*s,.026*s,.12*s],[.033*s,.0075*s,.05*s],.004,m.breu,{menos:1,rot:[0,k*.35,k*-.1]});if(m.fenda)eli([k*.04*s,.026*s,.082*s],[.022*s,.011*s,.02*s],m.fenda);for(const j of[0,1,2])e([k*(.026+j*.017),-.052,.112-j*.009],[.0045,.013,.02],m.breu,{menos:1})}anel([0,-.1*s,0],.09*s,.01*s,O,{alt:1.2})}
 if(t==='aberto'){e([0,.06,-.012],[.108,.108,.12],M);cone([0,.04*s,-.012*s],.012*s,.116*s,.114*s,.006,O);cap([0,.07*s,.108*s],[0,-.02*s,.122*s],.011*s,.009*s,M);for(const k of[-1,1])cxa([k*.088*s,-.02*s,.02*s],[.012*s,.06*s,.042*s],.01,M,{rot:[0,0,k*-.12]})}
 if(t==='panela'){e([0,.07,-.01],[.116,.09,.128],M);cone([0,.04*s,-.01*s],.014*s,.142*s,.132*s,.008,M)}
 if(t==='chifre')for(const k of[-1,1])curva([[k*.095,.085,0],[k*.17,.1,.01],[k*.215,.16,.02],[k*.215,.245,.035]].map(v=>v.map(x=>x*s)),.032*s,.004*s,m.osso);
 if(t==='pluma')curva([[0,.15,.03],[0,.215,-.03],[0,.2,-.13],[0,.08,-.21]].map(v=>v.map(x=>x*s)),.018*s,.045*s,m.capa);
 if(t==='asa')for(const k of[-1,1])for(let i=0;i<3;i++)osso([k*(.1+i*.012)*s,(.09-i*.015)*s,(-.03-i*.03)*s],[-.55-i*.22,0,k*-.22],()=>lamin([0,.08*s,0],(.1-i*.018)*s,.03*s,.007,O,{p:.2}))}
/* armas: cabo na origem, ponta para +y */
const ARMV={
 espada(m,c=1){lamin([0,.55*c,0],.44*c,.042,.012,m.lamina,{p:.82});cxa([0,.105,0],[.115,.018,.02],.01,m.ouro||m.metal);for(const k of[-1,1])eli([k*.115,.11,0],[.022,.026,.022],m.ouro||m.metal);cap([0,-.1,0],[0,.1,0],.019,.02,m.couro);eli([0,-.13,0],[.03,.032,.026],m.ouro||m.metal)},
 lanca(m){cap([0,-.75,0],[0,.85,0],.017,.017,m.madeira);lamin([0,1.02,0],.18,.05,.014,m.lamina,{p:.35});cone([0,.85,0],.05,.026,.02,.005,m.metal)},
 machado(m){cap([0,-.35,0],[0,.68,0],.02,.02,m.madeira);cxa([0,.58,0],[.035,.055,.026],.01,m.metal);for(const k of[1])osso([k*.12,.58,0],[0,0,-k*1.5708],()=>lamin([0,0,0],.12,.15,.016,m.lamina,{p:2}));curva([[-.02,.58,0],[-.09,.59,0],[-.14,.55,0]],.022,.005,m.metal)},
 malho(m){cap([0,-.45,0],[0,.66,0],.021,.021,m.madeira);cxa([0,.68,0],[.17,.09,.085],.018,m.metal);for(const k of[-1,1])cxa([k*.165,.68,0],[.022,.1,.095],.01,m.ouro||m.metal)},
 arco(m){curva([[0,-.62,-.12],[0,-.42,.02],[0,-.12,.06],[0,.12,.06],[0,.42,.02],[0,.62,-.12]],.02,.02,m.madeira);cap([0,-.62,-.12],[0,.62,-.12],.0035,.0035,m.osso)},
 cajado(m){cap([0,-.8,0],[0,.72,0],.018,.021,m.madeira);for(const k of[0,1,2]){const a=k*2.094;curva([[0,.68,0],[Math.sin(a)*.07,.76,Math.cos(a)*.07],[Math.sin(a)*.055,.88,Math.cos(a)*.055]],.014,.005,m.metal)}crist([0,.83,0],.085,.036,m.brasa)}};
const escudoV={
 redondo(m){eli([0,0,.0],[.24,.24,.045],m.madeira);anel([0,0,.0],.235,.017,m.metal,{rot:[1.5708,0,0]});eli([0,0,.045],[.065,.065,.045],m.metal);for(let i=0;i<8;i++){const a=i*.7854;eli([Math.sin(a)*.18,Math.cos(a)*.18,.035],[.011,.011,.011],m.metal)}},
 torre(m){cxa([0,-.02,0],[.2,.34,.02],.03,m.metal);cxa([0,-.02,.018],[.165,.3,.014],.02,m.capa);cxa([0,-.02,.03],[.018,.32,.012],.006,m.metal);cxa([0,.06,.03],[.18,.018,.012],.006,m.metal);eli([0,.06,.035],[.05,.05,.03],m.ouro||m.metal)}};
/* materiais do dia a dia */
const BASE_M=()=>({pele:mt('#b07a58','pele'),cabelo:mt('#3a2418','pelo'),orbita:mt('#2a140e','liso'),olho:mt('#0c0a0a','liso',{r:.12}),branco:mt('#8d857a','liso',{r:.25}),boca:mt('#4a1f1a','liso'),couro:mt('#4a2e1c','couro'),bota:mt('#33231a','couro'),perna:mt('#3a3532','pano'),manga:mt('#4a4038','pano'),peito:mt('#4a4038','pano'),metal:mt('#8e9096','aco'),ouro:mt('#b88a3c','aco',{r:.3}),lamina:mt('#c4c8d0','aco',{r:.22}),capa:mt('#5a1418','pano'),gola:mt('#6a5644','pelo'),malha:mt('#8a8c92','malha'),madeira:mt('#5a3c22','madeira'),osso:mt('#b8a684','liso',{r:.5}),brasa:mt('#8a4dff','brasa',{e:1}),breu:mt('#050406','liso',{r:1}),mao:mt('#3a261a','couro')});

/* cor com menos saturação e menos luz: tira o ar de brinquedo das paletas antigas */
function corT(h,s=.55,l=.62){const n=parseInt(h.slice(1,7),16),c=[n>>16,n>>8&255,n&255],y=c[0]*.3+c[1]*.59+c[2]*.11;return'#'+c.map(v=>Math.max(0,Math.min(255,Math.round((y+(v-y)*s)*l))).toString(16).padStart(2,'0')).join('')}
const hexT=(h,s=30,l=30)=>hex((h%360+360)%360,s,l);
/* raridade do que está vestido: ferro, aço azulado, aço roxo com ouro, laca vermelha, ouro com brasa */
const RARM=[['#6f7074','#6a5440'],['#5d7186','#9aa2ac'],['#5a5068','#a8823c'],['#7a2430','#b08848'],['#b0843a','#e0d2ac']].map(([a,b],i)=>({metal:mt(a,'aco',{r:i>3?.28:.38}),ouro:mt(b,i?'aco':'couro',{r:.3}),lamina:mt(['#a4a6aa','#9fb2c6','#a99cc0','#c08a8c','#dcc48a'][i],'aco',{r:.22}),brasa:mt(['#9a6cff','#4aa0ff','#c07aff','#ff4a5a','#ffc04a'][i],'brasa')}));
/* material da peça: o item único usa as cores do vilão */
const UMAT=[],RMAT=it=>{if(it.u===undefined)return RARM[it.r];if(UMAT[it.u])return UMAT[it.u];const p=PHASES[it.u].pal;return UMAT[it.u]={metal:mt(hex(p[0],Math.max(26,p[1]*.7),33),'aco',{r:.26}),ouro:mt('#d9b25c','aco',{r:.26}),lamina:mt(hex(p[0],40,72),'aco',{r:.18}),brasa:mt(hex(p[3],85,62),'brasa')}};
/* ---------- as 15 armas ---------- */
Object.assign(ARMV,{
 poker(m){/* cetro real: haste, garras de ouro e a ametista trincada, com uma garra quebrada */
  osso([0,-.24,0],[0,0,0],()=>{cap([0,-.16,0],[0,.74,0],.017,.015,m.metal);for(const y of[-.14,.16,.52,.7])anel([0,y,0],.021,.009,m.ouro);cap([0,-.12,0],[0,.13,0],.023,.023,m.couro);eli([0,-.19,0],[.032,.036,.032],m.ouro);
  for(let i=0;i<4;i++){const a=i*1.571+.4,s=Math.sin(a),k=Math.cos(a);curva(i?[[s*.015,.72,k*.015],[s*.085,.79,k*.085],[s*.08,.9,k*.08],[s*.03,.97,k*.03]]:[[s*.015,.72,k*.015],[s*.085,.79,k*.085],[s*.088,.83,k*.088]],.013,.007,m.ouro)}
  crist([0,.87,0],.115,.05,m.brasa,{rot:[0,.5,0]});crist([.03,.85,.03],.06,.026,m.brasa,{rot:[0,0,-.5]})})},
 tongs(m){lamin([0,.3,0],.2,.032,.01,m.lamina,{p:.5});cxa([0,.09,0],[.062,.013,.016],.006,m.ouro);cap([0,-.07,0],[0,.08,0],.018,.018,m.couro);eli([0,-.09,0],[.024,.022,.022],m.ouro)},
 needle(m){lamin([0,.62,0],.52,.017,.012,m.lamina,{p:.9});for(const k of[0,1,2])anel([0,.1,0],.062,.0065,m.ouro,{rot:[k*.75-.75,k*.6,0]});cap([0,-.1,0],[0,.1,0],.017,.017,m.couro);eli([0,-.12,0],[.027,.027,.027],m.ouro)},
 sledge(m){cap([0,-.5,0],[0,.68,0],.023,.023,m.madeira);cxa([0,.7,0],[.2,.11,.105],.022,m.metal);for(const k of[-1,1]){cxa([k*.19,.7,0],[.028,.122,.117],.012,m.ouro);cxa([k*.095,.7,0],[.012,.116,.111],.006,m.ouro)}cap([0,-.5,0],[0,-.42,0],.03,.03,m.metal)},
 bolt(m){cap([0,-.6,0],[0,.72,0],.018,.018,m.madeira);for(const[x,y,g]of[[0,1.0,0],[.062,.84,-.55],[-.062,.84,.55]])lamin([x,y,0],x?.13:.23,x?.026:.042,.012,m.lamina,{p:.25,rot:[0,0,g]});crist([0,.8,.0],.06,.026,m.brasa);cone([0,.7,0],.05,.022,.03,.006,m.ouro)},
 sling(m){cap([0,-.12,0],[0,.2,0],.02,.018,m.couro);for(const k of[-1,1])curva([[0,.2,0],[k*.05,.36,.02],[k*.055,.52,.03],[0,.62,.03]],.009,.008,m.couro);eli([0,.62,.03],[.055,.042,.05],m.couro);eli([0,.655,.03],[.036,.036,.036],m.brasa)},
 bellows(m){cap([0,-.12,0],[0,.14,0],.022,.022,m.madeira);cap([0,.14,0],[0,.62,0],.05,.036,m.ouro);for(const y of[.2,.34,.48])anel([0,y,0],.05,.011,m.metal);cone([0,.69,0],.07,.036,.07,.006,m.metal);eli([0,.74,0],[.05,.03,.05],m.brasa);eli([0,.24,-.09],[.065,.11,.065],m.metal,{k:.01})},
 montante(m){ARMV.espada(m,1.42)},
 sabre(m){for(let i=0;i<6;i++){const y=.16+i*.135,x=-.012*i*i*.42;lamin([x+.012,y+.05,0],.1,.04-.002*i,.011,m.lamina,{p:i===5?.1:2,rot:[0,0,.05*i]})}cxa([0,.09,0],[.08,.014,.02],.006,m.ouro);curva([[.075,.09,0],[.085,0,0],[.03,-.11,0]],.009,.009,m.ouro);cap([0,-.1,0],[0,.09,0],.018,.019,m.couro)},
 foice(m){cap([0,-.75,0],[0,.86,0],.02,.018,m.madeira);curva([[.05,.84,0],[-.1,.93,0],[-.3,.92,0],[-.5,.78,0],[-.62,.56,0]],.062,.004,m.lamina,{n:12,f:.16,k:.002});curva([[.05,.875,0],[-.1,.968,0],[-.3,.955,0],[-.49,.81,0]],.014,.008,m.metal,{n:9});cone([0,.83,0],.06,.03,.026,.006,m.metal)},
 besta(m){cxa([0,.16,0],[.026,.3,.03],.01,m.madeira);curva([[-.32,.3,.0],[-.18,.42,.0],[0,.46,.0],[.18,.42,.0],[.32,.3,.0]],.018,.018,m.metal);cap([-.32,.3,.01],[0,.14,.03],.004,.004,m.osso);cap([.32,.3,.01],[0,.14,.03],.004,.004,m.osso);cap([0,.14,.035],[0,.56,.035],.008,.008,m.madeira);crist([0,.58,.035],.035,.014,m.brasa)}});
const LONGA={arco:1,besta:1,sling:1,bellows:1,cajado:1}, DUASM={montante:-.2,sledge:.3,foice:.36,bolt:.34,machado:.22,cajado:0};
Object.assign(escudoV,{broquel:m=>escudoV.redondo(m),brasao(m){cxa([0,.05,0],[.2,.2,.02],.03,m.metal);osso([0,-.16,0],[0,0,.7854],()=>cxa([0,0,0],[.141,.141,.02],.02,m.metal));cxa([0,.05,.018],[.165,.165,.014],.02,m.capa);osso([0,-.14,.018],[0,0,.7854],()=>cxa([0,0,0],[.112,.112,.014],.015,m.capa));crist([0,.02,.04],.1,.045,m.ouro)},garra(){}});
/* ---------- os sete personagens ---------- */
const V_ALT={toco:1.12,trovejante:1.04};
/* espectro: E o que está vestido; w a arma na mão (ou nulo) */
function heroiV(cl,S,E,w,p){const P=S.p||['#ccc','#a88','#544'],K=S.c||P,R=S.r||P,M=S.m||P,Q=S.k||P,m={...BASE_M(),pele:mt(corT(P[1],.8,.85),'pele'),cabelo:mt(corT(K[1],.7,.8),'pelo'),peito:mt(corT(R[1],.6,.72),'pano'),manga:mt(corT(R[1],.5,.55),'pano'),perna:mt(corT(R[2],.4,1.1),'pano'),capa:mt(corT(Q[0],.55,.42),'pano'),metal:mt(corT(M[1],.28,.72),'aco'),ouro:mt(corT(M[1],.7,.85),'aco',{r:.3}),gola:mt('#75644e','pelo'),brasa:mt(S.a||'#8a4dff','brasa')},o={m};
 const RA=s=>RMAT(E[s]),ELMO=E.elmo;
 if(cl==='ardan'){Object.assign(o,{placa:1,malha:1,capa:1,gola:1,barba:1,cabelo:1,coroa:S.o?.topo==='faixa'?0:S.o?.topo==='inteira'?2:1,larg:1.05,gros:1.04,ombro:.9});m.metal=mt(corT(M[2],.2,1.15),'aco',{r:.42});if(S.o?.topo==='faixa'){o.placa=0;o.capuzCaido=1;o.faixa=1}m.manga=m.malha}
 else if(cl==='vesper'){Object.assign(o,{placa:1,tabardo:1,capa:1,ombro:1,brac:1,cabelo:1,trança:1,greva:1,larg:.95,gros:.92,chapeu:(m,s)=>{anel([0,.075*s,-.008*s],.104*s,.011*s,m.ouro,{alt:1.5});crist([0,.095*s,.1*s],.035*s,.014*s,m.brasa);for(const k of[-1,1])for(let i=0;i<3;i++)osso([k*(.105+i*.01)*s,(.08-i*.014)*s,(-.02-i*.03)*s],[-.6-i*.25,0,k*-.25],()=>lamin([0,.06*s,0],(.085-i*.016)*s,.022*s,.006,m.metal,{p:.2}))}})}
 else if(cl==='cinza'){Object.assign(o,{capuz:1,capa:1,faixa:1,lenco:1,larg:.94,gros:.9,curvo:.1});m.capuz=mt(corT(K[1],.4,.7),'pano');m.capa=m.capuz;m.lenco=mt(corT(Q[0],.8,.55),'pano');m.pele=mt('#6a4c3a','pele');m.olho=mt(S.a,'brasa');m.branco=mt('#1a1414','liso')}
 else if(cl==='ignacia'){Object.assign(o,{saia:.36,cabelo:1.5,larg:.9,gros:.86,fenda:.16,faixa:0,ombro:0,semPernas:0,chapeu:(m,s)=>{anel([0,.08*s,-.01*s],.108*s,.012*s,m.ouro,{alt:1.3});for(let i=0;i<7;i++){const a=i/7*6.283,h=.05+.035*((i*3)%4)/3;osso([Math.sin(a)*.108*s,.09*s,(Math.cos(a)*.108-.01)*s],0,()=>{cone([0,h*s,0],h*s,.017*s,.014*s,.004,m.cera);eli([0,(h*2+.022)*s,0],[.0095*s,.024*s,.0095*s],m.brasa)})}},extra:m=>{pano([0,.33,-.01],.14,.27,.13,m.capa,{e:.012,ab:.5});cxa([-.2,-.02,.06],[.06,.075,.028],.012,m.couro)}});m.cera=mt('#b9a47e','liso',{r:.45});m.cabelo=mt(corT(K[1],.6,.55),'pelo');m.capa=mt(corT(Q[1],.45,.7),'pano');m.peito=mt(corT(R[1],.42,.5),'pano');m.manga=m.peito;m.pele=mt(corT(P[1],.45,.78),'pele')}
 else if(cl==='toco')return golemV({m,pedra:mt(corT(P[1],.5,.85),'pedra'),alt:1.14,fogo:m.brasa,E,w},p);
 else if(cl==='ticao'){Object.assign(o,{faixa:1,capa:1,larg:.9,gros:.86,curvo:.08,semRosto:0,lenco:1,cabelo:.5,duasB:1,chapeu:(m,s)=>{/* pele de raposa sobre a cabeça */eli([0,.085*s,-.015*s],[.118*s,.085*s,.125*s],m.pelo_,{k:.01});cap([0,.09*s,.08*s],[0,.055*s,.165*s],.045*s,.018*s,m.pelo_,{k:.03});eli([0,.053*s,.178*s],[.012*s,.01*s,.01*s],m.breu);for(const k of[-1,1]){osso([k*.065*s,.15*s,-.01*s],[-.15,0,k*-.25],()=>cone([0,.03*s,0],.045*s,.034*s,.004,.003,m.pelo_,{k:.012}));eli([k*.034*s,.092*s,.112*s],[.009*s,.007*s,.008*s],m.breu)}},extra:m=>{pano([0,.32,-.03],.16,.3,.14,m.pelo_,{e:.02,ab:.9});curva([[0,-.02,-.14],[.03,-.2,-.24],[.05,-.42,-.27],[.04,-.6,-.22]],.05,.025,m.pelo_,{k:.03})}});m.pelo_=mt(corT(P[1],.6,.55),'pelo');m.capa=mt(corT(R[2],.6,1.2),'pano');m.pele=mt('#a87a58','pele');m.lenco=mt(corT(R[1],.5,.6),'pano')}
 else{/* a armadura acesa: vazia, com fogo dentro */const c=corT(HEROES[S.b||'trovejante'][2],.7,.62);m.metal=mt(c,'aco',{r:.42});m.ouro=mt(corT(HEROES[S.b||'trovejante'][4],.5,.7),'aco');m.breu=m.brasa;m.fenda=m.brasa;m.capa=mt(corT(HEROES[S.b||'trovejante'][3],.7,1),'pano');m.peito=mt('#17120f','couro');m.manga=m.malha;Object.assign(o,{placa:1,saiote:1,ombro:1.15,brac:1,greva:1,semRosto:1,elmo:'fechado',larg:1.05,gros:1.05,tabardo:0,extra:m=>{for(const y of[.27,.33,.39])eli([0,y,.152],[.075-.012*Math.abs(y-.33)*20,.009,.025],m.brasa)}})}
 /* por cima, o que a pessoa vestiu */
 if(E.peito){const r=RA('peito'),t=E.peito.t;m.metalP=r.metal;o.placa=t==='placa'?1:0;o.saiote=t==='placa'?1:0;o.ombro=t==='placa'?1.12:t==='escamas'?.95:.85;if(t==='escamas'){m.peito={...r.metal,t:TEX.escama,r:.4};o.malha=1;m.malha=m.peito}if(t==='cinta'){const ex=o.extra;m.peito=mt('#3a2517','couro');o.extra=(m,p)=>{ex&&ex(m,p);for(const y of[.14,.24,.34])cone([0,y,.004],.026,.182,.186,.01,r.metal);cap([-.15,.44,.1],[-.13,.1,.12],.022,.022,r.ouro,{f:.5});cap([.15,.44,.1],[.13,.1,.12],.022,.022,r.ouro,{f:.5})}}m.gemaP=r.brasa}
 if(E.botas){m.metalB=RA('botas').metal;o.greva=1;if(E.botas.t==='alada'){m.bota=mt('#2a1c14','couro')}}
 if(E.luvas){m.metalL=RA('luvas').metal;m.mao=m.metalL;o.brac=1;if(E.luvas.t==='garra'){m.garra=RA('luvas').lamina;if(!w)o.garra=1}}
 if(ELMO){const r=RA('elmo');o.coroa=0;o.chapeu=null;o.capuz=0;if(cl==='trovejante')o.elmo=0;if(ELMO.t==='coroa'){o.coroa=2;m.ouro=r.metal;o.cabelo=o.cabelo||1;if(cl==='trovejante')o.elmo='fechado'}else{const k=ELMO.t==='chifres'?'chifre':cl==='trovejante'?'fechado':'aberto';o.elmoM={...m,metal:r.metal,ouro:r.ouro};o.elmo=k;if(k!=='aberto')o.barba=o.barba?.8:0;if(k==='chifre')o.cabelo=0}}
 if(w){const r=RMAT(w),W=w.t,mm={...m,...r,madeira:m.madeira};o.arma=()=>(ARMV[W]||ARMV.poker)(mm);if(W==='arco'||W==='besta'){o.dirA=p=>p.t==='arma'||!p.t?[-.2,W==='arco'?.95:.2,W==='arco'?.3:1]:[0,W==='arco'?1:0,W==='arco'?0:1];o.giroA=0;if(W==='arco')o.maos=(q,d,e)=>q.t&&q.t!=='arma'?[[-.12,1.34,.62],[.1,1.36,q.t.startsWith('carga')?[.3,.1,-.12][+q.t[5]]:q.t.endsWith('0')?-.05:.32]]:[d,e]}
  if(!E.escudo&&W==='tongs')o.arma2=()=>ARMV.tongs(mm);if(!E.escudo&&DUASM[W]!=null&&DUASM[W])o.duas=DUASM[W]}
 if(E.escudo){const r=RA('escudo'),me={...m,...r};o.escudo=()=>escudoV[E.escudo.t](me)}
 return corpoV(o,p)}

/* ---------- golem: pedra, ferro ou cristal ---------- */
function golemV(o,p){const m=o.m,B=o.pedra,A=o.alt||1,E=o.E||{},a=p.a,an=a!=null,ata=p.t&&p.t!=='arma',gp=GOLPE[p.t]||GOLPE.arma,bob=an?-Math.abs(sinT(a))*.03:p.r?-.01:0,L=o.larg||1,F=o.fogo,bl=(c,r,g=0,q=.04)=>o.cristal?crist(c,Math.max(...r)*1.35,Math.min(r[0],r[2])*1.15,B,{rot:[g,g*2,g]}):(cxa(c,r,q*.5,B,{rot:[g*.4,g,g*.5],k:.012}),Math.min(...r)>.1&&cxa([c[0]+r[0]*(g>0?.22:-.22),c[1]+r[1]*.28,c[2]+r[2]*.2],[r[0]*.74,r[1]*.62,r[2]*.92],.012,B,{rot:[g*.4-.16,g*-1.3,g>0?.2:-.2],k:.006}));
 const tw=ata?gp[2]*.7:an?sinT(a)*.14:0,inc=ata?gp[3]*.8:.08,yp=(.72+bob)*A;
 for(const k of[-1,1]){const s=an?sinT(a+(k>0?0:.5)):0,c=an?Math.max(0,Math.cos((a+(k>0?0:.5))*6.2832)):0,P=[k*.19*L,.1+c*.12,s*.24+(ata?k*.16:0)],J=dobra([k*.15*L,yp,0],P,.33*A,.33*A,[k*.2,0,1]);bl(V3.m([k*.15*L,yp,0],J,.55),[.105,.17*A,.115],k*.15);bl(V3.m(J,P,.5),[.1,.16*A,.11],-k*.2);bl([P[0],.075+c*.12,P[2]+.045],[.12,.075,.17],0);if(E.botas)cxa(V3.m(J,P,.4).map((v,i)=>i===2?v+.1:v),[.085,.13,.03],.02,RARM[E.botas.r].metal);if(F&&!o.cristal)eli(J,[.075,.05,.09],F)}
 const RT=mpos([0,yp,0],[inc,tw,0]),X=q=>[0,1,2].map(i=>RT[i*4]*q[0]+RT[i*4+1]*q[1]+RT[i*4+2]*q[2]+RT[i*4+3]);
 osso([0,yp,0],[inc,tw,0],()=>{bl([0,.02,0],[.21*L,.12,.17],.1);if(F&&!o.cristal)eli([0,.2*A,0],[.2*L,.16,.15],F);bl([0,.24*A,.0],[.23*L,.11*A,.18],-.15);bl([-.14*L,.5*A,.0],[.2*L,.2*A,.21],.12);bl([.15*L,.49*A,.0],[.19*L,.21*A,.2],-.16);bl([0,.6*A,-.08],[.24*L,.14*A,.18],.05);
  if(F){eli([0,.45*A,.17],[.06,.075,.06],F);for(const k of[-1,1])cap([k*.02,.42*A,.2],[k*.13*L,.29*A,.17],.011,.004,F)}
  if(E.peito)cxa([0,.5*A,.19],[.22*L,.17,.03],.03,RMAT(E.peito).metal);
  if(o.miolo)o.miolo(m,p);
  osso([0,.74*A,.08],[-inc,-tw*.6,0],()=>{if(o.cabeca)return o.cabeca(m,p);bl([0,.06,0],[.115,.12,.125],.08);cxa([0,.055,.13],[.085,.02,.03],.006,m.breu,{menos:1});for(const k of[-1,1])eli([k*.045,.055,.105],[.021,.012,.018],F||m.brasa);if(!E.elmo)for(const[x,h]of[[-.06,.09],[0,.14],[.065,.08]])o.cristal?0:osso([x,.15,-.01],[0,x*4,x*-3],()=>cone([0,h*.4,0],h*.5,.035,.006,.004,B,{k:.012}));else elmoV(E.elmo.t==='chifres'?'chifre':'panela',{...m,...RARM[E.elmo.r]},1.32)});});
 let md=[-.5,.62,.12],me=[.5,.6,.14];if(an&&!ata){const s=sinT(a);md=[-.5,.6,.1-s*.2];me=[.5,.6,.1+s*.2]}if(ata){md=[gp[0][0]*1.15,gp[0][1]*.95,gp[0][2]*1.1];me=p.t==='alto0'||p.t==='alto1'?[-md[0],md[1],md[2]]:me}if(p.t==='contra')me=[.2,1.1,.45];const T={};
 for(const[k,Q]of[[-1,md],[1,me]]){const S=X([k*.36*L,.52*A,0]),H=[Q[0]*L,Q[1]*A,Q[2]],J=dobra(S,H,.32*A,.33*A,[k,-.3,-.4]),d=V3.s(H,S),l=V3.l(d),R=l>.63*A?S.map((v,i)=>v+d[i]*.63*A/l):H;bl(S,[.15,.14,.155],k*.3,.06);bl(V3.m(S,J,.62),[.09,.14*A,.095],k*.2);if(F&&!o.cristal)eli(J,[.075,.06,.075],F);mira_(J,R,()=>bl([0,.17*A,0],[.105,.17*A,.11],k*.15));bl(R,[.12,.11,.125],k*.4,.05);if(E.luvas)mira_(J,R,()=>cone([0,.2*A,0],.09,.15,.135,.02,RARM[E.luvas.r].metal));T[k<0?'md':'me']=R}
 const D=ata?gp[1]:[-.3,.62,.72];if(o.arma)alinha(T.md,D,()=>o.arma(m));if(o.w)alinha(T.md,D,()=>(ARMV[o.w.t]||ARMV.poker)({...m,...RMAT(o.w),madeira:m.madeira}));if(E.escudo)alinha([T.me[0]+.05,T.me[1],T.me[2]+.12],[.05,1,-.05],()=>escudoV[E.escudo.t]({...m,...RMAT(E.escudo)}))}
const mira_=(A,B,f)=>alinha(A,V3.s(B,A),f);
