import{a as e,c as t,i as n,l as r,n as i,o as a,s as o,t as s,u as c}from"./chunk.TY6XUQR7-D890QB29.js";import{t as l}from"./chunk.UPMWBJLC-DQxGF_9s.js";import{$ as u,A as d,D as f,O as p,et as m,k as h,nt as g}from"./index-CsOH-H_m.js";function _({chaveDosLidos:d,idioma:f=()=>``,carregar:p,modulo:h,ordemDaHome:_,frases:v}){let y={GERAIS:[],DOS_MODULOS:[]},b=``,x=new t(d),S=new l(`Tutorial`,async()=>{let e=f();y=await p(e),b=e});function C(){return S.terminou&&b!==f()&&S.esquecer(),S.espera()}let w=()=>h(`tutorial`);function T(){let e=_(),t=t=>{let n=e.indexOf(t.modulo??``);return n===-1?e.length:n};return[...y.DOS_MODULOS].sort((e,n)=>t(e)-t(n))}function E(){return[...y.GERAIS,...T()]}function D(e){return E().find(t=>t.id===e)}function O(e){return e.modulo===void 0?void 0:h(e.modulo)}function k(e){return O(e)?.icone??e.icone??`help-circle`}function A(e,t){let n=O(e);return r({id:e.id,icone:k(e),titulo:e.titulo,resumo:e.resumo,...n===void 0?{}:{cor:n.cor},...t===void 0?{}:{sobre:t},...x.tem(e.id)?{lido:v().lido}:{},aoTocar:()=>g(`tutorial/${e.id}`)})}function j(){let t=v(),n=w(),r=E(),i=x.quantos(r.map(e=>e.id));return u`
      ${e({titulo:t.titulo,texto:t.intro,icone:n?.icone??`school`,...n===void 0?{}:{cor:n.cor},progresso:{lidos:i,total:r.length,rotulo:i===r.length?t.tudoLido:t.lidos(i,r.length)}})}

      ${o(t.paraComecar)}
      <div class="kk-guia-grade">${y.GERAIS.map(e=>A(e))}</div>

      ${o(t.modulos)}
      <div class="kk-guia-grade">${T().map(e=>A(e))}</div>
    `}function M(e){let t=v(),r=E(),o=r[r.indexOf(e)+1],l=O(e);return x.marcar(e.id),u`
      <article class="kk-guia-topico" style=${n(l?.cor??w()?.cor)}>
        ${c({icone:k(e),resumo:e.resumo,meta:[t.leitura(s(i(e.blocos)))]})}
        <div class="kk-guia-corpo">${e.blocos.map(a)}</div>

        <div class="kk-guia-acoes">
          ${l===void 0?m:u`
                <kk-button variant="primary" name="abrir" @click=${()=>g(l.id)}>
                  <kk-icon slot="prefix" name=${l.icone}></kk-icon>${t.abrir(l.rotulo)}
                </kk-button>
              `}
          <kk-button name="indice" @click=${()=>g(`tutorial`)}>
            <kk-icon slot="prefix" name="list"></kk-icon>${t.todos}
          </kk-button>
        </div>

        ${o===void 0?x.quantos(r.map(e=>e.id))===r.length?u`<p class="kk-guia-fim">${t.tudoLido}</p>`:m:u`<div class="kk-guia-proximo">${A(o,t.proximo)}</div>`}
      </article>
    `}return{voltarPara(e){return e.args.length===0?`home`:`tutorial`},titulo(e){let[t]=e.args;return t===void 0?void 0:D(t)?.titulo},conteudo(e){let t=C();if(t!==null)return t;let[n]=e.args;if(n===void 0)return j();let r=D(n);return r===void 0?j():M(r)}}}function v(){return d(()=>import(`./pt-BR-KVzSyHVZ.js`),[],import.meta.url)}var y=_({chaveDosLidos:`gota_tutorial_lidos`,carregar:()=>v(),modulo:p,ordemDaHome:()=>f().map(e=>e.id),frases:()=>({titulo:h.modulos.tutorial,intro:h.tutorial.intro,paraComecar:h.tutorial.paraComecar,modulos:h.tutorial.modulos,...h.guia})});export{y as telaTutorial};