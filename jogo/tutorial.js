/* Groundless King: tutorial jogável. Uma sala fechada e segura, um passo por vez; cada passo só avança quando a pessoa faz a ação.
   O progresso de verdade fica parado em tutGuarda (motor.js) e o tutorial joga com uma cópia: nada do que acontece aqui é salvo.
   tut = {i passo, n quantos já fez, ok tempo do "muito bem", e soldado de treino, esp pausa até o próximo golpe, erro, ap aparou} */
let tut=null, tutMonta=0;
const tkT=a=>`<kbd>${tecla(a)}</kbd>`;
const dedoT=()=>IN.toque&&!IN.controle, avisoC=()=>op.contraste?'azul':'dourada';
/* alvo = botão que acende na tela; cor = golpe que o soldado repete neste passo */
const PASSOS_T=[
 {t:'Andar',n:2,alvo:'mover',x:()=>dedoT()?'Encoste o dedo no lado esquerdo da tela e arraste. Vá até o círculo dourado.':`Use ${tkT('mover')} para andar. Vá até o círculo dourado.`,
  ini(){const p=G.p;tut.pt={x:p.x+3.3,y:p.y-1}},
  ve(){const p=G.p;if(tut.pt&&dist(tut.pt,p)<.9){fezT();onda(tut.pt.x,tut.pt.y,1.7,'#ffd34d',.4);tut.pt=tut.ok?null:{x:p.x-4.6,y:p.y-.8}}}},
 {t:'Atacar',n:4,alvo:'atq',x:()=>`Chegue perto do soldado de treino e acerte com ${tkT('atq')}${dedoT()?', o botão aceso':''}. Segure para emendar os golpes.`,
  ini(){poeSoldado();tut.h=G.hits},ve(){if(G.hits>tut.h){fezT(G.hits-tut.h);tut.h=G.hits}}},
 {t:'Esquivar',n:2,alvo:'esquiva',x:()=>`Aperte ${tkT('esquiva')} enquanto anda. Durante a esquiva nenhum golpe pega. Ela gasta stamina, ${dedoT()?'o anel verde do botão':'a barra verde'}.`,
  ve(){const e=G.p.est==='esq';if(e&&!tut.a)fezT();tut.a=e}},
 {t:'Aviso vermelho',n:2,cor:'rubro',alvo:'esquiva',x:()=>`Área vermelha com listras não dá para defender. ${tut.erro?'Pegou você. Saia antes de ela encher, ou use':'Saia dela ou use'} ${tkT('esquiva')}.`},
 {t:'Aviso dourado',n:2,cor:'ouro',x:()=>tut.ap&&G.p.rip?`Boa! Agora ataque com ${tkT('atq')}. O golpe depois do contra-ataque é muito mais forte.`:tut.erro?`Quase. Espere a área ${avisoC()} acabar de encher e só então aperte ${tkT('contra')}.`:`Área ${avisoC()} dá para contra-atacar. Quando ela acabar de encher, aperte ${tkT('contra')}.`,
  get alvo(){return tut.ap&&G.p.rip?'atq':'contra'},ini(){tut.h=G.aparos},
  ve(){const p=G.p;if(G.aparos>tut.h){tut.h=G.aparos;tut.ap=1;tut.erro=0;if(p.rip)p.rip.t=2.4}if(p.est==='exec'&&tut.ap){tut.ap=0;fezT()}if(tut.ap&&!p.rip&&p.est!=='exec')tut.ap=0}},
 {t:'Usar um poder',n:1,alvo:'p0',x:()=>`Aperte ${dedoT()?'o círculo do poder':tkT('p0')} para soltar o Relâmpago. Poder gasta mana, a barra roxa. Acertar golpes enche a mana de novo.`,
  ini(){G.pow=[{k:'relampago',l:1}];G.en=tut.h=enMax()},ve(){if(G.pow[0]&&G.pow[0].cd>0)fezT()}},
 {t:'Beber a poção',n:1,alvo:'cura',x:()=>`Sua vida está baixa. Aperte ${tkT('cura')} para beber a poção. O número mostra quantas você tem.`,
  ini(){G.hp=G.max*.35;G.tok=1},ve(){if(!G.tok)fezT()}},
 {t:'Luta de verdade',n:2,x:()=>`Derrote os dois guardas. ${op.contraste?'Azul':'Dourado'}: contra-ataque. Vermelho: esquive.`,
  ini(){const s=tut.e;if(s){efeito({k:'portal',x:s.x,y:s.y,d:.5,r:.9});tut.e=null}G.hp=G.max;G.tok=1;G.en=enMax();const p=G.p,x=clamp(p.x,7,W-7);G.foes=[];for(const k of[-1,1]){const e=nascer('guarda',x+k*4,clamp(p.y+.6,4,H-4),.9+k*.25);e.vel=1.3/ritmo();e.cd=1.2}},
  ve(){const n=2-G.foes.filter(e=>e.hp>0).length;if(n>tut.n)fezT(n-tut.n)}}];
