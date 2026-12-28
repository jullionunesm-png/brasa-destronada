/* Coroa Partida: bonecos e objetos em volume. Cada figura é uma lista de peças (cápsula, elipse, caixa, cone, pano, lâmina)
   montada em metros, com os pés em y=0 e a frente em +z. O shader percorre as peças com luz, sombra própria, oclusão e
   textura de material, e o resultado vira imagem na mesma escala dos desenhos de 100x100 (pés em 50,90).
   Sem WebGL2 o jogo usa os desenhos vetoriais antigos. */
const FSV=`#version 300 es
precision highp float;precision highp int;precision highp sampler2D;
uniform sampler2D T;uniform int N;uniform vec4 V;uniform vec3 R,U,F,LC,FC;uniform vec2 S;out vec4 o;
const int M=44;int L[M];int n;
vec4 tx(int i,int k){return texelFetch(T,ivec2(k,i),0);}
uniform sampler2D NT;
/* ruído 3D lido de uma textura de 256: uma leitura no lugar de oito contas */
float ns(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec2 r=textureLod(NT,(i.xy+vec2(37,17)*i.z+f.xy+.5)/256.,0.).rg;return mix(r.x,r.y,f.z);}
float fb(vec3 p){return ns(p)*.55+ns(p*2.1+7.)*.3+ns(p*4.3+3.)*.15;}
vec3 lc(int i,vec3 p){vec4 a=tx(i,1),b=tx(i,2),c=tx(i,3);return vec3(dot(a.xyz,p)+a.w,dot(b.xyz,p)+b.w,dot(c.xyz,p)+c.w);}
float box(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
float con(vec2 q,float h,float a,float b){vec2 k1=vec2(b,h),k2=vec2(b-a,2.*h),ca=vec2(q.x-min(q.x,q.y<0.?a:b),abs(q.y)-h),cb=q-k1+k2*clamp(dot(k1-q,k2)/dot(k2,k2),0.,1.);return(cb.x<0.&&ca.y<0.?-1.:1.)*sqrt(min(dot(ca,ca),dot(cb,cb)));}
float pr(int i,vec3 w,out vec4 e){vec3 p=lc(i,w);vec4 a=tx(i,4);e=tx(i,5);int t=int(e.x+.5);if(t>99)t-=100;
 if(t==0){float k=length(p/a.xyz),q=length(p/(a.xyz*a.xyz));return k*(k-1.)/max(q,1e-4);}
 if(t==1)return box(p,a.xyz,a.w);
 if(t==2)return con(vec2(length(p.xz),p.y),a.x-a.w,a.y-a.w,a.z-a.w)-a.w;
 if(t==3){float f=max(e.w,.01);p.z/=f;float h=clamp(p.y/a.x,0.,1.);return(length(vec3(p.x,p.y-h*a.x,p.z))-mix(a.y,a.z,h))*min(1.,f)*.92;}
 if(t==4){vec2 q=vec2(length(p.xz)-a.x,p.y);return length(vec2(q.x,q.y/max(a.z,.01)))*min(1.,a.z)-a.y;}
 if(t==5){/* pano: tronco de cone oco, com dobras e abertura na frente */float g=atan(p.x,p.z),v=clamp(.5-p.y/(2.*a.x),0.,1.);float r=mix(a.z,a.y,v)+sin(g*9.+sin(v*3.)*1.2)*.016*v+sin(g*5.+2.)*.012*v;vec2 q=vec2(length(p.xz)-r,abs(p.y)-a.x-sin(g*13.)*.012);float d=max(abs(q.x)-a.w,q.y);float ab=(e.w-abs(g))*length(p.xz);return max(d,ab)*.62;}
 if(t==6){/* lâmina */float v=clamp((p.y+a.x)/(2.*a.x),0.,1.),w=a.y*(1.-smoothstep(a.w,1.,v))*mix(1.,.86,v)+.001;vec3 q=abs(p);float d=(q.x/w+q.z/a.z-1.)*min(w,a.z)*.9;return max(d,q.y-a.x)*.75;}
 if(t==7){/* cristal */vec3 q=abs(p);float r=max(q.x*.866+q.z*.5,q.z),v=p.y/a.x;return max(r-a.y*(v>0.?1.-pow(max(v,0.),1.6):1.+v*.5),q.y-a.x)*.7;}
 if(t==8){/* cúpula oca */float r=length(p);float d=abs(r-a.x)-a.w;d=max(d,a.y-p.y);float g=abs(atan(p.x,p.z));return max(d,min(e.w-g,1.)*r*.8*step(.01,e.w)-(e.w<.01?1.:0.));}
 return 1.;}
float sm(float a,float b,float k,out float h){h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
float mp(vec3 p){float d=9.,h;vec4 e;for(int j=0;j<n;j++){float q=pr(L[j],p,e);if(e.x>99.)d=max(d,-q);else if(e.y>.001)d=sm(d,q,e.y,h);else d=min(d,q);}return d;}
void cull(vec3 a,vec3 d){n=0;for(int i=0;i<N&&n<M;i++){vec4 b=tx(i,0);vec3 q=b.xyz-a,x=tx(i,8).xyz;q-=d*dot(q,d);x-=d*dot(x,d);float z=dot(x,x);if(z>1e-6)q-=x*clamp(dot(q,x)/z,-1.,1.);if(dot(q,q)<b.w*b.w){L[n]=i;n++;}}}
/* cor, relevo e brilho no ponto */
void mat(vec3 p,out vec3 c,out vec4 m,out float hh,out float pt){c=vec3(0);m=vec4(.8,0,0,0);float d=9.,h;vec4 e;hh=0.;pt=0.;vec3 q=p;float best=9.;for(int j=0;j<n;j++){int i=L[j];float x=pr(i,p,e);vec4 k=tx(i,6),z=tx(i,7);if(e.x>99.){if(-x>d-.004){d=-x;c=k.rgb;m=z;pt=k.a;}continue;}
  if(e.y>.001)d=sm(d,x,e.y,h);else{h=x<d?0.:1.;d=min(d,x);}c=mix(k.rgb,c,h);m=mix(z,m,h);if(h<.5){pt=k.a;q=lc(i,p);if(int(e.x+.5)==3)q.y+=float(i)*.37;}}
 float s=m.w;vec3 u=q*s;if(pt<.5)return;
 if(pt<1.5){float a=fb(u*vec3(9,2.5,9));hh=a*.02+ns(u*vec3(90,90,90))*.0022;c*=.62+.62*a;c*=.9+.2*ns(u*vec3(60,4,60));}
 else if(pt<2.5){float a=fb(u*14.);hh=a*.007+ns(u*70.)*.002;c*=.55+.8*a;m.x-=.15*a;}
 else if(pt<3.5){float a=fb(u*11.),b=ns(u*vec3(130,14,130)),r=smoothstep(.5,.72,fb(u*7.+9.));hh=a*.006+b*.0014;c*=.72+.42*a;c=mix(c,vec3(.085,.045,.028),r*.55);m.x+=r*.35+b*.1;m.y*=1.-r*.7;}
 else if(pt<4.5){float a=fb(u*7.),k=abs(ns(u*5.)-.5),k2=abs(ns(u*11.+4.)-.5);float g=1.-smoothstep(0.,.035,k)*smoothstep(0.,.03,k2+.01);hh=a*.03-g*.012;c*=(.5+.85*a)*(1.-.6*g);}
 else if(pt<5.5){float a=ns(u*vec3(75,7,75)),b=ns(u*vec3(28,3,28)+5.);hh=a*.007+b*.014;c*=.4+.65*a+.55*b;}
 else if(pt<6.5){vec2 g=vec2(atan(q.x,q.z)*.17,q.y)*s*62.;g.x+=step(1.,mod(g.y,2.))*.5;vec2 f=fract(g)-.5;float r=1.-smoothstep(.05,.2,abs(length(f)-.34));hh=r*.007;c*=.22+1.*r;}
 else if(pt<7.5){float a=fb(u*6.),k=1.-smoothstep(0.,.05,abs(ns(u*4.5)-.5));hh=a*.02;c=c*(.55+.6*a)+vec3(.55,.75,.9)*k*.25;}
 else if(pt<8.5){float a=ns(u*vec3(40,3,40)),b=ns(u*vec3(12,1.2,12));hh=a*.006;c*=.45+.5*a+.4*b;}
 else if(pt<9.5){float a=fb(u*18.);hh=a*.0035;c*=.78+.4*a;}
 else if(pt<10.5){float a=fb(u*9.);c*=.6+1.*a;m.z*=.5+a;}
 else{vec2 g=vec2(atan(q.x,q.z)*.2,q.y)*s*34.;g.x+=step(1.,mod(g.y,2.))*.5;vec2 f=fract(g)-vec2(.5,.2);float r=smoothstep(.62,.1,length(f));hh=r*.012;c*=.4+.85*r;}}
vec3 env(vec3 r){float y=r.y;vec3 c=mix(vec3(.05,.045,.05),vec3(.2,.23,.3),smoothstep(-.2,.7,y));c+=vec3(.95,.86,.72)*pow(max(dot(r,normalize(vec3(-.55,.62,.6))),0.),14.)*1.6;c+=vec3(.35,.45,.7)*pow(max(dot(r,normalize(vec3(.8,.25,-.45))),0.),8.)*.9;return c;}
void main(){vec2 u=V.xy+gl_FragCoord.xy/S*V.zw;vec3 a=R*u.x+U*u.y-F*6.;cull(a,F);o=vec4(0);if(n==0)return;
 float t=9.,x1=0.;for(int j=0;j<n;j++){vec4 b=tx(L[j],0);float q=dot(b.xyz-a,F),z=abs(dot(tx(L[j],8).xyz,F))+b.w;t=min(t,q-z);x1=max(x1,q+z);}
 /* uma chamada só de mp(), com fases: andar no raio, normal, oclusão e sombra. Várias chamadas fazem o Windows levar minutos para compilar */
 vec2 e=vec2(1,-1)*.0016;vec3 kd=normalize(vec3(-.55,.95,.62)),q=a+F*t,p=q,nn=vec3(0),q0=q;float ao=0.,w=1.,sh=1.,s=.02;int fa=0,k=0;
 for(int i=0;i<130;i++){float d=mp(q);
  if(fa==0){if(d<.0012){p=q;fa=1;k=0;q=p+e.xyy;}else{t+=max(d*.86,.0012);if(t>x1||i>92)return;q=a+F*t;}}
  else if(fa==1){vec3 z=k==0?e.xyy:k==1?e.yyx:k==2?e.yxy:e.xxx;nn+=z*d;k++;if(k==4){nn=normalize(nn);fa=2;k=1;q=p+nn*.0285;}else q=p+(k==1?e.yyx:k==2?e.yxy:e.xxx);}
  else if(fa==2){float g=.0165*float(k*k)+.012;ao+=(g-d)*w;w*=.7;k++;if(k==5){fa=3;q0=p+nn*.012;q=q0+kd*s;k=0;}else q=p+nn*(.0165*float(k*k)+.012);}
  else{sh=min(sh,9.*d/s);s+=clamp(d,.018,.12);k++;if(sh<.02||s>1.6||k>21)break;q=q0+kd*s;}
  if(fa==3&&k==0)cull(q0,kd);}
 if(fa<2)return;ao=clamp(1.-4.2*ao,.08,1.);sh=clamp(sh,0.,1.);
 cull(a,F);vec3 c=vec3(0),cc;vec4 m=vec4(0),mm;float h0=0.,hh,pt=0.,p2,E=.004;vec3 gr=vec3(0);
 for(int i=0;i<4;i++){vec3 z=i==1?vec3(E,0,0):i==2?vec3(0,E,0):i==3?vec3(0,0,E):vec3(0);mat(p+z,cc,mm,hh,p2);if(i==0){c=cc;m=mm;h0=hh;pt=p2;}else gr+=z*(hh-h0)/(E*E);}
 gr-=nn*dot(gr,nn);nn=normalize(nn-clamp(gr,-1.4,1.4)*.75);
 float nl=dot(nn,kd);float wr=pt>8.5&&pt<9.5?.25:.0;float df=clamp((nl+wr)/(1.+wr),0.,1.);
 float met=m.y,ro=clamp(m.x,.12,1.);vec3 vv=-F,hv=normalize(kd+vv);float nv=max(dot(nn,vv),.02),nh=max(dot(nn,hv),0.),al=ro*ro,dd=al*al/(3.1416*pow(nh*nh*(al*al-1.)+1.,2.));
 vec3 f0=mix(vec3(.04),c,met),fr=f0+(1.-f0)*pow(1.-max(dot(hv,vv),0.),5.);
 vec3 col=c*(1.-met)*(LC*df*sh*2.05+mix(vec3(.07,.06,.065),vec3(.22,.26,.35),nn.y*.5+.5)*ao*1.15);
 if(wr>0.)col+=c*vec3(.5,.12,.06)*clamp(.35-abs(nl),0.,1.)*sh*.8;
 col+=fr*min(dd*.25/(nv*.6+.2),6.)*df*sh*LC*2.2;
 vec3 rf=reflect(F,nn);col+=mix(vec3(.03),c,met)*env(rf)*(met>.3?2.35:(1.-ro)*3.)*ao*(1.-ro*.55);
 float rm=pow(1.-nv,3.);col+=rm*max(dot(nn,normalize(vec3(.75,.35,-.55))),0.)*vec3(.55,.68,.95)*.95*ao;
 col+=FC*max(dot(nn,normalize(vec3(.1,-.75,.5))),0.)*c*ao;
 float gz=dot(col,vec3(.3,.59,.11));col=mix(vec3(gz),col,1.1);col=mix(col,c*(.55+.75*nv),clamp(m.z,0.,1.));
 col=col*(2.51*col+.03)/(col*(2.43*col+.59)+.14);col=pow(clamp(col,0.,1.),vec3(1./2.2));o=vec4(col,1.);}`;
