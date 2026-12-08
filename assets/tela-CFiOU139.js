import{T as e,z as t}from"./dados-M3l_fBsR.js";import{H as n,Q as r,V as i,g as a,k as o,tt as s}from"./index-CsOH-H_m.js";import{t as c}from"./chunk.UPMWBJLC-DQxGF_9s.js";import{t as l}from"./campos-Ba2iGFQq.js";import{t as u}from"./dialogo-B_xyroSP.js";import{i as d,t as f}from"./ficha-Bhn_Nk-I.js";import{n as p,r as m,t as h}from"./listas-fjDbQiTi.js";var g=[],_=null,v=``,y=new Set;async function b(){g=await e()}var x=new c(`Contatos`,b);s(`contatos`,()=>{x.esquecer(),_=null});function S(e){_=e,v=``,y.clear(),r()}function C(){_=null,v=``,r()}function w(e){_!==null&&(_={..._,...e})}async function T(e,n){try{await t(e)}catch(e){console.error(`Contatos: a gravação falhou.`,e),a(o.contatos.naoSalvo,`danger`);return}_=null,a(n),await b(),r()}async function E(e){if(e.nome.trim()===``){v=o.contatos.semNome,r();return}let{posicao:t,...n}=e;await T(t===void 0?[...g,n]:g.map((e,r)=>r===t?n:e),o.contatos.salvo)}async function D(e,t){await u({titulo:o.contatos.excluirTitulo,texto:o.contatos.excluirTexto(t),rotuloConfirmar:o.acoes.excluir,variante:`danger`})&&await T(g.filter((t,n)=>n!==e),o.contatos.excluido)}function O(e){return n`
    <kk-dialog
      open
      class="contato-form"
      label=${e.posicao===void 0?o.contatos.novo:o.contatos.editar}
      has-form
      @kk-after-hide=${e=>{e.target===e.currentTarget&&C()}}
    >
      <div class="formulario">
        ${l(`nome`,{rotulo:o.contatos.nome,obrigatorio:!0,palavras:!0,valor:e.nome,conferidos:y,aoMudar:e=>w({nome:e})})}
        <kk-select
          name="papel"
          label=${o.contatos.papel}
          .value=${e.papel}
          @kk-change=${e=>w({papel:h(`contato.papel`,d(e))??`outro`})}
        >
          ${p(`contato.papel`)}
        </kk-select>
        ${l(`telefone`,{rotulo:o.contatos.telefone,ajuda:o.contatos.telefoneAjuda,tipo:`tel`,valor:e.telefone,conferidos:y,aoMudar:e=>w({telefone:e})})}
        ${v===``?i:n`<p class="erro" role="alert">${v}</p>`}
      </div>

      <div slot="footer" class="dialogo__acoes">
        ${e.posicao===void 0?i:n`
              <kk-button
                name="excluir"
                class="dialogo__excluir"
                variant="danger"
                outline
                @click=${()=>{_?.posicao!==void 0&&D(_.posicao,_.nome)}}
              >
                <kk-icon slot="prefix" name="trash"></kk-icon>${o.acoes.excluir}
              </kk-button>
            `}
        <kk-button name="cancelar" @click=${C}>${o.acoes.cancelar}</kk-button>
        <kk-button
          name="salvar"
          variant="primary"
          @click=${()=>{_!==null&&E(_)}}
        >
          <kk-icon slot="prefix" name="check"></kk-icon>${o.acoes.salvar}
        </kk-button>
      </div>
    </kk-dialog>
  `}function k(){S({nome:``,papel:`associacao`,telefone:``})}function A(e,t){return n`
    <div class="contato" data-contato=${t}>
      <button class="linha" @click=${()=>S({...e,posicao:t})}>
        <kk-icon class="linha__icone" name=${e.papel===`medico`?`stethoscope`:`address-book`}></kk-icon>
        <span class="linha__texto">
          <span class="linha__rotulo">${e.nome}</span>
          <span class="linha__sub">${m(`contato.papel`,e.papel)}</span>
        </span>
        <kk-icon class="linha__seta" name="pencil"></kk-icon>
      </button>
      ${e.telefone===``?i:n`<p class="contato__telefone">${f(e)}</p>`}
    </div>
  `}function j(){return g.length===0?n`
      <div class="vazio">
        <kk-icon class="vazio__icone" name="address-book"></kk-icon>
        <strong>${o.contatos.vazio}</strong>
        <p>${o.contatos.vazioTexto}</p>
        <kk-button name="novo" variant="primary" @click=${k}>
          <kk-icon slot="prefix" name="plus"></kk-icon>${o.contatos.novo}
        </kk-button>
      </div>
    `:n`<div class="lista">${g.map(A)}</div>`}var M={aoVoltar(){return _!==null&&(C(),!0)},acoes(){if(x.terminou)return n`<kk-icon-button name="plus" label=${o.contatos.novo} @click=${k}></kk-icon-button>`},conteudo(){let e=x.espera();return e===null?n`${j()} ${_===null?i:O(_)}`:e}};export{M as telaContatos};