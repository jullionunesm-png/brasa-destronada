/* Coleção de poderes: o que a pessoa já aprendeu (meta.pod, para sempre) e os quatro que ela leva para a fase (meta.build).
   Poder se compra com moedas, vem um a cada nível do herói, raramente de baú, e cada vilão entrega o dele. */
/* preço para comprar, por raridade (valores do usuário). Fusão só se compra: 20.000, e 25.000 as lendárias. Fortalecer segue a tabela antiga (PRECO_N) */
const PODER0=['relampago','dragao'], PRECO_P=[3000,5000,6500,9000,12000], PRECO_F=[20000,25000], PRECO_N=[500,850,1500,2600,4500], CHANCE_B=12;
/* bônus de nível que a fase dá: acompanha a vida dos inimigos */
const bonusF=f=>f>26?2:f>13?1:0;
const temCol=k=>(meta.pod&&meta.pod[k])|0, nivelIni=(k,f=ph())=>Math.min(NMAX,Math.max(1,temCol(k))+bonusF(f));
/* desconto da melhoria Dom antigo */
const descP=()=>meta.own.m_card?.85:1;
const precoF=r=>PRECO_F[r>3?1:0], precoP=k=>Math.round((POW[k].de?precoF(POW[k].r):PRECO_P[POW[k].r])*descP()/10)*10, precoN=k=>Math.round(PRECO_N[POW[k].r]*(.35+.25*temCol(k))*descP()/10)*10;
/* dá para comprar? vilão só entrega vencido; fusão pede os dois ingredientes na coleção */
const faltaP=k=>POW[k].ch!==undefined?'chefe':POW[k].de&&!POW[k].de.every(temCol)?'par':meta.moedas<precoP(k)?'moedas':'';
/* save antigo: ganha os dois do começo e o poder de cada vilão que já venceu. Os dois últimos vilões são novos, precisam ser vencidos */
function acertaPod(){const nova=!meta.pod||typeof meta.pod!=='object';if(nova){meta.pod={};for(let f=0;f<38;f++)if(((meta.rec||{})[f]|0)&1||f<(meta.wmax|0))meta.pod['b'+f]=1}
 for(const k of PODER0)if(!meta.pod[k])meta.pod[k]=1;for(const k in meta.pod)if(!POW[k])delete meta.pod[k];else meta.pod[k]=clamp(meta.pod[k]|0,1,NMAX);
 if(!Array.isArray(meta.build)||!meta.build.length)meta.build=[...PODER0];meta.build=[...new Set(meta.build)].filter(temCol).slice(0,4)}
/* aprende para sempre: novo entra no nível 1, repetido sobe um. Devolve o nível na coleção */
function guardaPod(k,min=0){const a=temCol(k);meta.pod[k]=Math.min(NMAX,Math.max(min||a+1,a));if(!a&&meta.build.length<4&&!meta.build.includes(k))meta.build.push(k);return meta.pod[k]}
const montaPow=f=>meta.build.filter(temCol).slice(0,4).map(k=>({k,l:nivelIni(k,f)}));
/* poder que chega sem tela (baú): usa se tiver espaço, senão fica na coleção */
function ganhaPoder(k,de){const novo=!temCol(k),q=temPow(k);if(q||G.pow.length<4)take('p:'+k);else guardaPod(k);const p=G.p;toca('viva');texto(p.x,p.y-1.8,POW[k].n.toUpperCase(),FAM[POW[k].f].c,1.4);onda(p.x,p.y,3,FAM[POW[k].f].c,.6);
 aviso(`${de}: ${POW[k].n}, ${RAR[POW[k].r].n.toLowerCase()}. ${novo?temPow(k)?'Já está na sua barra.':'Foi para a sua coleção.':'Subiu para o nível '+temCol(k)+'.'}`)}