let VG=null,volRuim=false,VP=null;
/* começa a preparar assim que o arquivo carrega; a resposta só é cobrada na primeira figura */
function preparaV(){try{const c=document.createElement('canvas'),l=c.getContext('webgl2',{alpha:true,antialias:false,premultipliedAlpha:true,preserveDrawingBuffer:true});if(!l)throw 0;
 const s=(t,x)=>{const q=l.createShader(t);l.shaderSource(q,x);l.compileShader(q);return q},p=l.createProgram();l.attachShader(p,s(l.VERTEX_SHADER,'#version 300 es\nin vec2 p;void main(){gl_Position=vec4(p,0,1);}'));const fsv=s(l.FRAGMENT_SHADER,FSV);l.attachShader(p,fsv);l.linkProgram(p);VP={c,l,p,fsv}}catch(e){volRuim=true}}
preparaV();
function volume(){if(VG||volRuim)return VG;if(!VP)preparaV();if(!VP)return null;try{const{c,l,p,fsv}=VP;VP=null;if(!l.getProgramParameter(p,l.LINK_STATUS))throw Error(l.getShaderInfoLog(fsv)||l.getProgramInfoLog(p));l.useProgram(p);
 l.bindBuffer(l.ARRAY_BUFFER,l.createBuffer());l.bufferData(l.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),l.STATIC_DRAW);l.enableVertexAttribArray(0);l.vertexAttribPointer(l.getAttribLocation(p,'p'),2,l.FLOAT,false,0,0);
 {const R=new Uint8Array(65536);let q=1234567;for(let i=0;i<65536;i++){q=q*1103515245+12345&0x7fffffff;R[i]=q>>16&255}const D=new Uint8Array(131072);for(let y=0;y<256;y++)for(let x=0;x<256;x++){D[(y*256+x)*2]=R[y*256+x];D[(y*256+x)*2+1]=R[(y+17&255)*256+(x+37&255)]}
  l.activeTexture(l.TEXTURE1);l.bindTexture(l.TEXTURE_2D,l.createTexture());l.texImage2D(l.TEXTURE_2D,0,l.RG8,256,256,0,l.RG,l.UNSIGNED_BYTE,D);for(const k of['MIN_FILTER','MAG_FILTER'])l.texParameteri(l.TEXTURE_2D,l['TEXTURE_'+k],l.LINEAR);l.uniform1i(l.getUniformLocation(p,'NT'),1);l.activeTexture(l.TEXTURE0)}
 l.bindTexture(l.TEXTURE_2D,l.createTexture());for(const k of['MIN_FILTER','MAG_FILTER'])l.texParameteri(l.TEXTURE_2D,l['TEXTURE_'+k],l.NEAREST);for(const k of['S','T'])l.texParameteri(l.TEXTURE_2D,l['TEXTURE_WRAP_'+k],l.CLAMP_TO_EDGE);
 const u={};for(const k of['T','N','V','R','U','F','S','LC','FC'])u[k]=l.getUniformLocation(p,k);c.addEventListener('webglcontextlost',()=>{VG=null});return VG={c,l,u}}catch(e){volRuim=true;console.warn('volume',e.message||e);return null}}
