import{s as e}from"./ficha-Bhn_Nk-I.js";import{A as t,C as n,E as r,J as i,M as a,O as o,P as s,at as c,b as l,f as u,m as d,ot as f,p,q as m,tt as h,w as g,x as ee,y as _}from"./dados-M3l_fBsR.js";import{t as v}from"./chunk.UPMWBJLC-DQxGF_9s.js";import{H as y,I as b,L as x,Q as S,V as C,k as w,nt as T,tt as E}from"./index-CsOH-H_m.js";import{d as D,f as O,i as k,l as A,n as j,o as M,p as te,r as ne,s as re,t as ie,u as ae}from"./dialogos-CIAXouHS.js";import{n as N,o as P,r as F}from"./dose-BALZdxgz.js";import{r as I}from"./escala-DntWKcEx.js";import{r as L}from"./listas-fjDbQiTi.js";import{n as R,t as z}from"./pessoa-Ds2l05r1.js";import{abrirRemedio as B}from"./tela-DCQjEpJ0.js";var V=30,H=[],U,W=[],G=[],K=[],q=``,J=V;async function Y(){if(H=e((await l()).filter(e=>e.ativo===1)),U=await r(),K=[],U===void 0)return;let t=U,{horaCorte:a}=await g(),o=e=>c(e,a);q=o(x()),W=await m(t.id),G=await s(t.id);let f=await i(t.id),h=new Map(f.map(e=>[e.id,e])),[_,v,y,b,S]=await Promise.all([p(t.id),u(t.id),d(t.id),ee(t.id),n(t.id)]);K=[...f.map(e=>({dia:o(e.quando),ordem:e.quando,desenho:()=>ue(e)})),..._.flatMap(e=>{let n=h.get(e.tomada_id);return n===void 0?[]:[{dia:o(e.quando),ordem:e.quando,desenho:()=>de(t,e,n)}]}),...v.map(e=>({dia:e.dia,ordem:`~`,desenho:()=>pe(t,e)})),...y.map(e=>({dia:o(e.inicio),ordem:e.inicio,desenho:()=>$(t,e)})),...b.map(e=>({dia:o(e.quando),ordem:e.quando,desenho:()=>me(t,e)})),...S.map(e=>({dia:o(e.quando),ordem:e.quando,desenho:()=>he(t,e)})),...await oe(),...await se(t.id,f,v,o)].sort((e,t)=>e.dia===t.dia?e.ordem<t.ordem?1:e.ordem>t.ordem?-1:0:e.dia<t.dia?1:-1)}async function oe(){return(await Promise.all(G.map(async e=>{let[n,r]=await Promise.all([t(e.id),_(e.id)]),i=(t,n,r)=>t===``?[]:[{dia:t,ordem:``,desenho:()=>ce(e,t,n,r)}];return[...i(e.inicio,`player-play`,w.linha.comecou(e.nome)),...i(e.fim,`player-stop`,w.linha.parou(e.nome)),...n.flatMap(t=>i(t.data,`prescription`,w.linha.receita(e.nome,t.medico))),...r.flatMap(t=>[...i(t.aberto_em,`bottle`,w.linha.abriu(e.nome)),...i(t.acabou_em,`bottle`,w.linha.acabou(e.nome))])]}))).flat()}async function se(e,t,n,r){let i=x(),s=f(q,-(J-1)),c=new Set(n.filter(e=>e.tipo===`base`).map(e=>e.dia)),l=new Set(G.filter(e=>e.tipo===`oleo`).map(e=>e.id)),u=G.filter(e=>e.se_precisar===0).map(e=>e.inicio).filter(e=>e!==``).sort()[0],d=u!==void 0&&u>s?u:s,p=[];for(let n=d;n<=q;n=f(n,1)){let s=t.filter(e=>r(e.quando)===n).map(e=>({...e,remedioId:e.remedio_id}));for(let t of h(await o(e,n),s)){if(t.tomada!==void 0||c.has(n)&&l.has(t.remedioId)||n===q&&`${n}T${t.hora}`>i)continue;let e=G.find(e=>e.id===t.remedioId);e!==void 0&&a(e,n)&&p.push({dia:n,ordem:`${n}T${t.hora}`,desenho:()=>Q({tipo:`sem-registro`,id:e.id,icone:`clock-question`,rotulo:`${t.hora} · ${e.nome}`,sub:w.linha.semRegistro(N(t.quantidade,e.unidade))},()=>k({...re(`outra`,e,``),receitaId:t.receitaId,horario:t.hora,quantidade:P(t.quantidade),dia:n,hora:t.hora},[e],Z))})}}return p}var X=new v(`Linha do tempo`,Y);E(`linha`,()=>{X.esquecer(),J=V,j()});async function Z(){await Y(),S()}function Q(e,t){return y`
    <button class="linha" data-registro=${e.tipo} data-id=${e.id} @click=${t}>
      <kk-icon class="linha__icone" name=${e.icone}></kk-icon>
      <span class="linha__texto">
        <span class="linha__rotulo">${e.rotulo}</span>
        ${e.sub===``?C:y`<span class="linha__sub">${e.sub}</span>`}
      </span>
      ${(e.selos??[]).map(e=>y`<span class="linha__selo">${e}</span>`)}
      <kk-icon class="linha__seta" name="pencil"></kk-icon>
    </button>
  `}function ce(e,t,n,r){return y`
    <button class="linha linha--marco" data-registro="marco" data-id=${e.id} data-dia=${t} @click=${()=>B(e.id)}>
      <kk-icon class="linha__icone" name=${n}></kk-icon>
      <span class="linha__texto"><span class="linha__rotulo">${r}</span></span>
      <kk-icon class="linha__seta" name="chevron-right"></kk-icon>
    </button>
  `}function le(e){return G.find(t=>t.id===e)?.nome??``}function ue(e){let t=G.find(t=>t.id===e.remedio_id),n=e.situacao===`pulada`,r=n?w.hoje.pulada:[N(e.quantidade,e.unidade),F({thc:e.thc_ug,cbd:e.cbd_ug}),e.comida===``?``:L(`comida`,e.comida),e.motivo].filter(e=>e!==``).join(` · `),i=[e.horario===``?w.tomada.foraDoPlano:``,e.passou_teto===1?w.tomada.passouTeto:``].filter(e=>e!==``);return Q({tipo:`tomada`,id:e.id,icone:n?`circle-x`:t?.tipo===`oleo`?`droplet`:`pill`,rotulo:`${e.quando.slice(11,16)} · ${t?.nome??``}`,sub:r,selos:i},()=>{t!==void 0&&M(e,t,Z)})}function de(e,t,n){let r=le(n.remedio_id),i=t.efeitos.map(e=>L(`efeito`,e)).join(`, `);return Q({tipo:`checkin`,id:t.id,icone:`mood-check`,rotulo:`${t.quando.slice(11,16)} · ${w.checkin.titulo}`,sub:[w.checkin.depois(t.minutos),I(t.notas,W),i].filter(e=>e!==``).join(` · `)},()=>O(e,W,n,r,t,Z))}function fe(e){return e===`diaria`?w.avaliacao.diaria:e===`semanal`?w.pgic.titulo:L(`avaliacao.tipo`,e)}function pe(e,t){let n=t.tipo===`semanal`?w.pgic.resposta(w.pgic.opcoes[t.pgic-1]??``):[I(t.notas,W),t.observacoes].filter(e=>e!==``).join(` · `);return Q({tipo:`avaliacao`,id:t.id,icone:`clipboard-check`,rotulo:fe(t.tipo),sub:n},()=>te(e,W,t.tipo,t.dia,t,Z))}function $(e,t){let n=t.efeito===`outro`&&t.descricao!==``?t.descricao:L(`efeito`,t.efeito);return Q({tipo:`efeito`,id:t.id,icone:`alert-circle`,rotulo:`${t.inicio.slice(11,16)} · ${w.efeitos.resumo(n,w.efeitos.graus[t.grau-1]??``)}`,sub:w.efeitos.periodo(t.inicio.slice(11,16),t.fim===``?``:t.fim.slice(11,16))},()=>D(e.id,t,Z))}function me(e,t){let n=[t.sistolica>0?w.medidas.pressao(t.sistolica,t.diastolica):``,t.pulso>0?w.medidas.batimentos(t.pulso):``].filter(e=>e!==``);return Q({tipo:`medida`,id:t.id,icone:`heartbeat`,rotulo:`${t.quando.slice(11,16)} · ${n.join(`, `)}`,sub:t.observacoes},()=>ae(e.id,t,Z))}function he(e,t){return Q({tipo:`nota`,id:t.id,icone:`notes`,rotulo:`${t.quando.slice(11,16)} · ${w.notas.nova}`,sub:t.texto,selos:t.para_consulta===1&&t.levada_em===``?[w.notas.paraConsulta]:[]},()=>A(e.id,t,Z))}function ge(e){return e===q?w.linha.hoje:e===f(q,-1)?w.linha.ontem:b(e)}function _e(){if(K.length===0)return y`
      <div class="vazio">
        <kk-icon class="vazio__icone" name="timeline"></kk-icon>
        <strong>${w.linha.vazio}</strong>
        <p>${w.linha.vazioTexto}</p>
        <kk-button name="abrir-hoje" variant="primary" @click=${()=>T(`hoje`)}>
          <kk-icon slot="prefix" name="sun"></kk-icon>${w.linha.abrirHoje}
        </kk-button>
      </div>
    `;let e=f(q,-(J-1)),t=K.filter(t=>t.dia>=e),n=[];for(let e of t){let t=n.at(-1);t!==void 0&&t.dia===e.dia?t.itens.push(e):n.push({dia:e.dia,itens:[e]})}let r=K.some(t=>t.dia<e);return y`
    ${n.map(e=>y`
        <section class="linha-do-tempo__dia" data-dia=${e.dia}>
          <h3 class="secao">${ge(e.dia)}</h3>
          <div class="lista">${e.itens.map(e=>e.desenho())}</div>
        </section>
      `)}
    ${r?y`
          <p class="contagem">${w.linha.ate(b(e))}</p>
          <kk-button
            name="mostrar-mais"
            @click=${()=>{J+=V,Z()}}
          >
            ${w.linha.mais(V)}
          </kk-button>
        `:C}
  `}var ve={aoVoltar(){return ne()},conteudo(){let e=X.espera();if(e!==null)return e;let t=U;return t===void 0?R():y`
      ${z(H,t,Z)} ${_e()} ${ie()}
    `}};export{ve as telaLinha};