/* oferta de quando o herói sobe de nível: um poder que falta, um dos seus para fortalecer e um pela sorte */
function sorteiaNivel(){const o=[],bom=k=>!o.includes('p:'+k),tira=L=>{const Q=L.filter(bom);if(!Q.length)return;const q=rolaPeso([...new Set(Q.map(k=>POW[k].r))],r=>chanceR(r)),k=pick(Q.filter(k=>POW[k].r===q));o.push('p:'+k)};
 tira(BASE.filter(k=>!temCol(k)));tira(G.pow.filter(p=>p.l<NMAX).map(p=>p.k));const F=sorteiaFusao();if(F.length)o.push(F[0]);while(o.length<3){const n=o.length;tira(BASE.filter(okPoder));if(o.length===n)break}return o}
/* a fase avançou: os poderes que já estão na barra acompanham */
{const e0=entrar;entrar=function(...a){const r=e0.apply(this,a);if(G&&!G.masm&&G.pow){const b=bonusF(ph());if(G.bf===undefined)G.bf=b;if(b>G.bf){for(const p of G.pow)p.l=Math.min(NMAX,p.l+b-G.bf);G.bf=b;depois(3.6,()=>aviso('Os inimigos daqui são mais fortes. Seus poderes subiram um nível nesta partida.'))}}return r}}
/* no menu e na oficina, a barra da partida de fundo mostra a build escolhida */
const sincB=()=>{if(G&&(G.scr==='hub'||G.scr==='menu'))G.pow=montaPow(Math.min(meta.start,39))};
/* ================= TELA: montar a build e comprar ================= */
let bldF='meus', bldK='';
const podCh=()=>Object.keys(POW).filter(k=>POW[k].ch!==undefined);
const listaB=()=>{const ord=(a,b)=>POW[a].r-POW[b].r||precoP(a)-precoP(b);if(bldF==='meus')return Object.keys(meta.pod).sort((a,b)=>(meta.build.includes(b)-meta.build.includes(a))||POW[b].r-POW[a].r);if(bldF==='fusao')return FUSOES.slice().sort((a,b)=>POW[b].de.filter(temCol).length-POW[a].de.filter(temCol).length||ord(a,b));if(bldF==='viloes')return podCh();return BASE.filter(k=>!temCol(k)&&(!bldK||POW[k].f===bldK)).sort(ord)};
const estadoP=k=>{const i=meta.build.indexOf(k),f=faltaP(k),o=POW[k];if(temCol(k))return i>=0?`<u class="eq">Na barra, espaço ${i+1}</u>`:`<u>Nível ${temCol(k)}</u>`;return f==='chefe'?`<u class="bldTr">Vença ${FOES[PHASES[o.ch].key].n}, fase ${o.ch+1}</u>`:f==='par'?`<u class="bldTr">Falta ${o.de.filter(d=>!temCol(d)).map(d=>POW[d].n).join(' e ')}</u>`:`<u class="pc ${f?'nao':''}">${svg('loja')}${Nu(precoP(k))}${f?`, faltam ${Nu(precoP(k)-meta.moedas)}`:''}</u>`};
const tilB=k=>{const o=POW[k],t=temCol(k),dn=danoP(k,t||1);return`<button data-a="verP" data-v="${k}" class="bldC ${t?'':'falta'} ${meta.build.includes(k)?'on':''}" style="--c:${RAR[o.r].c};--c2:${FAM[o.f2||o.f].c}">${foto_(k)}<p>${raro(o.r)}<b>${o.n}</b><small>${famNm(o.f)}${o.f2?' e '+famNm(o.f2).toLowerCase():''}, ${dn?Nu(dn)+' de dano':'apoio'}</small>${tipoH(k,t||1)}${estadoP(k)}</p></button>`};
const TELA_BUILD=()=>{sincB();const L=listaB(),nCh=podCh().filter(temCol).length;
 const tx={meus:'Escolha até quatro para levar. Toque em um poder para ver o filme, os números e onde colocar.',comprar:'O que você compra é seu para sempre.',fusao:'Fusão só se compra, e só para quem já tem os dois poderes dela.',viloes:'Cada vilão guarda um poder só dele, do mais fraco ao mais forte. Vença a luta e ele é seu.',chances:''}[bldF];
 return`<div class="bldT"><section class="bldS">${[0,1,2,3].map(i=>{const k=meta.build[i];if(!k)return`<div class="bldV"><b>Espaço ${i+1}</b><span>Vazio</span></div>`;const o=POW[k],l=nivelIni(k,Math.min(meta.start,39)),dn=danoP(k,l);return`<button data-a="verP" data-v="${k}" class="bldE" style="--c:${RAR[o.r].c}">${foto_(k)}<span>${IN.toque?'':`<kbd>${tecla1('p'+i)}</kbd>`}<b>${o.n}</b><small>Nível ${l}, ${dn?Nu(dn)+' de dano':'apoio'}</small></span></button>`}).join('')}</section>
 <nav class="bldN">${[['meus',`Meus poderes`,Object.keys(meta.pod).length],['comprar','Comprar',BASE.filter(k=>!temCol(k)).length],['fusao','Fusões',FUSOES.length],['viloes','Dos vilões',`${nCh} de 40`],['chances','Como ganhar','']].map(([k,n,q])=>`<button data-a="bldF" data-v="${k}" aria-pressed="${bldF===k}">${n}${q!==''?` <u>${q}</u>`:''}</button>`).join('')}</nav>
 ${bldF==='comprar'?`<nav class="bldN fml"><button data-a="bldK" data-v="" aria-pressed="${!bldK}">Todas</button>${FS.map(f=>`<button data-a="bldK" data-v="${f}" aria-pressed="${bldK===f}" style="--c:${FAM[f].c}">${svg(f)}${famNm(f)}</button>`).join('')}</nav>`:''}
 ${tx?`<p class="bldI">${tx}</p>`:''}${bldF==='chances'?comoGanha():`<div class="bldG">${L.map(tilB).join('')||'<p>Você já tem todos desta lista.</p>'}</div>`}</div>`};
