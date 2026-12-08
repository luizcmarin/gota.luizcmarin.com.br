import{H as e,V as t,k as n,nt as r}from"./index-CsOH-H_m.js";import{g as i}from"./dados-M3l_fBsR.js";import{i as a}from"./ficha-Bhn_Nk-I.js";function o(r,o,s){return r.length<2||o===void 0?t:e`
    <kk-select
      class="seletor-da-pessoa"
      name="pessoa"
      label=${n.pessoa.de}
      .value=${String(o.id)}
      @kk-change=${async e=>{let t=Number(a(e));Number.isInteger(t)&&t!==o.id&&(await i(t),await s())}}
    >
      ${r.map(t=>e`<kk-option value=${String(t.id)}>${t.nome}</kk-option>`)}
    </kk-select>
  `}function s(){return e`
    <div class="vazio">
      <kk-icon class="vazio__icone" name="users"></kk-icon>
      <strong>${n.pessoa.nenhuma}</strong>
      <p>${n.pessoa.nenhumaTexto}</p>
      <kk-button name="abrir-pessoas" variant="primary" @click=${()=>r(`pessoas`)}>
        <kk-icon slot="prefix" name="users"></kk-icon>${n.pessoa.abrirPessoas}
      </kk-button>
    </div>
  `}export{s as n,o as t};