/* ---------- montagem ---------- */
let PV=[],MV=[[1,0,0,0,0,1,0,0,0,0,1,0]];
const mul=(a,b)=>{const r=[];for(let i=0;i<3;i++)for(let j=0;j<4;j++)r.push(a[i*4]*b[j]+a[i*4+1]*b[4+j]+a[i*4+2]*b[8+j]+(j===3?a[i*4+3]:0));return r};
const mrot=(x=0,y=0,z=0)=>{const a=Math.cos(x),b=Math.sin(x),c=Math.cos(y),d=Math.sin(y),e=Math.cos(z),f=Math.sin(z);/* Y*X*Z */return[c*e+d*b*f,-c*f+d*b*e,d*a,0,a*f,a*e,-b,0,-d*e+c*b*f,d*f+c*b*e,c*a,0]};
const mpos=([x,y,z],r)=>{const m=r?mrot(...r):[1,0,0,0,0,1,0,0,0,0,1,0];m[3]=x;m[7]=y;m[11]=z;return m};
/* entra num osso: posição e giro (x, y, z) em relação ao atual */
function osso(p,r,f){MV.push(mul(MV[MV.length-1],mpos(p,r)));f();MV.pop()}
const linr=v=>Math.pow(v/255,2.2), corL=h=>{if(h.length===4)h='#'+h[1]+h[1]+h[2]+h[2]+h[3]+h[3];const n=parseInt(h.slice(1,7),16);return[linr(n>>16),linr(n>>8&255),linr(n&255)]};
/* material: cor, textura, aspereza, metal, emissão, escala */
const TEX={liso:0,pano:1,couro:2,aco:3,pedra:4,pelo:5,malha:6,gelo:7,madeira:8,pele:9,brasa:10,escama:11};
const RUG={liso:[.6,0],pano:[.95,0],couro:[.62,0],aco:[.36,.95],pedra:[.9,0],pelo:[.75,0],malha:[.42,.8],gelo:[.16,0],madeira:[.75,0],pele:[.6,0],brasa:[.9,0],escama:[.45,.1]};
const mt=(c,t='pano',o={})=>({c:corL(c),t:TEX[t],r:o.r??RUG[t][0],m:o.m??RUG[t][1],e:o.e||(t==='brasa'?1:0),s:o.s||1});
/* h: meia altura ao longo do eixo y da peça; b: raio em volta desse eixo. Servem para descartar o que não encosta no raio */
function pecaV(t,p,M,m,b,k=0,x=0,h=0){const w=mul(MV[MV.length-1],M);PV.push({t,p,w,m,b:b+k+.02,k,x,h})}
const eli=(c,r,m,o={})=>pecaV(o.menos?100:0,[...r,0],mpos(c,o.rot),m,Math.max(...r),o.k);
const cxa=(c,r,q,m,o={})=>pecaV(o.menos?101:1,[...r,q],mpos(c,o.rot),m,Math.hypot(...r),o.k);
const cone=(c,h,a,b,q,m,o={})=>pecaV(o.menos?102:2,[h,a,b,q],mpos(c,o.rot),m,Math.max(a,b)+.01,o.k,0,h);
const anel=(c,R,r,m,o={})=>pecaV(4,[R,r,o.alt||1,0],mpos(c,o.rot),m,R+r*(o.alt||1),o.k);
const pano=(c,h,a,b,m,o={})=>pecaV(5,[h,a,b,o.e||.012],mpos(c,o.rot),m,Math.max(a,b)+.05,o.k,o.ab||0,h);
const lamin=(c,h,w,e,m,o={})=>pecaV(6,[h,w,e,o.p??.7],mpos(c,o.rot),m,Math.max(w,e)+.01,o.k,0,h);
const crist=(c,h,r,m,o={})=>pecaV(7,[h,r,0,0],mpos(c,o.rot),m,r*1.2,o.k,0,h);
const cupula=(c,r,corte,e,m,o={})=>pecaV(8,[r,corte,0,e],mpos(c,o.rot),m,r+e,o.k,o.ab||0);
/* cápsula de A até B, com um raio em cada ponta */
function cap(A,B,a,b,m,o={}){const d=[B[0]-A[0],B[1]-A[1],B[2]-A[2]],l=Math.hypot(...d)||.001,y=d.map(v=>v/l);let z=Math.abs(y[2])>.95?[0,1,0]:[0,0,1];const q=z[0]*y[0]+z[1]*y[1]+z[2]*y[2];z=z.map((v,i)=>v-q*y[i]);const n=Math.hypot(...z);z=z.map(v=>v/n);const x=[y[1]*z[2]-y[2]*z[1],y[2]*z[0]-y[0]*z[2],y[0]*z[1]-y[1]*z[0]];
 const M=[x[0],y[0],z[0],A[0],x[1],y[1],z[1],A[1],x[2],y[2],z[2],A[2]];pecaV(3,[l,a,b,0],M,m,Math.max(a,b)*Math.max(1,o.f||1),o.k,o.f||1,l/2);PV[PV.length-1].mid=l/2}