const comoGanha=()=>`<div class="bldH"><p><b>Comprando.</b> Aqui na oficina, a qualquer hora, ou nas lojas do caminho. O preço segue a raridade: ${RAR.map((r,i)=>`<span style="color:${r.c}">${r.n} ${Nu(Math.round(PRECO_P[i]*descP()/10)*10)}</span>`).join(', ')}. Fusão custa ${Nu(Math.round(PRECO_F[0]*descP()/10)*10)}, e a lendária ${Nu(Math.round(PRECO_F[1]*descP()/10)*10)}.</p><p><b>Subindo de nível.</b> Cada nível do seu herói na partida abre uma escolha de três poderes.</p><p><b>Em baú.</b> Baú tem ${CHANCE_B}% de chance de dar um poder sorteado.</p><p><b>Vencendo vilões.</b> A primeira vitória entrega o poder do vilão. Vencer de novo tem ${CHANCE_RP}% de chance de subir um nível dele.</p><p>Tudo que você ganha fica na coleção para sempre. A partir da fase 14 seus poderes entram um nível acima, e a partir da 27, dois.</p></div>${tabelaR()}`;
/* ações na ficha aberta pela oficina */
function acoesP(k){if(G.scr!=='hub')return'';const o=POW[k],t=temCol(k),i=meta.build.indexOf(k),f=faltaP(k);
 if(!t)return`<div class="bldA">${f==='chefe'?`<p>Só ${FOES[PHASES[o.ch].key].n} entrega este poder. Fase ${o.ch+1}, ${PHASES[o.ch].n}.</p>`:f==='par'?`<p>Para comprar, tenha antes ${o.de.filter(d=>!temCol(d)).map(d=>`<b>${POW[d].n}</b>`).join(' e ')}.</p>`:bt('compraP',k,`Comprar por ${Nu(precoP(k))} moedas`,f?`Faltam ${Nu(precoP(k)-meta.moedas)}. Você tem ${Nu(meta.moedas)}.`:`Você tem ${Nu(meta.moedas)}.`,(f?'disabled':'class="ir"'))}</div>`;
 const c=precoN(k);return`<div class="bldA"><div class="bldP"><b>${i>=0?'Está na sua barra. Mudar de espaço:':'Levar no espaço:'}</b>${[0,1,2,3].map(j=>{const q=meta.build[j];return`<button data-a="poeB" data-v="${j}:${k}" ${j===i?'aria-pressed="true"':''} ${j>meta.build.length?'disabled':''}>${j+1}<small>${q?POW[q].n:'vazio'}</small></button>`}).join('')}</div>${i>=0&&meta.build.length>1?bt('tiraB',k,'Tirar da barra'):''}${t<NMAX?bt('nivelP',k,`Subir para o nível ${t+1} por ${Nu(c)}`,meta.moedas<c?`Faltam ${Nu(c-meta.moedas)} moedas.`:'','class="ir"'+(meta.moedas<c?' disabled':'')):'<p>Nível máximo.</p>'}</div>`}
