import{i as e,r as t}from"./ficha-Bhn_Nk-I.js";import{Mt as n,Nt as r,Rt as i,W as a,b as o,c as s,q as c}from"./dados-M3l_fBsR.js";import{t as l}from"./chunk.UPMWBJLC-DQxGF_9s.js";import{H as u,Q as d,R as f,V as p,g as m,k as h,tt as g}from"./index-CsOH-H_m.js";import{t as _}from"./campos-Ba2iGFQq.js";import{t as v}from"./dialogo-B_xyroSP.js";import{n as y,r as b,t as x}from"./listas-fjDbQiTi.js";var S=[],C=new Map,w=null,T=``,E=0,D=new Set;async function O(){S=await o();let e=await Promise.all(S.map(async e=>[e.id,(await c(e.id)).length]));C=new Map(e)}var k=new l(`Pessoas`,O);g(`pessoas`,()=>{k.esquecer(),w=null});function A(e){return E+=1,{...e,vez:e.id??-E}}async function j(e){let t=await c(e.id);M({id:e.id,nome:e.nome,relacao:e.relacao,nascimento:e.nascimento,ultima_consulta:e.ultima_consulta,observacoes:e.observacoes,ativo:e.ativo===1,sintomas:t.map(e=>A({id:e.id,sintoma:e.sintoma,nome:e.nome,direcao:e.direcao,tipo:e.tipo,ordem:e.ordem,ativo:e.ativo})),removidos:[]})}function M(e){w=e,T=``,D.clear(),d()}function N(){M({nome:``,relacao:S.length===0?`eu`:`cuido`,nascimento:``,ultima_consulta:``,observacoes:``,ativo:!0,sintomas:[],removidos:[]})}function P(){w=null,T=``,d()}function F(e){w!==null&&(w={...w,...e})}function I(e){return e.sintoma===`outro`&&e.nome.trim()!==``?e.nome.trim():b(`sintoma`,e.sintoma)}function L(e){if(e.nome.trim()===``)return h.pessoas.semNome;let t=new Set;for(let n of e.sintomas){if(n.sintoma===`outro`&&n.nome.trim()===``)return h.pessoas.semNomeDoOutro;let e=`${n.sintoma}|${n.nome.trim()}`;if(t.has(e))return h.pessoas.repetido(I(n));t.add(e)}return``}async function R(e){if(T=L(e),T!==``)d();else{try{await a({...e.id===void 0?{}:{id:e.id},nome:e.nome.trim(),relacao:e.relacao,nascimento:e.nascimento,ultima_consulta:e.ultima_consulta,observacoes:e.observacoes,ativo:+!!e.ativo},e.sintomas.map(({vez:e,...t})=>({...t,nome:t.sintoma===`outro`?t.nome.trim():``})),e.removidos)}catch(e){console.error(`Pessoas: a gravação falhou.`,e),m(h.pessoas.naoSalva,`danger`);return}w=null,m(h.pessoas.salva),await O(),d()}}async function z(e,t){if(await v({titulo:h.pessoas.excluirTitulo,texto:h.pessoas.excluirTexto(t),rotuloConfirmar:h.acoes.excluir,variante:`danger`})){try{await s(e)}catch(e){console.error(`Pessoas: a exclusão falhou.`,e),m(h.pessoas.naoExcluida,`danger`);return}w=null,m(h.pessoas.excluida),await O(),d()}}function B(e){w!==null&&(F({sintomas:e([...w.sintomas])}),d())}function V(){if(w===null)return;let e=new Set(w.sintomas.map(e=>e.sintoma)),t=i.sintoma.find(t=>t!==`outro`&&!e.has(t))??`outro`;B(e=>[...e,A({sintoma:t,nome:``,...r(t),ordem:e.length,ativo:1})])}function H(e,t){B(n=>n.map(n=>n.vez===e?{...n,...t}:n))}function U(e,t){B(n=>{let r=e+t,[i]=n.splice(e,1);return i!==void 0&&n.splice(r,0,i),n})}function W(e){if(w===null)return;let t=w.sintomas.find(t=>t.vez===e);t?.id!==void 0&&F({removidos:[...w.removidos,t.id]}),B(t=>t.filter(t=>t.vez!==e))}function G(t,n,i){let a=I(t);return u`
    <div class="sintoma" data-sintoma=${t.sintoma}>
      <div class="formulario__par">
        <kk-select
          name="sintoma"
          label=${h.pessoas.sintoma}
          .value=${t.sintoma}
          @kk-change=${n=>{let i=x(`sintoma`,e(n))??`outro`;H(t.vez,{sintoma:i,...r(i)})}}
        >
          ${y(`sintoma`)}
        </kk-select>
        ${t.sintoma===`outro`?_(`nomeDoSintoma`,{rotulo:h.pessoas.nomeDoOutro,valor:t.nome,conferidos:D,aoMudar:e=>{w!==null&&F({sintomas:w.sintomas.map(n=>n.vez===t.vez?{...n,nome:e}:n)})}}):p}
      </div>
      <div class="formulario__par">
        <kk-select
          name="direcao"
          label=${h.pessoas.direcao}
          .value=${t.direcao}
          @kk-change=${n=>H(t.vez,{direcao:x(`sintoma.direcao`,e(n))??`menor`})}
        >
          ${y(`sintoma.direcao`)}
        </kk-select>
        <kk-select
          name="tipo"
          label=${h.pessoas.tipo}
          .value=${t.tipo}
          @kk-change=${n=>H(t.vez,{tipo:x(`sintoma.tipo`,e(n))??`nota`})}
        >
          ${y(`sintoma.tipo`)}
        </kk-select>
      </div>
      <div class="sintoma__acoes">
        <kk-icon-button
          name="arrow-up"
          label=${h.pessoas.subir(a)}
          ?disabled=${n===0}
          @click=${()=>U(n,-1)}
        ></kk-icon-button>
        <kk-icon-button
          name="arrow-down"
          label=${h.pessoas.descer(a)}
          ?disabled=${n===i-1}
          @click=${()=>U(n,1)}
        ></kk-icon-button>
        <kk-icon-button
          name="trash"
          label=${h.pessoas.tirar(a)}
          @click=${()=>W(t.vez)}
        ></kk-icon-button>
      </div>
    </div>
  `}function K(e){return u`
    <fieldset class="caixas" data-grupo="sintomas">
      <legend class="caixas__titulo">${h.pessoas.sintomas}</legend>
      <p class="caixas__ajuda">${h.pessoas.sintomasAjuda}</p>
      ${e.sintomas.length===0?u`<p class="caixas__ajuda">${h.pessoas.semSintomas}</p>`:e.sintomas.map((t,n)=>G(t,n,e.sintomas.length))}
      <kk-button name="acrescentar-sintoma" @click=${V}>
        <kk-icon slot="prefix" name="plus"></kk-icon>${h.pessoas.novoSintoma}
      </kk-button>
    </fieldset>
  `}function q(n){return u`
    <kk-dialog
      open
      class="pessoa-form"
      label=${n.id===void 0?h.pessoas.nova:h.pessoas.editar}
      has-form
      @kk-after-hide=${e=>{e.target===e.currentTarget&&P()}}
    >
      <div class="formulario">
        ${_(`nome`,{rotulo:h.pessoas.nome,obrigatorio:!0,palavras:!0,valor:n.nome,conferidos:D,aoMudar:e=>F({nome:e})})}

        <div class="formulario__par">
          <kk-select
            name="relacao"
            label=${h.pessoas.relacao}
            help-text=${h.pessoas.relacaoAjuda}
            .value=${n.relacao}
            @kk-change=${t=>F({relacao:x(`pessoa.relacao`,e(t))??`eu`})}
          >
            ${y(`pessoa.relacao`)}
          </kk-select>
          <kk-input
            name="nascimento"
            type="date"
            label=${h.pessoas.nascimento}
            .value=${n.nascimento}
            @kk-input=${t=>F({nascimento:e(t)})}
          ></kk-input>
        </div>

        <kk-input
          name="ultima_consulta"
          type="date"
          label=${h.pessoas.ultimaConsulta}
          help-text=${h.pessoas.ultimaConsultaAjuda}
          .value=${n.ultima_consulta}
          @kk-input=${t=>F({ultima_consulta:e(t)})}
        ></kk-input>

        ${K(n)}

        ${_(`observacoes`,{rotulo:h.pessoas.observacoes,linhas:3,valor:n.observacoes,conferidos:D,aoMudar:e=>F({observacoes:e})})}

        <kk-switch
          name="ativo"
          help-text=${h.pessoas.ativoAjuda}
          ?checked=${n.ativo}
          @kk-change=${e=>F({ativo:t(e)})}
        >
          ${h.pessoas.ativo}
        </kk-switch>

        ${T===``?p:u`<p class="erro" role="alert">${T}</p>`}
      </div>

      <div slot="footer" class="dialogo__acoes">
        ${n.id===void 0?p:u`
              <kk-button
                name="excluir"
                class="dialogo__excluir"
                variant="danger"
                outline
                @click=${()=>{w?.id!==void 0&&z(w.id,w.nome)}}
              >
                <kk-icon slot="prefix" name="trash"></kk-icon>${h.acoes.excluir}
              </kk-button>
            `}
        <kk-button name="cancelar" @click=${P}>${h.acoes.cancelar}</kk-button>
        <kk-button
          name="salvar"
          variant="primary"
          @click=${()=>{w!==null&&R(w)}}
        >
          <kk-icon slot="prefix" name="check"></kk-icon>${h.acoes.salvar}
        </kk-button>
      </div>
    </kk-dialog>
  `}function J(e){let t=n(e.nascimento,f());return[b(`pessoa.relacao`,e.relacao),t===void 0?``:h.pessoas.idade(t),h.pessoas.contagemDeSintomas(C.get(e.id)??0),e.ativo===1?``:h.pessoas.inativa].filter(e=>e!==``).join(` · `)}function Y(e){return u`
    <button class="linha" data-pessoa=${e.id} @click=${()=>void j(e)}>
      <kk-icon class="linha__icone" name=${e.relacao===`eu`?`user`:`heart-handshake`}></kk-icon>
      <span class="linha__texto">
        <span class="linha__rotulo">${e.nome}</span>
        <span class="linha__sub">${J(e)}</span>
      </span>
      <kk-icon class="linha__seta" name="chevron-right"></kk-icon>
    </button>
  `}function X(){return S.length===0?u`
      <div class="vazio">
        <kk-icon class="vazio__icone" name="users"></kk-icon>
        <strong>${h.pessoas.vazio}</strong>
        <p>${h.pessoas.vazioTexto}</p>
        <kk-button name="nova" variant="primary" @click=${N}>
          <kk-icon slot="prefix" name="plus"></kk-icon>${h.pessoas.nova}
        </kk-button>
      </div>
    `:u`<div class="lista">${S.map(Y)}</div>`}var Z={aoVoltar(){return w!==null&&(P(),!0)},acoes(){if(k.terminou)return u`<kk-icon-button name="plus" label=${h.pessoas.nova} @click=${N}></kk-icon-button>`},conteudo(){let e=k.espera();return e===null?u`${X()} ${w===null?p:q(w)}`:e}};export{Z as telaPessoas};