/* ================= COMEÇAR E SAIR ================= */
function comecaTut(auto){if(GR)largaGrupo();if(tutGuarda)saiTut();if(!auto&&IN.toque&&op.cheia)cheia(true);
 tutGuarda=meta;meta=JSON.parse(JSON.stringify(meta));Object.assign(meta,{eq:{},own:{},start:0,tut:9});
 tutMonta=1;naoSalva=true;try{novaPartida()}finally{naoSalva=false;tutMonta=0}
 arena(false,true);Object.assign(G,{portas:null,ponto:null,foes:[],objs:[],itens:[],allies:[],npcs:[],golpes:[],balas:[],ondas:[['*']],prox:1e9,obj:null,sup:null,gaiola:null,espera:0,limpa:0,quente:0,pow:[],tok:0,scr:null,mec:null,mar:null,hp:G.max});
 AQ().chao=null;mudouSala();faixa=null;agenda=[];tune.jan=.17-DIF[op.dif][3];pausado=false;volta='';confirma='';
 document.body.classList.add('tutorial');tut={i:-1,n:0,ok:0,esp:1};proxT();ui()}
/* devolve o progresso de verdade; vale para quem termina, quem pula e quem começa outra partida no meio */
function saiTut(){if(!tutGuarda)return;meta=tutGuarda;tutGuarda=null;tut=null;tune.jan=0;meta.tutF=1;document.body.classList.remove('tutorial');delete document.body.dataset.tut;save()}
const pulaTut=()=>{pausado=false;menuInicial();save()};
{const n0=novaPartida;novaPartida=function(...a){if(!tutMonta)saiTut();return n0(...a)}}
/* quem nunca jogou: sem partida guardada, sem conta e sem nenhum progresso */
const novatoT=()=>!meta.tutF&&!meta.tut&&!meta.wmax&&!meta.moedas&&!meta.ash&&!meta.bag.length&&!Object.keys(meta.own).length&&!Object.keys(meta.rec||{}).length&&!lePartida()&&!lsL('brasa1-conta');
/* abre sozinho quando o carregamento termina; semTutorial é o sinal dos testes que precisam do menu */
{const t=setInterval(()=>{if(!document.body.classList.contains('pronto')||document.readyState!=='complete')return;clearInterval(t);if(!window.semTutorial&&!window.treino&&!GR&&!location.hash&&!pausado&&G.scr==='menu'&&novatoT())comecaTut(1)},150)}
/* ================= PASSOS ================= */
const passoAtual=()=>PASSOS_T[tut.i];
function proxT(){tut.i++;Object.assign(tut,{n:0,ok:0,erro:0,ap:0,a:0,pt:null,esp:1.4});const P=passoAtual();if(!P){tut.i--;tutGuarda.tutF=1;save();G.foes=[];G.golpes=[];G.scr='tutF';return}P.ini?.()}
function fezT(n=1){const P=passoAtual();if(tut.ok)return;tut.n=Math.min(P.n,tut.n+n);toca(tut.n<P.n?'ok':'level');if(tut.n>=P.n)tut.ok=1.3}
function poeSoldado(){const p=G.p,e=nascer('guarda',p.x+(p.x>W/2?-3:3),clamp(p.y,4,H-4),.5);e.hp=e.max=1e6;e.cd=9;tut.e=e}
/* golpe de treino: bem mais lento que o da fase. Só conta se terminou sem acertar ninguém */
function* golpeTreino(e,cor){const d=G.dor;yield*corte(e,{tel:1.25,r:cor==='rubro'?2:1.7,ab:2.4,v:3,cor,fim:.3});if(!tut||tut.e!==e)return;if(G.dor>d)tut.erro=1;else if(cor==='rubro')fezT()}
function passoTut(dt){const p=G.p,e=tut.e,P=passoAtual();if(G.scr)return;
 if(tut.cai>0&&(tut.cai-=dt)<=0){curar(G.max);aviso('No tutorial você não morre. Vida cheia de novo.')}
 if(tut.ok){if((tut.ok-=dt)<=0)proxT()}else P.ve?.();
 if(!e||!tut||G.scr)return;
 e.cd=9;e.ps=0;e.vel=1/ritmo();e.quieto=P.cor?.8:.001;if(e.co)e.arm=1;
 if(P.cor&&!tut.ok&&!e.co&&!(e.stun>0)&&!(e.nasce>0)&&p.est!=='exec'&&!p.rip&&!(P.cor==='ouro'&&p.ripCd>G.t)&&(tut.esp-=dt)<=0&&dist(e,p)<2.8){e.co=golpeTreino(e,P.cor);e.esp=0;tut.esp=1}}
{const p0=passo;passo=function(dt){p0(dt);if(tut)passoTut(dt)}
 /* no tutorial ninguém morre: a conta do dano é feita com vida sobrando e o resultado para em 1 */
 const f0=ferir;ferir=function(...a){if(!tut||longeG())return f0(...a);const h=G.hp;G.hp=h+1000;f0(...a);G.hp=Math.min(h,Math.max(1,G.hp-1000));if(G.hp<=1&&G.hp<h&&!(tut.cai>0))tut.cai=1}
 /* seta em volta do herói e círculo no chão */
 const d0=destinos;destinos=function(){return tut&&tut.pt?[tut.pt]:d0()}
 const c0=circuloVivo;circuloVivo=function(){c0();const q=tut&&tut.pt;if(!q)return;const k=still?0:Math.sin(tR*3)*.05;glow(q.x*C,q.y*C,C*1.5,'#ffc94a',.45);anelQ(q.x,q.y,.85+k,1,'#ffd34d');anelQ(q.x,q.y,.5-k,1,'#c39bff');luz(q.x,q.y,2.6,'#ffd34d',.6)}}
