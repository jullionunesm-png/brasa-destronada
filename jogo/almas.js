/* Groundless King: o jeito de cada vilão lutar. ALMA[i] vale para a fase i+1.
   t jeito dele, em uma frase (tela Vilões); v velocidade; d distância que prefere; cd pausa entre ataques (1 é a normal);
   c sequências próprias, da mais simples à mais longa; l resposta quando você foge; x o que ele diz: quando acerta você, quando é aparado e quando você corre.
   Letras das sequências: c corte, r corte rápido, C corte pesado e atrasado, R varrida vermelha, d investida dourada, D investida vermelha longa,
   s salto, a anel dourado, t leque de tiros, o tiros em roda, g agarrão vermelho, f finta e corte, p recuo, _ pausa. */
const ALMA=[
 {t:'Bruto e impaciente. Bate pesado e sempre termina com um golpe atrasado.',c:['c_C','ccC','dcR'],l:'d',x:['Carne boa.','Faca escorregou!','Volta pro balcão!']},
 {t:'Metódico. Repete a mesma conta: dois golpes, uma pausa, mais um.',v:.85,d:2.6,c:['cc_c','cc_cR','acc_C'],l:'t',x:['Perda registrada.','Erro de estoque.','Item fora do lugar.']},
 {t:'Traiçoeiro. Finge o golpe e bate em quem apara cedo.',d:3,c:['fr','cfr','pdfr'],l:'t',x:['Vou anotar esse grito.','Isso fica entre nós.','Fuja. Eu conto depois.']},
 {t:'Cansado. Golpes lentos e enormes, com bastante pausa depois.',v:.8,cd:1.35,c:['C_R','CaC','sCR'],l:'s',x:['Queimou? Desculpe.','Bom. Mais forte.','Fique. Aqui é quente.']},
 {t:'Solene. Ataca no compasso: um, dois, três.',c:['c_c_C','a_a_C','s_s_a'],l:'s',x:['Uma badalada.','Fora do tom!','O som alcança você.']},
 {t:'Vaidosa. Recua para admirar o estrago e volta de repente.',d:3.2,c:['cpd','ccpd','rrpdR'],l:'td',x:['Esse roxo combina.','Borrou a minha tela!','Fique no quadro.']},
 {t:'Teimoso. Quase não anda e agarra quem encosta.',v:.7,d:2,c:['cg','ccg','aCg'],l:'o',x:['Entrada negada.','A tranca cedeu!','Por aí não tem saída.']},
 {t:'Cuidadoso. Prepara cada golpe devagar e nunca corre.',d:3.8,cd:1.1,c:['t_C','ot_C','at_R'],l:'ot',x:['Trincou.','Cuidado com o vidro!','O sopro vai longe.']},
 {t:'Provocador. Finge, espera, e finge outra vez.',d:3,c:['ffr','fcfr','ffrR'],l:'tt',x:['A plateia adorou!','Quem cortou o fio?','O palco acaba aí.']},
 {t:'Luta como você. Sequências curtas e nenhuma pausa sobrando.',c:['ccr','dccr','prrC'],l:'d',x:['Eu faria igual.','Essa eu conhecia.','Nós sempre fugimos.']},
 {t:'Investe sem pensar. Depois do bote, as costas ficam livres.',v:1.15,c:['dd','ddR','Ddd'],l:'D',x:['Caiu no buraco!','A minha casca!','Eu cavo mais rápido!']},
 {t:'Militar. Golpes na mesma cadência e uma ordem no final.',c:['cccR','cccC','occcR'],l:'tt',x:['Acerto confirmado.','Reagrupar!','Desertor!']},
 {t:'Sem pressa. Espera você se mexer para bater.',v:.75,cd:1.35,c:['_C','__CR','_CsC'],l:'s',x:['Sete palmos.','Ainda não é a hora.','Todos voltam para mim.']},
 {t:'Nervosa. Ferroa, recua e ferroa de novo.',v:1.25,d:3.4,c:['dpd','dpdpd','rrpdd'],l:'td',x:['Ferrão!','Protejam a colmeia!','As minhas filhas acham você.']},
 {t:'Furiosa de sono. Golpes largos que demoram a acabar.',v:.7,c:['CRC','CaRC','sRCRC'],l:'sa',x:['Durma.','Me deixe dormir!','As raízes vão atrás.']},
 {t:'Autoritário. Bate no chão para obrigar você a se mexer.',c:['sc','scsC','sscR'],l:'s',x:['Produção em dia.','Quem parou a esteira?','Falta não justificada!']},
 {t:'Descontrolado. Quanto mais ferido, mais varre a sala.',c:['RcR','dRcR','dRdRC'],l:'D',x:['Derrete!','Esfriou. Não!','O metal corre até você!']},
 {t:'Curioso. Testa você com tiros antes de chegar perto.',d:4,c:['tc','ttrr','otrrC'],l:'tt',x:['Reação interessante.','Anote: ele apara.','O paciente fugiu da maca.']},
 {t:'Ganancioso. Agarra tudo o que fica ao alcance.',c:['gc','cgR','scgR'],l:'Ds',x:['Peça nova!','Soltou um parafuso!','Volta, sucata!']},
 {t:'Máquina. Pancada enorme, pausa fixa, pancada enorme.',cd:1.2,c:['s_s','s_sR','s_s_sa'],l:'s',x:['PEÇA PRENSADA.','FALHA NO EIXO.','PEÇA FORA DA ESTEIRA.']},
 {t:'Paciente. Agarra você e bate uma vez só, bem forte.',c:['gC','cgC','RgC'],l:'D',x:['Ao fundo!','Cabo solto!','O porto é aqui!']},
 {t:'De emboscada. Recua, espera e dá o bote.',v:1.15,d:4,c:['pD','cpD','pDpD'],l:'D',x:['Sssaboroso.','Os meus dentes!','Eu sinto a água mexer.']},
 {t:'Orgulhoso. Nunca recua e gira para varrer tudo em volta.',v:.8,c:['cR','ccRR','aRRC'],l:'a',x:['Homem ao mar!','Rombo no casco!','Covardia a bombordo!']},
 {t:'Triste. Erra de propósito o primeiro golpe e acerta o segundo.',v:.85,c:['_fr','f_C','f_CR'],l:'o',x:['Eu avisei na carta.','Obrigado.','Ele também correu.']},
 {t:'Ataca como o mar: três ondas, uma folga, e mais três.',c:['ccR_c','aaR_dd','ssR_aaC'],l:'Da',x:['A maré leva.','A maré volta.','Não existe margem.']},
 {t:'Preciso. Ataca pouco e de longe, sempre onde você vai estar.',d:4.4,c:['t_d','tdt','tdR_t'],l:'tt',x:['Está escrito.','Errei uma letra.','Já escrevi onde você para.']},
 {t:'Frio. Um golpe só, muito atrasado. Quem se adianta perde a cabeça.',v:.85,cd:1.15,c:['_C','_C_C','R__C'],l:'s',x:['Sentença cumprida.','Recurso aceito.','Ninguém foge da lista.']},
 {t:'Soberbo. Primeiro agarra, só depois bate.',c:['gR','cgR','agRC'],l:'D',x:['Ajoelhe.','Quem ousou?','Volte para a fila.']},
 {t:'Enigmática. O tempo entre os golpes nunca é o mesmo.',c:['c_rC','r_C_r','Cr_rR'],l:'to',x:['Resposta errada.','Resposta certa.','Fugir não é resposta.']},
 {t:'Diz que já viu esta luta. Dois golpes rápidos e um muito depois.',c:['r__r','rr__C','r__rC__r'],l:'tD',x:['Eu vi isso ontem.','Isso eu não vi.','Daqui a pouco você volta.']},
 {t:'Surdo e alegre. Ataca sem compasso nenhum.',c:['c__rr','a_ra','rr__aC'],l:'a',x:['O quê? Acertei?','Fale mais alto!','Volte, não ouvi!']},
 {t:'Pontual. Passa reto, vira e passa outra vez.',v:1.1,c:['DD','DcD','DDD'],l:'D',x:['Passageiro a bordo!','Descarrilou!','O trem sempre alcança.']},
 {t:'Negociante. Finge, recua e cobra caro de quem se cura.',c:['cfr','pdg','tpdgR'],l:'t',x:['Fico com isso.','Vamos negociar!','A dívida corre junto.']},
 {t:'Imóvel até atacar. Depois cai de cima, sem parar.',v:.9,c:['sR','ssR','ssCs'],l:'s',x:['Pedra não sente.','Lascou!','Do alto eu vejo tudo.']},
 {t:'Calculista. Enche o espaço de tiros e espera você errar.',d:4.2,c:['oc_C','tocC','oatRC'],l:'to',x:['ERRO DO USUÁRIO.','ENTRADA INVÁLIDA.','ROTA DE FUGA BLOQUEADA.']},
 {t:'Caprichoso. Varre largo, recua e varre de novo.',c:['RpR','RpRc','RRpdR'],l:'D',x:['Mancha removida.','Sujou o meu uniforme!','Vou limpar aí também.']},
 {t:'Lento e carente. Cada golpe pesa, e depois ele não solta.',v:.65,cd:1.15,c:['sCs','CgC','sCsCg'],l:'s',x:['Fica.','Ai. Forte.','Não. Vai.']},
 {t:'Brincalhona. Corre em volta e só para na hora de chutar.',v:1.4,d:3.6,c:['dpdd','ddpd','dpddpdd'],l:'dd',x:['Peguei!','Ei, trapaça!','Isso, corre!']},
 {t:'Três vontades num corpo só: uma avança, outra varre, a terceira espera você relaxar.',v:1.15,d:2,cd:1.6,c:['ddC','dR_g','Dc_dC'],l:'Ds',x:['Morde! Morde!','Caim!','A gente corre mais!']},
 {t:'Sem pressa e sem erro. Quando você decora o tempo, ele muda o tempo.',v:1.15,d:2.6,cd:.75,c:['cc_C','dccRC','pDc_CR','rrr_CaR'],l:'Dt',x:['Mais baixo.','Interessante.','Eu caí nove dias. Posso esperar.']}
];
/* um golpe da sequência */
function* golpeA(e,k,f){const i=ph(),h=.94+i*.004-f*.03;
 if(k==='c')yield*corte(e,{tel:.48*h,r:2.2,ab:2.2,v:8,fim:.03});
 else if(k==='r')yield*corte(e,{tel:.32,r:2.1,ab:1.9,v:9,fim:.02});
 else if(k==='C')yield*corte(e,{tel:.95,r:2.7,ab:2.5,v:12,m:1.4,fim:.14});
 else if(k==='R')yield*corte(e,{tel:.64*h,r:2.7,ab:3.6,v:7,m:1.2,cor:'rubro',fim:.08});
 else if(k==='d')yield*bote(e,{tel:.52,L:clamp(dist(e,G.p)+.6,3,7.5),v:17,fim:.08});
 else if(k==='D')yield*bote(e,{tel:.72,L:12,v:22,m:1.3,cor:'rubro',fim:.16});
 else if(k==='s')yield*salto(e,G.p.x,G.p.y,{tel:.66,r:2,m:1.2,fim:.14});
 else if(k==='a'){encara(e);av(e,{forma:'anel',tel:.52,v:6.8,R:9,dur:1.6,eco:'area'});yield .85}
 else if(k==='t'){encara(e);yield .22;leque(e,3+f,.62,8.6);toca('s');yield .26}
 else if(k==='o'){encara(e);yield .2;roda(e,10+f*2,5.3);toca('s');yield .32}
 else if(k==='g'){/* agarrão: alcance curto, dói muito e segura você */const a=encara(e);texto(e.x,e.y-e.r*2-.9,'AGARRÃO','#ff7a6a',.95);e.mov=corre(e,a,2.2);av(e,{forma:'arco',segue:1,vira:1,ang:a,ab:1.5,r:2.4+e.r*.6,tel:.74,m:1.75,cor:'rubro',eco:'investida',pega:()=>{G.p.lentoT=Math.max(G.p.lentoT,.9);treme(.5)}});yield .66;e.mov=null;yield .34}
 else if(k==='f'){/* finta: arma o golpe, segura, e aí sim bate */encara(e);e.golpeT=.12;toca('dash');texto(e.x,e.y-e.r*2-.8,'...','#ffd98a',.9);yield .34;yield*corte(e,{tel:.4,r:2.3,ab:2.2,v:11,m:1.1,fim:.03})}
 else if(k==='p'){const a=mira(e)+Math.PI+rnd(-.5,.5);e.mov=corre(e,a,13);toca('dash');yield .24;e.mov=null;encara(e);yield .08}
 else yield .34}
