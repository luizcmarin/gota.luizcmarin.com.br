import{s as e}from"./ficha-Bhn_Nk-I.js";import{$ as t,E as n,Z as r,at as i,b as a,et as o,ft as s,ht as c,it as l,mt as u,pt as d,st as f,vt as p,yt as m}from"./dados-M3l_fBsR.js";import{t as h}from"./chunk.UPMWBJLC-DQxGF_9s.js";import{F as g,H as _,I as v,N as y,P as b,Q as x,V as S,k as C,nt as w,tt as T}from"./index-CsOH-H_m.js";import{s as E,t as D}from"./dose-BALZdxgz.js";import{t as O}from"./escala-DntWKcEx.js";import{r as k}from"./listas-fjDbQiTi.js";import{n as A,t as j}from"./pessoa-Ds2l05r1.js";import{t as M}from"./leitura-CjYllvwb.js";var N=`var(--kk-color-primary-600)`,P=`var(--kk-color-amber-500)`,F=`var(--kk-color-violet-500)`,I=[`var(--kk-color-yellow-400)`,`var(--kk-color-orange-500)`,`var(--kk-color-red-700)`],L=[],R,z=[],B=[],V,H=30,U;async function W(){L=e((await a()).filter(e=>e.ativo===1)),R=await n(),V=void 0,R!==void 0&&(V=await M(R,H),H=V.periodo,z=V.sintomas,B=V.remedios,U!==void 0&&z.some(e=>e.id===U)||(U=z[0]?.id))}var G=new h(`Evolução`,W);T(`evolucao`,()=>{G.esquecer()});async function K(){await W(),x()}var q=e=>e===null?null:e/1e3;function J(e,t){let n=f(`consulta`,t,e.ultima_consulta).length>0;return _`
    <div class="chips" role="radiogroup" aria-label=${C.evolucao.periodo}>
      ${r.filter(e=>e!==`consulta`||n).map(e=>_`
          <button
            type="button"
            class="chip"
            role="radio"
            data-periodo=${String(e)}
            aria-checked=${H===e?`true`:`false`}
            ?data-ativo=${H===e}
            @click=${()=>{H=e,K()}}
          >
            ${e===`consulta`?C.evolucao.desdeConsulta:C.evolucao.dias(e)}
          </button>
        `)}
    </div>
    ${H===`consulta`?_`<p class="contagem">${C.evolucao.desdeConsultaDe(v(e.ultima_consulta))}</p>`:S}
  `}function Y(){return z.length<2?S:_`
    <div class="chips" role="radiogroup" aria-label=${C.evolucao.sintoma}>
      ${z.map(e=>_`
          <button
            type="button"
            class="chip"
            role="radio"
            data-sintoma=${e.id}
            aria-checked=${U===e.id?`true`:`false`}
            ?data-ativo=${U===e.id}
            @click=${()=>{U=e.id,x()}}
          >
            ${O(e)}
          </button>
        `)}
    </div>
  `}function X(e){let t=z.find(e=>e.id===U);if(t===void 0)return _`
      <section class="evolucao__bloco" data-bloco="sintoma">
        <p class="evolucao__vazio">${C.evolucao.semSintoma}</p>
        <kk-button name="abrir-pessoas" @click=${()=>w(`pessoas`)}>
          <kk-icon slot="prefix" name="users"></kk-icon>${C.evolucao.abrirPessoas}
        </kk-button>
      </section>
    `;let n=O(t),r=m(e.dias,e.avaliacoes,t.id),a=s(e.avaliacoes,t.id),c=new Set(B.filter(e=>e.tipo===`oleo`).map(e=>e.id)),l=o(e.dias,e.tomadas.filter(e=>c.has(e.remedio_id)).map(t=>({dia:i(t.quando,e.horaCorte),situacao:t.situacao,thc:t.thc_ug,cbd:t.cbd_ug})),e.diasComRegistro),f=t.tipo===`nota`,p=[...l.cbd.some(e=>(e??0)>0)?[{nome:C.evolucao.mgDe(`CBD`),tipo:`barra`,eixo:`direito`,valores:l.cbd.map(q),cor:P}]:[],...l.thc.some(e=>(e??0)>0)?[{nome:C.evolucao.mgDe(`THC`),tipo:`barra`,eixo:`direito`,valores:l.thc.map(q),cor:F}]:[],{nome:n,tipo:`linha`,valores:r,cor:N,espessura:2.5},...a.media===null?[]:[{nome:C.evolucao.base,tipo:`linha`,valores:e.dias.map(()=>a.media),cor:N,tracejada:!0,espessura:1.5}]],h=d(e.dias,e.acontecimentos),g=r.filter(e=>e!==null),v=u(g),x=a.media===null||v===null?void 0:v-a.media,T=x===void 0||a.media===null||a.media===0?``:`${x>0?`+`:x<0?`−`:``}${b(Math.abs(x/a.media*100),0)}`;return _`
    <section class="evolucao__bloco" data-bloco="sintoma" data-sintoma=${t.id}>
      <h3 class="secao">${C.evolucao.graficoSintoma(n)}</h3>
      <kk-chart
        class="evolucao__grafico"
        label=${C.evolucao.graficoSintoma(n)}
        .labels=${e.dias.map(y)}
        .series=${p}
        .markers=${h}
        .axes=${{esquerdo:{titulo:f?C.evolucao.nota:C.evolucao.contagem,...f?{min:0,max:10}:{},formatar:E},direito:{titulo:C.evolucao.mg,formatar:E}}}
      ></kk-chart>
      ${h.length>0?_`<p class="formulario__dica">${C.evolucao.marcas}</p>`:S}
      <ul class="evolucao__resumo" data-resumo>
        <li data-base>
          ${a.media===null?C.evolucao.semBase:C.evolucao.resumoBase(E(a.media),a.quantas)}
        </li>
        <li data-periodo-media>
          ${v===null?C.evolucao.semNota:C.evolucao.resumoPeriodo(E(v),g.length)}
        </li>
        ${x===void 0?S:_`<li data-mudanca>${C.evolucao.mudanca(D(x),T)}</li>`}
        <li>${t.direcao===`menor`?C.evolucao.direcaoMenor:C.evolucao.direcaoMaior}</li>
      </ul>
      ${Z(e,t,a.media)}
    </section>
  `}function Z(e,n,r){if(r===null)return S;let a=e.dias[0]??``,o=new Set(B.filter(e=>e.tipo===`oleo`).map(e=>e.id)),s=new Map(e.tomadas.map(e=>[e.id,e])),c=String(n.id),l=e.checkins.flatMap(t=>{let l=s.get(t.tomada_id),u=t.notas[c];if(l===void 0||!o.has(l.remedio_id)||typeof u!=`number`||i(t.quando,e.horaCorte)<a)return[];let{pontos:d}=p(r,u,n.direcao,n.tipo);return[{comida:l.comida,pontos:d}]});if(l.length===0)return S;let u=t(l),d=e=>n.direcao===`menor`?-e:e;return _`
    <div class="evolucao__comida" data-bloco="comida">
      <h4 class="evolucao__subtitulo">${C.evolucao.comida}</h4>
      <p class="formulario__dica">${C.evolucao.comidaAjuda(5)}</p>
      ${u.length===0?_`<p class="evolucao__vazio">${C.evolucao.semComida(5)}</p>`:_`<ul class="evolucao__resumo">
            ${u.map(e=>_`<li data-comida=${e.comida===``?`nada`:e.comida}>
                ${C.evolucao.comidaLinha(k(`comida`,e.comida),D(d(e.media)),e.quantos)}
              </li>`)}
          </ul>`}
    </div>
  `}var Q=e=>e.map(e=>y(e.inicio));function $(e){let t=new Set(B.filter(e=>e.se_precisar===1).map(e=>e.id));if(t.size===0)return S;let n=e.tomadas.filter(e=>t.has(e.remedio_id)&&e.situacao===`tomada`).map(t=>i(t.quando,e.horaCorte)),r=l(e.semanas,n);return _`
    <section class="evolucao__bloco" data-bloco="resgates">
      <h3 class="secao">${C.evolucao.resgates}</h3>
      ${r.every(e=>e===0)?_`<p class="evolucao__vazio">${C.evolucao.semResgates}</p>`:_`<kk-chart
            class="evolucao__grafico evolucao__grafico--baixo"
            label=${C.evolucao.resgates}
            show-values
            .labels=${Q(e.semanas)}
            .series=${[{nome:C.evolucao.resgatesSerie,tipo:`barra`,valores:r,cor:P}]}
          ></kk-chart>`}
    </section>
  `}function ee(e){let t=[1,2,3].map((t,n)=>({nome:C.efeitos.graus[n]??``,tipo:`barra`,valores:l(e.semanas,e.efeitos.filter(e=>e.grau===t).map(t=>i(t.inicio,e.horaCorte))),cor:I[n]})),n=t.every(e=>e.valores.every(e=>e===0));return _`
    <section class="evolucao__bloco" data-bloco="efeitos">
      <h3 class="secao">${C.evolucao.efeitos}</h3>
      ${n?_`<p class="evolucao__vazio">${C.evolucao.semEfeitos}</p>`:_`<kk-chart
            class="evolucao__grafico evolucao__grafico--baixo"
            label=${C.evolucao.efeitos}
            show-values
            .labels=${Q(e.semanas)}
            .series=${t}
          ></kk-chart>`}
    </section>
  `}function te(e){let t=e.medidas.map(t=>({...t,dia:i(t.quando,e.horaCorte)})),n=t.some(t=>e.dias.includes(t.dia));if(!n&&!e.medidasLigadas)return S;let r=n=>c(e.dias,t.map(e=>({dia:e.dia,valor:e[n]})));return _`
    <section class="evolucao__bloco" data-bloco="medidas">
      <h3 class="secao">${C.evolucao.medidas}</h3>
      ${n?_`<kk-chart
            class="evolucao__grafico"
            label=${C.evolucao.medidas}
            .labels=${e.dias.map(y)}
            .series=${[{nome:C.evolucao.maxima,tipo:`linha`,valores:r(`sistolica`),cor:`var(--kk-color-red-600)`},{nome:C.evolucao.minima,tipo:`linha`,valores:r(`diastolica`),cor:`var(--kk-color-blue-600)`},{nome:C.evolucao.pulso,tipo:`linha`,eixo:`direito`,valores:r(`pulso`),cor:`var(--kk-color-gray-500)`,tracejada:!0}]}
            .axes=${{esquerdo:{titulo:C.evolucao.mmHg,formatar:e=>g(e,0,0)},direito:{titulo:C.evolucao.bpm,formatar:e=>g(e,0,0)}}}
          ></kk-chart>`:_`<p class="evolucao__vazio">${C.evolucao.semMedidas}</p>`}
    </section>
  `}function ne(e){let t=e.aderencias[0]?.conta.diasSemRegistro??0;return _`
    <section class="evolucao__bloco" data-bloco="aderencia">
      <h3 class="secao">${C.evolucao.aderencia}</h3>
      <p class="formulario__dica">${C.evolucao.aderenciaAjuda}</p>
      ${e.aderencias.length===0?_`<p class="evolucao__vazio">${C.evolucao.semAderencia}</p>`:_`<ul class="evolucao__aderencia">
            ${e.aderencias.map(({remedio:e,conta:t})=>_`<li data-aderencia=${e.id}>
                <span class="evolucao__remedio">${e.nome}</span>
                <span>
                  ${t.fracao===null?C.evolucao.semPrevistas:C.evolucao.aderenciaDe(t.tomadas,t.previstas,b(t.fracao*100,0))}
                </span>
                ${t.fracao===null?S:_`<kk-progress-bar value=${Math.round(t.fracao*100)}></kk-progress-bar>`}
              </li>`)}
          </ul>
          ${t>0?_`<p class="contagem">${C.evolucao.diasSemRegistro(t)}</p>`:S}`}
    </section>
  `}function re(){return _`
    <div class="vazio">
      <kk-icon class="vazio__icone" name="chart-line"></kk-icon>
      <strong>${C.evolucao.vazio}</strong>
      <p>${C.evolucao.vazioTexto}</p>
      <kk-button name="abrir-hoje" variant="primary" @click=${()=>w(`hoje`)}>
        <kk-icon slot="prefix" name="sun"></kk-icon>${C.evolucao.abrirHoje}
      </kk-button>
    </div>
  `}function ie(e){let t=t=>t>=(e.dias[0]??``)&&t<=(e.dias.at(-1)??``),n=t=>i(t,e.horaCorte);return e.tomadas.some(e=>t(n(e.quando)))||e.avaliacoes.some(e=>t(e.dia))||e.efeitos.some(e=>t(n(e.inicio)))||e.medidas.some(e=>t(n(e.quando)))}function ae(e,t){let n=t.dias.at(-1)??``;return _`
    ${J(e,n)}
    ${ie(t)?_`
          ${Y()} ${X(t)} ${ne(t)}
          ${$(t)} ${ee(t)} ${te(t)}
          <p class="formulario__dica evolucao__rodape">${C.evolucao.rodape}</p>
        `:re()}
  `}var oe={conteudo(){let e=G.espera();if(e!==null)return e;let t=R;return t===void 0||V===void 0?A():_`${j(L,t,K)} ${ae(t,V)}`}};export{oe as telaEvolucao};