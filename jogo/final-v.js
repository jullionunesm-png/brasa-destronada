/* Groundless King: os dois modelos do fim. Cérbero, o cão de três cabeças que guarda a ponte, e Lúcifer, dono do trono.
   Mesmas medidas de viloes-v.js: metros, pés em y=0, frente em +z. */
/* cabeça de mastim. b: boca de 0 a 1; i: -1 a caolha, 0 a dos chifres, 1 a da focinheira partida */
function cabCao(m,b,i){
 eli([0,.07,.0],[.185,.17,.21],m.c);eli([0,.12,-.1],[.15,.13,.16],m.c,{k:.05});cap([0,.05,.14],[0,.015,.43],.125,.088,m.c,{k:.06});eli([0,.05,.49],[.06,.045,.05],m.un,{k:.012});for(const s of[-1,1]){eli([s*.028,.042,.53],[.013,.013,.012],m.breu);
  eli([s*.118,.0,.05],[.075,.1,.13],m.c,{k:.07});cap([s*.035,.16,.2],[s*.15,.185,.1],.026,.03,m.d,{k:.03});
  if(i===-1&&s>0){eli([s*.105,.115,.165],[.038,.02,.024],m.cego);cap([s*.05,.23,.17],[s*.16,-.0,.16],.011,.008,m.cic,{k:.01})}else{eli([s*.105,.118,.165],[.042,.023,.03],m.breu,{k:.004});eli([s*.106,.118,.178],[.036,.019,.024],m.ol)}
  /* orelha rasgada, colada para trás */
  osso([s*.13,.2,-.06],[-.75,s*.25,s*-.55],()=>{lamin([0,.11,0],i===1&&s<0?.09:.16,.062,.018,m.c,{p:.45});lamin([0,.1,.012],.11,.036,.01,m.goma,{p:.45})});
  /* beiço erguido e presas de cima */
  curva([[s*.095,-.02,.2],[s*.1,.0,.32],[s*.06,-.005,.45]],.034,.026,m.d,{n:5,k:.02});cone([s*.066,-.09,.405],.082,.026,.002,.002,m.den,{rot:[3.05,0,s*.08]});for(let j=0;j<4;j++)cone([s*(.088-.002*j),-.062,.33-j*.055],.036,.016,.002,.002,m.den,{rot:[3.14,0,0]});cone([s*.022,-.058,.455],.028,.013,.002,.002,m.den,{rot:[3.14,0,0]});
  for(let j=0;j<3;j++)cap([s*(.03+.012*j),.115-.012*j,.3+.05*j],[s*(.085-.008*j),.075-.008*j,.29+.05*j],.012,.008,m.d,{k:.012})}
 eli([0,-.03,.24],[.08,.05,.2],m.fo);
 osso([0,-.06,.02],[.08+b*.62,0,0],()=>{cap([0,-.035,.06],[0,-.03,.4],.092,.058,m.c,{k:.05});eli([0,-.005,.24],[.066,.03,.17],m.goma);curva([[0,.02,.12],[0,.045,.28],[.02,.03,.42],[.03,-.02+.02*(1-b),.5]],.042,.022,m.lin,{n:6,f:.55});for(const s of[-1,1]){cone([s*.052,.065,.385],.066,.021,.002,.002,m.den);for(let j=0;j<4;j++)cone([s*.072,.036,.32-j*.055],.032,.014,.002,.002,m.den);cap([s*.03,-.09,.36],[s*.034,-.15,.33],.012,.003,m.d)}});
 if(i===0)for(const s of[-1,1]){curva([[s*.09,.2,-.02],[s*.2,.36,-.1],[s*.24,.52,-.3],[s*.17,.68,-.44]],.058,.007,m.ch,{n:9});for(let j=0;j<4;j++)anel([s*(.12+j*.028),.245+j*.05,-.035-j*.035],.05-j*.005,.008,m.br,{rot:[.7,0,s*-.7]})}
 else for(const s of[-1,1])curva([[s*.08,.2,-.06],[s*.13,.29,-.16],[s*.12,.34,-.3]],.032,.005,m.ch,{n:5});
 if(i===1){anel([0,.025,.29],.128,.016,m.fe,{rot:[1.5708,0,0],alt:1.5});cap([0,.155,.28],[0,.21,.02],.018,.018,m.fe);cap([-.13,.02,.28],[-.17,-.01,.04],.016,.016,m.fe);corr([[.125,-.03,.29],[.15,-.17,.27],[.13,-.3,.29]],5,.024,m.fe)}}
