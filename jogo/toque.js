/* Coroa Partida: jogo no celular. Alavanca que nasce onde o dedo encosta, botões em arco em volta do ataque, mira sozinha e vibração.
   IN.toque diz se a pessoa está usando o dedo; a classe "toque" no body liga o jogo/celular.css. */
const IC_T={atq:'M20 2l2 2-1 5-9 9 2 2-2 2-3-3-4 4-3-3 4-4-3-3 2-2 2 2 9-9z',contra:'M12 1l9 3v7c0 6-4 10-9 12-5-2-9-6-9-12V4zM12 5v14c3-1.500 5-4.500 5-8V7z',esquiva:'M3 4l7 8-7 8h5l7-8-7-8zM12 4l7 8-7 8h3.500l6.500-8-6.500-8z',eco:'M12 1l5 5-5 5-5-5zM5.500 11l4.500 4.500L5.500 20 1 15.500zM18.500 11l4.500 4.500-4.500 4.500-4.500-4.500z',falar:'M2 3h20v14H12l-6 6v-6H2z',pausa:'M5 3h5v18H5zM14 3h5v18h-5z',ficha:'M8 6V4a4 4 0 0 1 8 0v2h4l1 15H3L4 6zM10 6h4V4a2 2 0 0 0-4 0zM8 11v3h8v-3z'};
const svgT=k=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="${IC_T[k]}"/></svg>`;
/* lugar de cada botão: ângulo e distância a partir do ataque, e diâmetro */
const RODA={atq:[0,0,88],contra:[182,94,66],esquiva:[232,96,66],eco:[277,90,50],p0:[176,170,54],p1:[199,170,54],p2:[222,170,54],p3:[245,170,54],cura:[265,170,48],funcao:[282,143,54]};
const lugarT=k=>{const[a,d,t]=RODA[k],r=a*Math.PI/180;return`--x:${Math.round(-Math.cos(r)*d+60)};--y:${Math.round(-Math.sin(r)*d+58)};--t:${t}`};
const NOMES_T={atq:'Ataque',contra:'Escudo',esquiva:'Esquiva',eco:'Eco',p0:'poder 1',p1:'poder 2',p2:'poder 3',p3:'poder 4',cura:'Vida',funcao:'Personagem',ficha:'Mochila',mover:'Alavanca',pausa:'Pausa',pow:'os poderes'};
const emPe=()=>innerHeight>innerWidth, curto=()=>Math.min(innerWidth,innerHeight)||390;
let curtoAnt=0;const resToque=()=>{curtoAnt=curto();resAuto=Math.round(clamp(curtoAnt*2.2,720,1080))};
$('toques').innerHTML=`<div id="alav"><i></i></div>`+['atq','contra','esquiva','eco'].map(k=>`<button data-t="${k}" tabindex="-1" style="${lugarT(k)}" aria-label="${NOMES_T[k]}"><i>${svgT(k)}</i><span></span></button>`).join('')+`<div id="cantoT"><button data-m="ficha" tabindex="-1" aria-label="Inventário">${svgT('ficha')}</button><button data-m="pausa" tabindex="-1" aria-label="Pausa">${svgT('pausa')}</button></div>`;
{const s=document.createElement('style');s.textContent=['p0','p1','p2','p3','cura','funcao'].map((k,i)=>`.toque #poderes>div:nth-child(${i+1}){${lugarT(k)}}`).join('');document.head.append(s)}
/* ================= LIGAR E DESLIGAR ================= */
const tamBotoes=()=>{document.documentElement.style.setProperty('--b',(op.botoes||1)*clamp(curto()/390,.86,1.35)+'px');document.body.dataset.tmini=op.mini};
function usaToque(v){v=!!v;if(!!IN.toque===v)return;IN.toque=v;document.body.classList.toggle('toque',v);IN.mouse=false;soltaDedos();
 /* tela pequena não precisa de tantos pontos: 2,2 por ponto de CSS já fica nítido */
 if(v)resToque();else resAuto=9999;tamBotoes();if(typeof quadro==='function'&&G){medir();if(telaAnt)ui(true)}}
