/* Coroa Partida: dados da campanha. Mexa aqui para balancear. */
/* ================= DADOS (mexa aqui para balancear) ================= */
const ICON={mana:'M12 1l6 6 1 6-7 10-7-10 1-6zM12 4.500L8.500 8 12 19z',selo:'M12 1l9.500 5.500v11L12 23l-9.500-5.500v-11zM12 6l4 3-1.500 7h-5L8 9z',raio:'M13 1 4 14h7l-2 9L20 9h-7z',lasca:'M12 1l3 8 8 3-8 3-3 8-3-8-8-3 8-3z',aliado:'M12 1c1 5 7 8 7 14a7 7 0 0 1-14 0c0-3 2-5 2-8 2 1 3 3 3 5 2-3 3-6 2-11z',crosta:'M12 1l9 3v7c0 6-4 10-9 12-5-2-9-6-9-12V4z',torre:'M5 2h4v3h2V2h2v3h2V2h4v8l-3 2 2 10H6l2-10-3-2z',geral:'M9 2h6v7h7v6h-7v7H9v-7H2V9h7z',loja:'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-2 5h4v10h-4z',fonte:'M12 22C4 16 1 12 1 8a5.500 5.500 0 0 1 11-2 5.500 5.500 0 0 1 11 2c0 4-3 8-11 14z',forja:'M2 3h14l6 5-6 4h-4v11H7V12H2z',evento:'M2 3h20v14H12l-6 6v-6H2z',secreta:'M12 2a6 6 0 0 1 3 11v9H9v-9a6 6 0 0 1 3-11z',sangue:'M12 1c4 7 8 10 8 14a8 8 0 0 1-16 0c0-4 4-7 8-14z',santuario:'M12 1l11 11-11 11L1 12zM12 7l-5 5 5 5 5-5z',chefe:'M1 6l6 5 5-9 5 9 6-5-3 15H4z',
 gelo:'M11 1h2v7l5-4 1.500 1.500-5 5h8.500v3h-8.500l5 5L18 20l-5-4v7h-2v-7l-5 4-1.500-1.500 5-5H1v-3h8.500l-5-5L6 4l5 4z',veneno:'M9 1h6v5c4 2 6 5 6 9a9 8 0 0 1-18 0c0-4 2-7 6-9zM8 13a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm7-1a1.500 1.500 0 1 0 0 3 1.500 1.500 0 0 0 0-3z',tempo:'M4 1h16v4c0 4-4 5-4 7s4 3 4 7v4H4v-4c0-4 4-5 4-7S4 9 4 5z',sombra:'M15 1A11 11 0 1 0 23 16 9 9 0 0 1 15 1z',espada:'M21 1l2 2-1 5L11 19l-2-2-3 3 1 2-2 1-4-4 1-2 2 1 3-3-2-2L16 2z',alvo:'M12 1a11 11 0 1 0 0 22 11 11 0 0 0 0-22zm0 4a7 7 0 1 1 0 14 7 7 0 0 1 0-14zm0 4a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',bota:'M7 1h8v11l7 4c1 1 1 3 1 5H4c0-6 3-10 3-20zM1 5h4v2H1zm-1 5h4v2H0z',mais:'M9 1h6v8h8v6h-8v8H9v-8H1V9h8z',ima:'M2 2h7v11a3 3 0 0 0 6 0V2h7v11a10 10 0 0 1-20 0zM2 6h7v3H2zM15 6h7v3h-7z'};
/* escala dos números na tela: por dentro o combate conta em unidades pequenas; 1 de vida vira 20 e 1 de dano vira 30 */
const VV=20, DD=30, Nu=v=>String(Math.round(v)).replace(/\B(?=(\d{3})+$)/g,'.');
/* cinco raridades. p: chance (%) de item, q: chance (%) de poder, f: chance (%) de a fusão pronta aparecer na oferta */
const RAR=[{n:'Comum',c:'#c9c3dc',p:52,q:46},{n:'Raro',c:'#4aa8ff',p:28,q:28},{n:'Épico',c:'#b86bff',p:13,q:15,f:75},{n:'Mítico',c:'#ff4d7a',p:5.5,q:8,f:50},{n:'Lendário',c:'#ffb41f',p:1.5,q:3,f:30}];
const svg=(k,c='')=>`<svg class="${c}" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="${ICON[k]}"/></svg>`;
const ROOMS=160, FS=['raio','sangue','lasca','aliado','crosta','torre','gelo','veneno','tempo','sombra','ima'], SP=['loja','fonte','forja','evento','santuario'];
const WEAPONS={
 poker:{n:'Cetro partido',d:'Três golpes em arco. O último é pesado e empurra.',c:'#6a4a9a'},
 tongs:{n:'Adagas gêmeas',d:'Cinco golpes muito rápidos e curtos.',c:'#444'},
 needle:{n:'Estoque',d:'Estocadas longas e estreitas. Pelas costas, dano triplo.',c:'#8d8d9c'},
 sledge:{n:'Malho',d:'Lenta e enorme: esmaga tudo em volta e atordoa.',c:'#5a4a55'},
 bolt:{n:'Lança-raio',d:'Cada golpe é um bote que atravessa o alvo.',c:'#ff8a1f'},
 sling:{n:'Funda',d:'Atira fagulhas de magia de longe. Fraca de perto.',c:'#7a4a1e'},
 bellows:{n:'Cospe-fogo',d:'Jato de fogo curto que queima quem estiver na frente.',c:'#7a4a1e'}};
