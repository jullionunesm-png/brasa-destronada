/* Coroa Partida: piso e muralhas com relevo e luz, feitos na placa de vídeo. lajota(modo,x,y,w,h) pinta um retângulo (em blocos) no g atual.
   modo 0 piso, 1 face de muralha, 2 topo de muralha. Sem WebGL2, quem chama usa o desenho antigo. */
const FS_PED=`#version 300 es
precision highp float;uniform vec2 O;uniform float K,HP;uniform int modo,re;uniform vec3 A,B,D;uniform sampler2D N;uniform float sd;out vec4 o;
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
void main(){vec2 p=O+vec2(gl_FragCoord.x,HP-gl_FragCoord.y)/K;vec3 q,q2;float ra,r2,e=max(1.3/K,.009),h=alt(p,q,ra),hx=alt(p+vec2(e,0.),q2,r2),hy=alt(p+vec2(0.,e),q2,r2);
 float a=hs(q.yz+7.),a2=hs(q.yz+31.),a3=hs(q.yz+53.);
 vec3 n=vec3(-(hx-h)/e*.15,-(hy-h)/e*.15,1.);n.xy+=(vec2(a2,a3)-.5)*.34;/* cada pedra um pouco tombada: planos limpos de luz */n=normalize(n);if(modo==1)n=normalize(n+vec3(0.,.12,0.));
 vec3 L=normalize(vec3(-.55,-.62,.75));
 /* cor viva: afasta do cinza antes de pintar */
 vec3 c=mix(A,B,.08+.34*a);float cz=dot(c,vec3(.3,.59,.11));c=max(mix(vec3(cz),c,1.42),0.)*1.36;
 float tp=pin(fl(vec2(p.x*1.1+p.y*.5,p.y*2.1-p.x*.4)+q.yz*3.),4.);c*=.74+.52*tp;c=mix(c,c*vec3(1.16,1.02,.82),a2*.55);c=mix(c,c*vec3(.86,1.,1.14),a3*.4);
 /* pinceladas finas e lascas: o detalhe nítido que o grão dava, sem o grão */
 vec2 pt=vec2(p.x*7.+p.y*3.,p.y*30.-p.x*5.)+q.yz*9.;float pl=smoothstep(.60,.66,n1(pt)),pe_=smoothstep(.62,.68,n1(pt*1.3+50.)),la=smoothstep(.74,.77,n1(p*7.+q.yz*3.));c*=1.+pl*.17-pe_*.15-la*.22;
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
function preparaP(){try{const c=document.createElement('canvas');c.width=c.height=8;const l=c.getContext('webgl2',{alpha:false,antialias:false,preserveDrawingBuffer:true,depth:false});if(!l){pedRuim=true;return}
 const s=(t,x)=>{const q=l.createShader(t);l.shaderSource(q,x);l.compileShader(q);return q},f=s(l.FRAGMENT_SHADER,FS_PED),p=l.createProgram();l.attachShader(p,s(l.VERTEX_SHADER,`#version 300 es
void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0.,1.);}`));l.attachShader(p,f);l.linkProgram(p);PP={c,l,p,f}}catch(e){pedRuim=true}}
preparaP();
function pedreira(){if(PG||pedRuim)return PG;if(!PP){pedRuim=true;return null}const{c,l,p,f}=PP;if(!l.getProgramParameter(p,l.LINK_STATUS)){console.warn('piso:',l.getShaderInfoLog(f));pedRuim=true;return null}
 l.useProgram(p);const R=new Uint8Array(65536);let q=7654321;for(let i=0;i<65536;i++){q=q*1103515245+12345&0x7fffffff;R[i]=q>>16&255}l.bindTexture(l.TEXTURE_2D,l.createTexture());l.pixelStorei(l.UNPACK_ALIGNMENT,1);l.texImage2D(l.TEXTURE_2D,0,l.R8,256,256,0,l.RED,l.UNSIGNED_BYTE,R);for(const k of['MIN_FILTER','MAG_FILTER'])l.texParameteri(l.TEXTURE_2D,l['TEXTURE_'+k],l.LINEAR);
 const u={};for(const k of['O','K','HP','modo','re','A','B','D','sd'])u[k]=l.getUniformLocation(p,k);c.addEventListener('webglcontextlost',()=>{PG=null;pedRuim=true});return PG={c,l,u}}
const linC=c=>[1,3,5].map(i=>Math.pow(parseInt(c.slice(i,i+2),16)/255,2.2));
/* devolve false se a placa não puder: aí vale o desenho antigo */
function lajota(modo,x,y,w,h,r,T,sem=1){const P=pedreira();if(!P)return false;const{c,l,u}=P,pw=Math.ceil(w*C),ph_=Math.ceil(h*C);if(c.width<pw||c.height<ph_){c.width=Math.max(c.width,pw);c.height=Math.max(c.height,ph_)}
 l.viewport(0,c.height-ph_,pw,ph_);l.uniform2f(u.O,x,y);l.uniform1f(u.K,C);l.uniform1f(u.HP,c.height);l.uniform1i(u.modo,modo);l.uniform1i(u.re,r);l.uniform1f(u.sd,sem);
 l.uniform3fv(u.A,linC(modo===2?T[2]:modo===1?T[4]:T[0]));l.uniform3fv(u.B,linC(modo===2?T[4]:T[2]));l.uniform3fv(u.D,linC(T[3]));l.drawArrays(l.TRIANGLES,0,3);g.drawImage(c,0,0,pw,ph_,x*C,y*C,pw,ph_);return true}
