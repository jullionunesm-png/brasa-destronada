/* Groundless King: ficha completa de cada poder e atributo, e a tela de escolha.
   FICHA[k] = [como mira, quanto dura, alcance, alvos, exemplo de uso, o que o nível soma além do dano]. Os números vêm das regras em poderes*.js: mudou lá, mude aqui. */
const FICHA={
 relampago:['Acerta sozinho','Na hora','A sala inteira','3 mais próximos','Dois atiradores no fundo e um guarda na sua frente: um toque acerta os três, sem você sair do lugar.','só o dano'],
 passo:['Vai para onde você aponta','Trilha fica 2,4 s','4,5 blocos','Todos no caminho','Cercado num canto: atravesse o grupo. Você fica intocável no meio do caminho e a trilha fere quem correr atrás.','só o dano'],
 tempestade:['Acerta sozinho','1,5 s, três ondas','A sala inteira','Todos','A sala encheu de inimigos fracos: três ondas de raio pegam todos e deixam o grupo tonto para você limpar.','só o dano'],
 cadeia:['Acerta sozinho','Na hora','A sala inteira','6, e explode no último','Inimigos espalhados em volta: o arco pula de um em um e estoura no fim. Quanto mais gente, melhor.','+1 alvo e explosão 10% maior'],
 talho:['Em volta de você','Dois cortes rápidos','2,6 blocos','Todos em volta','Entre no meio de dois ou mais e use: acertar dois paga de volta a vida que ele gasta.','cortes 10% mais largos'],
 pacto:['Fortalece você','10 s','Só você','Não fere sozinho','Antes de abrir a guarda do vilão: gaste a vida, bata por 10 segundos e recupere derrubando os menores.','+1 derrota que cura 20'],
 drenar:['Acerta sozinho','1 s','6 blocos','2 mais próximos','Vida baixa e sem poção: chegue perto de dois e recupere 20 enquanto eles perdem.','+1 alvo'],
 lanca:['Sai para onde você aponta','Vai e volta','8 blocos','Todos na linha','Guardas em fila na passagem: a lança passa por todos na ida e de novo na volta.','só o dano'],
 maldicao:['Acerta sozinho','10 s','A sala inteira','Todos','Amaldiçoe a sala e derrube o mais fraco: ele explode, fere os vizinhos e passa a maldição adiante.','sangramento mais longo'],
 erupcao:['Acerta sozinho','Lava fica 4 s','Até o alvo','Todos no caminho','Vilão parado preparando golpe: as explosões correm até ele e a lava continua queimando enquanto você recua.','explosões 10% maiores'],
 cometa:['Sai para onde você aponta','Rastro fica 2,2 s','13 blocos','Todos no caminho','Corredor cheio: o cometa atravessa todos, deixa o chão em fogo e explode lá no fim.','cometa 10% mais largo'],
 enxame:['Lutam sozinhos','Até o fim da sala','A sala inteira','2 espíritos','Use logo no começo da sala: os espíritos já chegam explodindo e ainda lutam por você até acabar.','+1 espírito'],
 fenix:['Em volta de você','12 s','2,4 blocos','Todos em volta','Vilão no último pedaço de vida e você também: ative e vá para cima. Se cair, volta de pé.','fogo 10% mais largo'],
 supernova:['Em volta de você','Explode em 0,75 s','A sala inteira','Todos','Sala lotada: ela puxa o grupo para perto e explode tudo de uma vez. Você não se fere enquanto ela carrega.','só o dano'],
 nevasca:['Em volta de você','2,6 s','7 blocos, gelo na sala toda','Todos','Três inimigos carregando golpe ao mesmo tempo: congele todos, quebre os golpes e bata à vontade.','só o dano'],
 lancagelo:['Acerta sozinho','Congela 2 s','3,5 blocos em volta do alvo','3','Um brutamontes vem correndo: prenda ele no gelo e acerte o golpe pesado, que estilhaça.','só o dano'],
 nuvem:['Persegue sozinha','6 s','2,3 blocos','Todos dentro dela','Solte e lute perto dela: a nuvem anda atrás dos inimigos e envenena enquanto você se defende.','nuvem 10% maior'],
 praga:['Acerta sozinho','Veneno por 4 s','A sala inteira','Todos','Primeiro envenene, depois use: quem já tem veneno leva um golpe forte, e o resto fica envenenado.','só o dano'],
 pausa:['Para o mundo','4 s','A sala inteira','Todos','Vilão com a guarda aberta: pare o tempo, bata sem parar e, no fim, 50% do dano se repete de uma vez.','+10% do dano repetido'],
 rebobinar:['Em volta de você','Na hora','3,5 blocos','Todos em volta','Levou um golpe pesado: use em até 8 segundos e a vida volta ao que era, empurrando todo mundo.','empurrão 10% mais largo'],
 salto:['Acerta sozinho','Na hora','A sala inteira','1, e mais 2 com sombras','O curandeiro se esconde atrás dos escudos: apareça nas costas dele com um golpe crítico.','+1 sombra que ataca'],
 manto:['Fortalece você','Até você levar o golpe','Só você','Não fere sozinho','Golpe vermelho que não dá para aparar vindo: fique parado, ele passa por você, e responda com um crítico.','+1 golpe que passa por você'],
 vortice:['Acerta sozinho','1,4 s','Puxa de 5 blocos','Todos em volta','Junte o grupo num ponto só e solte logo depois um poder de área em cima.','puxão e explosão 10% maiores'],
 repulsa:['Em volta de você','Na hora','3,4 blocos','Todos em volta','Flechas chegando e gente colada em você: empurre todos e devolva as flechas para quem atirou.','10% mais longe'],
 muralha:['Em volta de você','Escudo fica até quebrar','2 blocos','Todos em volta','Antes de entrar no meio da briga: o escudo segura o primeiro golpe e as pedras abrem espaço.','+1 escudo, até 3'],
 torreta:['Fica onde você aponta','Até o fim da sala','A sala inteira','1 por vez','Monte assim que a sala começar. Ela atira sem parar, e dá para ter até seis de uma vez.','só o dano'],
 leque:['Sai para onde você aponta','Vai e volta','5 blocos','Até 4 por lasca','Grupo vindo de frente: as lascas abrem, atravessam e voltam cortando de novo.','+1 lasca'],
 bencao:['Fica onde você está','6,2 s','2,2 blocos','Não fere','Depois de apanhar: cure na hora e lute dentro da fonte, que dá mana e apaga os projéteis.','+20 de cura'],
 esfera:['Persegue sozinha','4,5 s','3,7 blocos','3 por vez','Solte e corra em círculos: a esfera choca quem vem atrás de você e explode no fim.','+1 alvo por choque'],
 lua:['Em volta de você','7 s','A sala inteira','2 por vez','Sob a lua, bata rápido: a cada 5 acertos com a arma você recupera 20 de vida.','só o dano'],
 dragao:['Segue a sua mira','1,3 s','4,6 blocos','Todos na frente','Encoste o grupo na parede e varra com o fogo, girando a mira de um lado para o outro.','jato 10% mais longo'],
 orbe:['Sai para onde você aponta','3,4 s','2,7 blocos na explosão','Todos em volta','Jogue num canto apertado: ele quica, cospe gelo para todo lado e congela na explosão.','explosão 10% maior'],
 avalanche:['Sai para onde você aponta','1,7 s','15 blocos, 3,8 de largura','Todos no caminho','Muita gente na sua frente: a parede arrasta todos até o fundo e deixa o grupo congelado.','parede 10% mais larga'],
 vinhas:['Acerta sozinho','2,3 s','A sala inteira','4','Prenda os quatro que mais incomodam e resolva o quinto com calma.','+1 alvo'],
 serpente:['Caça sozinha','6 s','A sala inteira','1 por mordida','Bom para lutar em duas frentes: você cuida de um, a serpente cuida dos outros.','só o dano'],
 clone:['Luta sozinho','6 s','A sala inteira','1 por vez','Contra um vilão, o duplo bate ao mesmo tempo que você: é o dobro de golpes enquanto dura.','segundo duplo no nível 4'],
 areia:['Acerta sozinho','Golpe cai em 2 s','A sala inteira','4','Marque, saia de perto e volte quando a areia acabar: o golpe crítico já terá caído nos quatro.','+1 alvo'],
 laminas:['Em volta de você','7 s','1,6 bloco','Todos em volta','Fique colado nos inimigos: as lâminas cortam sozinhas e ainda apagam flechas que chegam perto.','+1 lâmina'],
 tentaculos:['No inimigo mais perto','4,2 s','2,4 blocos','Todos na poça','Segure o grupo num lugar só enquanto cuida de quem ficou de fora.','poça 10% maior'],
 chuvaferro:['Acerta sozinho','1 s','A sala inteira','12 lanças','Um vilão sozinho leva as doze lanças. Com a sala cheia, elas se dividem.','+2 lanças'],
 serra:['Sai para onde você aponta','5 s','A sala inteira','1 por batida','Jogue contra a parede: o disco quica e volta sempre para cima de alguém.','só o dano'],
 rocha:['No inimigo mais perto','Cai em meio segundo','2,9 blocos','Todos embaixo','O maior golpe entre os poderes comuns. Use no vilão quando a guarda dele abrir.','queda 10% mais larga'],
 tremor:['Em volta de você','Três ondas','1,9 até 4,4 blocos','Todos em volta','Cercado por muitos: cada onda vai mais longe e deixa todos tontos por meio segundo.','ondas 10% maiores'],
 canhao:['Segue a sua mira','1,5 s','A sala inteira','Todos na linha','Alinhe dois ou três, dispare e siga com a mira. O feixe também apaga os projéteis.','feixe 10% mais largo'],
 minas:['Em volta de você','14 s ou até pisarem','1,6 bloco cada','6 minas','Plante e recue: quem correr atrás de você pisa. Bom contra inimigo rápido.','+1 mina'],
 chuvalascas:['Acerta sozinho','2 s','A sala inteira','12 lascas','As lascas dividem os alvos entre si. Com poucos inimigos, vão todas no mesmo.','+2 lascas'],
 rosa:['Em volta de você','1,1 s','9 blocos','Todos em volta','Entre no meio do grupo e solte: de perto, várias lascas acertam o mesmo inimigo.','só o dano'],
 amanhecer:['Acerta sozinho','Na hora','A sala inteira','4','Ferido, com inimigos longe: acerta quatro sem se arriscar e ainda cura 20.','+1 alvo'],
 lanternas:['Caçam sozinhas','5 s','1,35 bloco cada','5 lanternas','Solte antes de recuar: elas vão atrás dos inimigos, e duas delas curam você.','+1 lanterna'],
 correntes:['Acerta sozinho','1 s','8 blocos','4','Arqueiros espalhados: traga todos para perto, já tontos, e gire a arma.','+1 alvo'],
 chicote:['Segue a sua mira','0,8 s, três golpes','4,4 blocos','Todos na frente','Mantenha distância: a ponta fere 40% mais do que o meio do chicote.','chicote 10% mais longo'],
 espelhos:['Ficam na sua frente','6,5 s','8 blocos','1 por disparo','Lute atrás deles contra arqueiros: cada flecha que bate no espelho volta mais forte.','+1 espelho nos níveis 3 e 5'],
 cogumelos:['Entre os inimigos','Estouram em 2,6 s','1,35 bloco cada','6 cogumelos','Plante e empurre os inimigos para cima: basta encostar para estourar em esporos.','+1 cogumelo e estouro maior'],
 corvos:['Caçam sozinhos','3,6 s','A sala inteira','7 corvos','Deixe o bando distrair a sala enquanto você enfrenta o mais perigoso.','+1 corvo'],
 pendulo:['Fica onde você aponta','5,2 s','4,2 blocos para cada lado','Todos no caminho','Ponha no meio da passagem: quem cruzar é jogado para longe e fica lento.','balanço 10% mais largo'],
 punho:['No inimigo mais perto','Na hora','2,4 blocos','Todos embaixo','Dois ou três juntos: um soco só fere e deixa todos tontos.','punho 10% maior'],
 balista:['Fica onde você aponta','6,4 s','A sala inteira','5 por virote','Monte de frente para o corredor: cada virote atravessa a fila inteira.','só o dano'],
 jorro:['Sai para onde você aponta','Na hora','7 blocos em linha','Todos na linha','Vilão grande na sua frente: chegue perto, que mais de uma coluna pega nele.','+1 coluna a cada 2 níveis'],
 aurora:['Sai para onde você aponta','2,6 s','A sala inteira, 6,8 de largura','Todos no caminho','Chuva de projéteis: o véu apaga tudo que toca e congela quem atirou.','véu 10% mais largo'],
 azagaia:['Sai para onde você aponta','Descargas por 1,3 s','4,2 blocos onde finca','5, e quem estiver perto','Atravesse a fila e deixe a lança fincada no meio do grupo, soltando raios.','só o dano'],
 furacao:['Caça sozinho','5,2 s','Puxa de 5 blocos','Todos em volta','Solte no meio da sala e fique de fora: ele junta, queima e explode o grupo.','tornado 10% mais largo'],
 juizo:['Acerta sozinho','1,2 s','Sala toda, raio final de 4,4','Todos','Duas ondas em todos e depois o raio colossal no mais próximo: fique perto do vilão.','raio final 10% maior'],
 zero:['Para o mundo','2,3 s','A sala inteira','Todos','Tudo congelado, bata no que quiser: no fim, a sala estilhaça com um crítico em cada um.','só o dano'],
 solar:['Caça sozinho','4,6 s, renasce por 8 s','A sala inteira','Todos no caminho','Solte e lute embaixo dele: o dragão atropela, incendeia o chão, e se você cair volta de pé.','só o dano'],
 hidra:['Fica onde você aponta','8 s','9 blocos','3 cabeças','Lute ao lado dela: de longe ela cospe veneno, de perto morde mais forte.','só o dano'],
 eclipse:['Em volta de você','5 s','A sala inteira','3 por vez','Vilão com a guarda aberta: cinco segundos de crítico em todo golpe, sem medo dos dois primeiros que vierem.','só o dano'],
 ceifador:['Acerta sozinho','1,6 s','A sala inteira','9','Machuque a sala inteira antes: quem tiver menos de 30% da vida cai na hora. Vilão só perde vida.','só o dano'],
 meteoros:['Acerta sozinho','2 s','1,75 bloco cada','9 meteoros','Sala cheia ou vilão grande: onde cai fica lava, então mantenha os inimigos em cima.','+1 meteoro, 10% maior'],
 cristal:['Brotam na sala','4,4 s','5 blocos por cristal','1 por raio','Lute entre os cristais: a cada instante um raio pega quem estiver perto, e o terceiro congela.','só o dano'],
 fortaleza:['Em volta de você','Domo por 8 s','3 blocos no domo','4 torres','Vilão que atira muito: dentro do domo nada passa, e as quatro torres respondem por você.','só o dano'],
 mil:['Em volta de você','2,1 s e depois voam','2,4 blocos','20 lâminas','Entre no meio do grupo, deixe girar, e as vinte lâminas voam em quem sobrou.','só o dano'],
 exercito:['Lutam sozinhos','7 s','A sala inteira','4 cópias','Melhor contra vilão: as quatro cópias batem nele junto com você, todas em fogo.','só o dano'],
 lancaceu:['No inimigo mais perto','Cai em 0,4 s','3,3 blocos, raios na sala','Todos embaixo','O maior golpe único do jogo. Guarde para a hora em que a guarda do vilão quebrar.','queda 10% mais larga'],
 horamorta:['No inimigo mais perto','4,2 s','3,4 blocos','Todos no relógio','Segure os inimigos em cima do relógio: na última batida, quem tem menos de 35% da vida cai.','relógio 10% maior'],
 vulcao:['Fica onde você aponta','5,6 s','A sala inteira','1 por rocha','Ponha no centro da sala: as rochas procuram os inimigos, e quem encostar nele queima.','só o dano'],
 ceupartido:['Acerta sozinho','3,8 s','A sala inteira','1 por coluna','Sala difícil e pouca vida: as colunas ferem, congelam e curam você aos poucos.','só o dano'],
 tita:['Acerta sozinho','3,3 s','1,9 bloco por soco','6 socos e a sala toda','Cuide só de esquivar: o titã bate em quem estiver perto e termina jogando todos para longe.','socos 10% maiores'],
 cerco:['Ficam nos cantos','6 s','A sala inteira','4 balistas','Fique no meio e atraia todos: os virotes vêm dos quatro cantos e cruzam o centro.','só o dano'],
 carnivora:['Perto dos inimigos','6,5 s','2,3 blocos cada','3 plantas','Empurre os inimigos para perto das plantas: a cada três mordidas, você cura 10.','alcance 10% maior'],
 caleido:['Em volta de você','5 s','A sala inteira','Todos nos feixes','Fique no centro da sala e ande devagar: os seis feixes varrem tudo e apagam projéteis.','só o dano'],
 acoite:['Em volta de você','5,5 s','3,1 blocos','Todos em volta','Mantenha os inimigos na ponta das correntes: ali a maça fere 25% mais.','correntes 10% mais longas'],
 constela:['Liga os inimigos','3,4 s','A sala inteira','7 estrelas','Quanto mais espalhados, mais fios cruzam a sala. No fim todas caem e você cura 20.','só o dano']};