/* caminho de cada arma: nível 1 = +24 de dano, nível 2 = especial, nível 3 = +30 de dano */
const UP={poker:'o golpe final gira e atinge em volta',tongs:'o quinto golpe explode',needle:'costas causam dano quíntuplo',sledge:'cada golpe solta uma onda de choque',bolt:'atravessar dá um escudo (máx. 2)',sling:'atira três fagulhas de uma vez',bellows:'o jato alcança mais longe'};
const FAM={raio:{n:'Raio',c:'#ffd21f'},lasca:{n:'Lascas',c:'#ffc46a'},aliado:{n:'Fogo',c:'#ff8a3a'},crosta:{n:'Crosta',c:'#ffb070'},torre:{n:'Torres',c:'#6b95ff'},forja:{n:'Forja',c:'#ff6a3a'},evento:{n:'Encontro',c:'#b08bff'},sangue:{n:'Sangue',c:'#ff2e5f'},santuario:{n:'Santuário',c:'#2ff3ff'},secreta:{n:'Secreta',c:'#9d8bff'},loja:{n:'Loja',c:'#2fe08a'},fonte:{n:'Descanso',c:'#d97bff'},chefe:{n:'Chefe',c:'#3fc3ff'},gelo:{n:'Gelo',c:'#7fe0ff'},veneno:{n:'Veneno',c:'#a6ff3a'},tempo:{n:'Tempo',c:'#b9a0ff'},sombra:{n:'Sombra',c:'#9d6bff'},ima:{n:'Ímã',c:'#6b95ff'}};
/* cartas de atributo: poucas, diretas e com número. Os poderes também vêm em cartas ('p:chave') e as fusões também ('f:chave') */
const CARDS={
 ataque:{f:'forja',i:'espada',n:'Ataque',d:'+15% de dano com arma.',max:6},
 centelha:{f:'raio',i:'raio',n:'Poder',d:'+15% de dano dos poderes.',max:5},
 critico:{f:'lasca',i:'alvo',n:'Crítico',d:'+10% de chance de golpe crítico.',max:5},
 veloz:{f:'loja',i:'bota',n:'Velocidade',d:'Ataca 10% mais rápido e corre 5% mais.',max:4},
 defesa:{f:'crosta',i:'crosta',n:'Defesa',d:'Você sofre 10% menos dano.',max:5},
 vida:{f:'sangue',i:'fonte',n:'Vida máxima',d:'+40 de vida máxima e cura 40.',max:6},
 roubo:{f:'sangue',i:'sangue',n:'Roubo de vida',d:'A cada 12 acertos com arma, cura 20. Repetida: menos acertos.',max:3},
 cura:{f:'fonte',i:'mais',n:'Regenerar agora',d:'Recupera 60% da vida na hora.',max:999},
 regen:{f:'veneno',i:'tempo',n:'Regeneração',d:'Cura 20 a cada 20 segundos de luta. Repetida: mais rápido.',max:3},
 calor:{f:'aliado',i:'aliado',n:'Fornalha',d:'+15% de mana máxima e enche 20% mais rápido.',max:3},
 escudo:{f:'gelo',i:'crosta',n:'Escudo',d:'Começa cada sala com +1 escudo.',max:2},
 calma:{f:'tempo',i:'tempo',n:'Sangue-frio',d:'A janela do contra-ataque fica 25 ms maior.',max:3}};