/* a sequência inteira: para na hora se ele ficar tonto */
function* combo(e,s){const f=e.fase;if(!'dDspto_'.includes(s[0])&&dist(e,G.p)>3.4)yield*bote(e,{tel:.5,L:Math.min(7,dist(e,G.p)-1.2),v:15,fim:.05});for(const k of s){if(e.stun>0||e.hp<=0)return;yield*golpeA(e,k,f)}yield .42}
const almaDe=e=>e.k===PH().key&&boss(e)?ALMA[ph()]:null;
/* o que ele escolhe fazer agora, lendo como você luta */
function escolheG(e,A){const m=G.mec,f=e.fase,r=m&&m.rea;if(m)m.rea='';
 if(r==='cura')return dist(e,G.p)>4?'D':'dR';if(r==='longe')return A.l;if(r==='esq')return pick(['_C','c_C','p_C']);if(r==='gula')return pick(['pR','aC','R']);
 const L=A.c.slice(0,op.dif?3:2+f);let s=pick(L);if(f>(aperto()>.3?0:1)&&R(100)<40)s+=pick(['_C','pd','R']);return s}
/* ele repara em você: esquiva demais, distância, golpe sem parar e poção */
function falaA(e,m,i){if(m.fa>G.t)return;const A=almaDe(e);if(!A)return;m.fa=G.t+7;e.dz=A.x[i];m.dzF=G.t+2.1}
function passoAlma(m,e,dt){const A=almaDe(e);if(!A)return;const p=G.p;if(e.dz&&G.t>m.dzF)e.dz='';if(e.stun>0)return;
 m.nq=Math.max(0,(m.nq||0)-dt*.55);m.ng=Math.max(0,(m.ng||0)-dt*2.2);if(p.est==='esq'){if(!m.eq)m.nq++;m.eq=1}else m.eq=0;
 if(m.nq>2.6){m.nq=0;m.rea='esq'}
 if(dist(p,e)>7.2){m.lo=(m.lo||0)+dt;if(m.lo>1.9){m.lo=0;m.rea='longe';falaA(e,m,2);if(!e.co)e.cd=Math.min(e.cd,.1)}}else m.lo=0;
 if(m.ng>7&&!e.co){m.ng=0;m.rea='gula';e.cd=0}
 if(!emG()){if(m.tk!==undefined&&G.tok<m.tk){m.rea='cura';if(!e.co)e.cd=0}m.tk=G.tok;if(m.hv!==undefined&&G.hp<m.hv-.3)falaA(e,m,0);m.hv=G.hp}
 const s=p.rip&&!p.rip.esq?1:0;if(s&&!m.rs)falaA(e,m,1);m.rs=s}