/* atributos: quando vale a pena */
const FICHA_C={
 ataque:'Boa se você luta mais com a arma do que com poderes. Vale para combo, execução e golpe da esquiva.',
 centelha:'Boa se você já tem dois ou mais poderes: todos ficam mais fortes ao mesmo tempo.',
 critico:'Boa para arma rápida: muitos golpes por segundo são muitas chances de crítico.',
 veloz:'Boa para arma lenta, como martelo e lança. Também ajuda a fugir de golpe vermelho.',
 defesa:'Boa contra vilão que bate forte. Soma com a defesa da armadura, até 75%.',
 vida:'Boa em qualquer build. Pegue ferido: a cura vem junto.',
 roubo:'Boa para arma rápida. Quanto mais você acerta, mais vezes cura.',
 cura:'Pegue quando a vida estiver baixa. Ela não ocupa espaço e não fica guardada.',
 regen:'Boa para salas longas: cura sozinha enquanto a luta dura.',
 calor:'Boa se a mana acaba no meio da luta, ou se seus poderes custam caro.',
 escudo:'Boa contra golpe que não dá para aparar: o escudo segura o primeiro inteiro.',
 calma:'Boa se você erra o tempo do contra-ataque por pouco.'};
/* o que o elemento faz e com quem reage (regras em ferirInimigo) */
const ELEM={
 raio:['Deixa o inimigo em choque: todo golpe que não é raio fere mais nele.',[['sangue','Sangrando + raio: sangue fervente, dano extra na hora.'],['gelo','Congelado + raio: estilhaça e fere 50% mais.']]],
 sangue:['Faz sangrar: o inimigo perde vida aos poucos.',[['raio','Sangrando + raio: sangue fervente, dano extra na hora.']]],
 aliado:['Queima: o fogo continua ferindo depois do golpe.',[['veneno','Envenenado + fogo: explosão tóxica.']]],
 gelo:['Congela: o inimigo para e perde o golpe que preparava. Vilão congela por menos tempo.',[['raio','Congelado + raio: estilhaça e fere 50% mais.']]],
 veneno:['Envenena: perde vida aos poucos, e o veneno acumula.',[['aliado','Envenenado + fogo: explosão tóxica.']]],
 tempo:['Mexe no tempo: mais espaço para bater e para esquivar.',[]],
 sombra:['Ataca sem ser visto e ajuda a não levar golpe.',[]],
 ima:['Puxa, empurra e lida com projéteis.',[]],
 crosta:['Pedra que protege você e abre a guarda do inimigo.',[]],
 torre:['Máquinas que lutam por você.',[]],
 lasca:['Muitos cortes pequenos: bom contra grupo.',[]],
 fonte:['Fere e devolve vida ou mana.',[]]};