/* ---- camada de RPG ---- */
/* personagens: o conteúdo está em herois.js */
/* antes: aparência, só mudava as cores e os enfeites da panela, não dá vantagem */
const CLASSES={};
const ATTR={for:['Força','+24 de dano por golpe de arma.','forja'],vig:['Vigor','+20 de vida máxima e cura 40.','fonte'],mag:['Centelha','Poderes mais fortes e um pouco mais de mana máxima.','raio'],san:['Sangue','Sangramento dura mais e poções de vida caem mais.','sangue'],agi:['Reflexo','Janela de contra-ataque maior, você corre mais e a esquiva volta mais cedo.','lasca']};
const POW={
 relampago:{n:'Relâmpago',f:'raio',c:4,h:0,d:'Raios caem nos 3 inimigos mais próximos. Eletriza.'},
 passo:{n:'Passo-trovão',f:'raio',c:2,h:0,d:'Bote elétrico longo. O caminho fica eletrificado por 2 segundos.'},
 tempestade:{n:'Tempestade',f:'raio',c:6,h:0,d:'Três ondas de raios em todos. Inimigos comuns ficam tontos.'},
 cadeia:{n:'Cadeia viva',f:'raio',c:3,h:0,d:'Um arco salta por até 6 inimigos e explode no último.'},
 talho:{n:'Talho rubro',f:'sangue',c:1,h:1,d:'Dois cortes em volta de você, com sangramento. Acertar 2 ou mais devolve a vida.'},
 pacto:{n:'Pacto',f:'sangue',c:0,h:1,d:'+60 de dano de arma por 10 segundos. As 2 primeiras derrotas curam 20.'},
 drenar:{n:'Drenar',f:'sangue',c:4,h:0,d:'Suga até 2 inimigos próximos e cura 20.'},
 lanca:{n:'Lança rubra',f:'sangue',c:2,h:1,d:'Lança que atravessa a sala, volta para você e faz sangrar.'},
 maldicao:{n:'Maldição',f:'sangue',c:3,h:0,d:'Todos sangram. Quem morrer amaldiçoado explode e passa a maldição.'},
 erupcao:{n:'Erupção',f:'aliado',c:4,h:0,d:'Três explosões correm até o inimigo e deixam uma poça de lava.'},
 cometa:{n:'Cometa',f:'aliado',c:5,h:0,d:'Um cometa largo deixa rastro de fogo e explode no fim.'},
 enxame:{n:'Enxame',f:'aliado',c:4,h:0,d:'Chama 2 espíritos de fogo que já chegam explodindo e ficam até o fim da sala.'},
 fenix:{n:'Fênix',f:'aliado',c:5,h:0,d:'Queima em volta. Por 12 segundos, um golpe fatal faz você renascer.'},
 supernova:{n:'Supernova',f:'aliado',c:7,h:0,d:'Puxa os inimigos e explode a sala inteira.'},
 nevasca:{n:'Nevasca',f:'gelo',c:5,h:0,d:'Congela todos por 2,5 segundos, e a neve fere quem está perto.'},
 lancagelo:{n:'Estaca de gelo',f:'gelo',c:2,h:0,d:'Cristais brotam no alvo e em até 2 vizinhos, e congelam.'},
 nuvem:{n:'Nuvem tóxica',f:'veneno',c:3,h:0,d:'Nuvem que persegue os inimigos e envenena.'},
 praga:{n:'Praga',f:'veneno',c:4,h:0,d:'Fere os envenenados e envenena todos os outros.'},
 pausa:{n:'Pausa',f:'tempo',c:5,h:0,d:'O mundo fica lento por 4 segundos. No fim, parte do dano que você causou se repete.'},
 rebobinar:{n:'Rebobinar',f:'tempo',c:5,h:0,d:'Sua vida volta à maior dos últimos 8 segundos. Empurra todos e apaga projéteis.'},
 salto:{n:'Bote sombrio',f:'sombra',c:3,h:0,d:'Surge atrás do inimigo mais próximo e golpeia. Sombras atacam mais 2.'},
 manto:{n:'Manto',f:'sombra',c:3,h:0,d:'O próximo golpe passa por você, e seu próximo ataque é crítico.'},
 vortice:{n:'Vórtice',f:'ima',c:3,h:0,d:'Buraco negro que puxa os inimigos, engole projéteis e explode.'},
 repulsa:{n:'Repulsa',f:'ima',c:2,h:0,d:'Arremessa quem está perto e devolve os projéteis.'},
 muralha:{n:'Muralha',f:'crosta',c:2,h:0,d:'Ganha um escudo (máx. 3) e ergue pedras que ferem em volta.'},
 torreta:{n:'Torreta',f:'torre',c:3,h:0,d:'Torre que cai com impacto e atira até o fim da sala. A cada 3 tiros, uma rajada.'},
 leque:{n:'Leque de lascas',f:'lasca',c:3,h:0,d:'Leque de lascas que atravessam e voltam para você.'},
 bencao:{n:'Fonte de magia',f:'fonte',c:6,h:0,d:'Cura 40 e abre uma fonte que dá mana e desfaz projéteis.'},
 /* ---- segunda leva ---- */
 esfera:{n:'Esfera elétrica',f:'raio',c:4,h:0,d:'Bola de raios que persegue devagar, choca 3 inimigos por vez e explode.'},
 lua:{n:'Lua de sangue',f:'sangue',c:5,h:0,d:'Por 7 segundos, a lua fere e faz sangrar. A cada 5 acertos com arma, cura 20.'},
 dragao:{n:'Sopro do dragão',f:'aliado',c:4,h:0,d:'Jato de fogo largo que segue a sua mira.'},
 orbe:{n:'Orbe glacial',f:'gelo',c:4,h:0,d:'Orbe que cospe estilhaços, quica nas paredes e explode congelando.'},
 avalanche:{n:'Avalanche',f:'gelo',c:5,h:0,d:'Parede de gelo que atravessa a sala, arrasta e congela.'},
 vinhas:{n:'Vinhas',f:'veneno',c:3,h:0,d:'Espinhos prendem 4 inimigos por 2 segundos e envenenam.'},
 serpente:{n:'Serpente tóxica',f:'veneno',c:4,h:0,d:'Serpente que caça sozinha por 6 segundos e morde quem encontrar.'},
 clone:{n:'Duplo do tempo',f:'tempo',c:4,h:0,d:'Uma cópia sua luta ao seu lado por 6 segundos.'},
 areia:{n:'Ampulheta',f:'tempo',c:4,h:0,d:'Marca 4 inimigos. Quando a areia acaba, o golpe vem todo de uma vez.'},
 laminas:{n:'Lâminas da noite',f:'sombra',c:3,h:0,d:'Lâminas giram em volta de você por 7 segundos e cortam projéteis.'},
 tentaculos:{n:'Tentáculos',f:'sombra',c:4,h:0,d:'Poça sombria agarra, puxa e fere quem estiver nela.'},
 chuvaferro:{n:'Chuva de ferro',f:'ima',c:5,h:0,d:'Doze lanças de ferro caem sobre os inimigos.'},
 serra:{n:'Serra magnética',f:'ima',c:3,h:0,d:'Disco que quica pelas paredes e volta sempre para um inimigo.'},
 rocha:{n:'Queda de rocha',f:'crosta',c:6,h:0,d:'Um pedaço do castelo cai em cima do inimigo e atordoa em volta.'},
 tremor:{n:'Terremoto',f:'crosta',c:4,h:0,d:'Três ondas racham o chão, uma mais longe que a outra.'},
 canhao:{n:'Canhão solar',f:'torre',c:6,h:0,d:'Feixe contínuo que atravessa a sala e segue a sua mira.'},
 minas:{n:'Campo minado',f:'torre',c:3,h:0,d:'Espalha 6 minas que explodem quando alguém chega perto.'},
 chuvalascas:{n:'Enxame de lascas',f:'lasca',c:4,h:0,d:'Doze lascas teleguiadas, cada uma atrás de um inimigo.'},
 rosa:{n:'Rosa de lâminas',f:'lasca',c:3,h:0,d:'Espiral de lascas para todos os lados.'},
 amanhecer:{n:'Amanhecer',f:'fonte',c:5,h:0,d:'Colunas de luz ferem 4 inimigos e curam você em 20.'},
 lanternas:{n:'Lanternas',f:'fonte',c:4,h:0,d:'Cinco lanternas sobem, caçam inimigos e estouram em luz. Duas delas curam 10.'},
 correntes:{n:'Correntes',f:'ima',c:3,h:0,d:'Ganchos prendem até 4 inimigos, puxam todos até você e atordoam.'},
 chicote:{n:'Chicote rubro',f:'sangue',c:3,h:0,d:'Três chicotadas longas. A ponta fere mais, faz sangrar e apaga projéteis.'},
 espelhos:{n:'Espelhos',f:'lasca',c:4,h:0,d:'Três espelhos disparam luz e devolvem todo projétil que os toca.'},
 cogumelos:{n:'Cogumelos',f:'veneno',c:3,h:0,d:'Seis cogumelos brotam entre os inimigos e estouram em esporos.'},
 corvos:{n:'Bando de corvos',f:'sombra',c:5,h:0,d:'Sete corvos de sombra atacam em voo, um inimigo depois do outro.'},
 pendulo:{n:'Pêndulo',f:'tempo',c:6,h:0,d:'Uma lâmina gigante balança pela sala por 5 segundos. Fere, empurra e deixa lento.'},
 punho:{n:'Punho de pedra',f:'crosta',c:5,h:0,d:'Um punho do tamanho de um muro cai no alvo e atordoa em volta.'},
 balista:{n:'Balista',f:'torre',c:4,h:0,d:'Monta uma balista por 6 segundos. Cada virote atravessa até 5 inimigos.'},
 jorro:{n:'Gêiser',f:'aliado',c:4,h:0,d:'Cinco colunas de fogo sobem em linha na sua frente.'},
 aurora:{n:'Aurora',f:'gelo',c:5,h:0,d:'Um véu de luz fria varre a sala, congela inimigos e apaga projéteis.'},
 azagaia:{n:'Azagaia',f:'raio',c:4,h:0,d:'Uma lança de raio atravessa 5 inimigos, finca no chão e solta descargas.'},
 /* ---- fusões: gastam os dois poderes de "de" e liberam um espaço ---- */
 furacao:{n:'Furacão de fogo',f:'aliado',f2:'ima',c:6,h:0,de:['cometa','vortice'],d:'Um tornado em chamas caça, puxa todos e explode no fim.'},
 juizo:{n:'Juízo do trovão',f:'raio',f2:'aliado',c:7,h:0,de:['tempestade','supernova'],d:'Raios em todos e depois um raio colossal que parte a sala.'},
 zero:{n:'Zero absoluto',f:'gelo',f2:'tempo',c:7,h:0,de:['nevasca','pausa'],d:'A sala inteira congela e para. Depois tudo se estilhaça de uma vez.'},
 solar:{n:'Dragão solar',f:'aliado',f2:'fonte',c:7,h:0,de:['fenix','dragao'],d:'Um dragão de fogo cruza a sala, deixa chamas e faz você renascer se cair.'},
 hidra:{n:'Hidra',f:'veneno',f2:'crosta',c:6,h:0,de:['serpente','vinhas'],d:'Três cabeças cospem veneno teleguiado e mordem quem chega perto.'},
 eclipse:{n:'Eclipse',f:'sombra',f2:'sangue',c:6,h:0,de:['lua','manto'],d:'Por 5 segundos todo ataque seu é crítico, 2 golpes passam por você e o sol negro fere.'},
 ceifador:{n:'Ceifador',f:'sombra',f2:'sangue',c:6,h:0,de:['maldicao','salto'],d:'A foice visita cada inimigo. Quem tem menos de 30% da vida cai na hora.'},
 meteoros:{n:'Chuva de meteoros',f:'aliado',f2:'crosta',c:7,h:0,de:['rocha','erupcao'],d:'Nove meteoros caem e deixam lava.'},
 cristal:{n:'Tempestade de cristal',f:'gelo',f2:'raio',c:5,h:0,de:['relampago','lancagelo'],d:'Cristais brotam e disparam raios que congelam.'},
 fortaleza:{n:'Fortaleza',f:'torre',f2:'crosta',c:6,h:0,de:['muralha','torreta'],d:'Quatro torres, 3 escudos e um domo que apaga projéteis por 8 segundos.'},
 mil:{n:'Mil lâminas',f:'lasca',f2:'sombra',c:6,h:0,de:['leque','laminas'],d:'Vinte lâminas giram em volta de você e depois voam nos inimigos.'},
 exercito:{n:'Exército arcano',f:'tempo',f2:'aliado',c:6,h:0,de:['clone','enxame'],d:'Quatro cópias em chamas lutam com você por 7 segundos.'},
 lancaceu:{n:'Lança do céu',f:'raio',f2:'sangue',c:7,h:0,de:['azagaia','lanca'],d:'Uma lança do tamanho de uma torre cai no alvo. Depois, três ondas de raios.'},
 horamorta:{n:'Hora morta',f:'tempo',f2:'sombra',c:7,h:0,de:['pendulo','corvos'],d:'Um relógio no chão conta doze batidas. Na última, quem tem menos de 35% da vida cai.'},
 vulcao:{n:'Vulcão',f:'aliado',f2:'crosta',c:7,h:0,de:['jorro','tremor'],d:'Um vulcão nasce na sala e cospe rochas de lava por 5 segundos.'},
 ceupartido:{n:'Céu partido',f:'gelo',f2:'fonte',c:7,h:0,de:['aurora','amanhecer'],d:'O céu racha e derrama colunas de luz gelada. Congela inimigos e cura você.'},
 tita:{n:'Titã de pedra',f:'crosta',f2:'ima',c:7,h:0,de:['punho','repulsa'],d:'Um titã surge atrás de você, dá seis socos e bate palmas: a sala inteira voa.'},
 cerco:{n:'Cerco',f:'torre',f2:'ima',c:6,h:0,de:['balista','chuvaferro'],d:'Quatro balistas nos cantos da sala atiram sem parar por 6 segundos.'},
 carnivora:{n:'Jardim carnívoro',f:'veneno',f2:'sangue',c:6,h:0,de:['cogumelos','drenar'],d:'Três plantas mordem quem chega perto. A cada 3 mordidas, curam 10.'},
 caleido:{n:'Caleidoscópio',f:'lasca',f2:'torre',c:6,h:0,de:['espelhos','canhao'],d:'Seis espelhos giram com você e cada um solta um feixe que cruza a sala.'},
 acoite:{n:'Roda de correntes',f:'sangue',f2:'ima',c:6,h:0,de:['chicote','correntes'],d:'Três maças em chamas giram presas em correntes por 5 segundos.'},
 constela:{n:'Constelação',f:'fonte',f2:'raio',c:6,h:0,de:['lanternas','cadeia'],d:'Sete estrelas se ligam por fios que ferem. Depois todas caem e você cura 20.'}};
