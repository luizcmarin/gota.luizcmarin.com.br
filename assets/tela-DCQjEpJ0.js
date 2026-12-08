import{i as e,n as t,r as n,s as r}from"./ficha-Bhn_Nk-I.js";import{A as i,E as a,F as o,G as s,K as c,N as ee,P as te,S as ne,St as re,V as ie,_ as ae,a as oe,b as se,jt as ce,l as le,lt as ue,t as de,u as fe,ut as pe,y as me}from"./dados-M3l_fBsR.js";import{t as he}from"./chunk.UPMWBJLC-DQxGF_9s.js";import{B as ge,F as l,H as u,I as d,L as _e,Q as f,R as p,V as m,g as h,k as g,nt as ve,tt as ye}from"./index-CsOH-H_m.js";import{n as _,t as v}from"./campos-Ba2iGFQq.js";import{n as be,t as y}from"./dialogo-B_xyroSP.js";import{n as xe,r as b,t as Se}from"./listas-fjDbQiTi.js";import{n as Ce,t as we}from"./pessoa-Ds2l05r1.js";import{a as Te,o as Ee}from"./dose-BALZdxgz.js";var De=[`thc`,`cbd`,`outro`],x=null,S=null,C=async()=>{},w=``,T=[],Oe=0,E=`seringa`,D={gotas:``,gramas:``,densidade:``},O=[],k,A=new Set;function j(e,t=3){return e===0?``:l(e,0,t)}function ke(){return Oe+=1,{vez:Oe,gotas:``,volume:`1`}}function Ae(e){return De.filter(t=>t===`thc`?e.thc_ug_ml>0:t===`cbd`?e.cbd_ug_ml>0:e.outro_nome!==``||e.outro_ug_ml>0)}function je(e,t){let n=t===void 0?[]:Ae(t);if(n.length>0)return n;let r=e.toUpperCase(),i=[`thc`,`cbd`].filter(e=>r.split(/[^A-Z0-9]+/).includes(e.toUpperCase()));return i.length>0?i:[`thc`,`cbd`]}function Me(e,t){return{...e===void 0?{}:{id:e.id},traz:t,thcMgMl:j((e?.thc_ug_ml??0)/1e3),cbdMgMl:j((e?.cbd_ug_ml??0)/1e3),outroNome:e?.outro_nome??``,outroMgMl:j((e?.outro_ug_ml??0)/1e3),volumeMl:j((e?.volume_ul??0)/1e3),gotasMl:j((e?.gotas_ml??0)/100,2),calibrado:e?.calibrado===1,unidades:e===void 0||e.unidades===0?``:String(e.unidades),lote:e?.lote??``,laboratorio:e?.laboratorio??``,validade:e?.validade??``,abertoEm:e?.aberto_em??``,acabouEm:e?.acabou_em??``,medidoUl:e?.medido_ul??0,medidoEm:e?.medido_em??``}}function Ne(e,t){let n=t.tipo===`oleo`,r=e=>Math.max(0,Math.round(_(e)*1e3)),i=r(e.volumeMl),a=Math.round(_(e.gotasMl)*100),o=Math.max(0,Math.round(_(e.unidades))),s=t=>n&&e.traz.includes(t),c=s(`outro`)&&e.outroNome.trim()!==``;if(n){if(i===0)return g.frascos.semVolume;if(a===0)return g.frascos.semGotasMl;if(a<100||a>1e4)return g.frascos.gotasForaDaFaixa}else if(o===0)return g.frascos.semUnidades;return{...e.id===void 0?{}:{id:e.id},remedio_id:t.id,thc_ug_ml:s(`thc`)?r(e.thcMgMl):0,cbd_ug_ml:s(`cbd`)?r(e.cbdMgMl):0,outro_nome:c?e.outroNome.trim():``,outro_ug_ml:c?r(e.outroMgMl):0,volume_ul:n?i:0,gotas_ml:n?a:0,calibrado:n&&e.calibrado?1:0,unidades:n?0:o,medido_ul:e.medidoUl,medido_em:e.medidoEm,lote:e.lote.trim(),laboratorio:e.laboratorio.trim(),validade:e.validade,aberto_em:e.abertoEm,acabou_em:e.acabouEm}}function Pe(e,t,n,r=[]){S=e,O=r.filter(e=>e.id!==t?.id);let i=t===void 0?je(e.nome,Fe(O)):Ae(t);x=Me(t,t===void 0||i.length>0?i:[`thc`,`cbd`]),C=n,w=``,T=[ke()],E=`seringa`,D={gotas:``,gramas:``,densidade:l(.92,2,2)},k=void 0,A.clear(),f(),Ie()}function Fe(e){return[...e].sort((e,t)=>t.criado_em-e.criado_em)[0]}async function Ie(){let e=[...O].filter(e=>e.acabou_em!==``).sort((e,t)=>e.acabou_em<t.acabou_em?1:e.acabou_em>t.acabou_em?-1:0)[0];if(e===void 0)return;let t=await o(e);t!==void 0&&x!==null&&(k={fator:t,frasco:e},f())}function Le(){return x!==null}function M(){x=null,w=``,f()}function N(e){x!==null&&(x={...x,...e})}async function Re(e,t){let n=Ne(e,t);if(typeof n==`string`)w=n,f();else{try{await ie(n)}catch(e){console.error(`Frascos: a gravação falhou.`,e),h(g.frascos.naoSalvo,`danger`);return}x=null,h(g.frascos.salvo),await C(),f()}}async function ze(e){if(await y({titulo:g.frascos.excluirTitulo,texto:g.frascos.excluirTexto,rotuloConfirmar:g.acoes.excluir,variante:`danger`})){try{await oe(e)}catch(e){console.error(`Frascos: a exclusão falhou.`,e),h(g.frascos.naoExcluido,`danger`);return}x=null,h(g.frascos.excluido),await C(),f()}}async function Be(e,t){let n=await be({titulo:t?g.frascos.medirTitulo:g.frascos.medirCaixaTitulo,texto:t?g.frascos.medirTexto:g.frascos.medirCaixaTexto});if(n===null)return;let r=Number(n.trim().replace(`,`,`.`));!Number.isFinite(r)||r<0?h(g.frascos.medidaTorta,`warning`):(await ne(e,r*1e3,_e()),x=null,h(g.frascos.medido),await C(),f())}async function Ve(e){await y({titulo:g.frascos.acabouTitulo,texto:g.frascos.acabouTexto})&&(await de(e,p()),x=null,h(g.frascos.marcadoAcabado),await C(),f())}function He(){return T.map(e=>({gotas:Math.round(_(e.gotas)),volumeUl:Math.round(_(e.volume)*1e3)}))}function P(e,t,n){return u`
    <kk-button
      name=${e}
      size="small"
      variant="primary"
      ?disabled=${t===void 0}
      @click=${()=>{t!==void 0&&(N({gotasMl:l(t/100,0,2),calibrado:n}),f())}}
    >
      <kk-icon slot="prefix" name="check"></kk-icon>${g.calibracao.usar}
    </kk-button>
  `}function Ue(){let e=He().filter(e=>e.gotas>0&&e.volumeUl>0),t=ue(e),n=e.length===0?g.calibracao.semResultado:t===void 0?g.calibracao.foraDaFaixa:g.calibracao.resultado(l(t/100,0,2));return u`
    <ol>
      ${g.calibracao.passos.map(e=>u`<li>${e}</li>`)}
    </ol>
    ${T.map((e,t)=>u`
        <fieldset class="calibracao__contagem" data-contagem=${t+1}>
          <legend>${g.calibracao.contagem(t+1)}</legend>
          <div class="formulario__par">
            ${v(`gotasContadas`,{rotulo:g.calibracao.gotas,modo:`numeric`,valor:e.gotas,conferidos:A,aoMudar:t=>{T=T.map(n=>n.vez===e.vez?{...n,gotas:t}:n),f()}})}
            ${v(`volumeContado`,{rotulo:g.calibracao.volume,modo:`decimal`,valor:e.volume,conferidos:A,aoMudar:t=>{T=T.map(n=>n.vez===e.vez?{...n,volume:t}:n),f()}})}
          </div>
        </fieldset>
      `)}
    <p class="calibracao__resultado" aria-live="polite">${n}</p>
    <div class="calibracao__acoes">
      <kk-button
        name="outra-contagem"
        size="small"
        @click=${()=>{T=[...T,ke()],f()}}
      >
        <kk-icon slot="prefix" name="plus"></kk-icon>${g.calibracao.outraContagem}
      </kk-button>
      ${P(`usar-calibracao`,t,!0)}
    </div>
  `}function We(){let e=Math.round(_(D.gotas)),t=Math.round(_(D.gramas)*1e3),n=Math.round(_(D.densidade)*1e3),r=pe(e,t,n),i=e<=0||t<=0?g.calibracao.semPesagem:r===void 0?g.calibracao.foraDaFaixa:g.calibracao.resultado(l(r/100,0,2)),a=e=>{D={...D,...e},f()};return u`
    <ol>
      ${g.calibracao.passosBalanca.map(e=>u`<li>${e}</li>`)}
    </ol>
    <div class="formulario__par">
      ${v(`gotasPesadas`,{rotulo:g.calibracao.gotasPesadas,modo:`numeric`,valor:D.gotas,conferidos:A,aoMudar:e=>a({gotas:e})})}
      ${v(`pesoGotas`,{rotulo:g.calibracao.peso,modo:`decimal`,valor:D.gramas,conferidos:A,aoMudar:e=>a({gramas:e})})}
    </div>
    ${v(`densidade`,{rotulo:g.calibracao.densidade,ajuda:g.calibracao.densidadeAjuda,modo:`decimal`,valor:D.densidade,conferidos:A,aoMudar:e=>a({densidade:e})})}
    <p class="calibracao__resultado" aria-live="polite">${i}</p>
    <div class="calibracao__acoes">${P(`usar-pesagem`,r,!0)}</div>
  `}function Ge(){let e=Fe(O.filter(e=>e.gotas_ml>0));return u`
    ${e===void 0?u`<p class="caixas__ajuda">${g.calibracao.semAnterior}</p>`:u`
          <p class="calibracao__resultado">
            ${g.calibracao.doAnterior(l(e.gotas_ml/100,0,2),e.calibrado===1,e.lote)}
          </p>
          <div class="calibracao__acoes">
            ${P(`usar-anterior`,e.gotas_ml,e.calibrado===1)}
          </div>
        `}
    ${k===void 0?m:u`
          <p class="calibracao__resultado" data-rendimento>
            ${g.calibracao.doRendimento(l(k.fator/100,0,2),d(k.frasco.acabou_em))}
          </p>
          <div class="calibracao__acoes">
            ${P(`usar-rendimento`,k.fator,!0)}
          </div>
        `}
  `}var Ke=[`seringa`,`balanca`,`anterior`];function qe(){let e=Ke.filter(e=>e!==`anterior`||O.length>0);return u`
    <details class="calibracao">
      <summary>${g.calibracao.titulo}</summary>
      <p>${g.calibracao.intro}</p>
      <div class="chips" role="radiogroup" aria-label=${g.calibracao.como}>
        ${e.map(e=>u`
            <button
              type="button"
              class="chip"
              role="radio"
              data-metodo=${e}
              aria-checked=${E===e?`true`:`false`}
              ?data-ativo=${E===e}
              @click=${()=>{E=e,f()}}
            >
              ${g.calibracao.metodos[e]}
            </button>
          `)}
      </div>
      ${E===`balanca`?We():E===`anterior`?Ge():Ue()}
    </details>
  `}function Je(e){let t=t=>e.traz.includes(t);return u`
    <fieldset class="caixas" data-grupo="rotulo">
      <legend class="caixas__titulo">${g.frascos.rotulo}</legend>
      <p class="caixas__ajuda">${g.frascos.rotuloAjuda}</p>
      <div class="chips" role="group" aria-label=${g.frascos.traz}>
        ${De.map(e=>u`
            <button
              type="button"
              class="chip"
              name=${`traz-${e}`}
              aria-pressed=${t(e)?`true`:`false`}
              ?data-ativo=${t(e)}
              @click=${()=>{N({traz:De.filter(n=>n===e?!t(n):t(n))}),f()}}
            >
              ${g.frascos.trazRotulo[e]}
            </button>
          `)}
      </div>
      ${t(`thc`)?v(`thcMgMl`,{rotulo:g.frascos.thc,modo:`decimal`,valor:e.thcMgMl,conferidos:A,aoMudar:e=>N({thcMgMl:e})}):m}
      ${t(`cbd`)?v(`cbdMgMl`,{rotulo:g.frascos.cbd,modo:`decimal`,valor:e.cbdMgMl,conferidos:A,aoMudar:e=>N({cbdMgMl:e})}):m}
      ${t(`outro`)?u`
            <div class="formulario__par">
              ${v(`outroNome`,{rotulo:g.frascos.outroNome,ajuda:g.frascos.outroNomeAjuda,valor:e.outroNome,conferidos:A,aoMudar:e=>N({outroNome:e})})}
              ${v(`outroMgMl`,{rotulo:g.frascos.outro,modo:`decimal`,valor:e.outroMgMl,conferidos:A,aoMudar:e=>N({outroMgMl:e})})}
            </div>
          `:m}
    </fieldset>
    <div class="formulario__par">
      ${v(`volumeMl`,{rotulo:g.frascos.volume,modo:`decimal`,obrigatorio:!0,valor:e.volumeMl,conferidos:A,aoMudar:e=>N({volumeMl:e})})}
      ${v(`gotasMl`,{rotulo:g.frascos.gotasMl,ajuda:e.calibrado?g.frascos.calibrado:g.frascos.gotasMlAjuda,modo:`decimal`,obrigatorio:!0,valor:e.gotasMl,conferidos:A,aoMudar:e=>N({gotasMl:e,calibrado:!1})})}
    </div>
    ${qe()}
  `}function Ye(){let t=x,n=S;if(t===null||n===null)return m;let r=n.tipo===`oleo`,i=t.id===void 0?r?g.frascos.novo:g.frascos.novaCaixa:r?g.frascos.editar:g.frascos.editarCaixa;return u`
    <kk-dialog
      open
      class="frasco-form"
      label=${i}
      has-form
      @kk-after-hide=${e=>{e.target===e.currentTarget&&M()}}
    >
      <div class="formulario">
        ${r?Je(t):v(`unidades`,{rotulo:g.frascos.unidades,modo:`numeric`,obrigatorio:!0,valor:t.unidades,conferidos:A,aoMudar:e=>N({unidades:e})})}
        <div class="formulario__par">
          ${v(`lote`,{rotulo:g.frascos.lote,valor:t.lote,conferidos:A,aoMudar:e=>N({lote:e})})}
          ${v(`laboratorio`,{rotulo:g.frascos.laboratorio,valor:t.laboratorio,conferidos:A,aoMudar:e=>N({laboratorio:e})})}
        </div>
        <div class="formulario__par">
          <kk-input
            name="validade"
            type="date"
            label=${g.frascos.validade}
            .value=${t.validade}
            @kk-input=${t=>N({validade:e(t)})}
          ></kk-input>
          <kk-input
            name="aberto_em"
            type="date"
            label=${g.frascos.abertoEm}
            help-text=${g.frascos.abertoEmAjuda}
            .value=${t.abertoEm}
            @kk-input=${t=>N({abertoEm:e(t)})}
          ></kk-input>
        </div>
        ${t.acabouEm===``?m:u`<kk-input
                name="acabou_em"
                type="date"
                label=${g.frascos.acabouEm}
                .value=${t.acabouEm}
                @kk-input=${t=>N({acabouEm:e(t)})}
              ></kk-input>`}
        ${t.id===void 0?m:u`
                <div class="frasco__atalhos">
                  <kk-button name="medir" @click=${()=>{x?.id!==void 0&&Be(x.id,r)}}>
                    <kk-icon slot="prefix" name="ruler-measure"></kk-icon>${r?g.frascos.medir:g.frascos.medirCaixa}
                  </kk-button>
                  ${t.acabouEm===``?u`<kk-button name="acabou" @click=${()=>{x?.id!==void 0&&Ve(x.id)}}>
                          <kk-icon slot="prefix" name="circle-check"></kk-icon>${g.frascos.acabouHoje}
                        </kk-button>`:m}
                </div>
              `}
        ${w===``?m:u`<p class="erro" role="alert">${w}</p>`}
      </div>

      <div slot="footer" class="dialogo__acoes">
        ${t.id===void 0?m:u`
              <kk-button
                name="excluir"
                class="dialogo__excluir"
                variant="danger"
                outline
                @click=${()=>{x?.id!==void 0&&ze(x.id)}}
              >
                <kk-icon slot="prefix" name="trash"></kk-icon>${g.acoes.excluir}
              </kk-button>
            `}
        <kk-button name="cancelar" @click=${M}>${g.acoes.cancelar}</kk-button>
        <kk-button
          name="salvar"
          variant="primary"
          @click=${()=>{x!==null&&S!==null&&Re(x,S)}}
        >
          <kk-icon slot="prefix" name="check"></kk-icon>${g.acoes.salvar}
        </kk-button>
      </div>
    </kk-dialog>
  `}function Xe(e){return e.acabou_em===``?e.aberto_em===``?g.frascos.fechado:g.frascos.emUso:g.frascos.acabou(d(e.acabou_em))}function Ze(e){let t=[[`THC`,e.thc_ug_ml],[`CBD`,e.cbd_ug_ml],[e.outro_nome,e.outro_nome===``?0:e.outro_ug_ml]].filter(([,e])=>e>0).map(([e,t])=>`${e} ${l(t/1e3,0,2)}`);return t.length===0?``:g.frascos.concentracao(t.join(` · `))}function Qe(e,t,n,r){let i=e.tipo===`oleo`;return u`
    <div class="remedio__secao">
      <h3 class="secao">${i?g.frascos.titulo:g.frascos.tituloCaixas}</h3>
      ${t.length===0?u`<p class="caixas__ajuda">${i?g.frascos.vazio:g.frascos.vazioCaixas}</p>`:u`<div class="lista">
              ${t.map(a=>u`
                  <button
                    class="linha"
                    data-frasco=${a.id}
                    @click=${()=>Pe(e,a,r,t)}
                  >
                    <kk-icon class="linha__icone" name=${i?`bottle`:`box`}></kk-icon>
                    <span class="linha__texto">
                      <span class="linha__rotulo">
                        ${[Xe(a),a.lote].filter(e=>e!==``).join(` · `)}
                      </span>
                      ${i?u`<span class="linha__sub">
                              ${Ze(a)}
                            </span>`:m}
                      <span class="linha__sub">
                        ${Te(i,n.get(a.id),e.unidade)}
                      </span>
                    </span>
                    <kk-icon class="linha__seta" name="chevron-right"></kk-icon>
                  </button>
                `)}
            </div>`}
      <kk-button name="novo-frasco" @click=${()=>Pe(e,void 0,r,t)}>
        <kk-icon slot="prefix" name="plus"></kk-icon>${i?g.frascos.novo:g.frascos.novaCaixa}
      </kk-button>
    </div>
  `}var F=null,I=null,L=async()=>{},R=``,$e=0,z=new Set;function B(){return $e+=1,$e}function et(e){return e===0?``:l(e/1e3,0,3)}function V(e){return e===``?``:ge(e,30)}function tt(e,t){let n=e?.esquema??[];return{...e===void 0?{}:{id:e.id},medico:e?.medico??``,crm:e?.crm??``,data:e?.data??t,inicio:e?.inicio??``,validade:e?.validade??V(t),tetoThc:et(e?.teto_thc_ug??0),tetoCbd:et(e?.teto_cbd_ug??0),observacoes:e?.observacoes??``,semanas:n.length===0?[{vez:B(),horarios:[{vez:B(),hora:``,quantidade:``}]}]:[...n].sort((e,t)=>e.semana-t.semana).map(e=>({vez:B(),horarios:e.horarios.map(e=>({vez:B(),hora:e.hora,quantidade:Ee(e.quantidade)}))}))}}function nt(e,t){if(e.data===``)return g.receitas.semData;if(e.validade!==``&&e.validade<e.data)return g.receitas.validadeAntes;let n=[];for(let[r,i]of e.semanas.entries()){let e=r+1;if(i.horarios.length===0)return g.receitas.semHorario(e);let a=[];for(let n of i.horarios){let r=Math.round(_(n.quantidade)*1e3);if(r<=0)return g.receitas.semQuantidade(e);let i=n.hora.trim().padStart(5,`0`);if(t.se_precisar===0&&!ce(i))return g.receitas.semHora(e);a.push({hora:ce(i)?i:``,quantidade:r})}n.push({semana:e,horarios:a})}let r=t.tipo===`oleo`,i=e=>r?Math.max(0,Math.round(_(e)*1e3)):0;return{...e.id===void 0?{}:{id:e.id},remedio_id:t.id,medico:e.medico.trim(),crm:e.crm.trim(),data:e.data,inicio:e.inicio===``?e.data:e.inicio,validade:e.validade,teto_thc_ug:i(e.tetoThc),teto_cbd_ug:i(e.tetoCbd),esquema:n,observacoes:e.observacoes}}function rt(e,t,n,r){I=e,F=tt(t,n),L=r,R=``,z.clear(),f()}function it(){return F!==null}function H(){F=null,R=``,f()}function U(e){F!==null&&(F={...F,...e})}function W(e,t=!0){F!==null&&(U({semanas:e(F.semanas.map(e=>({...e,horarios:[...e.horarios]})))}),t&&f())}async function at(e,t){let n=nt(e,t);if(typeof n==`string`)R=n,f();else{try{await s(n)}catch(e){console.error(`Receitas: a gravação falhou.`,e),h(g.receitas.naoSalva,`danger`);return}F=null,h(g.receitas.salva),await L(),f()}}async function ot(e){if(await y({titulo:g.receitas.excluirTitulo,texto:g.receitas.excluirTexto,rotuloConfirmar:g.acoes.excluir,variante:`danger`})){try{await le(e)}catch(e){console.error(`Receitas: a exclusão falhou.`,e),h(g.receitas.naoExcluida,`danger`);return}F=null,h(g.receitas.excluida),await L(),f()}}function st(e,t,n,r){let i=n=>W(r=>r.map(r=>r.vez===e.vez?{...r,horarios:r.horarios.map(e=>e.vez===t.vez?{...e,...n}:e)}:r),!1);return u`
    <div class="horario">
      ${v(`hora`,{rotulo:g.receitas.hora,modo:`numeric`,placeholder:r?``:`08:00`,valor:t.hora,conferidos:z,aoMudar:e=>i({hora:e})})}
      ${v(`quantidade`,{rotulo:g.receitas.quantidade(n),modo:`decimal`,valor:t.quantidade,conferidos:z,aoMudar:e=>i({quantidade:e})})}
      <kk-icon-button
        name="trash"
        label=${g.receitas.tirarHorario(t.hora)}
        @click=${()=>W(n=>n.map(n=>n.vez===e.vez?{...n,horarios:n.horarios.filter(e=>e.vez!==t.vez)}:n))}
      ></kk-icon-button>
    </div>
  `}function ct(e,t){let n=b(`remedio.unidade`,t.unidade),r=t.se_precisar===1;return u`
    <fieldset class="caixas" data-grupo="esquema">
      <legend class="caixas__titulo">${g.receitas.esquema}</legend>
      <p class="caixas__ajuda">${r?g.receitas.esquemaSePrecisar:g.receitas.esquemaAjuda}</p>
      ${e.semanas.map((t,i)=>u`
          <div class="semana" data-semana=${i+1}>
            <div class="semana__titulo">
              <strong>${g.receitas.semana(i+1)}</strong>
              ${e.semanas.length===1?m:u`<kk-icon-button
                      name="trash"
                      label=${g.receitas.tirarSemana(i+1)}
                      @click=${()=>W(e=>e.filter(e=>e.vez!==t.vez))}
                    ></kk-icon-button>`}
            </div>
            ${t.horarios.map(e=>st(t,e,n,r))}
            <kk-button
              name="acrescentar-horario"
              size="small"
              @click=${()=>W(e=>e.map(e=>e.vez===t.vez?{...e,horarios:[...e.horarios,{vez:B(),hora:``,quantidade:``}]}:e))}
            >
              <kk-icon slot="prefix" name="plus"></kk-icon>${g.receitas.novoHorario}
            </kk-button>
          </div>
        `)}
      ${r?m:u`<kk-button
              name="acrescentar-semana"
              @click=${()=>W(e=>{let t=(e.at(-1)?.horarios??[{vez:0,hora:``,quantidade:``}]).map(e=>({...e,vez:B()}));return[...e,{vez:B(),horarios:t}]})}
            >
              <kk-icon slot="prefix" name="plus"></kk-icon>${g.receitas.novaSemana}
            </kk-button>`}
    </fieldset>
  `}function lt(){let t=F,n=I;return t===null||n===null?m:u`
    <kk-dialog
      open
      class="receita-form"
      label=${t.id===void 0?g.receitas.nova:g.receitas.editar}
      has-form
      @kk-after-hide=${e=>{e.target===e.currentTarget&&H()}}
    >
      <div class="formulario">
        <div class="formulario__par">
          ${v(`medico`,{rotulo:g.receitas.medico,palavras:!0,valor:t.medico,conferidos:z,aoMudar:e=>U({medico:e})})}
          ${v(`crm`,{rotulo:g.receitas.crm,valor:t.crm,conferidos:z,aoMudar:e=>U({crm:e})})}
        </div>
        <div class="formulario__par">
          <kk-input
            name="data"
            type="date"
            label=${g.receitas.data}
            required
            .value=${t.data}
            @kk-input=${n=>{let r=e(n),i=F??t,a=i.validade===``||i.validade===V(i.data);U(a?{data:r,validade:V(r)}:{data:r}),a&&f()}}
          ></kk-input>
          <kk-input
            name="inicio"
            type="date"
            label=${g.receitas.inicio}
            help-text=${g.receitas.inicioAjuda}
            .value=${t.inicio}
            @kk-input=${t=>U({inicio:e(t)})}
          ></kk-input>
        </div>
        <kk-input
          name="validade"
          type="date"
          label=${g.receitas.validade}
          help-text=${g.receitas.validadeAjuda}
          .value=${t.validade}
          @kk-input=${t=>U({validade:e(t)})}
        ></kk-input>

        ${ct(t,n)}

        ${n.tipo===`oleo`?u`
                <div class="formulario__par">
                  ${v(`tetoThc`,{rotulo:g.receitas.tetoThc,ajuda:g.receitas.tetoAjuda,modo:`decimal`,valor:t.tetoThc,conferidos:z,aoMudar:e=>U({tetoThc:e})})}
                  ${v(`tetoCbd`,{rotulo:g.receitas.tetoCbd,modo:`decimal`,valor:t.tetoCbd,conferidos:z,aoMudar:e=>U({tetoCbd:e})})}
                </div>
              `:m}

        ${v(`observacoes`,{rotulo:g.receitas.observacoes,linhas:3,valor:t.observacoes,conferidos:z,aoMudar:e=>U({observacoes:e})})}

        ${R===``?m:u`<p class="erro" role="alert">${R}</p>`}
      </div>

      <div slot="footer" class="dialogo__acoes">
        ${t.id===void 0?m:u`
              <kk-button
                name="excluir"
                class="dialogo__excluir"
                variant="danger"
                outline
                @click=${()=>{F?.id!==void 0&&ot(F.id)}}
              >
                <kk-icon slot="prefix" name="trash"></kk-icon>${g.acoes.excluir}
              </kk-button>
            `}
        <kk-button name="cancelar" @click=${H}>${g.acoes.cancelar}</kk-button>
        <kk-button
          name="salvar"
          variant="primary"
          @click=${()=>{F!==null&&I!==null&&at(F,I)}}
        >
          <kk-icon slot="prefix" name="check"></kk-icon>${g.acoes.salvar}
        </kk-button>
      </div>
    </kk-dialog>
  `}function ut(e,t){return e.esquema.map(e=>g.receitas.resumoDaSemana(e.semana,e.horarios.map(e=>{let n=g.dose(Ee(e.quantidade),e.quantidade/1e3,t);return e.hora===``?n:`${n} · ${e.hora}`}).join(`, `)))}var G={oleo:[`gota`,`ml`],outro:[`comprimido`,`capsula`,`unidade`,`gota`,`ml`]},dt=[],K,q=[],ft=new Map,pt=new Map,mt=new Map,J=null,Y=null,X=``,Z=new Set;async function ht(){dt=r((await se()).filter(e=>e.ativo===1)),K=await a(),q=K===void 0?[]:await te(K.id),ft=new Map(await Promise.all(q.map(async e=>[e.id,await i(e.id)]))),pt=new Map(await Promise.all(q.map(async e=>[e.id,await me(e.id)])));let e=p(),t=[...pt.values()].flat().filter(e=>e.acabou_em===``);mt=new Map((await Promise.all(t.map(async t=>[t.id,await ae(t.id,e)]))).flatMap(([e,t])=>t===void 0?[]:[[e,t]])),J!==null&&!q.some(e=>e.id===J)&&(J=null)}var gt=new he(`Remédios`,ht);ye(`remedios`,()=>{gt.esquecer(),Y=null,J=null,H(),M()});async function Q(){await ht(),f()}function _t(e){Y=e===void 0?{nome:``,tipo:`oleo`,unidade:`gota`,forma:``,sePrecisar:!1,inicio:p(),fim:``,observacoes:``}:{id:e.id,nome:e.nome,tipo:e.tipo,unidade:e.unidade,forma:e.forma,sePrecisar:e.se_precisar===1,inicio:e.inicio,fim:e.fim,observacoes:e.observacoes},X=``,Z.clear(),f()}function vt(){Y=null,X=``,f()}function $(e){Y!==null&&(Y={...Y,...e})}async function yt(e,t){if(X=e.nome.trim()===``?g.remedios.semNome:e.fim!==``&&e.inicio!==``&&e.fim<e.inicio?g.remedios.fimAntes:``,X!==``)f();else{try{J=await c({...e.id===void 0?{}:{id:e.id},pessoa_id:t.id,nome:e.nome.trim(),tipo:e.tipo,unidade:e.unidade,forma:e.forma.trim(),se_precisar:+!!e.sePrecisar,inicio:e.inicio,fim:e.fim,observacoes:e.observacoes})}catch(e){console.error(`Remédios: a gravação falhou.`,e),h(g.remedios.naoSalvo,`danger`);return}Y=null,h(g.remedios.salvo),await Q()}}async function bt(e,t){if(await ee(e))X=g.remedios.comTomada(t),f();else if(await y({titulo:g.remedios.excluirTitulo,texto:g.remedios.excluirTexto(t),rotuloConfirmar:g.acoes.excluir,variante:`danger`})){try{await fe(e)}catch(e){console.error(`Remédios: a exclusão falhou.`,e),h(g.remedios.naoExcluido,`danger`);return}Y=null,J=null,h(g.remedios.excluido),await Q()}}function xt(t,r){let i=G[t.tipo];return u`
    <kk-dialog
      open
      class="remedio-form"
      label=${t.id===void 0?g.remedios.novo:g.remedios.editar}
      has-form
      @kk-after-hide=${e=>{e.target===e.currentTarget&&vt()}}
    >
      <div class="formulario">
        ${v(`nome`,{rotulo:g.remedios.nome,ajuda:g.remedios.nomeAjuda,obrigatorio:!0,valor:t.nome,conferidos:Z,aoMudar:e=>$({nome:e})})}
        <div class="formulario__par">
          <kk-select
            name="tipo"
            label=${g.remedios.tipo}
            .value=${t.tipo}
            @kk-change=${n=>{let r=Se(`remedio.tipo`,e(n))??`outro`;$({tipo:r,unidade:G[r].includes(t.unidade)?t.unidade:G[r][0]??`gota`}),f()}}
          >
            ${xe(`remedio.tipo`)}
          </kk-select>
          <kk-select
            name="unidade"
            label=${g.remedios.unidade}
            .value=${t.unidade}
            @kk-change=${n=>$({unidade:Se(`remedio.unidade`,e(n))??t.unidade})}
          >
            ${i.map(e=>u`<kk-option value=${e}>${b(`remedio.unidade`,e)}</kk-option>`)}
          </kk-select>
        </div>
        ${v(`forma`,{rotulo:g.remedios.forma,ajuda:g.remedios.formaAjuda,valor:t.forma,conferidos:Z,aoMudar:e=>$({forma:e})})}
        <kk-switch
          name="se_precisar"
          help-text=${g.remedios.sePrecisarAjuda}
          ?checked=${t.sePrecisar}
          @kk-change=${e=>$({sePrecisar:n(e)})}
        >
          ${g.remedios.sePrecisar}
        </kk-switch>
        <div class="formulario__par">
          <kk-input
            name="inicio"
            type="date"
            label=${g.remedios.inicio}
            .value=${t.inicio}
            @kk-input=${t=>$({inicio:e(t)})}
          ></kk-input>
          <kk-input
            name="fim"
            type="date"
            label=${g.remedios.fim}
            help-text=${g.remedios.fimAjuda}
            .value=${t.fim}
            @kk-input=${t=>$({fim:e(t)})}
          ></kk-input>
        </div>
        ${v(`observacoes`,{rotulo:g.remedios.observacoes,linhas:3,valor:t.observacoes,conferidos:Z,aoMudar:e=>$({observacoes:e})})}
        ${X===``?m:u`<p class="erro" role="alert">${X}</p>`}
      </div>

      <div slot="footer" class="dialogo__acoes">
        ${t.id===void 0?m:u`
              <kk-button
                name="excluir"
                class="dialogo__excluir"
                variant="danger"
                outline
                @click=${()=>{Y?.id!==void 0&&bt(Y.id,Y.nome)}}
              >
                <kk-icon slot="prefix" name="trash"></kk-icon>${g.acoes.excluir}
              </kk-button>
            `}
        <kk-button name="cancelar" @click=${vt}>${g.acoes.cancelar}</kk-button>
        <kk-button
          name="salvar"
          variant="primary"
          @click=${()=>{Y!==null&&yt(Y,r)}}
        >
          <kk-icon slot="prefix" name="check"></kk-icon>${g.acoes.salvar}
        </kk-button>
      </div>
    </kk-dialog>
  `}function St(e,t,n){let r=p(),i=t.validade!==``&&t.validade<r;return u`
    <button
      class="linha"
      data-receita=${t.id}
      @click=${()=>rt(e,t,r,Q)}
    >
      <kk-icon class="linha__icone" name="file-text"></kk-icon>
      <span class="linha__texto">
        <span class="linha__rotulo">${g.remedios.receitaDe(t.medico,d(t.data))}</span>
        ${ut(t,e.unidade).map(e=>u`<span class="linha__sub">${e}</span>`)}
      </span>
      ${t===n?u`<kk-badge class="linha__selo" variant="success">${g.receitas.vigente}</kk-badge>`:i?u`<kk-badge class="linha__selo" variant="neutral">${g.receitas.vencida}</kk-badge>`:m}
      <kk-icon class="linha__seta" name="chevron-right"></kk-icon>
    </button>
  `}function Ct(e){let n=ft.get(e.id)??[],r=re(n,p());return u`
    <section class="remedio" data-remedio=${e.id}>
      <div class="remedio__topo">
        <kk-button name="voltar" @click=${()=>{J=null,f()}}>
          <kk-icon slot="prefix" name="arrow-left"></kk-icon>${g.remedios.voltar}
        </kk-button>
        <kk-button name="editar" @click=${()=>_t(e)}>
          <kk-icon slot="prefix" name="pencil"></kk-icon>${g.remedios.editar}
        </kk-button>
      </div>
      <h2 class="remedio__nome">${e.nome}</h2>
      <dl class="ficha">
        ${t(g.remedios.tipo,[b(`remedio.tipo`,e.tipo),e.se_precisar===1?g.remedios.sePrecisar:``].filter(e=>e!==``).join(` · `))}
        ${t(g.remedios.unidade,b(`remedio.unidade`,e.unidade))}
        ${t(g.remedios.forma,e.forma)}
        ${t(g.remedios.inicio,d(e.inicio))}
        ${t(g.remedios.fim,d(e.fim))}
        ${t(g.remedios.observacoes,e.observacoes)}
      </dl>

      <div class="remedio__secao">
        <h3 class="secao">${g.receitas.titulo}</h3>
        ${n.length===0?u`<p class="caixas__ajuda">${g.receitas.vazio}</p>`:u`<div class="lista">${n.map(t=>St(e,t,r))}</div>`}
        <kk-button
          name="nova-receita"
          @click=${()=>rt(e,void 0,p(),Q)}
        >
          <kk-icon slot="prefix" name="plus"></kk-icon>${g.receitas.nova}
        </kk-button>
      </div>

      ${Qe(e,pt.get(e.id)??[],mt,Q)}
    </section>
  `}function wt(e){let t=re(ft.get(e.id)??[],p());return[b(`remedio.tipo`,e.tipo),e.forma,e.se_precisar===1?g.remedios.sePrecisar:``,e.fim===``?t===void 0?g.remedios.semReceita:``:g.remedios.parouEm(d(e.fim))].filter(e=>e!==``).join(` · `)}function Tt(e){return u`
    <button
      class="linha"
      data-remedio=${e.id}
      @click=${()=>{J=e.id,f()}}
    >
      <kk-icon class="linha__icone" name=${e.tipo===`oleo`?`droplet`:`pill`}></kk-icon>
      <span class="linha__texto">
        <span class="linha__rotulo">${e.nome}</span>
        <span class="linha__sub">${wt(e)}</span>
      </span>
      <kk-icon class="linha__seta" name="chevron-right"></kk-icon>
    </button>
  `}function Et(e){if(q.length===0)return u`
      <div class="vazio">
        <kk-icon class="vazio__icone" name="pill"></kk-icon>
        <strong>${g.remedios.vazio}</strong>
        <p>${g.remedios.vazioTexto(e.nome)}</p>
        <kk-button name="novo" variant="primary" @click=${()=>_t(void 0)}>
          <kk-icon slot="prefix" name="plus"></kk-icon>${g.remedios.novo}
        </kk-button>
      </div>
    `;let t=p(),n=q.filter(e=>e.fim===``||e.fim>=t),r=q.filter(e=>!n.includes(e));return u`
    ${n.length===0?m:u`<h3 class="secao">${g.remedios.emUso}</h3><div class="lista">${n.map(Tt)}</div>`}
    ${r.length===0?m:u`<h3 class="secao">${g.remedios.parados}</h3><div class="lista">${r.map(Tt)}</div>`}
  `}function Dt(e){J=e,ve(`remedios`)}var Ot={aoVoltar(){return Le()?(M(),!0):it()?(H(),!0):Y===null?J!==null&&(J=null,f(),!0):(vt(),!0)},acoes(){if(gt.terminou&&K!==void 0&&J===null)return u`<kk-icon-button name="plus" label=${g.remedios.novo} @click=${()=>_t(void 0)}></kk-icon-button>`},conteudo(){let e=gt.espera();if(e!==null)return e;let t=K;if(t===void 0)return Ce();let n=q.find(e=>e.id===J);return u`
      ${we(dt,t,async()=>{J=null,await Q()})}
      ${n===void 0?Et(t):Ct(n)}
      ${Y===null?m:xt(Y,t)} ${lt()} ${Ye()}
    `}};export{Dt as abrirRemedio,Ot as telaRemedios};