const mCao=()=>({c:mt('#2c2632','musc',{r:.42}),v:VE('#2a222c','#ff4a1c',1.05),d:mt('#17131c','pelo'),ju:mt('#3a3040','pelo'),goma:LI('#7a1624',.3),lin:LI('#a8283a',.25),den:LI('#f2e6c8',.2),ch:LI('#4a3a34',.35),un:LI('#141016',.22),breu:LI('#060408',.7),ol:LZ('#ffc23a'),cego:LI('#d8dce0',.2),cic:mt('#8a5a58','pele'),fo:LZ('#ff5a1a',.9),br:GV('#c08a3c',.24),fe:ACO('#6a6a78',.32),es:ES('#4a5a2c'),es2:ES('#8a8a48')});
/* a cabeça sozinha, de lado, para a mordida: 0 a caolha, 1 a dos chifres, 2 a da focinheira; b: boca aberta ou fechada */
const bocaV=(i,b)=>assaV(`Vbc${i}|${b}|${C}`,cvK()*2.1,()=>{const m=mCao();osso([0,.62,-.05],[b?-.22:.1,0,0],()=>{curva([[0,-.12,-.62],[0,-.02,-.36],[0,.02,-.1]],.13,.17,m.v,{n:4,k:.06});for(let r=0;r<2;r++)for(let j=0;j<5;j++){const g=(j-2)*.55;osso([Math.sin(g)*.16,.02+Math.cos(g)*.16,-.2-r*.17],[-1.2,0,-g],()=>cone([0,.07,0],.17,.05,.004,.003,j%2?m.ju:m.d,{k:.02}))}cabCao(m,b,i-1)})},{yaw:1.25});
Object.assign(FIG,{
/* 39. Cérbero: mastim de três cabeças, couro negro rachado, coleiras de bronze com a corrente arrebentada e cauda de serpente */
cerbero:p=>{const m=mCao(),an=p.a!=null,at=p.t&&p.t!=='arma',alto=at&&p.t.endsWith('0'),w=(p.a??0)*6.28,bob=an?Math.abs(Math.sin(w))*.05:p.r?.018:0,Y=1.1+bob;
 osso([0,Y,0],[alto?-.26:at?.15:0,0,0],()=>{
  cap([0,.06,.34],[0,.0,-.5],.37,.28,m.v,{k:.1});eli([0,.06,.42],[.42,.46,.38],m.v,{k:.1});eli([0,.3,.3],[.34,.2,.34],m.c,{k:.1});eli([0,-.18,.52],[.24,.24,.2],m.c,{k:.08});eli([0,.06,-.6],[.31,.36,.34],m.v,{k:.1});
  for(const s of[-1,1])for(let i=0;i<5;i++){const z=.12-i*.12,r=.345-i*.022;curva([[s*r*.72,.24-i*.02,z],[s*r*1.03,.02,z-.03],[s*r*.7,-.24+i*.015,z+.02]],.022,.012,m.c,{n:4,k:.03})}
  /* juba de pelo duro e espinhos de osso no dorso */
  for(let r=0;r<3;r++)for(let i=0;i<9;i++){const g=(i-4)*.36,z=.36-r*.17;osso([Math.sin(g)*(.33-.03*r),.17+Math.cos(g)*.27,z],[-1.15-.12*(i%2),0,-g*.9],()=>cone([0,.09,0],.17+.05*((i+r)%3),.062,.004,.003,i%3?m.d:m.ju,{k:.03}))}
  for(let i=0;i<7;i++)cone([0,.42-i*.032+(i<2?.05:0),.14-i*.15],.13-.008*i,.038,.004,.003,m.ch,{rot:[-.75,0,0]});
  /* patas da frente */
  for(const k of[-1,1]){const s=an?Math.sin(w+(k>0?0:3.14)):0,h=an?Math.max(0,Math.cos(w+(k>0?0:3.14)))*.16:0,er=alto&&k<0?.62:0,S=[k*.3,.02,.42],F=[k*.35,-Y+.09+h+er,.46+s*.27+(at&&k<0?(alto?.42:.5):0)],J=dobra(S,F,.54,.56,[k*.2,0,-1]);eli(S,[.19,.3,.24],m.c,{k:.025});cap(S,J,.17,.105,m.v,{k:.03});cap(V3.m(S,J,.3).map((v,i)=>v+(i===2?.07:0)),V3.m(S,J,.85).map((v,i)=>v+(i===2?.05:0)),.115,.075,m.c,{k:.012});cap(V3.m(S,J,.35).map((v,i)=>v-(i===2?.08:0)),V3.m(S,J,.9).map((v,i)=>v-(i===2?.03:0)),.105,.07,m.c,{k:.012});cap(J,F,.082,.07,m.c,{k:.02});cap(J,V3.m(J,F,.5).map((v,i)=>v+(i===2?.02:0)),.115,.075,m.c,{k:.014});cone(J.map((v,i)=>v+(i===2?-.1:0)),.09,.04,.004,.003,m.ch,{rot:[-1.75,0,0]});mira_(J,F,()=>{const l=V3.l(V3.s(F,J));for(const u of[.5,.62])anel([0,l*u,0],.1,.022,m.br);if(k>0)corr([[.1,l*.6,0],[.16,l*.78,.05],[.14,l*.95,.1]],5,.03,m.fe)});pataC(m,F,1.15)}
  /* patas de trás, com jarrete */
  for(const k of[-1,1]){const s=an?Math.sin(w+(k>0?3.14:0)):0,h=an?Math.max(0,Math.cos(w+(k>0?3.14:0)))*.14:0,S=[k*.23,.02,-.6],F=[k*.31,-Y+.09+h,-.72+s*.27-(at&&!alto?.12:0)],K=[k*.32,-.42+h*.4,-.4+s*.12],H=[k*.31,-Y+.44+h*.9,F[2]-.2];eli(S,[.19,.31,.28],m.c,{k:.025});cap(S,K,.19,.115,m.v,{k:.03});cap(V3.m(S,K,.25).map((v,i)=>v+(i===0?k*.05:i===2?.06:0)),V3.m(S,K,.85).map((v,i)=>v+(i===0?k*.03:i===2?.04:0)),.13,.08,m.c,{k:.012});cap(K,H,.095,.056,m.c,{k:.02});cap(K,V3.m(K,H,.5).map((v,i)=>v-(i===2?.03:0)),.115,.07,m.c,{k:.012});cap(H,F,.07,.07,m.c,{k:.02});cone([H[0],H[1]+.03,H[2]-.06],.07,.035,.004,.003,m.ch,{rot:[-1.9,0,0]});pataC(m,F,1)}
  /* cauda: serpente de boca aberta */
  const sw=an?Math.sin(w)*.12:p.r?.04:0,R=[[0,.1,-.82],[.05+sw,.02,-1.12],[.22+sw,.24,-1.36],[.1+sw,.58,-1.42],[-.08+sw,.82,-1.24],[-.02+sw,.96,-1.02]];curva(R,.1,.055,m.es,{n:13});for(let i=1;i<12;i++){const q=suave(R,12)[i];cone([q[0],q[1]+.06,q[2]-.04],.045,.02,.002,.002,m.es2,{rot:[-.8,0,0]})}osso(R[5],[.15,0,0],()=>{eli([0,.02,.08],[.085,.058,.13],m.es,{k:.03});osso([0,-.02,.03],[at?.75:.35,0,0],()=>{eli([0,-.015,.08],[.06,.024,.1],m.es2);cap([0,.01,.1],[.0,.0,.25],.007,.004,m.lin)});for(const s of[-1,1]){eli([s*.06,.045,.12],[.02,.016,.022],m.ol);cone([s*.035,-.03,.17],.04,.009,.001,.001,m.den,{rot:[3,0,0]})}});
  /* três pescoços, três coleiras, três cabeças */
  for(const i of[-1,1,0]){const re=p.r?.03*i:an?Math.sin(w+i*1.3)*.05:0,av=at?(alto?-.1:.2):0,B=[i*.2,.26,.52],P=[i*.5,(i?.52:.8)+re+(alto?.12:at?-.1:0),(i?.8:.86)+av];curva([B,[i*.33,i?.42:.58,(B[2]+P[2])/2+.03],P],.25,.18,m.v,{n:4,k:.07});
   for(let j=0;j<5;j++){const g=(j-2)*.55;osso([P[0]*.82+B[0]*.18+Math.sin(g)*.17,(P[1]*.75+B[1]*.25)+Math.cos(g)*.17,P[2]*.72+B[2]*.28],[-1.2,0,-g],()=>cone([0,.06,0],.13,.05,.004,.003,j%2?m.ju:m.d,{k:.02}))}
   osso([(B[0]+P[0])/2+i*.02,(B[1]+P[1])/2+(i?.03:.05),(B[2]+P[2])/2+.03],0,()=>alinha([0,0,0],V3.s(P,B),()=>{anel([0,0,0],.225,.036,m.br,{alt:1.5});aoRedor(9,.258,()=>cone([0,0,.03],.05,.022,.002,.002,m.fe,{rot:[1.5708,0,0]}))}));
   osso(P,[.12+(alto?-.3:at?.12:0)+re,i*.42,i*-.1],()=>osso([0,0,.02],0,()=>{MV[MV.length-1]=MV[MV.length-1].map((v,j)=>j%4===3?v:v*1.16);cabCao(m,at?(alto?1:.12):i?.42:.28,i)}))}
  corr([[0,.02,.86],[-.06,-.3,.95],[.04,-.6,.98]],8,.04,m.fe)})},
/* 40. Lúcifer: o anjo que caiu. Armadura negra gravada a ouro, seis asas (duas brancas, duas queimadas, duas só de osso), auréola partida e a espada da estrela da manhã */
lucifer:p=>{const at=p.t&&p.t!=='arma',alto=at&&p.t.endsWith('0');return corpoV({m:cM({pele:['#e2c4b0','pele'],cabelo:['#ecdcae','pelo'],peito:['#1a1420','pano'],manga:['#1c1622','pano'],perna:['#17121c','pano'],bota:GV('#2a2230',.24,1.2),metal:GV('#2c2434',.2,1.1),metalL:GV('#30283a',.2,1.1),saia:BR('#3a0c18','#d8a040',.9),capa:BR('#1c0a14','#a8203a',.8),couro:['#2a1218','couro'],ouro:ACO('#f0c050',.14),mao:GV('#3a3040',.2),olho:LZ('#ffd24a'),branco:LI('#fff4d8',.2),labio:mt('#8a3a40','pele'),br:mt('#f6eeda','pelo'),br2:mt('#d8bc84','pelo'),qu:mt('#2a2028','pelo'),qu2:mt('#5a2420','pelo'),osso:LI('#d8c8a4',.35),est:LZ('#fff0a8'),luz:LZ('#ffc23a'),lam:LZ('#ffe9a0',.75),ch:LI('#1a1218',.18),fer:LZ('#ff5a2a')}),larg:1.1,gros:.98,alt:1.26,placa:1,saiote:1,greva:1,brac:1,ombro:1.32,saia:.44,fenda:1.5,cabelo:2.1,cab:1.06,bravo:1.1,queixo:-.03,
  chapeu:(m,s)=>{for(const k of[-1,1]){curva([[k*.062,.085,.045],[k*.125,.17,.03],[k*.15,.27,-.06],[k*.095,.36,-.15]].map(v=>v.map(x=>x*s)),.03*s,.004*s,m.ch,{n:9});for(let i=0;i<3;i++)anel([k*(.08+i*.02)*s,(.108+i*.026)*s,(.04-i*.008)*s],.028*s,.005*s,m.ouro,{rot:[.3,0,k*-.7]});curva([[k*.09,.03,-.02],[k*.115,-.12,.0],[k*.13,-.27,.05]].map(v=>v.map(x=>x*s)),.028*s,.01*s,m.cabelo,{n:7,k:.02});eli([k*.036*s,.012*s,.108*s],[.018*s,.008*s,.008*s],m.olho)}
   /* diadema com a estrela */
   cone([0,.07*s,-.005*s],.008*s,.108*s,.106*s,.003,m.ouro);crist([0,.085*s,.112*s],.036*s,.013*s,m.est);
   /* auréola partida em cinco pedaços */
   osso([0,.15*s,-.17*s],[1.42,0,0],()=>{for(let i=0;i<5;i++){const a=i*1.2566+.25,A=[],R=(i===3?.37:.33)*s;for(let j=0;j<5;j++){const g=a+j*.24;A.push([Math.sin(g)*R,i===3?.03:0,Math.cos(g)*R])}curva(A,.0095*s,.0095*s,m.luz,{n:6,k:0});for(let j=0;j<3;j++){const g=a+.12+j*.36;osso([Math.sin(g)*R,0,Math.cos(g)*R],[1.5708,0,-g],()=>lamin([0,.055*s,0],(j===1?.1:.06)*s,.014*s,.007*s,m.ouro,{p:.1}))}}})},
  extra:m=>{const ab=alto?.3:at?-.12:p.r?.04:p.a!=null?Math.sin(p.a*6.28)*.07:0;
   /* estrela rachada no peito */
   osso([0,.45,.165],[-.12,0,0],()=>{for(let i=0;i<4;i++)osso([0,0,0],[0,0,i*.7854],()=>crist([0,0,.004],i%2?.06:.1,.013,i%2?m.luz:m.est));anel([0,0,0],.066,.007,m.ouro,{rot:[1.5708,0,0]})});raioV([[.02,.4,.17],[.06,.33,.168],[.045,.26,.165],[.09,.18,.15]],.009,m.fer);raioV([[-.03,.5,.16],[-.09,.53,.13],[-.14,.49,.12]],.008,m.fer);
   for(const k of[-1,1]){for(let i=0;i<3;i++)osso([k*(.2+.035*i),.64-.015*i,-.03],[-.2,0,k*(-.35-.25*i)],()=>lamin([0,.06,0],.12-.02*i,.026,.01,i%2?m.ouro:m.metal,{p:.2}));
    asaL(m,k,[k*.1,.5,-.15],[.92,.62+ab],[1.62,1.18+ab*1.8],13,.66,[m.br,m.br2,m.br],0);
    asaL(m,k,[k*.1,.34,-.17],[.98,.2+ab*.7],[1.74,.36+ab*1.4],12,.56,[m.qu,m.qu2,m.qu],1);
    asaL(m,k,[k*.09,.18,-.16],[.72,-.16+ab*.4],[1.26,-.3+ab],8,.44,[m.osso,m.osso,m.osso],2)}},
  maos:MAO2([-.46,1.0,.3],[.42,.98,.16],p.t==='trono'?[.5,.72,.3]:[.5,1.12,-.12]),dirA:DIRA([-.32,.95,.3]),arma:m=>{cap([0,-.2,0],[0,.14,0],.019,.021,m.couro);for(let i=0;i<4;i++)anel([0,-.15+i*.075,0],.022,.006,m.ouro);crist([0,-.27,0],.07,.03,m.est);for(let i=0;i<4;i++)osso([0,.18,0],[0,0,i*.7854],()=>crist([0,0,0],i%2?.1:.19,.026,i%2?m.est:m.ouro));eli([0,.18,0],[.042,.042,.036],m.est);lamin([0,.86,0],.66,.052,.013,m.lam,{p:.2});lamin([0,.74,0],.5,.017,.02,m.ouro,{p:.15});for(const k of[-1,1])osso([k*.05,.27,0],[0,0,k*-.55],()=>lamin([0,.09,0],.13,.022,.01,m.ouro,{p:.1}))}},p)}});
