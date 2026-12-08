import{H as e,Q as t,k as n}from"./index-CsOH-H_m.js";import{r}from"./listas-fjDbQiTi.js";function i(e){return e.sintoma===`outro`&&e.nome!==``?e.nome:r(`sintoma`,e.sintoma)}function a(e,t){return t.flatMap(t=>{let r=e[String(t.id)];return r===void 0?[]:[n.escala.nota(i(t),r)]}).join(` · `)}function o(r,a,o,s){let c=i(r),l=a.relacao===`cuido`?n.escala.comoQuem(a.nome):n.escala.comoVoce;return e`
    <fieldset class="escala" data-escala=${r.id} data-sintoma=${r.sintoma}>
      <legend class="escala__titulo">${c}</legend>
      <p class="escala__ajuda">${l}: ${n.escala.ancoras(r.direcao)}</p>
      <div class="escala__pontos" role="radiogroup" aria-label=${c}>
        ${Array.from({length:11},(n,r)=>e`
            <button
              type="button"
              class="escala__ponto"
              role="radio"
              data-nota=${r}
              aria-checked=${o===r?`true`:`false`}
              ?data-ativo=${o===r}
              @click=${()=>{s(r),t()}}
            >
              ${r}
            </button>
          `)}
      </div>
    </fieldset>
  `}function s(r,a,o){let s=i(r),c=a??0,l=e=>{o(Math.max(0,e)),t()};return e`
    <fieldset class="escala" data-escala=${r.id} data-sintoma=${r.sintoma}>
      <legend class="escala__titulo">${s}</legend>
      <p class="escala__ajuda">${n.escala.vezes}</p>
      <div class="contador">
        <kk-icon-button name="minus" label=${n.escala.menos} data-contar="menos" @click=${()=>l(c-1)}></kk-icon-button>
        <output class="contador__valor" aria-live="polite">${a===void 0?`–`:a}</output>
        <kk-icon-button name="plus" label=${n.escala.mais} data-contar="mais" @click=${()=>l(c+1)}></kk-icon-button>
      </div>
    </fieldset>
  `}function c(t,r,i,a=!1){let c=t.filter(e=>e.ativo===1&&(!a||e.tipo===`nota`));return c.length===0?e`<p class="caixas__ajuda">${n.escala.semSintomas}</p>`:e`${c.map(e=>{let t=String(e.id),n=e=>{i[t]=e};return e.tipo===`contagem`?s(e,i[t],n):o(e,r,i[t],n)})}`}export{c as n,a as r,i as t};