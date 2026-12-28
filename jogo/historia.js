/* Brasa destronada: HISTÓRIA PRINCIPAL. Este arquivo é o lugar dela.
   Cada fala é ['quem','texto']. Quem pode ser: 'heroi', 'rainha', 'narrador', um amigo (concha, lume, musgo, pinca, boia, corda, pixel, orbita),
   um andarilho (fuligem, bilhete, tico, ferrugem, brasilda, girino, sininho, nilo) ou 'vilao' (o vilão da fase em que a cena passa).
   Lista vazia não mostra nada. O passo a passo está em HISTORIA.md. */
const HISTORIA={
 abertura:[],                       /* na primeira partida, antes da fase 1 */
 reinos:[...Array(8)].map(()=>({entrada:[],fim:[]})), /* entrada: ao chegar no reino; fim: depois do último vilão dele */
 fases:{},                          /* por número da fase: 12:{antes:[],depois:[]}; "antes" é antes do vilão */
 final:[]                           /* depois da Rainha Geada, antes da tela de vitória */
};
/* ---- tocador de cenas: serve para qualquer lista de falas ---- */
const vistaH=k=>{meta.viu=meta.viu||{};if(meta.viu[k])return true;meta.viu[k]=1;save();return false};
/* mostra as falas e depois chama fim(); devolve falso se não há nada para mostrar */
function cenaH(L,fim){if(!L||!L.length){return false}G.cena={L,i:0,fim,de:G.scr};G.scr='cena';return true}
const quemH=q=>q==='vilao'?PH().key:q==='heroi'?G.cls:q;
const nomeH=q=>q==='narrador'?'':q==='heroi'?CLASSES[G.cls].h:q==='vilao'?FOES[PH().key].n:q==='rainha'?FOES.rainha.n:NOMES[q]||q;
const TELA_CENA=()=>{const c=G.cena,[q,t]=c.L[c.i];return`<div class="cenah ${q==='narrador'?'narra':''}">${q==='narrador'?'':`<img src="${portrait(quemH(q))}" alt="">`}<div class="bal">${nomeH(q)?`<b>${nomeH(q)}</b>`:''}<p>${t}</p><div class="doisB">${bt('cena','1',c.i<c.L.length-1?'Continuar':'Seguir','','class="ir"')}${c.L.length>1?bt('cena','0','Pular cena'):''}</div></div></div>`};
function avancaCena(v){const c=G.cena;if(v==='1'&&c.i<c.L.length-1){c.i++;return}G.cena=null;G.scr=c.de==='cena'?null:c.de||null;c.fim&&c.fim()}
/* chamadas do jogo */
function cenaEntrada(){const i=ph();if(G.room%4!==1&&!ehChefe(G.room))return;const H_=HISTORIA,L=[],p=(k,l)=>{if(l&&l.length&&!vistaH(k))L.push(...l)};
 if(G.room===1)p('abertura',H_.abertura);if((G.room-1)%20===0)p('r'+realm(),H_.reinos[realm()].entrada);if(ehChefe(G.room))p('a'+(i+1),H_.fases[i+1]?.antes);if(L.length)cenaH(L)}
function cenaFim(fim){const i=ph(),L=[],p=(k,l)=>{if(l&&l.length&&!vistaH(k))L.push(...l)};p('d'+(i+1),HISTORIA.fases[i+1]?.depois);if(G.room%20===0)p('f'+realm(),HISTORIA.reinos[realm()].fim);if(G.room>=ROOMS)p('final',HISTORIA.final);return L.length?cenaH(L,fim):false}
