import{a as Pt,b as It}from"./chunk-7UG4MPWA.js";import{i as xt,j as St,k as wt,l as Et,m as kt,n as ct,o as Ct}from"./chunk-TTSUV5Q7.js";import{e as q}from"./chunk-ZF27XIIV.js";var Y=globalThis,J=Y.ShadowRoot&&(Y.ShadyCSS===void 0||Y.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,ht=Symbol(),Mt=new WeakMap,H=class{constructor(t,e,s){if(this._$cssResult$=!0,s!==ht)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(J&&t===void 0){let s=e!==void 0&&e.length===1;s&&(t=Mt.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),s&&Mt.set(e,t))}return t}toString(){return this.cssText}},Tt=i=>new H(typeof i=="string"?i:i+"",void 0,ht),y=(i,...t)=>{let e=i.length===1?i[0]:t.reduce((s,o,n)=>s+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(o)+i[n+1],i[0]);return new H(e,i,ht)},Nt=(i,t)=>{if(J)i.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let s=document.createElement("style"),o=Y.litNonce;o!==void 0&&s.setAttribute("nonce",o),s.textContent=e.cssText,i.appendChild(s)}},dt=J?i=>i:i=>i instanceof CSSStyleSheet?(t=>{let e="";for(let s of t.cssRules)e+=s.cssText;return Tt(e)})(i):i;var{is:le,defineProperty:ce,getOwnPropertyDescriptor:he,getOwnPropertyNames:de,getOwnPropertySymbols:pe,getPrototypeOf:ue}=Object,X=globalThis,Ht=X.trustedTypes,me=Ht?Ht.emptyScript:"",fe=X.reactiveElementPolyfillSupport,O=(i,t)=>i,U={toAttribute(i,t){switch(t){case Boolean:i=i?me:null;break;case Object:case Array:i=i==null?i:JSON.stringify(i)}return i},fromAttribute(i,t){let e=i;switch(t){case Boolean:e=i!==null;break;case Number:e=i===null?null:Number(i);break;case Object:case Array:try{e=JSON.parse(i)}catch{e=null}}return e}},K=(i,t)=>!le(i,t),Ot={attribute:!0,type:String,converter:U,reflect:!1,useDefault:!1,hasChanged:K};Symbol.metadata??=Symbol("metadata"),X.litPropertyMetadata??=new WeakMap;var $=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=Ot){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let s=Symbol(),o=this.getPropertyDescriptor(t,s,e);o!==void 0&&ce(this.prototype,t,o)}}static getPropertyDescriptor(t,e,s){let{get:o,set:n}=he(this.prototype,t)??{get(){return this[e]},set(r){this[e]=r}};return{get:o,set(r){let h=o?.call(this);n?.call(this,r),this.requestUpdate(t,h,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??Ot}static _$Ei(){if(this.hasOwnProperty(O("elementProperties")))return;let t=ue(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(O("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(O("properties"))){let e=this.properties,s=[...de(e),...pe(e)];for(let o of s)this.createProperty(o,e[o])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[s,o]of e)this.elementProperties.set(s,o)}this._$Eh=new Map;for(let[e,s]of this.elementProperties){let o=this._$Eu(e,s);o!==void 0&&this._$Eh.set(o,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let s=new Set(t.flat(1/0).reverse());for(let o of s)e.unshift(dt(o))}else t!==void 0&&e.push(dt(t));return e}static _$Eu(t,e){let s=e.attribute;return s===!1?void 0:typeof s=="string"?s:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let s of e.keys())this.hasOwnProperty(s)&&(t.set(s,this[s]),delete this[s]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Nt(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,s){this._$AK(t,s)}_$ET(t,e){let s=this.constructor.elementProperties.get(t),o=this.constructor._$Eu(t,s);if(o!==void 0&&s.reflect===!0){let n=(s.converter?.toAttribute!==void 0?s.converter:U).toAttribute(e,s.type);this._$Em=t,n==null?this.removeAttribute(o):this.setAttribute(o,n),this._$Em=null}}_$AK(t,e){let s=this.constructor,o=s._$Eh.get(t);if(o!==void 0&&this._$Em!==o){let n=s.getPropertyOptions(o),r=typeof n.converter=="function"?{fromAttribute:n.converter}:n.converter?.fromAttribute!==void 0?n.converter:U;this._$Em=o;let h=r.fromAttribute(e,n.type);this[o]=h??this._$Ej?.get(o)??h,this._$Em=null}}requestUpdate(t,e,s,o=!1,n){if(t!==void 0){let r=this.constructor;if(o===!1&&(n=this[t]),s??=r.getPropertyOptions(t),!((s.hasChanged??K)(n,e)||s.useDefault&&s.reflect&&n===this._$Ej?.get(t)&&!this.hasAttribute(r._$Eu(t,s))))return;this.C(t,e,s)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:s,reflect:o,wrapped:n},r){s&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,r??e??this[t]),n!==!0||r!==void 0)||(this._$AL.has(t)||(this.hasUpdated||s||(e=void 0),this._$AL.set(t,e)),o===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[o,n]of this._$Ep)this[o]=n;this._$Ep=void 0}let s=this.constructor.elementProperties;if(s.size>0)for(let[o,n]of s){let{wrapped:r}=n,h=this[o];r!==!0||this._$AL.has(o)||h===void 0||this.C(o,void 0,n,h)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(s=>s.hostUpdate?.()),this.update(e)):this._$EM()}catch(s){throw t=!1,this._$EM(),s}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};$.elementStyles=[],$.shadowRootOptions={mode:"open"},$[O("elementProperties")]=new Map,$[O("finalized")]=new Map,fe?.({ReactiveElement:$}),(X.reactiveElementVersions??=[]).push("2.1.2");var ut=globalThis,Ut=i=>i,Q=ut.trustedTypes,Dt=Q?Q.createPolicy("lit-html",{createHTML:i=>i}):void 0,mt="$lit$",A=`lit$${Math.random().toFixed(9).slice(2)}$`,ft="?"+A,ge=`<${ft}>`,k=document,R=()=>k.createComment(""),B=i=>i===null||typeof i!="object"&&typeof i!="function",gt=Array.isArray,Gt=i=>gt(i)||typeof i?.[Symbol.iterator]=="function",pt=`[ 	
\f\r]`,D=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Rt=/-->/g,Bt=/>/g,w=RegExp(`>|${pt}(?:([^\\s"'>=/]+)(${pt}*=${pt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Lt=/'/g,zt=/"/g,Vt=/^(?:script|style|textarea|title)$/i,vt=i=>(t,...e)=>({_$litType$:i,strings:t,values:e}),l=vt(1),He=vt(2),Oe=vt(3),x=Symbol.for("lit-noChange"),u=Symbol.for("lit-nothing"),jt=new WeakMap,E=k.createTreeWalker(k,129);function Ft(i,t){if(!gt(i)||!i.hasOwnProperty("raw"))throw Error("invalid template strings array");return Dt!==void 0?Dt.createHTML(t):t}var Wt=(i,t)=>{let e=i.length-1,s=[],o,n=t===2?"<svg>":t===3?"<math>":"",r=D;for(let h=0;h<e;h++){let a=i[h],m,f,p=-1,_=0;for(;_<a.length&&(r.lastIndex=_,f=r.exec(a),f!==null);)_=r.lastIndex,r===D?f[1]==="!--"?r=Rt:f[1]!==void 0?r=Bt:f[2]!==void 0?(Vt.test(f[2])&&(o=RegExp("</"+f[2],"g")),r=w):f[3]!==void 0&&(r=w):r===w?f[0]===">"?(r=o??D,p=-1):f[1]===void 0?p=-2:(p=r.lastIndex-f[2].length,m=f[1],r=f[3]===void 0?w:f[3]==='"'?zt:Lt):r===zt||r===Lt?r=w:r===Rt||r===Bt?r=D:(r=w,o=void 0);let S=r===w&&i[h+1].startsWith("/>")?" ":"";n+=r===D?a+ge:p>=0?(s.push(m),a.slice(0,p)+mt+a.slice(p)+A+S):a+A+(p===-2?h:S)}return[Ft(i,n+(i[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),s]},L=class i{constructor({strings:t,_$litType$:e},s){let o;this.parts=[];let n=0,r=0,h=t.length-1,a=this.parts,[m,f]=Wt(t,e);if(this.el=i.createElement(m,s),E.currentNode=this.el.content,e===2||e===3){let p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}for(;(o=E.nextNode())!==null&&a.length<h;){if(o.nodeType===1){if(o.hasAttributes())for(let p of o.getAttributeNames())if(p.endsWith(mt)){let _=f[r++],S=o.getAttribute(p).split(A),W=/([.?@])?(.*)/.exec(_);a.push({type:1,index:n,name:W[2],strings:S,ctor:W[1]==="."?tt:W[1]==="?"?et:W[1]==="@"?st:P}),o.removeAttribute(p)}else p.startsWith(A)&&(a.push({type:6,index:n}),o.removeAttribute(p));if(Vt.test(o.tagName)){let p=o.textContent.split(A),_=p.length-1;if(_>0){o.textContent=Q?Q.emptyScript:"";for(let S=0;S<_;S++)o.append(p[S],R()),E.nextNode(),a.push({type:2,index:++n});o.append(p[_],R())}}}else if(o.nodeType===8)if(o.data===ft)a.push({type:2,index:n});else{let p=-1;for(;(p=o.data.indexOf(A,p+1))!==-1;)a.push({type:7,index:n}),p+=A.length-1}n++}}static createElement(t,e){let s=k.createElement("template");return s.innerHTML=t,s}};function C(i,t,e=i,s){if(t===x)return t;let o=s!==void 0?e._$Co?.[s]:e._$Cl,n=B(t)?void 0:t._$litDirective$;return o?.constructor!==n&&(o?._$AO?.(!1),n===void 0?o=void 0:(o=new n(i),o._$AT(i,e,s)),s!==void 0?(e._$Co??=[])[s]=o:e._$Cl=o),o!==void 0&&(t=C(i,o._$AS(i,t.values),o,s)),t}var Z=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:s}=this._$AD,o=(t?.creationScope??k).importNode(e,!0);E.currentNode=o;let n=E.nextNode(),r=0,h=0,a=s[0];for(;a!==void 0;){if(r===a.index){let m;a.type===2?m=new T(n,n.nextSibling,this,t):a.type===1?m=new a.ctor(n,a.name,a.strings,this,t):a.type===6&&(m=new it(n,this,t)),this._$AV.push(m),a=s[++h]}r!==a?.index&&(n=E.nextNode(),r++)}return E.currentNode=k,o}p(t){let e=0;for(let s of this._$AV)s!==void 0&&(s.strings!==void 0?(s._$AI(t,s,e),e+=s.strings.length-2):s._$AI(t[e])),e++}},T=class i{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,s,o){this.type=2,this._$AH=u,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=s,this.options=o,this._$Cv=o?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=C(this,t,e),B(t)?t===u||t==null||t===""?(this._$AH!==u&&this._$AR(),this._$AH=u):t!==this._$AH&&t!==x&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):Gt(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==u&&B(this._$AH)?this._$AA.nextSibling.data=t:this.T(k.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:s}=t,o=typeof s=="number"?this._$AC(t):(s.el===void 0&&(s.el=L.createElement(Ft(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===o)this._$AH.p(e);else{let n=new Z(o,this),r=n.u(this.options);n.p(e),this.T(r),this._$AH=n}}_$AC(t){let e=jt.get(t.strings);return e===void 0&&jt.set(t.strings,e=new L(t)),e}k(t){gt(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,s,o=0;for(let n of t)o===e.length?e.push(s=new i(this.O(R()),this.O(R()),this,this.options)):s=e[o],s._$AI(n),o++;o<e.length&&(this._$AR(s&&s._$AB.nextSibling,o),e.length=o)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let s=Ut(t).nextSibling;Ut(t).remove(),t=s}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},P=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,s,o,n){this.type=1,this._$AH=u,this._$AN=void 0,this.element=t,this.name=e,this._$AM=o,this.options=n,s.length>2||s[0]!==""||s[1]!==""?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=u}_$AI(t,e=this,s,o){let n=this.strings,r=!1;if(n===void 0)t=C(this,t,e,0),r=!B(t)||t!==this._$AH&&t!==x,r&&(this._$AH=t);else{let h=t,a,m;for(t=n[0],a=0;a<n.length-1;a++)m=C(this,h[s+a],e,a),m===x&&(m=this._$AH[a]),r||=!B(m)||m!==this._$AH[a],m===u?t=u:t!==u&&(t+=(m??"")+n[a+1]),this._$AH[a]=m}r&&!o&&this.j(t)}j(t){t===u?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},tt=class extends P{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===u?void 0:t}},et=class extends P{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==u)}},st=class extends P{constructor(t,e,s,o,n){super(t,e,s,o,n),this.type=5}_$AI(t,e=this){if((t=C(this,t,e,0)??u)===x)return;let s=this._$AH,o=t===u&&s!==u||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,n=t!==u&&(s===u||o);o&&this.element.removeEventListener(this.name,this,s),n&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},it=class{constructor(t,e,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(t){C(this,t)}},qt={M:mt,P:A,A:ft,C:1,L:Wt,R:Z,D:Gt,V:C,I:T,H:P,N:et,U:st,B:tt,F:it},ve=ut.litHtmlPolyfillSupport;ve?.(L,T),(ut.litHtmlVersions??=[]).push("3.3.3");var Yt=(i,t,e)=>{let s=e?.renderBefore??t,o=s._$litPart$;if(o===void 0){let n=e?.renderBefore??null;s._$litPart$=o=new T(t.insertBefore(R(),n),n,void 0,e??{})}return o._$AI(i),o};var bt=globalThis,g=class extends ${constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=Yt(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return x}};g._$litElement$=!0,g.finalized=!0,bt.litElementHydrateSupport?.({LitElement:g});var be=bt.litElementPolyfillSupport;be?.({LitElement:g});(bt.litElementVersions??=[]).push("4.2.2");var v=i=>(t,e)=>{e!==void 0?e.addInitializer(()=>{customElements.define(i,t)}):customElements.define(i,t)};var _e={attribute:!0,type:String,converter:U,reflect:!1,hasChanged:K},ye=(i=_e,t,e)=>{let{kind:s,metadata:o}=e,n=globalThis.litPropertyMetadata.get(o);if(n===void 0&&globalThis.litPropertyMetadata.set(o,n=new Map),s==="setter"&&((i=Object.create(i)).wrapped=!0),n.set(e.name,i),s==="accessor"){let{name:r}=e;return{set(h){let a=t.get.call(this);t.set.call(this,h),this.requestUpdate(r,a,i,!0,h)},init(h){return h!==void 0&&this.C(r,void 0,i,h),h}}}if(s==="setter"){let{name:r}=e;return function(h){let a=this[r];t.call(this,h),this.requestUpdate(r,a,i,!0,h)}}throw Error("Unsupported decorator location: "+s)};function d(i){return(t,e)=>typeof e=="object"?ye(i,t,e):((s,o,n)=>{let r=o.hasOwnProperty(n);return o.constructor.createProperty(n,s),r?Object.getOwnPropertyDescriptor(o,n):void 0})(i,t,e)}function z(i){return d({...i,state:!0,attribute:!1})}var ot={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},j=i=>(...t)=>({_$litDirective$:i,values:t}),N=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,s){this._$Ct=t,this._$AM=e,this._$Ci=s}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}};var Jt=j(class extends N{constructor(i){if(super(i),i.type!==ot.ATTRIBUTE||i.name!=="class"||i.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(i){return" "+Object.keys(i).filter(t=>i[t]).join(" ")+" "}update(i,[t]){if(this.st===void 0){this.st=new Set,i.strings!==void 0&&(this.nt=new Set(i.strings.join(" ").split(/\s/).filter(s=>s!=="")));for(let s in t)t[s]&&!this.nt?.has(s)&&this.st.add(s);return this.render(t)}let e=i.element.classList;for(let s of this.st)s in t||(e.remove(s),this.st.delete(s));for(let s in t){let o=!!t[s];o===this.st.has(s)||this.nt?.has(s)||(o?(e.add(s),this.st.add(s)):(e.remove(s),this.st.delete(s)))}return x}});var{I:us}=qt;var Xt=i=>i.strings===void 0;var G=(i,t)=>{let e=i._$AN;if(e===void 0)return!1;for(let s of e)s._$AO?.(t,!1),G(s,t);return!0},nt=i=>{let t,e;do{if((t=i._$AM)===void 0)break;e=t._$AN,e.delete(i),i=t}while(e?.size===0)},Kt=i=>{for(let t;t=i._$AM;i=t){let e=t._$AN;if(e===void 0)t._$AN=e=new Set;else if(e.has(i))break;e.add(i),xe(t)}};function $e(i){this._$AN!==void 0?(nt(this),this._$AM=i,Kt(this)):this._$AM=i}function Ae(i,t=!1,e=0){let s=this._$AH,o=this._$AN;if(o!==void 0&&o.size!==0)if(t)if(Array.isArray(s))for(let n=e;n<s.length;n++)G(s[n],!1),nt(s[n]);else s!=null&&(G(s,!1),nt(s));else G(this,i)}var xe=i=>{i.type==ot.CHILD&&(i._$AP??=Ae,i._$AQ??=$e)},rt=class extends N{constructor(){super(...arguments),this._$AN=void 0}_$AT(t,e,s){super._$AT(t,e,s),Kt(this),this.isConnected=t._$AU}_$AO(t,e=!0){t!==this.isConnected&&(this.isConnected=t,t?this.reconnected?.():this.disconnected?.()),e&&(G(this,t),nt(this))}setValue(t){if(Xt(this._$Ct))this._$Ct._$AI(t,this);else{let e=[...this._$Ct._$AH];e[this._$Ci]=t,this._$Ct._$AI(e,this,0)}}disconnected(){}reconnected(){}};var Qt=()=>new yt,yt=class{},_t=new WeakMap,Zt=j(class extends rt{render(i){return u}update(i,[t]){let e=t!==this.G;return e&&this.rt(void 0),(e||this.lt!==this.ct)&&(this.G=t,this.ht=i.options?.host,this.rt(this.ct=i.element)),u}rt(i){if(this.G!==void 0)if(this.isConnected||(i=void 0),typeof this.G=="function"){let t=this.ht??globalThis,e=_t.get(t);e===void 0&&(e=new WeakMap,_t.set(t,e)),e.get(this.G)!==void 0&&this.G.call(this.ht,void 0),e.set(this.G,i),i!==void 0&&this.G.call(this.ht,i)}else this.G.value=i}get lt(){return typeof this.G=="function"?_t.get(this.ht??globalThis)?.get(this.G):this.G?.value}disconnected(){this.lt===this.ct&&this.rt(void 0)}reconnected(){this.rt(this.ct)}});var ie=class oe extends Event{static{this.type="simulatorInstructionsNextEvent"}constructor(){super(oe.type,{bubbles:!0,composed:!0})}},ne=class re extends Event{static{this.type="simulatorInstructionsCloseEvent"}constructor(){super(re.type,{bubbles:!0,composed:!0})}};function c(i,t,e,s){var o=arguments.length,n=o<3?t:s===null?s=Object.getOwnPropertyDescriptor(t,e):s,r;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")n=Reflect.decorate(i,t,e,s);else for(var h=i.length-1;h>=0;h--)(r=i[h])&&(n=(o<3?r(n):o>3?r(t,e,n):r(t,e))||n);return o>3&&n&&Object.defineProperty(t,e,n),n}var I=class extends g{constructor(...t){super(...t),this.continueButtonText="Continue"}static{this.styles=y`
    :host {
      position: relative;
      box-sizing: border-box;
      background: #ffffff;
      display: flex;
      /* Fixed popup size shared by every instruction card, sized to fit the
         tallest card's content without a scrollbar; scrolling remains only
         as a fallback for very short windows. */
      height: 36rem;
      width: 30rem;
      max-height: 100%;
      overflow-y: auto;
      overflow-wrap: break-word;
      border-radius: 1.6rem;
      color: #000000;
      font-family:
        system-ui,
        -apple-system,
        sans-serif;
      font-size: 0.875rem;
      line-height: 1.35;
      padding: 1.25rem;
      flex-direction: column;
    }

    h1 {
      margin-top: 0px;
      font-size: 1.25rem;
    }

    h2 {
      margin-top: 0px;
      margin-bottom: 0px;
      font-size: 1rem;
    }

    ul {
      margin-top: 0.2rem;
      margin-bottom: 0px;
      padding-left: 1.25rem;
    }

    .image-div {
      margin-top: 0.4rem;
      margin-bottom: 0.4rem;
    }

    .description-div {
      flex-grow: 1;
    }

    .close-button {
      position: absolute;
      right: 1.3rem;
      top: 1.3rem;
    }

    button {
      font-family: inherit;
      align-self: flex-end;
      width: min-content;
      height: min-content;
      font-size: 0.75rem;
      background: rgb(48, 40, 34);
      color: white;
      border-radius: 1rem;
      padding: 0.5rem 0.7rem;
      border: none;
    }

    video {
      display: block;
      /* Fixed demo-video size shared by every instruction card. */
      width: 20.25rem;
      height: auto;
      margin: 0 auto;
      max-width: 100%;
      aspect-ratio: 16/9;
    }

    p {
      margin-top: 0px;
      margin-bottom: 0px;
    }
  `}continueButtonClicked(){this.dispatchEvent(new ie)}closeButtonClicked(){this.dispatchEvent(new ne)}getHeaderContents(){return l` <h1>Welcome to XR Blocks!</h1> `}getImageContents(){return l``}getDescriptionContents(){return l``}render(){return l`
      <button class="close-button" @click=${this.closeButtonClicked}>X</button>
      <div class="header-div">${this.getHeaderContents()}</div>
      <div class="image-div">${this.getImageContents()}</div>
      <div class="description-div">${this.getDescriptionContents()}</div>
      <button type="button" @click=${this.continueButtonClicked}>
        ${this.continueButtonText}
      </button>
    `}};c([d({type:String})],I.prototype,"continueButtonText",void 0);I=c([v("xrblocks-simulator-instructions-card")],I);var At=class extends I{getHeaderContents(){return l`<h1>${this.customInstruction.header}</h1>`}getImageContents(){return this.customInstruction.videoSrc?l`
          <video playsinline autoplay muted loop>
            <source src=${this.customInstruction.videoSrc} type="video/webm" />
            Your browser does not support the video tag.
          </video>
        `:l``}getDescriptionContents(){return l`<p>${this.customInstruction.description}</p>`}render(){return super.render()}};c([d()],At.prototype,"customInstruction",void 0);At=c([v("xrblocks-simulator-custom-instruction")],At);var Se=q+"simulator/instructions/xr_blocks_simulator_hands.webm",te=class extends I{getImageContents(){return l`
      <video playsinline autoplay muted loop>
        <source src="${Se}" type="video/webm" />
        Your browser does not support the video tag.
      </video>
    `}getDescriptionContents(){return l`
      <h2>Hands Mode</h2>
      <p>
        Hands Mode allows for precise manipulation of virtual hands while
        navigating the environment.
      </p>
      <ul>
        <li>
          <strong>Move Around:</strong> Hold Left Shift and use the W, A, S, D
          keys to navigate.
        </li>
        <li><strong>Look Around:</strong> Right-click and drag the mouse.</li>
        <li><strong>Rotate Hand:</strong> Left-click and drag the mouse.</li>
        <li><strong>Move Hand:</strong> Use the W, A, S, D keys.</li>
        <li>
          <strong>Elevate Hand:</strong> Use the Q (up) and E (down) keys.
        </li>
        <li>
          <strong>Switch Active Hand:</strong> Press the T key to toggle between
          hands.
        </li>
        <li><strong>Simulate Pinch:</strong> Press the Spacebar.</li>
      </ul>
    `}};te=c([v("xrblocks-simulator-hands-instructions")],te);var we=q+"simulator/instructions/xr_blocks_simulator_navigation.webm",ee=class extends I{getImageContents(){return l`
      <video playsinline autoplay muted loop>
        <source src=${we} type="video/webm" />
        Your browser does not support the video tag.
      </video>
    `}getDescriptionContents(){return l`
      <h2>Navigation Mode</h2>
      <p>
        Press <strong>Left Shift</strong> to toggle Navigation Mode. In this
        mode, virtual hands appear and the mouse controls the camera view.
      </p>
      <ul>
        <li>
          <strong>Move Forward/Backward/Sideways:</strong> Use the W, A, S, D
          keys.
        </li>
        <li><strong>Move Up/Down:</strong> Use the Q and E keys.</li>
        <li><strong>Rotate Camera:</strong> Click and drag the mouse.</li>
      </ul>
    `}};ee=c([v("xrblocks-simulator-navigation-instructions")],ee);var Ee=q+"simulator/instructions/xr_blocks_simulator_user.webm",se=class extends I{getImageContents(){return l`
      <video playsinline autoplay muted loop>
        <source src=${Ee} type="video/webm" />
        Your browser does not support the video tag.
      </video>
    `}getDescriptionContents(){return l`
      <h2>User Mode</h2>
      <p>
        The simulator starts in <strong>User Mode</strong> by default. This mode
        is for moving the camera and interacting directly with scene objects.
      </p>
      <ul>
        <li>
          <strong>Move Forward/Backward/Sideways:</strong> Use the W, A, S, D
          keys.
        </li>
        <li><strong>Move Up/Down:</strong> Use the Q and E keys.</li>
        <li>
          <strong>Rotate Camera:</strong> Hold the right mouse button and drag.
        </li>
        <li>
          <strong>Scale a ModelViewer:</strong> Point at it and use the mouse
          wheel.
        </li>
        <li><strong>Select Object:</strong> Left-click the mouse.</li>
      </ul>
    `}};se=c([v("xrblocks-simulator-user-instructions")],se);var V=class extends g{static{this.styles=y`
    :host {
      background: #000000aa;
      position: absolute;
      top: 0;
      left: 0;
      display: flex;
      height: 100%;
      width: 100%;
      justify-content: center;
      align-items: center;
    }
  `}getSteps(){let t=this.customInstructions.length===0?"Close":"Continue";if(this.simulatorMode)switch(this.simulatorMode){case"User":case"Editor":case"PointerLock":return[l`<xrblocks-simulator-user-instructions
              .continueButtonText=${t}
            />`];case"Navigation":return[l`<xrblocks-simulator-navigation-instructions
              .continueButtonText=${t}
            />`];case"Hands":return[l`<xrblocks-simulator-hands-instructions
              .continueButtonText=${t}
            />`]}return[l`<xrblocks-simulator-user-instructions />`,l`<xrblocks-simulator-navigation-instructions />`,l`<xrblocks-simulator-hands-instructions
        .continueButtonText=${t}
      />`]}constructor(){super(),this.customInstructions=[],this.step=0,this.addEventListener(ie.type,this.continueButtonClicked.bind(this)),this.addEventListener(ne.type,this.closeInstructions.bind(this))}closeInstructions(){this.remove()}continueButtonClicked(){let t=this.getSteps();if(this.step+1>=t.length+this.customInstructions.length){this.closeInstructions();return}this.step++}render(){let t=this.getSteps();return this.step<t.length?t[this.step]:l`<xrblocks-simulator-custom-instruction
          .customInstruction=${this.customInstructions[this.step-t.length]}
        />`}};c([d()],V.prototype,"simulatorMode",void 0);c([d()],V.prototype,"customInstructions",void 0);c([d()],V.prototype,"step",void 0);V=c([v("xrblocks-simulator-instructions")],V);function ke(i){switch(i){case"Navigation":return[[{keys:["W","A","S","D"],label:"Move"}],[{keys:["Mouse"],label:"Click and drag to look around"}]];case"PointerLock":return[[{keys:["W","A","S","D"],label:"Move"}],[{keys:["Mouse"],label:"Click the screen, then move the mouse to look around"}]];case"Hands":return[[{keys:["W","A","S","D"],label:"Move hand"},{keys:["Shift","W","A","S","D"],label:"Move"}],[{keys:["Right Click"],label:"Look"},{keys:["Left Click"],label:"Rotate hand"}],[{keys:["Space"],label:"Pinch"},{keys:["T"],label:"Switch hand"}]];default:return[[{keys:["W","A","S","D"],label:"Move"}],[{keys:["Right Click"],label:"Drag to look around"},{keys:["Left Click"],label:"Select"}]]}}var at=class extends g{constructor(...t){super(...t),this.simulatorMode="User",this.visible=!1}static{this.styles=y`
    :host {
      position: fixed;
      bottom: 4.75rem;
      left: 50%;
      transform: translateX(-50%);
      z-index: 9999;
      pointer-events: none;
      user-select: none;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.65rem;
      font-family:
        system-ui,
        -apple-system,
        sans-serif;
      opacity: 0;
      transition: opacity 0.5s ease;
    }

    :host([visible]) {
      opacity: 1;
    }

    .row {
      display: flex;
      align-items: center;
      justify-content: center;
      flex-wrap: wrap;
      gap: 1.25rem;
    }

    .group {
      display: flex;
      align-items: center;
      gap: 0.6rem;
    }

    .keys {
      display: flex;
      align-items: center;
      gap: 0.35rem;
    }

    .key {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      box-sizing: border-box;
      min-width: 2rem;
      height: 2rem;
      padding: 0 0.55rem;
      border-radius: 0.45rem;
      border: 1.5px solid rgba(255, 255, 255, 0.85);
      background: rgba(0, 0, 0, 0.45);
      backdrop-filter: blur(4px);
      color: #fff;
      font-size: 0.85rem;
      font-weight: 600;
      line-height: 1;
      text-shadow: 0 1px 2px rgba(0, 0, 0, 0.6);
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.3);
    }

    .label {
      color: #fff;
      font-size: 1rem;
      font-weight: 600;
      letter-spacing: 0.01em;
      text-shadow: 0 1px 4px rgba(0, 0, 0, 0.85);
      white-space: nowrap;
    }
  `}renderGroup(t){return l`
      <div class="group">
        <div class="keys">
          ${t.keys.map(e=>l`<kbd class="key">${e}</kbd>`)}
        </div>
        <span class="label">${t.label}</span>
      </div>
    `}render(){let t=ke(this.simulatorMode);return l`
      ${t.map(e=>l`<div class="row">
            ${e.map(s=>this.renderGroup(s))}
          </div>`)}
    `}};c([d({type:String})],at.prototype,"simulatorMode",void 0);c([d({type:Boolean,reflect:!0})],at.prototype,"visible",void 0);at=c([v("xrblocks-simulator-overlay-instructions")],at);var Ce={0:"A",1:"B",2:"X",3:"Y",4:"LB",5:"RB",6:"LT",7:"RT",8:"Back",9:"Start",10:"L3",11:"R3",12:"D-Up",13:"D-Down",14:"D-Left",15:"D-Right"};function Pe(i){return Ce[i]??`Btn ${i}`}var F=class extends g{constructor(...t){super(...t),this.visible=!1,this._timer=null,this.controls={},this._flashMessage=""}static{this.styles=y`
    :host {
      position: fixed;
      top: 1.5rem;
      left: 50%;
      transform: translateX(-50%);
      z-index: 10000;
      pointer-events: none;
    }

    .toast {
      background: rgba(0, 0, 0, 0.85);
      color: #fff;
      border-radius: 1rem;
      padding: 1rem 1.5rem;
      font-family: system-ui, sans-serif;
      font-size: 0.9rem;
      backdrop-filter: blur(8px);
      opacity: 1;
      transition: opacity 0.4s ease-out;
      pointer-events: auto;
      cursor: pointer;
      max-width: 28rem;
    }

    .toast.hidden {
      opacity: 0;
    }

    h3 {
      margin: 0 0 0.5rem;
      font-size: 1rem;
      font-weight: 600;
    }

    .controls {
      display: grid;
      grid-template-columns: auto 1fr;
      gap: 0.2rem 0.8rem;
    }

    .key {
      font-weight: 600;
      color: #8cf;
      text-align: right;
    }

    .action {
      color: #ccc;
    }
  `}show(t,e=5e3){this.controls=t,this._flashMessage="",this.visible=!0,this._timer&&clearTimeout(this._timer),this._timer=setTimeout(()=>this.dismiss(),e)}flash(t,e=1500){this._flashMessage=t,this.controls={},this.visible=!0,this._timer&&clearTimeout(this._timer),this._timer=setTimeout(()=>this.dismiss(),e)}dismiss(){this.visible=!1,this._timer&&(clearTimeout(this._timer),this._timer=null)}render(){return this._flashMessage?l`
        <div
          class="toast ${this.visible?"":"hidden"}"
          @click=${this.dismiss}
        >
          <span class="action">${this._flashMessage}</span>
        </div>
      `:l`
      <div class="toast ${this.visible?"":"hidden"}" @click=${this.dismiss}>
        <h3>🎮 Gamepad Connected</h3>
        <div class="controls">
          ${Object.entries(this.controls).map(([t,e])=>l`
              <span class="key">${t}</span>
              <span class="action">${e}</span>
            `)}
        </div>
      </div>
    `}};c([d({type:Boolean})],F.prototype,"visible",void 0);c([d({type:Object})],F.prototype,"controls",void 0);c([d({type:String})],F.prototype,"_flashMessage",void 0);F=c([v("xrblocks-gamepad-toast")],F);var ae={select:"Select / Interact",cycleHandPoseLeft:"Previous Hand Pose",cycleHandPoseRight:"Next Hand Pose",cycleSimulatorMode:"Cycle Simulator Mode",toggleUI:"Toggle UI",toggleHand:"Swap Active Hand",moveUp:"Move Up",moveDown:"Move Down",openSettings:"Open Settings"},$t=Object.keys(ae).filter(i=>i!=="openSettings"),M=class extends g{constructor(...t){super(...t),this._listeningAction=null,this._bindingSnapshot={},this._focusedIndex=0,this._rafId=null,this._prevStickY=0,this._navPrevButtons=[]}static{this.styles=y`
    :host {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      z-index: 10001;
      display: flex;
      align-items: center;
      justify-content: center;
      pointer-events: none;
    }

    :host([hidden]) {
      display: none;
    }

    .backdrop {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.5);
      pointer-events: auto;
    }

    .panel {
      position: relative;
      background: rgba(20, 20, 30, 0.95);
      color: #fff;
      border-radius: 1rem;
      padding: 1.5rem;
      font-family: system-ui, sans-serif;
      min-width: 20rem;
      max-width: 28rem;
      backdrop-filter: blur(12px);
      pointer-events: auto;
      z-index: 1;
    }

    h2 {
      margin: 0 0 1rem;
      font-size: 1.1rem;
      font-weight: 600;
    }

    .binding-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0.5rem 0;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    }

    .binding-row:last-of-type {
      border-bottom: none;
    }

    .action-label {
      color: #ccc;
      font-size: 0.9rem;
    }

    .bind-btn {
      background: rgba(255, 255, 255, 0.1);
      border: 1px solid rgba(255, 255, 255, 0.2);
      color: #8cf;
      border-radius: 0.5rem;
      padding: 0.3rem 0.8rem;
      font-size: 0.85rem;
      cursor: pointer;
      min-width: 4rem;
      text-align: center;
      font-family: inherit;
    }

    .bind-btn:hover,
    .bind-btn.focused {
      background: rgba(255, 255, 255, 0.2);
      outline: 2px solid #8cf;
      outline-offset: 2px;
    }

    .bind-btn.listening {
      color: #fc4;
      border-color: #fc4;
      animation: pulse 1s infinite alternate;
    }

    @keyframes pulse {
      from {
        opacity: 0.6;
      }
      to {
        opacity: 1;
      }
    }

    .footer {
      display: flex;
      justify-content: space-between;
      margin-top: 1rem;
      gap: 0.5rem;
    }

    .footer button {
      background: rgba(255, 255, 255, 0.1);
      border: 1px solid rgba(255, 255, 255, 0.2);
      color: #fff;
      border-radius: 0.5rem;
      padding: 0.4rem 1rem;
      cursor: pointer;
      font-size: 0.85rem;
      font-family: inherit;
    }

    .footer button:hover,
    .footer button.focused {
      background: rgba(255, 255, 255, 0.2);
      outline: 2px solid #8cf;
      outline-offset: 2px;
    }

    .hint {
      margin-top: 0.75rem;
      font-size: 0.75rem;
      color: #888;
      text-align: center;
    }
  `}_navJustPressed(t,e){let s=t.activeGamepad?.buttons[e]?.pressed??!1,o=this._navPrevButtons[e]??!1;return s&&!o}_navUpdatePrev(t){let e=t.activeGamepad?.buttons;if(e)for(let s=0;s<e.length;s++)this._navPrevButtons[s]=e[s]?.pressed??!1}get _totalItems(){return $t.length+2}show(){this.hidden=!1,this._refreshSnapshot(),this._focusedIndex=0,this._prevStickY=0,this._navPrevButtons=[],this.gamepadController&&(this.gamepadController.menuActive=!0,this._navUpdatePrev(this.gamepadController)),this._startNavLoop()}hide(){this.hidden=!0,this._listeningAction&&(this.gamepadController?.cancelCapture(),this._listeningAction=null),this.gamepadController&&(this.gamepadController.menuActive=!1),this._stopNavLoop()}disconnectedCallback(){super.disconnectedCallback(),this._stopNavLoop(),this.gamepadController&&(this.gamepadController.menuActive=!1)}_startNavLoop(){if(this._rafId!==null)return;let t=()=>{this._rafId=requestAnimationFrame(t),this._pollNavigation()};this._rafId=requestAnimationFrame(t)}_stopNavLoop(){this._rafId!==null&&(cancelAnimationFrame(this._rafId),this._rafId=null)}_pollNavigation(){let t=this.gamepadController;if(!t||!t.userData.connected)return;if(this._listeningAction!==null){this._navUpdatePrev(t);return}let[,e]=t.getAxes(),s=.5;e<-.5&&this._prevStickY>=-.5?this._moveFocus(-1):e>s&&this._prevStickY<=s&&this._moveFocus(1),this._prevStickY=e,this._navJustPressed(t,12)&&this._moveFocus(-1),this._navJustPressed(t,13)&&this._moveFocus(1),this._navJustPressed(t,6)&&this._moveFocus(-1),this._navJustPressed(t,7)&&this._moveFocus(1),this._navJustPressed(t,0)&&this._activateFocused(),this._navJustPressed(t,1)&&this.hide();let o=this.bindings?.getBinding("openSettings")??-1;o>=0&&o!==0&&o!==1&&this._navJustPressed(t,o)&&this.hide(),this._navUpdatePrev(t)}_moveFocus(t){let e=this._totalItems-1;this._focusedIndex=Math.max(0,Math.min(e,this._focusedIndex+t))}_activateFocused(){let t=$t;this._focusedIndex<t.length?this._startListening(t[this._focusedIndex]):this._focusedIndex===t.length?this._resetDefaults():this.hide()}_refreshSnapshot(){this.bindings&&(this._bindingSnapshot={...this.bindings.getAllBindings()})}_startListening(t){this._listeningAction=t,this.gamepadController?.captureNextButtonPress(e=>{this.bindings?.setBinding(t,e),this._listeningAction=null,this._refreshSnapshot(),this.gamepadController&&this._navUpdatePrev(this.gamepadController)})}_resetDefaults(){this.bindings?.resetDefaults(),this._refreshSnapshot()}render(){let t=$t,e=t.length,s=t.length+1;return l`
      <div class="backdrop" @click=${this.hide}></div>
      <div class="panel">
        <h2>🎮 Gamepad Settings</h2>
        ${t.map((o,n)=>{let r=this._bindingSnapshot[o]??-1,h=this._listeningAction===o,a=this._focusedIndex===n;return l`
            <div class="binding-row">
              <span class="action-label">${ae[o]}</span>
              <button
                class="bind-btn ${h?"listening":""} ${a?"focused":""}"
                @click=${()=>h?null:this._startListening(o)}
              >
                ${h?"Press button...":r>=0?Pe(r):"Unbound"}
              </button>
            </div>
          `})}
        <div class="footer">
          <button
            class=${this._focusedIndex===e?"focused":""}
            @click=${this._resetDefaults}
          >
            Reset Defaults
          </button>
          <button
            class=${this._focusedIndex===s?"focused":""}
            @click=${this.hide}
          >
            Close
          </button>
        </div>
        <div class="hint">
          Stick / D-pad / LT-RT: Navigate · A: Select · B: Close
        </div>
      </div>
    `}};c([d({type:Object})],M.prototype,"bindings",void 0);c([d({type:Object})],M.prototype,"gamepadController",void 0);c([z()],M.prototype,"_listeningAction",void 0);c([z()],M.prototype,"_bindingSnapshot",void 0);c([z()],M.prototype,"_focusedIndex",void 0);M=c([v("xrblocks-gamepad-settings")],M);var lt=class extends g{constructor(...t){super(...t),this.posePanelRef=Qt(),this.handPose=Object.values(ct)[0],this.visible=!1}static{this.styles=y`
    :host {
      position: absolute;
      bottom: 0;
      left: 50%;
      font-family:
        system-ui,
        -apple-system,
        sans-serif;
      -webkit-transform: translateX(-50%);
      transform: translateX(-50%);
      max-width: calc(100% - 24rem);
      width: fit-content;
    }

    .hand-pose-panel {
      box-sizing: border-box;
      border: none;
      margin: 1rem 0px;
      border-radius: 5rem;
      background: rgba(0, 0, 0, 0.5);
      color: #fff;
      max-width: 100%;
      width: fit-content;
      height: 3rem;
      text-align: center;
      vertical-align: middle;
      padding-left: 1rem;
      padding-right: 1rem;
      white-space: nowrap;
      overflow-y: hidden;
      overflow-x: scroll;
    }

    .hand-pose-panel::-webkit-scrollbar {
      display: none;
    }

    .hand-pose-button {
      font-family: inherit;
      color: #ffffff44;
      font-size: 1.2em;
      line-height: 3rem;
      background: transparent;
      text-align: center;
      vertical-align: middle;
      border: none;
    }

    .hand-pose-button.selected {
      color: #ffffffff;
    }
  `}update(t){t.has("handPose")&&this.onHandPoseChanged(),super.update(t)}sendHandPoseRequest(t){this.dispatchEvent(new St(t))}getHandPoseButtons(){let t=[];for(let e of Object.values(ct)){let s=Ct[e],o={"hand-pose-button":!0,selected:this.handPose===e},n=()=>this.sendHandPoseRequest(e);t.push(l`
        <button
          class=${Jt(o)}
          @click=${n}
          data-pose=${e}
        >
          ${s}
        </button>
      `)}return t}onHandPoseChanged(){this.scrollToCurrentHandPose()}scrollToCurrentHandPose(){let t=this.posePanelRef.value;if(!t)return;let e=t.querySelector(`.hand-pose-button[data-pose=${this.handPose}]`);e&&e.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"})}render(){if(!this.visible)return l``;let t=this.getHandPoseButtons();return l`
      <div class="hand-pose-panel" ${Zt(this.posePanelRef)}>
        ${t}
      </div>
    `}};c([d({type:String})],lt.prototype,"handPose",void 0);c([d({type:Boolean})],lt.prototype,"visible",void 0);lt=c([v("xrblocks-simulator-hand-pose-panel")],lt);var b=class extends g{constructor(...t){super(...t),this.environments=[],this.activeEnvironmentIndex=0,this.simulatorMode="User",this.instructionsEnabled=!1,this.handPhysicsAvailable=!1,this.handPhysicsEnabled=!1,this.dayNightAvailable=!1,this.dayNightEnabled=!1,this.timeOfDay=0,this._isOpen=!1}static{this.styles=y`
    :host {
      position: fixed;
      bottom: 0;
      left: 0;
      z-index: 10000;
      font-family:
        system-ui,
        -apple-system,
        sans-serif;
    }

    button,
    select {
      font-family: inherit;
    }

    .settings-btn {
      border: none;
      margin: 1rem;
      width: 3rem;
      height: 3rem;
      border-radius: 5rem;
      background: rgba(0, 0, 0, 0.5);
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: background 0.2s ease;
    }

    .settings-btn:hover {
      background: rgba(0, 0, 0, 0.7);
    }

    .settings-btn svg {
      width: 1.5rem;
      height: 1.5rem;
      fill: currentColor;
      transition: transform 0.3s ease;
    }

    .settings-btn.open svg {
      transform: rotate(45deg);
    }

    .panel {
      position: absolute;
      bottom: 4.5rem;
      left: 1rem;
      background: rgba(0, 0, 0, 0.7);
      border: none;
      border-radius: 1.5rem;
      padding: 1.5rem;
      min-width: 16rem;
      color: #fff;
      opacity: 0;
      pointer-events: none;
      transform: translateY(10px);
      transition: all 0.3s ease;
      backdrop-filter: blur(8px);
    }

    .panel.open {
      opacity: 1;
      pointer-events: auto;
      transform: translateY(0);
    }

    h3 {
      margin: 0 0 1rem;
      font-size: 1.1rem;
      font-weight: 500;
      color: #fff;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      padding-bottom: 0.5rem;
    }

    .form-group {
      margin-bottom: 1rem;
      display: flex;
      flex-direction: column;
      gap: 0.4rem;
    }

    .form-group:last-of-type {
      margin-bottom: 0;
    }

    label {
      font-size: 0.85rem;
      color: #ccc;
    }

    .checkbox-label {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      cursor: pointer;
    }

    .checkbox-label:has(input:disabled) {
      cursor: not-allowed;
      opacity: 0.5;
    }

    input[type='checkbox'] {
      width: 1rem;
      height: 1rem;
      margin: 0;
      accent-color: #8ab4f8;
      cursor: inherit;
    }

    input[type='range'] {
      width: 100%;
      margin: 0;
      accent-color: #8ab4f8;
      cursor: pointer;
    }

    .time-labels {
      display: flex;
      justify-content: space-between;
      font-size: 0.75rem;
      color: #999;
    }

    select {
      appearance: none;
      -webkit-appearance: none;
      background: rgba(0, 0, 0, 0.5)
        url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23ffffff' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")
        no-repeat right 0.5rem center;
      background-size: 1rem;
      border: none;
      color: #fff;
      padding: 0.5rem 2.2rem 0.5rem 1.2rem;
      border-radius: 5rem;
      font-size: 0.9rem;
      outline: none;
      cursor: pointer;
    }

    select:hover,
    select:focus {
      background-color: rgba(0, 0, 0, 0.8);
    }

    option {
      background: #222;
      color: #fff;
    }

    .instructions-btn {
      background: rgba(255, 255, 255, 0.1);
      border: 1px solid rgba(255, 255, 255, 0.2);
      color: #fff;
      padding: 0.6rem 1.2rem;
      border-radius: 5rem;
      font-size: 0.9rem;
      font-weight: 500;
      cursor: pointer;
      transition:
        background-color 0.2s ease,
        border-color 0.2s ease;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      margin-top: 0.5rem;
    }

    .instructions-btn:hover {
      background: rgba(255, 255, 255, 0.2);
      border-color: rgba(255, 255, 255, 0.4);
    }

    .instructions-btn:active {
      background: rgba(255, 255, 255, 0.15);
    }
  `}_togglePanel(){this._isOpen=!this._isOpen}_onEnvironmentChange(t){let e=t.target,s=parseInt(e.value,10);this.activeEnvironmentIndex=s,this.dispatchEvent(new xt(s))}_onModeChange(t){let e=t.target.value;this.simulatorMode=e,this.dispatchEvent(new wt(e))}_onHandPhysicsChange(t){let e=t.target;this.handPhysicsEnabled=e.checked,this.dispatchEvent(new kt(this.handPhysicsEnabled))}_onDayNightChange(t){let e=t.target;this.dayNightEnabled=e.checked,e.checked||(this.timeOfDay=0),this.dispatchEvent(new It(this.dayNightEnabled))}_onTimeOfDayChange(t){let e=t.target;this.timeOfDay=parseFloat(e.value),this.dispatchEvent(new Pt(this.timeOfDay))}_onShowInstructions(){this._isOpen=!1,this.dispatchEvent(new Et(this.simulatorMode))}render(){return l`
      <button
        class="settings-btn ${this._isOpen?"open":""}"
        @click=${this._togglePanel}
        title="Simulator Settings"
      >
        <svg viewBox="0 0 24 24">
          <path
            d="M19.14,12.94c0.04-0.3,0.06-0.61,0.06-0.94c0-0.32-0.02-0.64-0.07-0.94l2.03-1.58c0.18-0.14,0.23-0.41,0.12-0.61 l-1.92-3.32c-0.12-0.22-0.37-0.29-0.59-0.22l-2.39,0.96c-0.5-0.38-1.03-0.7-1.62-0.94L14.4,2.81c-0.04-0.24-0.24-0.41-0.48-0.41 h-3.84c-0.24,0-0.43,0.17-0.47,0.41L9.25,5.35C8.66,5.59,8.12,5.92,7.63,6.29L5.24,5.33c-0.22-0.08-0.47,0-0.59,0.22L2.74,8.87 C2.62,9.08,2.66,9.34,2.86,9.48l2.03,1.58C4.84,11.36,4.8,11.69,4.8,12s0.02,0.64,0.07,0.94l-2.03,1.58 c-0.18,0.14-0.23,0.41-0.12,0.61l1.92,3.32c0.12,0.22,0.37,0.29,0.59,0.22l2.39-0.96c0.5,0.38,1.03,0.7,1.62,0.94l0.36,2.54 c0.05,0.24,0.24,0.41,0.48,0.41h3.84c0.24,0,0.44-0.17,0.47-0.41l0.36-2.54c0.59-0.24,1.13-0.56,1.62-0.94l2.39,0.96 c0.22,0.08,0.47,0,0.59-0.22l1.92-3.32c0.12-0.22,0.07-0.47-0.12-0.61L19.14,12.94z M12,15.6c-1.98,0-3.6-1.62-3.6-3.6 s1.62-3.6,3.6-3.6s3.6,1.62,3.6,3.6S13.98,15.6,12,15.6z"
          />
        </svg>
      </button>

      <div class="panel ${this._isOpen?"open":""}">
        <h3>Simulator Settings</h3>

        <div class="form-group">
          <label>AR Simulation Environment</label>
          <select @change=${this._onEnvironmentChange}>
            ${this.environments.map((t,e)=>l`
                <option
                  value=${e}
                  ?selected=${e===this.activeEnvironmentIndex}
                >
                  ${t.name??t.manifestPath.split("/").pop()}
                </option>
              `)}
          </select>
        </div>

        <div class="form-group">
          <label>Interaction Mode</label>
          <select @change=${this._onModeChange}>
            ${[{label:"User",value:"User"},{label:"Navigation",value:"Navigation"},{label:"Hands",value:"Hands"},{label:"Pointer Lock",value:"PointerLock"},{label:"Editor",value:"Editor"}].map(t=>l`
                <option
                  value=${t.value}
                  ?selected=${t.value===this.simulatorMode}
                >
                  ${t.label}
                </option>
              `)}
          </select>
        </div>

        ${this.dayNightAvailable?l`
              <div class="form-group">
                <label class="checkbox-label">
                  <span>Day / Night Lighting</span>
                  <input
                    type="checkbox"
                    .checked=${this.dayNightEnabled}
                    @change=${this._onDayNightChange}
                  />
                </label>
              </div>
              <div class="form-group">
                <label>Time of Day</label>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  .value=${String(this.timeOfDay)}
                  ?disabled=${!this.dayNightEnabled}
                  @input=${this._onTimeOfDayChange}
                />
                <div class="time-labels">
                  <span>Day</span>
                  <span>Night</span>
                </div>
              </div>
            `:""}

        <div class="form-group">
          <label class="checkbox-label">
            <span>Hand Physics</span>
            <input
              type="checkbox"
              .checked=${this.handPhysicsEnabled}
              ?disabled=${!this.handPhysicsAvailable}
              @change=${this._onHandPhysicsChange}
            />
          </label>
        </div>

        ${this.instructionsEnabled?l`
              <div class="form-group">
                <button
                  class="instructions-btn"
                  @click=${this._onShowInstructions}
                >
                  View Simulator Instructions
                </button>
              </div>
            `:""}
      </div>
    `}};c([d({type:Array})],b.prototype,"environments",void 0);c([d({type:Number})],b.prototype,"activeEnvironmentIndex",void 0);c([d({type:String})],b.prototype,"simulatorMode",void 0);c([d({type:Boolean})],b.prototype,"instructionsEnabled",void 0);c([d({type:Boolean})],b.prototype,"handPhysicsAvailable",void 0);c([d({type:Boolean})],b.prototype,"handPhysicsEnabled",void 0);c([d({type:Boolean})],b.prototype,"dayNightAvailable",void 0);c([d({type:Boolean})],b.prototype,"dayNightEnabled",void 0);c([d({type:Number})],b.prototype,"timeOfDay",void 0);c([z()],b.prototype,"_isOpen",void 0);b=c([v("xrblocks-simulator-settings")],b);
/*! Bundled license information:

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/lit-html.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-element/lit-element.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/is-server.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/decorators/custom-element.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/decorators/property.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/decorators/state.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directive.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directives/class-map.js:
  (**
   * @license
   * Copyright 2018 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directive-helpers.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/async-directive.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directives/ref.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
