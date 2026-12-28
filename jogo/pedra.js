/* Coroa Partida: piso e muralhas com relevo e luz, feitos na placa de vídeo. lajota(modo,x,y,w,h) pinta um retângulo (em blocos) no g atual.
   modo 0 piso, 1 face de muralha, 2 topo de muralha. Sem WebGL2, quem chama usa o desenho antigo. */
const FS_PED=`#version 300 es
precision highp float;uniform vec2 O;uniform float K,HP;uniform int modo,re;uniform vec3 A,B,D;uniform sampler2D N;uniform float sd;out vec4 o;
float n1(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return textureLod(N,(i+f+.5)/256.,0.).r;}
float fb(vec2 p){return n1(p)*.5+n1(p*2.03+17.)*.26+n1(p*4.1+41.)*.15+n1(p*8.3+73.)*.09;}
/* mancha de borda recortada: o contorno segue um ruído fino, em vez de um degradê borrado */
float mn(vec2 p,float a,float b){return smoothstep(a,b,fb(p)+(fb(p*8.+5.)-.5)*.3);}
float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7))+sd)*43758.5453);}
/* x: distância da junta, yz: pedaço */
vec3 lajes(vec2 p){float hh=modo==1?.44:modo==2?.8:1.,W=modo==1?1.6:re==3||re==6?2.:modo==2?1.7:2.4;p+=(vec2(n1(p*1.7),n1(p*1.7+50.))-.5)*(re==3||re==6?0.:.07);
 float r=floor(p.y/hh),x=p.x/W+hs(vec2(r,3.))*.9,c=floor(x),k=.34+.32*hs(vec2(c,r)),f=fract(x);float id=step(k,f),e=min(f<k?min(f,k-f):min(f-k,1.-f),1.)*W,v=fract(p.y/hh);return vec3(min(e,min(v,1.-v)*hh),c*2.+id,r);}
float alt(vec2 p,out vec3 q,out float raio){q=lajes(p);float gt=re==3||re==6?.018:.024,h=smoothstep(0.,gt+.05*n1(p*5.),q.x)*.5;float a=hs(q.yz+7.);
 raio=0.;if(re!=3&&re!=6){vec2 w=p+vec2(fb(p*2.),fb(p*2.+30.))*.9;float z=abs(n1(w*1.15+q.yz*3.)-.5);raio=(1.-smoothstep(0.,.011,z))*step(.74,a)*smoothstep(.0,.12,q.x);h-=raio*.28;h+=(fb(p*3.2+q.yz*5.)-.5)*(re==1||re==7?.1:.42);h-=smoothstep(.7,.78,n1(p*9.+q.yz))*.1;}
 else{h+=(fb(p*2.)-.5)*.07+(n1(p*vec2(60.,3.))-.5)*.02;vec2 u=abs(fract(p*2.)-.5);if(q.x<.16&&q.x>.05){vec2 z=(fract(p*4.)-.5);h+=smoothstep(.2,.12,length(z))*.16;}}
 h+=(a-.5)*.1;h+=((n1(p*31.)-.5)*.07+(n1(p*67.)-.5)*.045)*(re==4||re==6?.35:re==2||re==5?.6:.75);
 if(modo==0&&(re==5||re==2||re==4)){float s=smoothstep(.45,.72,fb(p*.42+9.));float on=re==5?.42+.05*sin(p.x*9.+p.y*16.+fb(p)*9.):.4+.24*(fb(p*7.)-.4);h=mix(h,max(h,on),s);}
 return h;}
void main(){vec2 p=O+vec2(gl_FragCoord.x,HP-gl_FragCoord.y)/K;vec3 q,q2;float ra,r2,e=max(1.3/K,.007),h=alt(p,q,ra),hx=alt(p+vec2(e,0.),q2,r2),hy=alt(p+vec2(0.,e),q2,r2);
 vec3 n=normalize(vec3(-(hx-h)/e*.13,-(hy-h)/e*.13,1.));if(modo==1)n=normalize(n+vec3(0.,.12,0.));
 vec3 L=normalize(vec3(-.55,-.62,.75));float a=hs(q.yz+7.),a2=hs(q.yz+31.),m=fb(p*.55+3.);
 vec3 c=mix(A,B,.12+.42*a)*(.82+.36*a2);float gf=n1(p*43.)*.55+n1(p*91.)*.45;c*=.7+.6*fb(p*5.+q.yz*2.);c*=.8+.4*gf;c=mix(c,c*vec3(1.09,1.,.9),step(.6,a2)*.7);
 float ro=.65,sp=.10;
 if(re==1||re==7){float v=abs(fb(p*1.1+q.yz*4.+fb(p*2.3)*1.4)-.47);c=mix(c,D*.35+A*.9,(1.-smoothstep(0.,.03,v))*.35);ro=.25;sp=.34;}
 if(re==3||re==6){float f=mn(p*1.3+20.,.53,.60);c=mix(c,(re==3?vec3(.20,.10,.055):vec3(.10,.10,.11))*(.6+.8*gf),f*.62);float rk=1.-smoothstep(.0,.012,abs(n1(vec2(p.x*1.3+p.y*.5,p.y*17.-p.x*7.)+q.yz*9.)-.5));c*=1.+rk*.22*(1.-f);ro=.4;sp=.28*(1.-f*.7);}
 if(re==0){float f=smoothstep(.55,.66,fb(p*.7+60.)+h*.16+(fb(p*9.)-.5)*.22);c=mix(c,vec3(.46,.49,.52),f*.26);sp=.2;}
 if(modo==0||modo==1){float s=smoothstep(.52,.62,fb(p*.42+9.)+(fb(p*6.+3.)-.5)*.26);if(re==2)c=mix(c,vec3(.075,.095,.04)*(.7+.9*n1(p*14.)),max(s*.85,(1.-smoothstep(.0,.09,q.x))*.7));if(re==5&&modo==0)c=mix(c,vec3(.33,.25,.155)*(.85+.3*n1(p*22.)),max(s*.92,(1.-smoothstep(.0,.07,q.x))*.8));if(re==4){c=mix(c,vec3(.06,.09,.075),max(s*.6,(1.-smoothstep(.0,.08,q.x))*.6));ro=.22;sp=.36;}}
/* fio de metal incrustado e pedra polida, no piso */
 float mt=0.;if(modo==0&&re!=2&&re!=3&&re!=4&&re!=6){vec2 z=mod(p+vec2(1.,.5),4.)-2.;float lo=abs(abs(z.x)+abs(z.y)-1.55),cr=min(abs(z.x),abs(z.y));mt=max(1.-smoothstep(.022,.034,lo),(1.-smoothstep(.016,.026,cr))*step(1.55,abs(z.x)+abs(z.y)));float ca=1.-smoothstep(.13,.15,max(abs(z.x),abs(z.y)));mt=max(mt,ca);mt*=smoothstep(.02,.05,q.x)*(1.-ra)*smoothstep(.3,.42,fb(p*1.4+11.));}
 c*=mix(.74,1.05,smoothstep(.42,.56,m+(fb(p*7.)-.5)*.2));/* manchas largas de sujeira */
 float oc=smoothstep(-.05,.42,h);c*=mix(.27,1.,oc);c*=1.-ra*.55;
 float d=max(dot(n,L),0.),s=pow(max(dot(n,normalize(L+vec3(0.,0.,1.))),0.),mix(90.,14.,ro))*sp;
 /* quina clara do lado da luz: separa uma pedra da outra */float qn=smoothstep(.02,.034,q.x)*(1.-smoothstep(.034,.062,q.x));c*=1.+qn*(.25+.5*clamp(dot(n.xy,L.xy)*1.6,-.6,1.));
 vec3 k=c*(.3+1.08*d)+vec3(.72,.78,.86)*s*(.5+.5*oc);k=mix(k,D*(.35+1.1*d)+vec3(1.,.9,.7)*pow(max(dot(n,normalize(L+vec3(0.,0.,1.))),0.),30.)*.45,mt*.72);k=pow(max(k,0.),vec3(.4545));o=vec4(k+(hs(gl_FragCoord.xy)-.5)*.012,1.);}`;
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
