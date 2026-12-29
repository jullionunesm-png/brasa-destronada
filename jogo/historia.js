/* Groundless King: HISTÓRIA PRINCIPAL. O rei Ardan cancelou o inverno, a Rainha Geada tomou o trono, e ele sobe os oito reinos para devolver o que tirou.
   Quem mexeu os dois foi Lúcifer, que se mostra antes de Cérbero (fase 39) e é a luta final (fase 40).
   Cada fala é ['quem','texto']. Quem pode ser: 'heroi', 'rainha', 'lucifer', 'narrador', um amigo (concha, lume, musgo, pinca, boia, corda, pixel, orbita),
   um andarilho (fuligem, bilhete, tico, ferrugem, brasilda, girino, sininho, nilo) ou 'vilao' (o vilão da fase em que a cena passa).
   Lista vazia não mostra nada. O passo a passo está em HISTORIA.md. */
const HISTORIA={
 abertura:[['narrador','Oito reinos viviam da mesma magia, guardada na ametista da coroa do rei Ardan.'],['narrador','Numa noite sem lua, a Rainha Geada entrou no castelo. Nenhum guarda levantou a lança.'],['rainha','Você teve todos os dias do ano, Ardan. Agora eu fico com os que sobraram.'],['narrador','Ela arrancou o salão do trono do chão, mandou para o céu e jogou o rei da torre mais alta.'],['narrador','Da janela, alguém com seis asas assistia à queda.'],['heroi','A coroa partiu na queda. A pedra trincou, mas ainda responde.'],['heroi','Oito reinos até o trono. Vou a pé, se precisar.']],
 reinos:[
  {entrada:[['heroi','A minha cozinha. Eles mataram quem não quis servir.'],['narrador','As passagens estão fechadas com gelo. Ele só derrete quando não sobra ninguém de pé.']],fim:[['heroi','O sino era do meu batizado. Ela pôs para tocar contra mim.'],['narrador','Do outro lado do portão gelado, mil espelhos viram a cabeça ao mesmo tempo.']]},
  {entrada:[['heroi','Palácio dos Espelhos. Eu mandei cobrir todos no ano em que o inverno não veio.'],['rainha','Descobri um por um. Você devia olhar.']],fim:[['heroi','Ele lutava igual a mim. Até no jeito de não escutar.'],['narrador','A mata cresceu por cima da estrada. Ela não dorme há doze anos.']]},
  {entrada:[['heroi','Isto era um pomar. Perdia as folhas no outono e dormia até a primavera.'],['narrador','Sem inverno, a mata nunca mais dormiu. Quem não dorme fica com fome.']],fim:[['heroi','Ela não era má. Estava acordada fazia tempo demais.'],['heroi','E quem tirou o sono dela fui eu.']]},
  {entrada:[['heroi','As fornalhas que faziam o meu verão. Elas nunca pararam.'],['rainha','Você chamava isto de progresso. Eu só troquei o que elas forjam.']],fim:[['heroi','A Grande Prensa tem o meu selo na base. Fui eu que assinei.'],['narrador','A água de degelo desce pela canaleta até uma cidade que já foi porto.']]},
  {entrada:[['heroi','O porto afundou no ano em que derreti a neve das montanhas.'],['heroi','Chegaram três cartas. Eu não abri nenhuma.']],fim:[['heroi','O Leviatã guardava as cartas. Agora eu li as três.'],['heroi','Eram do povo da neve. Pediam ajuda. Pediam por favor.']]},
  {entrada:[['narrador','No deserto, todos os relógios pararam no dia em que o rei cancelou o inverno.'],['heroi','Sem as estações, o tempo não tem onde se segurar.']],fim:[['heroi','O Cronarca me mostrou aquele dia de novo. Eu assinei sorrindo.'],['heroi','Não posso voltar atrás. Mas ainda posso ir em frente.']]},
  {entrada:[['heroi','Uma cidade que nunca apaga a luz. Eu achava bonito.'],['rainha','Aqui do alto, Ardan, a sua cidade parece uma febre.']],fim:[['heroi','A Voz obedecia ao rei. Por isso não queria me ouvir.'],['narrador','Lá em cima, o salão do trono passa na frente da lua.']]},
  {entrada:[['heroi','O meu trono, boiando no escuro. Lá em cima não há magia nenhuma.'],['heroi','Trago a coroa, a pedra e um papel assinado. Vou precisar dos três.'],['narrador','Há uma luz acesa na janela do salão, e a sombra de seis asas. A Rainha não tem asas.']],fim:[]}],
 fases:{
  1:{depois:[['heroi','Granizo trabalhou doze anos nesta cozinha. Eu nunca soube o nome dele.']]},
  4:{antes:[['vilao','Majestade. O senhor me deixou aceso doze anos sem uma folga.'],['heroi','Eu sei, Cinzarrão. Descanse.']]},
  9:{antes:[['vilao','O público pagou para ver a queda do rei. Eles esperam há doze anos.'],['heroi','Então vão esperar mais.']]},
  10:{antes:[['vilao','Eu sou você na noite em que não abriu a porta.'],['heroi','Então eu sei onde você erra.']]},
  15:{antes:[['vilao','Doze anos sem fechar os olhos. Você sabe o que isso faz com uma mãe?']]},
  18:{depois:[['heroi','Pinça me pediu uma noite de descanso. Eu disse "semana que vem" por doze anos.']]},
  20:{antes:[['vilao','SELO REAL RECONHECIDO. ORDEM ANTIGA: PRENSAR TUDO QUE FOR FRIO.'],['heroi','Ordem nova: desligue.'],['vilao','ORDEM RECUSADA.']]},
  25:{antes:[['vilao','Você derreteu o teto do mundo sobre a minha casa.'],['heroi','Derreti. Vim pedir passagem, não perdão.']]},
  28:{depois:[['heroi','Outro rei que quis mandar no tempo. Está enterrado com todos os relógios.']]},
  30:{antes:[['vilao','Já vi você vencer e já vi você cair. Só nunca vi você devolver.'],['heroi','Então preste atenção.']]},
  33:{depois:[['heroi','Ela vendia uma lembrança minha. Eu a deixei no chão.']]},
  35:{antes:[['vilao','VOZ DO REI DETECTADA. ÚLTIMO COMANDO: NUNCA DEIXAR ESFRIAR.'],['heroi','Esse comando estava errado.']]},
  39:{antes:[['lucifer','Cérbero, cuide dele.'],['vilao','Ninguém passa!']]},
  40:{antes:[['vilao','Sente-se, rei. Ah, não dá. A cadeira está ocupada.'],['heroi','Então levante.']]}},
 final:[['narrador','Lúcifer caiu pela janela do salão. A luz foi com ele, e o gelo em volta de Geada se abriu.'],['rainha','Eu arranquei a sua casa do chão por causa de uma mentira.'],['heroi','A mentira era dele. O portão fechado era meu.'],['heroi','Dezembro, janeiro e fevereiro. A neve volta para as montanhas, e o seu povo volta com ela.'],['rainha','E o resto do ano?'],['heroi','O resto a gente divide com quem planta, com quem forja e com quem dorme.'],['rainha','Você demorou, Ardan.'],['narrador','Naquela noite o salão do trono voltou para o chão. E, pela primeira vez em doze anos, nevou no castelo.'],['narrador','Na porta do canil, alguém gravou três nomes: Fiel, Ronco e Migalha.'],['heroi','Está frio. Alguém acenda o fogão. Só o fogão.']]
};
/* ---- tocador de cenas: serve para qualquer lista de falas ---- */
const vistaH=k=>{meta.viu=meta.viu||{};if(meta.viu[k])return true;meta.viu[k]=1;save();return false};
/* mostra as falas e depois chama fim(); devolve falso se não há nada para mostrar */
function cenaH(L,fim){if(!L||!L.length){return false}G.cena={L,i:0,fim,de:G.scr};G.scr='cena';return true}
const quemH=q=>q==='vilao'?PH().key:q==='heroi'||q==='rei'?'ardan':q==='tronoL'||q==='tronoR'?'trono':q;
const nomeH=q=>q==='tronoL'?'Lúcifer':q==='tronoR'?'Rainha Geada':q==='narrador'?'':q==='heroi'||q==='rei'?'Ardan':CLASSES[q]?CLASSES[q].h:q==='vilao'?FOES[PH().key].n:q==='rainha'||q==='lucifer'?FOES[q].n:NOMES[q]||q;
/* os dois lados da conversa: Ardan à esquerda, quem fala com ele à direita. Quem está calado fica no escuro */
const medB=()=>{const d=Math.min(2,devicePixelRatio||1),pe=innerHeight>innerWidth,h=Math.min(1500,Math.round((pe?Math.min(innerHeight*.5,innerWidth*.95):innerHeight*.8)*d));return[Math.round(h*(pe?.8:1.2)),h]};
const ladosH=c=>{const L=c.L.map(l=>l[0]).filter(q=>q!=='narrador'),eu=q=>quemH(q)==='ardan',o=c.L.slice(0,c.i+1).map(l=>l[0]).filter(q=>q!=='narrador'&&!eu(q)).pop()||L.find(q=>!eu(q));return[L.some(eu)?'ardan':'',o?quemH(o):'']};
const bustoH=(k,lado,cls)=>{const[w,h]=medB();return fotoR(k,w,h,lado,cls)};
const cargoH=q=>quemH(q)==='ardan'?'O rei sem trono':q==='vilao'?VIL[ph()].c:q==='rainha'||q==='tronoR'?'Embaixadora do povo da neve':q==='lucifer'||q==='tronoL'?'O anjo que caiu':'';
const TELA_CENA=()=>{const c=G.cena,[q,t]=c.L[c.i],[e,d]=ladosH(c),f=quemH(q),n=q==='narrador';return`<div class="cenah ${n?'narra':''} ${f==='ardan'?'le':'ld'}" style="--c:${n?'#c4c0ba':f==='ardan'?'#e3bb6a':corR(f)}">${e?bustoH(e,1,'bu e'+(f===e?'':' fora')):''}${d?bustoH(d,-1,'bu d'+(f===d?'':' fora')):''}<div class="bal">${nomeH(q)?`<b>${nomeH(q)}${cargoH(q)?`<em>${cargoH(q)}</em>`:''}</b>`:''}<p>${t}</p><div class="doisB"><i class="passoC">${c.i+1} de ${c.L.length}</i>${bt('cena','1',c.i<c.L.length-1?'Continuar':'Seguir','','class="ir"')}${c.L.length>1?bt('cena','0','Pular cena'):''}</div></div></div>`};
/* prepara os retratos da conversa do vilão enquanto se anda até ele */
function aqueceBustos(){if(!temV())return;const[w,h]=medB(),k=PH().key;if(k)forno.push(()=>aqueceF(chaveF('ardan',w,h,1)),()=>aqueceF(chaveF(k,w,h,-1)));for(const o of ph()===38?['lucifer']:ph()===39?['trono','rainha']:[])forno.push(()=>aqueceF(chaveF(o,w,h,-1)))}
function avancaCena(v){const c=G.cena;if(v==='1'&&c.i<c.L.length-1){c.i++;return}G.cena=null;G.scr=c.de==='cena'?null:c.de||null;c.fim&&c.fim()}
/* chamadas do jogo */
function cenaEntrada(){if(G.masm)return;const i=ph();if(G.room%4!==1&&!ehChefe(G.room))return;const H_=HISTORIA,L=[],p=(k,l)=>{if(l&&l.length&&!vistaH(k))L.push(...l)};
 if(G.room===1)p('abertura',H_.abertura);if((G.room-1)%20===0)p('r'+realm(),H_.reinos[realm()].entrada);if(ehChefe(G.room))p('vb'+(i+1),VIL[i]?.a);if(L.length)cenaH(L)}
function cenaFim(fim){if(G.masm)return false;const i=ph(),L=[],p=(k,l)=>{if(l&&l.length&&!vistaH(k))L.push(...l)};p('ve'+(i+1),VIL[i]?.d);if(G.room>=ROOMS)p('final',HISTORIA.final);return L.length?cenaH(L,fim):false}