/* curva: várias cápsulas afinando (chifre, rabo, tentáculo) */
function curva(P,a,b,m,o={}){for(let i=0;i<P.length-1;i++){const u=i/(P.length-1),v=(i+1)/(P.length-1);cap(P[i],P[i+1],a+(b-a)*u,a+(b-a)*v,m,{k:.012,...o})}}
/* ---------- fotografia ---------- */
const UM=55;/* pontos do desenho por metro */
const PITCH=.6;/* inclinação da câmera do jogo */
function fotoV(monta,{yaw=0,esc=1,px=1,pitch=PITCH,luzc=[1,.93,.82],fogo=[0,0,0],folga=0}={}){const v=volume();if(!v)return null;PV=[];MV=[mpos([0,0,0],[0,yaw,0])];monta();const L=PV;if(!L.length)return null;
 const n=L.length,D=new Float32Array(9*4*n),cp=Math.cos(pitch),sp=Math.sin(pitch),R=[1,0,0],U=[0,cp,-sp],F=[0,-sp,-cp];let x0=9,x1=-9,y0=9,y1=-9;
 L.forEach((q,i)=>{const w=q.w,j=i*36,a=[w[1]*q.h,w[5]*q.h,w[9]*q.h],c=q.mid?[w[3]+w[1]*q.mid,w[7]+w[5]*q.mid,w[11]+w[9]*q.mid]:[w[3],w[7],w[11]];D.set([...c,q.b],j);for(let k=0;k<3;k++)D.set([w[k],w[4+k],w[8+k],-(w[k]*w[3]+w[4+k]*w[7]+w[8+k]*w[11])],j+4+k*4);D.set(q.p,j+16);D.set([q.t,q.k||0,0,q.x],j+20);D.set([...q.m.c,q.m.t],j+24);D.set([q.m.r,q.m.m,q.m.e,q.m.s,...a,0],j+28);if(q.t<99){const X=c[0],Y=c[1]*cp-c[2]*sp;const ax=Math.abs(a[0])+q.b,ay=Math.abs(a[1]*cp-a[2]*sp)+q.b;x0=Math.min(x0,X-ax);x1=Math.max(x1,X+ax);y0=Math.min(y0,Y-ay);y1=Math.max(y1,Y+ay)}});
 x0-=.03;x1+=.03;y0-=.03;y1+=.03;const k=UM*esc*px,w=Math.max(2,Math.min(2400,Math.ceil((x1-x0)*k))),h=Math.max(2,Math.min(2400,Math.ceil((y1-y0)*k))),{c,l,u}=v;if(c.width<w||c.height<h){c.width=Math.max(c.width,w);c.height=Math.max(c.height,h)}
 l.viewport(0,0,w,h);l.enable(l.SCISSOR_TEST);l.scissor(0,0,w+3,h+3);l.clearColor(0,0,0,0);l.clear(l.COLOR_BUFFER_BIT);l.texImage2D(l.TEXTURE_2D,0,l.RGBA32F,9,n,0,l.RGBA,l.FLOAT,D);l.uniform1i(u.T,0);l.uniform1i(u.N,n);l.uniform4f(u.V,x0,y0,x1-x0,y1-y0);l.uniform2f(u.S,w,h);l.uniform3f(u.R,...R);l.uniform3f(u.U,...U);l.uniform3f(u.F,...F);l.uniform3f(u.LC,...luzc);l.uniform3f(u.FC,...fogo);l.drawArrays(l.TRIANGLES,0,3);
 return{c,sx:0,sy:c.height-h,w,h,x:50+x0*UM*esc,y:90-y1*UM*esc,W:(x1-x0)*UM*esc,H:(y1-y0)*UM*esc}}
/* desenha a figura no espaço de 100x100 do contexto atual; ss: quantas amostras por ponto */
function poeV(monta,o={}){const t=g.getTransform(),e=Math.hypot(t.a,t.b)*(o.ss||2),f=fotoV(monta,{...o,px:e});if(!f)return false;g.imageSmoothingQuality='high';g.drawImage(f.c,f.sx,f.sy,f.w,f.h,f.x,f.y,f.W,f.H);return true}
const yawDe=f=>Math.atan2(f[0],f[1]);
