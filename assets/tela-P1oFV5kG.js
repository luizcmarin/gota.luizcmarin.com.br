import{n as e,r as t}from"./conteudo-BCI-QD_x.js";import{a as n,i as r,l as i,n as a,o,r as s,t as c,u as l}from"./chunk.TY6XUQR7-D890QB29.js";import{H as u,O as d,V as f,k as p,nt as m}from"./index-CsOH-H_m.js";var h=()=>d(`orientacoes`)?.cor;function g(e,t){let n=h();return i({id:e.id,icone:e.icone,titulo:e.titulo,resumo:e.resumo,...n===void 0?{}:{cor:n},...t===void 0?{}:{sobre:t},aoTocar:()=>m(`orientacoes/${e.id}`)})}function _(){let t=h();return u`
    ${n({titulo:p.modulos.orientacoes,texto:p.orientacoes.intro,icone:d(`orientacoes`)?.icone??`book`,...t===void 0?{}:{cor:t}})}
    ${s(p.orientacoes.aviso)}
    <div class="kk-guia-grade">${e.map(e=>g(e))}</div>
  `}function v(t){let n=e[e.indexOf(t)+1];return u`
    <article class="kk-guia-topico" data-orientacao=${t.id} style=${r(h())}>
      ${l({icone:t.icone,resumo:t.resumo,meta:[p.guia.leitura(c(a(t.blocos)))]})}
      <div class="kk-guia-corpo">
        ${t.blocos.map(o)}
        <h3>${p.orientacoes.fontes}</h3>
        <ol class="fontes">${t.fontes.map(e=>u`<li>${e}</li>`)}</ol>
        <p><small>${p.orientacoes.aviso}</small></p>
      </div>

      <div class="kk-guia-acoes">
        <kk-button name="indice" @click=${()=>m(`orientacoes`)}>
          <kk-icon slot="prefix" name="list"></kk-icon>${p.orientacoes.todas}
        </kk-button>
        <kk-button name="glossario" @click=${()=>m(`glossario`)}>
          <kk-icon slot="prefix" name=${d(`glossario`)?.icone??`vocabulary`}></kk-icon>${p.modulos.glossario}
        </kk-button>
      </div>

      ${n===void 0?f:u`<div class="kk-guia-proximo">${g(n,p.guia.proximo)}</div>`}
    </article>
  `}var y={voltarPara(e){return e.args.length===0?`home`:`orientacoes`},titulo(e){let[n]=e.args;return n===void 0?void 0:t(n)?.titulo},conteudo(e){let[n]=e.args,r=n===void 0?void 0:t(n);return r===void 0?_():v(r)}};export{y as telaOrientacoes};