/* pata com garras */
function pataC(m,F,q){osso(F,0,()=>{eli([0,-.015,.05*q],[.125*q,.08,.17*q],m.c,{k:.03});for(let i=-1.5;i<2;i++){eli([i*.058*q,-.03,.18*q],[.036*q,.045,.06*q],m.c,{k:.015});curva([[i*.06*q,-.02,.225*q],[i*.064*q,-.035,.29*q],[i*.064*q,-.075,.325*q]],.021*q,.004,m.un)}})}
/* asa de anjo. O raiz, E cotovelo e P ponta em [x,y]; n penas; tp: 0 inteira, 1 queimada, 2 só osso */
function asaL(m,k,O,E,P,n,L,M,tp){const J=[k*E[0]*.62,E[1]+.12,-.34],T=[k*P[0]*.82,P[1],-.42],C_=suave([O,J,T],14),b=tp===2?m.osso:M[0];curva([O,J,T],tp===2?.034:.055,tp===2?.014:.022,b,{n:6});
 if(tp===2){eli(J,[.045,.045,.045],b);for(let i=0;i<n;i++){const u=.12+.88*i/(n-1),q=C_[Math.round(u*14)],a=-2.95+u*1.45,l=L*(.75+.5*u),d=[k*-Math.sin(a)*l,Math.cos(a)*l];curva([q,[q[0]+d[0]*.5,q[1]+d[1]*.5,q[2]-.05],[q[0]+d[0],q[1]+d[1],q[2]+.02]],.016,.003,b,{n:4});if(i%2)crist([q[0]+d[0]*.55,q[1]+d[1]*.55,q[2]-.05],.05,.012,m.fer)}return}
 for(let c=0;c<3;c++)for(let i=0;i<n-c;i++){const u=.08+.92*(i+c*.5)/(n-1),q=C_[Math.min(14,Math.round(u*14))],a=-2.98+u*(1.75-.12*c),l=L*[1,.62,.36][c]*(.7+.55*u)*(tp===1&&(i*7+c)%5===0?.6:1);osso([q[0],q[1],q[2]+.022*c-.004*(i%2)],[-.05,0,k*-(-a)],()=>lamin([0,l*.5,0],l*.56,(.062-.008*c)*(1+.25*u),.0085,M[(i+c)%3],{p:.55}));if(tp===1&&c===0&&i%3===1){const d=[k*-Math.sin(a)*l,Math.cos(a)*l];eli([q[0]+d[0],q[1]+d[1],q[2]],[.018,.026,.012],m.fer)}}}
