// Fonte Viva · motor do retrato e da curadoria. Licença MIT (veja LICENSE).
// Tudo roda no navegador: nenhum dado sai da página.
new MutationObserver(()=>{for(const c of document.querySelectorAll('.stack td:not([data-l])')){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;c.dataset.l=c.closest('table').rows[0].cells[i]?.textContent||''}}).observe(document,{childList:true,subtree:true});
{
const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>Number(n||0).toLocaleString('pt-BR');
const pct=x=>Math.round(100*x).toLocaleString('pt-BR')+'%';
const norm=s=>String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
const tkey=t=>norm(t).replace(/[^a-z0-9]/g,'').slice(0,48);
function nameKey(n){n=String(n||'').trim();if(!n||/^(…|\.\.\.)$/.test(n))return'';let sur,ini;
  if(n.includes(',')){[sur,ini]=n.split(',',2)}else{const p=n.split(/\s+/);sur=p.pop();ini=p.join(' ')}
  return norm(sur).replace(/[^a-z]/g,'')+'_'+norm(ini).replace(/[^a-z]/g,'').slice(0,1)}
const fmtName=n=>String(n).trim().split(/\s+/).map(w=>w===w.toUpperCase()&&w.length>4?w[0]+w.slice(1).toLowerCase():w).join(' ');

// Eixos do projeto: vêm do escopo escrito por quem usa (um eixo por linha, "Eixo: termo; termo").
// Cada obra é ligada a um eixo quando algum termo aparece no título (sem acento, sem maiúsculas).
// Aceita também a saída de uma IA: ignora marcadores (-, *, 1.), negrito e o ponto final do último termo.
const eixosDe=txt=>String(txt||'').split('\n').map(l=>{l=l.replace(/[*_`#]/g,'');const i=l.indexOf(':');return i<0?null:{k:l.slice(0,i).replace(/^[\s\-•\d.)]+/,'').trim(),t:l.slice(i+1).split(';').map(x=>norm(x).trim().replace(/[.,]+$/,'').trim()).filter(Boolean)}}).filter(e=>e&&e.k&&e.t.length);
const tocam=(e,n)=>e.t.some(t=>n.includes(t));
let ESCOPO='';
const temasDe=t=>{const n=norm(t);return eixosDe(ESCOPO).filter(e=>tocam(e,n)).map(e=>e.k)};
let R=[],S={};
function setData(recs,fonte,nomeDado){
  const seen=new Map();
  for(const[ti,au,ve,ano,ci]of recs){if(!ti)continue;const k=tkey(ti);if(!k)continue;
    const o=seen.get(k);if(o){o.cites=Math.max(o.cites,ci||0);if(!o.ano&&ano)o.ano=ano;continue}
    seen.set(k,{title:ti,autores:String(au||'').split(/,\s*/).map(s=>s.trim()).filter(Boolean),venue:ve||'',ano:ano||null,cites:ci||0})}
  R=[...seen.values()];
  // dona do perfil: a chave de pessoa mais frequente
  const cnt={};for(const w of R)for(const a of new Set(w.autores.map(nameKey)))if(a)cnt[a]=(cnt[a]||0)+1;
  const seed=Object.entries(cnt).sort((a,b)=>b[1]-a[1])[0]?.[0]||'';
  const nomes={};for(const w of R)for(const a of w.autores)if(nameKey(a)===seed)nomes[a]=(nomes[a]||0)+1;
  for(const w of R){w.ela=w.autores.some(a=>nameKey(a)===seed)||w.autores.some(a=>/…|\.\.\./.test(a));w.temas=temasDe(w.title)}
  S={fonte,seed,nome:nomeDado||fmtName(Object.entries(nomes).sort((a,b)=>b[1]-a[1])[0]?.[0]||'a pessoa autora'),total:R.length,linhas:recs.length};
  draw();
}

// ---------- cenas ----------
const fig=(id,h)=>`<div class="fig" style="min-height:${h}px"><svg id="${id}" role="img"></svg></div>`;
function scenes(){
  const W=R.filter(w=>w.ela),fora=R.length-W.length;
  const cit=W.reduce((s,w)=>s+w.cites,0);
  const anos=W.map(w=>w.ano).filter(Boolean);const a0=Math.min(...anos),a1=Math.max(...anos);
  const porAno={};for(const y of anos)porAno[y]=(porAno[y]||0)+1;
  const pico=Object.entries(porAno).sort((a,b)=>b[1]-a[1])[0];
  const antes=anos.filter(y=>y<2020).length,depois=anos.filter(y=>y>=2020).length;
  const top=[...W].sort((a,b)=>b.cites-a.cites);const t1=top[0],t10=top.slice(0,10).reduce((s,w)=>s+w.cites,0);
  const semCit=W.filter(w=>!w.cites).length;
  // temas por ano, ordenados pelo ano mediano
  const tm=eixosDe(ESCOPO).map(({k})=>{const ys=W.filter(w=>w.temas.includes(k)&&w.ano).map(w=>w.ano).sort((a,b)=>a-b);return{k,ys,med:ys[Math.floor(ys.length/2)]||9999,n:ys.length}}).filter(t=>t.n>=2).sort((a,b)=>a.med-b.med);
  // coautorias
  const co={};for(const w of W)for(const a of new Set(w.autores)){const k=nameKey(a);if(!k||k===S.seed)continue;const o=co[k]||(co[k]={nome:fmtName(a),anos:[],n:0,cites:0});o.n++;o.cites+=w.cites;if(w.ano)o.anos.push(w.ano);if(a.length>o.nome.length)o.nome=fmtName(a)}
  const topCo=Object.values(co).sort((a,b)=>b.n-a.n).slice(0,14);
  const sozinha=W.filter(w=>w.autores.filter(a=>nameKey(a)&&nameKey(a)!==S.seed).length===0).length;
  // eixos
  const ex=eixosDe(ESCOPO).map(e=>{const k=e.k;const ws=W.filter(w=>tocam(e,norm(w.title)));return{k,ws,n:ws.length,c:ws.reduce((s,w)=>s+w.cites,0)}});
  const vazios=ex.filter(e=>e.n===0).map(e=>e.k);
  return {W,fora,cit,a0,a1,porAno,pico,antes,depois,top,t1,t10,semCit,tm,topCo,sozinha,ex,vazios,nco:Object.keys(co).length};
}

function draw(){
  const X=scenes();const N=esc(S.nome);
    $('#story').innerHTML=`
  <section class="scene hero"><div class="wrap">
    <h1>${N}: ${fmt(X.W.length)} obras em ${X.a1-X.a0+1} anos, ${pct(X.depois/(X.antes+X.depois))} delas de 2020 para cá</h1>
    <div class="heroGrid"><div class="big"><b>${fmt(X.cit)}</b><span>citações somadas no Google Scholar</span></div>
    <div class="big"><b>${fmt(X.nco)}</b><span>pessoas com quem escreveu</span></div>
    <div class="big"><b>${X.pico?esc(X.pico[0]):'—'}</b><span>ano com mais obras (${X.pico?X.pico[1]:0})</span></div></div>
  </div></section>

  <section class="scene"><div class="wrap two">
    <div class="txt"><h2>O ritmo da produção, ano a ano</h2>
    <p>Até 2019 são ${fmt(X.antes)} obras em ${Math.max(1,2020-X.a0)} anos. De 2020 em diante, ${fmt(X.depois)} em ${Math.max(1,X.a1-2019)}. Fontes vivas não param: o que saiu nos últimos anos pode mudar o argumento.</p>
    <p class="note">Cada barra é um ano de publicação. O ano corrente pode estar incompleto.</p></div>
    ${fig('cAnos',320)}
  </div></section>

  <section class="scene alt"><div class="wrap two">
    <div class="txt"><h2>A atenção se concentra em poucas obras</h2>
    <p>As 10 obras mais citadas somam ${pct(X.t10/X.cit)} de todas as citações. Só a primeira, <i>${esc(X.t1?.title)}</i> (${esc(X.t1?.ano)}), responde por ${pct((X.t1?.cites||0)/X.cit)}. ${fmt(X.semCit)} obras ainda não têm nenhuma citação registrada.</p>
    <p class="note">Contagem do Scholar no dia da cópia. Livros, relatórios e capítulos entram junto com artigos.</p></div>
    <div id="cTop" class="hbars"></div>
  </div></section>

  <section class="scene"><div class="wrap">
    <h2>Uma trajetória em camadas: cada eixo do projeto chega numa época</h2>
    <p class="lead">Os eixos do seu escopo estão ordenados pelo ano em que metade das obras sobre ele já tinha saído (só aparecem eixos com duas obras ou mais). Lendo de cima para baixo: ${X.tm.map(t=>esc(t.k.toLowerCase())).join(' → ')}.</p>
    ${fig('cTemas',Math.max(260,X.tm.length*40+60))}
    <p class="note">Eixos atribuídos pelos termos do escopo encontrados no título: é uma codificação provisória, para conversa. Uma obra pode tocar mais de um eixo; ${fmt(X.W.filter(w=>!w.temas.length).length)} obras não tocaram nenhum.</p>
  </div></section>

  <section class="scene alt"><div class="wrap">
    <h2>As parcerias também têm época</h2>
    <p class="lead">Cada linha é uma coautora ou coautor frequente; cada ponto, um ano com obra em comum (maior = mais obras). ${esc(X.topCo[0]?.nome)} lidera com ${fmt(X.topCo[0]?.n)} obras. ${fmt(X.sozinha)} obras são assinadas só por ${N}.</p>
    ${fig('cCo',X.topCo.length*30+60)}
    <p class="note">Nomes juntados por sobrenome e inicial, como aparecem no Scholar. Pode unir homônimos.</p>
  </div></section>

  <section class="scene"><div class="wrap">
    <h2>Onde a obra toca o seu projeto, e onde não toca</h2>
    <p class="lead">Quantas obras de ${N} falam, já no título, de cada eixo do projeto.${X.vazios.length?' Nenhuma obra trata de '+X.vazios.map(v=>esc(v.toLowerCase())).join(' nem de ')+'.':''} O vazio é hipótese, não conclusão: o título não diz tudo, e a leitura confirma.</p>
    <div id="cEixos" class="hbars eixos"></div>
  </div></section>

  <section class="scene pick"><div class="wrap">
    <h2>O que ler de ${N} para o seu projeto</h2>
    <p class="lead">Uma curadoria, não um ranking de fama. Cada obra recebe nota em três critérios: <b>aderência</b> ao escopo (quantos eixos do projeto o título toca; três ou mais dão nota cheia), <b>atualidade</b> (quão recente) e <b>centralidade</b> (citações por ano desde a publicação). Mexa nos pesos e nos termos: a lista se refaz e diz por que cada obra está ali.</p>
    <div class="ctl"><label>Aderência <input type="range" id="wA" min="0" max="100" value="60"><output id="oA">60</output></label>
    <label>Atualidade <input type="range" id="wB" min="0" max="100" value="20"><output id="oB">20</output></label>
    <label>Centralidade <input type="range" id="wC" min="0" max="100" value="20"><output id="oC">20</output></label></div>
    <details class="termos"><summary>Escopo do projeto: eixos e termos (editável)</summary><textarea id="escopo" rows="8">${esc(ESCOPO)}</textarea><p class="note">Um eixo por linha, no formato Eixo: termo; termo. Termos são procurados no título, sem acento e sem diferença de maiúsculas.</p></details>
    <ol id="lista" class="lista"></ol>
    <p class="note">Só o título entra na aderência, porque é o que o perfil do Scholar traz. Com resumos ou palavras-chave a curadoria fica mais fina. A decisão de ler é sua; a lista só ordena.</p>
  </div></section>

  <section class="scene alt"><div class="wrap">
    <h2>De onde vem cada dado</h2>
    <ul class="fontes"><li><b>Fonte única:</b> ${esc(S.fonte)}. ${fmt(S.linhas)} linhas lidas, ${fmt(S.total)} obras depois de juntar repetidas.</li>
    <li>${fmt(X.fora)} obras do perfil não têm ${N} entre os autores (por exemplo, traduções ou obras de outras pessoas que aparecem no perfil). Ficam fora das contas.</li>
    <li>Nenhuma busca automática: o retrato usa só as fontes fornecidas por quem usa.</li>
    <li>O que é suposição: os temas, a aderência ao projeto e a junção de nomes.</li></ul>
    <details><summary>Ver a tabela de dados (${fmt(X.W.length)} obras)</summary><div class="scroll"><table class="stack"><thead><tr><th>Ano</th><th>Título</th><th>Autores</th><th class="n">Citações</th><th>Eixos</th></tr></thead><tbody>${X.W.slice().sort((a,b)=>(b.ano||0)-(a.ano||0)).map(w=>`<tr><td>${esc(w.ano)}</td><td>${esc(w.title)}</td><td>${esc(w.autores.join(', '))}</td><td class="n">${fmt(w.cites)}</td><td>${esc(w.temas.join('; '))}</td></tr>`).join('')}</tbody></table></div></details>
    <div class="swap"><h3>Contar outra história</h3><p>Copie o perfil de outra pessoa no Google Scholar (do título "Título" até o fim da lista) e cole aqui. O retrato inteiro se refaz.</p>
    <label class="note" for="pasteNome">Nome da pessoa</label><input id="pasteNome" type="text" style="width:100%;font:16px Inter,sans-serif;padding:10px;border:1px solid var(--line);border-radius:8px;margin-bottom:8px;background:var(--bg);color:var(--ink)"><textarea id="pasteTxt" rows="5" aria-label="Perfil copiado do Google Scholar"></textarea><p><button id="pasteGo">Refazer o retrato</button> <span id="pasteMsg" class="note"></span></p></div>
  </div></section>`;
  // barras HTML
  const mx=X.top[0]?.cites||1;
  $('#cTop').innerHTML=X.top.slice(0,10).map((w,i)=>`<div class="hb" title="${esc(w.title+' · '+w.cites+' citações')}"><span class="lab">${esc(w.title.length>70?w.title.slice(0,68)+'…':w.title)} <em>${esc(w.ano||'')}</em></span><span class="track"><i class="${i===0?'hi':''}" style="width:${100*w.cites/mx}%"></i></span><b>${fmt(w.cites)}</b></div>`).join('');
  const me=Math.max(1,...X.ex.map(e=>e.n));
  $('#cEixos').innerHTML=X.ex.map(e=>`<div class="hb"><span class="lab">${esc(e.k)}</span><span class="track">${e.n?`<i style="width:${100*e.n/me}%"></i>`:'<s>nenhuma obra</s>'}</span><b>${fmt(e.n)}</b></div>${e.n?`<div class="ex">${e.ws.sort((a,b)=>b.cites-a.cites).slice(0,3).map(w=>`<span>${esc(w.ano||'')} · ${esc(w.title.slice(0,80))}</span>`).join('')}</div>`:''}`).join('');
  $('#pasteGo').onclick=()=>{const recs=parseScholar($('#pasteTxt').value);if(recs.length<3){$('#pasteMsg').textContent='Não reconheci o formato do perfil do Scholar.';return}
    setData(recs,'perfil do Google Scholar colado em '+new Date().toLocaleDateString('pt-BR'),$('#pasteNome').value.trim());window.scrollTo({top:0,behavior:'smooth'})};
  charts(X);
  const upd=()=>curadoria(X);['wA','wB','wC'].forEach(id=>$('#'+id).oninput=e=>{$('#o'+id.slice(1)).textContent=e.target.value;upd()});$('#escopo').oninput=upd;upd();
}
function curadoria(X){
  ESCOPO=$('#escopo').value;const eixos=eixosDe(ESCOPO);
  const wA=+$('#wA').value,wB=+$('#wB').value,wC=+$('#wC').value,tot=wA+wB+wC||1;
  const ano=X.a1;const ws=X.W.filter(w=>w.ano);
  const cpy=w=>w.cites/Math.max(1,ano-w.ano+1);const mC=Math.log1p(Math.max(...ws.map(cpy)));
  const sc=ws.map(w=>{const n=norm(w.title);const hit=eixos.filter(e=>e.t.some(t=>n.includes(t)));
    const a=Math.min(1,hit.length/3),b=Math.max(0,1-(ano-w.ano)/15),c=mC?Math.log1p(cpy(w))/mC:0;
    return{w,hit,a,b,c,s:(wA*a+wB*b+wC*c)/tot}}).filter(x=>x.hit.length||wA===0).sort((x,y)=>y.s-x.s).slice(0,12);
  $('#lista').innerHTML=sc.length?sc.map((x,i)=>{const w=x.w;const why=[];
    if(x.hit.length)why.push('toca '+x.hit.map(h=>h.k.toLowerCase()).join(' e '));
    why.push(x.b>.8?'muito recente ('+w.ano+')':x.b>.4?'de '+w.ano:'mais antiga ('+w.ano+'), útil como base');
    why.push(w.cites?fmt(Math.round(cpy(w)*10)/10)+' citações por ano':'ainda sem citações registradas');
    return `<li class="${i<3?'top':''}"><div class="sc"><span style="width:${Math.round(100*x.s)}%"></span></div><div><b>${esc(w.title)}</b><span class="meta">${esc(w.autores.join(', '))} · ${esc(w.venue)} · ${esc(w.ano)}</span><span class="why">Por quê: ${esc(why.join('; '))}.</span><span class="crit">aderência ${Math.round(100*x.a)} · atualidade ${Math.round(100*x.b)} · centralidade ${Math.round(100*x.c)}</span></div></li>`}).join('')
    :'<li>Nenhuma obra toca os termos do escopo. Ajuste os termos acima.</li>';
}

// ---------- gráficos em SVG, no tamanho real ----------
let ros=[];
function charts(X){
  ros.forEach(r=>r.disconnect());ros=[];
  const on=(id,f)=>{const s=$('#'+id);const g=()=>f(s,s.clientWidth,s.clientHeight);const ro=new ResizeObserver(g);ro.observe(s.parentElement);ros.push(ro);g()};
  on('cAnos',(s,W,H)=>{const ys=[];for(let y=X.a0;y<=X.a1;y++)ys.push(y);const mx=Math.max(...Object.values(X.porAno));
    const L=8,B=26,T=24,bw=(W-L*2)/ys.length;const yH=v=>(H-B-T)*v/mx;
    s.innerHTML=ys.map((y,i)=>{const v=X.porAno[y]||0,h=yH(v),x=L+i*bw;return `<g><title>${y}: ${v} obras</title><rect x="${x+1}" y="${H-B-h}" width="${Math.max(1,bw-2)}" height="${h}" rx="2" class="${y>=2020?'b2':'b1'}"/>${v===mx?`<text x="${x+bw/2}" y="${H-B-h-6}" text-anchor="middle" class="vl">${v}</text>`:''}</g>`}).join('')
     +ys.filter((y,i)=>y%(W<520?10:5)===0).map(y=>`<text x="${L+(y-X.a0+.5)*bw}" y="${H-8}" text-anchor="middle" class="ax">${y}</text>`).join('')
     +(2020>=X.a0?`<line x1="${L+(2020-X.a0)*bw}" x2="${L+(2020-X.a0)*bw}" y1="${T-8}" y2="${H-B}" class="mark"/><text x="${L+(2020-X.a0)*bw-6}" y="${T}" text-anchor="end" class="ax">2020</text>`:'')});
  on('cTemas',(s,W,H)=>{const small=W<560,lw=small?130:250,yrs=[];for(let y=X.a0;y<=X.a1;y++)yrs.push(y);
    const cw=(W-lw-10)/yrs.length,rh=Math.min(36,(H-30)/X.tm.length);let mx=1;
    const cnt=X.tm.map(t=>{const m={};for(const y of t.ys)m[y]=(m[y]||0)+1;mx=Math.max(mx,...Object.values(m));return m});
    s.innerHTML=X.tm.map((t,i)=>{const y0=6+i*rh;return `<text x="${lw-10}" y="${y0+rh/2+4}" text-anchor="end" class="lb">${esc(small&&t.k.length>18?t.k.slice(0,17)+'…':t.k)}</text>`
      +yrs.map((y,j)=>{const v=cnt[i][y]||0;return v?`<rect x="${lw+j*cw+1}" y="${y0+2}" width="${Math.max(1,cw-2)}" height="${rh-4}" rx="2" class="cell" style="opacity:${.25+.75*v/mx}"><title>${esc(t.k)} · ${y}: ${v} obras</title></rect>`:''}).join('')
      +`<line x1="${lw+(t.med-X.a0+.5)*cw}" x2="${lw+(t.med-X.a0+.5)*cw}" y1="${y0+2}" y2="${y0+rh-2}" class="med"/>`}).join('')
      +yrs.filter(y=>y%(small?10:5)===0).map(y=>`<text x="${lw+(y-X.a0+.5)*cw}" y="${6+X.tm.length*rh+18}" text-anchor="middle" class="ax">${y}</text>`).join('')});
  on('cCo',(s,W,H)=>{const small=W<560,lw=small?120:200,y0=Math.min(...X.topCo.flatMap(c=>c.anos),2010),yrs=X.a1-y0+1,cw=(W-lw-50)/yrs,rh=30;
    s.innerHTML=X.topCo.map((c,i)=>{const m={};for(const y of c.anos)m[y]=(m[y]||0)+1;const yy=14+i*rh;
      return `<text x="${lw-10}" y="${yy+4}" text-anchor="end" class="lb">${esc(small&&c.nome.length>16?c.nome.slice(0,15)+'…':c.nome)}</text><line x1="${lw}" x2="${W-50}" y1="${yy}" y2="${yy}" class="grid"/>`
       +Object.entries(m).map(([y,v])=>`<circle cx="${lw+(y-y0+.5)*cw}" cy="${yy}" r="${Math.min(11,3.5+2.2*v)}" class="dot${i===0?' hi':''}"><title>${esc(c.nome)} · ${y}: ${v} obras</title></circle>`).join('')
       +`<text x="${W-8}" y="${yy+4}" text-anchor="end" class="vl">${c.n}</text>`}).join('')
      +[...Array(yrs).keys()].map(k=>k+y0).filter(y=>y%(small?10:5)===0).map(y=>`<text x="${lw+(y-y0+.5)*cw}" y="${14+X.topCo.length*rh+8}" text-anchor="middle" class="ax">${y}</text>`).join('')});
}

// ---------- leitura do perfil do Scholar colado ----------
function parseScholar(txt){const raw=txt.split(/\r?\n/);let started=!raw.some(l=>/^Ano\b/.test(l)),buf=[],out=[];
  for(const l of raw){if(!started){if(/^Ano\b/.test(l))started=true;continue}if(!l.trim())continue;
    if(l.includes('\t')){const p=l.split('\t');let c,y;if(p.length===5){c=0;y=p[0]}else{c=parseInt(p[0])||0;y=p[1]}
      if(buf.length>=2){const b=buf.slice(-3);const[ti,au,ve]=b.length===3?b:[b[0],b[1],''];out.push([ti.replace(/^–/,''),au,ve,/^(19|20)\d\d$/.test((y||'').trim())?+y:null,c])}buf=[]}
    else buf.push(l.trim())}
  return out}

window.FonteViva={
  parseScholar,
  montar(recs,{fonte,nome,escopo}={}){ESCOPO=escopo||ESCOPO;setData(recs,fonte||'dados fornecidos por quem usa',nome)},
  get escopo(){return ESCOPO}
};
}
