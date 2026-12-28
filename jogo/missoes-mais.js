/* Coroa Partida: missões secundárias da v14. Usam o mundo aberto: covis, segredos, memórias, lugares.
   dep: só aparece depois de cumprida outra missão (histórias em três partes); se: condição para aparecer. */
Object.assign(FEITO,{covil:n=>n>1?`Limpe ${n} covis`:'Limpe um covil',segredo:n=>n>1?`Quebre ${n} paredes rachadas`:'Quebre uma parede rachada',lugar:n=>`Visite ${n} lugares fora do caminho principal`,memoria:n=>n>1?`Ache ${n} memórias do rei`:'Ache uma memória do rei',bau:n=>n>1?`Abra ${n} baús de sala secreta`:'Abra um baú de sala secreta'});
const NOVAS_M=[
 /* a guarda que largou as lanças, em três partes */
 {...M_('guarda1','ferrugem','A lança no chão','Majestade. Na noite da queda, eu larguei a minha lança. Carrego isso todo dia. Deixe-me lutar de novo: tome um covil, eu cuido da retaguarda.',{t:'covil',n:1},'Ninguém passou. Desta vez, eu fiquei.')},
 {...M_('guarda2','ferrugem','Chamada geral','Os outros guardas estão espalhados e têm vergonha. Só voltam se virem o rei lutar como antes. Seis contra-ataques.',{t:'aparo',n:6},'Três voltaram. Um deles não conseguiu olhar para o senhor.'),dep:'guarda1'},
 {...M_('guarda3','ferrugem','A guarda de pé','Estamos em formação, majestade. Derrube o vilão desta fase na nossa frente. Os homens precisam ver.',{t:'vilao',n:1},'Guarda, sentido! Esperei doze anos para dar essa ordem.'),dep:'guarda2'},
 /* as cartas do norte, em três partes */
 {...M_('cartas1','bilhete','Quatro envelopes','No fundo da minha bolsa havia quatro cartas do Norte endereçadas ao rei, seladas com gelo. Os guardas levaram as folhas.',{t:'coleta',n:4,x:'folhas congeladas',c:'#bff4ff',i:'gelo'},'"Prezado rei, a neve parou de cair." É a primeira linha das quatro.')},
 {...M_('cartas2','bilhete','A resposta','O senhor nunca respondeu. Antes de escrever, precisa lembrar por quê. Vá até uma memória sua e volte.',{t:'memoria',n:1},'Escrevi o que o senhor ditou: "Eu li. Estou indo." Não há mais o que dizer.'),dep:'cartas1',se:()=>Object.keys(meta.mem||{}).length<16},
 {...M_('cartas3','bilhete','Antes do rei','A resposta tem de chegar ao trono antes do senhor. Abra caminho: três áreas limpas, cada uma em menos de quarenta segundos.',{t:'tempo',n:3},'Entregue em mãos. Ela leu duas vezes e não disse nada. Mas guardou.'),dep:'cartas2'},
 /* a coroa partida, em três partes */
 {...M_('ponta1','tico','A ponta que falta','Eu vi a sua coroa quebrar na queda. A ponta rolou para trás de uma parede rachada. Abra uma.',{t:'segredo',n:1},'Não estava aqui. Alguém chegou antes de nós.')},
 {...M_('ponta2','tico','Quem levou','Um campeão usa a ponta da sua coroa pendurada no pescoço, como troféu. Derrube dois. Um deles é o certo.',{t:'elite',n:2},'O segundo tinha só a corrente. Ele escondeu o resto.'),dep:'ponta1'},
 {...M_('ponta3','tico','Ouro no baú','Está num baú de sala secreta. Fiz um homem confessar. Não me pergunte como.',{t:'bau',n:1},'É ela. Pinça disse que solda quando o senhor recuperar todas as memórias.'),dep:'ponta2'},
 M_('turista','nilo','Fora do mapa','Todo mundo segue em linha reta e morre em linha reta. Visite três lugares fora do caminho e me diga o que há.',{t:'lugar',n:3},'Isso muda o mapa inteiro. Dá para tirar gente por ali.'),
 M_('rachadura','nilo','Parede oca','Quando a parede é oca, o eco muda. Há duas rachaduras por aqui. Abra as duas.',{t:'segredo',n:2},'Eu sabia. Essas passagens são mais velhas que o castelo.'),
 M_('faxina','fuligem','Dois covis','Dois covis por aqui. Sei o que eles fazem com quem entra, porque eu limpei depois. Acabe com os dois.',{t:'covil',n:2},'Está feito. Eu limpo o resto. É o meu trabalho.'),
 M_('novelo','fuligem','Fio vermelho','A gente marca com fio vermelho as portas seguras. Eles arrancaram. Recolha cinco pedaços.',{t:'coleta',n:5,x:'pedaços de fio',c:'#ff5a7a',i:'mais'},'Vou marcar de novo. Se vir uma porta com fio, não a derrube.'),
 M_('lembrar','sininho','A música do rei','Uma memória sua tem uma melodia no fundo. Eu ouvi de longe. Encontre uma e fique em silêncio.',{t:'memoria',n:1},'Era a canção que a sua cozinheira cantava. Eu achava que ninguém mais lembrava.'),
 M_('silencio','sininho','Pausa','Vença uma área inteira sem deixar ninguém encostar em você. Quero ouvir como soa uma luta sem dor.',{t:'ileso',n:1},'Quase não fez barulho. Que coisa estranha e boa.'),
 M_('sociedade','girino','Meio a meio','Sei que há baús escondidos nestas paredes e sei que não vivo para chegar a um. O senhor vive. Abra um.',{t:'bau',n:1},'Eu esperava mais. Trato é trato: esta parte é sua.'),
 M_('propaganda','girino','Rotas seguras','Um mascate vive das estradas. Preciso saber quais ainda servem. Passe por quatro lugares fora do caminho.',{t:'lugar',n:4},'Duas ainda servem. Já é mais do que eu tinha ontem.'),
 M_('chama','brasilda','Lição de magia','Você segura a magia como quem tem medo dela. Seu pai também tinha. Solte: quinze inimigos, só com poderes.',{t:'poder',n:15},'Melhor. O medo é bom. Só não deixe que ele segure a sua mão.'),
 M_('castical','brasilda','Prata da casa','Seis peças de prata do castelo estão com esses homens. Com elas eu compro a saída de uma família.',{t:'coleta',n:6,x:'talheres de prata',c:'#e0e8ff',i:'espada'},'É o bastante para quatro pessoas. Uma vai ter que esperar.'),
 M_('barril','tico','Pavio curto','Eles guardam pólvora no meio dos próprios homens. É um erro. Faça-os pagar por ele seis vezes.',{t:'cenario',n:6},'Contei as seis explosões. Dava para ouvir do porto.'),
 M_('mil','ferrugem','Velhos tempos','Na guerra do Leste o senhor derrubou vinte e cinco numa manhã. Eu estava ao seu lado. Ainda consegue?',{t:'kill',n:25},'Vinte e cinco. O senhor lutava com raiva. Agora luta com cuidado. É melhor.'),
 M_('selo','bilhete','Selos reais','Seis selos reais estão nos bolsos dos guardas da Rainha. Com eles, eles assinam ordens de morte no seu nome.',{t:'coleta',n:6,x:'selos reais',c:'#ff9a5a',i:'evento'},'Seis. Vou derreter todos. Ninguém mais morre com a sua assinatura.')];
for(const m of NOVAS_M){ANDA.push(m);MISS[m.id]=m}
/* a missão pode aparecer agora? */
const podeM=m=>(!m.dep||meta.mfez[m.dep]||(G.mfeitas||[]).includes(m.dep))&&(!m.se||m.se());