/* raridade e custo em brasa no nível 1 do herói (a brasa máxima começa em 1.000). O custo segue o dano medido por testes/forca.js, e sobe com o nível em custoP */
const FORCA_={
 0:'passo 280,talho 150,lancagelo 240,repulsa 240,muralha 260,leque 360,serra 300,rosa 280,vinhas 340,laminas 300,drenar 340,relampago 380,manto 280,nuvem 360,chicote 280,correntes 280,cogumelos 340',
 1:'pacto 0,lanca 260,cadeia 380,torreta 420,vortice 400,praga 420,maldicao 380,minas 440,orbe 360,tremor 400,dragao 440,salto 420,bencao 650,avalanche 480,amanhecer 500,lanternas 420,espelhos 420,balista 460,jorro 420',
 2:'erupcao 560,cometa 540,enxame 600,esfera 580,serpente 600,tentaculos 540,chuvalascas 540,areia 460,nevasca 520,rebobinar 560,lua 620,cristal 720,solar 780,ceifador 700,corvos 560,aurora 520,azagaia 520,punho 600,acoite 720,carnivora 700',
 3:'tempestade 640,clone 700,chuvaferro 720,canhao 740,fenix 650,pausa 620,mil 820,fortaleza 800,juizo 860,meteoros 880,hidra 840,pendulo 680,cerco 820,caleido 840,constela 780,vulcao 860',
 4:'supernova 900,rocha 800,furacao 900,zero 920,eclipse 900,exercito 980,lancaceu 920,horamorta 920,ceupartido 940,tita 960'};