/* Lúcifer levanta uma vez */
function voltaV(e){e.vida2=1;cancela(e);e.max*=.5;e.hp=e.max;e.imune=2.9;e.stun=0;e.quebrada=0;e.ps=0;e.fase=2;e.vel=.72;if(G.mec){G.mec.v2=1;G.mec.o=[];G.mec.tn=1}G.golpes=G.golpes.filter(h=>h.heroi);G.balas=G.balas.filter(b=>b.heroi);
 para(.2);devagar(.25,1.1);treme(1);clarao=.4;toca('boss');onda(e.x,e.y,9,'#ffe9a0',.9);faiscas(e.x,e.y-.5,80,['#fff','#ffe08a','#c8302a'],13);
 faixa={q:e.k,t:'Lúcifer',h:'Segunda vida',s:'Cair eu já sei. Aprendi também a levantar.',b:1,a:0,d:3};e.sg=0;e.cd=0;
 e.co=(function*(){yield 1.6;for(let q=0;q<3;q++){av(e,{forma:'anel',tel:q?.12:.6,v:7.2,R:14,dur:2.3,cor:q===2?'ouro':'rubro',vao:q===2?0:mira(e)+rnd(-.9,.9)||.01,eco:'area'});yield q?.7:1.1}yield .5})();e.esp=0}
ART.cerbero=(f,e)=>villain(['Cérbero','fera','halo','foice',255,320],f,e);ART.lucifer=(f,e)=>villain(['Lúcifer','armadura','halo','espada',40,268],f,e);
