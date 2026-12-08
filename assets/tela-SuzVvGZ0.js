import{s as e}from"./ficha-Bhn_Nk-I.js";import{C as t,E as n,J as r,M as i,O as ee,P as te,Tt as ne,Y as a,_ as re,at as o,b as ie,ct as s,d as c,f as ae,h as l,m as oe,nt as u,p as se,q as ce,rt as le,tt as ue,v as de,w as fe,x as pe,xt as me}from"./dados-M3l_fBsR.js";import{t as d}from"./chunk.UPMWBJLC-DQxGF_9s.js";import{H as f,I as p,L as m,Q as h,V as g,g as _,k as v,nt as y,tt as b}from"./index-CsOH-H_m.js";import{a as he,c as ge,d as x,f as _e,i as S,l as C,n as ve,p as w,r as ye,s as T,t as be,u as E}from"./dialogos-CIAXouHS.js";import{a as xe,n as Se,o as Ce,r as we}from"./dose-BALZdxgz.js";import{r as D}from"./listas-fjDbQiTi.js";import{n as Te,t as Ee}from"./pessoa-Ds2l05r1.js";var O=[],k,A,j=``,M=[],N=[],P=new Map,F=new Map,I=[],L=[],R=[],z={efeitos:[],medidas:[],notas:[]},B,V={fase:`feita`},H=!1,U=``,W=new Map,G=new Map;function K(e){return G.get(e)??W.get(e)??``}var q=new Set,J=!1;async function Y(){if(O=e((await ie()).filter(e=>e.ativo===1)),k=await n(),k===void 0)return;let a=k.id;A=await fe();let s=m();j=o(s,A.horaCorte),M=(await ce(a)).filter(e=>e.ativo===1),N=await te(a);let c=await r(a),l=A.horaCorte,u=c.filter(e=>o(e.quando,l)===j).map(e=>({...e,remedioId:e.remedio_id}));I=ue(await ee(a,j),u);let d=N.filter(e=>i(e,j));P=new Map((await Promise.all(d.map(async e=>[e.id,await de(e.id)]))).flatMap(([e,t])=>t===void 0?[]:[[e,t]])),F=new Map((await Promise.all([...P.values()].filter(e=>e.aberto_em!==``).map(async e=>[e.id,await re(e.id,j)]))).flatMap(([e,t])=>t===void 0?[]:[[e,t]]));let f=new Set(N.filter(e=>e.tipo===`oleo`).map(e=>e.id)),p=new Set(N.filter(e=>e.tipo===`oleo`||e.se_precisar===1).map(e=>e.id)),h=new Set([...(await se(a)).map(e=>e.tomada_id),...q]);B=le(c.filter(e=>e.situacao===`tomada`&&p.has(e.remedio_id)),h,s,A.janelaDeMin,A.janelaAteMin),L=await ae(a);let g=c.some(e=>e.situacao===`tomada`&&f.has(e.remedio_id));V=ne(L,g,j),H=V.fase!==`em_curso`&&me(L,j);let _=await oe(a);R=_.filter(e=>e.fim===``);let v=e=>o(e,l)===j,y=e=>(t,n)=>e(t)<e(n)?-1:+(e(t)>e(n));z={efeitos:_.filter(e=>v(e.inicio)).sort(y(e=>e.inicio)),medidas:(await pe(a)).filter(e=>v(e.quando)).sort(y(e=>e.quando)),notas:(await t(a)).filter(e=>v(e.quando)).sort(y(e=>e.quando))};let b=c.filter(e=>f.has(e.remedio_id)&&e.comida!==``);U=b.at(-1)?.comida??``,W=new Map(b.filter(e=>e.horario!==``).map(e=>[e.horario,e.comida]))}var De=new d(`Hoje`,Y);b(`hoje`,()=>{De.esquecer(),ve()});async function X(){await Y(),h()}function Z(e){return N.find(t=>t.id===e)}async function Oe(e,t){let n=Z(e.remedioId);if(n===void 0)return!1;let r=n.tipo===`oleo`;return ge({remedioId:n.id,receitaId:e.receitaId,horario:e.hora,quando:m(),situacao:t,unidade:n.unidade,quantidade:e.quantidade,comida:r&&t===`tomada`?K(e.hora):``,motivo:``},r)}async function Q(e,t){await Oe(e,t)&&(_(t===`tomada`?v.hoje.registrada:v.hoje.puladaRegistrada),await X())}async function ke(e){let t=!1;for(let n of e){if(!await Oe(n,`tomada`))break;t=!0}t&&_(v.hoje.registrada),await X()}async function Ae(e){await c(e.id),_(v.hoje.desfeito),await X()}function je(e,t){S({...T(`outra`,t,K(e.hora)),receitaId:e.receitaId,horario:e.hora,quantidade:Ce(e.quantidade)},[t],X)}function Me(e,t){let n=P.get(t.id),r=t.tipo===`oleo`&&n!==void 0&&(t.unidade===`gota`||t.unidade===`ml`)?we(s(t.unidade,e.quantidade,n.gotas_ml,{thc:n.thc_ug_ml,cbd:n.cbd_ug_ml,outro:n.outro_ug_ml})):``;return[Se(e.quantidade,t.unidade),r,t.tipo===`oleo`?``:t.forma].filter(e=>e!==``).join(` · `)}function Ne(e,t){let n=e.tomada;return n===void 0?t.tipo===`oleo`&&!P.has(t.id)?f`
      <p class="cartao__aviso">${v.hoje.semFrasco}</p>
      <kk-button name="abrir-remedios" size="small" @click=${()=>y(`remedios`)}>
        ${v.hoje.abrirRemedios}
      </kk-button>
    `:f`
    <div class="cartao__acoes">
      <kk-button name="tomei" variant="primary" @click=${()=>void Q(e,`tomada`)}>
        <kk-icon slot="prefix" name="check"></kk-icon>${v.hoje.tomei}
      </kk-button>
      <kk-button name="outra" @click=${()=>je(e,t)}>${v.hoje.outra}</kk-button>
      <kk-button name="pulei" @click=${()=>void Q(e,`pulada`)}>${v.hoje.pulei}</kk-button>
    </div>
  `:f`
      <div class="cartao__feito">
        <kk-icon name=${n.situacao===`tomada`?`circle-check`:`circle-x`}></kk-icon>
        <span>${n.situacao===`tomada`?v.hoje.tomadaAs(n.quando.slice(11,16)):v.hoje.pulada}</span>
        <kk-button name="desfazer" size="small" @click=${()=>void Ae(n)}>${v.hoje.desfazer}</kk-button>
      </div>
    `}function Pe(e){let t=Z(e.remedioId);return t===void 0?g:f`
    <div
      class="cartao"
      data-cartao=${`${e.remedioId}-${e.hora}`}
      data-situacao=${e.tomada?.situacao??`pendente`}
    >
      <div class="cartao__topo">
        <kk-icon class="cartao__icone" name=${t.tipo===`oleo`?`droplet`:`pill`}></kk-icon>
        <span class="cartao__texto">
          <span class="cartao__nome">${t.nome}</span>
          <span class="cartao__dose">${Me(e,t)}</span>
        </span>
      </div>
      ${Ne(e,t)}
    </div>
  `}function Fe(){let e=V.fase===`em_curso`&&M.length>0,t=I.filter(t=>!e||Z(t.remedioId)?.tipo!==`oleo`);return f`
    <section class="hoje__secao" data-secao="doses">
      <h3 class="secao">${v.hoje.doses}</h3>
      ${t.length===0?f`
            <p class="caixas__ajuda">${v.hoje.semDoses}</p>
            <kk-button name="abrir-remedios" size="small" @click=${()=>y(`remedios`)}>
              ${v.hoje.abrirRemedios}
            </kk-button>
          `:f`
            ${u(t).map(e=>{let t=e.cartoes.filter(e=>e.tomada===void 0&&(Z(e.remedioId)?.tipo!==`oleo`||P.has(e.remedioId)));return f`
                <div class="hoje__hora" data-hora=${e.hora}>
                  <div class="hoje__hora-topo">
                    <h4 class="hoje__hora-titulo">${e.hora}</h4>
                    ${t.length>1?f`<kk-button name="tomei-todos" size="small" @click=${()=>void ke(t)}>
                            <kk-icon slot="prefix" name="checks"></kk-icon>${v.hoje.tomeiTodos(t.length)}
                          </kk-button>`:g}
                  </div>
                  ${t.some(e=>Z(e.remedioId)?.tipo===`oleo`)?f`
                        <div class="hoje__comida" data-comida-da-hora=${e.hora}>
                          <p class="formulario__dica">${v.hoje.comida(e.hora)}</p>
                          ${he(K(e.hora),t=>{G.set(e.hora,t)})}
                        </div>
                      `:g}
                  ${e.cartoes.map(Pe)}
                </div>
              `})}
          `}
    </section>
  `}function $(e){return L.find(t=>t.dia===j&&t.tipo===e)}function Ie(e){let t=B;if(t===void 0)return g;let n=Z(t.tomada.remedio_id)?.nome??``;return f`
    <kk-card class="chamada" data-chamada="checkin">
      <strong>${v.checkin.titulo}</strong>
      <p>${v.checkin.chamada(t.minutos,n)}</p>
      <div class="chamada__acoes">
        <kk-button
          name="responder-checkin"
          variant="primary"
          @click=${()=>_e(e,M,t.tomada,n,void 0,X)}
        >
          ${v.checkin.responder}
        </kk-button>
        <kk-button
          name="dispensar-checkin"
          @click=${()=>{q.add(t.tomada.id),B=void 0,h()}}
        >
          ${v.avaliacao.agoraNao}
        </kk-button>
      </div>
    </kk-card>
  `}function Le(e){if(M.length===0)return g;let t=t=>w(e,M,t,j,$(t),X);if(V.fase===`em_curso`)return f`
      <kk-card class="chamada" data-chamada="base">
        <strong>${v.avaliacao.baseDia(V.dia,3)}</strong>
        <p>${V.feitaHoje?v.avaliacao.baseFeitaHoje:v.avaliacao.baseTexto}</p>
        <div class="chamada__acoes">
          <kk-button name="registrar-base" variant=${V.feitaHoje?`default`:`primary`} @click=${()=>t(`base`)}>
            ${V.feitaHoje?v.avaliacao.editarDia:v.avaliacao.registrarDia}
          </kk-button>
          <kk-button name="ja-comecei" @click=${()=>t(`base_lembrada`)}>${v.avaliacao.jaComecei}</kk-button>
        </div>
      </kk-card>
    `;let n=V.fase===`faltou`&&!J?f`
        <kk-card class="chamada" data-chamada="faltou">
          <strong>${v.avaliacao.faltou}</strong>
          <p>${v.avaliacao.faltouTexto}</p>
          <div class="chamada__acoes">
            <kk-button name="registrar-memoria" variant="primary" @click=${()=>t(`base_lembrada`)}>
              ${v.avaliacao.registrarDeMemoria}
            </kk-button>
            <kk-button
              name="lembrada-depois"
              @click=${()=>{J=!0,h()}}
            >
              ${v.avaliacao.agoraNao}
            </kk-button>
          </div>
        </kk-card>
      `:g,r=$(`diaria`);return f`
    ${n}
    <kk-card class="chamada" data-chamada="diaria" ?data-feita=${r!==void 0}>
      <strong>${v.avaliacao.diaria}</strong>
      ${r===void 0?g:f`<p>${v.avaliacao.diariaFeita}</p>`}
      <div class="chamada__acoes">
        <kk-button name="como-foi" variant=${r===void 0?`primary`:`default`} @click=${()=>t(`diaria`)}>
          ${r===void 0?v.avaliacao.registrarDia:v.avaliacao.editarDia}
        </kk-button>
      </div>
    </kk-card>
  `}function Re(e){return H?f`
    <kk-card class="chamada" data-chamada="pgic">
      <strong>${v.pgic.chamada}</strong>
      <p>${v.pgic.pergunta(e.relacao,e.nome)}</p>
      <div class="chamada__acoes">
        <kk-button
          name="responder-pgic"
          variant="primary"
          @click=${()=>w(e,M,`semanal`,j,$(`semanal`),X)}
        >
          ${v.pgic.responder}
        </kk-button>
      </div>
    </kk-card>
  `:g}function ze(){return R.length===0?g:f`
    <section class="hoje__secao" data-secao="efeitos">
      <h3 class="secao">${v.hoje.efeitosEmCurso}</h3>
      <div class="lista">
        ${R.map(e=>f`
            <div class="linha" data-efeito=${e.id}>
              <kk-icon class="linha__icone" name="alert-circle"></kk-icon>
              <span class="linha__texto">
                <span class="linha__rotulo">
                  ${v.efeitos.resumo(e.efeito===`outro`&&e.descricao!==``?e.descricao:D(`efeito`,e.efeito),v.efeitos.graus[e.grau-1]??``)}
                </span>
                <span class="linha__sub">${v.efeitos.periodo(e.inicio.slice(11,16),``)}</span>
              </span>
              <kk-button
                name="passou"
                size="small"
                @click=${async()=>{await l(e.id),_(v.hoje.efeitoEncerrado),await X()}}
              >
                ${v.hoje.passou}
              </kk-button>
            </div>
          `)}
      </div>
    </section>
  `}function Be(e){let t=N.filter(e=>i(e,j)),n=t.filter(e=>e.se_precisar===1),r=t.filter(e=>e.se_precisar===0);return f`
    <section class="hoje__secao" data-secao="atalhos">
      <h3 class="secao">${v.hoje.atalhos}</h3>
      <div class="atalhos">
        ${r.length===0?g:f`<kk-button name="fora" @click=${()=>S(T(`fora`,r[0],U),r,X)}>
                <kk-icon slot="prefix" name="plus"></kk-icon>${v.hoje.fora}
              </kk-button>`}
        ${n.length===0?g:f`<kk-button
                name="se-precisar"
                @click=${()=>S(T(`resgate`,n[0],U),n,X)}
              >
                <kk-icon slot="prefix" name="first-aid-kit"></kk-icon>${v.hoje.sePrecisar}
              </kk-button>`}
        <kk-button name="efeito" @click=${()=>x(e.id,void 0,X)}>
          <kk-icon slot="prefix" name="alert-circle"></kk-icon>${v.hoje.efeito}
        </kk-button>
        ${A?.medidas===!0?f`<kk-button name="medida" @click=${()=>E(e.id,void 0,X)}>
                <kk-icon slot="prefix" name="heartbeat"></kk-icon>${v.hoje.medida}
              </kk-button>`:g}
        <kk-button name="nota" @click=${()=>C(e.id,void 0,X)}>
          <kk-icon slot="prefix" name="notes"></kk-icon>${v.hoje.nota}
        </kk-button>
      </div>
      <p class="caixas__ajuda">
        ${v.hoje.atalhosAjuda((A??a).janelaDeMin,(A??a).janelaAteMin)}
      </p>
      ${Ve(e)}
    </section>
  `}function Ve(e){let{efeitos:t,medidas:n,notas:r}=z,i=[...t.map(t=>({quando:t.inicio,tipo:`efeito`,id:t.id,icone:`alert-circle`,texto:v.efeitos.resumo(t.efeito===`outro`&&t.descricao!==``?t.descricao:D(`efeito`,t.efeito),v.efeitos.graus[t.grau-1]??``),abrir:()=>x(e.id,t,X)})),...n.map(t=>({quando:t.quando,tipo:`medida`,id:t.id,icone:`heartbeat`,texto:[t.sistolica>0?v.medidas.pressao(t.sistolica,t.diastolica):``,t.pulso>0?v.medidas.batimentos(t.pulso):``].filter(e=>e!==``).join(`, `),abrir:()=>E(e.id,t,X)})),...r.map(t=>({quando:t.quando,tipo:`nota`,id:t.id,icone:`notes`,texto:t.texto,abrir:()=>C(e.id,t,X)}))].sort((e,t)=>e.quando<t.quando?-1:+(e.quando>t.quando));return i.length===0?g:f`
    <h4 class="hoje__registrados">${v.hoje.registradosHoje}</h4>
    <div class="lista">
      ${i.map(e=>f`
          <button class="linha" data-registrado=${e.tipo} data-id=${e.id} @click=${e.abrir}>
            <kk-icon class="linha__icone" name=${e.icone}></kk-icon>
            <span class="linha__texto">
              <span class="linha__rotulo">${e.quando.slice(11,16)} · ${e.texto}</span>
            </span>
            <kk-icon class="linha__seta" name="chevron-right"></kk-icon>
          </button>
        `)}
    </div>
  `}function He(){let e=A?.avisoEstoqueDias??0,t=N.flatMap(e=>{let t=P.get(e.id),n=t===void 0?void 0:F.get(t.id);return t===void 0||n===void 0?[]:[{remedio:e,frasco:t,doFrasco:n}]});return t.length===0?g:f`
    <section class="hoje__secao" data-secao="estoque">
      <h3 class="secao">${v.hoje.estoque}</h3>
      ${t.map(({remedio:t,frasco:n,doFrasco:r})=>{let i=r.dias!==null&&r.dias<=e;return f`
          <div class="estoque" data-frasco=${n.id} ?data-renovar=${i}>
            <p class="estoque__linha">
              ${v.hoje.estoqueDe(t.nome,xe(t.tipo===`oleo`,r,t.unidade))}
            </p>
            ${i&&r.dias!==null?f`<kk-alert variant="warning" open>
                    <kk-icon slot="icon" name="alert-triangle"></kk-icon>${v.hoje.renovar(r.dias)}
                  </kk-alert>`:g}
          </div>
        `})}
    </section>
  `}var Ue={aoVoltar(){return ye()},conteudo(){let e=De.espera();if(e!==null)return e;let t=k;return t===void 0?Te():f`
      ${Ee(O,t,X)}
      <p class="hoje__dia">${v.hoje.dia(p(j))}</p>
      ${Ie(t)} ${Le(t)} ${Re(t)} ${Fe()}
      ${ze()} ${Be(t)} ${He()} ${be()}
    `}};export{Ue as telaHoje};