const BAC={bldF(v){bldF=v},bldK(v){bldK=v},
 compraP(k){if(temCol(k)||faltaP(k))return;meta.moedas-=precoP(k);guardaPod(k);sincB();toca('ouro');toca('viva')},
 nivelP(k){const c=precoN(k);if(!temCol(k)||temCol(k)>=NMAX||meta.moedas<c)return;meta.moedas-=c;guardaPod(k);sincB();toca('ouro');toca('level')},
 poeB(v){const j=+v.split(':')[0],k=v.split(':')[1],B=meta.build,i=B.indexOf(k);if(!temCol(k))return;if(i>=0){if(j<B.length){B[i]=B[j];B[j]=k}}else if(j<B.length)B[j]=k;else B.push(k);sincB()},
 tiraB(k){if(meta.build.length>1)meta.build=meta.build.filter(x=>x!==k);sincB()},
 prepara(){aba='livro';bldF='meus'},
 /* poder do vilão, logo depois da vitória: vai para a barra ou fica guardado */
 podCh(v){const k=G.pch;G.pch=null;if(+v>=0){const n={k,l:nivelIni(k)};if(+v<G.pow.length)G.pow[+v]=n;else G.pow.push(n);const B=meta.build;if(!B.includes(k)){if(+v<B.length)B[+v]=k;else if(B.length<4)B.push(k)}}if(G.podeF){G.podeF=0;G.scr='win';return}recompensa()}};
/* ================= PODER DO VILÃO ================= */
const CHANCE_RP=25;
/* chamado quando o vilão cai: primeira vez entrega, depois pode subir de nível */
function poderDoVilao(f,x,y){const k='b'+f;if(!POW[k])return null;if(!temCol(k)){meta.pod[k]=1;save();return{k,novo:1}}if(temCol(k)<NMAX&&R(100)<CHANCE_RP){guardaPod(k);const q=temPow(k);if(q)q.l=Math.min(NMAX,q.l+1);return{k,novo:0}}return null}
const TELA_PODCH=()=>{const k=G.pch,o=POW[k],l=nivelIni(k),v=FOES[PHASES[o.ch].key].n;return`<div class="pch" style="--c:${FAM[o.f].c};--c2:${FAM[o.f2||o.f].c};--r:${RAR[o.r].c}"><div class="poC">${filmeP(k)}</div><div class="pchT"><p>Poder de ${v}</p><h2>${o.n}</h2><p>${raro(o.r)} ${famH(o.f)}</p><p class="oq">${o.d}</p><dl class="est">${[['Dano',danoP(k,l)?Nu(danoP(k,l)):'Apoio','dn'],['Custo',custo(k,l),'mn'],['Alcance',FICHA[k][2]],['Alvos',FICHA[k][3]]].map(([a,b,c])=>`<div class="${c||''}"><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl><p>É seu para sempre. Quer usar agora?</p></div></div><div class="pchB">${[0,1,2,3].filter(i=>i<=G.pow.length).map(i=>{const q=G.pow[i];return`<button data-a="podCh" data-v="${i}">${q?foto_(q.k):''}<b>${q?'No lugar de '+POW[q.k].n:'No espaço vazio'}</b></button>`}).join('')}</div>${bt('podCh','-1','Guardar na coleção','','class="ir"')}`};
