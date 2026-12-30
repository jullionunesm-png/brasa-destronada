/* Coroa Partida: bonecos e objetos em volume. Cada figura é uma lista de peças (cápsula, elipse, caixa, cone, pano, lâmina)
   montada em metros, com os pés em y=0 e a frente em +z. O shader percorre as peças com luz, sombra própria, oclusão e
   textura de material, e o resultado vira imagem na mesma escala dos desenhos de 100x100 (pés em 50,90).
   Sem WebGL2 o jogo usa os desenhos vetoriais antigos. */
const FSV=`#version 300 es
precision highp float;precision highp int;precision highp sampler2D;
uniform sampler2D T;uniform int N,I0,NI,J0,NJ;uniform vec4 V;uniform vec3 R,U,F,LC,FC,RC;uniform vec2 S;out vec4 o;
const int M=60;int L[M];int n;float TN[M],TF[M];vec3 O_,D_;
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
 if(t==6){/* lâmina */float v=clamp((p.y+a.x)/(2.*a.x),0.,1.),w=a.y*(1.-smoothstep(a.w,1.,v))*mix(1.,.86,v)+.001;float zz=a.z*min(1.,w/a.z+.12);vec3 q=abs(p);float d=(q.x/w+q.z/zz-1.)*min(w,zz)*.9;return max(d,q.y-a.x)*.75;}
 if(t==7){/* cristal */vec3 q=abs(p);float r=max(q.x*.866+q.z*.5,q.z),v=p.y/a.x;return max(r-a.y*(v>0.?1.-pow(max(v,0.),1.6):1.+v*.5),q.y-a.x)*.7;}
 if(t==8){/* cúpula oca */float r=length(p);float d=abs(r-a.x)-a.w;d=max(d,a.y-p.y);float g=abs(atan(p.x,p.z));return max(d,min(e.w-g,1.)*r*.8*step(.01,e.w)-(e.w<.01?1.:0.));}
 if(t==9){/* pele esticada entre três pontos, com a borda de fora cavada */vec2 K=a.yz,h=normalize(K),bc=K-vec2(0.,a.x);float l=length(bc);bc/=l;vec2 w=p.xy-vec2(0.,a.x);float s=clamp(dot(w,bc)/l,0.,1.),v=clamp(p.x/K.x,0.,1.);p.z+=e.w*.8*v*(1.-v);float d=max(max(-p.x,dot(p.xy,vec2(h.y,-h.x))),dot(w,vec2(-bc.y,bc.x))+e.w*4.*s*(1.-s));return max(d,abs(p.z)-a.w)*.62;}
 return 1.;}
float sm(float a,float b,float k,out float h){h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
/* cada peça ocupa um trecho [TN,TF] ao longo do raio; longe dele, nem precisa ser calculada */
float mp(vec3 p){float d=9.,h,tt=dot(p-O_,D_);vec4 e;for(int j=0;j<n;j++){if(max(TN[j]-tt,tt-TF[j])*.6>max(d,0.)+.05)continue;float q=pr(L[j],p,e);if(e.x>99.)d=max(d,-q);else if(e.y>.001)d=sm(d,q,e.y,h);else d=min(d,q);}return d;}
/* duas listas por ladrilho, no fim da textura: peças no caminho da câmera e peças que podem fazer sombra nele */
void cull(vec3 a,vec3 d,bool lad){n=0;O_=a;D_=d;int tot=lad?NI:NJ,z=lad?I0:J0;for(int j=0;j<tot&&n<M;j++,z++){int i=int(tx(N+z/36,(z%36)/4)[z%4]);vec4 b=tx(i,0);vec3 q=b.xyz-a,x=tx(i,8).xyz;float qd=dot(q,d),xd=dot(x,d),ex=abs(xd)+b.w;q-=d*qd;x-=d*xd;float z=dot(x,x);if(z>1e-6)q-=x*clamp(dot(q,x)/z,-1.,1.);if(dot(q,q)<b.w*b.w){L[n]=i;TN[n]=qd-ex;TF[n]=qd+ex;n++;}}}
vec3 c2(int i){float f=tx(i,5).z;return pow(vec3(floor(f/65536.),floor(mod(f,65536.)/256.),mod(f,256.))/255.,vec3(2.2));}
/* cor, relevo e brilho no ponto */
void mat(vec3 p,out vec3 c,out vec4 m,out float hh,out float pt){c=vec3(0);m=vec4(.8,0,0,0);float d=9.,h;vec4 e;hh=0.;pt=0.;vec3 q=p;int ib=0;float bd=1.,tt=dot(p-O_,D_);for(int j=0;j<n;j++){if(max(TN[j]-tt,tt-TF[j])*.6>max(d,0.)+.05)continue;int i=L[j];float x=pr(i,p,e);vec4 k=tx(i,6),z=tx(i,7);if(e.x>99.){if(-x>d-.004){d=-x;c=k.rgb;m=z;pt=k.a;}continue;}
  if(e.y>.001){d=sm(d,x,e.y,h);bd=h<.5?1.-2.*h:min(bd,2.*h-1.);}else{h=x<d?0.:1.;d=min(d,x);if(h<.5)bd=1.;}c=mix(k.rgb,c,h);m=mix(z,m,h);if(h<.5){pt=k.a;ib=i;q=lc(i,p);if(int(e.x+.5)==3)q.y+=float(i)*.37;}}
 float s=m.w;vec3 u=q*s;if(pt<.5)return;
 if(pt<1.5){float a=fb(u*vec3(9,2.5,9));bool sa=int(tx(ib,5).x+.5)==5;float w=ns((sa?u*vec3(13,1.2,13):u*vec3(6.5,14,6.5))+ns(u*4.)*1.6),r=1.-abs(w*2.-1.);r*=r;hh=a*.014+r*.034+ns(u*vec3(90,90,90))*.0022;c*=(.62+.5*a)*(.5+.95*r)*mix(.72,1.,smoothstep(0.,.55,bd));c*=.9+.2*ns(u*vec3(60,4,60));}
 else if(pt<2.5){float a=fb(u*14.),r=1.-abs(ns(u*vec3(9,20,9)+3.)*2.-1.);r*=r;hh=a*.007+r*.016+ns(u*70.)*.002;c*=(.5+.75*a)*(.66+.7*r);m.x-=.15*a+.12*r;}
 else if(pt<3.5){float a=fb(u*11.),b=ns(u*vec3(130,14,130)),r=smoothstep(.5,.72,fb(u*7.+9.));hh=a*.006+b*.0014;c*=.72+.42*a;c=mix(c,vec3(.085,.045,.028),r*.55);m.x+=r*.35+b*.1;m.y*=1.-r*.7;}
 else if(pt<4.5){float a=fb(u*7.),k=abs(ns(u*5.)-.5),k2=abs(ns(u*11.+4.)-.5);float g=(1.-smoothstep(0.,.03,k))*smoothstep(.45,.6,ns(u*2.3)),b=ns(u*vec3(3.4,6.,3.4)+2.)*.7+ns(u*8.)*.3,z=b*4.,i=floor(z);b=(i+smoothstep(.25,.75,z-i))/4.;hh=b*.016-g*.012;c=max(mix(vec3(dot(c,vec3(.3,.59,.11))),c,1.12),0.);c*=(.50+1.05*b)*(1.-.55*g)*(1.+.26*smoothstep(.58,.66,ns(u*vec3(9.,30.,9.)))-.22*smoothstep(.62,.68,ns(u*vec3(24.,7.,24.)+20.)));c=mix(c,c*vec3(1.15,1.02,.84),ns(u*1.7+6.)*.6);}
 else if(pt<5.5){float a=ns(u*vec3(75,7,75)),b=ns(u*vec3(28,3,28)+5.);hh=a*.007+b*.014;c*=.4+.65*a+.55*b;}
 else if(pt<6.5){vec2 g=vec2(atan(q.x,q.z)*.17,q.y)*s*62.;g.x+=step(1.,mod(g.y,2.))*.5;vec2 f=fract(g)-.5;float r=1.-smoothstep(.05,.2,abs(length(f)-.34));hh=r*.007;c*=.22+1.*r;}
 else if(pt<7.5){float a=fb(u*6.),k=1.-smoothstep(0.,.05,abs(ns(u*4.5)-.5));hh=a*.02;c=c*(.55+.6*a)+vec3(.55,.75,.9)*k*.25;}
 else if(pt<8.5){float a=ns(u*vec3(26,2.,26)),b=ns(u*vec3(9,1.,9));a=smoothstep(.25,.75,a);hh=a*.007;c=max(mix(vec3(dot(c,vec3(.3,.59,.11))),c,1.08),0.);c*=.58+.42*a+.45*b;}
 else if(pt<9.5){float a=fb(u*18.);hh=a*.0035;c*=.78+.4*a;}
 else if(pt<10.5){float a=fb(u*9.);c*=.6+1.*a;m.z*=.5+a;}
 else if(pt<11.5){vec2 g=vec2(atan(q.x,q.z)*.2,q.y)*s*34.;g.x+=step(1.,mod(g.y,2.))*.5;vec2 f=fract(g)-vec2(.5,.2);float r=smoothstep(.62,.1,length(f));hh=r*.012;c*=.4+.85*r;}
 else if(pt<12.5){/* brocado: losangos bordados na segunda cor */vec2 g=vec2(atan(q.x,q.z)*.17,q.y)*s*15.;g.x+=step(1.,mod(g.y,2.))*.5;vec2 f=fract(g)-.5;float l=abs(f.x)+abs(f.y)*.8,a=fb(u*vec3(9,2.5,9)),r=clamp(1.-smoothstep(.02,.055,abs(l-.31))+1.-smoothstep(.07,.11,l),0.,1.)*(.55+.6*ns(u*vec3(90,160,90)));hh=a*.02+r*.005;c*=.62+.62*a;c=mix(c,c2(ib),clamp(r,0.,1.)*.85);m.x-=r*.35;m.y=r*.5;}
 else if(pt<13.5){/* metal gravado: volutas em baixo relevo */vec2 g=vec2(atan(q.x,q.z)*.17,q.y)*s*52.;float w=sin(g.x+sin(g.y)*1.6)*cos(g.y+cos(g.x)*1.6),r=smoothstep(.02,.16,abs(w)),a=fb(u*11.);hh=r*.007+a*.004;c*=(.34+.72*r)*(.75+.4*a);m.x+=(1.-r)*.3;}
 else if(pt<14.5){/* rocha com veios acesos na segunda cor */float a=fb(u*7.),k=abs(ns(u*4.6+ns(u*9.)*.5)-.5),w=.012+.05*ns(u*2.3+3.),g=1.-smoothstep(w*.45,w,k),b=1.-smoothstep(w,w*3.6,k);hh=a*.03-b*.02;c*=(.5+.85*a)*(1.-.5*b);c+=c2(ib)*b*.22;c=mix(c,c2(ib),g);m.z=max(m.z,g);}
 else if(pt>16.5){/* pele sobre músculo: fibras, veias saltadas e sangue por baixo */float a=fb(u*18.),f=ns(u*vec3(40,6,40)),v=(1.-smoothstep(0.,.05,abs(ns(u*6.+ns(u*11.)*.5)-.5)))*smoothstep(.5,.66,ns(u*2.7+3.));hh=a*.004+f*.009+v*.008;c*=(.5+.36*a+.2*f)*mix(.42,1.,smoothstep(0.,.62,bd));c=mix(c,c*vec3(1.16,.7,.64),smoothstep(.45,.75,ns(u*3.4))*.6);c=mix(c,c*vec3(.72,.78,.95),v*.5);}
 else if(pt>15.5){/* pele de asa: escura no pulso, segunda cor na borda, com nervuras */float r=length(q.xy)*s,t=atan(q.x,q.y),a=fb(u*3.),k=abs(ns(vec3(t*7.+ns(u*2.5)*1.6,r*1.1,3.))-.5),f=abs(ns(u*4.2+8.)-.5);float g=1.-smoothstep(.02,.09,k),b=1.-smoothstep(.01,.05,f);c=mix(c*(.55+.7*a),c2(ib)*(.7+.5*a),smoothstep(.55,2.9,r+a*.7-.35));c*=1.-.5*g-.22*b;hh=g*.012+b*.005;}
 else{/* vidro */float a=ns(u*5.);hh=a*.003;c*=.8+.4*a;}
 hh*=smoothstep(0.,.7,bd);/* o relevo some na emenda de duas peças, senão aparece um risco */}
vec3 env(vec3 r){float y=r.y;vec3 c=mix(vec3(.05,.045,.05),vec3(.2,.23,.3),smoothstep(-.2,.7,y));c+=vec3(.95,.86,.72)*pow(max(dot(r,normalize(vec3(-.55,.62,.6))),0.),14.)*1.6;c+=vec3(.35,.45,.7)*pow(max(dot(r,normalize(vec3(.8,.25,-.45))),0.),8.)*.9;return c;}
void main(){vec2 u=V.xy+gl_FragCoord.xy/S*V.zw;vec3 a=R*u.x+U*u.y-F*6.;cull(a,F,true);o=vec4(0);if(n==0)return;
 float t=9.,x1=0.;for(int j=0;j<n;j++){t=min(t,TN[j]);x1=max(x1,TF[j]);}
 /* uma chamada só de mp(), com fases: andar no raio, normal, oclusão e sombra. Várias chamadas fazem o Windows levar minutos para compilar */
 vec2 e=vec2(1,-1)*.0016;vec3 kd=normalize(vec3(-.55,.95,.62)),q=a+F*t,p=q,nn=vec3(0),q0=q;float ao=0.,w=1.,sh=1.,s=.02,cu=0.;int fa=0,k=0;
 for(int i=0;i<130;i++){float d=mp(q);
  if(fa==0){if(d<.0012){p=q;fa=1;k=0;q=p+e.xyy;}else{t+=max(d*.86,.0012);if(t>x1||i>92)return;q=a+F*t;}}
  else if(fa==1){vec3 z=k==0?e.xyy:k==1?e.yyx:k==2?e.yxy:e.xxx;nn+=z*d;k++;if(k==4){nn=normalize(nn);fa=5;q=p-nn*.026;}else q=p+(k==1?e.yyx:k==2?e.yxy:e.xxx);}
  else if(fa==5){cu=clamp((d+.026)/.026,0.,1.);fa=2;k=1;q=p+nn*.0285;}
  else if(fa==2){float g=.0165*float(k*k)+.012;ao+=(g-d)*w;w*=.7;k++;if(k==5){fa=3;q0=p+nn*.012;q=q0+kd*s;k=0;}else q=p+nn*(.0165*float(k*k)+.012);}
  else{sh=min(sh,9.*d/s);s+=clamp(d,.018,.12);k++;if(sh<.02||s>1.6||k>21)break;q=q0+kd*s;}
  if(fa==3&&k==0)cull(q0,kd,false);}
 if(fa<2)return;ao=clamp(1.-4.2*ao,.08,1.);sh=clamp(sh,0.,1.);
 cull(a,F,true);vec3 c=vec3(0),cc;vec4 m=vec4(0),mm;float h0=0.,hh,pt=0.,p2,E=.004;vec3 gr=vec3(0);
 for(int i=0;i<4;i++){vec3 z=i==1?vec3(E,0,0):i==2?vec3(0,E,0):i==3?vec3(0,0,E):vec3(0);mat(p+z,cc,mm,hh,p2);if(i==0){c=cc;m=mm;h0=hh;pt=p2;}else gr+=z*(hh-h0)/(E*E);}
 gr-=nn*dot(gr,nn);nn=normalize(nn-clamp(gr,-1.4,1.4)*.75);
 /* quina gasta: metal e pedra clareiam na aresta e juntam sujeira no fundo */
 bool du=m.y>.3||(pt>3.5&&pt<4.5)||(pt>13.5&&pt<14.5);if(du&&m.z<.5){float g=smoothstep(.05,.3,cu)*(.35+.9*fb(p*23.));c=mix(c,c*1.7+.035,clamp(g,0.,1.)*.75);m.x=max(.12,m.x-g*.12);c*=mix(.5,1.,smoothstep(.15,.75,ao));}
 /* pano, couro e pele: aresta clara e vinco escuro, como pincelada */if(!du&&m.z<.5&&pt>.5)c*=(1.+.5*smoothstep(.05,.45,cu))*mix(vec3(.5,.36,.42),vec3(1.06),smoothstep(.12,.82,ao));
 float nl=dot(nn,kd);float wr=pt>8.5&&pt<9.5||pt>16.5?.25:.0;float df=clamp((nl+wr)/(1.+wr),0.,1.);
 float met=m.y,ro=clamp(m.x,.12,1.);vec3 vv=-F,hv=normalize(kd+vv);float nv=max(dot(nn,vv),.02),nh=max(dot(nn,hv),0.),al=ro*ro,dd=al*al/(3.1416*pow(nh*nh*(al*al-1.)+1.,2.));
 vec3 f0=mix(vec3(.04),c,met),fr=f0+(1.-f0)*pow(1.-max(dot(hv,vv),0.),5.);
 vec3 col=c*(1.-met)*(LC*df*sh*2.4+mix(vec3(.075,.05,.075),vec3(.2,.24,.36),nn.y*.5+.5)*ao*1.08);
 if(wr>0.)col+=c*vec3(.5,.12,.06)*clamp(.35-abs(nl),0.,1.)*sh*.8;
 col+=fr*min(dd*.25/(nv*.6+.2),6.)*df*sh*LC*2.2;
 vec3 rf=reflect(F,nn);col+=mix(vec3(.03),c,met)*env(rf)*(met>.3?2.35:(1.-ro)*3.)*ao*(1.-ro*.55);
 float rm=pow(1.-nv,3.);col+=rm*max(dot(nn,normalize(vec3(.75,.35,-.55))),0.)*vec3(.55,.68,.95)*.95*ao;
 col+=FC*max(dot(nn,normalize(vec3(.1,-.75,.5))),0.)*c*ao;
 col+=RC*(pow(1.-nv,2.4)*max(dot(nn,normalize(vec3(-.82,.3,-.45))),0.)*2.2+pow(1.-nv,3.)*.25)*ao;
 if(pt>14.5&&pt<15.5){col=c*(.2+.55*pow(1.-nv,1.7)+.75*max(dot(nn,-kd)*.6+.25,0.))+fr*min(dd*.3/(nv*.6+.2),7.)*sh*2.+env(rf)*(.12+.8*pow(1.-nv,3.));}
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
 const u={};for(const k of['T','N','I0','NI','J0','NJ','V','R','U','F','S','LC','FC','RC'])u[k]=l.getUniformLocation(p,k);c.addEventListener('webglcontextlost',()=>{VG=null});return VG={c,l,u}}catch(e){volRuim=true;console.warn('volume',e.message||e);return null}}
/* ---------- montagem ---------- */
let PV=[],MV=[[1,0,0,0,0,1,0,0,0,0,1,0]];
const mul=(a,b)=>{const r=[];for(let i=0;i<3;i++)for(let j=0;j<4;j++)r.push(a[i*4]*b[j]+a[i*4+1]*b[4+j]+a[i*4+2]*b[8+j]+(j===3?a[i*4+3]:0));return r};
const mrot=(x=0,y=0,z=0)=>{const a=Math.cos(x),b=Math.sin(x),c=Math.cos(y),d=Math.sin(y),e=Math.cos(z),f=Math.sin(z);/* Y*X*Z */return[c*e+d*b*f,-c*f+d*b*e,d*a,0,a*f,a*e,-b,0,-d*e+c*b*f,d*f+c*b*e,c*a,0]};
const mpos=([x,y,z],r)=>{const m=r?mrot(...r):[1,0,0,0,0,1,0,0,0,0,1,0];m[3]=x;m[7]=y;m[11]=z;return m};
/* entra num osso: posição e giro (x, y, z) em relação ao atual */
function osso(p,r,f){MV.push(mul(MV[MV.length-1],mpos(p,r)));f();MV.pop()}
const linr=v=>Math.pow(v/255,2.2), corL=h=>{if(h.length===4)h='#'+h[1]+h[1]+h[2]+h[2]+h[3]+h[3];const n=parseInt(h.slice(1,7),16);return[linr(n>>16),linr(n>>8&255),linr(n&255)]};
/* material: cor, textura, aspereza, metal, emissão, escala */
const TEX={liso:0,pano:1,couro:2,aco:3,pedra:4,pelo:5,malha:6,gelo:7,madeira:8,pele:9,brasa:10,escama:11,brocado:12,gravado:13,veios:14,vidro:15,asa:16,musc:17};
const RUG={liso:[.6,0],pano:[.95,0],couro:[.62,0],aco:[.36,.95],pedra:[.9,0],pelo:[.75,0],malha:[.42,.8],gelo:[.16,0],madeira:[.75,0],pele:[.6,0],brasa:[.9,0],escama:[.45,.1],brocado:[.85,0],gravado:[.32,.95],veios:[.85,0],vidro:[.1,0],asa:[.55,0],musc:[.5,0]};
const mt=(c,t='pano',o={})=>({c:corL(c),t:TEX[t],r:o.r??RUG[t][0],m:o.m??RUG[t][1],e:o.e||(t==='brasa'?1:0),s:o.s||1,c2:o.c2?parseInt(o.c2.slice(1,7),16):0});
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
 const M=[x[0],y[0],z[0],A[0],x[1],y[1],z[1],A[1],x[2],y[2],z[2],A[2]];pecaV(o.menos?103:3,[l,a,b,0],M,m,Math.max(a,b)*Math.max(1,o.f||1),o.k,o.f||1,l/2);PV[PV.length-1].mid=l/2}
/* pele de asa: A é o pulso, B e C as pontas dos dedos; sa: quanto a borda BC é cavada */
function memb(A,B,K,sa,m,th=.016){const v=(a,b)=>a.map((x,i)=>x-b[i]),pt=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],d=v(B,A),l=Math.hypot(...d),y=d.map(q=>q/l),c=v(K,A),cy=pt(c,y);let x=c.map((q,i)=>q-cy*y[i]);const cx=Math.hypot(...x)||.001;x=x.map(q=>q/cx);const z=[x[1]*y[2]-x[2]*y[1],x[2]*y[0]-x[0]*y[2],x[0]*y[1]-x[1]*y[0]];
 pecaV(9,[l,cx,cy,th],[x[0],y[0],z[0],A[0],x[1],y[1],z[1],A[1],x[2],y[2],z[2],A[2]],m,Math.hypot(cx,Math.max(0,cy-l,-cy))+th+sa*.2,0,sa,l/2);PV[PV.length-1].mid=l/2}
/* curva: várias cápsulas afinando (chifre, rabo, tentáculo) */
/* n: refaz a linha em n trechos curvos, para chifre e lâmina não ficarem quebrados */
function suave(P,n){const R=[],N=P.length-1;for(let i=0;i<=n;i++){const u=i/n*N,k=Math.min(N-1,u|0),t=u-k,[a,b,c,d]=[P[Math.max(0,k-1)],P[k],P[k+1],P[Math.min(N,k+2)]];R.push(b.map((v,j)=>.5*(2*v+(c[j]-a[j])*t+(2*a[j]-5*v+4*c[j]-d[j])*t*t+(3*v-a[j]-3*c[j]+d[j])*t*t*t)))}return R}
function curva(P,a,b,m,o={}){if(o.n)P=suave(P,o.n);for(let i=0;i<P.length-1;i++){const u=i/(P.length-1),v=(i+1)/(P.length-1);cap(P[i],P[i+1],a+(b-a)*u,a+(b-a)*v,m,{k:Math.min(.012,Math.max(a,b)*.25),...o})}}
/* ---------- fotografia ---------- */
const UM=55;/* pontos do desenho por metro */
const PITCH=.6;/* inclinação da câmera do jogo */
/* monta a figura e devolve um trabalho: a imagem sai em ladrilhos, e cada um só olha as peças que passam por ele.
   Dá para desenhar tudo de uma vez (fotoV) ou aos poucos, sem travar o quadro (fotoP). */
/* distância ao quadrado entre dois segmentos no plano */
const pseg=(x,y,a,b,c,d)=>{const u=c-a,v=d-b,l=u*u+v*v,t=l>1e-9?Math.max(0,Math.min(1,((x-a)*u+(y-b)*v)/l)):0,p=x-a-u*t,q=y-b-v*t;return p*p+q*q};
function segs(a,b,c,d,e,f,g_,h){const o=(x,y,z,w,p,q)=>(z-x)*(q-y)-(w-y)*(p-x);if(o(a,b,c,d,e,f)*o(a,b,c,d,g_,h)<0&&o(e,f,g_,h,a,b)*o(e,f,g_,h,c,d)<0)return 0;return Math.min(pseg(a,b,e,f,g_,h),pseg(c,d,e,f,g_,h),pseg(e,f,a,b,c,d),pseg(g_,h,a,b,c,d))}
let pontosV=0;/* pontos desenhados neste quadro */
function planoV(monta,{yaw=0,esc=1,px=1,pitch=PITCH,luzc=[1,.93,.82],fogo=[0,0,0],borda=[0,0,0],quadro=null}={}){const v=volume();if(!v)return null;PV=[];MV=[mpos([0,0,0],[0,yaw,0])];monta();const L=PV;if(!L.length)return null;
 const n=L.length,cp=Math.cos(pitch),sp=Math.sin(pitch),LUZ2=[-.55*1.35,(.95*cp-.62*sp)*1.35],R=[1,0,0],U=[0,cp,-sp],F=[0,-sp,-cp],B=[];let x0=9,x1=-9,y0=9,y1=-9;
 for(const q of L){const w=q.w,a=[w[1]*q.h,w[5]*q.h,w[9]*q.h],c=q.mid?[w[3]+w[1]*q.mid,w[7]+w[5]*q.mid,w[11]+w[9]*q.mid]:[w[3],w[7],w[11]],X=c[0],Y=c[1]*cp-c[2]*sp,ux=a[0],uy=a[1]*cp-a[2]*sp,ax=Math.abs(ux)+q.b,ay=Math.abs(uy)+q.b;B.push({c,a,X,Y,ux,uy,ax,ay});if(q.t<99){x0=Math.min(x0,X-ax);x1=Math.max(x1,X+ax);y0=Math.min(y0,Y-ay);y1=Math.max(y1,Y+ay)}}
 x0-=.03;x1+=.03;y0-=.03;y1+=.03;/* quadro: só este pedaço, em pontos do desenho */if(quadro){const u=UM*esc,[X,Y,W_,H_]=quadro;x0=(X-50)/u;x1=x0+W_/u;y1=(90-Y)/u;y0=y1-H_/u}
 const k=UM*esc*px,w=Math.max(2,Math.min(2400,Math.ceil((x1-x0)*k))),h=Math.max(2,Math.min(2400,Math.ceil((y1-y0)*k))),kx=(x1-x0)/w,ky=(y1-y0)/h;
 /* ladrilhos: de cima para baixo */
 const t=Math.max(40,Math.min(72,Math.ceil(Math.max(w,h)/9))),T=[],ids=[];
 for(let Y1=h;Y1>0;Y1-=t)for(let X0=0;X0<w;X0+=t){const Y0=Math.max(0,Y1-t),X1=Math.min(w,X0+t),ax=x0+X0*kx,bx=x0+X1*kx,ay=y0+Y0*ky,by=y0+Y1*ky,mx=(ax+bx)/2,my=(ay+by)/2,di=Math.hypot(bx-ax,by-ay)/2,i0=ids.length;let real=0;
  for(let i=0;i<n;i++){const b=B[i];if(b.X-b.ax>bx||b.X+b.ax<ax||b.Y-b.ay>by||b.Y+b.ay<ay)continue;const l=b.ux*b.ux+b.uy*b.uy,q=l>1e-8?Math.max(-1,Math.min(1,((mx-b.X)*b.ux+(my-b.Y)*b.uy)/l)):0;if(Math.hypot(mx-b.X-b.ux*q,my-b.Y-b.uy*q)>L[i].b+di)continue;ids.push(i);if(L[i].t<99)real=1}
  if(!real){ids.length=i0;continue}
  const j0=ids.length,ex=mx+LUZ2[0],ey=my+LUZ2[1];for(let i=0;i<n;i++){const b=B[i],l=L[i].b+di;if(segs(mx,my,ex,ey,b.X-b.ux,b.Y-b.uy,b.X+b.ux,b.Y+b.uy)<l*l)ids.push(i)}
  T.push([X0,Y0,X1-X0,Y1-Y0,i0,j0-i0,j0,ids.length-j0])}
 const lin=n+Math.ceil(ids.length/36)+1,D=new Float32Array(36*lin);
 L.forEach((q,i)=>{const w=q.w,j=i*36,{a,c}=B[i];D[j]=c[0];D[j+1]=c[1];D[j+2]=c[2];D[j+3]=q.b;for(let k=0;k<3;k++){const o=j+4+k*4;D[o]=w[k];D[o+1]=w[4+k];D[o+2]=w[8+k];D[o+3]=-(w[k]*w[3]+w[4+k]*w[7]+w[8+k]*w[11])}D.set(q.p,j+16);D[j+20]=q.t;D[j+21]=q.k||0;D[j+22]=q.m.c2||0;D[j+23]=q.x;D.set(q.m.c,j+24);D[j+27]=q.m.t;D[j+28]=q.m.r;D[j+29]=q.m.m;D[j+30]=q.m.e;D[j+31]=q.m.s;D.set(a,j+32)});D.set(ids,n*36);
 /* desenha ladrilhos até gastar os pontos pedidos; devolve os feitos */
 let feito=0,dono=0;const passa=lim=>{const V=volume();if(!V)return[];const{c,l,u}=V,F0=feito;if(c.width<w||c.height<h){c.width=Math.max(c.width,w);c.height=Math.max(c.height,h)}
  l.viewport(0,0,w,h);l.enable(l.SCISSOR_TEST);if(!feito){l.scissor(0,0,w+3,h+3);l.clearColor(0,0,0,0);l.clear(l.COLOR_BUFFER_BIT)}
  l.texImage2D(l.TEXTURE_2D,0,l.RGBA32F,9,lin,0,l.RGBA,l.FLOAT,D);l.uniform1i(u.T,0);l.uniform1i(u.N,n);l.uniform4f(u.V,x0,y0,x1-x0,y1-y0);l.uniform2f(u.S,w,h);l.uniform3f(u.R,...R);l.uniform3f(u.U,...U);l.uniform3f(u.F,...F);l.uniform3f(u.LC,...luzc);l.uniform3f(u.FC,...fogo);l.uniform3f(u.RC,...borda);
  let g_=0;while(feito<T.length&&(g_<lim||feito===F0)){const[X,Y,a,b,i0,ni,j0,nj]=T[feito++];l.scissor(X,Y,a,b);if(lim<1e9)l.clear(l.COLOR_BUFFER_BIT);l.uniform1i(u.I0,i0);l.uniform1i(u.NI,ni);l.uniform1i(u.J0,j0);l.uniform1i(u.NJ,nj);l.drawArrays(l.TRIANGLES,0,3);g_+=a*b}
  pontosV+=g_;return T.slice(F0,feito)};
 return{w,h,passa,fim:()=>feito>=T.length,x:50+x0*UM*esc,y:90-y1*UM*esc,W:(x1-x0)*UM*esc,H:(y1-y0)*UM*esc}}
function fotoV(monta,o){const p=planoV(monta,o);if(!p)return null;p.passa(1e9);const{c}=volume()||{};return c?{c,sx:0,sy:c.height-p.h,w:p.w,h:p.h,x:p.x,y:p.y,W:p.W,H:p.H}:null}
/* aos poucos: passo(lim) desenha um tanto e copia para a tela da figura; devolve true quando acaba */
function fotoP(monta,o){const p=planoV(monta,o);if(!p)return null;const c=tela(p.w,p.h),x=c.getContext('2d');return{...p,c,passo(lim){const T=p.passa(lim),V=volume();if(!V)return true;for(const[X,Y,a,b]of T)x.drawImage(V.c,X,V.c.height-Y-b,a,b,X,p.h-Y-b,a,b);return p.fim()}}}
/* desenha a figura no espaço de 100x100 do contexto atual; ss: quantas amostras por ponto */
function poeV(monta,o={}){const t=g.getTransform(),e=Math.hypot(t.a,t.b)*(o.ss||2),f=fotoV(monta,{...o,px:e});if(!f)return false;g.imageSmoothingQuality='high';g.drawImage(f.c,f.sx,f.sy,f.w,f.h,f.x,f.y,f.W,f.H);return true}
const yawDe=f=>Math.atan2(f[0],f[1]);
