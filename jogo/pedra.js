/* Coroa Partida: piso e muralhas com relevo e luz, feitos na placa de vídeo. lajota(modo,x,y,w,h) pinta um retângulo (em blocos) no g atual.
   modo 0 piso, 1 face de muralha, 2 topo de muralha. Sem WebGL2, quem chama usa o desenho antigo. */
const FS_PED=`#version 300 es
precision highp float;uniform vec2 O;uniform float K,HP;uniform int modo,re;uniform vec3 A,B,D;uniform sampler2D N,GE;uniform vec2 GT;uniform float sd;out vec4 o;
float n1(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return textureLod(N,(i+f+.5)/256.,0.).r;}
float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7))+sd)*43758.5453);}
/* x: distância da junta, yz: pedaço */
vec3 lajes(vec2 p){float hh=modo==1?.44:modo==2?.8:1.,W=modo==1?1.6:re==3||re==6?2.:modo==2?1.7:2.4;p+=(vec2(n1(p*1.7),n1(p*1.7+50.))-.5)*(re==3||re==6?0.:.07);
 float r=floor(p.y/hh),x=p.x/W+hs(vec2(r,3.))*.9,c=floor(x),k=.34+.32*hs(vec2(c,r)),f=fract(x);float id=step(k,f),e=min(f<k?min(f,k-f):min(f-k,1.-f),1.)*W,v=fract(p.y/hh);return vec3(min(e,min(v,1.-v)*hh),c*2.+id,r);}
/* dois tons de ruído, sem grão: é o que dá cara de pincelada */
float fl(vec2 p){return n1(p)*.68+n1(p*2.1+17.)*.32;}
/* tom de pincel: degraus macios em vez de degradê contínuo */
float pin(float v,float k){float x=v*k,i=floor(x);return(i+smoothstep(.38,.62,x-i))/k;}
float alt(vec2 p,out vec3 q,out float raio){q=lajes(p);bool ch=re==3||re==6;float a=hs(q.yz+7.),w=(ch?.05:.085)*(.7+.75*n1(p*3.1+q.yz)),h=smoothstep(.008,.02+w,q.x);h=h*(2.-h)*.5;
 raio=0.;if(!ch){vec2 u=p+vec2(fl(p*2.),fl(p*2.+30.))*.7;float z=abs(n1(u*1.05+q.yz*3.)-.5);raio=(1.-smoothstep(.002,.013,z))*step(.8,a)*smoothstep(.0,.12,q.x);h-=raio*.2;h+=(pin(fl(p*1.7+q.yz*5.),5.)-.5)*(re==1||re==7?.05:.13);}
 else{vec2 u=abs(fract(p*2.)-.5);if(q.x<.16&&q.x>.05){vec2 z=(fract(p*4.)-.5);h+=smoothstep(.2,.12,length(z))*.16;}}
 h+=(a-.5)*.08;
 if(modo==0&&(re==5||re==2||re==4)){float s=smoothstep(.50,.60,fl(p*.42+9.)+(fl(p*3.)-.5)*.2);float on=re==5?.44+.035*sin(p.x*5.+p.y*11.+fl(p)*8.):.42+.12*(n1(p*6.)-.4);h=mix(h,max(h,on),s);}
 return h;}
/* onde a sala tem mato, areia ou lodo */
float mancha(vec2 p){return smoothstep(.55,.61,fl(p*.42+9.)+(fl(p*3.+3.)-.5)*.3);}
/* folhas plantadas em fileiras, da frente para trás. x: cobre o ponto, y: altura na folha (0 pé, 1 ponta), z: sorteio da folha */
vec3 folhas(vec2 p,float ralo){const vec2 g=vec2(.052,.085);float r0=floor(p.y/g.y);
 for(int j=3;j>=0;j--){float r=r0+float(j),x0=floor(p.x/g.x);for(int i=-1;i<=1;i++){vec2 id=vec2(x0+float(i),r);float a=hs(id+.5),b=hs(id+71.);vec2 pe=(id+vec2(.2+.6*a,.9+.1*b))*g;float tufo=smoothstep(ralo,ralo+.05,n1(pe*1.9+40.)*.75+n1(pe*5.+8.)*.25),m=max(re==2||re==4?mancha(pe):0.,tufo);if(m<.3+.5*b)continue;
  float H=(.15+.13*a)*(.6+.4*m)*(re==4?.8:1.),u=(pe.y-p.y)/H;if(u<0.||u>1.)continue;float l=(b-.5)*.15,w=.021*(1.-u*u);if(abs(p.x-pe.x-l*u*u)<w)return vec3(1.,u,b);}}return vec3(0.);}
/* gelo: cristais (distância entre as duas sementes mais próximas) em duas escalas, trinca funda, bolhas presas e beira de neve com espessura */
vec4 vor(vec2 p){vec2 i=floor(p),f=fract(p);float a=9.,b=9.;vec2 ida=vec2(0.),ra=vec2(0.);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),o=g+.1+.8*vec2(hs(i+g),hs(i+g+37.))-f;float d=dot(o,o);if(d<a){b=a;a=d;ida=i+g;ra=o;}else if(d<b)b=d;}return vec4(sqrt(b)-sqrt(a),hs(ida+11.),ra);}
float bg(vec2 p){float m=0.;for(int i=0;i<4;i++){vec2 o=vec2(float(i&1),float(i>>1))-.5;m+=texture(GE,(p+o*.36)/GT).r;}return m*.25+(fl(p*2.1)-.5)*.34+(n1(p*8.)-.5)*.10;}
vec4 gelo(vec2 p){float k=(bg(p)-.42)*3.2;if(k<-.5)return vec4(0.);float so=smoothstep(-.5,0.,k)*.55;if(k<0.)return vec4(vec3(.004,.008,.02)*so,so);
 vec2 e=vec2(.03,0.);vec2 dn=vec2(bg(p+e.xy)-bg(p-e.xy),bg(p+e.yx)-bg(p-e.yx))*7.;
 vec2 w=p+(vec2(fl(p*1.3),fl(p*1.3+40.))-.5)*.7;vec4 A1=vor(w*.62),A2=vor(w*1.75+9.);
 vec3 c=mix(vec3(.010,.055,.125),vec3(.045,.23,.36),pin(fl(p*.55+3.)*.8+A1.y*.35,5.));
 c*=.82+.36*A2.y;c+=vec3(.03,.10,.13)*step(.62,A1.y)*pin(fl(p*3.+A1.y*9.),3.);
 /* planos de fratura: facetas claras de um lado só */
 float fc=clamp(dot(normalize(A1.zw+.001),vec2(-.6,-.8)),0.,1.);c+=vec3(.05,.15,.19)*fc*smoothstep(.5,.0,A1.x)*(.4+.6*n1(p*5.));
 float t1=1.-smoothstep(.006,.022,A1.x),t2=(1.-smoothstep(.006,.030,A2.x))*step(.55,hs(floor(w*.9)));vec4 S1=vor((w+vec2(.05,.07))*.62);float fd=1.-smoothstep(.01,.10,S1.x);
 c=mix(c,vec3(.10,.36,.48),fd*.5);c=mix(c,vec3(.62,.86,.95),t1*.85);c=mix(c,vec3(.36,.66,.78),t2*.55);
 vec2 bq=fract(p*6.)-.5,bi=floor(p*6.);float br=.10+.16*hs(bi),bo=length(bq-(vec2(hs(bi+3.),hs(bi+5.))-.5)*.5);float bn=step(.80,hs(bi+9.))*step(.52,fl(p*.9+70.));c=mix(c,vec3(.50,.78,.88),bn*(smoothstep(br*.5,br*.45,abs(bo-br*.7)*1.6)*.0+smoothstep(br,br-.05,bo)*smoothstep(br-.16,br-.02,bo))*.8);
 /* reflexo duro, em faixas */float rf=n1(vec2(p.x*.9+p.y*1.9,3.))*.6+n1(vec2(p.x*2.2+p.y*4.7,9.))*.4;c+=vec3(.12,.22,.26)*smoothstep(.62,.66,rf)*(.5+.5*A2.y);
 /* neve na beira, com luz de um lado e sombra do outro */float nv=1.-smoothstep(.30,.44,k+(n1(p*13.)-.5)*.22+(fl(p*3.)-.5)*.3);float lz=clamp(.62+dot(dn,vec2(.55,.65)),.18,1.2);vec3 ne=mix(vec3(.16,.27,.48),vec3(.62,.74,.86),lz)*(.86+.2*pin(fl(p*9.),3.));
 /* escuro de propósito: o aviso vermelho precisa ler por cima */c*=.55*mix(.45,1.,smoothstep(.36,.62,k));c=mix(c,ne,nv);return vec4(pow(max(c,0.),vec3(.4545)),1.);}
void main(){vec2 p=O+vec2(gl_FragCoord.x,HP-gl_FragCoord.y)/K;if(modo==3){o=gelo(p);return;}vec3 q,q2;float ra,r2,e=max(1.3/K,.009),h=alt(p,q,ra),hx=alt(p+vec2(e,0.),q2,r2),hy=alt(p+vec2(0.,e),q2,r2);
 float a=hs(q.yz+7.),a2=hs(q.yz+31.),a3=hs(q.yz+53.);
 vec3 n=vec3(-(hx-h)/e*.15,-(hy-h)/e*.15,1.);n.xy+=(vec2(a2,a3)-.5)*.34;/* cada pedra um pouco tombada: planos limpos de luz */n=normalize(n);if(modo==1)n=normalize(n+vec3(0.,.12,0.));
 vec3 L=normalize(vec3(-.55,-.62,.75));
 /* cor viva: afasta do cinza antes de pintar */
 vec3 c=mix(A,B,.08+.34*a);float cz=dot(c,vec3(.3,.59,.11));c=max(mix(vec3(cz),c,1.42),0.)*1.36;
 float tp=pin(fl(vec2(p.x*1.1+p.y*.5,p.y*2.1-p.x*.4)+q.yz*3.),4.);c*=.74+.52*tp;c=mix(c,c*vec3(1.16,1.02,.82),a2*.55);c=mix(c,c*vec3(.86,1.,1.14),a3*.4);
 /* pinceladas finas e lascas: o detalhe nítido que o grão dava, sem o grão */
 vec2 pt=vec2(p.x*7.+p.y*3.,p.y*30.-p.x*5.)+q.yz*9.;float pl=smoothstep(.60,.66,n1(pt)),pe_=smoothstep(.62,.68,n1(pt*1.3+50.)),la=smoothstep(.74,.77,n1(p*7.+q.yz*3.));c*=1.+pl*.17-pe_*.15-la*.22;
 /* tom largo: trechos gastos e trechos encardidos quebram o piso igual de ponta a ponta */if(modo==0){float lw=fl(p*.19+sd*.7+30.);c*=mix(vec3(.62,.64,.74),vec3(1.16,1.12,1.04),smoothstep(.30,.68,lw+(tp-.5)*.12));}
 float ro=.6,sp=.08;
 if(re==1||re==7){float v=abs(fl(p*1.1+q.yz*4.+fl(p*2.3)*1.2)-.47);c=mix(c,D*.45+c*.8,(1.-smoothstep(.006,.03,v))*.5);ro=.2;sp=.36;}
 if(re==3||re==6){float f=smoothstep(.57,.63,fl(vec2(p.x*1.5,p.y*.8)+20.)+(n1(vec2(p.x*11.,p.y*3.))-.5)*.26+(.1-min(q.x,.1))*.9);c=mix(c,(re==3?vec3(.30,.115,.045):vec3(.085,.06,.15))*(.7+.6*tp)*(1.+pl*.4-la*.3),f*.5);ro=.35;sp=.24*(1.-f*.7);}
 if(re==0){float f=smoothstep(.56,.62,fl(p*.7+60.)+h*.12+(fl(p*4.)-.5)*.2);c=mix(c,vec3(.50,.62,.78),f*.42);sp=.2;}
 if(modo==0||modo==1){float s=mancha(p),jt=1.-smoothstep(.02,.07+.07*n1(p*5.),q.x);
  if(re==2)c=mix(c,vec3(.045,.085,.02)*(.7+.6*tp),max(s,jt*.75));if(re==5&&modo==0)c=mix(c,mix(vec3(.40,.27,.11),vec3(.56,.40,.18),pin(fl(p*3.),4.)),max(s*.94,jt*.8));if(re==4){c=mix(c,vec3(.02,.075,.07)*(.7+.6*tp),max(s*.75,jt*.7));ro=.2;sp=.3;}}
 vec3 fo=vec3(0.);if(modo==0&&re!=3&&re!=6)fo=folhas(p,re==2?.66:re==4?.72:.775);
/* fio de metal incrustado e pedra polida, no piso */
 float mt=0.;if(modo==0&&re!=2&&re!=3&&re!=4&&re!=6){vec2 z=mod(p+vec2(1.,.5),4.)-2.;float lo=abs(abs(z.x)+abs(z.y)-1.55),cr=min(abs(z.x),abs(z.y));mt=max(1.-smoothstep(.022,.034,lo),(1.-smoothstep(.016,.026,cr))*step(1.55,abs(z.x)+abs(z.y)));float ca=1.-smoothstep(.13,.15,max(abs(z.x),abs(z.y)));mt=max(mt,ca);mt*=smoothstep(.02,.05,q.x)*(1.-ra)*smoothstep(.3,.42,fl(p*1.4+11.));}
 float oc=smoothstep(-.02,.40,h);c*=mix(vec3(.20,.21,.30),vec3(1.),oc);c*=1.-ra*.6;c*=mix(vec3(.34,.33,.40),vec3(1.),smoothstep(.008,.017,q.x));
 float d=max(dot(n,L),0.),s=pow(max(dot(n,normalize(L+vec3(0.,0.,1.))),0.),mix(90.,14.,ro))*sp;
 /* quina clara do lado da luz: separa uma pedra da outra */float qn=smoothstep(.02,.04,q.x)*(1.-smoothstep(.05,.10,q.x)),ld=dot(n.xy,L.xy);c*=1.+qn*clamp(ld*2.2,-.25,.75);
 /* luz quente, sombra fria */
 vec3 k=c*(vec3(.27,.31,.42)+vec3(1.16,1.06,.90)*d)+vec3(.82,.84,.86)*s*(.4+.6*oc);k=mix(k,D*(.35+1.1*d)+vec3(1.,.9,.7)*pow(max(dot(n,normalize(L+vec3(0.,0.,1.))),0.),30.)*.45,mt*.6);if(fo.x>0.){vec3 pe=re==2?vec3(.035,.085,.012):re==4?vec3(.012,.07,.065):re==5?vec3(.17,.09,.02):re==0?vec3(.05,.11,.17):re==1?vec3(.03,.10,.12):vec3(.07,.06,.17),pt=re==2?vec3(.36,.50,.07):re==4?vec3(.10,.38,.27):re==5?vec3(.78,.52,.14):re==0?vec3(.62,.80,.90):re==1?vec3(.32,.62,.58):vec3(.55,.48,.86);k=mix(pe,pt,fo.y*(.55+.45*fo.z))*(.75+.4*fo.z);}
 k=pow(max(k,0.),vec3(.4545));o=vec4(k+(hs(gl_FragCoord.xy)-.5)*.008,1.);}`;
