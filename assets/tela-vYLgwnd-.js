import{i as e,o as t}from"./ficha-Bhn_Nk-I.js";import{H as n,O as r,Q as i,V as a,k as o,nt as s,tt as c}from"./index-CsOH-H_m.js";import{a as l,i as u}from"./chunk.TY6XUQR7-D890QB29.js";import{r as d,t as f}from"./conteudo-BCI-QD_x.js";var p=/[̀-ͯ]/g;function m(e){return e.normalize(`NFD`).replace(p,``)}function h(e){return m(e).toLowerCase().trim()}function g(e,...t){let n=h(e);return n===``||t.some(e=>h(e??``).includes(n))}var _=``;c(`glossario`,()=>{_=``});function v(e){let t=e.orientacao===void 0?void 0:d(e.orientacao);return n`
    <div class="verbete" data-termo=${e.id} id=${`termo-${e.id}`}>
      <h3>${e.termo}</h3>
      <p>${e.definicao}</p>
      ${t===void 0?a:n`
            <p>
              <kk-button
                size="small"
                variant="text"
                name="orientacao"
                @click=${()=>s(`orientacoes/${t.id}`)}
              >
                <kk-icon slot="prefix" name=${t.icone}></kk-icon>${o.glossario.leiaMais(t.titulo)}
              </kk-button>
            </p>
          `}
    </div>
  `}var y={conteudo(){let a=r(`glossario`),s=[...f].sort((e,n)=>t(e.termo,n.termo)).filter(e=>g(_,e.termo,e.definicao));return n`
      ${l({titulo:o.modulos.glossario,texto:o.glossario.intro,icone:a?.icone??`vocabulary`,...a===void 0?{}:{cor:a.cor}})}
      <kk-input
        name="busca"
        type="search"
        label=${o.glossario.buscar}
        .value=${_}
        @kk-input=${t=>{_=e(t),i()}}
      >
        <kk-icon slot="prefix" name="search"></kk-icon>
      </kk-input>
      <article class="kk-guia-topico" style=${u(a?.cor)}>
        <div class="kk-guia-corpo">
          ${s.length===0?n`<p class="glossario-vazio">${o.glossario.nada}</p>`:s.map(v)}
        </div>
      </article>
    `}};export{y as telaGlossario};