/* ================= TELA ================= */
function hudTut(){const P=passoAtual(),ok=tut.ok>0;poeH('tutT',`<small>Passo ${tut.i+1} de ${PASSOS_T.length}</small><b>${ok?'Muito bem!':P.t}</b><p>${ok?P.t+': feito.':P.x()}</p>${P.n>1?`<i aria-hidden="true">${'<s></s>'.repeat(tut.n)}${'<u></u>'.repeat(P.n-tut.n)}</i>`:''}`);
 $('tut').classList.toggle('ok',ok);poeE('tut','--q',((tut.i+(ok?1:tut.n/P.n))/PASSOS_T.length).toFixed(3));const a=ok?'':P.alvo||'';if(document.body.dataset.tut!==a)document.body.dataset.tut=a}
const TELA_PAUSAT=()=>`${cabT('','Pausa','Tutorial')}<nav class="lista">${bi('espada','fecha','','Voltar ao tutorial','','class="ir"')}${bi('tempo','opcoes','','Opções')}${bi('mais','controles','','Controles')}${bi('sombra','pulaTut','','Pular tutorial','Vai para o menu. Dá para refazer quando quiser.')}</nav>`;
const TELA_FIMT=()=>`${cabT('','Tutorial completo','Você já sabe o que precisa para a primeira fase.')}<ul class="resT"><li><b>Vermelho com listras</b>Esquive ou saia da área.</li><li><b>${op.contraste?'Azul':'Dourado'}</b>Contra-ataque e depois ataque.</li><li><b>Mana</b>Acerte golpes para usar poderes.</li><li><b>Poção</b>Guarde para quando a vida estiver baixa.</li></ul><nav class="lista">${bi('espada','oficina','fases','Jogar','Escolha a primeira fase no mapa','class="ir"')}${bi('tempo','tutorial','','Refazer o tutorial')}${bi('sombra','pulaTut','','Ir para o menu')}</nav>`;
const TAC={tutorial(){comecaTut()},pulaTut};
/* o botão de pular é o único do painel: Tab chega nele, Enter usa, e qualquer outra tecla devolve o foco ao jogo */
{const b=$('tutP');b.addEventListener('pointerdown',e=>e.stopPropagation());b.addEventListener('click',()=>{if(tut&&!telaAnt){toca('ok');pulaTut()}});
 addEventListener('keydown',e=>{if(!tut||telaAnt||captura||e.ctrlKey||e.metaKey||e.altKey)return;if(e.code==='Tab'){e.preventDefault();e.stopImmediatePropagation();document.activeElement===b?b.blur():b.focus();return}
  if(document.activeElement!==b)return;if(e.code==='Enter'||e.code==='NumpadEnter'){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)b.click()}else b.blur()},true)}
