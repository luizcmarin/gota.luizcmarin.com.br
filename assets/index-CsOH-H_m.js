const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./tela-SuzVvGZ0.js","./ficha-Bhn_Nk-I.js","./dados-M3l_fBsR.js","./chunk.UPMWBJLC-DQxGF_9s.js","./dialogos-CIAXouHS.js","./campos-Ba2iGFQq.js","./dialogo-B_xyroSP.js","./escala-DntWKcEx.js","./listas-fjDbQiTi.js","./dose-BALZdxgz.js","./pessoa-Ds2l05r1.js","./tela-DrW3Y883.js","./tela-DCQjEpJ0.js","./tela-CddCH_I6.js","./leitura-CjYllvwb.js","./tela-CksBCW2A.js","./compartilhar-Bnf3SS0N.js","./chunk.5OASDA2F-Cyv95Ueg.js","./tela-CQ3u_xSy.js","./tela-CFiOU139.js","./tela-CPElsrlP.js","./tela-P1oFV5kG.js","./conteudo-BCI-QD_x.js","./chunk.TY6XUQR7-D890QB29.js","./tela-vYLgwnd-.js","./tela-D3mpbJG3.js","./tela-YGiNRB9f.js","./tela-C4neNBK8.js","./backup-BBbyKMH6.js"])))=>i.map(i=>d[i]);
(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function e(e){return e}var t=e({name:`gota`,displayName:`Kobi Gota`,apiEndpoint:``,themeColor:`#3d7a5f`,targets:[`pwa`],features:{hoje:!0,linha:!0,evolucao:!0,relatorio:!0,remedios:!0,pessoas:!0,contatos:!0,lembretes:!0,orientacoes:!0,glossario:!0,ajustes:!0,tutorial:!0,sobre:!0}}),n=Symbol.for(`kobi.basePath`),r=globalThis;function i(e){r[n]=e}function a(e=``){if(!r[n]){let e=[...document.scripts],t=e.find(e=>e.hasAttribute(`data-kobi`));i(t?t.getAttribute(`data-kobi`):(e.find(e=>/\/kit(-autoloader|\.min)?\.js($|\?)/.test(e.src))?.getAttribute(`src`)??``).split(`/`).slice(0,-1).join(`/`))}return(r[n]??``).replace(/\/$/,``)+(e?`/${e.replace(/^\//,``)}`:``)}var o=Object.create,s=Object.defineProperty,c=Object.getOwnPropertyDescriptor,l=(e,t)=>(t=Symbol[e])?t:Symbol.for(`Symbol.`+e),u=e=>{throw TypeError(e)},d=(e,t,n)=>t in e?s(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,f=(e,t)=>s(e,`name`,{value:t,configurable:!0}),p=e=>[,,,o(e?.[l(`metadata`)]??null)],m=[`class`,`method`,`getter`,`setter`,`accessor`,`field`,`value`,`get`,`set`],ee=e=>e!==void 0&&typeof e!=`function`?u(`Function expected`):e,te=(e,t,n,r,i)=>({kind:m[e],name:t,metadata:r,addInitializer:e=>n._?u(`Already initialized`):i.push(ee(e||null))}),h=(e,t)=>d(t,l(`metadata`),e[3]),g=(e,t,n,r)=>{for(var i=0,a=e[t>>1],o=a&&a.length;i<o;i++)t&1?a[i].call(n):r=a[i].call(n,r);return r},_=(e,t,n,r,i,a)=>{var o,l,d,p,g,_=t&7,v=!!(t&8),ne=!!(t&16),y=_>3?e.length+1:_?v?1:2:0,se=m[_+5],ce=_>3&&(e[y-1]=[]),le=e[y]||(e[y]=[]),ue=_&&(!ne&&!v&&(i=i.prototype),_<5&&(_>3||!ne)&&c(_<4?i:{get[n](){return ie(this,a)},set[n](e){return ae(this,a,e)}},n));_?ne&&_<4&&f(a,(_>2?`set `:_>1?`get `:``)+n):f(i,n);for(var de=r.length-1;de>=0;de--)p=te(_,n,d={},e[3],le),_&&(p.static=v,p.private=ne,g=p.access={has:ne?e=>re(i,e):e=>n in e},_^3&&(g.get=ne?e=>(_^1?ie:oe)(e,i,_^4?a:ue.get):e=>e[n]),_>2&&(g.set=ne?(e,t)=>ae(e,i,t,_^4?a:ue.set):(e,t)=>e[n]=t)),l=(0,r[de])(_?_<4?ne?a:ue[se]:_>4?void 0:{get:ue.get,set:ue.set}:i,p),d._=1,_^4||l===void 0?ee(l)&&(_>4?ce.unshift(l):_?ne?a=l:ue[se]=l:i=l):typeof l!=`object`||!l?u(`Object expected`):(ee(o=l.get)&&(ue.get=o),ee(o=l.set)&&(ue.set=o),ee(o=l.init)&&ce.unshift(o));return _||h(e,i),ue&&s(i,n,ue),ne?_^4?a:ue:i},v=(e,t,n)=>d(e,typeof t==`symbol`?t:t+``,n),ne=(e,t,n)=>t.has(e)||u(`Cannot `+n),re=(e,t)=>Object(t)===t?e.has(t):u(`Cannot use the "in" operator on this value`),ie=(e,t,n)=>(ne(e,t,`read from private field`),n?n.call(e):t.get(e)),y=(e,t,n)=>t.has(e)?u(`Cannot add the same private member more than once`):t instanceof WeakSet?t.add(e):t.set(e,n),ae=(e,t,n,r)=>(ne(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),oe=(e,t,n)=>(ne(e,t,`access private method`),n);function se(){let[e=``,t=``]=location.hash.replace(/^#\/?/,``).split(`?`),n=e.split(`/`).filter(e=>e!==``);return{modulo:n[0]??`home`,args:n.slice(1),query:new URLSearchParams(t)}}function ce(e){location.hash=e.startsWith(`#`)?e:`#/${e.replace(/^\//,``)}`}function le(e){addEventListener(`hashchange`,()=>e(se())),e(se())}var ue=new Set;function de(e,t){ue.has(e)||(ue.add(e),addEventListener(`hashchange`,()=>{se().modulo!==e&&t()}))}var fe=globalThis,pe=fe.ShadowRoot&&(fe.ShadyCSS===void 0||fe.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype,me=Symbol(),he=new WeakMap,ge=class{constructor(e,t,n){if(this._$cssResult$=!0,n!==me)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(pe&&e===void 0){let n=t!==void 0&&t.length===1;n&&(e=he.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&he.set(t,e))}return e}toString(){return this.cssText}},_e=e=>new ge(typeof e==`string`?e:e+``,void 0,me),b=(e,...t)=>new ge(e.length===1?e[0]:t.reduce((t,n,r)=>t+(e=>{if(e._$cssResult$===!0)return e.cssText;if(typeof e==`number`)return e;throw Error(`Value passed to 'css' function must be a 'css' function result: `+e+`. Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.`)})(n)+e[r+1],e[0]),e,me),ve=(e,t)=>{if(pe)e.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let n of t){let t=document.createElement(`style`),r=fe.litNonce;r!==void 0&&t.setAttribute(`nonce`,r),t.textContent=n.cssText,e.appendChild(t)}},ye=pe?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t=``;for(let n of e.cssRules)t+=n.cssText;return _e(t)})(e):e,{is:be,defineProperty:xe,getOwnPropertyDescriptor:Se,getOwnPropertyNames:Ce,getOwnPropertySymbols:we,getPrototypeOf:Te}=Object,Ee=globalThis,De=Ee.trustedTypes,Oe=De?De.emptyScript:``,ke=Ee.reactiveElementPolyfillSupport,Ae=(e,t)=>e,je={toAttribute(e,t){switch(t){case Boolean:e=e?Oe:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},Me=(e,t)=>!be(e,t),Ne={attribute:!0,type:String,converter:je,reflect:!1,useDefault:!1,hasChanged:Me};Symbol.metadata??=Symbol(`metadata`),Ee.litPropertyMetadata??=new WeakMap;var Pe=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=Ne){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&xe(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:i}=Se(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){let a=r?.call(this);i?.call(this,t),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??Ne}static _$Ei(){if(this.hasOwnProperty(Ae(`elementProperties`)))return;let e=Te(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(Ae(`finalized`)))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Ae(`properties`))){let e=this.properties,t=[...Ce(e),...we(e)];for(let n of t)this.createProperty(n,e[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let e of n)t.unshift(ye(e))}else e!==void 0&&t.push(ye(e));return t}static _$Eu(e,t){let n=t.attribute;return n===!1?void 0:typeof n==`string`?n:typeof e==`string`?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return ve(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&n.reflect===!0){let i=(n.converter?.toAttribute===void 0?je:n.converter).toAttribute(t,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let e=n.getPropertyOptions(r),i=typeof e.converter==`function`?{fromAttribute:e.converter}:e.converter?.fromAttribute===void 0?je:e.converter;this._$Em=r;let a=i.fromAttribute(t,e.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,n,r=!1,i){if(e!==void 0){let a=this.constructor;if(r===!1&&(i=this[e]),n??=a.getPropertyOptions(e),!((n.hasChanged??Me)(i,t)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,n))))return;this.C(e,t,n)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:i},a){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),i!==!0||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),r===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,n]of e){let{wrapped:e}=n,r=this[t];e!==!0||this._$AL.has(t)||r===void 0||this.C(t,void 0,n,r)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};Pe.elementStyles=[],Pe.shadowRootOptions={mode:`open`},Pe[Ae(`elementProperties`)]=new Map,Pe[Ae(`finalized`)]=new Map,ke?.({ReactiveElement:Pe}),(Ee.reactiveElementVersions??=[]).push(`2.1.2`);var Fe=globalThis,Ie=e=>e,Le=Fe.trustedTypes,Re=Le?Le.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,ze=`$lit$`,Be=`lit$${Math.random().toFixed(9).slice(2)}$`,Ve=`?`+Be,He=`<${Ve}>`,Ue=document,We=()=>Ue.createComment(``),Ge=e=>e===null||typeof e!=`object`&&typeof e!=`function`,Ke=Array.isArray,qe=e=>Ke(e)||typeof e?.[Symbol.iterator]==`function`,Je=`[ 	
\f\r]`,Ye=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Xe=/-->/g,Ze=/>/g,Qe=RegExp(`>|${Je}(?:([^\\s"'>=/]+)(${Je}*=${Je}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,`g`),$e=/'/g,et=/"/g,tt=/^(?:script|style|textarea|title)$/i,nt=e=>(t,...n)=>({_$litType$:e,strings:t,values:n}),x=nt(1),rt=nt(2),it=Symbol.for(`lit-noChange`),S=Symbol.for(`lit-nothing`),at=new WeakMap,ot=Ue.createTreeWalker(Ue,129);function st(e,t){if(!Ke(e)||!e.hasOwnProperty(`raw`))throw Error(`invalid template strings array`);return Re===void 0?t:Re.createHTML(t)}var ct=(e,t)=>{let n=e.length-1,r=[],i,a=t===2?`<svg>`:t===3?`<math>`:``,o=Ye;for(let t=0;t<n;t++){let n=e[t],s,c,l=-1,u=0;for(;u<n.length&&(o.lastIndex=u,c=o.exec(n),c!==null);)u=o.lastIndex,o===Ye?c[1]===`!--`?o=Xe:c[1]===void 0?c[2]===void 0?c[3]!==void 0&&(o=Qe):(tt.test(c[2])&&(i=RegExp(`</`+c[2],`g`)),o=Qe):o=Ze:o===Qe?c[0]===`>`?(o=i??Ye,l=-1):c[1]===void 0?l=-2:(l=o.lastIndex-c[2].length,s=c[1],o=c[3]===void 0?Qe:c[3]===`"`?et:$e):o===et||o===$e?o=Qe:o===Xe||o===Ze?o=Ye:(o=Qe,i=void 0);let d=o===Qe&&e[t+1].startsWith(`/>`)?` `:``;a+=o===Ye?n+He:l>=0?(r.push(s),n.slice(0,l)+ze+n.slice(l)+Be+d):n+Be+(l===-2?t:d)}return[st(e,a+(e[n]||`<?>`)+(t===2?`</svg>`:t===3?`</math>`:``)),r]},lt=class e{constructor({strings:t,_$litType$:n},r){let i;this.parts=[];let a=0,o=0,s=t.length-1,c=this.parts,[l,u]=ct(t,n);if(this.el=e.createElement(l,r),ot.currentNode=this.el.content,n===2||n===3){let e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;(i=ot.nextNode())!==null&&c.length<s;){if(i.nodeType===1){if(i.hasAttributes())for(let e of i.getAttributeNames())if(e.endsWith(ze)){let t=u[o++],n=i.getAttribute(e).split(Be),r=/([.?@])?(.*)/.exec(t);c.push({type:1,index:a,name:r[2],strings:n,ctor:r[1]===`.`?mt:r[1]===`?`?ht:r[1]===`@`?gt:pt}),i.removeAttribute(e)}else e.startsWith(Be)&&(c.push({type:6,index:a}),i.removeAttribute(e));if(tt.test(i.tagName)){let e=i.textContent.split(Be),t=e.length-1;if(t>0){i.textContent=Le?Le.emptyScript:``;for(let n=0;n<t;n++)i.append(e[n],We()),ot.nextNode(),c.push({type:2,index:++a});i.append(e[t],We())}}}else if(i.nodeType===8){if(i.data===Ve)c.push({type:2,index:a});else{let e=-1;for(;(e=i.data.indexOf(Be,e+1))!==-1;)c.push({type:7,index:a}),e+=Be.length-1}}a++}}static createElement(e,t){let n=Ue.createElement(`template`);return n.innerHTML=e,n}};function ut(e,t,n=e,r){if(t===it)return t;let i=r===void 0?n._$Cl:n._$Co?.[r],a=Ge(t)?void 0:t._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(e),i._$AT(e,n,r)),r===void 0?n._$Cl=i:(n._$Co??=[])[r]=i),i!==void 0&&(t=ut(e,i._$AS(e,t.values),i,r)),t}var dt=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??Ue).importNode(t,!0);ot.currentNode=r;let i=ot.nextNode(),a=0,o=0,s=n[0];for(;s!==void 0;){if(a===s.index){let t;s.type===2?t=new ft(i,i.nextSibling,this,e):s.type===1?t=new s.ctor(i,s.name,s.strings,this,e):s.type===6&&(t=new _t(i,this,e)),this._$AV.push(t),s=n[++o]}a!==s?.index&&(i=ot.nextNode(),a++)}return ot.currentNode=Ue,r}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings===void 0?n._$AI(e[t]):(n._$AI(e,n,t),t+=n.strings.length-2)),t++}},ft=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=S,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=ut(this,e,t),Ge(e)?e===S||e==null||e===``?(this._$AH!==S&&this._$AR(),this._$AH=S):e!==this._$AH&&e!==it&&this._(e):e._$litType$===void 0?e.nodeType===void 0?qe(e)?this.k(e):this._(e):this.T(e):this.$(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==S&&Ge(this._$AH)?this._$AA.nextSibling.data=e:this.T(Ue.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,r=typeof n==`number`?this._$AC(e):(n.el===void 0&&(n.el=lt.createElement(st(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(t);else{let e=new dt(r,this),n=e.u(this.options);e.p(t),this.T(n),this._$AH=e}}_$AC(e){let t=at.get(e.strings);return t===void 0&&at.set(e.strings,t=new lt(e)),t}k(t){Ke(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,i=0;for(let a of t)i===n.length?n.push(r=new e(this.O(We()),this.O(We()),this,this.options)):r=n[i],r._$AI(a),i++;i<n.length&&(this._$AR(r&&r._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let t=Ie(e).nextSibling;Ie(e).remove(),e=t}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},pt=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,i){this.type=1,this._$AH=S,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,n.length>2||n[0]!==``||n[1]!==``?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=S}_$AI(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=ut(this,e,t,0),a=!Ge(e)||e!==this._$AH&&e!==it,a&&(this._$AH=e);else{let r=e,o,s;for(e=i[0],o=0;o<i.length-1;o++)s=ut(this,r[n+o],t,o),s===it&&(s=this._$AH[o]),a||=!Ge(s)||s!==this._$AH[o],s===S?e=S:e!==S&&(e+=(s??``)+i[o+1]),this._$AH[o]=s}a&&!r&&this.j(e)}j(e){e===S?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??``)}},mt=class extends pt{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===S?void 0:e}},ht=class extends pt{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==S)}},gt=class extends pt{constructor(e,t,n,r,i){super(e,t,n,r,i),this.type=5}_$AI(e,t=this){if((e=ut(this,e,t,0)??S)===it)return;let n=this._$AH,r=e===S&&n!==S||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==S&&(n===S||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH==`function`?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},_t=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){ut(this,e)}},vt={M:ze,P:Be,A:Ve,C:1,L:ct,R:dt,D:qe,V:ut,I:ft,H:pt,N:ht,U:gt,B:mt,F:_t};(0,Fe.litHtmlPolyfillSupport)?.(lt,ft),(Fe.litHtmlVersions??=[]).push(`3.3.3`);var yt=(e,t,n)=>{let r=n?.renderBefore??t,i=r._$litPart$;if(i===void 0){let e=n?.renderBefore??null;r._$litPart$=i=new ft(t.insertBefore(We(),e),e,void 0,n??{})}return i._$AI(e),i},bt=globalThis,xt=class extends Pe{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=yt(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return it}};xt._$litElement$=!0,xt.finalized=!0,bt.litElementHydrateSupport?.({LitElement:xt}),(0,bt.litElementPolyfillSupport)?.({LitElement:xt}),(bt.litElementVersions??=[]).push(`4.2.2`);var St;function Ct(e){St=e}function wt(){if(St===void 0)throw Error("a casca não tem frases: falta o `ligarFrases`");return St()}var Tt=()=>{};function Et(e){Tt=e}function Dt(){Tt()}function Ot(e){return x`
    <div class="aviso">
      <kk-icon
        class="aviso__icone"
        style="color: color-mix(in oklab, ${e.cor} 70%, var(--kk-color-neutral-1000))"
        name=${e.icone}
      ></kk-icon>
      <h2>${wt().emBreve.titulo}</h2>
      <p>${wt().emBreve.texto(e.rotulo)}</p>
      ${wt().emBreve.ajuda===void 0?S:x`<p class="discreto">${wt().emBreve.ajuda}</p>`}
      <kk-button variant="primary" @click=${()=>ce(`home`)}>
        ${wt().emBreve.voltar}
      </kk-button>
    </div>
  `}function kt(){return x`
    <div class="aviso">
      <kk-icon class="aviso__icone" name="map-question"></kk-icon>
      <h2>${wt().erro.naoEncontrado}</h2>
      <p>${wt().erro.naoEncontradoTexto}</p>
      <kk-button variant="primary" @click=${()=>ce(`home`)}>
        ${wt().emBreve.voltar}
      </kk-button>
    </div>
  `}function At(){return x`
    <div class="carregando">
      <kk-spinner></kk-spinner>
      <p>${wt().app.carregando}</p>
    </div>
  `}function jt(e){return x`
    <div class="aviso">
      <kk-icon class="aviso__icone" name="cloud-off"></kk-icon>
      <h2>${wt().erro.telaNaoVeio}</h2>
      <p>${wt().erro.telaNaoVeioTexto}</p>
      <pre class="detalhe">${e}</pre>
      <kk-button variant="primary" @click=${()=>location.reload()}>
        ${wt().erro.telaNaoVeioRecarregar}
      </kk-button>
    </div>
  `}function Mt(){return x`<div class="carregando"><kk-spinner></kk-spinner></div>`}function Nt(e,t){return x`
    <div class="aviso">
      <kk-icon class="aviso__icone" name="alert-triangle"></kk-icon>
      <h2>${wt().erro.cargaFalhou}</h2>
      <p>${wt().erro.cargaFalhouTexto}</p>
      <pre class="detalhe">${e}</pre>
      <kk-button variant="primary" @click=${t}>
        <kk-icon slot="prefix" name="refresh"></kk-icon>${wt().erro.cargaTentarDeNovo}
      </kk-button>
    </div>
  `}function Pt(e){return e instanceof Error?e.message:String(e)}function Ft({telas:e,modulo:t,pronto:n}){let r=new Map,i=new Set,a=new Map;function o(t){let n=e[t];n===void 0||r.has(t)||i.has(t)||(i.add(t),n().then(e=>{r.set(t,e),Dt()}).catch(e=>{i.delete(t),a.set(t,String(e)),Dt()}))}function s(e,t,n){let i=a.get(e);if(i!==void 0)return{cabecalho:{titulo:t,voltarPara:`home`},conteudo:jt(i)};let s=r.get(e);return s===void 0?(o(e),{cabecalho:{titulo:t,voltarPara:`home`},conteudo:At()}):{cabecalho:{titulo:s.titulo?.(n)??t,capaPropria:s.capaPropria?.(n)??!1,voltarPara:s.voltarPara?.(n)??`home`,aoVoltar:()=>s.aoVoltar?.(n)??!1,acoes:s.acoes?.(n)},conteudo:s.conteudo(n)}}function c(r){let i=t(r.modulo);return i===void 0?{cabecalho:{titulo:wt().erro.naoEncontrado,voltarPara:`home`},conteudo:kt()}:e[i.id]===void 0||!n(i.id)?{cabecalho:{titulo:i.rotulo,voltarPara:`home`},conteudo:Ot(i)}:s(i.id,i.rotulo,r)}return{doModulo:c,avulsa:s}}function It(e,t){let n=!0;le(r=>{e(r),scrollTo({top:0}),n||document.querySelector(`#conteudo`)?.focus({preventScroll:!0}),n=!1,t?.(r)})}async function Lt(e,t,n,r={}){let i=document.createElement(`kk-dialog`);i.setAttribute(`label`,e),r.semCabecalho===!0&&i.setAttribute(`no-header`,``),r.formulario===!0&&i.setAttribute(`has-form`,``),r.classe!==void 0&&(i.className=r.classe);let a=e=>i.answer(e),o=()=>{yt(n(a,i,o),i)};return o(),i.ask(t)}function Rt(e,t){return Lt(t.titulo,!1,n=>x`
      ${t.texto??``}
      <kk-button slot="footer" @click=${()=>n(!1)}>${e.cancelar}</kk-button>
      <kk-button
        slot="footer"
        variant=${t.variante??`primary`}
        @click=${()=>n(!0)}
      >
        ${t.rotuloConfirmar??e.confirmar}
      </kk-button>
    `)}function zt(e,t){return Lt(t.titulo,null,(n,r)=>{let i=()=>{let i=r.querySelector(`kk-input`),a=i?.value.trim()??``;a===``?i!==null&&(i.helpText=t.erroVazio??e.obrigatorio,i.focus()):n(a)};return x`
        ${t.texto===void 0?``:x`<p class="dialogo__texto">${t.texto}</p>`}
        <kk-input
          name="texto"
          placeholder=${t.placeholder??``}
          .value=${t.valor??``}
          @keydown=${e=>{e.key===`Enter`&&(e.preventDefault(),i())}}
        ></kk-input>
        <kk-button slot="footer" @click=${()=>n(null)}>${e.cancelar}</kk-button>
        <kk-button slot="footer" variant="primary" @click=${i}>
          ${t.rotuloConfirmar??e.salvar}
        </kk-button>
      `},{formulario:!0})}var Bt=6;function Vt(e){return e instanceof Error&&e.name===`SenhaErrada`}function Ht(e){let t=e.querySelector(`kk-input[name="senha"]`);Promise.resolve(t?.updateComplete).then(()=>t?.focus())}function Ut({frases:e,cofre:t,passos:n,logo:r,cor:i,chave:a,rotaDaAcessibilidade:o,notificar:s,apagarTudo:c}){function l(){try{localStorage.setItem(a,`1`)}catch{}}function u(t,n){return x`
      <div
        class="bv__passos"
        role="progressbar"
        aria-valuemin="1"
        aria-valuemax=${n}
        aria-valuenow=${t+1}
        aria-valuetext=${e().boasVindas.passo(t+1,n)}
      >
        ${Array.from({length:n},(e,n)=>x`<span class="bv__ponto" ?data-atual=${n===t}></span>`)}
      </div>
    `}function d(t,n){let r=e().boasVindas.passos[t.id]??{titulo:``,texto:``};return x`
      <div class="bv" style="--cor: ${t.cor}">
        <span class="bv__icone"><kk-icon name=${t.icone}></kk-icon></span>
        <h2 class="bv__titulo">${r.titulo}</h2>
        <p class="bv__texto">${r.texto}</p>
        ${t.id===`acessibilidade`&&n!==void 0?x`
              <kk-button
                class="bv__acao"
                variant="primary"
                outline
                @click=${()=>{n(),ce(o)}}
              >
                <kk-icon slot="prefix" name="accessible"></kk-icon>${e().boasVindas.abrirAcessibilidade}
              </kk-button>
            `:S}
      </div>
    `}function f(){let t=0;return Lt(e().boasVindas.passos[n[0]?.id??``]?.titulo??``,void 0,(i,a,o)=>{let s=n[t]??n[0],c=t===n.length-1;return x`
          <img class="bv__logo" src=${r} alt=${e().app.nome} width="72" height="72" />
          ${s===void 0?S:d(s,()=>i(void 0))}
          ${u(t,n.length)}
          ${t===0?S:x`
                <kk-button slot="footer" @click=${()=>{--t,o()}}>
                  <kk-icon slot="prefix" name="arrow-left"></kk-icon>${e().boasVindas.voltar}
                </kk-button>
              `}
          <kk-button
            slot="footer"
            variant="primary"
            @click=${()=>{c?i(void 0):(t+=1,o())}}
          >
            ${c?e().acoes.fechar:e().boasVindas.proximo}
            <kk-icon slot="suffix" name=${c?`check`:`arrow-right`}></kk-icon>
          </kk-button>
        `},{semCabecalho:!0,classe:`bv__dialogo`})}function p(a){return new Promise(o=>{let s=0,c=``,f=``,p=!1,m=``,ee=!1,te=n.length+1,h=async()=>{if(!ee){if(m=c.length<Bt?e().senha.curta(Bt):c===f?p?``:e().senha.precisaCiente:e().senha.naoConfere,m!==``){_();return}ee=!0,_();try{let e=await t.criarSenha(c);l(),o(e)}catch(t){console.error(`Boas-vindas: a senha não foi criada.`,t),m=e().senha.naoCriada,ee=!1,_()}}},g=()=>x`
        <form
          class="bv bv--senha"
          style="--cor: ${i}"
          @submit=${e=>{e.preventDefault(),h()}}
        >
          <span class="bv__icone"><kk-icon name="lock"></kk-icon></span>
          <h2 class="bv__titulo">${e().senha.criarTitulo}</h2>
          <p class="bv__texto">${e().senha.criarTexto}</p>

          <kk-input
            id="senha-nova"
            name="senha"
            type="password"
            password-toggle
            autocomplete="new-password"
            label=${e().senha.senha}
            help-text=${e().senha.regra(Bt)}
            .value=${c}
            @kk-input=${e=>{c=e.target.value}}
          ></kk-input>
          <kk-password-strength for="senha-nova" min-length=${Bt}></kk-password-strength>
          <kk-input
            name="confirmar"
            type="password"
            password-toggle
            autocomplete="new-password"
            label=${e().senha.confirmar}
            .value=${f}
            @kk-input=${e=>{f=e.target.value}}
          ></kk-input>

          <kk-checkbox
            name="ciente"
            ?checked=${p}
            @kk-change=${e=>{p=e.target.checked}}
          >
            ${e().senha.ciente}
          </kk-checkbox>

          ${m===``?S:x`<p class="erro" role="alert">${m}</p>`}

          <kk-button name="criar" variant="primary" ?loading=${ee} @click=${()=>{h()}}>
            <kk-icon slot="prefix" name="lock"></kk-icon>${e().senha.criar}
          </kk-button>
        </form>
      `,_=()=>{let t=s>=n.length,i=n[s];yt(x`
            <main class="primeira" id="conteudo" tabindex="-1">
              <img class="bv__logo" src=${r} alt=${e().app.nome} width="72" height="72" />
              ${t||i===void 0?g():d(i)}
              ${u(s,te)}
              ${t?S:x`
                    <div class="primeira__acoes">
                      ${s===0?S:x`
                            <kk-button
                              name="voltar"
                              @click=${()=>{--s,_()}}
                            >
                              <kk-icon slot="prefix" name="arrow-left"></kk-icon>${e().boasVindas.voltar}
                            </kk-button>
                          `}
                      <kk-button
                        name="proximo"
                        variant="primary"
                        @click=${()=>{s+=1,_(),s>=n.length&&Ht(a)}}
                      >
                        ${e().boasVindas.proximo}<kk-icon slot="suffix" name="arrow-right"></kk-icon>
                      </kk-button>
                    </div>
                  `}
            </main>
          `,a)};a.removeAttribute(`aria-busy`),_()})}function m(n){return new Promise(i=>{let a=``,o=``,s=!1,l=async()=>{if(!s){if(a===``){o=e().senha.vazia,d();return}s=!0,o=``,d();try{i(await t.abrirComSenha(a))}catch(t){Vt(t)||console.error(`Bloqueio: a chave não abriu.`,t),o=Vt(t)?e().senha.errada:e().senha.naoAbriu,s=!1,a=``,d(),Ht(n)}}},u=async()=>{await Rt(e().acoes,{titulo:e().senha.esqueciTitulo,texto:e().senha.esqueciTexto,rotuloConfirmar:e().senha.esqueciApagar,variante:`danger`})&&await c()},d=()=>{yt(x`
            <main class="bloqueio" id="conteudo" tabindex="-1">
              <img class="bv__logo" src=${r} alt="" width="72" height="72" />
              <h1 class="bloqueio__nome">${e().app.nome}</h1>
              <form
                class="bloqueio__form"
                @submit=${e=>{e.preventDefault(),l()}}
              >
                <kk-input
                  name="senha"
                  type="password"
                  password-toggle
                  autocomplete="current-password"
                  label=${e().senha.senha}
                  .value=${a}
                  @kk-input=${e=>{a=e.target.value}}
                  @keydown=${e=>{e.key===`Enter`&&(e.preventDefault(),l())}}
                ></kk-input>
                ${o===``?S:x`<p class="erro" role="alert">${o}</p>`}
                <kk-button
                  name="entrar"
                  variant="primary"
                  ?loading=${s}
                  @click=${()=>{l()}}
                >
                  <kk-icon slot="prefix" name="lock-open"></kk-icon>${e().senha.entrar}
                </kk-button>
              </form>
              <kk-button class="bloqueio__esqueci" variant="text" size="small" @click=${()=>{u()}}>
                ${e().senha.esqueci}
              </kk-button>
            </main>
          `,n)};n.removeAttribute(`aria-busy`),d(),Ht(n)})}function ee(){let n=``,r=!1;return Lt(e().senha.trocar,void 0,(i,a,o)=>{let c=e(),l=e=>a.querySelector(`kk-input[name="${e}"]`)?.value??``,u=async()=>{if(r)return;let e=l(`nova`);if(n=e.length<Bt?c.senha.curta(Bt):e===l(`confirmar`)?``:c.senha.naoConfere,n!==``)o();else{r=!0,o();try{await t.trocarSenha(l(`atual`),e),s(c.senha.trocada),i(void 0)}catch(e){Vt(e)||console.error(`Sobre: a senha não foi trocada.`,e),n=Vt(e)?c.senha.errada:c.senha.naoTrocada,r=!1,o()}}};return x`
          <div class="formulario">
            <kk-input
              name="atual"
              type="password"
              password-toggle
              autocomplete="current-password"
              label=${c.senha.atual}
            ></kk-input>
            <kk-input
              id="senha-trocada"
              name="nova"
              type="password"
              password-toggle
              autocomplete="new-password"
              label=${c.senha.nova}
              help-text=${c.senha.regra(Bt)}
            ></kk-input>
            <kk-password-strength for="senha-trocada" min-length=${Bt}></kk-password-strength>
            <kk-input
              name="confirmar"
              type="password"
              password-toggle
              autocomplete="new-password"
              label=${c.senha.confirmar}
            ></kk-input>
            ${n===``?S:x`<p class="erro" role="alert">${n}</p>`}
          </div>
          <kk-button slot="footer" @click=${()=>i(void 0)}>${c.acoes.cancelar}</kk-button>
          <kk-button slot="footer" variant="primary" ?loading=${r} @click=${()=>{u()}}>
            <kk-icon slot="prefix" name="lock"></kk-icon>${c.senha.trocar}
          </kk-button>
        `},{formulario:!0})}return{primeiraAbertura:p,desbloquear:m,reverBoasVindas:f,trocarASenha:ee}}function Wt(){let e=null;document.addEventListener(`visibilitychange`,()=>{document.visibilityState===`hidden`?e=Date.now():(e!==null&&Date.now()-e>=3e5&&location.reload(),e=null)})}var Gt=null,Kt=new Set;function qt(){for(let e of[...Kt])e()}function Jt(e){e.preventDefault(),Gt=e,qt()}typeof window<`u`&&(window.addEventListener(`beforeinstallprompt`,Jt),window.addEventListener(`appinstalled`,()=>{Gt=null,qt()}));function Yt(){return typeof navigator>`u`||!(/iPad|iPhone|iPod/.test(navigator.userAgent)||/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1)?!1:!(navigator.standalone===!0||matchMedia(`(display-mode: standalone)`).matches)}function Xt(){return Gt!==null}async function Zt(){let e=Gt;if(e===null)return!1;Gt=null,qt();let{outcome:t}=await e.prompt();return t===`accepted`}function Qt(e){return Kt.add(e),()=>Kt.delete(e)}var $t=globalThis,en=$t.ShadowRoot&&($t.ShadyCSS===void 0||$t.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype,tn=Symbol(),nn=new WeakMap,rn=class{constructor(e,t,n){if(this._$cssResult$=!0,n!==tn)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(en&&e===void 0){let n=t!==void 0&&t.length===1;n&&(e=nn.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&nn.set(t,e))}return e}toString(){return this.cssText}},an=e=>new rn(typeof e==`string`?e:e+``,void 0,tn),on=(e,t)=>{if(en)e.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let n of t){let t=document.createElement(`style`),r=$t.litNonce;r!==void 0&&t.setAttribute(`nonce`,r),t.textContent=n.cssText,e.appendChild(t)}},sn=en?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t=``;for(let n of e.cssRules)t+=n.cssText;return an(t)})(e):e,{is:cn,defineProperty:ln,getOwnPropertyDescriptor:un,getOwnPropertyNames:dn,getOwnPropertySymbols:fn,getPrototypeOf:pn}=Object,mn=globalThis,hn=mn.trustedTypes,gn=hn?hn.emptyScript:``,_n=mn.reactiveElementPolyfillSupport,vn=(e,t)=>e,yn={toAttribute(e,t){switch(t){case Boolean:e=e?gn:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},bn=(e,t)=>!cn(e,t),xn={attribute:!0,type:String,converter:yn,reflect:!1,useDefault:!1,hasChanged:bn};Symbol.metadata??=Symbol(`metadata`),mn.litPropertyMetadata??=new WeakMap;var Sn=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=xn){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&ln(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:i}=un(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){let a=r?.call(this);i?.call(this,t),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??xn}static _$Ei(){if(this.hasOwnProperty(vn(`elementProperties`)))return;let e=pn(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(vn(`finalized`)))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(vn(`properties`))){let e=this.properties,t=[...dn(e),...fn(e)];for(let n of t)this.createProperty(n,e[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let e of n)t.unshift(sn(e))}else e!==void 0&&t.push(sn(e));return t}static _$Eu(e,t){let n=t.attribute;return!1===n?void 0:typeof n==`string`?n:typeof e==`string`?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return on(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&!0===n.reflect){let i=(n.converter?.toAttribute===void 0?yn:n.converter).toAttribute(t,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let e=n.getPropertyOptions(r),i=typeof e.converter==`function`?{fromAttribute:e.converter}:e.converter?.fromAttribute===void 0?yn:e.converter;this._$Em=r;let a=i.fromAttribute(t,e.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,n,r=!1,i){if(e!==void 0){let a=this.constructor;if(!1===r&&(i=this[e]),n??=a.getPropertyOptions(e),!((n.hasChanged??bn)(i,t)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,n))))return;this.C(e,t,n)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:i},a){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),!0!==i||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),!0===r&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,n]of e){let{wrapped:e}=n,r=this[t];!0!==e||this._$AL.has(t)||r===void 0||this.C(t,void 0,n,r)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};Sn.elementStyles=[],Sn.shadowRootOptions={mode:`open`},Sn[vn(`elementProperties`)]=new Map,Sn[vn(`finalized`)]=new Map,_n?.({ReactiveElement:Sn}),(mn.reactiveElementVersions??=[]).push(`2.1.2`);var Cn=globalThis,wn=e=>e,Tn=Cn.trustedTypes,En=Tn?Tn.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,Dn=`$lit$`,On=`lit$${Math.random().toFixed(9).slice(2)}$`,kn=`?`+On,An=`<${kn}>`,jn=document,Mn=()=>jn.createComment(``),Nn=e=>e===null||typeof e!=`object`&&typeof e!=`function`,Pn=Array.isArray,Fn=e=>Pn(e)||typeof e?.[Symbol.iterator]==`function`,In=`[ 	
\f\r]`,Ln=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Rn=/-->/g,zn=/>/g,Bn=RegExp(`>|${In}(?:([^\\s"'>=/]+)(${In}*=${In}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,`g`),Vn=/'/g,Hn=/"/g,Un=/^(?:script|style|textarea|title)$/i,Wn=(e=>(t,...n)=>({_$litType$:e,strings:t,values:n}))(1),Gn=Symbol.for(`lit-noChange`),Kn=Symbol.for(`lit-nothing`),qn=new WeakMap,Jn=jn.createTreeWalker(jn,129);function Yn(e,t){if(!Pn(e)||!e.hasOwnProperty(`raw`))throw Error(`invalid template strings array`);return En===void 0?t:En.createHTML(t)}var Xn=(e,t)=>{let n=e.length-1,r=[],i,a=t===2?`<svg>`:t===3?`<math>`:``,o=Ln;for(let t=0;t<n;t++){let n=e[t],s,c,l=-1,u=0;for(;u<n.length&&(o.lastIndex=u,c=o.exec(n),c!==null);)u=o.lastIndex,o===Ln?c[1]===`!--`?o=Rn:c[1]===void 0?c[2]===void 0?c[3]!==void 0&&(o=Bn):(Un.test(c[2])&&(i=RegExp(`</`+c[2],`g`)),o=Bn):o=zn:o===Bn?c[0]===`>`?(o=i??Ln,l=-1):c[1]===void 0?l=-2:(l=o.lastIndex-c[2].length,s=c[1],o=c[3]===void 0?Bn:c[3]===`"`?Hn:Vn):o===Hn||o===Vn?o=Bn:o===Rn||o===zn?o=Ln:(o=Bn,i=void 0);let d=o===Bn&&e[t+1].startsWith(`/>`)?` `:``;a+=o===Ln?n+An:l>=0?(r.push(s),n.slice(0,l)+Dn+n.slice(l)+On+d):n+On+(l===-2?t:d)}return[Yn(e,a+(e[n]||`<?>`)+(t===2?`</svg>`:t===3?`</math>`:``)),r]},Zn=class e{constructor({strings:t,_$litType$:n},r){let i;this.parts=[];let a=0,o=0,s=t.length-1,c=this.parts,[l,u]=Xn(t,n);if(this.el=e.createElement(l,r),Jn.currentNode=this.el.content,n===2||n===3){let e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;(i=Jn.nextNode())!==null&&c.length<s;){if(i.nodeType===1){if(i.hasAttributes())for(let e of i.getAttributeNames())if(e.endsWith(Dn)){let t=u[o++],n=i.getAttribute(e).split(On),r=/([.?@])?(.*)/.exec(t);c.push({type:1,index:a,name:r[2],strings:n,ctor:r[1]===`.`?nr:r[1]===`?`?rr:r[1]===`@`?ir:tr}),i.removeAttribute(e)}else e.startsWith(On)&&(c.push({type:6,index:a}),i.removeAttribute(e));if(Un.test(i.tagName)){let e=i.textContent.split(On),t=e.length-1;if(t>0){i.textContent=Tn?Tn.emptyScript:``;for(let n=0;n<t;n++)i.append(e[n],Mn()),Jn.nextNode(),c.push({type:2,index:++a});i.append(e[t],Mn())}}}else if(i.nodeType===8){if(i.data===kn)c.push({type:2,index:a});else{let e=-1;for(;(e=i.data.indexOf(On,e+1))!==-1;)c.push({type:7,index:a}),e+=On.length-1}}a++}}static createElement(e,t){let n=jn.createElement(`template`);return n.innerHTML=e,n}};function Qn(e,t,n=e,r){if(t===Gn)return t;let i=r===void 0?n._$Cl:n._$Co?.[r],a=Nn(t)?void 0:t._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(e),i._$AT(e,n,r)),r===void 0?n._$Cl=i:(n._$Co??=[])[r]=i),i!==void 0&&(t=Qn(e,i._$AS(e,t.values),i,r)),t}var $n=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??jn).importNode(t,!0);Jn.currentNode=r;let i=Jn.nextNode(),a=0,o=0,s=n[0];for(;s!==void 0;){if(a===s.index){let t;s.type===2?t=new er(i,i.nextSibling,this,e):s.type===1?t=new s.ctor(i,s.name,s.strings,this,e):s.type===6&&(t=new ar(i,this,e)),this._$AV.push(t),s=n[++o]}a!==s?.index&&(i=Jn.nextNode(),a++)}return Jn.currentNode=jn,r}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings===void 0?n._$AI(e[t]):(n._$AI(e,n,t),t+=n.strings.length-2)),t++}},er=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=Kn,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=Qn(this,e,t),Nn(e)?e===Kn||e==null||e===``?(this._$AH!==Kn&&this._$AR(),this._$AH=Kn):e!==this._$AH&&e!==Gn&&this._(e):e._$litType$===void 0?e.nodeType===void 0?Fn(e)?this.k(e):this._(e):this.T(e):this.$(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==Kn&&Nn(this._$AH)?this._$AA.nextSibling.data=e:this.T(jn.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,r=typeof n==`number`?this._$AC(e):(n.el===void 0&&(n.el=Zn.createElement(Yn(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(t);else{let e=new $n(r,this),n=e.u(this.options);e.p(t),this.T(n),this._$AH=e}}_$AC(e){let t=qn.get(e.strings);return t===void 0&&qn.set(e.strings,t=new Zn(e)),t}k(t){Pn(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,i=0;for(let a of t)i===n.length?n.push(r=new e(this.O(Mn()),this.O(Mn()),this,this.options)):r=n[i],r._$AI(a),i++;i<n.length&&(this._$AR(r&&r._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let t=wn(e).nextSibling;wn(e).remove(),e=t}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},tr=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,i){this.type=1,this._$AH=Kn,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,n.length>2||n[0]!==``||n[1]!==``?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=Kn}_$AI(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=Qn(this,e,t,0),a=!Nn(e)||e!==this._$AH&&e!==Gn,a&&(this._$AH=e);else{let r=e,o,s;for(e=i[0],o=0;o<i.length-1;o++)s=Qn(this,r[n+o],t,o),s===Gn&&(s=this._$AH[o]),a||=!Nn(s)||s!==this._$AH[o],s===Kn?e=Kn:e!==Kn&&(e+=(s??``)+i[o+1]),this._$AH[o]=s}a&&!r&&this.j(e)}j(e){e===Kn?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??``)}},nr=class extends tr{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===Kn?void 0:e}},rr=class extends tr{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==Kn)}},ir=class extends tr{constructor(e,t,n,r,i){super(e,t,n,r,i),this.type=5}_$AI(e,t=this){if((e=Qn(this,e,t,0)??Kn)===Gn)return;let n=this._$AH,r=e===Kn&&n!==Kn||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==Kn&&(n===Kn||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH==`function`?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},ar=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){Qn(this,e)}};(0,Cn.litHtmlPolyfillSupport)?.(Zn,er),(Cn.litHtmlVersions??=[]).push(`3.3.3`);var or=(e,t,n)=>{let r=n?.renderBefore??t,i=r._$litPart$;if(i===void 0){let e=n?.renderBefore??null;r._$litPart$=i=new er(t.insertBefore(Mn(),e),e,void 0,n??{})}return i._$AI(e),i},sr=globalThis,cr=class extends Sn{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=or(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Gn}};cr._$litElement$=!0,cr.finalized=!0,sr.litElementHydrateSupport?.({LitElement:cr}),(0,sr.litElementPolyfillSupport)?.({LitElement:cr}),(sr.litElementVersions??=[]).push(`4.2.2`);var lr=[`pt-BR`,`en`,`es-ES`];function ur(e){let[t=``,...n]=e.trim().replaceAll(`_`,`-`).split(`-`),r=``,i=``;for(let e of n){if(e.length===1)break;r===``&&i===``&&/^[a-z]{4}$/i.test(e)?r=e[0]?.toUpperCase()+e.slice(1).toLowerCase():i===``&&/^([a-z]{2}|\d{3})$/i.test(e)&&(i=e.toUpperCase())}return{lingua:t.toLowerCase(),escrita:r,regiao:i}}function dr(e){let t=e.trim().replaceAll(`_`,`-`).toLowerCase(),n=lr.find(e=>e.toLowerCase()===t);if(n!==void 0)return n;let{lingua:r}=ur(e);return lr.find(e=>e.split(`-`)[0]===r)??`en`}var fr=new Set([`ar`,`arc`,`ckb`,`dv`,`fa`,`he`,`iw`,`ji`,`ks`,`ku`,`mzn`,`nqo`,`ps`,`sd`,`syr`,`ug`,`ur`,`yi`]),pr=new Set([`Adlm`,`Arab`,`Hebr`,`Mand`,`Nkoo`,`Rohg`,`Samr`,`Syrc`,`Thaa`]);function mr(e){let{lingua:t,escrita:n}=ur(e);return n===``?fr.has(t)?`rtl`:`ltr`:pr.has(n)?`rtl`:`ltr`}new Set(`AG AS BD BR BS BT BW BZ CA CO DM DO ET GT GU HK HN ID IL IN JM JP KE KH KR LA MH MM MO MT MX MZ NI NP PA PE PH PK PR PT PY SA SG SV TH TT TW UM US VE VI WS YE ZA ZW`.split(` `)),new Set(`AE AF BH DJ DZ EG IQ IR JO KW LY OM QA SD SY`.split(` `)),{...Object.fromEntries(`BH DZ EG IL IQ JO KW LY OM QA SA SD SY YE`.split(` `).map(e=>[e,[5,6]]))};function hr(e,t){let n=t===void 0?String(Math.abs(e)):Math.abs(e).toFixed(t),[r=`0`,i=``]=n.split(`.`);return{n:Number(n),i:Number(r),v:i.length,f:Number(i||`0`)}}var gr=({i:e,v:t})=>t===0&&e!==0&&e%1e6==0,_r={pt:e=>e.i===0||e.i===1?`one`:gr(e)?`many`:`other`,en:({i:e,v:t})=>e===1&&t===0?`one`:`other`,es:e=>e.n===1?`one`:gr(e)?`many`:`other`};function vr(e,t,n){let r=_r[ur(e).lingua]??_r[ur(dr(e)).lingua];return r===void 0?`other`:r(hr(t,n))}var yr=`pt-BR`;function br(e){yr=e}function C(e,t){return e===0?t.zero??t.other:t[vr(yr,e)]??t.other}var xr={app:{carregando:`Carregando...`,acaoFalhou:`Não foi possível concluir. Tente de novo.`},modulos:{anotacoes:`Anotações`,calendario:`Calendário`,tutorial:`Tutorial`,sobre:`Sobre`},acoes:{voltar:`Voltar`,pularParaConteudo:`Pular para o conteúdo`,fechar:`Fechar`,cancelar:`Cancelar`,confirmar:`Confirmar`,salvar:`Salvar`,criar:`Criar`,renomear:`Renomear`,excluir:`Excluir`,editar:`Editar`,obrigatorio:`Preencha este campo.`},boasVindas:{voltar:`Voltar`,proximo:`Próximo`,passo:(e,t)=>`Passo ${e} de ${t}`},instalacao:{instalar:`Instalar na tela inicial`,instalarIos:`Como instalar no iPhone`},painel:{semEventos:`Nada marcado para hoje.`},anotacoes:{nova:`Nova anotação`,todas:`Todas`,arquivadas:`Arquivadas`,semAnotacoes:`Nenhuma anotação por aqui. Toque em + para criar a primeira.`,semArquivadas:`Nada arquivado.`,semTitulo:`(sem título)`,semPasta:`Sem pasta`,salvando:`Salvando...`,fixar:`Fixar`,desafixar:`Desafixar`,arquivar:`Arquivar`,excluir:`Excluir anotação`,excluida:`Anotação excluída.`},pasta:{nova:`Nova pasta`,novaTexto:`Como quer chamar a pasta?`,placeholder:`Nome da pasta`,renomear:`Renomear pasta`,excluir:`Excluir pasta`,excluirTexto:`As anotações dela voltam para “Sem pasta”.`,erroVazio:`Dê um nome à pasta.`},leitura:{apresentar:`Apresentar (rolagem automática)`,ler:`Ler em voz alta`,pausarLeitura:`Pausar leitura`,retomarLeitura:`Retomar leitura`,pausar:`Pausar`,continuar:`Continuar`,maisDevagar:`Mais devagar`,maisRapido:`Mais rápido`,velocidade:e=>`Vel. ${e}`},calendario:{vista:`Visualização`,vistas:{dia:`Dia`,semana:`Semana`,mes:`Mês`,ano:`Ano`,agenda:`Agenda`},meses:[`Janeiro`,`Fevereiro`,`Março`,`Abril`,`Maio`,`Junho`,`Julho`,`Agosto`,`Setembro`,`Outubro`,`Novembro`,`Dezembro`],semana:[`Seg`,`Ter`,`Qua`,`Qui`,`Sex`,`Sáb`,`Dom`],diasDaSemana:[`Segunda`,`Terça`,`Quarta`,`Quinta`,`Sexta`,`Sábado`,`Domingo`],semanaInicial:[`S`,`T`,`Q`,`Q`,`S`,`S`,`D`],mes:`Mês`,ano:`Ano`,anterior:`Período anterior`,proximo:`Próximo período`,hoje:`Hoje`,novoEvento:`Novo evento`,editarEvento:`Editar evento`,novoAs:(e,t)=>`Novo evento em ${e}, ${t}`,novoEm:e=>`Novo evento em ${e}`,dicaDoArraste:`Arraste para mudar o horário ou o dia, e puxe a borda de baixo para mudar a duração. No teclado: Alt+↑/↓ move, Alt+Shift+↑/↓ muda a duração.`,titulo:`Título`,tipo:`Tipo`,diaInteiro:`Dia inteiro`,dataInicio:`Data de início`,horaInicio:`Hora de início`,dataFim:`Data de fim`,horaFim:`Hora de fim`,descricao:`Descrição`,descricaoPlaceholder:`Detalhes (opcional)...`,eventoSalvo:`Evento salvo.`,excluirEvento:`Excluir evento`,eventoExcluido:`Evento excluído.`,eventos:e=>C(e,{one:`${e} evento`,other:`${e} eventos`}),semEventos:`Nenhum evento nesta semana.`,tipos:`Tipos de evento`,novoTipo:`Novo tipo`,tipoNome:`Nome`,cor:`Cor`,icone:`Ícone`,tipoSemNome:`Sem nome`,excluirTipo:`Excluir tipo`,tipoEmUsoTitulo:`Tipo em uso`,tipoEmUsoTexto:`Este tipo tem eventos e não pode ser excluído.`,dataInvalida:`A data de início não é uma data válida.`,eventoNaoSalvo:`O evento não pôde ser salvo. Confira os campos e tente de novo.`,eventoNaoExcluido:`O evento não pôde ser excluído.`,eventoNaoMovido:`O novo horário não pôde ser gravado, e o evento voltou para onde estava.`,tipoNaoSalvo:`O tipo não pôde ser salvo.`,tipoNaoExcluido:`O tipo não pôde ser excluído. Ele pode ter ganhado eventos agora há pouco.`},perfil:{abaSobre:`Sobre você`,abaAcessibilidade:`Acessibilidade`,idiomaSecao:`Idioma`,idioma:`Idioma do aplicativo`,congregacao:`Congregação`,telefone:`Telefone`,email:`E-mail`},acessibilidade:{normas:`O app segue as Diretrizes de Acessibilidade para Conteúdo Web (WCAG 2.2, nível AA), o padrão internacional do W3C, e a Lei Brasileira de Inclusão da Pessoa com Deficiência (Lei nº 13.146/2015), que garante o acesso à informação e à comunicação também nos meios digitais.`,visao:`Visão`,movimentoSecao:`Movimento e atenção`,toqueSecao:`Toque e teclado`,avisosSecao:`Audição`,sistemaSecao:`O que o seu aparelho já oferece`,texto:`Tamanho do texto`,textoAjuda:`Para baixa visão ou vista cansada. Aumenta o texto e tudo em volta dele, sem precisar de zoom e sem rolar para os lados.`,grau:e=>e===100?`Padrão`:`${e}%`,tema:`Tema escuro`,temaAjuda:`Para sensibilidade à luz, enxaqueca ou uso à noite. A lua da barra de cima faz o mesmo.`,contraste:`Contraste reforçado`,contrasteAjuda:`Para baixa visão e daltonismo. O texto secundário fica tão escuro quanto o principal, e as bordas de campos e cartões ficam marcadas.`,sublinhar:`Sublinhar os links`,sublinharAjuda:`Para quem não distingue bem as cores. O link deixa de depender da cor para ser achado.`,espacamento:`Espaçar letras e palavras`,espacamentoAjuda:`Para dislexia e baixa visão. Afasta letras e palavras na medida que a WCAG recomenda.`,movimento:`Reduzir movimento`,movimentoSistema:`O seu aparelho já pede menos movimento, e o app obedece.`,foco:`Destacar onde está o foco`,focoAjuda:`Para quem usa teclado, controle ou acionador. O contorno do item selecionado fica mais grosso e mais fácil de achar.`,alvos:`Botões maiores`,alvosAjuda:`Para tremor, pouca precisão no toque ou dedos grandes. Botões e campos passam a ter 48 pixels de altura.`,vibrar:`Vibrar nos avisos de erro`,vibrarAjuda:`Para pessoas surdas ou com pouca audição, e para quem deixa o celular no silencioso. O aviso na tela chega junto com uma vibração.`,semVibracao:`Este aparelho não deixa o navegador vibrar (é o caso do iPhone). Os avisos continuam aparecendo na tela, com ícone e cor.`,leitorTitulo:`Leitor de tela`,fonteTitulo:`A letra do app`,zoomTitulo:`Zoom, tema e movimento do sistema`,zoomTexto:`O zoom com dois dedos funciona em toda tela, e o app segue o modo escuro e o “reduzir movimento” que você já tiver ligado no aparelho.`,restaurar:`Voltar tudo ao padrão`,restaurado:`As preferências de acessibilidade voltaram ao padrão.`},sobre:{seloOffline:`100% offline`,seloPrivado:`Privado`,seloSemRastreio:`Sem rastreadores`,seloAcessivel:`Acessível`,acessibilidadeTitulo:`Feito para todos`,email:`luizcmarin@gmail.com`},backup:{titulo:`Backup e restauração`,resumo:`O que vai no arquivo`,registros:`Registros`,tamanho:`Tamanho`,chaves:`Preferências`,baixar:`Baixar backup`,gerando:`Gerando...`,baixado:e=>`Backup gerado: ${e}. Guarde o arquivo em lugar seguro.`,falhou:`Não foi possível gerar o backup. Tente de novo.`,restaurarTitulo:`Restaurar`,escolher:`Escolher arquivo`,escolhido:`Arquivo lido`,quando:`Gerado em`,lendo:`Lendo...`,confirmarTitulo:`Restaurar este backup?`,confirmarTexto:(e,t)=>`${C(e,{one:`1 registro`,other:`${e} registros`})}, gerados em ${t}, vão substituir o que está neste aparelho. Não há como desfazer.`,restaurado:e=>`${C(e,{one:`1 registro restaurado`,other:`${e} registros restaurados`})}. Recarregando...`,restauracaoFalhou:`A restauração falhou. Nada foi alterado.`,desconhecidos:e=>`O arquivo traz dados que esta versão não conhece e vai ignorar: ${e}.`,maisNovo:`Este backup veio de uma versão mais nova do app. Atualize o app neste aparelho e tente de novo.`},emBreve:{titulo:`Em breve`,voltar:`Voltar ao início`},erro:{telaNaoVeioRecarregar:`Recarregar`,cargaTentarDeNovo:`Tentar de novo`},armazenamento:{memoriaOrigemInsegura:`Este endereço não é uma origem confiável: os dados ficam num armazenamento de reserva. Abra o app por HTTPS para usar o armazenamento definitivo.`,memoriaIndisponivel:`O navegador não liberou o armazenamento definitivo neste aparelho: os dados ficam num armazenamento de reserva e podem se perder. Verifique o espaço livre e as permissões de dados do site.`,apagarTudo:`Apagar todos os dados deste aparelho`,apagarTudoTitulo:`Apagar tudo deste aparelho?`,apagarTudoConfirmar:`Apagar tudo`,apagarTudoFalhou:`Não foi possível apagar tudo. Tente de novo.`},atualizacao:{acao:`Recarregar`},convite:{tile:`Compartilhar`,tileResumo:`Convide alguém`,dica:`Aponte a câmera para o código, ou use um dos botões abaixo.`,whatsapp:`WhatsApp`,compartilhar:`Compartilhar`,copiar:`Copiar`,copiado:`Convite copiado. É só colar onde quiser.`,naoCopiou:`Não foi possível copiar o convite.`},guia:{lido:`Lido`,lidos:(e,t)=>`Lidos: ${e} de ${t}`,leitura:e=>`${e} min de leitura`,tudoLido:`Você leu o Tutorial inteiro!`,abrir:e=>`Abrir ${e}`,todos:`Todos os tópicos`,proximo:`Próximo tópico`},rodape:{direitos:e=>`© ${e} Luiz Marin`,termos:`Termos de uso`,privacidade:`Privacidade`,contato:`Contato`},novidades:{titulo:`O que há de novo`,abrir:`Abrir`,entendi:`Entendi`}},Sr=864e5;function Cr(e=new Date){let t=e instanceof Date?e:new Date(e),n=String(t.getMonth()+1).padStart(2,`0`),r=String(t.getDate()).padStart(2,`0`);return`${t.getFullYear()}-${n}-${r}`}function wr(e=new Date){let t=e instanceof Date?e:new Date(e),n=String(t.getHours()).padStart(2,`0`),r=String(t.getMinutes()).padStart(2,`0`);return`${Cr(t)}T${n}:${r}`}function Tr(e=new Date){return Cr(e).slice(0,7)}function Er(e){if(e===void 0||e===``)return``;let[t,n,r]=e.split(`-`);return t===void 0||n===void 0||r===void 0?e:`${r}/${n}/${t}`}function Dr(e,t){let[n=0,r=1,i=1]=e.split(`-`).map(Number);return Cr(new Date(n,r-1,i+t))}function Or(e,t){return new Date(e,t,0).getDate()}function kr(e,t){let[n=0,r=1]=e.split(`-`).map(Number),i=Math.min(Math.max(1,Math.trunc(t)),Or(n,r));return`${e}-${String(i).padStart(2,`0`)}`}function Ar(e,t){if(e===``||t===``)return 0;let[n=0,r=1,i=1]=e.split(`-`).map(Number),[a=0,o=1,s=1]=t.split(`-`).map(Number),c=new Date(a,o-1,s).getTime()-new Date(n,r-1,i).getTime();return Math.round(c/Sr)}function jr(e){let[t=0,n=1,r=1]=e.split(`-`).map(Number);return new Date(t,n-1,r).getDay()}function Mr(e,t){return Dr(e,-((jr(e)-t+7)%7))}function Nr(e,t){let n=Mr(e,t);return Array.from({length:7},(e,t)=>Dr(n,t))}var Pr=1;function Fr(e,t){let n=Cr(t);if(e===`dia`)return{de:n,ate:n};if(e===`semana`||e===`agenda`){let e=Nr(n,Pr);return{de:e[0]??n,ate:e[6]??n}}if(e===`mes`){let e=Tr(t);return{de:`${e}-01`,ate:kr(e,31)}}let r=t.getFullYear();return{de:`${r}-01-01`,ate:`${r}-12-31`}}var Ir={decimal:`,`,milhar:`.`};function Lr(e,t,n,r){if(!Number.isFinite(e))return String(e);let i=e<0,a=Math.abs(e),o=Math.round(Number(`${a}e${n}`)),s=Number.isFinite(o)?String(o).padStart(n+1,`0`):a.toFixed(n).replace(`.`,``),c=n===0?s:s.slice(0,-n),l=n===0?``:s.slice(-n);for(;l.length>t&&l.endsWith(`0`);)l=l.slice(0,-1);let u=c.length<(r.agrupamentoMinimo??4)?c:c.replace(/\B(?=(\d{3})+(?!\d))/g,r.milhar),d=l===``?u:`${u}${r.decimal}${l}`;return i&&/[1-9]/.test(d)?`-${d}`:d}function Rr(e,t,n){return Lr(e,t,n,Ir)}var zr=[`B`,`KB`,`MB`,`GB`,`TB`];function Br(e,t=Ir){if(!(e>0))return`0 B`;let n=Math.min(Math.floor(Math.log(e)/Math.log(1024)),zr.length-1),r=n===0?0:1;return`${Lr(e/1024**n,r,r,t)} ${zr[n]}`}var Vr=`\xA0`;function Hr(e,t){return e.startsWith(`-`)?`-${t}${e.slice(1)}`:t+e}function Ur(e,t){return`${e}${Vr}${t}`}var Wr=(e,t)=>`${String(e).padStart(2,`0`)}:${t}`,Gr=(e,t)=>`${e}:${t}`,Kr=e=>e%12||12,qr=(e,t)=>(n,r)=>`${Kr(n)}:${r}${Vr}${n<12?e:t}`,Jr=(e,t,n=``)=>e===void 0?``:`${t}${e}${n}`,Yr={"pt-BR":{pontuacao:{decimal:`,`,milhar:`.`},porcento:e=>`${e}%`,moeda:{simbolo:`R$`,depois:!1,casas:2,escrever:(e,t)=>`${t} ${e}`},data:(e,t,n)=>`${e}/${t}/${n}`,diaMes:(e,t)=>`${e}/${t}`,hora:Wr,entreDataEHora:`, `,hora12:qr(`AM`,`PM`),hora24:Wr,iniciais:`STQQSSD`,porExtenso:(e,t,n)=>`${e} de ${t} de ${n}`,meses:[`janeiro`,`fevereiro`,`março`,`abril`,`maio`,`junho`,`julho`,`agosto`,`setembro`,`outubro`,`novembro`,`dezembro`],mesesCurtos:[`jan.`,`fev.`,`mar.`,`abr.`,`mai.`,`jun.`,`jul.`,`ago.`,`set.`,`out.`,`nov.`,`dez.`],diasDaSemana:[`segunda-feira`,`terça-feira`,`quarta-feira`,`quinta-feira`,`sexta-feira`,`sábado`,`domingo`],longa:(e,t,n,r)=>`${e}, ${t} de ${n}${Jr(r,` de `)}`,comMes:(e,t,n)=>`${e} de ${t} de ${n}`,mesEAno:(e,t)=>`${e} de ${t}`,faixa:(e,t,n,r)=>`${e} – ${t} de ${n} de ${r}`},en:{pontuacao:{decimal:`.`,milhar:`,`},porcento:e=>`${e}%`,moeda:{simbolo:`$`,depois:!1,casas:2,escrever:Hr},data:(e,t,n)=>`${t}/${e}/${n}`,diaMes:(e,t)=>`${t}/${e}`,hora:qr(`AM`,`PM`),entreDataEHora:`, `,hora12:qr(`AM`,`PM`),hora24:Wr,iniciais:`MTWTFSS`,porExtenso:(e,t,n)=>`${t} ${e}, ${n}`,meses:[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`],mesesCurtos:[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`],diasDaSemana:[`Monday`,`Tuesday`,`Wednesday`,`Thursday`,`Friday`,`Saturday`,`Sunday`],longa:(e,t,n,r)=>`${e}, ${n} ${t}${Jr(r,`, `)}`,comMes:(e,t,n)=>`${t} ${e}, ${n}`,mesEAno:(e,t)=>`${e} ${t}`,faixa:(e,t,n,r)=>`${n} ${e} – ${t}, ${r}`},"es-ES":{pontuacao:{decimal:`,`,milhar:`.`,agrupamentoMinimo:5},porcento:e=>`${e}${Vr}%`,moeda:{simbolo:`€`,depois:!0,casas:2,escrever:Ur},data:(e,t,n)=>`${e}/${t}/${n}`,diaMes:(e,t)=>`${e}/${t}`,hora:Gr,entreDataEHora:`, `,hora12:qr(`a.${Vr}m.`,`p.${Vr}m.`),hora24:Gr,iniciais:`LMXJVSD`,porExtenso:(e,t,n)=>`${e} de ${t} de ${n}`,meses:[`enero`,`febrero`,`marzo`,`abril`,`mayo`,`junio`,`julio`,`agosto`,`septiembre`,`octubre`,`noviembre`,`diciembre`],mesesCurtos:[`ene`,`feb`,`mar`,`abr`,`may`,`jun`,`jul`,`ago`,`sept`,`oct`,`nov`,`dic`],diasDaSemana:[`lunes`,`martes`,`miércoles`,`jueves`,`viernes`,`sábado`,`domingo`],longa:(e,t,n,r)=>`${e}, ${t} de ${n}${Jr(r,` de `)}`,comMes:(e,t,n)=>`${e} ${t} ${n}`,mesEAno:(e,t)=>`${e} de ${t}`,mesCurtoEAno:(e,t)=>`${e} ${t}`,faixa:(e,t,n,r)=>`${e}–${t} ${n} ${r}`}};function Xr(e){let[t=0,n=1,r=1]=e.split(`-`).map(Number);return[t,n,r]}function Zr(e){let[t,n,r]=e.split(`-`);return t===void 0||n===void 0||r===void 0?null:[t,n,r.slice(0,2)]}var Qr=e=>e===void 0||e===0||Number.isNaN(e),$r=e=>(jr(e)+6)%7,ei=class{c;constructor(e){this.c=e}decimal(e,t,n){return Lr(e,t,Math.max(t,n),this.c.pontuacao)}numero(e){return this.decimal(e,0,3)}enxuto(e){return Lr(Number(e)||0,0,2,{decimal:this.c.pontuacao.decimal,milhar:``})}porcento(e,t=1,n=0){return this.c.porcento(this.decimal(e,n,t))}comPorcento(e){return this.c.porcento(e)}tamanho(e){return Br(e,this.c.pontuacao)}numeroCom(e,t={}){if(!Number.isFinite(e))return String(e);let n=t.minimoDeCasas??0,r=Math.max(n,t.maximoDeCasas??Math.max(3,n)),i=e;if(t.minimoSignificativo!==void 0||t.maximoSignificativo!==void 0){let a=t.maximoSignificativo??21,o=Math.min(t.minimoSignificativo??1,a);i=Number(e.toPrecision(a));let s=Math.abs(i),c=s===0?1:Math.floor(Math.log10(s))+1;r=Math.max(0,a-c),n=Math.min(r,Math.max(0,o-c))}let{decimal:a,milhar:o,agrupamentoMinimo:s=4}=this.c.pontuacao,c=Lr(i,n,r,{decimal:a,milhar:``}),l=c.startsWith(`-`),[u=`0`,d]=(l?c.slice(1):c).split(a),f=u.padStart(t.minimoDeInteiros??1,`0`),p=t.agrupar===!1||f.length<s?f:f.replace(/\B(?=(\d{3})+(?!\d))/g,o);return`${l?`-`:``}${p}${d===void 0?``:`${a}${d}`}`}moeda(){let{simbolo:e,depois:t,casas:n}=this.c.moeda;return{simbolo:e,depois:t,casas:n}}comSimbolo(e,t){return this.c.moeda.escrever(e,t)}dinheiroDeCentavos(e){let{simbolo:t,casas:n}=this.c.moeda;return this.comSimbolo(this.decimal(Number(e??0)/100,n,n),t)}dinheiroNaMoeda(e,t,n=2){return this.comSimbolo(this.decimal(Number(e??0)/100,n,n),t)}campoDeCentavos(e){if(e===void 0||e===0)return``;let{casas:t}=this.c.moeda;return this.decimal(e/100,t,t)}centavosDoCampo(e){let t=Number(e.replace(/\D/g,``));return this.c.moeda.casas===0?t*100:t}mascaraDeDinheiro(e){return this.campoDeCentavos(this.centavosDoCampo(e))}mes(e){return this.c.meses[e-1]??``}mesCurto(e){return this.c.mesesCurtos[e-1]??``}diaDaSemana(e){return this.c.diasDaSemana[e-1]??``}inicial(e){return[...this.c.iniciais][e-1]??``}diaDaSemanaDe(e){return this.diaDaSemana($r(e)+1)}inicialDe(e){return this.inicial($r(e)+1)}hora(e,t,n=`idioma`){return n===`12`?this.c.hora12(e,t):n===`24`?this.c.hora24(e,t):this.c.hora(e,t)}horaDe(e,{segundos:t=!1,ciclo:n=`idioma`}={}){let r=String(e.getMinutes()).padStart(2,`0`),i=String(e.getSeconds()).padStart(2,`0`);return this.hora(e.getHours(),t?`${r}:${i}`:r,n)}dataDeISO(e){if(e===void 0||e===``)return``;let t=Zr(e);return t===null?e:this.c.data(t[2],t[1],t[0])}data(e){return Qr(e)?``:this.dataDeISO(Cr(e))}diaMes(e){if(e===void 0||e===``)return``;let t=Zr(e);return t===null?e:this.c.diaMes(t[2],t[1])}dataHora(e){if(Qr(e))return``;let t=wr(e);return this.prazo(t.slice(0,16))}prazo(e,t=`idioma`){if(e===void 0||e===``)return``;let[n=``,r=``]=e.split(`T`),i=this.dataDeISO(n);if(r===``)return i;let[a=`0`,o=`00`]=r.split(`:`);return`${i}${this.c.entreDataEHora}${this.hora(Number(a),o.slice(0,2),t)}`}dataLonga(e,{comAno:t=!1}={}){let[n,r,i]=Xr(e),a=this.diaDaSemanaDe(e),o=this.mes(r);return t?this.c.longa(a,i,o,n):this.c.longa(a,i,o)}porExtenso(e){let[t,n,r]=Xr(e);return this.c.porExtenso(r,this.mes(n),t)}comMes(e){let[t,n,r]=Xr(e);return this.c.comMes(r,this.mesCurto(n),t)}dataComMes(e){return Qr(e)?``:this.comMes(Cr(e))}dataNoEstilo(e,t=`short`){return t===`medium`?this.comMes(e):t===`long`?this.porExtenso(e):t===`full`?this.dataLonga(e,{comAno:!0}):this.dataDeISO(e)}comHora(e,t,n=`idioma`){let[r=`0`,...i]=t.split(`:`);return`${e}${this.c.entreDataEHora}${this.hora(Number(r),i.join(`:`),n)}`}mesEAno(e,t){return this.c.mesEAno(this.mes(t),e)}mesCurtoEAno(e,t){return(this.c.mesCurtoEAno??this.c.mesEAno)(this.mesCurto(t),e)}faixa(e,t){let[n,r,i]=Xr(e),[a,o,s]=Xr(t);return n===a&&r===o?this.c.faixa(i,s,this.mesCurto(r),n):`${this.comMes(e)} – ${this.comMes(t)}`}periodo(e,t){if(e===`dia`)return this.dataLonga(Cr(t),{comAno:!0});if(e===`semana`||e===`agenda`){let{de:e,ate:n}=Fr(`semana`,t);return this.faixa(e,n)}let[n,r]=Xr(Cr(t));return e===`mes`?this.mesEAno(n,r):String(n)}},ti=new Map;function ni(e){let t=dr(e),n=ti.get(t);return n===void 0&&(n=new ei(Yr[t]),ti.set(t,n)),n}var ri=ni(`pt-BR`);function ii(e){ri=ni(e)}function ai(e,t=1){return ri.porcento(e,t)}function oi(e){return ri.diaMes(e)}function si(e){return ri.dataHora(e)}var ci=`_|-|‐‑|‒|–|—|―|〜|・|,|、|;|:|!|¡|?|¿|.|…|。|·|'‘’‚|‹|›|"“”„|«|»|(|)|[|]|{|}|〈|〉|《|》|「|」|『|』|【|】|§|¶|@|*|/|\\|&|#|%|‰|†|‡|•|′|″|\`|´|^|¯|¨|¸|°|©|®|+|±|÷|×|<|=|>|¬|||¦|~|¤|¢|$|£|¥|฿|₩|₪|€|₱|₴|₹|₺|₽`,li=(()=>{let e=new Map;return ci.split(`|`).forEach((t,n)=>{for(let r of t===`|`?[`|`]:[...t])e.set(r,n)}),e.set(`|`,ci.split(`|`).indexOf(`|`)),e})(),w={Espaco:0,Pontuacao:1,Simbolo:2,Digito:3,Latina:10,Grega:11,Cirilica:12,Hebraica:13,Arabe:14,Outra:15,Hangul:16,Kana:17,Ideograma:18},ui=2097152,di={es:{ñ:[`n`,1]}},fi={ł:`l`,đ:`d`,ð:`d`,ø:`o`,ı:`i`,ħ:`h`,ŧ:`t`},pi={ß:`ss`,æ:`ae`,œ:`oe`,ĳ:`ij`},mi=`абвгґдђѓеєжзѕиіїйјклљмнњопрстћќуўфхцчџшщъыьэюя`,hi=`ءأؤإئا`,gi=`αβγδεζηθικλμνξοπρστυφχψω`,_i=(()=>{let e={あ:`あかさたなはまやらわがざだばぱぁゃゎ`,い:`いきしちにひみりぎじぢびぴぃゐ`,う:`うくすつぬふむゆるぐずづぶぷぅっゅゔ`,え:`えけせてねへめれげぜでべぺぇゑ`,お:`おこそとのほもよろをごぞどぼぽぉょ`},t=new Map;for(let[n,r]of Object.entries(e))for(let e of r)t.set(e,n);return t})(),vi=`ぁぃぅぇぉっゃゅょゎゕゖ`,yi=`あいうえおつやゆよわかけ`,bi=e=>e!==e.toLowerCase();function xi(e){let t=0;for(;/\p{Nd}/u.test(String.fromCodePoint(e-t-1));)t++;return t%10}var Si=e=>/\p{M}/u.test(e);function Ci(e,{lingua:t,numerico:n}){let r=[],i=[],a=[],o=di[t]??{},s=(e,t)=>e*ui+t,c=(e,t=0,n=0)=>{r.push(e),i.push(t),a.push(n)},l=e=>{i.length>0&&(i[i.length-1]=(i.at(-1)??0)*1024+(e&1023))},u=[...e.normalize(`NFC`)];for(let e=0;e<u.length;e++){let t=u[e]??``,r=t.codePointAt(0)??0,i=t.toLowerCase(),a=+!!bi(t);if(t===`ـ`||/[​-‏⁠﻿]/.test(t))continue;if(/\s/u.test(t)){c(s(w.Espaco,r));continue}if(/\p{Nd}/u.test(t)){if(!n){c(s(w.Digito,65536+xi(r)));continue}let t=``;for(;e<u.length&&/\p{Nd}/u.test(u[e]??``);)t+=String(xi(u[e]?.codePointAt(0)??48)),e++;e--;let i=t.replace(/^0+(?=\d)/,``);c(s(w.Digito,i.length),0,t.length-i.length);for(let e of i)c(s(w.Digito,65536+Number(e)));continue}let d=o[i];if(d!==void 0){c(s(w.Latina,(d[0].charCodeAt(0)-97)*4+d[1]),0,a);continue}if(r>=44032&&r<=55203){c(s(w.Hangul,r));continue}if(/\p{Script=Han}/u.test(t)){c(s(w.Ideograma,65536+r));continue}let f=mi.indexOf(i);if(f>=0){c(s(w.Cirilica,f),0,a);continue}if(r>=1569&&r<=1610){let e=hi.indexOf(t);t===`آ`?(c(s(w.Arabe,1575),0),c(s(w.Arabe,1575),hi.indexOf(`ا`))):e>=0?c(s(w.Arabe,1575),e):c(s(w.Arabe,r));continue}let p=li.get(t);if(p!==void 0){c(s(w.Pontuacao,p));continue}let m=[...i.normalize(`NFKD`)],ee=i.normalize(`NFD`)===i.normalize(`NFKD`)?0:2,te=m.filter(Si).map(e=>e.codePointAt(0)??0),h=m.filter(e=>!Si(e)),g=te.reduce((e,t)=>e*1024+(t&1023),0);if(h.length===0)for(let e of te)l(e);else h.forEach((t,n)=>{let r=n===0?g:0,i=a+ee,l=wi(t,s,o,u[e-1]),d=+!/[ぁぃぅぇぉっゃゅょゎゕゖァィゥェォッャュョヮヵヶー]/u.test(t),f=/[\u3041-\u3096\u30a1-\u30fa\u30fc]/u.test(t)?d:0;for(let[e,t]of l.entries())c(t,e===0?r:0,i+f)})}return{primario:r,secundario:i,terciario:a}}function wi(e,t,n,r){let i=e.codePointAt(0)??0;if(e>=`a`&&e<=`z`)return[t(w.Latina,(i-97)*4)];if(/\p{Nd}/u.test(e))return[t(w.Digito,65536+xi(i))];let a=n[e];if(a!==void 0)return[t(w.Latina,(a[0].charCodeAt(0)-97)*4+a[1])];let o=fi[e];if(o!==void 0)return[t(w.Latina,(o.charCodeAt(0)-97)*4)+3];let s=pi[e];if(s!==void 0)return[...s].map(e=>t(w.Latina,(e.charCodeAt(0)-97)*4));if(/\p{Script=Latin}/u.test(e))return[t(w.Latina,4096+i)];let c=gi.indexOf(e===`ς`?`σ`:e);if(c>=0)return[t(w.Grega,c)];if(/\p{Script=Greek}/u.test(e))return[t(w.Grega,4096+i)];let l=mi.indexOf(e);if(l>=0)return[t(w.Cirilica,l)];if(/\p{Script=Cyrillic}/u.test(e))return[t(w.Cirilica,4096+i)];if(/\p{Script=Hebrew}/u.test(e))return[t(w.Hebraica,i)];if(/\p{Script=Arabic}/u.test(e))return[t(w.Arabe,i)];if(/[ぁ-ゖァ-ヺー]/u.test(e)){let n=e;if(n===`ー`){let e=(r??``).normalize(`NFD`)[0]??``,i=/[ァ-ヺ]/u.test(e)?String.fromCharCode(e.charCodeAt(0)-96):e,a=_i.get(i);if(a===void 0)return[t(w.Pontuacao,0)];n=a}/[ァ-ヶ]/u.test(n)&&(n=String.fromCharCode(n.charCodeAt(0)-96));let i=vi.indexOf(n);return i>=0&&(n=yi[i]??n),[t(w.Kana,n.charCodeAt(0))]}return/\p{P}/u.test(e)?[t(w.Pontuacao,4096+i)]:/\p{S}/u.test(e)?[t(w.Simbolo,i)]:[t(w.Outra,i)]}var Ti=new Map;function Ei(e,t){let n=`${t.lingua}\u0000${+!!t.numerico}\u0000${e}`,r=Ti.get(n);return r===void 0&&(Ti.size>2e4&&Ti.clear(),r=Ci(e,t),Ti.set(n,r)),r}function Di(e,t){let n=Math.min(e.length,t.length);for(let r=0;r<n;r++){let n=(e[r]??0)-(t[r]??0);if(n!==0)return n<0?-1:1}return e.length===t.length?0:e.length<t.length?-1:1}function Oi(e,t){return e<t?-1:+(e>t)}function ki(e,t,n,r={}){let{lingua:i}=ur(dr(e)),a={lingua:i,numerico:r.numerico===!0},o=Ei(t,a),s=Ei(n,a);return Di(o.primario,s.primario)||Di(o.secundario,s.secundario)||Di(o.terciario,s.terciario)||Oi(t,n)}var Ai=`pt-BR`;function ji(e){Ai=e}function Mi(e,t,n={}){return ki(Ai,e,t,n)}function Ni(e){br(e),ii(e),ji(e)}var Pi=`modulepreload`,Fi=function(e,t){return new URL(e,t).href},Ii={},Li={},Ri=function(e){return e.pathname.endsWith(`.css`)},zi=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},Bi=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=Fi(t,n);let r=s(t),i=Ri(r);return zi(Ii,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?Li[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:Pi,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete Li[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(Li[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},Vi=`pt-BR`;function Hi(e,...t){let n={...e};for(let e of t)for(let[t,r]of Object.entries(e)){let e=n[t];n[t]=typeof e==`object`&&e&&!Array.isArray(e)?{...e,...r}:r}return n}function Ui(e,t){return Hi(e,t)}function Wi(e,t){Ni(e),document.documentElement.dir=mr(e),document.documentElement.lang=e;try{localStorage.setItem(t,e)}catch{}}var Gi=`O diário do seu tratamento: o óleo com a gota calibrada e os outros remédios, como você se sente e o relatório que o médico lê em um minuto. Tudo fica no seu aparelho, sem nuvem, e funciona sem internet depois da primeira abertura.`,Ki={app:{nome:`Kobi Gota`},home:{saudacao:`Kobi Gota`,sub:Gi},modulos:{hoje:`Hoje`,linha:`Linha do tempo`,evolucao:`Evolução`,relatorio:`Relatório`,remedios:`Remédios`,pessoas:`Pessoas`,contatos:`Contatos`,orientacoes:`Orientações`,glossario:`Glossário`,lembretes:`Lembretes`,ajustes:`Ajustes`,mais:`Mais`},abas:{rotulo:`As telas principais`},secoes:{tratamento:`O tratamento`,saber:`Para saber`,aplicativo:`Aplicativo`},acoes:{tema:`Alternar tema claro/escuro`},boasVindas:{abrirAcessibilidade:`Abrir a Acessibilidade`,passos:{bemVindo:{titulo:`Bem-vindo ao Kobi Gota`,texto:Gi},remedios:{titulo:`A gota certa`,texto:`Uma gota não é igual em todo frasco. Conte uma vez quantas gotas do seu enchem 1 mL, e cada tomada vira miligramas de THC e de CBD. Os outros remédios entram também, cada um com o horário da receita.`},diario:{titulo:`Poucos toques por dia`,texto:`Marque a tomada num toque, diga como está depois dela e como foi o dia. Na consulta, o relatório mostra ao médico o antes e o agora numa página.`},privado:{titulo:`Os dados ficam aqui`,texto:`Saúde é assunto seu. Tudo fica só neste aparelho: cifrado, com senha, sem nuvem e sem rastreador. Guarde um backup de vez em quando, em lugar seguro.`},acessibilidade:{titulo:`Feito para todos`,texto:`Texto maior, contraste reforçado, menos movimento e botões maiores: tudo em Ajustes › Acessibilidade, e vale na hora.`}},rever:`Rever as boas-vindas`},instalacao:{textoIos:`No iPhone e no iPad, abra o Kobi Gota no Safari, toque em Compartilhar (o quadrado com a seta para cima) e escolha “Adicionar à Tela de Início”. Instale: aberto só no navegador, o iPhone pode apagar o que você guardou depois de sete dias sem uso.`},tutorial:{intro:`Como usar cada tela do Kobi Gota, passo a passo. Na primeira vez, leia os tópicos de "Para começar"; depois, volte aqui sempre que tiver dúvida numa tela.`,paraComecar:`Para começar`,modulos:`As telas`},senha:{criarTitulo:`Crie a sua senha`,criarTexto:`A senha tranca o banco deste aparelho: sem ela, os dados não abrem — nem para nós. Ela é pedida a cada abertura e quando o app fica mais de cinco minutos fora.`,senha:`Senha`,confirmar:`Repita a senha`,regra:e=>`Pelo menos ${e} caracteres. Uma frase curta é mais fácil de lembrar.`,ciente:`Entendi que, se eu esquecer a senha, os dados deste aparelho não podem ser recuperados — só um backup os traz de volta.`,criar:`Criar a senha e começar`,curta:e=>`A senha precisa de pelo menos ${e} caracteres.`,naoConfere:`As duas senhas não são iguais.`,precisaCiente:`Marque que você entendeu o que acontece se a senha for esquecida.`,naoCriada:`Não foi possível criar a senha. Tente de novo.`,entrar:`Entrar`,vazia:`Digite a senha.`,errada:`Senha errada.`,naoAbriu:`Não foi possível abrir o banco com esta senha.`,esqueci:`Esqueci a senha`,esqueciTitulo:`Esqueceu a senha?`,esqueciTexto:`Não há como recuperá-la: ela é a única chave dos dados deste aparelho. O caminho é apagar tudo e começar de novo — e, se você tiver um backup, restaurá-lo depois em Sobre.`,esqueciApagar:`Apagar tudo e recomeçar`,trocar:`Trocar a senha`,atual:`Senha atual`,nova:`Nova senha`,trocada:`Senha trocada.`,naoTrocada:`Não foi possível trocar a senha.`},ajustes:{abas:`Partes dos ajustes`,abaTratamento:`Tratamento`,abaAcessibilidade:`Acessibilidade`,salvando:`Salvando…`,salvoAs:e=>`Salvo em ${e}.`,salvoComAviso:(e,t)=>C(t,{one:`Salvo em ${e}, menos o campo marcado: corrija-o e ele é salvo também.`,other:`Salvo em ${e}, menos os ${t} campos marcados: corrija-os e eles são salvos também.`}),janelaTorta:`A janela do check-in precisa abrir antes de fechar: as duas pontas não foram salvas.`,tratamentoIntro:`Como o app conta o seu dia e quando ele pergunta como você está. Vale para todas as pessoas deste aparelho.`,horaCorte:`O dia vira às`,horaCorteAjuda:`A dose tomada de madrugada, antes desta hora, conta no dia anterior. Escreva assim: 04:00`,secaoCheckin:`Depois da tomada`,checkinIntro:`O app pergunta como você está só dentro desta janela: a resposta de muito depois é lembrança, e não o que você sente.`,janelaDe:`Pergunta a partir de (minutos)`,janelaDeAjuda:`Quantos minutos depois da tomada a pergunta aparece.`,janelaAte:`Até (minutos)`,janelaAteAjuda:`Depois disto, a pergunta some.`,secaoEstoque:`O frasco`,avisoEstoque:`Avisar quando faltarem (dias)`,avisoEstoqueAjuda:`A renovação na associação ou na farmácia demora: o aviso dá tempo de pedir.`,secaoMedidas:`Pressão e pulso`,medidas:`Registrar a pressão e o pulso`,medidasAjuda:`Para quem mede em casa: a medida sai no relatório, ao lado da tontura e do coração acelerado.`},pessoas:{nova:`Nova pessoa`,editar:`Editar pessoa`,vazio:`Ninguém cadastrado ainda`,vazioTexto:`Comece por você ou por quem você cuida. Cada pessoa tem os remédios, os sintomas e o diário dela.`,nome:`Nome`,semNome:`Escreva o nome da pessoa.`,relacao:`Quem é`,relacaoAjuda:`Muda o jeito de perguntar, e o relatório diz quem observou.`,nascimento:`Nascimento`,ultimaConsulta:`Última consulta`,ultimaConsultaAjuda:`O relatório começa aqui, se você não escolher outro período.`,observacoes:`Observações`,ativo:`Acompanhando`,ativoAjuda:`Desligado, a pessoa sai do Hoje, e o que já foi registrado fica.`,inativa:`Não acompanhada`,idade:e=>C(e,{one:`1 ano`,other:`${e} anos`}),salva:`Pessoa salva.`,naoSalva:`Não foi possível salvar a pessoa.`,excluida:`Pessoa excluída.`,naoExcluida:`Não foi possível excluir a pessoa.`,excluirTitulo:`Excluir a pessoa?`,excluirTexto:e=>`${e} sai deste aparelho com tudo o que é dela: os remédios, as receitas, as tomadas e o diário. Não há como desfazer. Se for só uma pausa, desligue o "Acompanhando".`,sintomas:`Sintomas-alvo`,sintomasAjuda:`O que a pessoa quer ver mudar. O app pergunta por eles todo dia, e a evolução compara com a linha de base.`,semSintomas:`Nenhum sintoma-alvo ainda.`,contagemDeSintomas:e=>C(e,{one:`1 sintoma-alvo`,other:`${e} sintomas-alvo`}),novoSintoma:`Acrescentar sintoma`,sintoma:`Sintoma`,nomeDoOutro:`Qual`,semNomeDoOutro:`Diga qual é o sintoma "outro".`,repetido:e=>`${e} já está na lista.`,direcao:`Melhora quando`,tipo:`Como se mede`,subir:e=>`Subir ${e}`,descer:e=>`Descer ${e}`,tirar:e=>`Tirar ${e}`},dose:(e,t,n)=>{let[r,i]={gota:[`gota`,`gotas`],ml:[`mL`,`mL`],comprimido:[`comprimido`,`comprimidos`],capsula:[`cápsula`,`cápsulas`],unidade:[`unidade`,`unidades`]}[n]??[n,n];return`${e} ${C(t,{one:r,other:i})}`},pessoa:{de:`De quem`,nenhuma:`Ninguém é acompanhado ainda`,nenhumaTexto:`Cadastre você ou quem você cuida em Pessoas, e os remédios aparecem aqui.`,abrirPessoas:`Abrir as Pessoas`},remedios:{novo:`Novo remédio`,editar:`Editar remédio`,vazio:`Nenhum remédio ainda`,vazioTexto:e=>`Cadastre os remédios de ${e}: o óleo e os outros, cada um com a receita.`,nome:`Nome`,nomeAjuda:`Como está no frasco ou na caixa.`,semNome:`Escreva o nome do remédio.`,tipo:`Tipo`,unidade:`A dose se diz em`,forma:`Apresentação`,formaAjuda:`Como a caixa diz: 50 mg, 1 comprimido.`,sePrecisar:`Só quando precisar`,sePrecisarAjuda:`O remédio de resgate: sem horário fixo, e cada tomada pergunta o motivo.`,inicio:`Começou em`,fim:`Parou em`,fimAjuda:`Vazio enquanto está em uso. A evolução marca o começo e o fim.`,fimAntes:`O remédio não pode parar antes de começar.`,observacoes:`Observações`,emUso:`Em uso`,parados:`Parados`,parouEm:e=>`Parou em ${e}`,salvo:`Remédio salvo.`,naoSalvo:`Não foi possível salvar o remédio.`,excluido:`Remédio excluído.`,naoExcluido:`Não foi possível excluir o remédio.`,excluirTitulo:`Excluir o remédio?`,excluirTexto:e=>`${e} sai deste aparelho com as receitas e os frascos. Não há como desfazer.`,comTomada:e=>`${e} já tem tomadas registradas, e por isso não se exclui: escreva a data em "Parou em", e o histórico fica.`,voltar:`Voltar aos remédios`,semReceita:`Sem receita`,receitaDe:(e,t)=>e===``?`Receita de ${t}`:`${e}, ${t}`},receitas:{titulo:`Receitas`,nova:`Nova receita`,editar:`Editar receita`,vazio:`Nenhuma receita ainda. A receita diz a dose e os horários de cada dia.`,vigente:`Vigente`,vencida:`Vencida`,medico:`Médico`,crm:`CRM`,data:`Data da receita`,semData:`Escreva a data da receita.`,inicio:`Começar em`,inicioAjuda:`O primeiro dia da semana 1. Vazio, é a data da receita.`,validade:`Válida até`,validadeAjuda:`Vem em 30 dias da data, o prazo da receita de controle; se a sua diz outro, troque. A vencida não vale.`,validadeAntes:`A validade não pode vir antes da data da receita.`,tetoThc:`Teto diário de THC (mg)`,tetoCbd:`Teto diário de CBD (mg)`,tetoAjuda:`Copie da receita, se ela disser. O app avisa ao passar, e não impede o registro.`,observacoes:`Observações`,esquema:`As doses`,esquemaAjuda:`Como o médico escreveu, semana por semana. A última semana vale dali em diante; o app não inventa a seguinte.`,esquemaSePrecisar:`A dose de cada vez, como o médico escreveu. Deixe a hora vazia.`,semana:e=>`Semana ${e}`,novaSemana:`Acrescentar semana`,tirarSemana:e=>`Tirar a semana ${e}`,novoHorario:`Acrescentar horário`,hora:`Hora`,quantidade:e=>`Quantidade (${e})`,tirarHorario:e=>e===``?`Tirar a dose`:`Tirar a dose das ${e}`,semHorario:e=>`A semana ${e} não tem nenhuma dose.`,semHora:e=>`Há uma dose sem hora na semana ${e}.`,semQuantidade:e=>`Há uma dose sem quantidade na semana ${e}.`,salva:`Receita salva.`,naoSalva:`Não foi possível salvar a receita.`,excluida:`Receita excluída.`,naoExcluida:`Não foi possível excluir a receita.`,excluirTitulo:`Excluir a receita?`,excluirTexto:`A receita sai deste aparelho. As tomadas já registradas ficam, sem a ligação com ela.`,resumoDaSemana:(e,t)=>`Semana ${e}: ${t}`},frascos:{titulo:`Frascos`,tituloCaixas:`Caixas`,vazio:`Nenhum frasco ainda. O frasco diz quanto cada gota tem de THC e de CBD.`,vazioCaixas:`Contar a caixa é opcional: com ela, o app avisa antes de acabar.`,novo:`Novo frasco`,novaCaixa:`Nova caixa`,editar:`Editar frasco`,editarCaixa:`Editar caixa`,rotulo:`O que o rótulo diz`,rotuloAjuda:`Toque no que o rótulo traz, e escreva quanto, em mg por mL, como está no frasco.`,traz:`O que o frasco traz`,trazRotulo:{thc:`THC`,cbd:`CBD`,outro:`Outro canabinoide`},thc:`THC (mg/mL)`,cbd:`CBD (mg/mL)`,outroNome:`Qual`,outroNomeAjuda:`CBG, CBN: só se o rótulo disser.`,outro:`Quanto (mg/mL)`,volume:`Volume do frasco (mL)`,gotasMl:`Gotas por mL`,gotasMlAjuda:`Do rótulo, ou da calibração abaixo, que é mais certa: cada conta-gotas pinga de um jeito.`,calibrado:`Calibrado por você`,semGotasMl:`Escreva as gotas por mL do frasco, ou calibre abaixo.`,gotasForaDaFaixa:`As gotas por mL ficam entre 1 e 100. Confira o número.`,semVolume:`Escreva o volume do frasco.`,unidades:`Quantas unidades vieram`,semUnidades:`Escreva quantas unidades vieram na caixa.`,lote:`Lote`,laboratorio:`Laboratório ou associação`,validade:`Validade`,abertoEm:`Aberto em`,abertoEmAjuda:`A primeira tomada abre o frasco sozinha.`,acabouEm:`Acabou em`,emUso:`Em uso`,fechado:`Ainda fechado`,acabou:e=>`Acabou em ${e}`,resta:e=>`Resta ${e}`,paraDias:e=>C(e,{one:`dá para 1 dia`,other:`dá para ${e} dias`}),concentracao:e=>`${e} mg/mL`,salvo:`Frasco salvo.`,naoSalvo:`Não foi possível salvar o frasco.`,excluido:`Frasco excluído.`,naoExcluido:`Não foi possível excluir o frasco.`,excluirTitulo:`Excluir o frasco?`,excluirTexto:`O frasco sai deste aparelho. As tomadas já registradas ficam, com a dose que tinham.`,medir:`Medi o frasco`,medirTitulo:`Quanto resta no frasco?`,medirTexto:`Em mL, como a marca do frasco ou da seringa mostra. O app passa a contar daqui.`,medirCaixa:`Contei a caixa`,medirCaixaTitulo:`Quantas unidades restam?`,medirCaixaTexto:`O app passa a contar daqui.`,medido:`Medida guardada.`,medidaTorta:`Escreva um número, com vírgula se tiver casa decimal.`,acabouHoje:`Acabou hoje`,acabouTitulo:`O frasco acabou?`,acabouTexto:`Ele sai do uso, e a próxima tomada abre o seguinte.`,marcadoAcabado:`Frasco marcado como acabado.`},calibracao:{titulo:`Calibrar as gotas`,intro:`Cada conta-gotas pinga de um jeito, e o número do rótulo é uma média. Calibrar o seu dá a conta certa da dose. Escolha o jeito que tiver à mão.`,como:`Como calibrar`,metodos:{seringa:`Contar na seringa`,balanca:`Pesar na balança`,anterior:`Do frasco anterior`},passos:[`Pegue uma seringa dosadora ou um copinho com a marca de 1 mL.`,`Com o frasco de cabeça para baixo, pingue devagar, contando, até a marca.`,`Escreva quantas gotas foram e o volume. Conte duas ou três vezes: o app soma tudo.`],gotas:`Gotas contadas`,volume:`Até a marca de (mL)`,contagem:e=>`Contagem ${e}`,outraContagem:`Contar de novo`,resultado:e=>`Deu ${e} gotas por mL.`,semResultado:`Escreva as gotas e o volume de ao menos uma contagem.`,foraDaFaixa:`A conta deu fora de 1 a 100 gotas por mL. Confira o volume e conte de novo.`,usar:`Usar este número`,passosBalanca:[`Precisa de uma balança que mostre centésimos de grama (a de cozinha comum não serve).`,`Ponha um copinho vazio na balança e zere.`,`Pingue no copinho, contando, umas 40 gotas, e escreva as gotas e o peso.`],gotasPesadas:`Gotas pingadas`,peso:`Peso (g)`,densidade:`Quanto pesa 1 mL do óleo (g)`,densidadeAjuda:`O óleo vegetal fica entre 0,91 e 0,95. Na dúvida, deixe 0,92.`,semPesagem:`Escreva as gotas e o peso.`,semAnterior:`Nenhum frasco anterior deste remédio tem as gotas por mL.`,doAnterior:(e,t,n)=>`O frasco anterior${n===``?``:` (lote ${n})`} usava ${e} gotas por mL, ${t?`calibrado por você`:`do rótulo`}. Com o mesmo conta-gotas, o número costuma ser o mesmo.`,doRendimento:(e,t)=>`Pelo que o frasco que acabou em ${t} rendeu: ${e} gotas por mL. É uma estimativa: a gota que caiu fora e o resto no fundo entram na conta.`},avisos:{decimal:`Este número não parece certo. Use só algarismos, e a vírgula para a casa decimal.`,inteiro:`Use só algarismos, sem vírgula.`,hora:`Esta hora não parece certa. Escreva assim: 08:30`,telefone:`Este telefone não parece certo. Escreva com o DDD: (11) 98765-4321`,generico:`Confira este campo.`},orientacoes:{intro:`O que vale saber sobre o óleo e o tratamento, em textos curtos. Cada um traz as fontes no fim.`,aviso:`Informação geral, que não substitui o seu médico. Nenhum texto aqui diz quanto tomar: a dose é a da sua receita.`,fontes:`Fontes`,todas:`Todas as orientações`},glossario:{intro:`As palavras do rótulo, da receita e do app, explicadas em poucas linhas.`,buscar:`Procurar um termo`,nada:`Nenhum termo com essa palavra.`,leiaMais:e=>`Leia: ${e}`},lembretes:{intro:`O app não toca alarme sozinho: quem avisa é o calendário do celular. Gere o arquivo com os horários das receitas em uso e abra-o no calendário.`,vazio:`Nenhum horário para lembrar`,vazioTexto:`Os lembretes saem das receitas em uso dos remédios de horário fixo. Cadastre a receita em Remédios.`,periodo:(e,t,n)=>n===1?`Só em ${e}`:`Todo dia, de ${e} a ${t}`,comNomes:`Mostrar o nome dos remédios no calendário`,comNomesAjuda:`O aviso do calendário aparece na tela de bloqueio. Desligado, ele diz só "Hora do remédio".`,tituloDiscreto:`Hora do remédio`,tituloComNomes:e=>`Remédio: ${e.join(`, `)}`,descricao:`Abra o Kobi Gota para marcar.`,porNoCalendario:`Pôr no calendário`,tituloDoArquivo:`Lembretes`,arquivo:e=>`lembretes-${e}.ics`,entregue:`Arquivo dos lembretes pronto. Abra-o no calendário.`,falhou:`Não foi possível gerar o arquivo dos lembretes.`,comoImportar:`Como pôr no calendário`,passos:[`No iPhone: toque em Pôr no calendário, abra o arquivo e toque em Adicionar Todos.`,`No Android: abra o arquivo baixado com o app de calendário do celular. O Google Agenda do celular não importa arquivo; nele, importe pelo computador, em calendar.google.com, Configurações, Importar e exportar.`,`A receita mudou, ou venceu e foi renovada? Apague os lembretes antigos no calendário e gere o arquivo de novo.`]},contatos:{whatsapp:`WhatsApp`,novo:`Novo contato`,editar:`Editar contato`,vazio:`Nenhum contato ainda`,vazioTexto:`Guarde aqui a associação, o médico e quem mais ajuda no tratamento: o telefone vira ligação e conversa num toque.`,nome:`Nome`,semNome:`Escreva o nome do contato.`,papel:`Quem é`,telefone:`Telefone`,telefoneAjuda:`Com o DDD. O WhatsApp abre no mesmo número.`,salvo:`Contato salvo.`,naoSalvo:`Não foi possível salvar o contato.`,excluido:`Contato excluído.`,excluirTitulo:`Excluir o contato?`,excluirTexto:e=>`${e} sai da lista. Não há como desfazer.`},acessibilidade:{intro:`O Kobi Gota é para todo mundo. Escolha abaixo o que facilita o seu uso — cada opção diz para quem foi pensada. Vale só neste aparelho e muda na hora: experimente à vontade.`,movimentoAjuda:`Para quem sente tontura ou enjoo, ou se distrai com animações. Desliga as transições.`,leitorTexto:`Para pessoas cegas. Ligue o VoiceOver (iPhone: Ajustes › Acessibilidade) ou o TalkBack (Android: Configurações › Acessibilidade): o Kobi Gota foi escrito para ser lido em voz alta, e os avisos são anunciados.`,fonteTexto:`O Kobi Gota usa a Noto Sans, uma letra de desenho simples e aberto, feita para ser lida com conforto na tela, e é a mesma letra dos PDFs que o app monta. Se a letra parecer pequena, aumente o Tamanho do texto, acima.`},sobre:{oQueFaz:`O que ele faz`,recHoje:`Hoje`,recHojeTexto:`Os remédios do dia na ordem da hora, cada um marcado num toque`,recGota:`A gota calibrada`,recGotaTexto:`As gotas do seu frasco viram miligramas de THC e de CBD, sem chute`,recRemedios:`Todos os remédios`,recRemediosTexto:`O óleo e os outros, cada um com a dose e o horário da receita`,recEvolucao:`Evolução`,recEvolucaoTexto:`Os sintomas, os efeitos e a dose ao longo das semanas`,recRelatorio:`Relatório para a consulta`,recRelatorioTexto:`O antes e o agora numa página, com as suas perguntas no fim`,privacidadeTitulo:`Os dados não saem do aparelho`,privacidadeTexto:`Saúde é dado sensível, e por isso fica só aqui: cifrado, com senha, sem nuvem, e enviado só quando você manda.`,acessibilidadeTexto:`O Kobi Gota segue a WCAG 2.2 (nível AA) e a Lei Brasileira de Inclusão. Texto, contraste, movimento e tamanho dos botões se ajustam em Ajustes › Acessibilidade.`},backup:{explicacao:`O backup é um arquivo com tudo o que está neste aparelho: as pessoas, os remédios, as receitas, as tomadas, os sintomas, os efeitos, as medidas, as anotações e os ajustes. Guarde o arquivo fora do aparelho e longe de quem não deve ver os dados — ele não é cifrado. Desinstalar o app ou limpar o navegador apaga tudo, e este arquivo é o único caminho de volta.`,restaurarExplicacao:`Escolha um arquivo de backup do Kobi Gota.`,restaurar:`Restaurar tudo`,restaurarTudoExplicacao:`SUBSTITUI tudo o que está neste aparelho pelo que vier do arquivo, e não há como desfazer — faça um backup do estado atual antes.`,invalido:`Este arquivo não é um backup do Kobi Gota.`,stores:{pessoas:`Pessoas`,sintomas:`Sintomas acompanhados`,remedios:`Remédios`,frascos:`Frascos e caixas`,receitas:`Receitas`,tomadas:`Tomadas`,checkins:`Respostas depois da tomada`,avaliacoes:`Avaliações`,efeitos:`Efeitos`,medidas:`Medidas`,notas:`Anotações`,config:`Ajustes`}},hoje:{dia:e=>`O dia de ${e}`,doses:`As doses do dia`,semDoses:`Nenhuma dose prevista hoje. As doses saem da receita de cada remédio.`,abrirRemedios:`Abrir os Remédios`,comida:e=>`Antes do óleo das ${e}, comeu?`,tomei:`Tomei`,outra:`Outra quantidade`,pulei:`Pulei`,tomeiTodos:e=>`Tomei os ${e}`,tomadaAs:e=>`Tomada às ${e}`,pulada:`Pulada`,desfazer:`Desfazer`,desfeito:`Registro desfeito.`,registrada:`Tomada registrada.`,puladaRegistrada:`Registrado que pulou.`,semFrasco:`Sem frasco: cadastre o frasco do óleo em Remédios para registrar a dose.`,mg:(e,t)=>`${e} mg de ${t}`,atalhos:`Registrar`,atalhosAjuda:(e,t)=>`Registre quantas vezes quiser no dia: cada registro guarda a hora, e é ela que diz a ocasião (a pressão de manhã e à noite, um efeito depois da dose das 20:00). O efeito que vem depois do óleo também se responde na pergunta que aparece aqui de ${e} a ${t} minutos depois de cada dose.`,registradosHoje:`Registrado hoje`,fora:`Dose fora do plano`,sePrecisar:`Se precisar`,efeito:`Efeito`,medida:`Pressão e pulso`,nota:`Nota`,estoque:`Os frascos`,estoqueDe:(e,t)=>`${e}: ${t}`,renovar:e=>C(e,{one:`Dá para 1 dia. Lembre de pedir o próximo.`,other:`Dá para ${e} dias. Lembre de pedir o próximo: a entrega pode demorar.`}),efeitosEmCurso:`Sentindo agora`,passou:`Passou`,efeitoEncerrado:`Efeito encerrado.`},teto:{titulo:`Passa do teto da receita`,texto:e=>`Com esta dose, o dia soma ${e}. Registrar assim mesmo? A tomada fica marcada, e o relatório mostra.`,parte:(e,t,n)=>`${t} mg de ${e}, e o teto copiado da receita é ${n} mg`,registrar:`Registrar assim mesmo`},tomada:{outra:`Outra quantidade`,fora:`Dose fora do plano`,resgate:`Se precisar`,editar:`Editar tomada`,remedio:`Remédio`,semRemedio:`Nenhum remédio em uso para escolher.`,situacao:`O que aconteceu`,quantidade:`Quantidade`,unidade:`Em`,dia:`Dia`,hora:`Hora`,comida:`Comida`,motivo:`Por quê`,motivoAjuda:`O que levou a tomar: dor forte, crise, insônia.`,semQuantidade:`Escreva a quantidade.`,semHora:`Escreva a hora, assim: 08:30`,noFuturo:`Este momento ainda não chegou.`,salva:`Tomada salva.`,naoSalva:`Não foi possível salvar a tomada.`,excluida:`Tomada excluída.`,excluirTitulo:`Excluir a tomada?`,excluirTexto:`A tomada e o check-in dela saem do diário. Não há como desfazer.`,foraDoPlano:`Fora do plano`,passouTeto:`Passou do teto`},escala:{ancoras:e=>e===`maior`?`0 é o pior, 10 é o melhor`:`0 é nada, 10 é o pior possível`,comoVoce:`Como você sente`,comoQuem:e=>`Como ${e} parece estar`,vezes:`Quantas vezes`,menos:`Uma a menos`,mais:`Uma a mais`,nota:(e,t)=>`${e}: ${t}`,semSintomas:`Sem sintomas-alvo: escolha os da pessoa em Pessoas, e as perguntas aparecem aqui.`,semResposta:`Responda ao menos um sintoma.`},avaliacao:{diaria:`Como foi o dia`,diariaFeita:`O dia de hoje está registrado.`,base:`Linha de base`,baseLembrada:`Linha de base lembrada`,baseDia:(e,t)=>`Linha de base: dia ${e} de ${t}`,baseTexto:`Antes de começar o óleo, registre como estão os sintomas por três dias. É a régua com que o relatório compara o tratamento.`,baseFeitaHoje:`O dia de hoje da linha de base está registrado. Volte amanhã.`,registrarDia:`Registrar o dia`,editarDia:`Editar o dia`,jaComecei:`Já comecei o tratamento`,lembradaTexto:`Como estavam os sintomas antes de começar o tratamento, como você se lembra. O relatório diz que a linha de base é lembrada.`,faltou:`Sem linha de base`,faltouTexto:`O óleo começou antes dos três dias de linha de base. Registre de memória como estavam os sintomas antes: o relatório compara com isso, e diz que é lembrada.`,registrarDeMemoria:`Registrar de memória`,agoraNao:`Agora não`,observacoes:`Observações`,salva:`Avaliação salva.`,naoSalva:`Não foi possível salvar a avaliação.`,excluida:`Avaliação excluída.`,excluirTitulo:`Excluir a avaliação?`,excluirTexto:`A avaliação sai do diário. Não há como desfazer.`},pgic:{titulo:`A semana`,chamada:`Uma pergunta da semana`,pergunta:(e,t)=>e===`cuido`?`Desde o começo do tratamento, como você descreve a mudança no estado de ${t}?`:`Desde o começo do tratamento, como você descreve a mudança no seu estado?`,opcoes:[`Muitíssimo melhor`,`Muito melhor`,`Um pouco melhor`,`Sem mudança`,`Um pouco pior`,`Muito pior`,`Muitíssimo pior`],responder:`Responder`,semResposta:`Escolha uma das respostas.`,resposta:e=>`Mudança desde o começo: ${e}`},checkin:{titulo:`Como está agora?`,chamada:(e,t)=>C(e,{one:`1 minuto depois de ${t}`,other:`${e} minutos depois de ${t}`}),depois:e=>C(e,{one:`1 minuto depois`,other:`${e} minutos depois`}),responder:`Responder`,efeitos:`Sentiu algum destes?`,salvo:`Check-in salvo.`,naoSalvo:`Não foi possível salvar o check-in.`,excluido:`Check-in excluído.`,excluirTitulo:`Excluir o check-in?`,excluirTexto:`O check-in sai do diário. Não há como desfazer.`},efeitos:{novo:`Efeito`,editar:`Editar efeito`,efeito:`O que sentiu`,descricao:`Detalhe`,descricaoOutro:`Qual efeito`,semDescricao:`Escreva qual foi o efeito.`,grau:`Intensidade`,graus:[`Leve`,`Moderado`,`Intenso`],intenso:`Efeito intenso: procure o seu médico. Se for uma emergência, ligue para o SAMU, no 192.`,inicio:`Começou às`,fim:`Já passou`,fimHora:`Passou às`,ainda:`Ainda sentindo`,fimAntes:`O efeito não pode passar antes de começar.`,salvo:`Efeito salvo.`,naoSalvo:`Não foi possível salvar o efeito.`,excluido:`Efeito excluído.`,excluirTitulo:`Excluir o efeito?`,excluirTexto:`O efeito sai do diário. Não há como desfazer.`,resumo:(e,t)=>`${e}, ${t.toLowerCase()}`,periodo:(e,t)=>t===``?`desde ${e}`:`das ${e} às ${t}`},medidas:{nova:`Pressão e pulso`,editar:`Editar medida`,sistolica:`Máxima (mmHg)`,sistolicaAjuda:`O número de cima: 120`,diastolica:`Mínima (mmHg)`,diastolicaAjuda:`O número de baixo: 80`,pulso:`Pulso (bpm)`,observacoes:`Observações`,vazia:`Escreva a pressão, o pulso ou os dois.`,pressaoPela:`Escreva a máxima e a mínima.`,pressaoInvertida:`A máxima vem antes e é maior que a mínima.`,salva:`Medida salva.`,naoSalva:`Não foi possível salvar a medida.`,excluida:`Medida excluída.`,excluirTitulo:`Excluir a medida?`,excluirTexto:`A medida sai do diário. Não há como desfazer.`,pressao:(e,t)=>`Pressão ${e}/${t} mmHg`,batimentos:e=>`pulso ${e} bpm`},notas:{nova:`Nota`,editar:`Editar nota`,texto:`O que anotar`,paraConsulta:`Perguntar na consulta`,paraConsultaAjuda:`Sai no fim da primeira página do relatório.`,semTexto:`Escreva a nota.`,salva:`Nota salva.`,naoSalva:`Não foi possível salvar a nota.`,excluida:`Nota excluída.`,excluirTitulo:`Excluir a nota?`,excluirTexto:`A nota sai do diário. Não há como desfazer.`},linha:{vazio:`Nada registrado ainda`,vazioTexto:`O que você registrar em Hoje aparece aqui, por dia, com editar e excluir.`,abrirHoje:`Abrir Hoje`,hoje:`Hoje`,ontem:`Ontem`,mais:e=>C(e,{one:`Mostrar mais 1 dia`,other:`Mostrar mais ${e} dias`}),ate:e=>`Mostrando desde ${e}`,semRegistro:e=>`Prevista: ${e}. Sem registro; toque para registrar.`,comecou:e=>`Começou ${e}`,parou:e=>`Parou ${e}`,receita:(e,t)=>t===``?`Receita nova de ${e}`:`Receita nova de ${e}, de ${t}`,abriu:e=>`Abriu um frasco de ${e}`,acabou:e=>`Acabou um frasco de ${e}`},evolucao:{periodo:`Período`,dias:e=>`${e} dias`,desdeConsulta:`Desde a consulta`,desdeConsultaDe:e=>`Desde a consulta de ${e}`,sintoma:`Sintoma`,vazio:`Nada registrado neste período`,vazioTexto:`A Evolução desenha o que você registra em Hoje: a nota do dia, as doses, os efeitos. Escolha um período maior, ou comece pelo registro de hoje.`,abrirHoje:`Abrir Hoje`,semSintoma:`Esta pessoa não tem sintoma-alvo. Escolha em Pessoas o que acompanhar (a dor, o sono, as crises), e a nota de cada dia aparece aqui contra a dose.`,abrirPessoas:`Abrir as Pessoas`,graficoSintoma:e=>`${e} e a dose do óleo por dia`,nota:`nota`,contagem:`por dia`,mg:`mg`,mgDe:e=>`mg de ${e}`,base:`Linha de base`,semBase:`Sem linha de base: a mudança precisa dela para ser contada.`,resumoBase:(e,t)=>C(t,{one:`Linha de base: ${e} (1 registro)`,other:`Linha de base: ${e} (${t} registros)`}),resumoPeriodo:(e,t)=>C(t,{one:`No período: ${e} (1 dia com nota)`,other:`No período: ${e} (${t} dias com nota)`}),semNota:`Nenhuma nota no período.`,mudanca:(e,t)=>t===``?`Diferença da linha de base: ${e}`:`Diferença da linha de base: ${e} (${t})`,direcaoMenor:`Neste sintoma, um número menor é o lado bom.`,direcaoMaior:`Neste sintoma, um número maior é o lado bom.`,marcas:`Os números no gráfico marcam a mudança nos remédios: o que começou ou parou e a receita nova. O que mudou ali pesa na nota tanto quanto o óleo.`,resgates:`Doses "se precisar" por semana`,resgatesSerie:`Doses "se precisar"`,semResgates:`Nenhuma dose "se precisar" no período.`,efeitos:`Efeitos por semana, pelo grau`,semEfeitos:`Nenhum efeito registrado no período.`,medidas:`Pressão e pulso`,maxima:`Máxima`,minima:`Mínima`,pulso:`Pulso`,mmHg:`mmHg`,bpm:`bpm`,semMedidas:`Nenhuma medida no período.`,semana:e=>`Semana de ${e}`,aderencia:`Aderência`,aderenciaAjuda:`Das doses que a receita previa, quantas foram marcadas como tomadas. O dia sem registro nenhum fica fora da conta: não se sabe se a dose foi tomada.`,aderenciaDe:(e,t,n)=>C(t,{one:`${e} de 1 dose (${n})`,other:`${e} de ${t} doses (${n})`}),semPrevistas:`Nenhuma dose prevista no período`,diasSemRegistro:e=>C(e,{one:`1 dia sem registro nenhum, fora da conta.`,other:`${e} dias sem registro nenhum, fora da conta.`}),semAderencia:`Nenhum remédio de horário fixo com receita no período.`,comida:`A nota depois da dose, pela comida`,comidaAjuda:e=>`A nota respondida depois da dose do óleo, comparada à linha de base, para cada comida. Só aparece a comida com ${e} ou mais respostas: com menos, a média diz pouco.`,comidaLinha:(e,t,n)=>C(n,{one:`${e}: ${t} da linha de base (1 resposta)`,other:`${e}: ${t} da linha de base (${n} respostas)`}),semComida:e=>`Ainda sem ${e} respostas depois da dose em nenhuma comida.`,rodape:`A Evolução mostra o que foi registrado, e não diz a causa: a nota muda com o sono, o tempo, os outros remédios. Quem interpreta é o seu médico.`},relatorio:{intro:`O relatório leva à consulta o que você registrou: a página 1, que o médico lê em um minuto, e o apêndice com o resto. Ele sai em PDF, pela folha de compartilhar do aparelho (o WhatsApp, o e-mail, a impressora), ou fica na pasta de downloads.`,vaiNoPapel:`O que vai no papel`,perguntas:`Perguntas para a consulta`,semPerguntas:`Nenhuma pergunta anotada. Em Hoje, a Nota marcada "Perguntar na consulta" sai no fim da página 1.`,gerar:`Gerar o PDF`,gerado:`Relatório pronto.`,falhou:`Não foi possível gerar o relatório.`,arquivo:e=>`relatorio-${e}.pdf`,levarTitulo:e=>C(e,{one:`Marcar a pergunta como levada?`,other:`Marcar as ${e} perguntas como levadas?`}),levarTexto:`Levada, a pergunta sai do próximo relatório, e continua na Linha do tempo. Marque só se este relatório vai mesmo à consulta.`,levar:`Marcar como levadas`,levadas:`Perguntas marcadas como levadas.`,naoLevadas:`Não foi possível marcar as perguntas.`,resumoDaTela:(e,t,n)=>`${C(e,{one:`1 dia`,other:`${e} dias`})}, ${C(t,{one:`1 sintoma-alvo`,other:`${t} sintomas-alvo`})}, `+C(n,{one:`1 remédio`,other:`${n} remédios`}),titulo:e=>`Relatório do tratamento de ${e}`,periodo:(e,t,n)=>C(n,{one:`Período: ${e} (1 dia)`,other:`Período: ${e} a ${t} (${n} dias)`}),desdeConsulta:e=>`Desde a consulta de ${e}`,nascimento:e=>`Nascimento: ${e}`,quemEu:`Registrado pela própria pessoa.`,quemCuida:`Registrado por quem cuida: as notas são o que se observou de fora.`,geradoEm:(e,t)=>`Gerado em ${e}, às ${t}, pelo Kobi Gota.`,corrente:(e,t,n)=>`${e} · ${t} a ${n}`,rodape:`Diário do paciente: mostra o que foi registrado, e não diz a causa.`,paginacao:(e,t)=>`Página ${e} de ${t}`,sintomas:`Os sintomas-alvo`,semSintomas:`Nenhum sintoma-alvo escolhido.`,escalaNota:e=>e===`menor`?`nota de 0 a 10, menor é melhor`:`nota de 0 a 10, maior é melhor`,escalaContagem:e=>e===`menor`?`contagem por dia, menos é melhor`:`contagem por dia, mais é melhor`,base:(e,t,n)=>C(t,{one:`linha de base ${e} (1 registro${n?`, lembrada`:``})`,other:`linha de base ${e} (${t} registros${n?`, lembrada`:``})`}),semBase:`sem linha de base`,noPeriodo:(e,t)=>C(t,{one:`no período ${e} (1 dia com registro)`,other:`no período ${e} (${t} dias com registro)`}),semNota:`nenhum registro no período`,diferenca:(e,t)=>t===``?`diferença ${e}`:`diferença ${e} (${t})`,melhor:`melhora além do limiar`,pior:`piora além do limiar`,dentroNota:e=>`dentro do limiar de ${e} pontos`,dentroContagem:e=>`dentro do limiar de ${e}%`,linhaDoSintoma:(e,t,n)=>`${e} (${t}): ${n}.`,grafico:e=>`${e} e a dose do óleo por dia`,notaDoEixo:`nota`,contagemDoEixo:`por dia`,mg:`mg`,mgDe:e=>`mg de ${e}`,linhaDeBase:`Linha de base`,marcas:`Os números no gráfico marcam a mudança nos remédios (o que começou ou parou, a receita nova): o que mudou ali pesa na nota tanto quanto o óleo.`,remedios:`Os remédios`,semRemedios:`Nenhum remédio cadastrado no período.`,hojeToma:e=>`hoje, ${e}`,dosesNaHora:(e,t)=>`${e} às ${t}`,sePrecisar:e=>C(e,{one:`se precisar: 1 vez no período`,other:`se precisar: ${e} vezes no período`}),semReceita:`sem receita vigente`,receita:(e,t,n)=>[e===``?`receita`:`receita de ${e}`,t===``?``:`CRM ${t}`,n].filter(e=>e!==``).join(`, `),validaAte:e=>`válida até ${e}`,teto:e=>`teto diário de ${e}`,comecou:e=>`começou em ${e}`,parou:e=>`parou em ${e}`,aderencia:(e,t,n)=>C(t,{one:`aderência: ${e} de 1 dose (${n})`,other:`aderência: ${e} de ${t} doses (${n})`}),linhaDoRemedio:(e,t)=>`${e}: ${t}.`,oleoNoDia:(e,t)=>C(t,{one:`O óleo, somado: em média ${e} por dia (1 dia com registro).`,other:`O óleo, somado: em média ${e} por dia (${t} dias com registro).`}),passouDoTeto:e=>C(e,{one:`1 tomada passou do teto diário da receita.`,other:`${e} tomadas passaram do teto diário da receita.`}),diasSemRegistro:e=>C(e,{one:`1 dia do período sem registro nenhum, fora da aderência.`,other:`${e} dias do período sem registro nenhum, fora da aderência.`}),efeitos:`Os efeitos indesejados`,semEfeitos:`Nenhum efeito registrado no período.`,efeitosPorGrau:(e,t,n,r)=>C(e,{one:`1 efeito: ${t} leve, ${n} moderado, ${r} intenso.`,other:`${e} efeitos: ${t} leves, ${n} moderados, ${r} intensos.`}),maisFrequentes:e=>`Os mais frequentes: ${e}.`,vezes:(e,t)=>`${e} (${t})`,pgic:`A impressão de mudança (PGIC)`,pgicUltima:(e,t,n)=>C(n,{one:`${e}: ${t} (1 resposta no período).`,other:`A última, em ${e}: ${t} (${n} respostas no período).`}),medidas:`Pressão e pulso`,pressao:(e,t,n)=>C(n,{one:`Pressão: ${e}/${t} mmHg (1 medida).`,other:`Pressão: em média ${e}/${t} mmHg (${n} medidas).`}),pulso:(e,t)=>C(t,{one:`Pulso: ${e} bpm (1 medida).`,other:`Pulso: em média ${e} bpm (${t} medidas).`}),perguntaDe:(e,t)=>`${e}: ${t}`,apendice:`Apêndice`,outros:`Os outros sintomas`,porSemana:`Semana a semana`,semana:`Semana`,mgPorDia:e=>`mg de ${e}/dia`,resgates:`Se precisar`,efeitosDaSemana:`Efeitos`,notaDe:e=>e,listaDeEfeitos:`Os efeitos, um a um`,quando:`Quando`,efeito:`Efeito`,grau:`Intensidade`,ate:`Até`,ainda:`ainda sentindo`,asMedidas:`As medidas`,pressaoDaLinha:`Pressão (mmHg)`,pulsoDaLinha:`Pulso (bpm)`,observacoes:`Observações`,comida:`A nota depois da dose, pela comida`,comidaAjuda:e=>`A nota respondida depois da dose do óleo, menos a linha de base, só da comida com ${e} respostas ou mais.`,comidaLinha:(e,t,n,r)=>`${e}, ${t.toLowerCase()}: ${n} da linha de base (${r} respostas).`,respostas:`As respostas da impressão de mudança`,dia:`Dia`,resposta:`Resposta`,frascos:`Os frascos em uso`,concentracao:(e,t)=>`${e} mg/mL de ${t}`,gotasPorMl:(e,t)=>t?`${e} gotas por mL (calibrado)`:`${e} gotas por mL (do rótulo, não calibrado)`,lote:e=>`lote ${e}`,laboratorio:e=>`laboratório ${e}`,validade:e=>`validade ${e}`,aberto:e=>`aberto em ${e}`,notas:`As outras notas do período`,comoLer:`Como ler este relatório`,leituraBase:`A linha de base é a média dos dias registrados antes do óleo (ou lembrada por quem começou o tratamento antes do app). A diferença é a média do período menos a base, com o sinal do número.`,leituraLimiar:(e,t)=>`"Melhora" e "piora" só aparecem além do limiar: ${e} pontos na nota de 0 a 10, a mudança que na dor crônica corresponde ao "muito melhor" da impressão global do paciente [1] (o app usa o mesmo número nas outras notas); e ${t}% na contagem por dia, a resposta usada nos ensaios de epilepsia [2]. Aquém do limiar, o relatório só diz o número.`,leituraPgic:`A impressão de mudança é a pergunta da semana, "desde o começo do tratamento", em sete pontos, de "muitíssimo melhor" a "muitíssimo pior", com "sem mudança" no meio [1, 3]. As frases do app são próprias.`,leituraAderencia:`Aderência: das doses que a receita previa, quantas foram marcadas como tomadas. O dia sem registro nenhum fica fora da conta. Os mg vêm do rótulo do frasco e das gotas por mL dele, e cada tomada guarda a conta do momento.`,leituraCausa:`O relatório não diz a causa: a nota muda com o sono, o tempo, os outros remédios. É um diário, e não um conselho médico.`,fontes:`Fontes`,fonteFarrar:`[1] Farrar JT, Young JP Jr, LaMoreaux L, Werth JL, Poole RM. Clinical importance of changes in chronic pain intensity measured on an 11-point numerical pain rating scale. Pain. 2001;94(2):149-158.`,fonteDevinsky:`[2] Devinsky O, Cross JH, Laux L, et al. Trial of cannabidiol for drug-resistant seizures in the Dravet syndrome. N Engl J Med. 2017;376(21):2011-2020.`,fonteGuy:`[3] Guy W. ECDEU Assessment Manual for Psychopharmacology. Rockville (MD): US Department of Health, Education, and Welfare; 1976 (a impressão clínica global, de onde a escala vem).`},emBreve:{texto:e=>`${e} ainda está sendo construído.`},erro:{banco:`Não foi possível abrir o banco local.`,naoEncontrado:`Página não encontrada`,naoEncontradoTexto:`Este endereço não leva a nenhuma tela do app.`,telaNaoVeio:`Esta tela não carregou`,telaNaoVeioTexto:`Uma parte do aplicativo não chegou, quase sempre porque ele foi atualizado com a aba aberta. Recarregar resolve.`,cargaFalhou:`Não foi possível ler os dados`,cargaFalhouTexto:`O banco deste aparelho não respondeu. Tentar de novo costuma resolver.`,fonteDoPdf:`O PDF precisa baixar a letra uma vez, com internet. Conecte-se e tente de novo.`},armazenamento:{memoriaInstanciaDupla:`O Kobi Gota já está aberto em outra janela, e só uma por vez pode usar o armazenamento definitivo. Feche a outra janela e recarregue esta — o que você escrever aqui até lá não será guardado.`,memoriaNavegadorAntigo:`A versão do Safari deste aparelho ainda não tem o armazenamento definitivo. O que você escrever fica num armazenamento de reserva, que funciona, mas é mais frágil.`,apagarTudoTexto:`Isto remove o banco e as preferências guardados neste aparelho, e não há como desfazer. Desinstalar o app não faz esta limpeza — o navegador guarda os dados mesmo sem o atalho.`},atualizacao:{titulo:`Kobi Gota atualizado`,texto:`Uma versão nova do Kobi Gota foi baixada.`},recursos:{}},qi=`gota_idioma`,T=Ui(xr,Ki);Ct(()=>T);function Ji(){return Vi}function Yi(){Wi(Vi,qi)}var Xi=[{id:`hoje`,get rotulo(){return T.modulos.hoje},icone:`sun`,cor:`#3d7a5f`},{id:`linha`,get rotulo(){return T.modulos.linha},icone:`timeline`,cor:`#b07614`},{id:`evolucao`,get rotulo(){return T.modulos.evolucao},icone:`chart-line`,cor:`#1971c2`},{id:`relatorio`,get rotulo(){return T.modulos.relatorio},icone:`file-report`,cor:`#7048e8`},{id:`remedios`,get rotulo(){return T.modulos.remedios},icone:`pill`,cor:`#3d7a5f`},{id:`pessoas`,get rotulo(){return T.modulos.pessoas},icone:`users`,cor:`#c2255c`},{id:`contatos`,get rotulo(){return T.modulos.contatos},icone:`address-book`,cor:`#1971c2`},{id:`lembretes`,get rotulo(){return T.modulos.lembretes},icone:`calendar-event`,cor:`#b07614`},{id:`orientacoes`,get rotulo(){return T.modulos.orientacoes},icone:`book`,cor:`#3d7a5f`},{id:`glossario`,get rotulo(){return T.modulos.glossario},icone:`vocabulary`,cor:`#b07614`},{id:`ajustes`,get rotulo(){return T.modulos.ajustes},icone:`adjustments`,cor:`#dc3545`},{id:`tutorial`,get rotulo(){return T.modulos.tutorial},icone:`help-circle`,cor:`#0ca678`},{id:`sobre`,get rotulo(){return T.modulos.sobre},icone:`info-circle`,cor:`#6c757d`}],Zi=[`hoje`,`linha`,`evolucao`],Qi=`hoje`,$i=[{id:`tratamento`,get titulo(){return T.secoes.tratamento},itens:[{tipo:`modulo`,id:`remedios`},{tipo:`modulo`,id:`pessoas`},{tipo:`modulo`,id:`relatorio`},{tipo:`modulo`,id:`contatos`},{tipo:`modulo`,id:`lembretes`}]},{id:`saber`,get titulo(){return T.secoes.saber},itens:[{tipo:`modulo`,id:`orientacoes`},{tipo:`modulo`,id:`glossario`}]},{id:`aplicativo`,get titulo(){return T.secoes.aplicativo},itens:[{tipo:`modulo`,id:`ajustes`},{tipo:`modulo`,id:`tutorial`},{tipo:`modulo`,id:`sobre`}]}],ea=new Map(Xi.map(e=>[e.id,e]));function ta(e){return ea.get(e)}function na(e){return e===`home`||Zi.includes(e)}function ra(){return $i.flatMap(e=>e.itens)}function ia(e){return t.features[e]===!0}var aa={success:`circle-check`,danger:`alert-triangle`,warning:`alert-triangle`,neutral:`info-circle`,primary:`sparkles`};function oa(e,...t){let n=Object.assign(document.createElement(`kk-alert`),{variant:e,closable:!0}),r=document.createElement(`kk-icon`);return r.setAttribute(`slot`,`icon`),r.setAttribute(`name`,aa[e]),n.append(r,...t),document.body.append(n),n}function sa(e,t=`success`,n){let r=oa(t,e);r.duration=4e3,r.toast(),t===`danger`?n?.([120,80,120]):t===`warning`&&n?.(160)}function ca(e,t){let n=document.createElement(`strong`);n.textContent=e.titulo;let r=document.createElement(`kk-button`);r.setAttribute(`size`,`small`),r.setAttribute(`variant`,`primary`),r.textContent=e.acao,r.addEventListener(`click`,t),oa(`primary`,n,` ${e.texto} `,r).toast()}var la=`false`,ua=`false`,da=la===`true`,fa=ua===`true`;function pa(e={}){let{immediate:t=!1,onNeedReload:n,onNeedRefresh:r,onOfflineReady:i,onRegistered:a,onRegisteredSW:o,onRegisterError:s}=e,c,l,u,d=async(e=!0)=>{await l,da||u?.()};async function f(){if(`serviceWorker`in navigator){if(c=await Bi(async()=>{let{Workbox:e}=await import(`./workbox-window.prod.es5-Bd17z0YL.js`);return{Workbox:e}},[],import.meta.url).then(({Workbox:e})=>new e(`./sw.js`,{scope:`./`,type:`classic`})).catch(e=>{s?.(e)}),!c)return;if(u=()=>{c?.messageSkipWaiting()},!fa){if(da)c.addEventListener(`activated`,e=>{(e.isUpdate||e.isExternal)&&(n?n():window.location.reload())}),c.addEventListener(`installed`,e=>{e.isUpdate||i?.()});else{let e=!1,t=()=>{e=!0,c?.addEventListener(`controlling`,e=>{e.isUpdate&&(n?n():window.location.reload())}),r?.()};c.addEventListener(`installed`,n=>{n.isUpdate===void 0?n.isExternal===void 0?!e&&i?.():n.isExternal?t():!e&&i?.():n.isUpdate||i?.()}),c.addEventListener(`waiting`,t)}}c.register({immediate:t}).then(e=>{o?o(`./sw.js`,e):a?.(e)}).catch(e=>{s?.(e)})}}return l=f(),d}function ma(){let e=pa({onNeedRefresh(){ca(T.atualizacao,()=>{e(!0)})}})}var ha=`chave-do-aparelho`,ga=`chave-protegida`,_a=6e5,va=32,ya=class extends Error{constructor(){super(`a senha não confere`),this.name=`SenhaErrada`}};function ba(e){return e instanceof Uint8Array||e instanceof ArrayBuffer?new Uint8Array(e):null}async function xa(e,t,n){let r=await crypto.subtle.importKey(`raw`,new TextEncoder().encode(e),`PBKDF2`,!1,[`deriveKey`]);return crypto.subtle.deriveKey({name:`PBKDF2`,hash:`SHA-256`,salt:t.slice(),iterations:n},r,{name:`AES-GCM`,length:256},!1,[`encrypt`,`decrypt`])}async function Sa(e,t){let n=crypto.getRandomValues(new Uint8Array(16)),r=crypto.getRandomValues(new Uint8Array(12)),i=await xa(t,n,_a);return{versao:1,iteracoes:_a,sal:n,iv:r,cifrada:new Uint8Array(await crypto.subtle.encrypt({name:`AES-GCM`,iv:r},i,e.slice()))}}function Ca(e){async function t(){let t=await e.ler(ga);if(t==null)return null;let n=ba(t.sal),r=ba(t.iv),i=ba(t.cifrada);if(n===null||r===null||i===null||typeof t.iteracoes!=`number`)throw Error(`a chave protegida deste aparelho está ilegível`);return{versao:1,iteracoes:t.iteracoes,sal:n,iv:r,cifrada:i}}async function n(){return await t()!==null}async function r(n){if(n.length<6)throw Error(`a senha tem menos de 6 caracteres`);if(await t()!==null)throw Error(`este aparelho já tem senha`);let r=await e.ler(ha),i=ba(r);if(r!=null&&(i===null||i.byteLength!==va))throw Error(`a chave deste aparelho não tem o tamanho certo`);let a=i??crypto.getRandomValues(new Uint8Array(va));return await e.gravar(ga,await Sa(a,n)),i!==null&&await e.apagar(ha),a}async function i(e){let n=await t();if(n===null)throw Error(`este aparelho ainda não tem senha`);let r=await xa(e,n.sal,n.iteracoes),i;try{i=new Uint8Array(await crypto.subtle.decrypt({name:`AES-GCM`,iv:n.iv.slice()},r,n.cifrada.slice()))}catch{throw new ya}if(i.byteLength!==va)throw Error(`a chave protegida deste aparelho não tem o tamanho certo`);return i}async function a(t,n){if(n.length<6)throw Error(`a senha tem menos de 6 caracteres`);let r=await i(t);await e.gravar(ga,await Sa(r,n))}return{temSenha:n,criarSenha:r,abrirComSenha:i,trocarSenha:a}}var wa=`kv`;function Ta(e){let t,n=()=>{t??=new Promise((t,n)=>{let r=indexedDB.open(e,1);r.onupgradeneeded=()=>r.result.createObjectStore(wa),r.onsuccess=()=>t(r.result),r.onerror=()=>n(r.error??Error(`IndexedDB não abriu`))});let n=t;return n.catch(()=>{t===n&&(t=void 0)}),t};return{async ler(e){let t=await n();return new Promise((n,r)=>{let i=t.transaction(wa,`readonly`).objectStore(wa).get(e);i.onsuccess=()=>n(i.result),i.onerror=()=>r(i.error??Error(`leitura do IndexedDB falhou`))})},async gravar(e,t){let r=await n();return new Promise((n,i)=>{let a=r.transaction(wa,`readwrite`);a.objectStore(wa).put(t,e),a.oncomplete=()=>n(),a.onerror=()=>i(a.error??Error(`gravação no IndexedDB falhou`))})},async apagar(e){let t=await n();return new Promise((n,r)=>{let i=t.transaction(wa,`readwrite`);i.objectStore(wa).delete(e),i.oncomplete=()=>n(),i.onerror=()=>r(i.error??Error(`exclusão no IndexedDB falhou`))})},async fechar(){t!==void 0&&((await t.catch(()=>void 0))?.close(),t=void 0)}}}var Ea=Ta(`gota_fallback`),Da=Ca(Ea);function Oa(e){return new Promise(t=>setTimeout(t,e))}var ka=10,Aa=100,ja=`workbox-expiration`,Ma=`cache-entries`;function Na(e,t){return t.startsWith(`${e}_`)||t.startsWith(`${e}-`)}function Pa(){return new URL(`./`,location.href).href}function Fa(e,t){return n=>Na(e,n)||n.endsWith(`-${t}`)}async function Ia(e){let t=await navigator.storage?.getDirectory?.();if(t!==void 0){for(let n=0;n<ka;n++){let n=[];for await(let r of t.keys())Na(e,r)&&n.push(r);if(n.length===0)return;let r=!1;for(let e of n)try{await t.removeEntry(e,{recursive:!0})}catch{r=!0}if(!r)return;await Oa(Aa)}throw Error(`o OPFS do app não saiu`)}}async function La(e,t){let n=await navigator.serviceWorker?.getRegistrations?.()??[];await Promise.all(n.filter(({scope:e})=>e===t).map(e=>e.unregister()));let r=Fa(e,t),i=await globalThis.caches?.keys?.()??[];await Promise.all(i.filter(r).map(e=>caches.delete(e)))}function Ra(e){return new Promise(t=>{let n=indexedDB.deleteDatabase(e);n.onsuccess=()=>t(!0),n.onerror=()=>t(!1),n.onblocked=()=>t(!1)})}async function za(e){for(let t=0;t<ka;t++){let t=(await indexedDB.databases?.()??[]).map(({name:e})=>e).filter(t=>t!==void 0&&Na(e,t));if(t.length===0||(await Promise.all(t.map(Ra))).every(Boolean))return;await Oa(Aa)}throw Error(`o IndexedDB do app não saiu`)}function Ba(e){return new Promise(t=>{let n=indexedDB.open(e);n.onupgradeneeded=()=>n.transaction?.abort(),n.onsuccess=()=>{let e=n.result;e.onversionchange=()=>e.close(),t(e)},n.onerror=()=>t(null)})}async function Va(e){if(!(await indexedDB.databases?.()??[]).some(({name:e})=>e===ja))return 0;let t=await Ba(ja);if(t===null)return 0;try{return t.objectStoreNames.contains(Ma)?await new Promise((n,r)=>{let i=0,a=t.transaction(Ma,`readwrite`),o=a.objectStore(Ma).openCursor();o.onsuccess=()=>{let t=o.result;if(t===null)return;let{cacheName:n}=t.value;typeof n==`string`&&e(n)&&(t.delete(),i+=1),t.continue()},a.oncomplete=()=>n(i),a.onerror=()=>r(a.error??Error(`as datas do cache não saíram`)),a.onabort=()=>r(a.error??Error(`as datas do cache não saíram`))}):0}finally{t.close()}}async function Ha(e,t){let n=Fa(e,t);for(let e=0;e<ka;e++){await Oa(Aa);let e=(await globalThis.caches?.keys?.()??[]).filter(n);await Promise.all(e.map(e=>caches.delete(e)));let t=await Va(n);if(e.length===0&&t===0)return}}function Ua(e,t){let n=[];for(let r=0;r<e.length;r+=1){let i=e.key(r);i!==null&&Na(t,i)&&n.push(i)}for(let t of n)e.removeItem(t)}async function Wa({app:e,fechar:t}){let n=Pa(),r=[t,()=>Ia(e),()=>La(e,n),()=>za(e),()=>Va(Fa(e,n)),()=>Ua(localStorage,e),()=>Ua(sessionStorage,e),()=>Ha(e,n)],i=[];for(let e of r)try{await e()}catch(e){i.push(e)}if(i.length>0)throw AggregateError(i,`parte do ${e} ficou no aparelho`)}function Ga({novoWorker:e,antesDeGravar:t}){let n,r=0,i=new Map,a,o=!1;function s(){if(o)throw Error(`o banco foi fechado`);return n===void 0&&(n=e(),n.addEventListener(`error`,e=>{let t=Error(`worker do banco falhou: ${e.message}`);for(let e of i.values())e.rejeitar(t);i.clear()})),n}let c=!1;function l(){c||(c=!0,document.addEventListener(`visibilitychange`,()=>{document.visibilityState===`hidden`&&n!==void 0&&f({op:`otimizar`}).catch(()=>void 0)}))}function u(e){return a??=new Promise((t,n)=>{l();let r=s();r.addEventListener(`error`,e=>{n(Error(`o worker do banco não subiu: ${e.message||`o script não carregou`}`))},{once:!0}),r.addEventListener(`message`,e=>{let r=e.data;if(`tipo`in r){r.tipo===`pronto`?t({versaoSqlite:r.versaoSqlite,persistente:r.persistente,cifrado:r.cifrado,...r.motivo===void 0?{}:{motivo:r.motivo}}):n(Error(r.erro));return}let a=i.get(r.seq);a!==void 0&&(i.delete(r.seq),r.ok?a.resolver(r.valor):a.rejeitar(Error(r.erro)))});let a={tipo:`abrir`,chave:e};r.postMessage(a)}),a}function d(){o=!0,n?.terminate(),n=void 0,a=void 0;let e=Error(`o banco foi fechado`);for(let t of i.values())t.rejeitar(e);i.clear()}function f(e){return new Promise((t,n)=>{let a=s(),o=++r;i.set(o,{resolver:t,rejeitar:n});let c={seq:o,operacao:e};a.postMessage(c)})}function p(e){return{async todos(){return await f({op:`todos`,store:e})},async obter(t){return await f({op:`obter`,store:e,id:t})},async contar(){return Number(await f({op:`contar`,store:e}))},async salvar(n){return t?.(e),Number(await f({op:`salvar`,store:e,registro:n}))},async excluir(n){t?.(e),await f({op:`excluir`,store:e,id:n})},async substituirTudo(n){t?.(e),await f({op:`substituirTudo`,store:e,registros:n})}}}async function m(e){return t?.(...e.map(e=>e.store)),(await f({op:`salvarLote`,itens:e})).map(Number)}async function ee(e){await f({op:`restaurar`,stores:e})}return{abrirBanco:u,fecharBanco:d,repositorio:p,salvarLote:m,restaurarStores:ee}}var{abrirBanco:Ka,fecharBanco:qa,repositorio:Ja,salvarLote:Ya,restaurarStores:Xa}=Ga({novoWorker:()=>new Worker(new URL(new URL(`worker-CiFpYV7V.js`,import.meta.url).href,``+import.meta.url),{type:`module`})});function Za(){return Wa({app:`gota`,fechar:async()=>{qa(),await Ea.fechar()}})}var E=e=>e??S;function Qa(e){e.preventDefault(),document.querySelector(`#conteudo`)?.focus()}function $a({frases:e,marca:t,logo:n,ano:r,tema:i,atalhos:a,faixa:o}){function s(){let n=e();return x`
      <footer class="rodape">
        <kk-signature>
          <nav class="rodape__links">
            <button class="rodape__link" @click=${()=>ce(`sobre/termos`)}>${n.rodape.termos}</button>
            <button class="rodape__link" @click=${()=>ce(`sobre/privacidade`)}>
              ${n.rodape.privacidade}
            </button>
            <a class="rodape__link" href=${`mailto:${n.sobre.email}?subject=${encodeURIComponent(t)}`}>
              ${n.rodape.contato}
            </a>
          </nav>
          ${r===``?S:x`<span>${n.rodape.direitos(r)}</span>`}
        </kk-signature>
      </footer>
    `}return(t,r,c)=>{let l=e(),u=i.temaAtual()===`escuro`,d=n();return x`
      <a class="pular" href="#conteudo" @click=${Qa}>${l.acoes.pularParaConteudo}</a>

      <header class="barra">
        ${t.voltarPara===void 0?x`<img class="barra__logo" src=${d.src} alt="" width="30" height=${E(d.altura)} />`:x`
              <kk-icon-button
                name="arrow-left"
                label=${l.acoes.voltar}
                @click=${()=>{t.aoVoltar?.()!==!0&&ce(t.voltarPara??`home`)}}
              ></kk-icon-button>
            `}

        <h1 class="barra__titulo">${l.app.nome}</h1>

        <div class="barra__acoes">
          ${t.acoes??S}
          ${a?.()??S}
          <kk-icon-button
            name=${u?`sun`:`moon`}
            label=${l.acoes.tema}
            @click=${()=>{i.alternarTema(),c()}}
          ></kk-icon-button>
        </div>
      </header>

      ${o?.()??S}

      <main class="conteudo" id="conteudo" tabindex="-1">
        ${t.capaPropria===!0||t.titulo===l.app.nome?S:x`<h2 class="conteudo__titulo">${t.titulo}</h2>`}
        ${r}
      </main>

      ${s()}
    `}}var eo=`#ffffff`,to=`#0f1115`;function no(e){let t=()=>document.documentElement.classList.contains(`kk-theme-dark`)?`escuro`:`claro`,n=t=>{let n=t===`escuro`,r=document.documentElement.classList;r.toggle(`kk-theme-dark`,n),r.toggle(`kk-theme-light`,!n),document.querySelector(`meta[name="theme-color"]`)?.setAttribute(`content`,n?to:eo);try{localStorage.setItem(e,t)}catch{}};return{temaAtual:t,aplicarTema:n,alternarTema:()=>{let e=t()===`escuro`?`claro`:`escuro`;return n(e),e}}}var{temaAtual:ro,aplicarTema:io,alternarTema:ao}=no(`gota_tema`),oo=$a({frases:()=>T,marca:`Kobi Gota`,logo:()=>({src:`./icons/kobi-gota.svg`}),ano:{projetos:{loja:{versao:`2.0.11`,build:`2026-12-05T22:09:46.634Z`},bioma:{versao:`2.0.0`,build:`2026-12-08T20:04:22.793Z`},admin:{versao:`2.0.13`,build:`2026-12-08T20:04:22.793Z`},note:{versao:`2.0.7`,build:`2026-12-05T22:25:26.922Z`},ui:{versao:`2.0.27`,build:`2026-12-08T20:02:54.117Z`},dev:{versao:`2.0.26`,build:`2026-12-08T18:15:32.334Z`},corretor:{versao:`2.0.5`,build:`2026-12-05T22:44:30.758Z`},gota:{versao:`0.1.4`,build:`2026-12-05T22:05:59.305Z`},jogos:{versao:`2.0.1`,build:`2026-12-08T00:53:09.933Z`},org:{versao:`2.0.6`,build:`2026-12-05T22:41:29.085Z`},vendas:{versao:`2.0.8`,build:`2026-12-05T22:47:03.933Z`},sql:{versao:`3.54.1`,build:`2026-12-04T20:08:58.000Z`}},componentesUi:96,pacotes:[{nome:`@kobi/admin`,versao:`2.0.13`,caminho:`apps/admin`},{nome:`@kobi/corretor`,versao:`2.0.5`,caminho:`apps/corretor`},{nome:`kobi-dev`,versao:`2.0.26`,caminho:`apps/dev`},{nome:`@kobi/gota`,versao:`0.1.4`,caminho:`apps/gota`},{nome:`@kobi/jogos`,versao:`2.0.1`,caminho:`apps/jogos`},{nome:`@kobi/kobigo`,versao:`2.0.11`,caminho:`apps/kobigo`},{nome:`@kobi/note`,versao:`2.0.7`,caminho:`apps/note`},{nome:`@kobi/org`,versao:`2.0.6`,caminho:`apps/org`},{nome:`@kobi/vendas`,versao:`2.0.8`,caminho:`apps/vendas`},{nome:`@bioma/dicionario`,versao:`2.0.0`,caminho:`packages/dicionario`},{nome:`@kobi/idiomas`,versao:`2.0.0`,caminho:`packages/idiomas`},{nome:`@kobi/kit`,versao:`2.0.27`,caminho:`packages/kit`},{nome:`@bioma/sabores`,versao:`2.0.0`,caminho:`packages/sabores`},{nome:`@bioma/sql`,versao:`3.54.1`,caminho:`packages/sql`},{nome:`@bioma/validacao`,versao:`2.0.0`,caminho:`packages/validacao`},{nome:`@bioma/wasm`,versao:`2.0.0`,caminho:`packages/wasm`}],sementes:{not_anotacao_modelos:7,not_calendario_tipos:6,not_categorias_financeiro:17,not_conexoes_grupos:39,not_criacao_modulos:63,not_cronologia_eventos:645,not_estoque_alimentos:32,not_faq:63,not_guias:15,not_imite_cartoes:89,not_itens_checklist:96,not_kits_checklist:6,not_perguntas:1337,not_personagens:122,not_poesias:261,not_principios:112,not_receitas:4},codigo:{loja:{arquivos:940,linhas:151463,testes:58},admin:{arquivos:82,linhas:23275,testes:11},note:{arquivos:287,linhas:88192,testes:38},org:{arquivos:102,linhas:30308,testes:28},corretor:{arquivos:64,linhas:17965,testes:7},gota:{arquivos:72,linhas:15759,testes:8},vendas:{arquivos:16,linhas:1658,testes:1},jogos:{arquivos:14,linhas:1932,testes:2},dev:{arquivos:44,linhas:13029,testes:20},ui:{arquivos:432,linhas:67191,testes:116},bioma:{arquivos:163,linhas:50225,testes:74}},atividade:{loja:[0,0,0,0,0,0,4,74,73,101,50,11],admin:[5,29,23,23,15,17,12,17,12,18,26,18],note:[13,44,29,45,17,8,1,9,7,13,34,11],org:[0,0,28,47,7,3,0,8,8,13,39,8],corretor:[0,0,0,0,0,0,0,0,0,26,36,7],gota:[0,0,0,0,0,0,0,0,0,0,14,23],vendas:[0,0,0,0,0,0,6,10,9,12,16,8],jogos:[0,0,0,0,0,0,0,0,0,0,0,4],dev:[3,13,22,15,18,26,16,33,24,25,38,21],ui:[9,22,20,26,11,8,2,16,20,22,42,9],bioma:[7,26,45,27,17,25,17,33,38,41,82,39]}}.projetos.gota?.build.slice(0,4)??``,tema:{temaAtual:ro,alternarTema:ao}});function so(){return[...Zi.flatMap(e=>{let t=ta(e);return t===void 0?[]:[{id:e,icone:t.icone,rotulo:t.rotulo}]}),{id:`home`,icone:`layout-grid`,rotulo:T.modulos.mais}]}function co(e){let t=Zi.includes(e)?e:`home`;return Wn`
    <nav class="abas" aria-label=${T.abas.rotulo}>
      ${so().map(e=>Wn`
          <button
            class="abas__aba"
            data-aba=${e.id}
            aria-current=${e.id===t?`page`:`false`}
            @click=${()=>ce(e.id)}
          >
            <kk-icon class="abas__icone" name=${e.icone}></kk-icon>
            <span class="abas__rotulo">${e.rotulo}</span>
          </button>
        `)}
    </nav>
  `}function lo(e,t,n,r){return Wn`${oo(e,t,n)}${co(r)}`}function uo(e,t){return e.filter(e=>!t.has(e.id))}function fo({chave:e,recursos:t,textoDe:n,frases:r}){let i=!1;function a(){try{let t=JSON.parse(localStorage.getItem(e)??`[]`);return new Set(Array.isArray(t)?t.filter(e=>typeof e==`string`):[])}catch{return new Set}}function o(n){try{localStorage.setItem(e,JSON.stringify(t.map(e=>e.id).filter(e=>n.has(e))))}catch{}}function s(e,t,n){return x`
      <li class="novidades__recurso">
        <strong>${t.titulo}</strong>
        <p>${t.texto}</p>
        ${e.rota===void 0?S:x`
              <kk-button size="small" @click=${()=>n(e.rota)}>
                ${r().abrir}
                <kk-icon slot="suffix" name="arrow-right"></kk-icon>
              </kk-button>
            `}
      </li>
    `}async function c(){if(i)return!0;let e=uo(t,a()).filter(({id:e})=>n(e)!==void 0);if(e.length===0||document.querySelector(`kk-dialog[open]`)!==null)return!1;i=!0;try{let t=await Lt(r().titulo,void 0,t=>x`
          <ul class="novidades__lista">
            ${e.map(e=>{let r=n(e.id);return r===void 0?S:s(e,r,t)})}
          </ul>
          <kk-button slot="footer" variant="primary" @click=${()=>t(void 0)}>
            ${r().entendi}
          </kk-button>
        `,{classe:`novidades__dialogo`});o(new Set([...a(),...e.map(({id:e})=>e)])),t!==void 0&&ce(t)}finally{i=!1}return!0}return{mostrarNovidades:c,darTudoComoVistoNaInstalacao:()=>o(new Set(t.map(({id:e})=>e)))}}var{mostrarNovidades:po,darTudoComoVistoNaInstalacao:mo}=fo({chave:`gota_novidades_vistas`,recursos:[],textoDe:e=>T.recursos[e],frases:()=>T.novidades});function ho(e){let t=!ia(e.id);return Wn`
    <button
      class="tile"
      style="--cor: ${e.cor}"
      data-modulo-tile=${e.id}
      ?data-em-breve=${t}
      @click=${()=>ce(e.id)}
    >
      <kk-icon class="tile__icone" name=${e.icone}></kk-icon>
      <span class="tile__rotulo">${e.rotulo}</span>
      ${t?Wn`<span class="tile__selo">${T.emBreve.titulo}</span>`:Kn}
    </button>
  `}function go(e,t){return Wn`
    ${t?Kn:Wn`<hr class="divisor" />`}
    ${e.titulo===void 0?Kn:Wn`<h2 class="secao">${e.titulo}</h2>`}
  `}function _o(){return Wn`
    ${$i.map((e,t)=>{let n=e.itens.map(e=>ta(e.id)).filter(e=>e!==void 0).map(ho);return n.length===0?Kn:Wn`
        ${go(e,t===0)}
        <div class="tiles">${n}</div>
      `})}
  `}async function vo({acoes:e,armazenamento:t},n){if(await Rt(e,{titulo:t.apagarTudoTitulo,texto:t.apagarTudoTexto,rotuloConfirmar:t.apagarTudoConfirmar,variante:`danger`})){try{await n()}catch{sa(t.apagarTudoFalhou,`warning`);return}location.reload()}}function yo(){return vo(T,Za)}var bo=[100,115,130,150],xo={texto:100,movimento:!1,contraste:!1,foco:!1,alvos:!1,espacamento:!1,sublinhar:!1},So=`kk-a11y-`;function Co(e){let t=[];for(let[n,r]of Object.entries(e))r===!0?t.push(`${So}${n}`):typeof r==`number`&&r!==100&&t.push(`kk-a11y-${n}-${r}`);return t}function wo(e,t){let n=null;try{n=JSON.parse(localStorage.getItem(e)??`null`)}catch{}if(typeof n!=`object`||!n)return t;let r=n,i={...t};for(let[e,n]of Object.entries(t)){let t=r[e];typeof n==`boolean`&&typeof t==`boolean`&&(i[e]=t),typeof n==`number`&&bo.includes(t)&&(i[e]=t)}return i}function To(e,t=document.documentElement){for(let e of[...t.classList])e.startsWith(`kk-a11y-`)&&t.classList.remove(e);t.classList.add(...Co(e))}function Eo(e,t){To(t);try{localStorage.setItem(e,JSON.stringify(t))}catch{}}var Do={...xo,vibrar:!1};function Oo(){return typeof navigator<`u`&&typeof navigator.vibrate==`function`}function ko(e){let t=()=>wo(e,Do);return{lerAcessibilidade:t,aplicarAcessibilidade:e=>To(e),mudarAcessibilidade:n=>{let r={...t(),...n};return Eo(e,r),r},vibrar:e=>{!Oo()||!t().vibrar||navigator.vibrate(e)}}}var Ao=ko(`gota_acessibilidade`),{vibrar:jo}=Ao;function Mo(e,t=`success`){sa(e,t,jo)}var{primeiraAbertura:No,desbloquear:Po,reverBoasVindas:Fo,trocarASenha:Io}=Ut({frases:()=>T,cofre:Da,passos:[{id:`bemVindo`,icone:`droplet`,cor:`#3d7a5f`},{id:`remedios`,icone:`pill`,cor:`#b07614`},{id:`diario`,icone:`chart-line`,cor:`#1971c2`},{id:`privado`,icone:`shield-lock`,cor:`#dc3545`},{id:`acessibilidade`,icone:`accessible`,cor:`#0d6efd`}],logo:`./icons/kobi-gota.svg`,cor:`#3d7a5f`,chave:`gota_boasvindas`,rotaDaAcessibilidade:`ajustes/acessibilidade`,apagarTudo:yo,notificar:Mo}),Lo={$code:`pt`,$name:`Português (Brasil)`,$dir:`ltr`,aboutAllRightsReserved:`Todos os direitos reservados.`,aboutContact:`Contato:`,aboutDocuments:`Documentos`,aboutSeeAlso:`Veja também`,aboutVersion:e=>`Vers\xE3o ${e}`,actions:`Ações`,browseFiles:`Escolher arquivos`,calendar:`Calendário`,calendarChooseMonth:`Escolher o mês`,calendarChooseYear:`Escolher o ano`,calendarCollapse:`Mostrar só a semana`,calendarExpand:`Mostrar o mês inteiro`,calendarNextMonth:`Próximo mês`,calendarNextWeek:`Próxima semana`,calendarNextYear:`Próximo ano`,calendarNextYears:`Próximos anos`,calendarPreviousMonth:`Mês anterior`,calendarPreviousWeek:`Semana anterior`,calendarPreviousYear:`Ano anterior`,calendarPreviousYears:`Anos anteriores`,calendarRangeDays:e=>e===1?`1 dia`:`${e} dias`,calendarRangeIncomplete:`Escolha o fim do período.`,calendarTime:`Hora`,calendarWeek:`Semana`,calendarWeekNumber:e=>`Semana ${e}`,cancel:`Cancelar`,carousel:`Carrossel`,clearEntry:`Limpar entrada`,clearFilters:`Limpar filtros`,clearSignature:`Limpar assinatura`,close:`Fechar`,copied:`Copiado`,copy:`Copiar`,currentValue:`Valor atual`,deleteItem:`Excluir registro`,dropFiles:`Solte os arquivos aqui`,editItem:`Editar registro`,editorAlignCenter:`Centralizar`,editorAlignJustify:`Justificar`,editorAlignLeft:`Alinhar à esquerda`,editorAlignRight:`Alinhar à direita`,editorArea:`Área de edição`,editorBackgroundColor:`Cor de fundo`,editorBlockType:`Tipo de bloco`,editorBold:`Negrito`,editorBulletList:`Lista`,editorClearFormat:`Limpar formatação`,editorColorBlue:`Azul`,editorColorCyan:`Ciano`,editorColorDefault:`Padrão`,editorColorGray:`Cinza`,editorColorGreen:`Verde`,editorColorLime:`Limão`,editorColorOrange:`Laranja`,editorColorPink:`Rosa`,editorColorRed:`Vermelho`,editorColorTeal:`Azul-petróleo`,editorColorViolet:`Violeta`,editorColorYellow:`Amarelo`,editorFootnote:`Dica`,editorFootnotePlaceholder:`Texto da nota`,editorFootnoteText:`O texto aparece no rodapé, numerado na leitura.`,editorHeading1:`Título 1`,editorHeading2:`Título 2`,editorHeading3:`Título 3`,editorHeading4:`Título 4`,editorHighlight:`Destaque`,editorHorizontalRule:`Linha horizontal`,editorImage:`Imagem`,editorInsert:`Inserir`,editorItalic:`Itálico`,editorLineBreak:`Quebra de linha`,editorLink:`Link`,editorLinkText:`Endereço do link.`,editorNoColor:`Sem cor`,editorNumberedList:`Lista numerada`,editorParagraph:`Parágrafo`,editorParagraphBordered:`Emoldurado`,editorParagraphColumns:`Duas colunas`,editorParagraphDropCap:`Capitular`,editorParagraphEpigraph:`Epígrafe`,editorParagraphEpigraphSubtitle:`Subtítulo da epígrafe`,editorParagraphFinePrint:`Letra miúda`,editorParagraphFootnotes:`Nota de rodapé`,editorParagraphIndented:`Recuado`,editorParagraphSmallCaps:`Versaletes`,editorParagraphSmallCapsSubtitle:`Subtítulo dos versaletes`,editorParagraphSpaced:`Espaçado`,editorParagraphStyle:`Estilo de parágrafo`,editorPoetry:`Bloco de poesia`,editorPoetryDedication:`Dedicatória`,editorPoetryRefrain:`Refrão`,editorPoetryScripture:`Escritura`,editorPoetrySource:`Fonte`,editorPoetryTheme:`Texto tema`,editorPoetryVerse:`Verso`,editorQuote:`Citação`,editorRedo:`Refazer`,editorSource:`Código-fonte`,editorStrikethrough:`Tachado`,editorTable:`Tabela`,editorTableColumnAfter:`Inserir coluna à direita`,editorTableColumnBefore:`Inserir coluna à esquerda`,editorTableColumnDelete:`Excluir coluna`,editorTableDelete:`Excluir tabela`,editorTableHeader:`Linha de cabeçalho`,editorTableRowAbove:`Inserir linha acima`,editorTableRowBelow:`Inserir linha abaixo`,editorTableRowDelete:`Excluir linha`,editorTableSize:`Tamanho da tabela`,editorTextColor:`Cor do texto`,editorToolbar:`Barra de formatação`,editorTypoDoubleQuotes:`Aspas duplas`,editorTypoEmDash:`Travessão`,editorTypoEnDash:`Meia-risca`,editorTypography:`Tipografia`,editorTypoNbsp:`Espaço inseparável`,editorTypoSingleQuotes:`Aspas simples`,editorUnderline:`Sublinhado`,editorUndo:`Desfazer`,error:`Erro`,finish:`Concluir`,firstPage:`Primeira página`,ganttToday:`Hoje`,goToSlide:(e,t)=>`V\xE1 para o slide ${e} de ${t}`,hidePassword:`Esconder a senha`,alpha:`Alfa`,hsv:`HSV`,hue:`Matiz`,lastPage:`Última página`,loading:`Carregando`,menu:`Menu`,newItem:`Novo registro`,next:`Avançar`,nextPage:`Próxima página`,nextSlide:`Próximo slide`,no:`Não`,noResults:`Nenhum resultado encontrado`,numOptionsSelected:e=>e===0?`Nenhuma opção selecionada`:e===1?`1 opção selecionada`:`${e} op\xE7\xF5es selecionadas`,occupancyFree:`Livres`,occupancyFreeCount:(e,t)=>`${e} de ${t} livres`,occupancyNights:e=>e===1?`1 noite`:`${e} noites`,occupancyToday:`Hoje`,otpCode:`Código de verificação`,otpIncomplete:e=>`Preencha as ${e} casas do c\xF3digo.`,page:e=>`P\xE1gina ${e}`,pagination:`Paginação`,passwordFair:`Razoável`,passwordGood:`Boa`,passwordStrength:`Força da senha`,passwordStrong:`Forte`,passwordWeak:`Fraca`,more:`Mais`,expandAll:`Expandir tudo`,collapseAll:`Recolher tudo`,columns:`Colunas`,exportCsv:`Exportar CSV`,statusOnline:`Online`,statusAway:`Ausente`,statusBusy:`Ocupado`,statusOffline:`Offline`,stepWithError:`etapa com erro`,previous:`Voltar`,previousPage:`Página anterior`,previousSlide:`Slide anterior`,progress:`Progresso`,remove:`Remover`,resize:`Mudar o tamanho`,resultsPerPage:`Registros por página`,sankeyLink:(e,t,n,r)=>`${e} \u2192 ${t}: ${n} (${r} de ${e})`,save:`Salvar`,search:`Pesquisar`,signaturePad:`Assine aqui`,scrollToEnd:`Rolar até o final`,scrollToStart:`Rolar até o início`,selectAColorFromTheScreen:`Selecionar uma cor da tela`,filterColumn:e=>`Filtrar ${e}`,resizeColumn:e=>`Largura da coluna ${e}`,kanbanSelected:e=>e===0?`Nenhum cartão selecionado`:e===1?`1 cartão selecionado`:`${e} cart\xF5es selecionados`,selectAll:`Selecionar tudo`,selectRow:`Selecionar a linha`,showingResults:(e,t,n)=>`Mostrando ${e}\u2013${t} de ${n}`,showPassword:`Mostrar senha`,slideNum:e=>`Slide ${e}`,kanbanCollapse:e=>`Recolher: ${e}`,kanbanExpand:e=>`Abrir: ${e}`,kanbanNowhere:e=>`${e} n\xE3o tem para onde ir.`,kanbanChecklist:(e,t)=>`Checklist: ${e} de ${t} itens feitos`,kanbanPriorityHigh:`Alta`,kanbanPriorityLow:`Baixa`,kanbanPriorityNormal:`Normal`,kanbanPriorityUrgent:`Urgente`,sortableCanceled:e=>`${e} voltou para onde estava.`,sortableDropped:(e,t,n,r)=>`${e} solto na posi\xE7\xE3o ${t} de ${n}${r?` em ${r}`:``}.`,sortableGrabbed:(e,t,n)=>`${e} pego, na posi\xE7\xE3o ${t} de ${n}. Use as setas para mover, Espa\xE7o para soltar e Esc para cancelar.`,sortableMoved:(e,t,n)=>`Posi\xE7\xE3o ${e} de ${t}${n?` em ${n}`:``}.`,sortablePicked:e=>`${e} escolhido. Toque no destino.`,sparklineSummary:(e,t,n)=>`m\xEDnimo ${e}, m\xE1ximo ${t}, \xFAltimo ${n}`,sparklineTristate:(e,t,n)=>`${e} acima, ${t} abaixo, ${n} no zero`,sortAscending:`Ordenar em ordem crescente`,sortClear:`Remover ordenação`,sortDescending:`Ordenar em ordem decrescente`,stepNum:(e,t)=>`Etapa ${e} de ${t}`,toggleColorFormat:`Trocar o formato de cor`,valueMissing:`Preencha este campo.`,yes:`Sim`},Ro={$code:`en`,$name:`English`,$dir:`ltr`,aboutAllRightsReserved:`All rights reserved.`,aboutContact:`Contact:`,aboutDocuments:`Documents`,aboutSeeAlso:`See also`,aboutVersion:e=>`Version ${e}`,actions:`Actions`,alpha:`Alpha`,browseFiles:`Browse files`,calendar:`Calendar`,calendarChooseMonth:`Choose the month`,calendarChooseYear:`Choose the year`,calendarCollapse:`Show only the week`,calendarExpand:`Show the whole month`,calendarNextMonth:`Next month`,calendarNextWeek:`Next week`,calendarNextYear:`Next year`,calendarNextYears:`Next years`,calendarPreviousMonth:`Previous month`,calendarPreviousWeek:`Previous week`,calendarPreviousYear:`Previous year`,calendarPreviousYears:`Previous years`,calendarRangeDays:e=>e===1?`1 day`:`${e} days`,calendarRangeIncomplete:`Choose the end of the range.`,calendarTime:`Time`,calendarWeek:`Week`,calendarWeekNumber:e=>`Week ${e}`,cancel:`Cancel`,carousel:`Carousel`,clearEntry:`Clear entry`,clearFilters:`Clear filters`,clearSignature:`Clear signature`,close:`Close`,copied:`Copied`,copy:`Copy`,currentValue:`Current value`,deleteItem:`Delete item`,dropFiles:`Drop files here`,editItem:`Edit item`,editorAlignCenter:`Align center`,editorAlignJustify:`Justify`,editorAlignLeft:`Align left`,editorAlignRight:`Align right`,editorArea:`Editing area`,editorBackgroundColor:`Background color`,editorBlockType:`Block type`,editorBold:`Bold`,editorBulletList:`Bulleted list`,editorClearFormat:`Clear formatting`,editorColorBlue:`Blue`,editorColorCyan:`Cyan`,editorColorDefault:`Default`,editorColorGray:`Gray`,editorColorGreen:`Green`,editorColorLime:`Lime`,editorColorOrange:`Orange`,editorColorPink:`Pink`,editorColorRed:`Red`,editorColorTeal:`Teal`,editorColorViolet:`Violet`,editorColorYellow:`Yellow`,editorFootnote:`Footnote`,editorFootnotePlaceholder:`Note text`,editorFootnoteText:`The text appears at the foot of the page, numbered when read.`,editorHeading1:`Heading 1`,editorHeading2:`Heading 2`,editorHeading3:`Heading 3`,editorHeading4:`Heading 4`,editorHighlight:`Highlight`,editorHorizontalRule:`Horizontal rule`,editorImage:`Image`,editorInsert:`Insert`,editorItalic:`Italic`,editorLineBreak:`Line break`,editorLink:`Link`,editorLinkText:`Link address.`,editorNoColor:`No color`,editorNumberedList:`Numbered list`,editorParagraph:`Paragraph`,editorParagraphBordered:`Bordered`,editorParagraphColumns:`Two columns`,editorParagraphDropCap:`Drop cap`,editorParagraphEpigraph:`Epigraph`,editorParagraphEpigraphSubtitle:`Epigraph subtitle`,editorParagraphFinePrint:`Fine print`,editorParagraphFootnotes:`Footnotes`,editorParagraphIndented:`Indented`,editorParagraphSmallCaps:`Small caps`,editorParagraphSmallCapsSubtitle:`Small caps subtitle`,editorParagraphSpaced:`Spaced`,editorParagraphStyle:`Paragraph style`,editorPoetry:`Poetry block`,editorPoetryDedication:`Dedication`,editorPoetryRefrain:`Refrain`,editorPoetryScripture:`Scripture`,editorPoetrySource:`Source`,editorPoetryTheme:`Theme text`,editorPoetryVerse:`Verse`,editorQuote:`Quote`,editorRedo:`Redo`,editorSource:`Source code`,editorStrikethrough:`Strikethrough`,editorTable:`Table`,editorTableColumnAfter:`Insert column right`,editorTableColumnBefore:`Insert column left`,editorTableColumnDelete:`Delete column`,editorTableDelete:`Delete table`,editorTableHeader:`Header row`,editorTableRowAbove:`Insert row above`,editorTableRowBelow:`Insert row below`,editorTableRowDelete:`Delete row`,editorTableSize:`Table size`,editorTextColor:`Text color`,editorToolbar:`Formatting toolbar`,editorTypoDoubleQuotes:`Double quotes`,editorTypoEmDash:`Em dash`,editorTypoEnDash:`En dash`,editorTypography:`Typography`,editorTypoNbsp:`Non-breaking space`,editorTypoSingleQuotes:`Single quotes`,editorUnderline:`Underline`,editorUndo:`Undo`,error:`Error`,finish:`Finish`,firstPage:`First page`,ganttToday:`Today`,goToSlide:(e,t)=>`Go to slide ${e} of ${t}`,hidePassword:`Hide password`,hsv:`HSV`,hue:`Hue`,lastPage:`Last page`,loading:`Loading`,menu:`Menu`,newItem:`New item`,next:`Next`,nextPage:`Next page`,nextSlide:`Next slide`,no:`No`,noResults:`No results found`,numOptionsSelected:e=>e===0?`No options selected`:e===1?`1 option selected`:`${e} options selected`,occupancyFree:`Available`,occupancyFreeCount:(e,t)=>`${e} of ${t} available`,occupancyNights:e=>e===1?`1 night`:`${e} nights`,occupancyToday:`Today`,otpCode:`Verification code`,otpIncomplete:e=>`Fill in all ${e} characters of the code.`,page:e=>`Page ${e}`,pagination:`Pagination`,passwordFair:`Fair`,passwordGood:`Good`,passwordStrength:`Password strength`,passwordStrong:`Strong`,passwordWeak:`Weak`,more:`More`,expandAll:`Expand all`,collapseAll:`Collapse all`,columns:`Columns`,exportCsv:`Export CSV`,statusOnline:`Online`,statusAway:`Away`,statusBusy:`Busy`,statusOffline:`Offline`,stepWithError:`step with an error`,previous:`Previous`,previousPage:`Previous page`,previousSlide:`Previous slide`,progress:`Progress`,remove:`Remove`,resize:`Resize`,resultsPerPage:`Results per page`,sankeyLink:(e,t,n,r)=>`${e} \u2192 ${t}: ${n} (${r} of ${e})`,save:`Save`,search:`Search`,signaturePad:`Sign here`,scrollToEnd:`Scroll to end`,scrollToStart:`Scroll to start`,selectAColorFromTheScreen:`Select a color from the screen`,filterColumn:e=>`Filter ${e}`,resizeColumn:e=>`Resize column ${e}`,kanbanSelected:e=>e===0?`No cards selected`:e===1?`1 card selected`:`${e} cards selected`,selectAll:`Select all`,selectRow:`Select row`,showingResults:(e,t,n)=>`Showing ${e}\u2013${t} of ${n}`,showPassword:`Show password`,slideNum:e=>`Slide ${e}`,kanbanCollapse:e=>`Collapse: ${e}`,kanbanExpand:e=>`Expand: ${e}`,kanbanNowhere:e=>`${e} has nowhere to go.`,kanbanChecklist:(e,t)=>`Checklist: ${e} of ${t} items done`,kanbanPriorityHigh:`High`,kanbanPriorityLow:`Low`,kanbanPriorityNormal:`Normal`,kanbanPriorityUrgent:`Urgent`,sortableCanceled:e=>`${e} is back where it was.`,sortableDropped:(e,t,n,r)=>`${e} dropped at position ${t} of ${n}${r?` in ${r}`:``}.`,sortableGrabbed:(e,t,n)=>`${e} grabbed, at position ${t} of ${n}. Use the arrow keys to move, Space to drop and Escape to cancel.`,sortableMoved:(e,t,n)=>`Position ${e} of ${t}${n?` in ${n}`:``}.`,sortablePicked:e=>`${e} picked. Tap the destination.`,sparklineSummary:(e,t,n)=>`minimum ${e}, maximum ${t}, last ${n}`,sparklineTristate:(e,t,n)=>`${e} up, ${t} down, ${n} even`,sortAscending:`Sort ascending`,sortClear:`Clear sorting`,sortDescending:`Sort descending`,stepNum:(e,t)=>`Step ${e} of ${t}`,toggleColorFormat:`Toggle color format`,valueMissing:`Please fill out this field.`,yes:`Yes`};function zo(e=new Date){let t=e instanceof Date?e:new Date(e),n=String(t.getMonth()+1).padStart(2,`0`),r=String(t.getDate()).padStart(2,`0`);return`${t.getFullYear()}-${n}-${r}`}function Bo(e=new Date){let t=e instanceof Date?e:new Date(e),n=String(t.getHours()).padStart(2,`0`),r=String(t.getMinutes()).padStart(2,`0`);return`${zo(t)}T${n}:${r}`}function Vo(e=new Date){return zo(e).slice(0,7)}function Ho(e){if(!/^\d{4}-\d{2}-\d{2}$/.test(e))return!1;let[t=0,n=0,r=0]=e.split(`-`).map(Number),i=new Date(t,n-1,r);return i.getFullYear()===t&&i.getMonth()===n-1&&i.getDate()===r}function Uo(e){return e.slice(0,7)}function Wo(e,t){let[n=0,r=1,i=1]=e.split(`-`).map(Number);return zo(new Date(n,r-1,i+t))}function Go(e,t){let[n=0,r=1,i=1]=e.split(`-`).map(Number);return qo(Vo(new Date(n,r-1+t,1)),i)}function Ko(e,t){return new Date(e,t,0).getDate()}function qo(e,t){let[n=0,r=1]=e.split(`-`).map(Number),i=Math.min(Math.max(1,Math.trunc(t)),Ko(n,r));return`${e}-${String(i).padStart(2,`0`)}`}function Jo(e,t){return Uo(Go(`${e}-01`,t))}function Yo(e,t){if(e===``||t===``)return 0;let[n=0,r=1,i=1]=e.split(`-`).map(Number),[a=0,o=1,s=1]=t.split(`-`).map(Number),c=new Date(a,o-1,s).getTime()-new Date(n,r-1,i).getTime();return Math.round(c/864e5)}var Xo=/[̀-ͯ]/g;function Zo(e){return e.normalize(`NFD`).replace(Xo,``)}function Qo(e){return Zo(e).toLowerCase().trim()}function $o(e){let[t=0,n=1,r=1]=e.split(`-`).map(Number);return new Date(t,n-1,r).getDay()}function es(e,t){return Wo(e,-(($o(e)-t+7)%7))}function ts(e,t){let n=es(e,t);return Array.from({length:7},(e,t)=>Wo(n,t))}function ns(e,t,n=`seis`){let r=es(`${e}-01`,t),i=n===`seis`?6:Math.ceil((Yo(r,qo(e,31))+1)/7);return Array.from({length:i},(e,t)=>Array.from({length:7},(e,n)=>Wo(r,t*7+n)))}function rs(e){let t=e.find(e=>$o(e)===4)??e[0]??`1970-01-01`,n=Number(t.slice(0,4));return{ano:n,semana:Math.floor(Yo(`${n}-01-01`,t)/7)+1}}function is(e){return(e[3]??e[0]??``).slice(0,7)}function as(e){let[t=0,n=1]=e.split(`-`).map(Number);return Array.from({length:Ko(t,n)},(t,n)=>Wo(`${e}-01`,n))}var os=1;function ss(e,t){let n=zo(t);if(e===`dia`)return{de:n,ate:n};if(e===`semana`||e===`agenda`){let e=ts(n,os);return{de:e[0]??n,ate:e[6]??n}}if(e===`mes`){let e=Vo(t);return{de:`${e}-01`,ate:qo(e,31)}}let r=t.getFullYear();return{de:`${r}-01-01`,ate:`${r}-12-31`}}var cs=[`pt-BR`,`en`,`es-ES`];function ls(e){let[t=``,...n]=e.trim().replaceAll(`_`,`-`).split(`-`),r=``,i=``;for(let e of n){if(e.length===1)break;r===``&&i===``&&/^[a-z]{4}$/i.test(e)?r=e[0]?.toUpperCase()+e.slice(1).toLowerCase():i===``&&/^([a-z]{2}|\d{3})$/i.test(e)&&(i=e.toUpperCase())}return{lingua:t.toLowerCase(),escrita:r,regiao:i}}function us(e){let t=e.trim().replaceAll(`_`,`-`).toLowerCase(),n=cs.find(e=>e.toLowerCase()===t);if(n!==void 0)return n;let{lingua:r}=ls(e);return cs.find(e=>e.split(`-`)[0]===r)??`en`}var ds={"pt-BR":`BR`,en:`US`,"es-ES":`ES`},fs=new Set(`AG AS BD BR BS BT BW BZ CA CO DM DO ET GT GU HK HN ID IL IN JM JP KE KH KR LA MH MM MO MT MX MZ NI NP PA PE PH PK PR PT PY SA SG SV TH TT TW UM US VE VI WS YE ZA ZW`.split(` `)),ps=new Set(`AE AF BH DJ DZ EG IQ IR JO KW LY OM QA SD SY`.split(` `)),ms={...Object.fromEntries(`BH DZ EG IL IQ JO KW LY OM QA SA SD SY YE`.split(` `).map(e=>[e,[5,6]])),AF:[4,5],IN:[0],IR:[5],UG:[0]};function hs(e){let{lingua:t,regiao:n}=ls(e),r=us(e),i=n||(r.split(`-`)[0]===t?ds[r]:``);return{primeiro:fs.has(i)?0:ps.has(i)?6:i===`MV`?5:1,fimDeSemana:ms[i]??[6,0]}}var gs={decimal:`,`,milhar:`.`};function _s(e,t,n,r){if(!Number.isFinite(e))return String(e);let i=e<0,a=Math.abs(e),o=Math.round(+`${a}e${n}`),s=Number.isFinite(o)?String(o).padStart(n+1,`0`):a.toFixed(n).replace(`.`,``),c=n===0?s:s.slice(0,-n),l=n===0?``:s.slice(-n);for(;l.length>t&&l.endsWith(`0`);)l=l.slice(0,-1);let u=c.length<(r.agrupamentoMinimo??4)?c:c.replace(/\B(?=(\d{3})+(?!\d))/g,r.milhar),d=l===``?u:`${u}${r.decimal}${l}`;return i&&/[1-9]/.test(d)?`-${d}`:d}var vs=[`B`,`KB`,`MB`,`GB`,`TB`];function ys(e,t=gs){if(!(e>0))return`0 B`;let n=Math.min(Math.floor(Math.log(e)/Math.log(1024)),vs.length-1),r=n===0?0:1;return`${_s(e/1024**n,r,r,t)} ${vs[n]}`}var bs=`\xA0`;function xs(e,t){return e.startsWith(`-`)?`-${t}${e.slice(1)}`:t+e}function Ss(e,t){return`${e}${bs}${t}`}var Cs=(e,t)=>`${String(e).padStart(2,`0`)}:${t}`,ws=(e,t)=>`${e}:${t}`,Ts=e=>e%12||12,Es=(e,t)=>(n,r)=>`${Ts(n)}:${r}${bs}${n<12?e:t}`,Ds=(e,t,n=``)=>e===void 0?``:`${t}${e}${n}`,Os={"pt-BR":{pontuacao:{decimal:`,`,milhar:`.`},porcento:e=>`${e}%`,moeda:{simbolo:`R$`,depois:!1,casas:2,escrever:(e,t)=>`${t} ${e}`},data:(e,t,n)=>`${e}/${t}/${n}`,diaMes:(e,t)=>`${e}/${t}`,hora:Cs,entreDataEHora:`, `,hora12:Es(`AM`,`PM`),hora24:Cs,iniciais:`STQQSSD`,porExtenso:(e,t,n)=>`${e} de ${t} de ${n}`,meses:[`janeiro`,`fevereiro`,`março`,`abril`,`maio`,`junho`,`julho`,`agosto`,`setembro`,`outubro`,`novembro`,`dezembro`],mesesCurtos:[`jan.`,`fev.`,`mar.`,`abr.`,`mai.`,`jun.`,`jul.`,`ago.`,`set.`,`out.`,`nov.`,`dez.`],diasDaSemana:[`segunda-feira`,`terça-feira`,`quarta-feira`,`quinta-feira`,`sexta-feira`,`sábado`,`domingo`],longa:(e,t,n,r)=>`${e}, ${t} de ${n}${Ds(r,` de `)}`,comMes:(e,t,n)=>`${e} de ${t} de ${n}`,mesEAno:(e,t)=>`${e} de ${t}`,faixa:(e,t,n,r)=>`${e} \u2013 ${t} de ${n} de ${r}`},en:{pontuacao:{decimal:`.`,milhar:`,`},porcento:e=>`${e}%`,moeda:{simbolo:`$`,depois:!1,casas:2,escrever:xs},data:(e,t,n)=>`${t}/${e}/${n}`,diaMes:(e,t)=>`${t}/${e}`,hora:Es(`AM`,`PM`),entreDataEHora:`, `,hora12:Es(`AM`,`PM`),hora24:Cs,iniciais:`MTWTFSS`,porExtenso:(e,t,n)=>`${t} ${e}, ${n}`,meses:[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`],mesesCurtos:[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`],diasDaSemana:[`Monday`,`Tuesday`,`Wednesday`,`Thursday`,`Friday`,`Saturday`,`Sunday`],longa:(e,t,n,r)=>`${e}, ${n} ${t}${Ds(r,`, `)}`,comMes:(e,t,n)=>`${t} ${e}, ${n}`,mesEAno:(e,t)=>`${e} ${t}`,faixa:(e,t,n,r)=>`${n} ${e} \u2013 ${t}, ${r}`},"es-ES":{pontuacao:{decimal:`,`,milhar:`.`,agrupamentoMinimo:5},porcento:e=>`${e}${bs}%`,moeda:{simbolo:`€`,depois:!0,casas:2,escrever:Ss},data:(e,t,n)=>`${e}/${t}/${n}`,diaMes:(e,t)=>`${e}/${t}`,hora:ws,entreDataEHora:`, `,hora12:Es(`a.${bs}m.`,`p.${bs}m.`),hora24:ws,iniciais:`LMXJVSD`,porExtenso:(e,t,n)=>`${e} de ${t} de ${n}`,meses:[`enero`,`febrero`,`marzo`,`abril`,`mayo`,`junio`,`julio`,`agosto`,`septiembre`,`octubre`,`noviembre`,`diciembre`],mesesCurtos:[`ene`,`feb`,`mar`,`abr`,`may`,`jun`,`jul`,`ago`,`sept`,`oct`,`nov`,`dic`],diasDaSemana:[`lunes`,`martes`,`miércoles`,`jueves`,`viernes`,`sábado`,`domingo`],longa:(e,t,n,r)=>`${e}, ${t} de ${n}${Ds(r,` de `)}`,comMes:(e,t,n)=>`${e} ${t} ${n}`,mesEAno:(e,t)=>`${e} de ${t}`,mesCurtoEAno:(e,t)=>`${e} ${t}`,faixa:(e,t,n,r)=>`${e}\u2013${t} ${n} ${r}`}};function ks(e){let[t=0,n=1,r=1]=e.split(`-`).map(Number);return[t,n,r]}function As(e){let[t,n,r]=e.split(`-`);return t===void 0||n===void 0||r===void 0?null:[t,n,r.slice(0,2)]}var js=e=>e===void 0||e===0||Number.isNaN(e),Ms=e=>($o(e)+6)%7,Ns=class{constructor(e){this.c=e}c;decimal(e,t,n){return _s(e,t,Math.max(t,n),this.c.pontuacao)}numero(e){return this.decimal(e,0,3)}enxuto(e){return _s(Number(e)||0,0,2,{decimal:this.c.pontuacao.decimal,milhar:``})}porcento(e,t=1,n=0){return this.c.porcento(this.decimal(e,n,t))}comPorcento(e){return this.c.porcento(e)}tamanho(e){return ys(e,this.c.pontuacao)}numeroCom(e,t={}){if(!Number.isFinite(e))return String(e);let n=t.minimoDeCasas??0,r=Math.max(n,t.maximoDeCasas??Math.max(3,n)),i=e;if(t.minimoSignificativo!==void 0||t.maximoSignificativo!==void 0){let a=t.maximoSignificativo??21,o=Math.min(t.minimoSignificativo??1,a);i=Number(e.toPrecision(a));let s=Math.abs(i),c=s===0?1:Math.floor(Math.log10(s))+1;r=Math.max(0,a-c),n=Math.min(r,Math.max(0,o-c))}let{decimal:a,milhar:o,agrupamentoMinimo:s=4}=this.c.pontuacao,c=_s(i,n,r,{decimal:a,milhar:``}),l=c.startsWith(`-`),[u=`0`,d]=(l?c.slice(1):c).split(a),f=u.padStart(t.minimoDeInteiros??1,`0`),p=t.agrupar===!1||f.length<s?f:f.replace(/\B(?=(\d{3})+(?!\d))/g,o);return`${l?`-`:``}${p}${d===void 0?``:`${a}${d}`}`}moeda(){let{simbolo:e,depois:t,casas:n}=this.c.moeda;return{simbolo:e,depois:t,casas:n}}comSimbolo(e,t){return this.c.moeda.escrever(e,t)}dinheiroDeCentavos(e){let{simbolo:t,casas:n}=this.c.moeda;return this.comSimbolo(this.decimal(Number(e??0)/100,n,n),t)}dinheiroNaMoeda(e,t,n=2){return this.comSimbolo(this.decimal(Number(e??0)/100,n,n),t)}campoDeCentavos(e){if(e===void 0||e===0)return``;let{casas:t}=this.c.moeda;return this.decimal(e/100,t,t)}centavosDoCampo(e){let t=Number(e.replace(/\D/g,``));return this.c.moeda.casas===0?t*100:t}mascaraDeDinheiro(e){return this.campoDeCentavos(this.centavosDoCampo(e))}mes(e){return this.c.meses[e-1]??``}mesCurto(e){return this.c.mesesCurtos[e-1]??``}diaDaSemana(e){return this.c.diasDaSemana[e-1]??``}inicial(e){return[...this.c.iniciais][e-1]??``}diaDaSemanaDe(e){return this.diaDaSemana(Ms(e)+1)}inicialDe(e){return this.inicial(Ms(e)+1)}hora(e,t,n=`idioma`){return n===`12`?this.c.hora12(e,t):n===`24`?this.c.hora24(e,t):this.c.hora(e,t)}horaDe(e,{segundos:t=!1,ciclo:n=`idioma`}={}){let r=String(e.getMinutes()).padStart(2,`0`),i=String(e.getSeconds()).padStart(2,`0`);return this.hora(e.getHours(),t?`${r}:${i}`:r,n)}dataDeISO(e){if(e===void 0||e===``)return``;let t=As(e);return t===null?e:this.c.data(t[2],t[1],t[0])}data(e){return js(e)?``:this.dataDeISO(zo(e))}diaMes(e){if(e===void 0||e===``)return``;let t=As(e);return t===null?e:this.c.diaMes(t[2],t[1])}dataHora(e){if(js(e))return``;let t=Bo(e);return this.prazo(t.slice(0,16))}prazo(e,t=`idioma`){if(e===void 0||e===``)return``;let[n=``,r=``]=e.split(`T`),i=this.dataDeISO(n);if(r===``)return i;let[a=`0`,o=`00`]=r.split(`:`);return`${i}${this.c.entreDataEHora}${this.hora(Number(a),o.slice(0,2),t)}`}dataLonga(e,{comAno:t=!1}={}){let[n,r,i]=ks(e),a=this.diaDaSemanaDe(e),o=this.mes(r);return t?this.c.longa(a,i,o,n):this.c.longa(a,i,o)}porExtenso(e){let[t,n,r]=ks(e);return this.c.porExtenso(r,this.mes(n),t)}comMes(e){let[t,n,r]=ks(e);return this.c.comMes(r,this.mesCurto(n),t)}dataComMes(e){return js(e)?``:this.comMes(zo(e))}dataNoEstilo(e,t=`short`){return t===`medium`?this.comMes(e):t===`long`?this.porExtenso(e):t===`full`?this.dataLonga(e,{comAno:!0}):this.dataDeISO(e)}comHora(e,t,n=`idioma`){let[r=`0`,...i]=t.split(`:`);return`${e}${this.c.entreDataEHora}${this.hora(Number(r),i.join(`:`),n)}`}mesEAno(e,t){return this.c.mesEAno(this.mes(t),e)}mesCurtoEAno(e,t){return(this.c.mesCurtoEAno??this.c.mesEAno)(this.mesCurto(t),e)}faixa(e,t){let[n,r,i]=ks(e),[a,o,s]=ks(t);return n===a&&r===o?this.c.faixa(i,s,this.mesCurto(r),n):`${this.comMes(e)} \u2013 ${this.comMes(t)}`}periodo(e,t){if(e===`dia`)return this.dataLonga(zo(t),{comAno:!0});if(e===`semana`||e===`agenda`){let{de:e,ate:n}=ss(`semana`,t);return this.faixa(e,n)}let[n,r]=ks(zo(t));return e===`mes`?this.mesEAno(n,r):String(n)}},Ps=new Map;function Fs(e){let t=us(e),n=Ps.get(t);return n===void 0&&(n=new Ns(Os[t]),Ps.set(t,n)),n}var Is=Fs(`pt-BR`);function Ls(e){return Is.tamanho(e)}function Rs(e){return Is.dataHora(e)}var zs={pt:()=>Bi(()=>import(`./pt-BR.KSNNHFU6-DkLAyEEp.js`),[],import.meta.url),en:()=>Bi(()=>import(`./en.JTZGPPG5-QVWgJaly.js`),[],import.meta.url),es:()=>Bi(()=>import(`./es-ES.UR632WR7-D-MYGx8n.js`),[],import.meta.url)},Bs=`_|-|‐‑|‒|–|—|―|〜|・|,|、|;|:|!|¡|?|¿|.|…|。|·|'‘’‚|‹|›|"“”„|«|»|(|)|[|]|{|}|〈|〉|《|》|「|」|『|』|【|】|§|¶|@|*|/|\\|&|#|%|‰|†|‡|•|′|″|\`|´|^|¯|¨|¸|°|©|®|+|±|÷|×|<|=|>|¬|||¦|~|¤|¢|$|£|¥|฿|₩|₪|€|₱|₴|₹|₺|₽`,Vs=(()=>{let e=new Map;return Bs.split(`|`).forEach((t,n)=>{for(let r of t===`|`?[`|`]:[...t])e.set(r,n)}),e.set(`|`,Bs.split(`|`).indexOf(`|`)),e})(),D={Espaco:0,Pontuacao:1,Simbolo:2,Digito:3,Latina:10,Grega:11,Cirilica:12,Hebraica:13,Arabe:14,Outra:15,Hangul:16,Kana:17,Ideograma:18},Hs=2097152,Us={es:{ñ:[`n`,1]}},Ws={ł:`l`,đ:`d`,ð:`d`,ø:`o`,ı:`i`,ħ:`h`,ŧ:`t`},Gs={ß:`ss`,æ:`ae`,œ:`oe`,ĳ:`ij`},Ks=`абвгґдђѓеєжзѕиіїйјклљмнњопрстћќуўфхцчџшщъыьэюя`,qs=`ءأؤإئا`,Js=`αβγδεζηθικλμνξοπρστυφχψω`,Ys=(()=>{let e={あ:`あかさたなはまやらわがざだばぱぁゃゎ`,い:`いきしちにひみりぎじぢびぴぃゐ`,う:`うくすつぬふむゆるぐずづぶぷぅっゅゔ`,え:`えけせてねへめれげぜでべぺぇゑ`,お:`おこそとのほもよろをごぞどぼぽぉょ`},t=new Map;for(let[n,r]of Object.entries(e))for(let e of r)t.set(e,n);return t})(),Xs=`ぁぃぅぇぉっゃゅょゎゕゖ`,Zs=`あいうえおつやゆよわかけ`,Qs=e=>e!==e.toLowerCase();function $s(e){let t=0;for(;/\p{Nd}/u.test(String.fromCodePoint(e-t-1));)t++;return t%10}var ec=e=>/\p{M}/u.test(e);function tc(e,{lingua:t,numerico:n}){let r=[],i=[],a=[],o=Us[t]??{},s=(e,t)=>e*Hs+t,c=(e,t=0,n=0)=>{r.push(e),i.push(t),a.push(n)},l=e=>{i.length>0&&(i[i.length-1]=(i.at(-1)??0)*1024+(e&1023))},u=[...e.normalize(`NFC`)];for(let e=0;e<u.length;e++){let t=u[e]??``,r=t.codePointAt(0)??0,i=t.toLowerCase(),a=+!!Qs(t);if(t===`ـ`||/[​-‏⁠﻿]/.test(t))continue;if(/\s/u.test(t)){c(s(D.Espaco,r));continue}if(/\p{Nd}/u.test(t)){if(!n){c(s(D.Digito,65536+$s(r)));continue}let t=``;for(;e<u.length&&/\p{Nd}/u.test(u[e]??``);)t+=String($s(u[e]?.codePointAt(0)??48)),e++;e--;let i=t.replace(/^0+(?=\d)/,``);c(s(D.Digito,i.length),0,t.length-i.length);for(let e of i)c(s(D.Digito,65536+Number(e)));continue}let d=o[i];if(d!==void 0){c(s(D.Latina,(d[0].charCodeAt(0)-97)*4+d[1]),0,a);continue}if(r>=44032&&r<=55203){c(s(D.Hangul,r));continue}if(/\p{Script=Han}/u.test(t)){c(s(D.Ideograma,65536+r));continue}let f=Ks.indexOf(i);if(f>=0){c(s(D.Cirilica,f),0,a);continue}if(r>=1569&&r<=1610){let e=qs.indexOf(t);t===`آ`?(c(s(D.Arabe,1575),0),c(s(D.Arabe,1575),qs.indexOf(`ا`))):e>=0?c(s(D.Arabe,1575),e):c(s(D.Arabe,r));continue}let p=Vs.get(t);if(p!==void 0){c(s(D.Pontuacao,p));continue}let m=[...i.normalize(`NFKD`)],ee=i.normalize(`NFD`)===i.normalize(`NFKD`)?0:2,te=m.filter(ec).map(e=>e.codePointAt(0)??0),h=m.filter(e=>!ec(e)),g=te.reduce((e,t)=>e*1024+(t&1023),0);if(h.length===0)for(let e of te)l(e);else h.forEach((t,n)=>{let r=n===0?g:0,i=a+ee,l=nc(t,s,o,u[e-1]),d=+!/[ぁぃぅぇぉっゃゅょゎゕゖァィゥェォッャュョヮヵヶー]/u.test(t),f=/[\u3041-\u3096\u30a1-\u30fa\u30fc]/u.test(t)?d:0;for(let[e,t]of l.entries())c(t,e===0?r:0,i+f)})}return{primario:r,secundario:i,terciario:a}}function nc(e,t,n,r){let i=e.codePointAt(0)??0;if(e>=`a`&&e<=`z`)return[t(D.Latina,(i-97)*4)];if(/\p{Nd}/u.test(e))return[t(D.Digito,65536+$s(i))];let a=n[e];if(a!==void 0)return[t(D.Latina,(a[0].charCodeAt(0)-97)*4+a[1])];let o=Ws[e];if(o!==void 0)return[t(D.Latina,(o.charCodeAt(0)-97)*4)+3];let s=Gs[e];if(s!==void 0)return[...s].map(e=>t(D.Latina,(e.charCodeAt(0)-97)*4));if(/\p{Script=Latin}/u.test(e))return[t(D.Latina,4096+i)];let c=Js.indexOf(e===`ς`?`σ`:e);if(c>=0)return[t(D.Grega,c)];if(/\p{Script=Greek}/u.test(e))return[t(D.Grega,4096+i)];let l=Ks.indexOf(e);if(l>=0)return[t(D.Cirilica,l)];if(/\p{Script=Cyrillic}/u.test(e))return[t(D.Cirilica,4096+i)];if(/\p{Script=Hebrew}/u.test(e))return[t(D.Hebraica,i)];if(/\p{Script=Arabic}/u.test(e))return[t(D.Arabe,i)];if(/[ぁ-ゖァ-ヺー]/u.test(e)){let n=e;if(n===`ー`){let e=(r??``).normalize(`NFD`)[0]??``,i=/[ァ-ヺ]/u.test(e)?String.fromCharCode(e.charCodeAt(0)-96):e,a=Ys.get(i);if(a===void 0)return[t(D.Pontuacao,0)];n=a}/[ァ-ヶ]/u.test(n)&&(n=String.fromCharCode(n.charCodeAt(0)-96));let i=Xs.indexOf(n);return i>=0&&(n=Zs[i]??n),[t(D.Kana,n.charCodeAt(0))]}return/\p{P}/u.test(e)?[t(D.Pontuacao,4096+i)]:/\p{S}/u.test(e)?[t(D.Simbolo,i)]:[t(D.Outra,i)]}var rc=new Map;function ic(e,t){let n=`${t.lingua}\0${+!!t.numerico}\0${e}`,r=rc.get(n);return r===void 0&&(rc.size>2e4&&rc.clear(),r=tc(e,t),rc.set(n,r)),r}function ac(e,t){let n=Math.min(e.length,t.length);for(let r=0;r<n;r++){let n=(e[r]??0)-(t[r]??0);if(n!==0)return n<0?-1:1}return e.length===t.length?0:e.length<t.length?-1:1}function oc(e,t){return e<t?-1:+(e>t)}function sc(e,t,n,r={}){let{lingua:i}=ls(us(e)),a={lingua:i,numerico:r.numerico===!0},o=ic(t,a),s=ic(n,a);return ac(o.primario,s.primario)||ac(o.secundario,s.secundario)||ac(o.terciario,s.terciario)||oc(t,n)}var cc=new Set,lc=new Map,uc,dc=new Map,fc=`ltr`,pc=`en`,mc=typeof MutationObserver<`u`&&typeof document<`u`&&typeof document.documentElement<`u`;mc&&(fc=document.documentElement.dir||`ltr`,pc=document.documentElement.lang||navigator.language,gc(pc),new MutationObserver(()=>{let e=_c(document.documentElement.lang||navigator.language);e===void 0?vc():e.then(vc)}).observe(document.documentElement,{attributes:!0,attributeFilter:[`dir`,`lang`]}));function hc(...e){for(let t of e){let e=t.$code.toLowerCase(),n=lc.get(e);lc.set(e,n?{...n,...t}:t),uc??=t}vc()}function gc(e){_c(e)}function _c(e){let t=ls(e).lingua.toLowerCase();if(lc.has(t))return;let n=zs[t];if(n===void 0)return;let r=dc.get(t);return r===void 0&&(r=n().then(e=>hc(e.default),e=>console.error(`Kobi Kit: os r\xF3tulos de "${t}" n\xE3o chegaram.`,e)),dc.set(t,r)),r}function vc(){mc&&(fc=document.documentElement.dir||`ltr`,pc=document.documentElement.lang||navigator.language,gc(pc));for(let e of cc)e.requestUpdate()}function yc(e){let t=ls(e),n=t.lingua,r=t.regiao.toLowerCase();return n===``?{regional:void 0,idioma:void 0}:{regional:r?lc.get(`${n}-${r}`):void 0,idioma:lc.get(n)}}var bc=class{constructor(e){this.host=e,this.host.addController(this)}host;hostConnected(){cc.add(this.host),this.host.lang&&gc(this.host.lang)}hostDisconnected(){cc.delete(this.host)}dir(){return`${this.host.dir||fc}`.toLowerCase()}lang(){return`${this.host.lang||pc}`.toLowerCase()}exists(e,t){let{includeFallback:n=!1,lang:r=this.lang()}=t??{},{regional:i,idioma:a}=yc(r);return!!(i?.[e]??a?.[e]??(n?uc?.[e]:void 0))}term(e,...t){let{regional:n,idioma:r}=yc(this.lang()),i=n?.[e]??r?.[e]??uc?.[e];return i===void 0?(console.error(`Nenhuma tradu\xE7\xE3o encontrada para: ${String(e)}`),String(e)):typeof i==`function`?i(...t):String(i)}escrita(){return Fs(this.lang())}comparar(e,t,n){return sc(this.lang(),e,t,n)}};hc(Ro);var xc=Ro,Sc,Cc=({a:class extends bc{static#e=Sc=()=>(hc(xc),this)}}.a,Sc());hc(Lo);var wc=b`
  :host {
    display: inline-flex;
  }

  .badge {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: max(12px, 0.75em);
    font-weight: var(--kk-font-weight-semibold);
    letter-spacing: var(--kk-letter-spacing-normal);
    line-height: 1;
    border-radius: var(--kk-border-radius-small);
    border: solid 1px var(--kk-color-neutral-0);
    white-space: nowrap;
    padding: 0.35em 0.6em;
    user-select: none;
    -webkit-user-select: none;
    cursor: inherit;
  }

  /* A cor é a do tema (styles/tema.styles.ts): uma regra para todos os papéis. */
  .badge {
    background-color: var(--kk-tema-bg);
    color: var(--kk-tema-contrast);
  }

  /* Modificador pill */
  .badge--pill {
    border-radius: var(--kk-border-radius-pill);
  }

  /* Modificador pulse */
  .badge--pulse {
    --kk-badge-pulse-color: var(--kk-tema-bg);
    animation: pulse 1.5s infinite;
  }

  @keyframes pulse {
    0% {
      box-shadow: 0 0 0 0 var(--kk-badge-pulse-color);
    }
    70% {
      box-shadow: 0 0 0 0.5rem transparent;
    }
    100% {
      box-shadow: 0 0 0 0 transparent;
    }
  }
`,Tc=[`primary`,`accent`,`success`,`warning`,`danger`,`info`,`inverse`,`secondary`,`neutral`];function Ec(e){return typeof e==`string`&&Tc.includes(e)}function Dc(e,t){if(Ec(e))return e;if(Ec(t))return t}var Oc=b`
  :host([tema='primary']),
  .tema--primary {
    --kk-tema-bg: var(--kk-primary-bg);
    --kk-tema-bg-subtle: var(--kk-primary-bg-subtle);
    --kk-tema-bg-muted: var(--kk-primary-bg-muted);
    --kk-tema-fg: var(--kk-primary-fg);
    --kk-tema-fg-emphasis: var(--kk-primary-fg-emphasis);
    --kk-tema-contrast: var(--kk-primary-contrast);
    --kk-tema-border: var(--kk-primary-border);
  }

  :host([tema='accent']),
  .tema--accent {
    --kk-tema-bg: var(--kk-accent-bg);
    --kk-tema-bg-subtle: var(--kk-accent-bg-subtle);
    --kk-tema-bg-muted: var(--kk-accent-bg-muted);
    --kk-tema-fg: var(--kk-accent-fg);
    --kk-tema-fg-emphasis: var(--kk-accent-fg-emphasis);
    --kk-tema-contrast: var(--kk-accent-contrast);
    --kk-tema-border: var(--kk-accent-border);
  }

  :host([tema='success']),
  .tema--success {
    --kk-tema-bg: var(--kk-success-bg);
    --kk-tema-bg-subtle: var(--kk-success-bg-subtle);
    --kk-tema-bg-muted: var(--kk-success-bg-muted);
    --kk-tema-fg: var(--kk-success-fg);
    --kk-tema-fg-emphasis: var(--kk-success-fg-emphasis);
    --kk-tema-contrast: var(--kk-success-contrast);
    --kk-tema-border: var(--kk-success-border);
  }

  :host([tema='warning']),
  .tema--warning {
    --kk-tema-bg: var(--kk-warning-bg);
    --kk-tema-bg-subtle: var(--kk-warning-bg-subtle);
    --kk-tema-bg-muted: var(--kk-warning-bg-muted);
    --kk-tema-fg: var(--kk-warning-fg);
    --kk-tema-fg-emphasis: var(--kk-warning-fg-emphasis);
    --kk-tema-contrast: var(--kk-warning-contrast);
    --kk-tema-border: var(--kk-warning-border);
  }

  :host([tema='danger']),
  .tema--danger {
    --kk-tema-bg: var(--kk-danger-bg);
    --kk-tema-bg-subtle: var(--kk-danger-bg-subtle);
    --kk-tema-bg-muted: var(--kk-danger-bg-muted);
    --kk-tema-fg: var(--kk-danger-fg);
    --kk-tema-fg-emphasis: var(--kk-danger-fg-emphasis);
    --kk-tema-contrast: var(--kk-danger-contrast);
    --kk-tema-border: var(--kk-danger-border);
  }

  :host([tema='info']),
  .tema--info {
    --kk-tema-bg: var(--kk-info-bg);
    --kk-tema-bg-subtle: var(--kk-info-bg-subtle);
    --kk-tema-bg-muted: var(--kk-info-bg-muted);
    --kk-tema-fg: var(--kk-info-fg);
    --kk-tema-fg-emphasis: var(--kk-info-fg-emphasis);
    --kk-tema-contrast: var(--kk-info-contrast);
    --kk-tema-border: var(--kk-info-border);
  }

  :host([tema='inverse']),
  .tema--inverse {
    --kk-tema-bg: var(--kk-inverse-bg);
    --kk-tema-bg-subtle: var(--kk-inverse-bg-subtle);
    --kk-tema-bg-muted: var(--kk-inverse-bg-muted);
    --kk-tema-fg: var(--kk-inverse-fg);
    --kk-tema-fg-emphasis: var(--kk-inverse-fg-emphasis);
    --kk-tema-contrast: var(--kk-inverse-contrast);
    --kk-tema-border: var(--kk-inverse-border);
  }

  :host([tema='secondary']),
  .tema--secondary {
    --kk-tema-bg: var(--kk-secondary-bg);
    --kk-tema-bg-subtle: var(--kk-secondary-bg-subtle);
    --kk-tema-bg-muted: var(--kk-secondary-bg-muted);
    --kk-tema-fg: var(--kk-secondary-fg);
    --kk-tema-fg-emphasis: var(--kk-secondary-fg-emphasis);
    --kk-tema-contrast: var(--kk-secondary-contrast);
    --kk-tema-border: var(--kk-secondary-border);
  }

  :host([tema='neutral']),
  .tema--neutral {
    --kk-tema-bg: var(--kk-neutral-bg);
    --kk-tema-bg-subtle: var(--kk-neutral-bg-subtle);
    --kk-tema-bg-muted: var(--kk-neutral-bg-muted);
    --kk-tema-fg: var(--kk-neutral-fg);
    --kk-tema-fg-emphasis: var(--kk-neutral-fg-emphasis);
    --kk-tema-contrast: var(--kk-neutral-contrast);
    --kk-tema-border: var(--kk-neutral-border);
  }
`,kc={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Ac=e=>(...t)=>({_$litDirective$:e,values:t}),jc=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,n){this._$Ct=e,this._$AM=t,this._$Ci=n}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}},O=Ac(class extends jc{constructor(e){if(super(e),e.type!==kc.ATTRIBUTE||e.name!==`class`||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return` `+Object.keys(e).filter(t=>e[t]).join(` `)+` `}update(e,[t]){if(this.st===void 0){this.st=new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(` `).split(/\s/).filter(e=>e!==``)));for(let e in t)t[e]&&!this.nt?.has(e)&&this.st.add(e);return this.render(t)}let n=e.element.classList;for(let e of this.st)e in t||(n.remove(e),this.st.delete(e));for(let e in t){let r=!!t[e];r===this.st.has(e)||this.nt?.has(e)||(r?(n.add(e),this.st.add(e)):(n.remove(e),this.st.delete(e)))}return it}}),Mc=b`
  @layer kobi.components {
    :host {
      box-sizing: border-box;
    }

    :host *,
    :host *::before,
    :host *::after {
      box-sizing: inherit;
    }

    [hidden] {
      display: none !important;
    }
  }
`,Nc={attribute:!0,type:String,converter:je,reflect:!1,hasChanged:Me},Pc=(e=Nc,t,n)=>{let{kind:r,metadata:i}=n,a=globalThis.litPropertyMetadata.get(i);if(a===void 0&&globalThis.litPropertyMetadata.set(i,a=new Map),r===`setter`&&((e=Object.create(e)).wrapped=!0),a.set(n.name,e),r===`accessor`){let{name:r}=n;return{set(n){let i=t.get.call(this);t.set.call(this,n),this.requestUpdate(r,i,e,!0,n)},init(t){return t!==void 0&&this.C(r,void 0,e,t),t}}}if(r===`setter`){let{name:r}=n;return function(n){let i=this[r];t.call(this,n),this.requestUpdate(r,i,e,!0,n)}}throw Error(`Unsupported decorator location: `+r)};function k(e){return(t,n)=>typeof n==`object`?Pc(e,t,n):((e,t,n)=>{let r=t.hasOwnProperty(n);return t.constructor.createProperty(n,e),r?Object.getOwnPropertyDescriptor(t,n):void 0})(e,t,n)}function A(e){return k({...e,state:!0,attribute:!1})}var Fc=(e,t,n)=>(n.configurable=!0,n.enumerable=!0,Reflect.decorate&&typeof t!=`object`&&Object.defineProperty(e,t,n),n);function Ic(e,t){return(n,r,i)=>{let a=t=>t.renderRoot?.querySelector(e)??null;if(t){let{get:e,set:t}=typeof r==`object`?n:i??(()=>{let e=Symbol();return{get(){return this[e]},set(t){this[e]=t}}})();return Fc(n,r,{get(){let n=e.call(this);return n===void 0&&(n=a(this),(n!==null||this.hasUpdated)&&t.call(this,n)),n}})}return Fc(n,r,{get(){return a(this)}})}}var Lc=new WeakMap,Rc=(e=`value`)=>(t,n)=>{n.addInitializer(function(){let t={observada:e,destino:String(n.name)},r=Lc.get(this);r?r.push(t):Lc.set(this,[t])})};function zc(e,t,n){let r=Lc.get(e);if(!r)return;let i=e.constructor,a=e;for(let{observada:e,destino:o}of r){let r=i.getPropertyOptions(e);if(t!==(typeof r.attribute==`string`?r.attribute:e))continue;let s=r.converter||je,c=(typeof s==`function`?s:s?.fromAttribute??je.fromAttribute)(n,r.type);a[e]!==c&&(a[o]=c)}}var Bc=new WeakMap;function Vc(e,t){let n=Array.isArray(e)?e:[e],r=t?.waitUntilFirstUpdate??!1;return(e,t)=>{t.addInitializer(function(){let t={propriedades:n,handler:e,esperarPrimeiroRender:r},i=Bc.get(this);i?i.push(t):Bc.set(this,[t])})}}function Hc(e,t){let n=Bc.get(e);if(!n)return;let r=e,i=new Set;for(let a=0;a<10;a++){let a=!1;for(let[o,{propriedades:s,handler:c,esperarPrimeiroRender:l}]of n.entries())if(!l||e.hasUpdated)for(let n of s){if(!t.has(n))continue;let s=`${o}:${n}`;if(i.has(s))continue;let l=t.get(n),u=r[n];l!==u&&(i.add(s),a=!0,c.call(e,l,u))}if(!a)return}}var Uc=[`badInput`,`customError`,`patternMismatch`,`rangeOverflow`,`rangeUnderflow`,`stepMismatch`,`tooLong`,`tooShort`,`typeMismatch`,`valueMissing`];function Wc(e){return{...Object.fromEntries(Uc.map(t=>[t,e[t]===!0])),valid:!Uc.some(t=>e[t])}}var Gc=class{states=void 0;#e;#t=Wc({});#n=``;#r;constructor(e){this.#e=e}get form(){return this.#e.closest(`form`)}get validity(){return this.#t}get validationMessage(){return this.#t.valid?``:this.#n}setFormValue(){}setValidity(e={},t=``,n){this.#t=Wc(e),this.#n=t,this.#r=n}checkValidity(){return this.#t.valid?!0:(this.#e.dispatchEvent(new Event(`invalid`,{cancelable:!0})),!1)}reportValidity(){if(this.#t.valid)return!0;let e=new Event(`invalid`,{cancelable:!0});if(this.#e.dispatchEvent(e)){let e=this.#r;typeof e?.reportValidity==`function`?e.reportValidity():e?.focus()}return!1}};function Kc(e){return typeof e.attachInternals==`function`?e.attachInternals():new Gc(e)}var qc,Jc,Yc,Xc,Zc,Qc,$c,j=class extends (Yc=xt,Jc=[k()],qc=[k()],Yc){constructor(){super(),v(this,`_internals`),y(this,Zc,g(Xc,8,this)),g(Xc,11,this),y(this,Qc,g(Xc,12,this)),g(Xc,15,this),y(this,$c,!1),v(this,`initialReflectedProperties`,new Map),this._internals=Kc(this),Object.entries(this.constructor.dependencies).forEach(([e,t])=>{this.constructor.define(e,t)})}emit(e,t){let n=new CustomEvent(e,{bubbles:!0,cancelable:!1,composed:!0,detail:{},...t});return this.dispatchEvent(n),n}static define(e,t=this,n={}){let r=customElements.get(e);if(!r){try{customElements.define(e,t,n)}catch{customElements.define(e,class extends t{},n)}return}let i=` (unknown version)`,a=i;`version`in t&&t.version&&(i=` v${t.version}`),`version`in r&&r.version&&(a=` v${r.version}`),!(i&&a&&i===a)&&console.warn(`Attempted to register <${e}>${i}, but <${e}>${a} has already been registered.`)}addState(e){this._internals.states&&this._internals.states.add(e.startsWith(`--`)?e:`--${e}`)}removeState(e){this._internals.states&&this._internals.states.delete(e.startsWith(`--`)?e:`--${e}`)}toggleState(e,t){let n=e.startsWith(`--`)?e:`--${e}`;this._internals.states&&(typeof t==`boolean`?t?this._internals.states.add(n):this._internals.states.delete(n):this._internals.states.has(n)?this._internals.states.delete(n):this._internals.states.add(n))}attributeChangedCallback(e,t,n){ie(this,$c)||(this.constructor.elementProperties.forEach((e,t)=>{let n=t;e.reflect&&this[n]!=null&&this.initialReflectedProperties.set(n,this[n])}),ae(this,$c,!0)),zc(this,e,n),super.attributeChangedCallback(e,t,n)}update(e){Hc(this,e),super.update(e)}willUpdate(e){super.willUpdate(e),this.initialReflectedProperties.forEach((t,n)=>{let r=n;e.has(r)&&this[r]==null&&(this[r]=t)})}};Xc=p(Yc),Zc=new WeakMap,Qc=new WeakMap,$c=new WeakMap,_(Xc,4,`dir`,Jc,j,Zc),_(Xc,4,`lang`,qc,j,Qc),h(Xc,j),v(j,`version`,`0.0.0`),v(j,`dependencies`,{});var el,tl,nl,rl,il,al,ol,sl,cl,ll,ul=class extends (il=j,rl=[k({reflect:!0})],nl=[k({reflect:!0})],tl=[k({type:Boolean,reflect:!0})],el=[k({type:Boolean,reflect:!0})],il){constructor(){super(...arguments),y(this,ol,g(al,8,this,``)),g(al,11,this),y(this,sl,g(al,12,this,`primary`)),g(al,15,this),y(this,cl,g(al,16,this,!1)),g(al,19,this),y(this,ll,g(al,20,this,!1)),g(al,23,this)}render(){return x`
      <span
        part="base"
        class=${O({badge:!0,[`tema--${Dc(this.tema,this.variant)??`primary`}`]:!0,"badge--pill":this.pill,"badge--pulse":this.pulse})}
        role="status"
      >
        <slot></slot>
      </span>
    `}};al=p(il),ol=new WeakMap,sl=new WeakMap,cl=new WeakMap,ll=new WeakMap,_(al,4,`tema`,rl,ul,ol),_(al,4,`variant`,nl,ul,sl),_(al,4,`pill`,tl,ul,cl),_(al,4,`pulse`,el,ul,ll),h(al,ul),v(ul,`styles`,[Mc,Oc,wc]);var dl=b`
  :host {
    --kk-about-logo-size: 6rem;

    display: block;
  }

  h2 {
    margin: 0;
  }

  /* ── A capa ─────────────────────────────────────────────────────────────── */

  .cover {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--kk-spacing-x-small);
    padding: var(--kk-spacing-large) var(--kk-spacing-medium);
    border-radius: var(--kk-border-radius-large);
    background-color: var(--kk-color-neutral-100);
    text-align: center;
  }

  /* A medida é pela largura: a figura de um mascote é mais alta do que larga. */
  .cover__logo,
  ::slotted([slot='logo']) {
    inline-size: var(--kk-about-logo-size);
    block-size: auto;
  }

  .cover__name {
    font-size: var(--kk-font-size-x-large);
    font-weight: var(--kk-font-weight-semibold);
  }

  .cover__tagline {
    max-inline-size: 34rem;
    margin: 0;
    line-height: var(--kk-line-height-loose);
  }

  /* ── Os selos e os recursos ─────────────────────────────────────────────── */

  .badges {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: var(--kk-spacing-2x-small);
    margin-block: var(--kk-spacing-medium);
  }

  .badge {
    display: inline-flex;
    align-items: center;
    gap: var(--kk-spacing-3x-small);
    padding: var(--kk-spacing-3x-small) var(--kk-spacing-x-small);
    border: solid var(--kk-panel-border-width) var(--kk-panel-border-color);
    border-radius: var(--kk-border-radius-pill);
    color: var(--kk-color-text-muted);
    font-size: var(--kk-font-size-small);
  }

  .section {
    margin-block: var(--kk-spacing-large) var(--kk-spacing-x-small);
    font-size: var(--kk-font-size-medium);
    font-weight: var(--kk-font-weight-semibold);
  }

  /* Duas colunas mesmo no telefone: são cartões curtos, e uma coluna só alongaria a lista. */
  .features {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--kk-spacing-x-small);
  }

  .feature {
    display: flex;
    flex-direction: column;
    gap: var(--kk-spacing-3x-small);
    padding: var(--kk-spacing-small);
    border: solid var(--kk-panel-border-width) var(--kk-panel-border-color);
    border-radius: var(--kk-border-radius-large);
  }

  /* A cor da área misturada ao texto: o ícone passa no contraste nos dois temas. */
  .feature__icon {
    font-size: var(--kk-font-size-x-large);
    color: color-mix(in oklab, var(--kk-about-feature-color) 70%, var(--kk-color-neutral-1000));
  }

  .feature__title {
    font-size: var(--kk-font-size-small);
    font-weight: var(--kk-font-weight-semibold);
  }

  .feature__text {
    color: var(--kk-color-text-muted);
    font-size: var(--kk-font-size-x-small);
  }

  /* ── Os avisos ──────────────────────────────────────────────────────────── */

  .notice {
    display: flex;
    gap: var(--kk-spacing-small);
    margin-block-start: var(--kk-spacing-large);
    padding: var(--kk-spacing-medium);
    border-radius: var(--kk-border-radius-large);
    background-color: var(--kk-color-neutral-100);
  }

  .notice--button {
    align-items: center;
    inline-size: 100%;
    border: none;
    color: inherit;
    font: inherit;
    text-align: start;
    cursor: pointer;
  }

  .notice--button:focus-visible,
  .row:focus-visible {
    outline: var(--kk-focus-ring);
    outline-offset: var(--kk-focus-ring-offset);
  }

  .notice__icon {
    flex: none;
    font-size: var(--kk-font-size-2x-large);
    color: var(--kk-primary-fg);
  }

  .notice__body p {
    margin-block: var(--kk-spacing-3x-small) 0;
    color: var(--kk-color-text-muted);
    font-size: var(--kk-font-size-small);
  }

  /* ── As linhas (ações e documentos) ─────────────────────────────────────── */

  .rows {
    display: flex;
    flex-direction: column;
    overflow: hidden;
    border: solid var(--kk-panel-border-width) var(--kk-panel-border-color);
    border-radius: var(--kk-border-radius-large);
  }

  .actions {
    margin-block-start: var(--kk-spacing-large);
  }

  .row {
    display: flex;
    align-items: center;
    gap: var(--kk-spacing-small);
    inline-size: 100%;
    min-block-size: 3rem;
    padding: var(--kk-spacing-x-small) var(--kk-spacing-medium);
    border: none;
    border-block-end: solid var(--kk-panel-border-width) var(--kk-panel-border-color);
    background: none;
    color: inherit;
    font: inherit;
    text-align: start;
    cursor: pointer;
  }

  .row:last-child {
    border-block-end: none;
  }

  @media (hover: hover) {
    .row:hover {
      background-color: var(--kk-color-neutral-50);
    }
  }

  .row__icon {
    flex: none;
    font-size: var(--kk-font-size-large);
    color: var(--kk-primary-fg);
  }

  .row__label {
    flex: 1;
  }

  .row__arrow {
    flex: none;
    margin-inline-start: auto;
    color: var(--kk-color-text-muted);
  }

  .row--danger,
  .row--danger .row__icon {
    color: var(--kk-danger-fg);
  }

  /* ── O pé ───────────────────────────────────────────────────────────────── */

  .legal,
  .contact {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: var(--kk-spacing-3x-small);
    margin-block: var(--kk-spacing-large) 0;
    color: var(--kk-color-text-muted);
    font-size: var(--kk-font-size-small);
    text-align: center;
  }

  .contact {
    margin-block-start: var(--kk-spacing-x-small);
  }

  .contact a {
    color: var(--kk-primary-fg);
  }

  /* ── O documento ────────────────────────────────────────────────────────── */

  .doc {
    line-height: var(--kk-line-height-loose);
  }

  .doc__subtitle {
    margin-block: 0 var(--kk-spacing-large);
    color: var(--kk-color-text-muted);
    font-size: var(--kk-font-size-small);
  }

  .doc__heading {
    margin-block: var(--kk-spacing-large) var(--kk-spacing-x-small);
    font-size: var(--kk-font-size-large);
    font-weight: var(--kk-font-weight-semibold);
  }

  .doc p {
    margin-block: 0 var(--kk-spacing-small);
  }

  .doc__list {
    margin-block: 0 var(--kk-spacing-small);
    padding-inline-start: var(--kk-spacing-large);
  }

  .doc__list li {
    margin-block-end: var(--kk-spacing-2x-small);
  }

  .doc__definitions {
    margin: 0;
  }

  .doc__definition {
    display: flex;
    flex-wrap: wrap;
    gap: var(--kk-spacing-3x-small);
    padding-block: var(--kk-spacing-2x-small);
    border-block-end: solid var(--kk-panel-border-width) var(--kk-panel-border-color);
  }

  .doc__definition:last-child {
    border-block-end: 0;
  }

  .doc__definition dt {
    min-inline-size: 10rem;
    font-weight: var(--kk-font-weight-semibold);
  }

  .doc__definition dd {
    flex: 1;
    min-inline-size: 12rem;
    margin: 0;
    color: var(--kk-color-text-muted);
  }

  /* A tabela e o texto de licença rolam sozinhos: a página nunca rola na horizontal. */
  .doc__scroll {
    overflow-x: auto;
    margin-block-end: var(--kk-spacing-small);
  }

  .doc__table {
    inline-size: 100%;
    border-collapse: collapse;
    font-size: var(--kk-font-size-small);
  }

  .doc__table th,
  .doc__table td {
    padding: var(--kk-spacing-2x-small) var(--kk-spacing-x-small);
    border-block-end: solid var(--kk-panel-border-width) var(--kk-panel-border-color);
    text-align: start;
    vertical-align: top;
  }

  .doc__table th {
    color: var(--kk-color-text-muted);
    font-weight: var(--kk-font-weight-semibold);
  }

  .doc__code {
    overflow-x: auto;
    margin-block: 0 var(--kk-spacing-medium);
    padding: var(--kk-spacing-small);
    border-radius: var(--kk-border-radius-medium);
    background-color: var(--kk-color-neutral-100);
    font-family: var(--kk-font-mono);
    font-size: var(--kk-font-size-x-small);
    line-height: var(--kk-line-height-normal);
    white-space: pre-wrap;
  }

  .doc__see {
    margin-block-start: var(--kk-spacing-large);
  }
`,fl=class{host;slotNames=[];constructor(e,...t){this.host=e,e.addController(this),this.slotNames=t}hasDefaultSlot(){return[...this.host.childNodes].some(e=>{if(e.nodeType===e.TEXT_NODE&&e.textContent.trim()!==``)return!0;if(e.nodeType===e.ELEMENT_NODE){let t=e;if(t.tagName.toLowerCase()===`kk-visually-hidden`)return!1;if(!t.hasAttribute(`slot`))return!0}return!1})}hasNamedSlot(e){return this.host.querySelector(`:scope > [slot="${e}"]`)!==null}test(e){return e===`[default]`?this.hasDefaultSlot():this.hasNamedSlot(e)}hostConnected(){this.host.shadowRoot.addEventListener(`slotchange`,this.handleSlotChange)}hostDisconnected(){this.host.shadowRoot.removeEventListener(`slotchange`,this.handleSlotChange)}handleSlotChange=e=>{let t=e.target;(this.slotNames.includes(`[default]`)&&!t.name||t.name&&this.slotNames.includes(t.name))&&this.host.requestUpdate()}},{I:pl}=vt,ml=(e,t)=>t===void 0?e?._$litType$!==void 0:e?._$litType$===t,hl=e=>e.strings===void 0,gl={},_l=(e,t=gl)=>e._$AH=t,vl=b`
  :host {
    display: inline-block;
    width: 1em;
    height: 1em;
    box-sizing: content-box !important;
  }

  svg {
    display: block;
    height: 100%;
    width: 100%;
  }
`,yl={name:`default`,resolver:(e,t)=>a(`assets/icons/${t}/${e}.svg`)},bl=[`bandeiras`,`pagamentos`,`social`].map(e=>({name:e,resolver:t=>a(`assets/${e}/${t}.svg`)})),xl={caret:`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"> <path d="M6 9l6 6l6 -6" /> </svg>
  `,"chevron-down":`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"> <path d="M6 9l6 6l6 -6" /> </svg>
  `,"chevron-left":`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"> <path d="M15 6l-6 6l6 6" /> </svg>
  `,"chevron-right":`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"> <path d="M9 6l6 6l-6 6" /> </svg>
  `,calendar:`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"> <path d="M4 7a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12" /> <path d="M16 3v4" /> <path d="M8 3v4" /> <path d="M4 11h16" /> <path d="M11 15h1" /> <path d="M12 15v3" /> </svg>
  `,copy:`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"> <path d="M7 9.667a2.667 2.667 0 0 1 2.667 -2.667h8.666a2.667 2.667 0 0 1 2.667 2.667v8.666a2.667 2.667 0 0 1 -2.667 2.667h-8.666a2.667 2.667 0 0 1 -2.667 -2.667l0 -8.666" /> <path d="M4.012 16.737a2.005 2.005 0 0 1 -1.012 -1.737v-10c0 -1.1 .9 -2 2 -2h10c.75 0 1.158 .385 1.5 1" /> </svg>
  `,eye:`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"> <path d="M10 12a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" /> <path d="M21 12c-2.4 4 -5.4 6 -9 6c-3.6 0 -6.6 -2 -9 -6c2.4 -4 5.4 -6 9 -6c3.6 0 6.6 2 9 6" /> </svg>
  `,"eye-off":`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"> <path d="M10.585 10.587a2 2 0 0 0 2.829 2.828" /> <path d="M16.681 16.673a8.717 8.717 0 0 1 -4.681 1.327c-3.6 0 -6.6 -2 -9 -6c1.272 -2.12 2.712 -3.678 4.32 -4.674m2.86 -1.146a9.055 9.055 0 0 1 1.82 -.18c3.6 0 6.6 2 9 6c-.666 1.11 -1.379 2.067 -2.138 2.87" /> <path d="M3 3l18 18" /> </svg>
  `,"color-picker":`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"> <path d="M11 7l6 6" /> <path d="M4 16l11.7 -11.7a1 1 0 0 1 1.4 0l2.6 2.6a1 1 0 0 1 0 1.4l-11.7 11.7h-4v-4" /> </svg>
  `,menu:`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"> <path d="M4 6l16 0" /> <path d="M4 12l16 0" /> <path d="M4 18l16 0" /> </svg>
  `,"grip-vertical":`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"> <path d="M8 5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" /> <path d="M8 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" /> <path d="M8 19a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" /> <path d="M14 5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" /> <path d="M14 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" /> <path d="M14 19a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" /> </svg>
  `,user:`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"> <path d="M12 2a5 5 0 1 1 -5 5l.005 -.217a5 5 0 0 1 4.995 -4.783z" /> <path d="M14 14a5 5 0 0 1 5 5v1a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2v-1a5 5 0 0 1 5 -5h4z" /> </svg>
  `,"player-play":`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"> <path d="M6 4v16a1 1 0 0 0 1.524 .852l13 -8a1 1 0 0 0 0 -1.704l-13 -8a1 1 0 0 0 -1.524 .852z" /> </svg>
  `,"player-pause":`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"> <path d="M9 4h-2a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h2a2 2 0 0 0 2 -2v-12a2 2 0 0 0 -2 -2z" /> <path d="M17 4h-2a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h2a2 2 0 0 0 2 -2v-12a2 2 0 0 0 -2 -2z" /> </svg>
  `,star:`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"> <path d="M8.243 7.34l-6.38 .925l-.113 .023a1 1 0 0 0 -.44 1.684l4.622 4.499l-1.09 6.355l-.013 .11a1 1 0 0 0 1.464 .944l5.706 -3l5.693 3l.1 .046a1 1 0 0 0 1.352 -1.1l-1.091 -6.355l4.624 -4.5l.078 -.085a1 1 0 0 0 -.633 -1.62l-6.38 -.926l-2.852 -5.78a1 1 0 0 0 -1.794 0l-2.853 5.78z" /> </svg>
  `,x:`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"> <path d="M18 6l-12 12" /> <path d="M6 6l12 12" /> </svg>
  `,"circle-x":`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"> <path d="M17 3.34a10 10 0 1 1 -14.995 8.984l-.005 -.324l.005 -.324a10 10 0 0 1 14.995 -8.336zm-6.489 5.8a1 1 0 0 0 -1.218 1.567l1.292 1.293l-1.292 1.293l-.083 .094a1 1 0 0 0 1.497 1.32l1.293 -1.292l1.293 1.292l.094 .083a1 1 0 0 0 1.32 -1.497l-1.292 -1.293l1.292 -1.293l.083 -.094a1 1 0 0 0 -1.497 -1.32l-1.293 1.292l-1.293 -1.292l-.094 -.083z" /> </svg>
  `,check:`
    <svg part="checked-icon" class="checkbox__icon" viewBox="0 0 16 16">
      <g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" stroke-linecap="round">
        <g stroke="currentColor">
          <g transform="translate(3.428571, 3.428571)">
            <path d="M0,5.71428571 L3.42857143,9.14285714"></path>
            <path d="M9.14285714,0 L3.42857143,9.14285714"></path>
          </g>
        </g>
      </g>
    </svg>
  `,indeterminate:`
    <svg part="indeterminate-icon" class="checkbox__icon" viewBox="0 0 16 16">
      <g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" stroke-linecap="round">
        <g stroke="currentColor" stroke-width="2">
          <g transform="translate(2.285714, 6.857143)">
            <path d="M10.2857143,1.14285714 L1.14285714,1.14285714"></path>
          </g>
        </g>
      </g>
    </svg>
  `,radio:`
    <svg part="checked-icon" class="radio__icon" viewBox="0 0 16 16">
      <g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
        <g fill="currentColor">
          <circle cx="8" cy="8" r="3.42857143"></circle>
        </g>
      </g>
    </svg>
  `},Sl=[yl,{name:`system`,resolver:e=>e in xl?`data:image/svg+xml,${encodeURIComponent(xl[e])}`:``},...bl],Cl=[];function wl(e){Cl.push(e)}function Tl(e){Cl=Cl.filter(t=>t!==e)}function El(e){return Sl.find(t=>t.name===e)}var Dl=Symbol(),Ol=Symbol(),kl,Al=new Map,jl,Ml,Nl,Pl,Fl,Il,Ll,Rl,zl,Bl,Vl,Hl,Ul,Wl,Gl,Kl,ql=class extends (zl=j,Rl=[A()],Ll=[k({reflect:!0})],Il=[k()],Fl=[k()],Pl=[k({reflect:!0})],Nl=[k({reflect:!0})],Ml=[Vc(`label`)],jl=[Vc([`name`,`src`,`library`,`variant`])],zl){constructor(){super(...arguments),g(Bl,5,this),v(this,`initialRender`,!1),y(this,Vl,g(Bl,8,this,null)),g(Bl,11,this),y(this,Hl,g(Bl,12,this)),g(Bl,15,this),y(this,Ul,g(Bl,16,this)),g(Bl,19,this),y(this,Wl,g(Bl,20,this,``)),g(Bl,23,this),y(this,Gl,g(Bl,24,this,`default`)),g(Bl,27,this),y(this,Kl,g(Bl,28,this,`outline`)),g(Bl,31,this)}async resolveIcon(e,t){let n;if(t?.spriteSheet)return this.svg=x`<svg part="svg">
        <use part="use" href="${e}"></use>
      </svg>`,this.svg;try{if(n=await fetch(e,{mode:`cors`}),!n.ok)return n.status===410?Dl:Ol}catch{return Ol}try{let e=document.createElement(`div`);e.innerHTML=await n.text();let t=e.firstElementChild;if(t?.tagName?.toLowerCase()!==`svg`)return Dl;kl||=new DOMParser;let r=kl.parseFromString(t.outerHTML,`text/html`).body.querySelector(`svg`);return r?(r.part.add(`svg`),document.adoptNode(r)):Dl}catch{return Dl}}connectedCallback(){super.connectedCallback(),wl(this)}firstUpdated(){this.initialRender=!0,this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),Tl(this)}getIconSource(){let e=El(this.library);return this.name&&e?{url:e.resolver(this.name,this.variant),fromLibrary:!0}:{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label==`string`&&this.label.length>0?(this.setAttribute(`role`,`img`),this.setAttribute(`aria-label`,this.label),this.removeAttribute(`aria-hidden`)):(this.removeAttribute(`role`),this.removeAttribute(`aria-label`),this.setAttribute(`aria-hidden`,`true`))}async setIcon(){let{url:e,fromLibrary:t}=this.getIconSource(),n=t?El(this.library):void 0;if(!e){this.svg=null;return}let r=Al.get(e);if(r||(r=this.resolveIcon(e,n),Al.set(e,r)),!this.initialRender)return;let i=await r;if(i===Ol&&Al.delete(e),e===this.getIconSource().url){if(ml(i)){if(this.svg=i,n){await this.updateComplete;let e=this.shadowRoot.querySelector(`[part='svg']`);typeof n.mutator==`function`&&e&&n.mutator(e)}return}switch(i){case Ol:case Dl:this.svg=null,this.emit(`kk-error`);break;default:this.svg=i.cloneNode(!0),n?.mutator?.(this.svg),this.emit(`kk-load`)}}}render(){return this.svg}};Bl=p(zl),Vl=new WeakMap,Hl=new WeakMap,Ul=new WeakMap,Wl=new WeakMap,Gl=new WeakMap,Kl=new WeakMap,_(Bl,4,`svg`,Rl,ql,Vl),_(Bl,4,`name`,Ll,ql,Hl),_(Bl,4,`src`,Il,ql,Ul),_(Bl,4,`label`,Fl,ql,Wl),_(Bl,4,`library`,Pl,ql,Gl),_(Bl,4,`variant`,Nl,ql,Kl),_(Bl,1,`handleLabelChange`,Ml,ql),_(Bl,1,`setIcon`,jl,ql),h(Bl,ql),v(ql,`styles`,[Mc,vl]);var Jl,Yl,Xl,Zl,Ql,$l,eu,tu,nu,ru,iu,au,ou,su,cu,lu,M,uu,du,fu,pu,mu,hu,gu,_u,vu,yu,bu,xu,Su,Cu,wu,Tu=class extends (lu=j,cu=[k()],su=[k()],ou=[k()],au=[k()],iu=[k()],ru=[k()],nu=[k()],tu=[k()],eu=[k({attribute:`features-label`})],$l=[k({attribute:!1})],Ql=[k({attribute:!1})],Zl=[k({attribute:!1})],Xl=[k({attribute:!1})],Yl=[k({attribute:!1})],Jl=[k({attribute:!1})],lu){constructor(){super(...arguments),v(this,`localize`,new Cc(this)),v(this,`hasSlotController`,new fl(this,`logo`,`name`)),y(this,uu,g(M,8,this,``)),g(M,11,this),y(this,du,g(M,12,this,``)),g(M,15,this),y(this,fu,g(M,16,this,``)),g(M,19,this),y(this,pu,g(M,20,this,``)),g(M,23,this),y(this,mu,g(M,24,this,``)),g(M,27,this),y(this,hu,g(M,28,this,``)),g(M,31,this),y(this,gu,g(M,32,this,``)),g(M,35,this),y(this,_u,g(M,36,this,``)),g(M,39,this),y(this,vu,g(M,40,this,``)),g(M,43,this),y(this,yu,g(M,44,this,[])),g(M,47,this),y(this,bu,g(M,48,this,[])),g(M,51,this),y(this,xu,g(M,52,this,[])),g(M,55,this),y(this,Su,g(M,56,this,[])),g(M,59,this),y(this,Cu,g(M,60,this,[])),g(M,63,this),y(this,wu,g(M,64,this,null)),g(M,67,this)}escolher(e,t){this.emit(`kk-about-select`,{detail:{kind:e,id:t}})}seta(){return x`<kk-icon class="row__arrow" name=${this.localize.dir()===`rtl`?`chevron-left`:`chevron-right`}
      library="system"></kk-icon>`}linhaDeDocumento(e){return x`<button class="row" type="button" data-document=${e.id} @click=${()=>this.escolher(`document`,e.id)}>
      <kk-icon class="row__icon" name=${e.icon}></kk-icon>
      <span class="row__label">${e.title}</span>
      ${this.seta()}
    </button>`}trechos(e){return x`${e.map(e=>e.strong===!0?x`<strong>${e.text}</strong>`:e.text)}`}bloco(e){switch(e.type){case`heading`:return x`<h2 class="doc__heading">${e.text}</h2>`;case`paragraph`:return x`<p>${this.trechos(e.parts)}</p>`;case`list`:return x`<ul class="doc__list">${e.items.map(e=>x`<li>${this.trechos(e)}</li>`)}</ul>`;case`definitions`:return x`<dl class="doc__definitions">
          ${e.items.map(e=>x`<div class="doc__definition">
              <dt>${e.term}</dt>
              <dd>${e.text}</dd>
            </div>`)}
        </dl>`;case`table`:return x`<div class="doc__scroll">
          <table class="doc__table">
            <thead>
              <tr>${e.columns.map(e=>x`<th>${e}</th>`)}</tr>
            </thead>
            <tbody>
              ${e.rows.map(e=>x`<tr>${e.map(e=>x`<td>${e}</td>`)}</tr>`)}
            </tbody>
          </table>
        </div>`;case`code`:return x`<pre class="doc__code">${e.text}</pre>`;case`see`:{let t=e.documents.map(e=>this.documents.find(t=>t.id===e)).filter(e=>e!==void 0);return t.length===0?S:x`<nav class="doc__see" aria-label=${this.localize.term(`aboutSeeAlso`)}>
          <h2 class="doc__heading">${this.localize.term(`aboutSeeAlso`)}</h2>
          <div class="rows">${t.map(e=>this.linhaDeDocumento(e))}</div>
        </nav>`}}}renderDocumento(e){return x`<article part="document" class="doc">
      ${e.subtitle===``?S:x`<p class="doc__subtitle">${e.subtitle}</p>`}
      ${e.blocks.map(e=>this.bloco(e))}
    </article>`}renderCapa(){return x`<section part="cover" class="cover">
      ${this.logo!==``||this.hasSlotController.test(`logo`)?x`<slot name="logo"><img class="cover__logo" src=${this.logo} alt="" /></slot>`:S}
      <h2 class="cover__name"><slot name="name">${this.name}</slot></h2>
      ${this.version===``?S:x`<kk-badge class="cover__version" variant="primary" pill>${this.localize.term(`aboutVersion`,this.version)}</kk-badge>`}
      ${this.tagline===``?S:x`<p class="cover__tagline">${this.tagline}</p>`}
    </section>`}renderAviso(e){let t=x`<kk-icon class="notice__icon" name=${e.icon}></kk-icon>
      <div class="notice__body">
        <strong>${e.title}</strong>
        <p>${e.text}</p>
      </div>`,n=e.id;return n===void 0?x`<div class="notice">${t}</div>`:x`<button class="notice notice--button" type="button" data-notice=${n} @click=${()=>this.escolher(`notice`,n)}>
          ${t} ${this.seta()}
        </button>`}renderAcao(e){return x`<button
      class=${e.danger===!0?`row row--danger`:`row`}
      type="button"
      data-action=${e.id}
      @click=${()=>this.escolher(`action`,e.id)}
    >
      <kk-icon class="row__icon" name=${e.icon}></kk-icon>
      <span class="row__label">${e.label}</span>
      ${e.badge===void 0?S:x`<kk-badge variant=${e.badge.variant} pill>${e.badge.label}</kk-badge>`}
      ${this.seta()}
    </button>`}renderLegal(){return this.author===``?S:x`<p part="legal" class="legal">© ${[this.year,this.author].filter(e=>e!==``).join(` `)}. ${this.license===``?this.localize.term(`aboutAllRightsReserved`):this.license}</p>`}render(){return this.document===null?x`
      ${this.renderCapa()}
      ${this.badges.length===0?S:x`<div part="badges" class="badges">
            ${this.badges.map(e=>x`<span class="badge"><kk-icon name=${e.icon}></kk-icon>${e.label}</span>`)}
          </div>`}
      ${this.features.length===0?S:x`${this.featuresLabel===``?S:x`<h2 class="section">${this.featuresLabel}</h2>`}
            <div part="features" class="features">
              ${this.features.map(e=>x`<div class="feature" style="--kk-about-feature-color: ${e.color}">
                  <kk-icon class="feature__icon" name=${e.icon}></kk-icon>
                  <span class="feature__title">${e.title}</span>
                  <span class="feature__text">${e.text}</span>
                </div>`)}
            </div>`}
      ${this.notices.map(e=>this.renderAviso(e))}
      <slot></slot>
      ${this.actions.length===0?S:x`<div part="actions" class="rows actions">${this.actions.map(e=>this.renderAcao(e))}</div>`}
      ${this.documents.length===0?S:x`<h2 class="section">${this.localize.term(`aboutDocuments`)}</h2>
            <div part="documents" class="rows">${this.documents.map(e=>this.linhaDeDocumento(e))}</div>`}
      ${this.renderLegal()}
      ${this.email===``?S:x`<p class="contact">
            <kk-icon name="mail"></kk-icon>
            ${this.localize.term(`aboutContact`)}
            <a href=${`mailto:${this.email}`}>${this.email}</a>
          </p>`}
      <slot name="footer"></slot>
    `:this.renderDocumento(this.document)}};M=p(lu),uu=new WeakMap,du=new WeakMap,fu=new WeakMap,pu=new WeakMap,mu=new WeakMap,hu=new WeakMap,gu=new WeakMap,_u=new WeakMap,vu=new WeakMap,yu=new WeakMap,bu=new WeakMap,xu=new WeakMap,Su=new WeakMap,Cu=new WeakMap,wu=new WeakMap,_(M,4,`name`,cu,Tu,uu),_(M,4,`version`,su,Tu,du),_(M,4,`tagline`,ou,Tu,fu),_(M,4,`logo`,au,Tu,pu),_(M,4,`author`,iu,Tu,mu),_(M,4,`year`,ru,Tu,hu),_(M,4,`license`,nu,Tu,gu),_(M,4,`email`,tu,Tu,_u),_(M,4,`featuresLabel`,eu,Tu,vu),_(M,4,`badges`,$l,Tu,yu),_(M,4,`features`,Ql,Tu,bu),_(M,4,`notices`,Zl,Tu,xu),_(M,4,`actions`,Xl,Tu,Su),_(M,4,`documents`,Yl,Tu,Cu),_(M,4,`document`,Jl,Tu,wu),h(M,Tu),v(Tu,`styles`,[Mc,dl]),v(Tu,`dependencies`,{"kk-badge":ul,"kk-icon":ql}),Tu.define(`kk-about`);var Eu=e=>{let{activeElement:t}=document;t&&e.contains(t)&&document.activeElement?.blur()};function Du(e,t){return new Promise(n=>{function r(i){i.target===e&&(e.removeEventListener(t,r),n())}e.addEventListener(t,r)})}var Ou=b`
  :host {
    display: inline-block;
    color: var(--kk-color-neutral-600);
    font-size: x-medium;
  }

  .icon-button {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    background: none;
    border: none;
    border-radius: var(--kk-border-radius-medium);
    font-size: inherit;
    color: inherit;
    padding: var(--kk-spacing-x-small);
    cursor: pointer;
    transition: var(--kk-transition-x-fast) color;
    -webkit-appearance: none;
  }

  .icon-button:hover:not(.icon-button--disabled),
  .icon-button:focus-visible:not(.icon-button--disabled) {
    color: var(--kk-primary-fg);
  }

  .icon-button:active:not(.icon-button--disabled) {
    color: var(--kk-primary-fg);
  }

  .icon-button:focus {
    outline: none;
  }

  .icon-button--disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .icon-button:focus-visible {
    outline: var(--kk-focus-ring);
    outline-offset: var(--kk-focus-ring-offset);
  }

  .icon-button__icon {
    pointer-events: none;
  }
`,ku=Symbol.for(``),Au=e=>{if(e?.r===ku)return e?._$litStatic$},ju=(e,...t)=>({_$litStatic$:t.reduce((t,n,r)=>t+(e=>{if(e._$litStatic$!==void 0)return e._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${e}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(n)+e[r+1],e[0]),r:ku}),Mu=new Map,Nu=(e=>(t,...n)=>{let r=n.length,i,a,o=[],s=[],c,l=0,u=!1;for(;l<r;){for(c=t[l];l<r&&(a=n[l],(i=Au(a))!==void 0);)c+=i+t[++l],u=!0;l!==r&&s.push(a),o.push(c),l++}if(l===r&&o.push(t[r]),u){let e=o.join(`$$lit$$`);(t=Mu.get(e))===void 0&&(o.raw=o,Mu.set(e,t=o)),n=s}return e(t,...n)})(x),Pu={fromAttribute:e=>e??``,toAttribute:e=>e===``?null:e},Fu=new WeakMap,Iu=new WeakMap,Lu=new WeakMap,Ru=new WeakSet,zu=new WeakMap,Bu=class{host;form;options;constructor(e,t){this.host=e,e.addController(this),this.options={form:e=>{let t=e.form;if(t){let n=e.getRootNode().querySelector(`#${t}`);if(n)return n}return e.closest(`form`)},name:e=>e.name,value:e=>e.value,defaultValue:e=>e.defaultValue,disabled:e=>e.disabled??!1,reportValidity:e=>typeof e.reportValidity!=`function`||e.reportValidity(),checkValidity:e=>typeof e.checkValidity!=`function`||e.checkValidity(),setValue:(e,t)=>e.value=t,assumeInteractionOn:[`kk-input`],...t}}hostConnected(){let e=this.options.form(this.host);e&&this.attachForm(e),zu.set(this.host,[]),this.options.assumeInteractionOn.forEach(e=>{this.host.addEventListener(e,this.handleInteraction)})}hostDisconnected(){this.detachForm(),zu.delete(this.host),this.options.assumeInteractionOn.forEach(e=>{this.host.removeEventListener(e,this.handleInteraction)})}hostUpdated(){let e=this.options.form(this.host);e||this.detachForm(),e&&this.form!==e&&(this.detachForm(),this.attachForm(e)),this.host.hasUpdated&&this.setValidity(this.host.validity.valid)}attachForm(e){e?(this.form=e,Fu.has(this.form)?Fu.get(this.form).add(this.host):Fu.set(this.form,new Set([this.host])),this.form.addEventListener(`formdata`,this.handleFormData),this.form.addEventListener(`submit`,this.handleFormSubmit),this.form.addEventListener(`reset`,this.handleFormReset),Iu.has(this.form)||(Iu.set(this.form,this.form.reportValidity),this.form.reportValidity=()=>this.reportFormValidity()),Lu.has(this.form)||(Lu.set(this.form,this.form.checkValidity),this.form.checkValidity=()=>this.checkFormValidity())):this.form=void 0}detachForm(){if(!this.form)return;let e=Fu.get(this.form);e&&(e.delete(this.host),e.size<=0&&(this.form.removeEventListener(`formdata`,this.handleFormData),this.form.removeEventListener(`submit`,this.handleFormSubmit),this.form.removeEventListener(`reset`,this.handleFormReset),Iu.has(this.form)&&(this.form.reportValidity=Iu.get(this.form),Iu.delete(this.form)),Lu.has(this.form)&&(this.form.checkValidity=Lu.get(this.form),Lu.delete(this.form)),this.form=void 0))}handleFormData=e=>{let t=this.options.disabled(this.host),n=this.options.name(this.host),r=this.options.value(this.host),i=this.host.tagName.toLowerCase()===`kk-button`;this.host.isConnected&&!t&&!i&&typeof n==`string`&&n.length>0&&typeof r<`u`&&(Array.isArray(r)?r.forEach(t=>{e.formData.append(n,t.toString())}):e.formData.append(n,r.toString()))};handleFormSubmit=e=>{let t=this.options.disabled(this.host),n=this.options.reportValidity;this.form&&!this.form.noValidate&&Fu.get(this.form)?.forEach(e=>{this.setUserInteracted(e,!0)}),this.form&&!this.form.noValidate&&!t&&!n(this.host)&&(e.preventDefault(),e.stopImmediatePropagation())};handleFormReset=()=>{this.options.setValue(this.host,this.options.defaultValue(this.host)),this.setUserInteracted(this.host,!1),zu.set(this.host,[])};handleInteraction=e=>{let t=zu.get(this.host);t.includes(e.type)||t.push(e.type),t.length===this.options.assumeInteractionOn.length&&this.setUserInteracted(this.host,!0)};checkFormValidity=()=>{if(this.form&&!this.form.noValidate){let e=this.form.querySelectorAll(`*`);for(let t of e)if(typeof t.checkValidity==`function`&&!t.checkValidity())return!1}return!0};reportFormValidity=()=>{if(this.form&&!this.form.noValidate){let e=this.form.querySelectorAll(`*`);for(let t of e)if(typeof t.reportValidity==`function`&&!t.reportValidity())return!1}return!0};setUserInteracted(e,t){t?Ru.add(e):Ru.delete(e),e.requestUpdate()}doAction(e,t){this.form&&Hu(this.form,e,t)}getForm(){return this.form??null}reset(e){this.doAction(`reset`,e)}submit(e){this.doAction(`submit`,e)}setValidity(e){let t=this.host,n=!!Ru.has(t),r=!!t.required;t.toggleAttribute(`data-required`,r),t.toggleAttribute(`data-optional`,!r),t.toggleAttribute(`data-invalid`,!e),t.toggleAttribute(`data-valid`,e),t.toggleAttribute(`data-user-invalid`,!e&&n),t.toggleAttribute(`data-user-valid`,e&&n)}updateValidity(){let e=this.host;this.setValidity(e.validity.valid)}},Vu=Object.freeze({badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valid:!0,valueMissing:!1});function Hu(e,t,n){let r=document.createElement(`button`);r.type=t,r.style.position=`absolute`,r.style.width=`0`,r.style.height=`0`,r.style.clipPath=`inset(50%)`,r.style.overflow=`hidden`,r.style.whiteSpace=`nowrap`,n&&(r.name=n.name,r.value=n.value,[`formaction`,`formenctype`,`formmethod`,`formnovalidate`,`formtarget`].forEach(e=>{n.hasAttribute(e)&&r.setAttribute(e,n.getAttribute(e))})),e.append(r),r.click(),r.remove()}var Uu,Wu,Gu,Ku,qu,Ju,Yu,Xu,Zu,Qu,$u,ed,td,nd,N,rd,id,ad,od,sd,cd,ld,ud,dd,fd,pd,md,hd,gd=class extends (nd=j,td=[Ic(`.icon-button`)],ed=[A()],$u=[k()],Qu=[k()],Zu=[k()],Xu=[k()],Yu=[k()],Ju=[k()],qu=[k()],Ku=[k()],Gu=[k({type:Boolean,reflect:!0})],Wu=[k()],Uu=[k({reflect:!0})],nd){constructor(){super(...arguments),y(this,rd,g(N,8,this)),g(N,11,this),y(this,id,g(N,12,this,!1)),g(N,15,this),y(this,ad,g(N,16,this)),g(N,19,this),y(this,od,g(N,20,this)),g(N,23,this),y(this,sd,g(N,24,this,`outline`)),g(N,27,this),y(this,cd,g(N,28,this)),g(N,31,this),y(this,ld,g(N,32,this)),g(N,35,this),y(this,ud,g(N,36,this)),g(N,39,this),y(this,dd,g(N,40,this)),g(N,43,this),y(this,fd,g(N,44,this,``)),g(N,47,this),y(this,pd,g(N,48,this,!1)),g(N,51,this),y(this,md,g(N,52,this,`button`)),g(N,55,this),y(this,hd,g(N,56,this)),g(N,59,this)}handleBlur(){this.hasFocus=!1,this.emit(`kk-blur`)}handleFocus(){this.hasFocus=!0,this.emit(`kk-focus`)}handleClick(e){if(this.disabled)e.preventDefault(),e.stopPropagation();else if(this.type!==`button`){let e=this.form?this.getRootNode().querySelector(`#${this.form}`):this.closest(`form`);e&&Hu(e,this.type)}}click(){this.button.click()}focus(e){this.button.focus(e)}blur(){this.button.blur()}render(){let e=!!this.href,t=e?ju`a`:ju`button`;return Nu`
      <${t}
        part="base"
        class=${O({"icon-button":!0,"icon-button--disabled":!e&&this.disabled,"icon-button--focused":this.hasFocus})}
        ?disabled=${E(e?void 0:this.disabled)}
        type=${E(e?void 0:this.type)}
        href=${E(e?this.href:void 0)}
        target=${E(e?this.target:void 0)}
        download=${E(e?this.download:void 0)}
        rel=${E(e&&this.target?`noreferrer noopener`:void 0)}
        role=${E(e?void 0:`button`)}
        aria-disabled=${this.disabled?`true`:`false`}
        aria-label="${this.label}"
        tabindex=${this.disabled?`-1`:`0`}
        @blur=${this.handleBlur}
        @focus=${this.handleFocus}
        @click=${this.handleClick}
      >
        <kk-icon
          class="icon-button__icon"
          name=${E(this.name)}
          library=${E(this.library)}
          variant=${this.variant}
          src=${E(this.src)}
          aria-hidden="true"
        ></kk-icon>
      </${t}>
    `}};N=p(nd),rd=new WeakMap,id=new WeakMap,ad=new WeakMap,od=new WeakMap,sd=new WeakMap,cd=new WeakMap,ld=new WeakMap,ud=new WeakMap,dd=new WeakMap,fd=new WeakMap,pd=new WeakMap,md=new WeakMap,hd=new WeakMap,_(N,4,`button`,td,gd,rd),_(N,4,`hasFocus`,ed,gd,id),_(N,4,`name`,$u,gd,ad),_(N,4,`library`,Qu,gd,od),_(N,4,`variant`,Zu,gd,sd),_(N,4,`src`,Xu,gd,cd),_(N,4,`href`,Yu,gd,ld),_(N,4,`target`,Ju,gd,ud),_(N,4,`download`,qu,gd,dd),_(N,4,`label`,Ku,gd,fd),_(N,4,`disabled`,Gu,gd,pd),_(N,4,`type`,Wu,gd,md),_(N,4,`form`,Uu,gd,hd),h(N,gd),v(gd,`styles`,[Mc,Ou]),v(gd,`dependencies`,{"kk-icon":ql});var _d=b`
  :host {
    display: contents;

    /* A margem zera aqui, e a parte base a herda de quem usa. */
    margin: 0;

    /*
     * **A tinta é chapada, e a barra é lateral.** Foi o desenho pedido nas quatro
     * referências de packages/kit/referencias/: um bloco de aviso é lido de
     * relance, e um véu que desbota tira do corpo justamente a cor que diz de que
     * tipo de aviso se trata — a metade de baixo de um alerta longo ficava igual à
     * de um alerta de outra variante. A barra à esquerda corre a altura inteira e
     * responde a mesma pergunta sem depender de o topo estar visível.
     *
     * O kk-card e o kk-stat continuam com a faixa no topo e o véu que desce: lá o
     * conteúdo é painel, não aviso, e o degradê é o que separa o cabeçalho do
     * corpo. É por isso que a força da tinta ainda vem do tema — o
     * --kk-tint-strength é o mesmo dos três — e só o alcance saiu: sem degradê
     * não há até onde descer.
     */
    --kk-alert-tint-strength: var(--kk-tint-strength);
  }

  .alert {
    /*
     * A cor do tema (styles/tema.styles.ts), ou a que o app der em
     * --kk-alert-accent-color: a barra, o ícone, a contagem regressiva e a tinta
     * saem dela só, e seguem juntos por construção.
     */
    --_acento: var(--kk-alert-accent-color, var(--kk-tema-bg));

    /*
     * A mistura é com o fundo do painel, e não com transparent: chapada, ela é
     * uma cor só, e uma cor com alfa por cima de um fundo que já pode ser
     * translúcido (o alerta flutuante empilhado) mudaria de tom conforme o que
     * estivesse atrás dele.
     */
    --kk-alert-tint-color: color-mix(
      in oklab,
      var(--_acento) var(--kk-alert-tint-strength),
      var(--kk-panel-background-color)
    );

    position: relative;
    display: flex;
    align-items: stretch;
    background-color: var(--kk-alert-tint-color);
    border: solid var(--kk-panel-border-width) var(--kk-panel-border-color);
    border-inline-start-width: calc(var(--kk-panel-border-width) * 3);
    border-inline-start-color: var(--_acento);
    border-radius: var(--kk-border-radius-medium);
    font-family: var(--kk-font-sans);
    font-size: var(--kk-font-size-small);
    font-weight: var(--kk-font-weight-normal);
    line-height: 1.6;
    color: var(--kk-color-neutral-700);
    margin: inherit;
    overflow: hidden;

    /*
     * Abrir e fechar é CSS: opacidade e escala, com o display saindo de none pelo
     * allow-discrete — ele entra no começo ao abrir e só sai no FIM ao fechar — e o
     * @starting-style dando o ponto de partida. Ele vale também para o PRIMEIRO desenho,
     * e é isso que a classe alert--transicao segura: um <kk-alert open> nasceria a 80 % e
     * cresceria à vista — e o botão de fechar andaria debaixo de quem já foi clicá-lo. Ela
     * só entra depois do primeiro desenho, na primeira troca de open. Quem espera o fim é
     * o componente, pelo getAnimations().
     */
    opacity: 1;
    scale: 1;
    transition:
      opacity var(--kk-alert-transition, var(--kk-transition-medium)) ease,
      scale var(--kk-alert-transition, var(--kk-transition-medium)) ease,
      display var(--kk-alert-transition, var(--kk-transition-medium)) allow-discrete;

    /*
     * NÃO declare container-type aqui. Como o :host é display: contents, é este .alert
     * que participa do layout do avô — e com contenção de tamanho inline ele para de
     * tirar a largura do próprio conteúdo. Em contexto de bloco ainda funcionava, mas
     * dentro de um flex o alerta encolhia para 2px e virava um risco na tela. Vale o
     * mesmo raciocínio do card.styles.ts, onde isto está explicado por extenso.
     */
  }

  .alert:not(.alert--open) {
    display: none;
    opacity: 0;
    scale: 0.8;
  }

  @starting-style {
    .alert--open.alert--transicao {
      opacity: 0;
      scale: 0.8;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .alert {
      transition: none;
    }
  }

  .alert:not(.alert--has-icon) .alert__icon,
  .alert:not(.alert--closable) .alert__close-button {
    display: none;
  }

  .alert__icon {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    font-size: var(--kk-font-size-large);
    padding-inline-start: var(--kk-spacing-large);
    color: var(--_acento);
  }

  .alert--has-countdown {
    border-block-end: none;
  }

  .alert__message {
    flex: 1 1 auto;
    display: block;
    padding: var(--kk-spacing-large);
    overflow: hidden;
  }

  /* O ícone e o traço trazem a cor do tipo de aviso; o título fica no texto, para o contraste. */
  .alert__heading {
    margin-block-end: var(--kk-spacing-3x-small);
    font-size: var(--kk-font-size-medium);
    font-weight: var(--kk-font-weight-semibold);
    line-height: var(--kk-line-height-dense);
    color: var(--kk-color-neutral-1000);
  }

  .alert__action {
    display: flex;
    flex-wrap: wrap;
    gap: var(--kk-spacing-x-small);
    margin-block-start: var(--kk-spacing-small);
  }

  .alert__action[hidden] {
    display: none;
  }

  .alert__close-button {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    font-size: var(--kk-font-size-medium);
    margin-inline-end: var(--kk-spacing-medium);
    align-self: center;
  }

  .alert__countdown {
    position: absolute;
    inset-block-end: 0;
    inset-inline-start: 0;
    width: 100%;
    height: calc(var(--kk-panel-border-width) * 3);
    background-color: var(--kk-panel-border-color);
    display: flex;
  }

  .alert__countdown--ltr {
    justify-content: flex-end;
  }

  .alert__countdown .alert__countdown-elapsed {
    height: 100%;
    width: 0;
    background-color: var(--_acento);
  }

  .alert__timer {
    display: none;
  }
`;function vd(){return document.documentElement.classList.contains(`kk-a11y-movimento`)?!0:window.matchMedia(`(prefers-reduced-motion: reduce)`).matches}async function yd(e,...t){await e.updateComplete,await Promise.allSettled(t.flatMap(e=>e.getAnimations()).map(e=>e.finished))}var bd,xd,Sd,Cd,wd,Td,Ed,Dd,Od,kd,Ad,jd,Md,Nd,P,Pd,Fd,Id,Ld,Rd,zd,Bd,Vd,Hd,Ud,Wd,Gd=class e extends (Nd=j,Md=[Ic(`[part~="base"]`)],jd=[Ic(`.alert__countdown-elapsed`)],Ad=[k({type:Boolean,reflect:!0})],kd=[k()],Od=[k({type:Boolean,reflect:!0})],Dd=[k({reflect:!0})],Ed=[k({reflect:!0})],Td=[k({type:Number})],wd=[k({type:String,reflect:!0})],Cd=[A()],Sd=[A()],xd=[Vc(`open`,{waitUntilFirstUpdate:!0})],bd=[Vc(`duration`)],Nd){constructor(){super(...arguments),g(P,5,this),v(this,`autoHideTimeout`),v(this,`remainingTimeInterval`),v(this,`countdownAnimation`),v(this,`hasSlotController`,new fl(this,`icon`,`heading`,`action`)),v(this,`localize`,new Cc(this)),v(this,`origemDoFoco`),y(this,Pd,g(P,8,this)),g(P,11,this),y(this,Fd,g(P,12,this)),g(P,15,this),y(this,Id,g(P,16,this,!1)),g(P,19,this),y(this,Ld,g(P,20,this,``)),g(P,23,this),y(this,Rd,g(P,24,this,!1)),g(P,27,this),y(this,zd,g(P,28,this,``)),g(P,31,this),y(this,Bd,g(P,32,this,`primary`)),g(P,35,this),y(this,Vd,g(P,36,this,1/0)),g(P,39,this),y(this,Hd,g(P,40,this)),g(P,43,this),y(this,Ud,g(P,44,this,this.duration)),g(P,47,this),y(this,Wd,g(P,48,this,!1)),g(P,51,this)}static get toastStack(){return this.currentToastStack||=Object.assign(document.createElement(`div`),{className:`kk-toast-stack`}),this.currentToastStack}restartAutoHide(){this.handleCountdownChange(),clearTimeout(this.autoHideTimeout),clearInterval(this.remainingTimeInterval),this.open&&this.duration<1/0&&(this.autoHideTimeout=window.setTimeout(()=>{this.hide()},this.duration),this.remainingTime=this.duration,this.remainingTimeInterval=window.setInterval(()=>{this.remainingTime-=100},100))}pauseAutoHide(){this.countdownAnimation?.pause(),clearTimeout(this.autoHideTimeout),clearInterval(this.remainingTimeInterval)}resumeAutoHide(){this.duration<1/0&&(this.autoHideTimeout=window.setTimeout(()=>{this.hide()},this.remainingTime),this.remainingTimeInterval=window.setInterval(()=>{this.remainingTime-=100},100),this.countdownAnimation?.play())}handleCountdownChange(){if(this.open&&this.duration<1/0&&this.countdown){let{countdownElement:e}=this;this.countdownAnimation=e.animate([{width:`100%`},{width:`0`}],{duration:this.duration,easing:`linear`})}}handleFocusIn(e){let t=e.relatedTarget;t instanceof HTMLElement&&!this.contains(t)&&t!==this&&(this.origemDoFoco=t)}handleCloseClick(){this.hide()}async handleOpenChange(){if(this.transicao=!0,this.open)this.emit(`kk-show`),this.duration<1/0&&this.restartAutoHide(),await yd(this,this.base),this.emit(`kk-after-show`);else{let e=this.matches(`:focus-within`);Eu(this),this.emit(`kk-hide`),clearTimeout(this.autoHideTimeout),clearInterval(this.remainingTimeInterval),await yd(this,this.base),e&&this.origemDoFoco?.isConnected&&this.origemDoFoco.focus(),this.origemDoFoco=void 0,this.emit(`kk-after-hide`)}}handleDurationChange(){this.restartAutoHide()}async show(){if(!this.open)return this.open=!0,Du(this,`kk-after-show`)}async hide(){if(this.open)return this.open=!1,Du(this,`kk-after-hide`)}async toast(){return new Promise(t=>{this.handleCountdownChange(),e.toastStack.parentElement===null&&document.body.append(e.toastStack),e.toastStack.appendChild(this),requestAnimationFrame(()=>{this.clientWidth,this.show()}),this.addEventListener(`kk-after-hide`,()=>{e.toastStack.removeChild(this),t(),e.toastStack.querySelector(`kk-alert`)===null&&e.toastStack.remove()},{once:!0})})}render(){return x`
      <div
        part="base"
        class=${O({alert:!0,"alert--open":this.open,"alert--transicao":this.transicao,"alert--closable":this.closable,"alert--has-countdown":!!this.countdown,"alert--has-icon":this.hasSlotController.test(`icon`),[`tema--${Dc(this.tema,this.variant)??`primary`}`]:!0})}
        role="alert"
        aria-hidden=${this.open?`false`:`true`}
        @mouseenter=${this.pauseAutoHide}
        @mouseleave=${this.resumeAutoHide}
        @focusin=${this.handleFocusIn}
      >
        <div part="icon" class="alert__icon">
          <slot name="icon"></slot>
        </div>

        <div part="message" class="alert__message" aria-live="polite">
          ${this.heading||this.hasSlotController.test(`heading`)?x`<div part="heading" class="alert__heading"><slot name="heading">${this.heading}</slot></div>`:S}
          <slot></slot>
          <div part="action" class="alert__action" ?hidden=${!this.hasSlotController.test(`action`)}>
            <slot name="action"></slot>
          </div>
        </div>

        ${this.closable?x`
              <kk-icon-button
                part="close-button"
                exportparts="base:close-button__base"
                class="alert__close-button"
                name="x"
                library="system"
                label=${this.localize.term(`close`)}
                @click=${this.handleCloseClick}
              ></kk-icon-button>
            `:``}

        <div role="timer" class="alert__timer">${this.remainingTime}</div>

        ${this.countdown?x`
              <div
                class=${O({alert__countdown:!0,"alert__countdown--ltr":this.countdown===`ltr`})}
              >
                <div class="alert__countdown-elapsed"></div>
              </div>
            `:``}
      </div>
    `}};P=p(Nd),Pd=new WeakMap,Fd=new WeakMap,Id=new WeakMap,Ld=new WeakMap,Rd=new WeakMap,zd=new WeakMap,Bd=new WeakMap,Vd=new WeakMap,Hd=new WeakMap,Ud=new WeakMap,Wd=new WeakMap,_(P,4,`base`,Md,Gd,Pd),_(P,4,`countdownElement`,jd,Gd,Fd),_(P,4,`open`,Ad,Gd,Id),_(P,4,`heading`,kd,Gd,Ld),_(P,4,`closable`,Od,Gd,Rd),_(P,4,`tema`,Dd,Gd,zd),_(P,4,`variant`,Ed,Gd,Bd),_(P,4,`duration`,Td,Gd,Vd),_(P,4,`countdown`,wd,Gd,Hd),_(P,4,`remainingTime`,Cd,Gd,Ud),_(P,4,`transicao`,Sd,Gd,Wd),_(P,1,`handleOpenChange`,xd,Gd),_(P,1,`handleDurationChange`,bd,Gd),h(P,Gd),v(Gd,`styles`,[Mc,Oc,_d]),v(Gd,`dependencies`,{"kk-icon-button":gd}),v(Gd,`currentToastStack`),Gd.define(`kk-alert`),ul.define(`kk-badge`);var Kd=b`
  :host {
    --kk-spinner-track-width: 2px;
    --kk-spinner-track-color: var(--kk-color-neutral-agnostic);
    --kk-spinner-indicator-color: var(--kk-color-primary-600);
    --kk-spinner-speed: 2s;

    display: inline-flex;
    width: 1em;
    height: 1em;
    flex: none;
  }

  .spinner {
    flex: 1 1 auto;
    height: 100%;
    width: 100%;
  }

  .spinner__track,
  .spinner__indicator {
    fill: none;
    stroke-width: var(--kk-spinner-track-width);
    r: calc(0.5em - var(--kk-spinner-track-width) / 2);
    cx: 0.5em;
    cy: 0.5em;
    transform-origin: 50% 50%;
  }

  .spinner__track {
    stroke: var(--kk-spinner-track-color);
    transform-origin: 0% 0%;
  }

  .spinner__indicator {
    stroke: var(--kk-spinner-indicator-color);
    stroke-linecap: round;
    stroke-dasharray: 150% 75%;
    animation: spin var(--kk-spinner-speed) linear infinite;
  }

  @keyframes spin {
    0% {
      transform: rotate(0deg);
      stroke-dasharray: 0.05em, 3em;
    }

    50% {
      transform: rotate(450deg);
      stroke-dasharray: 1.375em, 1.375em;
    }

    100% {
      transform: rotate(1080deg);
      stroke-dasharray: 0.05em, 3em;
    }
  }
`,qd=class extends j{static styles=[Mc,Kd];localize=new Cc(this);render(){return x`
      <svg part="base" class="spinner" role="progressbar" aria-label=${this.localize.term(`loading`)}>
        <circle class="spinner__track"></circle>
        <circle class="spinner__indicator"></circle>
      </svg>
    `}};function Jd(e){return e.validity.valid?``:e.validationMessage===``?` `:e.validationMessage}function Yd(e,t){let n=new CustomEvent(`kk-invalid`,{bubbles:!1,composed:!1,cancelable:!0,detail:{}});t||n.preventDefault(),e.dispatchEvent(n)||t?.preventDefault()}var Xd=class{host;interacaoEm;vistos=new Set;interagiu=!1;constructor(e,t){this.host=e,this.interacaoEm=t?.interacaoEm??[`kk-blur`,`kk-input`],e.addController(this)}hostConnected(){this.host.addEventListener(`invalid`,this.aoInvalidar);for(let e of this.interacaoEm)this.host.addEventListener(e,this.aoInteragir)}hostDisconnected(){this.host.removeEventListener(`invalid`,this.aoInvalidar);for(let e of this.interacaoEm)this.host.removeEventListener(e,this.aoInteragir)}aoInvalidar=e=>{this.conferindo||this.marcarInteragido(),Yd(this.host,e)};conferindo=!1;conferir(e){this.conferindo=!0;try{return e()}finally{this.conferindo=!1}}aoInteragir=e=>{this.vistos.add(e.type),!(this.vistos.size<this.interacaoEm.length)&&this.marcarInteragido()};marcarInteragido(){this.interagiu||(this.interagiu=!0,this.host.updateValidity())}esquecerInteracao(){this.vistos.clear(),this.interagiu=!1}aplicar(e,t){let n=this.host.required===!0;t(`--required`,n),t(`--optional`,!n),t(`--valid`,e),t(`--invalid`,!e),t(`--user-valid`,e&&this.interagiu),t(`--user-invalid`,!e&&this.interagiu)}},Zd=b`
  :host {
    display: inline-block;
    position: relative;
    width: auto;
    cursor: pointer;
  }

  .button {
    display: inline-flex;
    align-items: stretch;
    justify-content: center;
    width: 100%;
    border-style: solid;
    border-width: var(--kk-input-border-width);
    font-family: var(--kk-input-font-family);
    font-weight: var(--kk-font-weight-semibold);
    text-decoration: none;
    user-select: none;
    -webkit-user-select: none;
    white-space: nowrap;
    vertical-align: middle;
    padding: 0;
    transition:
      var(--kk-transition-x-fast) background-color,
      var(--kk-transition-x-fast) color,
      var(--kk-transition-x-fast) border,
      var(--kk-transition-x-fast) box-shadow;
    cursor: inherit;
  }

  .button::-moz-focus-inner {
    border: 0;
  }

  .button:focus {
    outline: none;
  }

  .button:focus-visible {
    outline: var(--kk-focus-ring);
    outline-offset: var(--kk-focus-ring-offset);
  }

  :host(:state(--disabled)) .button {
    opacity: 0.5;
    cursor: not-allowed;
  }

  /* Desabilitado, os eventos de mouse dos filhos não sobem. */
  :host(:state(--disabled)) .button * {
    pointer-events: none;
  }

  .button__prefix,
  .button__suffix {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    pointer-events: none;
  }

  .button__label {
    display: inline-block;
  }

  .button__label::slotted(kk-icon) {
    vertical-align: -2px;
  }

  /*
   * Botão padrão
   */

  /* Default */
  .button--standard.button--default {
    background-color: var(--kk-color-neutral-0);
    border-color: var(--kk-input-border-color);
    color: var(--kk-color-neutral-700);
  }

  :host(:not(:state(--disabled)):not(:state(--loading))) .button--standard.button--default:hover {
    background-color: var(--kk-color-primary-50);
    border-color: var(--kk-color-primary-300);
    color: var(--kk-primary-fg);
  }

  :host(:not(:state(--disabled)):not(:state(--loading))) .button--standard.button--default:active {
    background-color: var(--kk-color-primary-100);
    border-color: var(--kk-color-primary-400);
    color: var(--kk-primary-fg);
  }

  /* Com tema: a cor cheia do papel (styles/tema.styles.ts), uma regra para todos. */
  .button--standard.button--tema {
    background-color: var(--kk-tema-bg);
    border-color: var(--kk-tema-bg);
    color: var(--kk-tema-contrast);
  }

  /* O passar do mouse puxa a cor cheia na direção do texto que vai sobre ela. */
  :host(:not(:state(--disabled)):not(:state(--loading))) .button--standard.button--tema:hover {
    background-color: color-mix(in oklab, var(--kk-tema-bg) calc(100% - var(--kk-tint-strength)), var(--kk-tema-contrast));
    border-color: color-mix(in oklab, var(--kk-tema-bg) calc(100% - var(--kk-tint-strength)), var(--kk-tema-contrast));
  }

  :host(:not(:state(--disabled)):not(:state(--loading))) .button--standard.button--tema:active {
    background-color: var(--kk-tema-bg);
    border-color: var(--kk-tema-bg);
  }

  /*
   * Botão de contorno
   */

  .button--outline {
    background: none;
    border: solid 1px;
  }

  /* Default */
  .button--outline.button--default {
    border-color: var(--kk-input-border-color);
    color: var(--kk-color-neutral-700);
  }

  :host(:not(:state(--disabled)):not(:state(--loading))) .button--outline.button--default:hover,
  :host(:not(:state(--disabled)):not(:state(--loading))) .button--outline.button--default.button--checked {
    border-color: var(--kk-color-primary-600);
    background-color: var(--kk-color-primary-600);
    color: var(--kk-color-neutral-0);
  }

  :host(:not(:state(--disabled)):not(:state(--loading))) .button--outline.button--default:active {
    border-color: var(--kk-color-primary-700);
    background-color: var(--kk-color-primary-700);
    color: var(--kk-color-neutral-0);
  }

  /* Com tema */
  .button--outline.button--tema {
    border-color: var(--kk-tema-bg);
    color: var(--kk-tema-fg);
  }

  :host(:not(:state(--disabled)):not(:state(--loading))) .button--outline.button--tema:hover,
  :host(:not(:state(--disabled)):not(:state(--loading))) .button--outline.button--tema.button--checked {
    background-color: var(--kk-tema-bg);
    color: var(--kk-tema-contrast);
  }

  /* O apertar afunda a cor cheia na direção do texto da página: escurece no claro e clareia no escuro. */
  :host(:not(:state(--disabled)):not(:state(--loading))) .button--outline.button--tema:active {
    border-color: color-mix(in oklab, var(--kk-tema-bg) calc(100% - var(--kk-tint-strength)), var(--kk-color-neutral-1000));
    background-color: color-mix(in oklab, var(--kk-tema-bg) calc(100% - var(--kk-tint-strength)), var(--kk-color-neutral-1000));
    color: var(--kk-tema-contrast);
  }

  @media (forced-colors: active) {
    :host(:not(:state(--disabled))) .button.button--outline.button--checked {
      outline: solid 2px transparent;
    }
  }

  /*
   * Botão de texto
   */

  .button--text {
    background-color: transparent;
    border-color: transparent;
    color: var(--kk-tema-fg);
  }

  :host(:not(:state(--disabled)):not(:state(--loading))) .button--text:hover {
    background-color: transparent;
    border-color: transparent;
    color: var(--kk-tema-fg);
  }

  :host(:not(:state(--disabled)):not(:state(--loading))) .button--text:focus-visible {
    background-color: transparent;
    border-color: transparent;
    color: var(--kk-tema-fg);
  }

  :host(:not(:state(--disabled)):not(:state(--loading))) .button--text:active {
    background-color: transparent;
    border-color: transparent;
    color: var(--kk-tema-fg);
  }

  /*
   * Modificadores de tamanho
   */

  .button--small {
    height: auto;
    min-height: var(--kk-input-height-small);
    font-size: var(--kk-button-font-size-small);
    line-height: calc(var(--kk-input-height-small) - var(--kk-input-border-width) * 2);
    border-radius: var(--kk-input-border-radius-small);
  }

  .button--medium {
    height: auto;
    min-height: var(--kk-input-height-medium);
    font-size: var(--kk-button-font-size-medium);
    line-height: calc(var(--kk-input-height-medium) - var(--kk-input-border-width) * 2);
    border-radius: var(--kk-input-border-radius-medium);
  }

  .button--large {
    height: auto;
    min-height: var(--kk-input-height-large);
    font-size: var(--kk-button-font-size-large);
    line-height: calc(var(--kk-input-height-large) - var(--kk-input-border-width) * 2);
    border-radius: var(--kk-input-border-radius-large);
  }

  /*
   * Modificador pill
   */

  .button--pill.button--small {
    border-radius: var(--kk-input-height-small);
  }

  .button--pill.button--medium {
    border-radius: var(--kk-input-height-medium);
  }

  .button--pill.button--large {
    border-radius: var(--kk-input-height-large);
  }

  /*
   * Modificador circle
   */

  .button--circle {
    padding-inline: 0;
  }

  .button--circle.button--small {
    width: var(--kk-input-height-small);
    border-radius: 50%;
  }

  .button--circle.button--medium {
    width: var(--kk-input-height-medium);
    border-radius: 50%;
  }

  .button--circle.button--large {
    width: var(--kk-input-height-large);
    border-radius: 50%;
  }

  .button--circle .button__prefix,
  .button--circle .button__suffix,
  .button--circle .button__caret {
    display: none;
  }

  /*
   * Modificador caret
   */

  .button--caret .button__suffix {
    display: none;
  }

  .button--caret .button__caret {
    height: auto;
  }

  /*
   * Modificador loading
   */

  :host(:state(--loading)) .button {
    position: relative;
    cursor: wait;
  }

  :host(:state(--loading)) .button .button__prefix,
  :host(:state(--loading)) .button .button__label,
  :host(:state(--loading)) .button .button__suffix,
  :host(:state(--loading)) .button .button__caret {
    visibility: hidden;
  }

  :host(:state(--loading)) .button kk-spinner {
    --kk-spinner-indicator-color: currentColor;
    position: absolute;
    font-size: 1em;
    height: 1em;
    width: 1em;
    inset-block-start: calc(50% - 0.5em);
    inset-inline-start: calc(50% - 0.5em);
  }

  /*
   * Badges
   */

  .button ::slotted(kk-badge) {
    position: absolute;
    inset-block-start: 0;
    inset-inline-end: 0;
    translate: 50% -50%;
    pointer-events: none;
  }

  .button--rtl ::slotted(kk-badge) {
    inset-inline-end: auto;
    inset-inline-start: 0;
    translate: -50% -50%;
  }

  /*
   * Espaçamento dos botões
   */

  .button--has-label.button--small .button__label {
    padding-inline: var(--kk-spacing-small);
  }

  .button--has-label.button--medium .button__label {
    padding-inline: var(--kk-spacing-medium);
  }

  .button--has-label.button--large .button__label {
    padding-inline: var(--kk-spacing-large);
  }

  .button--has-prefix.button--small {
    padding-inline-start: var(--kk-spacing-x-small);
  }

  .button--has-prefix.button--small .button__label {
    padding-inline-start: var(--kk-spacing-x-small);
  }

  .button--has-prefix.button--medium {
    padding-inline-start: var(--kk-spacing-small);
  }

  .button--has-prefix.button--medium .button__label {
    padding-inline-start: var(--kk-spacing-small);
  }

  .button--has-prefix.button--large {
    padding-inline-start: var(--kk-spacing-small);
  }

  .button--has-prefix.button--large .button__label {
    padding-inline-start: var(--kk-spacing-small);
  }

  .button--has-suffix.button--small,
  .button--caret.button--small {
    padding-inline-end: var(--kk-spacing-x-small);
  }

  .button--has-suffix.button--small .button__label,
  .button--caret.button--small .button__label {
    padding-inline-end: var(--kk-spacing-x-small);
  }

  .button--has-suffix.button--medium,
  .button--caret.button--medium {
    padding-inline-end: var(--kk-spacing-small);
  }

  .button--has-suffix.button--medium .button__label,
  .button--caret.button--medium .button__label {
    padding-inline-end: var(--kk-spacing-small);
  }

  .button--has-suffix.button--large,
  .button--caret.button--large {
    padding-inline-end: var(--kk-spacing-small);
  }

  .button--has-suffix.button--large .button__label,
  .button--caret.button--large .button__label {
    padding-inline-end: var(--kk-spacing-small);
  }

  /*
   * Modificador swipe
   *
   * Placa de ícone na cor da variante encostada na borda, corpo claro, e um
   * painel da mesma cor que entra deslizando da esquerda no hover.
   *
   * swipe é FORMA, não é cor: quem escolhe a cor continua sendo o tema (ou a
   * variante). Sem tema, vale o --kk-tema-bg da raiz, o primário.
   *
   * Os seletores levam .button junto (.button.button--swipe) porque as regras
   * de variant lá em cima têm duas classes; sem isso o swipe perde a disputa
   * de especificidade em vez de vencer por vir depois.
   */

  .button--swipe {
    --kk-button-accent-color: var(--kk-tema-bg);
  }

  .button.button--swipe {
    position: relative;
    overflow: hidden;
    background-color: var(--kk-color-neutral-0);
    border-color: var(--kk-button-accent-color);
    color: var(--kk-color-neutral-700);
    box-shadow: var(--kk-shadow-large);
    /*
     * A cor do rótulo acompanha o painel: no x-fast herdado o texto ficaria
     * branco no branco enquanto o painel ainda estivesse a caminho.
     */
    transition:
      var(--kk-transition-x-fast) background-color,
      var(--kk-transition-x-fast) border-color,
      var(--kk-transition-medium) color;
  }

  /* A placa encosta na borda — o respiro do prefixo é dela, não do botão. */
  .button.button--swipe.button--has-prefix {
    padding-inline-start: 0;
  }

  .button--swipe .button__decor {
    position: absolute;
    inset: 0;
    z-index: 0;
    background-color: var(--kk-button-accent-color);
    translate: -100% 0;
    transition: var(--kk-transition-medium) translate;
  }

  /* Tudo o que é conteúdo passa por cima do painel. */
  .button--swipe .button__prefix,
  .button--swipe .button__label,
  .button--swipe .button__suffix,
  .button--swipe .button__caret,
  .button--swipe kk-spinner {
    position: relative;
    z-index: 1;
  }

  .button--swipe .button__prefix {
    align-self: stretch;
    justify-content: center;
    padding-inline: var(--kk-spacing-small);
    background-color: var(--kk-button-accent-color);
    color: var(--kk-tema-contrast);
  }

  .button--swipe.button--has-label .button__label,
  .button--swipe.button--has-prefix .button__label {
    padding-inline: var(--kk-spacing-small) var(--kk-spacing-large);
  }

  :host(:not(:state(--disabled)):not(:state(--loading))) .button.button--swipe:hover,
  :host(:not(:state(--disabled)):not(:state(--loading))) .button.button--swipe:focus-visible {
    background-color: var(--kk-color-neutral-0);
    border-color: var(--kk-button-accent-color);
    color: var(--kk-tema-contrast);
  }

  :host(:not(:state(--disabled)):not(:state(--loading))) .button--swipe:hover .button__decor,
  :host(:not(:state(--disabled)):not(:state(--loading))) .button--swipe:focus-visible .button__decor {
    translate: 0 0;
  }

  /*
   * Modificador expand
   *
   * Fechado é um círculo com o ícone do slot prefix; no hover — e no foco de
   * teclado, que o original não previa — cresce em pílula, o ícone sobe para
   * fora de vista e o rótulo ocupa o lugar. O rótulo está sempre no DOM, só
   * recortado: quem usa leitor de tela ouve o botão fechado do mesmo jeito.
   *
   * A largura não é animada — não há como transicionar até "auto". Quem cresce
   * é a coluna do rótulo (0fr → 1fr) e o botão vai atrás; o min-width segura o
   * círculo enquanto ela está fechada. É também por isso que o ícone sai do
   * fluxo: no estado fechado ele não pode ter voto na largura.
   */

  .button.button--expand {
    position: relative;
    overflow: hidden;
    padding-inline: 0;
    /* Raio de pílula numa caixa quadrada é um círculo — sem animar o raio. */
    border-radius: var(--kk-border-radius-pill);
  }

  .button--expand.button--small {
    min-width: var(--kk-input-height-small);
  }

  .button--expand.button--medium {
    min-width: var(--kk-input-height-medium);
  }

  .button--expand.button--large {
    min-width: var(--kk-input-height-large);
  }

  /* O circle fixa a largura e esconde o prefixo; com expand os dois têm de ceder. */
  .button--expand.button--circle {
    width: auto;
  }

  .button--expand .button__prefix {
    display: flex;
    position: absolute;
    inset: 0;
    justify-content: center;
    transition: var(--kk-transition-medium) translate;
  }

  .button--expand .button__reveal {
    display: grid;
    grid-template-columns: 0fr;
    padding-inline: 0;
    transition:
      var(--kk-transition-medium) grid-template-columns,
      var(--kk-transition-medium) padding-inline;
  }

  .button--expand .button__label {
    min-width: 0;
    overflow: hidden;
  }

  /* O respiro do rótulo é do invólucro, que fecha junto com a coluna. */
  .button--expand.button--has-label .button__label,
  .button--expand.button--has-prefix .button__label {
    padding-inline: 0;
  }

  :host(:not(:state(--disabled)):not(:state(--loading))) .button--expand:hover .button__prefix,
  :host(:not(:state(--disabled)):not(:state(--loading))) .button--expand:focus-visible .button__prefix {
    translate: 0 -200%;
  }

  :host(:not(:state(--disabled)):not(:state(--loading))) .button--expand:hover .button__reveal,
  :host(:not(:state(--disabled)):not(:state(--loading))) .button--expand:focus-visible .button__reveal {
    grid-template-columns: 1fr;
    padding-inline: var(--kk-spacing-large);
  }

  /*
   * Sem movimento: os dois estados continuam existindo, o caminho entre eles é
   * que deixa de ser desenhado.
   */
  @media (prefers-reduced-motion: reduce) {
    .button--swipe .button__decor,
    .button--expand .button__prefix,
    .button--expand .button__reveal {
      transition: none;
    }
  }

  /*
   * O grupo aceita botões de todo tipo (com tooltip, gatilho de dropdown...), e por isso o botão nem
   * sempre é filho direto do grupo — o ::slotted não o alcança. O grupo põe estas classes nos
   * botões, e a folha as desenha aqui.
   */

  :host([data-kk-button-group__button--first]:not([data-kk-button-group__button--last])) .button {
    border-start-end-radius: 0;
    border-end-end-radius: 0;
  }

  :host([data-kk-button-group__button--inner]) .button {
    border-radius: 0;
  }

  :host([data-kk-button-group__button--last]:not([data-kk-button-group__button--first])) .button {
    border-start-start-radius: 0;
    border-end-start-radius: 0;
  }

  /* Todos menos o primeiro. */
  :host([data-kk-button-group__button]:not([data-kk-button-group__button--first])) {
    margin-inline-start: calc(-1 * var(--kk-input-border-width));
  }

  /* Add a visual separator between solid buttons */
  :host(
      [data-kk-button-group__button]:not(
          [data-kk-button-group__button--first],
          [data-kk-button-group__button--radio],
          [variant='default']
        ):not(:hover)
    )
    .button:after {
    content: '';
    position: absolute;
    inset-block-start: 0;
    inset-inline-start: 0;
    inset-block-end: 0;
    border-inline-start: solid 1px var(--kk-color-neutral-agnostic-strong);
    mix-blend-mode: multiply;
  }

  /* O botão sob o ponteiro, com foco ou marcado sobe, para o anel de foco não ficar cortado. */
  :host([data-kk-button-group__button--hover]) {
    z-index: 1;
  }

  /* Foco e marcado ficam sempre por cima. */
  :host([data-kk-button-group__button--focus]),
  :host([data-kk-button-group__button][checked]) {
    z-index: 2;
  }
`,Qd,$d,ef,tf,nf,rf,af,of,sf,cf,lf,uf,df,ff,pf,mf,hf,gf,_f,vf,yf,bf,xf,Sf,Cf,wf,Tf,Ef,Df,Of,kf,F,Af,jf,Mf,Nf,Pf,Ff,If,Lf,Rf,zf,Bf,Vf,Hf,Uf,Wf,Gf,Kf,qf,Jf,Yf,Xf,Zf,Qf,$f,ep,tp,np,rp,I=class extends (kf=j,Of=[Ic(`.button`)],Df=[A()],Ef=[A()],Tf=[k()],wf=[k({reflect:!0})],Cf=[k({reflect:!0})],Sf=[k({reflect:!0})],xf=[k({type:Boolean,reflect:!0})],bf=[k({type:Boolean,reflect:!0})],yf=[k({type:Boolean,reflect:!0})],vf=[k({type:Boolean,reflect:!0})],_f=[k({type:Boolean,reflect:!0})],gf=[k({type:Boolean,reflect:!0})],hf=[k({type:Boolean,reflect:!0})],mf=[k({type:Boolean,reflect:!0})],pf=[k()],ff=[k()],df=[k()],uf=[k()],lf=[k()],cf=[k()],sf=[k()],of=[k()],af=[k({attribute:`formaction`})],rf=[k({attribute:`formenctype`})],nf=[k({attribute:`formmethod`})],tf=[k({attribute:`formnovalidate`,type:Boolean})],ef=[k({attribute:`formtarget`})],$d=[Vc(`disabled`,{waitUntilFirstUpdate:!0})],Qd=[Vc(`loading`,{waitUntilFirstUpdate:!0})],kf){constructor(){super(...arguments),g(F,5,this),v(this,`formControlController`,new Bu(this,{assumeInteractionOn:[`click`]})),v(this,`hasSlotController`,new fl(this,`[default]`,`prefix`,`suffix`)),v(this,`localize`,new Cc(this)),y(this,Af,g(F,8,this)),g(F,11,this),y(this,jf,g(F,12,this,!1)),g(F,15,this),y(this,Mf,g(F,16,this,!1)),g(F,19,this),y(this,Nf,g(F,20,this,``)),g(F,23,this),y(this,Pf,g(F,24,this,``)),g(F,27,this),y(this,Ff,g(F,28,this,`default`)),g(F,31,this),y(this,If,g(F,32,this,`medium`)),g(F,35,this),y(this,Lf,g(F,36,this,!1)),g(F,39,this),y(this,Rf,g(F,40,this,!1)),g(F,43,this),y(this,zf,g(F,44,this,!1)),g(F,47,this),y(this,Bf,g(F,48,this,!1)),g(F,51,this),y(this,Vf,g(F,52,this,!1)),g(F,55,this),y(this,Hf,g(F,56,this,!1)),g(F,59,this),y(this,Uf,g(F,60,this,!1)),g(F,63,this),y(this,Wf,g(F,64,this,!1)),g(F,67,this),y(this,Gf,g(F,68,this,`button`)),g(F,71,this),y(this,Kf,g(F,72,this,``)),g(F,75,this),y(this,qf,g(F,76,this,``)),g(F,79,this),y(this,Jf,g(F,80,this,``)),g(F,83,this),y(this,Yf,g(F,84,this)),g(F,87,this),y(this,Xf,g(F,88,this,`noreferrer noopener`)),g(F,91,this),y(this,Zf,g(F,92,this)),g(F,95,this),y(this,Qf,g(F,96,this)),g(F,99,this),y(this,$f,g(F,100,this)),g(F,103,this),y(this,ep,g(F,104,this)),g(F,107,this),y(this,tp,g(F,108,this)),g(F,111,this),y(this,np,g(F,112,this)),g(F,115,this),y(this,rp,g(F,116,this)),g(F,119,this)}get validity(){return this.isButton()?this.button.validity:Vu}get validationMessage(){return this.isButton()?this.button.validationMessage:``}firstUpdated(){this.isButton()&&this.formControlController.updateValidity()}handleBlur(){this.hasFocus=!1,this.removeState(`--focused`),this.emit(`kk-blur`)}handleFocus(){this.hasFocus=!0,this.addState(`--focused`),this.emit(`kk-focus`)}handleClick(){this.type===`submit`&&this.formControlController.submit(this),this.type===`reset`&&this.formControlController.reset(this)}handleInvalid(e){this.formControlController.setValidity(!1),Yd(this,e)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.toggleState(`--disabled`,this.disabled),this.isButton()&&this.formControlController.updateValidity()}handleLoadingChange(){this.toggleState(`--loading`,this.loading)}click(){this.button.click()}focus(e){this.button.focus(e)}blur(){this.button.blur()}checkValidity(){return!this.isButton()||this.button.checkValidity()}getForm(){return this.formControlController.getForm()}reportValidity(){return!this.isButton()||this.button.reportValidity()}setCustomValidity(e){this.isButton()&&(this.button.setCustomValidity(e),this.formControlController.updateValidity())}render(){let e=Dc(this.tema,this.variant),t=this.variant===`text`,n=this.isLink(),r=n?ju`a`:ju`button`;return Nu`
      <${r}
        part="base"
        class=${O({button:!0,"button--default":!e&&!t,"button--tema":!!e&&!t,[`tema--${e}`]:!!e,"button--text":t,"button--small":this.size===`small`,"button--medium":this.size===`medium`,"button--large":this.size===`large`,"button--caret":this.caret,"button--circle":this.circle,"button--disabled":this.disabled,"button--focused":this.hasFocus,"button--loading":this.loading,"button--standard":!this.outline,"button--outline":this.outline,"button--pill":this.pill,"button--swipe":this.swipe,"button--expand":this.expand,"button--rtl":this.localize.dir()===`rtl`,"button--has-label":this.hasSlotController.test(`[default]`),"button--has-prefix":this.hasSlotController.test(`prefix`),"button--has-suffix":this.hasSlotController.test(`suffix`)})}
        ?disabled=${E(n?void 0:this.disabled)}
        type=${E(n?void 0:this.type)}
        title=${this.title}
        name=${E(n?void 0:this.name)}
        value=${E(n?void 0:this.value)}
        href=${E(n&&!this.disabled?this.href:void 0)}
        target=${E(n?this.target:void 0)}
        download=${E(n?this.download:void 0)}
        rel=${E(n?this.rel:void 0)}
        role=${E(n?void 0:`button`)}
        aria-disabled=${this.disabled?`true`:`false`}
        tabindex=${this.disabled?`-1`:`0`}
        @blur=${this.handleBlur}
        @focus=${this.handleFocus}
        @invalid=${this.isButton()?this.handleInvalid:null}
        @click=${this.handleClick}
      >
        ${this.swipe?Nu`<span part="decor" class="button__decor"></span>`:``}
        <slot name="prefix" part="prefix" class="button__prefix"></slot>
        ${this.expand?Nu`<span class="button__reveal"><slot part="label" class="button__label"></slot></span>`:Nu`<slot part="label" class="button__label"></slot>`}
        <slot name="suffix" part="suffix" class="button__suffix"></slot>
        ${this.caret?Nu` <kk-icon part="caret" class="button__caret" library="system" name="caret"></kk-icon> `:``}
        ${this.loading?Nu`<kk-spinner part="spinner"></kk-spinner>`:``}
      </${r}>
    `}};F=p(kf),Af=new WeakMap,jf=new WeakMap,Mf=new WeakMap,Nf=new WeakMap,Pf=new WeakMap,Ff=new WeakMap,If=new WeakMap,Lf=new WeakMap,Rf=new WeakMap,zf=new WeakMap,Bf=new WeakMap,Vf=new WeakMap,Hf=new WeakMap,Uf=new WeakMap,Wf=new WeakMap,Gf=new WeakMap,Kf=new WeakMap,qf=new WeakMap,Jf=new WeakMap,Yf=new WeakMap,Xf=new WeakMap,Zf=new WeakMap,Qf=new WeakMap,$f=new WeakMap,ep=new WeakMap,tp=new WeakMap,np=new WeakMap,rp=new WeakMap,_(F,4,`button`,Of,I,Af),_(F,4,`hasFocus`,Df,I,jf),_(F,4,`invalid`,Ef,I,Mf),_(F,4,`title`,Tf,I,Nf),_(F,4,`tema`,wf,I,Pf),_(F,4,`variant`,Cf,I,Ff),_(F,4,`size`,Sf,I,If),_(F,4,`caret`,xf,I,Lf),_(F,4,`disabled`,bf,I,Rf),_(F,4,`loading`,yf,I,zf),_(F,4,`outline`,vf,I,Bf),_(F,4,`pill`,_f,I,Vf),_(F,4,`circle`,gf,I,Hf),_(F,4,`swipe`,hf,I,Uf),_(F,4,`expand`,mf,I,Wf),_(F,4,`type`,pf,I,Gf),_(F,4,`name`,ff,I,Kf),_(F,4,`value`,df,I,qf),_(F,4,`href`,uf,I,Jf),_(F,4,`target`,lf,I,Yf),_(F,4,`rel`,cf,I,Xf),_(F,4,`download`,sf,I,Zf),_(F,4,`form`,of,I,Qf),_(F,4,`formAction`,af,I,$f),_(F,4,`formEnctype`,rf,I,ep),_(F,4,`formMethod`,nf,I,tp),_(F,4,`formNoValidate`,tf,I,np),_(F,4,`formTarget`,ef,I,rp),_(F,1,`handleDisabledChange`,$d,I),_(F,1,`handleLoadingChange`,Qd,I),h(F,I),v(I,`styles`,[Mc,Oc,Zd]),v(I,`dependencies`,{"kk-icon":ql,"kk-spinner":qd}),I.define(`kk-button`);var ip=b`
  :host {
    --kk-card-border-color: var(--kk-color-neutral-200);
    --kk-card-border-radius: var(--kk-border-radius-medium);
    --kk-card-border-width: 1px;
    --kk-card-padding: var(--kk-spacing-large);
    --kk-card-image-size: 12rem;
    /*
     * A tinta da variante sai da folha de tema, onde a receita é única para cartão,
     * alerta e indicador. Ficam como botões do componente para quem precise de um
     * cartão mais ou menos tingido que os irmãos — o que não pode é cada componente
     * escolher a própria força e a família se desfazer.
     */
    --kk-card-tint-extent: var(--kk-tint-extent);
    --kk-card-tint-strength: var(--kk-tint-strength);

    /*
     * NÃO declare container-type aqui.
     *
     * Houve uma tentativa de pôr container-type: inline-size neste :host, para uma
     * consulta @container que reduzia o padding abaixo de 300px. Só que essa
     * propriedade aplica contenção de tamanho inline — o conteúdo deixa de contribuir
     * para a largura do próprio elemento —, e num elemento dimensionado pelo conteúdo,
     * como este, as duas coisas juntas resolvem para ZERO. O cartão sumia da tela: 0px
     * em bloco comum, 0px como item de flex, 0px até com max-width declarado, porque
     * max-width limita mas não define largura. Sobrava um risco vertical.
     *
     * Contenção inline só é segura em elemento de largura definida — e um cartão, que
     * tanto ocupa a linha inteira quanto fica lado a lado num flex, não é um deles. Se
     * o padding responsivo voltar a fazer falta, ele tem de vir de outro mecanismo (um
     * atributo size, por exemplo), não de container query no host.
     */
    display: inline-block;
  }

  .card {
    display: flex;
    flex-direction: column;
    background-color: var(--kk-panel-background-color);
    box-shadow: var(--kk-shadow-x-small);
    border: solid var(--kk-card-border-width) var(--kk-card-border-color);
    border-radius: var(--kk-card-border-radius);
  }

  /*
   * O cartão com variante: uma faixa de acento no topo e o corpo tingido pela mesma
   * cor, desbotando para o fundo do painel.
   *
   * É a mesma gramática de kk-alert e kk-stat — faixa de acento e véu da mesma cor —,
   * e isso é de propósito: um alerta, um cartão de destaque e um indicador lado a
   * lado têm de parecer da mesma família. A receita do véu (força e alcance) está em
   * themes/kobi.css, com o porquê escrito lá; aqui fica só a montagem.
   *
   * Cada variante declara só a cor de acento; a tinta sai dela. Um segundo token por
   * variante seria uma segunda chance de as duas discordarem.
   *
   * --kk-card-accent-color fica sem valor no cartão comum: sem variante nenhuma
   * regra daqui se aplica, e a aparência é a do cartão sem tinta.
   */
  .card--variant {
    --kk-card-tint-color: color-mix(
      in oklab,
      var(--kk-card-accent-color) var(--kk-card-tint-strength),
      transparent
    );

    border-block-start-width: calc(var(--kk-card-border-width) * 3);
    border-block-start-color: var(--kk-card-accent-color);
    background-image: linear-gradient(
      to bottom,
      var(--kk-card-tint-color),
      transparent var(--kk-card-tint-extent)
    );
  }

  .card--primary {
    --kk-card-accent-color: var(--kk-color-primary-600);
  }

  .card--success {
    --kk-card-accent-color: var(--kk-color-success-600);
  }

  .card--neutral {
    --kk-card-accent-color: var(--kk-color-neutral-600);
  }

  .card--warning {
    --kk-card-accent-color: var(--kk-color-warning-600);
  }

  .card--danger {
    --kk-card-accent-color: var(--kk-color-danger-600);
  }

  .card__image {
    display: flex;
    border-start-start-radius: var(--kk-card-border-radius);
    border-start-end-radius: var(--kk-card-border-radius);
    margin: calc(-1 * var(--kk-card-border-width));
    overflow: hidden;
  }

  .card__image::slotted(img) {
    display: block;
    width: 100%;
  }

  .card:not(.card--has-image) .card__image {
    display: none;
  }

  .card__header {
    display: block;
    border-block-end: solid var(--kk-card-border-width) var(--kk-card-border-color);
    padding: calc(var(--kk-card-padding) / 2) var(--kk-card-padding);
  }

  .card:not(.card--has-header) .card__header {
    display: none;
  }

  .card:not(.card--has-image) .card__header {
    border-start-start-radius: var(--kk-card-border-radius);
    border-start-end-radius: var(--kk-card-border-radius);
  }

  .card__body {
    display: block;
    padding: var(--kk-card-padding);
  }

  .card--has-footer .card__footer {
    display: block;
    border-block-start: solid var(--kk-card-border-width) var(--kk-card-border-color);
    padding: var(--kk-card-padding);
  }

  .card:not(.card--has-footer) .card__footer {
    display: none;
  }

  /*
   * O cartão horizontal é uma grade de duas colunas — imagem e conteúdo —, e não um
   * flex em linha: o conteúdo precisa empilhar cabeçalho, corpo e rodapé por dentro,
   * o que exige uma coluna própria em vez de virar mais um irmão da imagem.
   */
  .card--horizontal {
    display: grid;
    grid-template-columns: var(--kk-card-image-size) minmax(0, 1fr);
    grid-template-rows: auto 1fr auto;
  }

  .card--horizontal .card__image {
    grid-row: 1 / -1;
    block-size: 100%;
    margin: calc(-1 * var(--kk-card-border-width));
    margin-inline-end: 0;
    border-radius: 0;
    border-start-start-radius: var(--kk-card-border-radius);
    border-end-start-radius: var(--kk-card-border-radius);
  }

  .card--horizontal .card__image::slotted(img) {
    block-size: 100%;
    object-fit: cover;
  }

  /* Sem imagem, o conteúdo toma a largura toda em vez de deixar a coluna vazia. */
  .card--horizontal:not(.card--has-image) {
    grid-template-columns: minmax(0, 1fr);
  }

  .card--horizontal .card__header,
  .card--horizontal .card__body,
  .card--horizontal .card__footer {
    grid-column: -2;
  }
`,ap,op,sp,cp,lp,up,dp=class extends (sp=j,op=[k({reflect:!0})],ap=[k({reflect:!0})],sp){constructor(){super(...arguments),v(this,`hasSlotController`,new fl(this,`footer`,`header`,`image`)),y(this,lp,g(cp,8,this,`vertical`)),g(cp,11,this),y(this,up,g(cp,12,this,`default`)),g(cp,15,this)}render(){return x`
      <div
        part="base"
        class=${O({card:!0,"card--horizontal":this.orientation===`horizontal`,"card--has-footer":this.hasSlotController.test(`footer`),"card--has-image":this.hasSlotController.test(`image`),"card--has-header":this.hasSlotController.test(`header`),"card--variant":this.variant!=="default",[`card--${this.variant}`]:this.variant!=="default"})}
      >
        <slot name="image" part="image" class="card__image"></slot>
        <slot name="header" part="header" class="card__header"></slot>
        <slot part="body" class="card__body"></slot>
        <slot name="footer" part="footer" class="card__footer"></slot>
      </div>
    `}};cp=p(sp),lp=new WeakMap,up=new WeakMap,_(cp,4,`orientation`,op,dp,lp),_(cp,4,`variant`,ap,dp,up),h(cp,dp),v(dp,`styles`,[Mc,ip]),dp.define(`kk-card`);function fp(e,t){if(!(e>0)||t<1)return 1;let n=e/t,r=10**Math.floor(Math.log10(n)),i=n/r;return(i<=1?1:i<=2?2:i<=2.5?2.5:i<=5?5:10)*r}var pp=e=>Number.parseFloat(e.toPrecision(12));function mp(e,t,n,r){let i=n??Math.min(0,...e),a=r??Math.max(0,...e);a<=i&&(a=i+1);let o=fp(a-i,Math.max(1,t));n===void 0&&(i=pp(Math.floor(i/o)*o)),r===void 0&&(a=pp(Math.ceil(a/o)*o));let s=[],c=Math.ceil(pp(i/o))*o;for(let e=c;e<=a+o*1e-9;e+=o)s.push(pp(e));return{piso:i,teto:a,marcas:s}}function hp(e,t,n){let r=Math.max(0,...e);return t<=0?Math.max(1,e.length):Math.max(1,Math.ceil((r+n)/t))}var gp=e=>typeof e==`number`&&Number.isFinite(e);function _p(e){let t=e.categorias.length,n=e.tamanhoDoTexto,r=n*.5,i=e.series.map(e=>({...e,eixo:e.eixo??`esquerdo`})),a=e=>e.valores.slice(0,t).filter(gp),o=[`esquerdo`,`direito`].filter(e=>i.some(t=>t.eixo===e)),s=t=>e.eixos?.[t]?.formatar??String,c=o.some(t=>(e.eixos?.[t]?.titulo??``)!==``),l=(e.marcas??[]).some(e=>e.indice>=0&&e.indice<t),u=i.filter(e=>e.tipo===`barra`),d=e.valoresNasBarras?u.flatMap(e=>a(e).filter(e=>e!==0).map(t=>s(e.eixo)(t))):[],f=Math.max(0,...d.map(e.medirTexto)),p=t>0?n+r*2:r,m=r+n/2;c&&(m+=n+r),l&&(m=Math.max(m,n*1.6+r*2));let ee=new Map,te=Math.max(2,Math.min(6,Math.floor((e.altura-m-p)/(n*2.5))));for(let t of o){let n=i.filter(e=>e.eixo===t).flatMap(a),r=e.eixos?.[t];ee.set(t,mp(n,te,r?.min,r?.max))}let h=t=>{let n=ee.get(t);if(n===void 0)return 0;let r=e.eixos?.[t]?.titulo??``;return Math.max(e.medirTexto(r)/2,...n.marcas.map(n=>e.medirTexto(s(t)(n))))},g=e.categorias.map(t=>e.medirTexto(t)),_=ee.has(`esquerdo`)?h(`esquerdo`)+r*2:r,v=ee.has(`direito`)?h(`direito`)+r*2:r,ne=Math.max(0,e.largura-_-v),re=t>0?ne/t:0,ie=u.length>0?re*.72/u.length:0,y=f>0&&f>ie+r;f>0&&(m=Math.max(m,(y?f:n)+r*2));let ae={x:_,y:m,largura:ne,altura:Math.max(0,e.altura-m-p)},oe={largura:e.largura,altura:e.altura,area:ae,eixos:[],grades:[],zero:null,barras:[],linhas:[],rotulos:[],marcas:[],valoresEmPe:!1,passo:re};if(t===0||ae.largura<=0||ae.altura<=0)return oe;let se=(e,t)=>{let n=ee.get(e);if(n===void 0)return ae.y+ae.altura;let r=(t-n.piso)/(n.teto-n.piso||1);return ae.y+ae.altura-Math.max(0,Math.min(1,r))*ae.altura},ce=e=>ae.x+re*(e+.5),le=o.map(t=>{let n=ee.get(t)??{piso:0,teto:1,marcas:[]};return{lado:t,piso:n.piso,teto:n.teto,marcas:n.marcas.map(e=>({valor:e,y:se(t,e),texto:s(t)(e)})),titulo:e.eixos?.[t]?.titulo??``,x:t===`esquerdo`?ae.x-r:ae.x+ae.largura+r}}),ue=le[0],de=ue!==void 0&&ue.piso<0&&ue.teto>0,fe=re*.72,pe=u.length>1?Math.min(2,fe*.08):0,me=u.length>0?Math.max(.5,(fe-pe*(u.length-1))/u.length):0,he=[],ge=0;i.forEach((n,i)=>{if(n.tipo!==`barra`)return;let a=ge*(me+pe);ge+=1;for(let o=0;o<t;o++){let t=n.valores[o];if(!gp(t))continue;let c=se(n.eixo,0),l=se(n.eixo,t),u=ce(o)-fe/2+a,d=Math.min(c,l),f=e.valoresNasBarras&&t!==0?{conteudo:s(n.eixo)(t),x:u+me/2,y:d-r/2}:void 0;he.push({serie:i,indice:o,x:u,y:d,largura:me,altura:Math.abs(c-l),valor:t,texto:f})}});let _e=[];i.forEach((e,n)=>{if(e.tipo!==`linha`)return;let r=[],i=[];for(let n=0;n<t;n++){let t=e.valores[n];gp(t)?i.push({indice:n,x:ce(n),y:se(e.eixo,t),valor:t}):(i.length>0&&r.push(i),i=[])}i.length>0&&r.push(i),_e.push({serie:n,trechos:r})});let b=hp(g,re,r*2),ve=[],ye=-1/0;for(let n=0;n<t;n+=b){let t=e.categorias[n]??``,i=(g[n]??0)/2,a=Math.min(Math.max(ce(n),i),e.largura-i);a-i<ye+r||(ve.push({indice:n,x:a,texto:t}),ye=a+i)}let be=(e.marcas??[]).filter(e=>e.indice>=0&&e.indice<t).sort((e,t)=>e.indice-t.indice).map((e,t)=>({numero:t+1,indice:e.indice,x:ce(e.indice),rotulo:e.rotulo}));return{...oe,eixos:le,grades:ue?.marcas.map(e=>e.y)??[],zero:de?se(ue.lado,0):null,barras:he,linhas:_e,rotulos:ve,marcas:be,valoresEmPe:y}}function vp(e,t,n,r){let i=t.map((t,n)=>[t,e.valores[n]]).filter(e=>gp(e[1]));if(i.length===0)return e.nome;if(i.length<=12)return`${e.nome}: ${i.map(([e,t])=>`${e} ${n(t)}`).join(`, `)}`;let a=i.map(e=>e[1]);return`${e.nome}: ${r(n(Math.min(...a)),n(Math.max(...a)),n(a.at(-1)??0))}`}var yp=b`
  :host {
    --kk-chart-height: 12rem;
    --kk-chart-grid-color: var(--kk-color-neutral-200);
    --kk-chart-axis-color: var(--kk-color-neutral-600);
    --kk-chart-marker-color: var(--kk-color-neutral-600);
    --kk-chart-bar-radius: 2px;

    display: block;
    font-size: var(--kk-font-size-x-small);
  }

  .chart {
    display: grid;
    gap: var(--kk-spacing-x-small);
    margin: 0;
  }

  /* A medida é desta caixa; o SVG é absoluto, e redesenhar não mexe nela. */
  .chart__area {
    position: relative;
    block-size: var(--kk-chart-height);
  }

  /* O tempo anda da esquerda para a direita em todo idioma. */
  .chart__svg {
    position: absolute;
    inset: 0;
    overflow: visible;
    direction: ltr;
    font-variant-numeric: tabular-nums;
  }

  .chart__grade {
    stroke: var(--kk-chart-grid-color);
    stroke-width: 1;
  }

  .chart__base {
    stroke: var(--kk-chart-axis-color);
    stroke-width: 1;
  }

  .chart__eixo text {
    fill: var(--kk-chart-axis-color);
  }

  .chart__titulo {
    font-weight: var(--kk-font-weight-semibold);
  }

  .chart__barra {
    rx: var(--kk-chart-bar-radius);
  }

  .chart__valor {
    fill: var(--kk-color-neutral-900);
    font-size: 0.9em;
  }

  .chart__linha {
    fill: none;
    stroke: var(--cor);
    stroke-width: var(--espessura);
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  .chart__ponto {
    fill: transparent;
  }

  .chart__ponto--solto {
    fill: var(--cor);
  }

  .chart__ponto:hover {
    fill: var(--cor);
    fill-opacity: 0.35;
  }

  .chart__ponto--solto:hover {
    fill-opacity: 1;
  }

  .chart__marca line {
    stroke: var(--kk-chart-marker-color);
    stroke-dasharray: 3 3;
  }

  .chart__marca circle {
    fill: var(--kk-chart-marker-color);
  }

  .chart__marca text {
    fill: var(--kk-color-neutral-0);
    font-size: 0.9em;
    font-weight: var(--kk-font-weight-semibold);
    pointer-events: none;
  }

  .chart__legenda {
    display: flex;
    flex-wrap: wrap;
    gap: var(--kk-spacing-2x-small) var(--kk-spacing-medium);
  }

  .chart__item {
    display: inline-flex;
    align-items: center;
    gap: var(--kk-spacing-2x-small);
  }

  .chart__amostra {
    display: inline-block;
    inline-size: 0.75em;
    block-size: 0.75em;
    border-radius: 2px;
    background: var(--cor);
  }

  .chart__amostra--linha {
    inline-size: 1.25em;
    block-size: 0;
    border-block-start: 2px solid var(--cor);
    border-radius: 0;
    background: none;
  }

  .chart__amostra--tracejada {
    border-block-start-style: dashed;
  }

  .chart__notas {
    margin: 0;
    padding-inline-start: 1.5em;
    color: var(--kk-chart-axis-color);
  }

  @media (forced-colors: active) {
    .chart__linha,
    .chart__grade,
    .chart__base,
    .chart__marca line {
      stroke: CanvasText;
    }

    .chart__barra,
    .chart__ponto--solto,
    .chart__eixo text,
    .chart__marca circle {
      fill: CanvasText;
    }
  }
`;function bp(e){return t=>{if(t===null||t.trim()===``)return e;try{let n=JSON.parse(t);return typeof n==typeof e&&Array.isArray(n)===Array.isArray(e)?n:e}catch{return e}}}function xp(e){let t=(e??``).trim();return t.startsWith(`[`)?bp([])(t).map(String):t===``?[]:t.split(`,`).map(e=>e.trim())}var L=e=>String(Math.round(e*100)/100),Sp=(e,t)=>e.cor??`var(--kk-color-series-${t%8+1})`,Cp,wp,Tp,Ep,Dp,Op,kp,Ap,jp,Mp,Np,Pp,Fp,Ip,Lp,Rp,zp=class extends (Ap=j,kp=[A()],Op=[k({converter:{fromAttribute:xp}})],Dp=[k({converter:{fromAttribute:bp([])}})],Ep=[k({converter:{fromAttribute:bp({})}})],Tp=[k({converter:{fromAttribute:bp([])}})],wp=[k({attribute:`show-values`,type:Boolean,reflect:!0})],Cp=[k()],Ap){constructor(){super(...arguments),v(this,`localize`,new Cc(this)),v(this,`observador`),v(this,`quadro`,0),v(this,`regua`),y(this,Mp,g(jp,8,this,{largura:0,altura:0,tamanho:12,fonte:`12px sans-serif`})),g(jp,11,this),y(this,Np,g(jp,12,this,[])),g(jp,15,this),y(this,Pp,g(jp,16,this,[])),g(jp,19,this),y(this,Fp,g(jp,20,this,{})),g(jp,23,this),y(this,Ip,g(jp,24,this,[])),g(jp,27,this),y(this,Lp,g(jp,28,this,!1)),g(jp,31,this),y(this,Rp,g(jp,32,this,``)),g(jp,35,this),v(this,`medirTexto`,e=>(this.regua===void 0&&(this.regua=document.createElement(`canvas`).getContext(`2d`)),this.regua===null?e.length*this.medida.tamanho*.55:(this.regua.font=this.medida.fonte,this.regua.measureText(e).width)))}connectedCallback(){super.connectedCallback(),this.observador=new ResizeObserver(e=>{let t=e[0]?.contentRect;t!==void 0&&(cancelAnimationFrame(this.quadro),this.quadro=requestAnimationFrame(()=>{let e=getComputedStyle(this),n=Number.parseFloat(e.fontSize)||12,r=this.shadowRoot?.querySelector(`.chart__area`);this.medida={largura:t.width,altura:r?.clientHeight||Number.parseFloat(e.getPropertyValue(`--kk-chart-height`))||192,tamanho:n,fonte:`${n}px ${e.fontFamily}`}}))}),this.observador.observe(this),this.hasUpdated&&this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),this.observador?.disconnect(),this.observador=void 0,cancelAnimationFrame(this.quadro)}formatarDe(e){return this.axes[e]?.formatar??(e=>this.localize.escrita().numero(e))}dicaDe(e){return this.axes[e]?.dica??this.formatarDe(e)}eixos(){let e=e=>({...this.axes[e],formatar:this.formatarDe(e)});return{esquerdo:e(`esquerdo`),direito:e(`direito`)}}resumo(){let e=this.series.map(e=>vp(e,this.labels,this.dicaDe(e.eixo??`esquerdo`),(e,t,n)=>this.localize.term(`sparklineSummary`,e,t,n))),t=this.markers.filter(e=>e.indice>=0&&e.indice<this.labels.length).map(e=>`${this.labels[e.indice]}: ${e.rotulo}`);return[this.label,...e,...t].filter(e=>e!==``).join(`. `)}desenharSvg(e){let{area:t}=e,n=this.medida.tamanho,r=t.x+t.largura,i=e.zero??t.y+t.altura,a=(e,t,n)=>{let r=this.series[e];return`${this.labels[t]??``} \xB7 ${r?.nome??``}: ${this.dicaDe(r?.eixo??`esquerdo`)(n)}`};return rt`
      <svg
        part="svg"
        class="chart__svg"
        width=${L(e.largura)}
        height=${L(e.altura)}
        viewBox="0 0 ${L(e.largura)} ${L(e.altura)}"
        aria-hidden="true"
      >
        ${e.grades.map(e=>rt`<line class="chart__grade" x1=${L(t.x)} x2=${L(r)} y1=${L(e)} y2=${L(e)} />`)}
        ${e.eixos.map(e=>rt`<g class="chart__eixo" text-anchor=${e.lado===`esquerdo`?`end`:`start`}>
            ${e.marcas.map(t=>rt`<text x=${L(e.x)} y=${L(t.y)} dominant-baseline="middle">${t.texto}</text>`)}
            ${e.titulo===``?S:rt`<text class="chart__titulo" x=${L(e.x)} y=${L(t.y-n)}>${e.titulo}</text>`}
          </g>`)}
        ${e.marcas.map(e=>rt`<g class="chart__marca">
            <line x1=${L(e.x)} x2=${L(e.x)} y1=${L(t.y)} y2=${L(t.y+t.altura)} />
            <circle cx=${L(e.x)} cy=${L(t.y-n*.8)} r=${L(n*.75)}><title>${e.rotulo}</title></circle>
            <text x=${L(e.x)} y=${L(t.y-n*.8)} text-anchor="middle" dominant-baseline="central">${e.numero}</text>
          </g>`)}
        ${e.barras.map(e=>rt`<rect
            class="chart__barra"
            x=${L(e.x)}
            y=${L(e.y)}
            width=${L(e.largura)}
            height=${L(Math.max(0,e.altura))}
            style=${`fill: ${Sp(this.series[e.serie]??{nome:``,tipo:`barra`,valores:[]},e.serie)}`}
          ><title>${a(e.serie,e.indice,e.valor)}</title></rect>`)}
        ${e.barras.map(t=>t.texto===void 0?S:e.valoresEmPe?rt`<text class="chart__valor" x=${L(t.texto.x)} y=${L(t.texto.y)} dominant-baseline="central"
                  transform="rotate(-90 ${L(t.texto.x)} ${L(t.texto.y)})">${t.texto.conteudo}</text>`:rt`<text class="chart__valor" x=${L(t.texto.x)} y=${L(t.texto.y)} text-anchor="middle">${t.texto.conteudo}</text>`)}
        <line class="chart__base" x1=${L(t.x)} x2=${L(r)} y1=${L(i)} y2=${L(i)} />
        ${e.linhas.map(t=>{let n=this.series[t.serie],r=Sp(n??{nome:``,tipo:`linha`,valores:[]},t.serie),i=n?.espessura??2;return rt`<g class="chart__serie" style=${`--cor: ${r}; --espessura: ${i}px`}>
            ${t.trechos.map(e=>e.length===1?S:rt`<polyline
                    class="chart__linha"
                    points=${e.map(e=>`${L(e.x)},${L(e.y)}`).join(` `)}
                    stroke-dasharray=${n?.tracejada===!0?`5 4`:S}
                  />`)}
            ${t.trechos.flat().map(n=>{let r=t.trechos.some(e=>e.length===1&&e[0]===n),o=r?i*1.6:Math.max(i*1.5,Math.min(6,e.passo/2));return rt`<circle
                class=${r?`chart__ponto chart__ponto--solto`:`chart__ponto`}
                cx=${L(n.x)}
                cy=${L(n.y)}
                r=${L(o)}
              ><title>${a(t.serie,n.indice,n.valor)}</title></circle>`})}
          </g>`})}
        <g class="chart__eixo" text-anchor="middle">
          ${e.rotulos.map(e=>rt`<text x=${L(e.x)} y=${L(t.y+t.altura+n*.5)} dominant-baseline="hanging">${e.texto}</text>`)}
        </g>
      </svg>
    `}render(){let e=_p({largura:this.medida.largura,altura:this.medida.altura,categorias:this.labels,series:this.series,eixos:this.eixos(),marcas:this.markers,valoresNasBarras:this.showValues,tamanhoDoTexto:this.medida.tamanho,medirTexto:this.medirTexto});return x`
      <div part="base" class="chart" role="img" aria-label=${this.resumo()}>
        <div class="chart__area">${e.largura>0?this.desenharSvg(e):S}</div>
        ${this.series.length===0?S:x`<div part="legend" class="chart__legenda" aria-hidden="true">
              ${this.series.map((e,t)=>x`<span class="chart__item">
                  <span
                    class=${`chart__amostra chart__amostra--${e.tipo}${e.tracejada===!0?` chart__amostra--tracejada`:``}`}
                    style=${`--cor: ${Sp(e,t)}`}
                  ></span>${e.nome}
                </span>`)}
            </div>`}
        ${e.marcas.length===0?S:x`<ol part="notes" class="chart__notas" aria-hidden="true">
              ${e.marcas.map(e=>x`<li value=${e.numero}>${this.labels[e.indice]} · ${e.rotulo}</li>`)}
            </ol>`}
      </div>
    `}};jp=p(Ap),Mp=new WeakMap,Np=new WeakMap,Pp=new WeakMap,Fp=new WeakMap,Ip=new WeakMap,Lp=new WeakMap,Rp=new WeakMap,_(jp,4,`medida`,kp,zp,Mp),_(jp,4,`labels`,Op,zp,Np),_(jp,4,`series`,Dp,zp,Pp),_(jp,4,`axes`,Ep,zp,Fp),_(jp,4,`markers`,Tp,zp,Ip),_(jp,4,`showValues`,wp,zp,Lp),_(jp,4,`label`,Cp,zp,Rp),h(jp,zp),v(zp,`styles`,[Mc,yp]),zp.define(`kk-chart`);var Bp=b`
  :host {
    display: inline-block;
  }

  .checkbox {
    position: relative;
    display: inline-flex;
    align-items: flex-start;
    font-family: var(--kk-input-font-family);
    font-weight: var(--kk-input-font-weight);
    color: var(--kk-input-label-color);
    vertical-align: middle;
    cursor: pointer;
  }

  .checkbox--small {
    --kk-checkbox-toggle-size: var(--kk-toggle-size-small);
    font-size: var(--kk-input-font-size-small);
  }

  .checkbox--medium {
    --kk-checkbox-toggle-size: var(--kk-toggle-size-medium);
    font-size: var(--kk-input-font-size-medium);
  }

  .checkbox--large {
    --kk-checkbox-toggle-size: var(--kk-toggle-size-large);
    font-size: var(--kk-input-font-size-large);
  }

  .checkbox__control {
    flex: 0 0 auto;
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: var(--kk-checkbox-toggle-size);
    height: var(--kk-checkbox-toggle-size);
    border: solid var(--kk-input-border-width) var(--kk-input-border-color);
    border-radius: 2px;
    background-color: var(--kk-input-background-color);
    color: var(--kk-color-neutral-0);
    transition:
      var(--kk-transition-fast) border-color,
      var(--kk-transition-fast) background-color,
      var(--kk-transition-fast) color,
      var(--kk-transition-fast) box-shadow;
  }

  .checkbox__input {
    position: absolute;
    opacity: 0;
    padding: 0;
    margin: 0;
    pointer-events: none;
  }

  .checkbox__checked-icon,
  .checkbox__indeterminate-icon {
    display: inline-flex;
    width: var(--kk-checkbox-toggle-size);
    height: var(--kk-checkbox-toggle-size);
  }

  /* Hover */
  .checkbox:not(.checkbox--checked):not(.checkbox--disabled) .checkbox__control:hover {
    border-color: var(--kk-input-border-color-hover);
    background-color: var(--kk-input-background-color-hover);
  }

  /* Focus */
  .checkbox:not(.checkbox--checked):not(.checkbox--disabled) .checkbox__input:focus-visible ~ .checkbox__control {
    outline: var(--kk-focus-ring);
    outline-offset: var(--kk-focus-ring-offset);
  }

  /* Marcado/indeterminado */
  .checkbox--checked .checkbox__control,
  .checkbox--indeterminate .checkbox__control {
    border-color: var(--kk-color-primary-600);
    background-color: var(--kk-color-primary-600);
  }

  /* Marcado/indeterminado + hover */
  .checkbox.checkbox--checked:not(.checkbox--disabled) .checkbox__control:hover,
  .checkbox.checkbox--indeterminate:not(.checkbox--disabled) .checkbox__control:hover {
    border-color: var(--kk-color-primary-500);
    background-color: var(--kk-color-primary-500);
  }

  /* Marcado/indeterminado + foco */
  .checkbox.checkbox--checked:not(.checkbox--disabled) .checkbox__input:focus-visible ~ .checkbox__control,
  .checkbox.checkbox--indeterminate:not(.checkbox--disabled) .checkbox__input:focus-visible ~ .checkbox__control {
    outline: var(--kk-focus-ring);
    outline-offset: var(--kk-focus-ring-offset);
  }

  /* Disabled */
  .checkbox--disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .checkbox__label {
    display: inline-block;
    color: var(--kk-input-label-color);
    line-height: var(--kk-checkbox-toggle-size);
    margin-inline-start: 0.5em;
    user-select: none;
    -webkit-user-select: none;
  }

  :host([required]) .checkbox__label::after {
    content: var(--kk-input-required-content);
    color: var(--kk-input-required-content-color);
    margin-inline-start: var(--kk-input-required-content-offset);
  }
`,Vp=Ac(class extends jc{constructor(e){if(super(e),e.type!==kc.PROPERTY&&e.type!==kc.ATTRIBUTE&&e.type!==kc.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!hl(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===it||t===S)return t;let n=e.element,r=e.name;if(e.type===kc.PROPERTY){if(t===n[r])return it}else if(e.type===kc.BOOLEAN_ATTRIBUTE){if(!!t===n.hasAttribute(r))return it}else if(e.type===kc.ATTRIBUTE&&n.getAttribute(r)===t+``)return it;return _l(e),t}}),Hp=b`
  .form-control .form-control__label {
    display: none;
  }

  .form-control .form-control__help-text {
    display: none;
  }

  /* Label */
  .form-control--has-label .form-control__label {
    display: inline-block;
    color: var(--kk-input-label-color);
    margin-block-end: var(--kk-spacing-3x-small);
  }

  .form-control--has-label.form-control--small .form-control__label {
    font-size: var(--kk-input-label-font-size-small);
  }

  .form-control--has-label.form-control--medium .form-control__label {
    font-size: var(--kk-input-label-font-size-medium);
  }

  .form-control--has-label.form-control--large .form-control__label {
    font-size: var(--kk-input-label-font-size-large);
  }

  :host([required]) .form-control--has-label .form-control__label::after {
    content: var(--kk-input-required-content);
    margin-inline-start: var(--kk-input-required-content-offset);
    color: var(--kk-input-required-content-color);
  }

  /* Texto de ajuda */
  .form-control--has-help-text .form-control__help-text {
    display: block;
    color: var(--kk-input-help-text-color);
    margin-block-start: var(--kk-spacing-3x-small);
  }

  .form-control--has-help-text.form-control--small .form-control__help-text {
    font-size: var(--kk-input-help-text-font-size-small);
  }

  .form-control--has-help-text.form-control--medium .form-control__help-text {
    font-size: var(--kk-input-help-text-font-size-medium);
  }

  .form-control--has-help-text.form-control--large .form-control__help-text {
    font-size: var(--kk-input-help-text-font-size-large);
  }

  .form-control--has-help-text.form-control--radio-group .form-control__help-text {
    margin-block-start: var(--kk-spacing-2x-small);
  }

  /* Validation */
  :host(:state(--invalid)) .form-control__label {
    color: var(--kk-danger-fg);
  }

  :host(:state(--invalid)) .form-control__help-text {
    color: var(--kk-danger-fg);
  }
`,Up,Wp,Gp,Kp,qp,Jp,Yp,Xp,Zp,Qp,$p,em,tm,nm,rm,im,R,am,om,sm,cm,lm,um,dm,fm,pm,mm,hm,gm,_m=class extends (im=j,rm=[Ic(`input[type="checkbox"]`)],nm=[A()],tm=[k()],em=[k()],$p=[k()],Qp=[k({reflect:!0})],Zp=[k({type:Boolean,reflect:!0})],Xp=[k({type:Boolean,reflect:!0})],Yp=[k({type:Boolean,reflect:!0})],Jp=[Rc(`checked`)],qp=[k({reflect:!0,converter:Pu})],Kp=[k({type:Boolean,reflect:!0})],Gp=[k({attribute:`help-text`})],Wp=[Vc(`disabled`,{waitUntilFirstUpdate:!0})],Up=[Vc([`checked`,`indeterminate`,`value`],{waitUntilFirstUpdate:!0})],im){constructor(){super(...arguments),g(R,5,this),v(this,`validade`,new Xd(this,{interacaoEm:[`kk-input`]})),v(this,`hasSlotController`,new fl(this,`help-text`)),y(this,am,g(R,8,this)),g(R,11,this),y(this,om,g(R,12,this,!1)),g(R,15,this),y(this,sm,g(R,16,this,``)),g(R,19,this),y(this,cm,g(R,20,this,``)),g(R,23,this),y(this,lm,g(R,24,this)),g(R,27,this),y(this,um,g(R,28,this,`medium`)),g(R,31,this),y(this,dm,g(R,32,this,!1)),g(R,35,this),y(this,fm,g(R,36,this,!1)),g(R,39,this),y(this,pm,g(R,40,this,!1)),g(R,43,this),v(this,`defaultChecked`,g(R,56,this,!1)),g(R,59,this),y(this,mm,g(R,44,this,``)),g(R,47,this),y(this,hm,g(R,48,this,!1)),g(R,51,this),y(this,gm,g(R,52,this,``)),g(R,55,this)}get validity(){return this.input.validity}get validationMessage(){return this.input.validationMessage}formResetCallback(){this.validade.esquecerInteracao(),this.checked=this.defaultChecked,this.updateValidity()}firstUpdated(){this._internals.setFormValue(this.checked?this.value||`on`:null),this.updateValidity()}handleClick(){this.checked=!this.checked,this.indeterminate=!1,this.emit(`kk-change`)}handleBlur(){this.hasFocus=!1,this.emit(`kk-blur`)}handleInput(){this.emit(`kk-input`)}handleFocus(){this.hasFocus=!0,this.emit(`kk-focus`)}handleDisabledChange(){this.input.disabled=this.disabled,this.updateValidity()}handleStateChange(){this._internals.setFormValue(this.checked?this.value||`on`:null),this.input.checked=this.checked,this.input.indeterminate=this.indeterminate,this.updateValidity()}click(){this.input.click()}focus(e){this.input.focus(e)}blur(){this.input.blur()}checkValidity(){return this.validade.conferir(()=>this._internals.checkValidity())}getForm(){return this._internals.form}reportValidity(){return this.validade.conferir(()=>this._internals.reportValidity())}setCustomValidity(e){this.input.setCustomValidity(e),this.updateValidity()}updateValidity(){this.validade.aplicar(this.input.validity.valid,(e,t)=>this.toggleState(e,t)),this._internals.setValidity(this.input.validity,Jd(this.input),this.input)}render(){let e=this.hasSlotController.test(`help-text`),t=this.helpText?!0:!!e;return x`
      <div
        class=${O({"form-control":!0,"form-control--small":this.size===`small`,"form-control--medium":this.size===`medium`,"form-control--large":this.size===`large`,"form-control--has-help-text":t})}
      >
        <label
          part="base"
          class=${O({checkbox:!0,"checkbox--checked":this.checked,"checkbox--disabled":this.disabled,"checkbox--focused":this.hasFocus,"checkbox--indeterminate":this.indeterminate,"checkbox--small":this.size===`small`,"checkbox--medium":this.size===`medium`,"checkbox--large":this.size===`large`})}
        >
          <input
            class="checkbox__input"
            type="checkbox"
            title=${this.title}
            name=${this.name}
            value=${E(this.value)}
            .indeterminate=${Vp(this.indeterminate)}
            .checked=${Vp(this.checked)}
            .disabled=${this.disabled}
            .required=${this.required}
            aria-checked=${this.checked?`true`:`false`}
            aria-describedby="help-text"
            @click=${this.handleClick}
            @input=${this.handleInput}
            @blur=${this.handleBlur}
            @focus=${this.handleFocus}
          />

          <span
            part="control${this.checked?` control--checked`:``}${this.indeterminate?` control--indeterminate`:``}"
            class="checkbox__control"
          >
            ${this.checked?x`
                  <kk-icon part="checked-icon" class="checkbox__checked-icon" library="system" name="check"></kk-icon>
                `:``}
            ${!this.checked&&this.indeterminate?x`
                  <kk-icon
                    part="indeterminate-icon"
                    class="checkbox__indeterminate-icon"
                    library="system"
                    name="indeterminate"
                  ></kk-icon>
                `:``}
          </span>

          <div part="label" class="checkbox__label">
            <slot></slot>
          </div>
        </label>

        <div
          aria-hidden=${t?`false`:`true`}
          class="form-control__help-text"
          id="help-text"
          part="form-control-help-text"
        >
          <slot name="help-text">${this.helpText}</slot>
        </div>
      </div>
    `}};R=p(im),am=new WeakMap,om=new WeakMap,sm=new WeakMap,cm=new WeakMap,lm=new WeakMap,um=new WeakMap,dm=new WeakMap,fm=new WeakMap,pm=new WeakMap,mm=new WeakMap,hm=new WeakMap,gm=new WeakMap,_(R,4,`input`,rm,_m,am),_(R,4,`hasFocus`,nm,_m,om),_(R,4,`title`,tm,_m,sm),_(R,4,`name`,em,_m,cm),_(R,4,`value`,$p,_m,lm),_(R,4,`size`,Qp,_m,um),_(R,4,`disabled`,Zp,_m,dm),_(R,4,`checked`,Xp,_m,fm),_(R,4,`indeterminate`,Yp,_m,pm),_(R,4,`form`,qp,_m,mm),_(R,4,`required`,Kp,_m,hm),_(R,4,`helpText`,Gp,_m,gm),_(R,1,`handleDisabledChange`,Wp,_m),_(R,1,`handleStateChange`,Up,_m),_(R,5,`defaultChecked`,Jp,_m),h(R,_m),v(_m,`styles`,[Mc,Hp,Bp]),v(_m,`dependencies`,{"kk-icon":ql}),v(_m,`formAssociated`,!0),_m.define(`kk-checkbox`);var vm=b`
  .campo {
    display: flex;
    width: 100%;
  }

  .campo .input {
    cursor: pointer;
  }

  .campo .input__control {
    cursor: inherit;
    caret-color: transparent;
  }

  /* A margem é dos dois lados: só à direita, o ícone fica torto na faixa do sufixo. */
  .campo__icone {
    color: var(--kk-input-icon-color);
  }

  .input--small .campo__icone {
    margin-inline: calc(var(--kk-input-spacing-small) / 2);
  }

  .input--medium .campo__icone {
    margin-inline: calc(var(--kk-input-spacing-medium) / 2);
  }

  .input--large .campo__icone {
    margin-inline: calc(var(--kk-input-spacing-large) / 2);
  }

  /* Abrir e fechar é CSS, como no kk-select: opacidade e escala no painel do popup. */
  .campo::part(popup) {
    opacity: 0;
    scale: 0.95;
    transition:
      opacity var(--kk-transition-fast) ease,
      scale var(--kk-transition-fast) ease;
  }

  .campo--aberto::part(popup) {
    opacity: 1;
    scale: 1;
  }

  @starting-style {
    .campo--aberto::part(popup) {
      opacity: 0;
      scale: 0.95;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .campo::part(popup) {
      transition: none;
    }
  }

  .campo[data-current-placement^='top']::part(popup) {
    transform-origin: bottom;
  }

  .campo[data-current-placement^='bottom']::part(popup) {
    transform-origin: top;
  }

  /*
   * O calendário que não cabe junto do campo: a cortina cobre a tela e o centra. O popup
   * perde a escala, que faria da cortina \`fixed\` presa a ele, e o \`safe\` deixa a tela
   * menor que o calendário rolar até o começo dele.
   */
  .campo--no-centro::part(popup) {
    scale: none;
    transform: none;
  }

  .campo--no-centro .campo__painel {
    position: fixed;
    inset: 0;
    display: grid;
    place-items: safe center;
    overflow: auto;
    background: var(--kk-overlay-background-color);
  }

  /* O calendário traz a moldura dele; o painel só lhe dá a sombra de quem flutua. */
  .campo__painel ::slotted(kk-calendar),
  .calendario-interno {
    border-radius: var(--kk-border-radius-large);
    box-shadow: var(--kk-shadow-large);
  }
`,ym=b`
  :host {
    --kk-popup-arrow-color: var(--kk-color-neutral-1000);
    --kk-popup-arrow-size: 6px;

    /*
     * Estas contas descontam o tamanho da seta depois do giro de 45º. A constante 0,7071 é o
     * sen(45), que dá a diagonal do contêiner da seta depois de girado.
     */
    --kk-popup-arrow-size-diagonal: calc(var(--kk-popup-arrow-size) * 0.7071);
    --kk-popup-arrow-padding-offset: calc(var(--kk-popup-arrow-size-diagonal) - var(--kk-popup-arrow-size));

    display: contents;
  }

  /*
   * O popup e a ponte de hover moram na camada superior, pela Popover API: é o que os livra de serem
   * cortados pelo overflow de um ancestral ou presos no transform dele. Os estilos que o navegador dá a um
   * popover são de painel avulso, e por isso os dois elementos são despidos deles primeiro.
   */
  .popup,
  .popup-hover-bridge {
    margin: 0;
    border: none;
    padding: 0;
    width: auto;
    height: auto;
    overflow: visible;
    color: inherit;
    background: transparent;
  }

  .popup {
    position: fixed;
    inset: auto;
    isolation: isolate;
    max-width: var(--kk-popup-auto-size-available-width, none);
    max-height: var(--kk-popup-auto-size-available-height, none);
  }

  /* A âncora saiu de vista pela rolagem: não há mais o que apontar, e o popup sai do caminho. */
  :host([data-anchor-hidden]) .popup,
  :host([data-anchor-hidden]) .popup-hover-bridge {
    visibility: hidden;
  }

  .popup__arrow {
    position: absolute;
    width: calc(var(--kk-popup-arrow-size-diagonal) * 2);
    height: calc(var(--kk-popup-arrow-size-diagonal) * 2);
    rotate: 45deg;
    background: var(--kk-popup-arrow-color);
    z-index: -1;
  }

  /* Ponte de hover */
  .popup-hover-bridge {
    position: fixed;
    inset: 0;
    clip-path: polygon(
      var(--kk-popup-hover-bridge-top-left-x, 0) var(--kk-popup-hover-bridge-top-left-y, 0),
      var(--kk-popup-hover-bridge-top-right-x, 0) var(--kk-popup-hover-bridge-top-right-y, 0),
      var(--kk-popup-hover-bridge-bottom-right-x, 0) var(--kk-popup-hover-bridge-bottom-right-y, 0),
      var(--kk-popup-hover-bridge-bottom-left-x, 0) var(--kk-popup-hover-bridge-bottom-left-y, 0)
    );
  }

  /*
   * O Safari sem a API de popover (antes do 17): nada esconde o [popover]
   * fechado, e não há camada do topo. O estado aberto é o atributo que o
   * internal/popover.ts escreve, e a camada é o z-index dos menus.
   */
  @supports not selector(:popover-open) {
    .popup:not([data-popover-aberto]),
    .popup-hover-bridge:not([data-popover-aberto]) {
      display: none;
    }

    .popup,
    .popup-hover-bridge {
      z-index: var(--kk-z-index-dropdown);
    }
  }
`,bm=typeof HTMLElement<`u`&&typeof HTMLElement.prototype.showPopover==`function`,xm=`data-popover-aberto`;function Sm(e){return bm?e.matches(`:popover-open`):e.hasAttribute(xm)}function Cm(e){Sm(e)||(bm?e.showPopover():e.setAttribute(xm,``))}function wm(e){Sm(e)&&(bm?e.hidePopover():e.removeAttribute(xm))}var Tm={top:`bottom`,bottom:`top`,left:`right`,right:`left`};function Em(e){return e.split(`-`)[0]}function Dm(e){return e.split(`-`)[1]}function Om(e){return e===`top`||e===`bottom`}function km(e){let t=Dm(e),n=Tm[Em(e)];return t===void 0?n:`${n}-${t}`}function Am(e,t){let n={esquerda:0,topo:0,direita:window.innerWidth,base:window.innerHeight},r=e===void 0?[]:Array.isArray(e)?e:[e];for(let e of r){let t=e.getBoundingClientRect();n.esquerda=Math.max(n.esquerda,t.left),n.topo=Math.max(n.topo,t.top),n.direita=Math.min(n.direita,t.right),n.base=Math.min(n.base,t.bottom)}return{esquerda:n.esquerda+t,topo:n.topo+t,direita:n.direita-t,base:n.base-t}}function jm(e,t,n,r,i,a){let o=Em(r),s=Dm(r),c=0,l=0;return Om(o)?(l=o===`top`?e.top-n-i:e.bottom+i,c=s===`start`?e.left:s===`end`?e.right-t:e.left+(e.width-t)/2,c+=a):(c=o===`left`?e.left-t-i:e.right+i,l=s===`start`?e.top:s===`end`?e.bottom-n:e.top+(e.height-n)/2,l+=a),{x:c,y:l}}function Mm(e,t,n,r,i){return Math.max(0,i.esquerda-e)+Math.max(0,i.topo-t)+Math.max(0,e+n-i.direita)+Math.max(0,t+r-i.base)}function Nm(e,t,n,r,i,a){switch(i){case`top`:return Math.max(0,a.topo-t);case`bottom`:return Math.max(0,t+r-a.base);case`left`:return Math.max(0,a.esquerda-e);case`right`:return Math.max(0,e+n-a.direita)}}function Pm(e,t,n,r){let i=r.direita-r.esquerda,a=r.base-r.topo;switch(t){case`top`:return{largura:i,altura:e.top-r.topo-n};case`bottom`:return{largura:i,altura:r.base-e.bottom-n};case`left`:return{largura:e.left-r.esquerda-n,altura:a};case`right`:return{largura:r.direita-e.right-n,altura:a}}}function Fm(e){let t=e.contextElement??(e instanceof Element?e:void 0);if(t===void 0)return!1;let n=t.getBoundingClientRect();if(n.width===0&&n.height===0)return!0;for(let e=t.parentElement;e!==null;e=e.parentElement){let t=getComputedStyle(e);if(!/auto|scroll|hidden|clip/.test(t.overflow+t.overflowX+t.overflowY))continue;let r=e.getBoundingClientRect();if(n.bottom<=r.top||n.top>=r.bottom||n.right<=r.left||n.left>=r.right)return!0}return!1}function Im(e,t,n){let r=n.distancia??0,i=n.desvio??0,a=e.getBoundingClientRect();if(n.espelhar!==void 0){let e=n.espelhar===`width`||n.espelhar===`both`,r=n.espelhar===`height`||n.espelhar===`both`;t.style.width=e?`${a.width}px`:``,t.style.height=r?`${a.height}px`:``}else t.style.width=``,t.style.height=``;let o=t.offsetWidth,s=t.offsetHeight,c=n.posicionamento,l=Am(n.virarLimite,n.virarPreenchimento??0);if(n.virar===!0){let e=[n.posicionamento,...n.virarAlternativas??[km(n.posicionamento)]],t=n.posicionamento,u=1/0,d=!1;for(let n of e){let{x:e,y:c}=jm(a,o,s,n,r,i);if(Nm(e,c,o,s,Em(n),l)===0){t=n,d=!0;break}let f=Mm(e,c,o,s,l);f<u&&(u=f,t=n)}c=d||(n.virarEstrategia??`melhor-encaixe`)===`melhor-encaixe`?t:n.posicionamento}let u=Em(c),{x:d,y:f}=jm(a,o,s,c,r,i);if(n.deslizar===!0){let e=Am(n.deslizarLimite,n.deslizarPreenchimento??0);Om(u)?d=Math.min(Math.max(d,e.esquerda),Math.max(e.esquerda,e.direita-o)):f=Math.min(Math.max(f,e.topo),Math.max(e.topo,e.base-s))}let p=n.medirEspaco===!0?Pm(a,u,r,Am(n.medirLimite,n.medirPreenchimento??0)):{largura:1/0,altura:1/0},m={};if(n.seta!==void 0){let e=n.setaPreenchimento??0,t=Om(u)?n.seta.offsetWidth:n.seta.offsetHeight;if(Om(u)){let n=a.left+a.width/2-d-t/2;m.x=Math.min(Math.max(n,e),o-t-e)}else{let n=a.top+a.height/2-f-t/2;m.y=Math.min(Math.max(n,e),s-t-e)}}return{x:Math.round(d),y:Math.round(f),posicionamento:c,espacoLivre:p,ancoraOculta:Fm(e),seta:m}}function Lm(e,t,n){let r=e.contextElement??(e instanceof Element?e:void 0),i=[window];for(let e=r?.parentElement??null;e!==null;e=e.parentElement){let t=getComputedStyle(e);/auto|scroll|overlay/.test(t.overflow+t.overflowX+t.overflowY)&&i.push(e)}for(let e of i)e.addEventListener(`scroll`,n,{passive:!0,capture:!0});window.addEventListener(`resize`,n,{passive:!0});let a=new ResizeObserver(n);return r!==void 0&&a.observe(r),a.observe(t),n(),()=>{for(let e of i)e.removeEventListener(`scroll`,n,{capture:!0});window.removeEventListener(`resize`,n),a.disconnect()}}function Rm(e){return(Array.isArray(e)?e:String(e).split(` `)).map(e=>e.trim()).filter(e=>e!==``)}function zm(e){return typeof e==`object`&&!!e&&`getBoundingClientRect`in e&&(`contextElement`in e?e.contextElement instanceof Element:!0)}var Bm,Vm,Hm,Um,Wm,Gm,Km,qm,Jm,Ym,Xm,Zm,Qm,$m,eh,th,nh,rh,ih,ah,oh,sh,ch,lh,uh,z,dh,fh,ph,mh,hh,gh,_h,vh,yh,bh,xh,Sh,Ch,wh,Th,Eh,Dh,Oh,kh,Ah,jh,Mh,Nh,Ph,B=class extends (uh=j,lh=[Ic(`.popup`)],ch=[Ic(`.popup__arrow`)],sh=[Ic(`.popup-hover-bridge`)],oh=[k()],ah=[k({type:Boolean,reflect:!0})],ih=[k({reflect:!0})],rh=[k({type:Number})],nh=[k({type:Number})],th=[k({type:Boolean})],eh=[k({attribute:`arrow-placement`})],$m=[k({attribute:`arrow-padding`,type:Number})],Qm=[k({type:Boolean})],Zm=[k({attribute:`flip-fallback-placements`,converter:{fromAttribute:e=>e.split(` `).map(e=>e.trim()).filter(e=>e!==``),toAttribute:e=>e.join(` `)}})],Xm=[k({attribute:`flip-fallback-strategy`})],Ym=[k({type:Object})],Jm=[k({attribute:`flip-padding`,type:Number})],qm=[k({type:Boolean})],Km=[k({type:Object})],Gm=[k({attribute:`shift-padding`,type:Number})],Wm=[k({attribute:`auto-size`})],Um=[k()],Hm=[k({type:Object})],Vm=[k({attribute:`auto-size-padding`,type:Number})],Bm=[k({attribute:`hover-bridge`,type:Boolean})],uh){constructor(){super(...arguments),v(this,`anchorEl`),v(this,`cleanup`),v(this,`localize`,new Cc(this)),y(this,dh,g(z,8,this)),g(z,11,this),y(this,fh,g(z,12,this)),g(z,15,this),y(this,ph,g(z,16,this)),g(z,19,this),y(this,mh,g(z,20,this)),g(z,23,this),y(this,hh,g(z,24,this,!1)),g(z,27,this),y(this,gh,g(z,28,this,`top`)),g(z,31,this),y(this,_h,g(z,32,this,0)),g(z,35,this),y(this,vh,g(z,36,this,0)),g(z,39,this),y(this,yh,g(z,40,this,!1)),g(z,43,this),y(this,bh,g(z,44,this,`anchor`)),g(z,47,this),y(this,xh,g(z,48,this,10)),g(z,51,this),y(this,Sh,g(z,52,this,!1)),g(z,55,this),y(this,Ch,g(z,56,this,``)),g(z,59,this),y(this,wh,g(z,60,this,`best-fit`)),g(z,63,this),y(this,Th,g(z,64,this)),g(z,67,this),y(this,Eh,g(z,68,this,0)),g(z,71,this),y(this,Dh,g(z,72,this,!1)),g(z,75,this),y(this,Oh,g(z,76,this)),g(z,79,this),y(this,kh,g(z,80,this,0)),g(z,83,this),y(this,Ah,g(z,84,this)),g(z,87,this),y(this,jh,g(z,88,this)),g(z,91,this),y(this,Mh,g(z,92,this)),g(z,95,this),y(this,Nh,g(z,96,this,0)),g(z,99,this),y(this,Ph,g(z,100,this,!1)),g(z,103,this),v(this,`updateHoverBridge`,()=>{if(this.hoverBridge&&this.anchorEl){let e=this.anchorEl.getBoundingClientRect(),t=this.popup.getBoundingClientRect(),n=this.placement.includes(`top`)||this.placement.includes(`bottom`),r=0,i=0,a=0,o=0,s=0,c=0,l=0,u=0;n?e.top<t.top?(r=e.left,i=e.bottom,a=e.right,o=e.bottom,s=t.left,c=t.top,l=t.right,u=t.top):(r=t.left,i=t.bottom,a=t.right,o=t.bottom,s=e.left,c=e.top,l=e.right,u=e.top):e.left<t.left?(r=e.right,i=e.top,a=t.left,o=t.top,s=e.right,c=e.bottom,l=t.left,u=t.bottom):(r=t.right,i=t.top,a=e.left,o=e.top,s=t.right,c=t.bottom,l=e.left,u=e.bottom),this.style.setProperty(`--kk-popup-hover-bridge-top-left-x`,`${r}px`),this.style.setProperty(`--kk-popup-hover-bridge-top-left-y`,`${i}px`),this.style.setProperty(`--kk-popup-hover-bridge-top-right-x`,`${a}px`),this.style.setProperty(`--kk-popup-hover-bridge-top-right-y`,`${o}px`),this.style.setProperty(`--kk-popup-hover-bridge-bottom-left-x`,`${s}px`),this.style.setProperty(`--kk-popup-hover-bridge-bottom-left-y`,`${c}px`),this.style.setProperty(`--kk-popup-hover-bridge-bottom-right-x`,`${l}px`),this.style.setProperty(`--kk-popup-hover-bridge-bottom-right-y`,`${u}px`)}})}async connectedCallback(){super.connectedCallback(),await this.updateComplete,this.start()}disconnectedCallback(){super.disconnectedCallback(),this.stop()}async updated(e){super.updated(e),(e.has(`active`)||e.has(`hoverBridge`))&&this.syncTopLayer(),e.has(`active`)&&(this.active?this.start():this.stop()),e.has(`anchor`)&&this.handleAnchorChange(),this.active&&(await this.updateComplete,this.reposition())}syncTopLayer(){if(!this.isConnected||!this.popup||!this.hoverBridgeEl)return;let e=this.active&&this.hoverBridge;e&&!Sm(this.hoverBridgeEl)&&wm(this.popup),e?Cm(this.hoverBridgeEl):wm(this.hoverBridgeEl),this.active?Cm(this.popup):wm(this.popup)}async handleAnchorChange(){if(await this.stop(),this.anchor&&typeof this.anchor==`string`){let e=this.getRootNode();this.anchorEl=e.getElementById(this.anchor)}else this.anchorEl=this.anchor instanceof Element||zm(this.anchor)?this.anchor:this.querySelector(`[slot="anchor"]`);this.anchorEl instanceof HTMLSlotElement&&(this.anchorEl=this.anchorEl.assignedElements({flatten:!0})[0]),this.anchorEl&&this.active&&this.start()}start(){!this.anchorEl||!this.active||(this.cleanup=Lm(this.anchorEl,this.popup,()=>{this.reposition()}))}async stop(){return new Promise(e=>{this.cleanup?(this.cleanup(),this.cleanup=void 0,this.removeAttribute(`data-current-placement`),this.removeAttribute(`data-anchor-hidden`),this.style.removeProperty(`--kk-popup-auto-size-available-width`),this.style.removeProperty(`--kk-popup-auto-size-available-height`),requestAnimationFrame(()=>e())):e()})}reposition(){if(!this.active||!this.anchorEl)return;let{x:e,y:t,posicionamento:n,espacoLivre:r,ancoraOculta:i,seta:a}=Im(this.anchorEl,this.popup,{posicionamento:this.placement,distancia:this.distance,desvio:this.skidding,virar:this.flip,...this.flipFallbackPlacements.length>0?{virarAlternativas:Rm(this.flipFallbackPlacements)}:{},virarEstrategia:this.flipFallbackStrategy===`best-fit`?`melhor-encaixe`:`inicial`,virarLimite:this.flipBoundary,virarPreenchimento:this.flipPadding,deslizar:this.shift,deslizarLimite:this.shiftBoundary,deslizarPreenchimento:this.shiftPadding,medirEspaco:!!this.autoSize,medirLimite:this.autoSizeBoundary,medirPreenchimento:this.autoSizePadding,...this.sync?{espelhar:this.sync}:{},...this.arrow?{seta:this.arrowEl,setaPreenchimento:this.arrowPadding}:{}});if(this.setAttribute(`data-current-placement`,n),this.toggleAttribute(`data-anchor-hidden`,i),this.autoSize===`vertical`||this.autoSize===`both`?this.style.setProperty(`--kk-popup-auto-size-available-height`,`${r.altura}px`):this.style.removeProperty(`--kk-popup-auto-size-available-height`),this.autoSize===`horizontal`||this.autoSize===`both`?this.style.setProperty(`--kk-popup-auto-size-available-width`,`${r.largura}px`):this.style.removeProperty(`--kk-popup-auto-size-available-width`),Object.assign(this.popup.style,{left:`${e}px`,top:`${t}px`}),this.arrow){let e=this.localize.dir()===`rtl`,t={top:`bottom`,right:`left`,bottom:`top`,left:`right`}[n.split(`-`)[0]],r=``,i=``,o=``,s=``;if(this.arrowPlacement===`start`){let t=typeof a.x==`number`?`calc(${this.arrowPadding}px - var(--kk-popup-arrow-padding-offset))`:``;r=typeof a.y==`number`?`calc(${this.arrowPadding}px - var(--kk-popup-arrow-padding-offset))`:``,i=e?t:``,s=e?``:t}else if(this.arrowPlacement===`end`){let t=typeof a.x==`number`?`calc(${this.arrowPadding}px - var(--kk-popup-arrow-padding-offset))`:``;i=e?``:t,s=e?t:``,o=typeof a.y==`number`?`calc(${this.arrowPadding}px - var(--kk-popup-arrow-padding-offset))`:``}else this.arrowPlacement===`center`?(s=typeof a.x==`number`?`calc(50% - var(--kk-popup-arrow-size-diagonal))`:``,r=typeof a.y==`number`?`calc(50% - var(--kk-popup-arrow-size-diagonal))`:``):(s=typeof a.x==`number`?`${a.x}px`:``,r=typeof a.y==`number`?`${a.y}px`:``);Object.assign(this.arrowEl.style,{top:r,right:i,bottom:o,left:s,[t]:`calc(var(--kk-popup-arrow-size-diagonal) * -1)`})}requestAnimationFrame(()=>this.updateHoverBridge()),this.emit(`kk-reposition`)}render(){return x`
      <slot name="anchor" @slotchange=${this.handleAnchorChange}></slot>

      <span part="hover-bridge" class="popup-hover-bridge" popover="manual"></span>

      <div
        part="popup"
        popover="manual"
        class=${O({popup:!0,"popup--has-arrow":this.arrow})}
      >
        <slot></slot>
        ${this.arrow?x`<div part="arrow" class="popup__arrow" role="presentation"></div>`:``}
      </div>
    `}};z=p(uh),dh=new WeakMap,fh=new WeakMap,ph=new WeakMap,mh=new WeakMap,hh=new WeakMap,gh=new WeakMap,_h=new WeakMap,vh=new WeakMap,yh=new WeakMap,bh=new WeakMap,xh=new WeakMap,Sh=new WeakMap,Ch=new WeakMap,wh=new WeakMap,Th=new WeakMap,Eh=new WeakMap,Dh=new WeakMap,Oh=new WeakMap,kh=new WeakMap,Ah=new WeakMap,jh=new WeakMap,Mh=new WeakMap,Nh=new WeakMap,Ph=new WeakMap,_(z,4,`popup`,lh,B,dh),_(z,4,`arrowEl`,ch,B,fh),_(z,4,`hoverBridgeEl`,sh,B,ph),_(z,4,`anchor`,oh,B,mh),_(z,4,`active`,ah,B,hh),_(z,4,`placement`,ih,B,gh),_(z,4,`distance`,rh,B,_h),_(z,4,`skidding`,nh,B,vh),_(z,4,`arrow`,th,B,yh),_(z,4,`arrowPlacement`,eh,B,bh),_(z,4,`arrowPadding`,$m,B,xh),_(z,4,`flip`,Qm,B,Sh),_(z,4,`flipFallbackPlacements`,Zm,B,Ch),_(z,4,`flipFallbackStrategy`,Xm,B,wh),_(z,4,`flipBoundary`,Ym,B,Th),_(z,4,`flipPadding`,Jm,B,Eh),_(z,4,`shift`,qm,B,Dh),_(z,4,`shiftBoundary`,Km,B,Oh),_(z,4,`shiftPadding`,Gm,B,kh),_(z,4,`autoSize`,Wm,B,Ah),_(z,4,`sync`,Um,B,jh),_(z,4,`autoSizeBoundary`,Hm,B,Mh),_(z,4,`autoSizePadding`,Vm,B,Nh),_(z,4,`hoverBridge`,Bm,B,Ph),h(z,B),v(B,`styles`,[Mc,ym]);var Fh=b`
  :host {
    display: block;
  }

  .input {
    flex: 1 1 auto;
    display: inline-flex;
    align-items: stretch;
    justify-content: start;
    position: relative;
    width: 100%;
    font-family: var(--kk-input-font-family);
    font-weight: var(--kk-input-font-weight);
    letter-spacing: var(--kk-input-letter-spacing);
    vertical-align: middle;
    overflow: hidden;
    cursor: text;
    transition:
      var(--kk-transition-fast) color,
      var(--kk-transition-fast) border,
      var(--kk-transition-fast) box-shadow,
      var(--kk-transition-fast) background-color;
  }

  /* Campo padrão */
  .input--standard {
    background-color: var(--kk-input-background-color);
    border: solid var(--kk-input-border-width) var(--kk-input-border-color);
  }

  :host(:not(:state(--disabled))) .input--standard:hover {
    background-color: var(--kk-input-background-color-hover);
    border-color: var(--kk-input-border-color-hover);
  }

  :host(:state(--focused):not(:state(--disabled))) .input--standard {
    background-color: var(--kk-input-background-color-focus);
    border-color: var(--kk-input-border-color-focus);
    box-shadow: 0 0 0 var(--kk-focus-ring-width) var(--kk-input-focus-ring-color);
  }

  :host(:state(--focused):not(:state(--disabled))) .input--standard .input__control {
    color: var(--kk-input-color-focus);
  }

  :host(:state(--disabled)) .input.input--standard {
    background-color: var(--kk-input-background-color-disabled);
    border-color: var(--kk-input-border-color-disabled);
    opacity: 0.5;
    cursor: not-allowed;
  }

  :host(:state(--disabled)) .input.input--standard .input__control {
    color: var(--kk-input-color-disabled);
  }

  :host(:state(--disabled)) .input.input--standard .input__control::placeholder {
    color: var(--kk-input-placeholder-color-disabled);
  }

  /* Validation */
  :host(:state(--invalid)) .input--standard {
    border-color: var(--kk-color-danger-600);
  }

  :host(:state(--invalid):state(--focused)) .input--standard {
    /*
     * Sem light-dark() aqui: dentro de uma folha de componente ele não passa pelo
     * rebaixamento do build do Note, e o Safari anterior ao 17.5 descartava o
     * anel inteiro. Metade do vermelho sobre o fundo serve aos dois temas.
     */
    box-shadow: 0 0 0 var(--kk-focus-ring-width) color-mix(in srgb, var(--kk-color-danger-600), transparent 50%);
  }

  /* Campo preenchido */
  .input--filled {
    border: none;
    background-color: var(--kk-input-filled-background-color);
    color: var(--kk-input-color);
  }

  :host(:not(:state(--disabled))) .input--filled:hover {
    background-color: var(--kk-input-filled-background-color-hover);
  }

  :host(:state(--focused):not(:state(--disabled))) .input--filled {
    background-color: var(--kk-input-filled-background-color-focus);
    outline: var(--kk-focus-ring);
    outline-offset: var(--kk-focus-ring-offset);
  }

  :host(:state(--disabled)) .input.input--filled {
    background-color: var(--kk-input-filled-background-color-disabled);
    opacity: 0.5;
    cursor: not-allowed;
  }

  .input__control {
    flex: 1 1 auto;
    font-family: inherit;
    font-size: inherit;
    font-weight: inherit;
    min-width: 0;
    height: 100%;
    color: var(--kk-input-color);
    border: none;
    box-shadow: none;
    padding: 0;
    margin: 0;
    cursor: inherit;
    -webkit-appearance: none;
  }

  .input__control::-webkit-search-decoration,
  .input__control::-webkit-search-cancel-button,
  .input__control::-webkit-search-results-button,
  .input__control::-webkit-search-results-decoration {
    -webkit-appearance: none;
  }

  .input__control:-webkit-autofill,
  .input__control:-webkit-autofill:hover,
  .input__control:-webkit-autofill:focus,
  .input__control:-webkit-autofill:active {
    box-shadow: 0 0 0 var(--kk-input-height-large) var(--kk-input-background-color-hover) inset !important;
    -webkit-text-fill-color: var(--kk-color-primary-500);
    caret-color: var(--kk-input-color);
  }

  .input--filled .input__control:-webkit-autofill,
  .input--filled .input__control:-webkit-autofill:hover,
  .input--filled .input__control:-webkit-autofill:focus,
  .input--filled .input__control:-webkit-autofill:active {
    box-shadow: 0 0 0 var(--kk-input-height-large) var(--kk-input-filled-background-color) inset !important;
  }

  .input__control::placeholder {
    color: var(--kk-input-placeholder-color);
    user-select: none;
    -webkit-user-select: none;
  }

  :host(:not(:state(--disabled))) .input:hover .input__control {
    color: var(--kk-input-color-hover);
  }

  .input__control:focus {
    outline: none;
  }

  /*
   * Sem fundo próprio: prefixo e sufixo são partes do campo, não etiquetas
   * grudadas nele. Pintá-los com um tom seu os separava do miolo — e separava
   * de um jeito que nenhum ajuste de token consertava, porque o campo tem três
   * fundos (normal, preenchido, desabilitado) e um tom fixo só podia acertar
   * um. Transparente, os três acertam sozinhos.
   */
  .input__prefix,
  .input__suffix {
    display: inline-flex;
    flex: 0 0 auto;
    align-items: center;
    cursor: default;
    background-color: transparent;
  }

  .input__prefix ::slotted(kk-icon),
  .input__suffix ::slotted(kk-icon) {
    color: var(--kk-input-icon-color);
  }

  /*
   * Modificadores de tamanho
   */

  .input--small {
    border-radius: var(--kk-input-border-radius-small);
    font-size: var(--kk-input-font-size-small);
    height: var(--kk-input-height-small);
  }

  .input--small .input__control {
    height: calc(var(--kk-input-height-small) - var(--kk-input-border-width) * 2);
    padding: 0 var(--kk-input-spacing-small);
  }

  .input--small .input__clear,
  .input--small .input__password-toggle {
    width: calc(1em + var(--kk-input-spacing-small) * 2);
  }

  .input--small .input__prefix ::slotted(*) {
    margin-inline-start: var(--kk-input-spacing-small);
    padding-inline-end: var(--kk-input-spacing-small);
  }

  .input--small .input__suffix ::slotted(*) {
    margin-inline-end: var(--kk-input-spacing-small);
  }

  .input--medium {
    border-radius: var(--kk-input-border-radius-medium);
    font-size: var(--kk-input-font-size-medium);
    height: var(--kk-input-height-medium);
  }

  .input--medium .input__control {
    height: calc(var(--kk-input-height-medium) - var(--kk-input-border-width) * 2);
    padding: 0 var(--kk-input-spacing-medium);
  }

  .input--medium .input__clear,
  .input--medium .input__password-toggle {
    width: calc(1em + var(--kk-input-spacing-medium) * 2);
  }

  .input--medium .input__prefix ::slotted(*) {
    margin-inline-start: var(--kk-input-spacing-medium);
    padding-inline-end: var(--kk-input-spacing-medium);
  }

  .input--medium .input__suffix ::slotted(*) {
    margin-inline-end: var(--kk-input-spacing-medium);
  }

  .input--large {
    border-radius: var(--kk-input-border-radius-large);
    font-size: var(--kk-input-font-size-large);
    height: var(--kk-input-height-large);
  }

  .input--large .input__control {
    height: calc(var(--kk-input-height-large) - var(--kk-input-border-width) * 2);
    padding: 0 var(--kk-input-spacing-large);
  }

  .input--large .input__clear,
  .input--large .input__password-toggle {
    width: calc(1em + var(--kk-input-spacing-large) * 2);
  }

  .input--large .input__prefix ::slotted(*) {
    margin-inline-start: var(--kk-input-spacing-large);
    padding-inline-end: var(--kk-input-spacing-large);
  }

  .input--large .input__suffix ::slotted(*) {
    margin-inline-end: var(--kk-input-spacing-large);
  }

  /*
   * Modificador pill
   */

  .input--pill.input--small {
    border-radius: var(--kk-input-height-small);
  }

  .input--pill.input--medium {
    border-radius: var(--kk-input-height-medium);
  }

  .input--pill.input--large {
    border-radius: var(--kk-input-height-large);
  }

  /*
   * Limpar + mostrar senha
   */

  .input__clear,
  .input__password-toggle {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: inherit;
    color: var(--kk-input-icon-color);
    border: none;
    background: none;
    padding: 0;
    transition: var(--kk-transition-fast) color;
    cursor: pointer;
  }

  .input__clear:hover,
  .input__password-toggle:hover {
    color: var(--kk-input-icon-color-hover);
  }

  .input__clear:focus,
  .input__password-toggle:focus {
    outline: none;
  }

  /* Sem o botão de senha do próprio Edge. */
  ::-ms-reveal {
    display: none;
  }

  /* Sem as setas do campo numérico do navegador. */
  .input--no-spin-buttons input[type='number']::-webkit-outer-spin-button,
  .input--no-spin-buttons input[type='number']::-webkit-inner-spin-button {
    -webkit-appearance: none;
    display: none;
  }

  .input--no-spin-buttons input[type='number'] {
    -moz-appearance: textfield;
  }

  /*
   * O alto contraste do sistema (forced-colors) apaga toda box-shadow, e o anel
   * de foco deste campo é uma: quem navega por teclado perdia de vista em que
   * campo está. Ali o foco vira contorno na cor de destaque do sistema.
   */
  @media (forced-colors: active) {
    :host(:state(--focused)) .input--standard,
    :host(:state(--focused)) .input--filled {
      outline: var(--kk-focus-ring-width) solid Highlight;
      outline-offset: var(--kk-focus-ring-offset);
    }
  }
`,Ih,Lh,Rh,zh,Bh,Vh,Hh,Uh,Wh,Gh,Kh,qh,Jh,Yh,Xh,Zh,Qh,$h,eg,tg,ng,rg,ig,ag,og,sg,cg,lg,ug,dg,fg,pg,mg,hg,gg,_g,vg,yg,V,bg,xg,Sg,Cg,wg,Tg,Eg,Dg,Og,kg,Ag,jg,Mg,Ng,Pg,Fg,Ig,Lg,Rg,zg,Bg,Vg,Hg,Ug,Wg,Gg,Kg,qg,Jg,Yg,Xg,Zg,Qg,H=class extends (yg=j,vg=[Ic(`.input__control`)],_g=[A()],gg=[k()],hg=[k({reflect:!0})],mg=[k()],pg=[k()],fg=[Rc()],dg=[k({reflect:!0})],ug=[k({type:Boolean,reflect:!0})],lg=[k({type:Boolean,reflect:!0})],cg=[k()],sg=[k({attribute:`help-text`})],og=[k({type:Boolean})],ag=[k({type:Boolean,reflect:!0})],ig=[k()],rg=[k({type:Boolean,reflect:!0})],ng=[k({attribute:`password-toggle`,type:Boolean})],tg=[k({attribute:`password-visible`,type:Boolean})],eg=[k({attribute:`no-spin-buttons`,type:Boolean})],$h=[k({reflect:!0,converter:Pu})],Qh=[k({type:Boolean,reflect:!0})],Zh=[k()],Xh=[k({type:Number})],Yh=[k({type:Number})],Jh=[k()],qh=[k()],Kh=[k()],Gh=[k()],Wh=[k({converter:{fromAttribute:e=>e!==`off`,toAttribute:e=>e?`on`:`off`}})],Uh=[k()],Hh=[k({type:Boolean})],Vh=[k()],Bh=[k({type:Boolean,converter:{fromAttribute:e=>!(!e||e===`false`),toAttribute:e=>e?`true`:`false`}})],zh=[k()],Rh=[Vc(`disabled`,{waitUntilFirstUpdate:!0})],Lh=[Vc(`step`,{waitUntilFirstUpdate:!0})],Ih=[Vc(`value`,{waitUntilFirstUpdate:!0})],yg){constructor(){super(...arguments),g(V,5,this),v(this,`validade`,new Xd(this,{interacaoEm:[`kk-blur`,`kk-input`]})),v(this,`hasSlotController`,new fl(this,`help-text`,`label`)),v(this,`localize`,new Cc(this)),y(this,bg,g(V,8,this)),g(V,11,this),y(this,xg,g(V,12,this,!1)),g(V,15,this),y(this,Sg,g(V,16,this,``)),g(V,19,this),v(this,`__numberInput`,Object.assign(document.createElement(`input`),{type:`number`})),v(this,`__dateInput`,Object.assign(document.createElement(`input`),{type:`date`})),y(this,Cg,g(V,20,this,`text`)),g(V,23,this),y(this,wg,g(V,24,this,``)),g(V,27,this),y(this,Tg,g(V,28,this,``)),g(V,31,this),v(this,`defaultValue`,g(V,140,this,``)),g(V,143,this),y(this,Eg,g(V,32,this,`medium`)),g(V,35,this),y(this,Dg,g(V,36,this,!1)),g(V,39,this),y(this,Og,g(V,40,this,!1)),g(V,43,this),y(this,kg,g(V,44,this,``)),g(V,47,this),y(this,Ag,g(V,48,this,``)),g(V,51,this),y(this,jg,g(V,52,this,!1)),g(V,55,this),y(this,Mg,g(V,56,this,!1)),g(V,59,this),y(this,Ng,g(V,60,this,``)),g(V,63,this),y(this,Pg,g(V,64,this,!1)),g(V,67,this),y(this,Fg,g(V,68,this,!1)),g(V,71,this),y(this,Ig,g(V,72,this,!1)),g(V,75,this),y(this,Lg,g(V,76,this,!1)),g(V,79,this),y(this,Rg,g(V,80,this,``)),g(V,83,this),y(this,zg,g(V,84,this,!1)),g(V,87,this),y(this,Bg,g(V,88,this)),g(V,91,this),y(this,Vg,g(V,92,this)),g(V,95,this),y(this,Hg,g(V,96,this)),g(V,99,this),y(this,Ug,g(V,100,this)),g(V,103,this),y(this,Wg,g(V,104,this)),g(V,107,this),y(this,Gg,g(V,108,this)),g(V,111,this),y(this,Kg,g(V,112,this)),g(V,115,this),y(this,qg,g(V,116,this,!0)),g(V,119,this),y(this,Jg,g(V,120,this)),g(V,123,this),y(this,Yg,g(V,124,this)),g(V,127,this),y(this,Xg,g(V,128,this)),g(V,131,this),y(this,Zg,g(V,132,this,!0)),g(V,135,this),y(this,Qg,g(V,136,this)),g(V,139,this)}get valueAsDate(){return this.__dateInput.type=this.type,this.__dateInput.value=this.value,this.input?.valueAsDate||this.__dateInput.valueAsDate}set valueAsDate(e){this.__dateInput.type=this.type,this.__dateInput.valueAsDate=e,this.value=this.__dateInput.value}get valueAsNumber(){return this.__numberInput.value=this.value,this.input?.valueAsNumber||this.__numberInput.valueAsNumber}set valueAsNumber(e){this.__numberInput.valueAsNumber=e,this.value=this.__numberInput.value}get validity(){return this.input.validity}get validationMessage(){return this.input.validationMessage}formResetCallback(){this.validade.esquecerInteracao(),this.value=this.defaultValue,this.updateValidity()}firstUpdated(){this._internals.setFormValue(this.value),this.updateValidity()}handleBlur(){this.hasFocus=!1,this.removeState(`--focused`),this.emit(`kk-blur`)}handleChange(){this.value=this.input.value,this.emit(`kk-change`)}handleClearClick(e){e.preventDefault(),this.value!==``&&(this.value=``,this.emit(`kk-clear`),this.emit(`kk-input`),this.emit(`kk-change`)),this.input.focus()}handleFocus(){this.hasFocus=!0,this.addState(`--focused`),this.emit(`kk-focus`)}handleInput(){this.value=this.input.value,this.updateValidity(),this.emit(`kk-input`)}handleKeyDown(e){let t=e.metaKey||e.ctrlKey||e.shiftKey||e.altKey;e.key===`Enter`&&!t&&setTimeout(()=>{if(!e.defaultPrevented&&!e.isComposing){let e=this._internals.form;typeof e?.requestSubmit==`function`?e.requestSubmit():e?.dispatchEvent(new Event(`submit`,{bubbles:!0,cancelable:!0}))}})}handlePasswordToggle(){this.passwordVisible=!this.passwordVisible}handleDisabledChange(){this.toggleState(`--disabled`,this.disabled),this.input.disabled=this.disabled,this.updateValidity()}handleStepChange(){this.input.step=String(this.step),this.updateValidity()}async handleValueChange(){this._internals.setFormValue(this.value),await this.updateComplete,this.updateValidity()}focus(e){this.input.focus(e)}blur(){this.input.blur()}select(){this.input.select()}setSelectionRange(e,t,n=`none`){this.input.setSelectionRange(e,t,n)}setRangeText(e,t,n,r=`preserve`){let i=t??this.input.selectionStart,a=n??this.input.selectionEnd;this.input.setRangeText(e,i,a,r),this.value!==this.input.value&&(this.value=this.input.value)}showPicker(){`showPicker`in HTMLInputElement.prototype&&this.input.showPicker()}stepUp(){this.input.stepUp(),this.value!==this.input.value&&(this.value=this.input.value)}stepDown(){this.input.stepDown(),this.value!==this.input.value&&(this.value=this.input.value)}checkValidity(){return this.validade.conferir(()=>this._internals.checkValidity())}getForm(){return this._internals.form}reportValidity(){return this.validade.conferir(()=>this._internals.reportValidity())}setCustomValidity(e){this.input.setCustomValidity(e),this.updateValidity()}updateValidity(){let e=this.input.validity.valid;this.toggleState(`--empty`,!this.value),this.validade.aplicar(e,(e,t)=>this.toggleState(e,t)),this._internals.setValidity(this.input.validity,Jd(this.input),this.input)}render(){let e=this.hasSlotController.test(`label`),t=this.hasSlotController.test(`help-text`),n=this.label?!0:!!e,r=this.helpText?!0:!!t,i=this.clearable&&!this.disabled&&!this.readonly&&(typeof this.value==`number`||this.value.length>0);return x`
      <div
        part="form-control"
        class=${O({"form-control":!0,"form-control--small":this.size===`small`,"form-control--medium":this.size===`medium`,"form-control--large":this.size===`large`,"form-control--has-label":n,"form-control--has-help-text":r})}
      >
        <label
          part="form-control-label"
          class="form-control__label"
          for="input"
          aria-hidden=${n?`false`:`true`}
        >
          <slot name="label">${this.label}</slot>
        </label>

        <div part="form-control-input" class="form-control-input">
          <div
            part="base"
            class=${O({input:!0,"input--small":this.size===`small`,"input--medium":this.size===`medium`,"input--large":this.size===`large`,"input--pill":this.pill,"input--standard":!this.filled,"input--filled":this.filled,"input--disabled":this.disabled,"input--focused":this.hasFocus,"input--empty":!this.value,"input--no-spin-buttons":this.noSpinButtons})}
          >
            <span part="prefix" class="input__prefix">
              <slot name="prefix"></slot>
            </span>

            <input
              part="input"
              id="input"
              class="input__control"
              type=${this.type===`password`&&this.passwordVisible?`text`:this.type}
              title=${this.title}
              name=${E(this.name)}
              ?disabled=${this.disabled}
              ?readonly=${this.readonly}
              ?required=${this.required}
              placeholder=${E(this.placeholder)}
              minlength=${E(this.minlength)}
              maxlength=${E(this.maxlength)}
              min=${E(this.min)}
              max=${E(this.max)}
              step=${E(this.step)}
              .value=${Vp(this.value)}
              autocapitalize=${E(this.autocapitalize)}
              autocomplete=${E(this.autocomplete)}
              autocorrect=${this.autocorrect?`on`:`off`}
              ?autofocus=${this.autofocus}
              spellcheck=${this.spellcheck}
              pattern=${E(this.pattern)}
              enterkeyhint=${E(this.enterkeyhint)}
              inputmode=${E(this.inputmode)}
              aria-describedby="help-text"
              @change=${this.handleChange}
              @input=${this.handleInput}
              @keydown=${this.handleKeyDown}
              @focus=${this.handleFocus}
              @blur=${this.handleBlur}
            />

            ${i?x`
                  <button
                    part="clear-button"
                    class="input__clear"
                    type="button"
                    aria-label=${this.localize.term(`clearEntry`)}
                    @click=${this.handleClearClick}
                    tabindex="-1"
                  >
                    <slot name="clear-icon">
                      <kk-icon name="circle-x" library="system"></kk-icon>
                    </slot>
                  </button>
                `:``}
            ${this.passwordToggle&&!this.disabled?x`
                  <button
                    part="password-toggle-button"
                    class="input__password-toggle"
                    type="button"
                    aria-label=${this.localize.term(this.passwordVisible?`hidePassword`:`showPassword`)}
                    @click=${this.handlePasswordToggle}
                    tabindex="-1"
                  >
                    ${this.passwordVisible?x`
                          <slot name="show-password-icon">
                            <kk-icon name="eye-off" library="system"></kk-icon>
                          </slot>
                        `:x`
                          <slot name="hide-password-icon">
                            <kk-icon name="eye" library="system"></kk-icon>
                          </slot>
                        `}
                  </button>
                `:``}

            <span part="suffix" class="input__suffix">
              <slot name="suffix"></slot>
            </span>
          </div>
        </div>

        <div
          part="form-control-help-text"
          id="help-text"
          class="form-control__help-text"
          aria-hidden=${r?`false`:`true`}
        >
          <slot name="help-text">${this.helpText}</slot>
        </div>
      </div>
    `}};V=p(yg),bg=new WeakMap,xg=new WeakMap,Sg=new WeakMap,Cg=new WeakMap,wg=new WeakMap,Tg=new WeakMap,Eg=new WeakMap,Dg=new WeakMap,Og=new WeakMap,kg=new WeakMap,Ag=new WeakMap,jg=new WeakMap,Mg=new WeakMap,Ng=new WeakMap,Pg=new WeakMap,Fg=new WeakMap,Ig=new WeakMap,Lg=new WeakMap,Rg=new WeakMap,zg=new WeakMap,Bg=new WeakMap,Vg=new WeakMap,Hg=new WeakMap,Ug=new WeakMap,Wg=new WeakMap,Gg=new WeakMap,Kg=new WeakMap,qg=new WeakMap,Jg=new WeakMap,Yg=new WeakMap,Xg=new WeakMap,Zg=new WeakMap,Qg=new WeakMap,_(V,4,`input`,vg,H,bg),_(V,4,`hasFocus`,_g,H,xg),_(V,4,`title`,gg,H,Sg),_(V,4,`type`,hg,H,Cg),_(V,4,`name`,mg,H,wg),_(V,4,`value`,pg,H,Tg),_(V,4,`size`,dg,H,Eg),_(V,4,`filled`,ug,H,Dg),_(V,4,`pill`,lg,H,Og),_(V,4,`label`,cg,H,kg),_(V,4,`helpText`,sg,H,Ag),_(V,4,`clearable`,og,H,jg),_(V,4,`disabled`,ag,H,Mg),_(V,4,`placeholder`,ig,H,Ng),_(V,4,`readonly`,rg,H,Pg),_(V,4,`passwordToggle`,ng,H,Fg),_(V,4,`passwordVisible`,tg,H,Ig),_(V,4,`noSpinButtons`,eg,H,Lg),_(V,4,`form`,$h,H,Rg),_(V,4,`required`,Qh,H,zg),_(V,4,`pattern`,Zh,H,Bg),_(V,4,`minlength`,Xh,H,Vg),_(V,4,`maxlength`,Yh,H,Hg),_(V,4,`min`,Jh,H,Ug),_(V,4,`max`,qh,H,Wg),_(V,4,`step`,Kh,H,Gg),_(V,4,`autocapitalize`,Gh,H,Kg),_(V,4,`autocorrect`,Wh,H,qg),_(V,4,`autocomplete`,Uh,H,Jg),_(V,4,`autofocus`,Hh,H,Yg),_(V,4,`enterkeyhint`,Vh,H,Xg),_(V,4,`spellcheck`,Bh,H,Zg),_(V,4,`inputmode`,zh,H,Qg),_(V,1,`handleDisabledChange`,Rh,H),_(V,1,`handleStepChange`,Lh,H),_(V,1,`handleValueChange`,Ih,H),_(V,5,`defaultValue`,fg,H),h(V,H),v(H,`styles`,[Mc,Hp,Fh]),v(H,`dependencies`,{"kk-icon":ql}),v(H,`formAssociated`,!0);var $g=b`
  :host {
    --kk-calendar-day-size: var(--kk-input-height-medium);
    --kk-calendar-selected-color: var(--kk-color-primary-600);
    --kk-calendar-weekend-color: var(--kk-color-danger-700);
    --kk-calendar-holiday-color: var(--kk-color-danger-700);

    display: inline-block;
    color: var(--kk-color-neutral-900);
    font-family: var(--kk-font-sans);
    font-size: var(--kk-font-size-small);
  }

  .calendario {
    display: inline-flex;
    flex-direction: column;
    gap: var(--kk-spacing-x-small);
    padding: var(--kk-spacing-small);
    background-color: var(--kk-panel-background-color);
    border: var(--kk-panel-border-width) solid var(--kk-panel-border-color);
    border-radius: var(--kk-border-radius-large);
  }

  .calendario--desabilitado {
    opacity: 0.5;
  }

  .calendario__corpo {
    display: flex;
    flex-wrap: wrap;
    gap: var(--kk-spacing-large);
  }

  .calendario--deslizavel .calendario__corpo {
    touch-action: pan-y;
  }

  .calendario__mes {
    display: flex;
    flex-direction: column;
    gap: var(--kk-spacing-2x-small);
  }

  .calendario__cabecalho {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--kk-spacing-2x-small);
  }

  .calendario__seta,
  .calendario__seta-vazia {
    flex: 0 0 auto;
    inline-size: var(--kk-calendar-day-size);
    font-size: var(--kk-font-size-large);
  }

  .calendario__titulo {
    display: flex;
    flex: 1 1 auto;
    justify-content: center;
    gap: var(--kk-spacing-3x-small);
  }

  .calendario__botao-titulo,
  .calendario__rotulo {
    padding: var(--kk-spacing-3x-small) var(--kk-spacing-x-small);
    border: none;
    border-radius: var(--kk-border-radius-medium);
    background: none;
    color: inherit;
    font: inherit;
    font-size: var(--kk-font-size-medium);
    font-weight: var(--kk-font-weight-semibold);
    text-transform: capitalize;
  }

  .calendario__botao-titulo {
    cursor: pointer;
  }

  .calendario__botao-titulo:hover:not(:disabled) {
    background-color: var(--kk-surface-muted);
  }

  .calendario__botao-titulo:focus-visible {
    outline: var(--kk-focus-ring);
    outline-offset: var(--kk-focus-ring-offset);
  }

  .calendario__grade,
  .calendario__escolha {
    display: flex;
    flex-direction: column;
    gap: var(--kk-spacing-3x-small);
  }

  .calendario__fileira {
    display: grid;
    grid-template-columns: repeat(7, var(--kk-calendar-day-size));
    gap: var(--kk-spacing-3x-small) 0;
  }

  .calendario--com-semanas .calendario__fileira {
    grid-template-columns: repeat(8, var(--kk-calendar-day-size));
  }

  .calendario__cabeca {
    display: flex;
  }

  .calendario__dia-da-semana,
  .calendario__numero-da-semana,
  .calendario__semana-rotulo {
    display: flex;
    align-items: center;
    justify-content: center;
    inline-size: var(--kk-calendar-day-size);
    block-size: calc(var(--kk-calendar-day-size) * 0.75);
    padding: 0;
    border: none;
    background: none;
    color: var(--kk-color-text-muted);
    font: inherit;
    font-size: var(--kk-font-size-x-small);
    font-weight: var(--kk-font-weight-semibold);
    text-transform: uppercase;
  }

  .calendario__dia-da-semana,
  .calendario__numero-da-semana {
    cursor: pointer;
  }

  .calendario__numero-da-semana {
    block-size: var(--kk-calendar-day-size);
    text-transform: none;
  }

  .calendario__dia {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    inline-size: var(--kk-calendar-day-size);
    min-block-size: var(--kk-calendar-day-size);
    border-radius: var(--kk-border-radius-medium);
    font-variant-numeric: tabular-nums;
    cursor: pointer;
    user-select: none;
    -webkit-user-select: none;
    transition:
      var(--kk-transition-fast) background-color,
      var(--kk-transition-fast) color;
  }

  .calendario__dia:hover:not(.calendario__dia--desabilitado):not(.calendario__dia--escolhido) {
    background-color: var(--kk-surface-muted);
  }

  .calendario__dia:focus-visible,
  .calendario__celula:focus-visible {
    outline: var(--kk-focus-ring);
    outline-offset: var(--kk-focus-ring-offset);
    z-index: 1;
  }

  .calendario__dia--vazio {
    cursor: default;
  }

  .calendario__dia--fim-de-semana .calendario__numero {
    color: var(--kk-calendar-weekend-color);
  }

  .calendario__dia--feriado .calendario__numero {
    color: var(--kk-calendar-holiday-color);
    font-weight: var(--kk-font-weight-bold);
  }

  .calendario__dia--fora,
  .calendario__dia--fora .calendario__numero {
    color: var(--kk-color-text-muted);
  }

  .calendario__dia--hoje {
    box-shadow: inset 0 0 0 1px var(--kk-calendar-selected-color);
  }

  .calendario__dia--hoje .calendario__numero {
    font-weight: var(--kk-font-weight-bold);
  }

  /* O meio do período é tinta do acento, e as pontas, cor cheia: a faixa se lê inteira. */
  .calendario__dia--na-faixa {
    border-radius: 0;
    background-image: linear-gradient(
      color-mix(in oklab, var(--kk-calendar-selected-color) var(--kk-tint-strength), transparent),
      color-mix(in oklab, var(--kk-calendar-selected-color) var(--kk-tint-strength), transparent)
    );
  }

  .calendario__dia--previa {
    background-image: linear-gradient(
      color-mix(in oklab, var(--kk-calendar-selected-color) var(--kk-tint-strength), transparent),
      color-mix(in oklab, var(--kk-calendar-selected-color) var(--kk-tint-strength), transparent)
    );
    outline: 1px dashed var(--kk-calendar-selected-color);
    outline-offset: -1px;
  }

  .calendario__dia--escolhido,
  .calendario__celula--escolhida {
    background-color: var(--kk-calendar-selected-color);
    color: var(--kk-color-neutral-0);
  }

  .calendario__dia--escolhido .calendario__numero {
    color: var(--kk-color-neutral-0);
  }

  .calendario__dia--inicio:not(.calendario__dia--fim) {
    border-start-end-radius: 0;
    border-end-end-radius: 0;
  }

  .calendario__dia--fim:not(.calendario__dia--inicio) {
    border-start-start-radius: 0;
    border-end-start-radius: 0;
  }

  .calendario__dia--desabilitado,
  .calendario__celula--desabilitada {
    color: var(--kk-color-text-muted);
    opacity: 0.4;
    cursor: not-allowed;
  }

  .calendario__dia--desabilitado .calendario__numero {
    text-decoration: line-through;
  }

  .calendario__marca {
    position: absolute;
    inset-block-end: var(--kk-spacing-3x-small);
    inline-size: var(--kk-spacing-2x-small);
    block-size: var(--kk-spacing-2x-small);
    border-radius: var(--kk-border-radius-circle);
    background-color: var(--kk-color-primary-600);
  }

  .calendario__marca--success {
    background-color: var(--kk-color-success-600);
  }

  .calendario__marca--warning {
    background-color: var(--kk-color-warning-600);
  }

  .calendario__marca--danger {
    background-color: var(--kk-color-danger-600);
  }

  .calendario__marca--neutral {
    background-color: var(--kk-color-neutral-600);
  }

  .calendario__dia--escolhido .calendario__marca {
    background-color: var(--kk-color-neutral-0);
  }

  .calendario__extra {
    font-size: var(--kk-font-size-2x-small);
    line-height: 1;
    color: var(--kk-color-text-muted);
  }

  .calendario__dia--escolhido .calendario__extra {
    color: var(--kk-color-neutral-0);
  }

  /* A contagem de dias do período em curso, sobre o dia em que ele terminaria. */
  .calendario__dia[data-dica]::after {
    content: attr(data-dica);
    position: absolute;
    inset-block-end: calc(100% + var(--kk-spacing-3x-small));
    inset-inline-start: 50%;
    z-index: 2;
    translate: -50% 0;
    padding: var(--kk-spacing-3x-small) var(--kk-spacing-x-small);
    border-radius: var(--kk-border-radius-medium);
    background-color: var(--kk-tooltip-background-color);
    color: var(--kk-tooltip-color);
    font-size: var(--kk-font-size-x-small);
    white-space: nowrap;
    pointer-events: none;
  }

  .calendario__fileira-de-escolha {
    display: grid;
    grid-template-columns: repeat(3, calc(var(--kk-calendar-day-size) * 7 / 3));
    gap: var(--kk-spacing-2x-small);
  }

  .calendario--com-semanas .calendario__fileira-de-escolha {
    grid-template-columns: repeat(3, calc(var(--kk-calendar-day-size) * 8 / 3));
  }

  .calendario__celula {
    display: flex;
    align-items: center;
    justify-content: center;
    min-block-size: calc(var(--kk-calendar-day-size) * 1.25);
    border-radius: var(--kk-border-radius-medium);
    text-transform: capitalize;
    cursor: pointer;
  }

  .calendario__celula:hover:not(.calendario__celula--desabilitada):not(.calendario__celula--escolhida) {
    background-color: var(--kk-surface-muted);
  }

  .calendario__celula--atual:not(.calendario__celula--escolhida) {
    box-shadow: inset 0 0 0 1px var(--kk-calendar-selected-color);
  }

  .calendario__rodape {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: var(--kk-spacing-small);
  }

  .calendario__hora {
    flex: 1 1 auto;
  }

  .calendario__recolher {
    margin-inline-start: auto;
    transition: rotate var(--kk-transition-fast);
  }

  .calendario__recolher--aberto {
    rotate: 180deg;
  }

  @media (forced-colors: active) {
    .calendario__dia--escolhido,
    .calendario__celula--escolhida {
      background-color: Highlight;
      color: HighlightText;
    }

    .calendario__dia--hoje {
      outline: 1px solid CanvasText;
    }
  }
`,e_={dias:new Set,faixas:[]};function t_(e){let t=Array.isArray(e)?e:String(e??``).split(/[\s,]+/),n=new Set,r=[];for(let e of t){let[t=``,i]=e.trim().split(`:`);i===void 0?Ho(t)&&n.add(t):Ho(t)&&Ho(i)&&r.push(t<=i?[t,i]:[i,t])}return{dias:n,faixas:r}}function n_(e,t){return e.dias.has(t)||e.faixas.some(([e,n])=>t>=e&&t<=n)}function r_(e){return e.dias.size===0&&e.faixas.length===0}function i_(e){let t=Array.isArray(e)?e:String(e??``).split(/[\s,]+/);return[...new Set(t.map(Number).filter(e=>Number.isInteger(e)&&e>=0&&e<=6))]}function a_(e){return e-(e%12+12)%12}function o_(e,t){return t.min!==void 0&&t.min!==``&&e<t.min||t.max!==void 0&&t.max!==``&&e>t.max||t.passadoDesabilitado&&e<t.hoje||t.hojeDesabilitado&&e===t.hoje||t.diasDesabilitados.includes($o(e))||!r_(t.permitidas)&&!n_(t.permitidas,e)?!0:n_(t.desabilitadas,e)}function s_(e,t,n=366){let r=e;for(let i=1;i<=n;i++){let n=Wo(e,-i);if(o_(n,t))break;r=n}let i=e;for(let r=1;r<=n;r++){let n=Wo(e,r);if(o_(n,t))break;i=n}return[r,i]}function c_(e){let t=String(e??``).split(/\s+/).map(e=>e.slice(0,10)).filter(Ho);return[...new Set(t)].sort()}function l_(e){return/T(\d{2}:\d{2})/.exec(String(e??``))?.[1]??``}var u_={fromAttribute:e=>(e??``).split(/[\s,]+/).filter(Boolean)},d_={fromAttribute:e=>i_(e)};function f_(e){return[Number(e.slice(0,4)),Number(e.slice(5,7))]}var p_,m_,h_,g_,__,v_,y_,b_,x_,S_,C_,w_,T_,E_,D_,O_,k_,A_,j_,M_,N_,P_,F_,I_,L_,R_,z_,B_,V_,H_,U_,W_,G_,K_,q_,J_,Y_,X_,Z_,Q_,$_,e1,U,t1,n1,r1,i1,a1,o1,s1,c1,l1,u1,d1,f1,p1,m1,h1,g1,_1,v1,y1,b1,x1,S1,C1,w1,T1,E1,D1,O1,k1,A1,j1,M1,N1,P1,F1,I1,L1,R1,z1,B1,W=class extends (e1=j,$_=[A()],Q_=[A()],Z_=[A()],X_=[A()],Y_=[A()],J_=[k()],q_=[k()],K_=[Rc()],G_=[k({reflect:!0})],W_=[k({reflect:!0})],U_=[k({type:Number})],H_=[k({type:Number})],V_=[k()],B_=[k()],z_=[k()],R_=[k({attribute:`first-day-of-week`,type:Number})],L_=[k({attribute:`disabled-dates`,converter:u_})],I_=[k({attribute:`enabled-dates`,converter:u_})],F_=[k({attribute:`disabled-weekdays`,converter:d_})],P_=[k({attribute:`disable-past`,type:Boolean})],N_=[k({attribute:`disable-today`,type:Boolean})],M_=[k({attribute:`contiguous-range`,type:Boolean})],j_=[k({attribute:`hide-outside-days`,type:Boolean})],A_=[k({attribute:`week-numbers`,type:Boolean})],k_=[k({converter:d_})],O_=[k({converter:u_})],D_=[k({attribute:!1})],E_=[k({attribute:!1})],T_=[k({attribute:`no-deselect`,type:Boolean})],w_=[k({type:Boolean,reflect:!0})],C_=[k({type:Boolean})],S_=[k({type:Number})],x_=[k({attribute:`with-time`,type:Boolean})],b_=[k({attribute:`time-min`})],y_=[k({attribute:`time-max`})],v_=[k({attribute:`time-step`,type:Number})],__=[k()],g_=[k({type:Boolean,reflect:!0})],h_=[k({type:Boolean,reflect:!0})],m_=[k({type:Boolean,reflect:!0})],p_=[k({reflect:!0,converter:Pu})],e1){constructor(){super(...arguments),v(this,`localize`,new Cc(this)),v(this,`validade`,new Xd(this,{interacaoEm:[`kk-change`]})),y(this,t1,g(U,8,this,``)),g(U,11,this),y(this,n1,g(U,12,this,`dias`)),g(U,15,this),y(this,r1,g(U,16,this,``)),g(U,19,this),y(this,i1,g(U,20,this,``)),g(U,23,this),y(this,a1,g(U,24,this,``)),g(U,27,this),v(this,`focarDepois`,!1),v(this,`direcao`,0),v(this,`trocouDeVista`,!1),v(this,`ultimoValor`,``),v(this,`toque`,null),v(this,`ignorarClique`,!1),y(this,o1,g(U,28,this,``)),g(U,31,this),y(this,s1,g(U,32,this,``)),g(U,35,this),v(this,`defaultValue`,g(U,168,this,``)),g(U,171,this),y(this,c1,g(U,36,this,`day`)),g(U,39,this),y(this,l1,g(U,40,this,`single`)),g(U,43,this),y(this,u1,g(U,44,this,1)),g(U,47,this),y(this,d1,g(U,48,this,1)),g(U,51,this),y(this,f1,g(U,52,this,``)),g(U,55,this),y(this,p1,g(U,56,this,``)),g(U,59,this),y(this,m1,g(U,60,this,``)),g(U,63,this),y(this,h1,g(U,64,this)),g(U,67,this),y(this,g1,g(U,68,this,[])),g(U,71,this),y(this,_1,g(U,72,this,[])),g(U,75,this),y(this,v1,g(U,76,this,[])),g(U,79,this),y(this,y1,g(U,80,this,!1)),g(U,83,this),y(this,b1,g(U,84,this,!1)),g(U,87,this),y(this,x1,g(U,88,this,!1)),g(U,91,this),y(this,S1,g(U,92,this,!1)),g(U,95,this),y(this,C1,g(U,96,this,!1)),g(U,99,this),y(this,w1,g(U,100,this)),g(U,103,this),y(this,T1,g(U,104,this,[])),g(U,107,this),y(this,E1,g(U,108,this,{})),g(U,111,this),y(this,D1,g(U,112,this)),g(U,115,this),y(this,O1,g(U,116,this,!1)),g(U,119,this),y(this,k1,g(U,120,this,!1)),g(U,123,this),y(this,A1,g(U,124,this,!1)),g(U,127,this),y(this,j1,g(U,128,this,200)),g(U,131,this),y(this,M1,g(U,132,this,!1)),g(U,135,this),y(this,N1,g(U,136,this,``)),g(U,139,this),y(this,P1,g(U,140,this,``)),g(U,143,this),y(this,F1,g(U,144,this,1)),g(U,147,this),y(this,I1,g(U,148,this,``)),g(U,151,this),y(this,L1,g(U,152,this,!1)),g(U,155,this),y(this,R1,g(U,156,this,!1)),g(U,159,this),y(this,z1,g(U,160,this,!1)),g(U,163,this),y(this,B1,g(U,164,this,``)),g(U,167,this),v(this,`conjuntoDesabilitado`,e_),v(this,`conjuntoPermitido`,e_),v(this,`conjuntoDeFeriados`,e_),v(this,`regrasDoDesenho`,null),v(this,`mensagemPropria`,``),v(this,`recolhendo`,!1),v(this,`focoVisivel`,``)}get selectedDates(){return this.type===`month`||this.type===`year`?this.value.split(/\s+/).filter(Boolean).sort():c_(this.value)}get validity(){return this._internals.validity}get validationMessage(){return this._internals.validationMessage}get hoje(){return this.today||zo()}get primeiroDia(){let e=this.firstDayOfWeek;return e!==void 0&&Number.isInteger(e)&&e>=0&&e<=6?e:hs(this.localize.lang()).primeiro}get fimDeSemana(){return this.weekends??[...hs(this.localize.lang()).fimDeSemana]}get regras(){let e={min:this.min,max:this.max,hoje:this.hoje,desabilitadas:this.conjuntoDesabilitado,permitidas:this.conjuntoPermitido,diasDesabilitados:this.disabledWeekdays,passadoDesabilitado:this.disablePast,hojeDesabilitado:this.disableToday},[t,n]=this.selectedDates;if(this.selection===`range`&&this.contiguousRange&&t!==void 0&&n===void 0){let[n,r]=s_(t,e);return{...e,min:n,max:r}}return e}desabilitado(e){return this.regrasDoDesenho??=this.regras,o_(e,this.regrasDoDesenho)}willUpdate(e){super.willUpdate(e),this.regrasDoDesenho=null,e.has(`disabledDates`)&&(this.conjuntoDesabilitado=t_(this.disabledDates)),e.has(`enabledDates`)&&(this.conjuntoPermitido=t_(this.enabledDates)),e.has(`holidays`)&&(this.conjuntoDeFeriados=t_(this.holidays)),e.has(`type`)&&(this.vista=this.type===`month`?`meses`:this.type===`year`?`anos`:`dias`);let t=e.has(`value`)&&this.value!==this.ultimoValor,n=e.has(`type`)&&!this.recolhendo;this.recolhendo=!1,(this.ancora===``||n||t)&&(this.ultimoValor=this.value,this.mostrarData(this.selectedDates[0]??this.hoje,this.ancora!==``&&!e.has(`type`)))}firstUpdated(){this.atualizarFormulario()}updated(e){super.updated(e),e.has(`disabled`)&&this.toggleState(`--disabled`,this.disabled),(e.has(`value`)||e.has(`required`)||e.has(`selection`))&&this.atualizarFormulario(),this.focarDepois&&(this.focarDepois=!1,this.shadowRoot?.querySelector(`[data-foco]`)?.focus()),(this.direcao!==0||this.trocouDeVista)&&(this.animarCorpo(),this.direcao=0,this.trocouDeVista=!1)}formResetCallback(){this.validade.esquecerInteracao(),this.value=this.defaultValue,this.horaPendente=``}atualizarFormulario(){let e=this.selectedDates;if(this.name!==``&&e.length>1){let t=new FormData;for(let n of e)t.append(this.name,n);this._internals.setFormValue(t)}else this._internals.setFormValue(this.value===``?null:this.value);this.updateValidity()}updateValidity(){let e=this.selectedDates,t={},n=``;this.mensagemPropria===``?this.required&&e.length===0?(t={valueMissing:!0},n=this.localize.term(`valueMissing`)):this.selection===`range`&&e.length===1&&(t={tooShort:!0},n=this.localize.term(`calendarRangeIncomplete`)):(t={customError:!0},n=this.mensagemPropria),this.validade.aplicar(n===``,(e,t)=>this.toggleState(e,t));let r=this.shadowRoot?.querySelector(`[data-foco]`)??void 0;this._internals.setValidity(t,n,r)}setCustomValidity(e){this.mensagemPropria=e,this.updateValidity()}checkValidity(){return this.validade.conferir(()=>this._internals.checkValidity())}reportValidity(){return this.validade.conferir(()=>this._internals.reportValidity())}getForm(){return this._internals.form}showDate(e){/^\d{4}(-\d{2}(-\d{2})?)?/.test(e)&&this.mostrarData(e,!0)}focus(e){let t=this.shadowRoot?.querySelector(`[data-foco]`);t?t.focus(e):(this.focarDepois=!0,this.requestUpdate())}mostrarData(e,t){let n=/^\d{4}$/.test(e)?`${e}-01-01`:/^\d{4}-\d{2}$/.test(e)?`${e}-01`:e,r=this.limitar(n.slice(0,10));if(this.type===`week`){let e=es(r,this.primeiroDia);t&&ts(this.ancora||e,this.primeiroDia).includes(r)||(this.ancora=e)}else if(this.vista===`anos`)this.ancora=String(a_(Number(r.slice(0,4))));else if(this.vista===`meses`)this.ancora=r.slice(0,4);else{let e=r.slice(0,7),n=Array.from({length:this.quantosMeses},(t,n)=>Jo(this.ancora||e,n));t&&n.includes(e)||(this.ancora=e)}this.foco=this.type===`month`?r.slice(0,7):this.type===`year`?r.slice(0,4):r}limitar(e){return this.min!==``&&e<this.min?this.min:this.max!==``&&e>this.max?this.max:e}get quantosMeses(){return this.type===`day`?Math.max(1,Math.min(12,Math.trunc(this.months)||1)):1}navegar(e){let t=this.ancoraVizinha(e);t!==null&&(this.direcao=e,this.ancora=t,this.foco=this.focoNaAncora(),this.anunciarNavegacao())}ancoraVizinha(e){if(this.vista===`anos`){let t=Number(this.ancora)+e*12;return this.min!==``&&t+11<Number(this.min.slice(0,4))||this.max!==``&&t>Number(this.max.slice(0,4))?null:String(t)}if(this.vista===`meses`){let t=Number(this.ancora)+e;return this.min!==``&&t<Number(this.min.slice(0,4))||this.max!==``&&t>Number(this.max.slice(0,4))?null:String(t)}if(this.type===`week`){let t=Wo(this.ancora,e*7);return this.min!==``&&Wo(t,6)<this.min||this.max!==``&&t>this.max?null:t}let t=Math.max(1,Math.trunc(this.step)||1),n=Jo(this.ancora,e*t),r=Jo(n,this.quantosMeses-1);return this.min!==``&&qo(r,31)<this.min||this.max!==``&&`${n}-01`>this.max?null:n}focoNaAncora(){if(this.vista===`anos`)return this.ancora;if(this.vista===`meses`)return`${this.ancora}-${(this.foco.slice(5,7)||`01`).padEnd(2,`0`)}`;if(this.type===`week`){let e=($o(this.foco||this.ancora)-this.primeiroDia+7)%7;return this.limitar(Wo(this.ancora,e))}let e=Number(this.foco.slice(8,10))||1,t=this.ancora;return this.limitar(qo(t,e))}anunciarNavegacao(){let[e=0,t=1]=(this.type===`week`?is(ts(this.ancora,this.primeiroDia)):this.ancora).split(`-`).map(Number);this.emit(`kk-calendar-navigate`,{detail:{year:e,month:t,type:this.type}})}abrirVista(e){if(this.disabled)return;let t=this.type===`week`?is(ts(this.ancora,this.primeiroDia)):this.ancora;this.vista=e,this.trocouDeVista=!0,e===`meses`?(this.ancora=t.slice(0,4),this.foco=t.slice(0,7)):e===`anos`&&(this.ancora=String(a_(Number(t.slice(0,4)))),this.foco=t.slice(0,4)),this.focarDepois=!0}voltarAosDias(e){this.vista=`dias`,this.trocouDeVista=!0;let t=this.limitar(`${e}-01`);this.ancora=this.type===`week`?es(t,this.primeiroDia):e,this.foco=t,this.focarDepois=!0,this.anunciarNavegacao()}alternarRecolhido(){if(this.recolhendo=!0,this.type===`day`){let e=this.selectedDates.filter(e=>e.startsWith(this.ancora)),t=this.hoje.startsWith(this.ancora)?this.hoje:void 0,n=e[0]??t??`${this.ancora}-01`;this.type=`week`,this.ancora=es(n,this.primeiroDia),this.foco=n}else{let e=is(ts(this.ancora,this.primeiroDia));this.type=`day`,this.ancora=e}this.trocouDeVista=!0,this.anunciarNavegacao()}animarCorpo(){if(this.animation<=0||vd())return;let e=this.shadowRoot?.querySelector(`.calendario__corpo`);if(!e||typeof e.animate!=`function`)return;let t=this.localize.dir()===`rtl`?-1:1,n=this.direcao*t*16;e.animate([{opacity:0,transform:`translateX(${n}px)`},{opacity:1,transform:`none`}],{duration:this.animation,easing:`cubic-bezier(0.4, 0, 0.2, 1)`})}gravar(e,t){let n=[...new Set(e)].sort().join(` `),r=this.horaPendente||l_(this.value);this.withTime&&this.selection===`single`&&n!==``&&r!==``&&(n=`${n}T${r}`),n!==this.value&&(this.value=n,this.ultimoValor=n,this.emit(`kk-input`),t&&this.emit(`kk-change`))}escolherDia(e){if(this.disabled||this.readonly||this.desabilitado(e))return;let t=this.selectedDates,n=t.includes(e);switch(this.selection){case`single`:n&&!this.noDeselect?this.gravar([],!0):this.gravar([e],!0);break;case`multiple`:n&&!this.noDeselect?this.gravar(t.filter(t=>t!==e),!0):n||this.gravar([...t,e],!0);break;case`range`:{let[n,r]=t;n===void 0||r!==void 0?this.gravar([e],!1):e===n?this.noDeselect||this.gravar([],!0):this.gravar([n,e],!0),this.pairando=``;break}}if(this.type===`day`&&this.vista===`dias`){let t=e.slice(0,7);Array.from({length:this.quantosMeses},(e,t)=>Jo(this.ancora,t)).includes(t)||(this.direcao=t<this.ancora?-1:1,this.ancora=t<this.ancora?t:Jo(t,-(this.quantosMeses-1)),this.anunciarNavegacao())}this.foco=e}escolherMes(e){if(!(this.disabled||this.mesForaDoAlcance(e))){if(this.type===`month`){if(this.readonly||this.selection===`none`)return;let t=this.value===e;this.gravarSimples(t&&!this.noDeselect?``:e),this.foco=e;return}this.voltarAosDias(e)}}escolherAno(e){if(this.disabled||this.anoForaDoAlcance(e))return;if(this.type===`year`){if(this.readonly||this.selection===`none`)return;let t=this.value===e;this.gravarSimples(t&&!this.noDeselect?``:e),this.foco=e;return}let t=`${e}-${(this.foco.slice(5,7)||`01`).padEnd(2,`0`)}`;this.type===`month`?(this.vista=`meses`,this.ancora=e,this.foco=t,this.trocouDeVista=!0,this.focarDepois=!0):this.voltarAosDias(this.mesForaDoAlcance(t)?this.limitar(`${t}-01`).slice(0,7):t)}gravarSimples(e){e!==this.value&&(this.value=e,this.ultimoValor=e,this.emit(`kk-input`),this.emit(`kk-change`))}mesForaDoAlcance(e){return this.min!==``&&e<this.min.slice(0,7)||this.max!==``&&e>this.max.slice(0,7)}anoForaDoAlcance(e){return this.min!==``&&e<this.min.slice(0,4)||this.max!==``&&e>this.max.slice(0,4)}aoEscolherHora(e){let t=e.target.value;this.horaPendente=t;let[n]=this.selectedDates;if(n===void 0||this.readonly||this.disabled)return;let r=t===``?n:`${n}T${t}`;r!==this.value&&this.gravarSimples(r)}clicarNaSemana(e){if(this.disabled)return;let{ano:t,semana:n}=rs(e),r=new CustomEvent(`kk-calendar-week`,{bubbles:!0,composed:!0,cancelable:!0,detail:{year:t,week:n,dates:e}});if(!this.dispatchEvent(r)||this.readonly)return;let i=e.filter(e=>!this.desabilitado(e));i.length!==0&&(this.selection===`range`?this.gravar([i[0]??``,i.at(-1)??``],!0):this.selection===`multiple`&&this.gravar([...this.selectedDates,...i],!0))}clicarNoDiaDaSemana(e,t){let n=as(t).filter(t=>$o(t)===e);this.emit(`kk-calendar-weekday`,{detail:{weekday:e,dates:n}})}aoTeclarNosDias(e){let t=this.localize.dir()===`rtl`?-1:1,n=this.foco,r=null;switch(e.key){case`ArrowLeft`:r=Wo(n,-t);break;case`ArrowRight`:r=Wo(n,t);break;case`ArrowUp`:r=Wo(n,-7);break;case`ArrowDown`:r=Wo(n,7);break;case`Home`:r=es(n,this.primeiroDia);break;case`End`:r=Wo(es(n,this.primeiroDia),6);break;case`PageUp`:r=Go(n,e.shiftKey?-12:-1);break;case`PageDown`:r=Go(n,e.shiftKey?12:1);break;case`Enter`:case` `:e.preventDefault(),this.escolherDia(n);return;default:return}e.preventDefault(),this.moverFoco(this.limitar(r))}moverFoco(e){if(this.type===`week`)ts(this.ancora,this.primeiroDia).includes(e)||(this.direcao=e<this.ancora?-1:1,this.ancora=es(e,this.primeiroDia),this.anunciarNavegacao());else{let t=e.slice(0,7);Array.from({length:this.quantosMeses},(e,t)=>Jo(this.ancora,t)).includes(t)||(this.direcao=t<this.ancora?-1:1,this.ancora=t<this.ancora?t:Jo(t,-(this.quantosMeses-1)),this.anunciarNavegacao())}this.foco=e,this.selection===`range`&&(this.pairando=e),this.focarDepois=!0}aoTeclarNaEscolha(e,t){let n=this.vista===`anos`,r=this.localize.dir()===`rtl`?-1:1,i=Number(n?this.foco:this.foco.slice(5,7)),a=0;switch(e.key){case`ArrowLeft`:a=-r;break;case`ArrowRight`:a=r;break;case`ArrowUp`:a=-t;break;case`ArrowDown`:a=t;break;case`Enter`:case` `:e.preventDefault(),n?this.escolherAno(this.foco):this.escolherMes(this.foco);return;case`Escape`:if(this.type!==`day`&&this.type!==`week`)return;e.preventDefault(),this.voltarAosDias((this.type===`week`?is(ts(this.ancora,this.primeiroDia)):this.ancora).slice(0,7));return;default:return}if(e.preventDefault(),n){let e=i+a;if(this.anoForaDoAlcance(String(e)))return;let t=a_(e);String(t)!==this.ancora&&(this.direcao=a<0?-1:1,this.ancora=String(t)),this.foco=String(e)}else{let e=Jo(this.foco.slice(0,7),a);if(this.mesForaDoAlcance(e))return;e.slice(0,4)!==this.ancora&&(this.direcao=a<0?-1:1,this.ancora=e.slice(0,4)),this.foco=e}this.focarDepois=!0}aoApertar(e){!this.swipe||e.button!==0||(this.toque={x:e.clientX,y:e.clientY,id:e.pointerId})}aoSoltar(e){let t=this.toque;if(this.toque=null,!this.swipe||t===null||t.id!==e.pointerId)return;let n=e.clientX-t.x,r=e.clientY-t.y,i=e.currentTarget.clientWidth||1;if(Math.abs(n)<Math.max(40,i/4)||Math.abs(n)<Math.abs(r))return;this.ignorarClique=!0,window.setTimeout(()=>{this.ignorarClique=!1});let a=this.localize.dir()===`rtl`?-1:1;this.navegar(n*a<0?1:-1)}aoClicarNoDia(e){this.ignorarClique||this.escolherDia(e)}desenharCabecalho(e,t,n,r){let i=this.localize.dir()===`rtl`,a=this.ancoraVizinha(-1)===null,o=this.ancoraVizinha(1)===null,[s,c]=this.vista===`anos`?[`calendarPreviousYears`,`calendarNextYears`]:this.vista===`meses`?[`calendarPreviousYear`,`calendarNextYear`]:this.type===`week`?[`calendarPreviousWeek`,`calendarNextWeek`]:[`calendarPreviousMonth`,`calendarNextMonth`];return x`
      <div part="header" class="calendario__cabecalho">
        ${n?x`<kk-icon-button
              part="nav-button"
              class="calendario__seta"
              name=${i?`chevron-right`:`chevron-left`}
              library="system"
              label=${this.localize.term(s)}
              ?disabled=${a||this.disabled}
              @click=${()=>this.navegar(-1)}
            ></kk-icon-button>`:x`<span class="calendario__seta-vazia"></span>`}
        <div class="calendario__titulo" aria-live="polite">${this.desenharTitulo(e,t)}</div>
        ${r?x`<kk-icon-button
              part="nav-button"
              class="calendario__seta"
              name=${i?`chevron-left`:`chevron-right`}
              library="system"
              label=${this.localize.term(c)}
              ?disabled=${o||this.disabled}
              @click=${()=>this.navegar(1)}
            ></kk-icon-button>`:x`<span class="calendario__seta-vazia"></span>`}
      </div>
    `}desenharTitulo(e,t){if(this.vista===`anos`){let e=Number(this.ancora);return x`<span part="title" class="calendario__rotulo">${e} – ${e+11}</span>`}let n=t.slice(0,4),r=x`<button
      part="title"
      type="button"
      class="calendario__botao-titulo"
      aria-label=${`${this.localize.term(`calendarChooseYear`)}: ${n}`}
      ?disabled=${this.disabled}
      @click=${()=>this.abrirVista(`anos`)}
    >
      ${n}
    </button>`;return this.vista===`meses`?r:x`
      <button
        part="title"
        type="button"
        class="calendario__botao-titulo"
        aria-label=${`${this.localize.term(`calendarChooseMonth`)}: ${e}`}
        ?disabled=${this.disabled}
        @click=${()=>this.abrirVista(`meses`)}
      >
        ${e}
      </button>
      ${r}
    `}desenharDiasDaSemana(e){let t=ts(`${e}-01`,this.primeiroDia);return x`
      <div class="calendario__fileira calendario__fileira--cabecalho" role="row">
        ${this.weekNumbers?x`<span
              class="calendario__semana-rotulo"
              role="columnheader"
              aria-label=${this.localize.term(`calendarWeek`)}
            >#</span>`:S}
        ${t.map(t=>x`<span class="calendario__cabeca" role="columnheader">
            <button
              part="weekday"
              type="button"
              class="calendario__dia-da-semana"
              tabindex="-1"
              aria-label=${this.localize.escrita().diaDaSemanaDe(t)}
              @click=${()=>this.clicarNoDiaDaSemana($o(t),e)}
            >
              ${this.localize.escrita().inicialDe(t)}
            </button>
          </span>`)}
      </div>
    `}desenharSemana(e,t){let{semana:n}=rs(e);return x`
      <div class="calendario__fileira" role="row">
        ${this.weekNumbers?x`<span class="calendario__cabeca" role="rowheader">
              <button
                part="week-number"
                type="button"
                class="calendario__numero-da-semana"
                tabindex="-1"
                aria-label=${this.localize.term(`calendarWeekNumber`,n)}
                @click=${()=>this.clicarNaSemana(e)}
              >
                ${n}
              </button>
            </span>`:S}
        ${e.map(e=>this.desenharDia(e,t))}
      </div>
    `}desenharDia(e,t){let n=t!==null&&!e.startsWith(t);if(n&&this.hideOutsideDays)return x`<span class="calendario__dia calendario__dia--vazio" role="gridcell"></span>`;let r=this.selectedDates,[i,a]=r,o=this.selection===`range`,s=r.includes(e),c=o&&(e===i||e===a),l=o&&i!==void 0&&a===void 0&&this.pairando!==``?this.pairando:``,[u,d]=l!==``&&i!==void 0?[i,l].sort():[i,a],f=o&&u!==void 0&&d!==void 0&&e>u&&e<d,p=f&&a===void 0,m=this.desabilitado(e),ee=this.annotations[e],te=this.fimDeSemana.includes($o(e)),h=n_(this.conjuntoDeFeriados,e),g=e===this.focoVisivel&&!n,_=this.dayContent?.(e),v=this.localize.escrita().dataLonga(e,{comAno:!0}),ne=o&&e===l&&i!==void 0?this.localize.term(`calendarRangeDays`,Math.abs(Yo(i,e))+1):``;return x`<div
      part="day"
      class=${O({calendario__dia:!0,"calendario__dia--fora":n,"calendario__dia--hoje":e===this.hoje,"calendario__dia--escolhido":s&&(!o||c),"calendario__dia--inicio":o&&e===(u??i),"calendario__dia--fim":o&&d!==void 0&&e===d,"calendario__dia--na-faixa":f,"calendario__dia--previa":p,"calendario__dia--desabilitado":m,"calendario__dia--fim-de-semana":te,"calendario__dia--feriado":h})}
      role="gridcell"
      tabindex=${g?`0`:`-1`}
      ?data-foco=${g}
      data-data=${e}
      data-dica=${ne||S}
      title=${ee?.label??S}
      aria-label=${ee?.label?`${v}, ${ee.label}`:v}
      aria-selected=${this.selection===`none`?S:s||f?`true`:`false`}
      aria-disabled=${m?`true`:`false`}
      aria-current=${e===this.hoje?`date`:S}
      @click=${()=>this.aoClicarNoDia(e)}
      @pointerenter=${()=>{o&&i!==void 0&&a===void 0&&(this.pairando=e)}}
      @focus=${()=>{this.foco=e}}
    >
      <span class="calendario__numero">${Number(e.slice(8,10))}</span>
      ${ee?x`<span class="calendario__marca calendario__marca--${ee.variant??`primary`}" aria-hidden="true"></span>`:S}
      ${_==null||_===``?S:x`<span class="calendario__extra">${_}</span>`}
    </div>`}desenharMes(e,t){let n=this.localize.escrita().mes(f_(e)[1]),r=ns(e,this.primeiroDia);return x`
      <div part="month" class="calendario__mes">
        ${this.desenharCabecalho(n,e,t===0,t===this.quantosMeses-1)}
        <div
          class="calendario__grade"
          role="grid"
          aria-label=${this.localize.escrita().mesEAno(...f_(e))}
          aria-multiselectable=${this.selection===`multiple`||this.selection===`range`?`true`:S}
          aria-readonly=${this.readonly||this.selection===`none`?`true`:S}
          @keydown=${this.aoTeclarNosDias}
          @pointerleave=${()=>{this.pairando=``}}
        >
          ${this.desenharDiasDaSemana(e)}
          ${r.map(t=>this.desenharSemana(t,e))}
        </div>
      </div>
    `}desenharSemanaSo(){let e=ts(this.ancora,this.primeiroDia),t=is(e),n=this.localize.escrita().mes(f_(t)[1]);return x`
      <div part="month" class="calendario__mes">
        ${this.desenharCabecalho(n,t,!0,!0)}
        <div
          class="calendario__grade"
          role="grid"
          aria-label=${this.localize.escrita().mesEAno(...f_(t))}
          aria-multiselectable=${this.selection===`multiple`||this.selection===`range`?`true`:S}
          @keydown=${this.aoTeclarNosDias}
          @pointerleave=${()=>{this.pairando=``}}
        >
          ${this.desenharDiasDaSemana(t)} ${this.desenharSemana(e,null)}
        </div>
      </div>
    `}desenharMeses(){let e=this.ancora,t=this.type===`month`?this.selectedDates:[];return x`
      <div part="month" class="calendario__mes">
        ${this.desenharCabecalho(``,`${e}-01`,!0,!0)}
        <div class="calendario__escolha" role="grid" aria-label=${e} @keydown=${e=>this.aoTeclarNaEscolha(e,3)}>
          ${[0,1,2,3].map(n=>x`<div class="calendario__fileira-de-escolha" role="row">
              ${[0,1,2].map(r=>{let i=`${e}-${String(n*3+r+1).padStart(2,`0`)}`,a=this.mesForaDoAlcance(i),o=t.includes(i),s=i===this.foco;return x`<div
                  part="picker-cell"
                  class=${O({calendario__celula:!0,"calendario__celula--escolhida":o,"calendario__celula--atual":this.hoje.startsWith(i),"calendario__celula--desabilitada":a})}
                  role="gridcell"
                  tabindex=${s?`0`:`-1`}
                  ?data-foco=${s}
                  aria-selected=${o?`true`:`false`}
                  aria-disabled=${a?`true`:`false`}
                  aria-label=${this.localize.escrita().mesEAno(...f_(i))}
                  @click=${()=>this.escolherMes(i)}
                  @focus=${()=>{this.foco=i}}
                >
                  ${this.localize.escrita().mesCurto(f_(i)[1])}
                </div>`})}
            </div>`)}
        </div>
      </div>
    `}desenharAnos(){let e=Number(this.ancora),t=this.type===`year`?this.selectedDates:[];return x`
      <div part="month" class="calendario__mes">
        ${this.desenharCabecalho(``,`${e}-01`,!0,!0)}
        <div
          class="calendario__escolha"
          role="grid"
          aria-label=${`${e} \u2013 ${e+11}`}
          @keydown=${e=>this.aoTeclarNaEscolha(e,3)}
        >
          ${[0,1,2,3].map(n=>x`<div class="calendario__fileira-de-escolha" role="row">
              ${[0,1,2].map(r=>{let i=String(e+n*3+r),a=this.anoForaDoAlcance(i),o=t.includes(i),s=i===this.foco;return x`<div
                  part="picker-cell"
                  class=${O({calendario__celula:!0,"calendario__celula--escolhida":o,"calendario__celula--atual":this.hoje.startsWith(i),"calendario__celula--desabilitada":a})}
                  role="gridcell"
                  tabindex=${s?`0`:`-1`}
                  ?data-foco=${s}
                  aria-selected=${o?`true`:`false`}
                  aria-disabled=${a?`true`:`false`}
                  @click=${()=>this.escolherAno(i)}
                  @focus=${()=>{this.foco=i}}
                >
                  ${i}
                </div>`})}
            </div>`)}
        </div>
      </div>
    `}desenharRodape(){let e=this.withTime&&this.selection===`single`&&(this.type===`day`||this.type===`week`),t=this.collapsible&&this.quantosMeses===1&&(this.type===`day`||this.type===`week`);if(!e&&!t)return S;let[n]=this.selectedDates,r=l_(this.value)||this.horaPendente;return x`
      <div part="footer" class="calendario__rodape">
        ${e?x`<kk-input
              part="time"
              class="calendario__hora"
              type="time"
              size="small"
              label=${this.localize.term(`calendarTime`)}
              .value=${r}
              min=${this.timeMin||S}
              max=${this.timeMax||S}
              step=${Math.max(1,Math.trunc(this.timeStep)||1)*60}
              ?disabled=${this.disabled||this.readonly||n===void 0}
              @kk-change=${this.aoEscolherHora}
            ></kk-input>`:S}
        ${t?x`<kk-icon-button
              class=${O({calendario__recolher:!0,"calendario__recolher--aberto":this.type===`day`})}
              name="chevron-down"
              library="system"
              label=${this.localize.term(this.type===`day`?`calendarCollapse`:`calendarExpand`)}
              ?disabled=${this.disabled}
              @click=${this.alternarRecolhido}
            ></kk-icon-button>`:S}
      </div>
    `}calcularFocoVisivel(){if(this.vista!==`dias`){this.focoVisivel=this.foco;return}let e=this.type===`week`?ts(this.ancora,this.primeiroDia):Array.from({length:this.quantosMeses},(e,t)=>Jo(this.ancora,t)).flatMap(as);this.focoVisivel=e.includes(this.foco)?this.foco:e[0]??this.foco}render(){this.calcularFocoVisivel();let e;return e=this.vista===`anos`?this.desenharAnos():this.vista===`meses`?this.desenharMeses():this.type===`week`?this.desenharSemanaSo():Array.from({length:this.quantosMeses},(e,t)=>this.desenharMes(Jo(this.ancora,t),t)),x`
      <div
        part="base"
        class=${O({calendario:!0,"calendario--desabilitado":this.disabled,"calendario--varios":this.quantosMeses>1&&this.vista===`dias`,"calendario--com-semanas":this.weekNumbers,"calendario--deslizavel":this.swipe})}
        role="group"
        aria-label=${this.label||this.localize.term(`calendar`)}
        aria-disabled=${this.disabled?`true`:`false`}
      >
        <div
          class="calendario__corpo"
          @pointerdown=${this.aoApertar}
          @pointerup=${this.aoSoltar}
          @pointercancel=${()=>{this.toque=null}}
        >
          ${e}
        </div>
        ${this.desenharRodape()}
      </div>
    `}};U=p(e1),t1=new WeakMap,n1=new WeakMap,r1=new WeakMap,i1=new WeakMap,a1=new WeakMap,o1=new WeakMap,s1=new WeakMap,c1=new WeakMap,l1=new WeakMap,u1=new WeakMap,d1=new WeakMap,f1=new WeakMap,p1=new WeakMap,m1=new WeakMap,h1=new WeakMap,g1=new WeakMap,_1=new WeakMap,v1=new WeakMap,y1=new WeakMap,b1=new WeakMap,x1=new WeakMap,S1=new WeakMap,C1=new WeakMap,w1=new WeakMap,T1=new WeakMap,E1=new WeakMap,D1=new WeakMap,O1=new WeakMap,k1=new WeakMap,A1=new WeakMap,j1=new WeakMap,M1=new WeakMap,N1=new WeakMap,P1=new WeakMap,F1=new WeakMap,I1=new WeakMap,L1=new WeakMap,R1=new WeakMap,z1=new WeakMap,B1=new WeakMap,_(U,4,`ancora`,$_,W,t1),_(U,4,`vista`,Q_,W,n1),_(U,4,`foco`,Z_,W,r1),_(U,4,`pairando`,X_,W,i1),_(U,4,`horaPendente`,Y_,W,a1),_(U,4,`name`,J_,W,o1),_(U,4,`value`,q_,W,s1),_(U,4,`type`,G_,W,c1),_(U,4,`selection`,W_,W,l1),_(U,4,`months`,U_,W,u1),_(U,4,`step`,H_,W,d1),_(U,4,`min`,V_,W,f1),_(U,4,`max`,B_,W,p1),_(U,4,`today`,z_,W,m1),_(U,4,`firstDayOfWeek`,R_,W,h1),_(U,4,`disabledDates`,L_,W,g1),_(U,4,`enabledDates`,I_,W,_1),_(U,4,`disabledWeekdays`,F_,W,v1),_(U,4,`disablePast`,P_,W,y1),_(U,4,`disableToday`,N_,W,b1),_(U,4,`contiguousRange`,M_,W,x1),_(U,4,`hideOutsideDays`,j_,W,S1),_(U,4,`weekNumbers`,A_,W,C1),_(U,4,`weekends`,k_,W,w1),_(U,4,`holidays`,O_,W,T1),_(U,4,`annotations`,D_,W,E1),_(U,4,`dayContent`,E_,W,D1),_(U,4,`noDeselect`,T_,W,O1),_(U,4,`collapsible`,w_,W,k1),_(U,4,`swipe`,C_,W,A1),_(U,4,`animation`,S_,W,j1),_(U,4,`withTime`,x_,W,M1),_(U,4,`timeMin`,b_,W,N1),_(U,4,`timeMax`,y_,W,P1),_(U,4,`timeStep`,v_,W,F1),_(U,4,`label`,__,W,I1),_(U,4,`disabled`,g_,W,L1),_(U,4,`readonly`,h_,W,R1),_(U,4,`required`,m_,W,z1),_(U,4,`form`,p_,W,B1),_(U,5,`defaultValue`,K_,W),h(U,W),v(W,`styles`,[Mc,$g]),v(W,`formAssociated`,!0),v(W,`dependencies`,{"kk-icon":ql,"kk-icon-button":gd,"kk-input":H});var V1=100,H1=4,U1,W1,G1,K1,q1,J1,Y1,X1,Z1,Q1,$1,e0,t0,n0,r0,i0,a0,o0,s0,c0,l0,u0,d0,f0,p0,m0,G,h0,g0,_0,v0,y0,b0,x0,S0,C0,w0,T0,E0,D0,O0,k0,A0,j0,M0,N0,P0,F0,I0,L0,R0,K=class extends (m0=j,p0=[Ic(`.campo`)],f0=[Ic(`.input__control`)],d0=[Ic(`.campo__painel`)],u0=[Ic(`[part~="base"]`)],l0=[A()],c0=[A()],s0=[A()],o0=[k()],a0=[k()],i0=[Rc()],r0=[k()],n0=[k({attribute:`help-text`})],t0=[k()],e0=[k({reflect:!0})],$1=[k({type:Boolean,reflect:!0})],Q1=[k({type:Boolean,reflect:!0})],Z1=[k({type:Boolean})],X1=[k({type:Boolean,reflect:!0})],Y1=[k({reflect:!0})],J1=[k({type:Boolean,reflect:!0})],q1=[k({type:Boolean,reflect:!0})],K1=[k({type:Boolean,reflect:!0})],G1=[k({reflect:!0,converter:Pu})],W1=[k()],U1=[k({attribute:!1})],m0){constructor(){super(...arguments),v(this,`validade`,new Xd(this,{interacaoEm:[`kk-blur`,`kk-change`]})),v(this,`hasSlotController`,new fl(this,`help-text`,`label`)),v(this,`localize`,new Cc(this)),v(this,`closeWatcher`,null),v(this,`temporizador`,0),v(this,`abertoAntes`,!1),v(this,`mensagemPropria`,``),y(this,h0,g(G,8,this)),g(G,11,this),y(this,g0,g(G,12,this)),g(G,15,this),y(this,_0,g(G,16,this)),g(G,19,this),y(this,v0,g(G,20,this)),g(G,23,this),y(this,y0,g(G,24,this,!1)),g(G,27,this),y(this,b0,g(G,28,this,null)),g(G,31,this),y(this,x0,g(G,32,this,!1)),g(G,35,this),y(this,S0,g(G,36,this,``)),g(G,39,this),y(this,C0,g(G,40,this,``)),g(G,43,this),v(this,`defaultValue`,g(G,104,this,``)),g(G,107,this),y(this,w0,g(G,44,this,``)),g(G,47,this),y(this,T0,g(G,48,this,``)),g(G,51,this),y(this,E0,g(G,52,this,``)),g(G,55,this),y(this,D0,g(G,56,this,`medium`)),g(G,59,this),y(this,O0,g(G,60,this,!1)),g(G,63,this),y(this,k0,g(G,64,this,!1)),g(G,67,this),y(this,A0,g(G,68,this,!1)),g(G,71,this),y(this,j0,g(G,72,this,!1)),g(G,75,this),y(this,M0,g(G,76,this,`bottom-start`)),g(G,79,this),y(this,N0,g(G,80,this,!1)),g(G,83,this),y(this,P0,g(G,84,this,!1)),g(G,87,this),y(this,F0,g(G,88,this,!1)),g(G,91,this),y(this,I0,g(G,92,this,``)),g(G,95,this),y(this,L0,g(G,96,this,`short`)),g(G,99,this),y(this,R0,g(G,100,this)),g(G,103,this),v(this,`aoMudarNoCalendario`,e=>{let t=e.target;!(t instanceof W)||t!==this.calendar||(e.stopImmediatePropagation(),this.value=t.value,this.emit(e.type),e.type===`kk-change`&&this.fechaSozinho(t)&&(window.clearTimeout(this.temporizador),this.temporizador=window.setTimeout(()=>{this.hide(),this.input?.focus({preventScroll:!0})},V1)))}),v(this,`aoFocarFora`,e=>{e.composedPath().includes(this)||this.hide()}),v(this,`aoApertarFora`,e=>{e.composedPath().includes(this)||this.hide()}),v(this,`aoTeclarNoDocumento`,e=>{e.key!==`Escape`||!this.open||this.closeWatcher||e.defaultPrevented||(e.preventDefault(),e.stopPropagation(),this.hide(),this.input.focus({preventScroll:!0}))})}get calendar(){return this.calendarioDoSlot??this.shadowRoot?.querySelector(`.calendario-interno`)??null}get selectedDates(){let e=this.calendar?.type??`day`;return e===`month`||e===`year`?this.value.split(/\s+/).filter(Boolean).sort():c_(this.value)}get validity(){return this._internals.validity}get validationMessage(){return this._internals.validationMessage}connectedCallback(){super.connectedCallback(),this.addEventListener(`kk-input`,this.aoMudarNoCalendario),this.addEventListener(`kk-change`,this.aoMudarNoCalendario)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener(`kk-input`,this.aoMudarNoCalendario),this.removeEventListener(`kk-change`,this.aoMudarNoCalendario),this.removerOuvintes(),window.clearTimeout(this.temporizador)}firstUpdated(){this.aoTrocarOSlot(),this.atualizarFormulario()}updated(e){if(super.updated(e),e.has(`disabled`)&&(this.toggleState(`--disabled`,this.disabled),this.disabled&&(this.open=!1)),e.has(`value`)){let e=this.calendar;e&&e.value!==this.value&&(e.value=this.value)}(e.has(`value`)||e.has(`required`))&&this.atualizarFormulario(),this.open!==this.abertoAntes&&(this.abertoAntes=this.open,this.aoAbrirOuFechar())}formResetCallback(){this.validade.esquecerInteracao(),this.value=this.defaultValue}atualizarFormulario(){let e=this.selectedDates;if(this.name!==``&&e.length>1){let t=new FormData;for(let n of e)t.append(this.name,n);this._internals.setFormValue(t)}else this._internals.setFormValue(this.value===``?null:this.value);this.updateValidity()}updateValidity(){let e=this.selectedDates,t={},n=``;this.mensagemPropria===``?this.required&&e.length===0?(t={valueMissing:!0},n=this.localize.term(`valueMissing`)):this.calendar?.selection===`range`&&e.length===1&&(t={tooShort:!0},n=this.localize.term(`calendarRangeIncomplete`)):(t={customError:!0},n=this.mensagemPropria),this.toggleState(`--empty`,e.length===0),this.validade.aplicar(n===``,(e,t)=>this.toggleState(e,t)),this._internals.setValidity(t,n,this.input??void 0)}setCustomValidity(e){this.mensagemPropria=e,this.updateValidity()}checkValidity(){return this.validade.conferir(()=>this._internals.checkValidity())}reportValidity(){return this.validade.conferir(()=>this._internals.reportValidity())}getForm(){return this._internals.form}async show(){if(!(this.open||this.disabled||this.readonly))return this.open=!0,Du(this,`kk-after-show`)}async hide(){if(this.open)return this.open=!1,Du(this,`kk-after-hide`)}focus(e){this.input.focus(e)}blur(){this.input.blur()}aoTrocarOSlot(){let e=this.querySelector(`:scope > kk-calendar`);this.calendarioDoSlot=e,e&&(this.value===``&&e.value!==``?this.value=e.value:e.value=this.value)}fechaSozinho(e){return e.selection===`multiple`||e.withTime&&e.selection===`single`?!1:e.value!==``}async aoAbrirOuFechar(){if(this.open&&!this.disabled){this.emit(`kk-show`),this.adicionarOuvintes(),this.noCentro=!1,this.popup.active=!0,await this.updateComplete;let e=this.calendar;if(e){let[t]=this.selectedDates;t!==void 0&&e.showDate(t),await e.updateComplete,this.noCentro=!this.cabeJuntoDoCampo(),await this.updateComplete,e.focus({preventScroll:!0})}await yd(this,this.popup.popup),this.emit(`kk-after-show`)}else this.emit(`kk-hide`),this.removerOuvintes(),await yd(this,this.popup.popup),this.open||(this.popup.active=!1),this.emit(`kk-after-hide`)}cabeJuntoDoCampo(){let{offsetWidth:e,offsetHeight:t}=this.painel,n=this.caixa.getBoundingClientRect(),r=window.innerHeight-n.bottom;return e<=window.innerWidth&&Math.max(r,n.top)>=t+H1}aoApertarNoPainel(e){this.noCentro&&e.target===this.painel&&this.hide()}adicionarOuvintes(){document.addEventListener(`focusin`,this.aoFocarFora),document.addEventListener(`keydown`,this.aoTeclarNoDocumento),document.addEventListener(`mousedown`,this.aoApertarFora),this.getRootNode()!==document&&this.getRootNode().addEventListener(`focusin`,this.aoFocarFora),`CloseWatcher`in window&&(this.closeWatcher?.destroy(),this.closeWatcher=new CloseWatcher,this.closeWatcher.onclose=()=>{this.open&&(this.hide(),this.input.focus({preventScroll:!0}))})}removerOuvintes(){document.removeEventListener(`focusin`,this.aoFocarFora),document.removeEventListener(`keydown`,this.aoTeclarNoDocumento),document.removeEventListener(`mousedown`,this.aoApertarFora),this.getRootNode()!==document&&this.getRootNode().removeEventListener(`focusin`,this.aoFocarFora),this.closeWatcher?.destroy(),this.closeWatcher=null}aoTeclarNoCampo(e){this.disabled||this.readonly||((e.key===`Enter`||e.key===` `||e.key===`ArrowDown`)&&!this.open?(e.preventDefault(),this.open=!0):(e.key===`Backspace`||e.key===`Delete`)&&this.clearable&&this.value!==``&&(e.preventDefault(),this.limpar()))}aoApertarNoCampo(e){this.disabled||this.readonly||e.composedPath().some(e=>e instanceof HTMLElement&&e.classList.contains(`input__clear`))||(e.preventDefault(),this.input.focus({preventScroll:!0}),this.open=!this.open)}limpar(){this.value=``,this.emit(`kk-clear`),this.emit(`kk-input`),this.emit(`kk-change`),this.input.focus({preventScroll:!0})}aoFocar(){this.hasFocus=!0,this.addState(`--focused`),this.emit(`kk-focus`)}aoDesfocar(){this.hasFocus=!1,this.removeState(`--focused`),this.emit(`kk-blur`)}texto(){let e=this.selectedDates;if(e.length===0)return``;if(this.valueFormatter)return this.valueFormatter(e);let t=this.calendar,n=t?.type??`day`;if(n===`year`)return e.join(`, `);let r=this.localize.escrita();if(n===`month`)return e.map(e=>r.mesEAno(Number(e.slice(0,4)),Number(e.slice(5,7)))).join(`, `);let i=l_(this.value),a=e=>{let t=r.dataNoEstilo(e,this.format);return i===``?t:r.comHora(t,i)};return t?.selection===`range`?e.map(a).join(` – `):e.map(a).join(`, `)}render(){let e=this.label!==``||this.hasSlotController.test(`label`),t=this.helpText!==``||this.hasSlotController.test(`help-text`),n=this.texto(),r=this.clearable&&!this.disabled&&!this.readonly&&this.value!==``;return x`
      <div
        part="form-control"
        class=${O({"form-control":!0,"form-control--small":this.size===`small`,"form-control--medium":this.size===`medium`,"form-control--large":this.size===`large`,"form-control--has-label":e,"form-control--has-help-text":t})}
      >
        <label
          id="label"
          part="form-control-label"
          class="form-control__label"
          for="input"
          aria-hidden=${e?`false`:`true`}
        >
          <slot name="label">${this.label}</slot>
        </label>

        <div part="form-control-input" class="form-control-input">
          <kk-popup
            class=${O({campo:!0,"campo--aberto":this.open,"campo--no-centro":this.noCentro})}
            placement=${this.placement}
            flip
            shift
            distance=${H1}
          >
            <div
              part="base"
              slot="anchor"
              class=${O({input:!0,"input--small":this.size===`small`,"input--medium":this.size===`medium`,"input--large":this.size===`large`,"input--pill":this.pill,"input--standard":!this.filled,"input--filled":this.filled,"input--disabled":this.disabled,"input--focused":this.hasFocus,"input--empty":n===``})}
              @mousedown=${this.aoApertarNoCampo}
            >
              <span part="prefix" class="input__prefix"><slot name="prefix"></slot></span>

              <input
                part="input"
                id="input"
                class="input__control"
                type="text"
                readonly
                role="combobox"
                aria-haspopup="dialog"
                aria-expanded=${this.open?`true`:`false`}
                aria-controls="painel"
                aria-describedby="help-text"
                autocomplete="off"
                .value=${Vp(n)}
                placeholder=${this.placeholder||S}
                ?disabled=${this.disabled}
                @keydown=${this.aoTeclarNoCampo}
                @focus=${this.aoFocar}
                @blur=${this.aoDesfocar}
              />

              ${r?x`<button
                    part="clear-button"
                    class="input__clear"
                    type="button"
                    tabindex="-1"
                    aria-label=${this.localize.term(`clearEntry`)}
                    @click=${this.limpar}
                  >
                    <kk-icon name="circle-x" library="system"></kk-icon>
                  </button>`:S}

              <span part="suffix" class="input__suffix">
                <slot name="suffix"><kk-icon class="campo__icone" name="calendar" library="system"></kk-icon></slot>
              </span>
            </div>

            <div
              id="painel"
              part="panel"
              class="campo__painel"
              @mousedown=${this.aoApertarNoPainel}
              role="dialog"
              aria-labelledby=${e?`label`:S}
              aria-label=${e?S:this.localize.term(`calendar`)}
            >
              <slot @slotchange=${this.aoTrocarOSlot}></slot>
              ${this.calendarioDoSlot===null?x`<kk-calendar
                    class="calendario-interno"
                    .value=${this.value}
                    @kk-input=${this.aoMudarNoCalendario}
                    @kk-change=${this.aoMudarNoCalendario}
                  ></kk-calendar>`:S}
            </div>
          </kk-popup>
        </div>

        <div
          part="form-control-help-text"
          id="help-text"
          class="form-control__help-text"
          aria-hidden=${t?`false`:`true`}
        >
          <slot name="help-text">${this.helpText}</slot>
        </div>
      </div>
    `}};G=p(m0),h0=new WeakMap,g0=new WeakMap,_0=new WeakMap,v0=new WeakMap,y0=new WeakMap,b0=new WeakMap,x0=new WeakMap,S0=new WeakMap,C0=new WeakMap,w0=new WeakMap,T0=new WeakMap,E0=new WeakMap,D0=new WeakMap,O0=new WeakMap,k0=new WeakMap,A0=new WeakMap,j0=new WeakMap,M0=new WeakMap,N0=new WeakMap,P0=new WeakMap,F0=new WeakMap,I0=new WeakMap,L0=new WeakMap,R0=new WeakMap,_(G,4,`popup`,p0,K,h0),_(G,4,`input`,f0,K,g0),_(G,4,`painel`,d0,K,_0),_(G,4,`caixa`,u0,K,v0),_(G,4,`hasFocus`,l0,K,y0),_(G,4,`calendarioDoSlot`,c0,K,b0),_(G,4,`noCentro`,s0,K,x0),_(G,4,`name`,o0,K,S0),_(G,4,`value`,a0,K,C0),_(G,4,`label`,r0,K,w0),_(G,4,`helpText`,n0,K,T0),_(G,4,`placeholder`,t0,K,E0),_(G,4,`size`,e0,K,D0),_(G,4,`filled`,$1,K,O0),_(G,4,`pill`,Q1,K,k0),_(G,4,`clearable`,Z1,K,A0),_(G,4,`open`,X1,K,j0),_(G,4,`placement`,Y1,K,M0),_(G,4,`disabled`,J1,K,N0),_(G,4,`readonly`,q1,K,P0),_(G,4,`required`,K1,K,F0),_(G,4,`form`,G1,K,I0),_(G,4,`format`,W1,K,L0),_(G,4,`valueFormatter`,U1,K,R0),_(G,5,`defaultValue`,i0,K),h(G,K),v(K,`styles`,[Mc,Hp,Fh,vm]),v(K,`formAssociated`,!0),v(K,`dependencies`,{"kk-calendar":W,"kk-icon":ql,"kk-popup":B}),K.define(`kk-date-picker`);var z0=b`
  :host {
    display: contents;
  }

  .dialog {
    padding: 0;
    border: none;
    background: none;
    max-width: 100vw;
    max-height: 100vh;
    overflow: visible;
  }

  .dialog::backdrop {
    background-color: var(--kk-overlay-background-color);
    transition:
      opacity var(--kk-dialog-transition, var(--kk-transition-slow)),
      display var(--kk-dialog-transition, var(--kk-transition-slow)) allow-discrete,
      overlay var(--kk-dialog-transition, var(--kk-transition-slow)) allow-discrete;
    opacity: 0;
  }

  /*
   * :modal, e não :show-modal — o segundo não existe em CSS, e um seletor
   * inválido derruba a regra inteira em silêncio, e o painel ficaria parado em
   * opacity 0 depois do showModal(): aberto de fato, prendendo o foco
   * inclusive, mas invisível.
   */
  .dialog:modal::backdrop {
    opacity: 1;
  }

  @starting-style {
    .dialog:modal::backdrop {
      opacity: 0;
    }
  }

  .dialog__panel {
    display: flex;
    flex-direction: column;
    z-index: 2;
    width: var(--kk-dialog-width, auto);
    max-width: calc(100vw - var(--kk-spacing-2x-large));
    max-height: calc(100vh - var(--kk-spacing-2x-large));
    background-color: var(--kk-panel-background-color);
    border-radius: var(--kk-border-radius-large);
    box-shadow: var(--kk-shadow-x-large);
    overflow: hidden;

    /* Estado de partida da animação */
    opacity: 0;
    scale: 0.9;
    transition:
      opacity var(--kk-dialog-transition, var(--kk-transition-slow)),
      scale var(--kk-dialog-transition, var(--kk-transition-slow)),
      display var(--kk-dialog-transition, var(--kk-transition-slow)) allow-discrete,
      overlay var(--kk-dialog-transition, var(--kk-transition-slow)) allow-discrete;
  }

  .dialog:modal .dialog__panel {
    opacity: 1;
    scale: 1;
  }

  @starting-style {
    .dialog:modal .dialog__panel {
      opacity: 0;
      scale: 0.9;
    }
  }

  .dialog__header {
    display: flex;
    align-items: center;
    padding: var(--kk-spacing-large);
  }

  .dialog__title {
    flex: 1 1 auto;
    font-size: var(--kk-font-size-large);
    line-height: var(--kk-line-height-dense);
    margin: 0;
  }

  .dialog__header-actions {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    gap: var(--kk-spacing-x-small);
  }

  .dialog__body {
    flex: 1 1 auto;
    padding: var(--kk-spacing-large);
    overflow: auto;
    -webkit-overflow-scrolling: touch;
  }

  .dialog__footer {
    flex: 0 0 auto;
    padding: var(--kk-spacing-large);
    text-align: end;
    display: grid;
    grid-auto-flow: column;
    gap: 16px;
  }
`,B0,V0,H0,U0,W0,G0,K0,q0,J0,Y0,X0,Z0,Q0,$0=class extends (K0=j,G0=[Ic(`.dialog`)],W0=[k({type:Boolean,reflect:!0})],U0=[k({reflect:!0})],H0=[k({attribute:`no-header`,type:Boolean,reflect:!0})],V0=[k({attribute:`has-form`,type:Boolean,reflect:!0})],B0=[Vc(`open`,{waitUntilFirstUpdate:!0})],K0){constructor(){super(...arguments),g(q0,5,this),v(this,`hasSlotController`,new fl(this,`footer`)),v(this,`localize`,new Cc(this)),y(this,J0,g(q0,8,this)),g(q0,11,this),y(this,Y0,g(q0,12,this,!1)),g(q0,15,this),y(this,X0,g(q0,16,this,``)),g(q0,19,this),y(this,Z0,g(q0,20,this,!1)),g(q0,23,this),y(this,Q0,g(q0,24,this,!1)),g(q0,27,this),v(this,`resposta`)}requestClose(e){this.emit(`kk-request-close`,{cancelable:!0,detail:{source:e}}).defaultPrevented||this.hasForm&&e===`overlay`||this.hide()}firstUpdated(){this.open&&this.abrir()}abrir(){if(this.dialog.open)return;this.dialog.showModal();let e=this.emit(`kk-initial-focus`,{cancelable:!0});this.hasForm&&!e.defaultPrevented&&this.focarPrimeiroCampo()}focarPrimeiroCampo(){let e=this.querySelector(`:is(kk-input, kk-select, kk-textarea):not([disabled], [readonly])`);e!==null&&Promise.resolve(e.updateComplete).then(()=>e.focus())}fechar(){this.dialog.open&&this.dialog.close()}handleOpenChange(){this.open?(this.emit(`kk-show`),this.abrir(),this.emit(`kk-after-show`)):(this.emit(`kk-hide`),this.fechar(),this.emit(`kk-after-hide`))}async show(){this.open||=!0}async hide(){this.open&&=!1}async ask(e){return this.resposta=e,this.isConnected||document.body.append(this),new Promise(e=>{let t=n=>{n.target===this&&(this.removeEventListener(`kk-after-hide`,t),this.remove(),e(this.resposta))};this.addEventListener(`kk-after-hide`,t),this.updateComplete.then(()=>this.show())})}answer(e){this.resposta=e,this.hide()}handleCancel(e){e.preventDefault(),this.requestClose(`keyboard`)}handleClose(){this.open=!1}render(){return x`
      <dialog
        part="base"
        class="dialog"
        @cancel=${this.handleCancel}
        @close=${this.handleClose}
        @click=${e=>e.target===this.dialog&&this.requestClose(`overlay`)}
      >
        <div
          part="panel"
          class="dialog__panel"
          role="dialog"
          aria-label=${E(this.noHeader?this.label:void 0)}
          aria-labelledby=${E(this.noHeader?void 0:`title`)}
        >
          ${this.noHeader?``:x`
                <header part="header" class="dialog__header">
                  <h2 part="title" class="dialog__title" id="title">
                    <slot name="label"> ${this.label.length>0?this.label:`﻿`} </slot>
                  </h2>
                  <div part="header-actions" class="dialog__header-actions">
                    <slot name="header-actions"></slot>
                    <kk-icon-button
                      part="close-button"
                      exportparts="base:close-button__base"
                      class="dialog__close"
                      name="x"
                      label=${this.localize.term(`close`)}
                      library="system"
                      @click="${()=>this.requestClose(`close-button`)}"
                    ></kk-icon-button>
                  </div>
                </header>
              `}
          <div part="body" class="dialog__body"><slot></slot></div>

          ${this.hasSlotController.test(`footer`)?x`
                <footer part="footer" class="dialog__footer">
                  <slot name="footer"></slot>
                </footer>
              `:``}
        </div>
      </dialog>
    `}};q0=p(K0),J0=new WeakMap,Y0=new WeakMap,X0=new WeakMap,Z0=new WeakMap,Q0=new WeakMap,_(q0,4,`dialog`,G0,$0,J0),_(q0,4,`open`,W0,$0,Y0),_(q0,4,`label`,U0,$0,X0),_(q0,4,`noHeader`,H0,$0,Z0),_(q0,4,`hasForm`,V0,$0,Q0),_(q0,1,`handleOpenChange`,B0,$0),h(q0,$0),v($0,`styles`,[Mc,z0]),v($0,`dependencies`,{"kk-icon-button":gd}),$0.define(`kk-dialog`),ql.define(`kk-icon`),gd.define(`kk-icon-button`),H.define(`kk-input`);var ev=b`
  :host {
    display: block;
    user-select: none;
    -webkit-user-select: none;
  }

  :host(:focus) {
    outline: none;
  }

  .option {
    position: relative;
    display: flex;
    align-items: center;
    font-family: var(--kk-font-sans);
    font-size: var(--kk-font-size-medium);
    font-weight: var(--kk-font-weight-normal);
    line-height: var(--kk-line-height-normal);
    letter-spacing: var(--kk-letter-spacing-normal);
    color: var(--kk-color-neutral-700);
    padding: var(--kk-spacing-x-small) var(--kk-spacing-medium) var(--kk-spacing-x-small) var(--kk-spacing-x-small);
    transition: var(--kk-transition-fast) fill;
    cursor: pointer;
  }

  .option--hover:not(.option--current):not(.option--disabled) {
    background-color: var(--kk-color-neutral-100);
    color: var(--kk-color-neutral-1000);
  }

  .option--current,
  .option--current.option--disabled {
    background-color: var(--kk-color-primary-600);
    color: var(--kk-color-neutral-0);
    opacity: 1;
  }

  .option--disabled {
    outline: none;
    opacity: 0.5;
    cursor: not-allowed;
  }

  .option__label {
    flex: 1 1 auto;
    display: inline-block;
    line-height: var(--kk-line-height-dense);
  }

  .option .option__check {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    justify-content: center;
    visibility: hidden;
    padding-inline-end: var(--kk-spacing-2x-small);
  }

  .option--selected .option__check {
    visibility: visible;
  }

  .option__prefix,
  .option__suffix {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
  }

  .option__prefix::slotted(*) {
    margin-inline-end: var(--kk-spacing-x-small);
  }

  .option__suffix::slotted(*) {
    margin-inline-start: var(--kk-spacing-x-small);
  }

  @media (forced-colors: active) {
    :host(:hover:not([aria-disabled='true'])) .option {
      outline: dashed 1px SelectedItem;
      outline-offset: -1px;
    }
  }
`,tv,nv,rv,iv,av,ov,sv,cv,lv,uv,dv,fv,pv,mv,hv,gv,_v,vv=class extends (uv=j,lv=[Ic(`.option__label`)],cv=[A()],sv=[A()],ov=[A()],av=[k({reflect:!0})],iv=[k({type:Boolean,reflect:!0})],rv=[Vc(`disabled`)],nv=[Vc(`selected`)],tv=[Vc(`value`)],uv){constructor(){super(...arguments),g(dv,5,this),v(this,`isInitialized`,!1),y(this,fv,g(dv,8,this)),g(dv,11,this),y(this,pv,g(dv,12,this,!1)),g(dv,15,this),y(this,mv,g(dv,16,this,!1)),g(dv,19,this),y(this,hv,g(dv,20,this,!1)),g(dv,23,this),y(this,gv,g(dv,24,this,``)),g(dv,27,this),y(this,_v,g(dv,28,this,!1)),g(dv,31,this)}connectedCallback(){super.connectedCallback(),this.setAttribute(`role`,`option`),this.setAttribute(`aria-selected`,`false`)}handleDefaultSlotChange(){this.isInitialized?customElements.whenDefined(`kk-select`).then(()=>{let e=this.closest(`kk-select`);e&&e.handleDefaultSlotChange()}):this.isInitialized=!0}handleMouseEnter(){this.hasHover=!0}handleMouseLeave(){this.hasHover=!1}handleDisabledChange(){this.setAttribute(`aria-disabled`,this.disabled?`true`:`false`)}handleSelectedChange(){this.setAttribute(`aria-selected`,this.selected?`true`:`false`)}handleValueChange(){typeof this.value!=`string`&&(this.value=String(this.value)),this.value.includes(` `)&&(console.error(`Option values cannot include a space. All spaces have been replaced with underscores.`,this),this.value=this.value.replaceAll(` `,`_`))}getTextLabel(){let e=this.childNodes,t=``;return[...e].forEach(e=>{e.nodeType===Node.ELEMENT_NODE&&(e.hasAttribute(`slot`)||(t+=e.textContent)),e.nodeType===Node.TEXT_NODE&&(t+=e.textContent)}),t.trim()}render(){return x`
      <div
        part="base"
        class=${O({option:!0,"option--current":this.current,"option--disabled":this.disabled,"option--selected":this.selected,"option--hover":this.hasHover})}
        @mouseenter=${this.handleMouseEnter}
        @mouseleave=${this.handleMouseLeave}
      >
        <kk-icon part="checked-icon" class="option__check" name="check" library="system" aria-hidden="true"></kk-icon>
        <slot part="prefix" name="prefix" class="option__prefix"></slot>
        <slot part="label" class="option__label" @slotchange=${this.handleDefaultSlotChange}></slot>
        <slot part="suffix" name="suffix" class="option__suffix"></slot>
      </div>
    `}};dv=p(uv),fv=new WeakMap,pv=new WeakMap,mv=new WeakMap,hv=new WeakMap,gv=new WeakMap,_v=new WeakMap,_(dv,4,`defaultSlot`,lv,vv,fv),_(dv,4,`current`,cv,vv,pv),_(dv,4,`selected`,sv,vv,mv),_(dv,4,`hasHover`,ov,vv,hv),_(dv,4,`value`,av,vv,gv),_(dv,4,`disabled`,iv,vv,_v),_(dv,1,`handleDisabledChange`,rv,vv),_(dv,1,`handleSelectedChange`,nv,vv),_(dv,1,`handleValueChange`,tv,vv),h(dv,vv),v(vv,`styles`,[Mc,ev]),v(vv,`dependencies`,{"kk-icon":ql}),vv.define(`kk-option`);var yv=b`
  :host {
    --kk-password-strength-height: var(--kk-spacing-3x-small);
    --kk-password-strength-gap: var(--kk-spacing-3x-small);
    --kk-password-strength-track-color: var(--kk-color-neutral-200);
    --kk-password-strength-weak-color: var(--kk-color-danger-600);
    --kk-password-strength-fair-color: var(--kk-color-warning-600);
    --kk-password-strength-good-color: var(--kk-color-primary-600);
    --kk-password-strength-strong-color: var(--kk-color-success-600);

    display: block;
  }

  .forca {
    --forca-cor: var(--kk-password-strength-track-color);
  }

  .forca--weak {
    --forca-cor: var(--kk-password-strength-weak-color);
  }

  .forca--fair {
    --forca-cor: var(--kk-password-strength-fair-color);
  }

  .forca--good {
    --forca-cor: var(--kk-password-strength-good-color);
  }

  .forca--strong {
    --forca-cor: var(--kk-password-strength-strong-color);
  }

  .forca__medidor {
    display: flex;
    gap: var(--kk-password-strength-gap);
  }

  .forca__segmento {
    flex: 1 1 0;
    block-size: var(--kk-password-strength-height);
    border-radius: var(--kk-border-radius-pill);
    background-color: var(--kk-password-strength-track-color);
    transition: background-color var(--kk-transition-medium);
  }

  .forca__segmento--aceso {
    background-color: var(--forca-cor);
  }

  .forca__texto {
    margin-block-start: var(--kk-spacing-3x-small);
    color: var(--kk-color-text-muted);
    font-size: var(--kk-input-help-text-font-size-medium);
  }

  /* Vazio, o texto não guarda linha — mas fica no lugar, porque é a região viva. */
  .forca__texto--vazio {
    margin: 0;
  }

  @media (prefers-reduced-motion: reduce) {
    .forca__segmento {
      transition: none;
    }
  }

  @media (forced-colors: active) {
    .forca__segmento {
      border: solid 1px CanvasText;
    }

    .forca__segmento--aceso {
      background-color: Highlight;
    }
  }
`,bv=[`weak`,`fair`,`good`,`strong`],xv={minLength:1,extraLength:1,longPassword:1,lowercase:1,uppercase:1,numbers:1,special:1,multipleSpecial:1};function Sv(e,t=8,n={}){if(e===``)return 0;let r={...xv,...n},i=e.match(/[^\dA-Za-z]/g)?.length??0;return[[e.length>=t,r.minLength],[e.length>=t+4,r.extraLength],[e.length>=16,r.longPassword],[/[a-z]/.test(e),r.lowercase],[/[A-Z]/.test(e),r.uppercase],[/\d/.test(e),r.numbers],[i>0,r.special],[i>1,r.multipleSpecial]].reduce((e,[t,n])=>e+(t?n:0),0)}function Cv(e,t=[2,4,6]){if(e<=0)return null;let n=t.findIndex(t=>e<=t);return bv[n===-1?bv.length-1:n]??null}var wv,Tv,Ev,Dv,Ov,kv,Av,jv,Mv,Nv,Pv,q,Fv,Iv,Lv,Rv,zv,Bv,Vv,Hv,Uv,Wv,Gv=class extends (Pv=j,Nv=[A()],Mv=[k({attribute:`for`})],jv=[k({attribute:!1})],Av=[k({attribute:`min-length`,type:Number})],kv=[k({type:Number})],Ov=[k({converter:{fromAttribute:e=>(e??``).split(`,`).map(e=>Number(e.trim())).filter(Number.isFinite)}})],Dv=[k({attribute:!1})],Ev=[k({attribute:!1})],Tv=[k({attribute:!1})],wv=[k()],Pv){constructor(){super(...arguments),v(this,`localize`,new Cc(this)),v(this,`hasSlotController`,new fl(this,`[default]`)),v(this,`campo`,null),y(this,Fv,g(q,8,this,``)),g(q,11,this),y(this,Iv,g(q,12,this,``)),g(q,15,this),y(this,Lv,g(q,16,this,``)),g(q,19,this),y(this,Rv,g(q,20,this,8)),g(q,23,this),y(this,zv,g(q,24,this,4)),g(q,27,this),y(this,Bv,g(q,28,this,[2,4,6])),g(q,31,this),y(this,Vv,g(q,32,this,{})),g(q,35,this),y(this,Hv,g(q,36,this)),g(q,39,this),y(this,Uv,g(q,40,this,{})),g(q,43,this),y(this,Wv,g(q,44,this,``)),g(q,47,this),v(this,`nivelAnterior`,null),v(this,`aoDigitar`,()=>{this.senhaDoCampo=String(this.campo?.value??``)})}get level(){return Cv(this.score,this.thresholds)}get score(){let e=this.htmlFor?this.senhaDoCampo:this.value;return e===``?0:this.scorer?this.scorer(e):Sv(e,this.minLength,this.weights)}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this.ligarCampo()}disconnectedCallback(){super.disconnectedCallback(),this.desligarCampo()}firstUpdated(){this.ligarCampo()}updated(e){super.updated(e),e.has(`htmlFor`)&&this.hasUpdated&&e.get(`htmlFor`)!==void 0&&this.ligarCampo();let t=this.level;t!==this.nivelAnterior&&(this.nivelAnterior=t,this.emit(`kk-strength-change`,{detail:{level:t,score:this.score}}))}ligarCampo(){if(this.desligarCampo(),!this.htmlFor)return;let e=this.getRootNode();this.campo=e.getElementById?.(this.htmlFor)??null,this.campo!==null&&(this.campo.addEventListener(`input`,this.aoDigitar),this.campo.addEventListener(`kk-input`,this.aoDigitar),this.aoDigitar())}desligarCampo(){this.campo?.removeEventListener(`input`,this.aoDigitar),this.campo?.removeEventListener(`kk-input`,this.aoDigitar),this.campo=null}textoDoNivel(e){return this.messages[e]??this.localize.term({weak:`passwordWeak`,fair:`passwordFair`,good:`passwordGood`,strong:`passwordStrong`}[e])}render(){let e=this.level,t=e===null?0:bv.indexOf(e)+1,n=Math.max(1,Math.round(this.segments)),r=Math.ceil(t/bv.length*n);return x`
      <div part="base" class=${O({forca:!0,[`forca--${e}`]:e!==null})}>
        <div
          part="meter"
          class="forca__medidor"
          role="meter"
          aria-label=${this.label||this.localize.term(`passwordStrength`)}
          aria-valuemin="0"
          aria-valuemax=${bv.length}
          aria-valuenow=${t}
          aria-valuetext=${e===null?S:this.textoDoNivel(e)}
        >
          ${Array.from({length:n},(e,t)=>x`<span
              part="segment"
              class=${O({forca__segmento:!0,"forca__segmento--aceso":t<r})}
            ></span>`)}
        </div>
        <div
          part="text"
          class=${O({forca__texto:!0,"forca__texto--vazio":e===null&&!this.hasSlotController.test(`[default]`)})}
          aria-live="polite"
        >
          ${e===null?x`<slot></slot>`:this.textoDoNivel(e)}
        </div>
      </div>
    `}};q=p(Pv),Fv=new WeakMap,Iv=new WeakMap,Lv=new WeakMap,Rv=new WeakMap,zv=new WeakMap,Bv=new WeakMap,Vv=new WeakMap,Hv=new WeakMap,Uv=new WeakMap,Wv=new WeakMap,_(q,4,`senhaDoCampo`,Nv,Gv,Fv),_(q,4,`htmlFor`,Mv,Gv,Iv),_(q,4,`value`,jv,Gv,Lv),_(q,4,`minLength`,Av,Gv,Rv),_(q,4,`segments`,kv,Gv,zv),_(q,4,`thresholds`,Ov,Gv,Bv),_(q,4,`weights`,Dv,Gv,Vv),_(q,4,`scorer`,Ev,Gv,Hv),_(q,4,`messages`,Tv,Gv,Uv),_(q,4,`label`,wv,Gv,Wv),h(q,Gv),v(Gv,`styles`,[Mc,yv]),Gv.define(`kk-password-strength`);var Kv=b`
  :host {
    --kk-progress-bar-height: 1rem;
    --kk-progress-bar-track-color: var(--kk-color-neutral-200);
    --kk-progress-bar-indicator-color: var(--kk-color-primary-600);
    --kk-progress-bar-label-color: var(--kk-color-neutral-0);

    display: block;
  }

  .progress-bar {
    position: relative;
    background-color: var(--kk-progress-bar-track-color);
    height: var(--kk-progress-bar-height);
    border-radius: var(--kk-border-radius-pill);
    box-shadow: inset var(--kk-shadow-small);
    overflow: hidden;
  }

  .progress-bar__indicator {
    height: 100%;
    font-family: var(--kk-font-sans);
    font-size: 12px;
    font-weight: var(--kk-font-weight-normal);
    background-color: var(--kk-progress-bar-indicator-color);
    color: var(--kk-progress-bar-label-color);
    text-align: center;
    line-height: var(--kk-progress-bar-height);
    white-space: nowrap;
    overflow: hidden;
    transition:
      400ms width,
      400ms background-color;
    user-select: none;
    -webkit-user-select: none;
  }

  /* Indeterminate */
  .progress-bar--indeterminate .progress-bar__indicator {
    position: absolute;
    animation: indeterminate 2.5s infinite cubic-bezier(0.37, 0, 0.63, 1);
  }

  .progress-bar--indeterminate.progress-bar--rtl .progress-bar__indicator {
    animation-name: indeterminate-rtl;
  }

  @media (forced-colors: active) {
    .progress-bar {
      outline: solid 1px SelectedItem;
      background-color: var(--kk-color-neutral-0);
    }

    .progress-bar__indicator {
      outline: solid 1px SelectedItem;
      background-color: SelectedItem;
    }
  }

  @keyframes indeterminate {
    0% {
      left: -50%;
      width: 50%;
    }
    75%,
    100% {
      left: 100%;
      width: 50%;
    }
  }

  @keyframes indeterminate-rtl {
    0% {
      right: -50%;
      width: 50%;
    }
    75%,
    100% {
      right: 100%;
      width: 50%;
    }
  }
`,qv=`important`,Jv=` !`+qv,Yv=Ac(class extends jc{constructor(e){if(super(e),e.type!==kc.ATTRIBUTE||e.name!==`style`||e.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(e){return Object.keys(e).reduce((t,n)=>{let r=e[n];return r==null?t:t+`${n=n.includes(`-`)?n:n.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,`-$&`).toLowerCase()}:${r};`},``)}update(e,[t]){let{style:n}=e.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(t)),this.render(t);for(let e of this.ft)t[e]??(this.ft.delete(e),e.includes(`-`)?n.removeProperty(e):n[e]=null);for(let e in t){let r=t[e];if(r!=null){this.ft.add(e);let t=typeof r==`string`&&r.endsWith(Jv);e.includes(`-`)||t?n.setProperty(e,t?r.slice(0,-11):r,t?qv:``):n[e]=r}}return it}}),Xv,Zv,Qv,$v,ey,ty,ny,ry,iy=class extends ($v=j,Qv=[k({type:Number,reflect:!0})],Zv=[k({type:Boolean,reflect:!0})],Xv=[k()],$v){constructor(){super(...arguments),v(this,`localize`,new Cc(this)),y(this,ty,g(ey,8,this,0)),g(ey,11,this),y(this,ny,g(ey,12,this,!1)),g(ey,15,this),y(this,ry,g(ey,16,this,``)),g(ey,19,this)}render(){return x`
      <div
        part="base"
        class=${O({"progress-bar":!0,"progress-bar--indeterminate":this.indeterminate,"progress-bar--rtl":this.localize.dir()===`rtl`})}
        role="progressbar"
        title=${E(this.title)}
        aria-label=${this.label.length>0?this.label:this.localize.term(`progress`)}
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow=${this.indeterminate?0:this.value}
      >
        <div part="indicator" class="progress-bar__indicator" style=${Yv({width:`${this.value}%`})}>
          ${this.indeterminate?``:x` <slot part="label" class="progress-bar__label"></slot> `}
        </div>
      </div>
    `}};ey=p($v),ty=new WeakMap,ny=new WeakMap,ry=new WeakMap,_(ey,4,`value`,Qv,iy,ty),_(ey,4,`indeterminate`,Zv,iy,ny),_(ey,4,`label`,Xv,iy,ry),h(ey,iy),v(iy,`styles`,[Mc,Kv]),iy.define(`kk-progress-bar`);var ay=b`
  :host {
    display: inline-block;
  }

  .tag {
    display: flex;
    align-items: center;
    border: solid 1px;
    line-height: 1;
    white-space: nowrap;
    user-select: none;
    -webkit-user-select: none;
  }

  .tag__remove::part(base) {
    color: inherit;
    padding: 0;
  }

  /* A cor é a do tema (styles/tema.styles.ts): uma regra para todos os papéis. */
  .tag:not(.tag--text) {
    background-color: var(--kk-tema-bg-subtle);
    border-color: var(--kk-tema-border);
    color: var(--kk-tema-fg-emphasis);
  }

  .tag:not(.tag--text):active > kk-icon-button {
    color: var(--kk-tema-fg);
  }

  /*
   * Modificadores de tamanho
   */

  .tag--small {
    font-size: var(--kk-button-font-size-small);
    height: calc(var(--kk-input-height-small) * 0.8);
    line-height: calc(var(--kk-input-height-small) - var(--kk-input-border-width) * 2);
    border-radius: var(--kk-input-border-radius-small);
    padding: 0 var(--kk-spacing-x-small);
  }

  .tag--medium {
    font-size: var(--kk-button-font-size-medium);
    height: calc(var(--kk-input-height-medium) * 0.8);
    line-height: calc(var(--kk-input-height-medium) - var(--kk-input-border-width) * 2);
    border-radius: var(--kk-input-border-radius-medium);
    padding: 0 var(--kk-spacing-small);
  }

  .tag--large {
    font-size: var(--kk-button-font-size-large);
    height: calc(var(--kk-input-height-large) * 0.8);
    line-height: calc(var(--kk-input-height-large) - var(--kk-input-border-width) * 2);
    border-radius: var(--kk-input-border-radius-large);
    padding: 0 var(--kk-spacing-medium);
  }

  .tag__remove {
    margin-inline-start: var(--kk-spacing-x-small);
  }

  /*
   * Modificador pill
   */

  .tag--pill {
    border-radius: var(--kk-border-radius-pill);
  }
`,oy,sy,cy,ly,uy,dy,fy,py,my,hy,gy,_y,vy=class extends (dy=j,uy=[k({reflect:!0})],ly=[k({reflect:!0})],cy=[k({reflect:!0})],sy=[k({type:Boolean,reflect:!0})],oy=[k({type:Boolean})],dy){constructor(){super(...arguments),v(this,`localize`,new Cc(this)),y(this,py,g(fy,8,this,``)),g(fy,11,this),y(this,my,g(fy,12,this,`neutral`)),g(fy,15,this),y(this,hy,g(fy,16,this,`medium`)),g(fy,19,this),y(this,gy,g(fy,20,this,!1)),g(fy,23,this),y(this,_y,g(fy,24,this,!1)),g(fy,27,this)}handleRemoveClick(){this.emit(`kk-remove`)}render(){let e=Dc(this.tema,this.variant),t=!e&&this.variant===`text`;return x`
      <span
        part="base"
        class=${O({tag:!0,[`tema--${e??`neutral`}`]:!t,"tag--text":t,"tag--small":this.size===`small`,"tag--medium":this.size===`medium`,"tag--large":this.size===`large`,"tag--pill":this.pill,"tag--removable":this.removable})}
      >
        <slot part="content" class="tag__content"></slot>

        ${this.removable?x`
              <kk-icon-button
                part="remove-button"
                exportparts="base:remove-button__base"
                name="x"
                library="system"
                label=${this.localize.term(`remove`)}
                class="tag__remove"
                @click=${this.handleRemoveClick}
                tabindex="-1"
              ></kk-icon-button>
            `:``}
      </span>
    `}};fy=p(dy),py=new WeakMap,my=new WeakMap,hy=new WeakMap,gy=new WeakMap,_y=new WeakMap,_(fy,4,`tema`,uy,vy,py),_(fy,4,`variant`,ly,vy,my),_(fy,4,`size`,cy,vy,hy),_(fy,4,`pill`,sy,vy,gy),_(fy,4,`removable`,oy,vy,_y),h(fy,vy),v(vy,`styles`,[Mc,Oc,ay]),v(vy,`dependencies`,{"kk-icon-button":gd});var yy=b`
  :host {
    display: block;
  }

  /** O popup. */
  .select {
    flex: 1 1 auto;
    display: inline-flex;
    width: 100%;
    position: relative;
    vertical-align: middle;
  }

  /*
   * Abrir e fechar a lista é CSS: opacidade e escala no painel do popup, com o @starting-style
   * dando o ponto de partida quando ele entra no top layer. A origem da escala vem do lado que
   * o posicionador escolheu (data-current-placement), e é por isso que o componente só desativa
   * o popup depois da transição. Quem espera o fim é o componente, pelo getAnimations().
   */
  .select::part(popup) {
    opacity: 0;
    scale: 0.9;
    transition:
      opacity var(--kk-select-transition, var(--kk-transition-fast)) ease,
      scale var(--kk-select-transition, var(--kk-transition-fast)) ease;
  }

  .select--open::part(popup) {
    opacity: 1;
    scale: 1;
  }

  @starting-style {
    .select--open::part(popup) {
      opacity: 0;
      scale: 0.9;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .select::part(popup) {
      transition: none;
    }
  }

  .select[data-current-placement^='top']::part(popup) {
    transform-origin: bottom;
  }

  .select[data-current-placement^='bottom']::part(popup) {
    transform-origin: top;
  }

  /* Combobox */
  .select__combobox {
    flex: 1;
    display: flex;
    width: 100%;
    min-width: 0;
    position: relative;
    align-items: center;
    justify-content: start;
    font-family: var(--kk-input-font-family);
    font-weight: var(--kk-input-font-weight);
    letter-spacing: var(--kk-input-letter-spacing);
    vertical-align: middle;
    overflow: hidden;
    cursor: pointer;
    transition:
      var(--kk-transition-fast) color,
      var(--kk-transition-fast) border,
      var(--kk-transition-fast) box-shadow,
      var(--kk-transition-fast) background-color;
  }

  .select__display-input {
    position: relative;
    width: 100%;
    font: inherit;
    border: none;
    background: none;
    color: var(--kk-input-color);
    cursor: inherit;
    overflow: hidden;
    padding: 0;
    margin: 0;
    -webkit-appearance: none;
  }

  .select__display-input::placeholder {
    color: var(--kk-input-placeholder-color);
  }

  .select:not(.select--disabled):hover .select__display-input {
    color: var(--kk-input-color-hover);
  }

  .select__display-input:focus {
    outline: none;
  }

  /* Com multiple, o campo de exibição fica escondido da vista. */
  .select--multiple:not(.select--placeholder-visible) .select__display-input {
    position: absolute;
    z-index: -1;
    inset-block-start: 0;
    inset-inline-start: 0;
    width: 100%;
    height: 100%;
    opacity: 0;
  }

  .select__value-input {
    position: absolute;
    inset-block-start: 0;
    inset-inline-start: 0;
    width: 100%;
    height: 100%;
    padding: 0;
    margin: 0;
    opacity: 0;
    z-index: -1;
  }

  .select__tags {
    display: flex;
    flex: 1;
    align-items: center;
    flex-wrap: wrap;
    margin-inline-start: var(--kk-spacing-2x-small);
  }

  .select__tags::slotted(kk-tag) {
    cursor: pointer !important;
  }

  .select--disabled .select__tags,
  .select--disabled .select__tags::slotted(kk-tag) {
    cursor: not-allowed !important;
  }

  /* Select padrão */
  .select--standard .select__combobox {
    background-color: var(--kk-input-background-color);
    border: solid var(--kk-input-border-width) var(--kk-input-border-color);
  }

  .select--standard.select--disabled .select__combobox {
    background-color: var(--kk-input-background-color-disabled);
    border-color: var(--kk-input-border-color-disabled);
    color: var(--kk-input-color-disabled);
    opacity: 0.5;
    cursor: not-allowed;
    outline: none;
  }

  .select--standard:not(.select--disabled).select--open .select__combobox,
  .select--standard:not(.select--disabled).select--focused .select__combobox {
    background-color: var(--kk-input-background-color-focus);
    border-color: var(--kk-input-border-color-focus);
    box-shadow: 0 0 0 var(--kk-focus-ring-width) var(--kk-input-focus-ring-color);
  }

  /* Select preenchido */
  .select--filled .select__combobox {
    border: none;
    background-color: var(--kk-input-filled-background-color);
    color: var(--kk-input-color);
  }

  .select--filled:hover:not(.select--disabled) .select__combobox {
    background-color: var(--kk-input-filled-background-color-hover);
  }

  .select--filled.select--disabled .select__combobox {
    background-color: var(--kk-input-filled-background-color-disabled);
    opacity: 0.5;
    cursor: not-allowed;
  }

  .select--filled:not(.select--disabled).select--open .select__combobox,
  .select--filled:not(.select--disabled).select--focused .select__combobox {
    background-color: var(--kk-input-filled-background-color-focus);
    outline: var(--kk-focus-ring);
  }

  /* Sizes */
  .select--small .select__combobox {
    border-radius: var(--kk-input-border-radius-small);
    font-size: var(--kk-input-font-size-small);
    min-height: var(--kk-input-height-small);
    padding-block: 0;
    padding-inline: var(--kk-input-spacing-small);
  }

  .select--small .select__clear {
    margin-inline-start: var(--kk-input-spacing-small);
  }

  .select--small .select__prefix::slotted(*) {
    margin-inline-end: var(--kk-input-spacing-small);
  }

  .select--small.select--multiple:not(.select--placeholder-visible) .select__prefix::slotted(*) {
    margin-inline-start: var(--kk-input-spacing-small);
  }

  .select--small.select--multiple:not(.select--placeholder-visible) .select__combobox {
    padding-block: 2px;
    padding-inline-start: 0;
  }

  .select--small .select__tags {
    gap: 2px;
  }

  .select--medium .select__combobox {
    border-radius: var(--kk-input-border-radius-medium);
    font-size: var(--kk-input-font-size-medium);
    min-height: var(--kk-input-height-medium);
    padding-block: 0;
    padding-inline: var(--kk-input-spacing-medium);
  }

  .select--medium .select__clear {
    margin-inline-start: var(--kk-input-spacing-medium);
  }

  .select--medium .select__prefix::slotted(*) {
    margin-inline-end: var(--kk-input-spacing-medium);
  }

  .select--medium.select--multiple:not(.select--placeholder-visible) .select__prefix::slotted(*) {
    margin-inline-start: var(--kk-input-spacing-medium);
  }

  .select--medium.select--multiple:not(.select--placeholder-visible) .select__combobox {
    padding-inline-start: 0;
    padding-block: 3px;
  }

  .select--medium .select__tags {
    gap: 3px;
  }

  .select--large .select__combobox {
    border-radius: var(--kk-input-border-radius-large);
    font-size: var(--kk-input-font-size-large);
    min-height: var(--kk-input-height-large);
    padding-block: 0;
    padding-inline: var(--kk-input-spacing-large);
  }

  .select--large .select__clear {
    margin-inline-start: var(--kk-input-spacing-large);
  }

  .select--large .select__prefix::slotted(*) {
    margin-inline-end: var(--kk-input-spacing-large);
  }

  .select--large.select--multiple:not(.select--placeholder-visible) .select__prefix::slotted(*) {
    margin-inline-start: var(--kk-input-spacing-large);
  }

  .select--large.select--multiple:not(.select--placeholder-visible) .select__combobox {
    padding-inline-start: 0;
    padding-block: 4px;
  }

  .select--large .select__tags {
    gap: 4px;
  }

  /* Pills */
  .select--pill.select--small .select__combobox {
    border-radius: var(--kk-input-height-small);
  }

  .select--pill.select--medium .select__combobox {
    border-radius: var(--kk-input-height-medium);
  }

  .select--pill.select--large .select__combobox {
    border-radius: var(--kk-input-height-large);
  }

  /* Prefixo e sufixo. */
  .select__prefix,
  .select__suffix {
    flex: 0;
    display: inline-flex;
    align-items: center;
    color: var(--kk-input-placeholder-color);
  }

  .select__suffix::slotted(*) {
    margin-inline-start: var(--kk-spacing-small);
  }

  /* Botão de limpar */
  .select__clear {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: inherit;
    color: var(--kk-input-icon-color);
    border: none;
    background: none;
    padding: 0;
    transition: var(--kk-transition-fast) color;
    cursor: pointer;
  }

  .select__clear:hover {
    color: var(--kk-input-icon-color-hover);
  }

  .select__clear:focus {
    outline: none;
  }

  /* Ícone de expandir */
  .select__expand-icon {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    transition: var(--kk-transition-medium) rotate ease;
    rotate: 0;
    margin-inline-start: var(--kk-spacing-small);
  }

  .select--open .select__expand-icon {
    rotate: -180deg;
  }

  /* Listbox */
  .select__listbox {
    display: block;
    position: relative;
    font-family: var(--kk-font-sans);
    font-size: var(--kk-font-size-medium);
    font-weight: var(--kk-font-weight-normal);
    box-shadow: var(--kk-shadow-large);
    background: var(--kk-panel-background-color);
    border: solid var(--kk-panel-border-width) var(--kk-panel-border-color);
    border-radius: var(--kk-border-radius-medium);
    padding-block: var(--kk-spacing-x-small);
    padding-inline: 0;
    overflow: auto;
    overscroll-behavior: none;

    /* Obedece ao tamanho automático do popup. */
    max-width: var(--kk-popup-auto-size-available-width);
    max-height: var(--kk-popup-auto-size-available-height);
  }

  .select__listbox ::slotted(kk-divider) {
    --kk-divider-spacing: var(--kk-spacing-x-small);
  }

  .select__listbox ::slotted(small) {
    display: block;
    font-size: var(--kk-font-size-small);
    font-weight: var(--kk-font-weight-semibold);
    color: var(--kk-color-text-muted);
    padding-block: var(--kk-spacing-2x-small);
    padding-inline: var(--kk-spacing-x-large);
  }

  /*
   * O alto contraste do sistema (forced-colors) apaga toda box-shadow, e o anel
   * de foco deste campo é uma: quem navega por teclado perdia de vista em que
   * campo está. Ali o foco vira contorno na cor de destaque do sistema.
   */
  @media (forced-colors: active) {
    .select--focused .select__combobox,
    .select--open .select__combobox {
      outline: var(--kk-focus-ring-width) solid Highlight;
      outline-offset: var(--kk-focus-ring-offset);
    }
  }
`,by=class extends jc{constructor(e){if(super(e),this.it=S,e.type!==kc.CHILD)throw Error(this.constructor.directiveName+`() can only be used in child bindings`)}render(e){if(e===S||e==null)return this._t=void 0,this.it=e;if(e===it)return e;if(typeof e!=`string`)throw Error(this.constructor.directiveName+`() called with a non-string value`);if(e===this.it)return this._t;this.it=e;let t=[e];return t.raw=t,this._t={_$litType$:this.constructor.resultType,strings:t,values:[]}}};by.directiveName=`unsafeHTML`,by.resultType=1;var xy=Ac(by);function Sy(e,t){return{top:Math.round(e.getBoundingClientRect().top-t.getBoundingClientRect().top),left:Math.round(e.getBoundingClientRect().left-t.getBoundingClientRect().left)}}function Cy(e,t,n=`vertical`,r=`smooth`){let i=Sy(e,t),a=i.top+t.scrollTop,o=i.left+t.scrollLeft,s=t.scrollLeft,c=t.scrollLeft+t.offsetWidth,l=t.scrollTop,u=t.scrollTop+t.offsetHeight;(n===`horizontal`||n===`both`)&&(o<s?t.scrollTo({left:o,behavior:r}):o+e.clientWidth>c&&t.scrollTo({left:o-t.offsetWidth+e.clientWidth,behavior:r})),(n===`vertical`||n===`both`)&&(a<l?t.scrollTo({top:a,behavior:r}):a+e.clientHeight>u&&t.scrollTo({top:a-t.offsetHeight+e.clientHeight,behavior:r}))}var wy,Ty,Ey,Dy,Oy,ky,Ay,jy,My,Ny,Py,Fy,Iy,Ly,Ry,zy,By,Vy,Hy,Uy,Wy,Gy,Ky,qy,Jy,Yy,Xy,Zy,Qy,$y,e2,t2,J,n2,r2,i2,a2,o2,s2,c2,l2,u2,d2,f2,p2,m2,h2,g2,_2,v2,y2,b2,x2,S2,C2,w2,T2,E2,D2,O2,Y=class extends (t2=j,e2=[Ic(`.select`)],$y=[Ic(`.select__combobox`)],Qy=[Ic(`.select__display-input`)],Zy=[Ic(`.select__value-input`)],Xy=[Ic(`.select__listbox`)],Yy=[A()],Jy=[A()],qy=[A()],Ky=[A()],Gy=[A()],Wy=[k()],Uy=[A()],Hy=[k({attribute:`value`})],Vy=[k({reflect:!0})],By=[k()],zy=[k({type:Boolean,reflect:!0})],Ry=[k({attribute:`max-options-visible`,type:Number})],Ly=[k({type:Boolean,reflect:!0})],Iy=[k({type:Boolean})],Fy=[k({type:Boolean,reflect:!0})],Py=[k({type:Boolean,reflect:!0})],Ny=[k({type:Boolean,reflect:!0})],My=[k()],jy=[k({reflect:!0})],Ay=[k({attribute:`help-text`})],ky=[k({reflect:!0,converter:Pu})],Oy=[k({type:Boolean,reflect:!0})],Dy=[k()],Ey=[Vc(`disabled`,{waitUntilFirstUpdate:!0})],Ty=[Vc([`defaultValue`,`value`],{waitUntilFirstUpdate:!0})],wy=[Vc(`open`,{waitUntilFirstUpdate:!0})],t2){constructor(){super(...arguments),g(J,5,this),v(this,`validade`,new Xd(this,{interacaoEm:[`kk-blur`,`kk-input`]})),v(this,`hasSlotController`,new fl(this,`help-text`,`label`)),v(this,`localize`,new Cc(this)),v(this,`typeToSelectString`,``),v(this,`typeToSelectTimeout`),v(this,`closeWatcher`),y(this,n2,g(J,8,this)),g(J,11,this),y(this,r2,g(J,12,this)),g(J,15,this),y(this,i2,g(J,16,this)),g(J,19,this),y(this,a2,g(J,20,this)),g(J,23,this),y(this,o2,g(J,24,this)),g(J,27,this),v(this,`vigiaDosRotulos`,new MutationObserver(()=>{this.multiple?this.requestUpdate():this.displayLabel=this.selectedOptions[0]?.getTextLabel()??``})),y(this,s2,g(J,28,this,!1)),g(J,31,this),y(this,c2,g(J,32,this,``)),g(J,35,this),y(this,l2,g(J,36,this)),g(J,39,this),y(this,u2,g(J,40,this,[])),g(J,43,this),y(this,d2,g(J,44,this,!1)),g(J,47,this),y(this,f2,g(J,48,this,``)),g(J,51,this),v(this,`_value`,``),y(this,p2,g(J,52,this,``)),g(J,55,this),y(this,m2,g(J,56,this,`medium`)),g(J,59,this),y(this,h2,g(J,60,this,``)),g(J,63,this),y(this,g2,g(J,64,this,!1)),g(J,67,this),y(this,_2,g(J,68,this,3)),g(J,71,this),y(this,v2,g(J,72,this,!1)),g(J,75,this),y(this,y2,g(J,76,this,!1)),g(J,79,this),y(this,b2,g(J,80,this,!1)),g(J,83,this),y(this,x2,g(J,84,this,!1)),g(J,87,this),y(this,S2,g(J,88,this,!1)),g(J,91,this),y(this,C2,g(J,92,this,``)),g(J,95,this),y(this,w2,g(J,96,this,`bottom`)),g(J,99,this),y(this,T2,g(J,100,this,``)),g(J,103,this),y(this,E2,g(J,104,this,``)),g(J,107,this),y(this,D2,g(J,108,this,!1)),g(J,111,this),y(this,O2,g(J,112,this,e=>x`
      <kk-tag
        part="tag"
        exportparts="
              base:tag__base,
              content:tag__content,
              remove-button:tag__remove-button,
              remove-button__base:tag__remove-button__base
            "
        ?pill=${this.pill}
        size=${this.size}
        removable
        @kk-remove=${t=>this.handleTagRemove(t,e)}
      >
        ${e.getTextLabel()}
      </kk-tag>
    `)),g(J,115,this),v(this,`handleDocumentFocusIn`,e=>{let t=e.composedPath();this&&!t.includes(this)&&this.hide()}),v(this,`handleDocumentKeyDown`,e=>{let t=e.target,n=t.closest(`.select__clear`)!==null,r=t.closest(`kk-icon-button`)!==null;if(!(n||r)){if(e.key===`Escape`&&this.open&&!this.closeWatcher&&(e.preventDefault(),e.stopPropagation(),this.hide(),this.displayInput.focus({preventScroll:!0})),e.key===`Enter`||e.key===` `&&this.typeToSelectString===``){if(e.preventDefault(),e.stopImmediatePropagation(),!this.open){this.show();return}this.currentOption&&!this.currentOption.disabled&&(this.valueHasChanged=!0,this.multiple?this.toggleOptionSelection(this.currentOption):this.setSelectedOptions(this.currentOption),this.updateComplete.then(()=>{this.emit(`kk-input`),this.emit(`kk-change`)}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})));return}if([`ArrowUp`,`ArrowDown`,`Home`,`End`].includes(e.key)){let t=this.getAllOptions(),n=t.indexOf(this.currentOption),r=Math.max(0,n);if(e.preventDefault(),!this.open&&(this.show(),this.currentOption))return;e.key===`ArrowDown`?(r=n+1,r>t.length-1&&(r=0)):e.key===`ArrowUp`?(r=n-1,r<0&&(r=t.length-1)):e.key===`Home`?r=0:e.key===`End`&&(r=t.length-1),this.setCurrentOption(t[r])}if(e.key&&e.key.length===1||e.key===`Backspace`){let t=this.getAllOptions();if(e.metaKey||e.ctrlKey||e.altKey)return;if(!this.open){if(e.key===`Backspace`)return;this.show()}e.stopPropagation(),e.preventDefault(),clearTimeout(this.typeToSelectTimeout),this.typeToSelectTimeout=window.setTimeout(()=>this.typeToSelectString=``,1e3),e.key===`Backspace`?this.typeToSelectString=this.typeToSelectString.slice(0,-1):this.typeToSelectString+=e.key.toLowerCase();let n=Qo(this.typeToSelectString);for(let e of t)if(Qo(e.getTextLabel()).startsWith(n)){this.setCurrentOption(e);break}}}}),v(this,`handleDocumentMouseDown`,e=>{let t=e.composedPath();this&&!t.includes(this)&&this.hide()})}get value(){return this._value}set value(e){e=this.multiple?Array.isArray(e)?e:e.split(` `):Array.isArray(e)?e.join(` `):e,this._value!==e&&(this.valueHasChanged=!0,this._value=e)}get validity(){return this.valueInput.validity}get validationMessage(){return this.valueInput.validationMessage}formResetCallback(){this.validade.esquecerInteracao(),this.value=this.defaultValue,this.updateValidity()}connectedCallback(){super.connectedCallback(),setTimeout(()=>{this.handleDefaultSlotChange()}),this.vigiaDosRotulos.observe(this,{characterData:!0,subtree:!0}),this.open=!1}disconnectedCallback(){super.disconnectedCallback(),this.vigiaDosRotulos.disconnect()}addOpenListeners(){document.addEventListener(`focusin`,this.handleDocumentFocusIn),document.addEventListener(`keydown`,this.handleDocumentKeyDown),document.addEventListener(`mousedown`,this.handleDocumentMouseDown),this.getRootNode()!==document&&this.getRootNode().addEventListener(`focusin`,this.handleDocumentFocusIn),`CloseWatcher`in window&&(this.closeWatcher?.destroy(),this.closeWatcher=new CloseWatcher,this.closeWatcher.onclose=()=>{this.open&&(this.hide(),this.displayInput.focus({preventScroll:!0}))})}removeOpenListeners(){document.removeEventListener(`focusin`,this.handleDocumentFocusIn),document.removeEventListener(`keydown`,this.handleDocumentKeyDown),document.removeEventListener(`mousedown`,this.handleDocumentMouseDown),this.getRootNode()!==document&&this.getRootNode().removeEventListener(`focusin`,this.handleDocumentFocusIn),this.closeWatcher?.destroy()}handleFocus(){this.hasFocus=!0,this.displayInput.setSelectionRange(0,0),this.emit(`kk-focus`)}handleBlur(){this.hasFocus=!1,this.emit(`kk-blur`)}handleLabelClick(){this.displayInput.focus()}handleComboboxMouseDown(e){let t=e.composedPath().some(e=>e instanceof Element&&e.tagName.toLowerCase()===`kk-icon-button`);this.disabled||t||(e.preventDefault(),this.displayInput.focus({preventScroll:!0}),this.open=!this.open)}handleComboboxKeyDown(e){e.key!==`Tab`&&(e.stopPropagation(),this.handleDocumentKeyDown(e))}handleClearClick(e){e.stopPropagation(),this.valueHasChanged=!0,this.value!==``&&(this.setSelectedOptions([]),this.displayInput.focus({preventScroll:!0}),this.updateComplete.then(()=>{this.emit(`kk-clear`),this.emit(`kk-input`),this.emit(`kk-change`)}))}handleClearMouseDown(e){e.stopPropagation(),e.preventDefault()}handleOptionClick(e){let t=e.target.closest(`kk-option`),n=this.value;t&&!t.disabled&&(this.valueHasChanged=!0,this.multiple?this.toggleOptionSelection(t):this.setSelectedOptions(t),this.updateComplete.then(()=>this.displayInput.focus({preventScroll:!0})),this.value!==n&&this.updateComplete.then(()=>{this.emit(`kk-input`),this.emit(`kk-change`)}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})))}handleDefaultSlotChange(){customElements.get(`kk-option`)||customElements.whenDefined(`kk-option`).then(()=>this.handleDefaultSlotChange());let e=this.getAllOptions(),t=this.valueHasChanged?this.value:this.defaultValue,n=Array.isArray(t)?t:[t],r=[];e.forEach(e=>{r.push(e.value)}),this.setSelectedOptions(e.filter(e=>n.includes(e.value)))}handleTagRemove(e,t){e.stopPropagation(),this.valueHasChanged=!0,this.disabled||(this.toggleOptionSelection(t,!1),this.updateComplete.then(()=>{this.emit(`kk-input`),this.emit(`kk-change`)}))}getAllOptions(){return[...this.querySelectorAll(`kk-option`)]}getFirstOption(){return this.querySelector(`kk-option`)}setCurrentOption(e){this.getAllOptions().forEach(e=>{e.current=!1,e.tabIndex=-1}),e&&(this.currentOption=e,e.current=!0,e.tabIndex=0,e.focus())}setSelectedOptions(e){let t=this.getAllOptions(),n=Array.isArray(e)?e:[e];t.forEach(e=>{e.selected=!1}),n.length&&n.forEach(e=>{e.selected=!0}),this.selectionChanged()}toggleOptionSelection(e,t){e.selected=t===!0||t===!1?t:!e.selected,this.selectionChanged()}selectionChanged(){let e=this.getAllOptions();this.selectedOptions=e.filter(e=>e.selected);let t=this.valueHasChanged;if(this.multiple){let e=this.selectedOptions.map(e=>e.value);this.value=e,this.displayLabel=this.placeholder&&this.value.length===0?``:this.localize.term(`numOptionsSelected`,this.selectedOptions.length);let t=new FormData;e.forEach(e=>{t.append(this.name,e)}),this._internals.setFormValue(t)}else{let e=this.selectedOptions[0],t=e?.value??``;this.value=t,this.displayLabel=e?.getTextLabel?.()??``,this._internals.setFormValue(t)}this.valueHasChanged=t,this.updateComplete.then(()=>{this.updateValidity()})}get tags(){return this.selectedOptions.map((e,t)=>{if(t<this.maxOptionsVisible||this.maxOptionsVisible<=0){let n=this.getTag(e,t);return x`<div @kk-remove=${t=>this.handleTagRemove(t,e)}>
          ${typeof n==`string`?xy(n):n}
        </div>`}return t===this.maxOptionsVisible?x`<kk-tag size=${this.size}>+${this.selectedOptions.length-t}</kk-tag>`:x``})}handleDisabledChange(){this.disabled&&(this.open=!1,this.handleOpenChange())}attributeChangedCallback(e,t,n){if(super.attributeChangedCallback(e,t,n),e===`value`){let e=this.valueHasChanged;this.value=this.defaultValue,this.valueHasChanged=e}}handleValueChange(){if(!this.valueHasChanged){let e=this.valueHasChanged;this.value=this.defaultValue,this.valueHasChanged=e}let e=this.getAllOptions(),t=Array.isArray(this.value)?this.value:[this.value];this.setSelectedOptions(e.filter(e=>t.includes(e.value)))}async handleOpenChange(){this.open&&!this.disabled?(this.setCurrentOption(this.selectedOptions[0]||this.getFirstOption()),this.emit(`kk-show`),this.addOpenListeners(),this.popup.active=!0,requestAnimationFrame(()=>{this.setCurrentOption(this.currentOption)}),await yd(this,this.popup.popup),this.currentOption&&Cy(this.currentOption,this.listbox,`vertical`,`auto`),this.emit(`kk-after-show`)):(this.emit(`kk-hide`),this.removeOpenListeners(),await yd(this,this.popup.popup),this.open||(this.popup.active=!1),this.emit(`kk-after-hide`))}async show(){if(this.open||this.disabled)this.open=!1;else return this.open=!0,Du(this,`kk-after-show`)}async hide(){if(!this.open||this.disabled)this.open=!1;else return this.open=!1,Du(this,`kk-after-hide`)}checkValidity(){return this.validade.conferir(()=>this._internals.checkValidity())}getForm(){return this._internals.form}reportValidity(){return this.validade.conferir(()=>this._internals.reportValidity())}setCustomValidity(e){this.valueInput.setCustomValidity(e),this.updateValidity()}updateValidity(){this.validade.aplicar(this.valueInput.validity.valid,(e,t)=>this.toggleState(e,t)),this._internals.setValidity(this.valueInput.validity,Jd(this.valueInput),this.valueInput)}focus(e){this.displayInput.focus(e)}blur(){this.displayInput.blur()}render(){let e=this.hasSlotController.test(`label`),t=this.hasSlotController.test(`help-text`),n=this.label?!0:!!e,r=this.helpText?!0:!!t,i=this.clearable&&!this.disabled&&this.value.length>0,a=this.placeholder&&this.value&&this.value.length<=0;return x`
      <div
        part="form-control"
        class=${O({"form-control":!0,"form-control--small":this.size===`small`,"form-control--medium":this.size===`medium`,"form-control--large":this.size===`large`,"form-control--has-label":n,"form-control--has-help-text":r})}
      >
        <label
          id="label"
          part="form-control-label"
          class="form-control__label"
          aria-hidden=${n?`false`:`true`}
          @click=${this.handleLabelClick}
        >
          <slot name="label">${this.label}</slot>
        </label>

        <div part="form-control-input" class="form-control-input">
          <kk-popup
            class=${O({select:!0,"select--standard":!0,"select--filled":this.filled,"select--pill":this.pill,"select--open":this.open,"select--disabled":this.disabled,"select--multiple":this.multiple,"select--focused":this.hasFocus,"select--placeholder-visible":a,"select--top":this.placement===`top`,"select--bottom":this.placement===`bottom`,"select--small":this.size===`small`,"select--medium":this.size===`medium`,"select--large":this.size===`large`})}
            placement=${this.placement}
            flip
            shift
            sync="width"
            auto-size="vertical"
            auto-size-padding="10"
          >
            <div
              part="combobox"
              class="select__combobox"
              slot="anchor"
              @keydown=${this.handleComboboxKeyDown}
              @mousedown=${this.handleComboboxMouseDown}
            >
              <slot part="prefix" name="prefix" class="select__prefix"></slot>

              <input
                part="display-input"
                class="select__display-input"
                type="text"
                placeholder=${this.placeholder}
                .disabled=${this.disabled}
                .value=${this.displayLabel}
                autocomplete="off"
                spellcheck="false"
                autocapitalize="off"
                readonly
                aria-controls="listbox"
                aria-expanded=${this.open?`true`:`false`}
                aria-haspopup="listbox"
                aria-labelledby="label"
                aria-disabled=${this.disabled?`true`:`false`}
                aria-describedby="help-text"
                role="combobox"
                tabindex="0"
                @focus=${this.handleFocus}
                @blur=${this.handleBlur}
              />

              ${this.multiple?x`<div part="tags" class="select__tags">${this.tags}</div>`:``}

              <input
                class="select__value-input"
                type="text"
                ?disabled=${this.disabled}
                ?required=${this.required}
                .value=${Array.isArray(this.value)?this.value.join(`, `):this.value}
                tabindex="-1"
                aria-hidden="true"
                @focus=${()=>this.focus()}
              />

              ${i?x`
                    <button
                      part="clear-button"
                      class="select__clear"
                      type="button"
                      aria-label=${this.localize.term(`clearEntry`)}
                      @mousedown=${this.handleClearMouseDown}
                      @click=${this.handleClearClick}
                      tabindex="-1"
                    >
                      <slot name="clear-icon">
                        <kk-icon name="circle-x" library="system"></kk-icon>
                      </slot>
                    </button>
                  `:``}

              <slot name="suffix" part="suffix" class="select__suffix"></slot>

              <slot name="expand-icon" part="expand-icon" class="select__expand-icon">
                <kk-icon library="system" name="chevron-down"></kk-icon>
              </slot>
            </div>

            <div
              id="listbox"
              role="listbox"
              aria-expanded=${this.open?`true`:`false`}
              aria-multiselectable=${this.multiple?`true`:`false`}
              aria-labelledby="label"
              part="listbox"
              class="select__listbox"
              tabindex="-1"
              @mouseup=${this.handleOptionClick}
              @slotchange=${this.handleDefaultSlotChange}
            >
              <slot></slot>
            </div>
          </kk-popup>
        </div>

        <div
          part="form-control-help-text"
          id="help-text"
          class="form-control__help-text"
          aria-hidden=${r?`false`:`true`}
        >
          <slot name="help-text">${this.helpText}</slot>
        </div>
      </div>
    `}};J=p(t2),n2=new WeakMap,r2=new WeakMap,i2=new WeakMap,a2=new WeakMap,o2=new WeakMap,s2=new WeakMap,c2=new WeakMap,l2=new WeakMap,u2=new WeakMap,d2=new WeakMap,f2=new WeakMap,p2=new WeakMap,m2=new WeakMap,h2=new WeakMap,g2=new WeakMap,_2=new WeakMap,v2=new WeakMap,y2=new WeakMap,b2=new WeakMap,x2=new WeakMap,S2=new WeakMap,C2=new WeakMap,w2=new WeakMap,T2=new WeakMap,E2=new WeakMap,D2=new WeakMap,O2=new WeakMap,_(J,4,`popup`,e2,Y,n2),_(J,4,`combobox`,$y,Y,r2),_(J,4,`displayInput`,Qy,Y,i2),_(J,4,`valueInput`,Zy,Y,a2),_(J,4,`listbox`,Xy,Y,o2),_(J,4,`hasFocus`,Yy,Y,s2),_(J,4,`displayLabel`,Jy,Y,c2),_(J,4,`currentOption`,qy,Y,l2),_(J,4,`selectedOptions`,Ky,Y,u2),_(J,4,`valueHasChanged`,Gy,Y,d2),_(J,4,`name`,Wy,Y,f2),_(J,3,`value`,Uy,Y),_(J,4,`defaultValue`,Hy,Y,p2),_(J,4,`size`,Vy,Y,m2),_(J,4,`placeholder`,By,Y,h2),_(J,4,`multiple`,zy,Y,g2),_(J,4,`maxOptionsVisible`,Ry,Y,_2),_(J,4,`disabled`,Ly,Y,v2),_(J,4,`clearable`,Iy,Y,y2),_(J,4,`open`,Fy,Y,b2),_(J,4,`filled`,Py,Y,x2),_(J,4,`pill`,Ny,Y,S2),_(J,4,`label`,My,Y,C2),_(J,4,`placement`,jy,Y,w2),_(J,4,`helpText`,Ay,Y,T2),_(J,4,`form`,ky,Y,E2),_(J,4,`required`,Oy,Y,D2),_(J,4,`getTag`,Dy,Y,O2),_(J,1,`handleDisabledChange`,Ey,Y),_(J,1,`handleValueChange`,Ty,Y),_(J,1,`handleOpenChange`,wy,Y),h(J,Y),v(Y,`styles`,[Mc,Hp,yy]),v(Y,`dependencies`,{"kk-icon":ql,"kk-popup":B,"kk-tag":vy}),v(Y,`formAssociated`,!0),Y.define(`kk-select`),qd.define(`kk-spinner`);var k2=b`
  :host {
    --kk-stat-icon-size: 3rem;

    display: block;
  }

  /*
   * O cartão é inline-block por natureza; num painel de indicadores ele precisa
   * preencher a célula da grade, senão cada um fica com a largura do próprio texto e
   * a faixa sai desalinhada.
   */
  .stat {
    inline-size: 100%;
  }

  .stat__layout {
    display: flex;
    align-items: center;
    gap: var(--kk-spacing-medium);
  }

  .stat__icon {
    display: flex;
    align-items: center;
    justify-content: center;
    flex: 0 0 auto;
    inline-size: var(--kk-stat-icon-size);
    block-size: var(--kk-stat-icon-size);
    border-radius: var(--kk-border-radius-large);
    font-size: calc(var(--kk-stat-icon-size) / 2);
    background-color: var(--kk-color-primary-100);
    color: var(--kk-primary-fg);
  }

  :host([variant='success']) .stat__icon {
    background-color: var(--kk-color-success-100);
    color: var(--kk-success-fg);
  }

  :host([variant='neutral']) .stat__icon {
    background-color: var(--kk-color-neutral-100);
    color: var(--kk-color-neutral-600);
  }

  :host([variant='warning']) .stat__icon {
    background-color: var(--kk-color-warning-100);
    color: var(--kk-warning-fg);
  }

  :host([variant='danger']) .stat__icon {
    background-color: var(--kk-color-danger-100);
    color: var(--kk-danger-fg);
  }

  .stat__info {
    display: flex;
    flex-direction: column;
    gap: var(--kk-spacing-3x-small);
    min-inline-size: 0;
  }

  .stat__label {
    font-size: var(--kk-font-size-small);
    font-weight: var(--kk-font-weight-semibold);
    color: var(--kk-color-neutral-700);
  }

  .stat__description {
    font-size: var(--kk-font-size-x-small);
    color: var(--kk-color-text-muted);
  }

  .stat__value {
    font-size: var(--kk-font-size-large);
    font-weight: var(--kk-font-weight-bold);
    line-height: var(--kk-line-height-dense);
    color: var(--kk-color-neutral-900);
  }

  .stat__trend {
    display: inline-flex;
    align-items: center;
    gap: var(--kk-spacing-3x-small);
    font-size: var(--kk-font-size-x-small);
    font-weight: var(--kk-font-weight-semibold);
  }

  .stat__trend--up {
    color: var(--kk-success-fg);
  }

  .stat__trend--down {
    color: var(--kk-danger-fg);
  }

  .stat__trend-label {
    font-weight: var(--kk-font-weight-normal);
    color: var(--kk-color-text-muted);
  }
`,A2,j2,M2,N2,P2,F2,I2,L2,R2,z2,B2,V2,H2,U2,W2,G2,K2,q2,J2=class extends (R2=j,L2=[k()],I2=[k()],F2=[k()],P2=[k()],N2=[k()],M2=[k({reflect:!0})],j2=[k({type:Number})],A2=[k({attribute:`trend-label`})],R2){constructor(){super(...arguments),v(this,`localize`,new Cc(this)),v(this,`hasSlotController`,new fl(this,`description`,`footer`,`icon`,`label`,`value`)),y(this,B2,g(z2,8,this,``)),g(z2,11,this),y(this,V2,g(z2,12,this,``)),g(z2,15,this),y(this,H2,g(z2,16,this,``)),g(z2,19,this),y(this,U2,g(z2,20,this,``)),g(z2,23,this),y(this,W2,g(z2,24,this,`default`)),g(z2,27,this),y(this,G2,g(z2,28,this,`primary`)),g(z2,31,this),y(this,K2,g(z2,32,this)),g(z2,35,this),y(this,q2,g(z2,36,this,``)),g(z2,39,this)}renderTendencia(){if(this.trend===void 0||this.trend===0)return S;let e=this.trend>0;return x`
      <span
        part="trend"
        class=${O({stat__trend:!0,"stat__trend--up":e,"stat__trend--down":!e})}
      >
        <kk-icon name=${e?`trending-up`:`trending-down`}></kk-icon>
        ${this.localizarPercentual(this.trend)}
        ${this.trendLabel?x`<span class="stat__trend-label">${this.trendLabel}</span>`:S}
      </span>
    `}localizarPercentual(e){let t=this.localize.escrita(),n=Math.round(Math.abs(e)*10)/10,r=n===0?``:e<0?`-`:`+`;return t.comPorcento(`${r}${t.numeroCom(n,{maximoDeCasas:1})}`)}render(){let e=this.icon!==``||this.hasSlotController.test(`icon`);return x`
      <kk-card part="base" class="stat" variant=${this.variant} exportparts="base:card, body:card-body">
        <div class="stat__layout">
          ${e?x`
                <div part="icon" class="stat__icon">
                  <slot name="icon">
                    ${this.icon?x`<kk-icon name=${this.icon} library=${this.library}></kk-icon>`:S}
                  </slot>
                </div>
              `:S}

          <div class="stat__info">
            <span part="label" class="stat__label"><slot name="label">${this.label}</slot></span>
            ${this.description||this.hasSlotController.test(`description`)?x`
                  <span part="description" class="stat__description">
                    <slot name="description">${this.description}</slot>
                  </span>
                `:S}
            <span part="value" class="stat__value"><slot name="value">${this.value}</slot></span>
            ${this.renderTendencia()}
          </div>
        </div>

        <slot name="footer"></slot>
      </kk-card>
    `}};z2=p(R2),B2=new WeakMap,V2=new WeakMap,H2=new WeakMap,U2=new WeakMap,W2=new WeakMap,G2=new WeakMap,K2=new WeakMap,q2=new WeakMap,_(z2,4,`label`,L2,J2,B2),_(z2,4,`value`,I2,J2,V2),_(z2,4,`description`,F2,J2,H2),_(z2,4,`icon`,P2,J2,U2),_(z2,4,`library`,N2,J2,W2),_(z2,4,`variant`,M2,J2,G2),_(z2,4,`trend`,j2,J2,K2),_(z2,4,`trendLabel`,A2,J2,q2),h(z2,J2),v(J2,`styles`,[Mc,k2]),v(J2,`dependencies`,{"kk-card":dp,"kk-icon":ql}),J2.define(`kk-stat`);var Y2=b`
  :host {
    display: inline-block;
  }

  :host([size='small']) {
    align-content: center;
    padding-inline-end: var(--kk-spacing-medium);
    --kk-switch-height: var(--kk-toggle-size-small);
    --kk-switch-thumb-size: calc(var(--kk-toggle-size-small) + 4px);
    --kk-switch-width: calc(var(--kk-switch-height) * 2);

    font-size: var(--kk-input-font-size-small);
  }

  :host([size='medium']) {
    align-content: center;
    padding-inline-end: var(--kk-spacing-medium);
    --kk-switch-height: var(--kk-toggle-size-medium);
    --kk-switch-thumb-size: calc(var(--kk-toggle-size-medium) + 4px);
    --kk-switch-width: calc(var(--kk-switch-height) * 2);

    font-size: var(--kk-input-font-size-medium);
  }

  :host([size='large']) {
    align-content: center;
    padding-inline-end: var(--kk-spacing-medium);
    --kk-switch-height: var(--kk-toggle-size-large);
    --kk-switch-thumb-size: calc(var(--kk-toggle-size-large) + 4px);
    --kk-switch-width: calc(var(--kk-switch-height) * 2);

    font-size: var(--kk-input-font-size-large);
  }

  .switch {
    position: relative;
    display: inline-flex;
    align-items: center;
    font-family: var(--kk-input-font-family);
    font-size: inherit;
    font-weight: var(--kk-input-font-weight);
    color: var(--kk-input-label-color);
    vertical-align: middle;
    cursor: pointer;
  }

  .switch__control {
    flex: 0 0 auto;
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: var(--kk-switch-width);
    height: var(--kk-switch-height);
    background-color: var(--kk-color-neutral-400);
    border: solid var(--kk-input-border-width) var(--kk-color-neutral-400);
    border-radius: var(--kk-switch-height);
    transition:
      var(--kk-transition-fast) border-color,
      var(--kk-transition-fast) background-color;
  }

  .switch__control .switch__thumb {
    width: var(--kk-switch-thumb-size);
    height: var(--kk-switch-thumb-size);
    background-color: var(--kk-color-neutral-0);
    border-radius: 50%;
    border: solid var(--kk-input-border-width) var(--kk-color-neutral-400);
    translate: calc((var(--kk-switch-width) - var(--kk-switch-height)) / -2);
    transition:
      var(--kk-transition-fast) translate ease,
      var(--kk-transition-fast) background-color,
      var(--kk-transition-fast) border-color,
      var(--kk-transition-fast) box-shadow;
  }

  .switch__input {
    position: absolute;
    opacity: 0;
    padding: 0;
    margin: 0;
    pointer-events: none;
  }

  /* Hover */
  .switch:not(.switch--checked):not(.switch--disabled) .switch__control:hover {
    background-color: var(--kk-color-neutral-400);
    border-color: var(--kk-color-neutral-400);
  }

  .switch:not(.switch--checked):not(.switch--disabled) .switch__control:hover .switch__thumb {
    background-color: var(--kk-color-neutral-0);
    border-color: var(--kk-color-neutral-400);
  }

  /* Focus */
  .switch:not(.switch--checked):not(.switch--disabled) .switch__input:focus-visible ~ .switch__control {
    background-color: var(--kk-color-neutral-400);
    border-color: var(--kk-color-neutral-400);
  }

  .switch:not(.switch--checked):not(.switch--disabled) .switch__input:focus-visible ~ .switch__control .switch__thumb {
    background-color: var(--kk-color-neutral-0);
    border-color: var(--kk-color-primary-600);
    outline: var(--kk-focus-ring);
    outline-offset: var(--kk-focus-ring-offset);
  }

  /* Checked */
  .switch--checked .switch__control {
    background-color: var(--kk-color-primary-600);
    border-color: var(--kk-color-primary-600);
  }

  .switch--checked .switch__control .switch__thumb {
    background-color: var(--kk-color-neutral-0);
    border-color: var(--kk-color-primary-600);
    translate: calc((var(--kk-switch-width) - var(--kk-switch-height)) / 2);
  }

  /* Marcado + hover */
  .switch.switch--checked:not(.switch--disabled) .switch__control:hover {
    background-color: var(--kk-color-primary-600);
    border-color: var(--kk-color-primary-600);
  }

  .switch.switch--checked:not(.switch--disabled) .switch__control:hover .switch__thumb {
    background-color: var(--kk-color-neutral-0);
    border-color: var(--kk-color-primary-600);
  }

  /* Marcado + foco */
  .switch.switch--checked:not(.switch--disabled) .switch__input:focus-visible ~ .switch__control {
    background-color: var(--kk-color-primary-600);
    border-color: var(--kk-color-primary-600);
  }

  .switch.switch--checked:not(.switch--disabled) .switch__input:focus-visible ~ .switch__control .switch__thumb {
    background-color: var(--kk-color-neutral-0);
    border-color: var(--kk-color-primary-600);
    outline: var(--kk-focus-ring);
    outline-offset: var(--kk-focus-ring-offset);
  }

  /* Disabled */
  .switch--disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .switch__label {
    display: inline-block;
    line-height: var(--kk-switch-height);
    margin-inline-start: 0.5em;
    user-select: none;
    -webkit-user-select: none;
  }

  :host([required]) .switch__label::after {
    content: var(--kk-input-required-content);
    color: var(--kk-input-required-content-color);
    margin-inline-start: var(--kk-input-required-content-offset);
  }

  @media (forced-colors: active) {
    .switch.switch--checked:not(.switch--disabled) .switch__control:hover .switch__thumb,
    .switch--checked .switch__control .switch__thumb {
      background-color: ButtonText;
    }
  }
`,X2,Z2,Q2,$2,e4,t4,n4,r4,i4,a4,o4,s4,c4,l4,u4,X,d4,f4,p4,m4,h4,g4,_4,v4,y4,b4,x4,S4=class extends (u4=j,l4=[Ic(`input[type="checkbox"]`)],c4=[A()],s4=[k()],o4=[k()],a4=[k()],i4=[k({reflect:!0})],r4=[k({type:Boolean,reflect:!0})],n4=[k({type:Boolean,reflect:!0})],t4=[Rc(`checked`)],e4=[k({reflect:!0,converter:Pu})],$2=[k({type:Boolean,reflect:!0})],Q2=[k({attribute:`help-text`})],Z2=[Vc([`checked`,`value`],{waitUntilFirstUpdate:!0})],X2=[Vc(`disabled`,{waitUntilFirstUpdate:!0})],u4){constructor(){super(...arguments),g(X,5,this),v(this,`validade`,new Xd(this,{interacaoEm:[`kk-input`]})),v(this,`hasSlotController`,new fl(this,`help-text`)),y(this,d4,g(X,8,this)),g(X,11,this),y(this,f4,g(X,12,this,!1)),g(X,15,this),y(this,p4,g(X,16,this,``)),g(X,19,this),y(this,m4,g(X,20,this,``)),g(X,23,this),y(this,h4,g(X,24,this)),g(X,27,this),y(this,g4,g(X,28,this,`medium`)),g(X,31,this),y(this,_4,g(X,32,this,!1)),g(X,35,this),y(this,v4,g(X,36,this,!1)),g(X,39,this),v(this,`defaultChecked`,g(X,52,this,!1)),g(X,55,this),y(this,y4,g(X,40,this,``)),g(X,43,this),y(this,b4,g(X,44,this,!1)),g(X,47,this),y(this,x4,g(X,48,this,``)),g(X,51,this)}get validity(){return this.input.validity}get validationMessage(){return this.input.validationMessage}formResetCallback(){this.validade.esquecerInteracao(),this.checked=this.defaultChecked,this._internals.setFormValue(this.checked?this.value||`on`:null),this.updateValidity()}firstUpdated(){this._internals.setFormValue(this.checked?this.value||`on`:null),this.updateValidity()}handleBlur(){this.hasFocus=!1,this.emit(`kk-blur`)}handleInput(){this.emit(`kk-input`)}handleClick(){this.checked=!this.checked,this.emit(`kk-change`)}handleFocus(){this.hasFocus=!0,this.emit(`kk-focus`)}handleKeyDown(e){e.key===`ArrowLeft`&&(e.preventDefault(),this.checked=!1,this.emit(`kk-change`),this.emit(`kk-input`)),e.key===`ArrowRight`&&(e.preventDefault(),this.checked=!0,this.emit(`kk-change`),this.emit(`kk-input`))}handleStateChange(){this._internals.setFormValue(this.checked?this.value||`on`:null),this.input.checked=this.checked,this.updateValidity()}handleDisabledChange(){this.input.disabled=this.disabled,this.updateValidity()}click(){this.input.click()}focus(e){this.input.focus(e)}blur(){this.input.blur()}checkValidity(){return this.validade.conferir(()=>this._internals.checkValidity())}getForm(){return this._internals.form}reportValidity(){return this.validade.conferir(()=>this._internals.reportValidity())}setCustomValidity(e){this.input.setCustomValidity(e),this.updateValidity()}updateValidity(){this.validade.aplicar(this.input.validity.valid,(e,t)=>this.toggleState(e,t)),this._internals.setValidity(this.input.validity,Jd(this.input),this.input)}render(){let e=this.hasSlotController.test(`help-text`),t=this.helpText?!0:!!e;return x`
      <div
        class=${O({"form-control":!0,"form-control--small":this.size===`small`,"form-control--medium":this.size===`medium`,"form-control--large":this.size===`large`,"form-control--has-help-text":t})}
      >
        <label
          part="base"
          class=${O({switch:!0,"switch--checked":this.checked,"switch--disabled":this.disabled,"switch--focused":this.hasFocus,"switch--small":this.size===`small`,"switch--medium":this.size===`medium`,"switch--large":this.size===`large`})}
        >
          <input
            class="switch__input"
            type="checkbox"
            title=${this.title}
            name=${this.name}
            value=${E(this.value)}
            .checked=${Vp(this.checked)}
            .disabled=${this.disabled}
            .required=${this.required}
            role="switch"
            aria-checked=${this.checked?`true`:`false`}
            aria-describedby="help-text"
            @click=${this.handleClick}
            @input=${this.handleInput}
            @blur=${this.handleBlur}
            @focus=${this.handleFocus}
            @keydown=${this.handleKeyDown}
          />

          <span part="control" class="switch__control">
            <span part="thumb" class="switch__thumb"></span>
          </span>

          <div part="label" class="switch__label">
            <slot></slot>
          </div>
        </label>

        <div
          aria-hidden=${t?`false`:`true`}
          class="form-control__help-text"
          id="help-text"
          part="form-control-help-text"
        >
          <slot name="help-text">${this.helpText}</slot>
        </div>
      </div>
    `}};X=p(u4),d4=new WeakMap,f4=new WeakMap,p4=new WeakMap,m4=new WeakMap,h4=new WeakMap,g4=new WeakMap,_4=new WeakMap,v4=new WeakMap,y4=new WeakMap,b4=new WeakMap,x4=new WeakMap,_(X,4,`input`,l4,S4,d4),_(X,4,`hasFocus`,c4,S4,f4),_(X,4,`title`,s4,S4,p4),_(X,4,`name`,o4,S4,m4),_(X,4,`value`,a4,S4,h4),_(X,4,`size`,i4,S4,g4),_(X,4,`disabled`,r4,S4,_4),_(X,4,`checked`,n4,S4,v4),_(X,4,`form`,e4,S4,y4),_(X,4,`required`,$2,S4,b4),_(X,4,`helpText`,Q2,S4,x4),_(X,1,`handleStateChange`,Z2,S4),_(X,1,`handleDisabledChange`,X2,S4),_(X,5,`defaultChecked`,t4,S4),h(X,S4),v(S4,`styles`,[Mc,Hp,Y2]),v(S4,`formAssociated`,!0),S4.define(`kk-switch`);var C4=b`
  :host {
    display: block;
  }

  .textarea {
    display: grid;
    align-items: center;
    position: relative;
    width: 100%;
    font-family: var(--kk-input-font-family);
    font-weight: var(--kk-input-font-weight);
    line-height: var(--kk-line-height-normal);
    letter-spacing: var(--kk-input-letter-spacing);
    vertical-align: middle;
    transition:
      var(--kk-transition-fast) color,
      var(--kk-transition-fast) border,
      var(--kk-transition-fast) box-shadow,
      var(--kk-transition-fast) background-color;
    cursor: text;
  }

  /* Textarea padrão */
  .textarea--standard {
    background-color: var(--kk-input-background-color);
    border: solid var(--kk-input-border-width) var(--kk-input-border-color);
  }

  .textarea--standard:hover:not(.textarea--disabled) {
    background-color: var(--kk-input-background-color-hover);
    border-color: var(--kk-input-border-color-hover);
  }
  .textarea--standard:hover:not(.textarea--disabled) .textarea__control {
    color: var(--kk-input-color-hover);
  }

  .textarea--standard.textarea--focused:not(.textarea--disabled) {
    background-color: var(--kk-input-background-color-focus);
    border-color: var(--kk-input-border-color-focus);
    color: var(--kk-input-color-focus);
    box-shadow: 0 0 0 var(--kk-focus-ring-width) var(--kk-input-focus-ring-color);
  }

  .textarea--standard.textarea--focused:not(.textarea--disabled) .textarea__control {
    color: var(--kk-input-color-focus);
  }

  .textarea--standard.textarea--disabled {
    background-color: var(--kk-input-background-color-disabled);
    border-color: var(--kk-input-border-color-disabled);
    opacity: 0.5;
    cursor: not-allowed;
  }

  .textarea--standard.textarea--disabled .textarea__control {
    color: var(--kk-input-color-disabled);
  }

  .textarea--standard.textarea--disabled .textarea__control::placeholder {
    color: var(--kk-input-placeholder-color-disabled);
  }

  /* Textarea preenchida */
  .textarea--filled {
    border: none;
    background-color: var(--kk-input-filled-background-color);
    color: var(--kk-input-color);
  }

  .textarea--filled:hover:not(.textarea--disabled) {
    background-color: var(--kk-input-filled-background-color-hover);
  }

  .textarea--filled.textarea--focused:not(.textarea--disabled) {
    background-color: var(--kk-input-filled-background-color-focus);
    outline: var(--kk-focus-ring);
    outline-offset: var(--kk-focus-ring-offset);
  }

  .textarea--filled.textarea--disabled {
    background-color: var(--kk-input-filled-background-color-disabled);
    opacity: 0.5;
    cursor: not-allowed;
  }

  .textarea__control {
    font-family: inherit;
    font-size: inherit;
    font-weight: inherit;
    line-height: 1.4;
    color: var(--kk-input-color);
    border: none;
    background: none;
    box-shadow: none;
    cursor: inherit;
    -webkit-appearance: none;
  }

  .textarea__control::-webkit-search-decoration,
  .textarea__control::-webkit-search-cancel-button,
  .textarea__control::-webkit-search-results-button,
  .textarea__control::-webkit-search-results-decoration {
    -webkit-appearance: none;
  }

  .textarea__control::placeholder {
    color: var(--kk-input-placeholder-color);
    user-select: none;
    -webkit-user-select: none;
  }

  .textarea__control:focus {
    outline: none;
  }

  /*
   * Modificadores de tamanho
   */

  .textarea--small {
    border-radius: var(--kk-input-border-radius-small);
    font-size: var(--kk-input-font-size-small);
  }

  .textarea--small .textarea__control {
    padding: 0.5em var(--kk-input-spacing-small);
  }

  .textarea--medium {
    border-radius: var(--kk-input-border-radius-medium);
    font-size: var(--kk-input-font-size-medium);
  }

  .textarea--medium .textarea__control {
    padding: 0.5em var(--kk-input-spacing-medium);
  }

  .textarea--large {
    border-radius: var(--kk-input-border-radius-large);
    font-size: var(--kk-input-font-size-large);
  }

  .textarea--large .textarea__control {
    padding: 0.5em var(--kk-input-spacing-large);
  }

  /*
   * Tipos de redimensionamento
   */

  .textarea--resize-none .textarea__control {
    resize: none;
  }

  .textarea--resize-vertical .textarea__control {
    resize: vertical;
  }

  /*
   * Quem cresce com o texto é o CSS (field-sizing: content), e não um ResizeObserver
   * medindo o scrollHeight a cada tecla. Com ele o navegador ignora o atributo rows,
   * então o mínimo volta pelo lh: --rows linhas mais o padding vertical, que é 0.5em de
   * cada lado em todos os tamanhos.
   */
  .textarea--resize-auto .textarea__control {
    field-sizing: content;
    min-height: calc(var(--rows) * 1lh + 1em);
    resize: none;
  }

  /*
   * O alto contraste do sistema (forced-colors) apaga toda box-shadow, e o anel
   * de foco deste campo é uma: quem navega por teclado perdia de vista em que
   * campo está. Ali o foco vira contorno na cor de destaque do sistema.
   */
  @media (forced-colors: active) {
    .textarea--focused {
      outline: var(--kk-focus-ring-width) solid Highlight;
      outline-offset: var(--kk-focus-ring-offset);
    }
  }
`,w4,T4,E4,D4,O4,k4,A4,j4,M4,N4,P4,F4,I4,L4,R4,z4,B4,V4,H4,U4,W4,G4,K4,q4,J4,Y4,X4,Z4,Q4,Z,$4,e3,t3,n3,r3,i3,a3,o3,s3,c3,l3,u3,d3,f3,p3,m3,h3,g3,_3,v3,y3,b3,x3,S3,C3,Q=class extends (Q4=j,Z4=[Ic(`.textarea__control`)],X4=[A()],Y4=[k()],J4=[k()],q4=[k()],K4=[k({reflect:!0})],G4=[k({type:Boolean,reflect:!0})],W4=[k()],U4=[k({attribute:`help-text`})],H4=[k()],V4=[k({type:Number})],B4=[k()],z4=[k({type:Boolean,reflect:!0})],R4=[k({type:Boolean,reflect:!0})],L4=[k({reflect:!0,converter:Pu})],I4=[k({type:Boolean,reflect:!0})],F4=[k({type:Number})],P4=[k({type:Number})],N4=[k()],M4=[k({converter:{fromAttribute:e=>e!==`off`,toAttribute:e=>e?`on`:`off`}})],j4=[k()],A4=[k({type:Boolean})],k4=[k()],O4=[k({type:Boolean,converter:{fromAttribute:e=>!(!e||e===`false`),toAttribute:e=>e?`true`:`false`}})],D4=[k()],E4=[Rc()],T4=[Vc(`disabled`,{waitUntilFirstUpdate:!0})],w4=[Vc(`value`,{waitUntilFirstUpdate:!0})],Q4){constructor(){super(...arguments),g(Z,5,this),v(this,`validade`,new Xd(this,{interacaoEm:[`kk-blur`,`kk-input`]})),v(this,`hasSlotController`,new fl(this,`help-text`,`label`)),y(this,$4,g(Z,8,this)),g(Z,11,this),y(this,e3,g(Z,12,this,!1)),g(Z,15,this),y(this,t3,g(Z,16,this,``)),g(Z,19,this),y(this,n3,g(Z,20,this,``)),g(Z,23,this),y(this,r3,g(Z,24,this,``)),g(Z,27,this),y(this,i3,g(Z,28,this,`medium`)),g(Z,31,this),y(this,a3,g(Z,32,this,!1)),g(Z,35,this),y(this,o3,g(Z,36,this,``)),g(Z,39,this),y(this,s3,g(Z,40,this,``)),g(Z,43,this),y(this,c3,g(Z,44,this,``)),g(Z,47,this),y(this,l3,g(Z,48,this,4)),g(Z,51,this),y(this,u3,g(Z,52,this,`vertical`)),g(Z,55,this),y(this,d3,g(Z,56,this,!1)),g(Z,59,this),y(this,f3,g(Z,60,this,!1)),g(Z,63,this),y(this,p3,g(Z,64,this,``)),g(Z,67,this),y(this,m3,g(Z,68,this,!1)),g(Z,71,this),y(this,h3,g(Z,72,this)),g(Z,75,this),y(this,g3,g(Z,76,this)),g(Z,79,this),y(this,_3,g(Z,80,this)),g(Z,83,this),y(this,v3,g(Z,84,this,!0)),g(Z,87,this),y(this,y3,g(Z,88,this)),g(Z,91,this),y(this,b3,g(Z,92,this)),g(Z,95,this),y(this,x3,g(Z,96,this)),g(Z,99,this),y(this,S3,g(Z,100,this,!0)),g(Z,103,this),y(this,C3,g(Z,104,this)),g(Z,107,this),v(this,`defaultValue`,g(Z,108,this,``)),g(Z,111,this)}get validity(){return this.input.validity}get validationMessage(){return this.input.validationMessage}formResetCallback(){this.validade.esquecerInteracao(),this.value=this.defaultValue,this._internals.setFormValue(this.value),this.updateValidity()}firstUpdated(){this._internals.setFormValue(this.value),this.updateValidity()}handleBlur(){this.hasFocus=!1,this.emit(`kk-blur`)}handleChange(){this.value=this.input.value,this.emit(`kk-change`)}handleFocus(){this.hasFocus=!0,this.emit(`kk-focus`)}handleInput(){this.value=this.input.value,this.emit(`kk-input`)}handleDisabledChange(){this.input.disabled=this.disabled,this.updateValidity()}handleValueChange(){this._internals.setFormValue(this.value)}updated(e){super.updated(e),e.has(`value`)&&this.updateValidity()}focus(e){this.input.focus(e)}blur(){this.input.blur()}select(){this.input.select()}scrollPosition(e){if(e)typeof e.top==`number`&&(this.input.scrollTop=e.top),typeof e.left==`number`&&(this.input.scrollLeft=e.left);else return{top:this.input.scrollTop,left:this.input.scrollTop}}setSelectionRange(e,t,n=`none`){this.input.setSelectionRange(e,t,n)}setRangeText(e,t,n,r=`preserve`){let i=t??this.input.selectionStart,a=n??this.input.selectionEnd;this.input.setRangeText(e,i,a,r),this.value!==this.input.value&&(this.value=this.input.value)}checkValidity(){return this.validade.conferir(()=>this._internals.checkValidity())}getForm(){return this._internals.form}reportValidity(){return this.validade.conferir(()=>this._internals.reportValidity())}setCustomValidity(e){this.input.setCustomValidity(e),this.updateValidity()}updateValidity(){this.toggleState(`--empty`,!this.value),this.validade.aplicar(this.input.validity.valid,(e,t)=>this.toggleState(e,t)),this._internals.setValidity(this.input.validity,Jd(this.input),this.input)}render(){let e=this.hasSlotController.test(`label`),t=this.hasSlotController.test(`help-text`),n=this.label?!0:!!e,r=this.helpText?!0:!!t;return x`
      <div
        part="form-control"
        class=${O({"form-control":!0,"form-control--small":this.size===`small`,"form-control--medium":this.size===`medium`,"form-control--large":this.size===`large`,"form-control--has-label":n,"form-control--has-help-text":r})}
      >
        <label
          part="form-control-label"
          class="form-control__label"
          for="input"
          aria-hidden=${n?`false`:`true`}
        >
          <slot name="label">${this.label}</slot>
        </label>

        <div part="form-control-input" class="form-control-input">
          <div
            part="base"
            class=${O({textarea:!0,"textarea--small":this.size===`small`,"textarea--medium":this.size===`medium`,"textarea--large":this.size===`large`,"textarea--standard":!this.filled,"textarea--filled":this.filled,"textarea--disabled":this.disabled,"textarea--focused":this.hasFocus,"textarea--empty":!this.value,"textarea--resize-none":this.resize===`none`,"textarea--resize-vertical":this.resize===`vertical`,"textarea--resize-auto":this.resize===`auto`})}
          >
            <textarea
              part="textarea"
              id="input"
              class="textarea__control"
              title=${this.title}
              name=${E(this.name)}
              .value=${Vp(this.value)}
              ?disabled=${this.disabled}
              ?readonly=${this.readonly}
              ?required=${this.required}
              placeholder=${E(this.placeholder)}
              rows=${E(this.rows)}
              style=${Yv({"--rows":String(this.rows)})}
              minlength=${E(this.minlength)}
              maxlength=${E(this.maxlength)}
              autocapitalize=${E(this.autocapitalize)}
              autocorrect=${this.autocorrect?`on`:`off`}
              ?autofocus=${this.autofocus}
              spellcheck=${E(this.spellcheck)}
              enterkeyhint=${E(this.enterkeyhint)}
              inputmode=${E(this.inputmode)}
              aria-describedby="help-text"
              @change=${this.handleChange}
              @input=${this.handleInput}
              @focus=${this.handleFocus}
              @blur=${this.handleBlur}
            ></textarea>
          </div>
        </div>

        <div
          part="form-control-help-text"
          id="help-text"
          class="form-control__help-text"
          aria-hidden=${r?`false`:`true`}
        >
          <slot name="help-text">${this.helpText}</slot>
        </div>
      </div>
    `}};Z=p(Q4),$4=new WeakMap,e3=new WeakMap,t3=new WeakMap,n3=new WeakMap,r3=new WeakMap,i3=new WeakMap,a3=new WeakMap,o3=new WeakMap,s3=new WeakMap,c3=new WeakMap,l3=new WeakMap,u3=new WeakMap,d3=new WeakMap,f3=new WeakMap,p3=new WeakMap,m3=new WeakMap,h3=new WeakMap,g3=new WeakMap,_3=new WeakMap,v3=new WeakMap,y3=new WeakMap,b3=new WeakMap,x3=new WeakMap,S3=new WeakMap,C3=new WeakMap,_(Z,4,`input`,Z4,Q,$4),_(Z,4,`hasFocus`,X4,Q,e3),_(Z,4,`title`,Y4,Q,t3),_(Z,4,`name`,J4,Q,n3),_(Z,4,`value`,q4,Q,r3),_(Z,4,`size`,K4,Q,i3),_(Z,4,`filled`,G4,Q,a3),_(Z,4,`label`,W4,Q,o3),_(Z,4,`helpText`,U4,Q,s3),_(Z,4,`placeholder`,H4,Q,c3),_(Z,4,`rows`,V4,Q,l3),_(Z,4,`resize`,B4,Q,u3),_(Z,4,`disabled`,z4,Q,d3),_(Z,4,`readonly`,R4,Q,f3),_(Z,4,`form`,L4,Q,p3),_(Z,4,`required`,I4,Q,m3),_(Z,4,`minlength`,F4,Q,h3),_(Z,4,`maxlength`,P4,Q,g3),_(Z,4,`autocapitalize`,N4,Q,_3),_(Z,4,`autocorrect`,M4,Q,v3),_(Z,4,`autocomplete`,j4,Q,y3),_(Z,4,`autofocus`,A4,Q,b3),_(Z,4,`enterkeyhint`,k4,Q,x3),_(Z,4,`spellcheck`,O4,Q,S3),_(Z,4,`inputmode`,D4,Q,C3),_(Z,1,`handleDisabledChange`,T4,Q),_(Z,1,`handleValueChange`,w4,Q),_(Z,5,`defaultValue`,E4,Q),h(Z,Q),v(Q,`styles`,[Mc,Hp,C4]),v(Q,`formAssociated`,!0),Q.define(`kk-textarea`);var w3=new URL(`NotoSans-Bold-8sYD9-az.ttf`,import.meta.url).href,T3=new URL(`NotoSans-Regular-BBzrYbzD.ttf`,import.meta.url).href,E3=[[1569,1],[1570,2],[1571,2],[1572,2],[1573,2],[1574,4],[1575,2],[1576,4],[1577,2],[1578,4],[1579,4],[1580,4],[1581,4],[1582,4],[1583,2],[1584,2],[1585,2],[1586,2],[1587,4],[1588,4],[1589,4],[1590,4],[1591,4],[1592,4],[1593,4],[1594,4],[1601,4],[1602,4],[1603,4],[1604,4],[1605,4],[1606,4],[1607,4],[1608,2],[1609,2],[1610,4]],D3=(()=>{let e=new Map,t=65152;for(let[n,r]of E3)e.set(n,Array.from({length:r},(e,n)=>t+n)),t+=r;return e})(),O3=new Map([[1570,65269],[1571,65271],[1573,65273],[1575,65275]]),k3=1604,A3=1600,j3=8205;function M3(e){return e>=1552&&e<=1562||e>=1611&&e<=1631||e===1648||e>=1750&&e<=1756||e>=1759&&e<=1764||e===1767||e===1768||e>=1770&&e<=1773}function N3(e){return e===A3||e===j3||(D3.get(e)?.length??0)>=2}function P3(e){return e===A3||e===j3||(D3.get(e)?.length??0)===4}function F3(e){return/[؀-ۿݐ-ݿࢠ-ࣿ]/u.test(e)}function I3(e){let t=[...e].map(e=>e.codePointAt(0)??0),n=(e,n)=>{let r=e+n;for(;r>=0&&r<t.length&&M3(t[r]??0);)r+=n;return r},r=e=>e>=0&&e<t.length?t[e]:void 0,i=[];for(let e=0;e<t.length;e+=1){let a=t[e]??0,o=D3.get(a);if(o===void 0){i.push({codigo:a,texto:String.fromCodePoint(a)});continue}let s=r(n(e,-1)),c=n(e,1),l=r(c),u=s!==void 0&&P3(s)&&N3(a);if(a===k3&&l!==void 0&&O3.has(l)){let n=O3.get(l)??0;i.push({codigo:u?n+1:n,texto:String.fromCodePoint(a,l)});for(let n=e+1;n<c;n+=1)i.push({codigo:t[n]??0,texto:String.fromCodePoint(t[n]??0)});e=c;continue}let d=l!==void 0&&P3(a)&&N3(l),f=u&&d?3:u?1:d?2:0;i.push({codigo:o[f]??o[0]??a,texto:String.fromCodePoint(a)})}return i}function L3(e){return e>=48&&e<=57?`EN`:e>=1632&&e<=1641||e===1643||e===1644?`AN`:e>=1776&&e<=1785?`EN`:e===43||e===45||e===8722?`ES`:e===35||e===36||e===37||e===176||e>=162&&e<=165||e===8240||e>=8352&&e<=8399||e===1642?`ET`:e===44||e===46||e===47||e===58||e===160||e===1548?`CS`:e===32||e===9||e===10||e===8232?`WS`:e===8206?`L`:e===8207?`R`:e===1564?`AL`:e>=768&&e<=879||e>=1552&&e<=1562||e>=1611&&e<=1631||e===1648||e>=1750&&e<=1773&&e!==1757&&e!==1758?`NSM`:e>=1424&&e<=1535?`R`:e>=1536&&e<=1791||e>=1872&&e<=1919||e>=2208&&e<=2303||e>=64336&&e<=65023||e>=65136&&e<=65278?`AL`:e<128?e>=65&&e<=90||e>=97&&e<=122?`L`:`ON`:e>=161&&e<=191||e===215||e===247||e>=8192&&e<=11263||e>=12288&&e<=12351||e>=65040&&e<=65135||e>=65281&&e<=65295||e>=65306&&e<=65312?`ON`:`L`}var R3=new Map([[40,41],[60,62],[91,93],[123,125],[171,187],[8249,8250],[8261,8262],[8317,8318],[8804,8805]].flatMap(([e=0,t=0])=>[[e,t],[t,e]])),z3=e=>e===`L`||e===`R`||e===`AL`;function B3(e,t){if(e.length===0)return[];let n=e.map(e=>L3(e.codigo));if(t===`ltr`&&!n.some(e=>e===`R`||e===`AL`||e===`AN`))return[...e];let r=t===`rtl`?`R`:`L`,i=n.length;for(let e=0;e<i;e+=1)n[e]===`NSM`&&(n[e]=e===0?r:n[e-1]??r);let a=r;for(let e=0;e<i;e+=1){let t=n[e];t===`EN`&&a===`AL`&&(n[e]=`AN`),t!==void 0&&z3(t)&&(a=t)}for(let e=0;e<i;e+=1)n[e]===`AL`&&(n[e]=`R`);for(let e=1;e<i-1;e+=1){let t=n[e-1],r=n[e+1];n[e]===`ES`&&t===`EN`&&r===`EN`?n[e]=`EN`:n[e]===`CS`&&t===r&&(t===`EN`||t===`AN`)&&(n[e]=t)}for(let e=0;e<i;e+=1){if(n[e]!==`ET`)continue;let t=e;for(;t<i&&n[t]===`ET`;)t+=1;let r=n[e-1]===`EN`||n[t]===`EN`;for(let i=e;i<t;i+=1)n[i]=r?`EN`:`ON`;e=t-1}for(let e=0;e<i;e+=1){let t=n[e];(t===`ES`||t===`CS`||t===`ET`)&&(n[e]=`ON`)}a=r;for(let e=0;e<i;e+=1){let t=n[e];t===`EN`&&a===`L`&&(n[e]=`L`),(t===`L`||t===`R`)&&(a=t)}let o=e=>e===`L`?`L`:e===`R`||e===`EN`||e===`AN`?`R`:void 0;for(let e=0;e<i;e+=1){if(n[e]!==`ON`&&n[e]!==`WS`)continue;let t=e;for(;t<i&&(n[t]===`ON`||n[t]===`WS`);)t+=1;let a=e===0?r:o(n[e-1]),s=t===i?r:o(n[t]),c=a!==void 0&&a===s?a:r;for(let r=e;r<t;r+=1)n[r]=c;e=t-1}let s=+(t===`rtl`),c=n.map(e=>s===0?e===`R`?1:e===`EN`||e===`AN`?2:0:e===`L`||e===`EN`||e===`AN`?2:1),l=e.map((e,t)=>t),u=Math.max(...c);for(let e=u;e>=1;--e)for(let t=0;t<i;t+=1){if((c[l[t]??0]??0)<e)continue;let n=t;for(;n<i&&(c[l[n]??0]??0)>=e;)n+=1;let r=l.slice(t,n).reverse();l.splice(t,n-t,...r),t=n-1}return l.map(t=>{let n=e[t]??{codigo:32,texto:` `},r=(c[t]??0)%2==1?R3.get(n.codigo):void 0;return r===void 0?n:{codigo:r,texto:n.texto}})}function V3(e){return e<32||e>=127&&e<160||e===173||e===1564||e>=8203&&e<=8207||e>=8234&&e<=8238||e>=8288&&e<=8303||e===65279||e>=65024&&e<=65039||e>=917760&&e<=917999}function H3(e){return e>=11904&&e<=12255||e>=12288&&e<=12543||e>=12784&&e<=12799||e>=13312&&e<=19903||e>=19968&&e<=40959||e>=63744&&e<=64255||e>=65280&&e<=65519||e>=131072&&e<=201551}var U3=new Set([...`、。，．・：；？！ー）」』】〕〉》〙〗〟’”ゝゞヽヾぁぃぅぇぉっゃゅょゎゕゖァィゥェォッャュョヮヵヶ々〻゠〜`,...`)]},.:;!?%`].map(e=>e.codePointAt(0)??0)),W3=new Set([...`（「『【〔〈《〘〖〝‘“([{`].map(e=>e.codePointAt(0)??0));function G3(e){let t=[],n=``,r=!1,i=!1,a=()=>{n!==``&&t.push({texto:n,espacoAntes:r}),n=``};for(let o of e){let e=o.codePointAt(0)??0;/\s/u.test(o)?(a(),i=t.length>0):H3(e)?(a(),t.push({texto:o,espacoAntes:i}),i=!1):(n===``&&(r=i,i=!1),n+=o)}a();let o=[];for(let e of t){let t=o.at(-1),n=e.texto.codePointAt(0)??0,r=t===void 0?0:[...t.texto].at(-1)?.codePointAt(0)??0;t!==void 0&&!e.espacoAntes&&(U3.has(n)||W3.has(r))?t.texto+=e.texto:o.push({...e})}return o}var K3=class{constructor(e){if(this.fontes=e,e.normal.length===0||e.negrito.length===0)throw Error(`pdf: a cadeia de fontes está vazia (ver carregadorDeFontes)`)}fontes;achados=new Map([[`normal`,new Map],[`negrito`,new Map]]);get direcao(){return this.fontes.direcao??`ltr`}unidades(e){return(F3(e)?I3(e):[...e].map(e=>({codigo:e.codePointAt(0)??0,texto:e}))).map(e=>e.codigo!==32&&/^\s$/u.test(e.texto)?{codigo:32,texto:` `}:e)}achar(e,t){let n=this.achados.get(t)??new Map,r=n.get(e);if(r!==void 0)return r;let i=t===`negrito`?this.fontes.negrito:this.fontes.normal,a;for(let t of i){let n=t.fonte.glifo(e);if(n!==0){a={face:t,glifo:n};break}}let o=a??{face:i[0],glifo:0};return n.set(e,o),o}milesimos(e,t){let n=0;for(let r of this.unidades(e)){if(V3(r.codigo))continue;let{face:e,glifo:i}=this.achar(r.codigo,t);n+=e.fonte.largura(i)}return n}largura(e,t,n=`normal`){return this.milesimos(e,n)*t/1e3}cortar(e,t,n,r=`normal`){if(this.largura(e,n,r)<=t)return e;let i=[...e],a=1,o=i.length;for(;o-a>1;){let e=a+o>>1,s=`${i.slice(0,e).join(``).trimEnd()}...`;this.largura(s,n,r)<=t?a=e:o=e}return`${i.slice(0,a).join(``).trimEnd()}...`}quebrar(e,t,n,r=`normal`){let i=[],a=``;for(let o of G3(e)){let e=a===``?o.texto:`${a}${o.espacoAntes?` `:``}${o.texto}`;this.largura(e,n,r)<=t?a=e:(a!==``&&i.push(a),a=this.largura(o.texto,n,r)<=t?o.texto:this.cortar(o.texto,t,n,r))}return a!==``&&i.push(a),i.length===0?[``]:i}trechos(e,t=`normal`){let n=[];for(let r of B3(this.unidades(e),this.direcao)){if(V3(r.codigo))continue;let{face:e,glifo:i}=this.achar(r.codigo,t),a=e.fonte.largura(i),o=n.at(-1);o!==void 0&&o.face===e?(o.glifos.push(i),o.textos.push(r.texto),o.largura+=a):n.push({face:e,glifos:[i],textos:[r.texto],largura:a})}return n}},q3=[0,0,0],J3=[.42,.45,.5],Y3=[.85,.87,.89],X3=.03;function $(e){return(Math.round(e*1e3)/1e3).toString()}function Z3(e,t){return`${$(e[0])} ${$(e[1])} ${$(e[2])} ${t}
`}function Q3(e){return e.toString(16).toUpperCase().padStart(4,`0`)}function $3(e){let t=``;for(let n=0;n<e.length;n+=1)t+=Q3(e.charCodeAt(n));return t}var e6=class{usos=new Map;uso(e){let t=this.usos.get(e);return t===void 0&&(t={recurso:`F${this.usos.size+1}`,glifos:[0],novos:new Map([[0,0]]),textos:[``]},this.usos.set(e,t)),t}cid(e,t,n){let r=e.novos.get(t);return r===void 0?(r=e.glifos.length,e.glifos.push(t),e.novos.set(t,r),e.textos.push(n)):e.textos[r]===``&&n!==``&&(e.textos[r]=n),r}},t6=class{constructor(e,t,n,r){this.largura=e,this.altura=t,this.tipos=n,this.registro=r}largura;altura;tipos;registro;operadores=[];get espelhada(){return this.tipos.direcao===`rtl`}paraPdf(e){return this.altura-e}paraX(e){return this.espelhada?this.largura-e:e}texto(e,t,n,r={}){if(e===``)return;let i=r.tamanho??10,a=r.fonte??`normal`,o=r.cor??q3,s=this.tipos.trechos(e,a);if(s.length===0)return;let c=s.reduce((e,t)=>e+t.largura,0)*i/1e3,l=r.alinhamento??`inicio`;this.espelhada&&l!==`centro`&&(l=l===`inicio`?`fim`:`inicio`);let u=this.paraX(t),d=l===`fim`?u-c:l===`centro`?u-c/2:u;this.operadores.push(`BT
`,Z3(o,`rg`),`${$(d)} ${$(this.paraPdf(n))} Td
`);let f=!1;for(let e of s){let t=this.registro.uso(e.face.fonte),n=e.glifos.map((n,r)=>this.registro.cid(t,n,e.textos[r]??``));this.operadores.push(`/${t.recurso} ${$(i)} Tf
`);let r=a===`negrito`&&e.face.negritoSintetico===!0;r&&!f?this.operadores.push(`2 Tr ${$(i*X3)} w
`,Z3(o,`RG`)):!r&&f&&this.operadores.push(`0 Tr
`),f=r,this.operadores.push(`<${n.map(Q3).join(``)}> Tj
`)}f&&this.operadores.push(`0 Tr
`),this.operadores.push(`ET
`)}linha(e,t,n,r,i=.5,a=Y3){this.operadores.push(Z3(a,`RG`),`${$(i)} w
`,`${$(this.paraX(e))} ${$(this.paraPdf(t))} m ${$(this.paraX(n))} ${$(this.paraPdf(r))} l S
`)}caminho(e,t={}){let[n,...r]=e;if(n===void 0)return;let i=([e,t])=>`${$(this.paraX(e))} ${$(this.paraPdf(t))}`,a=`${i(n)} m ${r.map(e=>`${i(e)} l`).join(` `)}`,o=[`q
`];if(t.preenchimento!==void 0&&o.push(Z3(t.preenchimento,`rg`),`${a} h f
`),t.semTraco!==!0&&r.length>0){let[e,n]=t.tracejado??[0,0];o.push(Z3(t.cor??q3,`RG`),`${$(t.espessura??1)} w 1 J 1 j
`,e>0?`[${$(e)} ${$(n)}] 0 d
`:``,`${a} S
`)}o.push(`Q
`),this.operadores.push(...o)}circulo(e,t,n,r){let i=n*.5523,a=this.paraX(e),o=this.paraPdf(t),s=(e,t)=>`${$(e)} ${$(t)}`;this.operadores.push(Z3(r,`rg`),`${s(a+n,o)} m ${s(a+n,o+i)} ${s(a+i,o+n)} ${s(a,o+n)} c ${s(a-i,o+n)} ${s(a-n,o+i)} ${s(a-n,o)} c ${s(a-n,o-i)} ${s(a-i,o-n)} ${s(a,o-n)} c ${s(a+i,o-n)} ${s(a+n,o-i)} ${s(a+n,o)} c f
`)}retangulo(e,t,n,r,i){let a=this.espelhada?this.largura-e-n:e;this.operadores.push(Z3(i,`rg`),`${$(a)} ${$(this.paraPdf(t+r))} ${$(n)} ${$(r)} re f
`)}imagem(e,t,n,r,i){let a=this.espelhada?this.largura-t-r:t;this.operadores.push(`q ${$(r)} 0 0 ${$(i)} ${$(a)} ${$(this.paraPdf(n+i))} cm /${e.recurso} Do Q
`)}conteudo(){return this.operadores.join(``)}};function n6(e){if(e[0]!==255||e[1]!==216)throw Error(`a imagem do PDF não é um JPEG`);let t=2;for(;t+9<e.length;){if(e[t]!==255){t+=1;continue}let n=e[t+1]??0,r=(e[t+2]??0)<<8|(e[t+3]??0);if(n>=192&&n<=207&&n!==196&&n!==200&&n!==204)return{altura:(e[t+5]??0)<<8|(e[t+6]??0),largura:(e[t+7]??0)<<8|(e[t+8]??0),componentes:e[t+9]??3};t+=2+r}throw Error(`o JPEG do PDF não diz o tamanho`)}var r6=class{constructor(e,t=595,n=842){this.largura=t,this.altura=n,this.tipos=e instanceof K3?e:new K3(e)}largura;altura;tipos;folhas=[];registro=new e6;imagens=[];imagemJpeg(e){let t={...n6(e),bytes:e,recurso:`Im${this.imagens.length}`};return this.imagens.push(t),t}novaPagina(){let e=new t6(this.largura,this.altura,this.tipos,this.registro);return this.folhas.push(e),e}get paginas(){return this.folhas}bytes(){this.folhas.length===0&&this.novaPagina();let e=[],t=0,n=n=>{e.push(n),t+=n.length},r=e=>{let t=new Uint8Array(e.length);for(let n=0;n<e.length;n+=1)t[n]=e.charCodeAt(n)&255;n(t)},i=new Map,a=(e,a,o)=>{i.set(e,t),r(`${e} 0 obj
${a}
`),o!==void 0&&(r(`stream
`),n(o),r(`
endstream
`)),r(`endobj
`)},o=e=>{let t=new Uint8Array(e.length);for(let n=0;n<e.length;n+=1)t[n]=e.charCodeAt(n);return t};r(`%PDF-1.7
%âãÏÓ
`);let s=[...this.registro.usos.entries()],c=3+s.length*5,l=this.folhas.map((e,t)=>c+t*2);a(1,`<< /Type /Catalog /Pages 2 0 R >>`),a(2,`<< /Type /Pages /Kids [${l.map(e=>`${e} 0 R`).join(` `)}] /Count ${this.folhas.length} >>`);let u=[];s.forEach(([e,t],n)=>{let r=3+n*5,i=`KOBI${String.fromCharCode(65+Math.floor(n/26),65+n%26)}+${e.nome}`,s=1e3/e.unidadesPorEm,c=e.recortar(t.glifos),l=t.glifos.map(t=>e.largura(t)).join(` `);a(r,`<< /Type /Font /Subtype /Type0 /BaseFont /${i} /Encoding /Identity-H /DescendantFonts [${r+1} 0 R] /ToUnicode ${r+4} 0 R >>`),a(r+1,`<< /Type /Font /Subtype /CIDFontType2 /BaseFont /${i} /CIDSystemInfo << /Registry (Adobe) /Ordering (Identity) /Supplement 0 >> /FontDescriptor ${r+2} 0 R /W [0 [${l}]] /CIDToGIDMap /Identity >>`),a(r+2,`<< /Type /FontDescriptor /FontName /${i} /Flags 4 /FontBBox [${e.caixa.map(e=>Math.round(e*s)).join(` `)}] /ItalicAngle ${$(e.anguloItalico)} /Ascent ${Math.round(e.ascendente*s)} /Descent ${Math.round(e.descendente*s)} /CapHeight ${Math.round(e.alturaDaMaiuscula*s)} /StemV 80 /FontFile2 ${r+3} 0 R >>`),a(r+3,`<< /Length ${c.length} /Length1 ${c.length} >>`,c);let d=o(i6(t.textos));a(r+4,`<< /Length ${d.length} >>`,d),u.push(`/${t.recurso} ${r} 0 R`)});let d=c+this.folhas.length*2,f=this.imagens.length===0?``:` /XObject << ${this.imagens.map((e,t)=>`/${e.recurso} ${d+t} 0 R`).join(` `)} >>`;this.folhas.forEach((e,t)=>{let n=c+t*2,r=n+1,i=o(e.conteudo());a(n,`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${$(this.largura)} ${$(this.altura)}] /Resources << /Font << ${u.join(` `)} >>${f} >> /Contents ${r} 0 R >>`),a(r,`<< /Length ${i.length} >>`,i)}),this.imagens.forEach((e,t)=>{let n=e.componentes===1?`/DeviceGray`:e.componentes===4?`/DeviceCMYK`:`/DeviceRGB`;a(d+t,`<< /Type /XObject /Subtype /Image /Width ${e.largura} /Height ${e.altura} /ColorSpace ${n} /BitsPerComponent 8 /Filter /DCTDecode /Length ${e.bytes.length} >>`,e.bytes)});let p=d+this.imagens.length,m=t;r(`xref
0 ${p}
`),r(`0000000000 65535 f 
`);for(let e=1;e<p;e+=1)r(`${String(i.get(e)??0).padStart(10,`0`)} 00000 n 
`);r(`trailer
<< /Size ${p} /Root 1 0 R >>
startxref
${m}
%%EOF
`);let ee=new Uint8Array(t),te=0;for(let t of e)ee.set(t,te),te+=t.length;return ee}};function i6(e){let t=e.map((e,t)=>({cid:t,texto:e})).filter(e=>e.cid>0&&e.texto!==``),n=[];for(let e=0;e<t.length;e+=100){let r=t.slice(e,e+100);n.push(`${r.length} beginbfchar
`+r.map(e=>`<${Q3(e.cid)}> <${$3(e.texto)}>`).join(`
`)+`
endbfchar
`)}return`/CIDInit /ProcSet findresource begin
12 dict begin
begincmap
/CIDSystemInfo << /Registry (Adobe) /Ordering (UCS) /Supplement 0 >> def
/CMapName /Adobe-Identity-UCS def
/CMapType 2 def
1 begincodespacerange
<0000> <FFFF>
endcodespacerange
`+n.join(``)+`endcmap
CMapName currentdict /CMap defineresource pop
end
end
`}function a6(e,t,n){let r=n.tamanho??7,i=t=>e.tipos.largura(t,r),a=_p({largura:t.largura,altura:t.altura,categorias:n.categorias,series:n.series,eixos:n.eixos,marcas:n.marcas,valoresNasBarras:n.valoresNasBarras,tamanhoDoTexto:r,medirTexto:i}),o=e=>t.x+e,s=e=>t.y+e,c=e=>n.series[e]?.corNoPapel??q3,{area:l}=a;for(let t of a.grades)e.linha(o(l.x),s(t),o(l.x+l.largura),s(t),.4,Y3);e.linha(o(l.x),s(a.zero??l.y+l.altura),o(l.x+l.largura),s(a.zero??l.y+l.altura),.6,J3);for(let t of a.eixos){let n=t.lado===`esquerdo`?`fim`:`inicio`;for(let i of t.marcas)e.texto(i.texto,o(t.x),s(i.y+r*.35),{tamanho:r,cor:J3,alinhamento:n});t.titulo!==``&&e.texto(t.titulo,o(t.x),s(l.y-r),{tamanho:r,cor:J3,alinhamento:n})}for(let t of a.marcas)e.caminho([[o(t.x),s(l.y)],[o(t.x),s(l.y+l.altura)]],{espessura:.6,cor:J3,tracejado:[2,2]}),e.circulo(o(t.x),s(l.y-r*.8),r*.75,J3),e.texto(String(t.numero),o(t.x),s(l.y-r*.8+r*.35),{tamanho:r*.9,cor:[1,1,1],alinhamento:`centro`});for(let t of a.barras)t.altura>0&&e.retangulo(o(t.x),s(t.y),t.largura,t.altura,c(t.serie)),t.texto!==void 0&&!a.valoresEmPe&&e.texto(t.texto.conteudo,o(t.texto.x),s(t.texto.y),{tamanho:r,cor:q3,alinhamento:`centro`});for(let t of a.linhas){let r=n.series[t.serie],i=(r?.espessura??2)*.75;for(let n of t.trechos)n.length===1&&n[0]!==void 0?e.circulo(o(n[0].x),s(n[0].y),i*1.2,c(t.serie)):e.caminho(n.map(e=>[o(e.x),s(e.y)]),{espessura:i,cor:c(t.serie),...r?.tracejada===!0?{tracejado:[3,2]}:{}})}for(let t of a.rotulos)e.texto(t.texto,o(t.x),s(l.y+l.altura+r*1.5),{tamanho:r,cor:J3,alinhamento:`centro`});let u=t.y+t.altura+r*1.2,d=t.x,f=t.x+t.largura;n.series.forEach((n,a)=>{let o=r*1.6+i(n.nome)+r*1.4;d>t.x&&d+o>f&&(d=t.x,u+=r*1.6),n.tipo===`barra`?e.retangulo(d,u-r*.7,r*.8,r*.8,c(a)):e.caminho([[d,u-r*.3],[d+r*1.2,u-r*.3]],{espessura:1.5,cor:c(a),...n.tracejada===!0?{tracejado:[2,1.5]}:{}}),e.texto(n.nome,d+r*1.6,u,{tamanho:r,cor:q3}),d+=o}),u+=r*.6;for(let n of a.marcas)u+=r*1.5,e.texto(`${n.numero}. ${n.rotulo}`,t.x,u,{tamanho:r,cor:J3});return u+r*.6}var o6=24,s6=595-o6;o6+18,842-o6-18,(s6-o6-16)/2;var c6=42,l6=595-c6,u6=l6-250;l6-110,u6-c6-44;var d6=[`cvt `,`fpgm`,`glyf`,`head`,`hhea`,`hmtx`,`loca`,`maxp`,`prep`],f6=class e{constructor(e){this.bytes=e,this.dados=new DataView(e.buffer,e.byteOffset,e.byteLength);let t=this.dados.getUint32(0);if(t!==65536&&t!==0x74727565)throw Error(`fonte: só TrueType com contorno glyf (a assinatura não é de TrueType)`);let n=new Map,r=this.dados.getUint16(4);for(let t=0;t<r;t+=1){let r=12+t*16,i=String.fromCharCode(...e.subarray(r,r+4));n.set(i,{deslocamento:this.dados.getUint32(r+8),tamanho:this.dados.getUint32(r+12)})}this.tabelas=n;for(let e of[`head`,`hhea`,`maxp`,`hmtx`,`loca`,`glyf`])if(!n.has(e))throw Error(`fonte: falta a tabela ${e}`);let i=this.tabela(`head`).deslocamento;this.unidadesPorEm=this.dados.getUint16(i+18),this.caixa=[this.dados.getInt16(i+36),this.dados.getInt16(i+38),this.dados.getInt16(i+40),this.dados.getInt16(i+42)],this.locaLonga=this.dados.getInt16(i+50)===1;let a=this.tabela(`hhea`).deslocamento,o=this.dados.getInt16(a+4),s=this.dados.getInt16(a+6),c=Math.round(o*.7),l=n.get(`OS/2`);l!==void 0&&(o=this.dados.getInt16(l.deslocamento+68),s=this.dados.getInt16(l.deslocamento+70),this.dados.getUint16(l.deslocamento)>=2&&l.tamanho>=90&&(c=this.dados.getInt16(l.deslocamento+88))),this.ascendente=o,this.descendente=s,this.alturaDaMaiuscula=c;let u=n.get(`post`);this.anguloItalico=u===void 0?0:this.dados.getInt32(u.deslocamento+4)/65536,this.quantosGlifos=this.dados.getUint16(this.tabela(`maxp`).deslocamento+4);let d=this.dados.getUint16(a+34),f=this.tabela(`hmtx`).deslocamento;this.avancos=new Uint16Array(this.quantosGlifos),this.laterais=new Int16Array(this.quantosGlifos);let p=0;for(let e=0;e<this.quantosGlifos;e+=1)e<d?(p=this.dados.getUint16(f+e*4),this.avancos[e]=p,this.laterais[e]=this.dados.getInt16(f+e*4+2)):(this.avancos[e]=p,this.laterais[e]=this.dados.getInt16(f+d*4+(e-d)*2));this.nome=this.lerNome()??`KobiFonte`}bytes;nome;unidadesPorEm;ascendente;descendente;alturaDaMaiuscula;caixa;anguloItalico;quantosGlifos;dados;tabelas;avancos;laterais;locaLonga;grupos;static ler(t){return new e(t)}tabela(e){let t=this.tabelas.get(e);if(t===void 0)throw Error(`fonte: falta a tabela ${e}`);return t}lerNome(){let e=this.tabelas.get(`name`);if(e===void 0)return;let t=e.deslocamento,n=this.dados.getUint16(t+2),r=t+this.dados.getUint16(t+4),i;for(let e=0;e<n;e+=1){let n=t+6+e*12,a=this.dados.getUint16(n);if(this.dados.getUint16(n+6)!==6)continue;let o=this.dados.getUint16(n+8),s=r+this.dados.getUint16(n+10);if(a===3||a===0){let e=``;for(let t=0;t+1<o;t+=2)e+=String.fromCharCode(this.dados.getUint16(s+t));return e}a===1&&(i=String.fromCharCode(...this.bytes.subarray(s,s+o)))}return i}lerCmap(){let e=this.tabela(`cmap`).deslocamento,t=this.dados.getUint16(e+2),n,r;for(let i=0;i<t;i+=1){let t=e+4+i*8,a=this.dados.getUint16(t),o=this.dados.getUint16(t+2),s=e+this.dados.getUint32(t+4),c=this.dados.getUint16(s);(a===0||a===3&&(o===1||o===10))&&(c===12&&n===void 0&&(n=s),c===4&&r===void 0&&(r=s))}if(n!==void 0){let e=this.dados.getUint32(n+12),t=[];for(let r=0;r<e;r+=1){let e=n+16+r*12;t.push({inicio:this.dados.getUint32(e),fim:this.dados.getUint32(e+4),glifo:this.dados.getUint32(e+8)})}return t}if(r===void 0)throw Error(`fonte: sem cmap Unicode (formato 4 ou 12)`);let i=this.dados.getUint16(r+6)/2,a=r+14,o=a+i*2+2,s=o+i*2,c=s+i*2,l=[];for(let e=0;e<i;e+=1){let t=this.dados.getUint16(a+e*2),n=this.dados.getUint16(o+e*2),r=this.dados.getInt16(s+e*2),i=c+e*2,u=this.dados.getUint16(i);if(n!==65535){if(u===0){l.push({inicio:n,fim:t,glifo:n+r&65535});continue}for(let e=n;e<=t;e+=1){let t=i+u+(e-n)*2,a=this.dados.getUint16(t);a!==0&&l.push({inicio:e,fim:e,glifo:a+r&65535})}}}return l.sort((e,t)=>e.inicio-t.inicio)}glifo(e){this.grupos??=this.lerCmap();let t=this.grupos,n=0,r=t.length-1;for(;n<=r;){let i=n+r>>1,a=t[i];if(a===void 0)break;if(e<a.inicio)r=i-1;else if(e>a.fim)n=i+1;else return a.glifo+(e-a.inicio)}return 0}largura(e){return Math.round((this.avancos[e]??0)*1e3/this.unidadesPorEm)}glifoCru(e){let t=this.tabela(`loca`).deslocamento,n=this.tabela(`glyf`).deslocamento,r=this.locaLonga?this.dados.getUint32(t+e*4):this.dados.getUint16(t+e*2)*2,i=this.locaLonga?this.dados.getUint32(t+(e+1)*4):this.dados.getUint16(t+(e+1)*2)*2;return this.bytes.subarray(n+r,n+i)}componentes(e){if(e.length<10)return[];let t=new DataView(e.buffer,e.byteOffset,e.byteLength);if(t.getInt16(0)>=0)return[];let n=[],r=10,i=32;for(;i&32&&r+4<=e.length;)i=t.getUint16(r),n.push({posicao:r+2,glifo:t.getUint16(r+2)}),r+=4+(i&1?4:2),i&8?r+=2:i&64?r+=4:i&128&&(r+=8);return n}recortar(e){if(e[0]!==0)throw Error(`fonte: o recorte começa pelo glifo 0 (.notdef)`);let t=[...e],n=new Map(t.map((e,t)=>[e,t]));for(let e=0;e<t.length;e+=1)for(let r of this.componentes(this.glifoCru(t[e]??0)))n.has(r.glifo)||(n.set(r.glifo,t.length),t.push(r.glifo));let r=[],i=new DataView(new ArrayBuffer((t.length+1)*4)),a=0;for(let[e,o]of t.entries()){i.setUint32(e*4,a);let t=this.glifoCru(o),s=new Uint8Array(t.length+(4-t.length%4)%4);s.set(t);let c=new DataView(s.buffer);for(let e of this.componentes(t))c.setUint16(e.posicao,n.get(e.glifo)??0);r.push(s),a+=s.length}i.setUint32(t.length*4,a);let o=new Uint8Array(a),s=0;for(let e of r)o.set(e,s),s+=e.length;let c=new DataView(new ArrayBuffer(t.length*4));for(let[e,n]of t.entries())c.setUint16(e*4,this.avancos[n]??0),c.setInt16(e*4+2,this.laterais[n]??0);let l=e=>{let t=this.tabela(e);return this.bytes.slice(t.deslocamento,t.deslocamento+t.tamanho)},u=l(`head`);new DataView(u.buffer).setUint32(8,0),new DataView(u.buffer).setInt16(50,1);let d=l(`hhea`);new DataView(d.buffer).setUint16(34,t.length);let f=l(`maxp`);new DataView(f.buffer).setUint16(4,t.length);let p=new Map([[`glyf`,o],[`head`,u],[`hhea`,d],[`hmtx`,new Uint8Array(c.buffer)],[`loca`,new Uint8Array(i.buffer)],[`maxp`,f]]);for(let e of[`cvt `,`fpgm`,`prep`])this.tabelas.has(e)&&p.set(e,l(e));return m6(p)}};function p6(e){let t=new DataView(e.buffer,e.byteOffset,e.byteLength),n=0;for(let r=0;r+3<e.length;r+=4)n=n+t.getUint32(r)>>>0;let r=e.length%4;if(r!==0){let t=0;for(let n=0;n<4;n+=1)t=t<<8|(n<r?e[e.length-r+n]??0:0);n=n+(t>>>0)>>>0}return n}function m6(e){let t=[...e.keys()].filter(e=>d6.includes(e)).sort(),n=t.length,r=1,i=0;for(;r*2<=n;)r*=2,i+=1;let a=12+n*16,o=a;for(let n of t)o+=Math.ceil((e.get(n)?.length??0)/4)*4;let s=new Uint8Array(o),c=new DataView(s.buffer);c.setUint32(0,65536),c.setUint16(4,n),c.setUint16(6,r*16),c.setUint16(8,i),c.setUint16(10,n*16-r*16);let l=a,u=0;for(let[n,r]of t.entries()){let t=e.get(r)??new Uint8Array,i=12+n*16;for(let e=0;e<4;e+=1)c.setUint8(i+e,r.charCodeAt(e));c.setUint32(i+4,p6(t)),c.setUint32(i+8,l),c.setUint32(i+12,t.length),s.set(t,l),r===`head`&&(u=l),l+=Math.ceil(t.length/4)*4}return c.setUint32(u+8,0xb1b0afba-p6(s)>>>0),s}var h6=/[؀-ۿݐ-ݿࢠ-ࣿﭐ-﷿ﹰ-﻿]/u,g6=/[぀-ヿㇰ-ㇿｦ-ﾟ]/u,_6=/[ᄀ-ᇿ㄰-㆏가-힯]/u,v6=/[⺀-⿟　-〿㐀-䶿一-鿿豈-﫿＀-･\u{20000}-\u{3134f}]/u;function y6(e){let t=e.toLowerCase().split(`-`)[0];if(t===`ar`)return`arabe`;if(t===`ja`)return`japonesa`;if(t===`zh`)return`chinesa`;if(t===`ko`)return`coreana`}function b6(e,t=`pt-BR`){let n=new Set([`latina`]),r=y6(t);return r!==void 0&&n.add(r),h6.test(e)&&n.add(`arabe`),g6.test(e)&&n.add(`japonesa`),_6.test(e)&&n.add(`coreana`),v6.test(e)&&r!==`japonesa`&&r!==`chinesa`&&r!==`coreana`&&!n.has(`japonesa`)&&n.add(`chinesa`),[...n]}function x6(e,t=`pt-BR`,n=`ltr`){let r=y6(t),i=e=>e===`latina`?0:e===r?1:e===`arabe`?2:3,a=[...e].sort((e,t)=>i(e.escrita)-i(t.escrita));return{normal:a.map(e=>({fonte:e.normal})),negrito:a.map(e=>e.negrito===void 0?{fonte:e.normal,negritoSintetico:!0}:{fonte:e.negrito}),direcao:n}}function S6(e,t=C6){let n=new Map,r=new Map,i=e=>{let i=r.get(e);if(i!==void 0)return Promise.resolve(i);let a=n.get(e);return a===void 0&&(a=t(e).then(t=>{let n=f6.ler(t);return r.set(e,n),n}),a.then(()=>n.delete(e),()=>n.delete(e)),n.set(e,a)),a},a=(t,n)=>b6(t,n).filter(t=>e[t]!==void 0),o=(t,n=`pt-BR`,i=`ltr`)=>{let o=[];for(let i of a(t,n)){let t=e[i],n=r.get(t.normal),a=t.negrito===void 0?void 0:r.get(t.negrito);if(n===void 0||t.negrito!==void 0&&a===void 0)return;o.push(a===void 0?{escrita:i,normal:n}:{escrita:i,normal:n,negrito:a})}return x6(o,n,i)},s=async(t,n=`pt-BR`,r=`ltr`)=>x6(await Promise.all(a(t,n).map(async t=>{let n=e[t],[r,a]=await Promise.all([i(n.normal),n.negrito===void 0?void 0:i(n.negrito)]);return a===void 0?{escrita:t,normal:r}:{escrita:t,normal:r,negrito:a}})),n,r);return{prontas:o,carregar:s,aquecer:(e=`pt-BR`)=>{s(``,e).catch(()=>{})}}}async function C6(e){let t=await fetch(e);if(!t.ok)throw Error(`pdf: a fonte ${e} n\xE3o veio (${t.status})`);return new Uint8Array(await t.arrayBuffer())}var w6=S6({latina:{normal:T3,negrito:w3}});function T6(e){let t=Ji();return w6.prontas(e,t,mr(t))}async function E6(e){let t=Ji();try{return await w6.carregar(e,t,mr(t))}catch(e){console.error(`PDF: a fonte não desceu.`,e),Mo(T.erro.fonteDoPdf,`danger`);return}}function D6(){w6.aquecer(Ji())}i(`./ui`);var O6=document.querySelector(`#app`),k6=Ft({telas:{hoje:async()=>(await Bi(async()=>{let{telaHoje:e}=await import(`./tela-SuzVvGZ0.js`);return{telaHoje:e}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10]),import.meta.url)).telaHoje,linha:async()=>(await Bi(async()=>{let{telaLinha:e}=await import(`./tela-DrW3Y883.js`);return{telaLinha:e}},__vite__mapDeps([11,1,2,3,4,5,6,7,8,9,10,12]),import.meta.url)).telaLinha,evolucao:async()=>(await Bi(async()=>{let{telaEvolucao:e}=await import(`./tela-CddCH_I6.js`);return{telaEvolucao:e}},__vite__mapDeps([13,1,2,3,9,7,8,10,14]),import.meta.url)).telaEvolucao,relatorio:async()=>(await Bi(async()=>{let{telaRelatorio:e}=await import(`./tela-CksBCW2A.js`);return{telaRelatorio:e}},__vite__mapDeps([15,1,2,3,16,17,6,7,8,10,14,9]),import.meta.url)).telaRelatorio,remedios:async()=>(await Bi(async()=>{let{telaRemedios:e}=await import(`./tela-DCQjEpJ0.js`);return{telaRemedios:e}},__vite__mapDeps([12,1,2,3,5,6,8,10,9]),import.meta.url)).telaRemedios,pessoas:async()=>(await Bi(async()=>{let{telaPessoas:e}=await import(`./tela-CQ3u_xSy.js`);return{telaPessoas:e}},__vite__mapDeps([18,1,2,3,5,6,8]),import.meta.url)).telaPessoas,contatos:async()=>(await Bi(async()=>{let{telaContatos:e}=await import(`./tela-CFiOU139.js`);return{telaContatos:e}},__vite__mapDeps([19,2,1,3,5,6,8]),import.meta.url)).telaContatos,lembretes:async()=>(await Bi(async()=>{let{telaLembretes:e}=await import(`./tela-CPElsrlP.js`);return{telaLembretes:e}},__vite__mapDeps([20,1,2,3,16,17,10]),import.meta.url)).telaLembretes,orientacoes:async()=>(await Bi(async()=>{let{telaOrientacoes:e}=await import(`./tela-P1oFV5kG.js`);return{telaOrientacoes:e}},__vite__mapDeps([21,22,23]),import.meta.url)).telaOrientacoes,glossario:async()=>(await Bi(async()=>{let{telaGlossario:e}=await import(`./tela-vYLgwnd-.js`);return{telaGlossario:e}},__vite__mapDeps([24,1,23,22]),import.meta.url)).telaGlossario,ajustes:async()=>(await Bi(async()=>{let{telaAjustes:e}=await import(`./tela-D3mpbJG3.js`);return{telaAjustes:e}},__vite__mapDeps([25,1,3,2,5]),import.meta.url)).telaAjustes,tutorial:async()=>(await Bi(async()=>{let{telaTutorial:e}=await import(`./tela-YGiNRB9f.js`);return{telaTutorial:e}},__vite__mapDeps([26,23,3]),import.meta.url)).telaTutorial,sobre:async()=>(await Bi(async()=>{let{telaSobre:e}=await import(`./tela-C4neNBK8.js`);return{telaSobre:e}},__vite__mapDeps([27,6,28,17,3]),import.meta.url)).telaSobre},modulo:ta,pronto:ia});function A6(e){if(e.modulo===`home`)return{cabecalho:{titulo:T.modulos.mais},conteudo:_o()};let t=k6.doModulo(e);if(na(e.modulo)&&t.cabecalho.voltarPara===`home`){let{voltarPara:e,...n}=t.cabecalho;return{...t,cabecalho:n}}return t}var j6={modulo:Qi,args:[],query:new URLSearchParams};function M6(e){return e.modulo===`hoje`&&e.args.length===0||e.modulo===`home`}function N6(){if(O6===null)return;let e=j6,{cabecalho:n,conteudo:r}=A6(e);document.title=e.modulo===`hoje`?t.displayName:`${n.titulo} — ${t.displayName}`,document.documentElement.dataset.modulo=e.modulo,or(lo(n,r,N6,e.modulo),O6)}function P6(){O6!==null&&or(Wn`
      <div class="carregando">
        <kk-spinner></kk-spinner>
        <p>${T.app.carregando}</p>
      </div>
    `,O6)}function F6(e){O6!==null&&or(Wn`
      <div class="aviso">
        <kk-icon class="aviso__icone" name="alert-triangle"></kk-icon>
        <h2>${T.erro.banco}</h2>
        <pre class="detalhe">${e}</pre>
        <kk-button variant="danger" outline @click=${()=>void yo()}>
          <kk-icon slot="prefix" name="trash"></kk-icon>
          ${T.armazenamento.apagarTudo}
        </kk-button>
      </div>
    `,O6)}function I6(e){switch(e){case`instancia-dupla`:return T.armazenamento.memoriaInstanciaDupla;case`navegador-antigo`:return T.armazenamento.memoriaNavegadorAntigo;case`indisponivel`:return T.armazenamento.memoriaIndisponivel;default:return T.armazenamento.memoriaOrigemInsegura}}var L6;async function R6(){if(Yi(),O6===null)return;let e;try{let t=!await Da.temSenha();t&&mo(),e=t?await No(O6):await Po(O6)}catch(e){F6(String(e));return}Wt(),P6(),Et(N6);try{L6=await Ka(e),L6.persistente||Mo(I6(L6.motivo),`warning`),navigator.storage?.persist?.().catch(()=>!1)}catch(e){F6(String(e));return}O6?.removeAttribute(`aria-busy`),addEventListener(`unhandledrejection`,e=>{e.preventDefault(),console.error(`Kobi Gota: uma ação falhou.`,e.reason),Mo(T.app.acaoFalhou,`danger`)}),Qt(N6),It(e=>{j6=e,N6()},e=>{M6(e)&&po()}),ma(),M6(j6)&&po(),D6()}window.__gota={estado:()=>L6,repositorio:Ja,apagarDados:Za,navegacao:{MODULOS:Xi,HOME:$i,ABAS:Zi},backup:()=>Bi(()=>import(`./backup-BBbyKMH6.js`).then(e=>e.t),__vite__mapDeps([28,17]),import.meta.url)},location.hash===``&&ce(Qi),R6().catch(e=>{console.error(`Kobi Gota: a abertura falhou.`,e),window.__falhaDaAbertura?.(e)});export{x as $,Bi as A,Dr as B,ro as C,ra as D,Ya as E,Rr as F,Xt as G,Wn as H,Er as I,Lt as J,zt as K,wr as L,si as M,oi as N,ta as O,ai as P,Dt as Q,Cr as R,io as S,Xa as T,Zt as U,Kn as V,Yt as W,Nt as X,Mt as Y,Pt as Z,Ao as _,Y3 as a,Oo as b,Yv as c,Ls as d,S as et,Ro as f,Mo as g,Io as h,r6 as i,Mi as j,T as k,Rs as l,Fo as m,T6 as n,ce as nt,J3 as o,Lo as p,Rt as q,a6 as r,q3 as s,E6 as t,de as tt,zo as u,Do as v,Ja as w,yo as x,bo as y,Ar as z};