/* nome da família na tela; a sala de descanso usa a mesma chave da família da luz */
const famNm=f=>f==='fonte'?'Luz':FAM[f].n;
const temFam=f=>G.pow.some(p=>POW[p.k].f===f||POW[p.k].f2===f);
/* filme do poder: só um toca por vez; sem arquivo, fica a foto */
const filmeP=k=>`<video data-filme="${k}" muted loop playsinline disablepictureinpicture preload="none" poster="jogo/cartas/${k}.webp" aria-hidden="true" tabindex="-1"></video>`;
function tocaFilme(r){for(const v of r.querySelectorAll('video[data-filme]')){if(!v.getAttribute('src')){v.src=`jogo/filmes/${v.dataset.filme}.webm`;v.onplaying=()=>v.classList.add('vai');v.onerror=()=>v.remove()}if(!still)v.play().catch(()=>{})}}
const famH=f=>`<span class="fam" style="--c:${FAM[f].c}">${emb(f)}${famNm(f)}</span>`;
/* escada de níveis: dano e mana de cada um */
const niveisH=(k,lv,fx)=>{const D=[...Array(NMAX)].map((_,i)=>danoP(k,i+1)),fixo=D[0]===D[NMAX-1],L=fixo?D.map((_,i)=>custoP(k,i+1)):D,mx=Math.max(...L),tem=fx&&fx!=='só o dano';return`<h3>${fixo?'Mana em cada nível':'Dano em cada nível'}</h3><div class="niv ${fixo?'mna':''}">${L.map((d,i)=>`<div class="${i+1===lv?'on':''}"><i style="--q:${(d/mx).toFixed(3)}"></i><b>${Nu(d)}</b><small>${i+1}</small></div>`).join('')}</div><p class="nvT"><b>Subir de nível dá:</b> ${fixo?tem?fx:'mais afinidade':'mais dano'+(tem?' e '+fx:'')}. O custo sobe 12%.</p>`};
/* ficha inteira de um poder. extra: linha própria da tela (preço, espaço) */
function fichaP(k,lv=1,extra='',bot=''){const o=POW[k],F=FICHA[k]||['','','','','','só o dano'],dn=danoP(k,lv),fs=[o.f,...(o.f2?[o.f2]:[])];
 const est=[['Dano',dn?Nu(dn):'Apoio','dn'],['Custo',custo(k,lv),'mn'],['Tipo',tipoP(k).n],['Recarga',segP(cdP(k,lv))],['Dura',F[1]],['Alcance',F[2]],['Alvos',F[3]],['Mira',F[0]]];
 const fus=o.de?`<div class="fusao pronta"><div class="fz">${o.de.map(d=>`<figure style="--c:${FAM[POW[d].f].c}">${foto_(d)}<figcaption>${POW[d].n}</figcaption></figure>`).join('<u>+</u>')}</div><p>A fusão gasta os dois e ocupa um espaço só: sobra lugar para outro poder.</p></div>`
  :pares(k).map(({f,par})=>{const t=temPow(par);return`<div class="fusao ${t?'pronta':''}" style="--c:${FAM[POW[f].f].c}"><div class="fz"><figure>${foto_(par)}<figcaption>${POW[par].n}</figcaption></figure><u>=</u><figure class="res_">${foto_(f)}<figcaption>${POW[f].n}</figcaption></figure></div><p>${t?`<b class="sim">Você já tem ${POW[par].n}.</b> `:`Falta pegar ${POW[par].n}. `}${POW[f].d}</p></div>`}).join('')||'<p class="nd">Não entra em fusão. Vale por ele mesmo.</p>';
 const af=fs.filter(f=>AFF[f]).map(f=>{const n=Math.min(3,famN(f)),q=temPow(k),d=o.de&&!q?o.de.reduce((s,x)=>s+(temPow(x)&&POW[x].f===f?temPow(x).l:0),0):0,m=Math.min(3,q?n+(lv>q.l?1:0):Math.max(0,famN(f)-d)+lv);return`<div class="afi" style="--c:${FAM[f].c}"><b>Afinidade de ${famNm(f)}</b><span class="pts">${[0,1,2].map(i=>`<i class="${i<n?'on':i<m?'vai':''}"></i>`).join('')}</span><p>${m>2&&n<3?'<b class="sim">Completa com este.</b> ':''}Com 3 níveis da família: ${AFF[f]}.</p></div>`}).join('');
 const re=[...new Map(fs.flatMap(f=>ELEM[f][1]).map(r=>[r[1],r])).values()];
 return`<div class="fP" style="--c:${FAM[o.f].c};--c2:${FAM[o.f2||o.f].c};--r:${RAR[o.r].c}"><section class="f1"><h3>Como funciona</h3><p class="oq">${o.d}</p><div class="ex"><h3>Exemplo</h3><p>${F[4]}</p></div><p class="el">${fs.map(f=>`<b style="color:${FAM[f].c}">${famNm(f)}.</b> ${ELEM[f][0]}`).join(' ')}</p>${re.map(r=>`<p class="rea ${temFam(r[0])?'sim_':''}">${r[1]}${temFam(r[0])?' Você já tem o par.':''}</p>`).join('')}${extra?`<p class="onde">${extra}</p>`:''}</section>
<section class="f2"><dl class="est">${est.map(([a,b,c])=>`<div class="${c||''}"><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>${niveisH(k,lv,F[5])}</section>
<section class="f3"><h3>${o.de?'Feita de':'Fusão'}</h3>${fus}${af?`<h3>Afinidade</h3>${af}`:''}</section>${bot}</div>`}
/* o que muda com um atributo: mede antes e depois com a própria regra do jogo */
function mudaC(k){const V=()=>({ataque:['Dano com arma',Nu(danoTela())],centelha:['Dano dos poderes','+'+Math.round(15*has('centelha')+eq('poder'))+'%'],critico:['Chance de crítico',Math.round(10*has('critico')+eq('critico'))+'%'],veloz:['Velocidade de ataque','+'+Math.round((velAtq()-1)*100)+'%'],defesa:['Dano que você evita',Math.round(Math.min(75,10*has('defesa')+eq('defesa')))+'%'],roubo:['Acertos para curar 20',has('roubo')?String(15-3*has('roubo')):'não cura'],regen:['Cura 20 a cada',has('regen')?[20,14,9][has('regen')-1]+' s':'não cura'],calor:['Mana máxima',Nu(enMax())],escudo:['Escudos por sala',String(has('escudo')+eq('escudo'))],calma:['Janela do contra-ataque',Math.round(janela()*1000)+' ms']})[k];
 if(k==='vida')return['Vida máxima',Nu(G.max*VV),Nu((G.max+2)*VV)];if(k==='cura')return['Sua vida',Nu(G.hp*VV),Nu(Math.min(G.max,G.hp+Math.ceil(G.max*.6))*VV)];
 const a=V(),n=has(k);G.cards[k]=n+1;const b=V();if(n)G.cards[k]=n;else delete G.cards[k];return[a[0],a[1],b[1]]}
function fichaC(k,extra='',bot=''){const o=CARDS[k],c=FAM[o.f]?.c||'#dea132',n=has(k),[t,a,b]=mudaC(k);
 return`<div class="fP fC" style="--c:${c};--c2:${c};--r:${c}"><section class="f1"><h3>Como funciona</h3><p class="oq">${o.d}</p><div class="ex"><h3>Quando vale</h3><p>${FICHA_C[k]}</p></div></section><section class="f2"><h3>${t}</h3><div class="dif"><div><small>Agora</small><b>${a}</b></div><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 10h11V5l8 7-8 7v-5H3z"/></svg><div class="dp"><small>Depois</small><b>${b}</b></div></div></section><section class="f3"><h3>Quantas dá para ter</h3>${k==='cura'?'<p>Quantas aparecerem. O efeito é na hora.</p>':`<div class="qts">${[...Array(o.max)].map((_,i)=>`<i class="${i<n?'on':i===n?'vai':''}"></i>`).join('')}</div><p>Você tem ${n} de ${o.max}. ${n+1>=o.max?'Esta é a última.':'Cada uma soma com a anterior.'}</p>`}<p>Atributo não ocupa espaço de poder e vale até o fim da partida.</p>${extra?`<p class="onde">${extra}</p>`:''}</section>${bot}</div>`}
const nivelC=c=>{const k=chaveC(c),q=temPow(k),d=POW[k].de;return q?Math.min(NMAX,q.l+1):d&&tipoC(c)==='f'?Math.max(...d.map(x=>temPow(x)?.l||1)):Math.min(NMAX,temCol(k)+1+(G.bf|0))};
/* onde o poder vai parar na barra */
function ondeVai(c){const t=tipoC(c),k=chaveC(c);if(t==='c')return'';const q=G.pow.findIndex(p=>p.k===k),tc=i=>IN.toque?`no botão ${i+1}`:`na tecla <b>${tecla1('p'+i)}</b>`;if(q>=0)return`Você já tem: sobe para o nível ${nivelC(c)}, ${tc(q)}.`;if(t==='f'){const i=G.pow.findIndex(p=>POW[k].de.includes(p.k));return i<0?'':`Fica ${tc(i)} e libera um espaço.`}return G.pow.length>3?'Seus quatro espaços estão cheios: você escolhe qual sai.':`Entra no espaço ${G.pow.length+1} de 4, ${tc(G.pow.length)}.`}
/* ---- tela de escolha: cartas grandes em cima, ficha da carta apontada embaixo ---- */
let olhaC='';
const cartaV=(c,i,at)=>{const t=tipoC(c),k=chaveC(c),a=at.a,on=c===olhaC?'aria-current="true"':'',ac=IN.toque?`data-a="olha" data-v="${at.v?at.v(i):c}"`:`data-a="${a}" data-v="${at.v?at.v(i):c}"`;
 if(t==='c'){const o=CARDS[k],n=has(k),cor=FAM[o.f]?.c||'#dea132',m=mudaC(k);return`<button class="cv atr" ${ac} data-c="${c}" ${on} style="--c:${cor};--c2:${cor};--r:${cor};--i:${i}"><span class="qd"><canvas class="simb" data-simb="${o.i}|${cor}" width="300" height="300" aria-hidden="true"></canvas></span><span class="tx"><em>Atributo${n&&k!=='cura'?`, você tem ${n}`:''}</em><b>${o.n}</b><span class="nm"><strong>${m[2]}</strong> ${m[0].toLowerCase()}</span></span></button>`}
 const o=POW[k],lv=at.lv?at.lv(i):nivelC(c),dn=danoP(k,lv),d=o.de,par=!d&&pares(k).find(x=>temPow(x.par));
 return`<button class="cv ${d?'fus':''}" ${ac} data-c="${c}" ${on} style="--c:${FAM[o.f].c};--c2:${FAM[o.f2||o.f].c};--r:${RAR[o.r].c};--i:${i}"><span class="qd">${foto_(k)}</span><span class="cab">${raro(o.r,at.chance===0||temPow(k)?'':' '+pct(d?chanceF(k):chanceR(o.r)))}${emb(o.f)}</span><span class="tx">${par?`<small class="ja">Vira ${POW[par.f].n} com ${POW[par.par].n}</small>`:d&&t==='f'?'<small class="ja">Fusão pronta</small>':''}<em>${d?famNm(o.f)+' e '+famNm(o.f2).toLowerCase():famNm(o.f)}</em><b>${o.n}${lv>1?` <u>nível ${lv}</u>`:''}</b><span class="nm">${dn?`<strong>${Nu(dn)}</strong> de dano`:'<strong>Apoio</strong>'}<s>${custo(k,lv)}</s></span>${tipoH(k,lv)}</span></button>`};
/* at: {a: ação, v: valor por posição, lv: nível por posição, verbo, extra(c), chance} */
let atC=null;
function escolhaH(L,at){atC={...at,L};if(!L.includes(olhaC)||telaAnt!==(pausado||G.scr))olhaC=L[0]||'';return`<div class="esc"><div class="cartas mao" style="--n:${L.length}">${L.map((c,i)=>cartaV(c,i,at)).join('')}</div><div id="fdc" class="fdc">${olhaC?fichaDa(olhaC):''}</div></div>`}
function fichaDa(c){const at=atC,i=at.L.indexOf(c),t=tipoC(c),k=chaveC(c),nome=t==='c'?CARDS[k].n:POW[k].n,ex=at.extra?at.extra(c,i):ondeVai(c),bot=IN.toque?`<div class="pegar"><button class="ir" data-a="${at.a}" data-v="${at.v?at.v(i):c}"><b>${at.verbo||'Pegar'} ${nome}</b></button></div>`:'';
 return t==='c'?fichaC(k,ex,bot):fichaP(k,at.lv?at.lv(i):nivelC(c),ex,bot)}
/* apontar, focar ou tocar numa carta troca a ficha e põe o filme dela para rodar */
function olhaCarta(c,som){const o=$('ov'),B=[...o.querySelectorAll('.cv')],b=B.find(x=>x.dataset.c===c);if(!b||!$('fdc'))return;const mudou=olhaC!==c||!o.querySelector('.cv[aria-current]');olhaC=c;for(const x of B)x===b?x.setAttribute('aria-current','true'):x.removeAttribute('aria-current');if(mudou){$('fdc').innerHTML=fichaDa(c);$('fdc').scrollTop=0;pintaEmb($('fdc'));if(som)snd('ui')}poeFilme(b)}
function poeFilme(b){for(const v of $('ov').querySelectorAll('.cv video'))if(!b.contains(v))v.remove();const c=b.dataset.c;if(tipoC(c)==='c'||b.querySelector('video')||still)return;const q=b.querySelector('.qd');q.insertAdjacentHTML('beforeend',filmeP(chaveC(c)));tocaFilme(q)}
/* símbolo grande do atributo, esculpido como o brasão das salas */
function pintaSimb(r){for(const c of r.querySelectorAll('canvas[data-simb]:not([data-ok])')){c.dataset.ok=1;const[i,cor]=c.dataset.simb.split('|'),x=c.getContext('2d'),p=new Path2D(ICON[i]||ICON.mais);x.imageSmoothingQuality='high';x.translate(54,54);x.scale(8,8);x.lineJoin='round';
 x.shadowColor='#05030e';x.shadowBlur=26;x.shadowOffsetY=12;x.fillStyle=mistura(cor,'#0a0618',.7);x.fill(p,'evenodd');x.shadowColor='transparent';x.lineWidth=2.6;x.strokeStyle='#0a0618';x.stroke(p);for(let n=7;n>0;n--){x.save();x.translate(0,n*.16);x.fillStyle=mistura(cor,'#0a0618',.62);x.fill(p,'evenodd');x.restore()}
 const g1=x.createLinearGradient(0,1,0,23);g1.addColorStop(0,mistura(cor,'#ffffff',.62));g1.addColorStop(.42,cor);g1.addColorStop(.46,mistura(cor,'#0a0618',.22));g1.addColorStop(1,mistura(cor,'#0a0618',.5));x.fillStyle=g1;x.fill(p,'evenodd');x.save();x.clip(p,'evenodd');x.lineWidth=.9;x.strokeStyle=mistura(cor,'#ffffff',.8);x.translate(0,.45);x.stroke(p);x.restore()}}
/* depois de cada desenho da tela: símbolos, e o filme da carta apontada ou da ficha aberta */
function vivaE(){const o=$('ov');pintaSimb(o);const b=o.querySelector('.cv[aria-current]');if(b)poeFilme(b);const c=o.querySelector('.poC');if(c)tocaFilme(c)}
/* ficha aberta a partir do livro, da loja ou da pausa: volta para o mesmo lugar, na mesma rolagem */
let verPod='',vPod=null;const rolaP=()=>$('ov').querySelector('.corpo')||$('ov').querySelector('.painel');
function abrePod(k){vPod=[pausado,volta,rolaP()?.scrollTop||0,k];verPod=k;pausado='poder'}
function voltaPod(){const[a,b,y,k]=vPod||[false,''];pausado=a;volta=b;queueMicrotask(()=>{const r=rolaP();if(r)r.scrollTop=y;const q=[...$('ov').querySelectorAll('[data-a=verP]')].find(x=>x.dataset.v===k);if(!IN.toque)q?.focus({preventScroll:true})})}
const TELA_PODER=()=>{const k=verPod,q=G.scr!=='hub'&&G.scr!=='menu'?temPow(k):null,t=temCol(k),o=POW[k],lv=q?q.l:t||1;return`<div class="poG" style="--c:${FAM[o.f].c};--c2:${FAM[o.f2||o.f].c};--r:${RAR[o.r].c}"><div class="poC">${filmeP(k)}</div><div class="poT">${raro(o.r)}<h2>${o.n}</h2><p>${[o.f,...(o.f2?[o.f2]:[])].map(famH).join('')}${q?`<b class="sim">Você tem, nível ${q.l}</b>`:t?`<b class="sim">Na sua coleção, nível ${t}</b>`:''}</p></div></div><div class="corpo fdc">${fichaP(k,lv)}</div>${acoesP(k)}${bt('volta','','Voltar','','class="ir"')}`};