for(const r in FORCA_)for(const x of FORCA_[r].split(',')){const[k,c]=x.split(' ');POW[k].r=+r;POW[k].c=+c}
/* quanto a raridade aumenta o dano: poderes e armas */
const RP=[1,1.06,1.13,1.22,1.32], RW=[1,1.08,1.18,1.3,1.45];
const FORCA_P={relampago:[7.5,1],pacto:[0,0],cometa:[11.3,5.9],lancagelo:[6,1],salto:[12.4,1],torreta:[12.7,1.1],dragao:[10.4,4.2],clone:[35.9,18.4],serra:[6.6,3.3],chuvalascas:[21.6,14.4],chicote:[7.4,3],punho:[14.2,1],furacao:[53.1,33.3],eclipse:[38.5,17.1],mil:[50.8,32.6],ceupartido:[60,20],acoite:[48.9,24.9],passo:[8.3,2.9],drenar:[7.2,4],enxame:[22.1,2],nuvem:[13.4,9.7],manto:[0,0],leque:[14.9,6.6],orbe:[9.1,8.6],areia:[8.2,1],rocha:[16.5,1],rosa:[4.3,4],espelhos:[24.7,36.6],balista:[24.7,6.4],juizo:[17.4,3],ceifador:[9.2,1],exercito:[149.8,76.8],tita:[50.2,8.2],constela:[27.4,10.7],tempestade:[6.3,3],lanca:[14.1,2.6],fenix:[2.2,1],praga:[10.5,1],vortice:[8.2,6.6],bencao:[0,0],avalanche:[6,1],laminas:[6.6,4],tremor:[5.7,2],amanhecer:[5.1,1],cogumelos:[10.5,1.4],jorro:[11.2,2],zero:[16.5,1],meteoros:[24,6.9],lancaceu:[27.9,4],cerco:[33.1,37.4],cadeia:[6.3,2],maldicao:[5.7,0],supernova:[21,1],pausa:[0,0],repulsa:[4.5,1],esfera:[18.3,16.5],vinhas:[9.9,5],tentaculos:[14.3,11.2],canhao:[14,9.3],lanternas:[11.9,5.3],corvos:[26.8,33.1],aurora:[7.5,1],solar:[27.4,4.3],cristal:[33.6,22.1],horamorta:[55.6,29.9],carnivora:[48.2,12],talho:[12.6,2],erupcao:[21.2,8.7],nevasca:[3.8,5],rebobinar:[2.2,1],muralha:[2.7,1],lua:[19.1,13],serpente:[21.7,5.6],chuvaferro:[32.4,14.4],minas:[11.8,3.2],correntes:[6.9,2],pendulo:[14.2,4.8],azagaia:[8.4,1],hidra:[63.5,25.8],fortaleza:[34.6,2.1],vulcao:[35.5,9.4],caleido:[31.2,27.4],b0:[9,3.6],b1:[9.5,1.6],b2:[10.3,3.1],b3:[10.7,5.5],b4:[11.4,3],b5:[12.1,7.3],b6:[12.9,3.4],b7:[13.6,1.5],b8:[14,2.3],b9:[14.2,1.9],b10:[16.1,1.8],b11:[17.1,11.3],b12:[18.1,9.6],b13:[19.2,10],b14:[20.4,11.1],b15:[21.6,4.7],b16:[21.8,11.4],b17:[24.3,2.5],b18:[26.9,10],b19:[27.4,4.6],b20:[28.9,5.2],b21:[29.3,8.9],b22:[32.6,4.9],b23:[34.6,16.8],b24:[36.6,2.7],b25:[38.8,5.2],b26:[41.2,2.7],b27:[43.6,14.8],b28:[46.6,3.4],b29:[49,4.7],b30:[52,12],b31:[55.1,3.3],b32:[58.5,4.3],b33:[60.2,8.5],b34:[65.7,34.2],b35:[67,3.4],b36:[73.8,8.3],b37:[78.4,18],b38:[83,31.9],b39:[88.1,24.5]}; /* gerado por testes/forca.js */
/* listas prontas: poderes comuns e fusões; nível máximo de um poder */
const BASE=Object.keys(POW).filter(k=>!POW[k].de), FUSOES=Object.keys(POW).filter(k=>POW[k].de), NMAX=6;
const RELICS={
 coracao:['Coração de ferrugem','Poções de vida curam o dobro.','fonte'],bobina:['Bobina','Enche um pouco de mana a cada 4 segundos.','raio'],presa:['Presa','A cura a cada 5 inimigos derrotados passa de 20 para 40.','sangue'],
 bigorna:['Bigorna de bolso','+24 de dano com arma.','forja'],ampulheta:['Ampulheta','Janela de contra-ataque 30 ms maior.','secreta'],pena:['Diário','+1 de experiência por inimigo.','evento'],espelho:['Caco de espelho','A resposta ao aparo causa +50%.','crosta']};
const AFF={raio:'a cada 5 segundos cai um raio',sangue:'limpar uma sala cura 20',lasca:'seus acertos soltam lascas teleguiadas',aliado:'golpes de arma queimam',crosta:'+1 escudo por sala',torre:'cada sala começa com uma torre, e torres alcançam tudo',gelo:'a cada 7 segundos congela o mais próximo',veneno:'inimigos chegam envenenados',tempo:'esquiva perfeita deixa o mundo lento por mais tempo',sombra:'esquiva perfeita dá um escudo',ima:'+20 moedas por inimigo'};
const FOES={
 guarda:{n:'Guarda',hp:4,g:2},arqueiro:{n:'Arqueiro',hp:3,g:3},bomba:{n:'Bombardeiro',hp:3,g:3},
 carneiro:{n:'Carneiro',hp:5,g:3},escudo:{n:'Escudeiro',hp:4,g:4},
 duelista:{n:'Duelista',hp:4,g:4},
 prisma:{n:'Prisma',hp:4,g:3},vulto:{n:'Vulto',hp:3,g:4},boneca:{n:'Marionete',hp:4,g:3},
 broto:{n:'Vagem armada',hp:3,g:3},vespa:{n:'Vespa de ferro',hp:2,g:3},sapo:{n:'Sapo do brejo',hp:4,g:3},
 sucata:{n:'Sucateiro',hp:4,g:4},ima:{n:'Ímã Vivo',hp:4,g:4},fornalha:{n:'Fornalha',hp:4,g:4},
 sentinela:{n:'Sentinela',hp:4,g:4},astro:{n:'Astrólogo',hp:3,g:4},
 medusa:{n:'Medusa de Vidro',hp:3,g:4},lanterna:{n:'Peixe-lanterna',hp:4,g:4},caranguejo:{n:'Caranguejo',hp:5,g:4},
 escaravelho:{n:'Escaravelho',hp:4,g:4},mumia:{n:'Múmia',hp:5,g:4},ampulheto:{n:'Ampulheto',hp:3,g:4},
 drone:{n:'Olheiro',hp:3,g:4},moto:{n:'Cão de choque',hp:4,g:4},hacker:{n:'Operador',hp:3,g:4},
 leviata:{n:'Leviatã das Marés',hp:60,g:40,s:2,boss:1},cronarca:{n:'Cronarca',hp:60,g:40,s:2,boss:1},mainframe:{n:'A Voz',hp:60,g:40,s:2,boss:1},
 matriarca:{n:'A Matriarca',hp:42,g:35,s:2,boss:1},colosso:{n:'Colosso da Prensa',hp:50,g:35,s:2,boss:1},
 reflexo:{n:'Reflexo',hp:30,g:30,boss:1},
 sino:{n:'Sino de Gelo',hp:28,g:20,s:2,boss:1},rainha:{n:'Rainha Geada',hp:58,g:40,s:2,boss:1},cerbero:{n:'Cérbero',hp:60,g:40,s:2,boss:1},lucifer:{n:'Lúcifer',hp:56,g:40,s:2,boss:1}};
const META=[
 [['m_hp','Sangue real','+20 de vida máxima',5],['m_gold','Tributo','Inimigos soltam 15% mais moedas',4],['m_sorte','Bom presságio','+10% de sorte: itens e poderes raros aparecem mais',6],['m_vende','Barganha','Seus itens vendem por 25% a mais',6]],
 [['m_dmg','Aço temperado','+24 de dano',14],['m_sta','Fôlego','+1 de stamina',12],['m_brasa','Mente cheia','Começa com a mana cheia',12]],
 [['m_rev','Reacender','Volta uma vez por partida',22],['m_item','Espólio','O primeiro vilão de cada partida solta um item épico ou melhor',20],['m_forja','Pedra de afiar','Começa com a arma no nível 1',20],['m_card','Dom antigo','Poderes e níveis de poder custam 15% menos',18]]];