/* ================= DEDOS ================= */
const dedos=new Map();let alav=null;const RA=54;
const soltaDedos=()=>{for(const d of dedos.values()){solta(d.a);d.b?.classList.remove('ap')}dedos.clear();alav=null;pintaAlav()};
function pintaAlav(){const A=$('alav'),r=RA*(op.botoes||1);A.classList.toggle('on',!!alav);if(!alav){A.style.left=A.style.top='';A.firstChild.style.transform='';return}A.style.left=alav.X+'px';A.style.top=alav.Y+'px';A.firstChild.style.transform=`translate(${alav.x*r}px,${alav.y*r}px)`}
$('jogo').addEventListener('pointerdown',e=>{if(e.pointerType!=='touch')return;if(telaAnt&&!IN.toque){/* troca a tela só depois do toque, senão o primeiro botão não responde */setTimeout(()=>usaToque(true),350);return}usaToque(true);if(telaAnt||e.target.closest('#cantoT,#mini'))return;
 const b=e.target.closest('#toques button,#poderes>div');
 if(b){let a=b.dataset.t;if(!a){a=['p0','p1','p2','p3','cura','funcao'][[...$('poderes').children].indexOf(b)];if(b.classList.contains('vazio'))return}
  if(e.cancelable)e.preventDefault();b.classList.add('ap');dedos.set(e.pointerId,{a,b,x:e.clientX,y:e.clientY});aperta(a);return}
 if(!alav&&e.clientX<innerWidth*.6){alav={id:e.pointerId,X:e.clientX,Y:e.clientY,x:0,y:0};pintaAlav()}});
addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){if(IN.toque&&Math.abs(e.movementX)+Math.abs(e.movementY)>2)usaToque(false);return}
 if(alav&&e.pointerId===alav.id){const r=RA*(op.botoes||1);let x=(e.clientX-alav.X)/r,y=(e.clientY-alav.Y)/r;const m=Math.hypot(x,y);if(m>1){/* passou da borda: a alavanca vem junto com o dedo */alav.X+=(x-x/m)*r;alav.Y+=(y-y/m)*r;x/=m;y/=m}alav.x=x;alav.y=y;pintaAlav();return}
 const d=dedos.get(e.pointerId);if(d&&d.a==='atq'){const x=e.clientX-d.x,y=e.clientY-d.y,m=Math.hypot(x,y);d.m=m>30?[x/m,y/m]:null}});
for(const k of['pointerup','pointercancel'])addEventListener(k,e=>{if(alav&&e.pointerId===alav.id){alav=null;pintaAlav()}const d=dedos.get(e.pointerId);if(d){dedos.delete(e.pointerId);d.b.classList.remove('ap');if(![...dedos.values()].some(q=>q.a===d.a))solta(d.a)}});
$('cantoT').addEventListener('click',e=>{const m=e.target.closest('button')?.dataset.m;if(!m||telaAnt)return;if(m==='pausa')alterna();else{volta='';sel='';abre('inv')}});
/* tocar na miniatura abre o mapa inteiro */
$('mini').addEventListener('click',()=>{if(IN.toque&&!telaAnt){volta='';abre('mundo')}});
/* por quadro, depois do controle: passa a alavanca e o arrasto do ataque para a entrada */
let trAnt=0,vibT=0;
function lerToque(){if(!IN.toque)return;if(telaAnt&&(dedos.size||alav))soltaDedos();
 if(alav){const m=Math.hypot(alav.x,alav.y);if(m>.16){const f=clamp((m-.1)/.5,0,1)/m;IN.gx=alav.x*f;IN.gy=alav.y*f}}
 for(const d of dedos.values())if(d.m){IN.ax=d.m[0];IN.ay=d.m[1]}
 const t=performance.now();if(op.vibra!==false&&trauma>.3&&trauma>trAnt+.1&&t>vibT){vibT=t+140;navigator.vibrate?.(Math.round(clamp(trauma*46,12,46)))}trAnt=trauma}
/* mira no celular: primeiro quem está para onde o dedo aponta, depois quem estiver mais perto */
function miraToque(p){if(!op.mira)return p.olha;const e=(IN.x||IN.y)&&alvoPerto(p.x,p.y,7,p.olha,1.1)||alvoPerto(p.x,p.y,IN.x||IN.y?3:7);return e?angDe(p,e):p.olha}
/* ================= HUD DO TOQUE ================= */
function hudToque(p){const r=p.rip&&p.rip.src,q=(k,i,t,c)=>{const b=document.querySelector(`#toques [data-t=${k}]`),h=i+'|'+t+'|'+c;if(hv['T'+k]===h)return;hv['T'+k]=h;b.firstChild.innerHTML=svgT(i);b.lastChild.textContent=t;b.className=c+(b.classList.contains('ap')?' ap':'')};
 q('atq','atq',r?'Executar':'',r?'vez':'');q('contra','contra',r?'Puxar':'',r?'vez':'');q('esquiva','esquiva',r?'Pelas costas':'',r?'vez':p.sta<1?'fraco':'');
 const n=G.ecos.length;if(G.perto)q('eco','falar','Falar','vez');else q('eco','eco',n?'':'',n?'tem':'fraco');poeE('toques','--n',n+'');poeE('toques','--ec',n?ECO[G.ecos[n-1]][1]:'#ffffff55');poeE('toques','--st',(p.sta/staMax()).toFixed(2))}
