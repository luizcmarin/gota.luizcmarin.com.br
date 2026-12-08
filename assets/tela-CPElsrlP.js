import{r as e,s as t}from"./ficha-Bhn_Nk-I.js";import{E as n,at as r,b as i,dt as a,k as o,ot as s,w as c}from"./dados-M3l_fBsR.js";import{t as l}from"./chunk.UPMWBJLC-DQxGF_9s.js";import{H as u,I as d,L as f,Q as p,g as m,k as h,nt as g,tt as _}from"./index-CsOH-H_m.js";import{t as v}from"./compartilhar-Bnf3SS0N.js";import{n as y,t as b}from"./pessoa-Ds2l05r1.js";function x(e){return e.replace(/\\/g,`\\\\`).replace(/;/g,`\\;`).replace(/,/g,`\\,`).replace(/\r\n|\r|\n/g,`\\n`)}var S=new TextEncoder;function C(e){let t=[],n=``,r=0;for(let i of e){let e=S.encode(i).length,a=t.length===0?75:74;r+e>a&&(t.push(n),n=``,r=0),n+=i,r+=e}return t.push(n),t.join(`\r
 `)}function w(e,t){return`${e.replace(/-/g,``)}T${t.replace(`:`,``)}00`}function T(e){return`${e.slice(0,19).replace(/[-:]/g,``)}Z`}function E(e,t){let n=[`BEGIN:VCALENDAR`,`VERSION:2.0`,`PRODID:-//Kobi//Kobi Gota//PT`,`CALSCALE:GREGORIAN`,`METHOD:PUBLISH`];for(let r of e)n.push(`BEGIN:VEVENT`,`UID:${x(r.uid)}`,`DTSTAMP:${t}`,`DTSTART:${w(r.dia,r.hora)}`,`DURATION:PT5M`,...r.vezes>1?[`RRULE:FREQ=DAILY;COUNT=${r.vezes}`]:[],`SUMMARY:${x(r.titulo)}`,`DESCRIPTION:${x(r.descricao)}`,`TRANSP:TRANSPARENT`,`BEGIN:VALARM`,`ACTION:DISPLAY`,`DESCRIPTION:${x(r.titulo)}`,`TRIGGER:PT0S`,`END:VALARM`,`END:VEVENT`);return n.push(`END:VCALENDAR`),`${n.map(C).join(`\r
`)}\r\n`}var D=[],O,k=``,A=[],j=!1;async function M(){if(D=t((await i()).filter(e=>e.ativo===1)),O=await n(),A=[],O===void 0)return;let{horaCorte:e}=await c();k=r(f(),e);let l=Array.from({length:90},(e,t)=>s(k,t));A=a(await o(O.id,l),l,e)}var N=new l(`Lembretes`,M);_(`lembretes`,()=>{N.esquecer()});async function P(){await M(),p()}function F(e){return A.map(t=>({uid:`gota-${e.id}-${t.de}-${t.hora.replace(`:`,``)}@kobi-gota`,dia:t.de,hora:t.hora,vezes:t.vezes,titulo:j?h.lembretes.tituloComNomes(t.remedios):h.lembretes.tituloDiscreto,descricao:h.lembretes.descricao}))}async function I(e){try{let t=E(F(e),T(new Date().toISOString()));await v(new TextEncoder().encode(t),h.lembretes.arquivo(k),`text/calendar`,h.lembretes.tituloDoArquivo)!==`cancelado`&&m(h.lembretes.entregue)}catch(e){console.error(`Lembretes: o arquivo não foi gerado.`,e),m(h.lembretes.falhou,`danger`)}}function L(e){let t=s(e.de,e.vezes-1);return u`
    <div class="linha" data-lembrete=${e.hora}>
      <kk-icon class="linha__icone" name="alarm"></kk-icon>
      <span class="linha__texto">
        <span class="linha__rotulo"><strong>${e.hora}</strong> · ${e.remedios.join(`, `)}</span>
        <span class="linha__sub">
          ${h.lembretes.periodo(d(e.de),d(t),e.vezes)}
        </span>
      </span>
    </div>
  `}function R(){return u`
    <div class="vazio">
      <kk-icon class="vazio__icone" name="calendar-event"></kk-icon>
      <strong>${h.lembretes.vazio}</strong>
      <p>${h.lembretes.vazioTexto}</p>
      <kk-button name="abrir-remedios" variant="primary" @click=${()=>g(`remedios`)}>
        <kk-icon slot="prefix" name="pill"></kk-icon>${h.modulos.remedios}
      </kk-button>
    </div>
  `}var z={conteudo(){let t=N.espera();if(t!==null)return t;let n=O;return n===void 0?y():u`
      ${b(D,n,P)}
      <p class="intro">${h.lembretes.intro}</p>
      ${A.length===0?R():u`
            <div class="formulario">
            <div class="lista">${A.map(L)}</div>
            <kk-switch
              name="com-nomes"
              help-text=${h.lembretes.comNomesAjuda}
              ?checked=${j}
              @kk-change=${t=>{j=e(t),p()}}
            >
              ${h.lembretes.comNomes}
            </kk-switch>
            <kk-button name="calendario" variant="primary" @click=${()=>void I(n)}>
              <kk-icon slot="prefix" name="calendar-event"></kk-icon>${h.lembretes.porNoCalendario}
            </kk-button>
            <kk-details summary=${h.lembretes.comoImportar}>
              <ul>
                ${h.lembretes.passos.map(e=>u`<li>${e}</li>`)}
              </ul>
            </kk-details>
            </div>
          `}
    `}};export{z as telaLembretes};