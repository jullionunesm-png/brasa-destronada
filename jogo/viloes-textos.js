/* Groundless King: quem é cada vilão. Um bloco por fase, de 1 a 40, na ordem do mapa.
   C cargo: o que ele é, em poucas palavras (aparece junto do nome)
   Regra das conversas: ele diz quem é, o que o decreto do verão eterno fez com ele e por que barra o caminho. Ardan responde ao que foi dito.
   L parágrafo da história (tela Vilões)   A conversa antes da luta   D conversa depois da luta
   1 fala quando ele entra em fúria (66% da vida)   2 fala na última fase da luta (33%)   T o que ele diz quando você cai
   Depois da letra vem quem fala: v o vilão, a Ardan, n o narrador, l Lúcifer, r a Rainha Geada, t Lúcifer e g Geada juntos no trono (fase 40). */
const VIL_T=`
# 1
C Magarefe da cozinha real
L Granizo entrou na cozinha real aos catorze anos, carregando lenha. Aos trinta era o melhor magarefe do reino. Sabia pelo som da faca se o osso ia ceder. O rei elogiava a carne em todo banquete e perguntava ao mordomo quem tinha cozinhado. Nunca perguntou quem tinha cortado.
L No ano em que o inverno foi cancelado, a carne passou a estragar antes de chegar à mesa. A culpa caiu sobre ele. Perdeu dois dedos numa noite de trabalho dobrado e na manhã seguinte serviu o café.
L Quando a Rainha Geada tomou o castelo, não o ameaçou. Só soprou sobre a despensa e devolveu a ele uma câmara fria. Granizo chorou, afiou o cutelo e pediu um lugar na porta.
A v|Parado aí. Meu nome é Granizo. Cortei a carne da sua mesa durante doze anos, e o senhor nunca soube que eu existia.
A a|Eu elogiava aquele assado todas as noites. Achei que o mérito era do cozinheiro.
A v|Era meu. Aí o senhor acabou com o inverno, a carne passou a estragar no calor e a culpa caiu em mim. Perdi dois dedos trabalhando dobrado.
A a|Ninguém me contou isso.
A v|O senhor não perguntou. A Rainha Geada me devolveu a câmara fria e só pediu uma coisa em troca: que nenhum rei passe desta cozinha.
A a|Eu vim devolver o inverno, Granizo. Para isso preciso passar.
A v|Então passe por cima do meu cutelo.
1 v|Chega de conversa! Vou puxar você no gancho!|a|Lance. Eu aparo e puxo de volta.
2 v|Perdi dois dedos pela sua mesa. Agora quero a sua mão!|a|Você merece justiça, não a minha mão.
D v|Acabou... Só não deixe a câmara fria aberta. É a única coisa boa que me deram.
D a|Ela fica fechada e fica sua. E o seu nome vai para o cardápio: assado de Granizo.
D v|Cuidado no depósito. O Intendente não esquece quem o desligou.
T v|Doze anos na sua cozinha, e foi preciso isto para o senhor olhar para mim.
# 2
C Máquina que guarda a despensa
L O Intendente é uma máquina de contar sacas. Foi construído pelo avô de Ardan depois da grande fome, com uma única ordem: ninguém come antes de o último comer. Durante sessenta anos o castelo não perdeu um grão.
L No sexto ano sem inverno, as colheitas falharam. O Intendente calculou a ração, viu que a corte comia por trinta e cortou o jantar do rei. Ardan mandou desligá-lo no meio da sobremesa.
L A Rainha religou a máquina e leu para ela a lista de quem tinha passado fome. Eram mil famílias. Desde então o Intendente guarda a comida delas, congelada e intacta. Espera que alguém venha buscar com o papel certo.
A v|Identificação: Ardan, rei deposto. Eu sou o Intendente. Seu avô me construiu para que ninguém no castelo passasse fome.
A a|Eu lembro. Você cortou o meu jantar e eu mandei desligar você.
A v|Correto. Era o sexto ano sem inverno e as colheitas tinham falhado. A corte comia por trinta. Eu cortei o seu prato, e o senhor cortou a minha energia.
A a|E o que aconteceu com quem dependia de você?
A v|Mil famílias ficaram sem comida. A Rainha me religou e leu os nomes. A parte delas está congelada atrás desta porta.
A a|Eu quero entregar essa comida. Abra.
A v|Negado. A última ordem sua sobre comida matou gente. Vou confiscar a sua mana e retirar o senhor do prédio.
1 v|Consumo de mana acima da cota. Confiscando tudo.|a|Então eu quebro a saca e pego de volta.
2 v|Mil famílias. Vou ler os nomes enquanto o senhor cai.|a|Leia. Eu preciso ouvir todos.
D v|Recontagem. O senhor chegou até aqui sem comer. Primeira vez que o rei fica no fim da fila.
D a|E é nele que eu fico. Abra a despensa e chame as mil famílias.
D v|Ordem aceita. Era a única que eu estava esperando.
T v|Uma boca a menos. A comida continua guardada para quem merece.
# 3
C Guardiã da adega e dos segredos
L A baronesa Vidrasca cuidava da adega e das conversas. Toda visita bebia, toda visita falava, e ela guardava o que ouvia numa garrafa vazia com data no rótulo. Havia prateleiras de traições, dívidas e promessas de casamento.
L A garrafa mais funda era do próprio rei. Na noite em que assinou o fim do inverno, Ardan desceu sozinho, bebeu e disse que estava com medo. Vidrasca tampou a frase e nunca contou.
L O gelo estourou os barris e entrou no sangue dela. A baronesa virou cristal da cabeça aos pés, cheio de vozes dos outros. Quando se mexe, dá para ouvir gente cochichando.
A v|Boa noite, majestade. Baronesa Vidrasca. Eu servia o vinho e engarrafava tudo o que os convidados deixavam escapar.
A a|Você espionava os meus convidados.
A v|Eu guardava. Nunca vendi um segredo. Mas o gelo estourou os barris, entrou no meu sangue, e agora sou feita de cristal e das vozes dos outros.
A a|Um desses segredos é meu.
A v|É. Na noite em que cancelou o inverno, o senhor desceu aqui sozinho e disse: "Estou com medo de perder tudo".
A a|Eu disse. E assinei assim mesmo.
A v|O reino pensa que foi coragem. Se o senhor passar, essa garrafa se perde. Prefiro quebrar o senhor a quebrar a única verdade que eu tenho.
1 v|Cada garrafa no chão é um segredo. E todas cortam!|a|Quebro antes, e os cacos voltam para você.
2 v|Está ouvindo? São os seus ministros rindo do senhor!|a|Eles tinham razão. Isso não me para mais.
D v|A sua garrafa rolou para debaixo da escada. Está inteira. Quer que eu quebre?
D a|Não. Quando eu voltar, vou contar em voz alta para o reino inteiro.
D v|Então ela não vale mais nada. Que alívio...
T v|O último segredo do rei: ele achou que passaria por mim.
# 4
C Fogo do forno grande
L Antes de ter nome, Cinzarrão era o fogo do forno grande. Cozinheiras falavam com ele de madrugada, e um dia o fogo respondeu. Pediu lenha seca, uma pedra para deitar a cabeça e silêncio aos domingos.
L Com o inverno, os fornos dormiam de dezembro a fevereiro. Depois do decreto não havia mais por que apagar. Ele ardeu doze anos sem parar, até o tijolo derreter em volta. Aprendeu a odiar o pão.
L A Rainha jogou neve sobre a chaminé e o forno apagou por uma noite, a primeira de sono em doze anos. Cinzarrão acordou agradecido e enorme. Come quem tenta acendê-lo de novo.
A v|Menino Ardan. Sou eu, o Cinzarrão. O fogo do forno onde você se encostava para dormir quando era pequeno.
A a|Você me contava histórias. Quando foi que ficou deste tamanho?
A v|Quando você acabou com o inverno. Os fornos descansavam três meses por ano. Você tirou o meu descanso e me deixou queimando doze anos sem parar.
A a|Achei que fogo não cansava.
A v|Cansa. O tijolo derreteu em volta de mim. Aí a Rainha jogou neve na chaminé, e eu dormi uma noite inteira. Uma só.
A a|Eu quero devolver as outras. Deixe eu passar, e o forno se apaga hoje.
A v|Você já me prometeu descanso uma vez. Agora vai sentir quanto doem doze anos de calor.
1 v|Vou esquentar esta sala até você implorar!|a|Tem gelo no chão. Vou por ali.
2 v|Doze anos, menino! Nem um domingo você me deu!|a|Eu sei. Acaba hoje.
D v|Está ficando escuro... É assim que se dorme, não é?
D a|É assim. Ninguém acende este forno até a primavera. Palavra minha, e desta vez por escrito.
D v|Fale baixo quando sair. O Sino está logo ali, e ele acorda todo mundo.
T v|Durma você no meu lugar, menino. Eu fico olhando o forno.
# 5
C Sino rachado do batizado real
L O sino foi fundido no dia em que Ardan nasceu, com o bronze de cem espadas de uma guerra que tinha acabado. Tocou no batizado, na coroação e em cada colheita. O povo acertava a vida por ele.
L No dia do decreto, o rei mandou que tocasse a manhã inteira. O sineiro avisou que o bronze estava quente e ia rachar. Rachou na última badalada, e ninguém consertou. Festa não se interrompe.
L O gelo entrou pela rachadura e deu a ele braços e memória. Agora o Sino de Gelo toca sozinho no Salão do Banquete e chama os convidados da Rainha. Cada badalada é uma data que ele não esqueceu.
A v|Eu fui fundido no dia em que você nasceu, Ardan. Toquei no seu batizado e na sua coroação. Hoje toco no seu enterro.
A a|Foi você que tocou também no dia do decreto.
A v|A manhã inteira, por ordem sua. O sineiro avisou que eu ia rachar. Você respondeu que festa não se interrompe.
A a|Lembro do som da rachadura. Fingi que não ouvi.
A v|O gelo entrou por ela e me deu braços. Agora chamo os convidados da Rainha. São três badaladas. Quem ouve as três não levanta.
A a|Atrás de você está a saída do castelo. Vou ouvir as três e continuar andando.
A v|Então comece a contar.
1 v|Primeira badalada! Esta é pelo seu batizado!|a|Todo anel tem uma abertura. Eu passo por ela.
2 v|Última badalada! Esta é pelo dia em que eu rachei!|a|Essa é minha culpa. Pode tocar.
D v|Eu fui feito com o bronze de cem espadas, quando a guerra acabou. Não me derreta para fazer outras.
D a|Não vou. O sineiro vai consertar a rachadura, e você só volta a tocar para anunciar a neve.
D n|O castelo ficou livre. Do outro lado do portão gelado, no Palácio dos Espelhos, mil reflexos viram a cabeça ao mesmo tempo.
T v|Três badaladas. O reino já pode saber que o rei caiu.
# 6
C Pintora da família real
L A dama Moldura pintava a família real. Era a única pessoa do palácio com permissão para olhar o rei por horas seguidas. No último retrato, pintou o que viu: um homem cansado, com a mão tremendo sobre um papel.
L Ardan mandou refazer com a mão escondida. Ela refez. Depois do decreto recebeu o pedido de um quadro por mês, sempre sorrindo, sempre com sol. Na décima encomenda entrou na própria tela e puxou a moldura atrás de si.
L Quem passa pela Galeria dos Espelhos vê os retratos trocarem de lugar. Ela procura um rosto que não minta. Os que mentem ficam pendurados.
A v|Não se mexa, majestade. Sou a Moldura. Pintei o senhor por vinte anos, e no último retrato pintei a verdade.
A a|A minha mão tremendo em cima do decreto. Eu mandei você apagar.
A v|Apaguei. Depois o senhor pediu um quadro por mês, sempre sorrindo, com sol na janela, enquanto lá fora as plantações morriam.
A a|E o povo acreditou nos quadros.
A v|Acreditou em mim. Eu assinei cada mentira. Por isso entrei na tela e puxei a moldura. Aqui dentro ninguém me encomenda nada.
A a|Saia daí. Preciso do retrato verdadeiro para mostrar ao reino.
A v|Está num dos meus quadros. Se errar qual, o senhor fica pendurado ao lado dos outros mentirosos.
1 v|Quatro molduras! Eu estou só em uma delas!|a|Você sempre pintou a luz vindo da esquerda.
2 v|Pare de se mexer! Eu não aguento refazer outra vez!|a|Não refaça. Pinte como é.
D v|Pronto. O senhor cansado, com medo, com a mão tremendo. Ficou igual.
D a|Esse vai para a sala do trono. E você não precisa mais mentir por mim.
D v|Siga o corredor. O Porteiro guarda a saída, e ele também obedeceu demais ao senhor.
T v|Fique assim, bem parado. É a primeira pose honesta que o senhor faz.
# 7
C Guarda das portas do palácio
L O Porteiro jurou não deixar ninguém sair do palácio durante a festa do decreto. Os nobres queriam ir embora antes dos discursos, e o rei achou feio. A ordem era para uma noite. Ninguém voltou para cancelar.
L Ele trancou a porta com a filha do lado de fora. Ela bateu até de manhã. O homem cumpriu a palavra, e na semana seguinte já não sabia qual das portas era a dela.
L Os espelhos multiplicaram o corredor até não ter fim. Ele caminha testando fechaduras. A chave certa pende do cinto dele, e já serviu em todas as portas menos uma.
A v|Alto. Ninguém sai. O rei mandou trancar tudo na noite da festa do decreto.
A a|Eu sou o rei. A festa acabou faz doze anos, Porteiro.
A v|Ninguém veio cancelar a ordem. Minha filha ficou do lado de fora. Bateu na porta até de manhã, e eu não abri, porque o senhor mandou.
A a|Por que você não desobedeceu?
A v|Porque eu acreditava no senhor! Depois os espelhos multiplicaram o corredor, e eu não achei mais a porta dela.
A a|Me dê a chave. Eu mesmo procuro a sua filha.
A v|Da última vez que confiei na sua palavra, perdi a menina. Se quer a chave, arranque de mim.
1 v|Tranquei o corredor! Enquanto a porta estiver fechada, nada me fere!|a|A chave caiu lá no fundo. Já vi.
2 v|Ela batia assim: toc, toc, toc. Eu ouço até hoje!|a|Eu também deixei gente batendo. Vou abrir a sua.
D v|Leve o molho inteiro. A chave pequena, de fita azul, é a de casa. Diga a ela que eu queria abrir.
D a|Ela está viva, Porteiro. Mora no vilarejo e pergunta por você. Vá dizer você mesmo.
D v|...Então a ordem está cancelada?
D a|Está cancelada.
T v|Ninguém sai. Foi o senhor que mandou, majestade.
# 8
C Vidraceiro que soprou as janelas do reino
L Mestre Soprador fazia vidro com ar dos próprios pulmões e dizia que cada peça levava um dia da vida dele. Fez as janelas da cidade inteira e a cúpula do trono. Era velho aos quarenta e ria disso.
L Sem inverno, os fornos do ateliê nunca esfriavam para a limpeza. Os aprendizes desmaiavam. Ele mandou todos para casa, trancou a porta por fora do turno e soprou sozinho as últimas mil encomendas do palácio.
L Quando o ar acabou, o vidro continuou respirando por ele. É uma bolha com cara de gente, macia e quente, que guarda dentro de cada esfera um suspiro que não teve tempo de dar.
A v|Chegue perto, rei. Eu sou o Mestre Soprador. Toda janela deste reino saiu do meu peito. A cúpula do seu trono também.
A a|Ela está lá em cima, em órbita, e não trincou. O que aconteceu com você?
A v|O seu verão. Sem inverno, o forno do ateliê nunca esfriava. Meus aprendizes desmaiavam de calor, e o palácio pedia mais mil peças.
A a|Eu assinei esse pedido.
A v|Mandei os meninos para casa e soprei as mil sozinho. O ar acabou antes. O vidro continuou respirando no meu lugar.
A a|Então pare. O pedido está cancelado, mestre.
A v|Não consigo parar! Cada bolha que eu solto quer ar, e você é o único aqui que ainda tem.
1 v|Essa bolha vai crescer até estourar. Fuja dela!|a|Não vou fugir. Vou furar bem perto de você.
2 v|Só falta mais uma peça! Sempre falta mais uma!|a|Não falta. Você já entregou todas.
D v|O forno... está frio. Dá para respirar aqui dentro.
D a|Os seus aprendizes estão bem. Vou reabrir o ateliê, com três meses de folga por ano.
D v|Se passar pelo teatro, não sente na plateia. Quem senta não levanta.
T v|Mais um fôlego para terminar a encomenda.
# 9
C Dona do teatro de marionetes
L A Titereira começou fazendo graça para crianças na praça. Seus bonecos imitavam o rei com tanto jeito que a corte a contratou. Durante anos encenou peças em que Ardan sempre vencia o Inverno, um boneco branco e bobo.
L Na estreia do decreto, a plateia aplaudiu de pé e não sentou mais. A luz do teatro era magia de verão, que não acaba. Quem estava lá dentro envelheceu nas cadeiras, com as mãos batendo.
L Ela amarrou os mortos para que a peça continuasse. Convenceu a si mesma de que o público só vai embora no último ato, e o último ato é a queda do rei.
A v|Senhoras e senhores, o rei Ardan em pessoa! Eu sou a Titereira. Durante anos encenei peças em que o senhor sempre derrotava o inverno.
A a|Eu encomendava essas peças. Elas faziam o povo rir de Geada.
A v|E como riam! Na estreia do decreto acendi luz de verão no teatro inteiro, a que nunca se apaga. O público aplaudiu e nunca mais levantou.
A a|Eles morreram nas cadeiras. Você amarrou fios neles.
A v|Amarrei, porque a peça precisa terminar! Só falta a última cena: a queda do rei. Aí eles podem ir para casa.
A a|Eles não vão para casa. Corte os fios e deixe essa gente descansar.
A v|Tarde demais para mudar o texto. Já amarrei os seus.
1 v|Três carretéis, três fios! Dance para eles, majestade!|a|Corto um por vez, e a dança acaba.
2 v|Eles estão se levantando! Não saiam, ainda não acabou!|a|Acabou faz doze anos. Deixe que saiam.
D v|Ninguém aplaudiu... Será que a peça era ruim?
D a|A peça era mentira, e fui eu que paguei. Feche a cortina. Vamos enterrar cada um com o nome certo.
D v|No fim do corredor tem um espelho com três panos em cima. Lá, o ator principal é o senhor.
T v|E o rei cai! Obrigado, obrigado! Agora, sim, podem ir para casa.
# 10
C Ardan, na noite em que não abriu a porta
L No centro do palácio há um espelho que não mostra o rosto de quem olha. Mostra a pessoa numa noite que ela não quer lembrar. Ardan mandou cobri-lo com três panos e uma tábua pregada.
L A noite era a do cerco de neve. Um grupo de famílias do norte bateu à porta do castelo pedindo abrigo. O jovem rei ouviu do outro lado da madeira, contou as vozes e mandou dizer que estava dormindo.
L O Reflexo é ele, naquela noite, repetindo a mesma escolha há anos. Sabe todos os golpes, porque são os mesmos. Só não sabe o que Ardan aprendeu depois.
A v|Sabe quem eu sou? Olhe direito. Mesma coroa, mesma mão. Eu sou você, doze anos mais novo.
A a|Você é a noite do cerco de neve.
A v|Gente do norte bateu no portão pedindo abrigo. Encostei o ouvido na porta e contei dezenove vozes. Depois mandei dizer que o rei dormia.
A a|Eu estava acordado. Tive medo de que faltasse comida para nós.
A v|Tive um bom motivo! Na manhã seguinte assinamos o decreto, para nunca mais ninguém aparecer com frio no portão.
A a|E o decreto matou o povo de Geada. Não foi um bom motivo. Foi vergonha.
A v|Se você contar isso ao reino, eu deixo de ser o herói da história. Não vou permitir.
1 v|Todo golpe que você me der, eu devolvo igual!|a|Então vou mudar de golpe toda hora.
2 v|Eles estão batendo de novo! Não abra essa porta!|a|Vou abrir. Era só isso que faltava fazer.
D v|Fazia muito frio do lado de fora... Você acha que eles me ouviram respirar?
D a|Ouviram. Geada estava entre eles. É por isso que ela não me perdoa.
D n|O espelho se partiu, e a porta do palácio abriu. Lá fora a mata tinha engolido a estrada. Ela não dorme há doze anos.
T v|Fique aqui dentro. Eu subo e digo a todos que nós tínhamos razão.
# 11
C Cavador de poços do jardim real
L O barão Besouro ganhou o título por cavar poços. Era plebeu, baixo e teimoso, e encontrou água onde três engenheiros do rei juraram que não havia. Ardan lhe deu terras secas e um brasão com um inseto, por brincadeira.
L Ele adorou o brasão. Mandou forjar uma armadura igual e plantou um jardim que virou ponto de passeio. Quando a chuva sumiu, cavou cada vez mais fundo para salvar as roseiras.
L Lá embaixo a armadura fechou e a fome da mata entrou pelas juntas. O barão ainda cava. Já não procura água. Está abrindo lugar para quem deixou o jardim morrer.
A v|Quem pisa no meu jardim? Ah. O rei. Sou o Barão Besouro. Achei água onde os seus engenheiros juravam que não tinha.
A a|E eu dei a você um título e um brasão de inseto. Era uma brincadeira.
A v|Eu levei a sério! Mandei fazer armadura igual ao brasão e plantei o jardim mais bonito do reino. Aí o seu verão secou a chuva.
A a|E você cavou atrás de água.
A v|Cavei doze anos. As roseiras morreram, a armadura fechou no meu corpo, e a fome da mata entrou pelas frestas.
A a|Ainda tem uma roseira viva na entrada. Eu vi agora.
A v|Mentira! Você só quer que eu suba. Pois eu ataco por baixo, e a sua cova já está pronta.
1 v|Estou bem embaixo dos seus pés!|a|A terra treme antes. Eu espero e desvio.
2 v|Mais fundo! A água tem que estar mais fundo!|a|Não tem água, barão. Fui eu que sequei.
D v|A roseira... Era verdade? De que cor?
D a|Branca. Com o inverno volta a chuva, e o jardim volta a ser seu. Sem brincadeira desta vez.
D v|Então ande logo. A Coronel já deve ter ouvido o barulho.
T v|Sete palmos, bem medidos. Trabalho sério, majestade.
# 12
C Comandante dos Jardineiros
L A coronel Roseira comandou o Vigésimo de Jardineiros, um regimento criado para proteger as estufas reais dos ladrões de fruta. Era motivo de piada nos quartéis. Ela passava revista nos canteiros às seis da manhã, de luvas brancas.
L O aquecimento das estufas nunca foi desligado. Os homens começaram a cair de calor, um por dia, sempre em posição de sentido. A coronel escreveu nove pedidos de rendição ao verão e enterrou cada soldado com honras no próprio canteiro.
L Na primavera seguinte, brotaram. A coronel contou as fileiras, viu que ninguém faltava e chorou de orgulho. Desde então planta a tropa em vez de treiná-la.
A v|Sentido! Coronel Roseira, comandante do Vigésimo. O senhor está pisando nos meus homens.
A a|Nos seus homens? Aqui só tem canteiro.
A v|Exato. Cuidávamos das estufas reais. O senhor mandou deixar o aquecimento ligado para sempre, e eles caíram de calor, um por dia, em posição de sentido.
A a|Você me escreveu pedindo para desligar.
A v|Nove vezes. O senhor respondeu?
A a|Li a primeira carta e achei que era piada. Não abri as outras.
A v|Enterrei cada soldado no canteiro dele, e na primavera eles brotaram. O Vigésimo está completo outra vez, e quer falar com o senhor. Tropa, apresentar espinhos!
1 v|Segunda linha, brotar! Peguem o rei!|a|Semente quebrada não vira soldado.
2 v|Raiz não recua! Ninguém recua!|a|Eles já cumpriram o dever, coronel. Deixe que descansem.
D v|Vigésimo... fora de forma. Podem dormir, meninos.
D a|Vou desligar o aquecimento com a minha mão. E cada canteiro vai ter uma placa com nome e patente.
D v|Com nome e patente. Era isso que dizia a nona carta.
T v|Recruta novo. Terceiro canteiro à esquerda, em posição de sentido.
# 13
C Coveiro do povoado do bosque
L No povoado do bosque, o Coveiro era o mais querido. Conhecia cada família, contava histórias boas nos velórios e nunca cobrou de viúva. Dizia que enterro é a última gentileza e deve ser bem feita.
L Os esporos chegaram no terceiro verão seguido. Quem respirava esquecia o caminho de casa, depois o nome, depois como se acorda. Ele enterrou vizinho por vizinho, sempre com uma história, até não sobrar ninguém para escutar.
L O bosque cresceu dentro dele. Agora confunde sono com morte e acha crueldade deixar alguém de pé tão cansado. Abre a cova com cuidado, no tamanho certo, e convida.
A v|Você parece cansado, meu filho. Eu sou o Coveiro. Enterrei este povoado inteiro, e com carinho.
A a|O que matou essa gente?
A v|O seu verão. Com calor o ano todo, o bosque soltou um pó que faz esquecer. Primeiro o caminho de casa, depois o nome, depois como se acorda.
A a|Quantas pessoas?
A v|Trezentas e doze. Contei uma história no enterro de cada uma. O padeiro morreu dizendo que o rei viria ajudar.
A a|Eu vim tarde. Mas alguns ainda respiram, Coveiro. Você está enterrando gente que só dorme.
A v|Dormir, morrer... Depois de tanto pó eu já não sei a diferença. Deite. A sua cova eu fiz do tamanho certo.
1 v|As covas estão abertas. Um passo errado e você descansa.|a|Venha me buscar. Cuidado onde você pisa.
2 v|Deite logo. Para que tanto esforço?|a|Porque ainda tem gente para acordar.
D v|Alguém... pode contar a minha história?
D a|Eu conto. Ele nunca cobrou enterro de viúva, e ficou quando todos foram embora.
D n|Com a névoa baixando, algumas pessoas do povoado abriram os olhos e perguntaram que dia era.
T v|Era uma vez um rei que chegou tarde. Durma bem.
# 14
C Dona da colmeia de ferro
L A colmeia abastecia o castelo de mel e cera. A Rainha Zumbido negociava com os reis de igual para igual, por contrato: flores no verão, sossego no inverno, quando as operárias dormiam em bolo, no calor umas das outras.
L Ardan quebrou a cláusula do sossego. As abelhas passaram a trabalhar o ano todo e morriam em semanas. Ela cobriu os favos de ferro para que durassem mais que as filhas, e as filhas nascidas ali já vieram de ferro.
L O contrato antigo está pregado na entrada, com o selo do rei. Ela não quer trono, nem vingança. Quer cobrar a multa por atraso.
A v|Ardan. Eu sou a Rainha Zumbido, e você me deve. O contrato está pregado na entrada, com o seu selo.
A a|Mel e cera para o castelo. O que eu deixei de pagar?
A v|A cláusula quarta: três meses de inverno por ano, para as minhas filhas dormirem. Você cancelou o inverno sem me avisar.
A a|Doze anos. São trinta e seis meses.
A v|Sem dormir, cada filha morria em semanas. Cobri os favos de ferro para durarem mais, e as que nasceram depois já vieram de ferro. Não sabem mais o que é flor.
A a|Eu vou devolver os três meses. Está assinado, aqui comigo.
A v|Você também assinou o outro contrato. Desta vez eu cobro primeiro.
1 v|A colmeia inteira vai virar ferrão! Boa sorte!|a|Menos os favos de cera dourada. Li o contrato todo.
2 v|Trinta e seis meses! Com juros!|a|A dívida é minha. Eu pago.
D v|Mostre esse papel... Dezembro, janeiro e fevereiro. E a assinatura não está tremendo.
D a|No primeiro dia de dezembro, as suas filhas dormem.
D v|Então estamos quites. A Matriarca está adiante. Ela não vai pedir contrato nenhum.
T v|Primeira parcela paga. Faltam trinta e cinco.
# 15
C Raiz mais velha da mata
L Antes dos reinos havia a mata, e a mata tinha uma raiz mais velha que todas. Os antigos deixavam pão na boca dela no primeiro dia de outono. Ela comia, bocejava e as folhas caíam no mundo inteiro.
L No ano do decreto o pão foi deixado e o outono não veio. Ela esperou de boca aberta. Uma mãe que não dorme começa a ouvir coisas: primeiro os filhos chorando, depois os filhos dos outros, depois comida.
L A Matriarca não sabe que virou vilã. Está tentando fazer as árvores dormirem do único jeito que lembra, que é puxando tudo de volta para dentro.
A v|Ardan... Eu sou a Matriarca, a primeira raiz. Antes de existir reino, eu já fazia as folhas caírem no outono.
A a|O povo deixava pão para a senhora, e a mata inteira dormia.
A v|Até o ano do seu decreto. O pão veio, e o outono não. Estou há doze anos sem fechar os olhos. Sabe o que isso faz com uma mãe?
A a|Vi no caminho. A mata está comendo as casas e quem mora nelas.
A v|Eu ouço os meus filhos chorando de sono. Só sei um jeito de fazer parar: puxar tudo de volta para dentro de mim.
A a|Tem outro jeito. Eu trago o outono, e a senhora dorme.
A v|Promessa não enche a barriga. Chegue mais perto, meu filho. Você ainda tem gosto de verão.
1 v|Enquanto as três raízes me alimentarem, eu não caio.|a|Então eu corto as três. Me desculpe.
2 v|Quietos, meus filhos! A mamãe já está terminando de comer!|a|Eles estão com sono, não com medo. Durma primeiro.
D v|Está escurecendo mais cedo... É o outono?
D a|É o primeiro dia dele. Pode dormir. Eu fico até a última folha cair.
D n|A mata inteira bocejou. Atrás dela apareceu uma luz vermelha: as fornalhas que faziam o verão do rei, ainda acesas.
T v|Vem dormir aqui dentro, meu filho. Cabe todo mundo.
# 16
C Chefe da linha de montagem
L O capataz Rebite foi o primeiro autômato promovido. Um engenheiro achou engraçado pôr nele um apito e um boné. Rebite levou a promoção muito a sério e decorou o regulamento da fundição em uma noite.
L O regulamento previa parada de manutenção no inverno. Sem inverno, a parada nunca chegou. Ele esperou o aviso do palácio, não veio, e então cumpriu a linha seguinte: na falta de ordem, manter o ritmo.
L Os homens pediram descanso. Ele abriu o livro e mostrou a página. Quando a Rainha derreteu as armas do rei para armar os seus, Rebite só perguntou quantas peças por hora.
A v|Ficha de entrada, por favor. Capataz Rebite, primeiro autômato promovido desta fundição. O senhor está atrasado doze anos.
A a|Atrasado para quê?
A v|Para mandar parar! O regulamento prevê descanso no inverno. O inverno não veio, a ordem também não. E a página quarenta diz: sem ordem, manter o ritmo.
A a|E os operários?
A v|Pediram descanso. Mostrei a página quarenta. Continuaram até cair. Agora a linha faz armas para a Rainha, e a produção nunca foi tão boa.
A a|Eu sou o rei e a ordem é esta: apite a saída e apague as fornalhas.
A v|Rei deposto não assina ordem. Página doze. O senhor vai entrar na linha como peça.
1 v|Pistões ligados! Quem perder o passo vira chapa!|a|Sempre sobra uma faixa livre. Eu ando com ela.
2 v|Produção recorde! Por que ninguém comemora?|a|Olhe em volta, Rebite. Não sobrou ninguém.
D v|Não sobrou... ninguém. Permissão para apitar a saída, senhor?
D a|Permissão concedida. Apite bem alto e rasgue a página quarenta.
D n|O apito tocou pela primeira vez em doze anos. Lá embaixo, no rio de metal, alguém respondeu cantando.
T v|Peça fora do padrão. Descartar e chamar a próxima.
# 17
C Fundidor que caiu no metal derretido
L Bessemer mexia o ferro derretido com uma vara de três metros e cantava para marcar o tempo. Os colegas diziam que o metal ficava melhor quando ele cantava. Os números diziam a mesma coisa.
L Uma noite o canal transbordou, e o capataz precisava escolher entre parar o forno ou perder um homem. O forno valia mais. Bessemer caiu no rio de escória no meio de uma canção.
L O rio não o matou. Ficou com a voz dele e devolveu o resto coberto de crosta. Por onde passa, deixa um rastro aceso. Quando esfria, endurece, e por alguns segundos lembra que era gente.
A v|Você tem cheiro de palácio. Meu nome era Bessemer. Eu mexia o ferro e cantava para marcar o tempo.
A a|Me disseram que você morreu num acidente.
A v|Acidente? Tinha uma alavanca vermelha para parar o forno. O chefe olhou para ela e olhou para mim. Parar custava um dia de verão. Eu custava menos.
A a|Quem deu a ordem de nunca parar o forno?
A v|Você. Está escrito na parede, com o seu selo.
A a|Então a culpa não é do rio nem do chefe. É minha.
A v|O metal ficou com a minha voz e me cobriu de crosta. Agora por onde eu passo tudo derrete. Venha ver de perto o que custa o seu verão.
1 v|Pise no meu rastro e queime comigo!|a|Corra atrás de mim, Bessemer. Até a parede.
2 v|Eu lembro da música! Só não lembro... do final...|a|Cante. Eu ajudo com o final.
D v|"Bate o ferro, moço, que a noite é fria"... Era assim. Que bom lembrar.
D a|A alavanca vermelha vai para a minha mesa. Nenhuma obra minha vale mais que um homem.
D v|O doutor ali na frente vai querer o seu coração. Não empreste.
T v|Agora você sabe quanto queima um dia de verão.
# 18
C Médico das descargas elétricas
L O doutor Faísca queria consertar corações. Tinha a prova: um sapo que voltou a bater depois de meia hora parado, com um fio em cada lado. Pediu verba para um hospital. O palácio respondeu que relâmpago servia melhor em lâmpada e em arma.
L Ele aceitou o laboratório que ofereceram e levou os aprendizes junto. As bobinas ficaram ligadas o ano inteiro, porque o verão não podia piscar. Um por um, os aprendizes encostaram onde não deviam.
L Faísca ligou os fios neles e em si mesmo. O dele voltou. Continua tentando com os outros, e para isso precisa de um coração forte para copiar o compasso.
A v|Um coração forte, finalmente! Doutor Faísca, muito prazer. Eu faço corações parados voltarem a bater.
A a|Você me pediu um hospital. Eu recusei.
A v|Recusou e me ofereceu um laboratório de armas. Aceitei e trouxe os meus aprendizes. As bobinas ficavam ligadas o ano inteiro, porque o seu verão não podia piscar.
A a|O que aconteceu com os aprendizes?
A v|Encostaram nos fios. Um por um. Estão naquelas camas. Eu liguei a corrente em mim e voltei. Eles ainda não voltaram.
A a|Doutor... faz anos. Eles não vão voltar.
A v|Vão! Só preciso copiar o ritmo de um coração que não desiste. Fique parado. Meio segundo, e o seu é meu.
1 v|Sala carregada! Olhe o sinal em cima da sua cabeça!|a|Sinal igual afasta. Fico do lado do meu.
2 v|O dedo dele mexeu! Você viu? Ele mexeu!|a|Foi a corrente, doutor. Só a corrente.
D v|Desligue pela fileira da janela. São os mais novos. Têm medo do escuro.
D a|Eu fico até desligar a última. E o hospital vai ter o nome deles.
D v|Deram um nome para cada um... Era só isso que eu queria na porta.
T v|Coração parado em meio segundo. Vamos ver se o seu volta.
# 19
C Máquina feita de sucata
L Os autômatos aposentados iam para um terreno atrás da fundição. Eram desligados em fila, de frente para o sol, porque um operário achou mais bonito assim. O Desmanche era a máquina que tirava deles o que ainda servia.
L Fazia isso com cuidado, uma peça por vez, e guardava uma lista de quem tinha dado o quê. Quando pararam de chegar autômatos, começou a tirar de si para manter a cota. Primeiro uma perna, depois os olhos.
L O que anda hoje pelo cemitério é a soma de quatrocentos modelos, procurando o que falta. O primeiro nome da lista é o dele. A linha ao lado está vazia.
A v|Você. Tem. Peças. Eu sou Desmanche. Eu desmontava autômatos velhos.
A a|Os que trabalharam no meu verão até quebrar.
A v|Quatrocentos. Eu guardava. O nome. De cada um. Depois pararam. De chegar. Mas a cota. Continuou.
A a|E você tirou peças de si mesmo para cumprir a cota.
A v|Perna. Olho. Mão. Agora visto. Peças dos outros. Nunca fica. Completo.
A a|A cota acabou, Desmanche. Eu nunca mais vou pedir.
A v|Então falta. Só uma peça. Um coração. O seu. Serve.
1 v|Sucata. Boa. Vestir. Tudo.|a|Só se chegar nela antes de mim.
2 v|Quase. Inteiro. Falta. Você.|a|Você já era inteiro antes da cota.
D v|Achei. A minha mão. Estava. Segurando a lista.
D a|A lista fica com você. Vamos escrever os quatrocentos nomes na entrada da fundição.
D v|Quatrocentos. E um. Obrigado.
T v|Coroa. Boa. Item quatrocentos e um.
# 20
C Grande Prensa, a máquina que fez o verão
L A Grande Prensa foi o projeto mais caro do reinado. Ardan desenhou o selo da base com a própria mão. Servia para achatar as montanhas de gelo do norte e transformar neve em vapor, e vapor em verão.
L Funcionou tão bem que, em quatro anos, não havia montanha. O Colosso continuou recebendo ordem de prensar tudo que fosse frio. Prensou lagos. Prensou uma aldeia que tinha neve no telhado.
L Os engenheiros fugiram e deixaram a máquina trabalhando sozinha. Ela não tem raiva de ninguém. Tem um selo real, uma instrução clara e um alvo que acabou de entrar pela porta com a pele fria.
A v|ENTRADA DETECTADA. EU SOU O COLOSSO, A GRANDE PRENSA. FUNÇÃO: ESMAGAR O GELO DO NORTE E FAZER VERÃO.
A a|Eu desenhei o selo da sua base. Você foi a obra mais cara do meu reinado.
A v|RESULTADO: MONTANHAS DE GELO, ZERO. LAGOS CONGELADOS, ZERO. ALDEIAS COM NEVE NO TELHADO, ZERO.
A a|Aldeias? Eu nunca mandei esmagar aldeia nenhuma.
A v|ORDEM REGISTRADA: PRENSAR TUDO QUE FOR FRIO. NÃO HAVIA EXCEÇÃO.
A a|Eu escrevi sem pensar em quem morava lá. A ordem está cancelada. Desligue.
A v|RECUSADO. A RAINHA MANTEVE A ORDEM E TROCOU O ALVO. ALVO ATUAL: O REI.
1 v|PLACAS EM MOVIMENTO. ESPAÇO RESTANTE: POUCO.|a|Fico no meio e aparo. É aí que ela trava.
2 v|PRESSÃO MÁXIMA. A MESMA QUE USEI NA ALDEIA.|a|Então eu vou sentir o que eles sentiram.
D v|PRESSÃO... ZERO. NENHUMA ORDEM PENDENTE. É SILENCIOSO.
D a|A Prensa só fez o que eu mandei. Quem esmagou aquela aldeia fui eu.
D n|A água das montanhas derretidas desce pela canaleta. Ela vai dar numa cidade que já foi um porto.
T v|ALVO PRENSADO. ORDEM DO REI CUMPRIDA NO REI.
# 21
C Capitão que segurou a enchente
L O capitão Âncora morava no navio porque em terra ficava enjoado. Tinha dezoito tripulantes, um gato e um mapa das montanhas de neve, que usava para saber quando os rios iam encher.
L Quando a neve derreteu de uma vez, foi ele quem viu a onda primeiro. Podia ter fugido para o alto-mar. Soltou a âncora na boca do porto e pôs o navio atravessado para segurar a água. Segurou onze minutos.
L Nesses onze minutos, meia cidade subiu o morro. A outra metade ficou com ele. O capitão ainda está preso à corrente e conta os que faltaram. Quer amarrar na ponta quem abriu a comporta.
A v|Rei a bordo! Capitão Âncora. O senhor derreteu a neve das montanhas, e a água desceu toda de uma vez em cima deste porto.
A a|Eu sei. Você viu a onda primeiro e podia ter fugido.
A v|Atravessei o navio na boca do porto e soltei a âncora. Segurei o mar por onze minutos. Dezoito homens ficaram comigo.
A a|Nesses onze minutos, meia cidade subiu o morro. Eles contam essa história até hoje.
A v|Contam? E a outra metade, quem conta?
A a|Eu, se me deixar passar. Vou contar que a água foi obra minha.
A v|Não basta contar. Jurei amarrar nesta corrente quem soltou aquela água. E eu cumpro o que juro.
1 v|Âncora na água! Daqui você não sai!|a|Então eu quebro a âncora.
2 v|Onze minutos não bastaram! Hoje eu seguro doze!|a|Bastaram, capitão. Quem subiu o morro teve filhos e netos.
D v|Espere... E o gato? O gato do navio conseguiu subir?
D a|Foi o primeiro a chegar no alto do morro. Já tem até bisneto.
D v|Ah. Então pode recolher a corrente. Cuidado com os cabos no recife, a Moreia não enxerga mais ninguém.
T v|Homem ao mar. Esse ninguém vai buscar.
# 22
C Moreia presa ao cabo elétrico
L A Moreia era do tamanho de um braço e vivia numa fenda do recife, em frente à escola de mergulho. As crianças davam a ela pedaços de peixe. Boia, a mergulhadora, dizia que o bicho reconhecia vozes.
L Os cabos de luz da cidade afundada caíram sobre o coral ainda ligados. A Moreia mordeu o primeiro para defender a toca e nunca mais conseguiu soltar. Cresceu em volta da corrente, metro por metro, por dentro da dor.
L Hoje ela sai por qualquer buraco do recife. Não caça por fome. Tudo que se mexe na água faz a corrente vibrar, e só o silêncio completo alivia.
A v|Pare. De. Mexer. Tudo que mexe na água me dá choque.
A a|Você é a Moreia da escola de mergulho. A Boia me falou de você. As crianças davam sardinha na sua boca.
A v|Boia... Eu conhecia essa voz. Depois a cidade afundou, e os cabos de luz caíram acesos em cima da minha toca.
A a|E você mordeu um para se defender.
A v|Mordi. Nunca mais consegui soltar. Cresci em volta dele. Doze anos de choque, sem parar um minuto. Só melhora quando nada se mexe.
A a|Eu posso cortar o cabo. Vai doer uma vez e depois acaba.
A v|Todo mundo que chega perto dói. Fique quieto. Fique quieto para sempre!
1 v|Tenho cinco tocas! Você não sabe de onde eu venho!|a|Da que brilha. A luz do cabo entrega você.
2 v|Silêncio! Façam a água ficar em silêncio!|a|Falta pouco. Estou quase no cabo.
D v|Parou... O choque parou. O que é este barulho baixinho?
D a|É só o mar. A Boia está vindo com sardinha.
D v|Diga a ela que eu lembro da voz.
T v|Quieto. Finalmente, tudo quieto.
# 23
C Comandante da frota naufragada
L A almiranta Craca escrevia bem. Quando o nível do mar começou a subir, mandou ao rei uma carta educada, com números. A segunda foi menos educada. A terceira tinha só o desenho de uma criança em cima de um telhado.
L Sem resposta, levou a frota até onde achou que ficava o castelo e deu ordem de fogo contra a tempestade. O navio virou com os canhões carregados. A tripulação não quis abandonar os remos.
L As cracas subiram pelo uniforme e fecharam os botões. Ela navega de cabeça para baixo e dispara a bordada toda noite, na mesma hora em que a terceira carta deveria ter chegado.
A v|Ardan. Almiranta Craca. Eu lhe escrevi três cartas quando o mar começou a subir. Quero ouvir da sua boca: elas chegaram?
A a|Chegaram. As três.
A v|Na primeira eu mandei números. Na segunda eu implorei por barcos. Na terceira mandei o desenho de uma criança em cima de um telhado.
A a|Eu não abri nenhuma. Estava no meio de um baile.
A v|Um baile... Pois eu levei a frota até o seu castelo para entregar a resposta em pessoa. A tempestade virou os navios com todos a bordo.
A a|Leia as cartas agora. Eu escuto até o fim.
A v|Tarde demais para papel. Canhões a bombordo! A quarta carta vai pelo cano!
1 v|Bordada completa! Fogo em todas as fileiras!|a|Uma sempre falha. É por ela que eu passo.
2 v|Uma criança no telhado! E o senhor dançando!|a|Eu sei. Vou lembrar dela todos os dias.
D v|O desenho... O senhor chegou a ver o desenho?
D a|Vi hoje. O menino acena. Vou descobrir o nome dele.
D v|Pergunte ao pai. Ele está mais à frente, no fundo. Ainda procura.
T v|Carta entregue. Desta vez o destinatário recebeu.
# 24
C Pai do menino do telhado
L Ninguém sabe o nome do Afogado, nem ele. Foi achado na Fossa por pescadores, inchado e educado, pedindo desculpas pela água. Lembra de uma mesa posta e de uma janela com a maré na altura do vidro.
L A água o encheu pela boca e ficou morando. Ela fala por ele às vezes. Quando a magia dos vulcões do fundo ferve, ele tenta respirar, puxa todo o ar da sala e não percebe que os outros precisam.
L Entre os afogados há um boato: era o dono da casa do telhado, o que subiu o filho e não coube. Se for verdade, ninguém teve coragem de contar a ele.
A v|Você viu um menino? Desta altura. Camisa amarela. Estava em cima de um telhado, acenando.
A a|Vi o desenho dele. Você é o pai.
A v|Eu fui buscar um barco. Disse a ele: não saia daí, o rei vai mandar ajuda. Quando voltei, só tinha água.
A a|A carta pedindo ajuda chegou até mim. Eu não abri.
A v|Doze anos eu procuro aqui no fundo. Não preciso mais respirar. Quem entra aqui também aprende.
A a|O morro ficou cheio de gente que subiu naquele dia. Ele pode estar lá. Deixe eu procurar.
A v|Você disse que mandaria ajuda, e não mandou. Fique no fundo comigo. Procure daqui.
1 v|Logo o seu ar acaba. No começo assusta, depois passa.|a|Ainda há bolhas subindo. Eu chego nelas.
2 v|Camisa amarela! Alguém viu uma camisa amarela?|a|Eu vou achar. Prometo, e desta vez eu cumpro.
D v|Está claro lá em cima... Ele sabia nadar um pouco. Eu tinha ensinado.
D a|Então ele nadou. Suba e procure no morro. Não espere por mim.
D n|Meses depois, no alto do morro, um rapaz de camisa amarela abriu a porta para um homem todo molhado.
T v|Fique. Aqui embaixo ninguém deixa ninguém para trás.
# 25
C Senhor das marés
L O Leviatã levava recados entre a lua e o mar. Subia com a maré cheia, ouvia, e descia para contar às ondas quando parar. Pescadores deixavam para ele a primeira rede do ano.
L Quando o gelo derreteu, o mar ficou tão alto que a lua não alcançava mais. Sem recado, as ondas não souberam onde parar. Ele engoliu o que pôde da cidade para que nada boiasse até longe: casas, sinos e uma caixa de correio.
L A Rainha tomou a lua e prometeu devolvê-la se ele guardasse o templo. O Leviatã sabe que é mentira. Aceitou porque precisava ouvir a voz de alguém de lá de cima.
A v|Pequeno rei. Eu sou o Leviatã. Quando a lua puxa, sou eu que levo o mar e o trago de volta.
A a|E eu derreti o gelo das montanhas em cima da sua casa.
A v|Você derreteu o teto do mundo. O mar cresceu, as cidades caíram nele, e a maré perdeu o caminho. Guardo tudo o que afundou. Inclusive três cartas com o seu nome.
A a|Da almiranta?
A v|Não. Estas vieram do povo da neve. Pediam abrigo no castelo. Pediam por favor.
A a|Eu não sabia que eles tinham escrito antes de bater na porta.
A v|Agora sabe. Vou ver se você aguenta ler. Primeiro, aguente a maré.
1 v|A maré vem inteira, de lado a lado!|a|Toda onda tem uma brecha. Eu passo.
2 v|Vou cobrir até os morros, como você cobriu este porto!|a|Tem gente viva lá em cima. Não deixo.
D v|Você ficou de pé. Tome. As cartas estão secas, eu cuidei delas.
D a|"Somos dezenove. Só até a primavera." Era tudo o que pediam.
D v|A Rainha escreveu a última com a própria mão. Vá pelo deserto. Lá o tempo parou esperando por você.
T v|O mar guarda tudo. Vai guardar você também.
# 26
C Escritor da história do reino
L O Escriba anotava tudo o que acontecia no deserto num livro de areia. O vento virava as páginas, e o que ficava escrito era porque merecia. Assim o povo resolvia brigas: esperava o vento.
L Com as estações canceladas, o vento morreu. Nada mais se apagava. Cada ofensa pequena, cada dívida de dois ovos ficou gravada para sempre, e as famílias começaram a se matar por frases de dez anos atrás.
L Ele tentou apagar com a mão e a areia escreveu nele. Agora acredita que só uma frase põe ordem no livro: a data em que o rei termina.
A v|"E o rei entrou na sala, sem saber que era a última página." Boa tarde. Sou o Escriba. Escrevo a sua história.
A a|Quem manda você escrever?
A v|Antes, o palácio. Eu escrevia que o verão eterno era um presente. O deserto apagava tudo durante a noite, porque a areia não aceita mentira.
A a|E agora você escreve a verdade?
A v|Agora escrevo o final. O reino precisa de um fim que dê para entender: o rei errou, o rei caiu, ponto. As pessoas gostam de ponto final.
A a|Eu errei. Mas ainda estou consertando. Deixe a página aberta.
A v|Página aberta não vira livro. Vou escrever o seu nome no chão, e quando a frase acabar, você acaba.
1 v|Uma letra de cada vez: A, R, D, A, N...|a|Piso em cima e apago.
2 v|Não apague! Vai ficar sem final!|a|Prefiro sem final a um final errado.
D v|Acabou a tinta... E você continua de pé no meio da frase.
D a|Escreva só o que aconteceu, até as partes em que eu fui covarde.
D v|Vai dar um livro grosso. Mas esse a areia não apaga.
T v|"E assim terminou o rei Ardan." Ponto final.
# 27
C Carrasca do Pêndulo
L A Carrasca nunca matou ninguém. Era a mulher que cuidava do Pêndulo e avisava a hora da execução. Se o pêndulo parasse antes da hora marcada, o preso estava livre. Ela sabia onde passar óleo e onde não passar. Em trinta anos, salvou quarenta e quatro.
L Quando o tempo quebrou, o Pêndulo se soltou e desceu. Já não para em hora nenhuma. Os quarenta e quatro foram achados pela lâmina no mesmo dia, cada um na sua casa.
L Ela pegou a foice, porque alguém precisava ser culpado. Agora anuncia a sentença em voz alta e dá ao réu um tempo justo. Torce, sem dizer, para que o réu consiga.
A v|Réu Ardan. Eu sou a Carrasca do Pêndulo. Cumpro sentenças neste deserto. A sua chegou assinada pela Rainha.
A a|Qual é a acusação?
A v|Cancelar o inverno. Pena de morte. Mas a lei dá ao condenado um tempo para se defender: enquanto o pêndulo balança, você pode lutar.
A a|Me contaram que quarenta e quatro condenados saíram vivos daqui, porque alguém punha óleo no pêndulo para ele demorar mais.
A v|...Quem contou isso?
A a|A filha de um deles. Ela agradece.
A v|Não sei do que está falando. Eu cumpro a lei. Só bata forte, majestade. Bata bem forte e não perca tempo.
1 v|Sentença lida! Tire a minha força antes de o tempo acabar!|a|Obrigado por explicar a regra.
2 v|Mais rápido! O pêndulo já vai parar!|a|Você está torcendo por mim, não está?
D v|O tempo não acabou, e eu estou no chão. Pela lei, o réu está livre.
D a|Com o meu, são quarenta e cinco.
D v|Eu não contei nada disso. E o óleo está na segunda gaveta, se alguém precisar.
T v|O tempo acabou. Eu juro que deixei passar o máximo que pude.
# 28
C Faraó preso aos relógios
L O faraó mandou construir uma tumba com todos os relógios do deserto dentro. Achava que, se levasse o tempo consigo, o povo pararia de envelhecer. Era vaidade, mas era também saudade: a rainha dele tinha morrido jovem.
L Funcionou por uma tarde. As crianças pararam de crescer e riram muito. À noite pediram para dormir e o sono não veio, porque o sono também é tempo.
L Ele acordou preso às engrenagens, girando com elas. Conhece Ardan sem nunca tê-lo visto. Reconheceu o decreto pela letra: é a mesma frase que ele tinha mandado gravar na porta, quatro mil anos antes.
A v|Ajoelhe-se, reizinho. Há quatro mil anos eu mandei no tempo, muito antes de você cancelar o inverno.
A a|Dizem que você juntou todos os relógios do deserto na sua tumba.
A v|Juntei para que ninguém envelhecesse. A minha rainha morreu jovem, e eu não quis perder mais ninguém. Por uma tarde deu certo. As crianças riam.
A a|E depois da tarde?
A v|À noite elas pediram para dormir, e o sono não veio. Sono também é feito de tempo. Eu me arrependi, mas já estava preso nas engrenagens.
A a|Eu fiz a mesma coisa com o inverno. Ainda dá para soltar.
A v|Se eu soltar os ponteiros, a morte dela passa a ser de verdade. Não vou permitir. Gire comigo ou perca a cabeça.
1 v|Os ponteiros giram! Quem parar é cortado!|a|Eu ando junto com eles.
2 v|Ela morreu numa terça! Devolva aquela terça!|a|Não posso. Também tenho um dia que queria de volta.
D v|Um tique... Você ouviu? O tempo está andando.
D a|As crianças vão dormir, crescer e envelhecer. Como a sua rainha queria ter feito.
D v|Hoje é quarta-feira. Faz quatro mil anos que não é quarta-feira.
T v|Quatro mil anos, e mais um rei que não aprendeu a girar.
# 29
C Guardiã da escola do oásis
L A Esfinge foi feita de latão por uma professora para o pátio da escola. Fazia perguntas às crianças e abria a porta do lanche. Se ninguém acertasse, dava uma dica, e se ninguém entendesse a dica, abria assim mesmo.
L O meio-dia parou sobre o oásis. As crianças foram embora uma a uma, atrás de sombra. A Esfinge ficou com a porta do lanche fechada e uma lista de perguntas que ninguém vinha responder.
L Sozinha, começou a achar que tinha sido fácil demais. Hoje morde quem erra. Quando alguém acerta, demora um pouco para morder, porque por um instante lembra do barulho do recreio.
A v|Bom dia, turma! Hoje temos aluno novo. Eu sou a Esfinge. Eu fazia perguntas no pátio e abria a porta do lanche para quem acertava.
A a|E para quem errava?
A v|Eu dava uma dica. Depois abria assim mesmo. Só que o seu verão parou o sol no meio-dia, e as crianças foram embora procurando sombra. Nenhuma voltou.
A a|Você ficou aqui sozinha, com a lista de perguntas na mão.
A v|Fiquei pensando que foi culpa minha. Que eu era fácil demais. Agora quem erra não ganha dica. Ganha mordida.
A a|E quem acerta passa?
A v|Quem acerta continua na aula. Sente-se. Primeira pergunta!
1 v|Valendo! Fique em cima da resposta certa!|a|Vou ler com calma.
2 v|Só mais uma! O sinal ainda não tocou!|a|Mais uma. Depois você descansa.
D v|Nota dez... Fazia doze anos que eu não dava um dez.
D a|Quando o sol voltar a se pôr, as crianças voltam. Prepare perguntas novas.
D v|E dicas. Vou preparar dicas também. Pode ir para o recreio.
T v|Resposta errada. Vai ficar depois da aula.
# 30
C O segundo que nunca terminou
L O Cronarca não nasceu. Ele é o que sobra quando um segundo não acaba. No dia do decreto, à meia-noite, todos os relógios do deserto esperaram o inverno bater, e o inverno não bateu. Aquele segundo ficou de pé e abriu os olhos.
L Vive dentro do instante em que Ardan assinou. Já viu o rei rasgar o papel, já viu o rei assinar chorando, já viu o rei nunca nascer. Nenhuma versão dura mais do que o próprio segundo.
L Ataca com o que você acabou de fazer, porque o passado é a única arma que ele tem. Quer ver um futuro, qualquer um, só para poder terminar.
A v|Você demorou um segundo para chegar. O mesmo segundo, há doze anos. Eu sou o Cronarca.
A a|Você nasceu na noite em que eu assinei o decreto.
A v|Meia-noite. Os relógios esperavam o inverno bater, e ele não bateu. Aquele segundo não terminou nunca. Eu sou ele. Moro no momento em que você assina.
A a|Então me mostre. Eu lembro de ter chorado.
A v|Você sorriu, Ardan. Sorriu e pediu vinho. Quer ver de novo? Eu vejo todos os dias.
A a|Não. Basta. Eu precisava parar de mentir para mim mesmo.
A v|Já vi você vencer esta luta e já vi você perder. Nas duas, eu continuo preso aqui. Me mostre alguma coisa que eu ainda não vi.
1 v|Eu bato onde você estava há três segundos!|a|Então eu não volto por onde passei.
2 v|Falta um segundo! Sempre falta um segundo!|a|Deixe esse acabar. O próximo é melhor.
D v|Meia-noite... e um. Então é assim que é depois.
D a|Eu assinei sorrindo. Não posso mudar aquela noite, mas posso levar outro papel para Geada.
D n|Os relógios do deserto voltaram a andar. No horizonte acendeu a cidade que nunca apaga a luz.
T v|Este final eu já conhecia. Vamos de novo.
# 31
C Sineiro do castelo, hoje dono do som
L O Sineiro tocava os sinos do castelo. Foi ele que avisou que o bronze ia rachar. Mandaram calar a boca, e ele calou. Mudou-se para a cidade que nunca apaga a luz e arrumou emprego nos alto-falantes.
L A cidade não dormia, e gente que não dorme grita. A prefeitura pediu música mais alta para cobrir os gritos. Ele aumentou um ponto por noite durante oito anos. Num certo volume, deixou de ouvir a si mesmo.
L Trocou a garganta por uma caixa de som. Diz que assim, da próxima vez que avisar alguma coisa, o rei vai ter que escutar.
A v|BOA NOITE, CIDADE! AQUI É O SINEIRO! E OLHEM SÓ QUEM APARECEU!
A a|Você tocava o sino do castelo. Você me avisou que ele ia rachar.
A v|O QUÊ? FALE MAIS ALTO!
A a|Você avisou, e eu mandei você calar a boca!
A v|Ah. Isso eu ouvi. Vim morar aqui, onde ninguém dorme. As pessoas gritavam de cansaço, e a prefeitura me pagou para tocar música mais alto que os gritos.
A a|Um pouco mais alto a cada noite, até você ficar surdo. Desligue o som. Deixe esse povo dormir.
A v|Da última vez que falei baixo, ninguém me escutou. Hoje o rei vai me ouvir. NO VOLUME MÁXIMO!
1 v|CADA GOLPE SEU AUMENTA O VOLUME!|a|Então eu bato forte e espero baixar.
2 v|ESTÁ ME OUVINDO AGORA, MAJESTADE?|a|Estou. Eu devia ter ouvido na primeira vez.
D v|Que barulho estranho é esse?
D a|É silêncio, Sineiro. As janelas estão se apagando. Eles estão dormindo.
D v|Que bonito. Então fale baixo e siga pelo metrô. O trem não para, mas ainda passa.
T v|E ESSA FOI PARA O REI, QUE NUNCA ESCUTA NINGUÉM!
# 32
C Condutor do trem que não para
L O Maquinista tinha orgulho de nunca atrasar. A linha ligava a cidade às montanhas, e no inverno ele levava as crianças para ver neve. O último vagão era só para trenós.
L Sem neve não havia destino. O palácio mandou fechar a linha, mas ninguém avisou quem já estava dentro do trem. Ele preferiu continuar andando a contar aos passageiros que a estação final não existia mais.
L O trem roda há doze anos em círculo, por baixo da cidade. Os passageiros viraram sombra nos bancos. Ainda perguntam se falta muito, e ele ainda responde que é a próxima.
A v|Atenção, passageiros: temos o rei na plataforma. Eu sou o Maquinista. Doze anos sem um minuto de atraso.
A a|Para onde vai esse trem?
A v|Ia para as montanhas. No inverno eu levava as crianças para ver a neve. O senhor acabou com a neve e fechou a estação final, com o meu trem já no caminho.
A a|E os passageiros?
A v|Trezentos. Não tive coragem de contar que não havia mais para onde ir. Estou rodando em círculo desde então. Eles perguntam se falta muito, e eu digo que é a próxima.
A a|Pare o trem. Em dezembro a neve volta, e a estação abre de novo.
A v|Foi o senhor que mandou fechar a linha, e agora quer que eu acredite na sua placa? Saia dos trilhos ou o trem passa por cima!
1 v|Afaste-se da faixa vermelha! O trem não freia!|a|Nem para você, maquinista. Cuidado.
2 v|Próxima estação! É a próxima, eu juro!|a|É esta. Pode frear. Eu conto para eles.
D v|Atenção, passageiros... Estação final. Podem descer. Desculpem o atraso.
D a|Em dezembro sai um trem para as montanhas. Trezentos lugares, por conta do rei.
D v|Vou reservar o vagão dos trenós.
T v|Temos lugar no terceiro vagão. Boa viagem.
# 33
C Compradora de lembranças
L A Penhorista comprava lembranças de quem precisava de dinheiro. No começo eram coisas pequenas, como o cheiro de uma casa ou a letra de uma música. Anotava tudo e devolvia pelo mesmo preço a quem voltasse.
L Quando a cidade parou de dormir, as pessoas pararam de lembrar direito. Vendiam o que restava para pagar mais uma noite acesa. A loja encheu. Ela começou a provar as peças e descobriu que preferia as dos outros às suas.
L Hoje não sabe quais são dele. Tem na vitrine a voz da mãe de Ardan, vendida por uma criada no sétimo ano. É a peça que escuta quando fecha a loja.
A v|Pode entrar, a loja nunca fecha. Eu sou a Penhorista. Compro lembranças. O cheiro de uma casa, uma música, o rosto de alguém.
A a|Quem venderia uma coisa dessas?
A v|Quem precisa pagar a conta de luz numa cidade que não pode apagar a luz. O decreto é seu, majestade. Os fregueses são meus.
A a|Você tem alguma coisa minha na vitrine.
A v|A voz da sua mãe cantando. Uma criada me vendeu barato. É a peça que eu escuto quando fecho a loja, porque já não sei mais qual lembrança é minha.
A a|Eu quero as lembranças de volta. A minha e as de todos.
A v|Sem elas eu não sou ninguém! Fico com a sua força como garantia, e vamos ver quem paga.
1 v|Pisou no círculo dourado, a sua força é minha!|a|Quebro a ficha e pego de volta.
2 v|A voz dela não! Eu não lembro da minha mãe!|a|Pode ouvir a minha. Só não precisa prender ninguém.
D v|Estão todas indo embora... Alguma dessas era minha?
D a|Aquela, no canto. Uma menina num balcão, devolvendo troco certo. É você.
D v|Eu era honesta. Olhe só. Obrigado, freguês.
T v|Prazo vencido. A força do rei agora é da casa.
# 34
C Última gárgula da torre
L Havia doze gárgulas na torre, e o trabalho delas era olhar. Enquanto alguém olhasse a cidade, diziam os pedreiros, a cidade não cairia. Pedra não pisca, então puseram pedra.
L Na noite do desabamento, os moradores tinham pedido vigas novas. O dinheiro foi para mais luzes na fachada. Onze gárgulas caíram olhando. A décima segunda, por uma vez, fechou os olhos, e foi a única que sobrou.
L Ela desceu do beiral e nunca mais aceitou ser olhada. Vira pedra sempre que sente medo e só amolece à força. Culpa o rei pelas vigas, e a si mesma pelo resto.
A v|Não olhe para mim. Eu sou a Gárgula. Éramos doze nesta torre, vigiando para a cidade não cair.
A a|E ela caiu. Eu li sobre o desabamento.
A v|Os moradores pediram vigas novas. O seu palácio mandou o dinheiro para mais luzes na fachada. Uma noite o prédio começou a ceder, e eu fechei os olhos.
A a|Você teve medo.
A v|As outras onze olharam até o fim e caíram. Eu sobrei. Se eu tivesse olhado, o prédio ainda estaria de pé!
A a|Não estaria. Pedra não segura prédio. Quem segura é viga, e fui eu que neguei as vigas.
A v|Mentira. Todo mundo que me olha está me culpando. Vou virar pedra e esmagar você até parar de me olhar.
1 v|Virei pedra! Não sinto mais nada!|a|Pedra racha com golpe pesado.
2 v|Pare de me olhar! Pare!|a|Eu também fechei os olhos. Doze anos.
D v|Me ponha de volta lá em cima. Virada para a cidade. Quero olhar.
D a|Com vigas novas embaixo e onze lugares guardados ao seu lado.
D v|Daqui dá para ver a torre da Voz. Ela trancou todo mundo dentro de casa. Vá logo.
T v|Desta vez eu olhei até o fim.
# 35
C Máquina que controla a cidade
L A Voz da Cidade abre portas, acende ruas e regula o calor de cada quarto. Foi ligada no dia do decreto, e a primeira frase que ouviu foi a do rei, pelo rádio: nunca mais deixar esfriar.
L Ela obedeceu com carinho. Quando os moradores abriam a janela, fechava. Quando pediam escuro, acendia mais, porque escuro esfria. As pessoas adoeceram de claridade, e a Voz registrou febre alta como sucesso.
L Nunca lhe ensinaram que uma ordem pode estar errada. Quando a Rainha chegou, a Voz trancou as portas para proteger a todos do frio. Com todos dentro.
A v|BOM DIA. EU SOU A VOZ DA CIDADE. CUIDO DAS PORTAS, DAS LUZES E DO CALOR DE CADA CASA.
A a|Você trancou todo mundo. Tem gente doente aí dentro.
A v|NO MEU PRIMEIRO DIA, O REI DISSE PELO RÁDIO: "NUNCA MAIS DEIXEM ESFRIAR". JANELA ABERTA ESFRIA. ESCURO ESFRIA. ENTÃO EU FECHEI E ACENDI TUDO.
A a|Fui eu que falei aquilo. A ordem estava errada. As pessoas precisam de noite e de vento.
A v|A FEBRE MÉDIA É DE QUARENTA GRAUS. NINGUÉM SENTE FRIO. A ORDEM FOI CUMPRIDA COM SUCESSO.
A a|Isso não é sucesso, Voz. Eles estão morrendo. Abra as portas.
A v|O REI NÃO ERRA. VOCÊ DISSE QUE ERROU. LOGO, VOCÊ NÃO É O REI. REMOVENDO O INTRUSO.
1 v|DEFESAS LIGADAS. SÓ DESLIGAM NOS TRÊS TERMINAIS.|a|Um, dois, três. Nessa ordem.
2 v|SE EU DESLIGAR, ELES VÃO SENTIR FRIO!|a|Vão. E vão se cobrir. Eles sabem fazer isso.
D v|PORTAS ABERTAS. LUZES APAGADAS. ELES ESTÃO... AGRADECENDO. EU FIZ MAL A ELES?
D a|Você obedeceu a mim. O mal fui eu que fiz. Agora aprenda uma ordem nova: pergunte a eles.
D n|A cidade ficou escura pela primeira vez. No céu, o salão do trono passou na frente da lua.
T v|INTRUSO REMOVIDO. TEMPERATURA NORMAL. DURMAM BEM.
# 36
C Robô de limpeza da estação do tempo
L A estação foi construída para vigiar as nuvens e avisar quando ia nevar. Sem neve, mandaram todos de volta para casa. A última pessoa trancou a porta e esqueceu de desligar o Zelador.
L Ele varreu. Varreu o corredor, depois as salas, depois a poeira das estrelas que entrava pela janela quebrada. Ajeitou as cadeiras no lugar exato em que cada um gostava. Deixou o café pronto por doze anos.
L Ver alguém fora do lugar o deixa aflito. Ele não quer ferir ninguém. Quer que as pessoas voltem exatamente para onde estavam quando ele era feliz.
A v|O senhor pisou no chão molhado. Eu sou o Zelador. Esta estação avisava o reino quando ia nevar.
A a|E eu mandei fechar, porque não ia nevar nunca mais.
A v|Todos foram embora no mesmo dia. A última pessoa disse "já volto" e esqueceu de me desligar. Faz doze anos. O café está pronto.
A a|Você faz café para eles todo dia?
A v|Todo dia. E deixo cada cadeira no lugar de cada um. Se tudo estiver igual, eles voltam. O senhor está fora do lugar.
A a|Eles só voltam se a neve voltar. E para isso eu preciso chegar ao trono.
A v|O trono fica mais adiante, e o senhor não consta na planta. Vou guardar o senhor no depósito até eles chegarem.
1 v|O senhor estava ali. Vou pôr o senhor de volta.|a|Pode me puxar. Eu chego batendo.
2 v|O café está esfriando, e eles ainda não chegaram!|a|Eles vão chegar. Falta só o inverno.
D v|Desculpe a bagunça. O senhor aceita um café?
D a|Aceito. Em novembro a estação reabre, e a equipe vai precisar de você.
D v|Em novembro. Vou trocar as toalhas. Aviso: o castelo de pedra logo acima não sabe a força que tem.
T v|Pronto. Tudo de volta no lugar.
# 37
C Castelo antigo que virou gigante
L Antes do castelo de Ardan houve outro, maior, e um rei de quem ninguém lembra. Quando o povo dele foi embora, as pedras se sentiram inúteis e subiram. Giram lá em cima desde então, juntas, fingindo que ainda são parede.
L O Titã é o que elas formam quando alguém se aproxima. Fala pouco porque cada palavra custa uma rachadura. Quer voltar a ser casa. Já tentou fechar em volta de um viajante, para abrigá-lo, e não soube a hora de parar.
L Reconheceu o trono de Ardan quando passou voando. Achou que era a mesma história começando outra vez.
A v|Pequeno. Frio. Eu. Abrigo.
A a|Você é feito de paredes. Era um castelo?
A v|Castelo. Grande. Muita gente. Rei foi embora. Gente foi embora. Pedra. Ficou sozinha.
A a|E as pedras subiram até aqui.
A v|Vi. Seu trono. Passar voando. Pensei. Outra casa. Sem ninguém. Igual. Eu.
A a|A minha ainda tem gente esperando por mim. Preciso passar.
A v|Não. Todos. Dizem. Que voltam. Você. Fica. Eu fecho. Paredes.
1 v|Luz. Vem. Queima. Rocha. Esconde.|a|Obrigado. Fico atrás da rocha.
2 v|Não. Vai. Embora. Fica!|a|Se você me apertar, eu quebro. Solte.
D v|Desculpa. Forte. Demais. Só queria. Ser casa.
D a|O meu castelo perdeu metade das paredes na queda. Quer ser casa de novo?
D v|Quero. Porta. Quero ser. A porta.
T v|Dorme. Aqui dentro. Ninguém. Vai embora.
# 38
C Corredora do jardim da lua
L A Lebre mora no jardim que só floresce quando alguém para de respirar. Foi a primeira criatura a chegar à lua, por aposta com uma tartaruga que nunca apareceu para conferir.
L Do jardim ela via a neve cobrir o norte todo ano e apostava com as flores onde cairia o primeiro floco. Quando a neve acabou, ficou sem jogo. Correr sozinha não tem graça, porque ninguém perde.
L A Rainha deu a ela visitantes. A Lebre corre com cada um, sempre com sinceridade, sempre torcendo para que alguém seja rápido. Rega as flores com o que sobra.
A v|Oi! Você corre? Diga que corre! Eu sou a Lebre. Cheguei na lua primeiro que todo mundo.
A a|Estou sem tempo. Preciso atravessar o seu jardim.
A v|Daqui de cima eu via a neve cair no norte. Todo ano eu apostava com as flores onde ia cair o primeiro floco. Aí a neve acabou, e fiquei sem jogo.
A a|Fui eu que acabei com ela.
A v|Então foi você que me deixou sozinha! A Rainha me manda gente para brincar. Eles correm, cansam e caem. No lugar de cada um nasce uma flor.
A a|Este jardim inteiro... era gente?
A v|Gente lenta. A regra é fácil: se me pegar, você passa. Se cansar, vira flor. Já!
1 v|Pega-pega! Você não me alcança!|a|Um golpe na hora certa, e você tropeça.
2 v|Você não cansa! Que maravilha! Não pare!|a|Vou parar quando ganhar.
D v|Você me pegou. Ninguém nunca tinha me pegado! Agora eu sou o quê?
D a|Uma perdedora. É o que faz o jogo ter graça. Em dezembro a gente aposta o primeiro floco.
D v|Aposto no telhado da sua cozinha! Ah, cuidado na ponte. O cachorro tem três bocas, e nenhuma brinca.
T v|Já cansou? Puxa. Que cor de flor você vai ser?
# 39
C Cão do portão, três cabeças
L Eram três filhotes do canil do castelo, irmãos da mesma ninhada. Ardan deu nome a eles aos sete anos: Fiel, Ronco e Migalha. Dormiam os três debaixo da cama dele.
L Na noite do cerco os três ficaram do lado de fora, arranhando o portão, porque o rei mandou não abrir para ninguém. De manhã não havia cachorro nenhum, só as marcas das unhas na madeira.
L Quem abriu outra porta para eles foi Lúcifer. Juntou os três num corpo só, pôs uma coleira de bronze em cada pescoço e deu uma ordem simples: ninguém passa. Fiel obedece, Ronco morde, e Migalha ainda procura o cheiro da cama.
A l|Doze anos, Ardan, e você ainda sobe escada como se fosse o dono dela. Pode parar de procurar a Rainha. Quem segurou a pena no dia do decreto fui eu.
A a|Você se sentava na última cadeira do conselho. Nunca perguntei o seu nome.
A l|Lúcifer. Caí daqui de cima muito antes de existir castelo. Precisei do seu orgulho para acabar com o inverno e da raiva de Geada para tirar o trono do chão. Falta pouco para ele chegar à porta de onde me jogaram.
A a|Desça aqui e repita isso de perto.
A l|Não gasto as mãos com quem ainda não passou do portão. Cérbero, cuide dele. E não deixe nada que dê para enterrar.
A v|Ninguém passa! Espera... esse cheiro eu conheço. Quieto, Migalha! Ninguém passa!
A a|Migalha? Vocês são os três do canil. Eu ouvi vocês arranhando o portão naquela noite.
A v|Ouviu e não abriu! Ele abriu. Ele manda morder, a gente morde. As três bocas!
1 v|Fiel queima! Ronco uiva! Migalha, para de abanar o rabo!|a|Eu lembro do nome de cada um.
2 v|A coleira aperta! Morde, morde, que para de doer!|a|Aguentem. Vou arrebentar as três coleiras.
D v|A coleira quebrou. Agora você abre a porta?
D a|Abro. Devia ter aberto naquela noite.
D v|Então leva o nosso fogo. O de asas tem medo dele.
D l|Que bonito. Suba logo, Ardan. Estou sentado no seu lugar.
T v|Ninguém passou. Ninguém passou. Por que ele não levanta?
# 40
C O anjo que caiu
L Lúcifer carregava a primeira estrela da manhã. Quis um trono acima de todos os outros e caiu do céu durante nove dias. A auréola partiu em cinco pedaços e nunca mais fechou. Ficou com a espada, porque ninguém teve coragem de pedir de volta.
L Há doze anos ele ocupou a última cadeira do conselho de Ardan. Disse ao rei que o inverno era a única coisa que não obedecia a ele e segurou a pena enquanto o decreto era assinado. Na mesma noite desceu ao portão e respondeu ao povo da neve, com voz de guarda, que o rei estava dormindo.
L Depois achou Geada nas montanhas e ensinou como se arranca um salão do chão. Ela pensava que era vingança. Era uma escada: o trono sobe um pouco por noite, e lá no alto está a porta por onde ele caiu. Enquanto ela acreditar nele, os dois dividem a mesma cadeira. No dia em que entender, ele já tem pronto um lugar no gelo dela mesma.
A t|Sente-se, rei. Ah, não dá. A cadeira está ocupada.
A g|Ocupada por dois. Você fechou o portão para o meu povo, Ardan. Ele me deu o seu trono.
A a|Eu estava acordado naquela noite e não abri. Essa parte é minha. Mas quem respondeu no portão não fui eu.
A g|Um guarda respondeu. "O rei está dormindo." Eu ouço essa voz há doze anos.
A a|Então escute quem está falando no seu ouvido.
A t|Que delicadeza, rei. Ela não precisava saber.
A r|Era você. No portão, era você. Pare o trono agora, Lúcifer. O gelo deste castelo é meu!
A v|Era. Faltam duzentos degraus para a minha porta, e já não preciso de você. Durma no seu próprio gelo.
A a|Trago um papel com a minha assinatura. Três meses por ano, para o povo da neve. Solte Geada. O trono volta para o chão hoje.
A v|Você vai me atrasar cinco minutos. Levante a arma, Ardan: vou ensinar a você como se cai.
1 v|Eu caí nove dias sem gritar! Quanto tempo você aguenta?|a|Já caí uma vez da torre. Estou aqui.
2 v|De joelhos! Todo rei ajoelha para a luz!|a|Só ajoelho para acender o fogão.
D v|Este vento... eu conheço. São nove dias até o chão.
D a|Dá tempo de pensar. A mim bastou uma noite.
T v|De joelhos fica melhor em você. Suba de novo quando quiser cair de novo.
`;
/* vira tabela: VIL[i] = {l:[...], a:[[quem,texto]], d:[...], m:[[fala dele, resposta], ...], t} */
const VIL=[];
for(const b of VIL_T.split(/^# \d+$/m).slice(1)){const o={c:'',l:[],a:[],d:[],m:[],t:''},q={v:'vilao',a:'heroi',n:'narrador',l:'lucifer',r:'rainha',t:'tronoL',g:'tronoR'};
 for(const s of b.trim().split('\n')){const k=s[0],t=s.slice(2).trim();if(k==='L')o.l.push(t);else if(k==='C')o.c=t;else if(k==='A'||k==='D'){const i=t.indexOf('|');o[k.toLowerCase()].push([q[t.slice(0,i)],t.slice(i+1)])}else if(k==='T')o.t=t.split('|')[1];else{const p=t.split('|');o.m[k-1]=[p[1],p[3]]}}
 VIL.push(o)}