Object.assign(BUSTO,{cerbero:[1.72,1.85],lucifer:[1.98,1.55,.05]});
/* Lúcifer no trono de Ardan, com a Rainha Geada sentada no colo: só aparece na conversa antes da última luta */
GOLPE.trono=[[-.42,.82,.42],[0,-1,.08],-.05,-.1,{y:-.33,pe:[[-.24,.07,.62],[.2,.07,.6]]}];
GOLPE.colo=[[-.2,.86,.42],[0,1,0],.5,-.04,{y:0,me:[.34,1.02,.34]}];
FIG.trono=p=>{const m={pe:PD('#3a3450'),pe2:PD('#544a70'),ou:ACO('#e0b050',.2),al:mt('#6a1430','pano'),g:GL('#8ad4ff'),g2:GL('#d4f2ff'),am:LZ('#b060ff'),ne:mt('#f4faff','pelo'),sa:BR('#2a66b0','#d8f6ff',.8),luz:LZ('#c8faff')},D=.34;
 /* degraus */
 for(let i=0;i<2;i++){cxa([0,D*(.25+.5*i),.12-.12*i],[1.25-.2*i,D*.25,.95-.16*i],.02,i?m.pe2:m.pe);cxa([0,D*(.48+.5*i),1.06-.28*i],[1.25-.2*i,.014,.012],.004,m.ou)}
 osso([0,D,0],0,()=>{
  /* assento, braços e encosto */
  cxa([0,.24,-.08],[.5,.24,.42],.03,m.pe);cxa([0,.5,-.06],[.44,.05,.4],.03,m.al);
  for(const k of[-1,1]){cxa([k*.56,.4,-.06],[.09,.4,.4],.03,m.pe2);cxa([k*.56,.82,-.04],[.11,.035,.44],.02,m.ou);eli([k*.56,.84,.42],[.1,.085,.08],m.ou);crist([k*.56,.84,.5],.05,.035,m.am);cap([k*.56,.1,-.5],[k*.56,2,-.61],.1,.075,m.pe,{k:.02});for(const y of[.9,1.4,1.85])anel([k*.56,y,-.55-.03*y],.1,.02,m.ou);cone([k*.56,2.14,-.62],.18,.09,.01,.01,m.ou)}
  cxa([0,1.1,-.56],[.5,.85,.08],.03,m.pe2,{rot:[-.05,0,0]});cxa([0,1.1,-.48],[.4,.72,.03],.03,m.al,{rot:[-.05,0,0]});
  for(let i=0;i<7;i++){const x=(i-3)*.16,h=.42-.07*Math.abs(i-3);lamin([x,1.9+h*.55,-.62],h,.075,.03,i%2?m.pe2:m.ou,{p:.3})}crist([0,2.08,-.56],.15,.085,m.am);
  /* gelo de Geada tomando o trono */
  for(let i=0;i<14;i++){const k=i%2?1:-1,q=i>>1;crist([k*(.66+.05*(q%3)),.12+q*.27,-.5+.07*(q%2)],.24+.06*(q%3),.06,q%2?m.g:m.g2,{rot:[-.15,0,k*(-.35-.12*(q%3))]})}
  for(let i=0;i<9;i++)crist([(i-4)*.25,.02,.62+.1*(i%2)],.09+.03*(i%3),.035,i%2?m.g:m.g2,{rot:[.3*(i%2),0,(i-4)*-.09]});
  osso([-.17,0,0],0,()=>FIG.lucifer({t:'trono'}));
  /* Geada de lado, sobre a perna esquerda dele, com o vestido caindo até o degrau */
  osso([.23,-.1,.26],[0,-.72,0],()=>{FIG.rainha({t:'colo'});const y=.985;
   cap([0,y-.03,0],[0,y-.05,.4],.185,.15,m.sa,{k:.05});osso([0,y-.42,.47],[-.12,0,0],()=>pano([0,0,0],.4,.3,.17,m.sa,{e:.02}));eli([0,y-.05,.42],[.17,.11,.12],m.sa,{k:.05});
   for(let i=0;i<13;i++){const g=i*.4833;eli([Math.sin(g)*.29,y-.8,.5+Math.cos(g)*.25],[.075,.04,.07],m.ne,{k:.03});if(i%2)crist([Math.sin(g)*.27,y-.68,.5+Math.cos(g)*.23],.12,.03,m.g2,{rot:[Math.cos(g)*-.3,0,Math.sin(g)*.3]})}})})};
BUSTO.trono=[1.71,2.1,.02];
