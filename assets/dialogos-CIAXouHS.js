import{H as e,L as t,Q as n,R as r,V as i,g as a,k as o}from"./index-CsOH-H_m.js";import{B as s,D as c,H as l,L as u,R as ee,Rt as te,U as ne,_t as re,d as ie,i as ae,j as oe,jt as d,n as se,o as ce,r as le,s as ue}from"./dados-M3l_fBsR.js";import{n as de,t as f}from"./campos-Ba2iGFQq.js";import{t as p}from"./dialogo-B_xyroSP.js";import{n as m}from"./escala-DntWKcEx.js";import{i as h,r as g}from"./ficha-Bhn_Nk-I.js";import{n as fe,r as _,t as v}from"./listas-fjDbQiTi.js";import{i as pe,o as me}from"./dose-BALZdxgz.js";var y=null,b=async()=>{},x=``,S=new Set;function he(){return y!==null}function C(){y=null,x=``,n()}function ge(e,t,r,i,a,o){y={...a===void 0?{}:{id:a.id},pessoa:e,sintomas:t,tipo:r,dia:i,notas:{...a?.notas??{}},pgic:a?.pgic??0,observacoes:a?.observacoes??``},b=o,x=``,S.clear(),n()}function _e(e){switch(e){case`base`:return o.avaliacao.base;case`base_lembrada`:return o.avaliacao.baseLembrada;case`semanal`:return o.pgic.titulo;default:return o.avaliacao.diaria}}async function ve(e){let t=e.tipo===`semanal`;if(x=t&&e.pgic===0?o.pgic.semResposta:!t&&Object.keys(e.notas).length===0?o.escala.semResposta:``,x!==``)n();else{try{await u({...e.id===void 0?{}:{id:e.id},pessoa_id:e.pessoa.id,dia:e.dia,tipo:e.tipo,notas:t?{}:e.notas,pgic:t?e.pgic:0,observacoes:e.observacoes.trim()})}catch(e){console.error(`Avaliação: a gravação falhou.`,e),a(o.avaliacao.naoSalva,`danger`);return}y=null,a(o.avaliacao.salva),await b(),n()}}async function ye(e){await p({titulo:o.avaliacao.excluirTitulo,texto:o.avaliacao.excluirTexto,rotuloConfirmar:o.acoes.excluir,variante:`danger`})&&(await se(e),y=null,a(o.avaliacao.excluida),await b(),n())}function be(t){return e`
    <p class="pgic__pergunta">${o.pgic.pergunta(t.pessoa.relacao,t.pessoa.nome)}</p>
    <div class="pgic" role="radiogroup" aria-label=${o.pgic.titulo}>
      ${o.pgic.opcoes.map((r,i)=>e`
          <button
            type="button"
            class="chip pgic__opcao"
            role="radio"
            data-pgic=${i+1}
            aria-checked=${t.pgic===i+1?`true`:`false`}
            ?data-ativo=${t.pgic===i+1}
            @click=${()=>{y!==null&&(y.pgic=i+1),n()}}
          >
            ${r}
          </button>
        `)}
    </div>
  `}function xe(t){return e`
    <kk-dialog
      open
      class="avaliacao-form"
      data-tipo=${t.tipo}
      label=${_e(t.tipo)}
      has-form
      @kk-after-hide=${e=>{e.target===e.currentTarget&&C()}}
    >
      <div class="formulario">
        ${t.tipo===`base_lembrada`?e`<p class="caixas__ajuda">${o.avaliacao.lembradaTexto}</p>`:i}
        ${t.tipo===`semanal`?be(t):m(t.sintomas,t.pessoa,t.notas)}
        ${f(`observacoes`,{rotulo:o.avaliacao.observacoes,linhas:2,valor:t.observacoes,conferidos:S,aoMudar:e=>{y!==null&&(y.observacoes=e)}})}
        ${x===``?i:e`<p class="erro" role="alert">${x}</p>`}
      </div>

      <div slot="footer" class="dialogo__acoes">
        ${t.id===void 0?i:e`
              <kk-button
                name="excluir"
                class="dialogo__excluir"
                variant="danger"
                outline
                @click=${()=>{y?.id!==void 0&&ye(y.id)}}
              >
                <kk-icon slot="prefix" name="trash"></kk-icon>${o.acoes.excluir}
              </kk-button>
            `}
        <kk-button name="cancelar" @click=${C}>${o.acoes.cancelar}</kk-button>
        <kk-button
          name="salvar"
          variant="primary"
          @click=${()=>{y!==null&&ve(y)}}
        >
          <kk-icon slot="prefix" name="check"></kk-icon>${o.acoes.salvar}
        </kk-button>
      </div>
    </kk-dialog>
  `}function Se(){return y===null?i:xe(y)}var w=null,T=async()=>{},E=``;function Ce(){return w!==null}function D(){w=null,E=``,n()}function we(e,r,i,a,o,s){w={...o===void 0?{}:{id:o.id},pessoa:e,sintomas:r,tomada:i,remedio:a,quando:o?.quando??t(),notas:{...o?.notas??{}},efeitos:[...o?.efeitos??[]]},T=s,E=``,n()}async function Te(e){if(Object.keys(e.notas).length===0&&e.efeitos.length===0)E=o.escala.semResposta,n();else{try{await ee({...e.id===void 0?{}:{id:e.id},tomada_id:e.tomada.id,quando:e.quando,minutos:Math.max(0,re(e.tomada.quando,e.quando)),notas:e.notas,efeitos:e.efeitos})}catch(e){console.error(`Check-in: a gravação falhou.`,e),a(o.checkin.naoSalvo,`danger`);return}w=null,a(o.checkin.salvo),await T(),n()}}async function Ee(e){await p({titulo:o.checkin.excluirTitulo,texto:o.checkin.excluirTexto,rotuloConfirmar:o.acoes.excluir,variante:`danger`})&&(await le(e),w=null,a(o.checkin.excluido),await T(),n())}function De(t){return e`
    <p class="formulario__dica">${o.checkin.efeitos}</p>
    <div class="chips">
      ${te.efeito.filter(e=>e!==`outro`).map(r=>{let i=t.efeitos.includes(r);return e`
            <button
              type="button"
              class="chip"
              data-efeito=${r}
              aria-pressed=${i?`true`:`false`}
              ?data-ativo=${i}
              @click=${()=>{w!==null&&(w.efeitos=i?w.efeitos.filter(e=>e!==r):[...w.efeitos,r],n())}}
            >
              ${_(`efeito`,r)}
            </button>
          `})}
    </div>
  `}function Oe(t){return e`
    <kk-dialog
      open
      class="checkin-form"
      label=${o.checkin.titulo}
      has-form
      @kk-after-hide=${e=>{e.target===e.currentTarget&&D()}}
    >
      <div class="formulario">
        <p class="caixas__ajuda">
          ${o.checkin.chamada(Math.max(0,re(t.tomada.quando,t.quando)),t.remedio)}
        </p>
        ${m(t.sintomas,t.pessoa,t.notas,!0)} ${De(t)}
        ${E===``?i:e`<p class="erro" role="alert">${E}</p>`}
      </div>

      <div slot="footer" class="dialogo__acoes">
        ${t.id===void 0?i:e`
              <kk-button
                name="excluir"
                class="dialogo__excluir"
                variant="danger"
                outline
                @click=${()=>{w?.id!==void 0&&Ee(w.id)}}
              >
                <kk-icon slot="prefix" name="trash"></kk-icon>${o.acoes.excluir}
              </kk-button>
            `}
        <kk-button name="cancelar" @click=${D}>${o.acoes.cancelar}</kk-button>
        <kk-button
          name="salvar"
          variant="primary"
          @click=${()=>{w!==null&&Te(w)}}
        >
          <kk-icon slot="prefix" name="check"></kk-icon>${o.acoes.salvar}
        </kk-button>
      </div>
    </kk-dialog>
  `}function ke(){return w===null?i:Oe(w)}var O=null,k=async()=>{},A=``,j=new Set;function Ae(){return O!==null}function M(){O=null,A=``,n()}function je(e,r,i){let a=t();O=r===void 0?{pessoaId:e,efeito:`sonolencia`,descricao:``,grau:1,dia:a.slice(0,10),hora:a.slice(11,16),passou:!1,diaFim:a.slice(0,10),horaFim:a.slice(11,16)}:{id:r.id,pessoaId:e,efeito:r.efeito,descricao:r.descricao,grau:r.grau,dia:r.inicio.slice(0,10),hora:r.inicio.slice(11,16),passou:r.fim!==``,diaFim:(r.fim===``?a:r.fim).slice(0,10),horaFim:(r.fim===``?a:r.fim).slice(11,16)},k=i,A=``,j.clear(),n()}function N(e){O!==null&&(O={...O,...e})}async function Me(e){let r=e.hora.trim().padStart(5,`0`),i=e.horaFim.trim().padStart(5,`0`),c=`${e.dia}T${r}`,l=e.passou?`${e.diaFim}T${i}`:``;if(A=e.efeito===`outro`&&e.descricao.trim()===``?o.efeitos.semDescricao:!d(r)||e.passou&&!d(i)?o.tomada.semHora:c>t()?o.tomada.noFuturo:l!==``&&l<c?o.efeitos.fimAntes:``,A!==``)n();else{try{await s({...e.id===void 0?{}:{id:e.id},pessoa_id:e.pessoaId,efeito:e.efeito,descricao:e.descricao.trim(),grau:Math.min(3,Math.max(1,e.grau)),inicio:c,fim:l})}catch(e){console.error(`Efeito: a gravação falhou.`,e),a(o.efeitos.naoSalvo,`danger`);return}O=null,a(e.grau===3?o.efeitos.intenso:o.efeitos.salvo,e.grau===3?`warning`:`success`),await k(),n()}}async function Ne(e){await p({titulo:o.efeitos.excluirTitulo,texto:o.efeitos.excluirTexto,rotuloConfirmar:o.acoes.excluir,variante:`danger`})&&(await ae(e),O=null,a(o.efeitos.excluido),await k(),n())}function Pe(t){return e`
    <kk-dialog
      open
      class="efeito-form"
      label=${t.id===void 0?o.efeitos.novo:o.efeitos.editar}
      has-form
      @kk-after-hide=${e=>{e.target===e.currentTarget&&M()}}
    >
      <div class="formulario">
        <kk-select
          name="efeito"
          label=${o.efeitos.efeito}
          .value=${t.efeito}
          @kk-change=${e=>{N({efeito:v(`efeito`,h(e))??t.efeito}),n()}}
        >
          ${fe(`efeito`)}
        </kk-select>
        ${f(`descricao`,{rotulo:t.efeito===`outro`?o.efeitos.descricaoOutro:o.efeitos.descricao,obrigatorio:t.efeito===`outro`,valor:t.descricao,conferidos:j,aoMudar:e=>N({descricao:e})})}
        <p class="formulario__dica">${o.efeitos.grau}</p>
        <div class="chips" role="radiogroup" aria-label=${o.efeitos.grau}>
          ${o.efeitos.graus.map((r,i)=>e`
              <button
                type="button"
                class="chip"
                role="radio"
                data-grau=${i+1}
                aria-checked=${t.grau===i+1?`true`:`false`}
                ?data-ativo=${t.grau===i+1}
                @click=${()=>{N({grau:i+1}),n()}}
              >
                ${r}
              </button>
            `)}
        </div>
        ${t.grau===3?e`<kk-alert class="efeito__intenso" variant="danger" open>
                <kk-icon slot="icon" name="alert-triangle"></kk-icon>${o.efeitos.intenso}
              </kk-alert>`:i}
        <div class="formulario__par">
          <kk-input
            name="dia"
            type="date"
            label=${o.tomada.dia}
            max=${r()}
            .value=${t.dia}
            @kk-input=${e=>N({dia:h(e)})}
          ></kk-input>
          ${f(`hora`,{rotulo:o.efeitos.inicio,modo:`numeric`,placeholder:`08:00`,valor:t.hora,conferidos:j,aoMudar:e=>N({hora:e})})}
        </div>
        <kk-switch
          name="passou"
          ?checked=${t.passou}
          @kk-change=${e=>{N({passou:g(e)}),n()}}
        >
          ${o.efeitos.fim}
        </kk-switch>
        ${t.passou?e`
              <div class="formulario__par">
                <kk-input
                  name="diaFim"
                  type="date"
                  label=${o.tomada.dia}
                  .value=${t.diaFim}
                  @kk-input=${e=>N({diaFim:h(e)})}
                ></kk-input>
                <kk-input
                  name="horaFim"
                  inputmode="numeric"
                  label=${o.efeitos.fimHora}
                  placeholder="08:00"
                  .value=${t.horaFim}
                  @kk-input=${e=>N({horaFim:h(e)})}
                ></kk-input>
              </div>
            `:i}
        ${A===``?i:e`<p class="erro" role="alert">${A}</p>`}
      </div>

      <div slot="footer" class="dialogo__acoes">
        ${t.id===void 0?i:e`
              <kk-button
                name="excluir"
                class="dialogo__excluir"
                variant="danger"
                outline
                @click=${()=>{O?.id!==void 0&&Ne(O.id)}}
              >
                <kk-icon slot="prefix" name="trash"></kk-icon>${o.acoes.excluir}
              </kk-button>
            `}
        <kk-button name="cancelar" @click=${M}>${o.acoes.cancelar}</kk-button>
        <kk-button
          name="salvar"
          variant="primary"
          @click=${()=>{O!==null&&Me(O)}}
        >
          <kk-icon slot="prefix" name="check"></kk-icon>${o.acoes.salvar}
        </kk-button>
      </div>
    </kk-dialog>
  `}function Fe(){return O===null?i:Pe(O)}var P=null,F=async()=>{},I=``,L=new Set;function Ie(){return P!==null}function R(){P=null,I=``,n()}var z=e=>e===0?``:String(e);function Le(e,r,i){let a=r?.quando??t();P={...r===void 0?{}:{id:r.id},pessoaId:e,sistolica:z(r?.sistolica??0),diastolica:z(r?.diastolica??0),pulso:z(r?.pulso??0),dia:a.slice(0,10),hora:a.slice(11,16),observacoes:r?.observacoes??``},F=i,I=``,L.clear(),n()}function B(e){P!==null&&(P={...P,...e})}function V(e){let t=Number(e.trim());return Number.isInteger(t)&&t>0?t:0}async function Re(e){let r=V(e.sistolica),i=V(e.diastolica),s=V(e.pulso),c=e.hora.trim().padStart(5,`0`),u=`${e.dia}T${c}`;if(I=r===0&&i===0&&s===0?o.medidas.vazia:r===0==(i===0)?r!==0&&r<=i?o.medidas.pressaoInvertida:d(c)?u>t()?o.tomada.noFuturo:``:o.tomada.semHora:o.medidas.pressaoPela,I!==``)n();else{try{await l({...e.id===void 0?{}:{id:e.id},pessoa_id:e.pessoaId,quando:u,sistolica:r,diastolica:i,pulso:s,observacoes:e.observacoes.trim()})}catch(e){console.error(`Medida: a gravação falhou.`,e),a(o.medidas.naoSalva,`danger`);return}P=null,a(o.medidas.salva),await F(),n()}}async function ze(e){await p({titulo:o.medidas.excluirTitulo,texto:o.medidas.excluirTexto,rotuloConfirmar:o.acoes.excluir,variante:`danger`})&&(await ce(e),P=null,a(o.medidas.excluida),await F(),n())}function Be(t){return e`
    <kk-dialog
      open
      class="medida-form"
      label=${t.id===void 0?o.medidas.nova:o.medidas.editar}
      has-form
      @kk-after-hide=${e=>{e.target===e.currentTarget&&R()}}
    >
      <div class="formulario">
        <div class="formulario__par">
          ${f(`sistolica`,{rotulo:o.medidas.sistolica,ajuda:o.medidas.sistolicaAjuda,modo:`numeric`,valor:t.sistolica,conferidos:L,aoMudar:e=>B({sistolica:e})})}
          ${f(`diastolica`,{rotulo:o.medidas.diastolica,ajuda:o.medidas.diastolicaAjuda,modo:`numeric`,valor:t.diastolica,conferidos:L,aoMudar:e=>B({diastolica:e})})}
        </div>
        ${f(`pulso`,{rotulo:o.medidas.pulso,modo:`numeric`,valor:t.pulso,conferidos:L,aoMudar:e=>B({pulso:e})})}
        <div class="formulario__par">
          <kk-input
            name="dia"
            type="date"
            label=${o.tomada.dia}
            max=${r()}
            .value=${t.dia}
            @kk-input=${e=>B({dia:h(e)})}
          ></kk-input>
          ${f(`hora`,{rotulo:o.tomada.hora,modo:`numeric`,placeholder:`08:00`,valor:t.hora,conferidos:L,aoMudar:e=>B({hora:e})})}
        </div>
        ${f(`observacoes`,{rotulo:o.medidas.observacoes,linhas:2,valor:t.observacoes,conferidos:L,aoMudar:e=>B({observacoes:e})})}
        ${I===``?i:e`<p class="erro" role="alert">${I}</p>`}
      </div>

      <div slot="footer" class="dialogo__acoes">
        ${t.id===void 0?i:e`
              <kk-button
                name="excluir"
                class="dialogo__excluir"
                variant="danger"
                outline
                @click=${()=>{P?.id!==void 0&&ze(P.id)}}
              >
                <kk-icon slot="prefix" name="trash"></kk-icon>${o.acoes.excluir}
              </kk-button>
            `}
        <kk-button name="cancelar" @click=${R}>${o.acoes.cancelar}</kk-button>
        <kk-button
          name="salvar"
          variant="primary"
          @click=${()=>{P!==null&&Re(P)}}
        >
          <kk-icon slot="prefix" name="check"></kk-icon>${o.acoes.salvar}
        </kk-button>
      </div>
    </kk-dialog>
  `}function Ve(){return P===null?i:Be(P)}var H=null,U=async()=>{},W=``,G=new Set;function He(){return H!==null}function K(){H=null,W=``,n()}function Ue(e,r,i){H={...r===void 0?{}:{id:r.id},pessoaId:e,quando:r?.quando??t(),texto:r?.texto??``,paraConsulta:r?.para_consulta===1,levadaEm:r?.levada_em??``},U=i,W=``,G.clear(),n()}function We(e){H!==null&&(H={...H,...e})}async function Ge(e){if(e.texto.trim()===``)W=o.notas.semTexto,n();else{try{await ne({...e.id===void 0?{}:{id:e.id},pessoa_id:e.pessoaId,quando:e.quando,texto:e.texto.trim(),para_consulta:+!!e.paraConsulta,levada_em:e.levadaEm})}catch(e){console.error(`Nota: a gravação falhou.`,e),a(o.notas.naoSalva,`danger`);return}H=null,a(o.notas.salva),await U(),n()}}async function Ke(e){await p({titulo:o.notas.excluirTitulo,texto:o.notas.excluirTexto,rotuloConfirmar:o.acoes.excluir,variante:`danger`})&&(await ue(e),H=null,a(o.notas.excluida),await U(),n())}function qe(t){return e`
    <kk-dialog
      open
      class="nota-form"
      label=${t.id===void 0?o.notas.nova:o.notas.editar}
      has-form
      @kk-after-hide=${e=>{e.target===e.currentTarget&&K()}}
    >
      <div class="formulario">
        ${f(`texto`,{rotulo:o.notas.texto,linhas:4,valor:t.texto,conferidos:G,aoMudar:e=>We({texto:e})})}
        <kk-switch
          name="para_consulta"
          help-text=${o.notas.paraConsultaAjuda}
          ?checked=${t.paraConsulta}
          @kk-change=${e=>We({paraConsulta:g(e)})}
        >
          ${o.notas.paraConsulta}
        </kk-switch>
        ${W===``?i:e`<p class="erro" role="alert">${W}</p>`}
      </div>

      <div slot="footer" class="dialogo__acoes">
        ${t.id===void 0?i:e`
              <kk-button
                name="excluir"
                class="dialogo__excluir"
                variant="danger"
                outline
                @click=${()=>{H?.id!==void 0&&Ke(H.id)}}
              >
                <kk-icon slot="prefix" name="trash"></kk-icon>${o.acoes.excluir}
              </kk-button>
            `}
        <kk-button name="cancelar" @click=${K}>${o.acoes.cancelar}</kk-button>
        <kk-button
          name="salvar"
          variant="primary"
          @click=${()=>{H!==null&&Ge(H)}}
        >
          <kk-icon slot="prefix" name="check"></kk-icon>${o.acoes.salvar}
        </kk-button>
      </div>
    </kk-dialog>
  `}function Je(){return H===null?i:qe(H)}var q=null,J=[],Y=async()=>{},X=``,Z=new Set,Ye=[`jejum`,`leve`,`gordura`,``];async function Xe(e,t){try{if(t&&e.situacao===`tomada`){let t=await c(e);if(t.passou){let e=[`thc`,`cbd`].filter(e=>t[e].passou).map(e=>o.teto.parte(e.toUpperCase(),pe(t[e].total),pe(t[e].teto))).join(`; `);if(!await p({titulo:o.teto.titulo,texto:o.teto.texto(e),rotuloConfirmar:o.teto.registrar,variante:`warning`}))return!1}}return await oe(e),!0}catch(e){return e instanceof Error&&e.message===`oleo_sem_frasco`?(a(o.hoje.semFrasco,`warning`),!1):(console.error(`Tomada: a gravação falhou.`,e),a(o.tomada.naoSalva,`danger`),!1)}}function Ze(){return q!==null}function Q(){q=null,X=``,n()}function Qe(e,r,i){let a=t();q={dia:a.slice(0,10),hora:a.slice(11,16),...e},J=[...r],Y=i,X=``,Z.clear(),n()}function $e(e,t,n){Qe({modo:`editar`,id:e.id,remedioId:e.remedio_id,receitaId:e.receita_id,horario:e.horario,...e.frasco_id===null?{}:{frascoId:e.frasco_id},situacao:e.situacao,unidade:v(`remedio.unidade`,e.unidade)??t.unidade,quantidade:me(e.quantidade),dia:e.quando.slice(0,10),hora:e.quando.slice(11,16),comida:e.comida,motivo:e.motivo},[t],n)}function et(e,t,n){return{modo:e,remedioId:t?.id??0,receitaId:null,horario:``,situacao:`tomada`,unidade:t?.unidade??`gota`,quantidade:``,comida:t?.tipo===`oleo`?n:``,motivo:``}}function $(e){q!==null&&(q={...q,...e})}async function tt(e){let r=J.find(t=>t.id===e.remedioId),i=Math.round(de(e.quantidade)*1e3),s=e.hora.trim().padStart(5,`0`),c=`${e.dia}T${s}`;X=r===void 0?o.tomada.semRemedio:e.situacao===`tomada`&&i<=0?o.tomada.semQuantidade:!d(s)||e.dia===``?o.tomada.semHora:c>t()?o.tomada.noFuturo:``,X!==``||r===void 0?n():await Xe({...e.id===void 0?{}:{id:e.id},remedioId:r.id,...e.frascoId===void 0?{}:{frascoId:e.frascoId},receitaId:e.receitaId,horario:e.horario,quando:c,situacao:e.situacao,unidade:e.unidade,quantidade:Math.max(0,i),comida:r.tipo===`oleo`?e.comida:``,motivo:e.motivo.trim()},r.tipo===`oleo`)&&(q=null,a(o.tomada.salva),await Y(),n())}async function nt(e){await p({titulo:o.tomada.excluirTitulo,texto:o.tomada.excluirTexto,rotuloConfirmar:o.acoes.excluir,variante:`danger`})&&(await ie(e),q=null,a(o.tomada.excluida),await Y(),n())}function rt(e){switch(e){case`outra`:return o.tomada.outra;case`fora`:return o.tomada.fora;case`resgate`:return o.tomada.resgate;default:return o.tomada.editar}}function it(t,r){return e`
    <div class="chips" role="radiogroup" aria-label=${o.tomada.comida}>
      ${Ye.map(i=>e`
          <button
            type="button"
            class="chip"
            role="radio"
            data-comida=${i===``?`nada`:i}
            aria-checked=${t===i?`true`:`false`}
            ?data-ativo=${t===i}
            @click=${()=>{r(i),n()}}
          >
            ${_(`comida`,i)}
          </button>
        `)}
    </div>
  `}function at(t){let a=J.find(e=>e.id===t.remedioId),s=a?.tipo===`oleo`,c=t.modo===`fora`||t.modo===`resgate`;return e`
    <kk-dialog
      open
      class="tomada-form"
      label=${rt(t.modo)}
      has-form
      @kk-after-hide=${e=>{e.target===e.currentTarget&&Q()}}
    >
      <div class="formulario">
        ${c?J.length===0?e`<p class="caixas__ajuda">${o.tomada.semRemedio}</p>`:e`
                <kk-select
                  name="remedio"
                  label=${o.tomada.remedio}
                  .value=${String(t.remedioId)}
                  @kk-change=${e=>{let r=J.find(t=>t.id===Number(h(e)));r!==void 0&&($({remedioId:r.id,unidade:r.unidade,comida:r.tipo===`oleo`?t.comida:``}),n())}}
                >
                  ${J.map(t=>e`<kk-option value=${String(t.id)}>${t.nome}</kk-option>`)}
                </kk-select>
              `:e`<p class="tomada__remedio">${a?.nome??``}</p>`}
        ${t.modo===`editar`&&t.horario!==``?e`
              <kk-select
                name="situacao"
                label=${o.tomada.situacao}
                .value=${t.situacao}
                @kk-change=${e=>{$({situacao:v(`tomada.situacao`,h(e))??t.situacao}),n()}}
              >
                <kk-option value="tomada">${_(`tomada.situacao`,`tomada`)}</kk-option>
                <kk-option value="pulada">${_(`tomada.situacao`,`pulada`)}</kk-option>
              </kk-select>
            `:i}
        ${t.situacao===`pulada`?i:e`
              <div class="formulario__par">
                ${f(`quantidade`,{rotulo:o.tomada.quantidade,modo:`decimal`,obrigatorio:!0,valor:t.quantidade,conferidos:Z,aoMudar:e=>$({quantidade:e})})}
                ${s?e`
                      <kk-select
                        name="unidade"
                        label=${o.tomada.unidade}
                        .value=${t.unidade}
                        @kk-change=${e=>$({unidade:h(e)===`ml`?`ml`:`gota`})}
                      >
                        <kk-option value="gota">${_(`remedio.unidade`,`gota`)}</kk-option>
                        <kk-option value="ml">${_(`remedio.unidade`,`ml`)}</kk-option>
                      </kk-select>
                    `:e`<p class="tomada__unidade">${_(`remedio.unidade`,t.unidade)}</p>`}
              </div>
            `}
        <div class="formulario__par">
          <kk-input
            name="dia"
            type="date"
            label=${o.tomada.dia}
            max=${r()}
            .value=${t.dia}
            @kk-input=${e=>$({dia:h(e)})}
          ></kk-input>
          ${f(`hora`,{rotulo:o.tomada.hora,modo:`numeric`,placeholder:`08:00`,valor:t.hora,conferidos:Z,aoMudar:e=>$({hora:e})})}
        </div>
        ${s&&t.situacao===`tomada`?e`
              <p class="formulario__dica">${o.tomada.comida}</p>
              ${it(t.comida,e=>$({comida:e}))}
            `:i}
        ${t.modo===`resgate`||t.modo===`editar`&&a?.se_precisar===1?f(`motivo`,{rotulo:o.tomada.motivo,ajuda:o.tomada.motivoAjuda,valor:t.motivo,conferidos:Z,aoMudar:e=>$({motivo:e})}):i}
        ${X===``?i:e`<p class="erro" role="alert">${X}</p>`}
      </div>

      <div slot="footer" class="dialogo__acoes">
        ${t.id===void 0?i:e`
              <kk-button
                name="excluir"
                class="dialogo__excluir"
                variant="danger"
                outline
                @click=${()=>{q?.id!==void 0&&nt(q.id)}}
              >
                <kk-icon slot="prefix" name="trash"></kk-icon>${o.acoes.excluir}
              </kk-button>
            `}
        <kk-button name="cancelar" @click=${Q}>${o.acoes.cancelar}</kk-button>
        <kk-button
          name="salvar"
          variant="primary"
          @click=${()=>{q!==null&&tt(q)}}
        >
          <kk-icon slot="prefix" name="check"></kk-icon>${o.acoes.salvar}
        </kk-button>
      </div>
    </kk-dialog>
  `}function ot(){return q===null?i:at(q)}var st=[{aberto:Ze,fechar:Q},{aberto:Ce,fechar:D},{aberto:he,fechar:C},{aberto:Ae,fechar:M},{aberto:Ie,fechar:R},{aberto:He,fechar:K}];function ct(){return e`${ot()} ${ke()} ${Se()} ${Fe()}
  ${Ve()} ${Je()}`}function lt(){let e=st.find(e=>e.aberto());return e!==void 0&&(e.fechar(),!0)}function ut(){for(let e of st)e.aberto()&&e.fechar()}export{it as a,Xe as c,je as d,we as f,Qe as i,Ue as l,ut as n,$e as o,ge as p,lt as r,et as s,ct as t,Le as u};