/* Coroa Partida: quem é cada vilão. Um bloco por fase, de 1 a 40, na ordem do mapa.
   L parágrafo da história (tela Vilões)   A conversa antes da luta   D conversa depois da luta
   1 fala quando ele entra em fúria (66% da vida)   2 fala na última fase da luta (33%)   T o que ele diz quando você cai
   Depois da letra vem quem fala: v o vilão, a Ardan, n o narrador. */
const VIL_T=`
# 1
L Granizo entrou na cozinha real aos catorze anos, carregando lenha. Aos trinta era o melhor magarefe do reino. Sabia pelo som da faca se o osso ia ceder. O rei elogiava a carne em todo banquete e perguntava ao mordomo quem tinha cozinhado. Nunca perguntou quem tinha cortado.
L No ano em que o inverno foi cancelado, a carne passou a estragar antes de chegar à mesa. A culpa caiu sobre ele. Perdeu dois dedos numa noite de trabalho dobrado e na manhã seguinte serviu o café.
L Quando a Rainha Geada tomou o castelo, não o ameaçou. Só soprou sobre a despensa e devolveu a ele uma câmara fria. Granizo chorou, afiou o cutelo e pediu um lugar na porta.
A v|Doze anos cortando carne para a sua mesa. Hoje corto por gosto.
A a|Eu comia aqui todas as noites. Não lembro do seu rosto.
A v|Lembra do assado, aposto.
A a|Lembro. Era bom.
A v|Era meu. E o senhor perguntou o nome do cozinheiro.
1 v|Venha para o gancho, majestade!|a|Eu já estou indo sozinho.
2 v|Faltam dois dedos nesta mão. Quer contar?|a|Conte você. Eu escuto.
D v|A câmara fria... deixe a porta fechada. Senão estraga.
D a|Granizo. Era esse o nome. Eu devia ter perguntado antes.
T v|Carne nobre. Corta igual às outras.
# 2
L O Intendente é uma máquina de contar sacas. Foi construído pelo avô de Ardan depois da grande fome, com uma única ordem: ninguém come antes de o último comer. Durante sessenta anos o castelo não perdeu um grão.
L No sexto ano sem inverno, as colheitas falharam. O Intendente calculou a ração, viu que a corte comia por trinta e cortou o jantar do rei. Ardan mandou desligá-lo no meio da sobremesa.
L A Rainha religou a máquina e leu para ela a lista de quem tinha passado fome. Eram mil famílias. Desde então o Intendente guarda a comida delas, congelada e intacta. Espera que alguém venha buscar com o papel certo.
A v|Racionamento. O senhor não consta na lista.
A a|Essa comida é do povo. Abra a despensa.
A v|Correto. É do povo. Por isso está trancada para o senhor.
A a|Eu mandei desligar você.
A v|Registrado. Entre a sobremesa e o café.
1 v|Cota de mana excedida. Confiscando.|a|Vou querer recibo.
2 v|Mil famílias. Leio os nomes, se quiser.|a|Leia todos. Depois eu abro a porta.
D v|Contagem final. Falta... um. Faltava o rei na fila.
D a|Eu entro no fim dela.
T v|Uma boca a menos. Atualizando a lista.
# 3
L O barão Vidrasco cuidava da adega e das conversas. Toda visita bebia, toda visita falava, e ele guardava o que ouvia numa garrafa vazia com data no rótulo. Havia prateleiras de traições, dívidas e promessas de casamento.
L A garrafa mais funda era do próprio rei. Na noite em que assinou o fim do inverno, Ardan desceu sozinho, bebeu e disse que estava com medo. Vidrasco tampou a frase e nunca contou.
L O gelo estourou os barris e entrou no sangue dele. O barão virou cristal da cabeça aos pés, cheio de vozes dos outros. Quando se mexe, dá para ouvir gente cochichando.
A v|Eu guardei os seus segredos aqui embaixo, um por garrafa.
A a|E quantos você vendeu?
A v|Nenhum. É por isso que ainda dói carregar.
A a|Então quebre a minha.
A v|A sua eu guardo para o final. É a única que tem a palavra "medo".
1 v|Cuidado onde pisa. Aí tem um segredo de cada um.|a|Que se quebrem.
2 v|Escute! São eles, falando do senhor.|a|Eu sei o que diziam.
D v|A sua garrafa rolou para baixo da escada. Está inteira.
D a|Deixe lá. Eu ainda estou com medo.
T v|Mais uma voz para a prateleira.
# 4
L Antes de ter nome, Cinzarrão era o fogo do forno grande. Cozinheiras falavam com ele de madrugada, e um dia o fogo respondeu. Pediu lenha seca, uma pedra para deitar a cabeça e silêncio aos domingos.
L Com o inverno, os fornos dormiam de dezembro a fevereiro. Depois do decreto não havia mais por que apagar. Ele ardeu doze anos sem parar, até o tijolo derreter em volta. Aprendeu a odiar o pão.
L A Rainha jogou neve sobre a chaminé e o forno apagou por uma noite, a primeira de sono em doze anos. Cinzarrão acordou agradecido e enorme. Come quem tenta acendê-lo de novo.
A v|Eu era o fogo desta casa antes de você.
A a|Eu lembro. Eu dormia encostado na sua parede quando criança.
A v|E quando virou rei, me deixou aceso doze anos sem uma folga.
A a|Eu sei, Cinzarrão. Descanse.
A v|Primeiro eu quero ver você arder um pouco.
1 v|Está esquentando. Já sente no pé?|a|Sinto. Tem gelo ali atrás, não tem?
2 v|Doze anos, menino! Doze anos sem um domingo!|a|Hoje é domingo, então.
D v|Está... ficando escuro. Que bom.
D a|Ninguém acende este forno até a primavera. É ordem.
T v|Até o rei vira cinza. Quem diria.
# 5
L O sino foi fundido no dia em que Ardan nasceu, com o bronze de cem espadas de uma guerra que tinha acabado. Tocou no batizado, na coroação e em cada colheita. O povo acertava a vida por ele.
L No dia do decreto, o rei mandou que tocasse a manhã inteira. O sineiro avisou que o bronze estava quente e ia rachar. Rachou na última badalada, e ninguém consertou. Festa não se interrompe.
L O gelo entrou pela rachadura e deu a ele braços e memória. Agora o Sino de Gelo toca sozinho no Salão do Banquete e chama os convidados da Rainha. Cada badalada é uma data que ele não esqueceu.
A v|O sino tocou no seu batizado. Vai tocar no seu enterro.
A a|Você tocou também no dia do decreto.
A v|A manhã inteira. Foi quando eu rachei.
A a|O sineiro me avisou. Eu mandei continuar.
A v|Então fique de pé e ouça até o fim.
1 v|Primeira badalada: o seu batizado.|a|Minha mãe chorou nesse dia. De alegria.
2 v|Última badalada. Essa ainda não tem data.|a|Então não toque.
D v|Bronze... de cem espadas. Não faça mais espadas comigo.
D a|O sino era do meu batizado. Ela pôs para tocar contra mim.
D n|Do outro lado do portão gelado, mil espelhos viram a cabeça ao mesmo tempo.
T v|Uma badalada longa. Os convidados já podem sentar.
# 6
L A dama Moldura pintava a família real. Era a única pessoa do palácio com permissão para olhar o rei por horas seguidas. No último retrato, pintou o que viu: um homem cansado, com a mão tremendo sobre um papel.
L Ardan mandou refazer com a mão escondida. Ela refez. Depois do decreto recebeu o pedido de um quadro por mês, sempre sorrindo, sempre com sol. Na décima encomenda entrou na própria tela e puxou a moldura atrás de si.
L Quem passa pela Galeria dos Espelhos vê os retratos trocarem de lugar. Ela procura um rosto que não minta. Os que mentem ficam pendurados.
A v|Olhe bem. É a última vez que você se vê inteiro.
A a|Você pintou a minha mão tremendo. Eu mandei apagar.
A v|Eu apaguei a sua mão. A minha é que não parou mais.
A a|O quadro antigo ainda existe?
A v|Está atrás de um dos meus espelhos. Adivinhe qual.
1 v|Quatro molduras, um rosto só. Escolha.|a|Você sempre pinta o verdadeiro com a luz da esquerda.
2 v|Pare de se mexer! Vai borrar!|a|Então pinte borrado. Eu era assim.
D v|Fique parado... pronto. Agora parece com você.
D a|Quero esse na sala do trono. Com a mão tremendo.
T v|Que expressão honesta. Não mova mais nada.
# 7
L O Porteiro jurou não deixar ninguém sair do palácio durante a festa do decreto. Os nobres queriam ir embora antes dos discursos, e o rei achou feio. A ordem era para uma noite. Ninguém voltou para cancelar.
L Ele trancou a porta com a filha do lado de fora. Ela bateu até de manhã. O homem cumpriu a palavra, e na semana seguinte já não sabia qual das portas era a dela.
L Os espelhos multiplicaram o corredor até não ter fim. Ele caminha testando fechaduras. A chave certa pende do cinto dele, e já serviu em todas as portas menos uma.
A v|Ninguém sai. Eu também tentei.
A a|A festa acabou faz doze anos. Você está dispensado.
A v|Não ouvi o senhor cancelar a ordem por escrito.
A a|Eu cancelo agora.
A v|Então a porta que eu não abri... eu podia ter aberto?
1 v|Trancado! A chave está lá no fundo!|a|Fique aí. Eu busco.
2 v|Ela batia assim. Toc. Toc. Toc.|a|Eu vou achar a sua filha.
D v|Pegue o molho inteiro. Uma delas abre a porta de casa.
D a|Eu volto com ela. Desta vez por escrito.
T v|Ninguém sai. Nem o rei.
# 8
L Mestre Soprador fazia vidro com ar dos próprios pulmões e dizia que cada peça levava um dia da vida dele. Fez as janelas da cidade inteira e a cúpula do trono. Era velho aos quarenta e ria disso.
L Sem inverno, os fornos do ateliê nunca esfriavam para a limpeza. Os aprendizes desmaiavam. Ele mandou todos para casa, trancou a porta por fora do turno e soprou sozinho as últimas mil encomendas do palácio.
L Quando o ar acabou, o vidro continuou respirando por ele. É uma bolha com cara de gente, macia e quente, que guarda dentro de cada esfera um suspiro que não teve tempo de dar.
A v|Vidro se faz com fogo e fôlego. Você ainda tem os dois.
A a|Você fez a cúpula do meu trono. Ela está em órbita e ainda não trincou.
A v|Claro que não. Custou onze meses.
A a|Onze meses de trabalho?
A v|Onze meses de mim.
1 v|Não deixe crescer demais. Estoura.|a|Então eu furo.
2 v|Só mais um sopro. Sempre falta só mais um.|a|Chega, mestre. Respire para dentro.
D v|Que ar... frio. Fazia tempo.
D a|As janelas do reino são os dias dele. Ninguém mais atira pedra.
T v|Peça defeituosa. Volta para o forno.
# 9
L O Titereiro começou fazendo graça para crianças na praça. Seus bonecos imitavam o rei com tanto jeito que a corte o contratou. Durante anos encenou peças em que Ardan sempre vencia o Inverno, um boneco branco e bobo.
L Na estreia do decreto, a plateia aplaudiu de pé e não sentou mais. A luz do teatro era magia de verão, que não acaba. Quem estava lá dentro envelheceu nas cadeiras, com as mãos batendo.
L Ele amarrou os mortos para que a peça continuasse. Convenceu a si mesmo de que o público só vai embora no último ato, e o último ato é a queda do rei.
A v|Todo rei tem fios. Eu só puxo.
A a|Esse público está morto.
A v|O público pagou para ver a queda do rei. Eles esperam há doze anos.
A a|Então vão esperar mais.
A v|Que voz linda. Quem escreveu essa fala para você?
1 v|Prendi! Dance, majestade!|a|Eu sempre dancei mal.
2 v|Eles estão se levantando. Está vendo? Vão embora!|a|Vão. A peça acabou.
D v|Cortina... alguém feche a cortina.
D a|Eu fecho. Boa noite a todos.
T v|Bravo! Bravo! Era assim mesmo que terminava.
# 10
L No centro do palácio há um espelho que não mostra o rosto de quem olha. Mostra a pessoa numa noite que ela não quer lembrar. Ardan mandou cobri-lo com três panos e uma tábua pregada.
L A noite era a do cerco de neve. Um grupo de famílias do norte bateu à porta do castelo pedindo abrigo. O jovem rei ouviu do outro lado da madeira, contou as vozes e mandou dizer que estava dormindo.
L O Reflexo é ele, naquela noite, repetindo a mesma escolha há anos. Sabe todos os golpes, porque são os mesmos. Só não sabe o que Ardan aprendeu depois.
A v|Eu sou você na noite em que não abriu a porta.
A a|Então eu sei onde você erra.
A v|Dezenove vozes. Você contou.
A a|Contei. Conto até hoje.
A v|E vai me derrotar e chamar isso de perdão?
A a|Não. Vou só abrir a porta.
1 v|Esse golpe é meu. Todos são.|a|O de ontem, sim.
2 v|Eles estão batendo de novo. Não abra!|a|Abra você também.
D v|Estava frio do lado de fora. Você sabia?
D a|Ele lutava igual a mim. Até no jeito de não escutar.
D n|A mata cresceu por cima da estrada. Ela não dorme há doze anos.
T v|Eu fico com o trono. Ninguém vai notar.
# 11
L O barão Besouro ganhou o título por cavar poços. Era plebeu, baixo e teimoso, e encontrou água onde três engenheiros do rei juraram que não havia. Ardan lhe deu terras secas e um brasão com um inseto, por brincadeira.
L Ele adorou o brasão. Mandou forjar uma armadura igual e plantou um jardim que virou ponto de passeio. Quando a chuva sumiu, cavou cada vez mais fundo para salvar as roseiras.
L Lá embaixo a armadura fechou e a fome da mata entrou pelas juntas. O barão ainda cava. Já não procura água. Está abrindo lugar para quem deixou o jardim morrer.
A v|A terra daqui é funda. Cabe mais um.
A a|Barão. Eu dei a você um título de brincadeira.
A v|E eu usei a sério. Alguém tinha que levar alguma coisa a sério neste reino.
A a|O jardim ainda tem uma roseira viva. Vi na entrada.
A v|Não me distraia! Qual cor?
1 v|Estou embaixo de você!|a|Suba e diga isso de pé.
2 v|Mais fundo! A água está logo ali!|a|A água secou, barão. Fui eu.
D v|Branca? Era branca?
D a|Era branca. Eu vou regar.
T v|Sete palmos. Capricho meu.
# 12
L O coronel comandou o Vigésimo de Jardineiros, um regimento criado para proteger as estufas reais dos ladrões de fruta. Era motivo de piada nos quartéis. Ele passava revista nos canteiros às seis da manhã, de luvas brancas.
L O aquecimento das estufas nunca foi desligado. Os homens começaram a cair de calor, um por dia, sempre em posição de sentido. O coronel escreveu nove pedidos de rendição ao verão e enterrou cada soldado com honras no próprio canteiro.
L Na primavera seguinte, brotaram. O coronel contou as fileiras, viu que ninguém faltava e chorou de orgulho. Desde então planta a tropa em vez de treiná-la.
A v|Enterrei um regimento neste canteiro. Veja como cresceu.
A a|Recebi os seus nove pedidos, coronel.
A v|E?
A a|Li o primeiro. Achei que era piada.
A v|Vigésimo de Jardineiros! Apresentar espinhos!
1 v|Semear a segunda linha!|a|Não vai dar tempo de crescer.
2 v|Ninguém recua! Raiz não recua!|a|Descansar, soldados. É o rei quem pede.
D v|Fora de forma... podem dormir, meninos.
D a|Toque de silêncio para o Vigésimo. E desliguem esse aquecimento.
T v|Recruta novo. Terceiro canteiro à esquerda.
# 13
L No povoado do bosque, o Coveiro era o mais querido. Conhecia cada família, contava histórias boas nos velórios e nunca cobrou de viúva. Dizia que enterro é a última gentileza e deve ser bem feita.
L Os esporos chegaram no terceiro verão seguido. Quem respirava esquecia o caminho de casa, depois o nome, depois como se acorda. Ele enterrou vizinho por vizinho, sempre com uma história, até não sobrar ninguém para escutar.
L O bosque cresceu dentro dele. Agora confunde sono com morte e acha crueldade deixar alguém de pé tão cansado. Abre a cova com cuidado, no tamanho certo, e convida.
A v|Respire. Dói menos quando você para de lutar.
A a|Quantos estão enterrados aqui?
A v|Trezentos e doze. Sei uma história de cada um.
A a|Conte uma.
A v|A do padeiro. Ele achava que você viria.
1 v|Medi você pelo andar. Ficou certinho.|a|Então experimente primeiro.
2 v|Deite. O chão está fresco.|a|Ainda tenho gente para acordar.
D v|Conte... a minha. Alguém tem que contar.
D a|Ele nunca cobrou de viúva. É assim que começa.
T v|Era uma vez um rei que chegou tarde.
# 14
L A colmeia abastecia o castelo de mel e cera. A Rainha Zumbido negociava com os reis de igual para igual, por contrato: flores no verão, sossego no inverno, quando as operárias dormiam em bolo, no calor umas das outras.
L Ardan quebrou a cláusula do sossego. As abelhas passaram a trabalhar o ano todo e morriam em semanas. Ela cobriu os favos de ferro para que durassem mais que as filhas, e as filhas nascidas ali já vieram de ferro.
L O contrato antigo está pregado na entrada, com o selo do rei. Ela não quer trono, nem vingança. Quer cobrar a multa por atraso.
A v|Elas têm fome. Eu só abro a porta.
A a|Majestade. Eu vim falar do contrato.
A v|Cláusula quarta. Três meses de sossego por ano. Você deve trinta e seis.
A a|Posso pagar em flores?
A v|Pode pagar em quilos.
1 v|Só dois favos estão fechados. Ache.|a|Cera dourada. Já entendi.
2 v|Trinta e seis meses, com juros!|a|Eu assino a dívida.
D v|Quero dezembro. Traga dezembro e estamos quites.
D a|Dezembro, janeiro e fevereiro. Está no papel.
T v|Primeira parcela recebida.
# 15
L Antes dos reinos havia a mata, e a mata tinha uma raiz mais velha que todas. Os antigos deixavam pão na boca dela no primeiro dia de outono. Ela comia, bocejava e as folhas caíam no mundo inteiro.
L No ano do decreto o pão foi deixado e o outono não veio. Ela esperou de boca aberta. Uma mãe que não dorme começa a ouvir coisas: primeiro os filhos chorando, depois os filhos dos outros, depois comida.
L A Matriarca não sabe que virou vilã. Está tentando fazer as árvores dormirem do único jeito que lembra, que é puxando tudo de volta para dentro.
A v|Você me tirou o sono, Ardan. Eu fiquei com a fome.
A a|Eu trouxe o outono de volta. Só preciso passar.
A v|Doze anos sem fechar os olhos. Você sabe o que isso faz com uma mãe?
A a|Não. Mas eu ouvi a mata chorando no caminho.
A v|Então não era só na minha cabeça.
1 v|As raízes me alimentam. Tente me deixar com fome.|a|Eu corto. Desculpe.
2 v|Quietos, meus filhos! Mamãe está comendo!|a|Eles já dormiram. Falta você.
D v|Está... escurecendo mais cedo. Obrigada.
D a|Ela não era má. Estava acordada fazia tempo demais.
D a|E quem tirou o sono dela fui eu.
T v|Mais pão. Bom menino.
# 16
L O capataz Rebite foi o primeiro autômato promovido. Um engenheiro achou engraçado pôr nele um apito e um boné. Rebite levou a promoção muito a sério e decorou o regulamento da fundição em uma noite.
L O regulamento previa parada de manutenção no inverno. Sem inverno, a parada nunca chegou. Ele esperou o aviso do palácio, não veio, e então cumpriu a linha seguinte: na falta de ordem, manter o ritmo.
L Os homens pediram descanso. Ele abriu o livro e mostrou a página. Quando a Rainha derreteu as armas do rei para armar os seus, Rebite só perguntou quantas peças por hora.
A v|Aqui ninguém descansa. A ordem foi sua, lembra?
A a|A ordem era para o verão durar. Não para vocês durarem o verão inteiro.
A v|Página quarenta. Na falta de ordem, manter o ritmo.
A a|Então aqui vai uma ordem: apite a saída.
A v|Preciso dela em três vias.
1 v|Linha de montagem ligada! Acompanhe a passada!|a|Tem uma falha entre os pistões. Sempre tem.
2 v|Produção acima da meta! ACIMA DA META!|a|Rebite, não tem mais ninguém aqui.
D v|Permissão para... apitar a saída?
D a|Apite. Bem alto.
T v|Peça reprovada. Próxima.
# 17
L Bessemer mexia o ferro derretido com uma vara de três metros e cantava para marcar o tempo. Os colegas diziam que o metal ficava melhor quando ele cantava. Os números diziam a mesma coisa.
L Uma noite o canal transbordou, e o capataz precisava escolher entre parar o forno ou perder um homem. O forno valia mais. Bessemer caiu no rio de escória no meio de uma canção.
L O rio não o matou. Ficou com a voz dele e devolveu o resto coberto de crosta. Por onde passa, deixa um rastro aceso. Quando esfria, endurece, e por alguns segundos lembra que era gente.
A v|Eles me jogaram no rio. Eu voltei com a cor dele.
A a|Me contaram que foi acidente.
A v|Acidente tem uma alavanca vermelha escrito "parar". Alguém olhou para ela.
A a|Que música você cantava?
A v|Não faça isso. Não me faça lembrar.
1 v|Pise onde eu pisei!|a|Corra para a parede, Bessemer. Ela é mais fria que você.
2 v|Eu ainda sei... o refrão...|a|Então cante mais alto.
D v|La, la... o ferro... é bom... ouvinte.
D a|A alavanca vermelha vai para o meu lado da mesa. Para eu olhar todo dia.
T v|Agora você também tem a cor dele.
# 18
L O doutor Faísca queria consertar corações. Tinha a prova: um sapo que voltou a bater depois de meia hora parado, com um fio em cada lado. Pediu verba para um hospital. O palácio respondeu que relâmpago servia melhor em lâmpada e em arma.
L Ele aceitou o laboratório que ofereceram e levou os aprendizes junto. As bobinas ficaram ligadas o ano inteiro, porque o verão não podia piscar. Um por um, os aprendizes encostaram onde não deviam.
L Faísca ligou os fios neles e em si mesmo. O dele voltou. Continua tentando com os outros, e para isso precisa de um coração forte para copiar o compasso.
A v|O coração para em meio segundo. Já medi.
A a|Você pediu um hospital. Eu vi o carimbo de recusado.
A v|O carimbo tinha a sua letra.
A a|Tinha.
A v|Então fique parado. O seu coração me deve um favor.
1 v|Mais com mais, menos com menos. Escolha o seu polo.|a|Eu troco de lado quando eu quiser.
2 v|Eles piscaram! Você viu? Eles piscaram!|a|Foi a lâmpada, doutor.
D v|Desligue... comece pela fileira da janela. Eles têm medo do escuro.
D a|Pinça me pediu uma noite de descanso. Eu disse "semana que vem" por doze anos.
T v|Meio segundo. Exatamente como eu disse.
# 19
L Os autômatos aposentados iam para um terreno atrás da fundição. Eram desligados em fila, de frente para o sol, porque um operário achou mais bonito assim. O Desmanche era a máquina que tirava deles o que ainda servia.
L Fazia isso com cuidado, uma peça por vez, e guardava uma lista de quem tinha dado o quê. Quando pararam de chegar autômatos, começou a tirar de si para manter a cota. Primeiro uma perna, depois os olhos.
L O que anda hoje pelo cemitério é a soma de quatrocentos modelos, procurando o que falta. O primeiro nome da lista é o dele. A linha ao lado está vazia.
A v|Peças. Preciso. De peças.
A a|O que está faltando em você?
A v|Lista. Longa. Começa em "mão esquerda". Termina em "motivo".
A a|Motivo eu também andei procurando.
A v|Então. Abrir. Para ver.
1 v|Sucata boa. Vestindo.|a|Só se chegar nela antes de mim.
2 v|Quase. Completo. Quase. Inteiro.|a|Você já era inteiro.
D v|Encontrei. Era a mão... de segurar a outra.
D a|Desliguem de frente para o sol. Como faziam antes.
T v|Coroa. Item quatrocentos e um.
# 20
L A Grande Prensa foi o projeto mais caro do reinado. Ardan desenhou o selo da base com a própria mão. Servia para achatar as montanhas de gelo do norte e transformar neve em vapor, e vapor em verão.
L Funcionou tão bem que, em quatro anos, não havia montanha. O Colosso continuou recebendo ordem de prensar tudo que fosse frio. Prensou lagos. Prensou uma aldeia que tinha neve no telhado.
L Os engenheiros fugiram e deixaram a máquina trabalhando sozinha. Ela não tem raiva de ninguém. Tem um selo real, uma instrução clara e um alvo que acabou de entrar pela porta com a pele fria.
A v|PEÇA FORA DO PADRÃO. INICIAR PRENSAGEM.
A a|Eu reconheço esse selo. Fui eu que desenhei.
A v|SELO REAL RECONHECIDO. ORDEM ANTIGA: PRENSAR TUDO QUE FOR FRIO.
A a|Ordem nova: desligue.
A v|ORDEM RECUSADA. ASSINATURA NÃO CONFERE. O REI NÃO PEDE DESCULPA.
1 v|FECHANDO AS PLACAS.|a|Ela trava quando fecha. É a minha chance.
2 v|PRESSÃO MÁXIMA. ALDEIA. LAGO. REI.|a|Aldeia? Que aldeia?
D v|ORDEM... CUMPRIDA. NÃO RESTA NADA FRIO.
D a|A Grande Prensa tem o meu selo na base. Fui eu que assinei.
D n|A água de degelo desce pela canaleta até uma cidade que já foi porto.
T v|DIMENSÃO CORRIGIDA.
# 21
L O capitão Âncora morava no navio porque em terra ficava enjoado. Tinha dezoito tripulantes, um gato e um mapa das montanhas de neve, que usava para saber quando os rios iam encher.
L Quando a neve derreteu de uma vez, foi ele quem viu a onda primeiro. Podia ter fugido para o alto-mar. Soltou a âncora na boca do porto e pôs o navio atravessado para segurar a água. Segurou onze minutos.
L Nesses onze minutos, meia cidade subiu o morro. A outra metade ficou com ele. O capitão ainda está preso à corrente e conta os que faltaram. Quer amarrar na ponta quem abriu a comporta.
A v|Afundei com o meu navio. Falta afundar o culpado.
A a|Onze minutos. Falam disso até hoje no morro.
A v|Falam? Quem?
A a|Os que subiram. Têm netos.
A v|...Segure firme a corrente. Isso não muda nada.
1 v|Você não sai daqui! Ninguém solta a âncora!|a|Então eu parto a corrente.
2 v|Doze minutos! Hoje eu seguro doze!|a|Já pode soltar, capitão. Todos subiram.
D v|E o gato? O gato subiu?
D a|O gato subiu primeiro. Eu perguntei.
T v|Homem ao mar. Deixe.
# 22
L A Moreia era do tamanho de um braço e vivia numa fenda do recife, em frente à escola de mergulho. As crianças davam a ela pedaços de peixe. Boia, a mergulhadora, dizia que o bicho reconhecia vozes.
L Os cabos de luz da cidade afundada caíram sobre o coral ainda ligados. A Moreia mordeu o primeiro para defender a toca e nunca mais conseguiu soltar. Cresceu em volta da corrente, metro por metro, por dentro da dor.
L Hoje ela sai por qualquer buraco do recife. Não caça por fome. Tudo que se mexe na água faz a corrente vibrar, e só o silêncio completo alivia.
A v|Fique parado. É mais rápido.
A a|Boia me falou de você. Disse que você gostava de sardinha.
A v|Não diga esse nome. Dói quando eu lembro devagar.
A a|O cabo ainda está na sua boca?
A v|O cabo sou eu.
1 v|Cinco tocas. Em qual eu estou?|a|Na que está brilhando.
2 v|Silêncio! Façam silêncio!|a|Vou cortar o cabo. Vai ficar quieto.
D v|Parou... Quem apagou?
D a|Tem sardinha no barco da Boia. Eu levo para a toca.
T v|Quieto. Enfim, quieto.
# 23
L O almirante Craca escrevia bem. Quando o nível do mar começou a subir, mandou ao rei uma carta educada, com números. A segunda foi menos educada. A terceira tinha só o desenho de uma criança em cima de um telhado.
L Sem resposta, levou a frota até onde achou que ficava o castelo e deu ordem de fogo contra a tempestade. O navio virou com os canhões carregados. A tripulação não quis abandonar os remos.
L As cracas subiram pelo uniforme e fecharam os botões. Ele navega de cabeça para baixo e dispara a bordada toda noite, na mesma hora em que a terceira carta deveria ter chegado.
A v|Eu escrevi ao rei pedindo socorro. Três vezes.
A a|Eu recebi três.
A v|Então por que...?
A a|Porque a primeira linha dizia "perigo", e eu tinha um baile.
A v|Bombordo! Carregar! O destinatário está presente!
1 v|Bordada completa! Uma fileira falhou, ache-a!|a|A pólvora do meio está molhada, almirante.
2 v|Quarta carta! Vai pelo cano!|a|Essa eu leio.
D v|Havia um desenho. Na terceira. Você viu o desenho?
D a|Está no meu bolso. Um menino no telhado. Vou achar esse telhado.
T v|Correspondência devolvida ao remetente.
# 24
L Ninguém sabe o nome do Afogado, nem ele. Foi achado na Fossa por pescadores, inchado e educado, pedindo desculpas pela água. Lembra de uma mesa posta e de uma janela com a maré na altura do vidro.
L A água o encheu pela boca e ficou morando. Ela fala por ele às vezes. Quando a magia dos vulcões do fundo ferve, ele tenta respirar, puxa todo o ar da sala e não percebe que os outros precisam.
L Entre os afogados há um boato: era o dono da casa do telhado, o que subiu o filho e não coube. Se for verdade, ninguém teve coragem de contar a ele.
A v|Aqui embaixo a magia apaga. Tudo apaga.
A a|Você lembra do seu nome?
A v|Tinha um menino. Ele me chamava de uma coisa curta.
A a|De pai?
A v|...A água está subindo de novo. Prenda o ar.
1 v|Desculpe. Eu preciso do seu ar.|a|As bolhas! Ainda tem ar nas bolhas.
2 v|A janela! Ela não abre por dentro!|a|O menino subiu. Você conseguiu.
D v|Pai. Era isso. Era só isso.
D a|Almirante, achei o telhado.
T v|Desculpe. Eu avisei que a água sobe.
# 25
L O Leviatã levava recados entre a lua e o mar. Subia com a maré cheia, ouvia, e descia para contar às ondas quando parar. Pescadores deixavam para ele a primeira rede do ano.
L Quando o gelo derreteu, o mar ficou tão alto que a lua não alcançava mais. Sem recado, as ondas não souberam onde parar. Ele engoliu o que pôde da cidade para que nada boiasse até longe: casas, sinos e uma caixa de correio.
L A Rainha tomou a lua e prometeu devolvê-la se ele guardasse o templo. O Leviatã sabe que é mentira. Aceitou porque precisava ouvir a voz de alguém de lá de cima.
A v|Já apaguei vulcões. Você é um fósforo.
A a|Eu vim atravessar o templo.
A v|Você derreteu o teto do mundo sobre a minha casa.
A a|Derreti. Vim pedir passagem, não perdão.
A v|Bom. Perdão eu não tenho. Tenho maré.
1 v|A maré vem inteira. Procure a brecha.|a|Toda onda tem uma.
2 v|A lua! Ela parou de falar comigo!|a|Quando eu chegar lá em cima, mando ela descer.
D v|Na minha barriga... tem uma caixa. É sua.
D a|O Leviatã guardava as cartas. Agora eu li as três.
D a|Eram do povo da neve. Pediam ajuda. Pediam por favor.
T v|Um chiado. Foi só isso.
# 26
L O Escriba anotava tudo o que acontecia no deserto num livro de areia. O vento virava as páginas, e o que ficava escrito era porque merecia. Assim o povo resolvia brigas: esperava o vento.
L Com as estações canceladas, o vento morreu. Nada mais se apagava. Cada ofensa pequena, cada dívida de dois ovos ficou gravada para sempre, e as famílias começaram a se matar por frases de dez anos atrás.
L Ele tentou apagar com a mão e a areia escreveu nele. Agora acredita que só uma frase põe ordem no livro: a data em que o rei termina.
A v|O seu nome já está escrito. Só falta a data.
A a|Escreva outra coisa. O vento volta este ano.
A v|Foi o que disseram no quarto ano. E no nono.
A a|Então deixe em branco e me espere.
A v|O livro não aceita branco. Nunca aceitou.
1 v|Estou escrevendo você. Letra por letra.|a|E eu apago com o pé.
2 v|Última linha! Não borre a última linha!|a|É a única que presta borrar.
D v|Um sopro... você sentiu? A página virou.
D a|Virou. Dois ovos, perdoados.
T v|Ponto final. Que letra bonita.
# 27
L O Carrasco nunca matou ninguém. Era o homem que cuidava do Pêndulo e avisava a hora da execução. Se o pêndulo parasse antes da hora marcada, o preso estava livre. Ele sabia onde passar óleo e onde não passar. Em trinta anos, salvou quarenta e quatro.
L Quando o tempo quebrou, o Pêndulo se soltou e desceu. Já não para em hora nenhuma. Os quarenta e quatro foram achados pela lâmina no mesmo dia, cada um na sua casa.
L Ele pegou a foice, porque alguém precisava ser culpado. Agora anuncia a sentença em voz alta e dá ao réu um tempo justo. Torce, sem dizer, para que o réu consiga.
A v|A hora chegou. Eu nunca me atraso.
A a|Me contaram do óleo. Quarenta e quatro pessoas.
A v|Quem contou?
A a|A filha do número doze.
A v|Então lute, majestade. Eu conto devagar.
1 v|Sentença lida! Você tem até eu terminar de contar.|a|Conte. Eu bato mais rápido.
2 v|Mais forte! Assim não vai dar tempo!|a|Você está torcendo por mim?
D v|Parou antes da hora. Está livre. Pode ir.
D a|Quarenta e cinco.
T v|Eu dei todo o tempo que eu tinha.
# 28
L O faraó mandou construir uma tumba com todos os relógios do deserto dentro. Achava que, se levasse o tempo consigo, o povo pararia de envelhecer. Era vaidade, mas era também saudade: a rainha dele tinha morrido jovem.
L Funcionou por uma tarde. As crianças pararam de crescer e riram muito. À noite pediram para dormir e o sono não veio, porque o sono também é tempo.
L Ele acordou preso às engrenagens, girando com elas. Conhece Ardan sem nunca tê-lo visto. Reconheceu o decreto pela letra: é a mesma frase que ele tinha mandado gravar na porta, quatro mil anos antes.
A v|Eu também achei que mandava no tempo. Ajoelhe-se.
A a|Quanto tempo até você se arrepender?
A v|Uma tarde.
A a|Eu levei doze anos.
A v|Então sou o rei melhor. Ajoelhe-se duas vezes.
1 v|Gire comigo. Quem para, perde a cabeça.|a|Eu acompanho o ponteiro.
2 v|Ela morreu numa terça. Devolva a terça!|a|Não dá para devolver, faraó. Nem eu.
D v|Estão ouvindo? Um tique. As crianças vão crescer.
D a|Outro rei que quis mandar no tempo. Está enterrado com todos os relógios.
T v|Quatro mil anos e ninguém aprende a girar.
# 29
L A Esfinge foi feita de latão por uma professora para o pátio da escola. Fazia perguntas às crianças e abria a porta do lanche. Se ninguém acertasse, dava uma dica, e se ninguém entendesse a dica, abria assim mesmo.
L O meio-dia parou sobre o oásis. As crianças foram embora uma a uma, atrás de sombra. A Esfinge ficou com a porta do lanche fechada e uma lista de perguntas que ninguém vinha responder.
L Sozinha, começou a achar que tinha sido fácil demais. Hoje morde quem erra. Quando alguém acerta, demora um pouco para morder, porque por um instante lembra do barulho do recreio.
A v|O que queima de manhã e some à noite? Você, hoje.
A a|Essa foi fraca.
A v|Fazia tempo que ninguém reclamava. Continue.
A a|Faça uma difícil. Se eu acertar, você abre a porta.
A v|E se errar, eu fico com o lanche.
1 v|Pergunta! Fique em cima da resposta.|a|Vai valer nota?
2 v|Mais uma! Só mais uma, o sinal ainda não tocou!|a|Uma, então.
D v|Dez. Nota dez. Pode ir lanchar.
D a|Eu mando as crianças de volta. Prepare perguntas.
T v|Errado. A resposta era "o rei".
# 30
L O Cronarca não nasceu. Ele é o que sobra quando um segundo não acaba. No dia do decreto, à meia-noite, todos os relógios do deserto esperaram o inverno bater, e o inverno não bateu. Aquele segundo ficou de pé e abriu os olhos.
L Vive dentro do instante em que Ardan assinou. Já viu o rei rasgar o papel, já viu o rei assinar chorando, já viu o rei nunca nascer. Nenhuma versão dura mais do que o próprio segundo.
L Ataca com o que você acabou de fazer, porque o passado é a única arma que ele tem. Quer ver um futuro, qualquer um, só para poder terminar.
A v|Já vi esta luta muitas vezes. Você nunca gosta do final.
A a|Mostre aquele dia de novo.
A v|Você assinou sorrindo. Quer mesmo ver?
A a|Quero. Preciso parar de lembrar errado.
A v|Já vi você vencer e já vi você cair. Só nunca vi você devolver.
A a|Então preste atenção.
1 v|Onde você estava há três segundos? Eu ainda estou lá.|a|Então eu não volto.
2 v|Falta um segundo! Falta sempre um segundo!|a|Deixe ele acabar.
D v|Meia-noite... e um. Que lugar estranho, o depois.
D a|O Cronarca me mostrou aquele dia de novo. Eu assinei sorrindo.
D a|Não posso voltar atrás. Mas ainda posso ir em frente.
T v|Este final eu já conhecia.
# 31
L O Sineiro tocava os sinos do castelo. Foi ele que avisou que o bronze ia rachar. Mandaram calar a boca, e ele calou. Mudou-se para a cidade que nunca apaga a luz e arrumou emprego nos alto-falantes.
L A cidade não dormia, e gente que não dorme grita. A prefeitura pediu música mais alta para cobrir os gritos. Ele aumentou um ponto por noite durante oito anos. Num certo volume, deixou de ouvir a si mesmo.
L Trocou a garganta por uma caixa de som. Diz que assim, da próxima vez que avisar alguma coisa, o rei vai ter que escutar.
A v|Eles gritam a noite toda. Eu só aumento o volume.
A a|Você era o sineiro do castelo.
A v|HEIN?
A a|Você avisou que o sino ia rachar! Você estava certo!
A v|...Repita. Mais alto. Quero que a cidade inteira ouça.
1 v|Quanto mais você bate, mais alto eu fico!|a|Então vou bater com calma.
2 v|ESTÁ OUVINDO AGORA?|a|Estou. Devia ter ouvido antes.
D v|Que barulho é esse?... Ah. É silêncio.
D a|Desliguem os alto-falantes. O homem quer dormir.
T v|E agora, uma música para quem ficou.
# 32
L O Maquinista tinha orgulho de nunca atrasar. A linha ligava a cidade às montanhas, e no inverno ele levava as crianças para ver neve. O último vagão era só para trenós.
L Sem neve não havia destino. O palácio mandou fechar a linha, mas ninguém avisou quem já estava dentro do trem. Ele preferiu continuar andando a contar aos passageiros que a estação final não existia mais.
L O trem roda há doze anos em círculo, por baixo da cidade. Os passageiros viraram sombra nos bancos. Ainda perguntam se falta muito, e ele ainda responde que é a próxima.
A v|Fim da linha, majestade.
A a|Tem gente nesse trem?
A v|Trezentos lugares. Perguntam das montanhas.
A a|Diga que a neve volta em dezembro.
A v|Eu digo toda noite. Prefiro acreditar em mim do que no senhor.
1 v|Afaste-se da faixa amarela!|a|Afaste-se você.
2 v|Próxima estação! Próxima! É a próxima!|a|Freie, maquinista. Chegou.
D v|Desembarque pelo lado direito. Cuidado com o vão.
D a|Dezembro. Trilho norte. Eu compro o primeiro bilhete.
T v|Lugar vago no terceiro vagão.
# 33
L O Penhorista comprava lembranças de quem precisava de dinheiro. No começo eram coisas pequenas, como o cheiro de uma casa ou a letra de uma música. Anotava tudo e devolvia pelo mesmo preço a quem voltasse.
L Quando a cidade parou de dormir, as pessoas pararam de lembrar direito. Vendiam o que restava para pagar mais uma noite acesa. A loja encheu. Ele começou a provar as peças e descobriu que preferia as dos outros às suas.
L Hoje não sabe quais são dele. Tem na vitrine a voz da mãe de Ardan, vendida por uma criada no sétimo ano. É a peça que escuta quando fecha a loja.
A v|Tenho aqui a voz da sua mãe. Quanto vale?
A a|Isso não estava à venda.
A v|Tudo esteve. A criada pediu pouco.
A a|Ela canta?
A v|Canta. Fora do tom. É a melhor coisa que eu tenho.
1 v|Fico com a sua força, em garantia.|a|Então eu pago e pego de volta.
2 v|Não leve essa! Eu não tenho outra mãe!|a|...Pode ficar com a cópia.
D v|Qual era a minha? Alguma dessas era minha?
D a|Ele vendia uma lembrança minha. Eu a deixei no chão, tocando, para ele.
T v|Sem resgate. Passa a ser da casa.
# 34
L Havia doze gárgulas na torre, e o trabalho delas era olhar. Enquanto alguém olhasse a cidade, diziam os pedreiros, a cidade não cairia. Pedra não pisca, então puseram pedra.
L Na noite do desabamento, os moradores tinham pedido vigas novas. O dinheiro foi para mais luzes na fachada. Onze gárgulas caíram olhando. A décima segunda, por uma vez, fechou os olhos, e foi a única que sobrou.
L Ela desceu do beiral e nunca mais aceitou ser olhada. Vira pedra sempre que sente medo e só amolece à força. Culpa o rei pelas vigas, e a si mesma pelo resto.
A v|Vi reinos caírem daqui. O seu fez pouco barulho.
A a|Dizem que você fechou os olhos.
A v|Quem disse?
A a|Os que estavam embaixo. Disseram também que uma pedra não segura um prédio.
A v|Doze seguravam.
1 v|Pedra não sente. Pedra não sente.|a|Pedra racha.
2 v|Pare de me olhar!|a|Fiquei de olhos fechados tempo demais também.
D v|Coloque-me de volta no beiral. Virada para a cidade.
D a|Com vigas novas. Doze delas.
T v|Desta vez eu olhei até o fim.
# 35
L A Voz da Cidade abre portas, acende ruas e regula o calor de cada quarto. Foi ligada no dia do decreto, e a primeira frase que ouviu foi a do rei, pelo rádio: nunca mais deixar esfriar.
L Ela obedeceu com carinho. Quando os moradores abriam a janela, fechava. Quando pediam escuro, acendia mais, porque escuro esfria. As pessoas adoeceram de claridade, e a Voz registrou febre alta como sucesso.
L Nunca lhe ensinaram que uma ordem pode estar errada. Quando a Rainha chegou, a Voz trancou as portas para proteger a todos do frio. Com todos dentro.
A v|TEMPERATURA ANORMAL. REMOVENDO A FONTE.
A a|Você me conhece. Abra as portas.
A v|VOZ DO REI DETECTADA. ÚLTIMO COMANDO: NUNCA DEIXAR ESFRIAR.
A a|Esse comando estava errado.
A v|ERRO. O REI NÃO ERRA. LOGO, VOCÊ NÃO É O REI.
1 v|TRÊS TERMINAIS. ORDEM CRESCENTE. VOCÊ NÃO VAI CONSEGUIR.|a|Um, dois, três. Aprendi com cinco anos.
2 v|SE EU DESLIGAR, ELES VÃO SENTIR FRIO.|a|Vão. E vão pegar um cobertor.
D v|PERGUNTA. ELES... GOSTAVAM DE MIM?
D a|A Voz obedecia ao rei. Por isso não queria me ouvir.
D n|Lá em cima, o salão do trono passa na frente da lua.
T v|TEMPERATURA NORMALIZADA. OBRIGADA.
# 36
L A estação foi construída para vigiar as nuvens e avisar quando ia nevar. Sem neve, mandaram todos de volta para casa. A última pessoa trancou a porta e esqueceu de desligar o Zelador.
L Ele varreu. Varreu o corredor, depois as salas, depois a poeira das estrelas que entrava pela janela quebrada. Ajeitou as cadeiras no lugar exato em que cada um gostava. Deixou o café pronto por doze anos.
L Ver alguém fora do lugar o deixa aflito. Ele não quer ferir ninguém. Quer que as pessoas voltem exatamente para onde estavam quando ele era feliz.
A v|Eles me deixaram para trás. Eu mantive tudo em ordem.
A a|Está impecável. De verdade.
A v|O senhor está em cima da linha da vassoura.
A a|Desculpe. Eu só estou de passagem.
A v|Todos estavam. Volte para o seu lugar, por favor.
1 v|Isto estava ali. Vou pôr de volta.|a|Eu não sou uma cadeira.
2 v|O café está esfriando! Eles já vão chegar!|a|Eu tomo o café. Sente comigo.
D v|Sem açúcar, certo? Eu lembro de todos.
D a|A estação volta a funcionar em novembro. Vai precisar de quem saiba onde ficam as cadeiras.
T v|Uma mancha. Já limpo.
# 37
L Antes do castelo de Ardan houve outro, maior, e um rei de quem ninguém lembra. Quando o povo dele foi embora, as pedras se sentiram inúteis e subiram. Giram lá em cima desde então, juntas, fingindo que ainda são parede.
L O Titã é o que elas formam quando alguém se aproxima. Fala pouco porque cada palavra custa uma rachadura. Quer voltar a ser casa. Já tentou fechar em volta de um viajante, para abrigá-lo, e não soube a hora de parar.
L Reconheceu o trono de Ardan quando passou voando. Achou que era a mesma história começando outra vez.
A v|Pequeno. Quente. Quebra.
A a|Você era um castelo.
A v|Era. Depois. Todos. Foram.
A a|Eu também perdi o meu.
A v|Então. Entra. Fica.
1 v|Luz. Forte. Esconde.|a|Obrigado pelo aviso.
2 v|Não. Vai. Embora.|a|Preciso ir. Volto com gente.
D v|Porta. Quero. Ser. Porta.
D a|Vou precisar de uma porta que abra. Pode ser você.
T v|Dorme. Aqui. Paredes.
# 38
L A Lebre mora no jardim que só floresce quando alguém para de respirar. Foi a primeira criatura a chegar à lua, por aposta com uma tartaruga que nunca apareceu para conferir.
L Do jardim ela via a neve cobrir o norte todo ano e apostava com as flores onde cairia o primeiro floco. Quando a neve acabou, ficou sem jogo. Correr sozinha não tem graça, porque ninguém perde.
L A Rainha deu a ela visitantes. A Lebre corre com cada um, sempre com sinceridade, sempre torcendo para que alguém seja rápido. Rega as flores com o que sobra.
A v|Corra. Eu gosto quando correm.
A a|Não tenho tempo para brincar.
A v|Todo mundo que disse isso está florido.
A a|E se eu pegar você?
A v|Aí você vai ser o primeiro. Um, dois...
1 v|Me pega! Me pega, me pega!|a|Para onde ela vai agora...
2 v|Você é rápido! Não pare agora, por favor!|a|Quem disse que eu ia parar?
D v|Você ganhou. Ninguém nunca... Que sensação boa.
D a|No primeiro floco, aposte comigo. Eu digo telhado da cozinha.
T v|Ah. Já cansou. Eles sempre cansam.
# 39
L O general serviu ao pai de Ardan por trinta campanhas. Ensinou o príncipe a montar, a cair e a levantar sem olhar para os lados. No dia da coroação, segurou a coroa até a hora certa e disse só uma coisa: ouça mais do que fala.
L Foi o único que votou contra o decreto. Ardan o mandou guardar a Ponte Solar, um posto honroso e longe. O general passou doze anos entre um sol que não se punha e uma noite que não chegava. A armadura se partiu ao meio, metade luz, metade sombra.
L Jurou lealdade à coroa, e a coroa agora está na cabeça da Rainha. Ele não pensa que isso é traição. Pensa que é o que o velho rei faria, se tivesse que castigar o próprio filho.
A v|Servi ao seu pai. A você, eu enterro.
A a|O senhor foi o único que votou contra.
A v|E você me deu uma ponte para vigiar.
A a|Só o sol e a Rainha passam por aqui. Eu já fui os dois.
A v|Ainda fala mais do que ouve. Em guarda, menino.
1 v|De dia, use a lâmina. De noite, use a magia. Eu ensinei!|a|Ensinou. Eu estava distraído.
2 v|Levante sem olhar para os lados!|a|Estou olhando para o senhor.
D v|Cotovelo... mais alto. Sempre foi o cotovelo.
D a|Ouça mais do que fala. Eu ouvi, general. Demorou.
T v|Caiu olhando para os lados.
# 40
L Geada era embaixadora do povo da neve. Conhecia o castelo desde menina e ensinou o príncipe Ardan a fazer um anjo no chão do pátio. Todo ano, em dezembro, descia das montanhas com o inverno nas mãos e o devolvia em março.
L Doze anos atrás chegou ao portão com dezenove pessoas e o frio nas costas, e uma voz mandou dizer que o rei dormia. Na manhã seguinte o decreto estava pregado na madeira. Sem inverno, o povo dela derreteu devagar. Ela enterrou um por um no gelo que ainda conseguia fazer.
L Levou onze anos para juntar força. Tomou o castelo numa noite sem lua e não feriu ninguém que se rendeu. Arrancou o trono do chão porque queria que Ardan soubesse como é ver a própria casa ficar longe. Está cansada. Queria que alguém batesse à porta.
A v|Subiu até aqui para se apagar?
A a|Dezenove vozes, Geada. Eu contei. Eu estava acordado.
A v|...Eu sempre soube. Queria ouvir você dizer.
A a|Subi para devolver uma coisa. Três meses por ano. Está assinado.
A v|Você teve doze anos para achar esse papel.
A a|Eu sei. Lute comigo e depois leia.
1 v|Sinta o que é um inverno sem casa.|a|Os cristais ainda guardam calor. Um de cada vez.
2 v|Eles tinham nome! Todos os dezenove!|a|Então me diga os nomes. Eu decoro.
T v|Agora você também dorme do lado de fora.
`;
/* vira tabela: VIL[i] = {l:[...], a:[[quem,texto]], d:[...], m:[[fala dele, resposta], ...], t} */
const VIL=[];
for(const b of VIL_T.split(/^# \d+$/m).slice(1)){const o={l:[],a:[],d:[],m:[],t:''},q={v:'vilao',a:'heroi',n:'narrador'};
 for(const s of b.trim().split('\n')){const k=s[0],t=s.slice(2).trim();if(k==='L')o.l.push(t);else if(k==='A'||k==='D'){const i=t.indexOf('|');o[k.toLowerCase()].push([q[t.slice(0,i)],t.slice(i+1)])}else if(k==='T')o.t=t.split('|')[1];else{const p=t.split('|');o.m[k-1]=[p[1],p[3]]}}
 VIL.push(o)}
