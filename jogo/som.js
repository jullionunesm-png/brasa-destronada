/* Brasa destronada: som e música sintetizados na hora, sem arquivos. */
let ac=null,out=null,filtro=null,barS=null,barM=null,ruidoB=null;const ultS={};
function acorda(){if(!ac)try{ac=new(window.AudioContext||window.webkitAudioContext)();const c=ac.createDynamicsCompressor();c.threshold.value=-16;c.ratio.value=5;filtro=ac.createBiquadFilter();filtro.type='lowpass';filtro.frequency.value=19000;out=ac.createGain();barS=ac.createGain();barM=ac.createGain();barS.connect(filtro);barM.connect(filtro);filtro.connect(out);out.connect(c);c.connect(ac.destination);
 ruidoB=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=ruidoB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;volumes()}catch{ac=null;return}if(ac.state==='suspended')ac.resume().catch(()=>{})}
for(const e of['keydown','pointerdown'])addEventListener(e,acorda);
function volumes(){if(!ac)return;barS.gain.value=op.som;barM.gain.value=op.mus*.8}
function tom(type,f0,f1,d,v,at=0,bus=barS,ata=.002){const t=ac.currentTime+at,o=ac.createOscillator(),q=ac.createGain();o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+d);q.gain.setValueAtTime(.0001,t);q.gain.exponentialRampToValueAtTime(v,t+ata);q.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(q);q.connect(bus);o.start(t);o.stop(t+d+.03)}
function chia(d,v,f0,f1=f0,at=0,q=1,bus=barS){const t=ac.currentTime+at,n=ac.createBufferSource(),f=ac.createBiquadFilter(),a=ac.createGain();n.buffer=ruidoB;n.loop=true;f.type='bandpass';f.Q.value=q;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(Math.max(40,f1),t+d);a.gain.setValueAtTime(v,t);a.gain.exponentialRampToValueAtTime(.0001,t+d);n.connect(f);f.connect(a);a.connect(bus);n.start(t,Math.random()*.8);n.stop(t+d+.02)}
const SND={
 corte(i=0){chia(.13,.5,900+i*180,3200,0,1.4)},corteF(){chia(.2,.7,500,3600,0,1.2);tom('sine',160,70,.16,.16)},
 h(){const k=Math.min(14,G?G.combo:0);tom('triangle',230+k*14,80,.09,.28);chia(.07,.55,2400,900)},crit(){tom('square',620,140,.13,.1);tom('triangle',1500,420,.18,.16,.01);chia(.14,.7,3400,1200)},heavy(){tom('sine',180,36,.3,.7);chia(.18,.7,900,300)},
 brk(){for(const[f,a]of[[1900,0],[1400,.04],[2500,.08]])tom('triangle',f,f*.5,.2,.14,a);chia(.32,.6,4600,1800)},
 guarda(){tom('triangle',420,640,.07,.12);chia(.05,.2,5000)},
 aparo({p,n=1}={}){const f=880*Math.pow(1.122,Math.min(6,n-1));tom('square',f*2.01,f*1.98,.09,.07);tom('triangle',f*1.5,f*1.49,p?.7:.3,.24);tom('sine',f*2.76,f*2.75,p?.9:.35,.14);tom('sine',f*4.07,f*4.06,p?.6:.2,.07);chia(.06,.8,6500,3000);if(p){tom('sine',90,34,.42,.7);tom('sine',f*3,f*3,1.1,.06,.05)}},
 perf(){tom('sine',1320,1320,.35,.16);tom('sine',1980,1980,.5,.12,.05);chia(.4,.25,5000,600)},dash(){chia(.18,.5,700,2600,0,.9);tom('sine',220,520,.12,.08)},
 saque(){chia(.12,.4,3000,7500,0,3);tom('sine',1200,2400,.1,.08)},execucao(){tom('sine',140,28,.5,.95);chia(.3,.95,5200,500);tom('sawtooth',900,60,.22,.16);tom('triangle',2600,2590,.6,.07,.02)},
 sombra(){tom('sine',700,120,.3,.2);chia(.3,.3,400,2400)},vortice(){chia(.45,.6,300,2600,0,2);tom('sawtooth',70,260,.4,.12)},eco(i=0){tom('triangle',500+i*160,1500+i*200,.16,.2);chia(.16,.5,1200,5200)},
 viva(){[392,523,659,784,1047].forEach((f,i)=>tom('triangle',f,f,.35,.14,i*.05));tom('sine',70,40,.7,.6);chia(.6,.4,600,4000)},
 boss(){tom('sawtooth',98,44,1.1,.24);tom('sawtooth',103,46,1.1,.2);tom('sine',62,30,1.3,.7);chia(.7,.5,320,120)},z(){tom('sawtooth',1700,70,.2,.1);chia(.2,.6,4200,1500)},n(){tom('sine',150,38,.42,.6);chia(.28,.5,700,150)},s(){tom('triangle',820,300,.09,.12);chia(.05,.14,3000)},
 hurt(){tom('sawtooth',230,50,.3,.26);tom('sine',110,34,.3,.5);chia(.16,.5,1200,300)},morte(){tom('sawtooth',300,30,1.4,.26);chia(1.2,.5,2200,120)},mortechefe(){tom('sine',120,24,1.8,.95);chia(1.6,.8,3000,90);[196,147,98].forEach((f,i)=>tom('sawtooth',f,f*.5,.9,.14,i*.12))},
 kill(){tom('triangle',360,70,.14,.22);chia(.16,.5,1800,400)},aviso(){tom('sine',2350,2350,.09,.07);tom('sine',3520,3520,.1,.035,.02)},nasce(){tom('sine',120,320,.2,.12)},ouro(){tom('sine',1900+Math.random()*300,2500,.07,.06)},passo(){chia(.035,.05,700)},
 porta(){tom('sine',90,160,.6,.24);[523,784].forEach((f,i)=>tom('triangle',f,f,.4,.12,i*.12))},entra(){chia(.4,.4,300,1800)},madeira(){tom('square',190,70,.08,.14);chia(.12,.6,1100,400)},metal(){tom('triangle',1250,1180,.16,.18);chia(.06,.5,4200)},gelo(){for(const f of[2100,2800,3500])tom('sine',f,f*1.02,.2,.05,Math.random()*.06)},
 nao(){tom('square',170,130,.1,.07)},poder(){tom('triangle',300,1200,.2,.16);chia(.25,.45,600,3600)},level(){[523,659,784,1047].forEach((f,i)=>tom('triangle',f,f,.24,.15,i*.07))},item(){tom('sine',880,1320,.12,.15);tom('sine',1320,1760,.12,.1,.06)},ui(){tom('sine',620,720,.05,.08)},ok(){tom('triangle',440,880,.12,.14)}};
