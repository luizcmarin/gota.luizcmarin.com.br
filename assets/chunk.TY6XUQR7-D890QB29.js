import{$ as e,c as t,et as n}from"./index-CsOH-H_m.js";function r(e,n={}){return t(e===void 0?n:{"--kk-guia-cor":e,...n})}function i(i){let{progresso:a}=i,o=a===void 0||a.total===0?0:Math.min(a.lidos/a.total,1);return e`
    <header class="kk-guia-capa" style=${r(i.cor)}>
      <span class="kk-guia-capa__selo"><kk-icon name=${i.icone}></kk-icon></span>
      <div>
        <h2 class="kk-guia-capa__titulo">${i.titulo}</h2>
        <p class="kk-guia-capa__texto">${i.texto}</p>
      </div>
      ${a===void 0?n:e`
            <div class="kk-guia-capa__progresso">
              <span>${a.rotulo}</span>
              <span
                class="kk-guia-barra"
                role="progressbar"
                aria-label=${a.rotulo}
                aria-valuemin="0"
                aria-valuemax=${a.total}
                aria-valuenow=${a.lidos}
              >
                <span
                  class="kk-guia-barra__cheio"
                  style=${t({"--kk-guia-progresso":`${Math.round(o*100)}%`})}
                ></span>
              </span>
            </div>
          `}
    </header>
  `}function a(t){return e`<h2 class="kk-guia-secao">${t}</h2>`}function o(t){let i=t.lido!==void 0;return e`
    <button
      class="kk-guia-cartao"
      style=${r(t.cor)}
      data-topico=${t.id}
      ?data-lido=${i}
      @click=${()=>t.aoTocar()}
    >
      <span class="kk-guia-cartao__icone"><kk-icon name=${t.icone}></kk-icon></span>
      <span class="kk-guia-cartao__texto">
        ${t.sobre===void 0?n:e`<span class="kk-guia-cartao__sobre">${t.sobre}</span>`}
        <span class="kk-guia-cartao__titulo">${t.titulo}</span>
        ${t.resumo===void 0||t.resumo===``?n:e`<span class="kk-guia-cartao__resumo">${t.resumo}</span>`}
      </span>
      ${i?e`<kk-icon class="kk-guia-cartao__marca" name="circle-check" label=${t.lido??``}></kk-icon>`:e`<kk-icon class="kk-guia-cartao__marca" name="chevron-right"></kk-icon>`}
    </button>
  `}function s(t){return e`
    <header class="kk-guia-cabeca">
      <span class="kk-guia-cabeca__icone"><kk-icon name=${t.icone}></kk-icon></span>
      <div>
        <p class="kk-guia-cabeca__resumo">${t.resumo}</p>
        ${t.meta===void 0||t.meta.length===0?n:e`<div class="kk-guia-cabeca__meta">${t.meta.map(t=>e`<span>${t}</span>`)}</div>`}
      </div>
    </header>
  `}function c(t){return e`
    <aside class="kk-guia-dica">
      <kk-icon name="bulb"></kk-icon>
      <p>${t}</p>
    </aside>
  `}function l(e){return r(e)}function u(e){let t=e.trim();return t===``?1:Math.max(1,Math.ceil(t.split(/\s+/).length/200))}var d=class{constructor(e){this.chave=e}chave;ler(){try{let e=JSON.parse(localStorage.getItem(this.chave)??`[]`);return new Set(Array.isArray(e)?e.filter(e=>typeof e==`string`):[])}catch{return new Set}}tem(e){return this.ler().has(e)}quantos(e){let t=this.ler();return e.filter(e=>t.has(e)).length}marcar(e){let t=this.ler();if(t.has(e))return!1;t.add(e);try{localStorage.setItem(this.chave,JSON.stringify([...t]))}catch{}return!0}};function f(t){return t.split(`**`).map((t,n)=>n%2==1?e`<strong>${t}</strong>`:t)}function p(t){return typeof t==`string`?e`<p>${f(t)}</p>`:`titulo`in t?e`<h3>${t.titulo}</h3>`:`passos`in t?e`<ol>${t.passos.map(t=>e`<li>${f(t)}</li>`)}</ol>`:`lista`in t?e`<ul>${t.lista.map(t=>e`<li>${f(t)}</li>`)}</ul>`:c(f(t.dica))}function m(e){return e.map(e=>typeof e==`string`?e:`titulo`in e?e.titulo:`passos`in e?e.passos.join(` `):`lista`in e?e.lista.join(` `):e.dica).join(` `)}export{i as a,d as c,l as i,o as l,m as n,p as o,c as r,a as s,u as t,s as u};