let PG=null,pedRuim=false,PP=null;
function preparaP(){try{const c=document.createElement('canvas');c.width=c.height=8;const l=c.getContext('webgl2',{alpha:true,antialias:false,preserveDrawingBuffer:true,depth:false});if(!l){pedRuim=true;return}
 const s=(t,x)=>{const q=l.createShader(t);l.shaderSource(q,x);l.compileShader(q);return q},f=s(l.FRAGMENT_SHADER,FS_PED),p=l.createProgram();l.attachShader(p,s(l.VERTEX_SHADER,`#version 300 es
void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0.,1.);}`));l.attachShader(p,f);l.linkProgram(p);PP={c,l,p,f}}catch(e){pedRuim=true}}
preparaP();
function pedreira(){if(PG||pedRuim)return PG;if(!PP){pedRuim=true;return null}const{c,l,p,f}=PP;if(!l.getProgramParameter(p,l.LINK_STATUS)){console.warn('piso:',l.getShaderInfoLog(f));pedRuim=true;return null}
 l.useProgram(p);const R=new Uint8Array(65536);let q=7654321;for(let i=0;i<65536;i++){q=q*1103515245+12345&0x7fffffff;R[i]=q>>16&255}l.bindTexture(l.TEXTURE_2D,l.createTexture());l.pixelStorei(l.UNPACK_ALIGNMENT,1);l.texImage2D(l.TEXTURE_2D,0,l.R8,256,256,0,l.RED,l.UNSIGNED_BYTE,R);for(const k of['MIN_FILTER','MAG_FILTER'])l.texParameteri(l.TEXTURE_2D,l['TEXTURE_'+k],l.LINEAR);
 const ge=l.createTexture();l.activeTexture(l.TEXTURE1);l.bindTexture(l.TEXTURE_2D,ge);for(const[k,v]of[['MIN_FILTER',l.LINEAR],['MAG_FILTER',l.LINEAR],['WRAP_S',l.CLAMP_TO_EDGE],['WRAP_T',l.CLAMP_TO_EDGE]])l.texParameteri(l.TEXTURE_2D,l['TEXTURE_'+k],v);const u={};for(const k of['O','K','HP','modo','re','A','B','D','sd','GE','GT'])u[k]=l.getUniformLocation(p,k);c.addEventListener('webglcontextlost',()=>{PG=null;pedRuim=true});l.uniform1i(u.GE,1);return PG={c,l,u}}
