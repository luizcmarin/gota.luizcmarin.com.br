import{r as e}from"./ficha-Bhn_Nk-I.js";import{$ as t,C as n,H as r,M as i,Q as a,S as o,Z as s,_ as c,b as l,et as u,g as d,k as f,tt as p,v as m,y as h}from"./index-CsOH-H_m.js";import{t as g}from"./chunk.UPMWBJLC-DQxGF_9s.js";import{I as _,Y as v,w as y}from"./dados-M3l_fBsR.js";import{r as b,t as x}from"./campos-Ba2iGFQq.js";function S(e,t,n){let r=e.indexOf(t);if(n===`ArrowRight`)return e[(r+1)%e.length];if(n===`ArrowLeft`)return e[(r-1+e.length)%e.length];if(n===`Home`)return e[0];if(n===`End`)return e[e.length-1]}function C(e){let{abas:n,atual:r,prefixo:i,ir:a}=e,o=e=>{let t=S(n,r,e.key);t!==void 0&&(e.preventDefault(),a(t,!0))};return t`
    <div class=${e.classe?`chips ${e.classe}`:`chips`} role="tablist" aria-label=${e.rotulo}>
      ${n.map(n=>t`
          <button
            type="button"
            class="chip"
            role="tab"
            id=${`${i}-aba-${n}`}
            aria-controls=${`${i}-painel`}
            aria-selected=${r===n}
            tabindex=${r===n?0:-1}
            ?data-ativo=${r===n}
            @click=${()=>a(n)}
            @keydown=${o}
          >
            <kk-icon name=${e.icones[n]}></kk-icon>
            ${e.nome(n)}
          </button>
        `)}
    </div>
  `}function w({acessibilidade:e,tema:n,notificar:r,frases:i}){let{lerAcessibilidade:o,mudarAcessibilidade:s}=e;function c(e){s(e),a()}function d(e,n,r){return t`
      <kk-switch
        class="kk-acessibilidade__opcao"
        name=${e}
        help-text=${r}
        ?checked=${o()[e]}
        @kk-change=${t=>{c({[e]:t.target.checked})}}
      >
        ${n}
      </kk-switch>
    `}function f(){let e=o().texto;return t`
      <div class="kk-acessibilidade__opcao">
        <span class="kk-acessibilidade__rotulo" id="a11y-texto">${i.texto}</span>
        <div class="kk-acessibilidade__graus" role="radiogroup" aria-labelledby="a11y-texto">
          ${h.map(n=>t`
              <button
                type="button"
                class="chip kk-acessibilidade__grau"
                role="radio"
                aria-checked=${n===e}
                ?data-ativo=${n===e}
                data-grau=${n}
                style="font-size: ${n/100}em"
                @click=${()=>c({texto:n})}
              >
                ${i.grau(n)}
              </button>
            `)}
        </div>
        <p class="kk-acessibilidade__ajuda">${i.textoAjuda}</p>
      </div>
    `}function p(){return t`
      <kk-switch
        class="kk-acessibilidade__opcao"
        help-text=${i.temaAjuda}
        ?checked=${n.temaAtual()===`escuro`}
        @kk-change=${e=>{n.aplicarTema(e.target.checked?`escuro`:`claro`),a()}}
      >
        ${i.tema}
      </kk-switch>
    `}function g(e,n,r){return t`
      <div class="kk-acessibilidade__sistema">
        <kk-icon name=${e}></kk-icon>
        <div>
          <strong>${n}</strong>
          <p>${r}</p>
        </div>
      </div>
    `}let _=matchMedia(`(prefers-reduced-motion: reduce)`).matches;return t`
    <div class="kk-acessibilidade">
      <p class="kk-acessibilidade__intro">${i.intro}</p>

      <h3 class="secao"><kk-icon name="eye"></kk-icon>${i.visao}</h3>
      ${f()} ${p()}
      ${d(`contraste`,i.contraste,i.contrasteAjuda)}
      ${d(`sublinhar`,i.sublinhar,i.sublinharAjuda)}
      ${d(`espacamento`,i.espacamento,i.espacamentoAjuda)}

      <h3 class="secao"><kk-icon name="player-pause"></kk-icon>${i.movimentoSecao}</h3>
      ${d(`movimento`,i.movimento,i.movimentoAjuda)}
      ${_?t`<p class="kk-acessibilidade__nota">${i.movimentoSistema}</p>`:u}

      <h3 class="secao"><kk-icon name="hand-finger"></kk-icon>${i.toqueSecao}</h3>
      ${d(`alvos`,i.alvos,i.alvosAjuda)} ${d(`foco`,i.foco,i.focoAjuda)}

      <h3 class="secao"><kk-icon name="ear"></kk-icon>${i.avisosSecao}</h3>
      ${l()?d(`vibrar`,i.vibrar,i.vibrarAjuda):t`<p class="kk-acessibilidade__nota">${i.semVibracao}</p>`}

      <h3 class="secao"><kk-icon name="device-mobile"></kk-icon>${i.sistemaSecao}</h3>
      ${g(`speakerphone`,i.leitorTitulo,i.leitorTexto)}
      ${g(`typography`,i.fonteTitulo,i.fonteTexto)}
      ${g(`zoom-in`,i.zoomTitulo,i.zoomTexto)}

      <div class="kk-acessibilidade__normas">
        <kk-icon name="accessible"></kk-icon>
        <p>${i.normas}</p>
      </div>

      <kk-button
        class="kk-acessibilidade__restaurar"
        variant="neutral"
        outline
        @click=${()=>{c(m),r(i.restaurado,`neutral`)}}
      >
        <kk-icon slot="prefix" name="refresh"></kk-icon>
        ${i.restaurar}
      </kk-button>
    </div>
  `}function T(){return w({acessibilidade:c,tema:{temaAtual:n,aplicarTema:o},notificar:d,frases:f.acessibilidade})}var E=800,D=[`janelaDeMin`,`janelaAteMin`,`avisoEstoqueDias`],O=N(v),k=v.medidas,A=``,j,M=new Set;function N(e){return{horaCorte:e.horaCorte,janelaDeMin:String(e.janelaDeMin),janelaAteMin:String(e.janelaAteMin),avisoEstoqueDias:String(e.avisoEstoqueDias)}}var P=new g(`Ajustes`,async()=>{let e=await y();O=N(e),k=e.medidas,A=``,M.clear()});p(`ajustes`,()=>{P.esquecer(),G=null});function F(){let e={medidas:k},t=0;for(let n of[`horaCorte`,...D]){let r=O[n].trim();r!==``&&(b(n,r)===void 0?n===`horaCorte`?e.horaCorte=r:e[n]=Number(r):t+=1)}return{dados:e,tortos:t}}async function I(){let{dados:e,tortos:t}=F();try{let n=await _(e),r=i(Date.now());A=e.janelaDeMin!==void 0&&e.janelaDeMin!==n.janelaDeMin||e.janelaAteMin!==void 0&&e.janelaAteMin!==n.janelaAteMin?f.ajustes.janelaTorta:t===0?f.ajustes.salvoAs(r):f.ajustes.salvoComAviso(r,t)}catch(e){console.error(`Ajustes: a gravação falhou.`,e),A=s(e)}a()}function L(){A=f.ajustes.salvando,clearTimeout(j),j=setTimeout(()=>void I(),E)}function R(e,t){O={...O,[e]:t},L()}function z(){return r`
    <div class="formulario">
      <p class="ajustes__status" aria-live="polite">${A}</p>
      <p class="ajustes__intro">${f.ajustes.tratamentoIntro}</p>

      ${x(`horaCorte`,{rotulo:f.ajustes.horaCorte,ajuda:f.ajustes.horaCorteAjuda,modo:`numeric`,maximo:5,valor:O.horaCorte,conferidos:M,aoMudar:e=>R(`horaCorte`,e)})}

      <h2 class="secao">${f.ajustes.secaoCheckin}</h2>
      <p class="ajustes__intro">${f.ajustes.checkinIntro}</p>
      <div class="formulario__par">
        ${x(`janelaDeMin`,{rotulo:f.ajustes.janelaDe,ajuda:f.ajustes.janelaDeAjuda,modo:`numeric`,valor:O.janelaDeMin,conferidos:M,aoMudar:e=>R(`janelaDeMin`,e)})}
        ${x(`janelaAteMin`,{rotulo:f.ajustes.janelaAte,ajuda:f.ajustes.janelaAteAjuda,modo:`numeric`,valor:O.janelaAteMin,conferidos:M,aoMudar:e=>R(`janelaAteMin`,e)})}
      </div>

      <h2 class="secao">${f.ajustes.secaoEstoque}</h2>
      ${x(`avisoEstoqueDias`,{rotulo:f.ajustes.avisoEstoque,ajuda:f.ajustes.avisoEstoqueAjuda,modo:`numeric`,valor:O.avisoEstoqueDias,conferidos:M,aoMudar:e=>R(`avisoEstoqueDias`,e)})}

      <h2 class="secao">${f.ajustes.secaoMedidas}</h2>
      <kk-switch
        name="medidas"
        help-text=${f.ajustes.medidasAjuda}
        ?checked=${k}
        @kk-change=${t=>{k=e(t),L(),a()}}
      >
        ${f.ajustes.medidas}
      </kk-switch>
    </div>
  `}var B=[`tratamento`,`acessibilidade`],V={tratamento:`#/ajustes`,acessibilidade:`#/ajustes/acessibilidade`},H={tratamento:`adjustments`,acessibilidade:`accessible`};function U(e){return e===`acessibilidade`?f.ajustes.abaAcessibilidade:f.ajustes.abaTratamento}var W=`tratamento`,G=null;function K(e,t=!1){W=e,history.replaceState(history.state,``,V[e]),a(),t&&document.querySelector(`#ajustes-aba-${e}`)?.focus()}function q(){return C({abas:B,atual:W,prefixo:`ajustes`,rotulo:f.ajustes.abas,icones:H,nome:U,ir:K,classe:`ajustes__abas`})}function J(e){let t=e.args[0];return B.find(e=>e===t)??`tratamento`}var Y={conteudo(e){let t=e.args.join(`/`);t!==G&&(W=J(e),G=t);let n=W===`acessibilidade`?null:P.espera();return r`
      ${q()}
      <div id="ajustes-painel" role="tabpanel" aria-labelledby=${`ajustes-aba-${W}`}>
        ${n??(W===`acessibilidade`?T():z())}
      </div>
    `}};export{Y as telaAjustes};