/* inimigos fora da tela: seta vermelha na borda */
function setasFora(){const vw=VW/C/2,vh=VH/C/2,m=.55;let n=0;for(const e of G.foes){if(e.hp<=0||e.nasce>0)continue;const x=e.x-cam.X,y=e.y-cam.Y;if(Math.abs(x)<vw+.3&&Math.abs(y)<vh+.6)continue;if(++n>6)break;const k=Math.min((vw-m)/Math.max(.01,Math.abs(x)),(vh-m)/Math.max(.01,Math.abs(y)));g.save();g.translate((cam.X+x*k)*C,(cam.Y+y*k)*C);g.rotate(Math.atan2(y,x));g.globalAlpha=.9;poly([[C*.3,0],[-C*.18,-C*.26],[-C*.07,0],[-C*.18,C*.26]],'#070609');poly([[C*.21,0],[-C*.12,-C*.17],[-C*.03,0],[-C*.12,C*.17]],'#e35562');g.restore()}}
/* ================= TELAS ================= */
const TELA_TOQUE=()=>{const L=(i,n,d,c='#dea132')=>`<div class="ctl" style="--c:${c}"><i>${i}</i><p><b>${n}</b>${d}</p></div>`;return`<h2>Controles</h2><div class="ctls">${L('<u class="mini"></u>','Andar','Encoste o dedo em qualquer lugar da esquerda e arraste.')}${L(svgT('atq'),'Atacar','Segure para emendar golpes. A mira busca o inimigo sozinha; arraste o botão para escolher o lado.','#df853b')}${L(svgT('contra'),'Escudo','Toque no instante do golpe dourado para contra-atacar.','#e4c158')}${L(svgT('esquiva'),'Esquivar','Vai para onde você está andando. O anel verde é a sua stamina.','#adda6f')}${L(svgT('eco'),'Eco','Solta os golpes que você guardou. Perto de alguém, vira Falar.','#c1b6a9')}${L(svg('raio'),'Poderes','Os quatro do arco de fora. Apagado é porque falta mana.','#66d0e6')}${L(svg('fonte'),'Poção de vida','Cura na hora. O número diz quantas você tem.','#3dc483')}</div><div class="doisB">${bt('volta','','Voltar','','class="ir"')}${bt('ajudaC','','Como lutar')}</div>`};
/* deita a tela quando o navegador deixa; se não deixa, o jogo segue em pé */
const deita=()=>{if(IN.toque&&op.deita!==false)try{screen.orientation?.lock?.('landscape')?.catch(()=>{})}catch{}};
let peAnt=emPe();addEventListener('resize',()=>{if(!IN.toque)return;tamBotoes();if(Math.abs(curto()-curtoAnt)>80){resToque();medir()}if(peAnt!==emPe()){peAnt=emPe();soltaDedos();if(telaAnt)ui(true)}});
/* saiu do jogo (ligação, outra aba): pausa e cala o som */
document.addEventListener('visibilitychange',()=>{if(document.hidden){soltaDedos();if(G&&!telaAnt&&!window.semPausa&&!emG())abre('pausa');if(IN.toque)ac?.suspend?.().catch(()=>{})}else if(ac)ac.resume?.().catch(()=>{})});
/* o iPhone só solta o som depois que o dedo levanta */
addEventListener('pointerup',e=>{if(e.pointerType==='touch'&&ac&&ac.state!=='running')ac.resume().catch(()=>{})});
/* alguns Android dizem que têm mouse: o nome do aparelho desempata */
if(matchMedia('(hover:none) and (pointer:coarse)').matches||navigator.userAgentData?.mobile||/Android|iPhone|iPad|iPod/.test(navigator.userAgent)||/Mac/.test(navigator.platform)&&navigator.maxTouchPoints>1)usaToque(true);