/* dureza: quanto os inimigos ficam acima do equilíbrio da v10. Medido com node testes/acao.js dureza */
/* quanto os inimigos crescem por fase para acompanhar os itens: vida e dano (somam a 1.1 e 1.15) */
const PESO_J={arma:.8,magia:1.12,mana:.42,vida:5}; /* v23.1, pedido do usuário: arma mais fraca, magia um pouco mais forte, bem menos mana por inimigo, menos vida no começo */
const GANHO={vida:.018,dano:.034};
const DURO={vida:1.25,dano:1.23,fim:.55,pausa:.85,juntos:1}; /* fim: dano que entra aos poucos entre as fases 13 e 37 */
/* ================= CAMPANHA: 8 reinos x 5 fases ================= */
const hex=(h,s,l)=>{s/=100;l/=100;const a=s*Math.min(l,1-l),f=n=>{const k=(n+h/30)%12;return Math.round(255*(l-a*Math.max(-1,Math.min(k-3,9-k,1)))).toString(16).padStart(2,'0')};return'#'+f(0)+f(8)+f(4)};
const TECH={
 gelo:['Pista de gelo','você e eles escorregam'],portal:['Portais','entrar em um leva ao outro'],vagem:['Vagens','golpeie para soltar esporos que atordoam'],flor:['Flores','tocar cura 20'],
 esteira:['Esteiras','arrastam quem pisa'],corrente:['Correntezas','arrastam quem pisa'],laser:['Lasers','cortam a sala e ferem todo mundo'],
 ampulheta:['Ampulhetas','tocar deixa o mundo lento'],portao:['Portões de energia','abrem e fecham'],bobina:['Bobinas','golpeie para eletrocutar quem estiver perto'],
 lava:['Lava','queima quem fica nela'],calor:['Cristais de calor','tocar enche parte da mana'],escuro:['Escuridão','só se enxerga perto do fogo'],meteoro:['Meteoros','caem sem parar e ferem todo mundo'],
 vento:['Ventania','rajadas empurram todos'],barril:['Depósito de barris','golpeie para arremessar']};
const MUT={casco:['Casco','inimigos ignoram o primeiro golpe'],pressa:['Pressa','inimigos atacam mais rápido'],cura:['Regeneração','inimigos recuperam vida'],estopim:['Estopim','inimigos explodem ao cair'],ninhada:['Ninhada','inimigos podem se dividir ao cair'],vidro:['Vidro','inimigos têm metade da vida, mas vêm em maior número']};
const REALMS=[
 {n:'Reino do Gelo',npc:'concha',pool:['guarda','arqueiro','bomba','carneiro','escudo'],w:['#fff'],up:1},
 {n:'Palácio dos Espelhos',npc:'lume',pool:['prisma','vulto','boneca'],w:['#ffb0f0','#9ff0ff'],up:.6},
 {n:'Mata de Ferro',npc:'musgo',pool:['broto','vespa','sapo'],w:['#eaff7a','#8be04a'],up:-.7},
 {n:'Império da Fundição',npc:'pinca',pool:['sucata','ima','fornalha'],w:['#ff8a1f','#ffd21f'],up:-1.4},
 {n:'Abismo Submarino',npc:'boia',pool:['medusa','lanterna','caranguejo'],w:['#bff6ff','#7fe0ff'],up:-1.1},
 {n:'Deserto do Tempo',npc:'corda',pool:['escaravelho','mumia','ampulheto'],w:['#ffe9b0','#ffcf7a'],up:.5},
 {n:'Cidade sem Noite',npc:'pixel',pool:['drone','moto','hacker'],w:['#ff5fd8','#2ff3ff'],up:3},
 {n:'Órbita Real',npc:'orbita',pool:['sentinela','astro','duelista'],w:['#fff','#ffe27a'],up:.25}];