function snd(k,o){if(!ac||ac.state!=='running'||!SND[k]||!op.som)return;const n=performance.now();if(n-(ultS[k]||0)<(k==='ouro'?70:38))return;ultS[k]=n;SND[k](o)}
/* música: percussão, baixo e melodia que crescem com a luta */
const MR=[[110,[0,3,7,10,12,15]],[98,[0,2,6,7,11,14]],[130.8,[0,2,4,7,9,12]],[82.4,[0,1,5,7,8,12]],[73.4,[0,2,3,7,9,14]],[103.8,[0,1,4,5,7,10]],[92.5,[0,3,5,7,10,12]],[123.5,[0,4,7,11,14,16]]];let passoM=0,proxM=0;
setInterval(()=>{if(!ac||ac.state!=='running'||!G||document.hidden||!op.mus)return;
 filtro.frequency.setTargetAtTime(pausado||G.scr?1400:lento.t>0&&lento.f<.5?900:19000,ac.currentTime,.06);
 const bossV=G.foes.some(e=>boss(e)),luta=G.foes.length>0&&!G.scr,niv=bossV?3:luta?2:G.scr==='menu'?0:1,bpm=[84,100,138,154][niv],d=60/bpm/4,[raiz,E]=MR[realm()];if(proxM<ac.currentTime)proxM=ac.currentTime+.03;
 while(proxM<ac.currentTime+.16){const s=passoM%16,c=Math.floor(passoM/16),at=proxM-ac.currentTime,ac4=[0,0,3,4][c%4],b=raiz/2*Math.pow(2,[0,3,-2,5][ac4%4]/12);
  if(niv>1){if(s%8===0||(niv>2&&s%16===10)||s===6)tom('sine',150,38,.16,.55,at,barM);if(s%8===4){chia(.12,.32,1900,900,at,.8,barM);tom('triangle',210,120,.08,.14,at,barM)}chia(.03,s%4===2?.16:.07,8500,8000,at,1,barM);if(s%2===0||niv>2)tom('sawtooth',b*(s%8===6?2:1),b,d*1.5,.085,at,barM)}
  if(niv<2&&s===0){for(const k of[0,2,4])tom('triangle',raiz*Math.pow(2,E[k%6]/12),raiz*Math.pow(2,E[k%6]/12),d*15,.045,at,barM,.4);tom('sine',b,b,d*15,.13,at,barM,.3)}
  const n=E[(passoM*5+(passoM>>3)*2+c)%6],f=raiz*2*Math.pow(2,n/12);if(niv>1?(s%4!==3||niv>2):s%4===0&&(passoM*7+c)%3){tom(niv>2?'square':'triangle',f,f,d*(niv>1?1.6:5),niv>2?.026:niv>1?.05:.04,at,barM,.005);if(niv<2)tom('sine',f*2,f*2,d*6,.012,at+d*2,barM,.02)}
  if(niv>2&&s===0)for(const k of[0,2,4])tom('sawtooth',raiz*Math.pow(2,E[k]/12),raiz*Math.pow(2,E[k]/12),d*13,.026,at,barM,.03);
  if(G.viva>0&&s%2===0)tom('triangle',f*2,f*2,d,.04,at,barM);passoM++;proxM+=d}},50);