const linC=c=>[1,3,5].map(i=>Math.pow(parseInt(c.slice(i,i+2),16)/255,2.2));
/* devolve false se a placa não puder: aí vale o desenho antigo */
function lajota(modo,x,y,w,h,r,T,sem=1){const P=pedreira();if(!P)return false;const{c,l,u}=P,pw=Math.ceil(w*C),ph_=Math.ceil(h*C);if(c.width<pw||c.height<ph_){c.width=Math.max(c.width,pw);c.height=Math.max(c.height,ph_)}
 l.viewport(0,c.height-ph_,pw,ph_);l.uniform2f(u.O,x,y);l.uniform1f(u.K,C);l.uniform1f(u.HP,c.height);l.uniform1i(u.modo,modo);l.uniform1i(u.re,r);l.uniform1f(u.sd,sem);
 l.uniform3fv(u.A,linC(modo===2?T[2]:modo===1?T[4]:T[0]));l.uniform3fv(u.B,linC(modo===2?T[4]:T[2]));l.uniform3fv(u.D,linC(T[3]));l.drawArrays(l.TRIANGLES,0,3);g.drawImage(c,0,0,pw,ph_,x*C,y*C,pw,ph_);return true}
/* gelo da sala: a planta (quadros 'i') vai como textura e o desenho sai no tamanho exato da tela */
function geloP(x,y,w,h){const P=pedreira();if(!P)return;const q=G.map;let tem=0;for(let j=Math.max(0,y-1|0);j<Math.min(H,y+h+1);j++)for(let i=Math.max(0,x-1|0);i<Math.min(W,x+w+1);i++)if(q[j][i]==='i')tem=1;if(!tem)return;
 const{l,u}=P,R=new Uint8Array(W*H);q.forEach((L,j)=>[...L].forEach((m,i)=>{if(m==='i')R[j*W+i]=255}));l.activeTexture(l.TEXTURE1);l.texImage2D(l.TEXTURE_2D,0,l.R8,W,H,0,l.RED,l.UNSIGNED_BYTE,R);l.uniform2f(u.GT,W,H);lajota(3,x,y,w,h,realm(),th(),G.area%97)}