/* nome | história | cor do piso (matiz, saturação, luz) e matiz da energia | tecnologias | mutação | vilão: nome, corpo, chapéu, mão, matizes | fala | golpes */
const P=(n,lore,pal,tech,mut,boss,q,pt)=>({n,lore,pal,tech:tech.split(' '),mut,boss,q,pt:pt.split(' ')});
const PHASES=[
P('Cozinha Congelada','Você descia aqui antes do sol, todo dia. Agora há soldados onde ficavam os cozinheiros.',[256,60,43,184],'gelo','',['Granizo, o Magarefe','geleia','elmo','martelo',195,45],'Doze anos cortando carne para a sua mesa. Hoje corto por gosto.','cruz petalas anda'),
P('Despensa Nevada','A comida de mil famílias, trancada no gelo. Ninguém vem buscar.',[215,55,42,50],'gelo calor','',['O Intendente','robo','antena','orbe',205,340],'Racionamento. O senhor não consta na lista.','anel prensa anda'),
P('Adega de Cristal','O vinho congelou e partiu os barris. O chão ainda corta.',[285,50,38,165],'gelo bobina','casco',['Baronesa Vidrasca','cristal','capuz','cajado',285,165],'Eu guardei os seus segredos aqui embaixo, um por garrafa.','xis cruz mira'),
P('Forno Apagado','O maior forno do castelo. No fundo, a lava ainda se mexe.',[10,45,30,28],'lava calor','estopim',['Cinzarrão','fera','chamas','garras',14,45],'Eu era o fogo desta casa antes de você.','cacada onda petalas'),
P('Salão do Banquete','A mesa está posta para a vitória da Rainha. O sino chama os convidados.',[265,65,36,45],'gelo vento','',{key:'sino'},'O sino tocou no seu batizado. Vai tocar no seu enterro.','cruz anel anda'),
P('Galeria dos Espelhos','Os espelhos guardam quem passou por aqui. Alguns já não aceitam ficar presos.',[198,80,30,310],'portal','',['Dama Moldura','mago','coroa','foice',312,190],'Olhe bem. É a última vez que você se vê inteiro.','diagonal xis anda'),
P('Corredor Infinito','Toda porta dá no mesmo corredor. Há ossos de quem insistiu.',[235,60,38,330],'portal portao','pressa',['O Porteiro','armadura','elmo','espada',235,330],'Ninguém sai. Eu também tentei.','cruz mira prensa'),
P('Ateliê de Vidro','Os vidreiros fugiram e deixaram os fornos acesos. As peças ficaram.',[170,60,32,290],'portal calor','vidro',['Mestre Soprador','geleia','capuz','orbe',170,290],'Vidro se faz com fogo e fôlego. Você ainda tem os dois.','petalas chuva espiral'),
P('Teatro de Sombras','A peça começou há cem anos. O público nunca saiu das cadeiras.',[280,45,24,50],'escuro portal','ninhada',['A Titereira','mago','capuz','garras',275,48],'Todo rei tem fios. Eu só puxo.','cerco xis mira'),
P('Sala do Duplo','No centro do palácio há um só espelho. Ele já sabe o seu próximo passo.',[205,75,34,320],'portal laser','',{key:'reflexo'},'Eu sou você na noite em que não abriu a porta.','cruz'),
P('Jardim de Ferro','As estufas foram abandonadas. As raízes aprenderam a atravessar metal.',[150,62,32,68],'vagem flor','',['Barão Besouro','inseto','chifres','nada',150,70],'A terra daqui é funda. Cabe mais um.','investida cruz anda'),
P('Estufa Febril','O aquecimento nunca foi desligado. Aqui o verão apodreceu.',[95,55,32,20],'vagem lava','cura',['Coronel Roseira','totem','elmo','martelo',95,22],'Enterrei um regimento neste canteiro. Veja como cresceu.','espiral cruz raizes'),
P('Bosque dos Esporos','Quem respira fundo aqui esquece o caminho de volta.',[320,45,34,130],'vagem escuro','ninhada',['O Coveiro','geleia','capuz','cajado',325,130],'Respire. Dói menos quando você para de lutar.','chuva petalas cerco'),
P('Colmeia de Ferro','Cada favo guarda um corpo. O zumbido não para nem à noite.',[45,70,36,190],'flor meteoro','pressa',['Rainha Zumbido','inseto','coroa','espada',44,190],'Elas têm fome. Eu só abro a porta.','mira chuva investida'),
P('Coração da Mata','Todas as raízes do reino terminam numa única boca.',[160,65,26,340],'vagem vento','',{key:'matriarca'},'Você me tirou o sono, Ardan. Eu fiquei com a fome.','raizes petalas cacada'),
P('Fundição Magnética','A Rainha derrete armas antigas para armar um exército que não sente calor.',[218,12,40,26],'esteira','',['Capataz Rebite','robo','elmo','martelo',28,205],'Aqui ninguém descansa. A ordem foi sua, lembra?','prensa cruz anda'),
P('Rio de Escória','O que a fundição não quer desce por aqui, ainda vivo.',[12,55,28,38],'lava esteira','estopim',['Bessemer','fera','chamas','nada',8,42],'Eles me jogaram no rio. Eu voltei com a cor dele.','onda investida cacada'),
P('Oficina das Bobinas','O ar tem gosto de ferro. Os aprendizes nunca chegaram a sair.',[230,45,34,55],'bobina esteira','casco',['Doutor Faísca','mago','antena','cajado',230,55],'O coração para em meio segundo. Já medi.','xis chuva mira'),
P('Cemitério de Autômatos','Foram desligados em fila. Alguns ainda tentam ficar de pé.',[85,18,32,8],'barril escuro','ninhada',['O Desmanche','robo','chifres','garras',85,10],'Peças. Preciso. De peças.','carga prensa cerco'),
P('A Grande Prensa','Uma máquina do tamanho de um castelo, feita para esmagar castelos.',[28,40,32,190],'esteira barril','',{key:'colosso'},'PEÇA FORA DO PADRÃO. INICIAR PRENSAGEM.','prensa cruz anda carga petalas'),
P('Porto Afundado','A cidade desceu numa noite. As luzes ficaram acesas.',[205,75,32,165],'corrente','',['Capitão Âncora','armadura','elmo','ancora',208,40],'Afundei com o meu navio. Falta afundar o culpado.','prensa mira anda'),
P('Recife Elétrico','O coral cresceu por cima dos barcos e dos marinheiros.',[335,55,38,185],'corrente bobina','',['A Moreia','fera','antena','nada',185,335],'Fique parado. É mais rápido.','investida xis raizes'),
P('Navio Fantasma','A tripulação segue remando. O navio está de cabeça para baixo.',[35,35,30,175],'corrente escuro','casco',['Almiranta Craca','armadura','coroa','espada',172,42],'Eu escrevi ao rei pedindo socorro. Três vezes.','cruz cerco onda'),
P('Fossa Vulcânica','A água ferve e congela no mesmo lugar. Nada fica inteiro aqui.',[255,45,24,15],'lava corrente','estopim',['O Afogado','geleia','chamas','garras',352,30],'Aqui embaixo a magia apaga. Tudo apaga.','espiral chuva petalas'),
P('Templo das Marés','A lua mandava aqui, até a Rainha tomar também a lua.',[185,70,30,48],'corrente portal','',{key:'leviata'},'Já apaguei vulcões. Você é um fósforo.','onda anel raizes investida'),
P('Deserto dos Relógios','Cada grão de areia é um segundo que alguém perdeu.',[36,62,46,190],'ampulheta','',['Escriba de Areia','mago','capuz','livro',38,190],'O seu nome já está escrito. Só falta a data.','mira faixas anda'),
P('Pêndulo Partido','O pêndulo se soltou e continua descendo.',[18,50,38,50],'ampulheta vento','pressa',['A Carrasca','totem','chifres','foice',18,50],'A hora chegou. Eu nunca me atraso.','onda cruz prensa'),
P('Tumba de Engrenagens','Um rei mandou enterrar o tempo junto com ele. Dá para ouvir as batidas à noite.',[52,45,30,285],'ampulheta portao','casco',['Faraó Corrente','totem','coroa','cajado',48,285],'Eu também achei que mandava no tempo. Ajoelhe-se.','diagonal raizes cerco'),
P('Oásis Parado','Aqui o meio-dia dura para sempre. A sede também.',[175,45,38,30],'flor ampulheta','cura',['Esfinge de Latão','fera','coroa','garras',34,175],'O que queima de manhã e some à noite? Você, hoje.','cacada xadrez espiral'),
P('Meia-Noite Eterna','O último relógio do mundo está a um segundo do fim, faz um século.',[245,50,24,45],'ampulheta escuro','',{key:'cronarca'},'Já vi esta luta muitas vezes. Você nunca gosta do final.','faixas mira espiral onda'),
P('Cidade sem Noite','Aqui ninguém apaga a luz. Ninguém dorme há doze anos.',[262,65,26,322],'portao','',['O Sineiro','robo','antena','garras',322,185],'Eles gritam a noite toda. Eu só aumento o volume.','xadrez espiral anda'),
P('Metrô Fantasma','O trem ainda passa. Quem embarca não desce.',[200,30,26,60],'esteira portao','pressa',['O Maquinista','armadura','capuz','foice',200,60],'Fim da linha, majestade.','investida prensa faixas'),
P('Mercado de Memórias','Vendem-se lembranças usadas. Algumas são suas.',[170,50,24,310],'portal bobina','vidro',['A Penhorista','geleia','capuz','livro',165,310],'Tenho aqui a voz da sua mãe. Quanto vale?','diagonal chuva mira'),
P('Torre Partida','Metade do prédio caiu com gente dentro. A outra metade espera.',[220,50,36,12],'vento laser','',['A Gárgula','cristal','chifres','garras',220,12],'Vi reinos caírem daqui. O seu fez pouco barulho.','xis onda raizes'),
P('Núcleo da Cidade','Todas as portas obedecem a uma só voz, e ela não gosta de calor.',[125,55,20,130],'laser portao','casco',{key:'mainframe'},'TEMPERATURA ANORMAL. REMOVENDO A FONTE.','xadrez faixas cruz espiral'),
P('Estação Abandonada','O último homem a sair daqui trancou a porta pelo lado de fora.',[230,25,36,170],'laser vento','',['O Zelador','robo','halo','martelo',200,48],'Eles me deixaram para trás. Eu mantive tudo em ordem.','prensa chuva anda'),
P('Cinturão de Pedra','Pedaços de um castelo mais antigo que o seu, girando no escuro.',[20,30,32,270],'meteoro vento','estopim',['Titã de Pedra','cristal','elmo','martelo',22,270],'Pequeno. Quente. Quebra.','chuva cruz cerco'),
P('Jardim Lunar','As flores daqui só abrem quando alguém para de respirar.',[240,30,48,300],'flor meteoro','cura',['A Lebre','fera','halo','foice',255,320],'Corra. Eu gosto quando correm.','investida espiral cerco'),
P('Ponte Solar','Um fio de luz entre o sol e o trono. Não há corrimão.',[42,75,38,8],'lava laser','pressa',{key:'cerbero'},'Ninguém passa. As três bocas concordam.','investida raizes onda faixas'),
P('Trono Orbital','O salão do trono sobe um pouco por noite, até a porta de onde alguém caiu.',[294,70,30,50],'laser meteoro','casco',{key:'lucifer'},'Todo rei cai. Eu só escolho a altura.','faixas xis xadrez anel espiral anda')];
PHASES.forEach((p,i)=>{p.key=p.boss.key||'v'+i;p.spec=p.boss.key?null:p.boss;p.final=!!p.boss.key;p.pool=[...REALMS[Math.floor(i/5)].pool,...(i>4&&i%5?[REALMS[Math.floor(i/5)-1].pool[i%3]]:[])];p.c=hex(p.pal[3],48,56)});
const ph=()=>Math.max(0,Math.min(39,Math.floor(((G?G.room:1)-1)/4))), realm=()=>Math.floor(ph()/5), PH=()=>PHASES[ph()], tec=k=>PH().tech.includes(k), mut=k=>PH().mut===k;
/* vida dos vilões por fase; efeitos automáticos e cenário acompanham o avanço */
PHASES.forEach((p,i)=>{if(p.spec)FOES[p.key]={n:p.spec[0],s:2,boss:1};Object.assign(FOES[p.key],{hp:Math.round((17+i*4.2+i*i*.2)*(p.key==='reflexo'?.85:p.final?1.15:1)),g:18+i})});
/* atributo acima de 8 rende um terço */
const bon=v=>v>8?8+Math.floor((v-8)/3):v;
/* o que você leva ao começar numa fase avançada */
const kit=i=>i?{pts:Math.round(Math.sqrt(4+9*i)-2),cards:Math.min(38,Math.round(i*1.3)),rel:Math.min(7,1+Math.floor(i/4)),up:Math.min(3,Math.ceil(i/2)),hp:Math.floor(i/8),}:{pts:0,cards:0,rel:0,up:0,hp:0};
/* encontros: um aliado por reino (0 a 7) e dois comuns */
const save1=(c,f)=>()=>{G.gold-=c;f();G.res++;G.saved[realm()]=1;meta.npc[REALMS[realm()].npc]=1};
const EVENTS=[
 ['Concha, a cozinheira','Cozinhou para o seu pai e para você. Está acorrentada ao fogão frio.',['Libertar','Custa 120 moedas. Um espírito de fogo luta com você até o fim.',()=>G.gold>=120,save1(120,()=>{G.crias++})],['Pedir ajuda','Ela dá 160 moedas e fica.',()=>true,()=>{G.gold+=160}]],
 ['Lume, a vidraceira','Ela lapida lentes que mostram o golpe antes da hora.',['Libertar','Custa 160 moedas. Você ganha um amuleto.',()=>G.gold>=160,save1(160,()=>{const o=Object.keys(RELICS).filter(k=>!rl(k));if(o.length)G.rel.push(pick(o))})],['Pedir ajuda','Ela dá 2 escudos para a próxima sala.',()=>true,()=>{G.bonus=2}]],
 ['Musgo, o jardineiro','Cuidou do seu jardim por trinta anos. As raízes já subiram pelas pernas dele.',['Libertar','Custa 200 moedas. +40 de vida máxima e cura 80.',()=>G.gold>=200,save1(200,()=>{G.max+=2;curar(4)})],['Pedir ajuda','Ele guarda 2 poções de vida com você.',()=>true,()=>{G.tok=Math.min(3,G.tok+2)}]],
 ['Pinça, o ferreiro','Forjou a sua coroa. Agora trabalha sob o chicote dos guardas.',['Libertar','Custa 240 moedas. Sua arma sobe um nível e ganha +1 em Força.',()=>G.gold>=240,save1(240,()=>{G.up=Math.min(3,G.up+1);G.at.for++})],['Pedir ajuda','Ele dá 240 moedas.',()=>true,()=>{G.gold+=240}]],
 ['Boia, a mergulhadora','Ela desce todo dia para buscar os corpos da cidade afundada.',['Libertar','Custa 260 moedas. Uma torre de fole por sala, até o fim.',()=>G.gold>=260,save1(260,()=>{G.torres++})],['Pedir ajuda','Ela dá 2 escudos para a próxima sala.',()=>true,()=>{G.bonus=2}]],
 ['Corda, a relojoeira','Ela conta os segundos em voz alta desde que os relógios pararam.',['Libertar','Custa 260 moedas. +2 em Reflexo.',()=>G.gold>=260,save1(260,()=>{G.at.agi+=2})],['Pedir ajuda','Ela volta seu relógio e cura 80.',()=>true,()=>{curar(4)}]],
 ['Lina, a entregadora','Conhece todos os becos da cidade. Nenhum leva para fora.',['Libertar','Custa 280 moedas. 2 pontos de atributo no fim da próxima sala.',()=>G.gold>=280,save1(280,()=>{G.pts+=2})],['Pedir ajuda','Ela dá 280 moedas.',()=>true,()=>{G.gold+=280}]],
 ['Órbita, a navegadora','Ela pilotava o castelo antes de a Rainha trocar as chaves.',['Libertar','Custa 280 moedas. Todos os seus poderes sobem um nível até o fim da partida.',()=>G.gold>=280,save1(280,()=>G.pow.forEach(p=>{p.l=Math.min(NMAX,p.l+1)}))],['Pedir ajuda','Ela recarrega toda a sua mana.',()=>true,()=>{G.en=enMax()}]],
 ['Altar de ametista','A pedra pede vida em troca de poder.',['Oferecer 40 de vida','Escolha uma carta de atributo.',()=>G.hp>2,()=>{G.hp-=2;ofertar(pick(FS))}],['Ir embora','Nada acontece.',()=>true,()=>{}]],
 ['Dados na penumbra','Dois guardas apostam moedas roubadas do seu cofre.',['Apostar 100','Metade das vezes volta 300.',()=>G.gold>=100,()=>{G.gold-=100;const w=R(2);if(w)G.gold+=300;aviso(w?'Você ganhou a aposta!':'Você perdeu a aposta.')}],['Ir embora','Nada acontece.',()=>true,()=>{}]]];

/* campeões */
const ELITE={blindado:['Blindado','ignora os dois primeiros golpes','#9ae8ff'],veloz:['Veloz','não descansa depois de atacar','#ffd21f'],ardente:['Ardente','explode ao cair','#ff7a2e'],vampiro:['Vampiro','cura quando fere você','#ff2e5f']};
