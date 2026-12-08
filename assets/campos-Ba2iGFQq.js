import{H as e,Q as t,V as n,k as r}from"./index-CsOH-H_m.js";import{a as i}from"./ficha-Bhn_Nk-I.js";import{At as a,Dt as o,Et as s,Ft as c,It as l,Lt as u,Ot as d,Pt as f,kt as p}from"./dados-M3l_fBsR.js";l({horaCorte:u(),janelaDeMin:c().int().nonnegative(),janelaAteMin:c().int().nonnegative(),avisoEstoqueDias:c().int().nonnegative(),medidas:f()});var m=[`horaCorte`,`hora`],h=[`janelaDeMin`,`janelaAteMin`,`avisoEstoqueDias`,`unidades`,`gotasContadas`,`gotasPesadas`,`sistolica`,`diastolica`,`pulso`],g=[`quantidade`,`tetoThc`,`tetoCbd`,`thcMgMl`,`cbdMgMl`,`outroMgMl`,`volumeMl`,`gotasMl`,`volumeContado`,`pesoGotas`,`densidade`],_=[`telefone`],v=a(i,`telefone_duvidoso`),y=new Set(m),b=new Set(_),x=new Set(h),S=new Set(g);function C(e,t){if(y.has(e))return o(t);if(x.has(e))return p(t);if(S.has(e))return d(t);if(b.has(e))return s(v,t)}function w(e){switch(e){case void 0:return``;case`decimal_duvidoso`:return r.avisos.decimal;case`inteiro_duvidoso`:return r.avisos.inteiro;case`hora_duvidosa`:return r.avisos.hora;case`telefone_duvidoso`:return r.avisos.telefone;default:return r.avisos.generico}}function T(e,t,n){if(!n.has(e))return;let r=C(e,t);return r===void 0?void 0:w(r)}function E(e){return e.target.value}function D(r,i){let a=T(r,i.valor,i.conferidos),o=a??i.ajuda??``,s=e=>{i.aoMudar(E(e)),i.conferidos.delete(r)&&a!==void 0&&t()},c=()=>{i.conferidos.has(r)||(i.conferidos.add(r),C(r,i.valor)!==void 0&&t())};return i.linhas===void 0?e`
    <kk-input
      name=${r}
      type=${i.tipo??`text`}
      inputmode=${i.modo??n}
      label=${i.rotulo}
      help-text=${o}
      placeholder=${i.placeholder??n}
      maxlength=${i.maximo??n}
      autocapitalize=${i.palavras===!0?`words`:n}
      ?required=${i.obrigatorio===!0}
      ?data-aviso=${a!==void 0}
      .value=${i.valor}
      @kk-input=${s}
      @kk-blur=${c}
    ></kk-input>
  `:e`
      <kk-textarea
        name=${r}
        label=${i.rotulo}
        rows=${i.linhas}
        help-text=${o}
        placeholder=${i.placeholder??n}
        ?data-aviso=${a!==void 0}
        .value=${i.valor}
        @kk-input=${s}
        @kk-blur=${c}
      ></kk-textarea>
    `}function O(e){let t=Number(e.trim().replace(`,`,`.`));return Number.isFinite(t)?t:0}export{O as n,C as r,D as t};