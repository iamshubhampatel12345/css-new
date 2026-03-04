function ph(i,l){for(var o=0;o<l.length;o++){const m=l[o];if(typeof m!="string"&&!Array.isArray(m)){for(const c in m)if(c!=="default"&&!(c in i)){const h=Object.getOwnPropertyDescriptor(m,c);h&&Object.defineProperty(i,c,h.get?h:{enumerable:!0,get:()=>m[c]})}}}return Object.freeze(Object.defineProperty(i,Symbol.toStringTag,{value:"Module"}))}(function(){const l=document.createElement("link").relList;if(l&&l.supports&&l.supports("modulepreload"))return;for(const c of document.querySelectorAll('link[rel="modulepreload"]'))m(c);new MutationObserver(c=>{for(const h of c)if(h.type==="childList")for(const u of h.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&m(u)}).observe(document,{childList:!0,subtree:!0});function o(c){const h={};return c.integrity&&(h.integrity=c.integrity),c.referrerPolicy&&(h.referrerPolicy=c.referrerPolicy),c.crossOrigin==="use-credentials"?h.credentials="include":c.crossOrigin==="anonymous"?h.credentials="omit":h.credentials="same-origin",h}function m(c){if(c.ep)return;c.ep=!0;const h=o(c);fetch(c.href,h)}})();function fh(i){return i&&i.__esModule&&Object.prototype.hasOwnProperty.call(i,"default")?i.default:i}var xo={exports:{}},Xi={},mo={exports:{}},Te={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var xx;function gh(){if(xx)return Te;xx=1;var i=Symbol.for("react.element"),l=Symbol.for("react.portal"),o=Symbol.for("react.fragment"),m=Symbol.for("react.strict_mode"),c=Symbol.for("react.profiler"),h=Symbol.for("react.provider"),u=Symbol.for("react.context"),p=Symbol.for("react.forward_ref"),f=Symbol.for("react.suspense"),j=Symbol.for("react.memo"),N=Symbol.for("react.lazy"),v=Symbol.iterator;function P(z){return z===null||typeof z!="object"?null:(z=v&&z[v]||z["@@iterator"],typeof z=="function"?z:null)}var D={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},W=Object.assign,I={};function O(z,A,ue){this.props=z,this.context=A,this.refs=I,this.updater=ue||D}O.prototype.isReactComponent={},O.prototype.setState=function(z,A){if(typeof z!="object"&&typeof z!="function"&&z!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,z,A,"setState")},O.prototype.forceUpdate=function(z){this.updater.enqueueForceUpdate(this,z,"forceUpdate")};function Q(){}Q.prototype=O.prototype;function $(z,A,ue){this.props=z,this.context=A,this.refs=I,this.updater=ue||D}var K=$.prototype=new Q;K.constructor=$,W(K,O.prototype),K.isPureReactComponent=!0;var he=Array.isArray,ve=Object.prototype.hasOwnProperty,Ne={current:null},F={key:!0,ref:!0,__self:!0,__source:!0};function de(z,A,ue){var fe,pe={},ke=null,Ae=null;if(A!=null)for(fe in A.ref!==void 0&&(Ae=A.ref),A.key!==void 0&&(ke=""+A.key),A)ve.call(A,fe)&&!F.hasOwnProperty(fe)&&(pe[fe]=A[fe]);var Re=arguments.length-2;if(Re===1)pe.children=ue;else if(1<Re){for(var We=Array(Re),vt=0;vt<Re;vt++)We[vt]=arguments[vt+2];pe.children=We}if(z&&z.defaultProps)for(fe in Re=z.defaultProps,Re)pe[fe]===void 0&&(pe[fe]=Re[fe]);return{$$typeof:i,type:z,key:ke,ref:Ae,props:pe,_owner:Ne.current}}function ge(z,A){return{$$typeof:i,type:z.type,key:A,ref:z.ref,props:z.props,_owner:z._owner}}function Ce(z){return typeof z=="object"&&z!==null&&z.$$typeof===i}function De(z){var A={"=":"=0",":":"=2"};return"$"+z.replace(/[=:]/g,function(ue){return A[ue]})}var Oe=/\/+/g;function Ge(z,A){return typeof z=="object"&&z!==null&&z.key!=null?De(""+z.key):A.toString(36)}function Ie(z,A,ue,fe,pe){var ke=typeof z;(ke==="undefined"||ke==="boolean")&&(z=null);var Ae=!1;if(z===null)Ae=!0;else switch(ke){case"string":case"number":Ae=!0;break;case"object":switch(z.$$typeof){case i:case l:Ae=!0}}if(Ae)return Ae=z,pe=pe(Ae),z=fe===""?"."+Ge(Ae,0):fe,he(pe)?(ue="",z!=null&&(ue=z.replace(Oe,"$&/")+"/"),Ie(pe,A,ue,"",function(vt){return vt})):pe!=null&&(Ce(pe)&&(pe=ge(pe,ue+(!pe.key||Ae&&Ae.key===pe.key?"":(""+pe.key).replace(Oe,"$&/")+"/")+z)),A.push(pe)),1;if(Ae=0,fe=fe===""?".":fe+":",he(z))for(var Re=0;Re<z.length;Re++){ke=z[Re];var We=fe+Ge(ke,Re);Ae+=Ie(ke,A,ue,We,pe)}else if(We=P(z),typeof We=="function")for(z=We.call(z),Re=0;!(ke=z.next()).done;)ke=ke.value,We=fe+Ge(ke,Re++),Ae+=Ie(ke,A,ue,We,pe);else if(ke==="object")throw A=String(z),Error("Objects are not valid as a React child (found: "+(A==="[object Object]"?"object with keys {"+Object.keys(z).join(", ")+"}":A)+"). If you meant to render a collection of children, use an array instead.");return Ae}function Xe(z,A,ue){if(z==null)return z;var fe=[],pe=0;return Ie(z,fe,"","",function(ke){return A.call(ue,ke,pe++)}),fe}function ze(z){if(z._status===-1){var A=z._result;A=A(),A.then(function(ue){(z._status===0||z._status===-1)&&(z._status=1,z._result=ue)},function(ue){(z._status===0||z._status===-1)&&(z._status=2,z._result=ue)}),z._status===-1&&(z._status=0,z._result=A)}if(z._status===1)return z._result.default;throw z._result}var ye={current:null},H={transition:null},te={ReactCurrentDispatcher:ye,ReactCurrentBatchConfig:H,ReactCurrentOwner:Ne};function X(){throw Error("act(...) is not supported in production builds of React.")}return Te.Children={map:Xe,forEach:function(z,A,ue){Xe(z,function(){A.apply(this,arguments)},ue)},count:function(z){var A=0;return Xe(z,function(){A++}),A},toArray:function(z){return Xe(z,function(A){return A})||[]},only:function(z){if(!Ce(z))throw Error("React.Children.only expected to receive a single React element child.");return z}},Te.Component=O,Te.Fragment=o,Te.Profiler=c,Te.PureComponent=$,Te.StrictMode=m,Te.Suspense=f,Te.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=te,Te.act=X,Te.cloneElement=function(z,A,ue){if(z==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+z+".");var fe=W({},z.props),pe=z.key,ke=z.ref,Ae=z._owner;if(A!=null){if(A.ref!==void 0&&(ke=A.ref,Ae=Ne.current),A.key!==void 0&&(pe=""+A.key),z.type&&z.type.defaultProps)var Re=z.type.defaultProps;for(We in A)ve.call(A,We)&&!F.hasOwnProperty(We)&&(fe[We]=A[We]===void 0&&Re!==void 0?Re[We]:A[We])}var We=arguments.length-2;if(We===1)fe.children=ue;else if(1<We){Re=Array(We);for(var vt=0;vt<We;vt++)Re[vt]=arguments[vt+2];fe.children=Re}return{$$typeof:i,type:z.type,key:pe,ref:ke,props:fe,_owner:Ae}},Te.createContext=function(z){return z={$$typeof:u,_currentValue:z,_currentValue2:z,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},z.Provider={$$typeof:h,_context:z},z.Consumer=z},Te.createElement=de,Te.createFactory=function(z){var A=de.bind(null,z);return A.type=z,A},Te.createRef=function(){return{current:null}},Te.forwardRef=function(z){return{$$typeof:p,render:z}},Te.isValidElement=Ce,Te.lazy=function(z){return{$$typeof:N,_payload:{_status:-1,_result:z},_init:ze}},Te.memo=function(z,A){return{$$typeof:j,type:z,compare:A===void 0?null:A}},Te.startTransition=function(z){var A=H.transition;H.transition={};try{z()}finally{H.transition=A}},Te.unstable_act=X,Te.useCallback=function(z,A){return ye.current.useCallback(z,A)},Te.useContext=function(z){return ye.current.useContext(z)},Te.useDebugValue=function(){},Te.useDeferredValue=function(z){return ye.current.useDeferredValue(z)},Te.useEffect=function(z,A){return ye.current.useEffect(z,A)},Te.useId=function(){return ye.current.useId()},Te.useImperativeHandle=function(z,A,ue){return ye.current.useImperativeHandle(z,A,ue)},Te.useInsertionEffect=function(z,A){return ye.current.useInsertionEffect(z,A)},Te.useLayoutEffect=function(z,A){return ye.current.useLayoutEffect(z,A)},Te.useMemo=function(z,A){return ye.current.useMemo(z,A)},Te.useReducer=function(z,A,ue){return ye.current.useReducer(z,A,ue)},Te.useRef=function(z){return ye.current.useRef(z)},Te.useState=function(z){return ye.current.useState(z)},Te.useSyncExternalStore=function(z,A,ue){return ye.current.useSyncExternalStore(z,A,ue)},Te.useTransition=function(){return ye.current.useTransition()},Te.version="18.3.1",Te}var mx;function Eo(){return mx||(mx=1,mo.exports=gh()),mo.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var hx;function bh(){if(hx)return Xi;hx=1;var i=Eo(),l=Symbol.for("react.element"),o=Symbol.for("react.fragment"),m=Object.prototype.hasOwnProperty,c=i.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,h={key:!0,ref:!0,__self:!0,__source:!0};function u(p,f,j){var N,v={},P=null,D=null;j!==void 0&&(P=""+j),f.key!==void 0&&(P=""+f.key),f.ref!==void 0&&(D=f.ref);for(N in f)m.call(f,N)&&!h.hasOwnProperty(N)&&(v[N]=f[N]);if(p&&p.defaultProps)for(N in f=p.defaultProps,f)v[N]===void 0&&(v[N]=f[N]);return{$$typeof:l,type:p,key:P,ref:D,props:v,_owner:c.current}}return Xi.Fragment=o,Xi.jsx=u,Xi.jsxs=u,Xi}var ux;function jh(){return ux||(ux=1,xo.exports=bh()),xo.exports}var e=jh(),va={},ho={exports:{}},Pt={},uo={exports:{}},po={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var px;function vh(){return px||(px=1,(function(i){function l(H,te){var X=H.length;H.push(te);e:for(;0<X;){var z=X-1>>>1,A=H[z];if(0<c(A,te))H[z]=te,H[X]=A,X=z;else break e}}function o(H){return H.length===0?null:H[0]}function m(H){if(H.length===0)return null;var te=H[0],X=H.pop();if(X!==te){H[0]=X;e:for(var z=0,A=H.length,ue=A>>>1;z<ue;){var fe=2*(z+1)-1,pe=H[fe],ke=fe+1,Ae=H[ke];if(0>c(pe,X))ke<A&&0>c(Ae,pe)?(H[z]=Ae,H[ke]=X,z=ke):(H[z]=pe,H[fe]=X,z=fe);else if(ke<A&&0>c(Ae,X))H[z]=Ae,H[ke]=X,z=ke;else break e}}return te}function c(H,te){var X=H.sortIndex-te.sortIndex;return X!==0?X:H.id-te.id}if(typeof performance=="object"&&typeof performance.now=="function"){var h=performance;i.unstable_now=function(){return h.now()}}else{var u=Date,p=u.now();i.unstable_now=function(){return u.now()-p}}var f=[],j=[],N=1,v=null,P=3,D=!1,W=!1,I=!1,O=typeof setTimeout=="function"?setTimeout:null,Q=typeof clearTimeout=="function"?clearTimeout:null,$=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function K(H){for(var te=o(j);te!==null;){if(te.callback===null)m(j);else if(te.startTime<=H)m(j),te.sortIndex=te.expirationTime,l(f,te);else break;te=o(j)}}function he(H){if(I=!1,K(H),!W)if(o(f)!==null)W=!0,ze(ve);else{var te=o(j);te!==null&&ye(he,te.startTime-H)}}function ve(H,te){W=!1,I&&(I=!1,Q(de),de=-1),D=!0;var X=P;try{for(K(te),v=o(f);v!==null&&(!(v.expirationTime>te)||H&&!De());){var z=v.callback;if(typeof z=="function"){v.callback=null,P=v.priorityLevel;var A=z(v.expirationTime<=te);te=i.unstable_now(),typeof A=="function"?v.callback=A:v===o(f)&&m(f),K(te)}else m(f);v=o(f)}if(v!==null)var ue=!0;else{var fe=o(j);fe!==null&&ye(he,fe.startTime-te),ue=!1}return ue}finally{v=null,P=X,D=!1}}var Ne=!1,F=null,de=-1,ge=5,Ce=-1;function De(){return!(i.unstable_now()-Ce<ge)}function Oe(){if(F!==null){var H=i.unstable_now();Ce=H;var te=!0;try{te=F(!0,H)}finally{te?Ge():(Ne=!1,F=null)}}else Ne=!1}var Ge;if(typeof $=="function")Ge=function(){$(Oe)};else if(typeof MessageChannel<"u"){var Ie=new MessageChannel,Xe=Ie.port2;Ie.port1.onmessage=Oe,Ge=function(){Xe.postMessage(null)}}else Ge=function(){O(Oe,0)};function ze(H){F=H,Ne||(Ne=!0,Ge())}function ye(H,te){de=O(function(){H(i.unstable_now())},te)}i.unstable_IdlePriority=5,i.unstable_ImmediatePriority=1,i.unstable_LowPriority=4,i.unstable_NormalPriority=3,i.unstable_Profiling=null,i.unstable_UserBlockingPriority=2,i.unstable_cancelCallback=function(H){H.callback=null},i.unstable_continueExecution=function(){W||D||(W=!0,ze(ve))},i.unstable_forceFrameRate=function(H){0>H||125<H?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):ge=0<H?Math.floor(1e3/H):5},i.unstable_getCurrentPriorityLevel=function(){return P},i.unstable_getFirstCallbackNode=function(){return o(f)},i.unstable_next=function(H){switch(P){case 1:case 2:case 3:var te=3;break;default:te=P}var X=P;P=te;try{return H()}finally{P=X}},i.unstable_pauseExecution=function(){},i.unstable_requestPaint=function(){},i.unstable_runWithPriority=function(H,te){switch(H){case 1:case 2:case 3:case 4:case 5:break;default:H=3}var X=P;P=H;try{return te()}finally{P=X}},i.unstable_scheduleCallback=function(H,te,X){var z=i.unstable_now();switch(typeof X=="object"&&X!==null?(X=X.delay,X=typeof X=="number"&&0<X?z+X:z):X=z,H){case 1:var A=-1;break;case 2:A=250;break;case 5:A=1073741823;break;case 4:A=1e4;break;default:A=5e3}return A=X+A,H={id:N++,callback:te,priorityLevel:H,startTime:X,expirationTime:A,sortIndex:-1},X>z?(H.sortIndex=X,l(j,H),o(f)===null&&H===o(j)&&(I?(Q(de),de=-1):I=!0,ye(he,X-z))):(H.sortIndex=A,l(f,H),W||D||(W=!0,ze(ve))),H},i.unstable_shouldYield=De,i.unstable_wrapCallback=function(H){var te=P;return function(){var X=P;P=te;try{return H.apply(this,arguments)}finally{P=X}}}})(po)),po}var fx;function yh(){return fx||(fx=1,uo.exports=vh()),uo.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var gx;function kh(){if(gx)return Pt;gx=1;var i=Eo(),l=yh();function o(t){for(var r="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)r+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+r+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var m=new Set,c={};function h(t,r){u(t,r),u(t+"Capture",r)}function u(t,r){for(c[t]=r,t=0;t<r.length;t++)m.add(r[t])}var p=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),f=Object.prototype.hasOwnProperty,j=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,N={},v={};function P(t){return f.call(v,t)?!0:f.call(N,t)?!1:j.test(t)?v[t]=!0:(N[t]=!0,!1)}function D(t,r,n,s){if(n!==null&&n.type===0)return!1;switch(typeof r){case"function":case"symbol":return!0;case"boolean":return s?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function W(t,r,n,s){if(r===null||typeof r>"u"||D(t,r,n,s))return!0;if(s)return!1;if(n!==null)switch(n.type){case 3:return!r;case 4:return r===!1;case 5:return isNaN(r);case 6:return isNaN(r)||1>r}return!1}function I(t,r,n,s,a,d,x){this.acceptsBooleans=r===2||r===3||r===4,this.attributeName=s,this.attributeNamespace=a,this.mustUseProperty=n,this.propertyName=t,this.type=r,this.sanitizeURL=d,this.removeEmptyString=x}var O={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){O[t]=new I(t,0,!1,t,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var r=t[0];O[r]=new I(r,1,!1,t[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(t){O[t]=new I(t,2,!1,t.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){O[t]=new I(t,2,!1,t,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){O[t]=new I(t,3,!1,t.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(t){O[t]=new I(t,3,!0,t,null,!1,!1)}),["capture","download"].forEach(function(t){O[t]=new I(t,4,!1,t,null,!1,!1)}),["cols","rows","size","span"].forEach(function(t){O[t]=new I(t,6,!1,t,null,!1,!1)}),["rowSpan","start"].forEach(function(t){O[t]=new I(t,5,!1,t.toLowerCase(),null,!1,!1)});var Q=/[\-:]([a-z])/g;function $(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var r=t.replace(Q,$);O[r]=new I(r,1,!1,t,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var r=t.replace(Q,$);O[r]=new I(r,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(t){var r=t.replace(Q,$);O[r]=new I(r,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(t){O[t]=new I(t,1,!1,t.toLowerCase(),null,!1,!1)}),O.xlinkHref=new I("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(t){O[t]=new I(t,1,!1,t.toLowerCase(),null,!0,!0)});function K(t,r,n,s){var a=O.hasOwnProperty(r)?O[r]:null;(a!==null?a.type!==0:s||!(2<r.length)||r[0]!=="o"&&r[0]!=="O"||r[1]!=="n"&&r[1]!=="N")&&(W(r,n,a,s)&&(n=null),s||a===null?P(r)&&(n===null?t.removeAttribute(r):t.setAttribute(r,""+n)):a.mustUseProperty?t[a.propertyName]=n===null?a.type===3?!1:"":n:(r=a.attributeName,s=a.attributeNamespace,n===null?t.removeAttribute(r):(a=a.type,n=a===3||a===4&&n===!0?"":""+n,s?t.setAttributeNS(s,r,n):t.setAttribute(r,n))))}var he=i.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,ve=Symbol.for("react.element"),Ne=Symbol.for("react.portal"),F=Symbol.for("react.fragment"),de=Symbol.for("react.strict_mode"),ge=Symbol.for("react.profiler"),Ce=Symbol.for("react.provider"),De=Symbol.for("react.context"),Oe=Symbol.for("react.forward_ref"),Ge=Symbol.for("react.suspense"),Ie=Symbol.for("react.suspense_list"),Xe=Symbol.for("react.memo"),ze=Symbol.for("react.lazy"),ye=Symbol.for("react.offscreen"),H=Symbol.iterator;function te(t){return t===null||typeof t!="object"?null:(t=H&&t[H]||t["@@iterator"],typeof t=="function"?t:null)}var X=Object.assign,z;function A(t){if(z===void 0)try{throw Error()}catch(n){var r=n.stack.trim().match(/\n( *(at )?)/);z=r&&r[1]||""}return`
`+z+t}var ue=!1;function fe(t,r){if(!t||ue)return"";ue=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(r)if(r=function(){throw Error()},Object.defineProperty(r.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(r,[])}catch(L){var s=L}Reflect.construct(t,[],r)}else{try{r.call()}catch(L){s=L}t.call(r.prototype)}else{try{throw Error()}catch(L){s=L}t()}}catch(L){if(L&&s&&typeof L.stack=="string"){for(var a=L.stack.split(`
`),d=s.stack.split(`
`),x=a.length-1,g=d.length-1;1<=x&&0<=g&&a[x]!==d[g];)g--;for(;1<=x&&0<=g;x--,g--)if(a[x]!==d[g]){if(x!==1||g!==1)do if(x--,g--,0>g||a[x]!==d[g]){var y=`
`+a[x].replace(" at new "," at ");return t.displayName&&y.includes("<anonymous>")&&(y=y.replace("<anonymous>",t.displayName)),y}while(1<=x&&0<=g);break}}}finally{ue=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?A(t):""}function pe(t){switch(t.tag){case 5:return A(t.type);case 16:return A("Lazy");case 13:return A("Suspense");case 19:return A("SuspenseList");case 0:case 2:case 15:return t=fe(t.type,!1),t;case 11:return t=fe(t.type.render,!1),t;case 1:return t=fe(t.type,!0),t;default:return""}}function ke(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case F:return"Fragment";case Ne:return"Portal";case ge:return"Profiler";case de:return"StrictMode";case Ge:return"Suspense";case Ie:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case De:return(t.displayName||"Context")+".Consumer";case Ce:return(t._context.displayName||"Context")+".Provider";case Oe:var r=t.render;return t=t.displayName,t||(t=r.displayName||r.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Xe:return r=t.displayName||null,r!==null?r:ke(t.type)||"Memo";case ze:r=t._payload,t=t._init;try{return ke(t(r))}catch{}}return null}function Ae(t){var r=t.type;switch(t.tag){case 24:return"Cache";case 9:return(r.displayName||"Context")+".Consumer";case 10:return(r._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=r.render,t=t.displayName||t.name||"",r.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return r;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ke(r);case 8:return r===de?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof r=="function")return r.displayName||r.name||null;if(typeof r=="string")return r}return null}function Re(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function We(t){var r=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(r==="checkbox"||r==="radio")}function vt(t){var r=We(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,r),s=""+t[r];if(!t.hasOwnProperty(r)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var a=n.get,d=n.set;return Object.defineProperty(t,r,{configurable:!0,get:function(){return a.call(this)},set:function(x){s=""+x,d.call(this,x)}}),Object.defineProperty(t,r,{enumerable:n.enumerable}),{getValue:function(){return s},setValue:function(x){s=""+x},stopTracking:function(){t._valueTracker=null,delete t[r]}}}}function Pn(t){t._valueTracker||(t._valueTracker=vt(t))}function at(t){if(!t)return!1;var r=t._valueTracker;if(!r)return!0;var n=r.getValue(),s="";return t&&(s=We(t)?t.checked?"true":"false":t.value),t=s,t!==n?(r.setValue(t),!0):!1}function Qt(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Mn(t,r){var n=r.checked;return X({},r,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function ms(t,r){var n=r.defaultValue==null?"":r.defaultValue,s=r.checked!=null?r.checked:r.defaultChecked;n=Re(r.value!=null?r.value:n),t._wrapperState={initialChecked:s,initialValue:n,controlled:r.type==="checkbox"||r.type==="radio"?r.checked!=null:r.value!=null}}function nr(t,r){r=r.checked,r!=null&&K(t,"checked",r,!1)}function oi(t,r){nr(t,r);var n=Re(r.value),s=r.type;if(n!=null)s==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(s==="submit"||s==="reset"){t.removeAttribute("value");return}r.hasOwnProperty("value")?Dn(t,r.type,n):r.hasOwnProperty("defaultValue")&&Dn(t,r.type,Re(r.defaultValue)),r.checked==null&&r.defaultChecked!=null&&(t.defaultChecked=!!r.defaultChecked)}function hs(t,r,n){if(r.hasOwnProperty("value")||r.hasOwnProperty("defaultValue")){var s=r.type;if(!(s!=="submit"&&s!=="reset"||r.value!==void 0&&r.value!==null))return;r=""+t._wrapperState.initialValue,n||r===t.value||(t.value=r),t.defaultValue=r}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function Dn(t,r,n){(r!=="number"||Qt(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var ln=Array.isArray;function Cr(t,r,n,s){if(t=t.options,r){r={};for(var a=0;a<n.length;a++)r["$"+n[a]]=!0;for(n=0;n<t.length;n++)a=r.hasOwnProperty("$"+t[n].value),t[n].selected!==a&&(t[n].selected=a),a&&s&&(t[n].defaultSelected=!0)}else{for(n=""+Re(n),r=null,a=0;a<t.length;a++){if(t[a].value===n){t[a].selected=!0,s&&(t[a].defaultSelected=!0);return}r!==null||t[a].disabled||(r=t[a])}r!==null&&(r.selected=!0)}}function di(t,r){if(r.dangerouslySetInnerHTML!=null)throw Error(o(91));return X({},r,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function us(t,r){var n=r.value;if(n==null){if(n=r.children,r=r.defaultValue,n!=null){if(r!=null)throw Error(o(92));if(ln(n)){if(1<n.length)throw Error(o(93));n=n[0]}r=n}r==null&&(r=""),n=r}t._wrapperState={initialValue:Re(n)}}function ir(t,r){var n=Re(r.value),s=Re(r.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),r.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),s!=null&&(t.defaultValue=""+s)}function Tr(t){var r=t.textContent;r===t._wrapperState.initialValue&&r!==""&&r!==null&&(t.value=r)}function ci(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function on(t,r){return t==null||t==="http://www.w3.org/1999/xhtml"?ci(r):t==="http://www.w3.org/2000/svg"&&r==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var zt,Bt=(function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(r,n,s,a){MSApp.execUnsafeLocalFunction(function(){return t(r,n,s,a)})}:t})(function(t,r){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=r;else{for(zt=zt||document.createElement("div"),zt.innerHTML="<svg>"+r.valueOf().toString()+"</svg>",r=zt.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;r.firstChild;)t.appendChild(r.firstChild)}});function Er(t,r){if(r){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=r;return}}t.textContent=r}var dn={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},xi=["Webkit","ms","Moz","O"];Object.keys(dn).forEach(function(t){xi.forEach(function(r){r=r+t.charAt(0).toUpperCase()+t.substring(1),dn[r]=dn[t]})});function ps(t,r,n){return r==null||typeof r=="boolean"||r===""?"":n||typeof r!="number"||r===0||dn.hasOwnProperty(t)&&dn[t]?(""+r).trim():r+"px"}function Ot(t,r){t=t.style;for(var n in r)if(r.hasOwnProperty(n)){var s=n.indexOf("--")===0,a=ps(n,r[n],s);n==="float"&&(n="cssFloat"),s?t.setProperty(n,a):t[n]=a}}var fs=X({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Ln(t,r){if(r){if(fs[t]&&(r.children!=null||r.dangerouslySetInnerHTML!=null))throw Error(o(137,t));if(r.dangerouslySetInnerHTML!=null){if(r.children!=null)throw Error(o(60));if(typeof r.dangerouslySetInnerHTML!="object"||!("__html"in r.dangerouslySetInnerHTML))throw Error(o(61))}if(r.style!=null&&typeof r.style!="object")throw Error(o(62))}}function Fn(t,r){if(t.indexOf("-")===-1)return typeof r.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var mi=null;function In(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Rr=null,ur=null,sr=null;function gs(t){if(t=Li(t)){if(typeof Rr!="function")throw Error(o(280));var r=t.stateNode;r&&(r=Fs(r),Rr(t.stateNode,t.type,r))}}function hi(t){ur?sr?sr.push(t):sr=[t]:ur=t}function bs(){if(ur){var t=ur,r=sr;if(sr=ur=null,gs(t),r)for(t=0;t<r.length;t++)gs(r[t])}}function ui(t,r){return t(r)}function cn(){}var Pr=!1;function pi(t,r,n){if(Pr)return t(r,n);Pr=!0;try{return ui(t,r,n)}finally{Pr=!1,(ur!==null||sr!==null)&&(cn(),bs())}}function xn(t,r){var n=t.stateNode;if(n===null)return null;var s=Fs(n);if(s===null)return null;n=s[r];e:switch(r){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(t=t.type,s=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!s;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(o(231,r,typeof n));return n}var fi=!1;if(p)try{var b={};Object.defineProperty(b,"passive",{get:function(){fi=!0}}),window.addEventListener("test",b,b),window.removeEventListener("test",b,b)}catch{fi=!1}function S(t,r,n,s,a,d,x,g,y){var L=Array.prototype.slice.call(arguments,3);try{r.apply(n,L)}catch(U){this.onError(U)}}var R=!1,_=null,Y=!1,ae=null,ce={onError:function(t){R=!0,_=t}};function Z(t,r,n,s,a,d,x,g,y){R=!1,_=null,S.apply(ce,arguments)}function re(t,r,n,s,a,d,x,g,y){if(Z.apply(this,arguments),R){if(R){var L=_;R=!1,_=null}else throw Error(o(198));Y||(Y=!0,ae=L)}}function ie(t){var r=t,n=t;if(t.alternate)for(;r.return;)r=r.return;else{t=r;do r=t,(r.flags&4098)!==0&&(n=r.return),t=r.return;while(t)}return r.tag===3?n:null}function je(t){if(t.tag===13){var r=t.memoizedState;if(r===null&&(t=t.alternate,t!==null&&(r=t.memoizedState)),r!==null)return r.dehydrated}return null}function oe(t){if(ie(t)!==t)throw Error(o(188))}function we(t){var r=t.alternate;if(!r){if(r=ie(t),r===null)throw Error(o(188));return r!==t?null:t}for(var n=t,s=r;;){var a=n.return;if(a===null)break;var d=a.alternate;if(d===null){if(s=a.return,s!==null){n=s;continue}break}if(a.child===d.child){for(d=a.child;d;){if(d===n)return oe(a),t;if(d===s)return oe(a),r;d=d.sibling}throw Error(o(188))}if(n.return!==s.return)n=a,s=d;else{for(var x=!1,g=a.child;g;){if(g===n){x=!0,n=a,s=d;break}if(g===s){x=!0,s=a,n=d;break}g=g.sibling}if(!x){for(g=d.child;g;){if(g===n){x=!0,n=d,s=a;break}if(g===s){x=!0,s=d,n=a;break}g=g.sibling}if(!x)throw Error(o(189))}}if(n.alternate!==s)throw Error(o(190))}if(n.tag!==3)throw Error(o(188));return n.stateNode.current===n?t:r}function Pe(t){return t=we(t),t!==null?nt(t):null}function nt(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var r=nt(t);if(r!==null)return r;t=t.sibling}return null}var tt=l.unstable_scheduleCallback,dt=l.unstable_cancelCallback,Be=l.unstable_shouldYield,Nt=l.unstable_requestPaint,_e=l.unstable_now,mn=l.unstable_getCurrentPriorityLevel,_t=l.unstable_ImmediatePriority,Mt=l.unstable_UserBlockingPriority,Mr=l.unstable_NormalPriority,hn=l.unstable_LowPriority,ar=l.unstable_IdlePriority,pr=null,yt=null;function Me(t){if(yt&&typeof yt.onCommitFiberRoot=="function")try{yt.onCommitFiberRoot(pr,t,void 0,(t.current.flags&128)===128)}catch{}}var He=Math.clz32?Math.clz32:Qe,Dr=Math.log,fr=Math.LN2;function Qe(t){return t>>>=0,t===0?32:31-(Dr(t)/fr|0)|0}var gr=64,un=4194304;function pn(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function js(t,r){var n=t.pendingLanes;if(n===0)return 0;var s=0,a=t.suspendedLanes,d=t.pingedLanes,x=n&268435455;if(x!==0){var g=x&~a;g!==0?s=pn(g):(d&=x,d!==0&&(s=pn(d)))}else x=n&~a,x!==0?s=pn(x):d!==0&&(s=pn(d));if(s===0)return 0;if(r!==0&&r!==s&&(r&a)===0&&(a=s&-s,d=r&-r,a>=d||a===16&&(d&4194240)!==0))return r;if((s&4)!==0&&(s|=n&16),r=t.entangledLanes,r!==0)for(t=t.entanglements,r&=s;0<r;)n=31-He(r),a=1<<n,s|=t[n],r&=~a;return s}function L0(t,r){switch(t){case 1:case 2:case 4:return r+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return r+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function F0(t,r){for(var n=t.suspendedLanes,s=t.pingedLanes,a=t.expirationTimes,d=t.pendingLanes;0<d;){var x=31-He(d),g=1<<x,y=a[x];y===-1?((g&n)===0||(g&s)!==0)&&(a[x]=L0(g,r)):y<=r&&(t.expiredLanes|=g),d&=~g}}function Pa(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Ho(){var t=gr;return gr<<=1,(gr&4194240)===0&&(gr=64),t}function Ma(t){for(var r=[],n=0;31>n;n++)r.push(t);return r}function gi(t,r,n){t.pendingLanes|=r,r!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,r=31-He(r),t[r]=n}function I0(t,r){var n=t.pendingLanes&~r;t.pendingLanes=r,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=r,t.mutableReadLanes&=r,t.entangledLanes&=r,r=t.entanglements;var s=t.eventTimes;for(t=t.expirationTimes;0<n;){var a=31-He(n),d=1<<a;r[a]=0,s[a]=-1,t[a]=-1,n&=~d}}function Da(t,r){var n=t.entangledLanes|=r;for(t=t.entanglements;n;){var s=31-He(n),a=1<<s;a&r|t[s]&r&&(t[s]|=r),n&=~a}}var Ue=0;function Wo(t){return t&=-t,1<t?4<t?(t&268435455)!==0?16:536870912:4:1}var Vo,La,$o,Go,qo,Fa=!1,vs=[],Lr=null,Fr=null,Ir=null,bi=new Map,ji=new Map,Ar=[],A0="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Yo(t,r){switch(t){case"focusin":case"focusout":Lr=null;break;case"dragenter":case"dragleave":Fr=null;break;case"mouseover":case"mouseout":Ir=null;break;case"pointerover":case"pointerout":bi.delete(r.pointerId);break;case"gotpointercapture":case"lostpointercapture":ji.delete(r.pointerId)}}function vi(t,r,n,s,a,d){return t===null||t.nativeEvent!==d?(t={blockedOn:r,domEventName:n,eventSystemFlags:s,nativeEvent:d,targetContainers:[a]},r!==null&&(r=Li(r),r!==null&&La(r)),t):(t.eventSystemFlags|=s,r=t.targetContainers,a!==null&&r.indexOf(a)===-1&&r.push(a),t)}function B0(t,r,n,s,a){switch(r){case"focusin":return Lr=vi(Lr,t,r,n,s,a),!0;case"dragenter":return Fr=vi(Fr,t,r,n,s,a),!0;case"mouseover":return Ir=vi(Ir,t,r,n,s,a),!0;case"pointerover":var d=a.pointerId;return bi.set(d,vi(bi.get(d)||null,t,r,n,s,a)),!0;case"gotpointercapture":return d=a.pointerId,ji.set(d,vi(ji.get(d)||null,t,r,n,s,a)),!0}return!1}function Xo(t){var r=fn(t.target);if(r!==null){var n=ie(r);if(n!==null){if(r=n.tag,r===13){if(r=je(n),r!==null){t.blockedOn=r,qo(t.priority,function(){$o(n)});return}}else if(r===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function ys(t){if(t.blockedOn!==null)return!1;for(var r=t.targetContainers;0<r.length;){var n=Aa(t.domEventName,t.eventSystemFlags,r[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var s=new n.constructor(n.type,n);mi=s,n.target.dispatchEvent(s),mi=null}else return r=Li(n),r!==null&&La(r),t.blockedOn=n,!1;r.shift()}return!0}function Qo(t,r,n){ys(t)&&n.delete(r)}function O0(){Fa=!1,Lr!==null&&ys(Lr)&&(Lr=null),Fr!==null&&ys(Fr)&&(Fr=null),Ir!==null&&ys(Ir)&&(Ir=null),bi.forEach(Qo),ji.forEach(Qo)}function yi(t,r){t.blockedOn===r&&(t.blockedOn=null,Fa||(Fa=!0,l.unstable_scheduleCallback(l.unstable_NormalPriority,O0)))}function ki(t){function r(a){return yi(a,t)}if(0<vs.length){yi(vs[0],t);for(var n=1;n<vs.length;n++){var s=vs[n];s.blockedOn===t&&(s.blockedOn=null)}}for(Lr!==null&&yi(Lr,t),Fr!==null&&yi(Fr,t),Ir!==null&&yi(Ir,t),bi.forEach(r),ji.forEach(r),n=0;n<Ar.length;n++)s=Ar[n],s.blockedOn===t&&(s.blockedOn=null);for(;0<Ar.length&&(n=Ar[0],n.blockedOn===null);)Xo(n),n.blockedOn===null&&Ar.shift()}var An=he.ReactCurrentBatchConfig,ks=!0;function _0(t,r,n,s){var a=Ue,d=An.transition;An.transition=null;try{Ue=1,Ia(t,r,n,s)}finally{Ue=a,An.transition=d}}function U0(t,r,n,s){var a=Ue,d=An.transition;An.transition=null;try{Ue=4,Ia(t,r,n,s)}finally{Ue=a,An.transition=d}}function Ia(t,r,n,s){if(ks){var a=Aa(t,r,n,s);if(a===null)el(t,r,s,ws,n),Yo(t,s);else if(B0(a,t,r,n,s))s.stopPropagation();else if(Yo(t,s),r&4&&-1<A0.indexOf(t)){for(;a!==null;){var d=Li(a);if(d!==null&&Vo(d),d=Aa(t,r,n,s),d===null&&el(t,r,s,ws,n),d===a)break;a=d}a!==null&&s.stopPropagation()}else el(t,r,s,null,n)}}var ws=null;function Aa(t,r,n,s){if(ws=null,t=In(s),t=fn(t),t!==null)if(r=ie(t),r===null)t=null;else if(n=r.tag,n===13){if(t=je(r),t!==null)return t;t=null}else if(n===3){if(r.stateNode.current.memoizedState.isDehydrated)return r.tag===3?r.stateNode.containerInfo:null;t=null}else r!==t&&(t=null);return ws=t,null}function Ko(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(mn()){case _t:return 1;case Mt:return 4;case Mr:case hn:return 16;case ar:return 536870912;default:return 16}default:return 16}}var Br=null,Ba=null,zs=null;function Jo(){if(zs)return zs;var t,r=Ba,n=r.length,s,a="value"in Br?Br.value:Br.textContent,d=a.length;for(t=0;t<n&&r[t]===a[t];t++);var x=n-t;for(s=1;s<=x&&r[n-s]===a[d-s];s++);return zs=a.slice(t,1<s?1-s:void 0)}function Ns(t){var r=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&r===13&&(t=13)):t=r,t===10&&(t=13),32<=t||t===13?t:0}function Ss(){return!0}function Zo(){return!1}function Dt(t){function r(n,s,a,d,x){this._reactName=n,this._targetInst=a,this.type=s,this.nativeEvent=d,this.target=x,this.currentTarget=null;for(var g in t)t.hasOwnProperty(g)&&(n=t[g],this[g]=n?n(d):d[g]);return this.isDefaultPrevented=(d.defaultPrevented!=null?d.defaultPrevented:d.returnValue===!1)?Ss:Zo,this.isPropagationStopped=Zo,this}return X(r.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Ss)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Ss)},persist:function(){},isPersistent:Ss}),r}var Bn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Oa=Dt(Bn),wi=X({},Bn,{view:0,detail:0}),H0=Dt(wi),_a,Ua,zi,Cs=X({},wi,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Wa,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==zi&&(zi&&t.type==="mousemove"?(_a=t.screenX-zi.screenX,Ua=t.screenY-zi.screenY):Ua=_a=0,zi=t),_a)},movementY:function(t){return"movementY"in t?t.movementY:Ua}}),ed=Dt(Cs),W0=X({},Cs,{dataTransfer:0}),V0=Dt(W0),$0=X({},wi,{relatedTarget:0}),Ha=Dt($0),G0=X({},Bn,{animationName:0,elapsedTime:0,pseudoElement:0}),q0=Dt(G0),Y0=X({},Bn,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),X0=Dt(Y0),Q0=X({},Bn,{data:0}),td=Dt(Q0),K0={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},J0={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Z0={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function em(t){var r=this.nativeEvent;return r.getModifierState?r.getModifierState(t):(t=Z0[t])?!!r[t]:!1}function Wa(){return em}var tm=X({},wi,{key:function(t){if(t.key){var r=K0[t.key]||t.key;if(r!=="Unidentified")return r}return t.type==="keypress"?(t=Ns(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?J0[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Wa,charCode:function(t){return t.type==="keypress"?Ns(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Ns(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),rm=Dt(tm),nm=X({},Cs,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),rd=Dt(nm),im=X({},wi,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Wa}),sm=Dt(im),am=X({},Bn,{propertyName:0,elapsedTime:0,pseudoElement:0}),lm=Dt(am),om=X({},Cs,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),dm=Dt(om),cm=[9,13,27,32],Va=p&&"CompositionEvent"in window,Ni=null;p&&"documentMode"in document&&(Ni=document.documentMode);var xm=p&&"TextEvent"in window&&!Ni,nd=p&&(!Va||Ni&&8<Ni&&11>=Ni),id=" ",sd=!1;function ad(t,r){switch(t){case"keyup":return cm.indexOf(r.keyCode)!==-1;case"keydown":return r.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function ld(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var On=!1;function mm(t,r){switch(t){case"compositionend":return ld(r);case"keypress":return r.which!==32?null:(sd=!0,id);case"textInput":return t=r.data,t===id&&sd?null:t;default:return null}}function hm(t,r){if(On)return t==="compositionend"||!Va&&ad(t,r)?(t=Jo(),zs=Ba=Br=null,On=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(r.ctrlKey||r.altKey||r.metaKey)||r.ctrlKey&&r.altKey){if(r.char&&1<r.char.length)return r.char;if(r.which)return String.fromCharCode(r.which)}return null;case"compositionend":return nd&&r.locale!=="ko"?null:r.data;default:return null}}var um={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function od(t){var r=t&&t.nodeName&&t.nodeName.toLowerCase();return r==="input"?!!um[t.type]:r==="textarea"}function dd(t,r,n,s){hi(s),r=Ms(r,"onChange"),0<r.length&&(n=new Oa("onChange","change",null,n,s),t.push({event:n,listeners:r}))}var Si=null,Ci=null;function pm(t){Cd(t,0)}function Ts(t){var r=Vn(t);if(at(r))return t}function fm(t,r){if(t==="change")return r}var cd=!1;if(p){var $a;if(p){var Ga="oninput"in document;if(!Ga){var xd=document.createElement("div");xd.setAttribute("oninput","return;"),Ga=typeof xd.oninput=="function"}$a=Ga}else $a=!1;cd=$a&&(!document.documentMode||9<document.documentMode)}function md(){Si&&(Si.detachEvent("onpropertychange",hd),Ci=Si=null)}function hd(t){if(t.propertyName==="value"&&Ts(Ci)){var r=[];dd(r,Ci,t,In(t)),pi(pm,r)}}function gm(t,r,n){t==="focusin"?(md(),Si=r,Ci=n,Si.attachEvent("onpropertychange",hd)):t==="focusout"&&md()}function bm(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Ts(Ci)}function jm(t,r){if(t==="click")return Ts(r)}function vm(t,r){if(t==="input"||t==="change")return Ts(r)}function ym(t,r){return t===r&&(t!==0||1/t===1/r)||t!==t&&r!==r}var Kt=typeof Object.is=="function"?Object.is:ym;function Ti(t,r){if(Kt(t,r))return!0;if(typeof t!="object"||t===null||typeof r!="object"||r===null)return!1;var n=Object.keys(t),s=Object.keys(r);if(n.length!==s.length)return!1;for(s=0;s<n.length;s++){var a=n[s];if(!f.call(r,a)||!Kt(t[a],r[a]))return!1}return!0}function ud(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function pd(t,r){var n=ud(t);t=0;for(var s;n;){if(n.nodeType===3){if(s=t+n.textContent.length,t<=r&&s>=r)return{node:n,offset:r-t};t=s}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=ud(n)}}function fd(t,r){return t&&r?t===r?!0:t&&t.nodeType===3?!1:r&&r.nodeType===3?fd(t,r.parentNode):"contains"in t?t.contains(r):t.compareDocumentPosition?!!(t.compareDocumentPosition(r)&16):!1:!1}function gd(){for(var t=window,r=Qt();r instanceof t.HTMLIFrameElement;){try{var n=typeof r.contentWindow.location.href=="string"}catch{n=!1}if(n)t=r.contentWindow;else break;r=Qt(t.document)}return r}function qa(t){var r=t&&t.nodeName&&t.nodeName.toLowerCase();return r&&(r==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||r==="textarea"||t.contentEditable==="true")}function km(t){var r=gd(),n=t.focusedElem,s=t.selectionRange;if(r!==n&&n&&n.ownerDocument&&fd(n.ownerDocument.documentElement,n)){if(s!==null&&qa(n)){if(r=s.start,t=s.end,t===void 0&&(t=r),"selectionStart"in n)n.selectionStart=r,n.selectionEnd=Math.min(t,n.value.length);else if(t=(r=n.ownerDocument||document)&&r.defaultView||window,t.getSelection){t=t.getSelection();var a=n.textContent.length,d=Math.min(s.start,a);s=s.end===void 0?d:Math.min(s.end,a),!t.extend&&d>s&&(a=s,s=d,d=a),a=pd(n,d);var x=pd(n,s);a&&x&&(t.rangeCount!==1||t.anchorNode!==a.node||t.anchorOffset!==a.offset||t.focusNode!==x.node||t.focusOffset!==x.offset)&&(r=r.createRange(),r.setStart(a.node,a.offset),t.removeAllRanges(),d>s?(t.addRange(r),t.extend(x.node,x.offset)):(r.setEnd(x.node,x.offset),t.addRange(r)))}}for(r=[],t=n;t=t.parentNode;)t.nodeType===1&&r.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<r.length;n++)t=r[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var wm=p&&"documentMode"in document&&11>=document.documentMode,_n=null,Ya=null,Ei=null,Xa=!1;function bd(t,r,n){var s=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Xa||_n==null||_n!==Qt(s)||(s=_n,"selectionStart"in s&&qa(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),Ei&&Ti(Ei,s)||(Ei=s,s=Ms(Ya,"onSelect"),0<s.length&&(r=new Oa("onSelect","select",null,r,n),t.push({event:r,listeners:s}),r.target=_n)))}function Es(t,r){var n={};return n[t.toLowerCase()]=r.toLowerCase(),n["Webkit"+t]="webkit"+r,n["Moz"+t]="moz"+r,n}var Un={animationend:Es("Animation","AnimationEnd"),animationiteration:Es("Animation","AnimationIteration"),animationstart:Es("Animation","AnimationStart"),transitionend:Es("Transition","TransitionEnd")},Qa={},jd={};p&&(jd=document.createElement("div").style,"AnimationEvent"in window||(delete Un.animationend.animation,delete Un.animationiteration.animation,delete Un.animationstart.animation),"TransitionEvent"in window||delete Un.transitionend.transition);function Rs(t){if(Qa[t])return Qa[t];if(!Un[t])return t;var r=Un[t],n;for(n in r)if(r.hasOwnProperty(n)&&n in jd)return Qa[t]=r[n];return t}var vd=Rs("animationend"),yd=Rs("animationiteration"),kd=Rs("animationstart"),wd=Rs("transitionend"),zd=new Map,Nd="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Or(t,r){zd.set(t,r),h(r,[t])}for(var Ka=0;Ka<Nd.length;Ka++){var Ja=Nd[Ka],zm=Ja.toLowerCase(),Nm=Ja[0].toUpperCase()+Ja.slice(1);Or(zm,"on"+Nm)}Or(vd,"onAnimationEnd"),Or(yd,"onAnimationIteration"),Or(kd,"onAnimationStart"),Or("dblclick","onDoubleClick"),Or("focusin","onFocus"),Or("focusout","onBlur"),Or(wd,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),h("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),h("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),h("onBeforeInput",["compositionend","keypress","textInput","paste"]),h("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),h("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),h("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ri="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Sm=new Set("cancel close invalid load scroll toggle".split(" ").concat(Ri));function Sd(t,r,n){var s=t.type||"unknown-event";t.currentTarget=n,re(s,r,void 0,t),t.currentTarget=null}function Cd(t,r){r=(r&4)!==0;for(var n=0;n<t.length;n++){var s=t[n],a=s.event;s=s.listeners;e:{var d=void 0;if(r)for(var x=s.length-1;0<=x;x--){var g=s[x],y=g.instance,L=g.currentTarget;if(g=g.listener,y!==d&&a.isPropagationStopped())break e;Sd(a,g,L),d=y}else for(x=0;x<s.length;x++){if(g=s[x],y=g.instance,L=g.currentTarget,g=g.listener,y!==d&&a.isPropagationStopped())break e;Sd(a,g,L),d=y}}}if(Y)throw t=ae,Y=!1,ae=null,t}function qe(t,r){var n=r[al];n===void 0&&(n=r[al]=new Set);var s=t+"__bubble";n.has(s)||(Td(r,t,2,!1),n.add(s))}function Za(t,r,n){var s=0;r&&(s|=4),Td(n,t,s,r)}var Ps="_reactListening"+Math.random().toString(36).slice(2);function Pi(t){if(!t[Ps]){t[Ps]=!0,m.forEach(function(n){n!=="selectionchange"&&(Sm.has(n)||Za(n,!1,t),Za(n,!0,t))});var r=t.nodeType===9?t:t.ownerDocument;r===null||r[Ps]||(r[Ps]=!0,Za("selectionchange",!1,r))}}function Td(t,r,n,s){switch(Ko(r)){case 1:var a=_0;break;case 4:a=U0;break;default:a=Ia}n=a.bind(null,r,n,t),a=void 0,!fi||r!=="touchstart"&&r!=="touchmove"&&r!=="wheel"||(a=!0),s?a!==void 0?t.addEventListener(r,n,{capture:!0,passive:a}):t.addEventListener(r,n,!0):a!==void 0?t.addEventListener(r,n,{passive:a}):t.addEventListener(r,n,!1)}function el(t,r,n,s,a){var d=s;if((r&1)===0&&(r&2)===0&&s!==null)e:for(;;){if(s===null)return;var x=s.tag;if(x===3||x===4){var g=s.stateNode.containerInfo;if(g===a||g.nodeType===8&&g.parentNode===a)break;if(x===4)for(x=s.return;x!==null;){var y=x.tag;if((y===3||y===4)&&(y=x.stateNode.containerInfo,y===a||y.nodeType===8&&y.parentNode===a))return;x=x.return}for(;g!==null;){if(x=fn(g),x===null)return;if(y=x.tag,y===5||y===6){s=d=x;continue e}g=g.parentNode}}s=s.return}pi(function(){var L=d,U=In(n),V=[];e:{var B=zd.get(t);if(B!==void 0){var J=Oa,ne=t;switch(t){case"keypress":if(Ns(n)===0)break e;case"keydown":case"keyup":J=rm;break;case"focusin":ne="focus",J=Ha;break;case"focusout":ne="blur",J=Ha;break;case"beforeblur":case"afterblur":J=Ha;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":J=ed;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":J=V0;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":J=sm;break;case vd:case yd:case kd:J=q0;break;case wd:J=lm;break;case"scroll":J=H0;break;case"wheel":J=dm;break;case"copy":case"cut":case"paste":J=X0;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":J=rd}var se=(r&4)!==0,rt=!se&&t==="scroll",T=se?B!==null?B+"Capture":null:B;se=[];for(var k=L,E;k!==null;){E=k;var q=E.stateNode;if(E.tag===5&&q!==null&&(E=q,T!==null&&(q=xn(k,T),q!=null&&se.push(Mi(k,q,E)))),rt)break;k=k.return}0<se.length&&(B=new J(B,ne,null,n,U),V.push({event:B,listeners:se}))}}if((r&7)===0){e:{if(B=t==="mouseover"||t==="pointerover",J=t==="mouseout"||t==="pointerout",B&&n!==mi&&(ne=n.relatedTarget||n.fromElement)&&(fn(ne)||ne[br]))break e;if((J||B)&&(B=U.window===U?U:(B=U.ownerDocument)?B.defaultView||B.parentWindow:window,J?(ne=n.relatedTarget||n.toElement,J=L,ne=ne?fn(ne):null,ne!==null&&(rt=ie(ne),ne!==rt||ne.tag!==5&&ne.tag!==6)&&(ne=null)):(J=null,ne=L),J!==ne)){if(se=ed,q="onMouseLeave",T="onMouseEnter",k="mouse",(t==="pointerout"||t==="pointerover")&&(se=rd,q="onPointerLeave",T="onPointerEnter",k="pointer"),rt=J==null?B:Vn(J),E=ne==null?B:Vn(ne),B=new se(q,k+"leave",J,n,U),B.target=rt,B.relatedTarget=E,q=null,fn(U)===L&&(se=new se(T,k+"enter",ne,n,U),se.target=E,se.relatedTarget=rt,q=se),rt=q,J&&ne)t:{for(se=J,T=ne,k=0,E=se;E;E=Hn(E))k++;for(E=0,q=T;q;q=Hn(q))E++;for(;0<k-E;)se=Hn(se),k--;for(;0<E-k;)T=Hn(T),E--;for(;k--;){if(se===T||T!==null&&se===T.alternate)break t;se=Hn(se),T=Hn(T)}se=null}else se=null;J!==null&&Ed(V,B,J,se,!1),ne!==null&&rt!==null&&Ed(V,rt,ne,se,!0)}}e:{if(B=L?Vn(L):window,J=B.nodeName&&B.nodeName.toLowerCase(),J==="select"||J==="input"&&B.type==="file")var le=fm;else if(od(B))if(cd)le=vm;else{le=bm;var xe=gm}else(J=B.nodeName)&&J.toLowerCase()==="input"&&(B.type==="checkbox"||B.type==="radio")&&(le=jm);if(le&&(le=le(t,L))){dd(V,le,n,U);break e}xe&&xe(t,B,L),t==="focusout"&&(xe=B._wrapperState)&&xe.controlled&&B.type==="number"&&Dn(B,"number",B.value)}switch(xe=L?Vn(L):window,t){case"focusin":(od(xe)||xe.contentEditable==="true")&&(_n=xe,Ya=L,Ei=null);break;case"focusout":Ei=Ya=_n=null;break;case"mousedown":Xa=!0;break;case"contextmenu":case"mouseup":case"dragend":Xa=!1,bd(V,n,U);break;case"selectionchange":if(wm)break;case"keydown":case"keyup":bd(V,n,U)}var me;if(Va)e:{switch(t){case"compositionstart":var be="onCompositionStart";break e;case"compositionend":be="onCompositionEnd";break e;case"compositionupdate":be="onCompositionUpdate";break e}be=void 0}else On?ad(t,n)&&(be="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(be="onCompositionStart");be&&(nd&&n.locale!=="ko"&&(On||be!=="onCompositionStart"?be==="onCompositionEnd"&&On&&(me=Jo()):(Br=U,Ba="value"in Br?Br.value:Br.textContent,On=!0)),xe=Ms(L,be),0<xe.length&&(be=new td(be,t,null,n,U),V.push({event:be,listeners:xe}),me?be.data=me:(me=ld(n),me!==null&&(be.data=me)))),(me=xm?mm(t,n):hm(t,n))&&(L=Ms(L,"onBeforeInput"),0<L.length&&(U=new td("onBeforeInput","beforeinput",null,n,U),V.push({event:U,listeners:L}),U.data=me))}Cd(V,r)})}function Mi(t,r,n){return{instance:t,listener:r,currentTarget:n}}function Ms(t,r){for(var n=r+"Capture",s=[];t!==null;){var a=t,d=a.stateNode;a.tag===5&&d!==null&&(a=d,d=xn(t,n),d!=null&&s.unshift(Mi(t,d,a)),d=xn(t,r),d!=null&&s.push(Mi(t,d,a))),t=t.return}return s}function Hn(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Ed(t,r,n,s,a){for(var d=r._reactName,x=[];n!==null&&n!==s;){var g=n,y=g.alternate,L=g.stateNode;if(y!==null&&y===s)break;g.tag===5&&L!==null&&(g=L,a?(y=xn(n,d),y!=null&&x.unshift(Mi(n,y,g))):a||(y=xn(n,d),y!=null&&x.push(Mi(n,y,g)))),n=n.return}x.length!==0&&t.push({event:r,listeners:x})}var Cm=/\r\n?/g,Tm=/\u0000|\uFFFD/g;function Rd(t){return(typeof t=="string"?t:""+t).replace(Cm,`
`).replace(Tm,"")}function Ds(t,r,n){if(r=Rd(r),Rd(t)!==r&&n)throw Error(o(425))}function Ls(){}var tl=null,rl=null;function nl(t,r){return t==="textarea"||t==="noscript"||typeof r.children=="string"||typeof r.children=="number"||typeof r.dangerouslySetInnerHTML=="object"&&r.dangerouslySetInnerHTML!==null&&r.dangerouslySetInnerHTML.__html!=null}var il=typeof setTimeout=="function"?setTimeout:void 0,Em=typeof clearTimeout=="function"?clearTimeout:void 0,Pd=typeof Promise=="function"?Promise:void 0,Rm=typeof queueMicrotask=="function"?queueMicrotask:typeof Pd<"u"?function(t){return Pd.resolve(null).then(t).catch(Pm)}:il;function Pm(t){setTimeout(function(){throw t})}function sl(t,r){var n=r,s=0;do{var a=n.nextSibling;if(t.removeChild(n),a&&a.nodeType===8)if(n=a.data,n==="/$"){if(s===0){t.removeChild(a),ki(r);return}s--}else n!=="$"&&n!=="$?"&&n!=="$!"||s++;n=a}while(n);ki(r)}function _r(t){for(;t!=null;t=t.nextSibling){var r=t.nodeType;if(r===1||r===3)break;if(r===8){if(r=t.data,r==="$"||r==="$!"||r==="$?")break;if(r==="/$")return null}}return t}function Md(t){t=t.previousSibling;for(var r=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(r===0)return t;r--}else n==="/$"&&r++}t=t.previousSibling}return null}var Wn=Math.random().toString(36).slice(2),lr="__reactFiber$"+Wn,Di="__reactProps$"+Wn,br="__reactContainer$"+Wn,al="__reactEvents$"+Wn,Mm="__reactListeners$"+Wn,Dm="__reactHandles$"+Wn;function fn(t){var r=t[lr];if(r)return r;for(var n=t.parentNode;n;){if(r=n[br]||n[lr]){if(n=r.alternate,r.child!==null||n!==null&&n.child!==null)for(t=Md(t);t!==null;){if(n=t[lr])return n;t=Md(t)}return r}t=n,n=t.parentNode}return null}function Li(t){return t=t[lr]||t[br],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function Vn(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(o(33))}function Fs(t){return t[Di]||null}var ll=[],$n=-1;function Ur(t){return{current:t}}function Ye(t){0>$n||(t.current=ll[$n],ll[$n]=null,$n--)}function Ve(t,r){$n++,ll[$n]=t.current,t.current=r}var Hr={},pt=Ur(Hr),St=Ur(!1),gn=Hr;function Gn(t,r){var n=t.type.contextTypes;if(!n)return Hr;var s=t.stateNode;if(s&&s.__reactInternalMemoizedUnmaskedChildContext===r)return s.__reactInternalMemoizedMaskedChildContext;var a={},d;for(d in n)a[d]=r[d];return s&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=a),a}function Ct(t){return t=t.childContextTypes,t!=null}function Is(){Ye(St),Ye(pt)}function Dd(t,r,n){if(pt.current!==Hr)throw Error(o(168));Ve(pt,r),Ve(St,n)}function Ld(t,r,n){var s=t.stateNode;if(r=r.childContextTypes,typeof s.getChildContext!="function")return n;s=s.getChildContext();for(var a in s)if(!(a in r))throw Error(o(108,Ae(t)||"Unknown",a));return X({},n,s)}function As(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Hr,gn=pt.current,Ve(pt,t),Ve(St,St.current),!0}function Fd(t,r,n){var s=t.stateNode;if(!s)throw Error(o(169));n?(t=Ld(t,r,gn),s.__reactInternalMemoizedMergedChildContext=t,Ye(St),Ye(pt),Ve(pt,t)):Ye(St),Ve(St,n)}var jr=null,Bs=!1,ol=!1;function Id(t){jr===null?jr=[t]:jr.push(t)}function Lm(t){Bs=!0,Id(t)}function Wr(){if(!ol&&jr!==null){ol=!0;var t=0,r=Ue;try{var n=jr;for(Ue=1;t<n.length;t++){var s=n[t];do s=s(!0);while(s!==null)}jr=null,Bs=!1}catch(a){throw jr!==null&&(jr=jr.slice(t+1)),tt(_t,Wr),a}finally{Ue=r,ol=!1}}return null}var qn=[],Yn=0,Os=null,_s=0,Ut=[],Ht=0,bn=null,vr=1,yr="";function jn(t,r){qn[Yn++]=_s,qn[Yn++]=Os,Os=t,_s=r}function Ad(t,r,n){Ut[Ht++]=vr,Ut[Ht++]=yr,Ut[Ht++]=bn,bn=t;var s=vr;t=yr;var a=32-He(s)-1;s&=~(1<<a),n+=1;var d=32-He(r)+a;if(30<d){var x=a-a%5;d=(s&(1<<x)-1).toString(32),s>>=x,a-=x,vr=1<<32-He(r)+a|n<<a|s,yr=d+t}else vr=1<<d|n<<a|s,yr=t}function dl(t){t.return!==null&&(jn(t,1),Ad(t,1,0))}function cl(t){for(;t===Os;)Os=qn[--Yn],qn[Yn]=null,_s=qn[--Yn],qn[Yn]=null;for(;t===bn;)bn=Ut[--Ht],Ut[Ht]=null,yr=Ut[--Ht],Ut[Ht]=null,vr=Ut[--Ht],Ut[Ht]=null}var Lt=null,Ft=null,Ke=!1,Jt=null;function Bd(t,r){var n=Gt(5,null,null,0);n.elementType="DELETED",n.stateNode=r,n.return=t,r=t.deletions,r===null?(t.deletions=[n],t.flags|=16):r.push(n)}function Od(t,r){switch(t.tag){case 5:var n=t.type;return r=r.nodeType!==1||n.toLowerCase()!==r.nodeName.toLowerCase()?null:r,r!==null?(t.stateNode=r,Lt=t,Ft=_r(r.firstChild),!0):!1;case 6:return r=t.pendingProps===""||r.nodeType!==3?null:r,r!==null?(t.stateNode=r,Lt=t,Ft=null,!0):!1;case 13:return r=r.nodeType!==8?null:r,r!==null?(n=bn!==null?{id:vr,overflow:yr}:null,t.memoizedState={dehydrated:r,treeContext:n,retryLane:1073741824},n=Gt(18,null,null,0),n.stateNode=r,n.return=t,t.child=n,Lt=t,Ft=null,!0):!1;default:return!1}}function xl(t){return(t.mode&1)!==0&&(t.flags&128)===0}function ml(t){if(Ke){var r=Ft;if(r){var n=r;if(!Od(t,r)){if(xl(t))throw Error(o(418));r=_r(n.nextSibling);var s=Lt;r&&Od(t,r)?Bd(s,n):(t.flags=t.flags&-4097|2,Ke=!1,Lt=t)}}else{if(xl(t))throw Error(o(418));t.flags=t.flags&-4097|2,Ke=!1,Lt=t}}}function _d(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Lt=t}function Us(t){if(t!==Lt)return!1;if(!Ke)return _d(t),Ke=!0,!1;var r;if((r=t.tag!==3)&&!(r=t.tag!==5)&&(r=t.type,r=r!=="head"&&r!=="body"&&!nl(t.type,t.memoizedProps)),r&&(r=Ft)){if(xl(t))throw Ud(),Error(o(418));for(;r;)Bd(t,r),r=_r(r.nextSibling)}if(_d(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(o(317));e:{for(t=t.nextSibling,r=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(r===0){Ft=_r(t.nextSibling);break e}r--}else n!=="$"&&n!=="$!"&&n!=="$?"||r++}t=t.nextSibling}Ft=null}}else Ft=Lt?_r(t.stateNode.nextSibling):null;return!0}function Ud(){for(var t=Ft;t;)t=_r(t.nextSibling)}function Xn(){Ft=Lt=null,Ke=!1}function hl(t){Jt===null?Jt=[t]:Jt.push(t)}var Fm=he.ReactCurrentBatchConfig;function Fi(t,r,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(o(309));var s=n.stateNode}if(!s)throw Error(o(147,t));var a=s,d=""+t;return r!==null&&r.ref!==null&&typeof r.ref=="function"&&r.ref._stringRef===d?r.ref:(r=function(x){var g=a.refs;x===null?delete g[d]:g[d]=x},r._stringRef=d,r)}if(typeof t!="string")throw Error(o(284));if(!n._owner)throw Error(o(290,t))}return t}function Hs(t,r){throw t=Object.prototype.toString.call(r),Error(o(31,t==="[object Object]"?"object with keys {"+Object.keys(r).join(", ")+"}":t))}function Hd(t){var r=t._init;return r(t._payload)}function Wd(t){function r(T,k){if(t){var E=T.deletions;E===null?(T.deletions=[k],T.flags|=16):E.push(k)}}function n(T,k){if(!t)return null;for(;k!==null;)r(T,k),k=k.sibling;return null}function s(T,k){for(T=new Map;k!==null;)k.key!==null?T.set(k.key,k):T.set(k.index,k),k=k.sibling;return T}function a(T,k){return T=Kr(T,k),T.index=0,T.sibling=null,T}function d(T,k,E){return T.index=E,t?(E=T.alternate,E!==null?(E=E.index,E<k?(T.flags|=2,k):E):(T.flags|=2,k)):(T.flags|=1048576,k)}function x(T){return t&&T.alternate===null&&(T.flags|=2),T}function g(T,k,E,q){return k===null||k.tag!==6?(k=io(E,T.mode,q),k.return=T,k):(k=a(k,E),k.return=T,k)}function y(T,k,E,q){var le=E.type;return le===F?U(T,k,E.props.children,q,E.key):k!==null&&(k.elementType===le||typeof le=="object"&&le!==null&&le.$$typeof===ze&&Hd(le)===k.type)?(q=a(k,E.props),q.ref=Fi(T,k,E),q.return=T,q):(q=ma(E.type,E.key,E.props,null,T.mode,q),q.ref=Fi(T,k,E),q.return=T,q)}function L(T,k,E,q){return k===null||k.tag!==4||k.stateNode.containerInfo!==E.containerInfo||k.stateNode.implementation!==E.implementation?(k=so(E,T.mode,q),k.return=T,k):(k=a(k,E.children||[]),k.return=T,k)}function U(T,k,E,q,le){return k===null||k.tag!==7?(k=Cn(E,T.mode,q,le),k.return=T,k):(k=a(k,E),k.return=T,k)}function V(T,k,E){if(typeof k=="string"&&k!==""||typeof k=="number")return k=io(""+k,T.mode,E),k.return=T,k;if(typeof k=="object"&&k!==null){switch(k.$$typeof){case ve:return E=ma(k.type,k.key,k.props,null,T.mode,E),E.ref=Fi(T,null,k),E.return=T,E;case Ne:return k=so(k,T.mode,E),k.return=T,k;case ze:var q=k._init;return V(T,q(k._payload),E)}if(ln(k)||te(k))return k=Cn(k,T.mode,E,null),k.return=T,k;Hs(T,k)}return null}function B(T,k,E,q){var le=k!==null?k.key:null;if(typeof E=="string"&&E!==""||typeof E=="number")return le!==null?null:g(T,k,""+E,q);if(typeof E=="object"&&E!==null){switch(E.$$typeof){case ve:return E.key===le?y(T,k,E,q):null;case Ne:return E.key===le?L(T,k,E,q):null;case ze:return le=E._init,B(T,k,le(E._payload),q)}if(ln(E)||te(E))return le!==null?null:U(T,k,E,q,null);Hs(T,E)}return null}function J(T,k,E,q,le){if(typeof q=="string"&&q!==""||typeof q=="number")return T=T.get(E)||null,g(k,T,""+q,le);if(typeof q=="object"&&q!==null){switch(q.$$typeof){case ve:return T=T.get(q.key===null?E:q.key)||null,y(k,T,q,le);case Ne:return T=T.get(q.key===null?E:q.key)||null,L(k,T,q,le);case ze:var xe=q._init;return J(T,k,E,xe(q._payload),le)}if(ln(q)||te(q))return T=T.get(E)||null,U(k,T,q,le,null);Hs(k,q)}return null}function ne(T,k,E,q){for(var le=null,xe=null,me=k,be=k=0,mt=null;me!==null&&be<E.length;be++){me.index>be?(mt=me,me=null):mt=me.sibling;var Fe=B(T,me,E[be],q);if(Fe===null){me===null&&(me=mt);break}t&&me&&Fe.alternate===null&&r(T,me),k=d(Fe,k,be),xe===null?le=Fe:xe.sibling=Fe,xe=Fe,me=mt}if(be===E.length)return n(T,me),Ke&&jn(T,be),le;if(me===null){for(;be<E.length;be++)me=V(T,E[be],q),me!==null&&(k=d(me,k,be),xe===null?le=me:xe.sibling=me,xe=me);return Ke&&jn(T,be),le}for(me=s(T,me);be<E.length;be++)mt=J(me,T,be,E[be],q),mt!==null&&(t&&mt.alternate!==null&&me.delete(mt.key===null?be:mt.key),k=d(mt,k,be),xe===null?le=mt:xe.sibling=mt,xe=mt);return t&&me.forEach(function(Jr){return r(T,Jr)}),Ke&&jn(T,be),le}function se(T,k,E,q){var le=te(E);if(typeof le!="function")throw Error(o(150));if(E=le.call(E),E==null)throw Error(o(151));for(var xe=le=null,me=k,be=k=0,mt=null,Fe=E.next();me!==null&&!Fe.done;be++,Fe=E.next()){me.index>be?(mt=me,me=null):mt=me.sibling;var Jr=B(T,me,Fe.value,q);if(Jr===null){me===null&&(me=mt);break}t&&me&&Jr.alternate===null&&r(T,me),k=d(Jr,k,be),xe===null?le=Jr:xe.sibling=Jr,xe=Jr,me=mt}if(Fe.done)return n(T,me),Ke&&jn(T,be),le;if(me===null){for(;!Fe.done;be++,Fe=E.next())Fe=V(T,Fe.value,q),Fe!==null&&(k=d(Fe,k,be),xe===null?le=Fe:xe.sibling=Fe,xe=Fe);return Ke&&jn(T,be),le}for(me=s(T,me);!Fe.done;be++,Fe=E.next())Fe=J(me,T,be,Fe.value,q),Fe!==null&&(t&&Fe.alternate!==null&&me.delete(Fe.key===null?be:Fe.key),k=d(Fe,k,be),xe===null?le=Fe:xe.sibling=Fe,xe=Fe);return t&&me.forEach(function(uh){return r(T,uh)}),Ke&&jn(T,be),le}function rt(T,k,E,q){if(typeof E=="object"&&E!==null&&E.type===F&&E.key===null&&(E=E.props.children),typeof E=="object"&&E!==null){switch(E.$$typeof){case ve:e:{for(var le=E.key,xe=k;xe!==null;){if(xe.key===le){if(le=E.type,le===F){if(xe.tag===7){n(T,xe.sibling),k=a(xe,E.props.children),k.return=T,T=k;break e}}else if(xe.elementType===le||typeof le=="object"&&le!==null&&le.$$typeof===ze&&Hd(le)===xe.type){n(T,xe.sibling),k=a(xe,E.props),k.ref=Fi(T,xe,E),k.return=T,T=k;break e}n(T,xe);break}else r(T,xe);xe=xe.sibling}E.type===F?(k=Cn(E.props.children,T.mode,q,E.key),k.return=T,T=k):(q=ma(E.type,E.key,E.props,null,T.mode,q),q.ref=Fi(T,k,E),q.return=T,T=q)}return x(T);case Ne:e:{for(xe=E.key;k!==null;){if(k.key===xe)if(k.tag===4&&k.stateNode.containerInfo===E.containerInfo&&k.stateNode.implementation===E.implementation){n(T,k.sibling),k=a(k,E.children||[]),k.return=T,T=k;break e}else{n(T,k);break}else r(T,k);k=k.sibling}k=so(E,T.mode,q),k.return=T,T=k}return x(T);case ze:return xe=E._init,rt(T,k,xe(E._payload),q)}if(ln(E))return ne(T,k,E,q);if(te(E))return se(T,k,E,q);Hs(T,E)}return typeof E=="string"&&E!==""||typeof E=="number"?(E=""+E,k!==null&&k.tag===6?(n(T,k.sibling),k=a(k,E),k.return=T,T=k):(n(T,k),k=io(E,T.mode,q),k.return=T,T=k),x(T)):n(T,k)}return rt}var Qn=Wd(!0),Vd=Wd(!1),Ws=Ur(null),Vs=null,Kn=null,ul=null;function pl(){ul=Kn=Vs=null}function fl(t){var r=Ws.current;Ye(Ws),t._currentValue=r}function gl(t,r,n){for(;t!==null;){var s=t.alternate;if((t.childLanes&r)!==r?(t.childLanes|=r,s!==null&&(s.childLanes|=r)):s!==null&&(s.childLanes&r)!==r&&(s.childLanes|=r),t===n)break;t=t.return}}function Jn(t,r){Vs=t,ul=Kn=null,t=t.dependencies,t!==null&&t.firstContext!==null&&((t.lanes&r)!==0&&(Tt=!0),t.firstContext=null)}function Wt(t){var r=t._currentValue;if(ul!==t)if(t={context:t,memoizedValue:r,next:null},Kn===null){if(Vs===null)throw Error(o(308));Kn=t,Vs.dependencies={lanes:0,firstContext:t}}else Kn=Kn.next=t;return r}var vn=null;function bl(t){vn===null?vn=[t]:vn.push(t)}function $d(t,r,n,s){var a=r.interleaved;return a===null?(n.next=n,bl(r)):(n.next=a.next,a.next=n),r.interleaved=n,kr(t,s)}function kr(t,r){t.lanes|=r;var n=t.alternate;for(n!==null&&(n.lanes|=r),n=t,t=t.return;t!==null;)t.childLanes|=r,n=t.alternate,n!==null&&(n.childLanes|=r),n=t,t=t.return;return n.tag===3?n.stateNode:null}var Vr=!1;function jl(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Gd(t,r){t=t.updateQueue,r.updateQueue===t&&(r.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function wr(t,r){return{eventTime:t,lane:r,tag:0,payload:null,callback:null,next:null}}function $r(t,r,n){var s=t.updateQueue;if(s===null)return null;if(s=s.shared,(Le&2)!==0){var a=s.pending;return a===null?r.next=r:(r.next=a.next,a.next=r),s.pending=r,kr(t,n)}return a=s.interleaved,a===null?(r.next=r,bl(s)):(r.next=a.next,a.next=r),s.interleaved=r,kr(t,n)}function $s(t,r,n){if(r=r.updateQueue,r!==null&&(r=r.shared,(n&4194240)!==0)){var s=r.lanes;s&=t.pendingLanes,n|=s,r.lanes=n,Da(t,n)}}function qd(t,r){var n=t.updateQueue,s=t.alternate;if(s!==null&&(s=s.updateQueue,n===s)){var a=null,d=null;if(n=n.firstBaseUpdate,n!==null){do{var x={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};d===null?a=d=x:d=d.next=x,n=n.next}while(n!==null);d===null?a=d=r:d=d.next=r}else a=d=r;n={baseState:s.baseState,firstBaseUpdate:a,lastBaseUpdate:d,shared:s.shared,effects:s.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=r:t.next=r,n.lastBaseUpdate=r}function Gs(t,r,n,s){var a=t.updateQueue;Vr=!1;var d=a.firstBaseUpdate,x=a.lastBaseUpdate,g=a.shared.pending;if(g!==null){a.shared.pending=null;var y=g,L=y.next;y.next=null,x===null?d=L:x.next=L,x=y;var U=t.alternate;U!==null&&(U=U.updateQueue,g=U.lastBaseUpdate,g!==x&&(g===null?U.firstBaseUpdate=L:g.next=L,U.lastBaseUpdate=y))}if(d!==null){var V=a.baseState;x=0,U=L=y=null,g=d;do{var B=g.lane,J=g.eventTime;if((s&B)===B){U!==null&&(U=U.next={eventTime:J,lane:0,tag:g.tag,payload:g.payload,callback:g.callback,next:null});e:{var ne=t,se=g;switch(B=r,J=n,se.tag){case 1:if(ne=se.payload,typeof ne=="function"){V=ne.call(J,V,B);break e}V=ne;break e;case 3:ne.flags=ne.flags&-65537|128;case 0:if(ne=se.payload,B=typeof ne=="function"?ne.call(J,V,B):ne,B==null)break e;V=X({},V,B);break e;case 2:Vr=!0}}g.callback!==null&&g.lane!==0&&(t.flags|=64,B=a.effects,B===null?a.effects=[g]:B.push(g))}else J={eventTime:J,lane:B,tag:g.tag,payload:g.payload,callback:g.callback,next:null},U===null?(L=U=J,y=V):U=U.next=J,x|=B;if(g=g.next,g===null){if(g=a.shared.pending,g===null)break;B=g,g=B.next,B.next=null,a.lastBaseUpdate=B,a.shared.pending=null}}while(!0);if(U===null&&(y=V),a.baseState=y,a.firstBaseUpdate=L,a.lastBaseUpdate=U,r=a.shared.interleaved,r!==null){a=r;do x|=a.lane,a=a.next;while(a!==r)}else d===null&&(a.shared.lanes=0);wn|=x,t.lanes=x,t.memoizedState=V}}function Yd(t,r,n){if(t=r.effects,r.effects=null,t!==null)for(r=0;r<t.length;r++){var s=t[r],a=s.callback;if(a!==null){if(s.callback=null,s=n,typeof a!="function")throw Error(o(191,a));a.call(s)}}}var Ii={},or=Ur(Ii),Ai=Ur(Ii),Bi=Ur(Ii);function yn(t){if(t===Ii)throw Error(o(174));return t}function vl(t,r){switch(Ve(Bi,r),Ve(Ai,t),Ve(or,Ii),t=r.nodeType,t){case 9:case 11:r=(r=r.documentElement)?r.namespaceURI:on(null,"");break;default:t=t===8?r.parentNode:r,r=t.namespaceURI||null,t=t.tagName,r=on(r,t)}Ye(or),Ve(or,r)}function Zn(){Ye(or),Ye(Ai),Ye(Bi)}function Xd(t){yn(Bi.current);var r=yn(or.current),n=on(r,t.type);r!==n&&(Ve(Ai,t),Ve(or,n))}function yl(t){Ai.current===t&&(Ye(or),Ye(Ai))}var Je=Ur(0);function qs(t){for(var r=t;r!==null;){if(r.tag===13){var n=r.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return r}else if(r.tag===19&&r.memoizedProps.revealOrder!==void 0){if((r.flags&128)!==0)return r}else if(r.child!==null){r.child.return=r,r=r.child;continue}if(r===t)break;for(;r.sibling===null;){if(r.return===null||r.return===t)return null;r=r.return}r.sibling.return=r.return,r=r.sibling}return null}var kl=[];function wl(){for(var t=0;t<kl.length;t++)kl[t]._workInProgressVersionPrimary=null;kl.length=0}var Ys=he.ReactCurrentDispatcher,zl=he.ReactCurrentBatchConfig,kn=0,Ze=null,lt=null,ct=null,Xs=!1,Oi=!1,_i=0,Im=0;function ft(){throw Error(o(321))}function Nl(t,r){if(r===null)return!1;for(var n=0;n<r.length&&n<t.length;n++)if(!Kt(t[n],r[n]))return!1;return!0}function Sl(t,r,n,s,a,d){if(kn=d,Ze=r,r.memoizedState=null,r.updateQueue=null,r.lanes=0,Ys.current=t===null||t.memoizedState===null?_m:Um,t=n(s,a),Oi){d=0;do{if(Oi=!1,_i=0,25<=d)throw Error(o(301));d+=1,ct=lt=null,r.updateQueue=null,Ys.current=Hm,t=n(s,a)}while(Oi)}if(Ys.current=Js,r=lt!==null&&lt.next!==null,kn=0,ct=lt=Ze=null,Xs=!1,r)throw Error(o(300));return t}function Cl(){var t=_i!==0;return _i=0,t}function dr(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ct===null?Ze.memoizedState=ct=t:ct=ct.next=t,ct}function Vt(){if(lt===null){var t=Ze.alternate;t=t!==null?t.memoizedState:null}else t=lt.next;var r=ct===null?Ze.memoizedState:ct.next;if(r!==null)ct=r,lt=t;else{if(t===null)throw Error(o(310));lt=t,t={memoizedState:lt.memoizedState,baseState:lt.baseState,baseQueue:lt.baseQueue,queue:lt.queue,next:null},ct===null?Ze.memoizedState=ct=t:ct=ct.next=t}return ct}function Ui(t,r){return typeof r=="function"?r(t):r}function Tl(t){var r=Vt(),n=r.queue;if(n===null)throw Error(o(311));n.lastRenderedReducer=t;var s=lt,a=s.baseQueue,d=n.pending;if(d!==null){if(a!==null){var x=a.next;a.next=d.next,d.next=x}s.baseQueue=a=d,n.pending=null}if(a!==null){d=a.next,s=s.baseState;var g=x=null,y=null,L=d;do{var U=L.lane;if((kn&U)===U)y!==null&&(y=y.next={lane:0,action:L.action,hasEagerState:L.hasEagerState,eagerState:L.eagerState,next:null}),s=L.hasEagerState?L.eagerState:t(s,L.action);else{var V={lane:U,action:L.action,hasEagerState:L.hasEagerState,eagerState:L.eagerState,next:null};y===null?(g=y=V,x=s):y=y.next=V,Ze.lanes|=U,wn|=U}L=L.next}while(L!==null&&L!==d);y===null?x=s:y.next=g,Kt(s,r.memoizedState)||(Tt=!0),r.memoizedState=s,r.baseState=x,r.baseQueue=y,n.lastRenderedState=s}if(t=n.interleaved,t!==null){a=t;do d=a.lane,Ze.lanes|=d,wn|=d,a=a.next;while(a!==t)}else a===null&&(n.lanes=0);return[r.memoizedState,n.dispatch]}function El(t){var r=Vt(),n=r.queue;if(n===null)throw Error(o(311));n.lastRenderedReducer=t;var s=n.dispatch,a=n.pending,d=r.memoizedState;if(a!==null){n.pending=null;var x=a=a.next;do d=t(d,x.action),x=x.next;while(x!==a);Kt(d,r.memoizedState)||(Tt=!0),r.memoizedState=d,r.baseQueue===null&&(r.baseState=d),n.lastRenderedState=d}return[d,s]}function Qd(){}function Kd(t,r){var n=Ze,s=Vt(),a=r(),d=!Kt(s.memoizedState,a);if(d&&(s.memoizedState=a,Tt=!0),s=s.queue,Rl(ec.bind(null,n,s,t),[t]),s.getSnapshot!==r||d||ct!==null&&ct.memoizedState.tag&1){if(n.flags|=2048,Hi(9,Zd.bind(null,n,s,a,r),void 0,null),xt===null)throw Error(o(349));(kn&30)!==0||Jd(n,r,a)}return a}function Jd(t,r,n){t.flags|=16384,t={getSnapshot:r,value:n},r=Ze.updateQueue,r===null?(r={lastEffect:null,stores:null},Ze.updateQueue=r,r.stores=[t]):(n=r.stores,n===null?r.stores=[t]:n.push(t))}function Zd(t,r,n,s){r.value=n,r.getSnapshot=s,tc(r)&&rc(t)}function ec(t,r,n){return n(function(){tc(r)&&rc(t)})}function tc(t){var r=t.getSnapshot;t=t.value;try{var n=r();return!Kt(t,n)}catch{return!0}}function rc(t){var r=kr(t,1);r!==null&&rr(r,t,1,-1)}function nc(t){var r=dr();return typeof t=="function"&&(t=t()),r.memoizedState=r.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ui,lastRenderedState:t},r.queue=t,t=t.dispatch=Om.bind(null,Ze,t),[r.memoizedState,t]}function Hi(t,r,n,s){return t={tag:t,create:r,destroy:n,deps:s,next:null},r=Ze.updateQueue,r===null?(r={lastEffect:null,stores:null},Ze.updateQueue=r,r.lastEffect=t.next=t):(n=r.lastEffect,n===null?r.lastEffect=t.next=t:(s=n.next,n.next=t,t.next=s,r.lastEffect=t)),t}function ic(){return Vt().memoizedState}function Qs(t,r,n,s){var a=dr();Ze.flags|=t,a.memoizedState=Hi(1|r,n,void 0,s===void 0?null:s)}function Ks(t,r,n,s){var a=Vt();s=s===void 0?null:s;var d=void 0;if(lt!==null){var x=lt.memoizedState;if(d=x.destroy,s!==null&&Nl(s,x.deps)){a.memoizedState=Hi(r,n,d,s);return}}Ze.flags|=t,a.memoizedState=Hi(1|r,n,d,s)}function sc(t,r){return Qs(8390656,8,t,r)}function Rl(t,r){return Ks(2048,8,t,r)}function ac(t,r){return Ks(4,2,t,r)}function lc(t,r){return Ks(4,4,t,r)}function oc(t,r){if(typeof r=="function")return t=t(),r(t),function(){r(null)};if(r!=null)return t=t(),r.current=t,function(){r.current=null}}function dc(t,r,n){return n=n!=null?n.concat([t]):null,Ks(4,4,oc.bind(null,r,t),n)}function Pl(){}function cc(t,r){var n=Vt();r=r===void 0?null:r;var s=n.memoizedState;return s!==null&&r!==null&&Nl(r,s[1])?s[0]:(n.memoizedState=[t,r],t)}function xc(t,r){var n=Vt();r=r===void 0?null:r;var s=n.memoizedState;return s!==null&&r!==null&&Nl(r,s[1])?s[0]:(t=t(),n.memoizedState=[t,r],t)}function mc(t,r,n){return(kn&21)===0?(t.baseState&&(t.baseState=!1,Tt=!0),t.memoizedState=n):(Kt(n,r)||(n=Ho(),Ze.lanes|=n,wn|=n,t.baseState=!0),r)}function Am(t,r){var n=Ue;Ue=n!==0&&4>n?n:4,t(!0);var s=zl.transition;zl.transition={};try{t(!1),r()}finally{Ue=n,zl.transition=s}}function hc(){return Vt().memoizedState}function Bm(t,r,n){var s=Xr(t);if(n={lane:s,action:n,hasEagerState:!1,eagerState:null,next:null},uc(t))pc(r,n);else if(n=$d(t,r,n,s),n!==null){var a=wt();rr(n,t,s,a),fc(n,r,s)}}function Om(t,r,n){var s=Xr(t),a={lane:s,action:n,hasEagerState:!1,eagerState:null,next:null};if(uc(t))pc(r,a);else{var d=t.alternate;if(t.lanes===0&&(d===null||d.lanes===0)&&(d=r.lastRenderedReducer,d!==null))try{var x=r.lastRenderedState,g=d(x,n);if(a.hasEagerState=!0,a.eagerState=g,Kt(g,x)){var y=r.interleaved;y===null?(a.next=a,bl(r)):(a.next=y.next,y.next=a),r.interleaved=a;return}}catch{}finally{}n=$d(t,r,a,s),n!==null&&(a=wt(),rr(n,t,s,a),fc(n,r,s))}}function uc(t){var r=t.alternate;return t===Ze||r!==null&&r===Ze}function pc(t,r){Oi=Xs=!0;var n=t.pending;n===null?r.next=r:(r.next=n.next,n.next=r),t.pending=r}function fc(t,r,n){if((n&4194240)!==0){var s=r.lanes;s&=t.pendingLanes,n|=s,r.lanes=n,Da(t,n)}}var Js={readContext:Wt,useCallback:ft,useContext:ft,useEffect:ft,useImperativeHandle:ft,useInsertionEffect:ft,useLayoutEffect:ft,useMemo:ft,useReducer:ft,useRef:ft,useState:ft,useDebugValue:ft,useDeferredValue:ft,useTransition:ft,useMutableSource:ft,useSyncExternalStore:ft,useId:ft,unstable_isNewReconciler:!1},_m={readContext:Wt,useCallback:function(t,r){return dr().memoizedState=[t,r===void 0?null:r],t},useContext:Wt,useEffect:sc,useImperativeHandle:function(t,r,n){return n=n!=null?n.concat([t]):null,Qs(4194308,4,oc.bind(null,r,t),n)},useLayoutEffect:function(t,r){return Qs(4194308,4,t,r)},useInsertionEffect:function(t,r){return Qs(4,2,t,r)},useMemo:function(t,r){var n=dr();return r=r===void 0?null:r,t=t(),n.memoizedState=[t,r],t},useReducer:function(t,r,n){var s=dr();return r=n!==void 0?n(r):r,s.memoizedState=s.baseState=r,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:r},s.queue=t,t=t.dispatch=Bm.bind(null,Ze,t),[s.memoizedState,t]},useRef:function(t){var r=dr();return t={current:t},r.memoizedState=t},useState:nc,useDebugValue:Pl,useDeferredValue:function(t){return dr().memoizedState=t},useTransition:function(){var t=nc(!1),r=t[0];return t=Am.bind(null,t[1]),dr().memoizedState=t,[r,t]},useMutableSource:function(){},useSyncExternalStore:function(t,r,n){var s=Ze,a=dr();if(Ke){if(n===void 0)throw Error(o(407));n=n()}else{if(n=r(),xt===null)throw Error(o(349));(kn&30)!==0||Jd(s,r,n)}a.memoizedState=n;var d={value:n,getSnapshot:r};return a.queue=d,sc(ec.bind(null,s,d,t),[t]),s.flags|=2048,Hi(9,Zd.bind(null,s,d,n,r),void 0,null),n},useId:function(){var t=dr(),r=xt.identifierPrefix;if(Ke){var n=yr,s=vr;n=(s&~(1<<32-He(s)-1)).toString(32)+n,r=":"+r+"R"+n,n=_i++,0<n&&(r+="H"+n.toString(32)),r+=":"}else n=Im++,r=":"+r+"r"+n.toString(32)+":";return t.memoizedState=r},unstable_isNewReconciler:!1},Um={readContext:Wt,useCallback:cc,useContext:Wt,useEffect:Rl,useImperativeHandle:dc,useInsertionEffect:ac,useLayoutEffect:lc,useMemo:xc,useReducer:Tl,useRef:ic,useState:function(){return Tl(Ui)},useDebugValue:Pl,useDeferredValue:function(t){var r=Vt();return mc(r,lt.memoizedState,t)},useTransition:function(){var t=Tl(Ui)[0],r=Vt().memoizedState;return[t,r]},useMutableSource:Qd,useSyncExternalStore:Kd,useId:hc,unstable_isNewReconciler:!1},Hm={readContext:Wt,useCallback:cc,useContext:Wt,useEffect:Rl,useImperativeHandle:dc,useInsertionEffect:ac,useLayoutEffect:lc,useMemo:xc,useReducer:El,useRef:ic,useState:function(){return El(Ui)},useDebugValue:Pl,useDeferredValue:function(t){var r=Vt();return lt===null?r.memoizedState=t:mc(r,lt.memoizedState,t)},useTransition:function(){var t=El(Ui)[0],r=Vt().memoizedState;return[t,r]},useMutableSource:Qd,useSyncExternalStore:Kd,useId:hc,unstable_isNewReconciler:!1};function Zt(t,r){if(t&&t.defaultProps){r=X({},r),t=t.defaultProps;for(var n in t)r[n]===void 0&&(r[n]=t[n]);return r}return r}function Ml(t,r,n,s){r=t.memoizedState,n=n(s,r),n=n==null?r:X({},r,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Zs={isMounted:function(t){return(t=t._reactInternals)?ie(t)===t:!1},enqueueSetState:function(t,r,n){t=t._reactInternals;var s=wt(),a=Xr(t),d=wr(s,a);d.payload=r,n!=null&&(d.callback=n),r=$r(t,d,a),r!==null&&(rr(r,t,a,s),$s(r,t,a))},enqueueReplaceState:function(t,r,n){t=t._reactInternals;var s=wt(),a=Xr(t),d=wr(s,a);d.tag=1,d.payload=r,n!=null&&(d.callback=n),r=$r(t,d,a),r!==null&&(rr(r,t,a,s),$s(r,t,a))},enqueueForceUpdate:function(t,r){t=t._reactInternals;var n=wt(),s=Xr(t),a=wr(n,s);a.tag=2,r!=null&&(a.callback=r),r=$r(t,a,s),r!==null&&(rr(r,t,s,n),$s(r,t,s))}};function gc(t,r,n,s,a,d,x){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(s,d,x):r.prototype&&r.prototype.isPureReactComponent?!Ti(n,s)||!Ti(a,d):!0}function bc(t,r,n){var s=!1,a=Hr,d=r.contextType;return typeof d=="object"&&d!==null?d=Wt(d):(a=Ct(r)?gn:pt.current,s=r.contextTypes,d=(s=s!=null)?Gn(t,a):Hr),r=new r(n,d),t.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=Zs,t.stateNode=r,r._reactInternals=t,s&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=a,t.__reactInternalMemoizedMaskedChildContext=d),r}function jc(t,r,n,s){t=r.state,typeof r.componentWillReceiveProps=="function"&&r.componentWillReceiveProps(n,s),typeof r.UNSAFE_componentWillReceiveProps=="function"&&r.UNSAFE_componentWillReceiveProps(n,s),r.state!==t&&Zs.enqueueReplaceState(r,r.state,null)}function Dl(t,r,n,s){var a=t.stateNode;a.props=n,a.state=t.memoizedState,a.refs={},jl(t);var d=r.contextType;typeof d=="object"&&d!==null?a.context=Wt(d):(d=Ct(r)?gn:pt.current,a.context=Gn(t,d)),a.state=t.memoizedState,d=r.getDerivedStateFromProps,typeof d=="function"&&(Ml(t,r,d,n),a.state=t.memoizedState),typeof r.getDerivedStateFromProps=="function"||typeof a.getSnapshotBeforeUpdate=="function"||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(r=a.state,typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount(),r!==a.state&&Zs.enqueueReplaceState(a,a.state,null),Gs(t,n,a,s),a.state=t.memoizedState),typeof a.componentDidMount=="function"&&(t.flags|=4194308)}function ei(t,r){try{var n="",s=r;do n+=pe(s),s=s.return;while(s);var a=n}catch(d){a=`
Error generating stack: `+d.message+`
`+d.stack}return{value:t,source:r,stack:a,digest:null}}function Ll(t,r,n){return{value:t,source:null,stack:n??null,digest:r??null}}function Fl(t,r){try{console.error(r.value)}catch(n){setTimeout(function(){throw n})}}var Wm=typeof WeakMap=="function"?WeakMap:Map;function vc(t,r,n){n=wr(-1,n),n.tag=3,n.payload={element:null};var s=r.value;return n.callback=function(){aa||(aa=!0,Ql=s),Fl(t,r)},n}function yc(t,r,n){n=wr(-1,n),n.tag=3;var s=t.type.getDerivedStateFromError;if(typeof s=="function"){var a=r.value;n.payload=function(){return s(a)},n.callback=function(){Fl(t,r)}}var d=t.stateNode;return d!==null&&typeof d.componentDidCatch=="function"&&(n.callback=function(){Fl(t,r),typeof s!="function"&&(qr===null?qr=new Set([this]):qr.add(this));var x=r.stack;this.componentDidCatch(r.value,{componentStack:x!==null?x:""})}),n}function kc(t,r,n){var s=t.pingCache;if(s===null){s=t.pingCache=new Wm;var a=new Set;s.set(r,a)}else a=s.get(r),a===void 0&&(a=new Set,s.set(r,a));a.has(n)||(a.add(n),t=nh.bind(null,t,r,n),r.then(t,t))}function wc(t){do{var r;if((r=t.tag===13)&&(r=t.memoizedState,r=r!==null?r.dehydrated!==null:!0),r)return t;t=t.return}while(t!==null);return null}function zc(t,r,n,s,a){return(t.mode&1)===0?(t===r?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(r=wr(-1,1),r.tag=2,$r(n,r,1))),n.lanes|=1),t):(t.flags|=65536,t.lanes=a,t)}var Vm=he.ReactCurrentOwner,Tt=!1;function kt(t,r,n,s){r.child=t===null?Vd(r,null,n,s):Qn(r,t.child,n,s)}function Nc(t,r,n,s,a){n=n.render;var d=r.ref;return Jn(r,a),s=Sl(t,r,n,s,d,a),n=Cl(),t!==null&&!Tt?(r.updateQueue=t.updateQueue,r.flags&=-2053,t.lanes&=~a,zr(t,r,a)):(Ke&&n&&dl(r),r.flags|=1,kt(t,r,s,a),r.child)}function Sc(t,r,n,s,a){if(t===null){var d=n.type;return typeof d=="function"&&!no(d)&&d.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(r.tag=15,r.type=d,Cc(t,r,d,s,a)):(t=ma(n.type,null,s,r,r.mode,a),t.ref=r.ref,t.return=r,r.child=t)}if(d=t.child,(t.lanes&a)===0){var x=d.memoizedProps;if(n=n.compare,n=n!==null?n:Ti,n(x,s)&&t.ref===r.ref)return zr(t,r,a)}return r.flags|=1,t=Kr(d,s),t.ref=r.ref,t.return=r,r.child=t}function Cc(t,r,n,s,a){if(t!==null){var d=t.memoizedProps;if(Ti(d,s)&&t.ref===r.ref)if(Tt=!1,r.pendingProps=s=d,(t.lanes&a)!==0)(t.flags&131072)!==0&&(Tt=!0);else return r.lanes=t.lanes,zr(t,r,a)}return Il(t,r,n,s,a)}function Tc(t,r,n){var s=r.pendingProps,a=s.children,d=t!==null?t.memoizedState:null;if(s.mode==="hidden")if((r.mode&1)===0)r.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ve(ri,It),It|=n;else{if((n&1073741824)===0)return t=d!==null?d.baseLanes|n:n,r.lanes=r.childLanes=1073741824,r.memoizedState={baseLanes:t,cachePool:null,transitions:null},r.updateQueue=null,Ve(ri,It),It|=t,null;r.memoizedState={baseLanes:0,cachePool:null,transitions:null},s=d!==null?d.baseLanes:n,Ve(ri,It),It|=s}else d!==null?(s=d.baseLanes|n,r.memoizedState=null):s=n,Ve(ri,It),It|=s;return kt(t,r,a,n),r.child}function Ec(t,r){var n=r.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(r.flags|=512,r.flags|=2097152)}function Il(t,r,n,s,a){var d=Ct(n)?gn:pt.current;return d=Gn(r,d),Jn(r,a),n=Sl(t,r,n,s,d,a),s=Cl(),t!==null&&!Tt?(r.updateQueue=t.updateQueue,r.flags&=-2053,t.lanes&=~a,zr(t,r,a)):(Ke&&s&&dl(r),r.flags|=1,kt(t,r,n,a),r.child)}function Rc(t,r,n,s,a){if(Ct(n)){var d=!0;As(r)}else d=!1;if(Jn(r,a),r.stateNode===null)ta(t,r),bc(r,n,s),Dl(r,n,s,a),s=!0;else if(t===null){var x=r.stateNode,g=r.memoizedProps;x.props=g;var y=x.context,L=n.contextType;typeof L=="object"&&L!==null?L=Wt(L):(L=Ct(n)?gn:pt.current,L=Gn(r,L));var U=n.getDerivedStateFromProps,V=typeof U=="function"||typeof x.getSnapshotBeforeUpdate=="function";V||typeof x.UNSAFE_componentWillReceiveProps!="function"&&typeof x.componentWillReceiveProps!="function"||(g!==s||y!==L)&&jc(r,x,s,L),Vr=!1;var B=r.memoizedState;x.state=B,Gs(r,s,x,a),y=r.memoizedState,g!==s||B!==y||St.current||Vr?(typeof U=="function"&&(Ml(r,n,U,s),y=r.memoizedState),(g=Vr||gc(r,n,g,s,B,y,L))?(V||typeof x.UNSAFE_componentWillMount!="function"&&typeof x.componentWillMount!="function"||(typeof x.componentWillMount=="function"&&x.componentWillMount(),typeof x.UNSAFE_componentWillMount=="function"&&x.UNSAFE_componentWillMount()),typeof x.componentDidMount=="function"&&(r.flags|=4194308)):(typeof x.componentDidMount=="function"&&(r.flags|=4194308),r.memoizedProps=s,r.memoizedState=y),x.props=s,x.state=y,x.context=L,s=g):(typeof x.componentDidMount=="function"&&(r.flags|=4194308),s=!1)}else{x=r.stateNode,Gd(t,r),g=r.memoizedProps,L=r.type===r.elementType?g:Zt(r.type,g),x.props=L,V=r.pendingProps,B=x.context,y=n.contextType,typeof y=="object"&&y!==null?y=Wt(y):(y=Ct(n)?gn:pt.current,y=Gn(r,y));var J=n.getDerivedStateFromProps;(U=typeof J=="function"||typeof x.getSnapshotBeforeUpdate=="function")||typeof x.UNSAFE_componentWillReceiveProps!="function"&&typeof x.componentWillReceiveProps!="function"||(g!==V||B!==y)&&jc(r,x,s,y),Vr=!1,B=r.memoizedState,x.state=B,Gs(r,s,x,a);var ne=r.memoizedState;g!==V||B!==ne||St.current||Vr?(typeof J=="function"&&(Ml(r,n,J,s),ne=r.memoizedState),(L=Vr||gc(r,n,L,s,B,ne,y)||!1)?(U||typeof x.UNSAFE_componentWillUpdate!="function"&&typeof x.componentWillUpdate!="function"||(typeof x.componentWillUpdate=="function"&&x.componentWillUpdate(s,ne,y),typeof x.UNSAFE_componentWillUpdate=="function"&&x.UNSAFE_componentWillUpdate(s,ne,y)),typeof x.componentDidUpdate=="function"&&(r.flags|=4),typeof x.getSnapshotBeforeUpdate=="function"&&(r.flags|=1024)):(typeof x.componentDidUpdate!="function"||g===t.memoizedProps&&B===t.memoizedState||(r.flags|=4),typeof x.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&B===t.memoizedState||(r.flags|=1024),r.memoizedProps=s,r.memoizedState=ne),x.props=s,x.state=ne,x.context=y,s=L):(typeof x.componentDidUpdate!="function"||g===t.memoizedProps&&B===t.memoizedState||(r.flags|=4),typeof x.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&B===t.memoizedState||(r.flags|=1024),s=!1)}return Al(t,r,n,s,d,a)}function Al(t,r,n,s,a,d){Ec(t,r);var x=(r.flags&128)!==0;if(!s&&!x)return a&&Fd(r,n,!1),zr(t,r,d);s=r.stateNode,Vm.current=r;var g=x&&typeof n.getDerivedStateFromError!="function"?null:s.render();return r.flags|=1,t!==null&&x?(r.child=Qn(r,t.child,null,d),r.child=Qn(r,null,g,d)):kt(t,r,g,d),r.memoizedState=s.state,a&&Fd(r,n,!0),r.child}function Pc(t){var r=t.stateNode;r.pendingContext?Dd(t,r.pendingContext,r.pendingContext!==r.context):r.context&&Dd(t,r.context,!1),vl(t,r.containerInfo)}function Mc(t,r,n,s,a){return Xn(),hl(a),r.flags|=256,kt(t,r,n,s),r.child}var Bl={dehydrated:null,treeContext:null,retryLane:0};function Ol(t){return{baseLanes:t,cachePool:null,transitions:null}}function Dc(t,r,n){var s=r.pendingProps,a=Je.current,d=!1,x=(r.flags&128)!==0,g;if((g=x)||(g=t!==null&&t.memoizedState===null?!1:(a&2)!==0),g?(d=!0,r.flags&=-129):(t===null||t.memoizedState!==null)&&(a|=1),Ve(Je,a&1),t===null)return ml(r),t=r.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?((r.mode&1)===0?r.lanes=1:t.data==="$!"?r.lanes=8:r.lanes=1073741824,null):(x=s.children,t=s.fallback,d?(s=r.mode,d=r.child,x={mode:"hidden",children:x},(s&1)===0&&d!==null?(d.childLanes=0,d.pendingProps=x):d=ha(x,s,0,null),t=Cn(t,s,n,null),d.return=r,t.return=r,d.sibling=t,r.child=d,r.child.memoizedState=Ol(n),r.memoizedState=Bl,t):_l(r,x));if(a=t.memoizedState,a!==null&&(g=a.dehydrated,g!==null))return $m(t,r,x,s,g,a,n);if(d){d=s.fallback,x=r.mode,a=t.child,g=a.sibling;var y={mode:"hidden",children:s.children};return(x&1)===0&&r.child!==a?(s=r.child,s.childLanes=0,s.pendingProps=y,r.deletions=null):(s=Kr(a,y),s.subtreeFlags=a.subtreeFlags&14680064),g!==null?d=Kr(g,d):(d=Cn(d,x,n,null),d.flags|=2),d.return=r,s.return=r,s.sibling=d,r.child=s,s=d,d=r.child,x=t.child.memoizedState,x=x===null?Ol(n):{baseLanes:x.baseLanes|n,cachePool:null,transitions:x.transitions},d.memoizedState=x,d.childLanes=t.childLanes&~n,r.memoizedState=Bl,s}return d=t.child,t=d.sibling,s=Kr(d,{mode:"visible",children:s.children}),(r.mode&1)===0&&(s.lanes=n),s.return=r,s.sibling=null,t!==null&&(n=r.deletions,n===null?(r.deletions=[t],r.flags|=16):n.push(t)),r.child=s,r.memoizedState=null,s}function _l(t,r){return r=ha({mode:"visible",children:r},t.mode,0,null),r.return=t,t.child=r}function ea(t,r,n,s){return s!==null&&hl(s),Qn(r,t.child,null,n),t=_l(r,r.pendingProps.children),t.flags|=2,r.memoizedState=null,t}function $m(t,r,n,s,a,d,x){if(n)return r.flags&256?(r.flags&=-257,s=Ll(Error(o(422))),ea(t,r,x,s)):r.memoizedState!==null?(r.child=t.child,r.flags|=128,null):(d=s.fallback,a=r.mode,s=ha({mode:"visible",children:s.children},a,0,null),d=Cn(d,a,x,null),d.flags|=2,s.return=r,d.return=r,s.sibling=d,r.child=s,(r.mode&1)!==0&&Qn(r,t.child,null,x),r.child.memoizedState=Ol(x),r.memoizedState=Bl,d);if((r.mode&1)===0)return ea(t,r,x,null);if(a.data==="$!"){if(s=a.nextSibling&&a.nextSibling.dataset,s)var g=s.dgst;return s=g,d=Error(o(419)),s=Ll(d,s,void 0),ea(t,r,x,s)}if(g=(x&t.childLanes)!==0,Tt||g){if(s=xt,s!==null){switch(x&-x){case 4:a=2;break;case 16:a=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:a=32;break;case 536870912:a=268435456;break;default:a=0}a=(a&(s.suspendedLanes|x))!==0?0:a,a!==0&&a!==d.retryLane&&(d.retryLane=a,kr(t,a),rr(s,t,a,-1))}return ro(),s=Ll(Error(o(421))),ea(t,r,x,s)}return a.data==="$?"?(r.flags|=128,r.child=t.child,r=ih.bind(null,t),a._reactRetry=r,null):(t=d.treeContext,Ft=_r(a.nextSibling),Lt=r,Ke=!0,Jt=null,t!==null&&(Ut[Ht++]=vr,Ut[Ht++]=yr,Ut[Ht++]=bn,vr=t.id,yr=t.overflow,bn=r),r=_l(r,s.children),r.flags|=4096,r)}function Lc(t,r,n){t.lanes|=r;var s=t.alternate;s!==null&&(s.lanes|=r),gl(t.return,r,n)}function Ul(t,r,n,s,a){var d=t.memoizedState;d===null?t.memoizedState={isBackwards:r,rendering:null,renderingStartTime:0,last:s,tail:n,tailMode:a}:(d.isBackwards=r,d.rendering=null,d.renderingStartTime=0,d.last=s,d.tail=n,d.tailMode=a)}function Fc(t,r,n){var s=r.pendingProps,a=s.revealOrder,d=s.tail;if(kt(t,r,s.children,n),s=Je.current,(s&2)!==0)s=s&1|2,r.flags|=128;else{if(t!==null&&(t.flags&128)!==0)e:for(t=r.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Lc(t,n,r);else if(t.tag===19)Lc(t,n,r);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===r)break e;for(;t.sibling===null;){if(t.return===null||t.return===r)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}s&=1}if(Ve(Je,s),(r.mode&1)===0)r.memoizedState=null;else switch(a){case"forwards":for(n=r.child,a=null;n!==null;)t=n.alternate,t!==null&&qs(t)===null&&(a=n),n=n.sibling;n=a,n===null?(a=r.child,r.child=null):(a=n.sibling,n.sibling=null),Ul(r,!1,a,n,d);break;case"backwards":for(n=null,a=r.child,r.child=null;a!==null;){if(t=a.alternate,t!==null&&qs(t)===null){r.child=a;break}t=a.sibling,a.sibling=n,n=a,a=t}Ul(r,!0,n,null,d);break;case"together":Ul(r,!1,null,null,void 0);break;default:r.memoizedState=null}return r.child}function ta(t,r){(r.mode&1)===0&&t!==null&&(t.alternate=null,r.alternate=null,r.flags|=2)}function zr(t,r,n){if(t!==null&&(r.dependencies=t.dependencies),wn|=r.lanes,(n&r.childLanes)===0)return null;if(t!==null&&r.child!==t.child)throw Error(o(153));if(r.child!==null){for(t=r.child,n=Kr(t,t.pendingProps),r.child=n,n.return=r;t.sibling!==null;)t=t.sibling,n=n.sibling=Kr(t,t.pendingProps),n.return=r;n.sibling=null}return r.child}function Gm(t,r,n){switch(r.tag){case 3:Pc(r),Xn();break;case 5:Xd(r);break;case 1:Ct(r.type)&&As(r);break;case 4:vl(r,r.stateNode.containerInfo);break;case 10:var s=r.type._context,a=r.memoizedProps.value;Ve(Ws,s._currentValue),s._currentValue=a;break;case 13:if(s=r.memoizedState,s!==null)return s.dehydrated!==null?(Ve(Je,Je.current&1),r.flags|=128,null):(n&r.child.childLanes)!==0?Dc(t,r,n):(Ve(Je,Je.current&1),t=zr(t,r,n),t!==null?t.sibling:null);Ve(Je,Je.current&1);break;case 19:if(s=(n&r.childLanes)!==0,(t.flags&128)!==0){if(s)return Fc(t,r,n);r.flags|=128}if(a=r.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),Ve(Je,Je.current),s)break;return null;case 22:case 23:return r.lanes=0,Tc(t,r,n)}return zr(t,r,n)}var Ic,Hl,Ac,Bc;Ic=function(t,r){for(var n=r.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===r)break;for(;n.sibling===null;){if(n.return===null||n.return===r)return;n=n.return}n.sibling.return=n.return,n=n.sibling}},Hl=function(){},Ac=function(t,r,n,s){var a=t.memoizedProps;if(a!==s){t=r.stateNode,yn(or.current);var d=null;switch(n){case"input":a=Mn(t,a),s=Mn(t,s),d=[];break;case"select":a=X({},a,{value:void 0}),s=X({},s,{value:void 0}),d=[];break;case"textarea":a=di(t,a),s=di(t,s),d=[];break;default:typeof a.onClick!="function"&&typeof s.onClick=="function"&&(t.onclick=Ls)}Ln(n,s);var x;n=null;for(L in a)if(!s.hasOwnProperty(L)&&a.hasOwnProperty(L)&&a[L]!=null)if(L==="style"){var g=a[L];for(x in g)g.hasOwnProperty(x)&&(n||(n={}),n[x]="")}else L!=="dangerouslySetInnerHTML"&&L!=="children"&&L!=="suppressContentEditableWarning"&&L!=="suppressHydrationWarning"&&L!=="autoFocus"&&(c.hasOwnProperty(L)?d||(d=[]):(d=d||[]).push(L,null));for(L in s){var y=s[L];if(g=a!=null?a[L]:void 0,s.hasOwnProperty(L)&&y!==g&&(y!=null||g!=null))if(L==="style")if(g){for(x in g)!g.hasOwnProperty(x)||y&&y.hasOwnProperty(x)||(n||(n={}),n[x]="");for(x in y)y.hasOwnProperty(x)&&g[x]!==y[x]&&(n||(n={}),n[x]=y[x])}else n||(d||(d=[]),d.push(L,n)),n=y;else L==="dangerouslySetInnerHTML"?(y=y?y.__html:void 0,g=g?g.__html:void 0,y!=null&&g!==y&&(d=d||[]).push(L,y)):L==="children"?typeof y!="string"&&typeof y!="number"||(d=d||[]).push(L,""+y):L!=="suppressContentEditableWarning"&&L!=="suppressHydrationWarning"&&(c.hasOwnProperty(L)?(y!=null&&L==="onScroll"&&qe("scroll",t),d||g===y||(d=[])):(d=d||[]).push(L,y))}n&&(d=d||[]).push("style",n);var L=d;(r.updateQueue=L)&&(r.flags|=4)}},Bc=function(t,r,n,s){n!==s&&(r.flags|=4)};function Wi(t,r){if(!Ke)switch(t.tailMode){case"hidden":r=t.tail;for(var n=null;r!==null;)r.alternate!==null&&(n=r),r=r.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var s=null;n!==null;)n.alternate!==null&&(s=n),n=n.sibling;s===null?r||t.tail===null?t.tail=null:t.tail.sibling=null:s.sibling=null}}function gt(t){var r=t.alternate!==null&&t.alternate.child===t.child,n=0,s=0;if(r)for(var a=t.child;a!==null;)n|=a.lanes|a.childLanes,s|=a.subtreeFlags&14680064,s|=a.flags&14680064,a.return=t,a=a.sibling;else for(a=t.child;a!==null;)n|=a.lanes|a.childLanes,s|=a.subtreeFlags,s|=a.flags,a.return=t,a=a.sibling;return t.subtreeFlags|=s,t.childLanes=n,r}function qm(t,r,n){var s=r.pendingProps;switch(cl(r),r.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return gt(r),null;case 1:return Ct(r.type)&&Is(),gt(r),null;case 3:return s=r.stateNode,Zn(),Ye(St),Ye(pt),wl(),s.pendingContext&&(s.context=s.pendingContext,s.pendingContext=null),(t===null||t.child===null)&&(Us(r)?r.flags|=4:t===null||t.memoizedState.isDehydrated&&(r.flags&256)===0||(r.flags|=1024,Jt!==null&&(Zl(Jt),Jt=null))),Hl(t,r),gt(r),null;case 5:yl(r);var a=yn(Bi.current);if(n=r.type,t!==null&&r.stateNode!=null)Ac(t,r,n,s,a),t.ref!==r.ref&&(r.flags|=512,r.flags|=2097152);else{if(!s){if(r.stateNode===null)throw Error(o(166));return gt(r),null}if(t=yn(or.current),Us(r)){s=r.stateNode,n=r.type;var d=r.memoizedProps;switch(s[lr]=r,s[Di]=d,t=(r.mode&1)!==0,n){case"dialog":qe("cancel",s),qe("close",s);break;case"iframe":case"object":case"embed":qe("load",s);break;case"video":case"audio":for(a=0;a<Ri.length;a++)qe(Ri[a],s);break;case"source":qe("error",s);break;case"img":case"image":case"link":qe("error",s),qe("load",s);break;case"details":qe("toggle",s);break;case"input":ms(s,d),qe("invalid",s);break;case"select":s._wrapperState={wasMultiple:!!d.multiple},qe("invalid",s);break;case"textarea":us(s,d),qe("invalid",s)}Ln(n,d),a=null;for(var x in d)if(d.hasOwnProperty(x)){var g=d[x];x==="children"?typeof g=="string"?s.textContent!==g&&(d.suppressHydrationWarning!==!0&&Ds(s.textContent,g,t),a=["children",g]):typeof g=="number"&&s.textContent!==""+g&&(d.suppressHydrationWarning!==!0&&Ds(s.textContent,g,t),a=["children",""+g]):c.hasOwnProperty(x)&&g!=null&&x==="onScroll"&&qe("scroll",s)}switch(n){case"input":Pn(s),hs(s,d,!0);break;case"textarea":Pn(s),Tr(s);break;case"select":case"option":break;default:typeof d.onClick=="function"&&(s.onclick=Ls)}s=a,r.updateQueue=s,s!==null&&(r.flags|=4)}else{x=a.nodeType===9?a:a.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=ci(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=x.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof s.is=="string"?t=x.createElement(n,{is:s.is}):(t=x.createElement(n),n==="select"&&(x=t,s.multiple?x.multiple=!0:s.size&&(x.size=s.size))):t=x.createElementNS(t,n),t[lr]=r,t[Di]=s,Ic(t,r,!1,!1),r.stateNode=t;e:{switch(x=Fn(n,s),n){case"dialog":qe("cancel",t),qe("close",t),a=s;break;case"iframe":case"object":case"embed":qe("load",t),a=s;break;case"video":case"audio":for(a=0;a<Ri.length;a++)qe(Ri[a],t);a=s;break;case"source":qe("error",t),a=s;break;case"img":case"image":case"link":qe("error",t),qe("load",t),a=s;break;case"details":qe("toggle",t),a=s;break;case"input":ms(t,s),a=Mn(t,s),qe("invalid",t);break;case"option":a=s;break;case"select":t._wrapperState={wasMultiple:!!s.multiple},a=X({},s,{value:void 0}),qe("invalid",t);break;case"textarea":us(t,s),a=di(t,s),qe("invalid",t);break;default:a=s}Ln(n,a),g=a;for(d in g)if(g.hasOwnProperty(d)){var y=g[d];d==="style"?Ot(t,y):d==="dangerouslySetInnerHTML"?(y=y?y.__html:void 0,y!=null&&Bt(t,y)):d==="children"?typeof y=="string"?(n!=="textarea"||y!=="")&&Er(t,y):typeof y=="number"&&Er(t,""+y):d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&d!=="autoFocus"&&(c.hasOwnProperty(d)?y!=null&&d==="onScroll"&&qe("scroll",t):y!=null&&K(t,d,y,x))}switch(n){case"input":Pn(t),hs(t,s,!1);break;case"textarea":Pn(t),Tr(t);break;case"option":s.value!=null&&t.setAttribute("value",""+Re(s.value));break;case"select":t.multiple=!!s.multiple,d=s.value,d!=null?Cr(t,!!s.multiple,d,!1):s.defaultValue!=null&&Cr(t,!!s.multiple,s.defaultValue,!0);break;default:typeof a.onClick=="function"&&(t.onclick=Ls)}switch(n){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break e;case"img":s=!0;break e;default:s=!1}}s&&(r.flags|=4)}r.ref!==null&&(r.flags|=512,r.flags|=2097152)}return gt(r),null;case 6:if(t&&r.stateNode!=null)Bc(t,r,t.memoizedProps,s);else{if(typeof s!="string"&&r.stateNode===null)throw Error(o(166));if(n=yn(Bi.current),yn(or.current),Us(r)){if(s=r.stateNode,n=r.memoizedProps,s[lr]=r,(d=s.nodeValue!==n)&&(t=Lt,t!==null))switch(t.tag){case 3:Ds(s.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&Ds(s.nodeValue,n,(t.mode&1)!==0)}d&&(r.flags|=4)}else s=(n.nodeType===9?n:n.ownerDocument).createTextNode(s),s[lr]=r,r.stateNode=s}return gt(r),null;case 13:if(Ye(Je),s=r.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(Ke&&Ft!==null&&(r.mode&1)!==0&&(r.flags&128)===0)Ud(),Xn(),r.flags|=98560,d=!1;else if(d=Us(r),s!==null&&s.dehydrated!==null){if(t===null){if(!d)throw Error(o(318));if(d=r.memoizedState,d=d!==null?d.dehydrated:null,!d)throw Error(o(317));d[lr]=r}else Xn(),(r.flags&128)===0&&(r.memoizedState=null),r.flags|=4;gt(r),d=!1}else Jt!==null&&(Zl(Jt),Jt=null),d=!0;if(!d)return r.flags&65536?r:null}return(r.flags&128)!==0?(r.lanes=n,r):(s=s!==null,s!==(t!==null&&t.memoizedState!==null)&&s&&(r.child.flags|=8192,(r.mode&1)!==0&&(t===null||(Je.current&1)!==0?ot===0&&(ot=3):ro())),r.updateQueue!==null&&(r.flags|=4),gt(r),null);case 4:return Zn(),Hl(t,r),t===null&&Pi(r.stateNode.containerInfo),gt(r),null;case 10:return fl(r.type._context),gt(r),null;case 17:return Ct(r.type)&&Is(),gt(r),null;case 19:if(Ye(Je),d=r.memoizedState,d===null)return gt(r),null;if(s=(r.flags&128)!==0,x=d.rendering,x===null)if(s)Wi(d,!1);else{if(ot!==0||t!==null&&(t.flags&128)!==0)for(t=r.child;t!==null;){if(x=qs(t),x!==null){for(r.flags|=128,Wi(d,!1),s=x.updateQueue,s!==null&&(r.updateQueue=s,r.flags|=4),r.subtreeFlags=0,s=n,n=r.child;n!==null;)d=n,t=s,d.flags&=14680066,x=d.alternate,x===null?(d.childLanes=0,d.lanes=t,d.child=null,d.subtreeFlags=0,d.memoizedProps=null,d.memoizedState=null,d.updateQueue=null,d.dependencies=null,d.stateNode=null):(d.childLanes=x.childLanes,d.lanes=x.lanes,d.child=x.child,d.subtreeFlags=0,d.deletions=null,d.memoizedProps=x.memoizedProps,d.memoizedState=x.memoizedState,d.updateQueue=x.updateQueue,d.type=x.type,t=x.dependencies,d.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return Ve(Je,Je.current&1|2),r.child}t=t.sibling}d.tail!==null&&_e()>ni&&(r.flags|=128,s=!0,Wi(d,!1),r.lanes=4194304)}else{if(!s)if(t=qs(x),t!==null){if(r.flags|=128,s=!0,n=t.updateQueue,n!==null&&(r.updateQueue=n,r.flags|=4),Wi(d,!0),d.tail===null&&d.tailMode==="hidden"&&!x.alternate&&!Ke)return gt(r),null}else 2*_e()-d.renderingStartTime>ni&&n!==1073741824&&(r.flags|=128,s=!0,Wi(d,!1),r.lanes=4194304);d.isBackwards?(x.sibling=r.child,r.child=x):(n=d.last,n!==null?n.sibling=x:r.child=x,d.last=x)}return d.tail!==null?(r=d.tail,d.rendering=r,d.tail=r.sibling,d.renderingStartTime=_e(),r.sibling=null,n=Je.current,Ve(Je,s?n&1|2:n&1),r):(gt(r),null);case 22:case 23:return to(),s=r.memoizedState!==null,t!==null&&t.memoizedState!==null!==s&&(r.flags|=8192),s&&(r.mode&1)!==0?(It&1073741824)!==0&&(gt(r),r.subtreeFlags&6&&(r.flags|=8192)):gt(r),null;case 24:return null;case 25:return null}throw Error(o(156,r.tag))}function Ym(t,r){switch(cl(r),r.tag){case 1:return Ct(r.type)&&Is(),t=r.flags,t&65536?(r.flags=t&-65537|128,r):null;case 3:return Zn(),Ye(St),Ye(pt),wl(),t=r.flags,(t&65536)!==0&&(t&128)===0?(r.flags=t&-65537|128,r):null;case 5:return yl(r),null;case 13:if(Ye(Je),t=r.memoizedState,t!==null&&t.dehydrated!==null){if(r.alternate===null)throw Error(o(340));Xn()}return t=r.flags,t&65536?(r.flags=t&-65537|128,r):null;case 19:return Ye(Je),null;case 4:return Zn(),null;case 10:return fl(r.type._context),null;case 22:case 23:return to(),null;case 24:return null;default:return null}}var ra=!1,bt=!1,Xm=typeof WeakSet=="function"?WeakSet:Set,ee=null;function ti(t,r){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(s){et(t,r,s)}else n.current=null}function Wl(t,r,n){try{n()}catch(s){et(t,r,s)}}var Oc=!1;function Qm(t,r){if(tl=ks,t=gd(),qa(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var s=n.getSelection&&n.getSelection();if(s&&s.rangeCount!==0){n=s.anchorNode;var a=s.anchorOffset,d=s.focusNode;s=s.focusOffset;try{n.nodeType,d.nodeType}catch{n=null;break e}var x=0,g=-1,y=-1,L=0,U=0,V=t,B=null;t:for(;;){for(var J;V!==n||a!==0&&V.nodeType!==3||(g=x+a),V!==d||s!==0&&V.nodeType!==3||(y=x+s),V.nodeType===3&&(x+=V.nodeValue.length),(J=V.firstChild)!==null;)B=V,V=J;for(;;){if(V===t)break t;if(B===n&&++L===a&&(g=x),B===d&&++U===s&&(y=x),(J=V.nextSibling)!==null)break;V=B,B=V.parentNode}V=J}n=g===-1||y===-1?null:{start:g,end:y}}else n=null}n=n||{start:0,end:0}}else n=null;for(rl={focusedElem:t,selectionRange:n},ks=!1,ee=r;ee!==null;)if(r=ee,t=r.child,(r.subtreeFlags&1028)!==0&&t!==null)t.return=r,ee=t;else for(;ee!==null;){r=ee;try{var ne=r.alternate;if((r.flags&1024)!==0)switch(r.tag){case 0:case 11:case 15:break;case 1:if(ne!==null){var se=ne.memoizedProps,rt=ne.memoizedState,T=r.stateNode,k=T.getSnapshotBeforeUpdate(r.elementType===r.type?se:Zt(r.type,se),rt);T.__reactInternalSnapshotBeforeUpdate=k}break;case 3:var E=r.stateNode.containerInfo;E.nodeType===1?E.textContent="":E.nodeType===9&&E.documentElement&&E.removeChild(E.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(o(163))}}catch(q){et(r,r.return,q)}if(t=r.sibling,t!==null){t.return=r.return,ee=t;break}ee=r.return}return ne=Oc,Oc=!1,ne}function Vi(t,r,n){var s=r.updateQueue;if(s=s!==null?s.lastEffect:null,s!==null){var a=s=s.next;do{if((a.tag&t)===t){var d=a.destroy;a.destroy=void 0,d!==void 0&&Wl(r,n,d)}a=a.next}while(a!==s)}}function na(t,r){if(r=r.updateQueue,r=r!==null?r.lastEffect:null,r!==null){var n=r=r.next;do{if((n.tag&t)===t){var s=n.create;n.destroy=s()}n=n.next}while(n!==r)}}function Vl(t){var r=t.ref;if(r!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof r=="function"?r(t):r.current=t}}function _c(t){var r=t.alternate;r!==null&&(t.alternate=null,_c(r)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(r=t.stateNode,r!==null&&(delete r[lr],delete r[Di],delete r[al],delete r[Mm],delete r[Dm])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function Uc(t){return t.tag===5||t.tag===3||t.tag===4}function Hc(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||Uc(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function $l(t,r,n){var s=t.tag;if(s===5||s===6)t=t.stateNode,r?n.nodeType===8?n.parentNode.insertBefore(t,r):n.insertBefore(t,r):(n.nodeType===8?(r=n.parentNode,r.insertBefore(t,n)):(r=n,r.appendChild(t)),n=n._reactRootContainer,n!=null||r.onclick!==null||(r.onclick=Ls));else if(s!==4&&(t=t.child,t!==null))for($l(t,r,n),t=t.sibling;t!==null;)$l(t,r,n),t=t.sibling}function Gl(t,r,n){var s=t.tag;if(s===5||s===6)t=t.stateNode,r?n.insertBefore(t,r):n.appendChild(t);else if(s!==4&&(t=t.child,t!==null))for(Gl(t,r,n),t=t.sibling;t!==null;)Gl(t,r,n),t=t.sibling}var ht=null,er=!1;function Gr(t,r,n){for(n=n.child;n!==null;)Wc(t,r,n),n=n.sibling}function Wc(t,r,n){if(yt&&typeof yt.onCommitFiberUnmount=="function")try{yt.onCommitFiberUnmount(pr,n)}catch{}switch(n.tag){case 5:bt||ti(n,r);case 6:var s=ht,a=er;ht=null,Gr(t,r,n),ht=s,er=a,ht!==null&&(er?(t=ht,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):ht.removeChild(n.stateNode));break;case 18:ht!==null&&(er?(t=ht,n=n.stateNode,t.nodeType===8?sl(t.parentNode,n):t.nodeType===1&&sl(t,n),ki(t)):sl(ht,n.stateNode));break;case 4:s=ht,a=er,ht=n.stateNode.containerInfo,er=!0,Gr(t,r,n),ht=s,er=a;break;case 0:case 11:case 14:case 15:if(!bt&&(s=n.updateQueue,s!==null&&(s=s.lastEffect,s!==null))){a=s=s.next;do{var d=a,x=d.destroy;d=d.tag,x!==void 0&&((d&2)!==0||(d&4)!==0)&&Wl(n,r,x),a=a.next}while(a!==s)}Gr(t,r,n);break;case 1:if(!bt&&(ti(n,r),s=n.stateNode,typeof s.componentWillUnmount=="function"))try{s.props=n.memoizedProps,s.state=n.memoizedState,s.componentWillUnmount()}catch(g){et(n,r,g)}Gr(t,r,n);break;case 21:Gr(t,r,n);break;case 22:n.mode&1?(bt=(s=bt)||n.memoizedState!==null,Gr(t,r,n),bt=s):Gr(t,r,n);break;default:Gr(t,r,n)}}function Vc(t){var r=t.updateQueue;if(r!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new Xm),r.forEach(function(s){var a=sh.bind(null,t,s);n.has(s)||(n.add(s),s.then(a,a))})}}function tr(t,r){var n=r.deletions;if(n!==null)for(var s=0;s<n.length;s++){var a=n[s];try{var d=t,x=r,g=x;e:for(;g!==null;){switch(g.tag){case 5:ht=g.stateNode,er=!1;break e;case 3:ht=g.stateNode.containerInfo,er=!0;break e;case 4:ht=g.stateNode.containerInfo,er=!0;break e}g=g.return}if(ht===null)throw Error(o(160));Wc(d,x,a),ht=null,er=!1;var y=a.alternate;y!==null&&(y.return=null),a.return=null}catch(L){et(a,r,L)}}if(r.subtreeFlags&12854)for(r=r.child;r!==null;)$c(r,t),r=r.sibling}function $c(t,r){var n=t.alternate,s=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(tr(r,t),cr(t),s&4){try{Vi(3,t,t.return),na(3,t)}catch(se){et(t,t.return,se)}try{Vi(5,t,t.return)}catch(se){et(t,t.return,se)}}break;case 1:tr(r,t),cr(t),s&512&&n!==null&&ti(n,n.return);break;case 5:if(tr(r,t),cr(t),s&512&&n!==null&&ti(n,n.return),t.flags&32){var a=t.stateNode;try{Er(a,"")}catch(se){et(t,t.return,se)}}if(s&4&&(a=t.stateNode,a!=null)){var d=t.memoizedProps,x=n!==null?n.memoizedProps:d,g=t.type,y=t.updateQueue;if(t.updateQueue=null,y!==null)try{g==="input"&&d.type==="radio"&&d.name!=null&&nr(a,d),Fn(g,x);var L=Fn(g,d);for(x=0;x<y.length;x+=2){var U=y[x],V=y[x+1];U==="style"?Ot(a,V):U==="dangerouslySetInnerHTML"?Bt(a,V):U==="children"?Er(a,V):K(a,U,V,L)}switch(g){case"input":oi(a,d);break;case"textarea":ir(a,d);break;case"select":var B=a._wrapperState.wasMultiple;a._wrapperState.wasMultiple=!!d.multiple;var J=d.value;J!=null?Cr(a,!!d.multiple,J,!1):B!==!!d.multiple&&(d.defaultValue!=null?Cr(a,!!d.multiple,d.defaultValue,!0):Cr(a,!!d.multiple,d.multiple?[]:"",!1))}a[Di]=d}catch(se){et(t,t.return,se)}}break;case 6:if(tr(r,t),cr(t),s&4){if(t.stateNode===null)throw Error(o(162));a=t.stateNode,d=t.memoizedProps;try{a.nodeValue=d}catch(se){et(t,t.return,se)}}break;case 3:if(tr(r,t),cr(t),s&4&&n!==null&&n.memoizedState.isDehydrated)try{ki(r.containerInfo)}catch(se){et(t,t.return,se)}break;case 4:tr(r,t),cr(t);break;case 13:tr(r,t),cr(t),a=t.child,a.flags&8192&&(d=a.memoizedState!==null,a.stateNode.isHidden=d,!d||a.alternate!==null&&a.alternate.memoizedState!==null||(Xl=_e())),s&4&&Vc(t);break;case 22:if(U=n!==null&&n.memoizedState!==null,t.mode&1?(bt=(L=bt)||U,tr(r,t),bt=L):tr(r,t),cr(t),s&8192){if(L=t.memoizedState!==null,(t.stateNode.isHidden=L)&&!U&&(t.mode&1)!==0)for(ee=t,U=t.child;U!==null;){for(V=ee=U;ee!==null;){switch(B=ee,J=B.child,B.tag){case 0:case 11:case 14:case 15:Vi(4,B,B.return);break;case 1:ti(B,B.return);var ne=B.stateNode;if(typeof ne.componentWillUnmount=="function"){s=B,n=B.return;try{r=s,ne.props=r.memoizedProps,ne.state=r.memoizedState,ne.componentWillUnmount()}catch(se){et(s,n,se)}}break;case 5:ti(B,B.return);break;case 22:if(B.memoizedState!==null){Yc(V);continue}}J!==null?(J.return=B,ee=J):Yc(V)}U=U.sibling}e:for(U=null,V=t;;){if(V.tag===5){if(U===null){U=V;try{a=V.stateNode,L?(d=a.style,typeof d.setProperty=="function"?d.setProperty("display","none","important"):d.display="none"):(g=V.stateNode,y=V.memoizedProps.style,x=y!=null&&y.hasOwnProperty("display")?y.display:null,g.style.display=ps("display",x))}catch(se){et(t,t.return,se)}}}else if(V.tag===6){if(U===null)try{V.stateNode.nodeValue=L?"":V.memoizedProps}catch(se){et(t,t.return,se)}}else if((V.tag!==22&&V.tag!==23||V.memoizedState===null||V===t)&&V.child!==null){V.child.return=V,V=V.child;continue}if(V===t)break e;for(;V.sibling===null;){if(V.return===null||V.return===t)break e;U===V&&(U=null),V=V.return}U===V&&(U=null),V.sibling.return=V.return,V=V.sibling}}break;case 19:tr(r,t),cr(t),s&4&&Vc(t);break;case 21:break;default:tr(r,t),cr(t)}}function cr(t){var r=t.flags;if(r&2){try{e:{for(var n=t.return;n!==null;){if(Uc(n)){var s=n;break e}n=n.return}throw Error(o(160))}switch(s.tag){case 5:var a=s.stateNode;s.flags&32&&(Er(a,""),s.flags&=-33);var d=Hc(t);Gl(t,d,a);break;case 3:case 4:var x=s.stateNode.containerInfo,g=Hc(t);$l(t,g,x);break;default:throw Error(o(161))}}catch(y){et(t,t.return,y)}t.flags&=-3}r&4096&&(t.flags&=-4097)}function Km(t,r,n){ee=t,Gc(t)}function Gc(t,r,n){for(var s=(t.mode&1)!==0;ee!==null;){var a=ee,d=a.child;if(a.tag===22&&s){var x=a.memoizedState!==null||ra;if(!x){var g=a.alternate,y=g!==null&&g.memoizedState!==null||bt;g=ra;var L=bt;if(ra=x,(bt=y)&&!L)for(ee=a;ee!==null;)x=ee,y=x.child,x.tag===22&&x.memoizedState!==null?Xc(a):y!==null?(y.return=x,ee=y):Xc(a);for(;d!==null;)ee=d,Gc(d),d=d.sibling;ee=a,ra=g,bt=L}qc(t)}else(a.subtreeFlags&8772)!==0&&d!==null?(d.return=a,ee=d):qc(t)}}function qc(t){for(;ee!==null;){var r=ee;if((r.flags&8772)!==0){var n=r.alternate;try{if((r.flags&8772)!==0)switch(r.tag){case 0:case 11:case 15:bt||na(5,r);break;case 1:var s=r.stateNode;if(r.flags&4&&!bt)if(n===null)s.componentDidMount();else{var a=r.elementType===r.type?n.memoizedProps:Zt(r.type,n.memoizedProps);s.componentDidUpdate(a,n.memoizedState,s.__reactInternalSnapshotBeforeUpdate)}var d=r.updateQueue;d!==null&&Yd(r,d,s);break;case 3:var x=r.updateQueue;if(x!==null){if(n=null,r.child!==null)switch(r.child.tag){case 5:n=r.child.stateNode;break;case 1:n=r.child.stateNode}Yd(r,x,n)}break;case 5:var g=r.stateNode;if(n===null&&r.flags&4){n=g;var y=r.memoizedProps;switch(r.type){case"button":case"input":case"select":case"textarea":y.autoFocus&&n.focus();break;case"img":y.src&&(n.src=y.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(r.memoizedState===null){var L=r.alternate;if(L!==null){var U=L.memoizedState;if(U!==null){var V=U.dehydrated;V!==null&&ki(V)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(o(163))}bt||r.flags&512&&Vl(r)}catch(B){et(r,r.return,B)}}if(r===t){ee=null;break}if(n=r.sibling,n!==null){n.return=r.return,ee=n;break}ee=r.return}}function Yc(t){for(;ee!==null;){var r=ee;if(r===t){ee=null;break}var n=r.sibling;if(n!==null){n.return=r.return,ee=n;break}ee=r.return}}function Xc(t){for(;ee!==null;){var r=ee;try{switch(r.tag){case 0:case 11:case 15:var n=r.return;try{na(4,r)}catch(y){et(r,n,y)}break;case 1:var s=r.stateNode;if(typeof s.componentDidMount=="function"){var a=r.return;try{s.componentDidMount()}catch(y){et(r,a,y)}}var d=r.return;try{Vl(r)}catch(y){et(r,d,y)}break;case 5:var x=r.return;try{Vl(r)}catch(y){et(r,x,y)}}}catch(y){et(r,r.return,y)}if(r===t){ee=null;break}var g=r.sibling;if(g!==null){g.return=r.return,ee=g;break}ee=r.return}}var Jm=Math.ceil,ia=he.ReactCurrentDispatcher,ql=he.ReactCurrentOwner,$t=he.ReactCurrentBatchConfig,Le=0,xt=null,it=null,ut=0,It=0,ri=Ur(0),ot=0,$i=null,wn=0,sa=0,Yl=0,Gi=null,Et=null,Xl=0,ni=1/0,Nr=null,aa=!1,Ql=null,qr=null,la=!1,Yr=null,oa=0,qi=0,Kl=null,da=-1,ca=0;function wt(){return(Le&6)!==0?_e():da!==-1?da:da=_e()}function Xr(t){return(t.mode&1)===0?1:(Le&2)!==0&&ut!==0?ut&-ut:Fm.transition!==null?(ca===0&&(ca=Ho()),ca):(t=Ue,t!==0||(t=window.event,t=t===void 0?16:Ko(t.type)),t)}function rr(t,r,n,s){if(50<qi)throw qi=0,Kl=null,Error(o(185));gi(t,n,s),((Le&2)===0||t!==xt)&&(t===xt&&((Le&2)===0&&(sa|=n),ot===4&&Qr(t,ut)),Rt(t,s),n===1&&Le===0&&(r.mode&1)===0&&(ni=_e()+500,Bs&&Wr()))}function Rt(t,r){var n=t.callbackNode;F0(t,r);var s=js(t,t===xt?ut:0);if(s===0)n!==null&&dt(n),t.callbackNode=null,t.callbackPriority=0;else if(r=s&-s,t.callbackPriority!==r){if(n!=null&&dt(n),r===1)t.tag===0?Lm(Kc.bind(null,t)):Id(Kc.bind(null,t)),Rm(function(){(Le&6)===0&&Wr()}),n=null;else{switch(Wo(s)){case 1:n=_t;break;case 4:n=Mt;break;case 16:n=Mr;break;case 536870912:n=ar;break;default:n=Mr}n=sx(n,Qc.bind(null,t))}t.callbackPriority=r,t.callbackNode=n}}function Qc(t,r){if(da=-1,ca=0,(Le&6)!==0)throw Error(o(327));var n=t.callbackNode;if(ii()&&t.callbackNode!==n)return null;var s=js(t,t===xt?ut:0);if(s===0)return null;if((s&30)!==0||(s&t.expiredLanes)!==0||r)r=xa(t,s);else{r=s;var a=Le;Le|=2;var d=Zc();(xt!==t||ut!==r)&&(Nr=null,ni=_e()+500,Nn(t,r));do try{th();break}catch(g){Jc(t,g)}while(!0);pl(),ia.current=d,Le=a,it!==null?r=0:(xt=null,ut=0,r=ot)}if(r!==0){if(r===2&&(a=Pa(t),a!==0&&(s=a,r=Jl(t,a))),r===1)throw n=$i,Nn(t,0),Qr(t,s),Rt(t,_e()),n;if(r===6)Qr(t,s);else{if(a=t.current.alternate,(s&30)===0&&!Zm(a)&&(r=xa(t,s),r===2&&(d=Pa(t),d!==0&&(s=d,r=Jl(t,d))),r===1))throw n=$i,Nn(t,0),Qr(t,s),Rt(t,_e()),n;switch(t.finishedWork=a,t.finishedLanes=s,r){case 0:case 1:throw Error(o(345));case 2:Sn(t,Et,Nr);break;case 3:if(Qr(t,s),(s&130023424)===s&&(r=Xl+500-_e(),10<r)){if(js(t,0)!==0)break;if(a=t.suspendedLanes,(a&s)!==s){wt(),t.pingedLanes|=t.suspendedLanes&a;break}t.timeoutHandle=il(Sn.bind(null,t,Et,Nr),r);break}Sn(t,Et,Nr);break;case 4:if(Qr(t,s),(s&4194240)===s)break;for(r=t.eventTimes,a=-1;0<s;){var x=31-He(s);d=1<<x,x=r[x],x>a&&(a=x),s&=~d}if(s=a,s=_e()-s,s=(120>s?120:480>s?480:1080>s?1080:1920>s?1920:3e3>s?3e3:4320>s?4320:1960*Jm(s/1960))-s,10<s){t.timeoutHandle=il(Sn.bind(null,t,Et,Nr),s);break}Sn(t,Et,Nr);break;case 5:Sn(t,Et,Nr);break;default:throw Error(o(329))}}}return Rt(t,_e()),t.callbackNode===n?Qc.bind(null,t):null}function Jl(t,r){var n=Gi;return t.current.memoizedState.isDehydrated&&(Nn(t,r).flags|=256),t=xa(t,r),t!==2&&(r=Et,Et=n,r!==null&&Zl(r)),t}function Zl(t){Et===null?Et=t:Et.push.apply(Et,t)}function Zm(t){for(var r=t;;){if(r.flags&16384){var n=r.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var s=0;s<n.length;s++){var a=n[s],d=a.getSnapshot;a=a.value;try{if(!Kt(d(),a))return!1}catch{return!1}}}if(n=r.child,r.subtreeFlags&16384&&n!==null)n.return=r,r=n;else{if(r===t)break;for(;r.sibling===null;){if(r.return===null||r.return===t)return!0;r=r.return}r.sibling.return=r.return,r=r.sibling}}return!0}function Qr(t,r){for(r&=~Yl,r&=~sa,t.suspendedLanes|=r,t.pingedLanes&=~r,t=t.expirationTimes;0<r;){var n=31-He(r),s=1<<n;t[n]=-1,r&=~s}}function Kc(t){if((Le&6)!==0)throw Error(o(327));ii();var r=js(t,0);if((r&1)===0)return Rt(t,_e()),null;var n=xa(t,r);if(t.tag!==0&&n===2){var s=Pa(t);s!==0&&(r=s,n=Jl(t,s))}if(n===1)throw n=$i,Nn(t,0),Qr(t,r),Rt(t,_e()),n;if(n===6)throw Error(o(345));return t.finishedWork=t.current.alternate,t.finishedLanes=r,Sn(t,Et,Nr),Rt(t,_e()),null}function eo(t,r){var n=Le;Le|=1;try{return t(r)}finally{Le=n,Le===0&&(ni=_e()+500,Bs&&Wr())}}function zn(t){Yr!==null&&Yr.tag===0&&(Le&6)===0&&ii();var r=Le;Le|=1;var n=$t.transition,s=Ue;try{if($t.transition=null,Ue=1,t)return t()}finally{Ue=s,$t.transition=n,Le=r,(Le&6)===0&&Wr()}}function to(){It=ri.current,Ye(ri)}function Nn(t,r){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,Em(n)),it!==null)for(n=it.return;n!==null;){var s=n;switch(cl(s),s.tag){case 1:s=s.type.childContextTypes,s!=null&&Is();break;case 3:Zn(),Ye(St),Ye(pt),wl();break;case 5:yl(s);break;case 4:Zn();break;case 13:Ye(Je);break;case 19:Ye(Je);break;case 10:fl(s.type._context);break;case 22:case 23:to()}n=n.return}if(xt=t,it=t=Kr(t.current,null),ut=It=r,ot=0,$i=null,Yl=sa=wn=0,Et=Gi=null,vn!==null){for(r=0;r<vn.length;r++)if(n=vn[r],s=n.interleaved,s!==null){n.interleaved=null;var a=s.next,d=n.pending;if(d!==null){var x=d.next;d.next=a,s.next=x}n.pending=s}vn=null}return t}function Jc(t,r){do{var n=it;try{if(pl(),Ys.current=Js,Xs){for(var s=Ze.memoizedState;s!==null;){var a=s.queue;a!==null&&(a.pending=null),s=s.next}Xs=!1}if(kn=0,ct=lt=Ze=null,Oi=!1,_i=0,ql.current=null,n===null||n.return===null){ot=1,$i=r,it=null;break}e:{var d=t,x=n.return,g=n,y=r;if(r=ut,g.flags|=32768,y!==null&&typeof y=="object"&&typeof y.then=="function"){var L=y,U=g,V=U.tag;if((U.mode&1)===0&&(V===0||V===11||V===15)){var B=U.alternate;B?(U.updateQueue=B.updateQueue,U.memoizedState=B.memoizedState,U.lanes=B.lanes):(U.updateQueue=null,U.memoizedState=null)}var J=wc(x);if(J!==null){J.flags&=-257,zc(J,x,g,d,r),J.mode&1&&kc(d,L,r),r=J,y=L;var ne=r.updateQueue;if(ne===null){var se=new Set;se.add(y),r.updateQueue=se}else ne.add(y);break e}else{if((r&1)===0){kc(d,L,r),ro();break e}y=Error(o(426))}}else if(Ke&&g.mode&1){var rt=wc(x);if(rt!==null){(rt.flags&65536)===0&&(rt.flags|=256),zc(rt,x,g,d,r),hl(ei(y,g));break e}}d=y=ei(y,g),ot!==4&&(ot=2),Gi===null?Gi=[d]:Gi.push(d),d=x;do{switch(d.tag){case 3:d.flags|=65536,r&=-r,d.lanes|=r;var T=vc(d,y,r);qd(d,T);break e;case 1:g=y;var k=d.type,E=d.stateNode;if((d.flags&128)===0&&(typeof k.getDerivedStateFromError=="function"||E!==null&&typeof E.componentDidCatch=="function"&&(qr===null||!qr.has(E)))){d.flags|=65536,r&=-r,d.lanes|=r;var q=yc(d,g,r);qd(d,q);break e}}d=d.return}while(d!==null)}tx(n)}catch(le){r=le,it===n&&n!==null&&(it=n=n.return);continue}break}while(!0)}function Zc(){var t=ia.current;return ia.current=Js,t===null?Js:t}function ro(){(ot===0||ot===3||ot===2)&&(ot=4),xt===null||(wn&268435455)===0&&(sa&268435455)===0||Qr(xt,ut)}function xa(t,r){var n=Le;Le|=2;var s=Zc();(xt!==t||ut!==r)&&(Nr=null,Nn(t,r));do try{eh();break}catch(a){Jc(t,a)}while(!0);if(pl(),Le=n,ia.current=s,it!==null)throw Error(o(261));return xt=null,ut=0,ot}function eh(){for(;it!==null;)ex(it)}function th(){for(;it!==null&&!Be();)ex(it)}function ex(t){var r=ix(t.alternate,t,It);t.memoizedProps=t.pendingProps,r===null?tx(t):it=r,ql.current=null}function tx(t){var r=t;do{var n=r.alternate;if(t=r.return,(r.flags&32768)===0){if(n=qm(n,r,It),n!==null){it=n;return}}else{if(n=Ym(n,r),n!==null){n.flags&=32767,it=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{ot=6,it=null;return}}if(r=r.sibling,r!==null){it=r;return}it=r=t}while(r!==null);ot===0&&(ot=5)}function Sn(t,r,n){var s=Ue,a=$t.transition;try{$t.transition=null,Ue=1,rh(t,r,n,s)}finally{$t.transition=a,Ue=s}return null}function rh(t,r,n,s){do ii();while(Yr!==null);if((Le&6)!==0)throw Error(o(327));n=t.finishedWork;var a=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(o(177));t.callbackNode=null,t.callbackPriority=0;var d=n.lanes|n.childLanes;if(I0(t,d),t===xt&&(it=xt=null,ut=0),(n.subtreeFlags&2064)===0&&(n.flags&2064)===0||la||(la=!0,sx(Mr,function(){return ii(),null})),d=(n.flags&15990)!==0,(n.subtreeFlags&15990)!==0||d){d=$t.transition,$t.transition=null;var x=Ue;Ue=1;var g=Le;Le|=4,ql.current=null,Qm(t,n),$c(n,t),km(rl),ks=!!tl,rl=tl=null,t.current=n,Km(n),Nt(),Le=g,Ue=x,$t.transition=d}else t.current=n;if(la&&(la=!1,Yr=t,oa=a),d=t.pendingLanes,d===0&&(qr=null),Me(n.stateNode),Rt(t,_e()),r!==null)for(s=t.onRecoverableError,n=0;n<r.length;n++)a=r[n],s(a.value,{componentStack:a.stack,digest:a.digest});if(aa)throw aa=!1,t=Ql,Ql=null,t;return(oa&1)!==0&&t.tag!==0&&ii(),d=t.pendingLanes,(d&1)!==0?t===Kl?qi++:(qi=0,Kl=t):qi=0,Wr(),null}function ii(){if(Yr!==null){var t=Wo(oa),r=$t.transition,n=Ue;try{if($t.transition=null,Ue=16>t?16:t,Yr===null)var s=!1;else{if(t=Yr,Yr=null,oa=0,(Le&6)!==0)throw Error(o(331));var a=Le;for(Le|=4,ee=t.current;ee!==null;){var d=ee,x=d.child;if((ee.flags&16)!==0){var g=d.deletions;if(g!==null){for(var y=0;y<g.length;y++){var L=g[y];for(ee=L;ee!==null;){var U=ee;switch(U.tag){case 0:case 11:case 15:Vi(8,U,d)}var V=U.child;if(V!==null)V.return=U,ee=V;else for(;ee!==null;){U=ee;var B=U.sibling,J=U.return;if(_c(U),U===L){ee=null;break}if(B!==null){B.return=J,ee=B;break}ee=J}}}var ne=d.alternate;if(ne!==null){var se=ne.child;if(se!==null){ne.child=null;do{var rt=se.sibling;se.sibling=null,se=rt}while(se!==null)}}ee=d}}if((d.subtreeFlags&2064)!==0&&x!==null)x.return=d,ee=x;else e:for(;ee!==null;){if(d=ee,(d.flags&2048)!==0)switch(d.tag){case 0:case 11:case 15:Vi(9,d,d.return)}var T=d.sibling;if(T!==null){T.return=d.return,ee=T;break e}ee=d.return}}var k=t.current;for(ee=k;ee!==null;){x=ee;var E=x.child;if((x.subtreeFlags&2064)!==0&&E!==null)E.return=x,ee=E;else e:for(x=k;ee!==null;){if(g=ee,(g.flags&2048)!==0)try{switch(g.tag){case 0:case 11:case 15:na(9,g)}}catch(le){et(g,g.return,le)}if(g===x){ee=null;break e}var q=g.sibling;if(q!==null){q.return=g.return,ee=q;break e}ee=g.return}}if(Le=a,Wr(),yt&&typeof yt.onPostCommitFiberRoot=="function")try{yt.onPostCommitFiberRoot(pr,t)}catch{}s=!0}return s}finally{Ue=n,$t.transition=r}}return!1}function rx(t,r,n){r=ei(n,r),r=vc(t,r,1),t=$r(t,r,1),r=wt(),t!==null&&(gi(t,1,r),Rt(t,r))}function et(t,r,n){if(t.tag===3)rx(t,t,n);else for(;r!==null;){if(r.tag===3){rx(r,t,n);break}else if(r.tag===1){var s=r.stateNode;if(typeof r.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(qr===null||!qr.has(s))){t=ei(n,t),t=yc(r,t,1),r=$r(r,t,1),t=wt(),r!==null&&(gi(r,1,t),Rt(r,t));break}}r=r.return}}function nh(t,r,n){var s=t.pingCache;s!==null&&s.delete(r),r=wt(),t.pingedLanes|=t.suspendedLanes&n,xt===t&&(ut&n)===n&&(ot===4||ot===3&&(ut&130023424)===ut&&500>_e()-Xl?Nn(t,0):Yl|=n),Rt(t,r)}function nx(t,r){r===0&&((t.mode&1)===0?r=1:(r=un,un<<=1,(un&130023424)===0&&(un=4194304)));var n=wt();t=kr(t,r),t!==null&&(gi(t,r,n),Rt(t,n))}function ih(t){var r=t.memoizedState,n=0;r!==null&&(n=r.retryLane),nx(t,n)}function sh(t,r){var n=0;switch(t.tag){case 13:var s=t.stateNode,a=t.memoizedState;a!==null&&(n=a.retryLane);break;case 19:s=t.stateNode;break;default:throw Error(o(314))}s!==null&&s.delete(r),nx(t,n)}var ix;ix=function(t,r,n){if(t!==null)if(t.memoizedProps!==r.pendingProps||St.current)Tt=!0;else{if((t.lanes&n)===0&&(r.flags&128)===0)return Tt=!1,Gm(t,r,n);Tt=(t.flags&131072)!==0}else Tt=!1,Ke&&(r.flags&1048576)!==0&&Ad(r,_s,r.index);switch(r.lanes=0,r.tag){case 2:var s=r.type;ta(t,r),t=r.pendingProps;var a=Gn(r,pt.current);Jn(r,n),a=Sl(null,r,s,t,a,n);var d=Cl();return r.flags|=1,typeof a=="object"&&a!==null&&typeof a.render=="function"&&a.$$typeof===void 0?(r.tag=1,r.memoizedState=null,r.updateQueue=null,Ct(s)?(d=!0,As(r)):d=!1,r.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,jl(r),a.updater=Zs,r.stateNode=a,a._reactInternals=r,Dl(r,s,t,n),r=Al(null,r,s,!0,d,n)):(r.tag=0,Ke&&d&&dl(r),kt(null,r,a,n),r=r.child),r;case 16:s=r.elementType;e:{switch(ta(t,r),t=r.pendingProps,a=s._init,s=a(s._payload),r.type=s,a=r.tag=lh(s),t=Zt(s,t),a){case 0:r=Il(null,r,s,t,n);break e;case 1:r=Rc(null,r,s,t,n);break e;case 11:r=Nc(null,r,s,t,n);break e;case 14:r=Sc(null,r,s,Zt(s.type,t),n);break e}throw Error(o(306,s,""))}return r;case 0:return s=r.type,a=r.pendingProps,a=r.elementType===s?a:Zt(s,a),Il(t,r,s,a,n);case 1:return s=r.type,a=r.pendingProps,a=r.elementType===s?a:Zt(s,a),Rc(t,r,s,a,n);case 3:e:{if(Pc(r),t===null)throw Error(o(387));s=r.pendingProps,d=r.memoizedState,a=d.element,Gd(t,r),Gs(r,s,null,n);var x=r.memoizedState;if(s=x.element,d.isDehydrated)if(d={element:s,isDehydrated:!1,cache:x.cache,pendingSuspenseBoundaries:x.pendingSuspenseBoundaries,transitions:x.transitions},r.updateQueue.baseState=d,r.memoizedState=d,r.flags&256){a=ei(Error(o(423)),r),r=Mc(t,r,s,n,a);break e}else if(s!==a){a=ei(Error(o(424)),r),r=Mc(t,r,s,n,a);break e}else for(Ft=_r(r.stateNode.containerInfo.firstChild),Lt=r,Ke=!0,Jt=null,n=Vd(r,null,s,n),r.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Xn(),s===a){r=zr(t,r,n);break e}kt(t,r,s,n)}r=r.child}return r;case 5:return Xd(r),t===null&&ml(r),s=r.type,a=r.pendingProps,d=t!==null?t.memoizedProps:null,x=a.children,nl(s,a)?x=null:d!==null&&nl(s,d)&&(r.flags|=32),Ec(t,r),kt(t,r,x,n),r.child;case 6:return t===null&&ml(r),null;case 13:return Dc(t,r,n);case 4:return vl(r,r.stateNode.containerInfo),s=r.pendingProps,t===null?r.child=Qn(r,null,s,n):kt(t,r,s,n),r.child;case 11:return s=r.type,a=r.pendingProps,a=r.elementType===s?a:Zt(s,a),Nc(t,r,s,a,n);case 7:return kt(t,r,r.pendingProps,n),r.child;case 8:return kt(t,r,r.pendingProps.children,n),r.child;case 12:return kt(t,r,r.pendingProps.children,n),r.child;case 10:e:{if(s=r.type._context,a=r.pendingProps,d=r.memoizedProps,x=a.value,Ve(Ws,s._currentValue),s._currentValue=x,d!==null)if(Kt(d.value,x)){if(d.children===a.children&&!St.current){r=zr(t,r,n);break e}}else for(d=r.child,d!==null&&(d.return=r);d!==null;){var g=d.dependencies;if(g!==null){x=d.child;for(var y=g.firstContext;y!==null;){if(y.context===s){if(d.tag===1){y=wr(-1,n&-n),y.tag=2;var L=d.updateQueue;if(L!==null){L=L.shared;var U=L.pending;U===null?y.next=y:(y.next=U.next,U.next=y),L.pending=y}}d.lanes|=n,y=d.alternate,y!==null&&(y.lanes|=n),gl(d.return,n,r),g.lanes|=n;break}y=y.next}}else if(d.tag===10)x=d.type===r.type?null:d.child;else if(d.tag===18){if(x=d.return,x===null)throw Error(o(341));x.lanes|=n,g=x.alternate,g!==null&&(g.lanes|=n),gl(x,n,r),x=d.sibling}else x=d.child;if(x!==null)x.return=d;else for(x=d;x!==null;){if(x===r){x=null;break}if(d=x.sibling,d!==null){d.return=x.return,x=d;break}x=x.return}d=x}kt(t,r,a.children,n),r=r.child}return r;case 9:return a=r.type,s=r.pendingProps.children,Jn(r,n),a=Wt(a),s=s(a),r.flags|=1,kt(t,r,s,n),r.child;case 14:return s=r.type,a=Zt(s,r.pendingProps),a=Zt(s.type,a),Sc(t,r,s,a,n);case 15:return Cc(t,r,r.type,r.pendingProps,n);case 17:return s=r.type,a=r.pendingProps,a=r.elementType===s?a:Zt(s,a),ta(t,r),r.tag=1,Ct(s)?(t=!0,As(r)):t=!1,Jn(r,n),bc(r,s,a),Dl(r,s,a,n),Al(null,r,s,!0,t,n);case 19:return Fc(t,r,n);case 22:return Tc(t,r,n)}throw Error(o(156,r.tag))};function sx(t,r){return tt(t,r)}function ah(t,r,n,s){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=r,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Gt(t,r,n,s){return new ah(t,r,n,s)}function no(t){return t=t.prototype,!(!t||!t.isReactComponent)}function lh(t){if(typeof t=="function")return no(t)?1:0;if(t!=null){if(t=t.$$typeof,t===Oe)return 11;if(t===Xe)return 14}return 2}function Kr(t,r){var n=t.alternate;return n===null?(n=Gt(t.tag,r,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=r,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,r=t.dependencies,n.dependencies=r===null?null:{lanes:r.lanes,firstContext:r.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function ma(t,r,n,s,a,d){var x=2;if(s=t,typeof t=="function")no(t)&&(x=1);else if(typeof t=="string")x=5;else e:switch(t){case F:return Cn(n.children,a,d,r);case de:x=8,a|=8;break;case ge:return t=Gt(12,n,r,a|2),t.elementType=ge,t.lanes=d,t;case Ge:return t=Gt(13,n,r,a),t.elementType=Ge,t.lanes=d,t;case Ie:return t=Gt(19,n,r,a),t.elementType=Ie,t.lanes=d,t;case ye:return ha(n,a,d,r);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case Ce:x=10;break e;case De:x=9;break e;case Oe:x=11;break e;case Xe:x=14;break e;case ze:x=16,s=null;break e}throw Error(o(130,t==null?t:typeof t,""))}return r=Gt(x,n,r,a),r.elementType=t,r.type=s,r.lanes=d,r}function Cn(t,r,n,s){return t=Gt(7,t,s,r),t.lanes=n,t}function ha(t,r,n,s){return t=Gt(22,t,s,r),t.elementType=ye,t.lanes=n,t.stateNode={isHidden:!1},t}function io(t,r,n){return t=Gt(6,t,null,r),t.lanes=n,t}function so(t,r,n){return r=Gt(4,t.children!==null?t.children:[],t.key,r),r.lanes=n,r.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},r}function oh(t,r,n,s,a){this.tag=r,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Ma(0),this.expirationTimes=Ma(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ma(0),this.identifierPrefix=s,this.onRecoverableError=a,this.mutableSourceEagerHydrationData=null}function ao(t,r,n,s,a,d,x,g,y){return t=new oh(t,r,n,g,y),r===1?(r=1,d===!0&&(r|=8)):r=0,d=Gt(3,null,null,r),t.current=d,d.stateNode=t,d.memoizedState={element:s,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},jl(d),t}function dh(t,r,n){var s=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Ne,key:s==null?null:""+s,children:t,containerInfo:r,implementation:n}}function ax(t){if(!t)return Hr;t=t._reactInternals;e:{if(ie(t)!==t||t.tag!==1)throw Error(o(170));var r=t;do{switch(r.tag){case 3:r=r.stateNode.context;break e;case 1:if(Ct(r.type)){r=r.stateNode.__reactInternalMemoizedMergedChildContext;break e}}r=r.return}while(r!==null);throw Error(o(171))}if(t.tag===1){var n=t.type;if(Ct(n))return Ld(t,n,r)}return r}function lx(t,r,n,s,a,d,x,g,y){return t=ao(n,s,!0,t,a,d,x,g,y),t.context=ax(null),n=t.current,s=wt(),a=Xr(n),d=wr(s,a),d.callback=r??null,$r(n,d,a),t.current.lanes=a,gi(t,a,s),Rt(t,s),t}function ua(t,r,n,s){var a=r.current,d=wt(),x=Xr(a);return n=ax(n),r.context===null?r.context=n:r.pendingContext=n,r=wr(d,x),r.payload={element:t},s=s===void 0?null:s,s!==null&&(r.callback=s),t=$r(a,r,x),t!==null&&(rr(t,a,x,d),$s(t,a,x)),x}function pa(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function ox(t,r){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<r?n:r}}function lo(t,r){ox(t,r),(t=t.alternate)&&ox(t,r)}function ch(){return null}var dx=typeof reportError=="function"?reportError:function(t){console.error(t)};function oo(t){this._internalRoot=t}fa.prototype.render=oo.prototype.render=function(t){var r=this._internalRoot;if(r===null)throw Error(o(409));ua(t,r,null,null)},fa.prototype.unmount=oo.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var r=t.containerInfo;zn(function(){ua(null,t,null,null)}),r[br]=null}};function fa(t){this._internalRoot=t}fa.prototype.unstable_scheduleHydration=function(t){if(t){var r=Go();t={blockedOn:null,target:t,priority:r};for(var n=0;n<Ar.length&&r!==0&&r<Ar[n].priority;n++);Ar.splice(n,0,t),n===0&&Xo(t)}};function co(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function ga(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function cx(){}function xh(t,r,n,s,a){if(a){if(typeof s=="function"){var d=s;s=function(){var L=pa(x);d.call(L)}}var x=lx(r,s,t,0,null,!1,!1,"",cx);return t._reactRootContainer=x,t[br]=x.current,Pi(t.nodeType===8?t.parentNode:t),zn(),x}for(;a=t.lastChild;)t.removeChild(a);if(typeof s=="function"){var g=s;s=function(){var L=pa(y);g.call(L)}}var y=ao(t,0,!1,null,null,!1,!1,"",cx);return t._reactRootContainer=y,t[br]=y.current,Pi(t.nodeType===8?t.parentNode:t),zn(function(){ua(r,y,n,s)}),y}function ba(t,r,n,s,a){var d=n._reactRootContainer;if(d){var x=d;if(typeof a=="function"){var g=a;a=function(){var y=pa(x);g.call(y)}}ua(r,x,t,a)}else x=xh(n,r,t,a,s);return pa(x)}Vo=function(t){switch(t.tag){case 3:var r=t.stateNode;if(r.current.memoizedState.isDehydrated){var n=pn(r.pendingLanes);n!==0&&(Da(r,n|1),Rt(r,_e()),(Le&6)===0&&(ni=_e()+500,Wr()))}break;case 13:zn(function(){var s=kr(t,1);if(s!==null){var a=wt();rr(s,t,1,a)}}),lo(t,1)}},La=function(t){if(t.tag===13){var r=kr(t,134217728);if(r!==null){var n=wt();rr(r,t,134217728,n)}lo(t,134217728)}},$o=function(t){if(t.tag===13){var r=Xr(t),n=kr(t,r);if(n!==null){var s=wt();rr(n,t,r,s)}lo(t,r)}},Go=function(){return Ue},qo=function(t,r){var n=Ue;try{return Ue=t,r()}finally{Ue=n}},Rr=function(t,r,n){switch(r){case"input":if(oi(t,n),r=n.name,n.type==="radio"&&r!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+r)+'][type="radio"]'),r=0;r<n.length;r++){var s=n[r];if(s!==t&&s.form===t.form){var a=Fs(s);if(!a)throw Error(o(90));at(s),oi(s,a)}}}break;case"textarea":ir(t,n);break;case"select":r=n.value,r!=null&&Cr(t,!!n.multiple,r,!1)}},ui=eo,cn=zn;var mh={usingClientEntryPoint:!1,Events:[Li,Vn,Fs,hi,bs,eo]},Yi={findFiberByHostInstance:fn,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},hh={bundleType:Yi.bundleType,version:Yi.version,rendererPackageName:Yi.rendererPackageName,rendererConfig:Yi.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:he.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=Pe(t),t===null?null:t.stateNode},findFiberByHostInstance:Yi.findFiberByHostInstance||ch,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ja=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ja.isDisabled&&ja.supportsFiber)try{pr=ja.inject(hh),yt=ja}catch{}}return Pt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=mh,Pt.createPortal=function(t,r){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!co(r))throw Error(o(200));return dh(t,r,null,n)},Pt.createRoot=function(t,r){if(!co(t))throw Error(o(299));var n=!1,s="",a=dx;return r!=null&&(r.unstable_strictMode===!0&&(n=!0),r.identifierPrefix!==void 0&&(s=r.identifierPrefix),r.onRecoverableError!==void 0&&(a=r.onRecoverableError)),r=ao(t,1,!1,null,null,n,!1,s,a),t[br]=r.current,Pi(t.nodeType===8?t.parentNode:t),new oo(r)},Pt.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var r=t._reactInternals;if(r===void 0)throw typeof t.render=="function"?Error(o(188)):(t=Object.keys(t).join(","),Error(o(268,t)));return t=Pe(r),t=t===null?null:t.stateNode,t},Pt.flushSync=function(t){return zn(t)},Pt.hydrate=function(t,r,n){if(!ga(r))throw Error(o(200));return ba(null,t,r,!0,n)},Pt.hydrateRoot=function(t,r,n){if(!co(t))throw Error(o(405));var s=n!=null&&n.hydratedSources||null,a=!1,d="",x=dx;if(n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(d=n.identifierPrefix),n.onRecoverableError!==void 0&&(x=n.onRecoverableError)),r=lx(r,null,t,1,n??null,a,!1,d,x),t[br]=r.current,Pi(t),s)for(t=0;t<s.length;t++)n=s[t],a=n._getVersion,a=a(n._source),r.mutableSourceEagerHydrationData==null?r.mutableSourceEagerHydrationData=[n,a]:r.mutableSourceEagerHydrationData.push(n,a);return new fa(r)},Pt.render=function(t,r,n){if(!ga(r))throw Error(o(200));return ba(null,t,r,!1,n)},Pt.unmountComponentAtNode=function(t){if(!ga(t))throw Error(o(40));return t._reactRootContainer?(zn(function(){ba(null,null,t,!1,function(){t._reactRootContainer=null,t[br]=null})}),!0):!1},Pt.unstable_batchedUpdates=eo,Pt.unstable_renderSubtreeIntoContainer=function(t,r,n,s){if(!ga(n))throw Error(o(200));if(t==null||t._reactInternals===void 0)throw Error(o(38));return ba(t,r,n,!1,s)},Pt.version="18.3.1-next-f1338f8080-20240426",Pt}var bx;function wh(){if(bx)return ho.exports;bx=1;function i(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i)}catch(l){console.error(l)}}return i(),ho.exports=kh(),ho.exports}var jx;function zh(){if(jx)return va;jx=1;var i=wh();return va.createRoot=i.createRoot,va.hydrateRoot=i.hydrateRoot,va}var Nh=zh(),M=Eo();const Sh=fh(M),Ch=ph({__proto__:null,default:Sh},[M]);/**
 * react-router v7.13.0
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */var Zx=i=>{throw TypeError(i)},Th=(i,l,o)=>l.has(i)||Zx("Cannot "+o),fo=(i,l,o)=>(Th(i,l,"read from private field"),o?o.call(i):l.get(i)),Eh=(i,l,o)=>l.has(i)?Zx("Cannot add the same private member more than once"):l instanceof WeakSet?l.add(i):l.set(i,o),vx="popstate";function Rh(i={}){function l(m,c){let{pathname:h,search:u,hash:p}=m.location;return ns("",{pathname:h,search:u,hash:p},c.state&&c.state.usr||null,c.state&&c.state.key||"default")}function o(m,c){return typeof c=="string"?c:mr(c)}return Mh(l,o,null,i)}function Ee(i,l){if(i===!1||i===null||typeof i>"u")throw new Error(l)}function st(i,l){if(!i){typeof console<"u"&&console.warn(l);try{throw new Error(l)}catch{}}}function Ph(){return Math.random().toString(36).substring(2,10)}function yx(i,l){return{usr:i.state,key:i.key,idx:l}}function ns(i,l,o=null,m){return{pathname:typeof i=="string"?i:i.pathname,search:"",hash:"",...typeof l=="string"?sn(l):l,state:o,key:l&&l.key||m||Ph()}}function mr({pathname:i="/",search:l="",hash:o=""}){return l&&l!=="?"&&(i+=l.charAt(0)==="?"?l:"?"+l),o&&o!=="#"&&(i+=o.charAt(0)==="#"?o:"#"+o),i}function sn(i){let l={};if(i){let o=i.indexOf("#");o>=0&&(l.hash=i.substring(o),i=i.substring(0,o));let m=i.indexOf("?");m>=0&&(l.search=i.substring(m),i=i.substring(0,m)),i&&(l.pathname=i)}return l}function Mh(i,l,o,m={}){let{window:c=document.defaultView,v5Compat:h=!1}=m,u=c.history,p="POP",f=null,j=N();j==null&&(j=0,u.replaceState({...u.state,idx:j},""));function N(){return(u.state||{idx:null}).idx}function v(){p="POP";let O=N(),Q=O==null?null:O-j;j=O,f&&f({action:p,location:I.location,delta:Q})}function P(O,Q){p="PUSH";let $=ns(I.location,O,Q);j=N()+1;let K=yx($,j),he=I.createHref($);try{u.pushState(K,"",he)}catch(ve){if(ve instanceof DOMException&&ve.name==="DataCloneError")throw ve;c.location.assign(he)}h&&f&&f({action:p,location:I.location,delta:1})}function D(O,Q){p="REPLACE";let $=ns(I.location,O,Q);j=N();let K=yx($,j),he=I.createHref($);u.replaceState(K,"",he),h&&f&&f({action:p,location:I.location,delta:0})}function W(O){return e0(O)}let I={get action(){return p},get location(){return i(c,u)},listen(O){if(f)throw new Error("A history only accepts one active listener");return c.addEventListener(vx,v),f=O,()=>{c.removeEventListener(vx,v),f=null}},createHref(O){return l(c,O)},createURL:W,encodeLocation(O){let Q=W(O);return{pathname:Q.pathname,search:Q.search,hash:Q.hash}},push:P,replace:D,go(O){return u.go(O)}};return I}function e0(i,l=!1){let o="http://localhost";typeof window<"u"&&(o=window.location.origin!=="null"?window.location.origin:window.location.href),Ee(o,"No window.location.(origin|href) available to create URL");let m=typeof i=="string"?i:mr(i);return m=m.replace(/ $/,"%20"),!l&&m.startsWith("//")&&(m=o+m),new URL(m,o)}var es,kx=class{constructor(i){if(Eh(this,es,new Map),i)for(let[l,o]of i)this.set(l,o)}get(i){if(fo(this,es).has(i))return fo(this,es).get(i);if(i.defaultValue!==void 0)return i.defaultValue;throw new Error("No value found for context")}set(i,l){fo(this,es).set(i,l)}};es=new WeakMap;var Dh=new Set(["lazy","caseSensitive","path","id","index","children"]);function Lh(i){return Dh.has(i)}var Fh=new Set(["lazy","caseSensitive","path","id","index","middleware","children"]);function Ih(i){return Fh.has(i)}function Ah(i){return i.index===!0}function is(i,l,o=[],m={},c=!1){return i.map((h,u)=>{let p=[...o,String(u)],f=typeof h.id=="string"?h.id:p.join("-");if(Ee(h.index!==!0||!h.children,"Cannot specify children on an index route"),Ee(c||!m[f],`Found a route id collision on id "${f}".  Route id's must be globally unique within Data Router usages`),Ah(h)){let j={...h,id:f};return m[f]=wx(j,l(j)),j}else{let j={...h,id:f,children:void 0};return m[f]=wx(j,l(j)),h.children&&(j.children=is(h.children,l,p,m,c)),j}})}function wx(i,l){return Object.assign(i,{...l,...typeof l.lazy=="object"&&l.lazy!=null?{lazy:{...i.lazy,...l.lazy}}:{}})}function tn(i,l,o="/"){return ts(i,l,o,!1)}function ts(i,l,o,m){let c=typeof l=="string"?sn(l):l,h=Yt(c.pathname||"/",o);if(h==null)return null;let u=t0(i);Oh(u);let p=null;for(let f=0;p==null&&f<u.length;++f){let j=Qh(h);p=Yh(u[f],j,m)}return p}function Bh(i,l){let{route:o,pathname:m,params:c}=i;return{id:o.id,pathname:m,params:c,data:l[o.id],loaderData:l[o.id],handle:o.handle}}function t0(i,l=[],o=[],m="",c=!1){let h=(u,p,f=c,j)=>{let N={relativePath:j===void 0?u.path||"":j,caseSensitive:u.caseSensitive===!0,childrenIndex:p,route:u};if(N.relativePath.startsWith("/")){if(!N.relativePath.startsWith(m)&&f)return;Ee(N.relativePath.startsWith(m),`Absolute route path "${N.relativePath}" nested under path "${m}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),N.relativePath=N.relativePath.slice(m.length)}let v=xr([m,N.relativePath]),P=o.concat(N);u.children&&u.children.length>0&&(Ee(u.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${v}".`),t0(u.children,l,P,v,f)),!(u.path==null&&!u.index)&&l.push({path:v,score:Gh(v,u.index),routesMeta:P})};return i.forEach((u,p)=>{var f;if(u.path===""||!((f=u.path)!=null&&f.includes("?")))h(u,p);else for(let j of r0(u.path))h(u,p,!0,j)}),l}function r0(i){let l=i.split("/");if(l.length===0)return[];let[o,...m]=l,c=o.endsWith("?"),h=o.replace(/\?$/,"");if(m.length===0)return c?[h,""]:[h];let u=r0(m.join("/")),p=[];return p.push(...u.map(f=>f===""?h:[h,f].join("/"))),c&&p.push(...u),p.map(f=>i.startsWith("/")&&f===""?"/":f)}function Oh(i){i.sort((l,o)=>l.score!==o.score?o.score-l.score:qh(l.routesMeta.map(m=>m.childrenIndex),o.routesMeta.map(m=>m.childrenIndex)))}var _h=/^:[\w-]+$/,Uh=3,Hh=2,Wh=1,Vh=10,$h=-2,zx=i=>i==="*";function Gh(i,l){let o=i.split("/"),m=o.length;return o.some(zx)&&(m+=$h),l&&(m+=Hh),o.filter(c=>!zx(c)).reduce((c,h)=>c+(_h.test(h)?Uh:h===""?Wh:Vh),m)}function qh(i,l){return i.length===l.length&&i.slice(0,-1).every((m,c)=>m===l[c])?i[i.length-1]-l[l.length-1]:0}function Yh(i,l,o=!1){let{routesMeta:m}=i,c={},h="/",u=[];for(let p=0;p<m.length;++p){let f=m[p],j=p===m.length-1,N=h==="/"?l:l.slice(h.length)||"/",v=Ca({path:f.relativePath,caseSensitive:f.caseSensitive,end:j},N),P=f.route;if(!v&&j&&o&&!m[m.length-1].route.index&&(v=Ca({path:f.relativePath,caseSensitive:f.caseSensitive,end:!1},N)),!v)return null;Object.assign(c,v.params),u.push({params:c,pathname:xr([h,v.pathname]),pathnameBase:Zh(xr([h,v.pathnameBase])),route:P}),v.pathnameBase!=="/"&&(h=xr([h,v.pathnameBase]))}return u}function Ca(i,l){typeof i=="string"&&(i={path:i,caseSensitive:!1,end:!0});let[o,m]=Xh(i.path,i.caseSensitive,i.end),c=l.match(o);if(!c)return null;let h=c[0],u=h.replace(/(.)\/+$/,"$1"),p=c.slice(1);return{params:m.reduce((j,{paramName:N,isOptional:v},P)=>{if(N==="*"){let W=p[P]||"";u=h.slice(0,h.length-W.length).replace(/(.)\/+$/,"$1")}const D=p[P];return v&&!D?j[N]=void 0:j[N]=(D||"").replace(/%2F/g,"/"),j},{}),pathname:h,pathnameBase:u,pattern:i}}function Xh(i,l=!1,o=!0){st(i==="*"||!i.endsWith("*")||i.endsWith("/*"),`Route path "${i}" will be treated as if it were "${i.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${i.replace(/\*$/,"/*")}".`);let m=[],c="^"+i.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(u,p,f)=>(m.push({paramName:p,isOptional:f!=null}),f?"/?([^\\/]+)?":"/([^\\/]+)")).replace(/\/([\w-]+)\?(\/|$)/g,"(/$1)?$2");return i.endsWith("*")?(m.push({paramName:"*"}),c+=i==="*"||i==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):o?c+="\\/*$":i!==""&&i!=="/"&&(c+="(?:(?=\\/|$))"),[new RegExp(c,l?void 0:"i"),m]}function Qh(i){try{return i.split("/").map(l=>decodeURIComponent(l).replace(/\//g,"%2F")).join("/")}catch(l){return st(!1,`The URL path "${i}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${l}).`),i}}function Yt(i,l){if(l==="/")return i;if(!i.toLowerCase().startsWith(l.toLowerCase()))return null;let o=l.endsWith("/")?l.length-1:l.length,m=i.charAt(o);return m&&m!=="/"?null:i.slice(o)||"/"}function Kh({basename:i,pathname:l}){return l==="/"?i:xr([i,l])}var n0=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,Ro=i=>n0.test(i);function Jh(i,l="/"){let{pathname:o,search:m="",hash:c=""}=typeof i=="string"?sn(i):i,h;return o?(o=o.replace(/\/\/+/g,"/"),o.startsWith("/")?h=Nx(o.substring(1),"/"):h=Nx(o,l)):h=l,{pathname:h,search:eu(m),hash:tu(c)}}function Nx(i,l){let o=l.replace(/\/+$/,"").split("/");return i.split("/").forEach(c=>{c===".."?o.length>1&&o.pop():c!=="."&&o.push(c)}),o.length>1?o.join("/"):"/"}function go(i,l,o,m){return`Cannot include a '${i}' character in a manually specified \`to.${l}\` field [${JSON.stringify(m)}].  Please separate it out to the \`to.${o}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function i0(i){return i.filter((l,o)=>o===0||l.route.path&&l.route.path.length>0)}function Po(i){let l=i0(i);return l.map((o,m)=>m===l.length-1?o.pathname:o.pathnameBase)}function Mo(i,l,o,m=!1){let c;typeof i=="string"?c=sn(i):(c={...i},Ee(!c.pathname||!c.pathname.includes("?"),go("?","pathname","search",c)),Ee(!c.pathname||!c.pathname.includes("#"),go("#","pathname","hash",c)),Ee(!c.search||!c.search.includes("#"),go("#","search","hash",c)));let h=i===""||c.pathname==="",u=h?"/":c.pathname,p;if(u==null)p=o;else{let v=l.length-1;if(!m&&u.startsWith("..")){let P=u.split("/");for(;P[0]==="..";)P.shift(),v-=1;c.pathname=P.join("/")}p=v>=0?l[v]:"/"}let f=Jh(c,p),j=u&&u!=="/"&&u.endsWith("/"),N=(h||u===".")&&o.endsWith("/");return!f.pathname.endsWith("/")&&(j||N)&&(f.pathname+="/"),f}var xr=i=>i.join("/").replace(/\/\/+/g,"/"),Zh=i=>i.replace(/\/+$/,"").replace(/^\/*/,"/"),eu=i=>!i||i==="?"?"":i.startsWith("?")?i:"?"+i,tu=i=>!i||i==="#"?"":i.startsWith("#")?i:"#"+i,ls=class{constructor(i,l,o,m=!1){this.status=i,this.statusText=l||"",this.internal=m,o instanceof Error?(this.data=o.toString(),this.error=o):this.data=o}};function ss(i){return i!=null&&typeof i.status=="number"&&typeof i.statusText=="string"&&typeof i.internal=="boolean"&&"data"in i}function os(i){return i.map(l=>l.route.path).filter(Boolean).join("/").replace(/\/\/*/g,"/")||"/"}var s0=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";function a0(i,l){let o=i;if(typeof o!="string"||!n0.test(o))return{absoluteURL:void 0,isExternal:!1,to:o};let m=o,c=!1;if(s0)try{let h=new URL(window.location.href),u=o.startsWith("//")?new URL(h.protocol+o):new URL(o),p=Yt(u.pathname,l);u.origin===h.origin&&p!=null?o=p+u.search+u.hash:c=!0}catch{st(!1,`<Link to="${o}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}return{absoluteURL:m,isExternal:c,to:o}}var nn=Symbol("Uninstrumented");function ru(i,l){let o={lazy:[],"lazy.loader":[],"lazy.action":[],"lazy.middleware":[],middleware:[],loader:[],action:[]};i.forEach(c=>c({id:l.id,index:l.index,path:l.path,instrument(h){let u=Object.keys(o);for(let p of u)h[p]&&o[p].push(h[p])}}));let m={};if(typeof l.lazy=="function"&&o.lazy.length>0){let c=ai(o.lazy,l.lazy,()=>{});c&&(m.lazy=c)}if(typeof l.lazy=="object"){let c=l.lazy;["middleware","loader","action"].forEach(h=>{let u=c[h],p=o[`lazy.${h}`];if(typeof u=="function"&&p.length>0){let f=ai(p,u,()=>{});f&&(m.lazy=Object.assign(m.lazy||{},{[h]:f}))}})}return["loader","action"].forEach(c=>{let h=l[c];if(typeof h=="function"&&o[c].length>0){let u=h[nn]??h,p=ai(o[c],u,(...f)=>Sx(f[0]));p&&(c==="loader"&&u.hydrate===!0&&(p.hydrate=!0),p[nn]=u,m[c]=p)}}),l.middleware&&l.middleware.length>0&&o.middleware.length>0&&(m.middleware=l.middleware.map(c=>{let h=c[nn]??c,u=ai(o.middleware,h,(...p)=>Sx(p[0]));return u?(u[nn]=h,u):c})),m}function nu(i,l){let o={navigate:[],fetch:[]};if(l.forEach(m=>m({instrument(c){let h=Object.keys(c);for(let u of h)c[u]&&o[u].push(c[u])}})),o.navigate.length>0){let m=i.navigate[nn]??i.navigate,c=ai(o.navigate,m,(...h)=>{let[u,p]=h;return{to:typeof u=="number"||typeof u=="string"?u:u?mr(u):".",...Cx(i,p??{})}});c&&(c[nn]=m,i.navigate=c)}if(o.fetch.length>0){let m=i.fetch[nn]??i.fetch,c=ai(o.fetch,m,(...h)=>{let[u,,p,f]=h;return{href:p??".",fetcherKey:u,...Cx(i,f??{})}});c&&(c[nn]=m,i.fetch=c)}return i}function ai(i,l,o){return i.length===0?null:async(...m)=>{let c=await l0(i,o(...m),()=>l(...m),i.length-1);if(c.type==="error")throw c.value;return c.value}}async function l0(i,l,o,m){let c=i[m],h;if(c){let u,p=async()=>(u?console.error("You cannot call instrumented handlers more than once"):u=l0(i,l,o,m-1),h=await u,Ee(h,"Expected a result"),h.type==="error"&&h.value instanceof Error?{status:"error",error:h.value}:{status:"success",error:void 0});try{await c(p,l)}catch(f){console.error("An instrumentation function threw an error:",f)}u||await p(),await u}else try{h={type:"success",value:await o()}}catch(u){h={type:"error",value:u}}return h||{type:"error",value:new Error("No result assigned in instrumentation chain.")}}function Sx(i){let{request:l,context:o,params:m,unstable_pattern:c}=i;return{request:iu(l),params:{...m},unstable_pattern:c,context:su(o)}}function Cx(i,l){return{currentUrl:mr(i.state.location),..."formMethod"in l?{formMethod:l.formMethod}:{},..."formEncType"in l?{formEncType:l.formEncType}:{},..."formData"in l?{formData:l.formData}:{},..."body"in l?{body:l.body}:{}}}function iu(i){return{method:i.method,url:i.url,headers:{get:(...l)=>i.headers.get(...l)}}}function su(i){if(lu(i)){let l={...i};return Object.freeze(l),l}else return{get:l=>i.get(l)}}var au=Object.getOwnPropertyNames(Object.prototype).sort().join("\0");function lu(i){if(i===null||typeof i!="object")return!1;const l=Object.getPrototypeOf(i);return l===Object.prototype||l===null||Object.getOwnPropertyNames(l).sort().join("\0")===au}var o0=["POST","PUT","PATCH","DELETE"],ou=new Set(o0),du=["GET",...o0],cu=new Set(du),d0=new Set([301,302,303,307,308]),xu=new Set([307,308]),bo={state:"idle",location:void 0,formMethod:void 0,formAction:void 0,formEncType:void 0,formData:void 0,json:void 0,text:void 0},mu={state:"idle",data:void 0,formMethod:void 0,formAction:void 0,formEncType:void 0,formData:void 0,json:void 0,text:void 0},Qi={state:"unblocked",proceed:void 0,reset:void 0,location:void 0},hu=i=>({hasErrorBoundary:!!i.hasErrorBoundary}),c0="remix-router-transitions",x0=Symbol("ResetLoaderData");function uu(i){const l=i.window?i.window:typeof window<"u"?window:void 0,o=typeof l<"u"&&typeof l.document<"u"&&typeof l.document.createElement<"u";Ee(i.routes.length>0,"You must provide a non-empty routes array to createRouter");let m=i.hydrationRouteProperties||[],c=i.mapRouteProperties||hu,h=c;if(i.unstable_instrumentations){let b=i.unstable_instrumentations;h=S=>({...c(S),...ru(b.map(R=>R.route).filter(Boolean),S)})}let u={},p=is(i.routes,h,void 0,u),f,j=i.basename||"/";j.startsWith("/")||(j=`/${j}`);let N=i.dataStrategy||ju,v={...i.future},P=null,D=new Set,W=null,I=null,O=null,Q=i.hydrationData!=null,$=tn(p,i.history.location,j),K=!1,he=null,ve;if($==null&&!i.patchRoutesOnNavigation){let b=qt(404,{pathname:i.history.location.pathname}),{matches:S,route:R}=ya(p);ve=!0,$=S,he={[R.id]:b}}else if($&&!i.hydrationData&&cn($,p,i.history.location.pathname).active&&($=null),$)if($.some(b=>b.route.lazy))ve=!1;else if(!$.some(b=>Do(b.route)))ve=!0;else{let b=i.hydrationData?i.hydrationData.loaderData:null,S=i.hydrationData?i.hydrationData.errors:null;if(S){let R=$.findIndex(_=>S[_.route.id]!==void 0);ve=$.slice(0,R+1).every(_=>!zo(_.route,b,S))}else ve=$.every(R=>!zo(R.route,b,S))}else{ve=!1,$=[];let b=cn(null,p,i.history.location.pathname);b.active&&b.matches&&(K=!0,$=b.matches)}let Ne,F={historyAction:i.history.action,location:i.history.location,matches:$,initialized:ve,navigation:bo,restoreScrollPosition:i.hydrationData!=null?!1:null,preventScrollReset:!1,revalidation:"idle",loaderData:i.hydrationData&&i.hydrationData.loaderData||{},actionData:i.hydrationData&&i.hydrationData.actionData||null,errors:i.hydrationData&&i.hydrationData.errors||he,fetchers:new Map,blockers:new Map},de="POP",ge=null,Ce=!1,De,Oe=!1,Ge=new Map,Ie=null,Xe=!1,ze=!1,ye=new Set,H=new Map,te=0,X=-1,z=new Map,A=new Set,ue=new Map,fe=new Map,pe=new Set,ke=new Map,Ae,Re=null;function We(){if(P=i.history.listen(({action:b,location:S,delta:R})=>{if(Ae){Ae(),Ae=void 0;return}st(ke.size===0||R!=null,"You are trying to use a blocker on a POP navigation to a location that was not created by @remix-run/router. This will fail silently in production. This can happen if you are navigating outside the router via `window.history.pushState`/`window.location.hash` instead of using router navigation APIs.  This can also happen if you are using createHashRouter and the user manually changes the URL.");let _=ur({currentLocation:F.location,nextLocation:S,historyAction:b});if(_&&R!=null){let Y=new Promise(ae=>{Ae=ae});i.history.go(R*-1),Rr(_,{state:"blocked",location:S,proceed(){Rr(_,{state:"proceeding",proceed:void 0,reset:void 0,location:S}),Y.then(()=>i.history.go(R))},reset(){let ae=new Map(F.blockers);ae.set(_,Qi),at({blockers:ae})}}),ge==null||ge.resolve(),ge=null;return}return nr(b,S)}),o){Au(l,Ge);let b=()=>Bu(l,Ge);l.addEventListener("pagehide",b),Ie=()=>l.removeEventListener("pagehide",b)}return F.initialized||nr("POP",F.location,{initialHydration:!0}),Ne}function vt(){P&&P(),Ie&&Ie(),D.clear(),De&&De.abort(),F.fetchers.forEach((b,S)=>xi(S)),F.blockers.forEach((b,S)=>In(S))}function Pn(b){return D.add(b),()=>D.delete(b)}function at(b,S={}){b.matches&&(b.matches=b.matches.map(Y=>{let ae=u[Y.route.id],ce=Y.route;return ce.element!==ae.element||ce.errorElement!==ae.errorElement||ce.hydrateFallbackElement!==ae.hydrateFallbackElement?{...Y,route:ae}:Y})),F={...F,...b};let R=[],_=[];F.fetchers.forEach((Y,ae)=>{Y.state==="idle"&&(pe.has(ae)?R.push(ae):_.push(ae))}),pe.forEach(Y=>{!F.fetchers.has(Y)&&!H.has(Y)&&R.push(Y)}),[...D].forEach(Y=>Y(F,{deletedFetchers:R,newErrors:b.errors??null,viewTransitionOpts:S.viewTransitionOpts,flushSync:S.flushSync===!0})),R.forEach(Y=>xi(Y)),_.forEach(Y=>F.fetchers.delete(Y))}function Qt(b,S,{flushSync:R}={}){var je,oe;let _=F.actionData!=null&&F.navigation.formMethod!=null&&jt(F.navigation.formMethod)&&F.navigation.state==="loading"&&((je=b.state)==null?void 0:je._isRedirect)!==!0,Y;S.actionData?Object.keys(S.actionData).length>0?Y=S.actionData:Y=null:_?Y=F.actionData:Y=null;let ae=S.loaderData?Ax(F.loaderData,S.loaderData,S.matches||[],S.errors):F.loaderData,ce=F.blockers;ce.size>0&&(ce=new Map(ce),ce.forEach((we,Pe)=>ce.set(Pe,Qi)));let Z=Xe?!1:ui(b,S.matches||F.matches),re=Ce===!0||F.navigation.formMethod!=null&&jt(F.navigation.formMethod)&&((oe=b.state)==null?void 0:oe._isRedirect)!==!0;f&&(p=f,f=void 0),Xe||de==="POP"||(de==="PUSH"?i.history.push(b,b.state):de==="REPLACE"&&i.history.replace(b,b.state));let ie;if(de==="POP"){let we=Ge.get(F.location.pathname);we&&we.has(b.pathname)?ie={currentLocation:F.location,nextLocation:b}:Ge.has(b.pathname)&&(ie={currentLocation:b,nextLocation:F.location})}else if(Oe){let we=Ge.get(F.location.pathname);we?we.add(b.pathname):(we=new Set([b.pathname]),Ge.set(F.location.pathname,we)),ie={currentLocation:F.location,nextLocation:b}}at({...S,actionData:Y,loaderData:ae,historyAction:de,location:b,initialized:!0,navigation:bo,revalidation:"idle",restoreScrollPosition:Z,preventScrollReset:re,blockers:ce},{viewTransitionOpts:ie,flushSync:R===!0}),de="POP",Ce=!1,Oe=!1,Xe=!1,ze=!1,ge==null||ge.resolve(),ge=null,Re==null||Re.resolve(),Re=null}async function Mn(b,S){if(ge==null||ge.resolve(),ge=null,typeof b=="number"){ge||(ge=Ux());let Pe=ge.promise;return i.history.go(b),Pe}let R=wo(F.location,F.matches,j,b,S==null?void 0:S.fromRouteId,S==null?void 0:S.relative),{path:_,submission:Y,error:ae}=Tx(!1,R,S),ce=F.location,Z=ns(F.location,_,S&&S.state);Z={...Z,...i.history.encodeLocation(Z)};let re=S&&S.replace!=null?S.replace:void 0,ie="PUSH";re===!0?ie="REPLACE":re===!1||Y!=null&&jt(Y.formMethod)&&Y.formAction===F.location.pathname+F.location.search&&(ie="REPLACE");let je=S&&"preventScrollReset"in S?S.preventScrollReset===!0:void 0,oe=(S&&S.flushSync)===!0,we=ur({currentLocation:ce,nextLocation:Z,historyAction:ie});if(we){Rr(we,{state:"blocked",location:Z,proceed(){Rr(we,{state:"proceeding",proceed:void 0,reset:void 0,location:Z}),Mn(b,S)},reset(){let Pe=new Map(F.blockers);Pe.set(we,Qi),at({blockers:Pe})}});return}await nr(ie,Z,{submission:Y,pendingError:ae,preventScrollReset:je,replace:S&&S.replace,enableViewTransition:S&&S.viewTransition,flushSync:oe,callSiteDefaultShouldRevalidate:S&&S.unstable_defaultShouldRevalidate})}function ms(){Re||(Re=Ux()),on(),at({revalidation:"loading"});let b=Re.promise;return F.navigation.state==="submitting"?b:F.navigation.state==="idle"?(nr(F.historyAction,F.location,{startUninterruptedRevalidation:!0}),b):(nr(de||F.historyAction,F.navigation.location,{overrideNavigation:F.navigation,enableViewTransition:Oe===!0}),b)}async function nr(b,S,R){De&&De.abort(),De=null,de=b,Xe=(R&&R.startUninterruptedRevalidation)===!0,bs(F.location,F.matches),Ce=(R&&R.preventScrollReset)===!0,Oe=(R&&R.enableViewTransition)===!0;let _=f||p,Y=R&&R.overrideNavigation,ae=R!=null&&R.initialHydration&&F.matches&&F.matches.length>0&&!K?F.matches:tn(_,S,j),ce=(R&&R.flushSync)===!0;if(ae&&F.initialized&&!ze&&Cu(F.location,S)&&!(R&&R.submission&&jt(R.submission.formMethod))){Qt(S,{matches:ae},{flushSync:ce});return}let Z=cn(ae,_,S.pathname);if(Z.active&&Z.matches&&(ae=Z.matches),!ae){let{error:tt,notFoundMatches:dt,route:Be}=sr(S.pathname);Qt(S,{matches:dt,loaderData:{},errors:{[Be.id]:tt}},{flushSync:ce});return}De=new AbortController;let re=si(i.history,S,De.signal,R&&R.submission),ie=i.getContext?await i.getContext():new kx,je;if(R&&R.pendingError)je=[rn(ae).route.id,{type:"error",error:R.pendingError}];else if(R&&R.submission&&jt(R.submission.formMethod)){let tt=await oi(re,S,R.submission,ae,ie,Z.active,R&&R.initialHydration===!0,{replace:R.replace,flushSync:ce});if(tt.shortCircuited)return;if(tt.pendingActionResult){let[dt,Be]=tt.pendingActionResult;if(At(Be)&&ss(Be.error)&&Be.error.status===404){De=null,Qt(S,{matches:tt.matches,loaderData:{},errors:{[dt]:Be.error}});return}}ae=tt.matches||ae,je=tt.pendingActionResult,Y=jo(S,R.submission),ce=!1,Z.active=!1,re=si(i.history,re.url,re.signal)}let{shortCircuited:oe,matches:we,loaderData:Pe,errors:nt}=await hs(re,S,ae,ie,Z.active,Y,R&&R.submission,R&&R.fetcherSubmission,R&&R.replace,R&&R.initialHydration===!0,ce,je,R&&R.callSiteDefaultShouldRevalidate);oe||(De=null,Qt(S,{matches:we||ae,...Bx(je),loaderData:Pe,errors:nt}))}async function oi(b,S,R,_,Y,ae,ce,Z={}){on();let re=Fu(S,R);if(at({navigation:re},{flushSync:Z.flushSync===!0}),ae){let oe=await Pr(_,S.pathname,b.signal);if(oe.type==="aborted")return{shortCircuited:!0};if(oe.type==="error"){if(oe.partialMatches.length===0){let{matches:Pe,route:nt}=ya(p);return{matches:Pe,pendingActionResult:[nt.id,{type:"error",error:oe.error}]}}let we=rn(oe.partialMatches).route.id;return{matches:oe.partialMatches,pendingActionResult:[we,{type:"error",error:oe.error}]}}else if(oe.matches)_=oe.matches;else{let{notFoundMatches:we,error:Pe,route:nt}=sr(S.pathname);return{matches:we,pendingActionResult:[nt.id,{type:"error",error:Pe}]}}}let ie,je=za(_,S);if(!je.route.action&&!je.route.lazy)ie={type:"error",error:qt(405,{method:b.method,pathname:S.pathname,routeId:je.route.id})};else{let oe=li(h,u,b,_,je,ce?[]:m,Y),we=await Tr(b,oe,Y,null);if(ie=we[je.route.id],!ie){for(let Pe of _)if(we[Pe.route.id]){ie=we[Pe.route.id];break}}if(b.signal.aborted)return{shortCircuited:!0}}if(Tn(ie)){let oe;return Z&&Z.replace!=null?oe=Z.replace:oe=Lx(ie.response.headers.get("Location"),new URL(b.url),j,i.history)===F.location.pathname+F.location.search,await ir(b,ie,!0,{submission:R,replace:oe}),{shortCircuited:!0}}if(At(ie)){let oe=rn(_,je.route.id);return(Z&&Z.replace)!==!0&&(de="PUSH"),{matches:_,pendingActionResult:[oe.route.id,ie,je.route.id]}}return{matches:_,pendingActionResult:[je.route.id,ie]}}async function hs(b,S,R,_,Y,ae,ce,Z,re,ie,je,oe,we){let Pe=ae||jo(S,ce),nt=ce||Z||_x(Pe),tt=!Xe&&!ie;if(Y){if(tt){let He=Dn(oe);at({navigation:Pe,...He!==void 0?{actionData:He}:{}},{flushSync:je})}let Me=await Pr(R,S.pathname,b.signal);if(Me.type==="aborted")return{shortCircuited:!0};if(Me.type==="error"){if(Me.partialMatches.length===0){let{matches:Dr,route:fr}=ya(p);return{matches:Dr,loaderData:{},errors:{[fr.id]:Me.error}}}let He=rn(Me.partialMatches).route.id;return{matches:Me.partialMatches,loaderData:{},errors:{[He]:Me.error}}}else if(Me.matches)R=Me.matches;else{let{error:He,notFoundMatches:Dr,route:fr}=sr(S.pathname);return{matches:Dr,loaderData:{},errors:{[fr.id]:He}}}}let dt=f||p,{dsMatches:Be,revalidatingFetchers:Nt}=Ex(b,_,h,u,i.history,F,R,nt,S,ie?[]:m,ie===!0,ze,ye,pe,ue,A,dt,j,i.patchRoutesOnNavigation!=null,oe,we);if(X=++te,!i.dataStrategy&&!Be.some(Me=>Me.shouldLoad)&&!Be.some(Me=>Me.route.middleware&&Me.route.middleware.length>0)&&Nt.length===0){let Me=Ln();return Qt(S,{matches:R,loaderData:{},errors:oe&&At(oe[1])?{[oe[0]]:oe[1].error}:null,...Bx(oe),...Me?{fetchers:new Map(F.fetchers)}:{}},{flushSync:je}),{shortCircuited:!0}}if(tt){let Me={};if(!Y){Me.navigation=Pe;let He=Dn(oe);He!==void 0&&(Me.actionData=He)}Nt.length>0&&(Me.fetchers=ln(Nt)),at(Me,{flushSync:je})}Nt.forEach(Me=>{Ot(Me.key),Me.controller&&H.set(Me.key,Me.controller)});let _e=()=>Nt.forEach(Me=>Ot(Me.key));De&&De.signal.addEventListener("abort",_e);let{loaderResults:mn,fetcherResults:_t}=await ci(Be,Nt,b,_);if(b.signal.aborted)return{shortCircuited:!0};De&&De.signal.removeEventListener("abort",_e),Nt.forEach(Me=>H.delete(Me.key));let Mt=ka(mn);if(Mt)return await ir(b,Mt.result,!0,{replace:re}),{shortCircuited:!0};if(Mt=ka(_t),Mt)return A.add(Mt.key),await ir(b,Mt.result,!0,{replace:re}),{shortCircuited:!0};let{loaderData:Mr,errors:hn}=Ix(F,R,mn,oe,Nt,_t);ie&&F.errors&&(hn={...F.errors,...hn});let ar=Ln(),pr=Fn(X),yt=ar||pr||Nt.length>0;return{matches:R,loaderData:Mr,errors:hn,...yt?{fetchers:new Map(F.fetchers)}:{}}}function Dn(b){if(b&&!At(b[1]))return{[b[0]]:b[1].data};if(F.actionData)return Object.keys(F.actionData).length===0?null:F.actionData}function ln(b){return b.forEach(S=>{let R=F.fetchers.get(S.key),_=Ki(void 0,R?R.data:void 0);F.fetchers.set(S.key,_)}),new Map(F.fetchers)}async function Cr(b,S,R,_){Ot(b);let Y=(_&&_.flushSync)===!0,ae=f||p,ce=wo(F.location,F.matches,j,R,S,_==null?void 0:_.relative),Z=tn(ae,ce,j),re=cn(Z,ae,ce);if(re.active&&re.matches&&(Z=re.matches),!Z){Bt(b,S,qt(404,{pathname:ce}),{flushSync:Y});return}let{path:ie,submission:je,error:oe}=Tx(!0,ce,_);if(oe){Bt(b,S,oe,{flushSync:Y});return}let we=i.getContext?await i.getContext():new kx,Pe=(_&&_.preventScrollReset)===!0;if(je&&jt(je.formMethod)){await di(b,S,ie,Z,we,re.active,Y,Pe,je,_&&_.unstable_defaultShouldRevalidate);return}ue.set(b,{routeId:S,path:ie}),await us(b,S,ie,Z,we,re.active,Y,Pe,je)}async function di(b,S,R,_,Y,ae,ce,Z,re,ie){on(),ue.delete(b);let je=F.fetchers.get(b);zt(b,Iu(re,je),{flushSync:ce});let oe=new AbortController,we=si(i.history,R,oe.signal,re);if(ae){let Qe=await Pr(_,new URL(we.url).pathname,we.signal,b);if(Qe.type==="aborted")return;if(Qe.type==="error"){Bt(b,S,Qe.error,{flushSync:ce});return}else if(Qe.matches)_=Qe.matches;else{Bt(b,S,qt(404,{pathname:R}),{flushSync:ce});return}}let Pe=za(_,R);if(!Pe.route.action&&!Pe.route.lazy){let Qe=qt(405,{method:re.formMethod,pathname:R,routeId:S});Bt(b,S,Qe,{flushSync:ce});return}H.set(b,oe);let nt=te,tt=li(h,u,we,_,Pe,m,Y),dt=await Tr(we,tt,Y,b),Be=dt[Pe.route.id];if(!Be){for(let Qe of tt)if(dt[Qe.route.id]){Be=dt[Qe.route.id];break}}if(we.signal.aborted){H.get(b)===oe&&H.delete(b);return}if(pe.has(b)){if(Tn(Be)||At(Be)){zt(b,Sr(void 0));return}}else{if(Tn(Be))if(H.delete(b),X>nt){zt(b,Sr(void 0));return}else return A.add(b),zt(b,Ki(re)),ir(we,Be,!1,{fetcherSubmission:re,preventScrollReset:Z});if(At(Be)){Bt(b,S,Be.error);return}}let Nt=F.navigation.location||F.location,_e=si(i.history,Nt,oe.signal),mn=f||p,_t=F.navigation.state!=="idle"?tn(mn,F.navigation.location,j):F.matches;Ee(_t,"Didn't find any matches after fetcher action");let Mt=++te;z.set(b,Mt);let Mr=Ki(re,Be.data);F.fetchers.set(b,Mr);let{dsMatches:hn,revalidatingFetchers:ar}=Ex(_e,Y,h,u,i.history,F,_t,re,Nt,m,!1,ze,ye,pe,ue,A,mn,j,i.patchRoutesOnNavigation!=null,[Pe.route.id,Be],ie);ar.filter(Qe=>Qe.key!==b).forEach(Qe=>{let gr=Qe.key,un=F.fetchers.get(gr),pn=Ki(void 0,un?un.data:void 0);F.fetchers.set(gr,pn),Ot(gr),Qe.controller&&H.set(gr,Qe.controller)}),at({fetchers:new Map(F.fetchers)});let pr=()=>ar.forEach(Qe=>Ot(Qe.key));oe.signal.addEventListener("abort",pr);let{loaderResults:yt,fetcherResults:Me}=await ci(hn,ar,_e,Y);if(oe.signal.aborted)return;if(oe.signal.removeEventListener("abort",pr),z.delete(b),H.delete(b),ar.forEach(Qe=>H.delete(Qe.key)),F.fetchers.has(b)){let Qe=Sr(Be.data);F.fetchers.set(b,Qe)}let He=ka(yt);if(He)return ir(_e,He.result,!1,{preventScrollReset:Z});if(He=ka(Me),He)return A.add(He.key),ir(_e,He.result,!1,{preventScrollReset:Z});let{loaderData:Dr,errors:fr}=Ix(F,_t,yt,void 0,ar,Me);Fn(Mt),F.navigation.state==="loading"&&Mt>X?(Ee(de,"Expected pending action"),De&&De.abort(),Qt(F.navigation.location,{matches:_t,loaderData:Dr,errors:fr,fetchers:new Map(F.fetchers)})):(at({errors:fr,loaderData:Ax(F.loaderData,Dr,_t,fr),fetchers:new Map(F.fetchers)}),ze=!1)}async function us(b,S,R,_,Y,ae,ce,Z,re){let ie=F.fetchers.get(b);zt(b,Ki(re,ie?ie.data:void 0),{flushSync:ce});let je=new AbortController,oe=si(i.history,R,je.signal);if(ae){let Be=await Pr(_,new URL(oe.url).pathname,oe.signal,b);if(Be.type==="aborted")return;if(Be.type==="error"){Bt(b,S,Be.error,{flushSync:ce});return}else if(Be.matches)_=Be.matches;else{Bt(b,S,qt(404,{pathname:R}),{flushSync:ce});return}}let we=za(_,R);H.set(b,je);let Pe=te,nt=li(h,u,oe,_,we,m,Y),dt=(await Tr(oe,nt,Y,b))[we.route.id];if(H.get(b)===je&&H.delete(b),!oe.signal.aborted){if(pe.has(b)){zt(b,Sr(void 0));return}if(Tn(dt))if(X>Pe){zt(b,Sr(void 0));return}else{A.add(b),await ir(oe,dt,!1,{preventScrollReset:Z});return}if(At(dt)){Bt(b,S,dt.error);return}zt(b,Sr(dt.data))}}async function ir(b,S,R,{submission:_,fetcherSubmission:Y,preventScrollReset:ae,replace:ce}={}){R||(ge==null||ge.resolve(),ge=null),S.response.headers.has("X-Remix-Revalidate")&&(ze=!0);let Z=S.response.headers.get("Location");Ee(Z,"Expected a Location header on the redirect Response"),Z=Lx(Z,new URL(b.url),j,i.history);let re=ns(F.location,Z,{_isRedirect:!0});if(o){let nt=!1;if(S.response.headers.has("X-Remix-Reload-Document"))nt=!0;else if(Ro(Z)){const tt=e0(Z,!0);nt=tt.origin!==l.location.origin||Yt(tt.pathname,j)==null}if(nt){ce?l.location.replace(Z):l.location.assign(Z);return}}De=null;let ie=ce===!0||S.response.headers.has("X-Remix-Replace")?"REPLACE":"PUSH",{formMethod:je,formAction:oe,formEncType:we}=F.navigation;!_&&!Y&&je&&oe&&we&&(_=_x(F.navigation));let Pe=_||Y;if(xu.has(S.response.status)&&Pe&&jt(Pe.formMethod))await nr(ie,re,{submission:{...Pe,formAction:Z},preventScrollReset:ae||Ce,enableViewTransition:R?Oe:void 0});else{let nt=jo(re,_);await nr(ie,re,{overrideNavigation:nt,fetcherSubmission:Y,preventScrollReset:ae||Ce,enableViewTransition:R?Oe:void 0})}}async function Tr(b,S,R,_){var ce;let Y,ae={};try{Y=await yu(N,b,S,_,R,!1)}catch(Z){return S.filter(re=>re.shouldLoad).forEach(re=>{ae[re.route.id]={type:"error",error:Z}}),ae}if(b.signal.aborted)return ae;if(!jt(b.method))for(let Z of S){if(((ce=Y[Z.route.id])==null?void 0:ce.type)==="error")break;!Y.hasOwnProperty(Z.route.id)&&!F.loaderData.hasOwnProperty(Z.route.id)&&(!F.errors||!F.errors.hasOwnProperty(Z.route.id))&&Z.shouldCallHandler()&&(Y[Z.route.id]={type:"error",result:new Error(`No result returned from dataStrategy for route ${Z.route.id}`)})}for(let[Z,re]of Object.entries(Y))if(Pu(re)){let ie=re.result;ae[Z]={type:"redirect",response:Nu(ie,b,Z,S,j)}}else ae[Z]=await zu(re);return ae}async function ci(b,S,R,_){let Y=Tr(R,b,_,null),ae=Promise.all(S.map(async re=>{if(re.matches&&re.match&&re.request&&re.controller){let je=(await Tr(re.request,re.matches,_,re.key))[re.match.route.id];return{[re.key]:je}}else return Promise.resolve({[re.key]:{type:"error",error:qt(404,{pathname:re.path})}})})),ce=await Y,Z=(await ae).reduce((re,ie)=>Object.assign(re,ie),{});return{loaderResults:ce,fetcherResults:Z}}function on(){ze=!0,ue.forEach((b,S)=>{H.has(S)&&ye.add(S),Ot(S)})}function zt(b,S,R={}){F.fetchers.set(b,S),at({fetchers:new Map(F.fetchers)},{flushSync:(R&&R.flushSync)===!0})}function Bt(b,S,R,_={}){let Y=rn(F.matches,S);xi(b),at({errors:{[Y.route.id]:R},fetchers:new Map(F.fetchers)},{flushSync:(_&&_.flushSync)===!0})}function Er(b){return fe.set(b,(fe.get(b)||0)+1),pe.has(b)&&pe.delete(b),F.fetchers.get(b)||mu}function dn(b,S){Ot(b,S==null?void 0:S.reason),zt(b,Sr(null))}function xi(b){let S=F.fetchers.get(b);H.has(b)&&!(S&&S.state==="loading"&&z.has(b))&&Ot(b),ue.delete(b),z.delete(b),A.delete(b),pe.delete(b),ye.delete(b),F.fetchers.delete(b)}function ps(b){let S=(fe.get(b)||0)-1;S<=0?(fe.delete(b),pe.add(b)):fe.set(b,S),at({fetchers:new Map(F.fetchers)})}function Ot(b,S){let R=H.get(b);R&&(R.abort(S),H.delete(b))}function fs(b){for(let S of b){let R=Er(S),_=Sr(R.data);F.fetchers.set(S,_)}}function Ln(){let b=[],S=!1;for(let R of A){let _=F.fetchers.get(R);Ee(_,`Expected fetcher: ${R}`),_.state==="loading"&&(A.delete(R),b.push(R),S=!0)}return fs(b),S}function Fn(b){let S=[];for(let[R,_]of z)if(_<b){let Y=F.fetchers.get(R);Ee(Y,`Expected fetcher: ${R}`),Y.state==="loading"&&(Ot(R),z.delete(R),S.push(R))}return fs(S),S.length>0}function mi(b,S){let R=F.blockers.get(b)||Qi;return ke.get(b)!==S&&ke.set(b,S),R}function In(b){F.blockers.delete(b),ke.delete(b)}function Rr(b,S){let R=F.blockers.get(b)||Qi;Ee(R.state==="unblocked"&&S.state==="blocked"||R.state==="blocked"&&S.state==="blocked"||R.state==="blocked"&&S.state==="proceeding"||R.state==="blocked"&&S.state==="unblocked"||R.state==="proceeding"&&S.state==="unblocked",`Invalid blocker state transition: ${R.state} -> ${S.state}`);let _=new Map(F.blockers);_.set(b,S),at({blockers:_})}function ur({currentLocation:b,nextLocation:S,historyAction:R}){if(ke.size===0)return;ke.size>1&&st(!1,"A router only supports one blocker at a time");let _=Array.from(ke.entries()),[Y,ae]=_[_.length-1],ce=F.blockers.get(Y);if(!(ce&&ce.state==="proceeding")&&ae({currentLocation:b,nextLocation:S,historyAction:R}))return Y}function sr(b){let S=qt(404,{pathname:b}),R=f||p,{matches:_,route:Y}=ya(R);return{notFoundMatches:_,route:Y,error:S}}function gs(b,S,R){if(W=b,O=S,I=R||null,!Q&&F.navigation===bo){Q=!0;let _=ui(F.location,F.matches);_!=null&&at({restoreScrollPosition:_})}return()=>{W=null,O=null,I=null}}function hi(b,S){return I&&I(b,S.map(_=>Bh(_,F.loaderData)))||b.key}function bs(b,S){if(W&&O){let R=hi(b,S);W[R]=O()}}function ui(b,S){if(W){let R=hi(b,S),_=W[R];if(typeof _=="number")return _}return null}function cn(b,S,R){if(i.patchRoutesOnNavigation)if(b){if(Object.keys(b[0].params).length>0)return{active:!0,matches:ts(S,R,j,!0)}}else return{active:!0,matches:ts(S,R,j,!0)||[]};return{active:!1,matches:null}}async function Pr(b,S,R,_){if(!i.patchRoutesOnNavigation)return{type:"success",matches:b};let Y=b;for(;;){let ae=f==null,ce=f||p,Z=u;try{await i.patchRoutesOnNavigation({signal:R,path:S,matches:Y,fetcherKey:_,patch:(je,oe)=>{R.aborted||Rx(je,oe,ce,Z,h,!1)}})}catch(je){return{type:"error",error:je,partialMatches:Y}}finally{ae&&!R.aborted&&(p=[...p])}if(R.aborted)return{type:"aborted"};let re=tn(ce,S,j),ie=null;if(re){if(Object.keys(re[0].params).length===0)return{type:"success",matches:re};if(ie=ts(ce,S,j,!0),!(ie&&Y.length<ie.length&&pi(Y,ie.slice(0,Y.length))))return{type:"success",matches:re}}if(ie||(ie=ts(ce,S,j,!0)),!ie||pi(Y,ie))return{type:"success",matches:null};Y=ie}}function pi(b,S){return b.length===S.length&&b.every((R,_)=>R.route.id===S[_].route.id)}function xn(b){u={},f=is(b,h,void 0,u)}function fi(b,S,R=!1){let _=f==null;Rx(b,S,f||p,u,h,R),_&&(p=[...p],at({}))}return Ne={get basename(){return j},get future(){return v},get state(){return F},get routes(){return p},get window(){return l},initialize:We,subscribe:Pn,enableScrollRestoration:gs,navigate:Mn,fetch:Cr,revalidate:ms,createHref:b=>i.history.createHref(b),encodeLocation:b=>i.history.encodeLocation(b),getFetcher:Er,resetFetcher:dn,deleteFetcher:ps,dispose:vt,getBlocker:mi,deleteBlocker:In,patchRoutes:fi,_internalFetchControllers:H,_internalSetRoutes:xn,_internalSetStateDoNotUseOrYouWillBreakYourApp(b){at(b)}},i.unstable_instrumentations&&(Ne=nu(Ne,i.unstable_instrumentations.map(b=>b.router).filter(Boolean))),Ne}function pu(i){return i!=null&&("formData"in i&&i.formData!=null||"body"in i&&i.body!==void 0)}function wo(i,l,o,m,c,h){let u,p;if(c){u=[];for(let j of l)if(u.push(j),j.route.id===c){p=j;break}}else u=l,p=l[l.length-1];let f=Mo(m||".",Po(u),Yt(i.pathname,o)||i.pathname,h==="path");if(m==null&&(f.search=i.search,f.hash=i.hash),(m==null||m===""||m===".")&&p){let j=Fo(f.search);if(p.route.index&&!j)f.search=f.search?f.search.replace(/^\?/,"?index&"):"?index";else if(!p.route.index&&j){let N=new URLSearchParams(f.search),v=N.getAll("index");N.delete("index"),v.filter(D=>D).forEach(D=>N.append("index",D));let P=N.toString();f.search=P?`?${P}`:""}}return o!=="/"&&(f.pathname=Kh({basename:o,pathname:f.pathname})),mr(f)}function Tx(i,l,o){if(!o||!pu(o))return{path:l};if(o.formMethod&&!Lu(o.formMethod))return{path:l,error:qt(405,{method:o.formMethod})};let m=()=>({path:l,error:qt(400,{type:"invalid-body"})}),h=(o.formMethod||"get").toUpperCase(),u=g0(l);if(o.body!==void 0){if(o.formEncType==="text/plain"){if(!jt(h))return m();let v=typeof o.body=="string"?o.body:o.body instanceof FormData||o.body instanceof URLSearchParams?Array.from(o.body.entries()).reduce((P,[D,W])=>`${P}${D}=${W}
`,""):String(o.body);return{path:l,submission:{formMethod:h,formAction:u,formEncType:o.formEncType,formData:void 0,json:void 0,text:v}}}else if(o.formEncType==="application/json"){if(!jt(h))return m();try{let v=typeof o.body=="string"?JSON.parse(o.body):o.body;return{path:l,submission:{formMethod:h,formAction:u,formEncType:o.formEncType,formData:void 0,json:v,text:void 0}}}catch{return m()}}}Ee(typeof FormData=="function","FormData is not available in this environment");let p,f;if(o.formData)p=So(o.formData),f=o.formData;else if(o.body instanceof FormData)p=So(o.body),f=o.body;else if(o.body instanceof URLSearchParams)p=o.body,f=Fx(p);else if(o.body==null)p=new URLSearchParams,f=new FormData;else try{p=new URLSearchParams(o.body),f=Fx(p)}catch{return m()}let j={formMethod:h,formAction:u,formEncType:o&&o.formEncType||"application/x-www-form-urlencoded",formData:f,json:void 0,text:void 0};if(jt(j.formMethod))return{path:l,submission:j};let N=sn(l);return i&&N.search&&Fo(N.search)&&p.append("index",""),N.search=`?${p}`,{path:mr(N),submission:j}}function Ex(i,l,o,m,c,h,u,p,f,j,N,v,P,D,W,I,O,Q,$,K,he){var Xe;let ve=K?At(K[1])?K[1].error:K[1].data:void 0,Ne=c.createURL(h.location),F=c.createURL(f),de;if(N&&h.errors){let ze=Object.keys(h.errors)[0];de=u.findIndex(ye=>ye.route.id===ze)}else if(K&&At(K[1])){let ze=K[0];de=u.findIndex(ye=>ye.route.id===ze)-1}let ge=K?K[1].statusCode:void 0,Ce=ge&&ge>=400,De={currentUrl:Ne,currentParams:((Xe=h.matches[0])==null?void 0:Xe.params)||{},nextUrl:F,nextParams:u[0].params,...p,actionResult:ve,actionStatus:ge},Oe=os(u),Ge=u.map((ze,ye)=>{let{route:H}=ze,te=null;if(de!=null&&ye>de?te=!1:H.lazy?te=!0:Do(H)?N?te=zo(H,h.loaderData,h.errors):fu(h.loaderData,h.matches[ye],ze)&&(te=!0):te=!1,te!==null)return No(o,m,i,Oe,ze,j,l,te);let X=!1;typeof he=="boolean"?X=he:Ce?X=!1:(v||Ne.pathname+Ne.search===F.pathname+F.search||Ne.search!==F.search||gu(h.matches[ye],ze))&&(X=!0);let z={...De,defaultShouldRevalidate:X},A=rs(ze,z);return No(o,m,i,Oe,ze,j,l,A,z,he)}),Ie=[];return W.forEach((ze,ye)=>{if(N||!u.some(pe=>pe.route.id===ze.routeId)||D.has(ye))return;let H=h.fetchers.get(ye),te=H&&H.state!=="idle"&&H.data===void 0,X=tn(O,ze.path,Q);if(!X){if($&&te)return;Ie.push({key:ye,routeId:ze.routeId,path:ze.path,matches:null,match:null,request:null,controller:null});return}if(I.has(ye))return;let z=za(X,ze.path),A=new AbortController,ue=si(c,ze.path,A.signal),fe=null;if(P.has(ye))P.delete(ye),fe=li(o,m,ue,X,z,j,l);else if(te)v&&(fe=li(o,m,ue,X,z,j,l));else{let pe;typeof he=="boolean"?pe=he:Ce?pe=!1:pe=v;let ke={...De,defaultShouldRevalidate:pe};rs(z,ke)&&(fe=li(o,m,ue,X,z,j,l,ke))}fe&&Ie.push({key:ye,routeId:ze.routeId,path:ze.path,matches:fe,match:z,request:ue,controller:A})}),{dsMatches:Ge,revalidatingFetchers:Ie}}function Do(i){return i.loader!=null||i.middleware!=null&&i.middleware.length>0}function zo(i,l,o){if(i.lazy)return!0;if(!Do(i))return!1;let m=l!=null&&i.id in l,c=o!=null&&o[i.id]!==void 0;return!m&&c?!1:typeof i.loader=="function"&&i.loader.hydrate===!0?!0:!m&&!c}function fu(i,l,o){let m=!l||o.route.id!==l.route.id,c=!i.hasOwnProperty(o.route.id);return m||c}function gu(i,l){let o=i.route.path;return i.pathname!==l.pathname||o!=null&&o.endsWith("*")&&i.params["*"]!==l.params["*"]}function rs(i,l){if(i.route.shouldRevalidate){let o=i.route.shouldRevalidate(l);if(typeof o=="boolean")return o}return l.defaultShouldRevalidate}function Rx(i,l,o,m,c,h){let u;if(i){let j=m[i];Ee(j,`No route found to patch children into: routeId = ${i}`),j.children||(j.children=[]),u=j.children}else u=o;let p=[],f=[];if(l.forEach(j=>{let N=u.find(v=>m0(j,v));N?f.push({existingRoute:N,newRoute:j}):p.push(j)}),p.length>0){let j=is(p,c,[i||"_","patch",String((u==null?void 0:u.length)||"0")],m);u.push(...j)}if(h&&f.length>0)for(let j=0;j<f.length;j++){let{existingRoute:N,newRoute:v}=f[j],P=N,[D]=is([v],c,[],{},!0);Object.assign(P,{element:D.element?D.element:P.element,errorElement:D.errorElement?D.errorElement:P.errorElement,hydrateFallbackElement:D.hydrateFallbackElement?D.hydrateFallbackElement:P.hydrateFallbackElement})}}function m0(i,l){return"id"in i&&"id"in l&&i.id===l.id?!0:i.index===l.index&&i.path===l.path&&i.caseSensitive===l.caseSensitive?(!i.children||i.children.length===0)&&(!l.children||l.children.length===0)?!0:i.children.every((o,m)=>{var c;return(c=l.children)==null?void 0:c.some(h=>m0(o,h))}):!1}var Px=new WeakMap,h0=({key:i,route:l,manifest:o,mapRouteProperties:m})=>{let c=o[l.id];if(Ee(c,"No route found in manifest"),!c.lazy||typeof c.lazy!="object")return;let h=c.lazy[i];if(!h)return;let u=Px.get(c);u||(u={},Px.set(c,u));let p=u[i];if(p)return p;let f=(async()=>{let j=Lh(i),v=c[i]!==void 0&&i!=="hasErrorBoundary";if(j)st(!j,"Route property "+i+" is not a supported lazy route property. This property will be ignored."),u[i]=Promise.resolve();else if(v)st(!1,`Route "${c.id}" has a static property "${i}" defined. The lazy property will be ignored.`);else{let P=await h();P!=null&&(Object.assign(c,{[i]:P}),Object.assign(c,m(c)))}typeof c.lazy=="object"&&(c.lazy[i]=void 0,Object.values(c.lazy).every(P=>P===void 0)&&(c.lazy=void 0))})();return u[i]=f,f},Mx=new WeakMap;function bu(i,l,o,m,c){let h=o[i.id];if(Ee(h,"No route found in manifest"),!i.lazy)return{lazyRoutePromise:void 0,lazyHandlerPromise:void 0};if(typeof i.lazy=="function"){let N=Mx.get(h);if(N)return{lazyRoutePromise:N,lazyHandlerPromise:N};let v=(async()=>{Ee(typeof i.lazy=="function","No lazy route function found");let P=await i.lazy(),D={};for(let W in P){let I=P[W];if(I===void 0)continue;let O=Ih(W),$=h[W]!==void 0&&W!=="hasErrorBoundary";O?st(!O,"Route property "+W+" is not a supported property to be returned from a lazy route function. This property will be ignored."):$?st(!$,`Route "${h.id}" has a static property "${W}" defined but its lazy function is also returning a value for this property. The lazy route property "${W}" will be ignored.`):D[W]=I}Object.assign(h,D),Object.assign(h,{...m(h),lazy:void 0})})();return Mx.set(h,v),v.catch(()=>{}),{lazyRoutePromise:v,lazyHandlerPromise:v}}let u=Object.keys(i.lazy),p=[],f;for(let N of u){if(c&&c.includes(N))continue;let v=h0({key:N,route:i,manifest:o,mapRouteProperties:m});v&&(p.push(v),N===l&&(f=v))}let j=p.length>0?Promise.all(p).then(()=>{}):void 0;return j==null||j.catch(()=>{}),f==null||f.catch(()=>{}),{lazyRoutePromise:j,lazyHandlerPromise:f}}async function Dx(i){let l=i.matches.filter(c=>c.shouldLoad),o={};return(await Promise.all(l.map(c=>c.resolve()))).forEach((c,h)=>{o[l[h].route.id]=c}),o}async function ju(i){return i.matches.some(l=>l.route.middleware)?u0(i,()=>Dx(i)):Dx(i)}function u0(i,l){return vu(i,l,m=>{if(Du(m))throw m;return m},Eu,o);function o(m,c,h){if(h)return Promise.resolve(Object.assign(h.value,{[c]:{type:"error",result:m}}));{let{matches:u}=i,p=Math.min(Math.max(u.findIndex(j=>j.route.id===c),0),Math.max(u.findIndex(j=>j.shouldCallHandler()),0)),f=rn(u,u[p].route.id).route.id;return Promise.resolve({[f]:{type:"error",result:m}})}}}async function vu(i,l,o,m,c){let{matches:h,request:u,params:p,context:f,unstable_pattern:j}=i,N=h.flatMap(P=>P.route.middleware?P.route.middleware.map(D=>[P.route.id,D]):[]);return await p0({request:u,params:p,context:f,unstable_pattern:j},N,l,o,m,c)}async function p0(i,l,o,m,c,h,u=0){let{request:p}=i;if(p.signal.aborted)throw p.signal.reason??new Error(`Request aborted: ${p.method} ${p.url}`);let f=l[u];if(!f)return await o();let[j,N]=f,v,P=async()=>{if(v)throw new Error("You may only call `next()` once per middleware");try{return v={value:await p0(i,l,o,m,c,h,u+1)},v.value}catch(D){return v={value:await h(D,j,v)},v.value}};try{let D=await N(i,P),W=D!=null?m(D):void 0;return c(W)?W:v?W??v.value:(v={value:await P()},v.value)}catch(D){return await h(D,j,v)}}function f0(i,l,o,m,c){let h=h0({key:"middleware",route:m.route,manifest:l,mapRouteProperties:i}),u=bu(m.route,jt(o.method)?"action":"loader",l,i,c);return{middleware:h,route:u.lazyRoutePromise,handler:u.lazyHandlerPromise}}function No(i,l,o,m,c,h,u,p,f=null,j){let N=!1,v=f0(i,l,o,c,h);return{...c,_lazyPromises:v,shouldLoad:p,shouldRevalidateArgs:f,shouldCallHandler(P){return N=!0,f?typeof j=="boolean"?rs(c,{...f,defaultShouldRevalidate:j}):typeof P=="boolean"?rs(c,{...f,defaultShouldRevalidate:P}):rs(c,f):p},resolve(P){let{lazy:D,loader:W,middleware:I}=c.route,O=N||p||P&&!jt(o.method)&&(D||W),Q=I&&I.length>0&&!W&&!D;return O&&(jt(o.method)||!Q)?ku({request:o,unstable_pattern:m,match:c,lazyHandlerPromise:v==null?void 0:v.handler,lazyRoutePromise:v==null?void 0:v.route,handlerOverride:P,scopedContext:u}):Promise.resolve({type:"data",result:void 0})}}}function li(i,l,o,m,c,h,u,p=null){return m.map(f=>f.route.id!==c.route.id?{...f,shouldLoad:!1,shouldRevalidateArgs:p,shouldCallHandler:()=>!1,_lazyPromises:f0(i,l,o,f,h),resolve:()=>Promise.resolve({type:"data",result:void 0})}:No(i,l,o,os(m),f,h,u,!0,p))}async function yu(i,l,o,m,c,h){o.some(j=>{var N;return(N=j._lazyPromises)==null?void 0:N.middleware})&&await Promise.all(o.map(j=>{var N;return(N=j._lazyPromises)==null?void 0:N.middleware}));let u={request:l,unstable_pattern:os(o),params:o[0].params,context:c,matches:o},f=await i({...u,fetcherKey:m,runClientMiddleware:j=>{let N=u;return u0(N,()=>j({...N,fetcherKey:m,runClientMiddleware:()=>{throw new Error("Cannot call `runClientMiddleware()` from within an `runClientMiddleware` handler")}}))}});try{await Promise.all(o.flatMap(j=>{var N,v;return[(N=j._lazyPromises)==null?void 0:N.handler,(v=j._lazyPromises)==null?void 0:v.route]}))}catch{}return f}async function ku({request:i,unstable_pattern:l,match:o,lazyHandlerPromise:m,lazyRoutePromise:c,handlerOverride:h,scopedContext:u}){let p,f,j=jt(i.method),N=j?"action":"loader",v=P=>{let D,W=new Promise((Q,$)=>D=$);f=()=>D(),i.signal.addEventListener("abort",f);let I=Q=>typeof P!="function"?Promise.reject(new Error(`You cannot call the handler for a route which defines a boolean "${N}" [routeId: ${o.route.id}]`)):P({request:i,unstable_pattern:l,params:o.params,context:u},...Q!==void 0?[Q]:[]),O=(async()=>{try{return{type:"data",result:await(h?h($=>I($)):I())}}catch(Q){return{type:"error",result:Q}}})();return Promise.race([O,W])};try{let P=j?o.route.action:o.route.loader;if(m||c)if(P){let D,[W]=await Promise.all([v(P).catch(I=>{D=I}),m,c]);if(D!==void 0)throw D;p=W}else{await m;let D=j?o.route.action:o.route.loader;if(D)[p]=await Promise.all([v(D),c]);else if(N==="action"){let W=new URL(i.url),I=W.pathname+W.search;throw qt(405,{method:i.method,pathname:I,routeId:o.route.id})}else return{type:"data",result:void 0}}else if(P)p=await v(P);else{let D=new URL(i.url),W=D.pathname+D.search;throw qt(404,{pathname:W})}}catch(P){return{type:"error",result:P}}finally{f&&i.signal.removeEventListener("abort",f)}return p}async function wu(i){let l=i.headers.get("Content-Type");return l&&/\bapplication\/json\b/.test(l)?i.body==null?null:i.json():i.text()}async function zu(i){var m,c,h,u,p;let{result:l,type:o}=i;if(Lo(l)){let f;try{f=await wu(l)}catch(j){return{type:"error",error:j}}return o==="error"?{type:"error",error:new ls(l.status,l.statusText,f),statusCode:l.status,headers:l.headers}:{type:"data",data:f,statusCode:l.status,headers:l.headers}}return o==="error"?Ox(l)?l.data instanceof Error?{type:"error",error:l.data,statusCode:(m=l.init)==null?void 0:m.status,headers:(c=l.init)!=null&&c.headers?new Headers(l.init.headers):void 0}:{type:"error",error:Tu(l),statusCode:ss(l)?l.status:void 0,headers:(h=l.init)!=null&&h.headers?new Headers(l.init.headers):void 0}:{type:"error",error:l,statusCode:ss(l)?l.status:void 0}:Ox(l)?{type:"data",data:l.data,statusCode:(u=l.init)==null?void 0:u.status,headers:(p=l.init)!=null&&p.headers?new Headers(l.init.headers):void 0}:{type:"data",data:l}}function Nu(i,l,o,m,c){let h=i.headers.get("Location");if(Ee(h,"Redirects returned/thrown from loaders/actions must have a Location header"),!Ro(h)){let u=m.slice(0,m.findIndex(p=>p.route.id===o)+1);h=wo(new URL(l.url),u,c,h),i.headers.set("Location",h)}return i}function Lx(i,l,o,m){let c=["about:","blob:","chrome:","chrome-untrusted:","content:","data:","devtools:","file:","filesystem:","javascript:"];if(Ro(i)){let h=i,u=h.startsWith("//")?new URL(l.protocol+h):new URL(h);if(c.includes(u.protocol))throw new Error("Invalid redirect location");let p=Yt(u.pathname,o)!=null;if(u.origin===l.origin&&p)return u.pathname+u.search+u.hash}try{let h=m.createURL(i);if(c.includes(h.protocol))throw new Error("Invalid redirect location")}catch{}return i}function si(i,l,o,m){let c=i.createURL(g0(l)).toString(),h={signal:o};if(m&&jt(m.formMethod)){let{formMethod:u,formEncType:p}=m;h.method=u.toUpperCase(),p==="application/json"?(h.headers=new Headers({"Content-Type":p}),h.body=JSON.stringify(m.json)):p==="text/plain"?h.body=m.text:p==="application/x-www-form-urlencoded"&&m.formData?h.body=So(m.formData):h.body=m.formData}return new Request(c,h)}function So(i){let l=new URLSearchParams;for(let[o,m]of i.entries())l.append(o,typeof m=="string"?m:m.name);return l}function Fx(i){let l=new FormData;for(let[o,m]of i.entries())l.append(o,m);return l}function Su(i,l,o,m=!1,c=!1){let h={},u=null,p,f=!1,j={},N=o&&At(o[1])?o[1].error:void 0;return i.forEach(v=>{if(!(v.route.id in l))return;let P=v.route.id,D=l[P];if(Ee(!Tn(D),"Cannot handle redirect results in processLoaderData"),At(D)){let W=D.error;if(N!==void 0&&(W=N,N=void 0),u=u||{},c)u[P]=W;else{let I=rn(i,P);u[I.route.id]==null&&(u[I.route.id]=W)}m||(h[P]=x0),f||(f=!0,p=ss(D.error)?D.error.status:500),D.headers&&(j[P]=D.headers)}else h[P]=D.data,D.statusCode&&D.statusCode!==200&&!f&&(p=D.statusCode),D.headers&&(j[P]=D.headers)}),N!==void 0&&o&&(u={[o[0]]:N},o[2]&&(h[o[2]]=void 0)),{loaderData:h,errors:u,statusCode:p||200,loaderHeaders:j}}function Ix(i,l,o,m,c,h){let{loaderData:u,errors:p}=Su(l,o,m);return c.filter(f=>!f.matches||f.matches.some(j=>j.shouldLoad)).forEach(f=>{let{key:j,match:N,controller:v}=f;if(v&&v.signal.aborted)return;let P=h[j];if(Ee(P,"Did not find corresponding fetcher result"),At(P)){let D=rn(i.matches,N==null?void 0:N.route.id);p&&p[D.route.id]||(p={...p,[D.route.id]:P.error}),i.fetchers.delete(j)}else if(Tn(P))Ee(!1,"Unhandled fetcher revalidation redirect");else{let D=Sr(P.data);i.fetchers.set(j,D)}}),{loaderData:u,errors:p}}function Ax(i,l,o,m){let c=Object.entries(l).filter(([,h])=>h!==x0).reduce((h,[u,p])=>(h[u]=p,h),{});for(let h of o){let u=h.route.id;if(!l.hasOwnProperty(u)&&i.hasOwnProperty(u)&&h.route.loader&&(c[u]=i[u]),m&&m.hasOwnProperty(u))break}return c}function Bx(i){return i?At(i[1])?{actionData:{}}:{actionData:{[i[0]]:i[1].data}}:{}}function rn(i,l){return(l?i.slice(0,i.findIndex(m=>m.route.id===l)+1):[...i]).reverse().find(m=>m.route.hasErrorBoundary===!0)||i[0]}function ya(i){let l=i.length===1?i[0]:i.find(o=>o.index||!o.path||o.path==="/")||{id:"__shim-error-route__"};return{matches:[{params:{},pathname:"",pathnameBase:"",route:l}],route:l}}function qt(i,{pathname:l,routeId:o,method:m,type:c,message:h}={}){let u="Unknown Server Error",p="Unknown @remix-run/router error";return i===400?(u="Bad Request",m&&l&&o?p=`You made a ${m} request to "${l}" but did not provide a \`loader\` for route "${o}", so there is no way to handle the request.`:c==="invalid-body"&&(p="Unable to encode submission body")):i===403?(u="Forbidden",p=`Route "${o}" does not match URL "${l}"`):i===404?(u="Not Found",p=`No route matches URL "${l}"`):i===405&&(u="Method Not Allowed",m&&l&&o?p=`You made a ${m.toUpperCase()} request to "${l}" but did not provide an \`action\` for route "${o}", so there is no way to handle the request.`:m&&(p=`Invalid request method "${m.toUpperCase()}"`)),new ls(i||500,u,new Error(p),!0)}function ka(i){let l=Object.entries(i);for(let o=l.length-1;o>=0;o--){let[m,c]=l[o];if(Tn(c))return{key:m,result:c}}}function g0(i){let l=typeof i=="string"?sn(i):i;return mr({...l,hash:""})}function Cu(i,l){return i.pathname!==l.pathname||i.search!==l.search?!1:i.hash===""?l.hash!=="":i.hash===l.hash?!0:l.hash!==""}function Tu(i){var l,o;return new ls(((l=i.init)==null?void 0:l.status)??500,((o=i.init)==null?void 0:o.statusText)??"Internal Server Error",i.data)}function Eu(i){return i!=null&&typeof i=="object"&&Object.entries(i).every(([l,o])=>typeof l=="string"&&Ru(o))}function Ru(i){return i!=null&&typeof i=="object"&&"type"in i&&"result"in i&&(i.type==="data"||i.type==="error")}function Pu(i){return Lo(i.result)&&d0.has(i.result.status)}function At(i){return i.type==="error"}function Tn(i){return(i&&i.type)==="redirect"}function Ox(i){return typeof i=="object"&&i!=null&&"type"in i&&"data"in i&&"init"in i&&i.type==="DataWithResponseInit"}function Lo(i){return i!=null&&typeof i.status=="number"&&typeof i.statusText=="string"&&typeof i.headers=="object"&&typeof i.body<"u"}function Mu(i){return d0.has(i)}function Du(i){return Lo(i)&&Mu(i.status)&&i.headers.has("Location")}function Lu(i){return cu.has(i.toUpperCase())}function jt(i){return ou.has(i.toUpperCase())}function Fo(i){return new URLSearchParams(i).getAll("index").some(l=>l==="")}function za(i,l){let o=typeof l=="string"?sn(l).search:l.search;if(i[i.length-1].route.index&&Fo(o||""))return i[i.length-1];let m=i0(i);return m[m.length-1]}function _x(i){let{formMethod:l,formAction:o,formEncType:m,text:c,formData:h,json:u}=i;if(!(!l||!o||!m)){if(c!=null)return{formMethod:l,formAction:o,formEncType:m,formData:void 0,json:void 0,text:c};if(h!=null)return{formMethod:l,formAction:o,formEncType:m,formData:h,json:void 0,text:void 0};if(u!==void 0)return{formMethod:l,formAction:o,formEncType:m,formData:void 0,json:u,text:void 0}}}function jo(i,l){return l?{state:"loading",location:i,formMethod:l.formMethod,formAction:l.formAction,formEncType:l.formEncType,formData:l.formData,json:l.json,text:l.text}:{state:"loading",location:i,formMethod:void 0,formAction:void 0,formEncType:void 0,formData:void 0,json:void 0,text:void 0}}function Fu(i,l){return{state:"submitting",location:i,formMethod:l.formMethod,formAction:l.formAction,formEncType:l.formEncType,formData:l.formData,json:l.json,text:l.text}}function Ki(i,l){return i?{state:"loading",formMethod:i.formMethod,formAction:i.formAction,formEncType:i.formEncType,formData:i.formData,json:i.json,text:i.text,data:l}:{state:"loading",formMethod:void 0,formAction:void 0,formEncType:void 0,formData:void 0,json:void 0,text:void 0,data:l}}function Iu(i,l){return{state:"submitting",formMethod:i.formMethod,formAction:i.formAction,formEncType:i.formEncType,formData:i.formData,json:i.json,text:i.text,data:l?l.data:void 0}}function Sr(i){return{state:"idle",formMethod:void 0,formAction:void 0,formEncType:void 0,formData:void 0,json:void 0,text:void 0,data:i}}function Au(i,l){try{let o=i.sessionStorage.getItem(c0);if(o){let m=JSON.parse(o);for(let[c,h]of Object.entries(m||{}))h&&Array.isArray(h)&&l.set(c,new Set(h||[]))}}catch{}}function Bu(i,l){if(l.size>0){let o={};for(let[m,c]of l)o[m]=[...c];try{i.sessionStorage.setItem(c0,JSON.stringify(o))}catch(m){st(!1,`Failed to save applied view transitions in sessionStorage (${m}).`)}}}function Ux(){let i,l,o=new Promise((m,c)=>{i=async h=>{m(h);try{await o}catch{}},l=async h=>{c(h);try{await o}catch{}}});return{promise:o,resolve:i,reject:l}}var Rn=M.createContext(null);Rn.displayName="DataRouter";var ds=M.createContext(null);ds.displayName="DataRouterState";var b0=M.createContext(!1);function Ou(){return M.useContext(b0)}var Io=M.createContext({isTransitioning:!1});Io.displayName="ViewTransition";var j0=M.createContext(new Map);j0.displayName="Fetchers";var _u=M.createContext(null);_u.displayName="Await";var Xt=M.createContext(null);Xt.displayName="Navigation";var Ea=M.createContext(null);Ea.displayName="Location";var hr=M.createContext({outlet:null,matches:[],isDataRoute:!1});hr.displayName="Route";var Ao=M.createContext(null);Ao.displayName="RouteError";var v0="REACT_ROUTER_ERROR",Uu="REDIRECT",Hu="ROUTE_ERROR_RESPONSE";function Wu(i){if(i.startsWith(`${v0}:${Uu}:{`))try{let l=JSON.parse(i.slice(28));if(typeof l=="object"&&l&&typeof l.status=="number"&&typeof l.statusText=="string"&&typeof l.location=="string"&&typeof l.reloadDocument=="boolean"&&typeof l.replace=="boolean")return l}catch{}}function Vu(i){if(i.startsWith(`${v0}:${Hu}:{`))try{let l=JSON.parse(i.slice(40));if(typeof l=="object"&&l&&typeof l.status=="number"&&typeof l.statusText=="string")return new ls(l.status,l.statusText,l.data)}catch{}}function $u(i,{relative:l}={}){Ee(cs(),"useHref() may be used only in the context of a <Router> component.");let{basename:o,navigator:m}=M.useContext(Xt),{hash:c,pathname:h,search:u}=xs(i,{relative:l}),p=h;return o!=="/"&&(p=h==="/"?o:xr([o,h])),m.createHref({pathname:p,search:u,hash:c})}function cs(){return M.useContext(Ea)!=null}function an(){return Ee(cs(),"useLocation() may be used only in the context of a <Router> component."),M.useContext(Ea).location}var y0="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function k0(i){M.useContext(Xt).static||M.useLayoutEffect(i)}function Gu(){let{isDataRoute:i}=M.useContext(hr);return i?lp():qu()}function qu(){Ee(cs(),"useNavigate() may be used only in the context of a <Router> component.");let i=M.useContext(Rn),{basename:l,navigator:o}=M.useContext(Xt),{matches:m}=M.useContext(hr),{pathname:c}=an(),h=JSON.stringify(Po(m)),u=M.useRef(!1);return k0(()=>{u.current=!0}),M.useCallback((f,j={})=>{if(st(u.current,y0),!u.current)return;if(typeof f=="number"){o.go(f);return}let N=Mo(f,JSON.parse(h),c,j.relative==="path");i==null&&l!=="/"&&(N.pathname=N.pathname==="/"?l:xr([l,N.pathname])),(j.replace?o.replace:o.push)(N,j.state,j)},[l,o,h,c,i])}var Yu=M.createContext(null);function Xu(i){let l=M.useContext(hr).outlet;return M.useMemo(()=>l&&M.createElement(Yu.Provider,{value:i},l),[l,i])}function xs(i,{relative:l}={}){let{matches:o}=M.useContext(hr),{pathname:m}=an(),c=JSON.stringify(Po(o));return M.useMemo(()=>Mo(i,JSON.parse(c),m,l==="path"),[i,c,m,l])}function Qu(i,l,o,m,c){Ee(cs(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:h}=M.useContext(Xt),{matches:u}=M.useContext(hr),p=u[u.length-1],f=p?p.params:{},j=p?p.pathname:"/",N=p?p.pathnameBase:"/",v=p&&p.route;{let $=v&&v.path||"";z0(j,!v||$.endsWith("*")||$.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${j}" (under <Route path="${$}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${$}"> to <Route path="${$==="/"?"*":`${$}/*`}">.`)}let P=an(),D;D=P;let W=D.pathname||"/",I=W;if(N!=="/"){let $=N.replace(/^\//,"").split("/");I="/"+W.replace(/^\//,"").split("/").slice($.length).join("/")}let O=tn(i,{pathname:I});return st(v||O!=null,`No routes matched location "${D.pathname}${D.search}${D.hash}" `),st(O==null||O[O.length-1].route.element!==void 0||O[O.length-1].route.Component!==void 0||O[O.length-1].route.lazy!==void 0,`Matched leaf route at location "${D.pathname}${D.search}${D.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`),tp(O&&O.map($=>Object.assign({},$,{params:Object.assign({},f,$.params),pathname:xr([N,h.encodeLocation?h.encodeLocation($.pathname.replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:$.pathname]),pathnameBase:$.pathnameBase==="/"?N:xr([N,h.encodeLocation?h.encodeLocation($.pathnameBase.replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:$.pathnameBase])})),u,o,m,c)}function Ku(){let i=ap(),l=ss(i)?`${i.status} ${i.statusText}`:i instanceof Error?i.message:JSON.stringify(i),o=i instanceof Error?i.stack:null,m="rgba(200,200,200, 0.5)",c={padding:"0.5rem",backgroundColor:m},h={padding:"2px 4px",backgroundColor:m},u=null;return console.error("Error handled by React Router default ErrorBoundary:",i),u=M.createElement(M.Fragment,null,M.createElement("p",null,"💿 Hey developer 👋"),M.createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",M.createElement("code",{style:h},"ErrorBoundary")," or"," ",M.createElement("code",{style:h},"errorElement")," prop on your route.")),M.createElement(M.Fragment,null,M.createElement("h2",null,"Unexpected Application Error!"),M.createElement("h3",{style:{fontStyle:"italic"}},l),o?M.createElement("pre",{style:c},o):null,u)}var Ju=M.createElement(Ku,null),w0=class extends M.Component{constructor(i){super(i),this.state={location:i.location,revalidation:i.revalidation,error:i.error}}static getDerivedStateFromError(i){return{error:i}}static getDerivedStateFromProps(i,l){return l.location!==i.location||l.revalidation!=="idle"&&i.revalidation==="idle"?{error:i.error,location:i.location,revalidation:i.revalidation}:{error:i.error!==void 0?i.error:l.error,location:l.location,revalidation:i.revalidation||l.revalidation}}componentDidCatch(i,l){this.props.onError?this.props.onError(i,l):console.error("React Router caught the following error during render",i)}render(){let i=this.state.error;if(this.context&&typeof i=="object"&&i&&"digest"in i&&typeof i.digest=="string"){const o=Vu(i.digest);o&&(i=o)}let l=i!==void 0?M.createElement(hr.Provider,{value:this.props.routeContext},M.createElement(Ao.Provider,{value:i,children:this.props.component})):this.props.children;return this.context?M.createElement(Zu,{error:i},l):l}};w0.contextType=b0;var vo=new WeakMap;function Zu({children:i,error:l}){let{basename:o}=M.useContext(Xt);if(typeof l=="object"&&l&&"digest"in l&&typeof l.digest=="string"){let m=Wu(l.digest);if(m){let c=vo.get(l);if(c)throw c;let h=a0(m.location,o);if(s0&&!vo.get(l))if(h.isExternal||m.reloadDocument)window.location.href=h.absoluteURL||h.to;else{const u=Promise.resolve().then(()=>window.__reactRouterDataRouter.navigate(h.to,{replace:m.replace}));throw vo.set(l,u),u}return M.createElement("meta",{httpEquiv:"refresh",content:`0;url=${h.absoluteURL||h.to}`})}}return i}function ep({routeContext:i,match:l,children:o}){let m=M.useContext(Rn);return m&&m.static&&m.staticContext&&(l.route.errorElement||l.route.ErrorBoundary)&&(m.staticContext._deepestRenderedBoundaryId=l.route.id),M.createElement(hr.Provider,{value:i},o)}function tp(i,l=[],o=null,m=null,c=null){if(i==null){if(!o)return null;if(o.errors)i=o.matches;else if(l.length===0&&!o.initialized&&o.matches.length>0)i=o.matches;else return null}let h=i,u=o==null?void 0:o.errors;if(u!=null){let N=h.findIndex(v=>v.route.id&&(u==null?void 0:u[v.route.id])!==void 0);Ee(N>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(u).join(",")}`),h=h.slice(0,Math.min(h.length,N+1))}let p=!1,f=-1;if(o)for(let N=0;N<h.length;N++){let v=h[N];if((v.route.HydrateFallback||v.route.hydrateFallbackElement)&&(f=N),v.route.id){let{loaderData:P,errors:D}=o,W=v.route.loader&&!P.hasOwnProperty(v.route.id)&&(!D||D[v.route.id]===void 0);if(v.route.lazy||W){p=!0,f>=0?h=h.slice(0,f+1):h=[h[0]];break}}}let j=o&&m?(N,v)=>{var P,D;m(N,{location:o.location,params:((D=(P=o.matches)==null?void 0:P[0])==null?void 0:D.params)??{},unstable_pattern:os(o.matches),errorInfo:v})}:void 0;return h.reduceRight((N,v,P)=>{let D,W=!1,I=null,O=null;o&&(D=u&&v.route.id?u[v.route.id]:void 0,I=v.route.errorElement||Ju,p&&(f<0&&P===0?(z0("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),W=!0,O=null):f===P&&(W=!0,O=v.route.hydrateFallbackElement||null)));let Q=l.concat(h.slice(0,P+1)),$=()=>{let K;return D?K=I:W?K=O:v.route.Component?K=M.createElement(v.route.Component,null):v.route.element?K=v.route.element:K=N,M.createElement(ep,{match:v,routeContext:{outlet:N,matches:Q,isDataRoute:o!=null},children:K})};return o&&(v.route.ErrorBoundary||v.route.errorElement||P===0)?M.createElement(w0,{location:o.location,revalidation:o.revalidation,component:I,error:D,children:$(),routeContext:{outlet:null,matches:Q,isDataRoute:!0},onError:j}):$()},null)}function Bo(i){return`${i} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function rp(i){let l=M.useContext(Rn);return Ee(l,Bo(i)),l}function np(i){let l=M.useContext(ds);return Ee(l,Bo(i)),l}function ip(i){let l=M.useContext(hr);return Ee(l,Bo(i)),l}function Oo(i){let l=ip(i),o=l.matches[l.matches.length-1];return Ee(o.route.id,`${i} can only be used on routes that contain a unique "id"`),o.route.id}function sp(){return Oo("useRouteId")}function ap(){var m;let i=M.useContext(Ao),l=np("useRouteError"),o=Oo("useRouteError");return i!==void 0?i:(m=l.errors)==null?void 0:m[o]}function lp(){let{router:i}=rp("useNavigate"),l=Oo("useNavigate"),o=M.useRef(!1);return k0(()=>{o.current=!0}),M.useCallback(async(c,h={})=>{st(o.current,y0),o.current&&(typeof c=="number"?await i.navigate(c):await i.navigate(c,{fromRouteId:l,...h}))},[i,l])}var Hx={};function z0(i,l,o){!l&&!Hx[i]&&(Hx[i]=!0,st(!1,o))}var Wx={};function Vx(i,l){!i&&!Wx[l]&&(Wx[l]=!0,console.warn(l))}var op="useOptimistic",$x=Ch[op],dp=()=>{};function cp(i){return $x?$x(i):[i,dp]}function xp(i){let l={hasErrorBoundary:i.hasErrorBoundary||i.ErrorBoundary!=null||i.errorElement!=null};return i.Component&&(i.element&&st(!1,"You should not include both `Component` and `element` on your route - `Component` will be used."),Object.assign(l,{element:M.createElement(i.Component),Component:void 0})),i.HydrateFallback&&(i.hydrateFallbackElement&&st(!1,"You should not include both `HydrateFallback` and `hydrateFallbackElement` on your route - `HydrateFallback` will be used."),Object.assign(l,{hydrateFallbackElement:M.createElement(i.HydrateFallback),HydrateFallback:void 0})),i.ErrorBoundary&&(i.errorElement&&st(!1,"You should not include both `ErrorBoundary` and `errorElement` on your route - `ErrorBoundary` will be used."),Object.assign(l,{errorElement:M.createElement(i.ErrorBoundary),ErrorBoundary:void 0})),l}var mp=["HydrateFallback","hydrateFallbackElement"],hp=class{constructor(){this.status="pending",this.promise=new Promise((i,l)=>{this.resolve=o=>{this.status==="pending"&&(this.status="resolved",i(o))},this.reject=o=>{this.status==="pending"&&(this.status="rejected",l(o))}})}};function up({router:i,flushSync:l,onError:o,unstable_useTransitions:m}){m=Ou()||m;let[h,u]=M.useState(i.state),[p,f]=cp(h),[j,N]=M.useState(),[v,P]=M.useState({isTransitioning:!1}),[D,W]=M.useState(),[I,O]=M.useState(),[Q,$]=M.useState(),K=M.useRef(new Map),he=M.useCallback((de,{deletedFetchers:ge,newErrors:Ce,flushSync:De,viewTransitionOpts:Oe})=>{Ce&&o&&Object.values(Ce).forEach(Ie=>{var Xe;return o(Ie,{location:de.location,params:((Xe=de.matches[0])==null?void 0:Xe.params)??{},unstable_pattern:os(de.matches)})}),de.fetchers.forEach((Ie,Xe)=>{Ie.data!==void 0&&K.current.set(Xe,Ie.data)}),ge.forEach(Ie=>K.current.delete(Ie)),Vx(De===!1||l!=null,'You provided the `flushSync` option to a router update, but you are not using the `<RouterProvider>` from `react-router/dom` so `ReactDOM.flushSync()` is unavailable.  Please update your app to `import { RouterProvider } from "react-router/dom"` and ensure you have `react-dom` installed as a dependency to use the `flushSync` option.');let Ge=i.window!=null&&i.window.document!=null&&typeof i.window.document.startViewTransition=="function";if(Vx(Oe==null||Ge,"You provided the `viewTransition` option to a router update, but you do not appear to be running in a DOM environment as `window.startViewTransition` is not available."),!Oe||!Ge){l&&De?l(()=>u(de)):m===!1?u(de):M.startTransition(()=>{m===!0&&f(Ie=>Gx(Ie,de)),u(de)});return}if(l&&De){l(()=>{I&&(D==null||D.resolve(),I.skipTransition()),P({isTransitioning:!0,flushSync:!0,currentLocation:Oe.currentLocation,nextLocation:Oe.nextLocation})});let Ie=i.window.document.startViewTransition(()=>{l(()=>u(de))});Ie.finished.finally(()=>{l(()=>{W(void 0),O(void 0),N(void 0),P({isTransitioning:!1})})}),l(()=>O(Ie));return}I?(D==null||D.resolve(),I.skipTransition(),$({state:de,currentLocation:Oe.currentLocation,nextLocation:Oe.nextLocation})):(N(de),P({isTransitioning:!0,flushSync:!1,currentLocation:Oe.currentLocation,nextLocation:Oe.nextLocation}))},[i.window,l,I,D,m,f,o]);M.useLayoutEffect(()=>i.subscribe(he),[i,he]),M.useEffect(()=>{v.isTransitioning&&!v.flushSync&&W(new hp)},[v]),M.useEffect(()=>{if(D&&j&&i.window){let de=j,ge=D.promise,Ce=i.window.document.startViewTransition(async()=>{m===!1?u(de):M.startTransition(()=>{m===!0&&f(De=>Gx(De,de)),u(de)}),await ge});Ce.finished.finally(()=>{W(void 0),O(void 0),N(void 0),P({isTransitioning:!1})}),O(Ce)}},[j,D,i.window,m,f]),M.useEffect(()=>{D&&j&&p.location.key===j.location.key&&D.resolve()},[D,I,p.location,j]),M.useEffect(()=>{!v.isTransitioning&&Q&&(N(Q.state),P({isTransitioning:!0,flushSync:!1,currentLocation:Q.currentLocation,nextLocation:Q.nextLocation}),$(void 0))},[v.isTransitioning,Q]);let ve=M.useMemo(()=>({createHref:i.createHref,encodeLocation:i.encodeLocation,go:de=>i.navigate(de),push:(de,ge,Ce)=>i.navigate(de,{state:ge,preventScrollReset:Ce==null?void 0:Ce.preventScrollReset}),replace:(de,ge,Ce)=>i.navigate(de,{replace:!0,state:ge,preventScrollReset:Ce==null?void 0:Ce.preventScrollReset})}),[i]),Ne=i.basename||"/",F=M.useMemo(()=>({router:i,navigator:ve,static:!1,basename:Ne,onError:o}),[i,ve,Ne,o]);return M.createElement(M.Fragment,null,M.createElement(Rn.Provider,{value:F},M.createElement(ds.Provider,{value:p},M.createElement(j0.Provider,{value:K.current},M.createElement(Io.Provider,{value:v},M.createElement(bp,{basename:Ne,location:p.location,navigationType:p.historyAction,navigator:ve,unstable_useTransitions:m},M.createElement(pp,{routes:i.routes,future:i.future,state:p,onError:o})))))),null)}function Gx(i,l){return{...i,navigation:l.navigation.state!=="idle"?l.navigation:i.navigation,revalidation:l.revalidation!=="idle"?l.revalidation:i.revalidation,actionData:l.navigation.state!=="submitting"?l.actionData:i.actionData,fetchers:l.fetchers}}var pp=M.memo(fp);function fp({routes:i,future:l,state:o,onError:m}){return Qu(i,void 0,o,m,l)}function gp(i){return Xu(i.context)}function bp({basename:i="/",children:l=null,location:o,navigationType:m="POP",navigator:c,static:h=!1,unstable_useTransitions:u}){Ee(!cs(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let p=i.replace(/^\/*/,"/"),f=M.useMemo(()=>({basename:p,navigator:c,static:h,unstable_useTransitions:u,future:{}}),[p,c,h,u]);typeof o=="string"&&(o=sn(o));let{pathname:j="/",search:N="",hash:v="",state:P=null,key:D="default"}=o,W=M.useMemo(()=>{let I=Yt(j,p);return I==null?null:{location:{pathname:I,search:N,hash:v,state:P,key:D},navigationType:m}},[p,j,N,v,P,D,m]);return st(W!=null,`<Router basename="${p}"> is not able to match the URL "${j}${N}${v}" because it does not start with the basename, so the <Router> won't render anything.`),W==null?null:M.createElement(Xt.Provider,{value:f},M.createElement(Ea.Provider,{children:l,value:W}))}var Na="get",Sa="application/x-www-form-urlencoded";function Ra(i){return typeof HTMLElement<"u"&&i instanceof HTMLElement}function jp(i){return Ra(i)&&i.tagName.toLowerCase()==="button"}function vp(i){return Ra(i)&&i.tagName.toLowerCase()==="form"}function yp(i){return Ra(i)&&i.tagName.toLowerCase()==="input"}function kp(i){return!!(i.metaKey||i.altKey||i.ctrlKey||i.shiftKey)}function wp(i,l){return i.button===0&&(!l||l==="_self")&&!kp(i)}var wa=null;function zp(){if(wa===null)try{new FormData(document.createElement("form"),0),wa=!1}catch{wa=!0}return wa}var Np=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function yo(i){return i!=null&&!Np.has(i)?(st(!1,`"${i}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${Sa}"`),null):i}function Sp(i,l){let o,m,c,h,u;if(vp(i)){let p=i.getAttribute("action");m=p?Yt(p,l):null,o=i.getAttribute("method")||Na,c=yo(i.getAttribute("enctype"))||Sa,h=new FormData(i)}else if(jp(i)||yp(i)&&(i.type==="submit"||i.type==="image")){let p=i.form;if(p==null)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let f=i.getAttribute("formaction")||p.getAttribute("action");if(m=f?Yt(f,l):null,o=i.getAttribute("formmethod")||p.getAttribute("method")||Na,c=yo(i.getAttribute("formenctype"))||yo(p.getAttribute("enctype"))||Sa,h=new FormData(p,i),!zp()){let{name:j,type:N,value:v}=i;if(N==="image"){let P=j?`${j}.`:"";h.append(`${P}x`,"0"),h.append(`${P}y`,"0")}else j&&h.append(j,v)}}else{if(Ra(i))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');o=Na,m=null,c=Sa,u=i}return h&&c==="text/plain"&&(u=h,h=void 0),{action:m,method:o.toLowerCase(),encType:c,formData:h,body:u}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");function _o(i,l){if(i===!1||i===null||typeof i>"u")throw new Error(l)}function Cp(i,l,o,m){let c=typeof i=="string"?new URL(i,typeof window>"u"?"server://singlefetch/":window.location.origin):i;return o?c.pathname.endsWith("/")?c.pathname=`${c.pathname}_.${m}`:c.pathname=`${c.pathname}.${m}`:c.pathname==="/"?c.pathname=`_root.${m}`:l&&Yt(c.pathname,l)==="/"?c.pathname=`${l.replace(/\/$/,"")}/_root.${m}`:c.pathname=`${c.pathname.replace(/\/$/,"")}.${m}`,c}async function Tp(i,l){if(i.id in l)return l[i.id];try{let o=await import(i.module);return l[i.id]=o,o}catch(o){return console.error(`Error loading route module \`${i.module}\`, reloading page...`),console.error(o),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function Ep(i){return i==null?!1:i.href==null?i.rel==="preload"&&typeof i.imageSrcSet=="string"&&typeof i.imageSizes=="string":typeof i.rel=="string"&&typeof i.href=="string"}async function Rp(i,l,o){let m=await Promise.all(i.map(async c=>{let h=l.routes[c.route.id];if(h){let u=await Tp(h,o);return u.links?u.links():[]}return[]}));return Lp(m.flat(1).filter(Ep).filter(c=>c.rel==="stylesheet"||c.rel==="preload").map(c=>c.rel==="stylesheet"?{...c,rel:"prefetch",as:"style"}:{...c,rel:"prefetch"}))}function qx(i,l,o,m,c,h){let u=(f,j)=>o[j]?f.route.id!==o[j].route.id:!0,p=(f,j)=>{var N;return o[j].pathname!==f.pathname||((N=o[j].route.path)==null?void 0:N.endsWith("*"))&&o[j].params["*"]!==f.params["*"]};return h==="assets"?l.filter((f,j)=>u(f,j)||p(f,j)):h==="data"?l.filter((f,j)=>{var v;let N=m.routes[f.route.id];if(!N||!N.hasLoader)return!1;if(u(f,j)||p(f,j))return!0;if(f.route.shouldRevalidate){let P=f.route.shouldRevalidate({currentUrl:new URL(c.pathname+c.search+c.hash,window.origin),currentParams:((v=o[0])==null?void 0:v.params)||{},nextUrl:new URL(i,window.origin),nextParams:f.params,defaultShouldRevalidate:!0});if(typeof P=="boolean")return P}return!0}):[]}function Pp(i,l,{includeHydrateFallback:o}={}){return Mp(i.map(m=>{let c=l.routes[m.route.id];if(!c)return[];let h=[c.module];return c.clientActionModule&&(h=h.concat(c.clientActionModule)),c.clientLoaderModule&&(h=h.concat(c.clientLoaderModule)),o&&c.hydrateFallbackModule&&(h=h.concat(c.hydrateFallbackModule)),c.imports&&(h=h.concat(c.imports)),h}).flat(1))}function Mp(i){return[...new Set(i)]}function Dp(i){let l={},o=Object.keys(i).sort();for(let m of o)l[m]=i[m];return l}function Lp(i,l){let o=new Set;return new Set(l),i.reduce((m,c)=>{let h=JSON.stringify(Dp(c));return o.has(h)||(o.add(h),m.push({key:h,link:c})),m},[])}function N0(){let i=M.useContext(Rn);return _o(i,"You must render this element inside a <DataRouterContext.Provider> element"),i}function Fp(){let i=M.useContext(ds);return _o(i,"You must render this element inside a <DataRouterStateContext.Provider> element"),i}var Uo=M.createContext(void 0);Uo.displayName="FrameworkContext";function S0(){let i=M.useContext(Uo);return _o(i,"You must render this element inside a <HydratedRouter> element"),i}function Ip(i,l){let o=M.useContext(Uo),[m,c]=M.useState(!1),[h,u]=M.useState(!1),{onFocus:p,onBlur:f,onMouseEnter:j,onMouseLeave:N,onTouchStart:v}=l,P=M.useRef(null);M.useEffect(()=>{if(i==="render"&&u(!0),i==="viewport"){let I=Q=>{Q.forEach($=>{u($.isIntersecting)})},O=new IntersectionObserver(I,{threshold:.5});return P.current&&O.observe(P.current),()=>{O.disconnect()}}},[i]),M.useEffect(()=>{if(m){let I=setTimeout(()=>{u(!0)},100);return()=>{clearTimeout(I)}}},[m]);let D=()=>{c(!0)},W=()=>{c(!1),u(!1)};return o?i!=="intent"?[h,P,{}]:[h,P,{onFocus:Ji(p,D),onBlur:Ji(f,W),onMouseEnter:Ji(j,D),onMouseLeave:Ji(N,W),onTouchStart:Ji(v,D)}]:[!1,P,{}]}function Ji(i,l){return o=>{i&&i(o),o.defaultPrevented||l(o)}}function Ap({page:i,...l}){let{router:o}=N0(),m=M.useMemo(()=>tn(o.routes,i,o.basename),[o.routes,i,o.basename]);return m?M.createElement(Op,{page:i,matches:m,...l}):null}function Bp(i){let{manifest:l,routeModules:o}=S0(),[m,c]=M.useState([]);return M.useEffect(()=>{let h=!1;return Rp(i,l,o).then(u=>{h||c(u)}),()=>{h=!0}},[i,l,o]),m}function Op({page:i,matches:l,...o}){let m=an(),{future:c,manifest:h,routeModules:u}=S0(),{basename:p}=N0(),{loaderData:f,matches:j}=Fp(),N=M.useMemo(()=>qx(i,l,j,h,m,"data"),[i,l,j,h,m]),v=M.useMemo(()=>qx(i,l,j,h,m,"assets"),[i,l,j,h,m]),P=M.useMemo(()=>{if(i===m.pathname+m.search+m.hash)return[];let I=new Set,O=!1;if(l.forEach($=>{var he;let K=h.routes[$.route.id];!K||!K.hasLoader||(!N.some(ve=>ve.route.id===$.route.id)&&$.route.id in f&&((he=u[$.route.id])!=null&&he.shouldRevalidate)||K.hasClientLoader?O=!0:I.add($.route.id))}),I.size===0)return[];let Q=Cp(i,p,c.unstable_trailingSlashAwareDataRequests,"data");return O&&I.size>0&&Q.searchParams.set("_routes",l.filter($=>I.has($.route.id)).map($=>$.route.id).join(",")),[Q.pathname+Q.search]},[p,c.unstable_trailingSlashAwareDataRequests,f,m,h,N,l,i,u]),D=M.useMemo(()=>Pp(v,h),[v,h]),W=Bp(v);return M.createElement(M.Fragment,null,P.map(I=>M.createElement("link",{key:I,rel:"prefetch",as:"fetch",href:I,...o})),D.map(I=>M.createElement("link",{key:I,rel:"modulepreload",href:I,...o})),W.map(({key:I,link:O})=>M.createElement("link",{key:I,nonce:o.nonce,...O,crossOrigin:O.crossOrigin??o.crossOrigin})))}function _p(...i){return l=>{i.forEach(o=>{typeof o=="function"?o(l):o!=null&&(o.current=l)})}}var Up=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";try{Up&&(window.__reactRouterVersion="7.13.0")}catch{}function Hp(i,l){return uu({basename:l==null?void 0:l.basename,getContext:l==null?void 0:l.getContext,future:l==null?void 0:l.future,history:Rh({window:l==null?void 0:l.window}),hydrationData:Wp(),routes:i,mapRouteProperties:xp,hydrationRouteProperties:mp,dataStrategy:l==null?void 0:l.dataStrategy,patchRoutesOnNavigation:l==null?void 0:l.patchRoutesOnNavigation,window:l==null?void 0:l.window,unstable_instrumentations:l==null?void 0:l.unstable_instrumentations}).initialize()}function Wp(){let i=window==null?void 0:window.__staticRouterHydrationData;return i&&i.errors&&(i={...i,errors:Vp(i.errors)}),i}function Vp(i){if(!i)return null;let l=Object.entries(i),o={};for(let[m,c]of l)if(c&&c.__type==="RouteErrorResponse")o[m]=new ls(c.status,c.statusText,c.data,c.internal===!0);else if(c&&c.__type==="Error"){if(c.__subType){let h=window[c.__subType];if(typeof h=="function")try{let u=new h(c.message);u.stack="",o[m]=u}catch{}}if(o[m]==null){let h=new Error(c.message);h.stack="",o[m]=h}}else o[m]=c;return o}var C0=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,$e=M.forwardRef(function({onClick:l,discover:o="render",prefetch:m="none",relative:c,reloadDocument:h,replace:u,state:p,target:f,to:j,preventScrollReset:N,viewTransition:v,unstable_defaultShouldRevalidate:P,...D},W){let{basename:I,unstable_useTransitions:O}=M.useContext(Xt),Q=typeof j=="string"&&C0.test(j),$=a0(j,I);j=$.to;let K=$u(j,{relative:c}),[he,ve,Ne]=Ip(m,D),F=Yp(j,{replace:u,state:p,target:f,preventScrollReset:N,relative:c,viewTransition:v,unstable_defaultShouldRevalidate:P,unstable_useTransitions:O});function de(Ce){l&&l(Ce),Ce.defaultPrevented||F(Ce)}let ge=M.createElement("a",{...D,...Ne,href:$.absoluteURL||K,onClick:$.isExternal||h?l:de,ref:_p(W,ve),target:f,"data-discover":!Q&&o==="render"?"true":void 0});return he&&!Q?M.createElement(M.Fragment,null,ge,M.createElement(Ap,{page:K})):ge});$e.displayName="Link";var $p=M.forwardRef(function({"aria-current":l="page",caseSensitive:o=!1,className:m="",end:c=!1,style:h,to:u,viewTransition:p,children:f,...j},N){let v=xs(u,{relative:j.relative}),P=an(),D=M.useContext(ds),{navigator:W,basename:I}=M.useContext(Xt),O=D!=null&&Zp(v)&&p===!0,Q=W.encodeLocation?W.encodeLocation(v).pathname:v.pathname,$=P.pathname,K=D&&D.navigation&&D.navigation.location?D.navigation.location.pathname:null;o||($=$.toLowerCase(),K=K?K.toLowerCase():null,Q=Q.toLowerCase()),K&&I&&(K=Yt(K,I)||K);const he=Q!=="/"&&Q.endsWith("/")?Q.length-1:Q.length;let ve=$===Q||!c&&$.startsWith(Q)&&$.charAt(he)==="/",Ne=K!=null&&(K===Q||!c&&K.startsWith(Q)&&K.charAt(Q.length)==="/"),F={isActive:ve,isPending:Ne,isTransitioning:O},de=ve?l:void 0,ge;typeof m=="function"?ge=m(F):ge=[m,ve?"active":null,Ne?"pending":null,O?"transitioning":null].filter(Boolean).join(" ");let Ce=typeof h=="function"?h(F):h;return M.createElement($e,{...j,"aria-current":de,className:ge,ref:N,style:Ce,to:u,viewTransition:p},typeof f=="function"?f(F):f)});$p.displayName="NavLink";var Gp=M.forwardRef(({discover:i="render",fetcherKey:l,navigate:o,reloadDocument:m,replace:c,state:h,method:u=Na,action:p,onSubmit:f,relative:j,preventScrollReset:N,viewTransition:v,unstable_defaultShouldRevalidate:P,...D},W)=>{let{unstable_useTransitions:I}=M.useContext(Xt),O=Kp(),Q=Jp(p,{relative:j}),$=u.toLowerCase()==="get"?"get":"post",K=typeof p=="string"&&C0.test(p),he=ve=>{if(f&&f(ve),ve.defaultPrevented)return;ve.preventDefault();let Ne=ve.nativeEvent.submitter,F=(Ne==null?void 0:Ne.getAttribute("formmethod"))||u,de=()=>O(Ne||ve.currentTarget,{fetcherKey:l,method:F,navigate:o,replace:c,state:h,relative:j,preventScrollReset:N,viewTransition:v,unstable_defaultShouldRevalidate:P});I&&o!==!1?M.startTransition(()=>de()):de()};return M.createElement("form",{ref:W,method:$,action:Q,onSubmit:m?f:he,...D,"data-discover":!K&&i==="render"?"true":void 0})});Gp.displayName="Form";function qp(i){return`${i} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function T0(i){let l=M.useContext(Rn);return Ee(l,qp(i)),l}function Yp(i,{target:l,replace:o,state:m,preventScrollReset:c,relative:h,viewTransition:u,unstable_defaultShouldRevalidate:p,unstable_useTransitions:f}={}){let j=Gu(),N=an(),v=xs(i,{relative:h});return M.useCallback(P=>{if(wp(P,l)){P.preventDefault();let D=o!==void 0?o:mr(N)===mr(v),W=()=>j(i,{replace:D,state:m,preventScrollReset:c,relative:h,viewTransition:u,unstable_defaultShouldRevalidate:p});f?M.startTransition(()=>W()):W()}},[N,j,v,o,m,l,i,c,h,u,p,f])}var Xp=0,Qp=()=>`__${String(++Xp)}__`;function Kp(){let{router:i}=T0("useSubmit"),{basename:l}=M.useContext(Xt),o=sp(),m=i.fetch,c=i.navigate;return M.useCallback(async(h,u={})=>{let{action:p,method:f,encType:j,formData:N,body:v}=Sp(h,l);if(u.navigate===!1){let P=u.fetcherKey||Qp();await m(P,o,u.action||p,{unstable_defaultShouldRevalidate:u.unstable_defaultShouldRevalidate,preventScrollReset:u.preventScrollReset,formData:N,body:v,formMethod:u.method||f,formEncType:u.encType||j,flushSync:u.flushSync})}else await c(u.action||p,{unstable_defaultShouldRevalidate:u.unstable_defaultShouldRevalidate,preventScrollReset:u.preventScrollReset,formData:N,body:v,formMethod:u.method||f,formEncType:u.encType||j,replace:u.replace,state:u.state,fromRouteId:o,flushSync:u.flushSync,viewTransition:u.viewTransition})},[m,c,l,o])}function Jp(i,{relative:l}={}){let{basename:o}=M.useContext(Xt),m=M.useContext(hr);Ee(m,"useFormAction must be used inside a RouteContext");let[c]=m.matches.slice(-1),h={...xs(i||".",{relative:l})},u=an();if(i==null){h.search=u.search;let p=new URLSearchParams(h.search),f=p.getAll("index");if(f.some(N=>N==="")){p.delete("index"),f.filter(v=>v).forEach(v=>p.append("index",v));let N=p.toString();h.search=N?`?${N}`:""}}return(!i||i===".")&&c.route.index&&(h.search=h.search?h.search.replace(/^\?/,"?index&"):"?index"),o!=="/"&&(h.pathname=h.pathname==="/"?o:xr([o,h.pathname])),mr(h)}function Zp(i,{relative:l}={}){let o=M.useContext(Io);Ee(o!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:m}=T0("useViewTransitionState"),c=xs(i,{relative:l});if(!o.isTransitioning)return!1;let h=Yt(o.currentLocation.pathname,m)||o.currentLocation.pathname,u=Yt(o.nextLocation.pathname,m)||o.nextLocation.pathname;return Ca(c.pathname,u)!=null||Ca(c.pathname,h)!=null}/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ef=i=>i.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),tf=i=>i.replace(/^([A-Z])|[\s-_]+(\w)/g,(l,o,m)=>m?m.toUpperCase():o.toLowerCase()),Yx=i=>{const l=tf(i);return l.charAt(0).toUpperCase()+l.slice(1)},E0=(...i)=>i.filter((l,o,m)=>!!l&&l.trim()!==""&&m.indexOf(l)===o).join(" ").trim();/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var rf={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nf=M.forwardRef(({color:i="currentColor",size:l=24,strokeWidth:o=2,absoluteStrokeWidth:m,className:c="",children:h,iconNode:u,...p},f)=>M.createElement("svg",{ref:f,...rf,width:l,height:l,stroke:i,strokeWidth:m?Number(o)*24/Number(l):o,className:E0("lucide",c),...p},[...u.map(([j,N])=>M.createElement(j,N)),...Array.isArray(h)?h:[h]]));/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Se=(i,l)=>{const o=M.forwardRef(({className:m,...c},h)=>M.createElement(nf,{ref:h,iconNode:l,className:E0(`lucide-${ef(Yx(i))}`,`lucide-${i}`,m),...c}));return o.displayName=Yx(i),o};/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sf=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],Co=Se("arrow-right",sf);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const af=[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]],lf=Se("book-open",af);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const of=[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}]],Xx=Se("calendar",of);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const df=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],En=Se("check",df);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cf=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],xf=Se("chevron-right",cf);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mf=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]],Qx=Se("circle-alert",mf);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hf=[["path",{d:"M21.801 10A10 10 0 1 1 17 3.335",key:"yps3ct"}],["path",{d:"m9 11 3 3L22 4",key:"1pflzl"}]],uf=Se("circle-check-big",hf);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pf=[["path",{d:"m18 16 4-4-4-4",key:"1inbqp"}],["path",{d:"m6 8-4 4 4 4",key:"15zrgr"}],["path",{d:"m14.5 4-5 16",key:"e7oirm"}]],R0=Se("code-xml",pf);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ff=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],gf=Se("copy",ff);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bf=[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]],Ta=Se("download",bf);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jf=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]],vf=Se("external-link",jf);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yf=[["path",{d:"M10 12.5 8 15l2 2.5",key:"1tg20x"}],["path",{d:"m14 12.5 2 2.5-2 2.5",key:"yinavb"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z",key:"1mlx9k"}]],kf=Se("file-code",yf);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wf=[["path",{d:"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",key:"c3ymky"}]],Zr=Se("heart",wf);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zf=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"1d0kgt"}]],Kx=Se("house",zf);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nf=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]],To=Se("info",Nf);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sf=[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",key:"1gvzjb"}],["path",{d:"M9 18h6",key:"x1upvd"}],["path",{d:"M10 22h4",key:"ceow96"}]],Cf=Se("lightbulb",Sf);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tf=[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2",key:"18n3k1"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",key:"1ocrg3"}]],ko=Se("mail",Tf);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ef=[["polyline",{points:"15 3 21 3 21 9",key:"mznyad"}],["polyline",{points:"9 21 3 21 3 15",key:"1avn1i"}],["line",{x1:"21",x2:"14",y1:"3",y2:"10",key:"ota7mn"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14",key:"1atl0r"}]],Rf=Se("maximize-2",Ef);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pf=[["line",{x1:"4",x2:"20",y1:"12",y2:"12",key:"1e0a9i"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6",key:"1owob3"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18",key:"yk5zj1"}]],P0=Se("menu",Pf);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mf=[["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2",key:"48i651"}],["line",{x1:"8",x2:"16",y1:"21",y2:"21",key:"1svkeh"}],["line",{x1:"12",x2:"12",y1:"17",y2:"21",key:"vw1qmm"}]],Df=Se("monitor",Mf);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lf=[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]],Ff=Se("moon",Lf);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const If=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M3 9h18",key:"1pudct"}],["path",{d:"M9 21V9",key:"1oto5p"}]],Af=Se("panels-top-left",If);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bf=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],Of=Se("plus",Bf);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _f=[["path",{d:"M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z",key:"m3kijz"}],["path",{d:"m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z",key:"1fmvmk"}],["path",{d:"M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0",key:"1f8sc4"}],["path",{d:"M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5",key:"qeys4"}]],Uf=Se("rocket",_f);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hf=[["path",{d:"M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z",key:"icamh8"}],["path",{d:"m14.5 12.5 2-2",key:"inckbg"}],["path",{d:"m11.5 9.5 2-2",key:"fmmyf7"}],["path",{d:"m8.5 6.5 2-2",key:"vc6u1g"}],["path",{d:"m17.5 15.5 2-2",key:"wo5hmg"}]],Wf=Se("ruler",Hf);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vf=[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]],$f=Se("search",Vf);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gf=[["path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",key:"1qme2f"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],Zi=Se("settings",Gf);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qf=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}]],Yf=Se("shield",qf);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xf=[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2",key:"1yt0o3"}],["path",{d:"M12 18h.01",key:"mhygvu"}]],Jx=Se("smartphone",Xf);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qf=[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]],Kf=Se("sparkles",Qf);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jf=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]],en=Se("star",Jf);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zf=[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]],eg=Se("sun",Zf);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tg=[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2",ry:"2",key:"76otgf"}],["line",{x1:"12",x2:"12.01",y1:"18",y2:"18",key:"1dp563"}]],rg=Se("tablet",tg);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ng=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"6",key:"1vlfrh"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]],ig=Se("target",ng);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sg=[["polyline",{points:"22 7 13.5 15.5 8.5 10.5 2 17",key:"126l90"}],["polyline",{points:"16 7 22 7 22 13",key:"kwv8wd"}]],ag=Se("trending-up",sg);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lg=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],og=Se("triangle-alert",lg);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dg=[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]],cg=Se("user",dg);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xg=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],as=Se("x",xg);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mg=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]],M0=Se("zap",mg),D0=M.createContext(void 0);function hg({children:i}){const[l,o]=M.useState("light");M.useEffect(()=>{const c=localStorage.getItem("theme");if(c)o(c),document.documentElement.classList.toggle("dark",c==="dark");else{const u=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";o(u),document.documentElement.classList.toggle("dark",u==="dark")}},[]);const m=()=>{const c=l==="light"?"dark":"light";o(c),localStorage.setItem("theme",c),document.documentElement.classList.toggle("dark",c==="dark")};return e.jsx(D0.Provider,{value:{theme:l,toggleTheme:m},children:i})}function ug(){const i=M.useContext(D0);if(i===void 0)throw new Error("useTheme must be used within a ThemeProvider");return i}const pg=[{path:"/",label:"Home",icon:"🏠"},{path:"/introduction",label:"Introduction to CSS",icon:"📚"},{path:"/types",label:"Types of CSS",icon:"📝"},{path:"/selectors",label:"CSS Selectors",icon:"🎯"},{path:"/colors",label:"CSS Colors",icon:"🎨"},{path:"/units",label:"CSS Units",icon:"📏"},{path:"/background",label:"CSS Background",icon:"🖼️"},{path:"/borders",label:"CSS Borders",icon:"⬜"},{path:"/margin",label:"CSS Margin",icon:"📐"},{path:"/padding",label:"CSS Padding",icon:"📦"},{path:"/box-model",label:"CSS Box Model",icon:"📊"},{path:"/width-height",label:"Width & Height",icon:"📐"},{path:"/text",label:"CSS Text",icon:"✍️"},{path:"/fonts",label:"CSS Fonts",icon:"🔤"},{path:"/icons",label:"CSS Icons",icon:"⭐"},{path:"/links",label:"CSS Links",icon:"🔗"},{path:"/lists",label:"CSS Lists",icon:"📋"},{path:"/tables",label:"CSS Tables",icon:"📊"},{path:"/display",label:"CSS Display",icon:"👁️"},{path:"/position",label:"CSS Position",icon:"📍"},{path:"/float",label:"Float & Clear",icon:"🎈"},{path:"/flexbox",label:"CSS Flexbox",icon:"📱"},{path:"/grid",label:"CSS Grid",icon:"▦"},{path:"/responsive",label:"Responsive Design",icon:"💻"},{path:"/transforms",label:"CSS Transforms",icon:"🔄"},{path:"/transitions",label:"CSS Transitions",icon:"⚡"},{path:"/animations",label:"CSS Animations",icon:"🎬"},{path:"/variables",label:"CSS Variables",icon:"🔧"},{path:"/functions",label:"CSS Functions",icon:"⚙️"},{path:"/filters",label:"CSS Filters",icon:"🎭"},{path:"/best-practices",label:"Best Practices",icon:"✅"}];function fg(){const i=an(),[l,o]=M.useState(!1),{theme:m,toggleTheme:c}=ug();return e.jsxs("div",{className:"min-h-screen bg-gradient-to-br from-zinc-50 via-blue-50/30 to-purple-50/30 dark:from-zinc-900 dark:via-zinc-900 dark:to-zinc-900 transition-colors",children:[e.jsx("header",{className:"bg-white dark:bg-zinc-800 border-b border-zinc-200 dark:border-zinc-700 fixed top-0 left-0 right-0 z-50 transition-colors",children:e.jsxs("div",{className:"px-4 py-4 flex items-center justify-between",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("button",{onClick:()=>o(!l),className:"lg:hidden p-2 hover:bg-zinc-100 dark:hover:bg-zinc-700 rounded-lg transition-colors",children:l?e.jsx(as,{className:"w-5 h-5 dark:text-zinc-100"}):e.jsx(P0,{className:"w-5 h-5 dark:text-zinc-100"})}),e.jsxs($e,{to:"/",className:"flex items-center gap-2",children:[e.jsx(R0,{className:"w-6 h-6 text-blue-600 dark:text-blue-400"}),e.jsx("span",{className:"font-bold text-xl text-zinc-900 dark:text-zinc-100",children:"CSS Learning Hub"})]})]}),e.jsxs("div",{className:"flex items-center gap-4",children:[e.jsx("div",{className:"hidden md:block text-sm text-zinc-600 dark:text-zinc-400",children:"Master CSS from Basics to Advanced"}),e.jsx("button",{onClick:c,className:"p-2 hover:bg-zinc-100 dark:hover:bg-zinc-700 rounded-lg transition-colors","aria-label":"Toggle theme",children:m==="light"?e.jsx(Ff,{className:"w-5 h-5 text-zinc-700 dark:text-zinc-300"}):e.jsx(eg,{className:"w-5 h-5 text-zinc-300"})})]})]})}),e.jsx("aside",{className:`fixed left-0 top-16 bottom-0 w-72 bg-white dark:bg-zinc-800 border-r border-zinc-200 dark:border-zinc-700 overflow-y-auto transition-all duration-300 z-40 ${l?"translate-x-0":"-translate-x-full lg:translate-x-0"}`,children:e.jsx("nav",{className:"p-4",children:e.jsx("ul",{className:"space-y-1",children:pg.map(h=>e.jsx("li",{children:e.jsxs($e,{to:h.path,onClick:()=>o(!1),className:`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${i.pathname===h.path?"bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 font-medium":"text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-700"}`,children:[e.jsx("span",{className:"text-lg",children:h.icon}),e.jsx("span",{className:"text-sm",children:h.label})]})},h.path))})})}),l&&e.jsx("div",{className:"fixed inset-0 bg-black/50 z-30 lg:hidden",onClick:()=>o(!1)}),e.jsx("main",{className:"lg:ml-72 pt-16",children:e.jsx("div",{className:"max-w-5xl mx-auto px-4 py-8",children:e.jsx(gp,{})})})]})}function gg(){return e.jsxs("div",{className:"space-y-12",children:[e.jsxs("div",{className:"text-center space-y-6 py-12",children:[e.jsx("h1",{className:"text-5xl font-bold text-zinc-900 dark:text-zinc-100",children:"Master CSS with Interactive Examples"}),e.jsx("p",{className:"text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto",children:"Learn Cascading Style Sheets from the ground up with comprehensive tutorials, real-world examples, and hands-on practice."}),e.jsxs("div",{className:"flex gap-4 justify-center",children:[e.jsx($e,{to:"/introduction",className:"px-6 py-3 bg-blue-600 dark:bg-blue-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors font-medium",children:"Start Learning"}),e.jsx($e,{to:"/best-practices",className:"px-6 py-3 bg-zinc-200 dark:bg-zinc-700 text-zinc-900 dark:text-zinc-100 rounded-lg hover:bg-zinc-300 dark:hover:bg-zinc-600 transition-colors font-medium",children:"Best Practices"})]})]}),e.jsxs("div",{className:"grid md:grid-cols-2 lg:grid-cols-4 gap-6",children:[e.jsxs("div",{className:"p-6 bg-white dark:bg-zinc-800 rounded-xl border border-zinc-200 dark:border-zinc-700 transition-colors",children:[e.jsx("div",{className:"w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mb-4",children:e.jsx(lf,{className:"w-6 h-6 text-blue-600 dark:text-blue-400"})}),e.jsx("h3",{className:"font-semibold text-lg mb-2 dark:text-zinc-100",children:"Comprehensive Coverage"}),e.jsx("p",{className:"text-zinc-600 dark:text-zinc-400 text-sm",children:"29 detailed topics covering everything from CSS basics to advanced concepts."})]}),e.jsxs("div",{className:"p-6 bg-white dark:bg-zinc-800 rounded-xl border border-zinc-200 dark:border-zinc-700 transition-colors",children:[e.jsx("div",{className:"w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center mb-4",children:e.jsx(ig,{className:"w-6 h-6 text-green-600 dark:text-green-400"})}),e.jsx("h3",{className:"font-semibold text-lg mb-2 dark:text-zinc-100",children:"Real-World Examples"}),e.jsx("p",{className:"text-zinc-600 dark:text-zinc-400 text-sm",children:"Practical examples that demonstrate how CSS is used in actual web development."})]}),e.jsxs("div",{className:"p-6 bg-white dark:bg-zinc-800 rounded-xl border border-zinc-200 dark:border-zinc-700 transition-colors",children:[e.jsx("div",{className:"w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center mb-4",children:e.jsx(M0,{className:"w-6 h-6 text-purple-600 dark:text-purple-400"})}),e.jsx("h3",{className:"font-semibold text-lg mb-2 dark:text-zinc-100",children:"Interactive Code"}),e.jsx("p",{className:"text-zinc-600 dark:text-zinc-400 text-sm",children:"Copy any code snippet with one click and test it in your own projects."})]}),e.jsxs("div",{className:"p-6 bg-white dark:bg-zinc-800 rounded-xl border border-zinc-200 dark:border-zinc-700 transition-colors",children:[e.jsx("div",{className:"w-12 h-12 bg-orange-100 dark:bg-orange-900/30 rounded-lg flex items-center justify-center mb-4",children:e.jsx(Uf,{className:"w-6 h-6 text-orange-600 dark:text-orange-400"})}),e.jsx("h3",{className:"font-semibold text-lg mb-2 dark:text-zinc-100",children:"Modern Techniques"}),e.jsx("p",{className:"text-zinc-600 dark:text-zinc-400 text-sm",children:"Learn Flexbox, Grid, animations, and other modern CSS features."})]})]}),e.jsxs("div",{className:"space-y-8",children:[e.jsx("h2",{className:"text-3xl font-bold text-zinc-900 dark:text-zinc-100",children:"Learning Path"}),e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-white dark:bg-zinc-800 rounded-xl border border-zinc-200 dark:border-zinc-700 p-6 transition-colors",children:[e.jsx("h3",{className:"font-semibold text-lg mb-4 text-blue-600 dark:text-blue-400",children:"Fundamentals"}),e.jsxs("div",{className:"grid sm:grid-cols-2 lg:grid-cols-3 gap-3",children:[e.jsx($e,{to:"/introduction",className:"text-zinc-700 dark:text-zinc-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors",children:"→ Introduction to CSS"}),e.jsx($e,{to:"/types",className:"text-zinc-700 dark:text-zinc-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors",children:"→ Types of CSS"}),e.jsx($e,{to:"/selectors",className:"text-zinc-700 dark:text-zinc-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors",children:"→ CSS Selectors"}),e.jsx($e,{to:"/colors",className:"text-zinc-700 dark:text-zinc-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors",children:"→ CSS Colors"}),e.jsx($e,{to:"/units",className:"text-zinc-700 dark:text-zinc-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors",children:"→ CSS Units"}),e.jsx($e,{to:"/box-model",className:"text-zinc-700 dark:text-zinc-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors",children:"→ CSS Box Model"})]})]}),e.jsxs("div",{className:"bg-white dark:bg-zinc-800 rounded-xl border border-zinc-200 dark:border-zinc-700 p-6 transition-colors",children:[e.jsx("h3",{className:"font-semibold text-lg mb-4 text-green-600 dark:text-green-400",children:"Styling & Layout"}),e.jsxs("div",{className:"grid sm:grid-cols-2 lg:grid-cols-3 gap-3",children:[e.jsx($e,{to:"/background",className:"text-zinc-700 dark:text-zinc-300 hover:text-green-600 dark:hover:text-green-400 transition-colors",children:"→ Backgrounds"}),e.jsx($e,{to:"/borders",className:"text-zinc-700 dark:text-zinc-300 hover:text-green-600 dark:hover:text-green-400 transition-colors",children:"→ Borders"}),e.jsx($e,{to:"/text",className:"text-zinc-700 dark:text-zinc-300 hover:text-green-600 dark:hover:text-green-400 transition-colors",children:"→ Text Styling"}),e.jsx($e,{to:"/fonts",className:"text-zinc-700 dark:text-zinc-300 hover:text-green-600 dark:hover:text-green-400 transition-colors",children:"→ Fonts"}),e.jsx($e,{to:"/display",className:"text-zinc-700 dark:text-zinc-300 hover:text-green-600 dark:hover:text-green-400 transition-colors",children:"→ Display Properties"}),e.jsx($e,{to:"/position",className:"text-zinc-700 dark:text-zinc-300 hover:text-green-600 dark:hover:text-green-400 transition-colors",children:"→ Positioning"})]})]}),e.jsxs("div",{className:"bg-white dark:bg-zinc-800 rounded-xl border border-zinc-200 dark:border-zinc-700 p-6 transition-colors",children:[e.jsx("h3",{className:"font-semibold text-lg mb-4 text-purple-600 dark:text-purple-400",children:"Advanced Layout"}),e.jsxs("div",{className:"grid sm:grid-cols-2 lg:grid-cols-3 gap-3",children:[e.jsx($e,{to:"/flexbox",className:"text-zinc-700 dark:text-zinc-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors",children:"→ Flexbox"}),e.jsx($e,{to:"/grid",className:"text-zinc-700 dark:text-zinc-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors",children:"→ CSS Grid"}),e.jsx($e,{to:"/responsive",className:"text-zinc-700 dark:text-zinc-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors",children:"→ Responsive Design"})]})]}),e.jsxs("div",{className:"bg-white dark:bg-zinc-800 rounded-xl border border-zinc-200 dark:border-zinc-700 p-6 transition-colors",children:[e.jsx("h3",{className:"font-semibold text-lg mb-4 text-orange-600 dark:text-orange-400",children:"Dynamic Effects"}),e.jsxs("div",{className:"grid sm:grid-cols-2 lg:grid-cols-3 gap-3",children:[e.jsx($e,{to:"/transforms",className:"text-zinc-700 dark:text-zinc-300 hover:text-orange-600 dark:hover:text-orange-400 transition-colors",children:"→ Transforms"}),e.jsx($e,{to:"/transitions",className:"text-zinc-700 dark:text-zinc-300 hover:text-orange-600 dark:hover:text-orange-400 transition-colors",children:"→ Transitions"}),e.jsx($e,{to:"/animations",className:"text-zinc-700 dark:text-zinc-300 hover:text-orange-600 dark:hover:text-orange-400 transition-colors",children:"→ Animations"}),e.jsx($e,{to:"/filters",className:"text-zinc-700 dark:text-zinc-300 hover:text-orange-600 dark:hover:text-orange-400 transition-colors",children:"→ Filters"})]})]})]})]}),e.jsxs("div",{className:"relative overflow-hidden bg-gradient-to-r from-blue-600 via-blue-700 to-purple-600 rounded-2xl p-12 text-center text-white shadow-2xl",children:[e.jsxs("div",{className:"absolute inset-0 opacity-20",children:[e.jsx("div",{className:"absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"}),e.jsx("div",{className:"absolute bottom-0 right-0 w-96 h-96 bg-purple-300 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"})]}),e.jsxs("div",{className:"relative z-10",children:[e.jsx("h2",{className:"text-4xl font-bold mb-4",children:"Ready to Start Your CSS Journey?"}),e.jsx("p",{className:"text-xl mb-8 opacity-95 max-w-2xl mx-auto",children:"Dive into our comprehensive tutorials and become a CSS expert."}),e.jsxs($e,{to:"/introduction",className:"inline-flex items-center gap-2 px-8 py-4 bg-white text-blue-600 rounded-xl hover:bg-zinc-100 transition-all font-semibold shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95",children:["Begin with Introduction",e.jsx("span",{className:"text-xl",children:"→"})]})]})]})]})}function bg({code:i,language:l}){const o=p=>p.split(`
`).map((j,N)=>{let v=j.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");if(!v.trim())return e.jsxs("div",{className:"table-row group hover:bg-white/5",children:[e.jsx("span",{className:"table-cell text-right pr-6 py-0.5 select-none text-gray-600 dark:text-gray-600 font-mono text-xs w-12 group-hover:text-gray-500",children:N+1}),e.jsx("span",{className:"table-cell py-0.5 pr-4",children:" "})]},N);const D=[],W=/\/\*[\s\S]*?\*\//g;let I;for(;(I=W.exec(v))!==null;)D.push({start:I.index,end:I.index+I[0].length,html:`<span class="text-gray-500 italic">${I[0]}</span>`});const O=/(['"])((?:\\.|(?!\1).)*?)\1/g;for(;(I=O.exec(v))!==null;)D.some(he=>I.index>=he.start&&I.index<he.end||I.index+I[0].length>he.start&&I.index+I[0].length<=he.end)||D.push({start:I.index,end:I.index+I[0].length,html:`<span class="text-green-400">${I[0]}</span>`});D.sort((K,he)=>K.start-he.start);let Q="",$=0;for(const K of D){const he=v.substring($,K.start);Q+=m(he),Q+=K.html,$=K.end}return Q+=m(v.substring($)),e.jsxs("div",{className:"table-row group hover:bg-white/5",children:[e.jsx("span",{className:"table-cell text-right pr-6 py-0.5 select-none text-gray-600 dark:text-gray-600 font-mono text-xs w-12 group-hover:text-gray-500",children:N+1}),e.jsx("span",{className:"table-cell py-0.5 pr-4",dangerouslySetInnerHTML:{__html:Q}})]},N)}),m=p=>{if(!p)return p;let f=p;return f=f.replace(/\b([a-z-]+)(\s*)(:)(\s*)([^;}\n]+)/g,(j,N,v,P,D,W)=>{const I=W.replace(/\b(\d+\.?\d*)(px|em|rem|%|vh|vw|deg|s|ms|fr)?\b/g,'<span class="text-purple-400">$1</span><span class="text-purple-300">$2</span>').replace(/(#[0-9a-fA-F]{3,8})/g,'<span class="text-pink-400">$1</span>').replace(/\b(none|auto|inherit|initial|unset|flex|grid|block|inline|inline-block|absolute|relative|fixed|sticky|bold|normal|italic|center|left|right|top|bottom|middle|hidden|visible|scroll|pointer|default|wrap|nowrap|column|row|space-between|space-around|space-evenly|baseline|stretch|transparent|solid|dashed|dotted|double|ease|ease-in|ease-out|ease-in-out|linear|infinite|forwards|backwards|both|alternate|reverse|uppercase|lowercase|capitalize|underline|line-through|white|black)\b/gi,'<span class="text-orange-300">$1</span>');return`<span class="text-blue-400">${N}</span>${v}<span class="text-gray-500">${P}</span>${D}${I}`}),f=f.replace(/([.#][a-zA-Z0-9_-]+)/g,'<span class="text-amber-300">$1</span>'),f=f.replace(/(::?[a-z-]+)/g,'<span class="text-sky-400">$1</span>'),f=f.replace(/(@[a-z-]+)/g,'<span class="text-pink-400">$1</span>'),f=f.replace(/([{}();,])/g,'<span class="text-gray-400">$1</span>'),f=f.replace(/(!important)/g,'<span class="text-red-400">$1</span>'),f},c=p=>p.split(`
`).map((j,N)=>{let v=j.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");return v.trim()?(v=v.replace(/(&lt;!--[\s\S]*?--&gt;)/g,'<span class="text-gray-500 italic">$1</span>'),v=v.replace(/(&lt;!DOCTYPE[^&gt;]*&gt;)/gi,'<span class="text-gray-500">$1</span>'),v=v.replace(/(&lt;\/?)([a-z0-9]+)((?:\s+[a-z-]+(?:\s*=\s*(?:&quot;[^&quot;]*&quot;|'[^']*'))?)*?)(\s*\/?&gt;)/gi,(D,W,I,O,Q)=>{let $=`${W}<span class="text-pink-400">${I}</span>`;if(O){const K=O.replace(/([a-z-]+)(\s*=\s*)(&quot;|')([^&quot;']*)\3/gi,'<span class="text-yellow-300">$1</span>$2<span class="text-green-400">$3$4$3</span>');$+=K}return $+=`<span class="text-gray-500">${Q}</span>`,$}),e.jsxs("div",{className:"table-row group hover:bg-white/5",children:[e.jsx("span",{className:"table-cell text-right pr-6 py-0.5 select-none text-gray-600 dark:text-gray-600 font-mono text-xs w-12 group-hover:text-gray-500",children:N+1}),e.jsx("span",{className:"table-cell py-0.5 pr-4",dangerouslySetInnerHTML:{__html:v}})]},N)):e.jsxs("div",{className:"table-row group hover:bg-white/5",children:[e.jsx("span",{className:"table-cell text-right pr-6 py-0.5 select-none text-gray-600 dark:text-gray-600 font-mono text-xs w-12 group-hover:text-gray-500",children:N+1}),e.jsx("span",{className:"table-cell py-0.5 pr-4",children:" "})]},N)}),h=p=>p.split(`
`).map((j,N)=>{let v=j.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");return v.trim()?(v=v.replace(/(\/\/.*$)/g,'<span class="text-gray-500 italic">$1</span>'),v=v.replace(/(\/\*[\s\S]*?\*\/)/g,'<span class="text-gray-500 italic">$1</span>'),v=v.replace(/(&quot;(?:\\.|[^&quot;\\])*&quot;|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`)/g,'<span class="text-green-400">$1</span>'),v=v.replace(/\b(const|let|var|function|return|if|else|for|while|do|switch|case|break|continue|class|extends|import|export|from|default|async|await|try|catch|finally|throw|new|this|super|static|typeof|instanceof|void|delete|in|of|with|yield|true|false|null|undefined)\b/g,'<span class="text-purple-400">$1</span>'),v=v.replace(/\b(\d+\.?\d*)\b/g,'<span class="text-orange-400">$1</span>'),v=v.replace(/\b([a-zA-Z_$][a-zA-Z0-9_$]*)(\s*)(\()/g,'<span class="text-yellow-400">$1</span>$2<span class="text-gray-500">$3</span>'),e.jsxs("div",{className:"table-row group hover:bg-white/5",children:[e.jsx("span",{className:"table-cell text-right pr-6 py-0.5 select-none text-gray-600 dark:text-gray-600 font-mono text-xs w-12 group-hover:text-gray-500",children:N+1}),e.jsx("span",{className:"table-cell py-0.5 pr-4",dangerouslySetInnerHTML:{__html:v}})]},N)):e.jsxs("div",{className:"table-row group hover:bg-white/5",children:[e.jsx("span",{className:"table-cell text-right pr-6 py-0.5 select-none text-gray-600 dark:text-gray-600 font-mono text-xs w-12 group-hover:text-gray-500",children:N+1}),e.jsx("span",{className:"table-cell py-0.5 pr-4",children:" "})]},N)}),u=()=>{switch(l.toLowerCase()){case"css":return o(i);case"html":return c(i);case"javascript":case"js":return h(i);default:return i.split(`
`).map((p,f)=>e.jsxs("div",{className:"table-row group hover:bg-white/5",children:[e.jsx("span",{className:"table-cell text-right pr-6 py-0.5 select-none text-gray-600 dark:text-gray-600 font-mono text-xs w-12 group-hover:text-gray-500",children:f+1}),e.jsx("span",{className:"table-cell py-0.5 pr-4 text-gray-300",children:p||" "})]},f))}};return e.jsx("div",{className:"table w-full font-mono text-[13px] leading-relaxed",children:u()})}function w({code:i,language:l="css",title:o}){const[m,c]=M.useState(!1),h=async()=>{await navigator.clipboard.writeText(i),c(!0),setTimeout(()=>c(!1),2e3)},p={css:{bg:"bg-blue-500/10",text:"text-blue-400",border:"border-blue-500/20",icon:"🎨"},html:{bg:"bg-orange-500/10",text:"text-orange-400",border:"border-orange-500/20",icon:"📄"},javascript:{bg:"bg-yellow-500/10",text:"text-yellow-400",border:"border-yellow-500/20",icon:"⚡"},js:{bg:"bg-yellow-500/10",text:"text-yellow-400",border:"border-yellow-500/20",icon:"⚡"}}[l.toLowerCase()]||{bg:"bg-gray-500/10",text:"text-gray-400",border:"border-gray-500/20",icon:"📝"};return e.jsx("div",{className:"my-8 group animate-in fade-in slide-in-from-bottom-4 duration-500",children:e.jsxs("div",{className:"rounded-2xl overflow-hidden border border-zinc-800/50 dark:border-zinc-700/50 shadow-2xl shadow-black/40 backdrop-blur-sm bg-gradient-to-br from-zinc-900/95 to-black/95 dark:from-zinc-950/95 dark:to-black hover:shadow-3xl hover:shadow-black/50 transition-all duration-300",children:[e.jsxs("div",{className:"relative bg-gradient-to-r from-zinc-900 via-zinc-900 to-zinc-800 dark:from-black dark:via-zinc-950 dark:to-zinc-900 px-5 py-3.5 flex items-center justify-between border-b border-zinc-800/50 dark:border-zinc-800",children:[e.jsxs("div",{className:"flex items-center gap-4",children:[e.jsxs("div",{className:"flex gap-2",children:[e.jsx("div",{className:"w-3 h-3 rounded-full bg-red-500/90 hover:bg-red-500 transition-colors cursor-pointer shadow-lg shadow-red-500/30"}),e.jsx("div",{className:"w-3 h-3 rounded-full bg-yellow-500/90 hover:bg-yellow-500 transition-colors cursor-pointer shadow-lg shadow-yellow-500/30"}),e.jsx("div",{className:"w-3 h-3 rounded-full bg-green-500/90 hover:bg-green-500 transition-colors cursor-pointer shadow-lg shadow-green-500/30"})]}),o&&e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"w-px h-5 bg-zinc-700/50"}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx(R0,{className:"w-4 h-4 text-zinc-500"}),e.jsx("span",{className:"text-zinc-400 text-sm font-medium",children:o})]})]})]}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsxs("div",{className:`flex items-center gap-2 px-3 py-1.5 rounded-lg border ${p.border} ${p.bg}`,children:[e.jsx("span",{className:"text-sm",children:p.icon}),e.jsx("span",{className:`text-xs font-bold tracking-wide ${p.text}`,children:l.toUpperCase()})]}),e.jsx("button",{onClick:h,className:"flex items-center gap-2 px-3.5 py-1.5 bg-zinc-800/80 hover:bg-zinc-700 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-300 hover:text-white rounded-lg transition-all duration-200 text-sm font-medium border border-zinc-700/50 hover:border-zinc-600 shadow-lg hover:shadow-xl active:scale-95","aria-label":"Copy code",children:m?e.jsxs(e.Fragment,{children:[e.jsx(En,{className:"w-4 h-4 text-green-400"}),e.jsx("span",{className:"text-green-400 font-semibold",children:"Copied!"})]}):e.jsxs(e.Fragment,{children:[e.jsx(gf,{className:"w-4 h-4"}),e.jsx("span",{children:"Copy Code"})]})})]})]}),e.jsxs("div",{className:"relative bg-[#0a0e14] dark:bg-[#05080d] overflow-x-auto",children:[e.jsx("div",{className:"absolute inset-0 bg-gradient-to-br from-blue-500/[0.02] via-transparent to-purple-500/[0.02] pointer-events-none"}),e.jsx("div",{className:"relative px-6 py-5",children:e.jsx(bg,{code:i,language:l})})]}),e.jsx("div",{className:"h-px bg-gradient-to-r from-transparent via-zinc-700/50 to-transparent"})]})})}function C({title:i,children:l}){return e.jsxs("div",{className:"my-6 rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-700 shadow-lg transition-colors",children:[i&&e.jsx("div",{className:"bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 px-4 py-3 border-b border-amber-200 dark:border-amber-800/50",children:e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx(Cf,{className:"w-4 h-4 text-amber-600 dark:text-amber-500"}),e.jsx("p",{className:"text-sm font-semibold text-amber-900 dark:text-amber-400",children:i})]})}),e.jsx("div",{className:"p-6 bg-white dark:bg-zinc-900",children:l})]})}function G({type:i="info",title:l,children:o}){const c={info:{border:"border-blue-200 dark:border-blue-800/50",bg:"bg-blue-50 dark:bg-blue-900/20",icon:e.jsx(To,{className:"w-5 h-5 text-blue-600 dark:text-blue-400"}),titleColor:"text-blue-900 dark:text-blue-400",textColor:"text-blue-800 dark:text-blue-300"},warning:{border:"border-orange-200 dark:border-orange-800/50",bg:"bg-orange-50 dark:bg-orange-900/20",icon:e.jsx(og,{className:"w-5 h-5 text-orange-600 dark:text-orange-400"}),titleColor:"text-orange-900 dark:text-orange-400",textColor:"text-orange-800 dark:text-orange-300"},success:{border:"border-green-200 dark:border-green-800/50",bg:"bg-green-50 dark:bg-green-900/20",icon:e.jsx(uf,{className:"w-5 h-5 text-green-600 dark:text-green-400"}),titleColor:"text-green-900 dark:text-green-400",textColor:"text-green-800 dark:text-green-300"},tip:{border:"border-purple-200 dark:border-purple-800/50",bg:"bg-purple-50 dark:bg-purple-900/20",icon:e.jsx(Kf,{className:"w-5 h-5 text-purple-600 dark:text-purple-400"}),titleColor:"text-purple-900 dark:text-purple-400",textColor:"text-purple-800 dark:text-purple-300"}}[i];return e.jsx("div",{className:`my-6 rounded-xl border ${c.border} ${c.bg} p-4 transition-colors`,children:e.jsxs("div",{className:"flex gap-3",children:[e.jsx("div",{className:"flex-shrink-0 mt-0.5",children:c.icon}),e.jsxs("div",{className:"flex-1",children:[l&&e.jsx("h4",{className:`font-semibold mb-2 ${c.titleColor}`,children:l}),e.jsx("div",{className:`text-sm ${c.textColor}`,children:o})]})]})})}function jg(){return e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4",children:"Introduction to CSS"}),e.jsx("p",{className:"text-lg text-zinc-600 dark:text-zinc-400",children:"Learn the fundamentals of Cascading Style Sheets and how they make the web beautiful."})]}),e.jsx(G,{type:"info",title:"What You'll Learn",children:"In this introduction, you'll discover what CSS is, why it's essential for web development, its history, and the basic syntax that powers modern web design."}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"What is CSS?"}),e.jsxs("div",{className:"bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30 border border-blue-200 dark:border-blue-800 rounded-xl p-6 mb-6",children:[e.jsx("h3",{className:"text-xl font-semibold text-blue-900 dark:text-blue-300 mb-3",children:"Definition"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 text-lg leading-relaxed",children:[e.jsx("strong",{className:"text-blue-700 dark:text-blue-400",children:"CSS (Cascading Style Sheets)"})," is a stylesheet language that describes the",e.jsx("span",{className:"font-semibold text-indigo-700 dark:text-indigo-400",children:" presentation"})," and",e.jsx("span",{className:"font-semibold text-indigo-700 dark:text-indigo-400",children:" visual formatting"})," of documents written in HTML or XML. It separates content from design, allowing you to control layout, colors, fonts, spacing, and animations across your entire website."]})]}),e.jsxs("div",{className:"grid md:grid-cols-3 gap-4 mb-6",children:[e.jsxs("div",{className:"bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg p-5",children:[e.jsx("div",{className:"text-3xl mb-3",children:"🎨"}),e.jsx("h3",{className:"font-semibold mb-2 dark:text-zinc-100",children:"Style & Design"}),e.jsx("p",{className:"text-sm text-zinc-600 dark:text-zinc-400",children:"Control colors, fonts, layouts, and visual appearance"})]}),e.jsxs("div",{className:"bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg p-5",children:[e.jsx("div",{className:"text-3xl mb-3",children:"🔄"}),e.jsx("h3",{className:"font-semibold mb-2 dark:text-zinc-100",children:"Separation of Concerns"}),e.jsx("p",{className:"text-sm text-zinc-600 dark:text-zinc-400",children:"Keep content (HTML) separate from presentation (CSS)"})]}),e.jsxs("div",{className:"bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg p-5",children:[e.jsx("div",{className:"text-3xl mb-3",children:"📱"}),e.jsx("h3",{className:"font-semibold mb-2 dark:text-zinc-100",children:"Responsive Control"}),e.jsx("p",{className:"text-sm text-zinc-600 dark:text-zinc-400",children:"Adapt designs to different screens and devices"})]})]}),e.jsx(C,{title:"The Power of CSS: Before and After",children:e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-3",children:[e.jsx("span",{className:"text-red-500 text-xl",children:"✗"}),e.jsx("p",{className:"font-semibold text-zinc-700 dark:text-zinc-300",children:"Without CSS (Plain HTML)"})]}),e.jsxs("div",{className:"border-2 border-zinc-300 dark:border-zinc-600 p-6 bg-white dark:bg-zinc-900 rounded-lg",children:[e.jsx("h1",{className:"dark:text-zinc-100 mb-2",style:{fontSize:"2em",fontWeight:"bold"},children:"Welcome to My Website"}),e.jsx("p",{className:"dark:text-zinc-300 mb-2",children:"This is plain HTML without any styling. Everything looks basic and unstyled."}),e.jsx("button",{className:"dark:text-zinc-100 border border-black dark:border-white px-2 py-1",children:"Click Me"})]}),e.jsx("p",{className:"text-xs text-zinc-500 dark:text-zinc-500 mt-2 italic",children:"Plain, unstyled HTML elements"})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 mb-3",children:[e.jsx("span",{className:"text-green-500 text-xl",children:"✓"}),e.jsx("p",{className:"font-semibold text-zinc-700 dark:text-zinc-300",children:"With CSS Applied"})]}),e.jsxs("div",{className:"border-2 border-blue-300 dark:border-blue-700 p-6 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-blue-950/40 dark:via-indigo-950/40 dark:to-purple-950/40 rounded-lg shadow-xl",children:[e.jsx("h1",{className:"text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent mb-3",children:"Welcome to My Website"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4 leading-relaxed",children:"This is styled with CSS to look modern, professional, and attractive with colors, spacing, and effects."}),e.jsx("button",{className:"px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5",children:"Click Me"})]}),e.jsx("p",{className:"text-xs text-zinc-500 dark:text-zinc-500 mt-2 italic",children:"Beautiful design with gradients, shadows, and animations"})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Why CSS Matters"}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-950/30 dark:to-teal-950/30 border border-emerald-200 dark:border-emerald-800 rounded-lg p-6",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-3",children:[e.jsx("div",{className:"w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center text-white text-xl",children:"⚡"}),e.jsx("h3",{className:"font-semibold text-lg dark:text-zinc-100",children:"Performance"})]}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 text-sm",children:"CSS reduces code repetition and file sizes. One CSS file can style thousands of pages, resulting in faster loading times and better performance."})]}),e.jsxs("div",{className:"bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950/30 dark:to-cyan-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-6",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-3",children:[e.jsx("div",{className:"w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white text-xl",children:"🎨"}),e.jsx("h3",{className:"font-semibold text-lg dark:text-zinc-100",children:"Maintainability"})]}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 text-sm",children:"Change the entire look of your website by modifying just one CSS file. No need to edit hundreds of HTML pages individually."})]}),e.jsxs("div",{className:"bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/30 dark:to-pink-950/30 border border-purple-200 dark:border-purple-800 rounded-lg p-6",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-3",children:[e.jsx("div",{className:"w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center text-white text-xl",children:"📱"}),e.jsx("h3",{className:"font-semibold text-lg dark:text-zinc-100",children:"Responsive Design"})]}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 text-sm",children:"Create layouts that automatically adapt to different screen sizes - from smartphones to large desktop monitors using media queries."})]}),e.jsxs("div",{className:"bg-gradient-to-br from-orange-50 to-amber-50 dark:from-orange-950/30 dark:to-amber-950/30 border border-orange-200 dark:border-orange-800 rounded-lg p-6",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-3",children:[e.jsx("div",{className:"w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-white text-xl",children:"♿"}),e.jsx("h3",{className:"font-semibold text-lg dark:text-zinc-100",children:"Accessibility"})]}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 text-sm",children:"Separating content from presentation improves screen reader support and makes your website accessible to users with disabilities."})]})]})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"History of CSS"}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"flex gap-4",children:[e.jsx("div",{className:"flex-shrink-0 w-24 font-semibold text-blue-600",children:"1996"}),e.jsxs("div",{children:[e.jsx("strong",{children:"CSS1"})," - First CSS specification released. Included basic properties like fonts, colors, and spacing."]})]}),e.jsxs("div",{className:"flex gap-4",children:[e.jsx("div",{className:"flex-shrink-0 w-24 font-semibold text-blue-600",children:"1998"}),e.jsxs("div",{children:[e.jsx("strong",{children:"CSS2"})," - Added positioning, z-index, media types, and more advanced selectors."]})]}),e.jsxs("div",{className:"flex gap-4",children:[e.jsx("div",{className:"flex-shrink-0 w-24 font-semibold text-blue-600",children:"1999-2011"}),e.jsxs("div",{children:[e.jsx("strong",{children:"CSS3"})," - Introduced modules system, animations, transitions, flexbox, grid, and many more features."]})]}),e.jsxs("div",{className:"flex gap-4",children:[e.jsx("div",{className:"flex-shrink-0 w-24 font-semibold text-blue-600",children:"Present"}),e.jsx("div",{children:"CSS continues to evolve with new features being added regularly through the CSS Working Group."})]})]})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"CSS Versions"}),e.jsxs("div",{className:"grid md:grid-cols-3 gap-4",children:[e.jsxs("div",{className:"p-4 bg-blue-50 rounded-lg border border-blue-200",children:[e.jsx("h3",{className:"font-semibold text-lg mb-2",children:"CSS1"}),e.jsxs("ul",{className:"text-sm space-y-1 text-zinc-700",children:[e.jsx("li",{children:"• Font properties"}),e.jsx("li",{children:"• Color properties"}),e.jsx("li",{children:"• Text properties"}),e.jsx("li",{children:"• Box model"}),e.jsx("li",{children:"• Basic selectors"})]})]}),e.jsxs("div",{className:"p-4 bg-green-50 rounded-lg border border-green-200",children:[e.jsx("h3",{className:"font-semibold text-lg mb-2",children:"CSS2/2.1"}),e.jsxs("ul",{className:"text-sm space-y-1 text-zinc-700",children:[e.jsx("li",{children:"• Positioning"}),e.jsx("li",{children:"• Z-index"}),e.jsx("li",{children:"• Media types"}),e.jsx("li",{children:"• Pseudo-elements"}),e.jsx("li",{children:"• Advanced selectors"})]})]}),e.jsxs("div",{className:"p-4 bg-purple-50 rounded-lg border border-purple-200",children:[e.jsx("h3",{className:"font-semibold text-lg mb-2",children:"CSS3"}),e.jsxs("ul",{className:"text-sm space-y-1 text-zinc-700",children:[e.jsx("li",{children:"• Animations"}),e.jsx("li",{children:"• Flexbox"}),e.jsx("li",{children:"• Grid"}),e.jsx("li",{children:"• Transforms"}),e.jsx("li",{children:"• Variables"})]})]})]})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Advantages of CSS"}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"flex gap-3",children:[e.jsx("div",{className:"text-2xl",children:"⚡"}),e.jsxs("div",{children:[e.jsx("h3",{className:"font-semibold mb-1",children:"Faster Page Loading"}),e.jsx("p",{className:"text-sm text-zinc-600",children:"CSS reduces code repetition, resulting in smaller file sizes and faster loading times."})]})]}),e.jsxs("div",{className:"flex gap-3",children:[e.jsx("div",{className:"text-2xl",children:"🎨"}),e.jsxs("div",{children:[e.jsx("h3",{className:"font-semibold mb-1",children:"Easy Maintenance"}),e.jsx("p",{className:"text-sm text-zinc-600",children:"Change styles across entire website by modifying one CSS file."})]})]}),e.jsxs("div",{className:"flex gap-3",children:[e.jsx("div",{className:"text-2xl",children:"📱"}),e.jsxs("div",{children:[e.jsx("h3",{className:"font-semibold mb-1",children:"Responsive Design"}),e.jsx("p",{className:"text-sm text-zinc-600",children:"Create layouts that adapt to different screen sizes and devices."})]})]}),e.jsxs("div",{className:"flex gap-3",children:[e.jsx("div",{className:"text-2xl",children:"♿"}),e.jsxs("div",{children:[e.jsx("h3",{className:"font-semibold mb-1",children:"Better Accessibility"}),e.jsx("p",{className:"text-sm text-zinc-600",children:"Separate content from presentation for better screen reader support."})]})]})]})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"CSS Syntax"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"A CSS rule consists of a selector and a declaration block. The selector points to the HTML element you want to style. The declaration block contains one or more declarations separated by semicolons."}),e.jsx(w,{code:`selector {
  property: value;
  property: value;
}`}),e.jsx(C,{title:"CSS Syntax Example",children:e.jsxs("div",{className:"space-y-4",children:[e.jsx(w,{code:`h1 {
  color: blue;
  font-size: 24px;
  text-align: center;
}

p {
  color: #333;
  line-height: 1.6;
}`}),e.jsxs("div",{className:"border-t pt-4",children:[e.jsx("h1",{className:"text-blue-600 text-2xl text-center",children:"This is a styled heading"}),e.jsx("p",{className:"text-zinc-700 leading-relaxed mt-2",children:"This is a styled paragraph with custom color and line height."})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"CSS Comments"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Comments are used to explain your code and are ignored by browsers. CSS comments start with /* and end with */."}),e.jsx(w,{code:`/* This is a single-line comment */

/*
This is a
multi-line comment
*/

h1 {
  color: blue; /* This sets the heading color to blue */
}

/* Navigation styles */
.navbar {
  background-color: #333;
  padding: 10px;
}`})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"CSS Rules and Structure"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"CSS rules follow a specific structure that makes them easy to read and maintain."}),e.jsx("div",{className:"bg-zinc-50 border border-zinc-200 rounded-lg p-6 mb-4",children:e.jsx("pre",{className:"text-sm",children:`┌─────────────────────────────────────┐
│  selector {                         │  ← Selector
│    property: value;                 │  ← Declaration
│    property: value;                 │  ← Declaration
│  }                                  │
└─────────────────────────────────────┘`})}),e.jsx(w,{title:"Well-Structured CSS",code:`/* Header Styles */
.header {
  background-color: #2c3e50;
  color: white;
  padding: 20px;
  text-align: center;
}

/* Button Styles */
.button {
  background-color: #3498db;
  color: white;
  padding: 10px 20px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  transition: background-color 0.3s;
}

.button:hover {
  background-color: #2980b9;
}

/* Card Styles */
.card {
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  padding: 20px;
  margin: 10px;
}`}),e.jsx(C,{title:"Structured CSS in Action",children:e.jsxs("div",{className:"space-y-4",children:[e.jsx("div",{className:"bg-slate-700 text-white p-5 text-center rounded-lg",children:e.jsx("h2",{className:"text-xl font-semibold",children:"Header Section"})}),e.jsx("button",{className:"bg-blue-500 text-white px-5 py-2 rounded-lg hover:bg-blue-600 transition-colors cursor-pointer",children:"Styled Button"}),e.jsxs("div",{className:"bg-white rounded-lg shadow p-5 border border-zinc-200",children:[e.jsx("h3",{className:"font-semibold mb-2",children:"Card Component"}),e.jsx("p",{className:"text-sm text-zinc-600",children:"This is a card with proper structure and styling."})]})]})})]}),e.jsx(G,{type:"tip",title:"Pro Tip",children:"CSS is case-insensitive for property names and values (except for class and ID names in HTML). However, it's a best practice to use lowercase for consistency and readability."}),e.jsx(G,{type:"success",title:"Quick Tips for Writing CSS",children:e.jsxs("ul",{className:"space-y-2",children:[e.jsx("li",{children:"✓ Use meaningful class names that describe the purpose"}),e.jsx("li",{children:"✓ Keep selectors simple and avoid over-specificity"}),e.jsx("li",{children:"✓ Group related styles together"}),e.jsx("li",{children:"✓ Use comments to organize and explain your code"}),e.jsx("li",{children:"✓ Follow a consistent naming convention"}),e.jsx("li",{children:"✓ Avoid using !important unless absolutely necessary"})]})})]})}function vg(){return e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4",children:"Types of CSS"}),e.jsx("p",{className:"text-lg text-zinc-600 dark:text-zinc-400",children:"Learn about the three ways to apply CSS to your HTML documents and when to use each method."})]}),e.jsx(G,{type:"info",title:"Three Ways to Apply CSS",children:"CSS can be applied to HTML documents in three ways: Inline CSS (directly on elements), Internal CSS (in the <style> tag), and External CSS (separate .css file). Each method has specific use cases and advantages."}),e.jsxs("div",{className:"bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30 border border-blue-200 dark:border-blue-800 rounded-xl p-6",children:[e.jsx("h3",{className:"text-xl font-semibold text-blue-900 dark:text-blue-300 mb-3",children:"Definition"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 leading-relaxed",children:["There are ",e.jsx("strong",{className:"text-blue-700 dark:text-blue-400",children:"three methods"})," to insert CSS into your HTML documents:",e.jsx("span",{className:"font-semibold",children:" Inline CSS"}),", ",e.jsx("span",{className:"font-semibold",children:"Internal CSS"}),", and",e.jsx("span",{className:"font-semibold",children:" External CSS"}),". Each method has its own use cases, advantages, and priority levels."]})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"1. Inline CSS"}),e.jsxs("div",{className:"bg-gradient-to-r from-red-50 to-orange-50 dark:from-red-950/30 dark:to-orange-950/30 border border-red-200 dark:border-red-800 rounded-xl p-6 mb-6",children:[e.jsx("h3",{className:"text-xl font-semibold text-red-900 dark:text-red-300 mb-3",children:"Definition"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 leading-relaxed",children:[e.jsx("strong",{className:"text-red-700 dark:text-red-400",children:"Inline CSS"})," applies styles directly to HTML elements using the",e.jsx("code",{className:"bg-red-100 dark:bg-red-900 px-2 py-1 rounded mx-1",children:"style"})," attribute. This method has the ",e.jsx("strong",{children:"highest specificity"})," and overrides other styles but is hardest to maintain."]})]}),e.jsx(w,{title:"Inline CSS Example",language:"html",code:`<!DOCTYPE html>
<html>
<head>
  <title>Inline CSS</title>
</head>
<body>
  <h1 style="color: blue; text-align: center;">This is a heading</h1>
  <p style="color: red; font-size: 18px;">This is a paragraph</p>
  <div style="background-color: #f0f0f0; padding: 20px; border-radius: 8px;">
    This is a div with inline styles
  </div>
</body>
</html>`}),e.jsx(C,{title:"Inline CSS Demo",children:e.jsxs("div",{className:"space-y-3",children:[e.jsx("h2",{style:{color:"blue",textAlign:"center"},className:"dark:text-blue-400",children:"This is a heading"}),e.jsx("p",{style:{color:"red",fontSize:"18px"},className:"dark:text-red-400",children:"This is a paragraph"}),e.jsx("div",{style:{backgroundColor:"#f0f0f0",padding:"20px",borderRadius:"8px"},className:"dark:bg-zinc-700 dark:text-zinc-100",children:"This is a div with inline styles"})]})}),e.jsx(G,{type:"warning",title:"When to Use Inline CSS",children:e.jsxs("ul",{className:"space-y-1",children:[e.jsx("li",{children:"✓ Quick testing and prototyping"}),e.jsx("li",{children:"✓ One-time specific styling needed"}),e.jsxs("li",{children:["✗ ",e.jsx("strong",{children:"Not recommended for production"})," (hard to maintain)"]}),e.jsx("li",{children:"✗ Cannot use pseudo-classes or media queries"}),e.jsx("li",{children:"✗ Mixes content with presentation"})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"2. Internal CSS (Embedded CSS)"}),e.jsxs("div",{className:"bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30 border border-green-200 dark:border-green-800 rounded-xl p-6 mb-6",children:[e.jsx("h3",{className:"text-xl font-semibold text-green-900 dark:text-green-300 mb-3",children:"Definition"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 leading-relaxed",children:[e.jsx("strong",{className:"text-green-700 dark:text-green-400",children:"Internal CSS"})," is defined within a",e.jsx("code",{className:"bg-green-100 dark:bg-green-900 px-2 py-1 rounded mx-1",children:"<style>"})," tag in the",e.jsx("code",{className:"bg-green-100 dark:bg-green-900 px-2 py-1 rounded mx-1",children:"<head>"})," section. It affects ",e.jsx("strong",{children:"only the current page"}),", making it suitable for single-page websites or page-specific styles."]})]}),e.jsx(w,{title:"Internal CSS Example",language:"html",code:`<!DOCTYPE html>
<html>
<head>
  <title>Internal CSS</title>
  <style>
    body {
      background-color: #f5f5f5;
      font-family: Arial, sans-serif;
    }

    h1 {
      color: #2c3e50;
      text-align: center;
      font-size: 32px;
    }

    .container {
      max-width: 800px;
      margin: 0 auto;
      padding: 20px;
    }

    .card {
      background-color: white;
      border-radius: 8px;
      padding: 20px;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }

    .button {
      background-color: #3498db;
      color: white;
      padding: 10px 20px;
      border: none;
      border-radius: 5px;
      cursor: pointer;
    }

    .button:hover {
      background-color: #2980b9;
    }
  </style>
</head>
<body>
  <div class="container">
    <h1>Welcome to My Website</h1>
    <div class="card">
      <p>This page uses internal CSS.</p>
      <button class="button">Click Me</button>
    </div>
  </div>
</body>
</html>`}),e.jsx(C,{title:"Internal CSS Demo",children:e.jsx("div",{className:"bg-zinc-50 p-4 rounded",children:e.jsxs("div",{className:"max-w-2xl mx-auto",children:[e.jsx("h1",{className:"text-slate-700 text-center text-3xl mb-4",children:"Welcome to My Website"}),e.jsxs("div",{className:"bg-white rounded-lg p-5 shadow",children:[e.jsx("p",{className:"mb-4",children:"This page uses internal CSS."}),e.jsx("button",{className:"bg-blue-500 text-white px-5 py-2 rounded hover:bg-blue-600 cursor-pointer transition-colors",children:"Click Me"})]})]})})}),e.jsx(G,{type:"success",title:"When to Use Internal CSS",children:e.jsxs("ul",{className:"space-y-1",children:[e.jsx("li",{children:"✓ Single-page websites"}),e.jsx("li",{children:"✓ Page-specific styles"}),e.jsx("li",{children:"✓ Email templates"}),e.jsx("li",{children:"✗ Not ideal for multi-page websites (code duplication)"})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"3. External CSS"}),e.jsxs("div",{className:"bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30 border border-blue-200 dark:border-blue-800 rounded-xl p-6 mb-6",children:[e.jsx("h3",{className:"text-xl font-semibold text-blue-900 dark:text-blue-300 mb-3",children:"Definition"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 leading-relaxed",children:[e.jsx("strong",{className:"text-blue-700 dark:text-blue-400",children:"External CSS"})," is defined in a separate .css file and linked to HTML documents using the"," ",e.jsx("code",{className:"bg-blue-100 dark:bg-blue-900 px-2 py-1 rounded mx-1",children:"<link>"})," tag. This is the most common and recommended method."]})]}),e.jsx(w,{title:"HTML File (index.html)",language:"html",code:`<!DOCTYPE html>
<html>
<head>
  <title>External CSS</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <header class="header">
    <h1>My Website</h1>
    <nav class="navbar">
      <a href="#home">Home</a>
      <a href="#about">About</a>
      <a href="#contact">Contact</a>
    </nav>
  </header>

  <main class="main-content">
    <article class="card">
      <h2>Article Title</h2>
      <p>This website uses external CSS for styling.</p>
      <button class="btn btn-primary">Read More</button>
    </article>
  </main>

  <footer class="footer">
    <p>&copy; 2026 My Website</p>
  </footer>
</body>
</html>`}),e.jsx(w,{title:"CSS File (styles.css)",code:`/* Reset and Global Styles */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  line-height: 1.6;
  color: #333;
}

/* Header Styles */
.header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 20px;
  text-align: center;
}

.header h1 {
  font-size: 28px;
  margin-bottom: 10px;
}

/* Navigation */
.navbar {
  display: flex;
  gap: 20px;
  justify-content: center;
  margin-top: 15px;
}

.navbar a {
  color: white;
  text-decoration: none;
  padding: 8px 16px;
  border-radius: 4px;
  transition: background-color 0.3s;
}

.navbar a:hover {
  background-color: rgba(255, 255, 255, 0.2);
}

/* Main Content */
.main-content {
  max-width: 1200px;
  margin: 40px auto;
  padding: 0 20px;
}

/* Card Styles */
.card {
  background-color: white;
  border-radius: 8px;
  padding: 30px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.card h2 {
  color: #2c3e50;
  margin-bottom: 15px;
}

.card p {
  margin-bottom: 20px;
  color: #666;
}

/* Button Styles */
.btn {
  padding: 12px 24px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 16px;
  transition: all 0.3s;
}

.btn-primary {
  background-color: #3498db;
  color: white;
}

.btn-primary:hover {
  background-color: #2980b9;
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

/* Footer */
.footer {
  background-color: #2c3e50;
  color: white;
  text-align: center;
  padding: 20px;
  margin-top: 40px;
}`}),e.jsx(C,{title:"External CSS Demo",children:e.jsxs("div",{className:"space-y-4",children:[e.jsxs("header",{className:"bg-gradient-to-r from-indigo-500 to-purple-600 text-white p-5 text-center rounded-lg",children:[e.jsx("h1",{className:"text-2xl mb-3",children:"My Website"}),e.jsxs("nav",{className:"flex gap-5 justify-center",children:[e.jsx("a",{href:"#",className:"text-white px-4 py-2 rounded hover:bg-white/20 transition-colors",children:"Home"}),e.jsx("a",{href:"#",className:"text-white px-4 py-2 rounded hover:bg-white/20 transition-colors",children:"About"}),e.jsx("a",{href:"#",className:"text-white px-4 py-2 rounded hover:bg-white/20 transition-colors",children:"Contact"})]})]}),e.jsxs("article",{className:"bg-white rounded-lg p-8 shadow-md",children:[e.jsx("h2",{className:"text-slate-700 text-xl mb-4",children:"Article Title"}),e.jsx("p",{className:"text-zinc-600 mb-5",children:"This website uses external CSS for styling."}),e.jsx("button",{className:"bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 hover:-translate-y-0.5 hover:shadow-lg transition-all cursor-pointer",children:"Read More"})]}),e.jsx("footer",{className:"bg-slate-700 text-white text-center p-5 rounded-lg",children:e.jsx("p",{children:"© 2026 My Website"})})]})}),e.jsx(G,{type:"success",title:"Advantages of External CSS",children:e.jsxs("ul",{className:"space-y-1",children:[e.jsx("li",{children:"✓ Reusable across multiple pages"}),e.jsx("li",{children:"✓ Easier to maintain and update"}),e.jsx("li",{children:"✓ Faster page loading (CSS file is cached)"}),e.jsx("li",{children:"✓ Cleaner HTML code"}),e.jsx("li",{children:"✓ Better organization and structure"})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"CSS Linking Methods"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"There are multiple ways to link external CSS files to your HTML documents."}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"font-semibold text-lg mb-2",children:"Method 1: Link Tag (Most Common)"}),e.jsx(w,{language:"html",code:'<link rel="stylesheet" href="styles.css">'})]}),e.jsxs("div",{children:[e.jsx("h3",{className:"font-semibold text-lg mb-2",children:"Method 2: Link with Type Attribute"}),e.jsx(w,{language:"html",code:'<link rel="stylesheet" type="text/css" href="styles.css">'}),e.jsx("p",{className:"text-sm text-zinc-600 dark:text-zinc-400 mt-2",children:"Note: The type attribute is optional in HTML5."})]}),e.jsxs("div",{children:[e.jsx("h3",{className:"font-semibold text-lg mb-2",children:"Method 3: Multiple CSS Files"}),e.jsx(w,{language:"html",code:`<link rel="stylesheet" href="reset.css">
<link rel="stylesheet" href="layout.css">
<link rel="stylesheet" href="components.css">
<link rel="stylesheet" href="theme.css">`})]}),e.jsxs("div",{children:[e.jsx("h3",{className:"font-semibold text-lg mb-2",children:"Method 4: @import Rule"}),e.jsx(w,{language:"html",code:`<style>
  @import url('styles.css');
  @import url('components.css');
</style>`}),e.jsx("p",{className:"text-sm text-zinc-600 dark:text-zinc-400 mt-2",children:"Note: @import is slower than <link> as it blocks parallel downloads."})]}),e.jsxs("div",{children:[e.jsx("h3",{className:"font-semibold text-lg mb-2",children:"Method 5: Media-Specific CSS"}),e.jsx(w,{language:"html",code:`<link rel="stylesheet" href="screen.css" media="screen">
<link rel="stylesheet" href="print.css" media="print">
<link rel="stylesheet" href="mobile.css" media="screen and (max-width: 768px)">`})]})]})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Comparison of CSS Types"}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full border-collapse border border-zinc-300",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"bg-zinc-100",children:[e.jsx("th",{className:"border border-zinc-300 p-3 text-left",children:"Feature"}),e.jsx("th",{className:"border border-zinc-300 p-3 text-left",children:"Inline CSS"}),e.jsx("th",{className:"border border-zinc-300 p-3 text-left",children:"Internal CSS"}),e.jsx("th",{className:"border border-zinc-300 p-3 text-left",children:"External CSS"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{className:"border border-zinc-300 p-3 font-medium",children:"Location"}),e.jsx("td",{className:"border border-zinc-300 p-3",children:"HTML element"}),e.jsx("td",{className:"border border-zinc-300 p-3",children:"<head> section"}),e.jsx("td",{className:"border border-zinc-300 p-3",children:"Separate .css file"})]}),e.jsxs("tr",{className:"bg-zinc-50",children:[e.jsx("td",{className:"border border-zinc-300 p-3 font-medium",children:"Reusability"}),e.jsx("td",{className:"border border-zinc-300 p-3",children:"❌ No"}),e.jsx("td",{className:"border border-zinc-300 p-3",children:"⚠️ Same page only"}),e.jsx("td",{className:"border border-zinc-300 p-3",children:"✅ Multiple pages"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"border border-zinc-300 p-3 font-medium",children:"Maintainability"}),e.jsx("td",{className:"border border-zinc-300 p-3",children:"❌ Difficult"}),e.jsx("td",{className:"border border-zinc-300 p-3",children:"⚠️ Moderate"}),e.jsx("td",{className:"border border-zinc-300 p-3",children:"✅ Easy"})]}),e.jsxs("tr",{className:"bg-zinc-50",children:[e.jsx("td",{className:"border border-zinc-300 p-3 font-medium",children:"Caching"}),e.jsx("td",{className:"border border-zinc-300 p-3",children:"❌ No"}),e.jsx("td",{className:"border border-zinc-300 p-3",children:"❌ No"}),e.jsx("td",{className:"border border-zinc-300 p-3",children:"✅ Yes"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"border border-zinc-300 p-3 font-medium",children:"Priority"}),e.jsx("td",{className:"border border-zinc-300 p-3",children:"Highest"}),e.jsx("td",{className:"border border-zinc-300 p-3",children:"Medium"}),e.jsx("td",{className:"border border-zinc-300 p-3",children:"Lowest"})]}),e.jsxs("tr",{className:"bg-zinc-50",children:[e.jsx("td",{className:"border border-zinc-300 p-3 font-medium",children:"Best For"}),e.jsx("td",{className:"border border-zinc-300 p-3",children:"Quick tests"}),e.jsx("td",{className:"border border-zinc-300 p-3",children:"Single pages"}),e.jsx("td",{className:"border border-zinc-300 p-3",children:"Production sites"})]})]})]})})]}),e.jsxs("section",{className:"bg-green-50 border border-green-200 rounded-lg p-6",children:[e.jsx("h3",{className:"font-semibold text-lg mb-3",children:"💡 Best Practice Recommendation"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:["For most projects, ",e.jsx("strong",{children:"External CSS"})," is the recommended approach. It provides the best maintainability, reusability, and performance. Use inline CSS sparingly for quick overrides, and internal CSS for single-page applications or email templates."]}),e.jsx(w,{title:"Recommended Project Structure",language:"plaintext",code:`project/
├── index.html
├── about.html
├── contact.html
└── css/
    ├── reset.css
    ├── main.css
    ├── components.css
    └── responsive.css`})]})]})}function yg(){return e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4",children:"CSS Selectors"}),e.jsx("p",{className:"text-lg text-zinc-600 dark:text-zinc-400",children:"CSS selectors are patterns used to select and style HTML elements. Master selectors to target exactly what you need with precision and efficiency."})]}),e.jsx(G,{type:"info",title:"Selectors Overview",children:"CSS selectors define which HTML elements to style. From simple element selectors to complex combinators and pseudo-classes, selectors are the foundation of CSS. Understanding specificity (ID > Class > Element) and combining selectors efficiently is key to maintainable stylesheets."}),e.jsxs("div",{className:"bg-gradient-to-r from-indigo-50 to-blue-50 dark:from-indigo-950/30 dark:to-blue-950/30 border border-indigo-200 dark:border-indigo-800 rounded-xl p-6",children:[e.jsx("h3",{className:"text-xl font-semibold text-indigo-900 dark:text-indigo-300 mb-3",children:"Definition"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 leading-relaxed",children:[e.jsx("strong",{className:"text-indigo-700 dark:text-indigo-400",children:"CSS Selectors"})," are patterns that match elements in your HTML document. Basic selectors include: ",e.jsx("strong",{children:"universal (*)"})," (all elements), ",e.jsx("strong",{children:"element (div, p)"})," (by tag name),",e.jsx("strong",{children:"class (.className)"})," (reusable styles), and ",e.jsx("strong",{children:"ID (#uniqueId)"})," (unique element). Combinators join selectors: ",e.jsx("strong",{children:"descendant (space)"}),", ",e.jsx("strong",{children:"child (>)"}),", ",e.jsx("strong",{children:"adjacent sibling (+)"}),", ",e.jsx("strong",{children:"general sibling (~)"}),". Advanced selectors include ",e.jsx("strong",{children:"attribute selectors"}),", ",e.jsx("strong",{children:"pseudo-classes"})," (:hover, :nth-child), and ",e.jsx("strong",{children:"pseudo-elements"})," (::before, ::after). Specificity determines which rules apply when multiple selectors target the same element."]})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"1. Universal Selector (*)"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Selects all elements on the page. Commonly used for CSS resets and applying global styles."}),e.jsx(w,{title:"Universal Selector Examples",code:`/* Reset all margins and paddings */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

/* Apply to all elements */
* {
  font-family: -apple-system, sans-serif;
}

/* Within a container */
.container * {
  /* Styles all elements inside .container */
  color: inherit;
}

/* Common reset pattern */
*,
*::before,
*::after {
  box-sizing: border-box;
  /* Include pseudo-elements */
}

/* ⚠️ Performance note: Use sparingly */
/* Affects every single element on the page */`}),e.jsx(C,{title:"Universal Selector Demo",children:e.jsxs("div",{className:"bg-zinc-100 dark:bg-zinc-800 p-6 rounded-lg",style:{all:"unset",display:"block",padding:"24px",backgroundColor:"var(--tw-colors-zinc-100)",borderRadius:"8px"},children:[e.jsx("style",{children:`
              .universal-demo * {
                margin: 4px 0;
                padding: 4px;
                border: 1px dashed #3b82f6;
              }
            `}),e.jsxs("div",{className:"universal-demo",children:[e.jsx("p",{className:"dark:text-zinc-300",children:"All elements have dashed borders"}),e.jsx("div",{className:"dark:text-zinc-300",children:e.jsx("span",{children:"Even nested elements"})})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"2. Element Selector (Type Selector)"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Selects all elements of a specific type (tag name). Most common and fundamental selector."}),e.jsx(w,{title:"Element Selector Examples",code:`/* Select all paragraphs */
p {
  color: #333;
  line-height: 1.6;
  margin-bottom: 16px;
}

/* Select all headings */
h1 {
  font-size: 32px;
  font-weight: bold;
  color: #1a202c;
}

h2 {
  font-size: 24px;
  color: #2d3748;
}

/* Select all links */
a {
  color: #3b82f6;
  text-decoration: none;
}

/* Select all images */
img {
  max-width: 100%;
  height: auto;
  display: block;
}

/* Select all buttons */
button {
  background-color: #3b82f6;
  color: white;
  padding: 8px 16px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

/* Select all divs */
div {
  display: block;
}

/* Most common elements to style */
/* body, h1-h6, p, a, img, ul, ol, li, table, form, input, button */`}),e.jsx(C,{title:"Element Selector Demo",children:e.jsxs("div",{className:"space-y-4",children:[e.jsx("style",{children:`
              .element-demo h3 {
                color: #1e40af;
                font-size: 20px;
                font-weight: bold;
              }
              .element-demo p {
                color: #374151;
                line-height: 1.6;
              }
              .element-demo a {
                color: #3b82f6;
                text-decoration: underline;
              }
              .element-demo button {
                background: #10b981;
                color: white;
                padding: 8px 16px;
                border: none;
                border-radius: 6px;
                cursor: pointer;
              }
              .dark .element-demo h3 { color: #93c5fd; }
              .dark .element-demo p { color: #d1d5db; }
              .dark .element-demo a { color: #60a5fa; }
            `}),e.jsxs("div",{className:"element-demo",children:[e.jsx("h3",{children:"All h3 elements are blue"}),e.jsx("p",{children:"All paragraphs have this styling with line-height 1.6"}),e.jsx("a",{href:"#",children:"All links are styled blue with underline"}),e.jsx("div",{className:"mt-3",children:e.jsx("button",{children:"All buttons are green"})})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"3. Class Selector (.className)"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Selects elements with a specific class attribute. Reusable and the most commonly used selector."}),e.jsx(w,{title:"Class Selector Examples",code:`/* Single class selector */
.button {
  padding: 10px 20px;
  background: #3b82f6;
  color: white;
  border-radius: 4px;
}

.card {
  background: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

/* Multiple classes on same element */
.button.primary {
  background: #3b82f6;
}

.button.secondary {
  background: #6b7280;
}

.button.large {
  padding: 12px 24px;
  font-size: 18px;
}

/* HTML: <button class="button primary large">Click</button> */

/* Element with class */
p.highlight {
  /* Only <p class="highlight"> */
  background: yellow;
}

div.container {
  /* Only <div class="container"> */
  max-width: 1200px;
}

/* Common class naming patterns */
.btn { }              /* Component */
.btn-primary { }      /* Component variant */
.is-active { }        /* State */
.has-error { }        /* State */
.text-center { }      /* Utility */
.mt-4 { }             /* Utility (margin-top) */`}),e.jsx(C,{title:"Class Selector Demo",children:e.jsxs("div",{className:"space-y-4",children:[e.jsx("style",{children:`
              .demo-btn {
                padding: 10px 20px;
                border: none;
                border-radius: 6px;
                cursor: pointer;
                font-weight: 500;
              }
              .demo-btn-primary {
                background: #3b82f6;
                color: white;
              }
              .demo-btn-secondary {
                background: #6b7280;
                color: white;
              }
              .demo-btn-success {
                background: #10b981;
                color: white;
              }
              .demo-card {
                background: white;
                padding: 20px;
                border-radius: 8px;
                box-shadow: 0 2px 8px rgba(0,0,0,0.1);
                border-left: 4px solid #3b82f6;
              }
              .dark .demo-card {
                background: #1f2937;
                color: #e5e7eb;
              }
            `}),e.jsxs("div",{children:[e.jsx("button",{className:"demo-btn demo-btn-primary mr-2",children:"Primary"}),e.jsx("button",{className:"demo-btn demo-btn-secondary mr-2",children:"Secondary"}),e.jsx("button",{className:"demo-btn demo-btn-success",children:"Success"})]}),e.jsxs("div",{className:"demo-card",children:[e.jsx("h4",{className:"font-semibold mb-2 dark:text-zinc-100",children:"Card Component"}),e.jsx("p",{className:"text-sm text-zinc-600 dark:text-zinc-400",children:"This card uses the .demo-card class"})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"4. ID Selector (#idName)"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Selects a single unique element by ID. Has highest specificity. Use sparingly - prefer classes for styling."}),e.jsx(w,{title:"ID Selector Examples",code:`/* Select unique element by ID */
#header {
  background: #1e40af;
  padding: 20px;
  color: white;
}

#main-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px;
}

#footer {
  background: #374151;
  color: white;
  text-align: center;
  padding: 30px;
}

/* IDs should be unique per page */
/* HTML: <header id="header">...</header> */

/* Combined with element */
div#sidebar {
  /* Only <div id="sidebar"> */
  width: 250px;
}

/* ⚠️ High specificity warning */
#myElement {
  /* Specificity: 100 */
  color: red;
}

.myClass {
  /* Specificity: 10 */
  color: blue;  /* Won't override ID */
}

/* Best practice: Use IDs for JavaScript, classes for CSS */
/* JavaScript: document.getElementById('header') */
/* CSS: .header { } (prefer this) */

/* Common ID usage */
#navigation { }      /* Page sections */
#hero { }            /* Unique components */
#login-form { }      /* Forms */
#modal-overlay { }   /* Overlays */`}),e.jsx(C,{title:"ID Selector Demo",children:e.jsxs("div",{className:"space-y-4",children:[e.jsx("style",{children:`
              #demo-header {
                background: linear-gradient(to right, #3b82f6, #1e40af);
                color: white;
                padding: 20px;
                border-radius: 8px;
                text-align: center;
                font-weight: bold;
                font-size: 20px;
              }
              #demo-content {
                background: #f3f4f6;
                padding: 20px;
                border-radius: 8px;
                border: 2px solid #3b82f6;
              }
              .dark #demo-content {
                background: #1f2937;
                border-color: #60a5fa;
              }
            `}),e.jsx("div",{id:"demo-header",children:"Unique Header (ID: demo-header)"}),e.jsxs("div",{id:"demo-content",children:[e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-2",children:'This element has ID "demo-content"'}),e.jsx("p",{className:"text-sm text-zinc-600 dark:text-zinc-400",children:"IDs must be unique on the page"})]}),e.jsx(G,{type:"warning",title:"ID Specificity Warning",children:"IDs have very high specificity (100) compared to classes (10) and elements (1). This makes them hard to override. Use classes for styling, IDs for JavaScript."})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"5. Group Selector (,)"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Apply the same styles to multiple selectors. Reduces code duplication."}),e.jsx(w,{title:"Group Selector Examples",code:`/* Group multiple elements */
h1, h2, h3, h4, h5, h6 {
  font-family: 'Georgia', serif;
  font-weight: bold;
  color: #1a202c;
  line-height: 1.2;
}

/* Group different selector types */
.button,
#submit-btn,
input[type="submit"] {
  padding: 10px 20px;
  background: #3b82f6;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

/* Reset margins */
h1, h2, h3, p, ul, ol {
  margin: 0 0 16px 0;
}

/* Common text elements */
p, li, td, th {
  line-height: 1.6;
  color: #374151;
}

/* Form elements */
input,
textarea,
select {
  padding: 8px 12px;
  border: 1px solid #d1d5db;
  border-radius: 4px;
  font-size: 16px;
}

/* Links in different states */
a,
a:visited,
a:active {
  color: #3b82f6;
  text-decoration: none;
}

/* Media elements */
img,
video,
iframe {
  max-width: 100%;
  height: auto;
  display: block;
}

/* Best practice: Format for readability */
.header,
.footer,
.sidebar {
  /* Each selector on new line */
  padding: 20px;
}`}),e.jsx(C,{title:"Group Selector Demo",children:e.jsxs("div",{className:"space-y-4",children:[e.jsx("style",{children:`
              .group-demo h1,
              .group-demo h2,
              .group-demo h3 {
                color: #1e40af;
                font-weight: bold;
                margin-bottom: 8px;
              }
              .dark .group-demo h1,
              .dark .group-demo h2,
              .dark .group-demo h3 {
                color: #93c5fd;
              }
              .group-demo p,
              .group-demo li {
                color: #374151;
                line-height: 1.6;
              }
              .dark .group-demo p,
              .dark .group-demo li {
                color: #d1d5db;
              }
            `}),e.jsxs("div",{className:"group-demo bg-white dark:bg-zinc-800 p-6 rounded-lg border border-zinc-200 dark:border-zinc-700",children:[e.jsx("h1",{className:"text-2xl",children:"Heading 1"}),e.jsx("h2",{className:"text-xl",children:"Heading 2"}),e.jsx("h3",{className:"text-lg",children:"Heading 3"}),e.jsx("p",{children:"All headings share the same blue color and bold weight."}),e.jsxs("ul",{className:"list-disc list-inside",children:[e.jsx("li",{children:"Paragraphs and list items"}),e.jsx("li",{children:"Share the same text color"}),e.jsx("li",{children:"And line-height"})]})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"6. Descendant Selector (space)"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Selects elements that are descendants (children, grandchildren, etc.) of another element. Any level deep."}),e.jsx(w,{title:"Descendant Selector Examples",code:`/* Select all <p> inside <div> (any level) */
div p {
  color: #374151;
  line-height: 1.6;
}

/* Select links inside navigation */
nav a {
  color: white;
  text-decoration: none;
  padding: 10px 15px;
}

/* Select list items inside article */
article li {
  margin-bottom: 8px;
  color: #1f2937;
}

/* Multiple levels */
.container .content p {
  /* <p> inside .content inside .container */
  font-size: 16px;
}

/* Any descendant at any depth */
.sidebar ul li a {
  /* Links in lists in sidebar */
  display: block;
  padding: 8px 12px;
}

/* Common patterns */
.card img {
  /* Images inside cards */
  width: 100%;
  border-radius: 8px;
}

header nav ul li {
  /* List items in nav in header */
  display: inline-block;
}

.article-content p {
  /* Paragraphs in article */
  margin-bottom: 20px;
}

/* Specificity example */
div p {        /* Specificity: 2 (0,0,2) */
  color: blue;
}

.content p {   /* Specificity: 11 (0,1,1) */
  color: red;  /* Wins! */
}`}),e.jsx(C,{title:"Descendant Selector Demo",children:e.jsxs("div",{className:"space-y-4",children:[e.jsx("style",{children:`
              .desc-demo p {
                color: #3b82f6;
                font-weight: 500;
              }
              .desc-demo .nested p {
                color: #10b981;
                font-style: italic;
              }
              .desc-demo ul li {
                color: #8b5cf6;
                margin-left: 20px;
              }
            `}),e.jsxs("div",{className:"desc-demo bg-zinc-100 dark:bg-zinc-800 p-6 rounded-lg",children:[e.jsx("p",{className:"mb-3",children:"This paragraph is blue (direct child)"}),e.jsxs("div",{className:"nested bg-white dark:bg-zinc-700 p-4 rounded mb-3",children:[e.jsx("p",{children:"This paragraph is green and italic (nested)"}),e.jsx("p",{children:"All paragraphs inside .nested are styled"})]}),e.jsxs("ul",{className:"list-disc",children:[e.jsx("li",{children:"List items"}),e.jsx("li",{children:"Are purple"}),e.jsx("li",{children:"At any nesting level"})]})]}),e.jsx("p",{className:"text-sm text-zinc-600 dark:text-zinc-400 mt-2",children:"Descendant selector works at ANY depth - children, grandchildren, etc."})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"7. Child Selector (>)"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Selects elements that are direct children only. More specific than descendant selector."}),e.jsx(w,{title:"Child Selector Examples",code:`/* Select direct children only */
div > p {
  /* Only <p> that are direct children of <div> */
  color: #3b82f6;
}

/* vs descendant selector */
div p {
  /* Any <p> inside <div>, any level */
}

/* Navigation direct children */
nav > ul {
  /* Only <ul> directly inside <nav> */
  list-style: none;
  display: flex;
}

/* List direct children */
ul > li {
  /* Only direct <li> children */
  padding-left: 20px;
}

/* Card direct children */
.card > h2 {
  /* Only <h2> directly inside .card */
  margin-bottom: 16px;
}

.card > p {
  /* Only <p> directly inside .card */
  color: #6b7280;
}

/* Common use cases */
.menu > li {
  /* Top-level menu items only */
  display: inline-block;
}

.grid > div {
  /* Direct grid items */
  padding: 20px;
}

/* Flexbox children */
.flex-container > * {
  /* All direct children */
  flex: 1;
}

/* Difference example */
<div>
  <p>Selected by div > p ✓</p>
  <section>
    <p>NOT selected by div > p ✗</p>
    <p>But selected by div p ✓</p>
  </section>
</div>`}),e.jsx(C,{title:"Child vs Descendant Selector",children:e.jsxs("div",{className:"space-y-6",children:[e.jsx("style",{children:`
              .child-demo > p {
                background: #dbeafe;
                padding: 12px;
                border-left: 4px solid #3b82f6;
                margin-bottom: 8px;
              }
              .dark .child-demo > p {
                background: #1e3a5f;
                border-color: #60a5fa;
              }
              .child-demo p {
                color: #374151;
              }
              .dark .child-demo p {
                color: #d1d5db;
              }
            `}),e.jsxs("div",{className:"child-demo bg-zinc-100 dark:bg-zinc-800 p-6 rounded-lg",children:[e.jsx("p",{children:"Direct child - has blue background (.child-demo > p)"}),e.jsx("p",{children:"Another direct child - also styled"}),e.jsxs("div",{className:"bg-white dark:bg-zinc-700 p-4 rounded mt-4",children:[e.jsx("p",{children:"Nested paragraph - NO blue background (not direct child)"}),e.jsx("p",{children:"These are grandchildren, not children"})]})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-4",children:[e.jsx("h4",{className:"font-semibold text-blue-900 dark:text-blue-300 mb-2",children:"div > p (Child)"}),e.jsx("p",{className:"text-sm text-zinc-700 dark:text-zinc-300",children:"Only direct children"})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-lg p-4",children:[e.jsx("h4",{className:"font-semibold text-green-900 dark:text-green-300 mb-2",children:"div p (Descendant)"}),e.jsx("p",{className:"text-sm text-zinc-700 dark:text-zinc-300",children:"Any level deep"})]})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"8. Adjacent Sibling Selector (+)"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Selects an element that immediately follows another element (same parent, next sibling)."}),e.jsx(w,{title:"Adjacent Sibling Selector Examples",code:`/* Select <p> immediately after <h1> */
h1 + p {
  font-size: 18px;
  font-weight: 500;
  color: #6b7280;
  /* First paragraph after heading */
}

/* Add margin between consecutive elements */
p + p {
  margin-top: 16px;
  /* Paragraphs that follow paragraphs */
}

/* Image followed by caption */
img + figcaption {
  font-size: 14px;
  color: #6b7280;
  font-style: italic;
  margin-top: 8px;
}

/* Form labels followed by inputs */
label + input {
  margin-top: 4px;
  display: block;
}

/* Heading followed by specific element */
h2 + ul {
  margin-top: 12px;
}

/* Common patterns */
.button + .button {
  /* Buttons that follow buttons */
  margin-left: 8px;
}

.alert + .alert {
  /* Consecutive alerts */
  margin-top: 16px;
}

/* Only immediate next sibling */
<div>
  <h1>Title</h1>
  <p>Selected by h1 + p ✓</p>
  <p>NOT selected ✗</p>
</div>

/* Specificity */
h1 + p {        /* Specificity: 2 (0,0,2) */
  color: blue;
}

.intro {        /* Specificity: 10 (0,1,0) */
  color: red;   /* Wins! */
}`}),e.jsx(C,{title:"Adjacent Sibling Selector Demo",children:e.jsxs("div",{className:"space-y-4",children:[e.jsx("style",{children:`
              .adjacent-demo h2 + p {
                background: #fef3c7;
                border-left: 4px solid #f59e0b;
                padding: 12px;
                font-weight: 500;
                font-style: italic;
              }
              .dark .adjacent-demo h2 + p {
                background: #451a03;
                border-color: #fbbf24;
                color: #fef3c7;
              }
              .adjacent-demo p + p {
                margin-top: 16px;
              }
            `}),e.jsxs("div",{className:"adjacent-demo bg-white dark:bg-zinc-800 p-6 rounded-lg border border-zinc-200 dark:border-zinc-700",children:[e.jsx("h2",{className:"text-xl font-bold mb-4 dark:text-zinc-100",children:"Article Title"}),e.jsx("p",{children:"This paragraph immediately follows h2 - styled with yellow background!"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300",children:"This paragraph follows another paragraph - has top margin"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300",children:"Another paragraph - also has top margin from previous"}),e.jsxs("div",{className:"mt-4 bg-zinc-100 dark:bg-zinc-700 p-4 rounded",children:[e.jsx("h3",{className:"font-semibold mb-2 dark:text-zinc-100",children:"How it works:"}),e.jsxs("ul",{className:"text-sm space-y-1 text-zinc-600 dark:text-zinc-400 list-disc list-inside",children:[e.jsx("li",{children:"h2 + p selects first paragraph ONLY"}),e.jsx("li",{children:"p + p adds margin between paragraphs"}),e.jsx("li",{children:"Only immediate next sibling is selected"})]})]})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"9. General Sibling Selector (~)"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Selects all siblings that follow an element (same parent, any following sibling)."}),e.jsx(w,{title:"General Sibling Selector Examples",code:`/* Select all <p> that follow <h1> */
h1 ~ p {
  color: #374151;
  /* All paragraphs after h1, not just first */
}

/* vs Adjacent sibling */
h1 + p {
  /* Only immediate next <p> */
}

h1 ~ p {
  /* ALL following <p> elements */
}

/* Checkbox hack for toggle */
input:checked ~ .content {
  display: block;
}

/* All siblings after specific element */
.active ~ li {
  opacity: 0.5;
  /* Dim items after active one */
}

/* Common patterns */
.separator ~ .item {
  /* All items after separator */
  padding-top: 20px;
}

/* Form validation */
input:invalid ~ .error-message {
  display: block;
  color: #ef4444;
}

input:valid ~ .error-message {
  display: none;
}

/* Tab system */
#tab1:checked ~ .tab-content-1,
#tab2:checked ~ .tab-content-2 {
  display: block;
}

/* Example structure */
<div>
  <h1>Title</h1>
  <p>Selected by h1 ~ p ✓</p>
  <div>Some div</div>
  <p>Also selected by h1 ~ p ✓</p>
  <p>This too ✓</p>
</div>

/* All three <p> are selected by h1 ~ p */`}),e.jsx(C,{title:"General Sibling Selector Demo",children:e.jsxs("div",{className:"space-y-4",children:[e.jsx("style",{children:`
              .sibling-demo h3 ~ p {
                background: #ddd6fe;
                padding: 12px;
                border-left: 4px solid #8b5cf6;
                margin-bottom: 8px;
              }
              .dark .sibling-demo h3 ~ p {
                background: #2e1065;
                border-color: #a78bfa;
                color: #e9d5ff;
              }
            `}),e.jsxs("div",{className:"sibling-demo bg-white dark:bg-zinc-800 p-6 rounded-lg border border-zinc-200 dark:border-zinc-700",children:[e.jsx("h3",{className:"text-lg font-bold mb-4 dark:text-zinc-100",children:"Section Heading"}),e.jsx("p",{children:"First paragraph after h3 - styled with purple"}),e.jsx("div",{className:"bg-zinc-100 dark:bg-zinc-700 p-3 rounded my-3",children:e.jsx("span",{className:"text-zinc-700 dark:text-zinc-300",children:"Some other element in between"})}),e.jsx("p",{children:"Second paragraph - also styled (general sibling!)"}),e.jsx("p",{children:"Third paragraph - also styled!"})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-4 mt-4",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-4",children:[e.jsx("h4",{className:"font-semibold text-blue-900 dark:text-blue-300 mb-2",children:"h1 + p"}),e.jsx("p",{className:"text-sm text-zinc-700 dark:text-zinc-300",children:"Only immediate next sibling"})]}),e.jsxs("div",{className:"bg-purple-50 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-800 rounded-lg p-4",children:[e.jsx("h4",{className:"font-semibold text-purple-900 dark:text-purple-300 mb-2",children:"h1 ~ p"}),e.jsx("p",{className:"text-sm text-zinc-700 dark:text-zinc-300",children:"ALL following siblings"})]})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"10. Attribute Selectors"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Select elements based on attributes and their values. Very powerful for forms and links."}),e.jsx(w,{title:"Attribute Selector Examples",code:`/* Has attribute (any value) */
[disabled] {
  opacity: 0.5;
  cursor: not-allowed;
}

a[href] {
  color: #3b82f6;
  /* Only links with href attribute */
}

/* Exact value */
input[type="text"] {
  border: 1px solid #d1d5db;
  padding: 8px;
}

input[type="email"] {
  border-color: #3b82f6;
}

button[type="submit"] {
  background: #10b981;
  color: white;
}

/* Contains word (space-separated) */
[class~="button"] {
  /* class="primary button large" */
  padding: 10px 20px;
}

/* Starts with */
a[href^="https"] {
  /* Secure links */
  color: #10b981;
}

a[href^="mailto:"] {
  /* Email links */
  color: #f59e0b;
}

a[href^="tel:"] {
  /* Phone links */
  color: #8b5cf6;
}

/* Ends with */
a[href$=".pdf"] {
  /* PDF links */
  background: url('pdf-icon.png') no-repeat;
  padding-left: 20px;
}

a[href$=".zip"] {
  /* ZIP files */
  background: url('zip-icon.png') no-repeat;
}

img[src$=".jpg"],
img[src$=".png"] {
  border: 1px solid #e5e7eb;
}

/* Contains substring */
[class*="btn"] {
  /* class="btn-primary" or "my-btn" */
  cursor: pointer;
}

a[href*="youtube"] {
  /* YouTube links */
  color: #ef4444;
}

/* Starts with (exact or hyphen) */
[lang|="en"] {
  /* lang="en" or lang="en-US" */
  font-family: 'Arial', sans-serif;
}

/* Case-insensitive */
a[href*="youtube" i] {
  /* Matches YouTube, YOUTUBE, youtube */
  color: red;
}

/* Multiple attributes */
input[type="text"][required] {
  border-color: #ef4444;
}

/* Common patterns */
[data-active="true"] {
  background: #dbeafe;
}

[aria-hidden="true"] {
  display: none;
}

[role="button"] {
  cursor: pointer;
}`}),e.jsx(C,{title:"Attribute Selector Demos",children:e.jsxs("div",{className:"space-y-6",children:[e.jsx("style",{children:`
              .attr-demo input[type="text"] {
                border: 2px solid #3b82f6;
                padding: 8px 12px;
                border-radius: 4px;
                width: 100%;
              }
              .attr-demo input[type="email"] {
                border: 2px solid #10b981;
                padding: 8px 12px;
                border-radius: 4px;
                width: 100%;
              }
              .attr-demo input[required] {
                border-left-width: 4px;
              }
              .attr-demo a[href^="https"] {
                color: #10b981;
                font-weight: 500;
              }
              .attr-demo a[href^="mailto:"] {
                color: #f59e0b;
                font-weight: 500;
              }
              .attr-demo a[href$=".pdf"]::after {
                content: " 📄";
              }
              .attr-demo [data-status="active"] {
                background: #dcfce7;
                border: 2px solid #10b981;
                padding: 8px 12px;
                border-radius: 4px;
                font-weight: 500;
              }
              .dark .attr-demo [data-status="active"] {
                background: #14532d;
                border-color: #22c55e;
                color: #dcfce7;
              }
            `}),e.jsx("div",{className:"attr-demo bg-white dark:bg-zinc-800 p-6 rounded-lg border border-zinc-200 dark:border-zinc-700",children:e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{children:[e.jsx("label",{className:"block text-sm font-semibold mb-2 dark:text-zinc-300",children:"Text Input (blue border)"}),e.jsx("input",{type:"text",placeholder:"input[type='text']"})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-sm font-semibold mb-2 dark:text-zinc-300",children:"Email Input (green border, required has thick left border)"}),e.jsx("input",{type:"email",placeholder:"input[type='email'][required]",required:!0})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-2 dark:text-zinc-300",children:"Link Attribute Selectors:"}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("div",{children:e.jsx("a",{href:"https://example.com",children:"HTTPS link (green)"})}),e.jsx("div",{children:e.jsx("a",{href:"mailto:test@example.com",children:"Email link (orange)"})}),e.jsx("div",{children:e.jsx("a",{href:"document.pdf",children:"PDF link (has icon)"})})]})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-2 dark:text-zinc-300",children:"Data Attribute:"}),e.jsx("div",{"data-status":"active",children:'[data-status="active"] element'})]})]})}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-4",children:[e.jsx("h4",{className:"font-semibold text-blue-900 dark:text-blue-300 mb-3",children:"Attribute Operators"}),e.jsxs("ul",{className:"text-sm space-y-1 text-zinc-700 dark:text-zinc-300",children:[e.jsxs("li",{children:[e.jsx("code",{className:"bg-blue-100 dark:bg-blue-900 px-2 py-1 rounded",children:"[attr]"})," - Has attribute"]}),e.jsxs("li",{children:[e.jsx("code",{className:"bg-blue-100 dark:bg-blue-900 px-2 py-1 rounded",children:'[attr="val"]'})," - Exact match"]}),e.jsxs("li",{children:[e.jsx("code",{className:"bg-blue-100 dark:bg-blue-900 px-2 py-1 rounded",children:'[attr^="val"]'})," - Starts with"]}),e.jsxs("li",{children:[e.jsx("code",{className:"bg-blue-100 dark:bg-blue-900 px-2 py-1 rounded",children:'[attr$="val"]'})," - Ends with"]}),e.jsxs("li",{children:[e.jsx("code",{className:"bg-blue-100 dark:bg-blue-900 px-2 py-1 rounded",children:'[attr*="val"]'})," - Contains"]})]})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-lg p-4",children:[e.jsx("h4",{className:"font-semibold text-green-900 dark:text-green-300 mb-3",children:"Common Use Cases"}),e.jsxs("ul",{className:"text-sm space-y-1 text-zinc-700 dark:text-zinc-300",children:[e.jsx("li",{children:"• Style form inputs by type"}),e.jsx("li",{children:"• Style external vs internal links"}),e.jsx("li",{children:"• Add icons to file types"}),e.jsx("li",{children:"• Style disabled/required inputs"}),e.jsx("li",{children:"• Custom data attributes"})]})]})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"11. Pseudo-class Selectors"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Select elements based on their state or position. Essential for interactive styles."}),e.jsx(w,{title:"Most Used Pseudo-class Selectors",code:`/* Interactive states */
a:hover {
  color: #1e40af;
  text-decoration: underline;
}

button:hover {
  background: #2563eb;
  transform: translateY(-1px);
}

input:focus {
  outline: 2px solid #3b82f6;
  border-color: #3b82f6;
}

button:active {
  transform: scale(0.98);
}

/* Link states (LVHA order!) */
a:link {
  color: #3b82f6;
}

a:visited {
  color: #8b5cf6;
}

a:hover {
  color: #1e40af;
}

a:active {
  color: #1e3a8a;
}

/* Form states */
input:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

input:required {
  border-left: 3px solid #ef4444;
}

input:valid {
  border-color: #10b981;
}

input:invalid {
  border-color: #ef4444;
}

input:checked {
  background: #3b82f6;
}

/* Structural pseudo-classes */
li:first-child {
  border-top: none;
}

li:last-child {
  border-bottom: none;
}

p:nth-child(2) {
  /* Second child */
  color: #3b82f6;
}

tr:nth-child(odd) {
  background: #f3f4f6;
  /* Zebra stripes */
}

tr:nth-child(even) {
  background: white;
}

li:nth-child(3n) {
  /* Every 3rd item */
  font-weight: bold;
}

.item:nth-of-type(2) {
  /* Second .item element */
}

p:only-child {
  /* Only <p> child */
  margin: 0;
}

div:empty {
  /* Empty divs */
  display: none;
}

/* Negation */
button:not(.primary) {
  background: #6b7280;
}

li:not(:last-child) {
  margin-bottom: 8px;
}

/* Target */
:target {
  /* Element with ID matching URL hash */
  background: #fef3c7;
  border: 2px solid #f59e0b;
}

/* Root */
:root {
  /* HTML element (for variables) */
  --primary-color: #3b82f6;
}

/* Other useful pseudo-classes */
:enabled { }
:checked { }
:indeterminate { }
:default { }
:read-only { }
:read-write { }
:placeholder-shown { }
:in-range { }
:out-of-range { }`}),e.jsx(C,{title:"Pseudo-class Demos",children:e.jsxs("div",{className:"space-y-6",children:[e.jsx("style",{children:`
              .pseudo-demo .hover-demo {
                background: #3b82f6;
                color: white;
                padding: 12px 24px;
                border: none;
                border-radius: 6px;
                cursor: pointer;
                transition: all 0.2s;
              }
              .pseudo-demo .hover-demo:hover {
                background: #1e40af;
                transform: translateY(-2px);
                box-shadow: 0 4px 12px rgba(59, 130, 246, 0.4);
              }
              .pseudo-demo .hover-demo:active {
                transform: translateY(0);
              }
              .pseudo-demo .focus-demo {
                padding: 8px 12px;
                border: 2px solid #d1d5db;
                border-radius: 4px;
                width: 100%;
              }
              .pseudo-demo .focus-demo:focus {
                outline: none;
                border-color: #3b82f6;
                box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.2);
              }
              .pseudo-demo ul li {
                padding: 12px;
                border-bottom: 1px solid #e5e7eb;
              }
              .dark .pseudo-demo ul li {
                border-color: #374151;
              }
              .pseudo-demo ul li:first-child {
                background: #dbeafe;
                font-weight: bold;
              }
              .dark .pseudo-demo ul li:first-child {
                background: #1e3a5f;
              }
              .pseudo-demo ul li:last-child {
                border-bottom: none;
                background: #dcfce7;
              }
              .dark .pseudo-demo ul li:last-child {
                background: #14532d;
              }
              .pseudo-demo ul li:nth-child(even) {
                background: #f3f4f6;
              }
              .dark .pseudo-demo ul li:nth-child(even) {
                background: #1f2937;
              }
            `}),e.jsxs("div",{className:"pseudo-demo",children:[e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 dark:text-zinc-300",children:":hover and :active"}),e.jsx("button",{className:"hover-demo",children:"Hover Over Me!"}),e.jsx("p",{className:"text-xs text-zinc-600 dark:text-zinc-400 mt-2",children:"Hover changes color, click shows active state"})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 dark:text-zinc-300",children:":focus"}),e.jsx("input",{type:"text",className:"focus-demo",placeholder:"Click to focus - watch the blue outline"})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 dark:text-zinc-300",children:":first-child, :last-child, :nth-child"}),e.jsxs("ul",{className:"bg-white dark:bg-zinc-800 rounded-lg overflow-hidden border border-zinc-200 dark:border-zinc-700",children:[e.jsx("li",{className:"dark:text-zinc-200",children:"First item (blue background)"}),e.jsx("li",{className:"dark:text-zinc-300",children:"Second item (gray, even)"}),e.jsx("li",{className:"dark:text-zinc-300",children:"Third item (white, odd)"}),e.jsx("li",{className:"dark:text-zinc-300",children:"Fourth item (gray, even)"}),e.jsx("li",{className:"dark:text-zinc-200",children:"Last item (green background)"})]})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 dark:text-zinc-300",children:"Form Pseudo-classes"}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("style",{children:`
                    .pseudo-demo .valid-demo:valid {
                      border-color: #10b981;
                    }
                    .pseudo-demo .valid-demo:invalid {
                      border-color: #ef4444;
                    }
                  `}),e.jsx("input",{type:"email",className:"focus-demo valid-demo",placeholder:"Email (green when valid, red when invalid)"}),e.jsx("input",{type:"text",className:"focus-demo",disabled:!0,placeholder:"Disabled input",style:{opacity:.5,cursor:"not-allowed"}})]})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 mt-4",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-4",children:[e.jsx("h4",{className:"font-semibold text-blue-900 dark:text-blue-300 mb-2",children:"Interactive"}),e.jsxs("ul",{className:"text-sm space-y-1 text-zinc-700 dark:text-zinc-300",children:[e.jsx("li",{children:":hover"}),e.jsx("li",{children:":focus"}),e.jsx("li",{children:":active"}),e.jsx("li",{children:":visited"})]})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-lg p-4",children:[e.jsx("h4",{className:"font-semibold text-green-900 dark:text-green-300 mb-2",children:"Structural"}),e.jsxs("ul",{className:"text-sm space-y-1 text-zinc-700 dark:text-zinc-300",children:[e.jsx("li",{children:":first-child"}),e.jsx("li",{children:":last-child"}),e.jsx("li",{children:":nth-child(n)"}),e.jsx("li",{children:":only-child"})]})]}),e.jsxs("div",{className:"bg-purple-50 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-800 rounded-lg p-4",children:[e.jsx("h4",{className:"font-semibold text-purple-900 dark:text-purple-300 mb-2",children:"Form States"}),e.jsxs("ul",{className:"text-sm space-y-1 text-zinc-700 dark:text-zinc-300",children:[e.jsx("li",{children:":disabled"}),e.jsx("li",{children:":checked"}),e.jsx("li",{children:":valid"}),e.jsx("li",{children:":invalid"})]})]})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"12. Pseudo-element Selectors"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Style specific parts of an element or create virtual elements. Use :: (double colon) syntax."}),e.jsx(w,{title:"Most Used Pseudo-element Selectors",code:`/* ::before and ::after (most common) */
.button::before {
  content: "→ ";
  /* Must have content property! */
}

.quote::before {
  content: """;
  font-size: 48px;
  color: #3b82f6;
  line-height: 0;
}

.quote::after {
  content: """;
}

/* Decorative elements */
.card::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 4px;
  height: 100%;
  background: #3b82f6;
}

/* Icons with Unicode */
.success::before {
  content: "✓ ";
  color: #10b981;
  font-weight: bold;
}

.link::after {
  content: " ↗";
  font-size: 12px;
}

/* ::first-line */
p::first-line {
  font-weight: bold;
  font-size: 1.2em;
  color: #1e40af;
  /* First line only */
}

/* ::first-letter (drop cap) */
p::first-letter {
  font-size: 3em;
  font-weight: bold;
  float: left;
  margin-right: 8px;
  line-height: 1;
  color: #3b82f6;
}

/* ::selection (text highlight) */
::selection {
  background: #3b82f6;
  color: white;
}

::-moz-selection {
  /* Firefox */
  background: #3b82f6;
  color: white;
}

/* ::placeholder */
input::placeholder {
  color: #9ca3af;
  font-style: italic;
}

/* ::marker (list markers) */
li::marker {
  color: #3b82f6;
  font-size: 1.2em;
}

/* Common patterns */

/* Clearfix */
.clearfix::after {
  content: "";
  display: table;
  clear: both;
}

/* Tooltips */
.tooltip::after {
  content: attr(data-tooltip);
  position: absolute;
  background: #1f2937;
  color: white;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  white-space: nowrap;
}

/* Arrows */
.arrow-right::after {
  content: "";
  position: absolute;
  border: solid #3b82f6;
  border-width: 0 2px 2px 0;
  padding: 3px;
  transform: rotate(-45deg);
}

/* Overlays */
.overlay::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
}

/* Required marker */
.required::after {
  content: " *";
  color: #ef4444;
}

/* External link indicator */
a[href^="http"]::after {
  content: " ⤴";
  font-size: 0.8em;
}`}),e.jsx(C,{title:"Pseudo-element Demos",children:e.jsxs("div",{className:"space-y-6",children:[e.jsx("style",{children:`
              .pseudo-elem-demo .before-after-demo::before {
                content: "→ ";
                color: #3b82f6;
                font-weight: bold;
              }
              .pseudo-elem-demo .before-after-demo::after {
                content: " ✓";
                color: #10b981;
                font-weight: bold;
              }
              .pseudo-elem-demo .quote-demo {
                position: relative;
                padding: 20px;
                background: #f3f4f6;
                border-left: 4px solid #3b82f6;
                font-style: italic;
              }
              .dark .pseudo-elem-demo .quote-demo {
                background: #1f2937;
              }
              .pseudo-elem-demo .quote-demo::before {
                content: """;
                position: absolute;
                top: 10px;
                left: 10px;
                font-size: 48px;
                color: #3b82f6;
                line-height: 0;
              }
              .pseudo-elem-demo .first-letter-demo::first-letter {
                font-size: 3em;
                font-weight: bold;
                float: left;
                margin-right: 8px;
                line-height: 0.8;
                color: #3b82f6;
              }
              .pseudo-elem-demo .first-line-demo::first-line {
                font-weight: bold;
                color: #1e40af;
              }
              .dark .pseudo-elem-demo .first-line-demo::first-line {
                color: #93c5fd;
              }
              .pseudo-elem-demo .selection-demo::selection {
                background: #3b82f6;
                color: white;
              }
              .pseudo-elem-demo .marker-demo li::marker {
                color: #3b82f6;
                font-size: 1.5em;
              }
            `}),e.jsxs("div",{className:"pseudo-elem-demo",children:[e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 dark:text-zinc-300",children:"::before and ::after"}),e.jsx("div",{className:"bg-white dark:bg-zinc-800 p-4 rounded-lg border border-zinc-200 dark:border-zinc-700",children:e.jsx("p",{className:"before-after-demo dark:text-zinc-300",children:"This text has an arrow before and checkmark after"})})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 dark:text-zinc-300",children:"Decorative Quote (::before)"}),e.jsx("blockquote",{className:"quote-demo dark:text-zinc-300",children:"Pseudo-elements allow you to style specific parts of an element and create decorative effects without extra HTML."})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 dark:text-zinc-300",children:"::first-letter (Drop Cap)"}),e.jsx("p",{className:"first-letter-demo bg-white dark:bg-zinc-800 p-4 rounded-lg dark:text-zinc-300",children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Notice how the first letter is much larger and styled differently."})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 dark:text-zinc-300",children:"::first-line"}),e.jsx("p",{className:"first-line-demo bg-white dark:bg-zinc-800 p-4 rounded-lg dark:text-zinc-300",children:"The first line of this paragraph is bold and blue. The rest of the text maintains normal styling. This is useful for highlighting the opening line of articles or sections."})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 dark:text-zinc-300",children:"::selection"}),e.jsx("p",{className:"selection-demo bg-white dark:bg-zinc-800 p-4 rounded-lg dark:text-zinc-300",children:"Try selecting this text! The selection highlight is customized to be blue with white text."})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 dark:text-zinc-300",children:"::marker"}),e.jsxs("ul",{className:"marker-demo list-disc list-inside bg-white dark:bg-zinc-800 p-4 rounded-lg",children:[e.jsx("li",{className:"dark:text-zinc-300",children:"Custom blue markers"}),e.jsx("li",{className:"dark:text-zinc-300",children:"Larger than normal"}),e.jsx("li",{className:"dark:text-zinc-300",children:"Styled with ::marker"})]})]})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 mt-4",children:[e.jsxs("div",{className:"bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800 rounded-lg p-4",children:[e.jsx("h4",{className:"font-semibold text-indigo-900 dark:text-indigo-300 mb-3",children:"Content Pseudo-elements"}),e.jsxs("ul",{className:"text-sm space-y-1 text-zinc-700 dark:text-zinc-300",children:[e.jsxs("li",{children:[e.jsx("code",{className:"bg-indigo-100 dark:bg-indigo-900 px-2 py-1 rounded",children:"::before"})," - Insert before content"]}),e.jsxs("li",{children:[e.jsx("code",{className:"bg-indigo-100 dark:bg-indigo-900 px-2 py-1 rounded",children:"::after"})," - Insert after content"]}),e.jsxs("li",{children:[e.jsx("code",{className:"bg-indigo-100 dark:bg-indigo-900 px-2 py-1 rounded",children:"::first-letter"})," - Style first letter"]}),e.jsxs("li",{children:[e.jsx("code",{className:"bg-indigo-100 dark:bg-indigo-900 px-2 py-1 rounded",children:"::first-line"})," - Style first line"]})]})]}),e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-4",children:[e.jsx("h4",{className:"font-semibold text-blue-900 dark:text-blue-300 mb-3",children:"Other Pseudo-elements"}),e.jsxs("ul",{className:"text-sm space-y-1 text-zinc-700 dark:text-zinc-300",children:[e.jsxs("li",{children:[e.jsx("code",{className:"bg-blue-100 dark:bg-blue-900 px-2 py-1 rounded",children:"::selection"})," - Text selection style"]}),e.jsxs("li",{children:[e.jsx("code",{className:"bg-blue-100 dark:bg-blue-900 px-2 py-1 rounded",children:"::placeholder"})," - Input placeholder"]}),e.jsxs("li",{children:[e.jsx("code",{className:"bg-blue-100 dark:bg-blue-900 px-2 py-1 rounded",children:"::marker"})," - List item markers"]}),e.jsxs("li",{children:[e.jsx("code",{className:"bg-blue-100 dark:bg-blue-900 px-2 py-1 rounded",children:"::backdrop"})," - Dialog backdrop"]})]})]})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Selector Specificity"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"When multiple selectors target the same element, specificity determines which styles apply."}),e.jsx(w,{title:"Specificity Calculation",code:`/* Specificity: (inline, IDs, classes, elements) */

/* 0,0,0,1 - Element */
p {
  color: black;
}

/* 0,0,1,0 - Class */
.text {
  color: blue;  /* Wins over element */
}

/* 0,1,0,0 - ID */
#heading {
  color: red;  /* Wins over class */
}

/* Inline style (highest specificity) */
<p style="color: green;">  /* Wins over everything */

/* Combining selectors adds specificity */
div p {            /* 0,0,0,2 */
  color: gray;
}

.container p {     /* 0,0,1,1 */
  color: blue;     /* Wins! */
}

#main p {          /* 0,1,0,1 */
  color: red;      /* Wins! */
}

/* Complex example */
div.container p.text {     /* 0,0,2,2 */
  color: blue;
}

#main div p {              /* 0,1,0,2 */
  color: red;              /* Wins! ID beats classes */
}

/* !important (override everything - use sparingly!) */
p {
  color: purple !important;  /* Highest priority */
}

/* Specificity ranking */
/* 1. !important */
/* 2. Inline styles */
/* 3. ID selectors */
/* 4. Class selectors, attributes, pseudo-classes */
/* 5. Element selectors, pseudo-elements */
/* 6. Universal selector (*) */

/* Best practices */
/* - Keep specificity low for maintainability */
/* - Avoid !important */
/* - Use classes over IDs for styling */
/* - Don't use inline styles */`}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-950/30 dark:to-orange-950/30 border border-red-200 dark:border-red-800 rounded-lg p-6",children:[e.jsx("h4",{className:"font-semibold text-red-900 dark:text-red-300 mb-4",children:"Specificity Hierarchy"}),e.jsxs("div",{className:"space-y-3 text-sm",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"bg-red-600 text-white px-3 py-1 rounded font-bold",children:"1000"}),e.jsx("span",{className:"dark:text-zinc-300",children:"Inline styles"})]}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"bg-orange-600 text-white px-3 py-1 rounded font-bold",children:"100"}),e.jsx("span",{className:"dark:text-zinc-300",children:"ID selectors"})]}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"bg-yellow-600 text-white px-3 py-1 rounded font-bold",children:"10"}),e.jsx("span",{className:"dark:text-zinc-300",children:"Classes, attributes, pseudo-classes"})]}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"bg-green-600 text-white px-3 py-1 rounded font-bold",children:"1"}),e.jsx("span",{className:"dark:text-zinc-300",children:"Elements, pseudo-elements"})]}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"bg-gray-600 text-white px-3 py-1 rounded font-bold",children:"0"}),e.jsx("span",{className:"dark:text-zinc-300",children:"Universal (*)"})]})]})]}),e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-6",children:[e.jsx("h4",{className:"font-semibold text-blue-900 dark:text-blue-300 mb-4",children:"Specificity Examples"}),e.jsxs("div",{className:"space-y-2 text-sm font-mono text-zinc-700 dark:text-zinc-300",children:[e.jsxs("div",{children:["p → ",e.jsx("span",{className:"text-blue-600 dark:text-blue-400",children:"0,0,0,1"})]}),e.jsxs("div",{children:[".class → ",e.jsx("span",{className:"text-blue-600 dark:text-blue-400",children:"0,0,1,0"})]}),e.jsxs("div",{children:["#id → ",e.jsx("span",{className:"text-blue-600 dark:text-blue-400",children:"0,1,0,0"})]}),e.jsxs("div",{children:["div p → ",e.jsx("span",{className:"text-blue-600 dark:text-blue-400",children:"0,0,0,2"})]}),e.jsxs("div",{children:[".class p → ",e.jsx("span",{className:"text-blue-600 dark:text-blue-400",children:"0,0,1,1"})]}),e.jsxs("div",{children:["#id p → ",e.jsx("span",{className:"text-blue-600 dark:text-blue-400",children:"0,1,0,1"})]}),e.jsxs("div",{children:["div.class p → ",e.jsx("span",{className:"text-blue-600 dark:text-blue-400",children:"0,0,1,2"})]}),e.jsxs("div",{children:["#id .class p → ",e.jsx("span",{className:"text-blue-600 dark:text-blue-400",children:"0,1,1,1"})]})]})]})]})]}),e.jsx(G,{type:"success",title:"Selector Best Practices",children:e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Use classes for styling"})," - Most flexible and reusable"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Keep specificity low"})," - Easier to override and maintain"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Avoid IDs for styling"})," - Too specific, use for JavaScript"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Don't use !important"})," - Makes CSS hard to maintain"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Use descendant selectors carefully"})," - Can be slow on large DOMs"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Prefer child > over descendant"})," - More specific, better performance"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Name classes semantically"})," - .button not .blue-bg"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Group related selectors"})," - Reduces repetition"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Use attribute selectors for forms"})," - Clean and specific"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Remember LVHA order"})," - :link :visited :hover :active for links"]})]})})]})}function kg(){const[i,l]=M.useState("#3498db");return e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4",children:"CSS Colors"}),e.jsx("p",{className:"text-lg text-zinc-600 dark:text-zinc-400",children:"Learn all the different ways to define and use colors in CSS, from basic names to advanced transparency."})]}),e.jsx(G,{type:"info",title:"Understanding Color in CSS",children:"CSS provides multiple ways to specify colors: named colors, hexadecimal, RGB, RGBA, HSL, and HSLA. Each method has its own advantages depending on your use case and desired level of control."}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Named Colors"}),e.jsxs("div",{className:"bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-950/30 dark:to-pink-950/30 border border-purple-200 dark:border-purple-800 rounded-xl p-6 mb-6",children:[e.jsx("h3",{className:"text-xl font-semibold text-purple-900 dark:text-purple-300 mb-3",children:"Definition"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 leading-relaxed",children:["CSS supports ",e.jsx("strong",{className:"text-purple-700 dark:text-purple-400",children:"140 standard named colors"})," - predefined keywords you can use directly without codes or values. While convenient and readable, they offer limited color choices compared to other methods."]})]}),e.jsx(w,{title:"Using Named Colors",code:`.red-text { 
  color: red; 
}

.blue-background { 
  background-color: blue; 
}

.green-border { 
  border: 2px solid green; 
}

.coral-heading {
  color: coral;
  background-color: lightcyan;
}`}),e.jsx(C,{title:"Popular Named Colors",children:e.jsx("div",{className:"grid grid-cols-2 md:grid-cols-4 gap-3",children:[{name:"red",color:"red"},{name:"blue",color:"blue"},{name:"green",color:"green"},{name:"yellow",color:"yellow"},{name:"purple",color:"purple"},{name:"orange",color:"orange"},{name:"pink",color:"pink"},{name:"teal",color:"teal"},{name:"navy",color:"navy"},{name:"maroon",color:"maroon"},{name:"olive",color:"olive"},{name:"coral",color:"coral"},{name:"crimson",color:"crimson"},{name:"gold",color:"gold"},{name:"indigo",color:"indigo"},{name:"tomato",color:"tomato"}].map(({name:o,color:m})=>e.jsxs("div",{className:"text-center group",children:[e.jsx("div",{className:"h-20 rounded-lg border-2 border-zinc-300 dark:border-zinc-600 mb-2 shadow-md group-hover:scale-105 transition-transform cursor-pointer",style:{backgroundColor:m},title:m}),e.jsx("p",{className:"text-sm font-mono text-zinc-700 dark:text-zinc-300",children:o})]},o))})}),e.jsx(G,{type:"tip",title:"When to Use Named Colors",children:"Named colors are great for quick prototypes, learning, and when you need basic, universally recognized colors. For production designs with specific brand colors, use hex or RGB values instead."})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"HEX Colors (Hexadecimal)"}),e.jsxs("div",{className:"bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-950/30 dark:to-cyan-950/30 border border-blue-200 dark:border-blue-800 rounded-xl p-6 mb-6",children:[e.jsx("h3",{className:"text-xl font-semibold text-blue-900 dark:text-blue-300 mb-3",children:"Definition"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 leading-relaxed mb-4",children:[e.jsx("strong",{className:"text-blue-700 dark:text-blue-400",children:"HEX (hexadecimal)"})," colors use a 6-digit code representing Red, Green, and Blue values. Format: ",e.jsx("code",{className:"bg-blue-100 dark:bg-blue-900 px-2 py-1 rounded",children:"#RRGGBB"})]}),e.jsxs("div",{className:"bg-white dark:bg-zinc-800 rounded-lg p-4 border border-blue-200 dark:border-blue-700",children:[e.jsxs("p",{className:"font-mono text-sm mb-2 dark:text-zinc-100",children:[e.jsx("span",{className:"text-red-500",children:"#FF"}),e.jsx("span",{className:"text-green-500",children:"00"}),e.jsx("span",{className:"text-blue-500",children:"00"}),e.jsx("span",{className:"ml-4 text-zinc-600 dark:text-zinc-400",children:"= Red"})]}),e.jsxs("p",{className:"font-mono text-sm mb-2 dark:text-zinc-100",children:[e.jsx("span",{className:"text-red-500",children:"#00"}),e.jsx("span",{className:"text-green-500",children:"FF"}),e.jsx("span",{className:"text-blue-500",children:"00"}),e.jsx("span",{className:"ml-4 text-zinc-600 dark:text-zinc-400",children:"= Green"})]}),e.jsxs("p",{className:"font-mono text-sm dark:text-zinc-100",children:[e.jsx("span",{className:"text-red-500",children:"#00"}),e.jsx("span",{className:"text-green-500",children:"00"}),e.jsx("span",{className:"text-blue-500",children:"FF"}),e.jsx("span",{className:"ml-4 text-zinc-600 dark:text-zinc-400",children:"= Blue"})]})]})]}),e.jsx(w,{title:"HEX Color Examples",code:`/* Full hex format (6 digits) */
.primary { 
  color: #3498db;  /* Blue */
}

.success { 
  background-color: #2ecc71;  /* Green */
}

.danger { 
  border-color: #e74c3c;  /* Red */
}

/* Shorthand hex (3 digits - when pairs are identical) */
.white { color: #fff; }    /* Same as #ffffff */
.black { color: #000; }    /* Same as #000000 */
.red { color: #f00; }      /* Same as #ff0000 */
.gray { color: #888; }     /* Same as #888888 */

/* With transparency (8 digits - #RRGGBBAA) */
.semi-transparent {
  background-color: #3498db80;  /* 50% opacity */
}`}),e.jsx(C,{title:"HEX Colors Palette",children:e.jsx("div",{className:"grid grid-cols-2 md:grid-cols-3 gap-4",children:[{name:"#3498db",color:"#3498db",label:"Modern Blue"},{name:"#2ecc71",color:"#2ecc71",label:"Success Green"},{name:"#e74c3c",color:"#e74c3c",label:"Alert Red"},{name:"#f39c12",color:"#f39c12",label:"Warning Orange"},{name:"#9b59b6",color:"#9b59b6",label:"Royal Purple"},{name:"#1abc9c",color:"#1abc9c",label:"Turquoise"}].map(({name:o,color:m,label:c})=>e.jsxs("div",{className:"bg-white dark:bg-zinc-800 rounded-lg p-4 border border-zinc-200 dark:border-zinc-700 hover:shadow-lg transition-shadow",children:[e.jsx("div",{className:"h-24 rounded-lg mb-3 shadow-inner",style:{backgroundColor:m}}),e.jsx("p",{className:"font-mono text-sm font-semibold text-zinc-700 dark:text-zinc-300",children:o}),e.jsx("p",{className:"text-xs text-zinc-500 dark:text-zinc-500",children:c})]},o))})})]})]})}function wg(){return e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4",children:"CSS Background"}),e.jsx("p",{className:"text-lg text-zinc-600 dark:text-zinc-400",children:"Master background properties to create beautiful and engaging designs with colors, images, and gradients."})]}),e.jsx(G,{type:"info",title:"Background Properties Overview",children:"CSS background properties allow you to control the background of elements including colors, images, gradients, position, size, and repeat patterns. These properties are essential for creating visually appealing web designs."}),e.jsxs("div",{className:"bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-950/30 dark:to-pink-950/30 border border-purple-200 dark:border-purple-800 rounded-xl p-6",children:[e.jsx("h3",{className:"text-xl font-semibold text-purple-900 dark:text-purple-300 mb-3",children:"Definition"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 leading-relaxed",children:[e.jsx("strong",{className:"text-purple-700 dark:text-purple-400",children:"Background properties"})," control the visual appearance behind an element's content. You can use solid colors, images, gradients, or combinations to create stunning visual effects. All background properties are",e.jsx("strong",{children:" non-inherited"}),", meaning they don't cascade to child elements."]})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Background Color"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:["The ",e.jsx("code",{className:"bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded",children:"background-color"})," property sets the background color of an element. It accepts color names, hex codes, RGB, RGBA, HSL, and HSLA values."]}),e.jsx(w,{title:"Background Color Examples",code:`.box {
  background-color: #3498db;
}

.transparent {
  background-color: transparent;
}

.with-opacity {
  background-color: rgba(52, 152, 219, 0.5);
}

.gradient-background {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}`}),e.jsx(C,{title:"Background Color Demonstrations",children:e.jsxs("div",{className:"grid md:grid-cols-3 gap-4",children:[e.jsx("div",{className:"h-24 rounded-lg flex items-center justify-center text-white font-semibold shadow-lg",style:{backgroundColor:"#3498db"},children:"Solid Color"}),e.jsx("div",{className:"h-24 rounded-lg flex items-center justify-center border-2 border-zinc-300 dark:border-zinc-600 font-semibold dark:text-zinc-300",style:{backgroundColor:"transparent"},children:"Transparent"}),e.jsx("div",{className:"h-24 rounded-lg flex items-center justify-center text-white font-semibold shadow-lg",style:{backgroundColor:"rgba(52, 152, 219, 0.5)"},children:"With Opacity (50%)"})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Background Image"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:["The ",e.jsx("code",{className:"bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded",children:"background-image"})," property sets one or more background images for an element. It accepts URLs to images, gradients, and other CSS functions."]}),e.jsx(w,{title:"Background Image Examples",code:`.hero {
  background-image: url('hero-image.jpg');
}

.gradient {
  background-image: linear-gradient(to right, #3498db, #2ecc71);
}

.multiple {
  background-image: 
    url('pattern.png'),
    linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3));
}`}),e.jsx(C,{title:"Background Image Demonstrations",children:e.jsxs("div",{className:"space-y-4",children:[e.jsx("div",{className:"h-32 rounded-lg flex items-center justify-center text-white font-semibold text-xl",style:{backgroundImage:"linear-gradient(to right, #3498db, #2ecc71)"},children:"Linear Gradient"}),e.jsx("div",{className:"h-32 rounded-lg flex items-center justify-center text-white font-semibold text-xl",style:{backgroundImage:"linear-gradient(135deg, #667eea 0%, #764ba2 100%)"},children:"Diagonal Gradient"}),e.jsx("div",{className:"h-32 rounded-lg flex items-center justify-center text-white font-semibold text-xl",style:{backgroundImage:"radial-gradient(circle, #f093fb 0%, #f5576c 100%)"},children:"Radial Gradient"})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Background Repeat"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:["The ",e.jsx("code",{className:"bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded",children:"background-repeat"})," property controls how background images are repeated. It can be set to repeat in both directions, horizontally, vertically, or not at all."]}),e.jsx(w,{title:"Background Repeat Examples",code:`.repeat {
  background-repeat: repeat;        /* Default - repeats both directions */
}

.no-repeat {
  background-repeat: no-repeat;     /* Shows once */
}

.repeat-x {
  background-repeat: repeat-x;      /* Repeats horizontally */
}

.repeat-y {
  background-repeat: repeat-y;      /* Repeats vertically */
}

.space {
  background-repeat: space;         /* Repeats with spacing */
}

.round {
  background-repeat: round;         /* Repeats and scales to fit */
}`}),e.jsx(C,{title:"Background Repeat Demonstrations",children:e.jsx("div",{className:"grid md:grid-cols-2 gap-4",children:[{name:"no-repeat",value:"no-repeat"},{name:"repeat-x",value:"repeat-x"},{name:"repeat-y",value:"repeat-y"},{name:"repeat",value:"repeat"}].map(({name:i,value:l})=>e.jsxs("div",{className:"border border-zinc-300 dark:border-zinc-600 rounded-lg overflow-hidden",children:[e.jsx("div",{className:"bg-zinc-100 px-3 py-2 text-sm font-medium",children:i}),e.jsx("div",{className:"h-40",style:{backgroundImage:"radial-gradient(circle, #3498db 2px, transparent 2px)",backgroundSize:"20px 20px",backgroundRepeat:l,backgroundPosition:"top left"}})]},i))})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Background Position"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:["The ",e.jsx("code",{className:"bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded",children:"background-position"})," property sets the starting position of a background image. It can be specified using keywords, percentages, or pixel values."]}),e.jsx(w,{title:"Background Position Examples",code:`.top-left {
  background-position: top left;
  background-position: 0% 0%;        /* Same as above */
}

.center {
  background-position: center;
  background-position: 50% 50%;      /* Same as above */
}

.bottom-right {
  background-position: bottom right;
  background-position: 100% 100%;    /* Same as above */
}

.custom {
  background-position: 20px 50px;    /* 20px from left, 50px from top */
}`}),e.jsx(C,{title:"Background Position Demonstrations",children:e.jsx("div",{className:"grid grid-cols-3 gap-3",children:[{name:"top left",value:"top left"},{name:"top center",value:"top center"},{name:"top right",value:"top right"},{name:"center left",value:"center left"},{name:"center",value:"center"},{name:"center right",value:"center right"},{name:"bottom left",value:"bottom left"},{name:"bottom center",value:"bottom center"},{name:"bottom right",value:"bottom right"}].map(({name:i,value:l})=>e.jsxs("div",{className:"border border-zinc-300 dark:border-zinc-600 rounded overflow-hidden",children:[e.jsx("div",{className:"bg-zinc-100 px-2 py-1 text-xs font-medium text-center",children:i}),e.jsx("div",{className:"h-24 bg-zinc-50",style:{backgroundImage:"radial-gradient(circle, #3498db 8px, #2ecc71 8px, #2ecc71 12px, transparent 12px)",backgroundRepeat:"no-repeat",backgroundPosition:l}})]},i))})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Background Size"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:["The ",e.jsx("code",{className:"bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded",children:"background-size"})," property specifies the size of background images. It can be set to auto, cover, contain, or specific dimensions."]}),e.jsx(w,{title:"Background Size Examples",code:`.auto {
  background-size: auto;            /* Original size */
}

.cover {
  background-size: cover;           /* Cover entire area, may crop */
}

.contain {
  background-size: contain;         /* Fit inside area, may show gaps */
}

.custom {
  background-size: 50% 50%;         /* Width and height */
  background-size: 200px 100px;     /* Specific dimensions */
}`}),e.jsx(C,{title:"Background Size Demonstrations",children:e.jsx("div",{className:"grid md:grid-cols-3 gap-4",children:[{name:"auto",value:"auto"},{name:"cover",value:"cover"},{name:"contain",value:"contain"}].map(({name:i,value:l})=>e.jsxs("div",{className:"text-center",children:[e.jsx("div",{className:"h-40 rounded-lg border border-zinc-300 dark:border-zinc-600 mb-2",style:{backgroundImage:"linear-gradient(45deg, #3498db 25%, transparent 25%, transparent 75%, #3498db 75%, #3498db), linear-gradient(45deg, #3498db 25%, transparent 25%, transparent 75%, #3498db 75%, #3498db)",backgroundSize:l==="auto"?"20px 20px":l,backgroundPosition:"0 0, 10px 10px",backgroundColor:"#ecf0f1"}}),e.jsx("p",{className:"text-sm font-medium",children:i})]},i))})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Background Attachment"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:["The ",e.jsx("code",{className:"bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded",children:"background-attachment"})," property determines whether a background image scrolls with the page or stays fixed. It can be set to scroll, fixed, or local."]}),e.jsx(w,{title:"Background Attachment Examples",code:`.scroll {
  background-attachment: scroll;    /* Default - scrolls with element */
}

.fixed {
  background-attachment: fixed;     /* Fixed relative to viewport */
}

.local {
  background-attachment: local;     /* Scrolls with element's content */
}

/* Parallax effect */
.parallax {
  background-image: url('bg.jpg');
  background-attachment: fixed;
  background-position: center;
  background-size: cover;
}`}),e.jsx(C,{title:"Background Attachment Demonstrations",children:e.jsxs("div",{className:"space-y-4",children:[e.jsx("div",{className:"h-32 overflow-y-scroll border border-zinc-300 dark:border-zinc-600 rounded-lg",style:{backgroundImage:"linear-gradient(to bottom, #3498db, #2ecc71)",backgroundAttachment:"scroll"},children:e.jsxs("div",{className:"h-64 p-4 text-white",children:[e.jsx("p",{className:"font-semibold mb-2",children:"background-attachment: scroll"}),e.jsx("p",{className:"text-sm",children:"Scroll this box. The background scrolls with the content."})]})}),e.jsxs("div",{className:"h-32 overflow-y-scroll border border-zinc-300 dark:border-zinc-600 rounded-lg relative",style:{backgroundColor:"#ecf0f1"},children:[e.jsx("div",{className:"absolute inset-0",style:{backgroundImage:"linear-gradient(to bottom, #3498db, #2ecc71)",backgroundAttachment:"local"}}),e.jsxs("div",{className:"relative h-64 p-4 text-white",children:[e.jsx("p",{className:"font-semibold mb-2",children:"background-attachment: local"}),e.jsx("p",{className:"text-sm",children:"Scroll this box. The background stays fixed to the content."})]})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Multiple Backgrounds"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"CSS allows you to add multiple background images to an element, separated by commas. Each background can have its own properties for position, size, repeat, and attachment."}),e.jsx(w,{title:"Multiple Backgrounds Examples",code:`.multi-bg {
  background-image:
    url('pattern.png'),
    linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.7)),
    url('photo.jpg');
  background-position:
    top left,
    center,
    center;
  background-repeat:
    repeat,
    no-repeat,
    no-repeat;
  background-size:
    50px 50px,
    cover,
    cover;
}

/* Shorthand for multiple backgrounds */
.layered {
  background:
    url('top.png') top left / 100px 100px no-repeat,
    linear-gradient(45deg, #3498db, #2ecc71);
}`}),e.jsx(C,{title:"Multiple Backgrounds Demonstrations",children:e.jsxs("div",{className:"space-y-4",children:[e.jsx("div",{className:"h-48 rounded-lg flex items-center justify-center text-white text-xl font-semibold",style:{backgroundImage:"linear-gradient(135deg, rgba(52,152,219,0.9), rgba(46,204,113,0.9)), repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,.1) 10px, rgba(255,255,255,.1) 20px)"},children:"Layered Backgrounds"}),e.jsx("div",{className:"h-48 rounded-lg flex items-center justify-center text-white text-xl font-semibold",style:{backgroundImage:"radial-gradient(circle at 20% 50%, rgba(255,255,255,0.3) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(255,255,255,0.3) 0%, transparent 50%), linear-gradient(to bottom right, #667eea, #764ba2)"},children:"Multiple Gradients"})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Background Shorthand Property"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:["The ",e.jsx("code",{className:"bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded",children:"background"})," property is a shorthand for setting all background properties at once. It can include color, image, position, size, repeat, and attachment."]}),e.jsx(w,{title:"Background Shorthand Examples",code:`/* Order: color image position/size repeat attachment */
.shorthand {
  background: #3498db url('bg.jpg') center/cover no-repeat fixed;
}

/* Multiple values */
.element {
  background: 
    linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)),
    url('image.jpg') center/cover no-repeat;
}

/* Separate properties (same result) */
.element-long {
  background-color: #3498db;
  background-image: url('bg.jpg');
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
  background-attachment: fixed;
}`}),e.jsx(C,{title:"Background Shorthand Demonstrations",children:e.jsxs("div",{className:"space-y-3",children:[e.jsx("div",{className:"h-24 rounded-lg flex items-center justify-center text-white font-semibold",style:{background:"#e74c3c"},children:"background: #e74c3c;"}),e.jsx("div",{className:"h-24 rounded-lg flex items-center justify-center text-white font-semibold",style:{background:"linear-gradient(45deg, #3498db, #2ecc71) center/cover no-repeat"},children:"background: linear-gradient(45deg, #3498db, #2ecc71)"}),e.jsx("div",{className:"h-24 rounded-lg flex items-center justify-center text-white font-semibold",style:{background:"repeating-linear-gradient(45deg, #606dbc, #606dbc 10px, #465298 10px, #465298 20px)"},children:"Repeating Pattern"})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Practical Background Examples"}),e.jsx(w,{title:"Hero Section with Overlay",code:`.hero {
  background: 
    linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.7)),
    url('hero-image.jpg') center/cover no-repeat fixed;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  text-align: center;
}`}),e.jsx(C,{title:"Hero Section Demo",children:e.jsx("div",{className:"h-64 rounded-lg flex items-center justify-center text-white",style:{background:"linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.7)), linear-gradient(135deg, #667eea 0%, #764ba2 100%)",backgroundSize:"cover",backgroundPosition:"center"},children:e.jsxs("div",{className:"text-center",children:[e.jsx("h2",{className:"text-4xl font-bold mb-4",children:"Welcome to Our Site"}),e.jsx("p",{className:"text-lg mb-6",children:"Beautiful backgrounds make great first impressions"}),e.jsx("button",{className:"bg-white text-purple-600 px-6 py-3 rounded-lg font-semibold hover:bg-purple-50 transition-colors",children:"Get Started"})]})})}),e.jsx(w,{title:"Card with Gradient",code:`.card-gradient {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 12px;
  padding: 30px;
  color: white;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
}`}),e.jsx(C,{title:"Gradient Card Demo",children:e.jsxs("div",{className:"grid md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"rounded-xl p-8 text-white shadow-xl",style:{background:"linear-gradient(135deg, #667eea 0%, #764ba2 100%)"},children:[e.jsx("h3",{className:"text-2xl font-bold mb-2",children:"Purple Dream"}),e.jsx("p",{children:"A beautiful gradient card with shadows."})]}),e.jsxs("div",{className:"rounded-xl p-8 text-white shadow-xl",style:{background:"linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"},children:[e.jsx("h3",{className:"text-2xl font-bold mb-2",children:"Pink Sunset"}),e.jsx("p",{children:"Another stunning gradient combination."})]})]})})]})]})}function zg(){return e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4",children:"CSS Borders"}),e.jsx("p",{className:"text-lg text-zinc-600 dark:text-zinc-400",children:"Learn how to create and style borders around elements with width, style, color, and radius properties."})]}),e.jsx(G,{type:"info",title:"Border Properties Overview",children:"CSS borders allow you to create outlines around elements. You can control the width, style, color, and roundness of borders on all sides or individual sides. Borders are essential for defining element boundaries and creating visual hierarchy."}),e.jsxs("div",{className:"bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-950/30 dark:to-red-950/30 border border-orange-200 dark:border-orange-800 rounded-xl p-6",children:[e.jsx("h3",{className:"text-xl font-semibold text-orange-900 dark:text-orange-300 mb-3",children:"Definition"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 leading-relaxed",children:[e.jsx("strong",{className:"text-orange-700 dark:text-orange-400",children:"CSS Borders"})," are lines drawn around the edges of elements, sitting between the padding and margin in the box model. Borders can be styled with different widths, styles (solid, dashed, dotted, etc.), colors, and can have rounded corners using border-radius. Unlike outlines, borders ",e.jsx("strong",{children:"affect the element's total dimensions"}),"."]})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Border Width"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:["The ",e.jsx("code",{className:"bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded",children:"border-width"})," property specifies the thickness of borders. It accepts values in pixels, em, rem, or keywords (thin, medium, thick). You can set different widths for each side."]}),e.jsx(w,{title:"Border Width Examples",code:`/* Single value - all sides */
.thin { 
  border-width: 1px; 
}

.medium { 
  border-width: 3px; 
}

.thick { 
  border-width: 5px; 
}

/* Multiple values */
.all-sides { 
  border-width: 2px;                    /* All sides */
}

.vertical-horizontal { 
  border-width: 2px 4px;                /* Vertical | Horizontal */
}

.top-horizontal-bottom { 
  border-width: 2px 4px 6px;            /* Top | Horizontal | Bottom */
}

.custom { 
  border-width: 2px 4px 6px 8px;        /* Top | Right | Bottom | Left */
}

/* Individual sides */
.individual {
  border-top-width: 1px;
  border-right-width: 2px;
  border-bottom-width: 3px;
  border-left-width: 4px;
}`}),e.jsx(C,{title:"Border Width Demonstrations",children:e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Uniform Widths"}),e.jsxs("div",{className:"grid md:grid-cols-4 gap-4",children:[e.jsxs("div",{className:"p-4 text-center border-solid border-zinc-900 dark:border-zinc-300 rounded bg-white dark:bg-zinc-800 dark:text-zinc-100",style:{borderWidth:"1px"},children:[e.jsx("div",{className:"font-semibold",children:"1px"}),e.jsx("div",{className:"text-xs text-zinc-500 dark:text-zinc-400",children:"Thin"})]}),e.jsxs("div",{className:"p-4 text-center border-solid border-zinc-900 dark:border-zinc-300 rounded bg-white dark:bg-zinc-800 dark:text-zinc-100",style:{borderWidth:"3px"},children:[e.jsx("div",{className:"font-semibold",children:"3px"}),e.jsx("div",{className:"text-xs text-zinc-500 dark:text-zinc-400",children:"Medium"})]}),e.jsxs("div",{className:"p-4 text-center border-solid border-zinc-900 dark:border-zinc-300 rounded bg-white dark:bg-zinc-800 dark:text-zinc-100",style:{borderWidth:"5px"},children:[e.jsx("div",{className:"font-semibold",children:"5px"}),e.jsx("div",{className:"text-xs text-zinc-500 dark:text-zinc-400",children:"Thick"})]}),e.jsxs("div",{className:"p-4 text-center border-solid border-zinc-900 dark:border-zinc-300 rounded bg-white dark:bg-zinc-800 dark:text-zinc-100",style:{borderWidth:"8px"},children:[e.jsx("div",{className:"font-semibold",children:"8px"}),e.jsx("div",{className:"text-xs text-zinc-500 dark:text-zinc-400",children:"Extra Thick"})]})]})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Different Sides"}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"p-6 text-center border-solid border-blue-500 bg-white dark:bg-zinc-800 rounded dark:text-zinc-100",style:{borderWidth:"2px 4px"},children:[e.jsx("div",{className:"font-semibold mb-1",children:"2px 4px"}),e.jsx("div",{className:"text-xs text-zinc-500 dark:text-zinc-400",children:"Vertical | Horizontal"})]}),e.jsxs("div",{className:"p-6 text-center border-solid border-green-500 bg-white dark:bg-zinc-800 rounded dark:text-zinc-100",style:{borderWidth:"2px 4px 6px 8px"},children:[e.jsx("div",{className:"font-semibold mb-1",children:"2px 4px 6px 8px"}),e.jsx("div",{className:"text-xs text-zinc-500 dark:text-zinc-400",children:"Top | Right | Bottom | Left"})]})]})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Border Style"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:["The ",e.jsx("code",{className:"bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded",children:"border-style"})," property defines the line style of borders. This property is ",e.jsx("strong",{children:"required"})," for borders to be visible - without a border-style, no border will appear."]}),e.jsx(w,{title:"Border Style Options",code:`/* Border styles */
.solid { 
  border-style: solid;      /* Solid continuous line */
}

.dashed { 
  border-style: dashed;     /* Dashed line */
}

.dotted { 
  border-style: dotted;     /* Dotted line */
}

.double { 
  border-style: double;     /* Two parallel lines */
}

.groove { 
  border-style: groove;     /* 3D grooved effect */
}

.ridge { 
  border-style: ridge;      /* 3D ridged effect */
}

.inset { 
  border-style: inset;      /* 3D inset effect */
}

.outset { 
  border-style: outset;     /* 3D outset effect */
}

.none { 
  border-style: none;       /* No border */
}

.hidden { 
  border-style: hidden;     /* Same as none, but for table conflicts */
}

/* Mixed styles */
.mixed {
  border-style: solid dashed dotted double;  /* Top | Right | Bottom | Left */
}`}),e.jsx(C,{title:"Border Style Gallery",children:e.jsx("div",{className:"grid md:grid-cols-4 gap-4",children:[{name:"solid",desc:"Continuous line"},{name:"dashed",desc:"Dashed pattern"},{name:"dotted",desc:"Dotted pattern"},{name:"double",desc:"Two parallel lines"},{name:"groove",desc:"3D grooved"},{name:"ridge",desc:"3D ridged"},{name:"inset",desc:"3D inset"},{name:"outset",desc:"3D outset"}].map(({name:i,desc:l})=>e.jsxs("div",{className:"p-4 text-center border-zinc-900 dark:border-zinc-300 bg-white dark:bg-zinc-800 rounded",style:{borderWidth:"4px",borderStyle:i},children:[e.jsx("div",{className:"font-semibold dark:text-zinc-100",children:i}),e.jsx("div",{className:"text-xs text-zinc-500 dark:text-zinc-400 mt-1",children:l})]},i))})}),e.jsx(G,{type:"warning",title:"Border Style is Required!",children:`The border-style property must be set for a border to be visible. Even if you specify border-width and border-color, the border won't appear without a border-style value other than "none".`})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Border Color"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:["The ",e.jsx("code",{className:"bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded",children:"border-color"})," property sets the color of borders. It accepts any valid CSS color value: names, hex, RGB, RGBA, HSL, and HSLA. You can set different colors for each side."]}),e.jsx(w,{title:"Border Color Examples",code:`/* Single color */
.red-border { 
  border-color: red; 
}

.hex-color { 
  border-color: #3498db; 
}

.rgba-color { 
  border-color: rgba(52, 152, 219, 0.5); 
}

/* Different colors per side */
.rainbow { 
  border-color: red blue green yellow;  /* Top | Right | Bottom | Left */
}

/* Individual sides */
.individual {
  border-top-color: #e74c3c;
  border-right-color: #3498db;
  border-bottom-color: #2ecc71;
  border-left-color: #f39c12;
}

/* Using currentColor */
.inherits-text-color {
  color: #3498db;
  border-color: currentColor;  /* Uses the text color */
}`}),e.jsx(C,{title:"Border Color Demonstrations",children:e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Single Colors"}),e.jsxs("div",{className:"grid md:grid-cols-4 gap-4",children:[e.jsxs("div",{className:"p-4 text-center border-4 border-solid border-red-500 bg-white dark:bg-zinc-800 rounded dark:text-zinc-100",children:[e.jsx("div",{className:"font-semibold",children:"Red"}),e.jsx("div",{className:"text-xs text-zinc-500 dark:text-zinc-400",children:"#ef4444"})]}),e.jsxs("div",{className:"p-4 text-center border-4 border-solid border-blue-500 bg-white dark:bg-zinc-800 rounded dark:text-zinc-100",children:[e.jsx("div",{className:"font-semibold",children:"Blue"}),e.jsx("div",{className:"text-xs text-zinc-500 dark:text-zinc-400",children:"#3b82f6"})]}),e.jsxs("div",{className:"p-4 text-center border-4 border-solid border-green-500 bg-white dark:bg-zinc-800 rounded dark:text-zinc-100",children:[e.jsx("div",{className:"font-semibold",children:"Green"}),e.jsx("div",{className:"text-xs text-zinc-500 dark:text-zinc-400",children:"#22c55e"})]}),e.jsxs("div",{className:"p-4 text-center border-4 border-solid border-purple-500 bg-white dark:bg-zinc-800 rounded dark:text-zinc-100",children:[e.jsx("div",{className:"font-semibold",children:"Purple"}),e.jsx("div",{className:"text-xs text-zinc-500 dark:text-zinc-400",children:"#a855f7"})]})]})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Multi-Color Borders"}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"p-6 text-center border-4 border-solid bg-white dark:bg-zinc-800 rounded dark:text-zinc-100",style:{borderColor:"red blue green yellow"},children:[e.jsx("div",{className:"font-semibold mb-1",children:"Rainbow Border"}),e.jsx("div",{className:"text-xs text-zinc-500 dark:text-zinc-400",children:"Different color per side"})]}),e.jsxs("div",{className:"p-6 text-center border-4 border-solid bg-white dark:bg-zinc-800 rounded dark:text-zinc-100",style:{borderTopColor:"#e74c3c",borderRightColor:"#3498db",borderBottomColor:"#2ecc71",borderLeftColor:"#f39c12"},children:[e.jsx("div",{className:"font-semibold mb-1",children:"Custom Colors"}),e.jsx("div",{className:"text-xs text-zinc-500 dark:text-zinc-400",children:"Individual side colors"})]})]})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Transparent & Semi-Transparent"}),e.jsxs("div",{className:"grid md:grid-cols-3 gap-4",children:[e.jsx("div",{className:"p-4 text-center border-4 border-solid bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/20 dark:to-purple-900/20 rounded dark:text-zinc-100",style:{borderColor:"rgba(59, 130, 246, 0.3)"},children:e.jsx("div",{className:"font-semibold",children:"30% Opacity"})}),e.jsx("div",{className:"p-4 text-center border-4 border-solid bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/20 dark:to-purple-900/20 rounded dark:text-zinc-100",style:{borderColor:"rgba(59, 130, 246, 0.6)"},children:e.jsx("div",{className:"font-semibold",children:"60% Opacity"})}),e.jsx("div",{className:"p-4 text-center border-4 border-solid bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/20 dark:to-purple-900/20 rounded dark:text-zinc-100",style:{borderColor:"rgba(59, 130, 246, 1)"},children:e.jsx("div",{className:"font-semibold",children:"100% Opacity"})})]})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Border Shorthand Property"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:["The ",e.jsx("code",{className:"bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded",children:"border"})," property is a shorthand that combines width, style, and color in one declaration. The order is: width, style, color (though any order works)."]}),e.jsx(w,{title:"Border Shorthand Examples",code:`/* Shorthand: width style color */
.simple {
  border: 2px solid #3498db;
}

/* Individual sides with shorthand */
.sides {
  border-top: 3px solid red;
  border-right: 2px dashed blue;
  border-bottom: 1px dotted green;
  border-left: 4px double orange;
}

/* Remove specific border */
.no-top {
  border: 1px solid #ccc;
  border-top: none;
}

/* Partial values (missing values use defaults) */
.minimal {
  border: solid;              /* Uses default width and color */
  border: 2px;                /* Won't work - style is required! */
}

/* Full control */
.complete {
  border-width: 2px;
  border-style: solid;
  border-color: #3498db;
  /* Same as: border: 2px solid #3498db; */
}`}),e.jsx(C,{title:"Border Shorthand Demonstrations",children:e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"p-6 text-center border-2 border-solid border-blue-500 bg-white dark:bg-zinc-800 rounded dark:text-zinc-100",children:[e.jsx("div",{className:"font-semibold mb-1",children:"border: 2px solid #3498db"}),e.jsx("div",{className:"text-xs text-zinc-500 dark:text-zinc-400",children:"All sides with one declaration"})]}),e.jsxs("div",{className:"p-6 text-center bg-white dark:bg-zinc-800 rounded dark:text-zinc-100",style:{borderTop:"3px solid red",borderRight:"2px dashed blue",borderBottom:"1px dotted green",borderLeft:"4px double orange"},children:[e.jsx("div",{className:"font-semibold mb-1",children:"Different Borders Per Side"}),e.jsx("div",{className:"text-xs text-zinc-500 dark:text-zinc-400",children:"Top: solid | Right: dashed | Bottom: dotted | Left: double"})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-4",children:[e.jsx("div",{className:"p-4 text-center border-2 border-solid border-zinc-400 dark:border-zinc-500 bg-white dark:bg-zinc-800 rounded dark:text-zinc-100",style:{borderTop:"none"},children:e.jsx("div",{className:"font-semibold text-sm",children:"No Top Border"})}),e.jsx("div",{className:"p-4 text-center border-4 border-dashed border-purple-500 bg-white dark:bg-zinc-800 rounded dark:text-zinc-100",children:e.jsx("div",{className:"font-semibold text-sm",children:"Dashed Border"})})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Border Radius (Rounded Corners)"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:["The ",e.jsx("code",{className:"bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded",children:"border-radius"})," property creates rounded corners on elements. It works even without visible borders! You can control each corner individually or create perfect circles."]}),e.jsx(w,{title:"Border Radius Examples",code:`/* Single value - all corners */
.rounded { 
  border-radius: 8px; 
}

.very-rounded { 
  border-radius: 20px; 
}

/* Circle (use 50% on square elements) */
.circle { 
  border-radius: 50%;
  width: 100px;
  height: 100px;
}

/* Pill shape */
.pill { 
  border-radius: 50px;     /* Large value for pill effect */
}

/* Different corners */
.custom { 
  border-radius: 10px 20px 30px 40px;  
  /* top-left | top-right | bottom-right | bottom-left */
}

/* Two values */
.asymmetric {
  border-radius: 20px 50px;  /* top-left & bottom-right | top-right & bottom-left */
}

/* Individual corners */
.individual {
  border-top-left-radius: 20px;
  border-top-right-radius: 0;
  border-bottom-right-radius: 20px;
  border-bottom-left-radius: 0;
}

/* Elliptical corners */
.ellipse {
  border-radius: 50px / 25px;  /* horizontal radius / vertical radius */
}

/* Percentage values */
.percentage {
  border-radius: 10%;  /* 10% of element's size */
}`}),e.jsx(C,{title:"Border Radius Gallery",children:e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Standard Radius Values"}),e.jsxs("div",{className:"grid md:grid-cols-4 gap-4",children:[e.jsx("div",{className:"h-24 bg-blue-500 text-white flex items-center justify-center font-semibold shadow-lg",style:{borderRadius:"4px"},children:e.jsxs("div",{className:"text-center",children:[e.jsx("div",{children:"4px"}),e.jsx("div",{className:"text-xs opacity-80",children:"Small"})]})}),e.jsx("div",{className:"h-24 bg-green-500 text-white flex items-center justify-center font-semibold shadow-lg",style:{borderRadius:"12px"},children:e.jsxs("div",{className:"text-center",children:[e.jsx("div",{children:"12px"}),e.jsx("div",{className:"text-xs opacity-80",children:"Medium"})]})}),e.jsx("div",{className:"h-24 bg-purple-500 text-white flex items-center justify-center font-semibold shadow-lg",style:{borderRadius:"24px"},children:e.jsxs("div",{className:"text-center",children:[e.jsx("div",{children:"24px"}),e.jsx("div",{className:"text-xs opacity-80",children:"Large"})]})}),e.jsx("div",{className:"h-24 w-24 mx-auto bg-orange-500 text-white flex items-center justify-center font-semibold shadow-lg",style:{borderRadius:"50%"},children:e.jsxs("div",{className:"text-center",children:[e.jsx("div",{children:"50%"}),e.jsx("div",{className:"text-xs opacity-80",children:"Circle"})]})})]})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Custom Corner Combinations"}),e.jsxs("div",{className:"grid md:grid-cols-3 gap-4",children:[e.jsx("div",{className:"h-32 bg-gradient-to-br from-pink-500 to-rose-500 text-white flex items-center justify-center font-semibold shadow-lg",style:{borderRadius:"10px 30px"},children:e.jsxs("div",{className:"text-center",children:[e.jsx("div",{className:"text-sm",children:"10px 30px"}),e.jsx("div",{className:"text-xs opacity-80",children:"Asymmetric"})]})}),e.jsx("div",{className:"h-32 bg-gradient-to-br from-cyan-500 to-blue-500 text-white flex items-center justify-center font-semibold shadow-lg",style:{borderRadius:"10px 20px 30px 40px"},children:e.jsxs("div",{className:"text-center",children:[e.jsx("div",{className:"text-sm",children:"All Different"}),e.jsx("div",{className:"text-xs opacity-80",children:"10, 20, 30, 40px"})]})}),e.jsx("div",{className:"h-32 bg-gradient-to-br from-indigo-500 to-purple-500 text-white flex items-center justify-center font-semibold shadow-lg",style:{borderTopLeftRadius:"40px",borderTopRightRadius:"0",borderBottomRightRadius:"40px",borderBottomLeftRadius:"0"},children:e.jsxs("div",{className:"text-center",children:[e.jsx("div",{className:"text-sm",children:"Alternating"}),e.jsx("div",{className:"text-xs opacity-80",children:"40, 0, 40, 0px"})]})})]})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Practical Shapes"}),e.jsxs("div",{className:"grid md:grid-cols-4 gap-4",children:[e.jsx("div",{className:"p-4 bg-blue-500 text-white flex items-center justify-center font-semibold shadow-lg",style:{borderRadius:"100px"},children:"Pill Button"}),e.jsx("div",{className:"h-24 bg-green-500 text-white flex items-center justify-center font-semibold shadow-lg",style:{borderRadius:"12px"},children:"Card"}),e.jsx("div",{className:"h-24 w-24 mx-auto bg-purple-500 text-white flex items-center justify-center font-semibold shadow-lg text-sm",style:{borderRadius:"50%"},children:"Avatar"}),e.jsx("div",{className:"h-24 bg-orange-500 text-white flex items-center justify-center font-semibold shadow-lg text-sm",style:{borderTopLeftRadius:"12px",borderTopRightRadius:"12px",borderBottomLeftRadius:"0",borderBottomRightRadius:"0"},children:"Tab Top"})]})]})]})}),e.jsx(G,{type:"tip",title:"Border Radius Tips",children:e.jsxs("ul",{className:"space-y-1",children:[e.jsx("li",{children:"• Use 50% to create perfect circles (on square elements)"}),e.jsx("li",{children:"• Large pixel values (like 100px) create pill shapes on rectangular elements"}),e.jsx("li",{children:"• Border radius works even without visible borders"}),e.jsx("li",{children:"• Use percentages for responsive, proportional rounding"}),e.jsx("li",{children:"• Elliptical corners use two values separated by a slash: 50px / 25px"})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Border Images (Advanced)"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:["The ",e.jsx("code",{className:"bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded",children:"border-image"})," property allows you to use images as borders. It's an advanced feature that can create decorative borders, gradients, and patterns."]}),e.jsx(w,{title:"Border Image Examples",code:`/* Gradient border */
.gradient-border {
  border: 4px solid;
  border-image: linear-gradient(45deg, #3498db, #2ecc71) 1;
}

/* Image border */
.image-border {
  border: 20px solid;
  border-image: url('border-pattern.png') 30 round;
}

/* Advanced gradient border with radius (workaround) */
.modern-gradient {
  border: 3px solid transparent;
  background: 
    linear-gradient(white, white) padding-box,
    linear-gradient(45deg, #667eea, #764ba2) border-box;
  border-radius: 12px;
}`}),e.jsx(C,{title:"Border Image Examples",children:e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"p-8 text-center font-semibold bg-white dark:bg-zinc-800 dark:text-zinc-100",style:{border:"4px solid",borderImage:"linear-gradient(45deg, #3498db, #2ecc71) 1"},children:[e.jsx("div",{children:"Gradient Border"}),e.jsx("div",{className:"text-xs text-zinc-500 dark:text-zinc-400 mt-2 font-normal",children:"Using border-image with gradient"})]}),e.jsxs("div",{className:"p-8 text-center font-semibold text-white",style:{border:"4px solid transparent",background:"linear-gradient(#1f2937, #1f2937) padding-box, linear-gradient(135deg, #667eea, #764ba2) border-box",borderRadius:"12px"},children:[e.jsx("div",{children:"Gradient + Radius"}),e.jsx("div",{className:"text-xs opacity-80 mt-2 font-normal",children:"Advanced technique"})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Practical Border Examples"}),e.jsx(w,{title:"Real-World Border Use Cases",code:`/* Modern Card */
.card {
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: border-color 0.3s, box-shadow 0.3s;
}

.card:hover {
  border-color: #3498db;
  box-shadow: 0 4px 12px rgba(52, 152, 219, 0.2);
}

/* Outlined Button */
.btn-outlined {
  border: 2px solid #3498db;
  border-radius: 8px;
  color: #3498db;
  background: transparent;
  padding: 12px 24px;
  transition: all 0.3s;
}

.btn-outlined:hover {
  background: #3498db;
  color: white;
  transform: translateY(-2px);
}

/* Alert Box */
.alert {
  border-left: 4px solid #3498db;
  border-radius: 4px;
  background: #ebf5fb;
  padding: 16px;
}

.alert.success {
  border-left-color: #2ecc71;
  background: #d5f4e6;
}

/* Badge */
.badge {
  border: 1px solid #3498db;
  border-radius: 12px;
  padding: 4px 12px;
  font-size: 12px;
  display: inline-block;
}

/* Image with border */
.avatar {
  border: 3px solid white;
  border-radius: 50%;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
}`}),e.jsx(C,{title:"Real-World Border Components",children:e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Cards"}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"border border-zinc-300 dark:border-zinc-600 rounded-xl p-6 shadow-sm hover:border-blue-500 hover:shadow-md transition-all bg-white dark:bg-zinc-800",children:[e.jsx("h3",{className:"font-semibold text-lg mb-2 dark:text-zinc-100",children:"Card Component"}),e.jsx("p",{className:"text-zinc-600 dark:text-zinc-400 text-sm",children:"Hover to see border color change"})]}),e.jsxs("div",{className:"border-2 border-purple-500 rounded-xl p-6 shadow-lg bg-white dark:bg-zinc-800",children:[e.jsx("h3",{className:"font-semibold text-lg mb-2 dark:text-zinc-100",children:"Highlighted Card"}),e.jsx("p",{className:"text-zinc-600 dark:text-zinc-400 text-sm",children:"With colored border"})]})]})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Buttons"}),e.jsxs("div",{className:"flex flex-wrap gap-3",children:[e.jsx("button",{className:"border-2 border-blue-500 text-blue-500 dark:text-blue-400 dark:border-blue-400 px-6 py-2 rounded-lg hover:bg-blue-500 hover:text-white transition-all font-medium",children:"Primary Outline"}),e.jsx("button",{className:"border-2 border-green-500 text-green-500 dark:text-green-400 dark:border-green-400 px-6 py-2 rounded-full hover:bg-green-500 hover:text-white transition-all font-medium",children:"Success Pill"}),e.jsx("button",{className:"border-2 border-purple-500 text-purple-500 dark:text-purple-400 dark:border-purple-400 px-6 py-2 rounded hover:bg-purple-500 hover:text-white transition-all font-medium",children:"Action"})]})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Alerts"}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"border-l-4 border-blue-500 bg-blue-50 dark:bg-blue-950/30 p-4 rounded-r",children:[e.jsx("div",{className:"font-semibold text-blue-700 dark:text-blue-400 mb-1",children:"Information"}),e.jsx("div",{className:"text-sm text-blue-600 dark:text-blue-300",children:"This is an informational alert with a left border accent."})]}),e.jsxs("div",{className:"border-l-4 border-green-500 bg-green-50 dark:bg-green-950/30 p-4 rounded-r",children:[e.jsx("div",{className:"font-semibold text-green-700 dark:text-green-400 mb-1",children:"Success"}),e.jsx("div",{className:"text-sm text-green-600 dark:text-green-300",children:"Operation completed successfully!"})]}),e.jsxs("div",{className:"border-l-4 border-orange-500 bg-orange-50 dark:bg-orange-950/30 p-4 rounded-r",children:[e.jsx("div",{className:"font-semibold text-orange-700 dark:text-orange-400 mb-1",children:"Warning"}),e.jsx("div",{className:"text-sm text-orange-600 dark:text-orange-300",children:"Please review this carefully."})]})]})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Badges & Tags"}),e.jsxs("div",{className:"flex flex-wrap gap-2",children:[e.jsx("span",{className:"border border-blue-500 text-blue-600 dark:text-blue-400 dark:border-blue-400 rounded-full px-3 py-1 text-xs font-medium",children:"New"}),e.jsx("span",{className:"border border-green-500 text-green-600 dark:text-green-400 dark:border-green-400 rounded-full px-3 py-1 text-xs font-medium",children:"Active"}),e.jsx("span",{className:"border border-purple-500 text-purple-600 dark:text-purple-400 dark:border-purple-400 rounded-full px-3 py-1 text-xs font-medium",children:"Premium"}),e.jsx("span",{className:"border border-orange-500 text-orange-600 dark:text-orange-400 dark:border-orange-400 rounded-lg px-3 py-1 text-xs font-medium",children:"Hot"}),e.jsx("span",{className:"border border-red-500 text-red-600 dark:text-red-400 dark:border-red-400 rounded px-3 py-1 text-xs font-medium",children:"Sale"})]})]})]})})]}),e.jsx(G,{type:"success",title:"Border Best Practices",children:e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Use border-style"})," - Required for borders to be visible"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Combine with box-shadow"})," - Creates depth and modern aesthetics"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Use border-radius consistently"})," - Maintain consistent rounding across your design"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Consider box-sizing: border-box"})," - Borders won't increase element size"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Use subtle borders"})," - 1px borders with light colors work well for separators"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Accent borders"})," - Thick left/top borders make great visual accents"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Hover effects"})," - Animate border-color for interactive feedback"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Combine properties"})," - Border + border-radius + box-shadow = modern design"]})]})})]})}function Ng(){return e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4",children:"CSS Margin"}),e.jsx("p",{className:"text-lg text-zinc-600 dark:text-zinc-400",children:"Create space around elements, outside of any defined borders. Master margin properties for perfect spacing and layout control."})]}),e.jsx(G,{type:"info",title:"Understanding Margin",children:"Margin is the transparent space outside an element's border. It creates distance between elements and doesn't have a background color. Margins can be positive (push elements away) or negative (pull elements closer). Understanding margin collapse and auto margins is essential for layout control."}),e.jsxs("div",{className:"bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-950/30 dark:to-orange-950/30 border border-amber-200 dark:border-amber-800 rounded-xl p-6",children:[e.jsx("h3",{className:"text-xl font-semibold text-amber-900 dark:text-amber-300 mb-3",children:"Definition"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 leading-relaxed",children:[e.jsx("strong",{className:"text-amber-700 dark:text-amber-400",children:"CSS Margin"})," is the outermost layer of the box model, creating transparent space around an element's border. Margins separate elements from their neighbors and ",e.jsx("strong",{children:"do not affect the element's size"}),". They can have positive values (create space), negative values (overlap elements), or auto values (for centering). Unlike padding, margins can ",e.jsx("strong",{children:"collapse vertically"}),", where adjacent vertical margins merge into a single margin."]})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Margin Syntax & Values"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:["Margin can be set using individual properties for each side or using the shorthand ",e.jsx("code",{className:"bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded",children:"margin"})," property. Values can be in pixels, percentages, em, rem, or the keyword ",e.jsx("code",{className:"bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded",children:"auto"}),"."]}),e.jsx(w,{title:"Margin Syntax Options",code:`/* Individual sides */
.element {
  margin-top: 20px;
  margin-right: 15px;
  margin-bottom: 20px;
  margin-left: 15px;
}

/* Shorthand - 1 value (all sides) */
.all-sides {
  margin: 20px;  /* top, right, bottom, left */
}

/* Shorthand - 2 values (vertical, horizontal) */
.vertical-horizontal {
  margin: 20px 40px;  /* top/bottom, left/right */
}

/* Shorthand - 3 values */
.three-values {
  margin: 10px 20px 30px;  /* top, left/right, bottom */
}

/* Shorthand - 4 values (clockwise from top) */
.four-values {
  margin: 10px 20px 30px 40px;  /* top, right, bottom, left */
}

/* Different units */
.units {
  margin: 1rem;           /* Relative to root font size */
  margin: 2em;            /* Relative to element's font size */
  margin: 5%;             /* Percentage of parent's WIDTH */
  margin: auto;           /* Browser calculates */
  margin: 0;              /* No margin */
}`}),e.jsx(C,{title:"Margin Value Demonstrations",children:e.jsxs("div",{className:"bg-zinc-100 dark:bg-zinc-800 p-6 space-y-4 rounded-lg",children:[e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-2 text-zinc-700 dark:text-zinc-300",children:"margin: 20px (all sides)"}),e.jsx("div",{className:"bg-blue-500 text-white p-4 rounded shadow-md",style:{margin:"20px"},children:"Equal margin on all sides"})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-2 text-zinc-700 dark:text-zinc-300",children:"margin: 30px 10px (vertical | horizontal)"}),e.jsx("div",{className:"bg-green-500 text-white p-4 rounded shadow-md",style:{margin:"30px 10px"},children:"30px top/bottom, 10px left/right"})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-2 text-zinc-700 dark:text-zinc-300",children:"margin: 10px 20px 30px 40px (top | right | bottom | left)"}),e.jsx("div",{className:"bg-purple-500 text-white p-4 rounded shadow-md",style:{margin:"10px 20px 30px 40px"},children:"Different margin on each side"})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-2 text-zinc-700 dark:text-zinc-300",children:"Individual side margins"}),e.jsx("div",{className:"bg-orange-500 text-white p-4 rounded shadow-md",style:{marginTop:"40px",marginBottom:"10px"},children:"margin-top: 40px, margin-bottom: 10px"})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Auto Margin (Centering)"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:["Setting margin to ",e.jsx("code",{className:"bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded",children:"auto"})," is a powerful technique for centering block elements horizontally. The browser automatically calculates equal margins on both sides, pushing the element to the center."]}),e.jsx(w,{title:"Auto Margin Techniques",code:`/* Center horizontally (requires width) */
.centered {
  width: 300px;
  margin: 0 auto;  /* 0 top/bottom, auto left/right */
}

.centered-alt {
  width: 50%;
  margin-left: auto;
  margin-right: auto;
}

/* Push to right */
.push-right {
  width: 200px;
  margin-left: auto;  /* Takes all available space */
}

/* Push to left (default behavior) */
.push-left {
  width: 200px;
  margin-right: auto;
}

/* Flexbox alternative for centering */
.flex-center {
  display: flex;
  justify-content: center;
}

/* ⚠️ Auto margin only works horizontally for block elements */
/* For vertical centering, use flexbox or grid */`}),e.jsx(C,{title:"Auto Margin in Action",children:e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-2 text-zinc-700 dark:text-zinc-300",children:"Centered with margin: 0 auto"}),e.jsx("div",{className:"bg-blue-500 text-white p-4 text-center rounded shadow-md",style:{width:"300px",margin:"0 auto"},children:"Centered Block Element"})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-2 text-zinc-700 dark:text-zinc-300",children:"Pushed right with margin-left: auto"}),e.jsx("div",{className:"flex",children:e.jsx("div",{className:"bg-green-500 text-white p-4 rounded shadow-md",style:{marginLeft:"auto"},children:"Pushed to Right"})})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-2 text-zinc-700 dark:text-zinc-300",children:"Centered with percentage width"}),e.jsx("div",{className:"bg-purple-500 text-white p-4 text-center rounded shadow-md",style:{width:"60%",margin:"0 auto"},children:"60% Width, Auto Centered"})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-2 text-zinc-700 dark:text-zinc-300",children:"Multiple elements with auto margins"}),e.jsxs("div",{className:"flex gap-4",children:[e.jsx("div",{className:"bg-orange-500 text-white p-4 rounded shadow-md",style:{marginLeft:"auto"},children:"Right"}),e.jsx("div",{className:"bg-pink-500 text-white p-4 rounded shadow-md",children:"Far Right"})]})]})]})}),e.jsx(G,{type:"tip",title:"Auto Margin Requirements",children:e.jsxs("ul",{className:"space-y-1",children:[e.jsxs("li",{children:["• The element must have a defined ",e.jsx("strong",{children:"width"})," (not 100%)"]}),e.jsxs("li",{children:["• Works only for ",e.jsx("strong",{children:"horizontal centering"})," of block elements"]}),e.jsx("li",{children:"• For vertical centering, use Flexbox or Grid instead"}),e.jsxs("li",{children:["• ",e.jsx("code",{className:"bg-blue-100 dark:bg-blue-900 px-2 py-1 rounded text-xs",children:"margin: auto"})," on all sides won't center vertically"]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Margin Collapse"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:[e.jsx("strong",{children:"Margin collapse"})," is a CSS behavior where adjacent vertical margins (top and bottom) merge into a single margin. The final margin equals the ",e.jsx("strong",{children:"larger"})," of the two margins, not their sum. This only happens with vertical margins, never horizontal."]}),e.jsx(w,{title:"Margin Collapse Examples",code:`/* Basic collapse */
.box1 {
  margin-bottom: 30px;
}

.box2 {
  margin-top: 20px;
}
/* Actual space between: 30px (not 50px!) */

/* Parent-child collapse */
.parent {
  margin-top: 40px;
}

.child {
  margin-top: 60px;
}
/* Parent's top margin becomes 60px */

/* Preventing margin collapse: */

/* Method 1: Add border or padding */
.parent {
  border: 1px solid transparent;
  /* or */
  padding: 1px;
}

/* Method 2: Use flexbox or grid */
.parent {
  display: flex;
  flex-direction: column;
}

/* Method 3: Overflow */
.parent {
  overflow: auto;
}

/* Empty block collapse */
.empty {
  margin-top: 20px;
  margin-bottom: 30px;
  /* If empty, these collapse to 30px */
}`}),e.jsx(C,{title:"Margin Collapse Visualization",children:e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Adjacent Siblings (Margins Collapse)"}),e.jsxs("div",{className:"bg-zinc-100 dark:bg-zinc-800 p-4 rounded",children:[e.jsxs("div",{className:"space-y-0",children:[e.jsxs("div",{className:"bg-blue-500 text-white p-4 rounded",style:{marginBottom:"30px"},children:[e.jsx("div",{className:"font-semibold",children:"Box 1"}),e.jsx("div",{className:"text-sm opacity-90",children:"margin-bottom: 30px"})]}),e.jsxs("div",{className:"bg-green-500 text-white p-4 rounded",style:{marginTop:"20px"},children:[e.jsx("div",{className:"font-semibold",children:"Box 2"}),e.jsx("div",{className:"text-sm opacity-90",children:"margin-top: 20px"})]})]}),e.jsx("div",{className:"text-xs mt-3 text-zinc-600 dark:text-zinc-400 text-center bg-yellow-100 dark:bg-yellow-900/30 p-2 rounded",children:"⚠️ Space between boxes: 30px (larger margin wins, not 50px)"})]})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"No Collapse (with border or flexbox)"}),e.jsxs("div",{className:"bg-zinc-100 dark:bg-zinc-800 p-4 rounded flex flex-col gap-4",children:[e.jsxs("div",{className:"bg-blue-500 text-white p-4 rounded",style:{marginBottom:"30px"},children:[e.jsx("div",{className:"font-semibold",children:"Box 1"}),e.jsx("div",{className:"text-sm opacity-90",children:"margin-bottom: 30px"})]}),e.jsxs("div",{className:"bg-green-500 text-white p-4 rounded",style:{marginTop:"20px"},children:[e.jsx("div",{className:"font-semibold",children:"Box 2"}),e.jsx("div",{className:"text-sm opacity-90",children:"margin-top: 20px"})]}),e.jsx("div",{className:"text-xs text-zinc-600 dark:text-zinc-400 text-center bg-green-100 dark:bg-green-900/30 p-2 rounded",children:"✓ Flexbox parent prevents collapse: Full 50px space (30px + 20px)"})]})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Horizontal Margins (Never Collapse)"}),e.jsxs("div",{className:"bg-zinc-100 dark:bg-zinc-800 p-4 rounded",children:[e.jsxs("div",{className:"flex",children:[e.jsx("div",{className:"bg-purple-500 text-white p-4 rounded",style:{marginRight:"20px"},children:"margin-right: 20px"}),e.jsx("div",{className:"bg-orange-500 text-white p-4 rounded",style:{marginLeft:"30px"},children:"margin-left: 30px"})]}),e.jsx("div",{className:"text-xs mt-3 text-zinc-600 dark:text-zinc-400 text-center bg-blue-100 dark:bg-blue-900/30 p-2 rounded",children:"✓ Horizontal margins never collapse: Full 50px space (20px + 30px)"})]})]})]})}),e.jsx(G,{type:"warning",title:"Margin Collapse Gotchas",children:e.jsxs("ul",{className:"space-y-1",children:[e.jsxs("li",{children:["• Only ",e.jsx("strong",{children:"vertical margins"})," collapse (top/bottom), never horizontal"]}),e.jsxs("li",{children:["• Only happens between ",e.jsx("strong",{children:"block-level"})," elements"]}),e.jsxs("li",{children:["• ",e.jsx("strong",{children:"Negative margins"})," can also collapse (complex calculation)"]}),e.jsx("li",{children:"• Margins collapse through empty elements"}),e.jsxs("li",{children:["• ",e.jsx("strong",{children:"Parent-child"})," margins can collapse if no padding/border separates them"]}),e.jsxs("li",{children:["• Flexbox and Grid ",e.jsx("strong",{children:"prevent"})," margin collapse"]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Negative Margins"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Negative margins pull elements in the opposite direction, causing them to overlap other elements. This is a powerful technique for creative layouts and positioning, but use it carefully to avoid layout issues."}),e.jsx(w,{title:"Negative Margin Examples",code:`/* Pull element up */
.overlap-top {
  margin-top: -20px;
}

/* Pull element left (overlap previous) */
.overlap-left {
  margin-left: -30px;
}

/* Expand element beyond container */
.full-bleed {
  margin-left: -20px;
  margin-right: -20px;
}

/* Overlapping cards effect */
.card {
  margin-left: -40px;
}

.card:first-child {
  margin-left: 0;
}

/* Negative margin for layout */
.row {
  margin-left: -15px;
  margin-right: -15px;
}

.column {
  padding-left: 15px;
  padding-right: 15px;
}`}),e.jsx(C,{title:"Negative Margin Demonstrations",children:e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Overlapping Elements"}),e.jsxs("div",{className:"bg-zinc-100 dark:bg-zinc-800 p-6 rounded",children:[e.jsx("div",{className:"bg-blue-500 text-white p-6 rounded shadow-lg",children:"First Element"}),e.jsx("div",{className:"bg-green-500 text-white p-6 rounded shadow-lg",style:{marginTop:"-20px"},children:"Second Element (margin-top: -20px)"})]})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Overlapping Cards Effect"}),e.jsx("div",{className:"bg-zinc-100 dark:bg-zinc-800 p-6 rounded overflow-x-auto",children:e.jsxs("div",{className:"flex",children:[e.jsx("div",{className:"bg-purple-500 text-white p-6 rounded shadow-lg min-w-[200px]",children:"Card 1"}),e.jsx("div",{className:"bg-pink-500 text-white p-6 rounded shadow-lg min-w-[200px]",style:{marginLeft:"-40px"},children:"Card 2"}),e.jsx("div",{className:"bg-orange-500 text-white p-6 rounded shadow-lg min-w-[200px]",style:{marginLeft:"-40px"},children:"Card 3"})]})})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Full-Bleed Content"}),e.jsx("div",{className:"bg-zinc-100 dark:bg-zinc-800 p-6 rounded",children:e.jsx("div",{className:"bg-gradient-to-r from-blue-500 to-purple-500 text-white p-6 rounded-lg",style:{marginLeft:"-24px",marginRight:"-24px"},children:"This content extends beyond its container using negative margins"})})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Percentage Margins"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:["Percentage margins are calculated based on the ",e.jsx("strong",{children:"width of the parent container"}),", even for top and bottom margins! This can be useful for responsive designs and maintaining aspect ratios."]}),e.jsx(w,{title:"Percentage Margin Examples",code:`/* All percentage margins based on parent's WIDTH */
.responsive-margin {
  margin: 5%;  /* 5% of parent's width on all sides */
}

/* Aspect ratio trick */
.aspect-ratio-box {
  width: 100%;
  padding-top: 56.25%;  /* 16:9 ratio */
  position: relative;
}

/* Responsive spacing */
.container {
  margin-left: 10%;
  margin-right: 10%;
}

/* Note: top/bottom percentages also use parent WIDTH */
.vertical-percentage {
  margin-top: 10%;  /* 10% of parent's WIDTH, not height! */
}`}),e.jsx(C,{title:"Percentage Margin Demo",children:e.jsxs("div",{className:"space-y-4 bg-zinc-100 dark:bg-zinc-800 p-6 rounded",children:[e.jsx("div",{className:"bg-blue-500 text-white p-4 rounded text-center",style:{margin:"5%"},children:"margin: 5% (5% of parent width on all sides)"}),e.jsx("div",{className:"bg-green-500 text-white p-4 rounded text-center",style:{marginLeft:"10%",marginRight:"10%"},children:"margin-left: 10%, margin-right: 10%"})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Practical Margin Examples"}),e.jsx(w,{title:"Real-World Margin Use Cases",code:`/* Container with side margins */
.container {
  max-width: 1200px;
  margin: 0 auto;  /* Center container */
  padding: 0 20px; /* Prevent edge touching */
}

/* Card grid spacing */
.card-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin-bottom: 40px;
}

/* Section spacing */
.section {
  margin-bottom: 60px;
}

.section:last-child {
  margin-bottom: 0;  /* Remove margin from last section */
}

/* Button spacing */
.button-group {
  display: flex;
  gap: 12px;  /* Modern way */
}

/* Legacy button spacing */
.button {
  margin-right: 12px;
}

.button:last-child {
  margin-right: 0;
}

/* Responsive margins */
@media (max-width: 768px) {
  .section {
    margin-bottom: 30px;
  }
}

/* Utility classes */
.m-0 { margin: 0; }
.m-1 { margin: 0.25rem; }
.m-2 { margin: 0.5rem; }
.m-4 { margin: 1rem; }
.m-8 { margin: 2rem; }

.mt-4 { margin-top: 1rem; }
.mb-4 { margin-bottom: 1rem; }
.mx-auto { margin-left: auto; margin-right: auto; }`}),e.jsx(C,{title:"Practical Layout Examples",children:e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Centered Container"}),e.jsx("div",{className:"bg-gradient-to-r from-blue-500 to-purple-500 p-4 rounded",children:e.jsxs("div",{className:"bg-white dark:bg-zinc-800 p-6 rounded shadow-lg",style:{maxWidth:"800px",margin:"0 auto"},children:[e.jsx("h3",{className:"font-semibold text-lg mb-2 dark:text-zinc-100",children:"Centered Content"}),e.jsx("p",{className:"text-zinc-600 dark:text-zinc-400",children:"This container is centered using margin: 0 auto with a max-width"})]})})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Section Spacing"}),e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-blue-100 dark:bg-blue-900/30 p-6 rounded",style:{marginBottom:"24px"},children:[e.jsx("h3",{className:"font-semibold dark:text-zinc-100",children:"Section 1"}),e.jsx("p",{className:"text-sm text-zinc-600 dark:text-zinc-400",children:"margin-bottom: 24px"})]}),e.jsxs("div",{className:"bg-green-100 dark:bg-green-900/30 p-6 rounded",style:{marginBottom:"24px"},children:[e.jsx("h3",{className:"font-semibold dark:text-zinc-100",children:"Section 2"}),e.jsx("p",{className:"text-sm text-zinc-600 dark:text-zinc-400",children:"margin-bottom: 24px"})]}),e.jsxs("div",{className:"bg-purple-100 dark:bg-purple-900/30 p-6 rounded",children:[e.jsx("h3",{className:"font-semibold dark:text-zinc-100",children:"Section 3 (Last)"}),e.jsx("p",{className:"text-sm text-zinc-600 dark:text-zinc-400",children:"No bottom margin"})]})]})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Button Group Spacing"}),e.jsxs("div",{className:"flex flex-wrap gap-3",children:[e.jsx("button",{className:"bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors",children:"Primary"}),e.jsx("button",{className:"bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600 transition-colors",children:"Success"}),e.jsx("button",{className:"bg-zinc-500 text-white px-6 py-2 rounded-lg hover:bg-zinc-600 transition-colors",children:"Cancel"})]})]})]})})]}),e.jsx(G,{type:"success",title:"Margin Best Practices",children:e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Use margin: 0 auto for horizontal centering"})," - Requires a defined width"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Be aware of margin collapse"})," - Vertical margins merge, horizontal don't"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Use consistent spacing scale"})," - E.g., 4px, 8px, 16px, 24px, 32px, 48px"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Remove last-child margins"})," - Prevents unwanted space at container edges"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Prefer Flexbox/Grid gap"})," - For consistent spacing between flex/grid items"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Use negative margins sparingly"})," - Can break layouts if overused"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Mobile-first margins"})," - Smaller margins on mobile, larger on desktop"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Document complex margin logic"})," - Especially with negative or percentage margins"]})]})})]})}function Sg(){return e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4",children:"CSS Padding"}),e.jsx("p",{className:"text-lg text-zinc-600 dark:text-zinc-400",children:"Create space inside elements, between content and border. Master padding for perfect internal spacing and clickable areas."})]}),e.jsx(G,{type:"info",title:"Understanding Padding",children:"Padding is the transparent space between an element's content and its border. Unlike margin, padding is inside the element's border and inherits the element's background color. Padding increases the element's total size (unless using box-sizing: border-box) and expands the clickable/interactive area."}),e.jsxs("div",{className:"bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30 border border-green-200 dark:border-green-800 rounded-xl p-6",children:[e.jsx("h3",{className:"text-xl font-semibold text-green-900 dark:text-green-300 mb-3",children:"Definition"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 leading-relaxed",children:[e.jsx("strong",{className:"text-green-700 dark:text-green-400",children:"CSS Padding"})," is the space between an element's content and its border, sitting inside the element's boundary. Padding ",e.jsx("strong",{children:"inherits the background color"})," of the element and ",e.jsx("strong",{children:"increases the element's size"})," (unless using box-sizing: border-box). It's perfect for creating breathing room around content, making buttons larger and more clickable, and controlling text spacing within containers. Unlike margins, padding values ",e.jsx("strong",{children:"cannot be negative"})," and never collapse."]})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Padding Syntax & Values"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:["Padding can be set using individual properties for each side or using the shorthand ",e.jsx("code",{className:"bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded",children:"padding"})," property. Values can be in pixels, percentages, em, rem, but ",e.jsx("strong",{children:"not auto"})," or negative numbers."]}),e.jsx(w,{title:"Padding Syntax Options",code:`/* Individual sides */
.element {
  padding-top: 20px;
  padding-right: 15px;
  padding-bottom: 20px;
  padding-left: 15px;
}

/* Shorthand - 1 value (all sides) */
.all-sides {
  padding: 20px;  /* top, right, bottom, left */
}

/* Shorthand - 2 values (vertical, horizontal) */
.vertical-horizontal {
  padding: 20px 40px;  /* top/bottom, left/right */
}

/* Shorthand - 3 values */
.three-values {
  padding: 10px 20px 30px;  /* top, left/right, bottom */
}

/* Shorthand - 4 values (clockwise from top) */
.four-values {
  padding: 10px 20px 30px 40px;  /* top, right, bottom, left */
}

/* Different units */
.units {
  padding: 1rem;          /* Relative to root font size */
  padding: 2em;           /* Relative to element's font size */
  padding: 5%;            /* Percentage of parent's WIDTH */
  padding: 0;             /* No padding */
}

/* Common button padding */
.button {
  padding: 12px 24px;     /* Vertical, Horizontal */
}

/* Card padding */
.card {
  padding: 24px;          /* Equal on all sides */
}

/* ⚠️ These DON'T work with padding */
/* padding: auto;        ❌ Invalid */
/* padding: -10px;       ❌ Negative values not allowed */`}),e.jsx(C,{title:"Padding Value Demonstrations",children:e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"padding: 20px (all sides)"}),e.jsx("div",{className:"bg-blue-500 text-white inline-block rounded shadow-md",style:{padding:"20px"},children:"Equal padding on all sides"})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"padding: 30px 60px (vertical | horizontal)"}),e.jsx("div",{className:"bg-green-500 text-white inline-block rounded shadow-md",style:{padding:"30px 60px"},children:"30px top/bottom, 60px left/right"})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"padding: 10px 20px 30px 40px (top | right | bottom | left)"}),e.jsx("div",{className:"bg-purple-500 text-white inline-block rounded shadow-md",style:{padding:"10px 20px 30px 40px"},children:"Different padding on each side"})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Individual side padding"}),e.jsx("div",{className:"bg-orange-500 text-white inline-block rounded shadow-md",style:{paddingTop:"40px",paddingBottom:"10px",paddingLeft:"30px",paddingRight:"30px"},children:"padding-top: 40px, padding-bottom: 10px, horizontal: 30px"})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Background color fills padding area"}),e.jsx("div",{className:"border-4 border-pink-500 bg-pink-200 dark:bg-pink-900/30 inline-block rounded shadow-md",style:{padding:"30px"},children:e.jsx("div",{className:"bg-white dark:bg-zinc-800 p-4 rounded dark:text-zinc-100",children:"Pink area is the padding"})})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Padding vs Margin - Key Differences"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Understanding the difference between padding and margin is crucial for effective layout control. They look similar but behave very differently!"}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 mb-6",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-6",children:[e.jsx("h3",{className:"font-semibold text-lg mb-3 text-blue-900 dark:text-blue-300",children:"Padding (Inside)"}),e.jsxs("ul",{className:"space-y-2 text-sm text-zinc-700 dark:text-zinc-300",children:[e.jsxs("li",{children:["✓ Space ",e.jsx("strong",{children:"inside"})," the border"]}),e.jsx("li",{children:"✓ Inherits background color"}),e.jsx("li",{children:"✓ Increases element size"}),e.jsx("li",{children:"✓ Part of clickable area"}),e.jsx("li",{children:"✓ No negative values allowed"}),e.jsx("li",{children:"✓ Never collapses"}),e.jsx("li",{children:"✓ Percentage based on parent WIDTH"})]})]}),e.jsxs("div",{className:"bg-orange-50 dark:bg-orange-950/30 border border-orange-200 dark:border-orange-800 rounded-lg p-6",children:[e.jsx("h3",{className:"font-semibold text-lg mb-3 text-orange-900 dark:text-orange-300",children:"Margin (Outside)"}),e.jsxs("ul",{className:"space-y-2 text-sm text-zinc-700 dark:text-zinc-300",children:[e.jsxs("li",{children:["✓ Space ",e.jsx("strong",{children:"outside"})," the border"]}),e.jsx("li",{children:"✓ Always transparent"}),e.jsx("li",{children:"✓ Doesn't affect element size"}),e.jsx("li",{children:"✓ Not part of clickable area"}),e.jsx("li",{children:"✓ Can be negative"}),e.jsx("li",{children:"✓ Vertical margins collapse"}),e.jsx("li",{children:"✓ Can be set to 'auto'"})]})]})]}),e.jsx(C,{title:"Visual Comparison",children:e.jsxs("div",{className:"grid md:grid-cols-2 gap-8",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"With Padding (Inside Border)"}),e.jsxs("div",{className:"bg-zinc-100 dark:bg-zinc-800 p-4 rounded",children:[e.jsx("div",{className:"border-4 border-blue-500 bg-blue-100 dark:bg-blue-900/30 inline-block rounded",style:{padding:"30px"},children:e.jsx("div",{className:"bg-white dark:bg-zinc-900 p-4 rounded dark:text-zinc-100 font-semibold",children:"Content"})}),e.jsx("p",{className:"text-xs text-zinc-600 dark:text-zinc-400 mt-2",children:"Blue area = padding (inside border)"})]})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"With Margin (Outside Border)"}),e.jsx("div",{className:"bg-orange-100 dark:bg-orange-900/30 p-8 rounded inline-block",children:e.jsx("div",{className:"border-4 border-green-500 bg-green-100 dark:bg-green-900/30 inline-block rounded",style:{margin:"30px"},children:e.jsx("div",{className:"bg-white dark:bg-zinc-900 p-4 rounded dark:text-zinc-100 font-semibold",children:"Content"})})}),e.jsx("p",{className:"text-xs text-zinc-600 dark:text-zinc-400 mt-2",children:"Orange area = margin (outside border)"})]})]})}),e.jsx(G,{type:"tip",title:"When to Use Padding vs Margin",children:e.jsxs("ul",{className:"space-y-1",children:[e.jsxs("li",{children:["• Use ",e.jsx("strong",{children:"padding"})," to create space inside an element (text from edges, button size)"]}),e.jsxs("li",{children:["• Use ",e.jsx("strong",{children:"margin"})," to create space between elements"]}),e.jsxs("li",{children:["• Use ",e.jsx("strong",{children:"padding"})," when you want the background color to extend"]}),e.jsxs("li",{children:["• Use ",e.jsx("strong",{children:"margin"})," to center elements horizontally (margin: 0 auto)"]}),e.jsxs("li",{children:["• Use ",e.jsx("strong",{children:"padding"})," to make clickable areas larger"]}),e.jsxs("li",{children:["• Use ",e.jsx("strong",{children:"margin"})," when you need negative values or auto centering"]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Padding & Box-Sizing"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:["By default, padding ",e.jsx("strong",{children:"adds to the element's width and height"}),". The ",e.jsx("code",{className:"bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded",children:"box-sizing"})," property changes this behavior, making width/height calculations more intuitive."]}),e.jsx(w,{title:"Box-Sizing Impact on Padding",code:`/* Default: content-box */
.content-box {
  box-sizing: content-box;  /* Default */
  width: 200px;
  padding: 20px;
  border: 5px solid black;
  /* Total width = 200 + 20 + 20 + 5 + 5 = 250px */
}

/* Recommended: border-box */
.border-box {
  box-sizing: border-box;  /* Recommended */
  width: 200px;
  padding: 20px;
  border: 5px solid black;
  /* Total width = 200px (padding and border included!) */
}

/* Best practice: Apply to all elements */
*,
*::before,
*::after {
  box-sizing: border-box;
}`}),e.jsx(C,{title:"Box-Sizing Comparison",children:e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"box-sizing: content-box (Default - Not Recommended)"}),e.jsxs("div",{className:"bg-zinc-100 dark:bg-zinc-800 p-4 rounded",children:[e.jsx("div",{className:"bg-blue-500 text-white p-5 border-4 border-blue-700 inline-block rounded",style:{width:"200px",boxSizing:"content-box"},children:e.jsxs("div",{className:"text-sm",children:[e.jsx("div",{className:"font-semibold",children:"width: 200px"}),e.jsx("div",{className:"text-xs opacity-90",children:"+ padding: 20px (both sides)"}),e.jsx("div",{className:"text-xs opacity-90",children:"+ border: 4px (both sides)"}),e.jsx("div",{className:"text-yellow-300 font-semibold mt-2",children:"= 248px actual width"})]})}),e.jsx("p",{className:"text-xs text-zinc-600 dark:text-zinc-400 mt-2",children:"⚠️ Element is wider than specified!"})]})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"box-sizing: border-box (Recommended)"}),e.jsxs("div",{className:"bg-zinc-100 dark:bg-zinc-800 p-4 rounded",children:[e.jsx("div",{className:"bg-green-500 text-white p-5 border-4 border-green-700 inline-block rounded",style:{width:"200px",boxSizing:"border-box"},children:e.jsxs("div",{className:"text-sm",children:[e.jsx("div",{className:"font-semibold",children:"width: 200px"}),e.jsx("div",{className:"text-xs opacity-90",children:"(includes padding & border)"}),e.jsx("div",{className:"text-green-200 font-semibold mt-2",children:"= 200px actual width ✓"})]})}),e.jsx("p",{className:"text-xs text-zinc-600 dark:text-zinc-400 mt-2",children:"✓ Element is exactly the width you specified!"})]})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Percentage Padding"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:["Like margins, percentage padding is calculated based on the ",e.jsx("strong",{children:"parent's width"})," - even for top and bottom padding! This behavior is useful for creating responsive aspect ratios."]}),e.jsx(w,{title:"Percentage Padding Examples",code:`/* All percentage padding based on parent's WIDTH */
.responsive-padding {
  padding: 5%;  /* 5% of parent's width on all sides */
}

/* Aspect ratio box technique */
.aspect-ratio-16-9 {
  width: 100%;
  padding-top: 56.25%;  /* 16:9 ratio (9/16 * 100) */
  position: relative;
  background: #3498db;
}

.aspect-ratio-content {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

/* Note: vertical padding also uses parent WIDTH */
.vertical-percentage {
  padding-top: 10%;     /* 10% of parent's WIDTH, not height! */
  padding-bottom: 10%;  /* 10% of parent's WIDTH, not height! */
}

/* Responsive button */
.responsive-button {
  padding: 2% 5%;  /* Scales with container */
}`}),e.jsx(C,{title:"Percentage Padding Demonstrations",children:e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"padding: 5% (all sides)"}),e.jsx("div",{className:"bg-zinc-100 dark:bg-zinc-800 p-2 rounded",children:e.jsx("div",{className:"bg-blue-500 text-white text-center rounded",style:{padding:"5%"},children:"5% padding on all sides (based on parent width)"})})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Aspect Ratio Box (16:9 using padding-top: 56.25%)"}),e.jsx("div",{className:"bg-gradient-to-br from-purple-500 to-pink-500 text-white rounded overflow-hidden shadow-lg",style:{width:"100%",paddingTop:"56.25%",position:"relative"},children:e.jsx("div",{className:"absolute top-0 left-0 w-full h-full flex items-center justify-center p-6",children:e.jsxs("div",{className:"text-center",children:[e.jsx("div",{className:"font-semibold text-lg mb-2",children:"16:9 Aspect Ratio"}),e.jsx("div",{className:"text-sm opacity-90",children:"Created with padding-top: 56.25%"}),e.jsx("div",{className:"text-xs opacity-75 mt-1",children:"Resizes proportionally!"})]})})})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Square Box (1:1 using padding-top: 100%)"}),e.jsx("div",{className:"w-1/2",children:e.jsx("div",{className:"bg-gradient-to-br from-green-500 to-emerald-500 text-white rounded shadow-lg",style:{width:"100%",paddingTop:"100%",position:"relative"},children:e.jsx("div",{className:"absolute top-0 left-0 w-full h-full flex items-center justify-center",children:e.jsxs("div",{className:"text-center",children:[e.jsx("div",{className:"font-semibold",children:"Perfect Square"}),e.jsx("div",{className:"text-xs opacity-75",children:"padding-top: 100%"})]})})})})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Practical Padding Examples"}),e.jsx(w,{title:"Real-World Padding Use Cases",code:`/* Button padding */
.button {
  padding: 12px 24px;  /* Comfortable click area */
  border-radius: 6px;
}

.button-small {
  padding: 8px 16px;
}

.button-large {
  padding: 16px 32px;
}

/* Card padding */
.card {
  padding: 24px;
  border-radius: 12px;
  background: white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

/* Input padding */
.input {
  padding: 12px 16px;
  border: 1px solid #ccc;
  border-radius: 4px;
}

/* Container padding */
.container {
  padding: 0 20px;  /* Horizontal padding only */
  max-width: 1200px;
  margin: 0 auto;
}

/* Section padding */
.section {
  padding: 60px 0;  /* Vertical padding only */
}

/* Alert box */
.alert {
  padding: 16px 20px;
  border-left: 4px solid #3498db;
  background: #ebf5fb;
}

/* Navigation item */
.nav-item {
  padding: 8px 16px;
  transition: background 0.3s;
}

.nav-item:hover {
  background: rgba(0, 0, 0, 0.05);
}

/* Responsive padding */
@media (max-width: 768px) {
  .container {
    padding: 0 16px;  /* Less padding on mobile */
  }
  
  .section {
    padding: 40px 0;  /* Tighter sections */
  }
}`}),e.jsx(C,{title:"Common Padding Patterns",children:e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Button Sizes"}),e.jsxs("div",{className:"flex flex-wrap gap-4 items-center",children:[e.jsx("button",{className:"bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm",style:{padding:"6px 12px"},children:"Small (6px 12px)"}),e.jsx("button",{className:"bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors",style:{padding:"12px 24px"},children:"Medium (12px 24px)"}),e.jsx("button",{className:"bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-lg",style:{padding:"16px 32px"},children:"Large (16px 32px)"})]})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Card Padding"}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-white dark:bg-zinc-800 rounded-xl shadow-md",style:{padding:"16px"},children:[e.jsx("h3",{className:"font-semibold mb-2 dark:text-zinc-100",children:"Compact Card"}),e.jsx("p",{className:"text-sm text-zinc-600 dark:text-zinc-400",children:"padding: 16px"})]}),e.jsxs("div",{className:"bg-white dark:bg-zinc-800 rounded-xl shadow-md",style:{padding:"32px"},children:[e.jsx("h3",{className:"font-semibold mb-2 dark:text-zinc-100",children:"Spacious Card"}),e.jsx("p",{className:"text-sm text-zinc-600 dark:text-zinc-400",children:"padding: 32px"})]})]})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Form Inputs"}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("input",{type:"text",placeholder:"Small input (padding: 8px 12px)",className:"w-full border border-zinc-300 dark:border-zinc-600 rounded bg-white dark:bg-zinc-800 dark:text-zinc-100",style:{padding:"8px 12px"}}),e.jsx("input",{type:"text",placeholder:"Medium input (padding: 12px 16px)",className:"w-full border border-zinc-300 dark:border-zinc-600 rounded bg-white dark:bg-zinc-800 dark:text-zinc-100",style:{padding:"12px 16px"}}),e.jsx("input",{type:"text",placeholder:"Large input (padding: 16px 20px)",className:"w-full border border-zinc-300 dark:border-zinc-600 rounded text-lg bg-white dark:bg-zinc-800 dark:text-zinc-100",style:{padding:"16px 20px"}})]})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Alert Boxes"}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-950/30 border-l-4 border-blue-500 rounded-r",style:{padding:"16px 20px"},children:[e.jsx("div",{className:"font-semibold text-blue-700 dark:text-blue-400 mb-1",children:"Information"}),e.jsx("div",{className:"text-sm text-blue-600 dark:text-blue-300",children:"This alert uses padding: 16px 20px for comfortable spacing"})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-950/30 border-l-4 border-green-500 rounded-r",style:{padding:"16px 20px"},children:[e.jsx("div",{className:"font-semibold text-green-700 dark:text-green-400 mb-1",children:"Success"}),e.jsx("div",{className:"text-sm text-green-600 dark:text-green-300",children:"Consistent padding creates visual harmony"})]})]})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Navigation Items"}),e.jsxs("div",{className:"bg-white dark:bg-zinc-800 rounded-lg shadow-md overflow-hidden",children:[e.jsx("div",{className:"hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-colors cursor-pointer border-b border-zinc-200 dark:border-zinc-700",style:{padding:"12px 20px"},children:e.jsx("div",{className:"font-medium dark:text-zinc-100",children:"Home"})}),e.jsx("div",{className:"hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-colors cursor-pointer border-b border-zinc-200 dark:border-zinc-700",style:{padding:"12px 20px"},children:e.jsx("div",{className:"font-medium dark:text-zinc-100",children:"About"})}),e.jsx("div",{className:"hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-colors cursor-pointer",style:{padding:"12px 20px"},children:e.jsx("div",{className:"font-medium dark:text-zinc-100",children:"Contact"})})]})]})]})})]}),e.jsx(G,{type:"success",title:"Padding Best Practices",children:e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Always use box-sizing: border-box"})," - Makes sizing predictable"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Use consistent padding scale"})," - E.g., 4px, 8px, 12px, 16px, 20px, 24px, 32px"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Larger padding = easier to click"})," - Important for buttons and links"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Use shorthand for common patterns"})," - padding: 12px 24px for buttons"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Percentage padding for aspect ratios"})," - Creates responsive boxes"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Match padding to content importance"})," - More padding = more emphasis"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Mobile-first padding"})," - Smaller padding on mobile, larger on desktop"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Use padding for breathing room"})," - Prevents text from touching edges"]})]})})]})}function Cg(){return e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4",children:"CSS Box Model"}),e.jsx("p",{className:"text-lg text-zinc-600 dark:text-zinc-400",children:"Every element in CSS is a rectangular box consisting of content, padding, border, and margin. Understanding the box model is fundamental to CSS layout."})]}),e.jsx(G,{type:"info",title:"What is the Box Model?",children:"The CSS box model describes how every HTML element is rendered as a rectangular box. It consists of four layers: content (innermost), padding, border, and margin (outermost). This model determines the total space an element occupies on a page."}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Understanding the Box Model"}),e.jsxs("div",{className:"bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-950/30 dark:to-purple-950/30 border border-indigo-200 dark:border-indigo-800 rounded-xl p-6 mb-6",children:[e.jsx("h3",{className:"text-xl font-semibold text-indigo-900 dark:text-indigo-300 mb-4",children:"The Four Layers"}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-white dark:bg-zinc-800 rounded-lg p-4 border-l-4 border-blue-500",children:[e.jsx("h4",{className:"font-semibold text-blue-600 dark:text-blue-400 mb-2",children:"1. Content"}),e.jsx("p",{className:"text-sm text-zinc-700 dark:text-zinc-300",children:"The actual content of the element (text, images, etc.). Width and height properties control this area."})]}),e.jsxs("div",{className:"bg-white dark:bg-zinc-800 rounded-lg p-4 border-l-4 border-green-500",children:[e.jsx("h4",{className:"font-semibold text-green-600 dark:text-green-400 mb-2",children:"2. Padding"}),e.jsx("p",{className:"text-sm text-zinc-700 dark:text-zinc-300",children:"Transparent space between content and border. Increases the element's size."})]}),e.jsxs("div",{className:"bg-white dark:bg-zinc-800 rounded-lg p-4 border-l-4 border-yellow-500",children:[e.jsx("h4",{className:"font-semibold text-yellow-600 dark:text-yellow-400 mb-2",children:"3. Border"}),e.jsx("p",{className:"text-sm text-zinc-700 dark:text-zinc-300",children:"A line surrounding the padding (if any) and content. Can be styled with color, width, and style."})]}),e.jsxs("div",{className:"bg-white dark:bg-zinc-800 rounded-lg p-4 border-l-4 border-orange-500",children:[e.jsx("h4",{className:"font-semibold text-orange-600 dark:text-orange-400 mb-2",children:"4. Margin"}),e.jsx("p",{className:"text-sm text-zinc-700 dark:text-zinc-300",children:"Transparent space outside the border. Creates distance between elements but doesn't add to element size."})]})]})]}),e.jsxs(C,{title:"Interactive Box Model Visualization",children:[e.jsxs("div",{className:"bg-orange-100 dark:bg-orange-900/30 p-8 rounded-lg border-2 border-orange-300 dark:border-orange-700",children:[e.jsx("div",{className:"text-center mb-2 font-semibold text-orange-700 dark:text-orange-400 text-sm",children:"← Margin (transparent, outside) →"}),e.jsxs("div",{className:"bg-yellow-100 dark:bg-yellow-900/40 p-6 border-4 border-yellow-400 dark:border-yellow-600 rounded",children:[e.jsx("div",{className:"text-center mb-2 font-semibold text-yellow-700 dark:text-yellow-400 text-sm",children:"← Border (visible line) →"}),e.jsxs("div",{className:"bg-green-100 dark:bg-green-900/40 p-6 border-4 border-green-400 dark:border-green-600 rounded",children:[e.jsx("div",{className:"text-center mb-2 font-semibold text-green-700 dark:text-green-400 text-sm",children:"← Padding (transparent, inside) →"}),e.jsxs("div",{className:"bg-blue-600 dark:bg-blue-700 text-white p-8 text-center font-semibold rounded shadow-lg",children:["Content Area",e.jsx("div",{className:"text-xs mt-2 opacity-80",children:"This is where your text, images, or other content lives"})]})]})]})]}),e.jsxs("div",{className:"mt-4 text-sm text-zinc-600 dark:text-zinc-400 text-center",children:[e.jsx("strong",{children:"Remember:"})," Content (blue) → Padding (green) → Border (yellow) → Margin (orange)"]})]}),e.jsx(w,{title:"Box Model Anatomy",code:`/* Box model example */
.box {
  /* Content dimensions */
  width: 300px;           
  height: 200px;          
  
  /* Padding - space inside border */
  padding: 20px;          
  
  /* Border - visible outline */
  border: 5px solid #333; 
  
  /* Margin - space outside border */
  margin: 15px;           
}

/* How size is calculated:
   Total width = width + padding-left + padding-right + border-left + border-right
   Total width = 300px + 20px + 20px + 5px + 5px = 350px
   
   Total height = height + padding-top + padding-bottom + border-top + border-bottom  
   Total height = 200px + 20px + 20px + 5px + 5px = 250px
*/`}),e.jsx(G,{type:"warning",title:"Common Mistake",children:"Many beginners forget that padding and border add to the element's total size. An element with width: 300px and padding: 20px will actually be 340px wide (300 + 20 + 20) unless you use box-sizing: border-box!"})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Box Sizing Property"}),e.jsxs("div",{className:"bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-950/30 dark:to-teal-950/30 border border-emerald-200 dark:border-emerald-800 rounded-xl p-6 mb-6",children:[e.jsx("h3",{className:"text-xl font-semibold text-emerald-900 dark:text-emerald-300 mb-3",children:"Definition"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 leading-relaxed",children:["The ",e.jsx("code",{className:"bg-emerald-100 dark:bg-emerald-900 px-2 py-1 rounded font-mono",children:"box-sizing"})," property controls how the total width and height of an element is calculated. It fundamentally changes how the box model works."]})]}),e.jsx(w,{title:"Box Sizing Options",code:`/* content-box (default - NOT recommended) */
.content-box {
  box-sizing: content-box;
  width: 300px;
  padding: 20px;
  border: 5px solid black;
  /* Total width = 300 + 20 + 20 + 5 + 5 = 350px */
  /* Width ONLY applies to content area */
}

/* border-box (RECOMMENDED) */
.border-box {
  box-sizing: border-box;
  width: 300px;
  padding: 20px;
  border: 5px solid black;
  /* Total width = 300px (includes everything!) */
  /* Width includes content + padding + border */
}

/* ✅ BEST PRACTICE: Apply to all elements */
*,
*::before,
*::after {
  box-sizing: border-box;
}`}),e.jsx(C,{title:"Box Sizing Comparison - See the Difference!",children:e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{children:[e.jsxs("h4",{className:"font-semibold mb-3 text-zinc-900 dark:text-zinc-100 flex items-center gap-2",children:[e.jsx("span",{className:"w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white text-xs",children:"✗"}),"box-sizing: content-box (Default - Harder to work with)"]}),e.jsxs("div",{className:"bg-blue-500 text-white p-5 border-4 border-blue-700 inline-block rounded-lg shadow-lg",style:{width:"300px",boxSizing:"content-box"},children:[e.jsx("div",{className:"font-mono text-sm",children:"width: 300px"}),e.jsx("div",{className:"text-xs mt-1 opacity-90",children:"+ padding: 20px (both sides)"}),e.jsx("div",{className:"text-xs opacity-90",children:"+ border: 4px (both sides)"}),e.jsx("div",{className:"font-semibold mt-2 text-yellow-300",children:"= 348px total width"})]}),e.jsx("p",{className:"text-sm text-zinc-600 dark:text-zinc-400 mt-2 italic",children:"⚠️ The element is wider than specified!"})]}),e.jsxs("div",{children:[e.jsxs("h4",{className:"font-semibold mb-3 text-zinc-900 dark:text-zinc-100 flex items-center gap-2",children:[e.jsx("span",{className:"w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white text-xs",children:"✓"}),"box-sizing: border-box (Recommended - Intuitive)"]}),e.jsxs("div",{className:"bg-green-500 text-white p-5 border-4 border-green-700 inline-block rounded-lg shadow-lg",style:{width:"300px",boxSizing:"border-box"},children:[e.jsx("div",{className:"font-mono text-sm",children:"width: 300px"}),e.jsx("div",{className:"text-xs mt-1 opacity-90",children:"(includes padding & border)"}),e.jsx("div",{className:"font-semibold mt-2 text-green-200",children:"= 300px total width ✓"})]}),e.jsx("p",{className:"text-sm text-zinc-600 dark:text-zinc-400 mt-2 italic",children:"✓ The element is exactly the width you specified!"})]}),e.jsx("div",{className:"bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30 border border-blue-200 dark:border-blue-700 rounded-lg p-4",children:e.jsxs("p",{className:"text-sm text-zinc-700 dark:text-zinc-300",children:[e.jsx("strong",{className:"text-blue-700 dark:text-blue-400",children:"Visual proof:"})," Notice how the green box (border-box) is narrower than the blue box (content-box), even though both have width: 300px. The green box's padding and border are included in those 300px, making it much easier to predict sizes!"]})})]})})]}),e.jsx(G,{type:"success",title:"💡 Box Model Best Practices",children:e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Always use box-sizing: border-box"})," - Makes sizing predictable and intuitive"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Use browser DevTools"})," - Inspect any element to see its box model visually"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Remember margin behavior"})," - Margin doesn't add to element size, just creates space"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Watch for margin collapse"})," - Vertical margins between elements can merge"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Use padding for internal spacing"})," - Padding affects the element's clickable area"]})]})})]})}function Tg(){return e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4",children:"CSS Width and Height"}),e.jsx("p",{className:"text-lg text-zinc-600 dark:text-zinc-400",children:"Control the dimensions of elements with width, height, and their min/max variants. Master sizing for responsive layouts."})]}),e.jsx(G,{type:"info",title:"Understanding Width & Height",children:"Width and height properties control an element's dimensions. They can be set using pixels, percentages, viewport units, or keywords like auto, min-content, max-content, and fit-content. Combined with min/max constraints, they provide powerful responsive control."}),e.jsxs("div",{className:"bg-gradient-to-r from-sky-50 to-blue-50 dark:from-sky-950/30 dark:to-blue-950/30 border border-sky-200 dark:border-sky-800 rounded-xl p-6",children:[e.jsx("h3",{className:"text-xl font-semibold text-sky-900 dark:text-sky-300 mb-3",children:"Definition"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 leading-relaxed",children:[e.jsx("strong",{className:"text-sky-700 dark:text-sky-400",children:"Width and Height properties"})," define the dimensions of an element's content box (or total box if using border-box). They accept various units including pixels (px), percentages (%), viewport units (vw, vh), and keywords. By default, ",e.jsx("strong",{children:"width applies to the content area only"}),", with padding and border adding to the total size unless box-sizing: border-box is used. Height behaves differently than width for percentage values - requiring the parent to have an explicit height."]})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Width & Height Basics"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Width and height can be specified using absolute units (px, rem, em) or relative units (%, vw, vh). Understanding when to use each is key to creating responsive layouts."}),e.jsx(w,{title:"Width & Height Syntax",code:`/* Fixed dimensions */
.box {
  width: 300px;
  height: 200px;
}

/* Percentage (relative to parent) */
.percent {
  width: 50%;      /* 50% of parent's width */
  height: 100%;    /* 100% of parent's height (parent needs explicit height!) */
}

/* Viewport units (relative to browser window) */
.viewport {
  width: 100vw;    /* 100% of viewport width */
  height: 100vh;   /* 100% of viewport height */
  width: 50vw;     /* 50% of viewport width */
  height: 75vh;    /* 75% of viewport height */
}

/* Relative units */
.relative {
  width: 30rem;    /* 30 * root font size */
  height: 20em;    /* 20 * element's font size */
}

/* Auto (default) */
.auto {
  width: auto;     /* Takes available space or content width */
  height: auto;    /* Based on content height */
}

/* Full width */
.full-width {
  width: 100%;     /* Fill parent container */
}`}),e.jsx(C,{title:"Width & Height Demonstrations",children:e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Fixed Dimensions"}),e.jsxs("div",{className:"flex flex-wrap gap-4",children:[e.jsx("div",{className:"bg-blue-500 text-white p-4 flex items-center justify-center rounded shadow-md",style:{width:"200px",height:"100px"},children:e.jsxs("div",{className:"text-center",children:[e.jsx("div",{className:"font-semibold",children:"200px × 100px"}),e.jsx("div",{className:"text-xs opacity-80",children:"Fixed size"})]})}),e.jsx("div",{className:"bg-green-500 text-white p-4 flex items-center justify-center rounded shadow-md",style:{width:"150px",height:"150px"},children:e.jsxs("div",{className:"text-center",children:[e.jsx("div",{className:"font-semibold",children:"150px × 150px"}),e.jsx("div",{className:"text-xs opacity-80",children:"Square"})]})})]})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Percentage Width"}),e.jsxs("div",{className:"space-y-3 bg-zinc-100 dark:bg-zinc-800 p-4 rounded",children:[e.jsx("div",{className:"bg-purple-500 text-white p-4 text-center rounded shadow-md",style:{width:"100%"},children:"width: 100% (full container width)"}),e.jsx("div",{className:"bg-orange-500 text-white p-4 text-center rounded shadow-md",style:{width:"75%"},children:"width: 75%"}),e.jsx("div",{className:"bg-pink-500 text-white p-4 text-center rounded shadow-md",style:{width:"50%"},children:"width: 50%"}),e.jsx("div",{className:"bg-cyan-500 text-white p-4 text-center rounded shadow-md",style:{width:"33.333%"},children:"width: 33.333%"})]})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Viewport Units"}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("div",{className:"bg-indigo-500 text-white p-4 text-center rounded shadow-md",style:{width:"50vw"},children:"width: 50vw (50% of viewport width)"}),e.jsx("div",{className:"bg-violet-500 text-white p-4 flex items-center justify-center rounded shadow-md",style:{height:"20vh"},children:"height: 20vh (20% of viewport height)"})]})]})]})}),e.jsxs(G,{type:"warning",title:"Percentage Height Gotcha",children:[e.jsx("p",{className:"mb-2",children:e.jsx("strong",{children:"Percentage height only works if the parent has an explicit height!"})}),e.jsxs("ul",{className:"space-y-1 text-sm",children:[e.jsxs("li",{children:["• If parent has ",e.jsx("code",{className:"bg-orange-100 dark:bg-orange-900 px-2 py-1 rounded",children:"height: auto"})," (default), child's % height won't work"]}),e.jsxs("li",{children:["• Parent needs ",e.jsx("code",{className:"bg-orange-100 dark:bg-orange-900 px-2 py-1 rounded",children:"height: 100px"})," or ",e.jsx("code",{className:"bg-orange-100 dark:bg-orange-900 px-2 py-1 rounded",children:"height: 100vh"})," etc."]}),e.jsxs("li",{children:["• Alternative: Use ",e.jsx("code",{className:"bg-orange-100 dark:bg-orange-900 px-2 py-1 rounded",children:"min-height: 100vh"})," on parent"]}),e.jsx("li",{children:"• Or use Flexbox/Grid which handle height differently"})]})]})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Max-Width & Max-Height"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:[e.jsx("code",{className:"bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded",children:"max-width"})," and ",e.jsx("code",{className:"bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded",children:"max-height"})," set the maximum size an element can grow to. They're essential for responsive designs and preventing content from becoming too wide."]}),e.jsx(w,{title:"Max-Width & Max-Height Examples",code:`/* Responsive container */
.container {
  width: 100%;          /* Fill available space */
  max-width: 1200px;    /* But never exceed 1200px */
  margin: 0 auto;       /* Center it */
}

/* Responsive image */
.image {
  max-width: 100%;      /* Never overflow container */
  height: auto;         /* Maintain aspect ratio */
}

/* Max height with scroll */
.scrollable {
  max-height: 400px;    /* Limit height */
  overflow-y: auto;     /* Scroll if content exceeds */
}

/* Combined with width */
.flexible {
  width: 90%;
  max-width: 800px;     /* Responsive but capped */
}

/* Max dimensions for modal */
.modal {
  width: 90vw;
  max-width: 600px;
  max-height: 80vh;
  overflow: auto;
}`}),e.jsx(C,{title:"Max-Width Demonstrations",children:e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Responsive Container (width: 100%, max-width: 600px)"}),e.jsx("div",{className:"bg-zinc-100 dark:bg-zinc-800 p-4 rounded",children:e.jsxs("div",{className:"bg-blue-500 text-white p-6 text-center rounded shadow-md",style:{width:"100%",maxWidth:"600px",margin:"0 auto"},children:[e.jsx("div",{className:"font-semibold mb-2",children:"Responsive Box"}),e.jsx("div",{className:"text-sm opacity-90",children:"Resize your browser - I'll shrink below 600px but never grow beyond it"})]})})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Content Cards with Different Max-Widths"}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"bg-green-500 text-white p-4 rounded shadow-md",style:{maxWidth:"400px"},children:[e.jsx("div",{className:"font-semibold mb-1",children:"max-width: 400px"}),e.jsx("div",{className:"text-sm opacity-90",children:"Narrow content card"})]}),e.jsxs("div",{className:"bg-purple-500 text-white p-4 rounded shadow-md",style:{maxWidth:"700px"},children:[e.jsx("div",{className:"font-semibold mb-1",children:"max-width: 700px"}),e.jsx("div",{className:"text-sm opacity-90",children:"Medium content card"})]}),e.jsxs("div",{className:"bg-orange-500 text-white p-4 rounded shadow-md",style:{maxWidth:"100%"},children:[e.jsx("div",{className:"font-semibold mb-1",children:"max-width: 100% (no limit)"}),e.jsx("div",{className:"text-sm opacity-90",children:"Full-width card"})]})]})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Max-Height with Scroll (max-height: 150px)"}),e.jsxs("div",{className:"bg-white dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-600 rounded p-4 overflow-y-auto",style:{maxHeight:"150px"},children:[e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-2",children:"This content has a max-height of 150px. If the content exceeds that height, it becomes scrollable."}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-2",children:"Line 2: Lorem ipsum dolor sit amet, consectetur adipiscing elit."}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-2",children:"Line 3: Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-2",children:"Line 4: Ut enim ad minim veniam, quis nostrud exercitation ullamco."}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-2",children:"Line 5: Duis aute irure dolor in reprehenderit in voluptate velit."}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300",children:"Line 6: Scroll to see me!"})]})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Min-Width & Min-Height"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:[e.jsx("code",{className:"bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded",children:"min-width"})," and ",e.jsx("code",{className:"bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded",children:"min-height"})," set the minimum size an element can shrink to. They prevent elements from becoming too small and ensure readability."]}),e.jsx(w,{title:"Min-Width & Min-Height Examples",code:`/* Minimum button width */
.button {
  min-width: 120px;     /* Never smaller than 120px */
  padding: 12px 24px;
}

/* Minimum card height */
.card {
  min-height: 200px;    /* At least 200px tall */
}

/* Full viewport height */
.full-page {
  min-height: 100vh;    /* At least full viewport height */
}

/* Flexible with constraints */
.flexible-box {
  width: 50%;
  min-width: 300px;     /* Won't shrink below 300px */
  max-width: 800px;     /* Won't grow beyond 800px */
}

/* Content-based with minimum */
.auto-with-min {
  width: auto;          /* Fits content */
  min-width: 200px;     /* But at least 200px */
}`}),e.jsx(C,{title:"Min-Width & Min-Height Demonstrations",children:e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Buttons with min-width: 120px"}),e.jsxs("div",{className:"flex flex-wrap gap-3",children:[e.jsx("button",{className:"bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors",style:{minWidth:"120px"},children:"OK"}),e.jsx("button",{className:"bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition-colors",style:{minWidth:"120px"},children:"Submit"}),e.jsx("button",{className:"bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600 transition-colors",style:{minWidth:"120px"},children:"Long Button Text"})]}),e.jsx("p",{className:"text-xs text-zinc-600 dark:text-zinc-400 mt-2",children:"All buttons maintain minimum 120px width for consistency"})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Cards with min-height: 200px"}),e.jsxs("div",{className:"grid md:grid-cols-3 gap-4",children:[e.jsxs("div",{className:"bg-white dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-600 rounded-lg p-6 shadow-md",style:{minHeight:"200px"},children:[e.jsx("h3",{className:"font-semibold mb-2 dark:text-zinc-100",children:"Short Content"}),e.jsx("p",{className:"text-sm text-zinc-600 dark:text-zinc-400",children:"Still 200px tall"})]}),e.jsxs("div",{className:"bg-white dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-600 rounded-lg p-6 shadow-md",style:{minHeight:"200px"},children:[e.jsx("h3",{className:"font-semibold mb-2 dark:text-zinc-100",children:"Medium Content"}),e.jsx("p",{className:"text-sm text-zinc-600 dark:text-zinc-400",children:"This card has more content but still respects the minimum height of 200 pixels."})]}),e.jsxs("div",{className:"bg-white dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-600 rounded-lg p-6 shadow-md",style:{minHeight:"200px"},children:[e.jsx("h3",{className:"font-semibold mb-2 dark:text-zinc-100",children:"Long Content"}),e.jsx("p",{className:"text-sm text-zinc-600 dark:text-zinc-400",children:"This card has even more content which causes it to grow beyond the minimum height. The minimum height ensures consistency for cards with less content while allowing taller cards when needed."})]})]})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Responsive with Constraints (width: 50%, min-width: 300px, max-width: 600px)"}),e.jsxs("div",{className:"bg-gradient-to-r from-pink-500 to-purple-500 text-white p-6 rounded-lg shadow-lg text-center",style:{width:"50%",minWidth:"300px",maxWidth:"600px",margin:"0 auto"},children:[e.jsx("div",{className:"font-semibold mb-2",children:"Flexible Width with Limits"}),e.jsx("div",{className:"text-sm opacity-90",children:"I'm 50% wide, but never smaller than 300px or larger than 600px"})]})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Intrinsic Sizing Keywords"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:["Modern CSS provides intrinsic sizing keywords that automatically calculate dimensions based on content:",e.jsx("code",{className:"bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded mx-1",children:"min-content"}),",",e.jsx("code",{className:"bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded mx-1",children:"max-content"}),", and",e.jsx("code",{className:"bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded mx-1",children:"fit-content"}),"."]}),e.jsx(w,{title:"Intrinsic Sizing Keywords",code:`/* min-content - smallest size that fits content without overflow */
.min-content {
  width: min-content;  /* As narrow as possible without breaking words */
}

/* max-content - ideal size for content (no wrapping) */
.max-content {
  width: max-content;  /* As wide as content needs (no line breaks) */
}

/* fit-content - use available space but don't exceed max-content */
.fit-content {
  width: fit-content;           /* Smart sizing */
  width: fit-content(500px);    /* Capped at 500px */
}

/* Practical use cases */
.button {
  width: fit-content;  /* Button size fits text exactly */
  padding: 12px 24px;
}

.table-cell {
  width: max-content;  /* Column as wide as longest content */
}

.badge {
  width: fit-content;  /* Badge fits text snugly */
  padding: 4px 12px;
}`}),e.jsx(C,{title:"Intrinsic Sizing Demonstrations",children:e.jsxs("div",{className:"space-y-6 bg-zinc-100 dark:bg-zinc-800 p-6 rounded",children:[e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"width: min-content"}),e.jsx("div",{className:"bg-blue-500 text-white p-4 rounded shadow-md inline-block",style:{width:"min-content"},children:"This text wraps to the narrowest possible width"})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"width: max-content"}),e.jsx("div",{className:"bg-green-500 text-white p-4 rounded shadow-md inline-block",style:{width:"max-content"},children:"This text stays on one line at its maximum content width"})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"width: fit-content"}),e.jsx("div",{className:"bg-purple-500 text-white p-4 rounded shadow-md inline-block",style:{width:"fit-content"},children:"This fits content smartly"})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Practical Examples"}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("button",{className:"bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition-colors",style:{width:"fit-content"},children:"Button with fit-content"}),e.jsxs("div",{className:"flex gap-2",children:[e.jsx("span",{className:"bg-blue-600 text-white px-3 py-1 rounded-full text-sm",style:{width:"fit-content"},children:"Badge 1"}),e.jsx("span",{className:"bg-green-600 text-white px-3 py-1 rounded-full text-sm",style:{width:"fit-content"},children:"Longer Badge 2"}),e.jsx("span",{className:"bg-purple-600 text-white px-3 py-1 rounded-full text-sm",style:{width:"fit-content"},children:"Short"})]})]})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Practical Width & Height Examples"}),e.jsx(w,{title:"Real-World Sizing Patterns",code:`/* Centered container */
.container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

/* Responsive image */
.responsive-image {
  max-width: 100%;
  height: auto;          /* Maintains aspect ratio */
}

/* Full-height section */
.hero {
  min-height: 100vh;     /* At least full viewport */
  display: flex;
  align-items: center;
}

/* Modal */
.modal {
  width: 90vw;
  max-width: 600px;
  max-height: 90vh;
  overflow: auto;
}

/* Sidebar */
.sidebar {
  width: 300px;
  min-height: 100vh;
}

/* Grid item */
.grid-item {
  width: 100%;
  aspect-ratio: 1 / 1;   /* Square */
}

/* Flexible columns */
.column {
  width: 100%;
  max-width: 400px;
}

@media (min-width: 768px) {
  .column {
    width: 50%;
  }
}

/* Button sizing */
.button {
  min-width: 120px;
  height: 44px;          /* Touch-friendly */
  padding: 0 24px;
}

/* Card dimensions */
.card {
  width: 100%;
  min-height: 300px;
  max-width: 500px;
}`}),e.jsx(C,{title:"Common Layout Patterns",children:e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Centered Container"}),e.jsx("div",{className:"bg-gradient-to-r from-blue-500 to-purple-500 p-6 rounded",children:e.jsxs("div",{className:"bg-white dark:bg-zinc-800 p-6 rounded shadow-lg",style:{maxWidth:"900px",margin:"0 auto"},children:[e.jsx("h3",{className:"font-semibold text-lg mb-2 dark:text-zinc-100",children:"Centered Content"}),e.jsx("p",{className:"text-zinc-600 dark:text-zinc-400",children:"width: 100%, max-width: 900px, margin: 0 auto"})]})})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Responsive Grid (min-width for columns)"}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4",children:[1,2,3].map(i=>e.jsxs("div",{className:"bg-white dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-600 rounded-lg p-6 shadow-md",style:{minHeight:"200px"},children:[e.jsxs("h3",{className:"font-semibold mb-2 dark:text-zinc-100",children:["Column ",i]}),e.jsx("p",{className:"text-sm text-zinc-600 dark:text-zinc-400",children:"min-height: 200px ensures equal heights"})]},i))})]})]})})]}),e.jsx(G,{type:"success",title:"Width & Height Best Practices",children:e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Use max-width: 100% for images"})," - Prevents overflow on small screens"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Combine width: 100% with max-width"})," - Creates responsive containers"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Use min-height: 100vh for full-page sections"})," - Ensures full viewport coverage"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Avoid fixed heights when possible"})," - Let content determine height"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Use min-width for buttons"})," - Ensures consistent button sizes"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Prefer box-sizing: border-box"})," - Makes width/height calculations intuitive"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Use viewport units (vw, vh) sparingly"})," - Can cause horizontal scroll on mobile"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Percentage height needs parent height"})," - Or use flexbox/grid instead"]})]})})]})}function Eg(){return e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4",children:"CSS Text Properties"}),e.jsx("p",{className:"text-lg text-zinc-600 dark:text-zinc-400",children:"Style and format text content with alignment, decoration, transformation, spacing, shadows, and overflow properties."})]}),e.jsx(G,{type:"info",title:"Text Styling Overview",children:"CSS provides extensive text styling capabilities beyond just fonts and colors. Control alignment, add decorations, transform case, adjust spacing, create shadows, and handle text overflow. These properties are essential for typography and readability."}),e.jsxs("div",{className:"bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-950/30 dark:to-teal-950/30 border border-emerald-200 dark:border-emerald-800 rounded-xl p-6",children:[e.jsx("h3",{className:"text-xl font-semibold text-emerald-900 dark:text-emerald-300 mb-3",children:"Definition"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 leading-relaxed",children:[e.jsx("strong",{className:"text-emerald-700 dark:text-emerald-400",children:"CSS Text Properties"})," control how text is displayed and formatted within elements. These properties affect alignment (horizontal and vertical), decoration (underlines, strikethroughs), transformation (uppercase, lowercase), spacing (between letters, words, and lines), shadows (for visual effects), and overflow behavior (ellipsis, clipping). Combined with font properties, they provide complete typographic control."]})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Text Alignment"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:["The ",e.jsx("code",{className:"bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded",children:"text-align"})," property controls the horizontal alignment of text within its container. It's one of the most commonly used text properties."]}),e.jsx(w,{title:"Text Alignment Options",code:`/* Horizontal alignment */
.left {
  text-align: left;      /* Default for LTR languages */
}

.center {
  text-align: center;    /* Center text */
}

.right {
  text-align: right;     /* Right align */
}

.justify {
  text-align: justify;   /* Spread across full width */
}

/* Special values */
.start {
  text-align: start;     /* Logical value (depends on direction) */
}

.end {
  text-align: end;       /* Logical value (depends on direction) */
}

/* Vertical alignment (for table cells) */
.vertical {
  vertical-align: top;      /* top, middle, bottom, baseline */
}`}),e.jsx(C,{title:"Text Alignment Demonstrations",children:e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"bg-zinc-100 dark:bg-zinc-800 p-4 rounded border-l-4 border-blue-500",children:[e.jsx("p",{className:"text-left dark:text-zinc-100 font-semibold",children:"text-align: left"}),e.jsx("p",{className:"text-left dark:text-zinc-300 text-sm",children:"This text is aligned to the left edge. Default for most Western languages."})]}),e.jsxs("div",{className:"bg-zinc-100 dark:bg-zinc-800 p-4 rounded border-l-4 border-green-500",children:[e.jsx("p",{className:"text-center dark:text-zinc-100 font-semibold",children:"text-align: center"}),e.jsx("p",{className:"text-center dark:text-zinc-300 text-sm",children:"This text is centered within its container. Great for headings and standalone text."})]}),e.jsxs("div",{className:"bg-zinc-100 dark:bg-zinc-800 p-4 rounded border-l-4 border-purple-500",children:[e.jsx("p",{className:"text-right dark:text-zinc-100 font-semibold",children:"text-align: right"}),e.jsx("p",{className:"text-right dark:text-zinc-300 text-sm",children:"This text is aligned to the right edge. Useful for numbers and RTL languages."})]}),e.jsxs("div",{className:"bg-zinc-100 dark:bg-zinc-800 p-4 rounded border-l-4 border-orange-500",children:[e.jsx("p",{className:"text-justify dark:text-zinc-100 font-semibold mb-2",children:"text-align: justify"}),e.jsx("p",{className:"text-justify dark:text-zinc-300 text-sm",children:"Justified text spreads content across the full width by adjusting spacing between words. This creates clean, aligned edges on both left and right sides, similar to newspaper columns. However, it can create awkward spacing with short lines or narrow containers."})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Text Decoration"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:["The ",e.jsx("code",{className:"bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded",children:"text-decoration"})," property adds lines to text: underlines, overlines, and line-throughs. You can also control the style, color, and thickness of these decorations."]}),e.jsx(w,{title:"Text Decoration Properties",code:`/* Basic decorations */
.underline {
  text-decoration: underline;        /* Line below text */
}

.overline {
  text-decoration: overline;         /* Line above text */
}

.line-through {
  text-decoration: line-through;     /* Line through text */
}

.none {
  text-decoration: none;             /* Remove decoration (e.g., from links) */
}

/* Advanced decorations */
.styled-underline {
  text-decoration: underline wavy red;  /* style and color */
}

.custom-decoration {
  text-decoration-line: underline;
  text-decoration-style: dotted;     /* solid, double, dotted, dashed, wavy */
  text-decoration-color: #3498db;
  text-decoration-thickness: 2px;
}

/* Multiple decorations */
.multiple {
  text-decoration: underline overline;
}

/* Underline offset */
.offset-underline {
  text-decoration: underline;
  text-underline-offset: 5px;       /* Distance from text */
}`}),e.jsx(C,{title:"Text Decoration Gallery",children:e.jsxs("div",{className:"space-y-6 bg-white dark:bg-zinc-800 p-6 rounded-lg",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Basic Decorations"}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("p",{className:"underline dark:text-zinc-100 text-lg",children:"Underlined text"}),e.jsx("p",{className:"overline dark:text-zinc-100 text-lg",children:"Overlined text"}),e.jsx("p",{className:"line-through dark:text-zinc-100 text-lg",children:"Line-through text (strikethrough)"}),e.jsx("a",{href:"#",className:"text-blue-600 dark:text-blue-400 no-underline text-lg",children:"Link without underline (text-decoration: none)"})]})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Styled Decorations"}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("p",{className:"dark:text-zinc-100 text-lg",style:{textDecoration:"underline wavy red"},children:"Wavy red underline"}),e.jsx("p",{className:"dark:text-zinc-100 text-lg",style:{textDecoration:"underline dotted blue",textDecorationThickness:"3px"},children:"Dotted blue underline (thick)"}),e.jsx("p",{className:"dark:text-zinc-100 text-lg",style:{textDecoration:"underline double green"},children:"Double green underline"}),e.jsx("p",{className:"dark:text-zinc-100 text-lg",style:{textDecoration:"underline solid purple",textUnderlineOffset:"8px",textDecorationThickness:"2px"},children:"Underline with offset"})]})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Multiple Decorations"}),e.jsx("p",{className:"dark:text-zinc-100 text-xl",style:{textDecoration:"underline overline"},children:"Both underline and overline"})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Text Transformation"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:["The ",e.jsx("code",{className:"bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded",children:"text-transform"})," property changes the capitalization of text without altering the HTML content. Perfect for consistent styling of headings and labels."]}),e.jsx(w,{title:"Text Transform Options",code:`/* Transform cases */
.uppercase {
  text-transform: uppercase;    /* ALL CAPS */
}

.lowercase {
  text-transform: lowercase;    /* all lowercase */
}

.capitalize {
  text-transform: capitalize;   /* Capitalize Each Word */
}

.none {
  text-transform: none;         /* Original case */
}

/* Common use cases */
.heading {
  text-transform: uppercase;
  letter-spacing: 2px;          /* Often combined */
}

.button-text {
  text-transform: uppercase;
  font-weight: 600;
}

.title {
  text-transform: capitalize;
}`}),e.jsx(C,{title:"Text Transform Demonstrations",children:e.jsxs("div",{className:"space-y-6 bg-white dark:bg-zinc-800 p-6 rounded-lg",children:[e.jsxs("div",{className:"grid md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-950/30 p-4 rounded border-l-4 border-blue-500",children:[e.jsx("p",{className:"text-sm font-semibold mb-2 text-blue-700 dark:text-blue-400",children:'Input: "hello world"'}),e.jsx("p",{className:"uppercase text-xl font-bold dark:text-zinc-100",children:"hello world"}),e.jsx("p",{className:"text-xs text-zinc-600 dark:text-zinc-400 mt-1",children:"text-transform: uppercase"})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-950/30 p-4 rounded border-l-4 border-green-500",children:[e.jsx("p",{className:"text-sm font-semibold mb-2 text-green-700 dark:text-green-400",children:'Input: "HELLO WORLD"'}),e.jsx("p",{className:"lowercase text-xl font-bold dark:text-zinc-100",children:"HELLO WORLD"}),e.jsx("p",{className:"text-xs text-zinc-600 dark:text-zinc-400 mt-1",children:"text-transform: lowercase"})]}),e.jsxs("div",{className:"bg-purple-50 dark:bg-purple-950/30 p-4 rounded border-l-4 border-purple-500",children:[e.jsx("p",{className:"text-sm font-semibold mb-2 text-purple-700 dark:text-purple-400",children:'Input: "hello world css"'}),e.jsx("p",{className:"capitalize text-xl font-bold dark:text-zinc-100",children:"hello world css"}),e.jsx("p",{className:"text-xs text-zinc-600 dark:text-zinc-400 mt-1",children:"text-transform: capitalize"})]}),e.jsxs("div",{className:"bg-orange-50 dark:bg-orange-950/30 p-4 rounded border-l-4 border-orange-500",children:[e.jsx("p",{className:"text-sm font-semibold mb-2 text-orange-700 dark:text-orange-400",children:'Input: "Hello World"'}),e.jsx("p",{className:"text-xl font-bold dark:text-zinc-100",style:{textTransform:"none"},children:"Hello World"}),e.jsx("p",{className:"text-xs text-zinc-600 dark:text-zinc-400 mt-1",children:"text-transform: none (original)"})]})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Practical Examples"}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("button",{className:"bg-blue-600 text-white px-6 py-3 rounded-lg uppercase font-semibold tracking-wide hover:bg-blue-700 transition-colors",children:"button text"}),e.jsx("h3",{className:"uppercase text-2xl font-bold tracking-wider dark:text-zinc-100",style:{letterSpacing:"3px"},children:"section heading"}),e.jsx("p",{className:"capitalize text-lg dark:text-zinc-100",children:"this is a capitalized title for each word"})]})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Text Spacing"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Control spacing between letters, words, and lines to improve readability and create visual effects. Proper spacing is crucial for professional typography."}),e.jsx(w,{title:"Text Spacing Properties",code:`/* Letter spacing (tracking) */
.letter-spaced {
  letter-spacing: 2px;      /* Space between characters */
  letter-spacing: 0.1em;    /* Relative spacing */
  letter-spacing: -1px;     /* Negative allowed */
}

/* Word spacing */
.word-spaced {
  word-spacing: 5px;        /* Space between words */
  word-spacing: 0.2em;
}

/* Line height (leading) */
.line-height {
  line-height: 1.6;         /* Unitless (recommended) */
  line-height: 24px;        /* Fixed height */
  line-height: 150%;        /* Percentage */
}

/* Text indent (first line) */
.indented {
  text-indent: 30px;        /* Indent first line */
  text-indent: 2em;
  text-indent: -20px;       /* Negative (hanging indent) */
}

/* White space control */
.preserve {
  white-space: pre;         /* Preserve whitespace */
  white-space: nowrap;      /* No line breaks */
  white-space: pre-wrap;    /* Preserve, but wrap */
}

/* Combining for typography */
.beautiful-text {
  line-height: 1.8;
  letter-spacing: 0.3px;
  word-spacing: 2px;
}`}),e.jsx(C,{title:"Text Spacing Demonstrations",children:e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Letter Spacing (Tracking)"}),e.jsxs("div",{className:"space-y-3 bg-white dark:bg-zinc-800 p-4 rounded",children:[e.jsx("p",{className:"dark:text-zinc-100",style:{letterSpacing:"-1px"},children:"Tight spacing (letter-spacing: -1px)"}),e.jsx("p",{className:"dark:text-zinc-100",style:{letterSpacing:"0"},children:"Normal spacing (letter-spacing: 0)"}),e.jsx("p",{className:"dark:text-zinc-100",style:{letterSpacing:"2px"},children:"Wide spacing (letter-spacing: 2px)"}),e.jsx("p",{className:"dark:text-zinc-100 text-2xl font-bold uppercase",style:{letterSpacing:"5px"},children:"Very Wide (letter-spacing: 5px)"})]})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Word Spacing"}),e.jsxs("div",{className:"space-y-3 bg-white dark:bg-zinc-800 p-4 rounded",children:[e.jsx("p",{className:"dark:text-zinc-100",children:"Normal word spacing looks like this"}),e.jsx("p",{className:"dark:text-zinc-100",style:{wordSpacing:"10px"},children:"Increased word spacing looks like this"}),e.jsx("p",{className:"dark:text-zinc-100",style:{wordSpacing:"20px"},children:"Much wider word spacing looks like this"})]})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Line Height (Leading)"}),e.jsxs("div",{className:"grid md:grid-cols-3 gap-4",children:[e.jsxs("div",{className:"bg-red-50 dark:bg-red-950/30 p-4 rounded",children:[e.jsx("p",{className:"text-sm font-semibold mb-2 text-red-700 dark:text-red-400",children:"Tight (1.2)"}),e.jsx("p",{className:"dark:text-zinc-100 text-sm",style:{lineHeight:"1.2"},children:"This paragraph has tight line spacing. The lines are close together, which can make long text harder to read."})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-950/30 p-4 rounded",children:[e.jsx("p",{className:"text-sm font-semibold mb-2 text-green-700 dark:text-green-400",children:"Normal (1.6)"}),e.jsx("p",{className:"dark:text-zinc-100 text-sm",style:{lineHeight:"1.6"},children:"This paragraph has normal line spacing. It's comfortable to read and is recommended for body text."})]}),e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-950/30 p-4 rounded",children:[e.jsx("p",{className:"text-sm font-semibold mb-2 text-blue-700 dark:text-blue-400",children:"Loose (2.0)"}),e.jsx("p",{className:"dark:text-zinc-100 text-sm",style:{lineHeight:"2.0"},children:"This paragraph has loose line spacing. Lines are far apart, creating an airy, spacious feel."})]})]})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Text Indent"}),e.jsxs("div",{className:"space-y-4 bg-white dark:bg-zinc-800 p-4 rounded",children:[e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-2 text-zinc-600 dark:text-zinc-400",children:"Standard Indent (30px)"}),e.jsx("p",{className:"dark:text-zinc-100",style:{textIndent:"30px"},children:"This paragraph has a first-line indent of 30 pixels. This is commonly used in books and articles to indicate new paragraphs. Subsequent lines are not indented, only the first line."})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-2 text-zinc-600 dark:text-zinc-400",children:"Hanging Indent (-20px with padding)"}),e.jsx("p",{className:"dark:text-zinc-100 pl-5",style:{textIndent:"-20px"},children:"This paragraph has a hanging indent where the first line sticks out to the left. Commonly used for bullet points and bibliographies."})]})]})]})]})}),e.jsx(G,{type:"tip",title:"Line Height Best Practice",children:e.jsxs("ul",{className:"space-y-1",children:[e.jsxs("li",{children:["• Use ",e.jsx("strong",{children:"unitless values"})," for line-height (e.g., 1.6 instead of 24px)"]}),e.jsx("li",{children:"• Unitless values scale proportionally with font size"}),e.jsx("li",{children:"• Recommended: 1.4-1.6 for body text, 1.2-1.3 for headings"}),e.jsx("li",{children:"• Larger line-height improves readability for long-form content"})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Text Shadow"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:["The ",e.jsx("code",{className:"bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded",children:"text-shadow"})," property adds shadow effects to text. You can create subtle depth, dramatic effects, or glowing text with multiple shadows."]}),e.jsx(w,{title:"Text Shadow Syntax",code:`/* Syntax: offset-x offset-y blur-radius color */
.simple-shadow {
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
  /* x: 2px right, y: 2px down, blur: 4px, color: semi-transparent black */
}

/* No blur */
.sharp-shadow {
  text-shadow: 3px 3px 0 #000;
}

/* Glow effect */
.glow {
  text-shadow: 0 0 10px #fff, 0 0 20px #3498db, 0 0 30px #3498db;
}

/* Multiple shadows */
.layered {
  text-shadow: 
    2px 2px 0 #000,
    4px 4px 0 #666,
    6px 6px 0 #999;
}

/* Outline effect */
.outline {
  text-shadow:
    -1px -1px 0 #000,
    1px -1px 0 #000,
    -1px 1px 0 #000,
    1px 1px 0 #000;
}

/* 3D effect */
.three-d {
  text-shadow:
    1px 1px 0 #ccc,
    2px 2px 0 #ccc,
    3px 3px 0 #ccc,
    4px 4px 0 #ccc,
    5px 5px 0 #ccc,
    6px 6px 10px rgba(0, 0, 0, 0.4);
}`}),e.jsx(C,{title:"Text Shadow Gallery",children:e.jsxs("div",{className:"space-y-8 bg-gradient-to-br from-zinc-900 to-zinc-800 p-8 rounded-lg",children:[e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-4 text-zinc-400",children:"Subtle Shadow"}),e.jsx("h3",{className:"text-4xl text-white font-bold",style:{textShadow:"2px 2px 4px rgba(0,0,0,0.8)"},children:"Elegant Shadow"})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-4 text-zinc-400",children:"Sharp Shadow (No Blur)"}),e.jsx("h3",{className:"text-4xl text-white font-bold",style:{textShadow:"4px 4px 0 #3498db"},children:"Sharp & Bold"})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-4 text-zinc-400",children:"Glowing Text"}),e.jsx("h3",{className:"text-4xl text-white font-bold",style:{textShadow:"0 0 10px #fff, 0 0 20px #3498db, 0 0 30px #3498db, 0 0 40px #3498db"},children:"Neon Glow"})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-4 text-zinc-400",children:"Multiple Layered Shadows"}),e.jsx("h3",{className:"text-4xl text-white font-bold",style:{textShadow:"3px 3px 0 #e74c3c, 6px 6px 0 #f39c12, 9px 9px 0 #f1c40f"},children:"Layered Effect"})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-4 text-zinc-400",children:"3D Text"}),e.jsx("h3",{className:"text-5xl font-bold",style:{color:"#e74c3c",textShadow:"1px 1px 0 #c0392b, 2px 2px 0 #c0392b, 3px 3px 0 #c0392b, 4px 4px 0 #c0392b, 5px 5px 0 #c0392b, 6px 6px 10px rgba(0,0,0,0.6)"},children:"3D TEXT"})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-4 text-zinc-400",children:"Text Outline"}),e.jsx("h3",{className:"text-4xl font-bold",style:{color:"#fff",textShadow:"-2px -2px 0 #000, 2px -2px 0 #000, -2px 2px 0 #000, 2px 2px 0 #000"},children:"Outlined Text"})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-4 text-zinc-400",children:"Colorful Glow"}),e.jsx("h3",{className:"text-4xl text-white font-bold",style:{textShadow:"0 0 5px #fff, 0 0 10px #ff00de, 0 0 20px #ff00de, 0 0 30px #ff00de"},children:"Vibrant Glow"})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Text Overflow & White Space"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:["Control how text behaves when it doesn't fit in its container. Use ",e.jsx("code",{className:"bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded",children:"text-overflow"}),",",e.jsx("code",{className:"bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded mx-1",children:"overflow"}),", and",e.jsx("code",{className:"bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded mx-1",children:"white-space"})," together."]}),e.jsx(w,{title:"Text Overflow Properties",code:`/* Ellipsis (...) for overflow text */
.ellipsis {
  white-space: nowrap;       /* Prevent wrapping */
  overflow: hidden;          /* Hide overflow */
  text-overflow: ellipsis;   /* Show ... */
}

/* Line clamp (multi-line ellipsis) */
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;     /* Number of lines */
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* White space control */
.preserve {
  white-space: pre;          /* Preserve whitespace & newlines */
}

.nowrap {
  white-space: nowrap;       /* No line breaks */
}

.pre-wrap {
  white-space: pre-wrap;     /* Preserve whitespace, allow wrapping */
}

.pre-line {
  white-space: pre-line;     /* Preserve newlines only */
}

/* Word breaking */
.break-word {
  word-break: break-word;    /* Break long words */
  overflow-wrap: break-word; /* Alternative property */
}

.break-all {
  word-break: break-all;     /* Break anywhere */
}`}),e.jsx(C,{title:"Text Overflow Demonstrations",children:e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Single-Line Ellipsis"}),e.jsxs("div",{className:"bg-white dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-600 rounded p-4",style:{maxWidth:"300px"},children:[e.jsx("p",{className:"font-semibold mb-2 dark:text-zinc-100",children:"Normal (wraps):"}),e.jsx("p",{className:"dark:text-zinc-300 mb-4",children:"This is a very long text that will wrap to multiple lines normally"}),e.jsx("p",{className:"font-semibold mb-2 dark:text-zinc-100",children:"With Ellipsis:"}),e.jsx("p",{className:"dark:text-zinc-300 whitespace-nowrap overflow-hidden text-ellipsis",children:"This is a very long text that will show ellipsis when it overflows"})]})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Multi-Line Clamp (2 lines)"}),e.jsx("div",{className:"bg-white dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-600 rounded p-4",style:{maxWidth:"400px"},children:e.jsx("p",{className:"dark:text-zinc-300",style:{display:"-webkit-box",WebkitLineClamp:2,WebkitBoxOrient:"vertical",overflow:"hidden"},children:"This is a longer paragraph that demonstrates multi-line text clamping. The text will be truncated after two lines with an ellipsis. Any additional content beyond the second line will be hidden completely. You won't see this part of the text."})})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"White Space Options"}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-zinc-100 dark:bg-zinc-800 p-4 rounded",children:[e.jsx("p",{className:"text-sm font-semibold mb-2 text-zinc-600 dark:text-zinc-400",children:"white-space: nowrap"}),e.jsx("p",{className:"dark:text-zinc-300 whitespace-nowrap overflow-auto text-sm",children:"This text will not wrap to a new line no matter how long it gets"})]}),e.jsxs("div",{className:"bg-zinc-100 dark:bg-zinc-800 p-4 rounded",children:[e.jsx("p",{className:"text-sm font-semibold mb-2 text-zinc-600 dark:text-zinc-400",children:"white-space: pre-wrap"}),e.jsx("p",{className:"dark:text-zinc-300 whitespace-pre-wrap text-sm",children:"This   text    preserves    spaces and newlines but still wraps"})]})]})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Word Breaking"}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-white dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-600 rounded p-4",style:{maxWidth:"200px"},children:[e.jsx("p",{className:"text-sm font-semibold mb-2 text-zinc-600 dark:text-zinc-400",children:"Normal (overflow)"}),e.jsx("p",{className:"dark:text-zinc-300 text-sm",children:"Supercalifragilisticexpialidocious"})]}),e.jsxs("div",{className:"bg-white dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-600 rounded p-4",style:{maxWidth:"200px"},children:[e.jsx("p",{className:"text-sm font-semibold mb-2 text-zinc-600 dark:text-zinc-400",children:"word-break: break-word"}),e.jsx("p",{className:"dark:text-zinc-300 text-sm break-words",children:"Supercalifragilisticexpialidocious"})]})]})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Practical Text Styling Examples"}),e.jsx(C,{title:"Real-World Text Patterns",children:e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Article Heading"}),e.jsxs("div",{className:"bg-white dark:bg-zinc-800 p-6 rounded-lg border border-zinc-200 dark:border-zinc-700",children:[e.jsx("h2",{className:"text-3xl font-bold mb-2 uppercase tracking-wide dark:text-zinc-100",style:{letterSpacing:"2px"},children:"Article Title"}),e.jsx("p",{className:"text-zinc-500 dark:text-zinc-400 text-sm",children:"By Author Name • March 4, 2026"})]})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Card with Text Overflow"}),e.jsx("div",{className:"bg-white dark:bg-zinc-800 rounded-lg shadow-md overflow-hidden",style:{maxWidth:"300px"},children:e.jsxs("div",{className:"p-6",children:[e.jsx("h3",{className:"font-semibold text-lg mb-2 whitespace-nowrap overflow-hidden text-ellipsis dark:text-zinc-100",children:"This is a very long card title that gets truncated"}),e.jsx("p",{className:"text-sm text-zinc-600 dark:text-zinc-400",style:{display:"-webkit-box",WebkitLineClamp:3,WebkitBoxOrient:"vertical",overflow:"hidden"},children:"This is the card description that will be clamped to three lines maximum. Any text beyond three lines will be hidden with an ellipsis. This helps maintain consistent card heights in a grid layout."})]})})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Styled Quote"}),e.jsxs("blockquote",{className:"border-l-4 border-blue-500 pl-6 py-4 bg-blue-50 dark:bg-blue-950/30 rounded-r",children:[e.jsx("p",{className:"text-xl italic dark:text-zinc-100",style:{lineHeight:"1.8",letterSpacing:"0.3px"},children:'"Typography is the craft of endowing human language with a durable visual form."'}),e.jsx("p",{className:"text-sm text-zinc-600 dark:text-zinc-400 mt-3",children:"— Robert Bringhurst"})]})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Buttons with Text Transform"}),e.jsxs("div",{className:"flex flex-wrap gap-3",children:[e.jsx("button",{className:"bg-blue-600 text-white px-6 py-3 rounded-lg uppercase font-semibold tracking-wide hover:bg-blue-700 transition-colors text-sm",children:"Primary Action"}),e.jsx("button",{className:"border-2 border-blue-600 text-blue-600 dark:text-blue-400 dark:border-blue-400 px-6 py-3 rounded-lg uppercase font-semibold tracking-wide hover:bg-blue-50 dark:hover:bg-blue-950/20 transition-colors text-sm",children:"Secondary"})]})]})]})})]}),e.jsx(G,{type:"success",title:"Text Styling Best Practices",children:e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Use text-align: center for headings"})," - Creates visual focus"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Remove link underlines sparingly"})," - Underlines aid usability"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Combine uppercase with letter-spacing"})," - Improves readability"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Use line-height: 1.5-1.8 for body text"})," - Enhances readability"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Apply text-overflow: ellipsis for long titles"})," - Prevents layout breaking"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Use subtle text-shadows"})," - Heavy shadows reduce readability"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Be consistent with text-transform"})," - Don't mix cases randomly"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Test text-overflow on mobile"})," - Ensure content is accessible"]})]})})]})}function Rg(){return e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4",children:"CSS Fonts"}),e.jsx("p",{className:"text-lg text-zinc-600 dark:text-zinc-400",children:"Control typography with font family, size, weight, style, and variant properties to create beautiful, readable text."})]}),e.jsx(G,{type:"info",title:"Typography Fundamentals",children:"Font properties are the foundation of web typography. They control typeface selection, text size, weight (thickness), style (italic/normal), and special variants. Good typography improves readability, establishes visual hierarchy, and reinforces your design's personality."}),e.jsxs("div",{className:"bg-gradient-to-r from-indigo-50 to-blue-50 dark:from-indigo-950/30 dark:to-blue-950/30 border border-indigo-200 dark:border-indigo-800 rounded-xl p-6",children:[e.jsx("h3",{className:"text-xl font-semibold text-indigo-900 dark:text-indigo-300 mb-3",children:"Definition"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 leading-relaxed",children:[e.jsx("strong",{className:"text-indigo-700 dark:text-indigo-400",children:"CSS Font Properties"})," control the visual appearance of text characters. Font-family selects the typeface, font-size controls character height, font-weight adjusts thickness, font-style enables italics, and font-variant provides special effects like small-caps. Together, these properties give you complete control over typography, enabling you to create readable, accessible, and visually appealing text across all devices."]})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Font Family"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:["The ",e.jsx("code",{className:"bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded",children:"font-family"})," property specifies which typeface to use. Always provide fallbacks in case the primary font isn't available, ending with a generic family (serif, sans-serif, monospace)."]}),e.jsx(w,{title:"Font Family Syntax",code:`/* System fonts (web-safe) */
.serif {
  font-family: Georgia, 'Times New Roman', Times, serif;
}

.sans-serif {
  font-family: Arial, Helvetica, sans-serif;
}

.monospace {
  font-family: 'Courier New', Courier, monospace;
}

/* Modern system font stack */
.system {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 
               Roboto, Oxygen, Ubuntu, sans-serif;
}

/* Custom web fonts */
.custom {
  font-family: 'Roboto', Arial, sans-serif;
}

/* Multiple word font names need quotes */
.quoted {
  font-family: "Open Sans", sans-serif;
}

/* Generic font families (fallback) */
.generic {
  font-family: serif;        /* Fonts with serifs */
  font-family: sans-serif;   /* Clean, modern fonts */
  font-family: monospace;    /* Fixed-width fonts */
  font-family: cursive;      /* Handwriting style */
  font-family: fantasy;      /* Decorative fonts */
}`}),e.jsx(C,{title:"Font Family Gallery",children:e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Serif Fonts (Traditional)"}),e.jsxs("div",{className:"space-y-3 bg-white dark:bg-zinc-800 p-6 rounded-lg",children:[e.jsx("p",{className:"text-2xl dark:text-zinc-100",style:{fontFamily:"Georgia, serif"},children:"Georgia - Elegant serif font"}),e.jsx("p",{className:"text-2xl dark:text-zinc-100",style:{fontFamily:'"Times New Roman", Times, serif'},children:"Times New Roman - Classic serif"}),e.jsx("p",{className:"text-sm text-zinc-600 dark:text-zinc-400",children:"Serifs are small lines at the ends of letters. Good for body text in print and formal designs."})]})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Sans-Serif Fonts (Modern)"}),e.jsxs("div",{className:"space-y-3 bg-white dark:bg-zinc-800 p-6 rounded-lg",children:[e.jsx("p",{className:"text-2xl dark:text-zinc-100",style:{fontFamily:"Arial, Helvetica, sans-serif"},children:"Arial - Clean and readable"}),e.jsx("p",{className:"text-2xl dark:text-zinc-100",style:{fontFamily:"Verdana, Geneva, sans-serif"},children:"Verdana - Designed for screens"}),e.jsx("p",{className:"text-2xl dark:text-zinc-100",style:{fontFamily:"-apple-system, BlinkMacSystemFont, sans-serif"},children:"System Font - Native OS font"}),e.jsx("p",{className:"text-sm text-zinc-600 dark:text-zinc-400",children:"Sans-serif fonts have no decorative strokes. Perfect for web, modern designs, and UI elements."})]})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Monospace Fonts (Code)"}),e.jsxs("div",{className:"space-y-3 bg-white dark:bg-zinc-800 p-6 rounded-lg",children:[e.jsx("p",{className:"text-xl dark:text-zinc-100",style:{fontFamily:'"Courier New", Courier, monospace'},children:"Courier New - Fixed-width font"}),e.jsx("p",{className:"text-xl dark:text-zinc-100",style:{fontFamily:'Monaco, "Lucida Console", monospace'},children:"Monaco - Popular for code"}),e.jsx("p",{className:"text-sm text-zinc-600 dark:text-zinc-400",children:"All characters have the same width. Essential for code, tables, and ASCII art."})]})]})]})}),e.jsx(G,{type:"tip",title:"Font Stack Best Practices",children:e.jsxs("ul",{className:"space-y-1",children:[e.jsxs("li",{children:["• Always provide ",e.jsx("strong",{children:"fallback fonts"})," in order of preference"]}),e.jsxs("li",{children:["• End with a ",e.jsx("strong",{children:"generic family"})," (serif, sans-serif, monospace)"]}),e.jsxs("li",{children:["• Use quotes for ",e.jsx("strong",{children:"multi-word font names"}),': "Times New Roman"']}),e.jsxs("li",{children:["• Consider using ",e.jsx("strong",{children:"system font stacks"})," for faster loading"]}),e.jsx("li",{children:"• Test fallbacks to ensure readable alternatives"})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Font Size"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:["The ",e.jsx("code",{className:"bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded",children:"font-size"})," property controls text size. Use relative units (rem, em) for scalability and accessibility, or absolute units (px) for precise control."]}),e.jsx(w,{title:"Font Size Units & Examples",code:`/* Absolute units (fixed size) */
.pixels {
  font-size: 16px;           /* Pixels - precise but not scalable */
}

/* Relative units (recommended) */
.rem {
  font-size: 1rem;           /* Relative to root (html) font size */
  font-size: 1.5rem;         /* 1.5 × root font size (usually 24px) */
}

.em {
  font-size: 1.2em;          /* Relative to parent font size */
  /* Note: em compounds with nested elements! */
}

/* Percentage */
.percent {
  font-size: 120%;           /* 120% of parent font size */
}

/* Viewport units (responsive) */
.viewport {
  font-size: 5vw;            /* 5% of viewport width */
  font-size: 3vh;            /* 3% of viewport height */
}

/* Keywords */
.keywords {
  font-size: small;          /* xx-small, x-small, small, medium, large, x-large, xx-large */
  font-size: smaller;        /* Relative to parent */
  font-size: larger;         /* Relative to parent */
}

/* Responsive font sizing */
.responsive {
  font-size: clamp(1rem, 2vw + 1rem, 3rem);
  /* min: 1rem, preferred: 2vw + 1rem, max: 3rem */
}

/* Common scale */
.h1 { font-size: 2.5rem; }   /* 40px */
.h2 { font-size: 2rem; }     /* 32px */
.h3 { font-size: 1.75rem; }  /* 28px */
.h4 { font-size: 1.5rem; }   /* 24px */
.h5 { font-size: 1.25rem; }  /* 20px */
.h6 { font-size: 1rem; }     /* 16px */
.body { font-size: 1rem; }   /* 16px */
.small { font-size: 0.875rem; } /* 14px */`}),e.jsx(C,{title:"Font Size Demonstrations",children:e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Absolute Sizes (Pixels)"}),e.jsxs("div",{className:"space-y-2 bg-white dark:bg-zinc-800 p-6 rounded-lg",children:[e.jsx("p",{className:"dark:text-zinc-100",style:{fontSize:"12px"},children:"12px - Small text"}),e.jsx("p",{className:"dark:text-zinc-100",style:{fontSize:"14px"},children:"14px - Small-medium text"}),e.jsx("p",{className:"dark:text-zinc-100",style:{fontSize:"16px"},children:"16px - Base/body text"}),e.jsx("p",{className:"dark:text-zinc-100",style:{fontSize:"20px"},children:"20px - Large text"}),e.jsx("p",{className:"dark:text-zinc-100",style:{fontSize:"24px"},children:"24px - Heading text"}),e.jsx("p",{className:"dark:text-zinc-100",style:{fontSize:"32px"},children:"32px - Large heading"}),e.jsx("p",{className:"dark:text-zinc-100",style:{fontSize:"48px"},children:"48px - Hero text"})]})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Relative Sizes (REM)"}),e.jsxs("div",{className:"space-y-2 bg-white dark:bg-zinc-800 p-6 rounded-lg",children:[e.jsx("p",{className:"dark:text-zinc-100",style:{fontSize:"0.75rem"},children:"0.75rem (12px) - Small"}),e.jsx("p",{className:"dark:text-zinc-100",style:{fontSize:"0.875rem"},children:"0.875rem (14px) - Small-medium"}),e.jsx("p",{className:"dark:text-zinc-100",style:{fontSize:"1rem"},children:"1rem (16px) - Base size"}),e.jsx("p",{className:"dark:text-zinc-100",style:{fontSize:"1.25rem"},children:"1.25rem (20px) - Medium-large"}),e.jsx("p",{className:"dark:text-zinc-100",style:{fontSize:"1.5rem"},children:"1.5rem (24px) - Large"}),e.jsx("p",{className:"dark:text-zinc-100",style:{fontSize:"2rem"},children:"2rem (32px) - Extra large"}),e.jsx("p",{className:"dark:text-zinc-100",style:{fontSize:"3rem"},children:"3rem (48px) - Hero"})]})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Typography Scale"}),e.jsxs("div",{className:"space-y-3 bg-white dark:bg-zinc-800 p-6 rounded-lg",children:[e.jsx("h1",{className:"dark:text-zinc-100",style:{fontSize:"2.5rem",fontWeight:"bold"},children:"Heading 1 (2.5rem)"}),e.jsx("h2",{className:"dark:text-zinc-100",style:{fontSize:"2rem",fontWeight:"bold"},children:"Heading 2 (2rem)"}),e.jsx("h3",{className:"dark:text-zinc-100",style:{fontSize:"1.75rem",fontWeight:"bold"},children:"Heading 3 (1.75rem)"}),e.jsx("h4",{className:"dark:text-zinc-100",style:{fontSize:"1.5rem",fontWeight:"bold"},children:"Heading 4 (1.5rem)"}),e.jsx("h5",{className:"dark:text-zinc-100",style:{fontSize:"1.25rem",fontWeight:"bold"},children:"Heading 5 (1.25rem)"}),e.jsx("h6",{className:"dark:text-zinc-100",style:{fontSize:"1rem",fontWeight:"bold"},children:"Heading 6 (1rem)"}),e.jsx("p",{className:"dark:text-zinc-300",style:{fontSize:"1rem"},children:"Body text (1rem) - Lorem ipsum dolor sit amet"}),e.jsx("p",{className:"dark:text-zinc-400",style:{fontSize:"0.875rem"},children:"Small text (0.875rem) - Supporting information"})]})]})]})}),e.jsx(G,{type:"warning",title:"Font Size Accessibility",children:e.jsxs("ul",{className:"space-y-1",children:[e.jsxs("li",{children:["• ",e.jsx("strong",{children:"Never use font-size below 14px"})," for body text (accessibility issue)"]}),e.jsxs("li",{children:["• ",e.jsx("strong",{children:"Use rem instead of px"})," - allows users to adjust text size in browser"]}),e.jsxs("li",{children:["• ",e.jsx("strong",{children:"Avoid em for font-size"})," - compounds with nesting (1.2em × 1.2em = 1.44em)"]}),e.jsx("li",{children:"• Set base font-size on html element, use rem for everything else"})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Font Weight"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:["The ",e.jsx("code",{className:"bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded",children:"font-weight"})," property controls the thickness or boldness of text. Values range from 100 (thin) to 900 (black), with 400 as normal and 700 as bold."]}),e.jsx(w,{title:"Font Weight Values",code:`/* Numeric values (100-900) */
.thin { font-weight: 100; }       /* Thin/Hairline */
.extra-light { font-weight: 200; } /* Extra Light */
.light { font-weight: 300; }       /* Light */
.normal { font-weight: 400; }      /* Normal/Regular (default) */
.medium { font-weight: 500; }      /* Medium */
.semi-bold { font-weight: 600; }   /* Semi Bold */
.bold { font-weight: 700; }        /* Bold */
.extra-bold { font-weight: 800; }  /* Extra Bold */
.black { font-weight: 900; }       /* Black/Heavy */

/* Keyword values */
.keyword-normal { font-weight: normal; }  /* Same as 400 */
.keyword-bold { font-weight: bold; }      /* Same as 700 */
.bolder { font-weight: bolder; }          /* Relative to parent */
.lighter { font-weight: lighter; }        /* Relative to parent */

/* Common use cases */
.heading {
  font-weight: 700;  /* Bold for emphasis */
}

.body {
  font-weight: 400;  /* Normal for readability */
}

.subtle {
  font-weight: 300;  /* Light for secondary text */
}

/* Note: Not all fonts support all weights! */
/* Check if your font family has the weight available */`}),e.jsx(C,{title:"Font Weight Scale",children:e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-white dark:bg-zinc-800 p-6 rounded-lg",children:[e.jsx("h4",{className:"font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Complete Weight Scale (100-900)"}),e.jsx("div",{className:"space-y-2",children:[{weight:100,name:"Thin/Hairline"},{weight:200,name:"Extra Light"},{weight:300,name:"Light"},{weight:400,name:"Normal/Regular"},{weight:500,name:"Medium"},{weight:600,name:"Semi Bold"},{weight:700,name:"Bold"},{weight:800,name:"Extra Bold"},{weight:900,name:"Black/Heavy"}].map(({weight:i,name:l})=>e.jsxs("p",{className:"text-2xl dark:text-zinc-100",style:{fontWeight:i},children:[i," - ",l]},i))})]}),e.jsxs("div",{className:"grid md:grid-cols-3 gap-4",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-950/30 p-6 rounded-lg border-l-4 border-blue-500",children:[e.jsx("p",{className:"text-sm font-semibold mb-2 text-blue-700 dark:text-blue-400",children:"Light Weights"}),e.jsx("p",{className:"text-xl dark:text-zinc-100",style:{fontWeight:300},children:"300 - Perfect for large headings"})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-950/30 p-6 rounded-lg border-l-4 border-green-500",children:[e.jsx("p",{className:"text-sm font-semibold mb-2 text-green-700 dark:text-green-400",children:"Normal Weight"}),e.jsx("p",{className:"text-xl dark:text-zinc-100",style:{fontWeight:400},children:"400 - Body text default"})]}),e.jsxs("div",{className:"bg-purple-50 dark:bg-purple-950/30 p-6 rounded-lg border-l-4 border-purple-500",children:[e.jsx("p",{className:"text-sm font-semibold mb-2 text-purple-700 dark:text-purple-400",children:"Bold Weights"}),e.jsx("p",{className:"text-xl dark:text-zinc-100",style:{fontWeight:700},children:"700 - Emphasis & headings"})]})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Font Style"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:["The ",e.jsx("code",{className:"bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded",children:"font-style"})," property specifies italic or oblique text styles, commonly used for emphasis, citations, and foreign words."]}),e.jsx(w,{title:"Font Style Options",code:`/* Font style values */
.normal {
  font-style: normal;    /* Default, upright text */
}

.italic {
  font-style: italic;    /* Cursive, slanted version (designed) */
}

.oblique {
  font-style: oblique;   /* Slanted version (algorithmically tilted) */
}

.oblique-angle {
  font-style: oblique 15deg;  /* Custom slant angle */
}

/* Common use cases */
em, cite, i {
  font-style: italic;    /* Emphasis and citations */
}

.quote {
  font-style: italic;
  color: #666;
}

.reset-italic {
  font-style: normal;    /* Remove inherited italic */
}`}),e.jsx(C,{title:"Font Style Demonstrations",children:e.jsxs("div",{className:"space-y-6 bg-white dark:bg-zinc-800 p-6 rounded-lg",children:[e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-2 text-zinc-600 dark:text-zinc-400",children:"font-style: normal"}),e.jsx("p",{className:"text-xl dark:text-zinc-100",style:{fontStyle:"normal"},children:"This is normal, upright text - the default style"})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-2 text-zinc-600 dark:text-zinc-400",children:"font-style: italic"}),e.jsx("p",{className:"text-xl dark:text-zinc-100",style:{fontStyle:"italic"},children:"This is italic text - designed cursive version"})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-2 text-zinc-600 dark:text-zinc-400",children:"font-style: oblique"}),e.jsx("p",{className:"text-xl dark:text-zinc-100",style:{fontStyle:"oblique"},children:"This is oblique text - algorithmically slanted"})]}),e.jsxs("div",{className:"bg-zinc-100 dark:bg-zinc-700 p-4 rounded",children:[e.jsx("p",{className:"text-sm font-semibold mb-2 text-zinc-600 dark:text-zinc-300",children:"Practical Usage"}),e.jsxs("p",{className:"dark:text-zinc-100",children:["Use ",e.jsx("em",{className:"italic",children:"italic text"})," for emphasis, ",e.jsx("cite",{className:"italic",children:"citations"}),", and ",e.jsx("span",{className:"italic",children:"foreign words like café or résumé"}),"."]})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Font Variant"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:["The ",e.jsx("code",{className:"bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded",children:"font-variant"})," property enables special typographic features, most commonly small-caps where lowercase letters appear as smaller uppercase letters."]}),e.jsx(w,{title:"Font Variant Properties",code:`/* Small caps */
.small-caps {
  font-variant: small-caps;  /* Lowercase → small uppercase */
}

.normal {
  font-variant: normal;      /* Default */
}

/* Advanced variants (modern) */
.variants {
  font-variant-caps: small-caps;
  font-variant-numeric: oldstyle-nums;
  font-variant-numeric: tabular-nums;    /* Fixed-width numbers */
  font-variant-ligatures: common-ligatures;
}

/* Common use case */
.acronym {
  font-variant: small-caps;
  letter-spacing: 1px;
}`}),e.jsx(C,{title:"Font Variant Examples",children:e.jsxs("div",{className:"space-y-6 bg-white dark:bg-zinc-800 p-6 rounded-lg",children:[e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-2 text-zinc-600 dark:text-zinc-400",children:"Normal Text"}),e.jsx("p",{className:"text-2xl dark:text-zinc-100",children:"The Quick Brown Fox Jumps Over the Lazy Dog"})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-2 text-zinc-600 dark:text-zinc-400",children:"Small-Caps (font-variant: small-caps)"}),e.jsx("p",{className:"text-2xl dark:text-zinc-100",style:{fontVariant:"small-caps"},children:"The Quick Brown Fox Jumps Over the Lazy Dog"})]}),e.jsxs("div",{className:"bg-zinc-100 dark:bg-zinc-700 p-4 rounded",children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-600 dark:text-zinc-300",children:"Practical Usage"}),e.jsxs("p",{className:"dark:text-zinc-100 mb-2",children:[e.jsx("span",{style:{fontVariant:"small-caps",letterSpacing:"1px"},children:"css"})," stands for Cascading Style Sheets"]}),e.jsxs("p",{className:"dark:text-zinc-100",children:[e.jsx("span",{style:{fontVariant:"small-caps",letterSpacing:"1px"},children:"html"})," is the markup language for web pages"]})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Web Fonts (Google Fonts)"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Web fonts allow you to use custom typefaces beyond system fonts. Google Fonts provides free, high-quality fonts that are easy to integrate."}),e.jsx(w,{title:"Using Google Fonts",language:"html",code:`<!-- Step 1: Add to HTML <head> -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;700&display=swap" rel="stylesheet">

<!-- Step 2: Use in CSS -->
<style>
  body {
    font-family: 'Roboto', Arial, sans-serif;
  }
  
  h1 {
    font-family: 'Roboto', sans-serif;
    font-weight: 700;
  }
</style>

/* Alternative: @import in CSS (slower) */
@import url('https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;700&display=swap');

/* Custom font with @font-face */
@font-face {
  font-family: 'MyCustomFont';
  src: url('/fonts/my-font.woff2') format('woff2'),
       url('/fonts/my-font.woff') format('woff');
  font-weight: normal;
  font-style: normal;
  font-display: swap;  /* Show fallback while loading */
}`}),e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-6",children:[e.jsx("h4",{className:"font-semibold mb-3 text-blue-900 dark:text-blue-300",children:"Google Fonts Resources"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 mb-3",children:["Visit ",e.jsx("a",{href:"https://fonts.google.com",target:"_blank",rel:"noopener noreferrer",className:"text-blue-600 dark:text-blue-400 underline font-semibold",children:"fonts.google.com"})," to browse 1000+ free fonts."]}),e.jsx("p",{className:"text-sm text-zinc-600 dark:text-zinc-400",children:"Popular choices: Roboto, Open Sans, Lato, Montserrat, Poppins, Inter, Playfair Display, Merriweather"})]}),e.jsx(G,{type:"tip",title:"Web Font Performance Tips",children:e.jsxs("ul",{className:"space-y-1",children:[e.jsxs("li",{children:["• ",e.jsx("strong",{children:"Limit font weights"})," - Only load weights you'll actually use (e.g., 400, 700)"]}),e.jsxs("li",{children:["• ",e.jsx("strong",{children:"Use font-display: swap"})," - Shows fallback text while loading"]}),e.jsxs("li",{children:["• ",e.jsx("strong",{children:"Preconnect to font CDNs"})," - Speeds up font loading"]}),e.jsxs("li",{children:["• ",e.jsx("strong",{children:"Subset fonts"})," - Include only characters you need"]}),e.jsxs("li",{children:["• ",e.jsx("strong",{children:"Self-host critical fonts"})," - More control and faster for frequent visitors"]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Font Shorthand Property"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:["The ",e.jsx("code",{className:"bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded",children:"font"})," shorthand combines multiple font properties in one declaration. Size and family are required; style, variant, and weight are optional."]}),e.jsx(w,{title:"Font Shorthand Syntax",code:`/* Syntax: font-style font-variant font-weight font-size/line-height font-family */

/* Minimum (size and family required) */
.minimum {
  font: 16px Arial, sans-serif;
}

/* With line-height */
.with-lineheight {
  font: 16px/1.5 Arial, sans-serif;
  /* font-size: 16px, line-height: 1.5 */
}

/* Full shorthand */
.full {
  font: italic small-caps bold 18px/1.6 Georgia, serif;
}

/* Equivalent to: */
.longhand {
  font-style: italic;
  font-variant: small-caps;
  font-weight: bold;
  font-size: 18px;
  line-height: 1.6;
  font-family: Georgia, serif;
}

/* System font keywords */
.system {
  font: caption;     /* System caption font */
  font: icon;        /* System icon font */
  font: menu;        /* System menu font */
  font: message-box; /* System message box font */
  font: status-bar;  /* System status bar font */
}

/* ⚠️ Shorthand resets all font properties not specified! */
.danger {
  font-weight: 700;
  font: 16px Arial;  /* Resets font-weight to normal (400) */
}`}),e.jsx(C,{title:"Font Shorthand Examples",children:e.jsxs("div",{className:"space-y-6 bg-white dark:bg-zinc-800 p-6 rounded-lg",children:[e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-2 text-zinc-600 dark:text-zinc-400",children:"font: 20px Arial, sans-serif"}),e.jsx("p",{className:"dark:text-zinc-100",style:{font:"20px Arial, sans-serif"},children:"Minimum shorthand with size and family"})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-2 text-zinc-600 dark:text-zinc-400",children:"font: bold 24px/1.5 Georgia, serif"}),e.jsx("p",{className:"dark:text-zinc-100",style:{font:"bold 24px/1.5 Georgia, serif"},children:"Bold text with line-height"})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-2 text-zinc-600 dark:text-zinc-400",children:'font: italic small-caps 700 22px/1.6 "Times New Roman", serif'}),e.jsx("p",{className:"dark:text-zinc-100",style:{font:'italic small-caps 700 22px/1.6 "Times New Roman", serif'},children:"Full shorthand with all properties"})]})]})}),e.jsxs(G,{type:"warning",title:"Shorthand Gotcha",children:["Using the font shorthand ",e.jsx("strong",{children:"resets all font properties"})," that aren't explicitly specified. If you set font-weight: 700 separately, then use font: 16px Arial, the weight will reset to normal (400). Use shorthand carefully or stick to individual properties."]})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Practical Font Examples"}),e.jsx(C,{title:"Real-World Typography Patterns",children:e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Heading Hierarchy"}),e.jsxs("div",{className:"bg-white dark:bg-zinc-800 p-6 rounded-lg space-y-3",children:[e.jsx("h1",{className:"dark:text-zinc-100",style:{fontSize:"2.5rem",fontWeight:"700",lineHeight:"1.2"},children:"Main Heading (2.5rem, 700)"}),e.jsx("h2",{className:"dark:text-zinc-100",style:{fontSize:"2rem",fontWeight:"600",lineHeight:"1.3"},children:"Sub Heading (2rem, 600)"}),e.jsx("h3",{className:"dark:text-zinc-100",style:{fontSize:"1.5rem",fontWeight:"600",lineHeight:"1.4"},children:"Section Heading (1.5rem, 600)"}),e.jsx("p",{className:"dark:text-zinc-300",style:{fontSize:"1rem",fontWeight:"400",lineHeight:"1.6"},children:"Body text (1rem, 400, line-height: 1.6) - Lorem ipsum dolor sit amet, consectetur adipiscing elit."})]})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Article Typography"}),e.jsxs("article",{className:"bg-white dark:bg-zinc-800 p-8 rounded-lg max-w-2xl",children:[e.jsx("h1",{className:"text-4xl font-bold mb-2 dark:text-zinc-100",style:{fontFamily:"Georgia, serif"},children:"The Art of Typography"}),e.jsx("p",{className:"text-zinc-500 dark:text-zinc-400 mb-6",style:{fontSize:"0.875rem"},children:"Published on March 4, 2026 • 5 min read"}),e.jsx("p",{className:"text-lg leading-relaxed mb-4 dark:text-zinc-300",style:{fontFamily:"Georgia, serif",lineHeight:"1.8"},children:"Typography is the art and technique of arranging type to make written language legible, readable, and appealing."}),e.jsx("p",{className:"leading-relaxed dark:text-zinc-300",style:{fontFamily:"Georgia, serif",lineHeight:"1.7"},children:"Good typography establishes visual hierarchy, guides the reader's eye, and enhances the overall reading experience. It combines technical precision with artistic sensibility."})]})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"UI Component Typography"}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("button",{className:"bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors",style:{fontSize:"0.875rem",fontWeight:"600",letterSpacing:"0.5px",textTransform:"uppercase"},children:"Primary Button"}),e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-950/30 border-l-4 border-blue-500 p-4 rounded-r",children:[e.jsx("h3",{className:"font-semibold text-blue-900 dark:text-blue-300 mb-1",style:{fontSize:"1rem"},children:"Information Alert"}),e.jsx("p",{className:"text-sm text-blue-700 dark:text-blue-400",style:{lineHeight:"1.5"},children:"This is an informational message with appropriate typography for readability."})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"bg-green-600 text-white px-3 py-1 rounded-full text-xs font-semibold",children:"New"}),e.jsx("span",{className:"bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-semibold",children:"Featured"}),e.jsx("span",{className:"bg-purple-600 text-white px-3 py-1 rounded-full text-xs font-semibold",children:"Premium"})]})]})]})]})})]}),e.jsx(G,{type:"success",title:"Font Best Practices",children:e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Use system font stacks"})," - Faster loading and native feel"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Limit to 2-3 font families"})," - Too many fonts hurt performance and design"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Use rem for font-size"})," - Better accessibility and scalability"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Set base font-size on html"})," - Usually 16px, use rem elsewhere"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Provide font fallbacks"})," - Always end with generic family"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Load only needed weights"})," - 400 (normal) and 700 (bold) usually sufficient"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Use font-display: swap"})," - Prevents invisible text while loading"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Test font rendering"})," - Fonts look different across OS and browsers"]})]})})]})}function Pg(){return e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4",children:"CSS Icons"}),e.jsx("p",{className:"text-lg text-zinc-600 dark:text-zinc-400",children:"Add scalable, beautiful icons to your website using modern icon libraries and CSS styling techniques."})]}),e.jsx(G,{type:"info",title:"Icons Overview",children:"Icons are essential UI elements that improve usability and visual communication. Modern icon systems use SVG (Scalable Vector Graphics) for crisp rendering at any size. Popular approaches include icon fonts (Font Awesome), SVG sprite sheets, and React icon components (Lucide, Heroicons)."}),e.jsxs("div",{className:"bg-gradient-to-r from-rose-50 to-pink-50 dark:from-rose-950/30 dark:to-pink-950/30 border border-rose-200 dark:border-rose-800 rounded-xl p-6",children:[e.jsx("h3",{className:"text-xl font-semibold text-rose-900 dark:text-rose-300 mb-3",children:"Definition"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 leading-relaxed",children:[e.jsx("strong",{className:"text-rose-700 dark:text-rose-400",children:"Icons"})," are small graphical symbols that represent actions, objects, or concepts in user interfaces. Modern implementations use ",e.jsx("strong",{children:"SVG"})," (vector graphics) for infinite scalability, ",e.jsx("strong",{children:"icon fonts"})," for simplicity, or ",e.jsx("strong",{children:"React components"})," for integration. CSS controls icon size, color, spacing, and animations. Icons should be accessible with proper labels and semantic HTML. Common libraries include Font Awesome, Material Icons, Lucide, and Heroicons."]})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Popular Icon Libraries"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Choose from various icon libraries based on your project needs, design style, and framework."}),e.jsxs("div",{className:"grid md:grid-cols-3 gap-4",children:[e.jsxs("div",{className:"p-6 bg-blue-50 dark:bg-blue-950/30 rounded-lg border border-blue-200 dark:border-blue-800",children:[e.jsx("div",{className:"text-3xl mb-3",children:"🎨"}),e.jsx("h3",{className:"font-semibold text-lg mb-2 dark:text-zinc-100",children:"Font Awesome"}),e.jsx("p",{className:"text-sm text-zinc-600 dark:text-zinc-400 mb-3",children:"Most popular icon library with 2,000+ icons. Icon font based."}),e.jsx("p",{className:"text-xs text-blue-600 dark:text-blue-400 font-mono",children:"fontawesome.com"})]}),e.jsxs("div",{className:"p-6 bg-green-50 dark:bg-green-950/30 rounded-lg border border-green-200 dark:border-green-800",children:[e.jsx("div",{className:"text-3xl mb-3",children:"🎯"}),e.jsx("h3",{className:"font-semibold text-lg mb-2 dark:text-zinc-100",children:"Material Icons"}),e.jsx("p",{className:"text-sm text-zinc-600 dark:text-zinc-400 mb-3",children:"Google's Material Design icons. Clean, modern style."}),e.jsx("p",{className:"text-xs text-green-600 dark:text-green-400 font-mono",children:"fonts.google.com/icons"})]}),e.jsxs("div",{className:"p-6 bg-purple-50 dark:bg-purple-950/30 rounded-lg border border-purple-200 dark:border-purple-800",children:[e.jsx("div",{className:"text-3xl mb-3",children:"⚛️"}),e.jsx("h3",{className:"font-semibold text-lg mb-2 dark:text-zinc-100",children:"Lucide React"}),e.jsx("p",{className:"text-sm text-zinc-600 dark:text-zinc-400 mb-3",children:"Modern SVG icon library for React. Used in this demo!"}),e.jsx("p",{className:"text-xs text-purple-600 dark:text-purple-400 font-mono",children:"lucide.dev"})]})]})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Font Awesome Icons"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Font Awesome uses icon fonts - icons are rendered as font characters, styled with CSS."}),e.jsx(w,{title:"Font Awesome Setup & Usage",code:`<!-- 1. Include Font Awesome CDN -->
<link rel="stylesheet" 
      href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">

<!-- 2. Use icons with <i> tags -->
<i class="fas fa-home"></i>           <!-- Solid style -->
<i class="far fa-star"></i>           <!-- Regular style -->
<i class="fab fa-github"></i>         <!-- Brands -->

<!-- 3. Style with CSS -->
<style>
.icon {
  font-size: 24px;
  color: #3498db;
}

.icon-large {
  font-size: 48px;
  color: #e74c3c;
}

.icon-spin {
  animation: fa-spin 2s linear infinite;
}
</style>

<!-- 4. Icon sizes (Font Awesome classes) -->
<i class="fas fa-home fa-xs"></i>    <!-- Extra small -->
<i class="fas fa-home fa-sm"></i>    <!-- Small -->
<i class="fas fa-home fa-lg"></i>    <!-- Large -->
<i class="fas fa-home fa-2x"></i>    <!-- 2x size -->
<i class="fas fa-home fa-3x"></i>    <!-- 3x size -->
<i class="fas fa-home fa-5x"></i>    <!-- 5x size -->

<!-- 5. Icon utilities -->
<i class="fas fa-spinner fa-spin"></i>        <!-- Spinning -->
<i class="fas fa-shield fa-rotate-90"></i>    <!-- Rotated -->
<i class="fas fa-heart fa-flip-horizontal"></i> <!-- Flipped -->`}),e.jsxs("div",{className:"bg-zinc-100 dark:bg-zinc-800 p-6 rounded-lg",children:[e.jsx("p",{className:"text-sm font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Font Awesome Icon Examples (Simulated)"}),e.jsxs("div",{className:"flex gap-6 items-center flex-wrap",children:[e.jsxs("div",{className:"text-center",children:[e.jsx("div",{className:"text-3xl mb-2",children:"🏠"}),e.jsx("p",{className:"text-xs dark:text-zinc-400",children:"fa-home"})]}),e.jsxs("div",{className:"text-center",children:[e.jsx("div",{className:"text-3xl mb-2",children:"⭐"}),e.jsx("p",{className:"text-xs dark:text-zinc-400",children:"fa-star"})]}),e.jsxs("div",{className:"text-center",children:[e.jsx("div",{className:"text-3xl mb-2",children:"❤️"}),e.jsx("p",{className:"text-xs dark:text-zinc-400",children:"fa-heart"})]}),e.jsxs("div",{className:"text-center",children:[e.jsx("div",{className:"text-3xl mb-2",children:"⚙️"}),e.jsx("p",{className:"text-xs dark:text-zinc-400",children:"fa-gear"})]}),e.jsxs("div",{className:"text-center",children:[e.jsx("div",{className:"text-3xl mb-2",children:"📧"}),e.jsx("p",{className:"text-xs dark:text-zinc-400",children:"fa-envelope"})]})]})]})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Material Icons"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Google's Material Icons use ligatures - you type the icon name and the font displays the icon."}),e.jsx(w,{title:"Material Icons Setup & Usage",code:`<!-- 1. Include Material Icons -->
<link href="https://fonts.googleapis.com/icon?family=Material+Icons" 
      rel="stylesheet">

<!-- 2. Use icons with <span> -->
<span class="material-icons">home</span>
<span class="material-icons">favorite</span>
<span class="material-icons">settings</span>

<!-- 3. Icon variants -->
<span class="material-icons">home</span>              <!-- Filled (default) -->
<span class="material-icons-outlined">home</span>    <!-- Outlined -->
<span class="material-icons-round">home</span>       <!-- Rounded -->
<span class="material-icons-sharp">home</span>       <!-- Sharp -->
<span class="material-icons-two-tone">home</span>    <!-- Two tone -->

<!-- 4. Style with CSS -->
<style>
.material-icons {
  font-size: 36px;
  color: #4caf50;
  vertical-align: middle;
}

.icon-button {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  border: 1px solid #ddd;
  border-radius: 4px;
  cursor: pointer;
}

.icon-button:hover {
  background: #f5f5f5;
}
</style>

<!-- 5. Icon buttons -->
<button class="icon-button">
  <span class="material-icons">download</span>
  Download
</button>`})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Lucide React Icons (This Site)"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Lucide provides React components for each icon. Import and use like any React component."}),e.jsx(w,{title:"Lucide React Usage",code:`// 1. Install Lucide React
npm install lucide-react

// 2. Import icons
import { Home, Star, Heart, Settings, Mail, User } from 'lucide-react';

// 3. Use as React components
function MyComponent() {
  return (
    <div>
      {/* Basic usage */}
      <Home />
      
      {/* With Tailwind classes */}
      <Star className="w-6 h-6 text-yellow-500" />
      
      {/* Filled icon */}
      <Heart className="w-6 h-6 text-red-500 fill-red-500" />
      
      {/* Custom size and color */}
      <Settings className="w-8 h-8 text-blue-600" />
      
      {/* Animated */}
      <Mail className="w-6 h-6 text-green-500 animate-pulse" />
    </div>
  );
}

// 4. Icon button example
function IconButton({ icon: Icon, children, ...props }) {
  return (
    <button className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600" {...props}>
      <Icon className="w-5 h-5" />
      {children}
    </button>
  );
}

// Usage
<IconButton icon={Download}>Download File</IconButton>`}),e.jsx(C,{title:"Lucide Icon Gallery",children:e.jsx("div",{className:"grid grid-cols-4 md:grid-cols-8 gap-6",children:[{Icon:Kx,name:"Home"},{Icon:en,name:"Star"},{Icon:Zr,name:"Heart"},{Icon:Zi,name:"Settings"},{Icon:ko,name:"Mail"},{Icon:cg,name:"User"},{Icon:Ta,name:"Download"},{Icon:$f,name:"Search"},{Icon:Of,name:"Plus"},{Icon:En,name:"Check"},{Icon:as,name:"X"},{Icon:P0,name:"Menu"},{Icon:xf,name:"Chevron"},{Icon:Qx,name:"Alert"},{Icon:To,name:"Info"},{Icon:Xx,name:"Calendar"}].map(({Icon:i,name:l})=>e.jsxs("div",{className:"text-center",children:[e.jsx(i,{className:"w-8 h-8 mx-auto text-blue-600 dark:text-blue-400 mb-2"}),e.jsx("p",{className:"text-xs text-zinc-600 dark:text-zinc-400",children:l})]},l))})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Icon Styling & Sizes"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Control icon appearance with CSS classes for size, color, and effects."}),e.jsx(w,{title:"Icon Styling Techniques",code:`/* Size classes (Tailwind) */
.icon-xs { width: 16px; height: 16px; }   /* w-4 h-4 */
.icon-sm { width: 20px; height: 20px; }   /* w-5 h-5 */
.icon-md { width: 24px; height: 24px; }   /* w-6 h-6 */
.icon-lg { width: 32px; height: 32px; }   /* w-8 h-8 */
.icon-xl { width: 48px; height: 48px; }   /* w-12 h-12 */

/* Color classes */
.icon-primary { color: #3b82f6; }      /* text-blue-500 */
.icon-success { color: #10b981; }      /* text-green-500 */
.icon-warning { color: #f59e0b; }      /* text-amber-500 */
.icon-danger { color: #ef4444; }       /* text-red-500 */

/* Filled icons */
.icon-filled {
  fill: currentColor;  /* Use text color for fill */
}

/* Icon in circle */
.icon-circle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #3b82f6;
  color: white;
}

/* Icon animations */
.icon-spin {
  animation: spin 2s linear infinite;
}

.icon-pulse {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

.icon-bounce {
  animation: bounce 1s infinite;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}`}),e.jsx(C,{title:"Icon Size Examples",children:e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Different Sizes"}),e.jsxs("div",{className:"flex gap-6 items-end",children:[e.jsxs("div",{className:"text-center",children:[e.jsx(en,{className:"w-4 h-4 mx-auto text-blue-500 fill-blue-500 mb-1"}),e.jsx("p",{className:"text-xs dark:text-zinc-400",children:"16px"})]}),e.jsxs("div",{className:"text-center",children:[e.jsx(en,{className:"w-6 h-6 mx-auto text-blue-500 fill-blue-500 mb-1"}),e.jsx("p",{className:"text-xs dark:text-zinc-400",children:"24px"})]}),e.jsxs("div",{className:"text-center",children:[e.jsx(en,{className:"w-8 h-8 mx-auto text-blue-500 fill-blue-500 mb-1"}),e.jsx("p",{className:"text-xs dark:text-zinc-400",children:"32px"})]}),e.jsxs("div",{className:"text-center",children:[e.jsx(en,{className:"w-12 h-12 mx-auto text-blue-500 fill-blue-500 mb-1"}),e.jsx("p",{className:"text-xs dark:text-zinc-400",children:"48px"})]}),e.jsxs("div",{className:"text-center",children:[e.jsx(en,{className:"w-16 h-16 mx-auto text-blue-500 fill-blue-500 mb-1"}),e.jsx("p",{className:"text-xs dark:text-zinc-400",children:"64px"})]})]})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Color Variations"}),e.jsxs("div",{className:"flex gap-6 items-center",children:[e.jsx(Zr,{className:"w-10 h-10 text-red-500 fill-red-500"}),e.jsx(Zr,{className:"w-10 h-10 text-pink-500 fill-pink-500"}),e.jsx(Zr,{className:"w-10 h-10 text-purple-500 fill-purple-500"}),e.jsx(Zr,{className:"w-10 h-10 text-blue-500 fill-blue-500"}),e.jsx(Zr,{className:"w-10 h-10 text-green-500 fill-green-500"})]})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Animated Icons"}),e.jsxs("div",{className:"flex gap-6 items-center",children:[e.jsx(Zi,{className:"w-10 h-10 text-blue-500 animate-spin",style:{animationDuration:"3s"}}),e.jsx(Zr,{className:"w-10 h-10 text-red-500 fill-red-500 animate-pulse"}),e.jsx(ag,{className:"w-10 h-10 text-green-500 animate-bounce"})]})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Practical Icon Patterns"}),e.jsx(C,{title:"Real-World Icon Usage",children:e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Icon Buttons"}),e.jsxs("div",{className:"flex gap-3 flex-wrap",children:[e.jsxs("button",{className:"flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors",children:[e.jsx(Ta,{className:"w-5 h-5"}),"Download"]}),e.jsxs("button",{className:"flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors",children:[e.jsx(En,{className:"w-5 h-5"}),"Confirm"]}),e.jsxs("button",{className:"flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors",children:[e.jsx(as,{className:"w-5 h-5"}),"Cancel"]}),e.jsxs("button",{className:"flex items-center gap-2 px-4 py-2 border border-zinc-300 dark:border-zinc-600 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors dark:text-zinc-100",children:[e.jsx(Zi,{className:"w-5 h-5"}),"Settings"]})]})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Icon-Only Buttons"}),e.jsxs("div",{className:"flex gap-3",children:[e.jsx("button",{className:"p-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors",children:e.jsx(ko,{className:"w-5 h-5"})}),e.jsx("button",{className:"p-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors",children:e.jsx(Zr,{className:"w-5 h-5"})}),e.jsx("button",{className:"p-3 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors",children:e.jsx(en,{className:"w-5 h-5"})}),e.jsx("button",{className:"p-3 border border-zinc-300 dark:border-zinc-600 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors",children:e.jsx(Zi,{className:"w-5 h-5 dark:text-zinc-100"})})]})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Alert Messages with Icons"}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-start gap-3 p-4 bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg",children:[e.jsx(To,{className:"w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5"}),e.jsxs("div",{children:[e.jsx("p",{className:"font-semibold text-blue-900 dark:text-blue-300",children:"Information"}),e.jsx("p",{className:"text-sm text-blue-700 dark:text-blue-400",children:"This is an informational message."})]})]}),e.jsxs("div",{className:"flex items-start gap-3 p-4 bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-lg",children:[e.jsx(En,{className:"w-5 h-5 text-green-500 flex-shrink-0 mt-0.5"}),e.jsxs("div",{children:[e.jsx("p",{className:"font-semibold text-green-900 dark:text-green-300",children:"Success"}),e.jsx("p",{className:"text-sm text-green-700 dark:text-green-400",children:"Your changes have been saved successfully."})]})]}),e.jsxs("div",{className:"flex items-start gap-3 p-4 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 rounded-lg",children:[e.jsx(Qx,{className:"w-5 h-5 text-red-500 flex-shrink-0 mt-0.5"}),e.jsxs("div",{children:[e.jsx("p",{className:"font-semibold text-red-900 dark:text-red-300",children:"Error"}),e.jsx("p",{className:"text-sm text-red-700 dark:text-red-400",children:"Something went wrong. Please try again."})]})]})]})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Navigation with Icons"}),e.jsxs("nav",{className:"flex gap-1 border border-zinc-200 dark:border-zinc-700 rounded-lg p-1 bg-zinc-50 dark:bg-zinc-900",children:[e.jsxs("a",{href:"#",className:"flex items-center gap-2 px-4 py-2 bg-white dark:bg-zinc-800 rounded shadow-sm text-sm font-medium dark:text-zinc-100",children:[e.jsx(Kx,{className:"w-4 h-4"}),"Home"]}),e.jsxs("a",{href:"#",className:"flex items-center gap-2 px-4 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded text-sm dark:text-zinc-300",children:[e.jsx(Xx,{className:"w-4 h-4"}),"Calendar"]}),e.jsxs("a",{href:"#",className:"flex items-center gap-2 px-4 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded text-sm dark:text-zinc-300",children:[e.jsx(ko,{className:"w-4 h-4"}),"Messages"]}),e.jsxs("a",{href:"#",className:"flex items-center gap-2 px-4 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded text-sm dark:text-zinc-300",children:[e.jsx(Zi,{className:"w-4 h-4"}),"Settings"]})]})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Icon Accessibility"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Icons must be accessible to screen readers and keyboard users."}),e.jsx(w,{title:"Accessible Icon Patterns",code:`<!-- 1. Decorative icons (next to text) -->
<button>
  <i class="fas fa-download" aria-hidden="true"></i>
  Download
</button>
<!-- aria-hidden="true" tells screen readers to ignore the icon -->

<!-- 2. Icon-only buttons (need labels) -->
<button aria-label="Close dialog">
  <i class="fas fa-times" aria-hidden="true"></i>
</button>
<!-- aria-label provides text alternative -->

<!-- 3. Icons with title attribute -->
<i class="fas fa-info-circle" title="More information" aria-label="More information"></i>

<!-- 4. SVG icons with accessible titles -->
<svg aria-labelledby="icon-title" role="img">
  <title id="icon-title">Settings</title>
  <path d="..."/>
</svg>

<!-- 5. React icons with aria-label -->
<Settings aria-label="Open settings" />

<!-- 6. Icon in link -->
<a href="/profile" aria-label="View profile">
  <User className="w-6 h-6" aria-hidden="true" />
</a>`}),e.jsx(G,{type:"warning",title:"Accessibility Requirements",children:e.jsxs("ul",{className:"space-y-1",children:[e.jsxs("li",{children:["• ",e.jsx("strong",{children:"Decorative icons"})," (with text): Use ",e.jsx("code",{className:"bg-orange-100 dark:bg-orange-900 px-2 py-1 rounded text-xs",children:'aria-hidden="true"'})]}),e.jsxs("li",{children:["• ",e.jsx("strong",{children:"Meaningful icons"})," (standalone): Provide ",e.jsx("code",{className:"bg-orange-100 dark:bg-orange-900 px-2 py-1 rounded text-xs",children:"aria-label"})," or visible text"]}),e.jsxs("li",{children:["• ",e.jsx("strong",{children:"Icon buttons"}),": Always include accessible label"]}),e.jsxs("li",{children:["• ",e.jsx("strong",{children:"Color alone"}),": Don't rely solely on color to convey meaning"]})]})})]}),e.jsx(G,{type:"success",title:"Icon Best Practices",children:e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Use consistent icon style"})," - Don't mix Font Awesome with Material Icons"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Choose appropriate size"})," - 16-24px for inline, 32-48px for features"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Provide accessible labels"})," - Use aria-label or visible text"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Use SVG for React projects"})," - Better tree-shaking and bundle size"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Optimize icon loading"})," - Only load icons you use"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Match icon weight to text"})," - Outlined icons with regular text"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Test icon clarity"})," - Ensure icons are recognizable at small sizes"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Consider dark mode"})," - Ensure icon colors work in both themes"]})]})})]})}function Mg(){return e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4",children:"CSS Links"}),e.jsx("p",{className:"text-lg text-zinc-600 dark:text-zinc-400",children:"Style hyperlinks with pseudo-classes, hover effects, and modern link patterns for better user experience."})]}),e.jsx(G,{type:"info",title:"Links Overview",children:"Links are fundamental to web navigation. CSS provides pseudo-classes to style different link states: :link (unvisited), :visited, :hover, :active, and :focus. Modern link design balances visibility, accessibility, and aesthetics while maintaining clear interactive feedback."}),e.jsxs("div",{className:"bg-gradient-to-r from-sky-50 to-cyan-50 dark:from-sky-950/30 dark:to-cyan-950/30 border border-sky-200 dark:border-sky-800 rounded-xl p-6",children:[e.jsx("h3",{className:"text-xl font-semibold text-sky-900 dark:text-sky-300 mb-3",children:"Definition"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 leading-relaxed",children:[e.jsx("strong",{className:"text-sky-700 dark:text-sky-400",children:"CSS Link Styling"})," controls the appearance of anchor (",e.jsx("code",{children:"<a>"}),") elements in various states. The four main pseudo-classes are: ",e.jsx("strong",{children:":link"})," (unvisited), ",e.jsx("strong",{children:":visited"})," (previously visited),",e.jsx("strong",{children:":hover"})," (mouse over), and ",e.jsx("strong",{children:":active"})," (being clicked). These must be declared in LVHA order (Link, Visited, Hover, Active) for proper cascading. Modern patterns include underline animations, button-style links, and accessible focus states."]})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Link Pseudo-Classes"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:["Links have special pseudo-classes for different states. Remember the order: ",e.jsx("strong",{children:"LVHA"})," (Link, Visited, Hover, Active)."]}),e.jsx(w,{title:"Link State Pseudo-Classes",code:`/* IMPORTANT: Order matters! Use LVHA */

/* 1. :link - Unvisited links */
a:link {
  color: #3498db;
  text-decoration: underline;
}

/* 2. :visited - Previously visited links */
a:visited {
  color: #9b59b6;
}

/* 3. :hover - Mouse over link */
a:hover {
  color: #e74c3c;
  text-decoration: none;
}

/* 4. :active - Link being clicked */
a:active {
  color: #f39c12;
}

/* :focus - Keyboard focus (accessibility!) */
a:focus {
  outline: 2px solid #3498db;
  outline-offset: 2px;
}

/* Modern pattern: target all states */
a {
  color: #3498db;
  text-decoration: underline;
  transition: color 0.2s ease;
}

a:hover,
a:focus {
  color: #2980b9;
}`}),e.jsx(C,{title:"Link States Demonstration",children:e.jsxs("div",{className:"space-y-6 bg-zinc-100 dark:bg-zinc-800 p-6 rounded-lg",children:[e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Hover over each link to see states"}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("a",{href:"#link1",className:"block text-blue-600 dark:text-blue-400 underline hover:text-red-500 dark:hover:text-red-400 hover:no-underline transition-all",children:"Default link (blue → red on hover)"}),e.jsx("a",{href:"#link2",className:"block text-purple-600 dark:text-purple-400 underline hover:text-purple-800 dark:hover:text-purple-300 transition-all",children:"Visited-style link (purple)"}),e.jsx("a",{href:"#link3",className:"block text-green-600 dark:text-green-400 underline decoration-2 hover:decoration-4 transition-all",children:"Link with thicker underline on hover"})]})]}),e.jsx("div",{className:"border-t border-zinc-300 dark:border-zinc-600 pt-4",children:e.jsxs("p",{className:"text-xs text-zinc-600 dark:text-zinc-400",children:["💡 ",e.jsx("strong",{children:"LVHA Order:"})," Link → Visited → Hover → Active. This order ensures proper cascading."]})})]})}),e.jsxs(G,{type:"warning",title:"LVHA Order is Critical",children:["CSS specificity means link pseudo-classes must be in this order:",e.jsx("strong",{children:" :link, :visited, :hover, :active"}),". Wrong order causes some states to not work. Use the mnemonic: ",e.jsx("strong",{children:'"LoVe HAte"'})," or ",e.jsx("strong",{children:`"Lord Vader's Handle"`}),"."]})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Text Decoration"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Control underlines and other text decorations on links."}),e.jsx(w,{title:"Link Decoration Styles",code:`/* Remove underline */
a {
  text-decoration: none;
}

/* Add underline on hover only */
a {
  text-decoration: none;
}

a:hover {
  text-decoration: underline;
}

/* Styled underline */
a {
  text-decoration: underline;
  text-decoration-color: #3498db;
  text-decoration-thickness: 2px;
  text-underline-offset: 4px;
}

/* Animated underline from center */
a {
  position: relative;
  text-decoration: none;
}

a::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  width: 0;
  height: 2px;
  background: currentColor;
  transition: all 0.3s ease;
  transform: translateX(-50%);
}

a:hover::after {
  width: 100%;
}

/* Dashed underline */
a {
  text-decoration: underline dashed;
}

/* Wavy underline */
a {
  text-decoration: underline wavy;
}`}),e.jsx(C,{title:"Underline Variations",children:e.jsxs("div",{className:"space-y-4 bg-zinc-100 dark:bg-zinc-800 p-6 rounded-lg",children:[e.jsx("a",{href:"#",className:"block text-blue-600 dark:text-blue-400 no-underline hover:underline",children:"No underline → Underline on hover"}),e.jsx("a",{href:"#",className:"block text-green-600 dark:text-green-400 underline hover:no-underline",children:"Underline → No underline on hover"}),e.jsx("a",{href:"#",className:"block text-purple-600 dark:text-purple-400 underline",style:{textDecorationThickness:"3px",textUnderlineOffset:"4px"},children:"Thick underline with offset"}),e.jsx("a",{href:"#",className:"block text-orange-600 dark:text-orange-400 underline decoration-dashed",children:"Dashed underline"}),e.jsx("a",{href:"#",className:"block text-pink-600 dark:text-pink-400 underline decoration-wavy",children:"Wavy underline"}),e.jsx("a",{href:"#",className:`block text-cyan-600 dark:text-cyan-400 relative no-underline
                        after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 
                        after:bg-current after:transition-all hover:after:w-full`,children:"Animated underline (left to right)"})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Button-Style Links"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Style links to look like buttons for call-to-action elements."}),e.jsx(w,{title:"Button Link Patterns",code:`/* Basic button link */
.btn-link {
  display: inline-block;
  padding: 12px 24px;
  background-color: #3498db;
  color: white;
  text-decoration: none;
  border-radius: 6px;
  font-weight: 500;
  transition: all 0.3s ease;
}

.btn-link:hover {
  background-color: #2980b9;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(52, 152, 219, 0.4);
}

/* Outlined button */
.btn-outline {
  display: inline-block;
  padding: 12px 24px;
  border: 2px solid #3498db;
  color: #3498db;
  text-decoration: none;
  border-radius: 6px;
  transition: all 0.3s ease;
}

.btn-outline:hover {
  background-color: #3498db;
  color: white;
}

/* Ghost button */
.btn-ghost {
  display: inline-block;
  padding: 12px 24px;
  color: #3498db;
  text-decoration: none;
  border-radius: 6px;
  transition: all 0.3s ease;
}

.btn-ghost:hover {
  background-color: rgba(52, 152, 219, 0.1);
}

/* Gradient button */
.btn-gradient {
  display: inline-block;
  padding: 12px 24px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  text-decoration: none;
  border-radius: 6px;
  transition: all 0.3s ease;
}

.btn-gradient:hover {
  transform: scale(1.05);
  box-shadow: 0 8px 20px rgba(102, 126, 234, 0.4);
}`}),e.jsx(C,{title:"Button Link Styles",children:e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Solid Button Links"}),e.jsxs("div",{className:"flex gap-3 flex-wrap",children:[e.jsx("a",{href:"#",className:"inline-block px-6 py-3 bg-blue-500 text-white no-underline rounded-lg hover:bg-blue-600 hover:-translate-y-0.5 hover:shadow-lg transition-all",children:"Primary Button"}),e.jsx("a",{href:"#",className:"inline-block px-6 py-3 bg-green-500 text-white no-underline rounded-lg hover:bg-green-600 hover:scale-105 transition-all",children:"Success Button"}),e.jsx("a",{href:"#",className:"inline-block px-6 py-3 bg-red-500 text-white no-underline rounded-lg hover:bg-red-600 transition-all",children:"Danger Button"})]})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Outlined Button Links"}),e.jsxs("div",{className:"flex gap-3 flex-wrap",children:[e.jsx("a",{href:"#",className:"inline-block px-6 py-3 border-2 border-blue-500 text-blue-500 dark:text-blue-400 no-underline rounded-lg hover:bg-blue-500 hover:text-white transition-all",children:"Outlined Primary"}),e.jsx("a",{href:"#",className:"inline-block px-6 py-3 border-2 border-purple-500 text-purple-500 dark:text-purple-400 no-underline rounded-lg hover:bg-purple-500 hover:text-white transition-all",children:"Outlined Purple"})]})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Special Effects"}),e.jsxs("div",{className:"flex gap-3 flex-wrap",children:[e.jsx("a",{href:"#",className:"inline-block px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white no-underline rounded-lg hover:from-purple-600 hover:to-pink-600 hover:shadow-xl transition-all",children:"Gradient Button"}),e.jsx("a",{href:"#",className:"inline-block px-6 py-3 bg-zinc-800 dark:bg-zinc-700 text-white no-underline rounded-lg hover:bg-zinc-900 dark:hover:bg-zinc-600 hover:scale-110 transition-all",children:"Scale on Hover"}),e.jsx("a",{href:"#",className:"inline-block px-6 py-3 text-blue-600 dark:text-blue-400 no-underline rounded-lg hover:bg-blue-50 dark:hover:bg-blue-950/30 transition-all",children:"Ghost Button"})]})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Icon Links"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Combine icons with links for better visual communication."}),e.jsx(w,{title:"Icon Link Patterns",code:`/* Link with icon */
.link-with-icon {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: #3498db;
  text-decoration: none;
  transition: all 0.2s ease;
}

.link-with-icon:hover {
  color: #2980b9;
  gap: 12px; /* Icon moves on hover */
}

/* External link indicator */
.external-link::after {
  content: '↗';
  margin-left: 4px;
  font-size: 0.85em;
}

/* Download link */
.download-link::before {
  content: '⬇';
  margin-right: 6px;
}`}),e.jsx(C,{title:"Links with Icons",children:e.jsxs("div",{className:"space-y-6 bg-zinc-100 dark:bg-zinc-800 p-6 rounded-lg",children:[e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Icon + Text Links"}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("a",{href:"#",className:"flex items-center gap-2 text-blue-600 dark:text-blue-400 no-underline hover:gap-3 transition-all w-fit",children:["Learn More",e.jsx(Co,{className:"w-4 h-4"})]}),e.jsxs("a",{href:"#",className:"flex items-center gap-2 text-green-600 dark:text-green-400 no-underline hover:gap-3 transition-all w-fit",children:[e.jsx(Ta,{className:"w-4 h-4"}),"Download PDF"]}),e.jsxs("a",{href:"#",className:"flex items-center gap-2 text-purple-600 dark:text-purple-400 no-underline hover:gap-3 transition-all w-fit",children:["Visit Website",e.jsx(vf,{className:"w-4 h-4"})]})]})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Icon Buttons"}),e.jsxs("div",{className:"flex gap-3 flex-wrap",children:[e.jsxs("a",{href:"#",className:"inline-flex items-center gap-2 px-6 py-3 bg-blue-500 text-white no-underline rounded-lg hover:bg-blue-600 transition-all",children:[e.jsx(Ta,{className:"w-5 h-5"}),"Download"]}),e.jsxs("a",{href:"#",className:"inline-flex items-center gap-2 px-6 py-3 border-2 border-green-500 text-green-500 dark:text-green-400 no-underline rounded-lg hover:bg-green-500 hover:text-white transition-all",children:["Continue",e.jsx(Co,{className:"w-5 h-5"})]})]})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Navigation Links"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Style navigation menus with active and hover states."}),e.jsx(w,{title:"Navigation Link Styling",code:`/* Navigation links */
.nav-link {
  display: inline-block;
  padding: 12px 20px;
  color: #555;
  text-decoration: none;
  font-weight: 500;
  border-bottom: 2px solid transparent;
  transition: all 0.2s ease;
}

.nav-link:hover {
  color: #3498db;
  border-bottom-color: #3498db;
}

.nav-link.active {
  color: #3498db;
  border-bottom-color: #3498db;
}

/* Tab-style navigation */
.tab-link {
  padding: 12px 24px;
  background: transparent;
  border-bottom: 3px solid transparent;
  color: #666;
  text-decoration: none;
  transition: all 0.2s ease;
}

.tab-link:hover {
  background: rgba(52, 152, 219, 0.1);
}

.tab-link.active {
  color: #3498db;
  border-bottom-color: #3498db;
  background: rgba(52, 152, 219, 0.05);
}`}),e.jsx(C,{title:"Navigation Patterns",children:e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Underline Navigation"}),e.jsxs("nav",{className:"flex gap-1 border-b border-zinc-200 dark:border-zinc-700",children:[e.jsx("a",{href:"#",className:"px-6 py-3 text-blue-600 dark:text-blue-400 no-underline border-b-2 border-blue-600 dark:border-blue-400 font-medium",children:"Home"}),e.jsx("a",{href:"#",className:"px-6 py-3 text-zinc-600 dark:text-zinc-400 no-underline border-b-2 border-transparent hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-600 dark:hover:border-blue-400 transition-all",children:"About"}),e.jsx("a",{href:"#",className:"px-6 py-3 text-zinc-600 dark:text-zinc-400 no-underline border-b-2 border-transparent hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-600 dark:hover:border-blue-400 transition-all",children:"Services"}),e.jsx("a",{href:"#",className:"px-6 py-3 text-zinc-600 dark:text-zinc-400 no-underline border-b-2 border-transparent hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-600 dark:hover:border-blue-400 transition-all",children:"Contact"})]})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Pill Navigation"}),e.jsxs("nav",{className:"flex gap-2 p-2 bg-zinc-100 dark:bg-zinc-800 rounded-lg",children:[e.jsx("a",{href:"#",className:"px-6 py-2 bg-white dark:bg-zinc-700 text-zinc-900 dark:text-zinc-100 no-underline rounded-md shadow-sm font-medium",children:"Active"}),e.jsx("a",{href:"#",className:"px-6 py-2 text-zinc-600 dark:text-zinc-400 no-underline rounded-md hover:bg-white dark:hover:bg-zinc-700 transition-all",children:"Link"}),e.jsx("a",{href:"#",className:"px-6 py-2 text-zinc-600 dark:text-zinc-400 no-underline rounded-md hover:bg-white dark:hover:bg-zinc-700 transition-all",children:"Link"}),e.jsx("a",{href:"#",className:"px-6 py-2 text-zinc-600 dark:text-zinc-400 no-underline rounded-md hover:bg-white dark:hover:bg-zinc-700 transition-all",children:"Link"})]})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Accessibility"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Ensure links are accessible to all users, including keyboard users and screen readers."}),e.jsx(w,{title:"Accessible Link Styling",code:`/* Visible focus state (keyboard navigation) */
a:focus {
  outline: 2px solid #3498db;
  outline-offset: 2px;
}

/* Better focus indicator */
a:focus-visible {
  outline: 3px solid #3498db;
  outline-offset: 3px;
  border-radius: 2px;
}

/* Skip to content link (hidden until focused) */
.skip-link {
  position: absolute;
  top: -40px;
  left: 0;
  background: #3498db;
  color: white;
  padding: 8px 16px;
  text-decoration: none;
  z-index: 100;
}

.skip-link:focus {
  top: 0;
}

/* Ensure sufficient color contrast */
a {
  color: #0066cc; /* WCAG AA compliant */
}

/* Don't rely on color alone */
a:hover {
  text-decoration: underline; /* Visual indicator */
}

/* External link indicator for screen readers */
.external-link::after {
  content: ' (opens in new window)';
  position: absolute;
  clip: rect(1px, 1px, 1px, 1px);
  /* Visible only to screen readers */
}`}),e.jsx(G,{type:"success",title:"Accessible Link Checklist",children:e.jsxs("ul",{className:"space-y-1",children:[e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Color contrast:"})," Minimum 4.5:1 ratio for text links"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Focus indicator:"})," Visible outline for keyboard users"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Descriptive text:"}),' Avoid "click here" - use meaningful text']}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Visual distinction:"})," Links should look different from text"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"External link indicator:"})," Show when link opens new window"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Hover state:"})," Provide visual feedback on hover"]})]})})]}),e.jsx(G,{type:"success",title:"Link Styling Best Practices",children:e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Follow LVHA order"})," - Link, Visited, Hover, Active for proper cascading"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Make links visible"})," - Use color, underline, or both to distinguish from text"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Add focus states"})," - Essential for keyboard navigation and accessibility"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Use transitions"})," - Smooth hover effects improve UX (200-300ms duration)"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Button links for CTAs"})," - Style important links as buttons"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"External link indicators"})," - Show when links open new tabs/windows"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Adequate click targets"})," - Minimum 44×44px for touch devices"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Test accessibility"})," - Ensure keyboard navigation and screen reader support"]})]})})]})}function Dg(){return e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4",children:"CSS Lists"}),e.jsx("p",{className:"text-lg text-zinc-600 dark:text-zinc-400",children:"Style ordered and unordered lists with custom markers, positioning, and modern list patterns."})]}),e.jsx(G,{type:"info",title:"Lists Overview",children:"Lists organize related items in ordered (numbered) or unordered (bulleted) format. CSS provides properties to control list markers (bullets/numbers), positioning, and styling. Modern approaches include custom markers, icon lists, and removing default styling for navigation menus."}),e.jsxs("div",{className:"bg-gradient-to-r from-teal-50 to-emerald-50 dark:from-teal-950/30 dark:to-emerald-950/30 border border-teal-200 dark:border-teal-800 rounded-xl p-6",children:[e.jsx("h3",{className:"text-xl font-semibold text-teal-900 dark:text-teal-300 mb-3",children:"Definition"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 leading-relaxed",children:[e.jsx("strong",{className:"text-teal-700 dark:text-teal-400",children:"CSS List Styling"})," controls the appearance of ",e.jsx("code",{children:"<ul>"})," (unordered) and ",e.jsx("code",{children:"<ol>"})," (ordered) lists. The ",e.jsx("strong",{children:"list-style-type"})," property sets marker style (disc, circle, decimal, etc.),",e.jsx("strong",{children:"list-style-position"})," controls marker placement (inside/outside), and",e.jsx("strong",{children:"list-style-image"})," allows custom marker images. Modern patterns include removing default styles for navigation, using custom icons as markers, and creating styled list components."]})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"List Style Type"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:["The ",e.jsx("code",{className:"bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded",children:"list-style-type"})," property sets the marker style for list items."]}),e.jsx(w,{title:"List Style Type Options",code:`/* Unordered list markers */
ul.disc { list-style-type: disc; }         /* Filled circle (default) */
ul.circle { list-style-type: circle; }     /* Empty circle */
ul.square { list-style-type: square; }     /* Filled square */
ul.none { list-style-type: none; }         /* No marker */

/* Ordered list markers */
ol.decimal { list-style-type: decimal; }           /* 1, 2, 3... (default) */
ol.decimal-zero { list-style-type: decimal-leading-zero; } /* 01, 02, 03... */
ol.lower-roman { list-style-type: lower-roman; }   /* i, ii, iii... */
ol.upper-roman { list-style-type: upper-roman; }   /* I, II, III... */
ol.lower-alpha { list-style-type: lower-alpha; }   /* a, b, c... */
ol.upper-alpha { list-style-type: upper-alpha; }   /* A, B, C... */
ol.lower-greek { list-style-type: lower-greek; }   /* α, β, γ... */

/* Special markers */
ol.hiragana { list-style-type: hiragana; }         /* Japanese */
ol.katakana { list-style-type: katakana; }         /* Japanese */
ol.hebrew { list-style-type: hebrew; }             /* Hebrew numerals */

/* Remove all list styling */
ul.no-style {
  list-style: none;
  padding: 0;
  margin: 0;
}`}),e.jsx(C,{title:"List Style Type Gallery",children:e.jsxs("div",{className:"grid md:grid-cols-2 gap-8",children:[e.jsx("div",{className:"space-y-6",children:e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Unordered Lists"}),e.jsxs("div",{className:"space-y-4 bg-zinc-100 dark:bg-zinc-800 p-4 rounded-lg",children:[e.jsxs("div",{children:[e.jsx("p",{className:"text-xs text-zinc-600 dark:text-zinc-400 mb-1",children:"list-style-type: disc"}),e.jsxs("ul",{className:"list-disc list-inside space-y-1",children:[e.jsx("li",{className:"dark:text-zinc-200",children:"First item"}),e.jsx("li",{className:"dark:text-zinc-200",children:"Second item"}),e.jsx("li",{className:"dark:text-zinc-200",children:"Third item"})]})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-xs text-zinc-600 dark:text-zinc-400 mb-1",children:"list-style-type: circle"}),e.jsxs("ul",{className:"space-y-1",style:{listStyleType:"circle",paddingLeft:"20px"},children:[e.jsx("li",{className:"dark:text-zinc-200",children:"First item"}),e.jsx("li",{className:"dark:text-zinc-200",children:"Second item"}),e.jsx("li",{className:"dark:text-zinc-200",children:"Third item"})]})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-xs text-zinc-600 dark:text-zinc-400 mb-1",children:"list-style-type: square"}),e.jsxs("ul",{className:"space-y-1",style:{listStyleType:"square",paddingLeft:"20px"},children:[e.jsx("li",{className:"dark:text-zinc-200",children:"First item"}),e.jsx("li",{className:"dark:text-zinc-200",children:"Second item"}),e.jsx("li",{className:"dark:text-zinc-200",children:"Third item"})]})]})]})]})}),e.jsx("div",{className:"space-y-6",children:e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Ordered Lists"}),e.jsxs("div",{className:"space-y-4 bg-zinc-100 dark:bg-zinc-800 p-4 rounded-lg",children:[e.jsxs("div",{children:[e.jsx("p",{className:"text-xs text-zinc-600 dark:text-zinc-400 mb-1",children:"decimal (1, 2, 3)"}),e.jsxs("ol",{className:"list-decimal list-inside space-y-1",children:[e.jsx("li",{className:"dark:text-zinc-200",children:"First item"}),e.jsx("li",{className:"dark:text-zinc-200",children:"Second item"}),e.jsx("li",{className:"dark:text-zinc-200",children:"Third item"})]})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-xs text-zinc-600 dark:text-zinc-400 mb-1",children:"upper-roman (I, II, III)"}),e.jsxs("ol",{className:"space-y-1",style:{listStyleType:"upper-roman",paddingLeft:"30px"},children:[e.jsx("li",{className:"dark:text-zinc-200",children:"First item"}),e.jsx("li",{className:"dark:text-zinc-200",children:"Second item"}),e.jsx("li",{className:"dark:text-zinc-200",children:"Third item"})]})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-xs text-zinc-600 dark:text-zinc-400 mb-1",children:"lower-alpha (a, b, c)"}),e.jsxs("ol",{className:"space-y-1",style:{listStyleType:"lower-alpha",paddingLeft:"20px"},children:[e.jsx("li",{className:"dark:text-zinc-200",children:"First item"}),e.jsx("li",{className:"dark:text-zinc-200",children:"Second item"}),e.jsx("li",{className:"dark:text-zinc-200",children:"Third item"})]})]})]})]})})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"List Style Position"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Control whether markers appear inside or outside the list item's content box."}),e.jsx(w,{title:"List Style Position",code:`/* Outside (default) - marker outside content box */
ul {
  list-style-position: outside;
  /* Marker hangs outside, text aligns */
}

/* Inside - marker inside content box */
ul {
  list-style-position: inside;
  /* Marker and text flow together */
}

/* Visual difference */
.list-outside {
  list-style-position: outside;
  padding-left: 20px; /* Space for markers */
}

.list-inside {
  list-style-position: inside;
  padding-left: 0; /* No extra space needed */
}`}),e.jsx(C,{title:"Position Comparison",children:e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-zinc-100 dark:bg-zinc-800 p-6 rounded-lg",children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"outside (default)"}),e.jsxs("ul",{className:"list-disc space-y-2",style:{listStylePosition:"outside",paddingLeft:"20px"},children:[e.jsx("li",{className:"dark:text-zinc-200",children:"Marker is outside the content box. Text aligns nicely when wrapping to multiple lines."}),e.jsx("li",{className:"dark:text-zinc-200",children:"Second item"}),e.jsx("li",{className:"dark:text-zinc-200",children:"Third item"})]})]}),e.jsxs("div",{className:"bg-zinc-100 dark:bg-zinc-800 p-6 rounded-lg",children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"inside"}),e.jsxs("ul",{className:"list-disc space-y-2",style:{listStylePosition:"inside"},children:[e.jsx("li",{className:"dark:text-zinc-200",children:"Marker is inside the content box. Text wraps under the marker when it goes to multiple lines."}),e.jsx("li",{className:"dark:text-zinc-200",children:"Second item"}),e.jsx("li",{className:"dark:text-zinc-200",children:"Third item"})]})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Custom List Markers"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Create custom markers using images, emojis, or CSS pseudo-elements."}),e.jsx(w,{title:"Custom Marker Techniques",code:`/* Method 1: list-style-image */
ul.custom-image {
  list-style-image: url('/images/check.png');
}

/* Method 2: ::marker pseudo-element (modern) */
li::marker {
  content: '✓ ';
  color: #10b981;
  font-size: 1.2em;
}

/* Different colors for each item */
li:nth-child(1)::marker { color: #3b82f6; }
li:nth-child(2)::marker { color: #10b981; }
li:nth-child(3)::marker { color: #f59e0b; }

/* Method 3: Remove marker, use ::before */
ul {
  list-style: none;
  padding-left: 0;
}

li::before {
  content: '→ ';
  color: #3b82f6;
  font-weight: bold;
  margin-right: 8px;
}

/* Icon markers with ::before */
li::before {
  content: '⭐';
  margin-right: 8px;
}

/* Custom numbered list */
ol {
  list-style: none;
  counter-reset: custom-counter;
}

ol li {
  counter-increment: custom-counter;
}

ol li::before {
  content: counter(custom-counter) '. ';
  color: #3b82f6;
  font-weight: bold;
  margin-right: 8px;
}`}),e.jsx(C,{title:"Custom List Markers",children:e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Emoji Markers"}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("ul",{className:"list-none space-y-2",children:[e.jsx("li",{className:"dark:text-zinc-200",children:"✓ Completed task"}),e.jsx("li",{className:"dark:text-zinc-200",children:"✓ Another done item"}),e.jsx("li",{className:"dark:text-zinc-200",children:"✓ Finished work"})]}),e.jsxs("ul",{className:"list-none space-y-2",children:[e.jsx("li",{className:"dark:text-zinc-200",children:"⭐ Star item"}),e.jsx("li",{className:"dark:text-zinc-200",children:"⭐ Featured item"}),e.jsx("li",{className:"dark:text-zinc-200",children:"⭐ Important item"})]})]})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Colored Markers with ::marker"}),e.jsxs("ul",{className:"list-disc list-inside space-y-2",children:[e.jsx("li",{className:"dark:text-zinc-200",style:{color:"#3b82f6"},children:e.jsx("span",{className:"text-zinc-900 dark:text-zinc-200",children:"Blue marker"})}),e.jsx("li",{className:"dark:text-zinc-200",style:{color:"#10b981"},children:e.jsx("span",{className:"text-zinc-900 dark:text-zinc-200",children:"Green marker"})}),e.jsx("li",{className:"dark:text-zinc-200",style:{color:"#f59e0b"},children:e.jsx("span",{className:"text-zinc-900 dark:text-zinc-200",children:"Orange marker"})})]})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Icon Lists with Components"}),e.jsxs("ul",{className:"list-none space-y-3",children:[e.jsxs("li",{className:"flex items-start gap-3",children:[e.jsx(En,{className:"w-5 h-5 text-green-500 flex-shrink-0 mt-0.5"}),e.jsx("span",{className:"dark:text-zinc-200",children:"Task completed successfully with green checkmark"})]}),e.jsxs("li",{className:"flex items-start gap-3",children:[e.jsx(as,{className:"w-5 h-5 text-red-500 flex-shrink-0 mt-0.5"}),e.jsx("span",{className:"dark:text-zinc-200",children:"Task failed or cancelled with red X"})]}),e.jsxs("li",{className:"flex items-start gap-3",children:[e.jsx(en,{className:"w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5"}),e.jsx("span",{className:"dark:text-zinc-200",children:"Important or featured item with star"})]})]})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Nested Lists"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Style multi-level lists with different markers for each level."}),e.jsx(w,{title:"Nested List Styling",code:`/* Different markers per level */
ul { list-style-type: disc; }
ul ul { list-style-type: circle; }
ul ul ul { list-style-type: square; }

/* Ordered list with sub-items */
ol { list-style-type: decimal; }
ol ol { list-style-type: lower-alpha; }
ol ol ol { list-style-type: lower-roman; }

/* Custom indentation */
ul ul {
  padding-left: 30px;
}

/* Styled nested list */
.nested-list > li {
  margin-bottom: 8px;
}

.nested-list > li > ul {
  margin-top: 4px;
  padding-left: 24px;
}

.nested-list > li > ul > li {
  color: #666;
  font-size: 0.95em;
}`}),e.jsx(C,{title:"Nested List Examples",children:e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-zinc-100 dark:bg-zinc-800 p-6 rounded-lg",children:[e.jsx("h4",{className:"font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Unordered Nested"}),e.jsxs("ul",{className:"list-disc list-outside space-y-2",style:{paddingLeft:"20px"},children:[e.jsxs("li",{className:"dark:text-zinc-200",children:["Level 1 item",e.jsxs("ul",{className:"list-circle mt-2 space-y-1",style:{paddingLeft:"20px"},children:[e.jsx("li",{className:"dark:text-zinc-300",children:"Level 2 item"}),e.jsxs("li",{className:"dark:text-zinc-300",children:["Level 2 item",e.jsxs("ul",{className:"list-square mt-1 space-y-1",style:{paddingLeft:"20px"},children:[e.jsx("li",{className:"dark:text-zinc-400 text-sm",children:"Level 3 item"}),e.jsx("li",{className:"dark:text-zinc-400 text-sm",children:"Level 3 item"})]})]})]})]}),e.jsx("li",{className:"dark:text-zinc-200",children:"Level 1 item"})]})]}),e.jsxs("div",{className:"bg-zinc-100 dark:bg-zinc-800 p-6 rounded-lg",children:[e.jsx("h4",{className:"font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Ordered Nested"}),e.jsxs("ol",{className:"list-decimal list-outside space-y-2",style:{paddingLeft:"20px"},children:[e.jsxs("li",{className:"dark:text-zinc-200",children:["First item",e.jsxs("ol",{className:"mt-2 space-y-1",style:{listStyleType:"lower-alpha",paddingLeft:"20px"},children:[e.jsx("li",{className:"dark:text-zinc-300",children:"Sub-item a"}),e.jsx("li",{className:"dark:text-zinc-300",children:"Sub-item b"})]})]}),e.jsx("li",{className:"dark:text-zinc-200",children:"Second item"}),e.jsx("li",{className:"dark:text-zinc-200",children:"Third item"})]})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Practical List Patterns"}),e.jsx(C,{title:"Real-World List Designs",children:e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Feature List"}),e.jsx("ul",{className:"list-none space-y-3",children:["Fast performance with optimized code","Responsive design for all devices","Secure authentication and data protection","Easy to use interface"].map((i,l)=>e.jsxs("li",{className:"flex items-start gap-3 p-3 bg-green-50 dark:bg-green-950/20 rounded-lg",children:[e.jsx(En,{className:"w-5 h-5 text-green-500 flex-shrink-0 mt-0.5"}),e.jsx("span",{className:"text-zinc-700 dark:text-zinc-300",children:i})]},l))})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Step-by-Step Guide"}),e.jsx("ol",{className:"list-none space-y-4",children:[{title:"Create Account",desc:"Sign up with your email"},{title:"Verify Email",desc:"Click the link in your inbox"},{title:"Complete Profile",desc:"Add your personal information"},{title:"Start Using",desc:"Begin exploring features"}].map((i,l)=>e.jsxs("li",{className:"flex gap-4",children:[e.jsx("div",{className:"flex-shrink-0 w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold",children:l+1}),e.jsxs("div",{children:[e.jsx("h5",{className:"font-semibold dark:text-zinc-100",children:i.title}),e.jsx("p",{className:"text-sm text-zinc-600 dark:text-zinc-400",children:i.desc})]})]},l))})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Navigation List (No Markers)"}),e.jsx("ul",{className:"list-none space-y-2 bg-zinc-100 dark:bg-zinc-800 p-4 rounded-lg",children:["Dashboard","Projects","Team","Settings"].map(i=>e.jsx("li",{children:e.jsxs("a",{href:"#",className:"flex items-center gap-2 p-2 rounded hover:bg-white dark:hover:bg-zinc-700 transition-colors group",children:[e.jsx(Co,{className:"w-4 h-4 text-zinc-400 group-hover:text-blue-500 group-hover:translate-x-1 transition-all"}),e.jsx("span",{className:"text-zinc-700 dark:text-zinc-300 group-hover:text-blue-600 dark:group-hover:text-blue-400",children:i})]})},i))})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Removing List Styling"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Remove default list styling for navigation menus and custom designs."}),e.jsx(w,{title:"Reset List Styles",code:`/* Remove all default list styling */
ul.no-style,
ol.no-style {
  list-style: none;  /* Remove markers */
  padding: 0;        /* Remove padding */
  margin: 0;         /* Remove margin */
}

/* Common pattern for navigation */
nav ul {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  gap: 16px;
}

nav li {
  /* List items now behave like regular elements */
}

/* Reset for styled components */
.custom-list {
  list-style: none;
  padding-left: 0;
}

.custom-list li {
  /* Full control over styling */
  padding: 12px;
  border-bottom: 1px solid #ddd;
}`}),e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-6",children:[e.jsx("h4",{className:"font-semibold mb-3 text-blue-900 dark:text-blue-300",children:"When to Remove List Styles"}),e.jsxs("ul",{className:"space-y-2 text-zinc-700 dark:text-zinc-300 text-sm",children:[e.jsxs("li",{children:["• ",e.jsx("strong",{children:"Navigation menus"})," - Horizontal or vertical nav links"]}),e.jsxs("li",{children:["• ",e.jsx("strong",{children:"Card layouts"})," - Grid of items without markers"]}),e.jsxs("li",{children:["• ",e.jsx("strong",{children:"Custom styled lists"})," - When using custom icons/markers"]}),e.jsxs("li",{children:["• ",e.jsx("strong",{children:"Footer links"})," - Link collections without bullets"]})]})]})]}),e.jsx(G,{type:"success",title:"List Styling Best Practices",children:e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Use semantic HTML"})," - <ul> for unordered, <ol> for ordered lists"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Consistent markers"})," - Use same style throughout similar content"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Adequate spacing"})," - Add margin/padding between list items"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Custom markers for branding"})," - Use ::marker or ::before for unique styles"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Remove styles for navigation"})," - Lists make semantic sense, hide markers with CSS"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Consider accessibility"})," - Screen readers announce lists and counts"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Nested lists for hierarchy"})," - Use sub-lists for related items"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Test readability"})," - Ensure list content is scannable"]})]})})]})}function Lg(){return e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4",children:"CSS Tables"}),e.jsx("p",{className:"text-lg text-zinc-600 dark:text-zinc-400",children:"Style HTML tables for beautiful, readable presentation of tabular data with borders, striping, and responsive patterns."})]}),e.jsx(G,{type:"info",title:"Tables Overview",children:"HTML tables organize data in rows and columns. CSS provides properties for table layout, borders, spacing, and styling. Modern table design includes responsive patterns, striped rows, hover states, and sticky headers. Tables should only be used for tabular data, not page layouts."}),e.jsxs("div",{className:"bg-gradient-to-r from-indigo-50 to-blue-50 dark:from-indigo-950/30 dark:to-blue-950/30 border border-indigo-200 dark:border-indigo-800 rounded-xl p-6",children:[e.jsx("h3",{className:"text-xl font-semibold text-indigo-900 dark:text-indigo-300 mb-3",children:"Definition"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 leading-relaxed",children:[e.jsx("strong",{className:"text-indigo-700 dark:text-indigo-400",children:"CSS Table Styling"})," controls the appearance of HTML ",e.jsx("code",{children:"<table>"})," elements. Key properties include: ",e.jsx("strong",{children:"border-collapse"})," (merge/separate borders), ",e.jsx("strong",{children:"border-spacing"})," (gap between cells),",e.jsx("strong",{children:"table-layout"})," (fixed/auto sizing), and ",e.jsx("strong",{children:"caption-side"})," (caption position). Modern patterns include striped rows (:nth-child), hover effects, sticky headers (position: sticky), and responsive tables with overflow or card layouts on mobile."]})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Table Border Properties"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Control how table borders appear and whether cell borders collapse or remain separate."}),e.jsx(w,{title:"Table Border Styling",code:`/* Collapsed borders (single border between cells) */
table {
  border-collapse: collapse; /* Recommended */
  width: 100%;
}

th, td {
  border: 1px solid #ddd;
  padding: 12px;
  text-align: left;
}

/* Separate borders (double borders, spacing between) */
table {
  border-collapse: separate;
  border-spacing: 10px; /* Gap between cells */
}

/* Border only on specific sides */
table {
  border-collapse: collapse;
}

th, td {
  border-bottom: 1px solid #ddd; /* Only bottom border */
}

/* Thick outer border, thin inner */
table {
  border: 2px solid #333;
  border-collapse: collapse;
}

th, td {
  border: 1px solid #ddd;
  padding: 12px;
}

/* No borders */
table {
  border-collapse: collapse;
}

th, td {
  border: none;
  padding: 12px;
}`}),e.jsx(C,{title:"Border Style Comparisons",children:e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"border-collapse: collapse (Recommended)"}),e.jsxs("table",{className:"w-full border-collapse border border-zinc-300 dark:border-zinc-600",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"bg-zinc-100 dark:bg-zinc-800",children:[e.jsx("th",{className:"border border-zinc-300 dark:border-zinc-600 p-3 text-left dark:text-zinc-100",children:"Header 1"}),e.jsx("th",{className:"border border-zinc-300 dark:border-zinc-600 p-3 text-left dark:text-zinc-100",children:"Header 2"}),e.jsx("th",{className:"border border-zinc-300 dark:border-zinc-600 p-3 text-left dark:text-zinc-100",children:"Header 3"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{className:"border border-zinc-300 dark:border-zinc-600 p-3 dark:text-zinc-200",children:"Data 1"}),e.jsx("td",{className:"border border-zinc-300 dark:border-zinc-600 p-3 dark:text-zinc-200",children:"Data 2"}),e.jsx("td",{className:"border border-zinc-300 dark:border-zinc-600 p-3 dark:text-zinc-200",children:"Data 3"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"border border-zinc-300 dark:border-zinc-600 p-3 dark:text-zinc-200",children:"Data 4"}),e.jsx("td",{className:"border border-zinc-300 dark:border-zinc-600 p-3 dark:text-zinc-200",children:"Data 5"}),e.jsx("td",{className:"border border-zinc-300 dark:border-zinc-600 p-3 dark:text-zinc-200",children:"Data 6"})]})]})]})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"border-collapse: separate with spacing"}),e.jsxs("table",{className:"w-full",style:{borderCollapse:"separate",borderSpacing:"8px"},children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{className:"bg-zinc-100 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-600 p-3 text-left dark:text-zinc-100",children:"Header 1"}),e.jsx("th",{className:"bg-zinc-100 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-600 p-3 text-left dark:text-zinc-100",children:"Header 2"}),e.jsx("th",{className:"bg-zinc-100 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-600 p-3 text-left dark:text-zinc-100",children:"Header 3"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{children:[e.jsx("td",{className:"border border-zinc-300 dark:border-zinc-600 p-3 dark:text-zinc-200",children:"Data 1"}),e.jsx("td",{className:"border border-zinc-300 dark:border-zinc-600 p-3 dark:text-zinc-200",children:"Data 2"}),e.jsx("td",{className:"border border-zinc-300 dark:border-zinc-600 p-3 dark:text-zinc-200",children:"Data 3"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"border border-zinc-300 dark:border-zinc-600 p-3 dark:text-zinc-200",children:"Data 4"}),e.jsx("td",{className:"border border-zinc-300 dark:border-zinc-600 p-3 dark:text-zinc-200",children:"Data 5"}),e.jsx("td",{className:"border border-zinc-300 dark:border-zinc-600 p-3 dark:text-zinc-200",children:"Data 6"})]})]})]})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Table Header Styling"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Style table headers (<th>) to distinguish them from regular cells."}),e.jsx(w,{title:"Table Header Styles",code:`/* Basic header styling */
th {
  background-color: #3498db;
  color: white;
  font-weight: 600;
  text-align: left;
  padding: 12px;
}

/* Gradient header */
thead {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

/* Dark header */
th {
  background-color: #1f2937;
  color: white;
  border-bottom: 2px solid #3b82f6;
}

/* Minimal header */
th {
  background-color: transparent;
  border-bottom: 2px solid #e5e7eb;
  font-weight: 600;
  color: #374151;
  padding-bottom: 12px;
}

/* Header with text transform */
th {
  background-color: #f3f4f6;
  color: #374151;
  text-transform: uppercase;
  font-size: 0.875rem;
  letter-spacing: 0.05em;
  font-weight: 600;
}`}),e.jsx(C,{title:"Header Style Variations",children:e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Blue Header"}),e.jsxs("table",{className:"w-full border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"bg-blue-600",children:[e.jsx("th",{className:"p-3 text-left text-white",children:"Name"}),e.jsx("th",{className:"p-3 text-left text-white",children:"Email"}),e.jsx("th",{className:"p-3 text-left text-white",children:"Role"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{className:"border-b border-zinc-200 dark:border-zinc-700",children:[e.jsx("td",{className:"p-3 dark:text-zinc-200",children:"John Doe"}),e.jsx("td",{className:"p-3 dark:text-zinc-200",children:"john@example.com"}),e.jsx("td",{className:"p-3 dark:text-zinc-200",children:"Developer"})]}),e.jsxs("tr",{className:"border-b border-zinc-200 dark:border-zinc-700",children:[e.jsx("td",{className:"p-3 dark:text-zinc-200",children:"Jane Smith"}),e.jsx("td",{className:"p-3 dark:text-zinc-200",children:"jane@example.com"}),e.jsx("td",{className:"p-3 dark:text-zinc-200",children:"Designer"})]})]})]})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Minimal Header (Border Only)"}),e.jsxs("table",{className:"w-full border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{className:"p-3 text-left border-b-2 border-zinc-300 dark:border-zinc-600 font-semibold dark:text-zinc-100",children:"Product"}),e.jsx("th",{className:"p-3 text-left border-b-2 border-zinc-300 dark:border-zinc-600 font-semibold dark:text-zinc-100",children:"Price"}),e.jsx("th",{className:"p-3 text-left border-b-2 border-zinc-300 dark:border-zinc-600 font-semibold dark:text-zinc-100",children:"Stock"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{className:"border-b border-zinc-200 dark:border-zinc-700",children:[e.jsx("td",{className:"p-3 dark:text-zinc-200",children:"Widget"}),e.jsx("td",{className:"p-3 dark:text-zinc-200",children:"$29.99"}),e.jsx("td",{className:"p-3 dark:text-zinc-200",children:"In Stock"})]}),e.jsxs("tr",{className:"border-b border-zinc-200 dark:border-zinc-700",children:[e.jsx("td",{className:"p-3 dark:text-zinc-200",children:"Gadget"}),e.jsx("td",{className:"p-3 dark:text-zinc-200",children:"$49.99"}),e.jsx("td",{className:"p-3 dark:text-zinc-200",children:"Limited"})]})]})]})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Striped Rows (Zebra Stripes)"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Alternate row colors improve readability in large tables using :nth-child selector."}),e.jsx(w,{title:"Striped Row Patterns",code:`/* Stripe odd rows */
tbody tr:nth-child(odd) {
  background-color: #f9fafb;
}

/* Stripe even rows */
tbody tr:nth-child(even) {
  background-color: #f3f4f6;
}

/* Stripe with hover */
tbody tr:nth-child(odd) {
  background-color: #f9fafb;
}

tbody tr:hover {
  background-color: #e5e7eb;
}

/* Different stripe pattern (every 3rd row) */
tbody tr:nth-child(3n) {
  background-color: #f3f4f6;
}

/* Dark mode stripes */
.dark tbody tr:nth-child(odd) {
  background-color: rgba(255, 255, 255, 0.05);
}

.dark tbody tr:hover {
  background-color: rgba(255, 255, 255, 0.1);
}`}),e.jsx(C,{title:"Striped Table Examples",children:e.jsx("div",{className:"space-y-6",children:e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Standard Striped Table"}),e.jsxs("table",{className:"w-full border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"bg-zinc-800 text-white dark:bg-zinc-700",children:[e.jsx("th",{className:"p-3 text-left",children:"Name"}),e.jsx("th",{className:"p-3 text-left",children:"Department"}),e.jsx("th",{className:"p-3 text-left",children:"Salary"})]})}),e.jsx("tbody",{children:[["Alice Johnson","Engineering","$95,000"],["Bob Williams","Marketing","$75,000"],["Carol Davis","Sales","$82,000"],["David Brown","Engineering","$98,000"],["Eve Martinez","HR","$70,000"]].map((i,l)=>e.jsxs("tr",{className:`border-b border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-colors ${l%2===0?"bg-zinc-50 dark:bg-zinc-800/50":""}`,children:[e.jsx("td",{className:"p-3 dark:text-zinc-200",children:i[0]}),e.jsx("td",{className:"p-3 dark:text-zinc-200",children:i[1]}),e.jsx("td",{className:"p-3 dark:text-zinc-200",children:i[2]})]},l))})]})]})})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Hover Effects"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Add hover states to rows for better interactivity and data tracking."}),e.jsx(w,{title:"Table Hover States",code:`/* Basic row hover */
tbody tr:hover {
  background-color: #f3f4f6;
}

/* Hover with transition */
tbody tr {
  transition: background-color 0.2s ease;
}

tbody tr:hover {
  background-color: #dbeafe;
  cursor: pointer;
}

/* Hover with scale effect (modern) */
tbody tr {
  transition: all 0.2s ease;
}

tbody tr:hover {
  background-color: #e0f2fe;
  transform: scale(1.01);
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

/* Cell hover */
td:hover {
  background-color: #fef3c7;
  cursor: pointer;
}

/* Hover with border */
tbody tr {
  border-left: 3px solid transparent;
  transition: all 0.2s ease;
}

tbody tr:hover {
  border-left-color: #3b82f6;
  background-color: #eff6ff;
}`}),e.jsx(C,{title:"Interactive Hover Table",children:e.jsxs("table",{className:"w-full border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"bg-blue-600",children:[e.jsx("th",{className:"p-3 text-left text-white",children:"Product"}),e.jsx("th",{className:"p-3 text-left text-white",children:"Category"}),e.jsx("th",{className:"p-3 text-left text-white",children:"Status"})]})}),e.jsx("tbody",{children:[["Laptop Pro","Electronics","Available"],["Office Chair","Furniture","Low Stock"],["Coffee Maker","Appliances","Available"],["Desk Lamp","Furniture","Out of Stock"]].map((i,l)=>e.jsxs("tr",{className:"border-b border-zinc-200 dark:border-zinc-700 hover:bg-blue-50 dark:hover:bg-blue-950/20 transition-colors cursor-pointer",children:[e.jsx("td",{className:"p-3 dark:text-zinc-200",children:i[0]}),e.jsx("td",{className:"p-3 dark:text-zinc-200",children:i[1]}),e.jsx("td",{className:"p-3",children:e.jsx("span",{className:`px-2 py-1 rounded text-xs font-semibold ${i[2]==="Available"?"bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400":i[2]==="Low Stock"?"bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400":"bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400"}`,children:i[2]})})]},l))})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Responsive Tables"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Make tables work on small screens with horizontal scroll or card layout patterns."}),e.jsx(w,{title:"Responsive Table Techniques",code:`/* Method 1: Horizontal scroll (simple) */
.table-container {
  overflow-x: auto;
  -webkit-overflow-scrolling: touch; /* Smooth scrolling on iOS */
}

table {
  min-width: 600px; /* Ensure table doesn't shrink too much */
}

/* Method 2: Stacked on mobile */
@media (max-width: 640px) {
  table, thead, tbody, th, td, tr {
    display: block;
  }
  
  thead tr {
    position: absolute;
    top: -9999px;
    left: -9999px;
  }
  
  tr {
    margin-bottom: 16px;
    border: 1px solid #ddd;
    border-radius: 8px;
    padding: 8px;
  }
  
  td {
    position: relative;
    padding-left: 50%;
    border: none;
    border-bottom: 1px solid #eee;
  }
  
  td:before {
    content: attr(data-label);
    position: absolute;
    left: 6px;
    width: 45%;
    padding-right: 10px;
    font-weight: bold;
    text-align: left;
  }
}

/* Method 3: Card layout on mobile */
@media (max-width: 640px) {
  .responsive-table {
    display: grid;
    grid-template-columns: 1fr;
    gap: 16px;
  }
  
  .responsive-table tr {
    display: grid;
    grid-template-columns: 1fr;
    gap: 8px;
    padding: 16px;
    background: white;
    border-radius: 8px;
    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  }
}`}),e.jsxs("div",{className:"bg-zinc-100 dark:bg-zinc-800 p-6 rounded-lg",children:[e.jsx("p",{className:"text-sm font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Horizontal Scroll Table (try on mobile or resize window)"}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full border-collapse min-w-[600px]",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"bg-purple-600",children:[e.jsx("th",{className:"p-3 text-left text-white whitespace-nowrap",children:"Customer Name"}),e.jsx("th",{className:"p-3 text-left text-white whitespace-nowrap",children:"Email Address"}),e.jsx("th",{className:"p-3 text-left text-white whitespace-nowrap",children:"Order Number"}),e.jsx("th",{className:"p-3 text-left text-white whitespace-nowrap",children:"Order Date"}),e.jsx("th",{className:"p-3 text-left text-white whitespace-nowrap",children:"Total Amount"}),e.jsx("th",{className:"p-3 text-left text-white whitespace-nowrap",children:"Status"})]})}),e.jsxs("tbody",{children:[e.jsxs("tr",{className:"border-b border-zinc-200 dark:border-zinc-700",children:[e.jsx("td",{className:"p-3 dark:text-zinc-200",children:"John Anderson"}),e.jsx("td",{className:"p-3 dark:text-zinc-200",children:"john@example.com"}),e.jsx("td",{className:"p-3 dark:text-zinc-200",children:"#12345"}),e.jsx("td",{className:"p-3 dark:text-zinc-200",children:"2024-03-15"}),e.jsx("td",{className:"p-3 dark:text-zinc-200",children:"$159.99"}),e.jsx("td",{className:"p-3 dark:text-zinc-200",children:"Shipped"})]}),e.jsxs("tr",{className:"border-b border-zinc-200 dark:border-zinc-700",children:[e.jsx("td",{className:"p-3 dark:text-zinc-200",children:"Sarah Williams"}),e.jsx("td",{className:"p-3 dark:text-zinc-200",children:"sarah@example.com"}),e.jsx("td",{className:"p-3 dark:text-zinc-200",children:"#12346"}),e.jsx("td",{className:"p-3 dark:text-zinc-200",children:"2024-03-16"}),e.jsx("td",{className:"p-3 dark:text-zinc-200",children:"$89.50"}),e.jsx("td",{className:"p-3 dark:text-zinc-200",children:"Processing"})]})]})]})}),e.jsx("p",{className:"text-xs text-zinc-500 dark:text-zinc-400 mt-2",children:"Scroll horizontally to see all columns →"})]}),e.jsx(G,{type:"tip",title:"Responsive Table Strategies",children:e.jsxs("ul",{className:"space-y-1",children:[e.jsxs("li",{children:["• ",e.jsx("strong",{children:"Small tables:"})," Use horizontal scroll with overflow-x: auto"]}),e.jsxs("li",{children:["• ",e.jsx("strong",{children:"Medium tables:"})," Hide less important columns on mobile"]}),e.jsxs("li",{children:["• ",e.jsx("strong",{children:"Large tables:"})," Convert to card layout on mobile"]}),e.jsxs("li",{children:["• ",e.jsx("strong",{children:"Data-heavy tables:"})," Provide download/export option"]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Table Best Practices"}),e.jsx(C,{title:"Modern Table Design",children:e.jsx("div",{className:"space-y-6",children:e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Professional Data Table"}),e.jsx("div",{className:"border border-zinc-200 dark:border-zinc-700 rounded-lg overflow-hidden",children:e.jsxs("table",{className:"w-full border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"bg-gradient-to-r from-blue-600 to-blue-700",children:[e.jsx("th",{className:"p-4 text-left text-white font-semibold",children:"Employee"}),e.jsx("th",{className:"p-4 text-left text-white font-semibold",children:"Position"}),e.jsx("th",{className:"p-4 text-left text-white font-semibold",children:"Department"}),e.jsx("th",{className:"p-4 text-left text-white font-semibold",children:"Salary"}),e.jsx("th",{className:"p-4 text-left text-white font-semibold",children:"Actions"})]})}),e.jsx("tbody",{children:[["Michael Scott","Regional Manager","Management","$85,000"],["Jim Halpert","Sales Representative","Sales","$62,000"],["Pam Beesly","Receptionist","Administration","$45,000"],["Dwight Schrute","Sales Representative","Sales","$68,000"]].map((i,l)=>e.jsxs("tr",{className:`border-b border-zinc-200 dark:border-zinc-700 hover:bg-blue-50 dark:hover:bg-blue-950/20 transition-colors ${l%2===0?"bg-white dark:bg-zinc-900":"bg-zinc-50 dark:bg-zinc-800/50"}`,children:[e.jsx("td",{className:"p-4 font-medium dark:text-zinc-100",children:i[0]}),e.jsx("td",{className:"p-4 text-zinc-600 dark:text-zinc-400",children:i[1]}),e.jsx("td",{className:"p-4 text-zinc-600 dark:text-zinc-400",children:i[2]}),e.jsx("td",{className:"p-4 font-semibold text-green-600 dark:text-green-400",children:i[3]}),e.jsx("td",{className:"p-4",children:e.jsx("button",{className:"text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 text-sm font-medium",children:"View Details"})})]},l))})]})})]})})})]}),e.jsx(G,{type:"success",title:"Table Styling Best Practices",children:e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Use border-collapse: collapse"})," - Cleaner appearance with single borders"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Add adequate padding"})," - Minimum 12px for readability"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Style headers distinctly"})," - Background color or border to separate from data"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Use striped rows"})," - Improves readability in tables with many rows"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Add hover states"})," - Helps users track across columns"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Make tables responsive"})," - Horizontal scroll or mobile-friendly layout"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Use semantic HTML"})," - <thead>, <tbody>, <th> for accessibility"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Align numbers right"})," - Makes comparing values easier"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Consider dark mode"})," - Ensure sufficient contrast in both themes"]})]})})]})}function Fg(){return e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4",children:"CSS Display"}),e.jsx("p",{className:"text-lg text-zinc-600 dark:text-zinc-400",children:"Control how elements are displayed, their box behavior, and whether they participate in the document flow."})]}),e.jsx(G,{type:"info",title:"Display Property Overview",children:"The display property is one of the most important CSS properties. It controls whether an element is treated as a block, inline, flex container, grid container, or completely hidden. Understanding display is fundamental to CSS layout."}),e.jsxs("div",{className:"bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30 border border-blue-200 dark:border-blue-800 rounded-xl p-6",children:[e.jsx("h3",{className:"text-xl font-semibold text-blue-900 dark:text-blue-300 mb-3",children:"Definition"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 leading-relaxed",children:[e.jsx("strong",{className:"text-blue-700 dark:text-blue-400",children:"The display property"})," sets an element's inner and outer display type. The ",e.jsx("strong",{children:"outer display type"})," determines how the element participates in flow layout (block vs inline). The ",e.jsx("strong",{children:"inner display type"})," determines how children are laid out (flex, grid, or normal flow). Common values include block, inline, inline-block, flex, grid, and none."]})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Block Display"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Block-level elements take up the full width available, start on a new line, and stack vertically."}),e.jsx(w,{title:"Block Display Properties",code:`/* Block-level elements */
div, p, h1-h6, section, article, header, footer {
  display: block;  /* Default for these elements */
}

/* Block characteristics */
.block {
  display: block;
  width: 100%;      /* Takes full width by default */
  /* Starts on a new line */
  /* Can set width and height */
  /* Respects margin, padding, border */
}`}),e.jsxs(C,{title:"Block Display Demo",children:[e.jsxs("div",{className:"space-y-4 bg-zinc-100 dark:bg-zinc-800 p-4 rounded",children:[e.jsxs("div",{className:"bg-blue-500 text-white p-4 rounded",children:[e.jsx("strong",{children:"Block Element 1"})," - Full width, new line"]}),e.jsxs("div",{className:"bg-green-500 text-white p-4 rounded w-1/2",children:[e.jsx("strong",{children:"Block Element 2"})," - Can set custom width (50%)"]}),e.jsxs("div",{className:"bg-purple-500 text-white p-4 rounded",children:[e.jsx("strong",{children:"Block Element 3"})," - Stacks vertically"]})]}),e.jsx("p",{className:"text-sm text-zinc-600 dark:text-zinc-400 mt-2",children:"Each block element starts on a new line and takes up the full available width (unless width is set)."})]})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Inline Display"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:["Inline elements flow within text, only take up as much width as needed, and ",e.jsx("strong",{children:"don't respect width/height properties"}),"."]}),e.jsx(w,{title:"Inline Display Properties",code:`/* Inline elements */
span, a, strong, em, img {
  display: inline;  /* Default for these elements */
}

/* Inline characteristics */
.inline {
  display: inline;
  /* Only takes width of content */
  /* Does NOT start on new line */
  /* Width and height are IGNORED */
  /* Vertical margin/padding partially ignored */
  /* Horizontal margin/padding work normally */
}`}),e.jsxs(C,{title:"Inline Display Demo",children:[e.jsxs("div",{className:"bg-zinc-100 dark:bg-zinc-800 p-4 rounded",children:[e.jsxs("p",{className:"dark:text-zinc-100 mb-4",children:["This is a paragraph with"," ",e.jsx("span",{className:"bg-blue-500 text-white px-2 py-1",children:"inline element 1"})," ","and"," ",e.jsx("span",{className:"bg-green-500 text-white px-2 py-1",children:"inline element 2"})," ","and"," ",e.jsx("span",{className:"bg-purple-500 text-white px-2 py-1",children:"inline element 3"})," ","flowing within the text."]}),e.jsxs("div",{children:[e.jsx("span",{className:"bg-orange-500 text-white px-4 py-2 rounded",children:"Inline A"}),e.jsx("span",{className:"bg-pink-500 text-white px-4 py-2 rounded",children:"Inline B"}),e.jsx("span",{className:"bg-cyan-500 text-white px-4 py-2 rounded",children:"Inline C"})]})]}),e.jsx("p",{className:"text-sm text-zinc-600 dark:text-zinc-400 mt-2",children:"Inline elements flow together on the same line and wrap naturally with text."})]}),e.jsx(G,{type:"warning",title:"Inline Element Limitations",children:e.jsxs("ul",{className:"space-y-1",children:[e.jsxs("li",{children:["• ",e.jsx("strong",{children:"width and height"})," are ignored"]}),e.jsxs("li",{children:["• ",e.jsx("strong",{children:"Vertical margins"})," don't work properly"]}),e.jsxs("li",{children:["• ",e.jsx("strong",{children:"Vertical padding"})," doesn't push other elements away"]}),e.jsxs("li",{children:["• Use ",e.jsx("code",{className:"bg-orange-100 dark:bg-orange-900 px-2 py-1 rounded text-xs",children:"inline-block"})," if you need width/height"]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Inline-Block Display"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Inline-block combines the best of both: flows inline like text but respects width, height, and all spacing properties like a block."}),e.jsx(w,{title:"Inline-Block Properties",code:`/* Inline-block characteristics */
.inline-block {
  display: inline-block;
  /* Flows inline (doesn't start new line) */
  /* Respects width and height */
  /* Respects all margin and padding */
  /* Perfect for navigation items, buttons, badges */
}

/* Common use cases */
.nav-item {
  display: inline-block;
  padding: 10px 20px;
  margin: 0 5px;
}

.button {
  display: inline-block;
  width: 150px;
  height: 40px;
}`}),e.jsx(C,{title:"Inline-Block Demo",children:e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-zinc-100 dark:bg-zinc-800 p-4 rounded",children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-600 dark:text-zinc-400",children:"Inline-block boxes with custom dimensions"}),e.jsx("div",{className:"inline-block bg-blue-500 text-white p-6 m-2 rounded",style:{width:"120px",height:"80px"},children:"120×80"}),e.jsx("div",{className:"inline-block bg-green-500 text-white p-6 m-2 rounded",style:{width:"100px",height:"100px"},children:"100×100"}),e.jsx("div",{className:"inline-block bg-purple-500 text-white p-6 m-2 rounded",style:{width:"140px",height:"60px"},children:"140×60"})]}),e.jsxs("div",{className:"bg-zinc-100 dark:bg-zinc-800 p-4 rounded",children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-600 dark:text-zinc-400",children:"Navigation with inline-block items"}),e.jsxs("nav",{children:[e.jsx("a",{href:"#",className:"inline-block bg-blue-600 text-white px-6 py-3 m-1 rounded hover:bg-blue-700 transition-colors",children:"Home"}),e.jsx("a",{href:"#",className:"inline-block bg-blue-600 text-white px-6 py-3 m-1 rounded hover:bg-blue-700 transition-colors",children:"About"}),e.jsx("a",{href:"#",className:"inline-block bg-blue-600 text-white px-6 py-3 m-1 rounded hover:bg-blue-700 transition-colors",children:"Services"}),e.jsx("a",{href:"#",className:"inline-block bg-blue-600 text-white px-6 py-3 m-1 rounded hover:bg-blue-700 transition-colors",children:"Contact"})]})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Flex and Grid Display"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Modern layout modes that create flex or grid containers. Children become flex/grid items with special layout behaviors."}),e.jsx(w,{title:"Flex and Grid Display",code:`/* Flexbox - one-dimensional layout */
.flex-container {
  display: flex;  /* Block-level flex container */
  display: inline-flex;  /* Inline-level flex container */
}

/* Grid - two-dimensional layout */
.grid-container {
  display: grid;  /* Block-level grid container */
  display: inline-grid;  /* Inline-level grid container */
  grid-template-columns: repeat(3, 1fr);
}

/* Children automatically become flex/grid items */
.flex-container > * {
  /* Flex item */
}

.grid-container > * {
  /* Grid item */
}`}),e.jsx(C,{title:"Flex vs Grid Display",children:e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"display: flex"}),e.jsxs("div",{className:"flex gap-4 bg-zinc-100 dark:bg-zinc-800 p-4 rounded",children:[e.jsx("div",{className:"flex-1 bg-blue-500 text-white p-6 rounded text-center",children:"Flex 1"}),e.jsx("div",{className:"flex-1 bg-green-500 text-white p-6 rounded text-center",children:"Flex 2"}),e.jsx("div",{className:"flex-1 bg-purple-500 text-white p-6 rounded text-center",children:"Flex 3"})]})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"display: grid"}),e.jsxs("div",{className:"grid grid-cols-3 gap-4 bg-zinc-100 dark:bg-zinc-800 p-4 rounded",children:[e.jsx("div",{className:"bg-blue-500 text-white p-6 rounded text-center",children:"Grid 1"}),e.jsx("div",{className:"bg-green-500 text-white p-6 rounded text-center",children:"Grid 2"}),e.jsx("div",{className:"bg-purple-500 text-white p-6 rounded text-center",children:"Grid 3"})]})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Display None vs Visibility Hidden"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:["Both hide elements, but ",e.jsx("code",{className:"bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded",children:"display: none"})," removes them from the layout flow while ",e.jsx("code",{className:"bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded",children:"visibility: hidden"})," keeps their space."]}),e.jsx(w,{title:"Hiding Elements",code:`/* display: none - Removes from layout */
.hidden {
  display: none;
  /* Element is completely removed from flow */
  /* No space reserved */
  /* Cannot be focused or interacted with */
  /* Not read by screen readers */
}

/* visibility: hidden - Keeps space */
.invisible {
  visibility: hidden;
  /* Element is invisible */
  /* Space is still reserved */
  /* Cannot be interacted with */
  /* Still takes up layout space */
}

/* opacity: 0 - Invisible but interactive */
.transparent {
  opacity: 0;
  /* Element is invisible */
  /* Space is reserved */
  /* CAN still be focused/clicked */
  /* Useful for transitions */
}`}),e.jsx(C,{title:"Hiding Methods Comparison",children:e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"display: none (No space reserved)"}),e.jsxs("div",{className:"bg-zinc-100 dark:bg-zinc-800 p-4 rounded space-y-2",children:[e.jsx("div",{className:"bg-blue-500 text-white p-4 rounded",children:"Element Before"}),e.jsx("div",{className:"bg-green-500 text-white p-4 rounded hidden",children:"Hidden with display: none"}),e.jsx("div",{className:"bg-purple-500 text-white p-4 rounded",children:"Element After (no gap)"})]})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"visibility: hidden (Space reserved)"}),e.jsxs("div",{className:"bg-zinc-100 dark:bg-zinc-800 p-4 rounded space-y-2",children:[e.jsx("div",{className:"bg-blue-500 text-white p-4 rounded",children:"Element Before"}),e.jsx("div",{className:"bg-green-500 text-white p-4 rounded invisible",children:"Hidden with visibility: hidden"}),e.jsx("div",{className:"bg-purple-500 text-white p-4 rounded",children:"Element After (gap present)"})]})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"opacity: 0 (Transparent, still interactive)"}),e.jsxs("div",{className:"bg-zinc-100 dark:bg-zinc-800 p-4 rounded space-y-2",children:[e.jsx("div",{className:"bg-blue-500 text-white p-4 rounded",children:"Element Before"}),e.jsx("div",{className:"bg-green-500 text-white p-4 rounded opacity-0",children:"Hidden with opacity: 0"}),e.jsx("div",{className:"bg-purple-500 text-white p-4 rounded",children:"Element After (gap present)"})]})]})]})}),e.jsx(G,{type:"tip",title:"When to Use Each Hiding Method",children:e.jsxs("ul",{className:"space-y-1",children:[e.jsxs("li",{children:["• ",e.jsx("strong",{children:"display: none"})," - Completely remove element (modals, dropdowns)"]}),e.jsxs("li",{children:["• ",e.jsx("strong",{children:"visibility: hidden"})," - Hide but maintain layout spacing"]}),e.jsxs("li",{children:["• ",e.jsx("strong",{children:"opacity: 0"})," - Hide but keep interactive (transitions, animations)"]}),e.jsxs("li",{children:["• ",e.jsx("strong",{children:"clip-path"})," - Hide visually but keep for screen readers"]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Other Display Values"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"CSS provides several other display values for specific use cases like tables, list items, and flow-root."}),e.jsx(w,{title:"Additional Display Values",code:`/* Table display modes */
.table { display: table; }
.table-row { display: table-row; }
.table-cell { display: table-cell; }

/* List item */
.list-item {
  display: list-item;  /* Shows bullet/number */
}

/* Flow-root (creates new block formatting context) */
.flow-root {
  display: flow-root;
  /* Contains floats */
  /* Prevents margin collapse */
}

/* Contents (removes element's box, keeps children) */
.contents {
  display: contents;
  /* Element itself doesn't generate a box */
  /* Children participate in parent's layout */
}`}),e.jsx(C,{title:"Table Display Example",children:e.jsxs("div",{className:"bg-zinc-100 dark:bg-zinc-800 p-4 rounded",children:[e.jsxs("div",{className:"table w-full border-collapse",children:[e.jsxs("div",{className:"table-row",children:[e.jsx("div",{className:"table-cell border border-zinc-300 dark:border-zinc-600 p-3 bg-blue-100 dark:bg-blue-900/30 font-semibold dark:text-zinc-100",children:"Header 1"}),e.jsx("div",{className:"table-cell border border-zinc-300 dark:border-zinc-600 p-3 bg-blue-100 dark:bg-blue-900/30 font-semibold dark:text-zinc-100",children:"Header 2"}),e.jsx("div",{className:"table-cell border border-zinc-300 dark:border-zinc-600 p-3 bg-blue-100 dark:bg-blue-900/30 font-semibold dark:text-zinc-100",children:"Header 3"})]}),e.jsxs("div",{className:"table-row",children:[e.jsx("div",{className:"table-cell border border-zinc-300 dark:border-zinc-600 p-3 dark:text-zinc-100",children:"Row 1, Cell 1"}),e.jsx("div",{className:"table-cell border border-zinc-300 dark:border-zinc-600 p-3 dark:text-zinc-100",children:"Row 1, Cell 2"}),e.jsx("div",{className:"table-cell border border-zinc-300 dark:border-zinc-600 p-3 dark:text-zinc-100",children:"Row 1, Cell 3"})]}),e.jsxs("div",{className:"table-row",children:[e.jsx("div",{className:"table-cell border border-zinc-300 dark:border-zinc-600 p-3 dark:text-zinc-100",children:"Row 2, Cell 1"}),e.jsx("div",{className:"table-cell border border-zinc-300 dark:border-zinc-600 p-3 dark:text-zinc-100",children:"Row 2, Cell 2"}),e.jsx("div",{className:"table-cell border border-zinc-300 dark:border-zinc-600 p-3 dark:text-zinc-100",children:"Row 2, Cell 3"})]})]}),e.jsx("p",{className:"text-xs text-zinc-600 dark:text-zinc-400 mt-2",children:"Table display modes without using actual <table> elements"})]})})]}),e.jsx(G,{type:"success",title:"Display Property Best Practices",children:e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Use flex for one-dimensional layouts"})," - Navigation, button groups, cards"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Use grid for two-dimensional layouts"})," - Page layouts, galleries, dashboards"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"inline-block for flowing boxes"})," - Navigation items, badges, tags"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"display: none for conditional rendering"})," - Modals, dropdowns, mobile menus"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Avoid table display unless necessary"})," - Use actual tables or grid/flex instead"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Remember display affects children"})," - flex/grid change how children behave"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Consider accessibility"})," - display: none removes from screen readers"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Combine with other properties"})," - position, float, overflow"]})]})})]})}function Ig(){return e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4",children:"CSS Position"}),e.jsx("p",{className:"text-lg text-zinc-600 dark:text-zinc-400",children:"Control element positioning with static, relative, absolute, fixed, and sticky values for precise layout control."})]}),e.jsx(G,{type:"info",title:"Positioning Overview",children:"The position property determines how elements are positioned in the document. It works with offset properties (top, right, bottom, left) to precisely place elements. Understanding positioning is essential for overlays, tooltips, sticky headers, and complex layouts."}),e.jsxs("div",{className:"bg-gradient-to-r from-yellow-50 to-amber-50 dark:from-yellow-950/30 dark:to-amber-950/30 border border-yellow-200 dark:border-yellow-800 rounded-xl p-6",children:[e.jsx("h3",{className:"text-xl font-semibold text-yellow-900 dark:text-yellow-300 mb-3",children:"Definition"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 leading-relaxed",children:[e.jsx("strong",{className:"text-yellow-700 dark:text-yellow-400",children:"The position property"})," specifies the positioning method for an element. Five values exist: ",e.jsx("strong",{children:"static"})," (default flow), ",e.jsx("strong",{children:"relative"})," (offset from normal position),",e.jsx("strong",{children:"absolute"})," (positioned relative to nearest positioned ancestor), ",e.jsx("strong",{children:"fixed"})," (relative to viewport), and ",e.jsx("strong",{children:"sticky"})," (hybrid of relative and fixed). Positioned elements (non-static) can use z-index for layering."]})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Position: Static (Default)"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Static is the default positioning. Elements follow normal document flow and offset properties (top, left, etc.) have no effect."}),e.jsx(w,{title:"Static Positioning",code:`/* Default positioning */
.element {
  position: static;  /* Default value */
  /* top, right, bottom, left have NO effect */
  /* z-index has NO effect */
  /* Follows normal document flow */
}`}),e.jsxs(C,{title:"Static Positioning Demo",children:[e.jsxs("div",{className:"bg-zinc-100 dark:bg-zinc-800 p-4 rounded space-y-2",children:[e.jsx("div",{className:"bg-blue-500 text-white p-4 rounded",children:"Element 1 (static)"}),e.jsx("div",{className:"bg-green-500 text-white p-4 rounded",children:"Element 2 (static)"}),e.jsx("div",{className:"bg-purple-500 text-white p-4 rounded",children:"Element 3 (static)"})]}),e.jsx("p",{className:"text-sm text-zinc-600 dark:text-zinc-400 mt-2",children:"Elements stack naturally in normal flow"})]})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Position: Relative"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:["Relative positioning moves an element from its normal position, but the ",e.jsx("strong",{children:"original space is preserved"}),". Other elements don't move to fill the gap."]}),e.jsx(w,{title:"Relative Positioning",code:`/* Offset from normal position */
.relative {
  position: relative;
  top: 20px;     /* Move 20px down from original position */
  left: 30px;    /* Move 30px right from original position */
  /* Original space is still reserved */
  /* Becomes positioning context for absolute children */
}

/* Common use: Positioning context for children */
.parent {
  position: relative;  /* Doesn't move, just sets context */
}

.child {
  position: absolute;  /* Positioned relative to .parent */
  top: 0;
  right: 0;
}`}),e.jsx(C,{title:"Relative Positioning Demonstrations",children:e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Element moved with relative positioning"}),e.jsxs("div",{className:"bg-zinc-100 dark:bg-zinc-800 p-4 rounded",children:[e.jsx("div",{className:"inline-block bg-blue-500 text-white p-4 rounded m-2",children:"Normal"}),e.jsx("div",{className:"inline-block bg-green-500 text-white p-4 rounded m-2 relative",style:{top:"20px",left:"40px"},children:"Relative (top: 20px, left: 40px)"}),e.jsx("div",{className:"inline-block bg-purple-500 text-white p-4 rounded m-2",children:"Normal"})]}),e.jsx("p",{className:"text-xs text-zinc-500 dark:text-zinc-400 mt-2",children:"Notice: Original space of green box is still reserved (gap remains)"})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Relative as positioning context"}),e.jsxs("div",{className:"relative bg-zinc-100 dark:bg-zinc-800 p-8 rounded h-48",children:[e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300",children:"Parent (position: relative)"}),e.jsx("div",{className:"absolute top-2 right-2 bg-blue-500 text-white px-3 py-1 rounded text-sm",children:"Badge (absolute)"})]})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Position: Absolute"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:["Absolute positioning removes an element from normal flow and positions it relative to its nearest ",e.jsx("strong",{children:"positioned ancestor"}),"(any ancestor with position other than static)."]}),e.jsx(w,{title:"Absolute Positioning",code:`/* Positioned relative to nearest positioned ancestor */
.absolute {
  position: absolute;
  top: 0;      /* Distance from top of positioned ancestor */
  right: 0;    /* Distance from right */
  bottom: 0;   /* Distance from bottom */
  left: 0;     /* Distance from left */
  /* Removed from normal flow */
  /* Other elements ignore it */
}

/* Common patterns */
.top-right {
  position: absolute;
  top: 10px;
  right: 10px;
}

.centered {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.fill-parent {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  /* Or use: inset: 0; */
}`}),e.jsx(C,{title:"Absolute Positioning Gallery",children:e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Corners positioning"}),e.jsxs("div",{className:"relative bg-zinc-100 dark:bg-zinc-800 p-4 rounded h-64",children:[e.jsx("div",{className:"absolute top-2 left-2 bg-blue-500 text-white px-4 py-2 rounded",children:"Top Left"}),e.jsx("div",{className:"absolute top-2 right-2 bg-green-500 text-white px-4 py-2 rounded",children:"Top Right"}),e.jsx("div",{className:"absolute bottom-2 left-2 bg-purple-500 text-white px-4 py-2 rounded",children:"Bottom Left"}),e.jsx("div",{className:"absolute bottom-2 right-2 bg-orange-500 text-white px-4 py-2 rounded",children:"Bottom Right"}),e.jsx("div",{className:"absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-pink-500 text-white px-4 py-2 rounded",children:"Centered"})]})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Card with absolute badge"}),e.jsxs("div",{className:"relative bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg p-6 max-w-sm",children:[e.jsx("div",{className:"absolute -top-3 -right-3 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full",children:"NEW"}),e.jsx("h3",{className:"font-semibold text-lg mb-2 dark:text-zinc-100",children:"Product Card"}),e.jsx("p",{className:"text-zinc-600 dark:text-zinc-400",children:"This card has an absolutely positioned badge in the top-right corner."})]})]})]})}),e.jsxs(G,{type:"tip",title:"Absolute Positioning Context",children:["An absolutely positioned element is positioned relative to its nearest positioned ancestor. If no positioned ancestor exists, it's positioned relative to the document body. Always set ",e.jsx("code",{className:"bg-blue-100 dark:bg-blue-900 px-2 py-1 rounded text-xs",children:"position: relative"})," on the parent to create a positioning context."]})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Position: Fixed"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:["Fixed positioning positions an element relative to the ",e.jsx("strong",{children:"viewport"}),". It stays in the same place even when scrolling."]}),e.jsx(w,{title:"Fixed Positioning",code:`/* Positioned relative to viewport */
.fixed {
  position: fixed;
  top: 20px;      /* 20px from top of viewport */
  right: 20px;    /* 20px from right of viewport */
  /* Removed from normal flow */
  /* Stays in place when scrolling */
}

/* Common use cases */
.fixed-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  /* Full-width fixed header */
}

.floating-button {
  position: fixed;
  bottom: 20px;
  right: 20px;
  /* Floating action button */
}

.modal-overlay {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  /* Full-screen overlay */
}`}),e.jsx(C,{title:"Fixed Positioning Examples",children:e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Fixed header simulation"}),e.jsxs("div",{className:"relative bg-zinc-100 dark:bg-zinc-800 rounded overflow-hidden",style:{height:"300px"},children:[e.jsx("div",{className:"sticky top-0 bg-blue-600 text-white p-4 z-10 shadow-md",children:"Fixed Header (stays at top when scrolling)"}),e.jsx("div",{className:"p-4 space-y-4",children:[1,2,3,4,5,6,7,8].map(i=>e.jsxs("div",{className:"bg-white dark:bg-zinc-700 p-4 rounded dark:text-zinc-100",children:["Content Block ",i," - Scroll to see fixed header"]},i))})]})]}),e.jsx("div",{className:"bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-4",children:e.jsxs("p",{className:"text-sm text-blue-900 dark:text-blue-300",children:[e.jsx("strong",{children:"Note:"})," Fixed elements are commonly used for navigation headers, floating action buttons, cookie consent banners, and chat widgets that should always remain visible."]})})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Position: Sticky"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:["Sticky positioning is a hybrid: element behaves as ",e.jsx("strong",{children:"relative"})," until it reaches a scroll threshold, then becomes ",e.jsx("strong",{children:"fixed"}),"."]}),e.jsx(w,{title:"Sticky Positioning",code:`/* Sticky positioning */
.sticky {
  position: sticky;
  top: 0;  /* Sticks when element reaches top of viewport */
  /* Acts like relative until scroll threshold */
  /* Then becomes fixed */
}

/* Common use cases */
.sticky-header {
  position: sticky;
  top: 0;
  background: white;
  z-index: 10;
}

.sticky-sidebar {
  position: sticky;
  top: 20px;  /* Sticks 20px from top */
  align-self: flex-start;  /* Important for flex containers */
}

/* Table headers */
thead th {
  position: sticky;
  top: 0;
  background: white;
}`}),e.jsx(C,{title:"Sticky Positioning Demo",children:e.jsx("div",{className:"bg-zinc-100 dark:bg-zinc-800 rounded overflow-auto",style:{maxHeight:"400px"},children:e.jsxs("div",{className:"p-4 space-y-4",children:[e.jsx("div",{className:"bg-blue-100 dark:bg-blue-900/30 p-4 rounded dark:text-zinc-100",children:"Scroll down to see sticky behavior"}),e.jsxs("div",{className:"sticky top-0 bg-green-600 text-white p-4 rounded shadow-md z-10",children:[e.jsx("strong",{children:"Sticky Element"})," - I stick to the top when scrolling!"]}),[1,2,3,4,5,6,7,8,9,10].map(i=>e.jsxs("div",{className:"bg-white dark:bg-zinc-700 p-4 rounded dark:text-zinc-100",children:["Content Block ",i]},i))]})})}),e.jsx(G,{type:"warning",title:"Sticky Positioning Requirements",children:e.jsxs("ul",{className:"space-y-1",children:[e.jsxs("li",{children:["• Must specify at least one threshold: ",e.jsx("code",{className:"bg-orange-100 dark:bg-orange-900 px-2 py-1 rounded text-xs",children:"top"}),", ",e.jsx("code",{className:"bg-orange-100 dark:bg-orange-900 px-2 py-1 rounded text-xs",children:"right"}),", ",e.jsx("code",{className:"bg-orange-100 dark:bg-orange-900 px-2 py-1 rounded text-xs",children:"bottom"}),", or ",e.jsx("code",{className:"bg-orange-100 dark:bg-orange-900 px-2 py-1 rounded text-xs",children:"left"})]}),e.jsx("li",{children:"• Parent container must have scrollable overflow"}),e.jsxs("li",{children:["• Parent can't have ",e.jsx("code",{className:"bg-orange-100 dark:bg-orange-900 px-2 py-1 rounded text-xs",children:"overflow: hidden"})]}),e.jsx("li",{children:"• Works within the parent's boundaries only"})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Z-Index (Stacking Order)"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:["The ",e.jsx("code",{className:"bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded",children:"z-index"})," property controls the stacking order of positioned elements. Higher z-index values appear on top."]}),e.jsx(w,{title:"Z-Index Stacking",code:`/* z-index only works on positioned elements */
.layer1 {
  position: relative;
  z-index: 1;  /* Lower number = behind */
}

.layer2 {
  position: relative;
  z-index: 2;  /* Higher number = in front */
}

.layer3 {
  position: relative;
  z-index: 3;  /* Highest = on top */
}

/* Negative z-index */
.background {
  position: relative;
  z-index: -1;  /* Behind normal flow */
}

/* Common z-index scale */
.content { z-index: 1; }
.dropdown { z-index: 100; }
.sticky-header { z-index: 200; }
.modal-backdrop { z-index: 900; }
.modal { z-index: 1000; }
.tooltip { z-index: 1100; }`}),e.jsx(C,{title:"Z-Index Demonstrations",children:e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Stacking order with z-index"}),e.jsxs("div",{className:"relative h-64 bg-zinc-100 dark:bg-zinc-800 rounded",children:[e.jsx("div",{className:"absolute w-40 h-40 bg-blue-500 text-white flex items-center justify-center rounded shadow-lg",style:{top:"20px",left:"20px",zIndex:1},children:e.jsxs("div",{className:"text-center",children:[e.jsx("div",{className:"font-bold text-2xl",children:"1"}),e.jsx("div",{className:"text-sm",children:"z-index: 1"})]})}),e.jsx("div",{className:"absolute w-40 h-40 bg-green-500 text-white flex items-center justify-center rounded shadow-lg",style:{top:"60px",left:"60px",zIndex:3},children:e.jsxs("div",{className:"text-center",children:[e.jsx("div",{className:"font-bold text-2xl",children:"3"}),e.jsx("div",{className:"text-sm",children:"z-index: 3 (top)"})]})}),e.jsx("div",{className:"absolute w-40 h-40 bg-purple-500 text-white flex items-center justify-center rounded shadow-lg",style:{top:"100px",left:"100px",zIndex:2},children:e.jsxs("div",{className:"text-center",children:[e.jsx("div",{className:"font-bold text-2xl",children:"2"}),e.jsx("div",{className:"text-sm",children:"z-index: 2"})]})})]})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Negative z-index (behind normal flow)"}),e.jsxs("div",{className:"relative bg-white dark:bg-zinc-800 p-8 rounded border border-zinc-200 dark:border-zinc-700",children:[e.jsx("div",{className:"absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded",style:{zIndex:-1}}),e.jsx("p",{className:"relative dark:text-zinc-100",children:"This text is above the gradient background (z-index: -1)"})]})]})]})}),e.jsx(G,{type:"tip",title:"Z-Index Best Practices",children:e.jsxs("ul",{className:"space-y-1",children:[e.jsxs("li",{children:["• ",e.jsx("strong",{children:"Only works on positioned elements"})," (not position: static)"]}),e.jsxs("li",{children:["• ",e.jsx("strong",{children:"Use a consistent scale"})," - E.g., 10, 20, 30 or 100, 200, 300"]}),e.jsxs("li",{children:["• ",e.jsx("strong",{children:"Avoid very high numbers"})," - z-index: 999999 is code smell"]}),e.jsxs("li",{children:["• ",e.jsx("strong",{children:"Stacking contexts"})," - z-index is relative to parent stacking context"]}),e.jsxs("li",{children:["• ",e.jsx("strong",{children:"Document your scale"})," - Comment what each level is for"]})]})})]}),e.jsx(G,{type:"success",title:"Position Property Best Practices",children:e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Relative for positioning context"})," - Parent for absolute children"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Absolute for overlays and badges"})," - Tooltips, modals, notifications"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Fixed for persistent UI"})," - Headers, floating buttons, cookie banners"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Sticky for scroll-aware elements"})," - Table headers, sidebars"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Minimize use of absolute/fixed"})," - Prefer flexbox/grid when possible"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Set z-index scale early"})," - Prevents z-index wars"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Test on mobile"})," - Fixed elements can block content"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Consider accessibility"})," - Screen readers and keyboard navigation"]})]})})]})}function Ag(){return e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4",children:"CSS Float and Clear"}),e.jsx("p",{className:"text-lg text-zinc-600 dark:text-zinc-400",children:"Float elements to wrap text around them, and use clear to control layout flow. Essential for text wrapping and legacy layouts."})]}),e.jsx(G,{type:"info",title:"Float & Clear Overview",children:"Float was originally designed for wrapping text around images (like magazine layouts). It removes elements from normal document flow, allowing content to flow around them. The clear property prevents elements from appearing next to floated elements. While modern layouts use Flexbox and Grid, float is still valuable for text wrapping."}),e.jsxs("div",{className:"bg-gradient-to-r from-amber-50 to-yellow-50 dark:from-amber-950/30 dark:to-yellow-950/30 border border-amber-200 dark:border-amber-800 rounded-xl p-6",children:[e.jsx("h3",{className:"text-xl font-semibold text-amber-900 dark:text-amber-300 mb-3",children:"Definition"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 leading-relaxed",children:[e.jsx("strong",{className:"text-amber-700 dark:text-amber-400",children:"Float"})," removes an element from normal document flow and pushes it to the left or right, allowing content to wrap around it. Floated elements are positioned as far left/right as possible within their container.",e.jsx("strong",{children:"Clear"})," prevents elements from appearing beside floated elements, forcing them below floats instead. Common values: ",e.jsx("code",{children:"float: left | right | none"})," and ",e.jsx("code",{children:"clear: left | right | both | none"}),". The clearfix hack solves container collapse issues when children are floated."]})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Float Property"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"The float property positions an element to the left or right, allowing text and inline elements to wrap around it."}),e.jsx(w,{title:"Float Values",code:`/* Float to the left */
.float-left {
  float: left;
  margin-right: 16px; /* Add spacing */
  margin-bottom: 16px;
}

/* Float to the right */
.float-right {
  float: right;
  margin-left: 16px; /* Add spacing */
  margin-bottom: 16px;
}

/* Remove float */
.float-none {
  float: none; /* Default value */
}

/* Inline float (old technique) */
.inline-start {
  float: inline-start; /* Left in LTR, right in RTL */
}

.inline-end {
  float: inline-end; /* Right in LTR, left in RTL */
}

/* Common pattern: floating images */
img.article-image {
  float: left;
  max-width: 300px;
  margin: 0 20px 20px 0;
  border-radius: 8px;
}`}),e.jsx(C,{title:"Float Left - Text Wrapping",children:e.jsxs("div",{className:"bg-zinc-100 dark:bg-zinc-800 p-6 rounded-lg",children:[e.jsx("div",{className:"float-left w-40 h-40 bg-blue-500 text-white flex items-center justify-center mr-4 mb-4 rounded-lg font-bold shadow-lg",children:"Floated Left"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 leading-relaxed",children:"This text wraps around the floated element. When an element is floated left, it moves to the left side of its container, and subsequent content flows around its right side. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."})]})}),e.jsx(C,{title:"Float Right - Text Wrapping",children:e.jsxs("div",{className:"bg-zinc-100 dark:bg-zinc-800 p-6 rounded-lg",children:[e.jsx("div",{className:"float-right w-40 h-40 bg-green-500 text-white flex items-center justify-center ml-4 mb-4 rounded-lg font-bold shadow-lg",children:"Floated Right"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 leading-relaxed",children:"This text wraps around the element floated to the right. The floated element moves to the right side of its container, and content flows around its left side. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident."})]})}),e.jsx(C,{title:"Multiple Floats - Side by Side",children:e.jsxs("div",{className:"bg-zinc-100 dark:bg-zinc-800 p-6 rounded-lg",children:[e.jsx("div",{className:"float-left w-32 h-32 bg-purple-500 text-white flex items-center justify-center m-2 rounded-lg font-bold",children:"Box 1"}),e.jsx("div",{className:"float-left w-32 h-32 bg-pink-500 text-white flex items-center justify-center m-2 rounded-lg font-bold",children:"Box 2"}),e.jsx("div",{className:"float-left w-32 h-32 bg-orange-500 text-white flex items-center justify-center m-2 rounded-lg font-bold",children:"Box 3"}),e.jsx("div",{className:"clear-both"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mt-4",children:"Multiple elements floated in the same direction sit side by side (if there's space)."})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Clear Property"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Clear prevents elements from appearing next to floated elements, forcing them to appear below instead."}),e.jsx(w,{title:"Clear Values",code:`/* Clear floats on the left */
.clear-left {
  clear: left;
  /* Element won't sit next to left-floated elements */
}

/* Clear floats on the right */
.clear-right {
  clear: right;
  /* Element won't sit next to right-floated elements */
}

/* Clear both sides (most common) */
.clear-both {
  clear: both;
  /* Element won't sit next to any floated elements */
}

/* No clearing (default) */
.clear-none {
  clear: none;
}

/* Common usage */
.section-divider {
  clear: both;
  margin-top: 20px;
  /* Ensures section starts below all floats */
}`}),e.jsx(C,{title:"Clear: left",children:e.jsxs("div",{className:"bg-zinc-100 dark:bg-zinc-800 p-6 rounded-lg",children:[e.jsx("div",{className:"float-left w-28 h-28 bg-blue-500 text-white flex items-center justify-center m-2 rounded-lg font-bold text-sm text-center",children:"Float Left"}),e.jsx("div",{className:"float-right w-28 h-28 bg-green-500 text-white flex items-center justify-center m-2 rounded-lg font-bold text-sm text-center",children:"Float Right"}),e.jsx("div",{className:"clear-left bg-purple-500 text-white p-4 mt-2 rounded-lg font-semibold",children:"clear: left - Clears left float only"}),e.jsx("div",{className:"clear-both"}),e.jsx("p",{className:"text-xs text-zinc-600 dark:text-zinc-400 mt-4",children:"Notice: Element with clear: left appears below left float but may sit next to right float"})]})}),e.jsx(C,{title:"Clear: both (Most Common)",children:e.jsxs("div",{className:"bg-zinc-100 dark:bg-zinc-800 p-6 rounded-lg",children:[e.jsx("div",{className:"float-left w-28 h-28 bg-blue-500 text-white flex items-center justify-center m-2 rounded-lg font-bold text-sm",children:"Float 1"}),e.jsx("div",{className:"float-left w-28 h-28 bg-green-500 text-white flex items-center justify-center m-2 rounded-lg font-bold text-sm",children:"Float 2"}),e.jsx("div",{className:"float-left w-28 h-28 bg-orange-500 text-white flex items-center justify-center m-2 rounded-lg font-bold text-sm",children:"Float 3"}),e.jsx("div",{className:"clear-both bg-purple-600 text-white p-4 mt-2 rounded-lg font-semibold",children:"clear: both - Appears below ALL floats"}),e.jsx("div",{className:"clear-both"}),e.jsx("p",{className:"text-xs text-zinc-600 dark:text-zinc-400 mt-4",children:"Most common: clear: both ensures element appears below all floated elements"})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"The Clearfix Hack"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"When all children are floated, the parent container collapses to zero height. The clearfix hack fixes this."}),e.jsx(w,{title:"Clearfix Solutions",code:`/* Problem: Container collapse */
.container {
  background: lightblue;
  padding: 10px;
}

.box {
  float: left;
  /* Container height becomes 0! */
}

/* Solution 1: Classic Clearfix (most compatible) */
.clearfix::after {
  content: "";
  display: table;
  clear: both;
}

/* Solution 2: Modern Clearfix */
.clearfix::after {
  content: "";
  display: block;
  clear: both;
}

/* Solution 3: Overflow method */
.container {
  overflow: auto; /* or overflow: hidden */
  /* Simple but can cause scrollbars */
}

/* Solution 4: Modern - use display: flow-root */
.container {
  display: flow-root;
  /* Cleanest modern solution, no pseudo-element needed */
}

/* Usage */
<div class="clearfix">
  <div class="float-left">Content</div>
  <div class="float-left">Content</div>
</div>`}),e.jsx(C,{title:"Container Collapse Problem",children:e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"❌ Without Clearfix (Container collapses)"}),e.jsxs("div",{className:"bg-red-100 dark:bg-red-950/30 border-2 border-red-300 dark:border-red-800 p-4 rounded-lg",children:[e.jsx("div",{className:"float-left w-24 h-24 bg-blue-500 text-white flex items-center justify-center m-2 rounded font-bold text-sm",children:"Float"}),e.jsx("div",{className:"float-left w-24 h-24 bg-green-500 text-white flex items-center justify-center m-2 rounded font-bold text-sm",children:"Float"})]}),e.jsx("p",{className:"text-xs text-red-600 dark:text-red-400 mt-2",children:"Red border shows collapsed container - it doesn't wrap around floated children!"})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"✅ With Clearfix (Container wraps properly)"}),e.jsxs("div",{className:"bg-green-100 dark:bg-green-950/30 border-2 border-green-300 dark:border-green-800 p-4 rounded-lg after:content-[''] after:display-block after:clear-both",children:[e.jsx("div",{className:"float-left w-24 h-24 bg-blue-500 text-white flex items-center justify-center m-2 rounded font-bold text-sm",children:"Float"}),e.jsx("div",{className:"float-left w-24 h-24 bg-green-500 text-white flex items-center justify-center m-2 rounded font-bold text-sm",children:"Float"})]}),e.jsx("p",{className:"text-xs text-green-600 dark:text-green-400 mt-2",children:"Green border shows container properly contains its floated children!"})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"✅ Modern Solution: display: flow-root"}),e.jsxs("div",{className:"bg-blue-100 dark:bg-blue-950/30 border-2 border-blue-300 dark:border-blue-800 p-4 rounded-lg",style:{display:"flow-root"},children:[e.jsx("div",{className:"float-left w-24 h-24 bg-purple-500 text-white flex items-center justify-center m-2 rounded font-bold text-sm",children:"Float"}),e.jsx("div",{className:"float-left w-24 h-24 bg-pink-500 text-white flex items-center justify-center m-2 rounded font-bold text-sm",children:"Float"})]}),e.jsx("p",{className:"text-xs text-blue-600 dark:text-blue-400 mt-2",children:"No clearfix needed - display: flow-root automatically contains floats!"})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Practical Float Examples"}),e.jsx(C,{title:"Real-World Float Patterns",children:e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Article with Floated Image"}),e.jsxs("div",{className:"bg-white dark:bg-zinc-900 p-6 rounded-lg border border-zinc-200 dark:border-zinc-700",children:[e.jsx("div",{className:"float-left w-48 h-32 bg-gradient-to-br from-blue-400 to-blue-600 mr-6 mb-4 rounded-lg flex items-center justify-center text-white font-bold shadow-lg",children:"Article Image"}),e.jsx("h3",{className:"text-xl font-bold mb-3 dark:text-zinc-100",children:"Article Title Goes Here"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 leading-relaxed mb-3",children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 leading-relaxed",children:"Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."}),e.jsx("div",{className:"clear-both"})]})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Pull Quote (Floated)"}),e.jsxs("div",{className:"bg-white dark:bg-zinc-900 p-6 rounded-lg border border-zinc-200 dark:border-zinc-700",children:[e.jsxs("blockquote",{className:"float-right w-64 bg-blue-50 dark:bg-blue-950/30 border-l-4 border-blue-500 p-4 ml-6 mb-4 italic",children:[e.jsx("p",{className:"text-blue-900 dark:text-blue-300 font-semibold",children:'"This is a pull quote that stands out from the main text."'}),e.jsx("cite",{className:"text-sm text-blue-700 dark:text-blue-400 not-italic",children:"— Author Name"})]}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 leading-relaxed mb-3",children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 leading-relaxed mb-3",children:"Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 leading-relaxed",children:"Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium."}),e.jsx("div",{className:"clear-both"})]})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Multi-Column Layout (Legacy Float Technique)"}),e.jsxs("div",{className:"bg-zinc-100 dark:bg-zinc-800 p-6 rounded-lg after:content-[''] after:display-block after:clear-both",children:[e.jsx("div",{className:"float-left w-1/3 pr-4",children:e.jsxs("div",{className:"bg-white dark:bg-zinc-900 p-4 rounded-lg border border-zinc-200 dark:border-zinc-700",children:[e.jsx("h5",{className:"font-semibold mb-2 dark:text-zinc-100",children:"Column 1"}),e.jsx("p",{className:"text-sm text-zinc-600 dark:text-zinc-400",children:"Content for first column"})]})}),e.jsx("div",{className:"float-left w-1/3 px-2",children:e.jsxs("div",{className:"bg-white dark:bg-zinc-900 p-4 rounded-lg border border-zinc-200 dark:border-zinc-700",children:[e.jsx("h5",{className:"font-semibold mb-2 dark:text-zinc-100",children:"Column 2"}),e.jsx("p",{className:"text-sm text-zinc-600 dark:text-zinc-400",children:"Content for second column"})]})}),e.jsx("div",{className:"float-left w-1/3 pl-4",children:e.jsxs("div",{className:"bg-white dark:bg-zinc-900 p-4 rounded-lg border border-zinc-200 dark:border-zinc-700",children:[e.jsx("h5",{className:"font-semibold mb-2 dark:text-zinc-100",children:"Column 3"}),e.jsx("p",{className:"text-sm text-zinc-600 dark:text-zinc-400",children:"Content for third column"})]})})]}),e.jsx("p",{className:"text-xs text-zinc-500 dark:text-zinc-400 mt-2",children:"⚠️ This works but Flexbox/Grid is better for layouts"})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Common Float Issues & Solutions"}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 rounded-lg p-6",children:[e.jsx("h4",{className:"font-semibold text-red-900 dark:text-red-300 mb-3",children:"❌ Problem 1: Parent Collapse"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 mb-2",children:[e.jsx("strong",{children:"Issue:"})," Container height becomes 0 when all children are floated"]}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300",children:[e.jsx("strong",{children:"Solution:"})," Add clearfix or use ",e.jsx("code",{className:"bg-red-100 dark:bg-red-900 px-2 py-1 rounded text-sm",children:"display: flow-root"})]})]}),e.jsxs("div",{className:"bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 rounded-lg p-6",children:[e.jsx("h4",{className:"font-semibold text-red-900 dark:text-red-300 mb-3",children:"❌ Problem 2: Overlapping Elements"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 mb-2",children:[e.jsx("strong",{children:"Issue:"})," Floated elements overlap non-floated elements"]}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300",children:[e.jsx("strong",{children:"Solution:"})," Use ",e.jsx("code",{className:"bg-red-100 dark:bg-red-900 px-2 py-1 rounded text-sm",children:"clear: both"})," or add margin"]})]}),e.jsxs("div",{className:"bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 rounded-lg p-6",children:[e.jsx("h4",{className:"font-semibold text-red-900 dark:text-red-300 mb-3",children:"❌ Problem 3: Float Drops to Next Line"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 mb-2",children:[e.jsx("strong",{children:"Issue:"})," Floated elements don't fit and wrap to next line"]}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300",children:[e.jsx("strong",{children:"Solution:"})," Reduce widths, check margins/padding, ensure parent is wide enough"]})]}),e.jsxs("div",{className:"bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 rounded-lg p-6",children:[e.jsx("h4",{className:"font-semibold text-red-900 dark:text-red-300 mb-3",children:"❌ Problem 4: Text Doesn't Wrap Properly"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 mb-2",children:[e.jsx("strong",{children:"Issue:"})," Text overlaps floated element or doesn't wrap"]}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300",children:[e.jsx("strong",{children:"Solution:"})," Add margin to floated element, ensure it's not positioned absolute"]})]})]})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"When to Use Float vs Modern Layouts"}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-lg p-6",children:[e.jsx("h4",{className:"font-semibold text-green-900 dark:text-green-300 mb-3",children:"✅ Still Use Float For:"}),e.jsxs("ul",{className:"space-y-2 text-zinc-700 dark:text-zinc-300 text-sm",children:[e.jsxs("li",{children:["• ",e.jsx("strong",{children:"Text wrapping around images"})," - Float's original purpose"]}),e.jsxs("li",{children:["• ",e.jsx("strong",{children:"Pull quotes in articles"})," - Floating text callouts"]}),e.jsxs("li",{children:["• ",e.jsx("strong",{children:"Magazine-style layouts"})," - Flowing text around elements"]}),e.jsxs("li",{children:["• ",e.jsx("strong",{children:"Legacy browser support"})," - When IE compatibility needed"]})]})]}),e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-6",children:[e.jsx("h4",{className:"font-semibold text-blue-900 dark:text-blue-300 mb-3",children:"✨ Use Modern Layouts For:"}),e.jsxs("ul",{className:"space-y-2 text-zinc-700 dark:text-zinc-300 text-sm",children:[e.jsxs("li",{children:["• ",e.jsx("strong",{children:"Page layouts"})," - Use CSS Grid"]}),e.jsxs("li",{children:["• ",e.jsx("strong",{children:"Component layouts"})," - Use Flexbox"]}),e.jsxs("li",{children:["• ",e.jsx("strong",{children:"Navigation menus"})," - Use Flexbox"]}),e.jsxs("li",{children:["• ",e.jsx("strong",{children:"Card grids"})," - Use Grid or Flexbox"]}),e.jsxs("li",{children:["• ",e.jsx("strong",{children:"Responsive designs"})," - Grid and Flexbox are easier"]})]})]})]})]}),e.jsxs(G,{type:"warning",title:"Modern Alternatives to Float",children:["While float is still used for text wrapping, modern CSS provides better solutions for layouts:",e.jsxs("ul",{className:"mt-3 space-y-2",children:[e.jsxs("li",{children:["• ",e.jsx("strong",{children:"Flexbox"})," - For one-dimensional layouts (rows or columns)"]}),e.jsxs("li",{children:["• ",e.jsx("strong",{children:"CSS Grid"})," - For two-dimensional layouts (rows AND columns)"]}),e.jsxs("li",{children:["• ",e.jsx("strong",{children:"display: flow-root"})," - Better than clearfix for containing floats"]}),e.jsxs("li",{children:["• ",e.jsx("strong",{children:"shape-outside"})," - Advanced text wrapping around custom shapes"]})]})]}),e.jsx(G,{type:"success",title:"Float & Clear Best Practices",children:e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Add margin to floated elements"})," - Prevent text from touching edge (16px recommended)"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Use clearfix on parent containers"})," - Prevent collapse when children are floated"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Prefer display: flow-root"})," - Modern clearfix alternative"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Use clear: both after floats"})," - Ensure next content appears below"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Specify width on floats"})," - Prevents unexpected behavior"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Consider modern alternatives"})," - Flexbox and Grid are easier for layouts"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Float for text wrapping only"})," - Use it for its original purpose: magazine-style text flow"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Test thoroughly"})," - Floats can behave unexpectedly in complex layouts"]})]})})]})}function Bg(){return e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4",children:"CSS Flexbox"}),e.jsx("p",{className:"text-lg text-zinc-600 dark:text-zinc-400",children:"Master the Flexible Box Layout Module for creating powerful one-dimensional layouts with perfect alignment and distribution."})]}),e.jsx(G,{type:"info",title:"Flexbox Overview",children:"Flexbox is a one-dimensional layout method for arranging items in rows or columns. Items flex to fill additional space or shrink to fit into smaller spaces. It's perfect for navigation bars, card layouts, centering content, and creating responsive designs without media queries."}),e.jsxs("div",{className:"bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-950/30 dark:to-blue-950/30 border border-cyan-200 dark:border-cyan-800 rounded-xl p-6",children:[e.jsx("h3",{className:"text-xl font-semibold text-cyan-900 dark:text-cyan-300 mb-3",children:"Definition"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 leading-relaxed",children:[e.jsx("strong",{className:"text-cyan-700 dark:text-cyan-400",children:"CSS Flexbox"})," (Flexible Box Layout) is a layout model that arranges elements in a single dimension - either as a row or column. It consists of ",e.jsx("strong",{children:"flex containers"})," (parent elements with display: flex) and ",e.jsx("strong",{children:"flex items"})," (direct children). Flexbox excels at distributing space, aligning content, and creating responsive layouts that adapt to different screen sizes. Unlike floats or positioning, flexbox was designed specifically for layouts, making complex arrangements simple."]})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Flex Container Basics"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:["To create a flex container, set ",e.jsx("code",{className:"bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded",children:"display: flex"})," on the parent element. All direct children automatically become flex items."]}),e.jsx(w,{title:"Creating a Flex Container",code:`/* Make an element a flex container */
.container {
  display: flex;        /* Block-level flex container */
}

.inline-container {
  display: inline-flex; /* Inline-level flex container */
}

/* Direct children become flex items automatically */
.container > * {
  /* These are now flex items */
}

/* Example */
.nav {
  display: flex;
}

.nav-item {
  /* Automatically a flex item */
}`}),e.jsx(C,{title:"Flex Container Demo",children:e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Without Flexbox (Normal Block Elements)"}),e.jsxs("div",{className:"bg-zinc-100 dark:bg-zinc-800 p-4 rounded",children:[e.jsx("div",{className:"bg-blue-500 text-white p-4 mb-2 rounded",children:"Item 1"}),e.jsx("div",{className:"bg-green-500 text-white p-4 mb-2 rounded",children:"Item 2"}),e.jsx("div",{className:"bg-purple-500 text-white p-4 rounded",children:"Item 3"})]})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"With Flexbox (display: flex)"}),e.jsx("div",{className:"bg-zinc-100 dark:bg-zinc-800 p-4 rounded",children:e.jsxs("div",{className:"flex gap-2",children:[e.jsx("div",{className:"bg-blue-500 text-white p-4 rounded",children:"Item 1"}),e.jsx("div",{className:"bg-green-500 text-white p-4 rounded",children:"Item 2"}),e.jsx("div",{className:"bg-purple-500 text-white p-4 rounded",children:"Item 3"})]})})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Flex Direction"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:["The ",e.jsx("code",{className:"bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded",children:"flex-direction"})," property defines the main axis direction - whether flex items are laid out in rows or columns."]}),e.jsx(w,{title:"Flex Direction Options",code:`/* Row (default - left to right) */
.row {
  display: flex;
  flex-direction: row;
}

/* Row reversed (right to left) */
.row-reverse {
  display: flex;
  flex-direction: row-reverse;
}

/* Column (top to bottom) */
.column {
  display: flex;
  flex-direction: column;
}

/* Column reversed (bottom to top) */
.column-reverse {
  display: flex;
  flex-direction: column-reverse;
}`}),e.jsx(C,{title:"Flex Direction Gallery",children:e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"flex-direction: row (default)"}),e.jsxs("div",{className:"flex flex-row gap-2 bg-zinc-100 dark:bg-zinc-800 p-4 rounded",children:[e.jsx("div",{className:"bg-blue-500 text-white p-4 rounded",children:"1"}),e.jsx("div",{className:"bg-green-500 text-white p-4 rounded",children:"2"}),e.jsx("div",{className:"bg-purple-500 text-white p-4 rounded",children:"3"})]})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"flex-direction: row-reverse"}),e.jsxs("div",{className:"flex flex-row-reverse gap-2 bg-zinc-100 dark:bg-zinc-800 p-4 rounded",children:[e.jsx("div",{className:"bg-blue-500 text-white p-4 rounded",children:"1"}),e.jsx("div",{className:"bg-green-500 text-white p-4 rounded",children:"2"}),e.jsx("div",{className:"bg-purple-500 text-white p-4 rounded",children:"3"})]})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"flex-direction: column"}),e.jsxs("div",{className:"flex flex-col gap-2 bg-zinc-100 dark:bg-zinc-800 p-4 rounded",children:[e.jsx("div",{className:"bg-blue-500 text-white p-4 rounded text-center",children:"1"}),e.jsx("div",{className:"bg-green-500 text-white p-4 rounded text-center",children:"2"}),e.jsx("div",{className:"bg-purple-500 text-white p-4 rounded text-center",children:"3"})]})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"flex-direction: column-reverse"}),e.jsxs("div",{className:"flex flex-col-reverse gap-2 bg-zinc-100 dark:bg-zinc-800 p-4 rounded",children:[e.jsx("div",{className:"bg-blue-500 text-white p-4 rounded text-center",children:"1"}),e.jsx("div",{className:"bg-green-500 text-white p-4 rounded text-center",children:"2"}),e.jsx("div",{className:"bg-purple-500 text-white p-4 rounded text-center",children:"3"})]})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Justify Content (Main Axis)"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:["The ",e.jsx("code",{className:"bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded",children:"justify-content"})," property aligns flex items along the main axis (horizontal for row, vertical for column) and distributes extra space."]}),e.jsx(w,{title:"Justify Content Values",code:`/* Start of container (default) */
.start {
  justify-content: flex-start;
}

/* Center of container */
.center {
  justify-content: center;
}

/* End of container */
.end {
  justify-content: flex-end;
}

/* Equal space between items */
.between {
  justify-content: space-between;
}

/* Equal space around items */
.around {
  justify-content: space-around;
}

/* Equal space evenly (including edges) */
.evenly {
  justify-content: space-evenly;
}`}),e.jsx(C,{title:"Justify Content Complete Gallery",children:e.jsx("div",{className:"space-y-4",children:[{name:"flex-start (default)",value:"justify-start",desc:"Items at start"},{name:"center",value:"justify-center",desc:"Items centered"},{name:"flex-end",value:"justify-end",desc:"Items at end"},{name:"space-between",value:"justify-between",desc:"Space between items"},{name:"space-around",value:"justify-around",desc:"Space around items"},{name:"space-evenly",value:"justify-evenly",desc:"Equal space everywhere"}].map(({name:i,value:l,desc:o})=>e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-2 text-zinc-700 dark:text-zinc-300",children:i}),e.jsxs("div",{className:`flex ${l} gap-2 bg-zinc-100 dark:bg-zinc-800 p-4 rounded`,children:[e.jsx("div",{className:"bg-blue-500 text-white p-4 w-20 rounded text-center",children:"1"}),e.jsx("div",{className:"bg-green-500 text-white p-4 w-20 rounded text-center",children:"2"}),e.jsx("div",{className:"bg-purple-500 text-white p-4 w-20 rounded text-center",children:"3"})]}),e.jsx("p",{className:"text-xs text-zinc-500 dark:text-zinc-400 mt-1",children:o})]},i))})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Align Items (Cross Axis)"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:["The ",e.jsx("code",{className:"bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded",children:"align-items"})," property aligns flex items along the cross axis (perpendicular to main axis)."]}),e.jsx(w,{title:"Align Items Values",code:`/* Stretch to fill container (default) */
.stretch {
  align-items: stretch;
}

/* Align to start of cross axis */
.start {
  align-items: flex-start;
}

/* Center on cross axis */
.center {
  align-items: center;
}

/* Align to end of cross axis */
.end {
  align-items: flex-end;
}

/* Align baselines of text */
.baseline {
  align-items: baseline;
}`}),e.jsx(C,{title:"Align Items Gallery",children:e.jsx("div",{className:"space-y-4",children:[{name:"stretch (default)",value:"items-stretch"},{name:"flex-start",value:"items-start"},{name:"center",value:"items-center"},{name:"flex-end",value:"items-end"},{name:"baseline",value:"items-baseline"}].map(({name:i,value:l})=>e.jsxs("div",{children:[e.jsxs("p",{className:"text-sm font-semibold mb-2 text-zinc-700 dark:text-zinc-300",children:["align-items: ",i]}),e.jsxs("div",{className:`flex ${l} gap-2 bg-zinc-100 dark:bg-zinc-800 p-4 rounded h-32`,children:[e.jsx("div",{className:"bg-blue-500 text-white p-3 rounded",children:"Item 1"}),e.jsx("div",{className:"bg-green-500 text-white p-6 rounded",children:"Taller Item 2"}),e.jsx("div",{className:"bg-purple-500 text-white p-3 rounded",children:"Item 3"})]})]},i))})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Gap Property"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:["The ",e.jsx("code",{className:"bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded",children:"gap"})," property (formerly grid-gap) creates space between flex items without using margins."]}),e.jsx(w,{title:"Gap Examples",code:`/* Single value (row and column gap) */
.container {
  display: flex;
  gap: 20px;
}

/* Two values (row-gap column-gap) */
.container-dual {
  display: flex;
  gap: 20px 40px;
}

/* Individual properties */
.individual {
  display: flex;
  row-gap: 20px;
  column-gap: 40px;
}`}),e.jsx(C,{title:"Gap Demonstrations",children:e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Without Gap (using margins)"}),e.jsxs("div",{className:"flex bg-zinc-100 dark:bg-zinc-800 p-4 rounded",children:[e.jsx("div",{className:"bg-blue-500 text-white p-4 rounded mr-2",children:"1"}),e.jsx("div",{className:"bg-green-500 text-white p-4 rounded mr-2",children:"2"}),e.jsx("div",{className:"bg-purple-500 text-white p-4 rounded",children:"3"})]})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"With gap: 16px"}),e.jsxs("div",{className:"flex gap-4 bg-zinc-100 dark:bg-zinc-800 p-4 rounded",children:[e.jsx("div",{className:"bg-blue-500 text-white p-4 rounded",children:"1"}),e.jsx("div",{className:"bg-green-500 text-white p-4 rounded",children:"2"}),e.jsx("div",{className:"bg-purple-500 text-white p-4 rounded",children:"3"})]})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"With gap: 32px (larger)"}),e.jsxs("div",{className:"flex gap-8 bg-zinc-100 dark:bg-zinc-800 p-4 rounded",children:[e.jsx("div",{className:"bg-blue-500 text-white p-4 rounded",children:"1"}),e.jsx("div",{className:"bg-green-500 text-white p-4 rounded",children:"2"}),e.jsx("div",{className:"bg-purple-500 text-white p-4 rounded",children:"3"})]})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Flex Wrap"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:["The ",e.jsx("code",{className:"bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded",children:"flex-wrap"})," property controls whether flex items wrap onto multiple lines when they don't fit in the container."]}),e.jsx(w,{title:"Flex Wrap Options",code:`/* No wrapping (default) - items shrink to fit */
.nowrap {
  flex-wrap: nowrap;
}

/* Wrap to next line */
.wrap {
  flex-wrap: wrap;
}

/* Wrap in reverse */
.wrap-reverse {
  flex-wrap: wrap-reverse;
}`}),e.jsx(C,{title:"Flex Wrap Comparison",children:e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"flex-wrap: nowrap (default)"}),e.jsx("div",{className:"flex flex-nowrap gap-2 bg-zinc-100 dark:bg-zinc-800 p-4 rounded overflow-x-auto",children:[1,2,3,4,5,6].map(i=>e.jsx("div",{className:"bg-blue-500 text-white p-4 rounded min-w-[100px] text-center",children:i},i))}),e.jsx("p",{className:"text-xs text-zinc-500 dark:text-zinc-400 mt-1",children:"Items shrink or overflow"})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"flex-wrap: wrap"}),e.jsx("div",{className:"flex flex-wrap gap-2 bg-zinc-100 dark:bg-zinc-800 p-4 rounded",children:[1,2,3,4,5,6].map(i=>e.jsx("div",{className:"bg-green-500 text-white p-4 rounded w-[120px] text-center",children:i},i))}),e.jsx("p",{className:"text-xs text-zinc-500 dark:text-zinc-400 mt-1",children:"Items wrap to new lines"})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Flex Item Properties"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Flex items can grow, shrink, and have a base size. These properties control how items respond to available space."}),e.jsx(w,{title:"Flex Item Properties",code:`/* Flex grow - how much item grows relative to others */
.grow-2 {
  flex-grow: 2;  /* Grows twice as much as flex-grow: 1 */
}

/* Flex shrink - how much item shrinks */
.no-shrink {
  flex-shrink: 0;  /* Won't shrink below its size */
}

/* Flex basis - initial size before growing/shrinking */
.basis {
  flex-basis: 200px;  /* Start at 200px */
}

/* Flex shorthand: grow shrink basis */
.flex-1 {
  flex: 1;  /* Same as flex: 1 1 0% */
}

.flex-2 {
  flex: 2;  /* Grows twice as much */
}

.flex-none {
  flex: none;  /* Don't grow or shrink */
}

/* Common patterns */
.equal-width {
  flex: 1;  /* All items equal width */
}

.fixed-width {
  flex: 0 0 200px;  /* Fixed 200px, no grow/shrink */
}`}),e.jsx(C,{title:"Flex Item Demonstrations",children:e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"flex-grow: Items growing to fill space"}),e.jsxs("div",{className:"flex gap-2 bg-zinc-100 dark:bg-zinc-800 p-4 rounded",children:[e.jsx("div",{className:"bg-blue-500 text-white p-4 rounded",style:{flex:"1"},children:"flex: 1"}),e.jsx("div",{className:"bg-green-500 text-white p-4 rounded",style:{flex:"2"},children:"flex: 2 (grows 2x)"}),e.jsx("div",{className:"bg-purple-500 text-white p-4 rounded",style:{flex:"1"},children:"flex: 1"})]})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"flex-basis: Initial sizes"}),e.jsxs("div",{className:"flex gap-2 bg-zinc-100 dark:bg-zinc-800 p-4 rounded",children:[e.jsx("div",{className:"bg-blue-500 text-white p-4 rounded",style:{flexBasis:"100px",flexGrow:0},children:"basis: 100px"}),e.jsx("div",{className:"bg-green-500 text-white p-4 rounded",style:{flexBasis:"200px",flexGrow:0},children:"basis: 200px"}),e.jsx("div",{className:"bg-purple-500 text-white p-4 rounded",style:{flexBasis:"150px",flexGrow:0},children:"basis: 150px"})]})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Practical Flexbox Layouts"}),e.jsx(C,{title:"Real-World Flexbox Patterns",children:e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Navigation Bar"}),e.jsxs("nav",{className:"flex justify-between items-center bg-blue-600 text-white p-4 rounded-lg",children:[e.jsx("div",{className:"text-xl font-bold",children:"Logo"}),e.jsxs("div",{className:"flex gap-6",children:[e.jsx("a",{href:"#",className:"hover:underline",children:"Home"}),e.jsx("a",{href:"#",className:"hover:underline",children:"About"}),e.jsx("a",{href:"#",className:"hover:underline",children:"Contact"})]}),e.jsx("button",{className:"bg-white text-blue-600 px-4 py-2 rounded font-semibold",children:"Login"})]})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Responsive Card Grid"}),e.jsx("div",{className:"flex flex-wrap gap-4",children:[1,2,3].map(i=>e.jsxs("div",{className:"flex-1 min-w-[250px] bg-white dark:bg-zinc-800 rounded-lg p-6 shadow-md border border-zinc-200 dark:border-zinc-700",children:[e.jsxs("h3",{className:"font-semibold text-lg mb-2 dark:text-zinc-100",children:["Card ",i]}),e.jsx("p",{className:"text-zinc-600 dark:text-zinc-400",children:"Flexible card that grows and shrinks responsively."})]},i))})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Perfect Centering"}),e.jsx("div",{className:"flex justify-center items-center bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg h-48",children:e.jsxs("div",{className:"bg-white dark:bg-zinc-800 p-8 rounded-lg shadow-xl",children:[e.jsx("h3",{className:"font-bold text-xl mb-2 dark:text-zinc-100",children:"Perfectly Centered"}),e.jsx("p",{className:"text-zinc-600 dark:text-zinc-400",children:"Both horizontally and vertically"})]})})]})]})})]}),e.jsx(G,{type:"success",title:"Flexbox Best Practices",children:e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Use flexbox for one-dimensional layouts"})," - Rows or columns, not both"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Use gap instead of margins"})," - Cleaner and more consistent"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"flex: 1 for equal-width items"})," - Simplest way to distribute space"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"justify-content and align-items for alignment"})," - Powerful centering"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"flex-wrap for responsive grids"})," - Items wrap automatically"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Order property sparingly"})," - Can confuse screen readers"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Combine with min-width/max-width"})," - Prevents items from becoming too small/large"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Use Grid for two-dimensional layouts"})," - Better for complex grids"]})]})})]})}function Og(){return e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4",children:"CSS Grid"}),e.jsx("p",{className:"text-lg text-zinc-600 dark:text-zinc-400",children:"Create powerful two-dimensional layouts with CSS Grid - control both rows and columns simultaneously for complex designs."})]}),e.jsx(G,{type:"info",title:"Grid Layout Overview",children:"CSS Grid is a two-dimensional layout system that lets you create complex layouts with rows and columns. Unlike Flexbox (one-dimensional), Grid excels at creating magazine-style layouts, dashboards, image galleries, and any design requiring precise control over both dimensions."}),e.jsxs("div",{className:"bg-gradient-to-r from-violet-50 to-purple-50 dark:from-violet-950/30 dark:to-purple-950/30 border border-violet-200 dark:border-violet-800 rounded-xl p-6",children:[e.jsx("h3",{className:"text-xl font-semibold text-violet-900 dark:text-violet-300 mb-3",children:"Definition"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 leading-relaxed",children:[e.jsx("strong",{className:"text-violet-700 dark:text-violet-400",children:"CSS Grid Layout"})," is a two-dimensional layout system that divides space into rows and columns. Grid containers hold grid items, which can span multiple rows/columns and be precisely placed. The ",e.jsx("strong",{children:"fr unit"})," (fraction) distributes available space, while functions like ",e.jsx("strong",{children:"repeat()"})," and ",e.jsx("strong",{children:"minmax()"})," enable responsive grids. Grid Template Areas provide semantic layouts with named regions. Grid is the most powerful CSS layout system for complex, two-dimensional designs."]})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Grid Container Basics"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:["Create a grid container with ",e.jsx("code",{className:"bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded",children:"display: grid"}),". All direct children become grid items and can be positioned within the grid."]}),e.jsx(w,{title:"Creating a Grid Container",code:`/* Make an element a grid container */
.container {
  display: grid;        /* Block-level grid */
}

.inline-grid {
  display: inline-grid; /* Inline-level grid */
}

/* Basic grid setup */
.grid {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;  /* 3 equal columns */
  grid-template-rows: 100px 200px;     /* 2 rows with fixed heights */
  gap: 20px;                           /* Space between items */
}`}),e.jsx(C,{title:"Grid Container Demo",children:e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Without Grid (Normal Block Flow)"}),e.jsxs("div",{className:"bg-zinc-100 dark:bg-zinc-800 p-4 rounded",children:[e.jsx("div",{className:"bg-blue-500 text-white p-4 mb-2 rounded text-center",children:"Item 1"}),e.jsx("div",{className:"bg-green-500 text-white p-4 mb-2 rounded text-center",children:"Item 2"}),e.jsx("div",{className:"bg-purple-500 text-white p-4 rounded text-center",children:"Item 3"})]})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"With Grid (3 columns)"}),e.jsx("div",{className:"bg-zinc-100 dark:bg-zinc-800 p-4 rounded",children:e.jsx("div",{className:"grid grid-cols-3 gap-4",children:[1,2,3,4,5,6].map(i=>e.jsx("div",{className:"bg-blue-500 text-white p-6 rounded text-center font-semibold",children:i},i))})})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Grid Template Columns"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:["The ",e.jsx("code",{className:"bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded",children:"grid-template-columns"})," property defines the column structure of your grid. Use fixed units (px), flexible units (fr), or a mix."]}),e.jsx(w,{title:"Grid Column Patterns",code:`/* Equal columns using fr (fraction) unit */
.equal {
  grid-template-columns: 1fr 1fr 1fr;  /* 3 equal columns */
}

/* Mixed sizes */
.mixed {
  grid-template-columns: 200px 1fr 2fr;
  /* Fixed 200px, then remaining space split 1:2 */
}

/* repeat() function for patterns */
.repeat {
  grid-template-columns: repeat(4, 1fr);  /* 4 equal columns */
  grid-template-columns: repeat(3, 100px); /* 3 fixed 100px columns */
}

/* Auto-fit: Fit as many columns as possible */
.auto-fit {
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  /* Columns at least 200px, max 1fr, fills available space */
}

/* Auto-fill: Create empty columns to fill space */
.auto-fill {
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
}

/* Multiple track sizes */
.complex {
  grid-template-columns: 100px repeat(3, 1fr) 100px;
  /* Fixed edges, flexible middle */
}`}),e.jsx(C,{title:"Grid Column Demonstrations",children:e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Equal Columns (1fr 1fr 1fr)"}),e.jsx("div",{className:"grid grid-cols-3 gap-4 bg-zinc-100 dark:bg-zinc-800 p-4 rounded",children:[1,2,3].map(i=>e.jsx("div",{className:"bg-blue-500 text-white p-6 text-center rounded",children:i},i))})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Mixed Sizes (200px 1fr 2fr)"}),e.jsxs("div",{className:"grid gap-4 bg-zinc-100 dark:bg-zinc-800 p-4 rounded",style:{gridTemplateColumns:"200px 1fr 2fr"},children:[e.jsx("div",{className:"bg-green-500 text-white p-6 text-center rounded",children:"200px"}),e.jsx("div",{className:"bg-purple-500 text-white p-6 text-center rounded",children:"1fr"}),e.jsx("div",{className:"bg-orange-500 text-white p-6 text-center rounded",children:"2fr"})]})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Repeat Function (repeat(4, 1fr))"}),e.jsx("div",{className:"grid grid-cols-4 gap-4 bg-zinc-100 dark:bg-zinc-800 p-4 rounded",children:[1,2,3,4].map(i=>e.jsx("div",{className:"bg-pink-500 text-white p-6 text-center rounded",children:i},i))})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Auto-fit (repeat(auto-fit, minmax(150px, 1fr)))"}),e.jsx("div",{className:"grid gap-4 bg-zinc-100 dark:bg-zinc-800 p-4 rounded",style:{gridTemplateColumns:"repeat(auto-fit, minmax(150px, 1fr))"},children:[1,2,3,4,5].map(i=>e.jsx("div",{className:"bg-cyan-500 text-white p-6 text-center rounded",children:i},i))}),e.jsx("p",{className:"text-xs text-zinc-500 dark:text-zinc-400 mt-2",children:"Resize window to see responsive behavior"})]})]})}),e.jsxs(G,{type:"tip",title:"Fr Unit vs Percentages",children:["The ",e.jsx("strong",{children:"fr unit"})," (fraction) is better than percentages for grid layouts:",e.jsxs("ul",{className:"mt-2 space-y-1",children:[e.jsxs("li",{children:["• fr distributes ",e.jsx("strong",{children:"available space"})," after fixed sizes"]}),e.jsxs("li",{children:["• Percentages are based on ",e.jsx("strong",{children:"total container size"})]}),e.jsx("li",{children:"• fr works with gap, percentages don't account for gaps"}),e.jsx("li",{children:"• Use fr for flexible columns, px/rem for fixed sidebars"})]})]})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Grid Gap"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:["The ",e.jsx("code",{className:"bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded",children:"gap"})," property creates gutters between grid items without using margins."]}),e.jsx(w,{title:"Grid Gap Syntax",code:`/* Single value (rows and columns) */
.grid {
  gap: 20px;
}

/* Two values (row-gap column-gap) */
.grid {
  gap: 20px 40px;  /* 20px row, 40px column */
}

/* Individual properties */
.grid {
  row-gap: 20px;
  column-gap: 40px;
}

/* Formerly grid-gap (still works) */
.legacy {
  grid-gap: 20px;
}`}),e.jsx(C,{title:"Gap Demonstrations",children:e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"gap: 8px"}),e.jsx("div",{className:"grid grid-cols-4 gap-2 bg-zinc-100 dark:bg-zinc-800 p-4 rounded",children:[1,2,3,4,5,6,7,8].map(i=>e.jsx("div",{className:"bg-blue-500 text-white p-4 text-center rounded",children:i},i))})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"gap: 24px"}),e.jsx("div",{className:"grid grid-cols-4 gap-6 bg-zinc-100 dark:bg-zinc-800 p-4 rounded",children:[1,2,3,4,5,6,7,8].map(i=>e.jsx("div",{className:"bg-green-500 text-white p-4 text-center rounded",children:i},i))})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"gap: 16px 32px (row column)"}),e.jsx("div",{className:"grid grid-cols-4 bg-zinc-100 dark:bg-zinc-800 p-4 rounded",style:{gap:"16px 32px"},children:[1,2,3,4,5,6,7,8].map(i=>e.jsx("div",{className:"bg-purple-500 text-white p-4 text-center rounded",children:i},i))})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Grid Item Placement"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:["Control where grid items are placed using ",e.jsx("code",{className:"bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded",children:"grid-column"})," and",e.jsx("code",{className:"bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded ml-1",children:"grid-row"})," properties."]}),e.jsx(w,{title:"Grid Item Positioning",code:`/* Span multiple columns */
.wide {
  grid-column: 1 / 3;  /* Start at line 1, end at line 3 (spans 2 columns) */
  grid-column: 1 / span 2;  /* Start at 1, span 2 columns */
}

/* Span multiple rows */
.tall {
  grid-row: 1 / 3;     /* Span 2 rows */
  grid-row: 1 / span 3;  /* Span 3 rows */
}

/* Shorthand spanning */
.large {
  grid-column: span 2;  /* Span 2 columns from current position */
  grid-row: span 2;     /* Span 2 rows */
}

/* Specific placement */
.positioned {
  grid-column: 2 / 4;  /* Columns 2-3 */
  grid-row: 1 / 2;     /* First row */
}

/* Full-width */
.full {
  grid-column: 1 / -1;  /* First to last column */
}`}),e.jsx(C,{title:"Grid Item Spanning",children:e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Column Spanning"}),e.jsxs("div",{className:"grid grid-cols-4 gap-4 bg-zinc-100 dark:bg-zinc-800 p-4 rounded",children:[e.jsx("div",{className:"bg-blue-500 text-white p-6 text-center rounded col-span-2",children:"Spans 2 columns"}),e.jsx("div",{className:"bg-green-500 text-white p-6 text-center rounded",children:"1"}),e.jsx("div",{className:"bg-purple-500 text-white p-6 text-center rounded",children:"2"}),e.jsx("div",{className:"bg-orange-500 text-white p-6 text-center rounded",children:"3"}),e.jsx("div",{className:"bg-pink-500 text-white p-6 text-center rounded col-span-3",children:"Spans 3 columns"})]})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Row & Column Spanning"}),e.jsxs("div",{className:"grid grid-cols-3 grid-rows-3 gap-4 bg-zinc-100 dark:bg-zinc-800 p-4 rounded h-80",children:[e.jsx("div",{className:"bg-blue-500 text-white p-6 flex items-center justify-center rounded row-span-2 col-span-2",children:e.jsxs("div",{className:"text-center",children:[e.jsx("div",{className:"font-bold",children:"Large Item"}),e.jsx("div",{className:"text-sm",children:"2×2"})]})}),e.jsx("div",{className:"bg-green-500 text-white p-6 text-center rounded",children:"1"}),e.jsx("div",{className:"bg-purple-500 text-white p-6 text-center rounded",children:"2"}),e.jsx("div",{className:"bg-orange-500 text-white p-6 text-center rounded col-span-2",children:"Span 2"}),e.jsx("div",{className:"bg-pink-500 text-white p-6 text-center rounded",children:"3"})]})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Grid Template Areas"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Create semantic, visual grid layouts using named areas. This makes complex layouts easy to understand and modify."}),e.jsx(w,{title:"Grid Template Areas Syntax",code:`/* Define named areas */
.container {
  display: grid;
  grid-template-areas:
    "header header header"
    "sidebar content content"
    "sidebar content content"
    "footer footer footer";
  grid-template-columns: 200px 1fr 1fr;
  grid-template-rows: auto 1fr 1fr auto;
  gap: 20px;
}

/* Assign items to areas */
.header  { grid-area: header; }
.sidebar { grid-area: sidebar; }
.content { grid-area: content; }
.footer  { grid-area: footer; }

/* Use dots for empty cells */
.layout {
  grid-template-areas:
    "logo nav nav"
    "sidebar main ."
    "footer footer footer";
}

/* Responsive areas */
@media (max-width: 768px) {
  .container {
    grid-template-areas:
      "header"
      "content"
      "sidebar"
      "footer";
    grid-template-columns: 1fr;
  }
}`}),e.jsx(C,{title:"Grid Areas Layout",children:e.jsxs("div",{className:"grid gap-4",style:{gridTemplateAreas:`
                   "header header header"
                   "sidebar main main"
                   "sidebar main main"
                   "footer footer footer"
                 `,gridTemplateColumns:"200px 1fr 1fr",minHeight:"400px"},children:[e.jsx("div",{className:"bg-blue-500 text-white p-6 flex items-center justify-center rounded font-semibold",style:{gridArea:"header"},children:"Header"}),e.jsx("div",{className:"bg-green-500 text-white p-6 flex items-center justify-center rounded font-semibold",style:{gridArea:"sidebar"},children:"Sidebar"}),e.jsx("div",{className:"bg-purple-500 text-white p-6 flex items-center justify-center rounded font-semibold",style:{gridArea:"main"},children:"Main Content"}),e.jsx("div",{className:"bg-orange-500 text-white p-6 flex items-center justify-center rounded font-semibold",style:{gridArea:"footer"},children:"Footer"})]})}),e.jsx(G,{type:"tip",title:"Grid Areas Benefits",children:e.jsxs("ul",{className:"space-y-1",children:[e.jsxs("li",{children:["• ",e.jsx("strong",{children:"Visual representation"})," - Layout is clear in the code"]}),e.jsxs("li",{children:["• ",e.jsx("strong",{children:"Semantic names"}),' - "header" is clearer than "grid-column: 1 / 4"']}),e.jsxs("li",{children:["• ",e.jsx("strong",{children:"Easy reorganization"})," - Change layout by updating template string"]}),e.jsxs("li",{children:["• ",e.jsx("strong",{children:"Responsive"})," - Redefine areas in media queries"]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Grid Alignment"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Grid provides powerful alignment properties for both the grid container and individual items."}),e.jsx(w,{title:"Grid Alignment Properties",code:`/* Align all items within their grid cells */
.container {
  justify-items: center;  /* Horizontal: start | center | end | stretch */
  align-items: center;    /* Vertical: start | center | end | stretch */
}

/* Align the grid within the container */
.container {
  justify-content: center;  /* Horizontal grid alignment */
  align-content: center;    /* Vertical grid alignment */
}

/* Align individual item */
.item {
  justify-self: center;  /* Override justify-items for this item */
  align-self: center;    /* Override align-items for this item */
}

/* Center everything */
.centered {
  place-items: center;    /* Shorthand for justify-items + align-items */
  place-content: center;  /* Shorthand for justify-content + align-content */
}`}),e.jsx(C,{title:"Grid Alignment Examples",children:e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"justify-items: center, align-items: center"}),e.jsxs("div",{className:"grid grid-cols-3 gap-4 bg-zinc-100 dark:bg-zinc-800 p-4 rounded h-48",style:{justifyItems:"center",alignItems:"center"},children:[e.jsx("div",{className:"bg-blue-500 text-white p-4 rounded",children:"1"}),e.jsx("div",{className:"bg-green-500 text-white p-4 rounded",children:"2"}),e.jsx("div",{className:"bg-purple-500 text-white p-4 rounded",children:"3"})]})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"justify-items: stretch (default)"}),e.jsxs("div",{className:"grid grid-cols-3 gap-4 bg-zinc-100 dark:bg-zinc-800 p-4 rounded",style:{justifyItems:"stretch"},children:[e.jsx("div",{className:"bg-blue-500 text-white p-4 rounded text-center",children:"Stretched"}),e.jsx("div",{className:"bg-green-500 text-white p-4 rounded text-center",children:"Stretched"}),e.jsx("div",{className:"bg-purple-500 text-white p-4 rounded text-center",children:"Stretched"})]})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Practical Grid Layouts"}),e.jsx(C,{title:"Real-World Grid Patterns",children:e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Responsive Image Gallery"}),e.jsx("div",{className:"grid gap-4",style:{gridTemplateColumns:"repeat(auto-fit, minmax(200px, 1fr))"},children:[1,2,3,4,5,6].map(i=>e.jsx("div",{className:"bg-gradient-to-br from-blue-400 to-purple-500 aspect-square rounded-lg flex items-center justify-center text-white text-2xl font-bold",children:i},i))})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Dashboard Layout"}),e.jsx("div",{className:"grid gap-4",style:{gridTemplateColumns:"repeat(auto-fit, minmax(250px, 1fr))"},children:["Users","Revenue","Orders","Traffic"].map(i=>e.jsxs("div",{className:"bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg p-6 shadow-md",children:[e.jsx("h3",{className:"font-semibold text-lg mb-2 dark:text-zinc-100",children:i}),e.jsx("p",{className:"text-3xl font-bold text-blue-600 dark:text-blue-400",children:"1,234"}),e.jsx("p",{className:"text-sm text-green-600 dark:text-green-400 mt-2",children:"↑ 12% increase"})]},i))})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Magazine Layout"}),e.jsxs("div",{className:"grid grid-cols-4 grid-rows-4 gap-4 h-96",children:[e.jsx("div",{className:"col-span-2 row-span-2 bg-gradient-to-br from-pink-500 to-orange-500 rounded-lg p-6 flex items-center justify-center text-white text-xl font-bold",children:"Featured Article"}),e.jsx("div",{className:"col-span-2 bg-blue-500 rounded-lg p-4 flex items-center justify-center text-white font-semibold",children:"Article 1"}),e.jsx("div",{className:"col-span-2 bg-green-500 rounded-lg p-4 flex items-center justify-center text-white font-semibold",children:"Article 2"}),e.jsx("div",{className:"bg-purple-500 rounded-lg p-4 flex items-center justify-center text-white font-semibold",children:"3"}),e.jsx("div",{className:"bg-cyan-500 rounded-lg p-4 flex items-center justify-center text-white font-semibold",children:"4"}),e.jsx("div",{className:"col-span-2 row-span-2 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-lg p-6 flex items-center justify-center text-white text-lg font-bold",children:"Secondary Feature"})]})]})]})})]}),e.jsx(G,{type:"success",title:"Grid Best Practices",children:e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Use Grid for two-dimensional layouts"})," - When you need rows AND columns"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Use fr units for flexible columns"})," - Better than percentages with gap"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"auto-fit and minmax() for responsive grids"})," - No media queries needed"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Grid Template Areas for complex layouts"})," - More readable and maintainable"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Combine Grid and Flexbox"})," - Grid for page layout, Flexbox for components"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Use gap instead of margins"})," - Cleaner spacing between items"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Consider browser support"})," - Grid works in all modern browsers (IE11 needs prefixes)"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Implicit grid for unknown item counts"})," - Let grid create rows automatically"]})]})})]})}function _g(){return e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4",children:"CSS Responsive Design"}),e.jsx("p",{className:"text-lg text-zinc-600 dark:text-zinc-400",children:"Create websites that adapt seamlessly to different screen sizes, devices, and orientations using media queries and responsive techniques."})]}),e.jsx(G,{type:"info",title:"Responsive Design Overview",children:"Responsive web design ensures websites work on all devices - from phones to desktops. Using media queries, flexible grids, and fluid images, layouts adapt to viewport size. Mobile-first approach starts with mobile styles and progressively enhances for larger screens. Essential for modern web development."}),e.jsxs("div",{className:"bg-gradient-to-r from-violet-50 to-purple-50 dark:from-violet-950/30 dark:to-purple-950/30 border border-violet-200 dark:border-violet-800 rounded-xl p-6",children:[e.jsx("h3",{className:"text-xl font-semibold text-violet-900 dark:text-violet-300 mb-3",children:"Definition"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 leading-relaxed",children:[e.jsx("strong",{className:"text-violet-700 dark:text-violet-400",children:"Responsive Web Design (RWD)"})," uses CSS ",e.jsx("strong",{children:"media queries"})," to apply different styles based on device characteristics like screen width, height, orientation, and resolution. The ",e.jsx("strong",{children:"mobile-first"})," approach writes base styles for mobile, then uses ",e.jsx("code",{children:"min-width"})," media queries to enhance for larger screens. Common breakpoints: mobile (0-640px), tablet (641-1024px), desktop (1025+px). Key techniques include flexible grids (%, Flexbox, Grid), fluid images (",e.jsx("code",{children:"max-width: 100%"}),"), and viewport meta tag."]})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Media Queries"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Media queries apply CSS rules conditionally based on device characteristics. Most commonly used for responsive breakpoints."}),e.jsx(w,{title:"Media Query Syntax",code:`/* Basic syntax */
@media media-type and (condition) {
  /* CSS rules */
}

/* Width-based (most common) */
@media (min-width: 768px) {
  /* Styles for screens 768px and wider */
  .container {
    max-width: 1200px;
  }
}

@media (max-width: 767px) {
  /* Styles for screens 767px and narrower */
  .container {
    padding: 16px;
  }
}

/* Multiple conditions */
@media (min-width: 768px) and (max-width: 1023px) {
  /* Styles for tablets only (768-1023px) */
  .sidebar {
    width: 25%;
  }
}

/* Media types */
@media screen {
  /* For screens (default) */
}

@media print {
  /* For printing */
  body {
    font-size: 12pt;
    color: black;
  }
}

/* Orientation */
@media (orientation: portrait) {
  /* Vertical orientation */
}

@media (orientation: landscape) {
  /* Horizontal orientation */
}

/* Resolution (retina displays) */
@media (min-resolution: 2dppx) {
  /* High-DPI screens */
  .logo {
    background-image: url('logo@2x.png');
  }
}

/* Logical operators */
@media (min-width: 768px) and (max-width: 1024px) {
  /* AND - both must be true */
}

@media (min-width: 768px), (orientation: landscape) {
  /* OR - either can be true */
}

@media not print {
  /* NOT - exclude print */
}`}),e.jsx(C,{title:"Media Query in Action",children:e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"bg-gradient-to-r from-blue-500 to-purple-500 text-white p-6 rounded-lg text-center font-bold",children:[e.jsx("p",{className:"block sm:hidden",children:"📱 Mobile (0-640px)"}),e.jsx("p",{className:"hidden sm:block md:hidden",children:"📱 Small Tablet (641-768px)"}),e.jsx("p",{className:"hidden md:block lg:hidden",children:"💻 Tablet (769-1024px)"}),e.jsx("p",{className:"hidden lg:block xl:hidden",children:"🖥️ Desktop (1025-1280px)"}),e.jsx("p",{className:"hidden xl:block",children:"🖥️ Large Desktop (1281px+)"})]}),e.jsx("p",{className:"text-sm text-zinc-600 dark:text-zinc-400 text-center",children:"Resize your browser window to see the breakpoint change!"})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Common Breakpoints"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Standard breakpoints based on typical device sizes. Choose breakpoints based on your content, not specific devices."}),e.jsx(w,{title:"Standard Breakpoint System",code:`/* Mobile-first breakpoints (recommended) */

/* Extra small devices (phones, less than 640px) */
/* Base styles - no media query needed */
.container {
  padding: 16px;
  width: 100%;
}

/* Small devices (large phones, 640px and up) */
@media (min-width: 640px) {
  .container {
    max-width: 640px;
  }
}

/* Medium devices (tablets, 768px and up) */
@media (min-width: 768px) {
  .container {
    max-width: 768px;
  }
}

/* Large devices (desktops, 1024px and up) */
@media (min-width: 1024px) {
  .container {
    max-width: 1024px;
  }
}

/* Extra large devices (large desktops, 1280px and up) */
@media (min-width: 1280px) {
  .container {
    max-width: 1280px;
  }
}

/* 2xl devices (1536px and up) */
@media (min-width: 1536px) {
  .container {
    max-width: 1536px;
  }
}

/* Tailwind CSS breakpoints (for reference) */
/* sm: 640px, md: 768px, lg: 1024px, xl: 1280px, 2xl: 1536px */`}),e.jsx(C,{title:"Breakpoint Reference",children:e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-4",children:[e.jsx(Jx,{className:"w-8 h-8 text-blue-600 dark:text-blue-400 mb-3"}),e.jsx("h4",{className:"font-semibold text-blue-900 dark:text-blue-300 mb-2",children:"Mobile"}),e.jsx("p",{className:"text-sm text-zinc-600 dark:text-zinc-400",children:"0 - 640px"}),e.jsx("p",{className:"text-xs text-zinc-500 dark:text-zinc-500 mt-1",children:"Phones"})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-lg p-4",children:[e.jsx(Jx,{className:"w-8 h-8 text-green-600 dark:text-green-400 mb-3 rotate-90"}),e.jsx("h4",{className:"font-semibold text-green-900 dark:text-green-300 mb-2",children:"Small"}),e.jsx("p",{className:"text-sm text-zinc-600 dark:text-zinc-400",children:"640px+"}),e.jsx("p",{className:"text-xs text-zinc-500 dark:text-zinc-500 mt-1",children:"Large Phones"})]}),e.jsxs("div",{className:"bg-purple-50 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-800 rounded-lg p-4",children:[e.jsx(rg,{className:"w-8 h-8 text-purple-600 dark:text-purple-400 mb-3"}),e.jsx("h4",{className:"font-semibold text-purple-900 dark:text-purple-300 mb-2",children:"Medium"}),e.jsx("p",{className:"text-sm text-zinc-600 dark:text-zinc-400",children:"768px+"}),e.jsx("p",{className:"text-xs text-zinc-500 dark:text-zinc-500 mt-1",children:"Tablets"})]}),e.jsxs("div",{className:"bg-orange-50 dark:bg-orange-950/30 border border-orange-200 dark:border-orange-800 rounded-lg p-4",children:[e.jsx(Df,{className:"w-8 h-8 text-orange-600 dark:text-orange-400 mb-3"}),e.jsx("h4",{className:"font-semibold text-orange-900 dark:text-orange-300 mb-2",children:"Large"}),e.jsx("p",{className:"text-sm text-zinc-600 dark:text-zinc-400",children:"1024px+"}),e.jsx("p",{className:"text-xs text-zinc-500 dark:text-zinc-500 mt-1",children:"Desktops"})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Mobile-First vs Desktop-First"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Two approaches to responsive design. Mobile-first is recommended for modern development."}),e.jsx(w,{title:"Mobile-First vs Desktop-First",code:`/* ✅ MOBILE-FIRST (Recommended) */
/* Start with mobile styles, enhance for larger screens */

.card {
  /* Mobile styles (base) */
  width: 100%;
  padding: 16px;
  font-size: 14px;
}

@media (min-width: 768px) {
  /* Tablet and up */
  .card {
    width: 50%;
    padding: 24px;
    font-size: 16px;
  }
}

@media (min-width: 1024px) {
  /* Desktop and up */
  .card {
    width: 33.333%;
    padding: 32px;
    font-size: 18px;
  }
}

/* ❌ DESKTOP-FIRST (Legacy approach) */
/* Start with desktop, override for smaller screens */

.card {
  /* Desktop styles (base) */
  width: 33.333%;
  padding: 32px;
  font-size: 18px;
}

@media (max-width: 1023px) {
  /* Tablet and down */
  .card {
    width: 50%;
    padding: 24px;
    font-size: 16px;
  }
}

@media (max-width: 767px) {
  /* Mobile and down */
  .card {
    width: 100%;
    padding: 16px;
    font-size: 14px;
  }
}

/* Why Mobile-First? */
/* 1. Progressive enhancement (better for performance) */
/* 2. Mobile usage is dominant */
/* 3. Easier to add features than remove them */
/* 4. Better for accessibility */`}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-lg p-6",children:[e.jsx("h4",{className:"font-semibold text-green-900 dark:text-green-300 mb-3",children:"✅ Mobile-First Benefits"}),e.jsxs("ul",{className:"space-y-2 text-sm text-zinc-700 dark:text-zinc-300",children:[e.jsx("li",{children:"• Progressive enhancement"}),e.jsx("li",{children:"• Better performance on mobile"}),e.jsx("li",{children:"• Simpler CSS (adding vs removing)"}),e.jsx("li",{children:"• Matches user behavior (mobile-first usage)"}),e.jsx("li",{children:"• Forces content prioritization"})]})]}),e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-6",children:[e.jsx("h4",{className:"font-semibold text-blue-900 dark:text-blue-300 mb-3",children:"📱 Mobile-First Mindset"}),e.jsxs("ul",{className:"space-y-2 text-sm text-zinc-700 dark:text-zinc-300",children:[e.jsx("li",{children:"• Design for smallest screen first"}),e.jsx("li",{children:"• Focus on core content/features"}),e.jsxs("li",{children:["• Use ",e.jsx("code",{className:"bg-blue-100 dark:bg-blue-900 px-2 py-1 rounded",children:"min-width"})," queries"]}),e.jsx("li",{children:"• Enhance progressively"}),e.jsx("li",{children:"• Test on real devices"})]})]})]})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Responsive Grid Layouts"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Create flexible grid layouts that adapt to different screen sizes."}),e.jsx(w,{title:"Responsive Grid Pattern",code:`/* CSS Grid responsive layout */
.grid-container {
  display: grid;
  gap: 20px;
  
  /* Mobile: 1 column */
  grid-template-columns: 1fr;
}

@media (min-width: 640px) {
  .grid-container {
    /* Tablet: 2 columns */
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .grid-container {
    /* Desktop: 3 columns */
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (min-width: 1280px) {
  .grid-container {
    /* Large desktop: 4 columns */
    grid-template-columns: repeat(4, 1fr);
  }
}

/* Auto-responsive grid (no media queries!) */
.auto-grid {
  display: grid;
  gap: 20px;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  /* Automatically adjusts columns based on available space */
}

/* Flexbox responsive layout */
.flex-container {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
}

.flex-item {
  /* Mobile: full width */
  flex: 1 1 100%;
}

@media (min-width: 768px) {
  .flex-item {
    /* Tablet: 50% */
    flex: 1 1 calc(50% - 20px);
  }
}

@media (min-width: 1024px) {
  .flex-item {
    /* Desktop: 33.33% */
    flex: 1 1 calc(33.333% - 20px);
  }
}`}),e.jsxs(C,{title:"Responsive Grid Demo",children:[e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4",children:[1,2,3,4,5,6,7,8].map(i=>e.jsxs("div",{className:"bg-gradient-to-br from-blue-500 to-purple-500 text-white p-6 rounded-lg text-center font-bold",children:["Item ",i]},i))}),e.jsx("p",{className:"text-sm text-zinc-600 dark:text-zinc-400 mt-4 text-center",children:"Resize window: 1 column (mobile) → 2 columns (tablet) → 3 columns (desktop) → 4 columns (large)"})]})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Responsive Typography"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Scale font sizes appropriately for different screen sizes using responsive units or media queries."}),e.jsx(w,{title:"Responsive Font Sizing",code:`/* Method 1: Media queries */
h1 {
  font-size: 28px; /* Mobile */
}

@media (min-width: 768px) {
  h1 {
    font-size: 36px; /* Tablet */
  }
}

@media (min-width: 1024px) {
  h1 {
    font-size: 48px; /* Desktop */
  }
}

/* Method 2: clamp() for fluid typography */
h1 {
  font-size: clamp(28px, 5vw, 48px);
  /* Min: 28px, Preferred: 5% of viewport, Max: 48px */
}

/* Method 3: Responsive base font size */
html {
  font-size: 14px; /* Mobile */
}

@media (min-width: 768px) {
  html {
    font-size: 16px; /* Tablet & Desktop */
  }
}

/* Then use rem units */
h1 { font-size: 2rem; }    /* 28px mobile, 32px desktop */
p { font-size: 1rem; }      /* 14px mobile, 16px desktop */

/* Method 4: Viewport units */
h1 {
  font-size: calc(24px + 1.5vw);
  /* Scales with viewport width */
}

/* Responsive line-height */
body {
  line-height: 1.4; /* Mobile (tighter) */
}

@media (min-width: 768px) {
  body {
    line-height: 1.6; /* Desktop (more spacious) */
  }
}`}),e.jsx(C,{title:"Responsive Typography Example",children:e.jsxs("div",{className:"bg-zinc-100 dark:bg-zinc-800 p-6 rounded-lg space-y-4",children:[e.jsx("h1",{className:"text-2xl md:text-4xl lg:text-5xl font-bold dark:text-zinc-100",children:"Responsive Heading"}),e.jsx("p",{className:"text-sm md:text-base lg:text-lg text-zinc-700 dark:text-zinc-300",children:"This paragraph text scales from 14px on mobile to 16px on tablet to 18px on desktop. Resize your browser to see the text size change smoothly across breakpoints."})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Responsive Images"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Make images scale properly and serve appropriate sizes for different devices."}),e.jsx(w,{title:"Responsive Image Techniques",code:`/* Basic responsive image */
img {
  max-width: 100%;
  height: auto;
  /* Scales down but never larger than original */
}

/* Responsive background images */
.hero {
  background-image: url('hero-mobile.jpg');
  background-size: cover;
  background-position: center;
}

@media (min-width: 768px) {
  .hero {
    background-image: url('hero-tablet.jpg');
  }
}

@media (min-width: 1024px) {
  .hero {
    background-image: url('hero-desktop.jpg');
  }
}

/* HTML picture element (best practice) */
<picture>
  <source media="(min-width: 1024px)" srcset="image-large.jpg">
  <source media="(min-width: 768px)" srcset="image-medium.jpg">
  <img src="image-small.jpg" alt="Description">
</picture>

/* Responsive aspect ratios */
.image-container {
  position: relative;
  width: 100%;
  padding-bottom: 56.25%; /* 16:9 aspect ratio */
}

.image-container img {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Modern aspect-ratio property */
.image-wrapper {
  aspect-ratio: 16 / 9;
  width: 100%;
}

.image-wrapper img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}`}),e.jsx(C,{title:"Responsive Image Example",children:e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Fluid Image (max-width: 100%)"}),e.jsx("div",{className:"bg-gradient-to-br from-pink-400 to-purple-500 rounded-lg",style:{aspectRatio:"16/9"},children:e.jsx("div",{className:"w-full h-full flex items-center justify-center text-white font-bold",children:"Responsive Image"})})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Fixed Aspect Ratio (16:9)"}),e.jsx("div",{className:"bg-gradient-to-br from-blue-400 to-cyan-500 rounded-lg",style:{aspectRatio:"16/9"},children:e.jsx("div",{className:"w-full h-full flex items-center justify-center text-white font-bold",children:"16:9 Aspect"})})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Responsive Navigation Patterns"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Navigation menus should adapt from mobile hamburger menus to desktop horizontal layouts."}),e.jsx(w,{title:"Responsive Navigation",code:`/* Mobile: Hamburger menu (hidden by default) */
.nav-menu {
  display: none;
  position: fixed;
  top: 60px;
  left: 0;
  right: 0;
  background: white;
  flex-direction: column;
  padding: 20px;
}

.nav-menu.active {
  display: flex;
}

.hamburger {
  display: block;
  cursor: pointer;
}

/* Desktop: Horizontal menu */
@media (min-width: 768px) {
  .nav-menu {
    display: flex;
    position: static;
    flex-direction: row;
    gap: 24px;
  }
  
  .hamburger {
    display: none;
  }
}

/* Alternative: Always visible, changes layout */
nav ul {
  display: flex;
  flex-direction: column; /* Mobile: vertical */
  gap: 12px;
}

@media (min-width: 768px) {
  nav ul {
    flex-direction: row; /* Desktop: horizontal */
    gap: 24px;
  }
}`}),e.jsxs(C,{title:"Responsive Navigation Demo",children:[e.jsx("nav",{className:"bg-blue-600 text-white p-4 rounded-lg",children:e.jsxs("div",{className:"flex justify-between items-center",children:[e.jsx("div",{className:"font-bold text-lg",children:"Logo"}),e.jsxs("ul",{className:"hidden md:flex gap-6",children:[e.jsx("li",{children:e.jsx("a",{href:"#",className:"hover:text-blue-200 transition-colors",children:"Home"})}),e.jsx("li",{children:e.jsx("a",{href:"#",className:"hover:text-blue-200 transition-colors",children:"About"})}),e.jsx("li",{children:e.jsx("a",{href:"#",className:"hover:text-blue-200 transition-colors",children:"Services"})}),e.jsx("li",{children:e.jsx("a",{href:"#",className:"hover:text-blue-200 transition-colors",children:"Contact"})})]}),e.jsx("div",{className:"md:hidden",children:e.jsx(Menu,{className:"w-6 h-6"})})]})}),e.jsx("p",{className:"text-sm text-zinc-600 dark:text-zinc-400 mt-3",children:"On mobile: Hamburger menu. On desktop: Horizontal navigation."})]})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Viewport Meta Tag"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Essential HTML tag for responsive design - tells mobile browsers how to handle viewport."}),e.jsx(w,{title:"Viewport Meta Tag (Required!)",code:`<!-- REQUIRED for responsive design -->
<meta name="viewport" content="width=device-width, initial-scale=1.0">

/* What it does: */
/* width=device-width - Match screen width */
/* initial-scale=1.0 - No initial zoom */

<!-- Additional options -->
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0, user-scalable=yes">

/* maximum-scale - Allow zoom up to 5x */
/* user-scalable=yes - Allow pinch zoom (accessibility!) */

<!-- ❌ Don't disable zoom (bad for accessibility) -->
<meta name="viewport" content="width=device-width, initial-scale=1.0, user-scalable=no">

/* Without viewport tag: */
/* - Mobile browsers assume desktop width (980px) */
/* - Page appears zoomed out */
/* - User must pinch to zoom */

/* With viewport tag: */
/* - Mobile uses device width */
/* - Content is readable by default */
/* - Responsive design works properly */`}),e.jsxs(G,{type:"warning",title:"Viewport Tag is Required",children:["Always include ",e.jsx("code",{className:"bg-orange-100 dark:bg-orange-900 px-2 py-1 rounded text-xs",children:'<meta name="viewport">'})," in your HTML ",e.jsx("code",{className:"bg-orange-100 dark:bg-orange-900 px-2 py-1 rounded text-xs",children:"<head>"})," for responsive design to work on mobile devices. Without it, mobile browsers assume desktop width and your responsive styles won't activate."]})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Container Queries (Modern)"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"New CSS feature that allows components to respond to their container size, not viewport size."}),e.jsx(w,{title:"Container Queries",code:`/* Define container */
.card-container {
  container-type: inline-size;
  container-name: card;
}

/* Query the container (not viewport!) */
@container card (min-width: 400px) {
  .card {
    display: grid;
    grid-template-columns: 1fr 2fr;
  }
}

@container card (min-width: 600px) {
  .card {
    grid-template-columns: 1fr 1fr;
  }
}

/* Benefits over media queries: */
/* - Component responds to its own size */
/* - Same component works in sidebar or main area */
/* - True component-based responsive design */
/* - Better for design systems */

/* Example: Card in narrow sidebar */
.sidebar .card {
  /* Card responds to sidebar width, not viewport */
}

/* Browser support: Modern browsers (2023+) */`}),e.jsxs("div",{className:"bg-purple-50 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-800 rounded-lg p-6",children:[e.jsx("h4",{className:"font-semibold text-purple-900 dark:text-purple-300 mb-3",children:"🆕 Container Queries"}),e.jsx("p",{className:"text-sm text-zinc-700 dark:text-zinc-300 mb-3",children:"Container queries are a new CSS feature (2023) that allows elements to respond to their container's size instead of the viewport. This enables true component-based responsive design."}),e.jsx("p",{className:"text-xs text-purple-700 dark:text-purple-400",children:"✓ Supported in Chrome 105+, Safari 16+, Firefox 110+"})]})]}),e.jsx(G,{type:"success",title:"Responsive Design Best Practices",children:e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Use mobile-first approach"})," - Start with mobile, enhance for desktop"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Include viewport meta tag"})," - Required for responsive design on mobile"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Use relative units"})," - %, rem, em instead of fixed px"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Test on real devices"})," - Simulators don't show everything"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Make images responsive"})," - max-width: 100%, height: auto"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Use flexbox and grid"})," - Better than floats for responsive layouts"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Choose breakpoints by content"})," - Not specific device sizes"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Consider touch targets"})," - Minimum 44×44px for mobile buttons"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Optimize performance"})," - Load appropriate image sizes"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Allow user zoom"})," - Don't disable with user-scalable=no"]})]})})]})}function Ug(){return e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4",children:"CSS Transforms"}),e.jsx("p",{className:"text-lg text-zinc-600 dark:text-zinc-400",children:"Transform elements in 2D and 3D space using translate, rotate, scale, and skew for dynamic visual effects."})]}),e.jsx(G,{type:"info",title:"Transforms Overview",children:"CSS transforms let you move, rotate, scale, and skew elements without affecting document flow. Transforms are GPU-accelerated, making them perfect for animations. They don't trigger layout recalculation, resulting in smooth, performant effects."}),e.jsxs("div",{className:"bg-gradient-to-r from-lime-50 to-green-50 dark:from-lime-950/30 dark:to-green-950/30 border border-lime-200 dark:border-lime-800 rounded-xl p-6",children:[e.jsx("h3",{className:"text-xl font-semibold text-lime-900 dark:text-lime-300 mb-3",children:"Definition"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 leading-relaxed",children:[e.jsx("strong",{className:"text-lime-700 dark:text-lime-400",children:"CSS Transforms"})," modify the coordinate space of elements using transformation functions. The four main 2D transforms are: ",e.jsx("strong",{children:"translate"})," (move), ",e.jsx("strong",{children:"rotate"})," (turn), ",e.jsx("strong",{children:"scale"})," (resize), and ",e.jsx("strong",{children:"skew"})," (slant). Transforms can be combined, applied in 3D, and controlled with transform-origin. Unlike changing position or dimensions, transforms don't affect document layout, making them ideal for animations and interactions."]})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Translate (Move)"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Translate moves an element from its current position. The element's original space in the layout remains reserved."}),e.jsx(w,{title:"Translate Functions",code:`/* Move in X and Y directions */
.translate-2d {
  transform: translate(50px, 100px);  /* X, Y */
}

/* Move horizontally only */
.translate-x {
  transform: translateX(50px);  /* Move 50px right */
  transform: translateX(-30px); /* Move 30px left */
}

/* Move vertically only */
.translate-y {
  transform: translateY(100px);  /* Move 100px down */
  transform: translateY(-50px);  /* Move 50px up */
}

/* 3D translate */
.translate-3d {
  transform: translate3d(50px, 100px, 20px);  /* X, Y, Z */
  transform: translateZ(50px);  /* Move toward viewer */
}

/* Percentage values (relative to element size) */
.translate-percent {
  transform: translate(50%, 100%);
  /* 50% of element's width, 100% of height */
}

/* Perfect centering trick */
.center {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}`}),e.jsx(C,{title:"Translate Demonstrations",children:e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-zinc-100 dark:bg-zinc-800 p-8 rounded-lg",children:[e.jsx("p",{className:"text-sm font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"2D Translation"}),e.jsxs("div",{className:"flex gap-8 items-start",children:[e.jsx("div",{className:"bg-blue-500 text-white p-6 rounded shadow",children:"Original Position"}),e.jsx("div",{className:"bg-green-500 text-white p-6 rounded shadow",style:{transform:"translate(40px, 20px)"},children:"translate(40px, 20px)"})]})]}),e.jsxs("div",{className:"bg-zinc-100 dark:bg-zinc-800 p-8 rounded-lg",children:[e.jsx("p",{className:"text-sm font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Individual Axis Movement"}),e.jsxs("div",{className:"grid grid-cols-3 gap-4",children:[e.jsxs("div",{children:[e.jsx("p",{className:"text-xs mb-2 dark:text-zinc-400",children:"translateX(50px)"}),e.jsx("div",{className:"bg-purple-500 text-white p-4 rounded text-center",style:{transform:"translateX(50px)"},children:"Right →"})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-xs mb-2 dark:text-zinc-400",children:"translateY(30px)"}),e.jsx("div",{className:"bg-orange-500 text-white p-4 rounded text-center",style:{transform:"translateY(30px)"},children:"Down ↓"})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-xs mb-2 dark:text-zinc-400",children:"translate(-30px, -20px)"}),e.jsx("div",{className:"bg-pink-500 text-white p-4 rounded text-center",style:{transform:"translate(-30px, -20px)"},children:"Up-Left ↖"})]})]})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Rotate (Turn)"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Rotate spins an element around a point (default: center). Use degrees (deg), gradians (grad), radians (rad), or turns (turn)."}),e.jsx(w,{title:"Rotate Functions",code:`/* Basic rotation in degrees */
.rotate {
  transform: rotate(45deg);   /* Clockwise 45 degrees */
  transform: rotate(-30deg);  /* Counter-clockwise */
}

/* Full circle */
.spin {
  transform: rotate(360deg);  /* Full rotation */
  transform: rotate(1turn);   /* Same as 360deg */
}

/* Other units */
.radians {
  transform: rotate(1.57rad);  /* ~90 degrees */
}

/* 3D rotation */
.rotate-3d {
  transform: rotateX(45deg);  /* Flip around X-axis */
  transform: rotateY(45deg);  /* Spin around Y-axis */
  transform: rotateZ(45deg);  /* Same as rotate() */
  transform: rotate3d(1, 1, 0, 45deg);  /* Custom axis */
}

/* Animation example */
@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}`}),e.jsx(C,{title:"Rotate Demonstrations",children:e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-zinc-100 dark:bg-zinc-800 p-8 rounded-lg",children:[e.jsx("p",{className:"text-sm font-semibold mb-6 text-zinc-700 dark:text-zinc-300",children:"Rotation Angles"}),e.jsx("div",{className:"flex gap-6 items-center justify-center flex-wrap",children:[0,45,90,135,180,225,270,315].map(i=>e.jsx("div",{className:"text-center",children:e.jsxs("div",{className:"bg-purple-500 text-white p-4 w-20 h-20 flex items-center justify-center font-bold rounded shadow",style:{transform:`rotate(${i}deg)`},children:[i,"°"]})},i))})]}),e.jsxs("div",{className:"bg-zinc-100 dark:bg-zinc-800 p-8 rounded-lg",children:[e.jsx("p",{className:"text-sm font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Interactive Rotation (Hover)"}),e.jsxs("div",{className:"flex gap-6 justify-center",children:[e.jsx("div",{className:"bg-blue-500 text-white p-8 rounded-lg transition-transform duration-500 hover:rotate-180 cursor-pointer",children:"Hover: 180°"}),e.jsx("div",{className:"bg-green-500 text-white p-8 rounded-lg transition-transform duration-700 hover:rotate-[360deg] cursor-pointer",children:"Hover: 360°"})]})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Scale (Resize)"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Scale changes the size of an element. Values greater than 1 enlarge, less than 1 shrink. Doesn't affect layout."}),e.jsx(w,{title:"Scale Functions",code:`/* Uniform scaling (both axes) */
.scale {
  transform: scale(1.5);    /* 150% of original size */
  transform: scale(0.5);    /* 50% of original size */
  transform: scale(2);      /* Double size */
}

/* Scale X and Y independently */
.scale-2d {
  transform: scale(2, 0.5);  /* 2x width, 0.5x height */
}

/* Scale individual axes */
.scale-x {
  transform: scaleX(2);      /* Double width only */
}

.scale-y {
  transform: scaleY(0.5);    /* Half height only */
}

/* 3D scale */
.scale-3d {
  transform: scale3d(2, 2, 1.5);  /* X, Y, Z */
  transform: scaleZ(2);            /* Z-axis only */
}

/* Flip/mirror */
.flip-horizontal {
  transform: scaleX(-1);     /* Mirror horizontally */
}

.flip-vertical {
  transform: scaleY(-1);     /* Mirror vertically */
}

/* Hover effect */
.card:hover {
  transform: scale(1.05);    /* Subtle grow on hover */
}`}),e.jsx(C,{title:"Scale Demonstrations",children:e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"bg-zinc-100 dark:bg-zinc-800 p-8 rounded-lg",children:[e.jsx("p",{className:"text-sm font-semibold mb-6 text-zinc-700 dark:text-zinc-300",children:"Different Scale Values"}),e.jsx("div",{className:"flex gap-8 items-center justify-center flex-wrap",children:[.5,.75,1,1.25,1.5,2].map(i=>e.jsxs("div",{className:"text-center",children:[e.jsxs("p",{className:"text-xs mb-2 dark:text-zinc-400",children:["scale(",i,")"]}),e.jsxs("div",{className:"bg-orange-500 text-white p-4 font-bold rounded shadow mx-auto",style:{transform:`scale(${i})`,width:"60px",height:"60px",display:"flex",alignItems:"center",justifyContent:"center"},children:[i,"x"]})]},i))})]}),e.jsxs("div",{className:"bg-zinc-100 dark:bg-zinc-800 p-8 rounded-lg",children:[e.jsx("p",{className:"text-sm font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Axis-Specific Scaling & Flipping"}),e.jsxs("div",{className:"grid grid-cols-2 md:grid-cols-4 gap-4",children:[e.jsxs("div",{className:"text-center",children:[e.jsx("p",{className:"text-xs mb-2 dark:text-zinc-400",children:"scaleX(2)"}),e.jsx("div",{className:"bg-blue-500 text-white p-4 rounded",style:{transform:"scaleX(2)"},children:"Wide"})]}),e.jsxs("div",{className:"text-center",children:[e.jsx("p",{className:"text-xs mb-2 dark:text-zinc-400",children:"scaleY(2)"}),e.jsx("div",{className:"bg-green-500 text-white p-4 rounded",style:{transform:"scaleY(2)"},children:"Tall"})]}),e.jsxs("div",{className:"text-center",children:[e.jsx("p",{className:"text-xs mb-2 dark:text-zinc-400",children:"scaleX(-1)"}),e.jsx("div",{className:"bg-purple-500 text-white p-4 rounded",style:{transform:"scaleX(-1)"},children:"Mirror →"})]}),e.jsxs("div",{className:"text-center",children:[e.jsx("p",{className:"text-xs mb-2 dark:text-zinc-400",children:"scale(-1, -1)"}),e.jsx("div",{className:"bg-pink-500 text-white p-4 rounded",style:{transform:"scale(-1, -1)"},children:"Flipped"})]})]})]}),e.jsxs("div",{className:"bg-zinc-100 dark:bg-zinc-800 p-8 rounded-lg",children:[e.jsx("p",{className:"text-sm font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Hover to Scale (Common UI Pattern)"}),e.jsx("div",{className:"grid grid-cols-3 gap-4",children:[1,2,3].map(i=>e.jsxs("div",{className:"bg-blue-500 text-white p-6 rounded-lg cursor-pointer transition-transform duration-300 hover:scale-110 shadow-md",children:[e.jsxs("div",{className:"text-2xl font-bold mb-2",children:["Card ",i]}),e.jsx("p",{className:"text-sm opacity-90",children:"Hover to grow"})]},i))})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Skew (Slant)"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Skew tilts an element along the X and/or Y axis, creating a parallelogram effect."}),e.jsx(w,{title:"Skew Functions",code:`/* Skew both axes */
.skew {
  transform: skew(20deg, 10deg);  /* X-axis, Y-axis */
}

/* Skew X-axis only */
.skew-x {
  transform: skewX(20deg);  /* Tilt horizontally */
}

/* Skew Y-axis only */
.skew-y {
  transform: skewY(10deg);  /* Tilt vertically */
}

/* Practical example: slanted UI elements */
.slanted-header {
  transform: skewY(-2deg);
}

.parallelogram {
  transform: skew(20deg);
  /* Creates slanted shape */
}`}),e.jsx(C,{title:"Skew Demonstrations",children:e.jsx("div",{className:"space-y-6 bg-zinc-100 dark:bg-zinc-800 p-8 rounded-lg",children:e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Skew Angles"}),e.jsxs("div",{className:"grid grid-cols-3 gap-6",children:[e.jsxs("div",{className:"text-center",children:[e.jsx("p",{className:"text-xs mb-2 dark:text-zinc-400",children:"skewX(20deg)"}),e.jsx("div",{className:"bg-cyan-500 text-white p-6 rounded",style:{transform:"skewX(20deg)"},children:"Skew X"})]}),e.jsxs("div",{className:"text-center",children:[e.jsx("p",{className:"text-xs mb-2 dark:text-zinc-400",children:"skewY(20deg)"}),e.jsx("div",{className:"bg-teal-500 text-white p-6 rounded",style:{transform:"skewY(20deg)"},children:"Skew Y"})]}),e.jsxs("div",{className:"text-center",children:[e.jsx("p",{className:"text-xs mb-2 dark:text-zinc-400",children:"skew(20deg, 10deg)"}),e.jsx("div",{className:"bg-emerald-500 text-white p-6 rounded",style:{transform:"skew(20deg, 10deg)"},children:"Both Axes"})]})]})]})})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Transform Origin"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Transform-origin changes the point around which transforms occur. Default is center (50% 50%)."}),e.jsx(w,{title:"Transform Origin Options",code:`/* Default (center) */
.center {
  transform-origin: center;       /* 50% 50% */
  transform-origin: 50% 50%;
}

/* Corners */
.top-left {
  transform-origin: top left;     /* 0% 0% */
  transform-origin: 0 0;
}

.top-right {
  transform-origin: top right;    /* 100% 0% */
}

.bottom-left {
  transform-origin: bottom left;  /* 0% 100% */
}

.bottom-right {
  transform-origin: bottom right; /* 100% 100% */
}

/* Custom point */
.custom {
  transform-origin: 30px 50px;    /* Specific pixel coordinates */
  transform-origin: 25% 75%;      /* Percentage */
}

/* 3D origin */
.origin-3d {
  transform-origin: 50% 50% -100px;  /* X Y Z */
}`}),e.jsx(C,{title:"Transform Origin Comparison",children:e.jsxs("div",{className:"bg-zinc-100 dark:bg-zinc-800 p-8 rounded-lg",children:[e.jsx("p",{className:"text-sm font-semibold mb-6 text-zinc-700 dark:text-zinc-300",children:"Hover each box (same rotation, different origin points)"}),e.jsx("div",{className:"grid grid-cols-3 gap-8",children:[{name:"Center",origin:"center"},{name:"Top Left",origin:"top left"},{name:"Bottom Right",origin:"bottom right"}].map(({name:i,origin:l})=>e.jsxs("div",{className:"text-center",children:[e.jsx("p",{className:"text-xs mb-3 dark:text-zinc-400",children:i}),e.jsx("div",{className:"bg-blue-500 text-white p-6 rounded cursor-pointer transition-transform duration-500 hover:rotate-90",style:{transformOrigin:l},children:"Hover me"})]},i))})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Multiple Transforms"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Combine multiple transform functions in a single declaration. Order matters - transforms apply right to left."}),e.jsx(w,{title:"Combining Transforms",code:`/* Multiple transforms */
.combined {
  transform: translate(50px, 20px) rotate(45deg) scale(1.2);
  /* Applies: scale, then rotate, then translate */
}

/* Order matters! */
.order-1 {
  transform: rotate(45deg) translate(100px);
  /* Rotate first, then move (moves along rotated axis) */
}

.order-2 {
  transform: translate(100px) rotate(45deg);
  /* Move first, then rotate (rotates in place) */
}

/* Complex combination */
.complex {
  transform: 
    translateX(50px)
    rotate(30deg)
    scale(1.2)
    skewX(10deg);
}

/* With transform-origin */
.with-origin {
  transform: rotate(45deg) scale(1.5);
  transform-origin: top left;
}`}),e.jsx(C,{title:"Transform Combinations",children:e.jsx("div",{className:"space-y-6",children:e.jsxs("div",{className:"bg-zinc-100 dark:bg-zinc-800 p-8 rounded-lg",children:[e.jsx("p",{className:"text-sm font-semibold mb-6 text-zinc-700 dark:text-zinc-300",children:"Different Combinations (Hover)"}),e.jsxs("div",{className:"grid grid-cols-3 gap-4",children:[e.jsxs("div",{className:"text-center",children:[e.jsx("p",{className:"text-xs mb-2 dark:text-zinc-400",children:"Translate + Scale"}),e.jsx("div",{className:"bg-purple-500 text-white p-6 rounded cursor-pointer transition-transform duration-300 hover:scale-125 hover:translate-x-4",children:"Hover"})]}),e.jsxs("div",{className:"text-center",children:[e.jsx("p",{className:"text-xs mb-2 dark:text-zinc-400",children:"Rotate + Scale"}),e.jsx("div",{className:"bg-blue-500 text-white p-6 rounded cursor-pointer transition-transform duration-300 hover:rotate-45 hover:scale-110",children:"Hover"})]}),e.jsxs("div",{className:"text-center",children:[e.jsx("p",{className:"text-xs mb-2 dark:text-zinc-400",children:"All Combined"}),e.jsx("div",{className:"bg-green-500 text-white p-6 rounded cursor-pointer transition-transform duration-300 hover:translate-y-2 hover:rotate-12 hover:scale-105",children:"Hover"})]})]})]})})}),e.jsxs(G,{type:"warning",title:"Transform Order Matters!",children:["Transforms apply from ",e.jsx("strong",{children:"right to left"}),", and the order significantly affects the result:",e.jsxs("ul",{className:"mt-2 space-y-1",children:[e.jsxs("li",{children:["• ",e.jsx("code",{className:"bg-orange-100 dark:bg-orange-900 px-2 py-1 rounded text-xs",children:"rotate() translate()"})," - Moves along rotated axis"]}),e.jsxs("li",{children:["• ",e.jsx("code",{className:"bg-orange-100 dark:bg-orange-900 px-2 py-1 rounded text-xs",children:"translate() rotate()"})," - Rotates in new position"]}),e.jsx("li",{children:"• Generally: scale → rotate → translate for predictable results"})]})]})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Practical Transform Examples"}),e.jsx(C,{title:"Real-World Transform Patterns",children:e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"3D Card Flip (Hover)"}),e.jsx("div",{className:"perspective-1000",children:e.jsx("div",{className:"w-64 h-40 relative preserve-3d transition-transform duration-700 hover:rotate-y-180 cursor-pointer",style:{transformStyle:"preserve-3d"},children:e.jsx("div",{className:"absolute inset-0 bg-blue-500 text-white rounded-lg p-6 flex items-center justify-center backface-hidden",children:e.jsx("span",{className:"text-xl font-bold",children:"Front Side"})})})})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Floating Action Button"}),e.jsx("button",{className:"bg-blue-500 text-white px-8 py-4 rounded-full shadow-lg transition-all duration-300 hover:scale-110 hover:-translate-y-2 hover:shadow-2xl",children:"Hover Me"})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Tilting Cards (Hover)"}),e.jsx("div",{className:"grid grid-cols-3 gap-4",children:[1,2,3].map(i=>e.jsxs("div",{className:"bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg p-6 cursor-pointer transition-all duration-300 hover:scale-105",style:{transition:"transform 0.3s ease"},onMouseEnter:l=>{l.currentTarget.style.transform=`perspective(1000px) rotateY(${i*5}deg) translateY(-10px)`},onMouseLeave:l=>{l.currentTarget.style.transform="perspective(1000px) rotateY(0deg) translateY(0)"},children:[e.jsx("div",{className:"text-3xl font-bold text-blue-500 mb-2",children:i}),e.jsx("p",{className:"text-sm text-zinc-600 dark:text-zinc-400",children:"3D tilt effect"})]},i))})]})]})})]}),e.jsx(G,{type:"success",title:"Transform Best Practices",children:e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Use transforms for animations"})," - GPU accelerated, better performance than position/size"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Combine with transitions"})," - Smooth animated transforms"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"translate() for movement"})," - Better than top/left positioning"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Remember order matters"})," - Scale, rotate, then translate"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Set transform-origin for rotation"})," - Control the pivot point"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Use scale for hover effects"})," - More performant than changing dimensions"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Avoid excessive 3D transforms"})," - Can cause blurry text on some browsers"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Test across browsers"})," - 3D transforms have minor differences"]})]})})]})}function Hg(){return e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4",children:"CSS Transitions"}),e.jsx("p",{className:"text-lg text-zinc-600 dark:text-zinc-400",children:"Create smooth, professional animations between property changes without JavaScript using CSS transitions."})]}),e.jsx(G,{type:"info",title:"Transitions Overview",children:"CSS transitions enable smooth animations when CSS properties change. Instead of instant changes, transitions gradually interpolate values over time. They're perfect for hover effects, state changes, and subtle UI enhancements that improve user experience."}),e.jsxs("div",{className:"bg-gradient-to-r from-cyan-50 to-sky-50 dark:from-cyan-950/30 dark:to-sky-950/30 border border-cyan-200 dark:border-cyan-800 rounded-xl p-6",children:[e.jsx("h3",{className:"text-xl font-semibold text-cyan-900 dark:text-cyan-300 mb-3",children:"Definition"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 leading-relaxed",children:[e.jsx("strong",{className:"text-cyan-700 dark:text-cyan-400",children:"CSS Transitions"})," smoothly animate CSS property changes over a specified duration. Four properties control transitions: ",e.jsx("strong",{children:"transition-property"})," (what to animate), ",e.jsx("strong",{children:"transition-duration"})," (how long),",e.jsx("strong",{children:"transition-timing-function"})," (easing curve), and ",e.jsx("strong",{children:"transition-delay"})," (when to start). Transitions require a trigger (like :hover) to change from one state to another. They're simpler than animations but perfect for interactive UI elements."]})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Transition Properties"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Four individual properties control transitions, or use the shorthand to set them all at once."}),e.jsx(w,{title:"Transition Property Syntax",code:`/* Individual properties */
.element {
  transition-property: background-color;  /* Which property to animate */
  transition-duration: 0.3s;              /* How long (seconds or ms) */
  transition-timing-function: ease;       /* Speed curve */
  transition-delay: 0s;                   /* Delay before starting */
}

/* Shorthand: property duration timing-function delay */
.element {
  transition: background-color 0.3s ease 0s;
}

/* Animate all properties */
.all-properties {
  transition: all 0.3s ease;
}

/* Multiple properties */
.multi {
  transition: 
    background-color 0.3s ease,
    transform 0.5s ease-out,
    opacity 0.2s linear;
}

/* No transition */
.instant {
  transition: none;
}`}),e.jsx(C,{title:"Basic Transition Demo",children:e.jsxs("div",{className:"space-y-4 bg-zinc-100 dark:bg-zinc-800 p-6 rounded-lg",children:[e.jsx("p",{className:"text-sm font-semibold text-zinc-700 dark:text-zinc-300",children:"Hover over boxes to see transitions"}),e.jsx("div",{className:"bg-blue-500 text-white p-6 rounded-lg cursor-pointer transition-all hover:bg-blue-700",children:"transition: all 0.3s ease (color changes smoothly)"}),e.jsx("div",{className:"bg-green-500 text-white p-6 rounded-lg w-48 cursor-pointer transition-all duration-500 hover:w-full",children:"Width transition (hover to expand)"}),e.jsx("div",{className:"bg-purple-500 text-white p-6 rounded-lg cursor-pointer transition-all hover:scale-110 hover:rotate-3",children:"Transform transition (hover to scale & rotate)"})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Transition Duration"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Duration controls how long the transition takes. Use seconds (s) or milliseconds (ms). Typical durations: fast (100-200ms), medium (300-500ms), slow (1s+)."}),e.jsx(w,{title:"Duration Examples",code:`/* Duration in seconds */
.fast {
  transition-duration: 0.1s;   /* 100 milliseconds */
}

.medium {
  transition-duration: 0.5s;   /* 500 milliseconds */
}

.slow {
  transition-duration: 2s;     /* 2 seconds */
}

/* Duration in milliseconds */
.milliseconds {
  transition-duration: 300ms;  /* Same as 0.3s */
}

/* Different durations for different properties */
.multi-duration {
  transition: 
    color 0.2s,
    background 0.5s,
    transform 1s;
}`}),e.jsxs(C,{title:"Duration Comparison (Hover to Animate)",children:[e.jsx("div",{className:"space-y-4 bg-zinc-100 dark:bg-zinc-800 p-6 rounded-lg",children:[{label:"0.1s - Very Fast",duration:"0.1s",color:"blue"},{label:"0.3s - Fast (Recommended for UI)",duration:"0.3s",color:"green"},{label:"0.5s - Medium",duration:"0.5s",color:"purple"},{label:"1s - Slow",duration:"1s",color:"orange"},{label:"2s - Very Slow",duration:"2s",color:"pink"}].map(({label:i,duration:l,color:o})=>e.jsx("div",{className:`bg-${o}-500 text-white p-4 rounded-lg w-48 hover:w-full cursor-pointer`,style:{transition:`width ${l}`},children:i},i))}),e.jsx("p",{className:"text-xs text-zinc-600 dark:text-zinc-400 mt-2",children:"Notice: Faster transitions feel snappier, slower ones are more dramatic"})]})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Transition Timing Functions"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Timing functions (easing curves) control the acceleration of the transition. They make animations feel more natural."}),e.jsx(w,{title:"Timing Function Options",code:`/* Built-in timing functions */
.linear {
  transition-timing-function: linear;
  /* Constant speed from start to end */
}

.ease {
  transition-timing-function: ease;  /* Default */
  /* Slow start, fast middle, slow end */
}

.ease-in {
  transition-timing-function: ease-in;
  /* Slow start, then accelerate */
}

.ease-out {
  transition-timing-function: ease-out;
  /* Fast start, then decelerate (best for UI) */
}

.ease-in-out {
  transition-timing-function: ease-in-out;
  /* Slow start and end, fast middle */
}

/* Custom cubic-bezier curves */
.custom {
  transition-timing-function: cubic-bezier(0.68, -0.55, 0.265, 1.55);
  /* Create custom easing at cubic-bezier.com */
}

/* Step functions */
.steps {
  transition-timing-function: steps(4, end);
  /* Jump in discrete steps instead of smooth */
}`}),e.jsxs(C,{title:"Timing Functions Comparison (Hover Each Box)",children:[e.jsx("div",{className:"space-y-3 bg-zinc-100 dark:bg-zinc-800 p-6 rounded-lg",children:[{name:"linear",value:"linear",desc:"Constant speed"},{name:"ease",value:"ease",desc:"Slow-Fast-Slow (default)"},{name:"ease-in",value:"ease-in",desc:"Slow start"},{name:"ease-out",value:"ease-out",desc:"Slow end (best for UI)"},{name:"ease-in-out",value:"ease-in-out",desc:"Slow start & end"}].map(({name:i,value:l,desc:o})=>e.jsxs("div",{className:"space-y-1",children:[e.jsxs("div",{className:"flex justify-between text-sm dark:text-zinc-300",children:[e.jsx("span",{className:"font-semibold",children:i}),e.jsx("span",{className:"text-zinc-600 dark:text-zinc-400",children:o})]}),e.jsx("div",{className:"bg-purple-500 text-white p-3 rounded w-32 hover:w-full cursor-pointer text-center",style:{transition:`width 1s ${l}`},children:"Hover me"})]},i))}),e.jsx("p",{className:"text-xs text-zinc-600 dark:text-zinc-400 mt-2",children:"👆 Hover each box and notice the different acceleration patterns"})]}),e.jsx(G,{type:"tip",title:"Choosing Timing Functions",children:e.jsxs("ul",{className:"space-y-1",children:[e.jsxs("li",{children:["• ",e.jsx("strong",{children:"ease-out"})," - Best for UI interactions (feels most natural)"]}),e.jsxs("li",{children:["• ",e.jsx("strong",{children:"ease-in-out"})," - Good for looping/reversing animations"]}),e.jsxs("li",{children:["• ",e.jsx("strong",{children:"ease-in"})," - Use sparingly (can feel sluggish)"]}),e.jsxs("li",{children:["• ",e.jsx("strong",{children:"linear"})," - For progress bars, loading indicators"]}),e.jsxs("li",{children:["• ",e.jsx("strong",{children:"Custom cubic-bezier"})," - Create unique brand animations"]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Transition Delay"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Delay determines how long to wait before starting the transition. Perfect for creating staggered or sequential animations."}),e.jsx(w,{title:"Transition Delay Syntax",code:`/* Delay in seconds */
.delayed {
  transition: all 0.3s ease 1s;  /* Wait 1 second before starting */
}

/* Different delays for different properties */
.staggered {
  transition: 
    opacity 0.3s ease 0s,
    transform 0.3s ease 0.1s,
    background 0.3s ease 0.2s;
}

/* Delay multiple elements */
.item:nth-child(1) { transition-delay: 0s; }
.item:nth-child(2) { transition-delay: 0.1s; }
.item:nth-child(3) { transition-delay: 0.2s; }
.item:nth-child(4) { transition-delay: 0.3s; }`}),e.jsx(C,{title:"Staggered Animation (Hover Container)",children:e.jsxs("div",{className:"bg-zinc-100 dark:bg-zinc-800 p-6 rounded-lg group cursor-pointer",children:[e.jsx("p",{className:"text-sm font-semibold mb-4 dark:text-zinc-300",children:"Hover to see staggered effect ↓"}),e.jsx("div",{className:"flex gap-2",children:[0,.1,.2,.3,.4].map((i,l)=>e.jsx("div",{className:"flex-1 bg-blue-500 text-white p-4 rounded text-center group-hover:bg-green-500 group-hover:scale-110",style:{transition:`all 0.3s ease ${i}s`},children:l+1},l))}),e.jsx("p",{className:"text-xs text-zinc-600 dark:text-zinc-400 mt-3",children:"Each box has an increasing delay: 0s, 0.1s, 0.2s, 0.3s, 0.4s"})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Multiple Transitions"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Animate multiple properties simultaneously with different durations, timing functions, and delays."}),e.jsx(w,{title:"Multiple Property Transitions",code:`/* Transition multiple properties */
.card {
  transition: 
    background-color 0.3s ease,
    transform 0.5s ease-out,
    box-shadow 0.3s ease,
    opacity 0.2s linear;
}

.card:hover {
  background-color: #2ecc71;
  transform: scale(1.05) rotate(2deg);
  box-shadow: 0 10px 30px rgba(0,0,0,0.3);
  opacity: 0.9;
}

/* Or use 'all' for simplicity */
.simple {
  transition: all 0.3s ease;
}

/* Exclude specific properties */
.most {
  transition: all 0.3s ease;
  /* Then override specific ones */
  color: red;
  transition-property: transform, opacity;
  /* Only transform and opacity will transition */
}`}),e.jsx(C,{title:"Multi-Property Transitions (Hover)",children:e.jsx("div",{className:"space-y-6",children:e.jsxs("div",{className:"bg-blue-500 text-white p-8 inline-block rounded-lg cursor-pointer shadow-md",style:{transition:"background-color 0.3s ease, transform 0.5s ease-out, box-shadow 0.3s ease"},onMouseEnter:i=>{i.currentTarget.style.backgroundColor="#10b981",i.currentTarget.style.transform="scale(1.1) rotate(3deg)",i.currentTarget.style.boxShadow="0 20px 40px rgba(0,0,0,0.3)"},onMouseLeave:i=>{i.currentTarget.style.backgroundColor="#3b82f6",i.currentTarget.style.transform="scale(1) rotate(0deg)",i.currentTarget.style.boxShadow="0 4px 6px rgba(0,0,0,0.1)"},children:[e.jsx("strong",{className:"text-xl",children:"Hover Me!"}),e.jsx("p",{className:"text-sm mt-2 opacity-90",children:"Color + Transform + Shadow"})]})})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Practical Transition Examples"}),e.jsx(C,{title:"Real-World Transition Patterns",children:e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Button Effects"}),e.jsxs("div",{className:"flex gap-4 flex-wrap",children:[e.jsx("button",{className:"bg-blue-500 text-white px-6 py-3 rounded-lg transition-all duration-300 hover:bg-blue-600 hover:-translate-y-1 hover:shadow-lg",children:"Lift Effect"}),e.jsx("button",{className:"bg-green-500 text-white px-6 py-3 rounded-lg transition-all duration-300 hover:scale-110 hover:shadow-xl",children:"Scale Up"}),e.jsx("button",{className:"border-2 border-purple-500 text-purple-500 dark:text-purple-400 px-6 py-3 rounded-lg transition-all duration-300 hover:bg-purple-500 hover:text-white",children:"Fill In"}),e.jsx("button",{className:"bg-orange-500 text-white px-6 py-3 rounded-lg transition-all duration-300 hover:rounded-full hover:px-8",children:"Morph Shape"})]})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Card Hover States"}),e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4",children:[1,2,3].map(i=>e.jsxs("div",{className:"bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg p-6 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 cursor-pointer",children:[e.jsx("div",{className:"w-12 h-12 bg-blue-500 rounded-lg mb-4 transition-transform duration-300 hover:rotate-12"}),e.jsxs("h3",{className:"font-semibold text-lg mb-2 dark:text-zinc-100",children:["Card ",i]}),e.jsx("p",{className:"text-zinc-600 dark:text-zinc-400 text-sm",children:"Hover to see smooth elevation change"})]},i))})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Input Focus States"}),e.jsx("input",{type:"text",placeholder:"Click to focus",className:"w-full max-w-md px-4 py-3 border-2 border-zinc-300 dark:border-zinc-600 rounded-lg transition-all duration-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 focus:outline-none dark:bg-zinc-800 dark:text-zinc-100"})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Navigation Links"}),e.jsx("nav",{className:"flex gap-6",children:["Home","About","Services","Contact"].map(i=>e.jsx("a",{href:"#",className:`text-zinc-700 dark:text-zinc-300 font-medium relative transition-colors duration-300 hover:text-blue-500 dark:hover:text-blue-400
                             after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-blue-500 
                             after:transition-all after:duration-300 hover:after:w-full`,children:i},i))})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Transitionable Properties"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Not all CSS properties can be transitioned. Only properties with interpolatable values (numbers, colors, lengths) work."}),e.jsx(w,{title:"Common Transitionable Properties",code:`/* ✅ CAN be transitioned */
.transitionable {
  /* Colors */
  color: blue;
  background-color: red;
  border-color: green;
  
  /* Dimensions */
  width: 100px;
  height: 100px;
  padding: 20px;
  margin: 10px;
  
  /* Transforms */
  transform: rotate(45deg);
  transform: scale(1.5);
  transform: translate(50px, 100px);
  
  /* Visual */
  opacity: 0.5;
  box-shadow: 0 5px 15px rgba(0,0,0,0.3);
  filter: blur(5px);
  
  /* Position */
  top: 50px;
  left: 100px;
}

/* ❌ CANNOT be transitioned */
.not-transitionable {
  display: none;        /* No interpolation between none/block */
  font-family: Arial;   /* Text values can't interpolate */
  position: absolute;   /* Keywords can't interpolate */
  visibility: hidden;   /* No interpolation */
}`}),e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-6",children:[e.jsx("h4",{className:"font-semibold mb-3 text-blue-900 dark:text-blue-300",children:"Common Transitionable Properties"}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-4 text-sm text-zinc-700 dark:text-zinc-300",children:[e.jsxs("div",{children:[e.jsx("strong",{className:"text-blue-700 dark:text-blue-400",children:"✅ Always work:"}),e.jsxs("ul",{className:"mt-2 space-y-1 ml-4",children:[e.jsx("li",{children:"• opacity"}),e.jsx("li",{children:"• transform"}),e.jsx("li",{children:"• colors (color, background-color)"}),e.jsx("li",{children:"• dimensions (width, height, padding)"})]})]}),e.jsxs("div",{children:[e.jsx("strong",{className:"text-red-700 dark:text-red-400",children:"❌ Never work:"}),e.jsxs("ul",{className:"mt-2 space-y-1 ml-4",children:[e.jsx("li",{children:"• display"}),e.jsx("li",{children:"• position"}),e.jsx("li",{children:"• font-family"}),e.jsx("li",{children:"• visibility (use opacity instead)"})]})]})]})]})]}),e.jsx(G,{type:"success",title:"Transition Best Practices",children:e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Use 200-400ms for most UI transitions"})," - Fast enough to feel instant, slow enough to be smooth"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Prefer ease-out for UI interactions"})," - Feels most natural and responsive"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Use transform over position properties"})," - Better performance (GPU accelerated)"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Transition specific properties, not 'all'"})," - Better performance, fewer surprises"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Test transitions on slower devices"})," - Ensure they're not janky"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Respect prefers-reduced-motion"})," - Disable for accessibility"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Use delays for staggered effects"})," - Creates visual interest"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Keep it subtle"})," - Transitions enhance, don't distract"]})]})})]})}function Wg(){return e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4",children:"CSS Animations"}),e.jsx("p",{className:"text-lg text-zinc-600 dark:text-zinc-400",children:"Create complex, multi-step animations with @keyframes and animation properties for engaging user experiences."})]}),e.jsx(G,{type:"info",title:"Animations Overview",children:"CSS animations use @keyframes to define animation sequences with multiple steps. Unlike transitions (which only animate between two states), animations can have complex, multi-stage sequences that run automatically. Control timing, duration, direction, and repetition with animation properties."}),e.jsxs("div",{className:"bg-gradient-to-r from-fuchsia-50 to-pink-50 dark:from-fuchsia-950/30 dark:to-pink-950/30 border border-fuchsia-200 dark:border-fuchsia-800 rounded-xl p-6",children:[e.jsx("h3",{className:"text-xl font-semibold text-fuchsia-900 dark:text-fuchsia-300 mb-3",children:"Definition"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 leading-relaxed",children:[e.jsx("strong",{className:"text-fuchsia-700 dark:text-fuchsia-400",children:"CSS Animations"})," create complex motion sequences using ",e.jsx("strong",{children:"@keyframes"})," rules that define intermediate steps. The ",e.jsx("strong",{children:"animation"})," property applies keyframe animations to elements with control over:",e.jsx("strong",{children:"animation-name"})," (which keyframes), ",e.jsx("strong",{children:"animation-duration"})," (how long),",e.jsx("strong",{children:"animation-timing-function"})," (easing), ",e.jsx("strong",{children:"animation-delay"})," (when to start),",e.jsx("strong",{children:"animation-iteration-count"})," (how many times), ",e.jsx("strong",{children:"animation-direction"})," (forward/reverse/alternate), and ",e.jsx("strong",{children:"animation-fill-mode"})," (state before/after). Unlike transitions, animations run automatically without triggers."]})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"@keyframes Rule"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Define animation sequences using @keyframes with percentage milestones or from/to keywords."}),e.jsx(w,{title:"@keyframes Syntax",code:`/* Basic from/to syntax */
@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

/* Percentage syntax (more control) */
@keyframes slideAndFade {
  0% {
    transform: translateX(-100%);
    opacity: 0;
  }
  50% {
    opacity: 1;
  }
  100% {
    transform: translateX(0);
    opacity: 1;
  }
}

/* Multiple properties at each step */
@keyframes complexAnimation {
  0% {
    transform: scale(1) rotate(0deg);
    background-color: blue;
    border-radius: 0%;
  }
  50% {
    transform: scale(1.5) rotate(180deg);
    background-color: red;
    border-radius: 50%;
  }
  100% {
    transform: scale(1) rotate(360deg);
    background-color: blue;
    border-radius: 0%;
  }
}

/* Multiple keyframes at same percentage */
@keyframes bounce {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-30px);
  }
}

/* Name your keyframes descriptively */
@keyframes pulseGlow {
  0%, 100% {
    box-shadow: 0 0 5px rgba(59, 130, 246, 0.5);
  }
  50% {
    box-shadow: 0 0 20px rgba(59, 130, 246, 1);
  }
}`}),e.jsx(C,{title:"@keyframes Examples",children:e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Fade In"}),e.jsxs("div",{className:"bg-blue-500 text-white p-6 rounded-lg text-center font-bold animate-[fadeIn_2s_ease-in_infinite]",children:[e.jsx("style",{children:`
                  @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                  }
                `}),"Fading In"]})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Slide In"}),e.jsxs("div",{className:"bg-green-500 text-white p-6 rounded-lg text-center font-bold animate-[slideIn_2s_ease-out_infinite]",children:[e.jsx("style",{children:`
                  @keyframes slideIn {
                    from { transform: translateX(-100%); }
                    to { transform: translateX(0); }
                  }
                `}),"Sliding In"]})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Bounce"}),e.jsxs("div",{className:"bg-purple-500 text-white p-6 rounded-lg text-center font-bold inline-block animate-[bounce_1s_ease-in-out_infinite]",children:[e.jsx("style",{children:`
                  @keyframes bounce {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-20px); }
                  }
                `}),"Bouncing"]})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Pulse"}),e.jsxs("div",{className:"bg-pink-500 text-white p-6 rounded-lg text-center font-bold animate-[pulse_1.5s_ease-in-out_infinite]",children:[e.jsx("style",{children:`
                  @keyframes pulse {
                    0%, 100% { transform: scale(1); }
                    50% { transform: scale(1.05); }
                  }
                `}),"Pulsing"]})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Animation Properties"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Control how animations behave with individual animation properties or the shorthand."}),e.jsx(w,{title:"Animation Property Reference",code:`/* Individual properties */
.animated-element {
  animation-name: slideIn;              /* Which @keyframes to use */
  animation-duration: 2s;               /* How long animation takes */
  animation-timing-function: ease-out;  /* Easing function */
  animation-delay: 0.5s;                /* Wait before starting */
  animation-iteration-count: 3;         /* How many times (or 'infinite') */
  animation-direction: normal;          /* normal | reverse | alternate | alternate-reverse */
  animation-fill-mode: forwards;        /* none | forwards | backwards | both */
  animation-play-state: running;        /* running | paused */
}

/* Shorthand syntax */
/* animation: name duration timing-function delay iteration-count direction fill-mode; */

.shorthand {
  animation: slideIn 2s ease-out 0.5s infinite alternate forwards;
}

/* Multiple animations */
.multi-animation {
  animation: 
    slideIn 2s ease-out,
    fadeIn 1s ease-in,
    bounce 1.5s ease-in-out infinite;
}

/* Animation timing functions */
.timing {
  animation-timing-function: linear;           /* Constant speed */
  animation-timing-function: ease;             /* Slow-fast-slow */
  animation-timing-function: ease-in;          /* Slow start */
  animation-timing-function: ease-out;         /* Slow end */
  animation-timing-function: ease-in-out;      /* Slow start & end */
  animation-timing-function: cubic-bezier(0.68, -0.55, 0.265, 1.55);
  animation-timing-function: steps(4, end);    /* Discrete steps */
}

/* Iteration count */
.iterations {
  animation-iteration-count: 1;       /* Once (default) */
  animation-iteration-count: 3;       /* 3 times */
  animation-iteration-count: infinite; /* Forever */
}

/* Direction */
.directions {
  animation-direction: normal;            /* Play forward */
  animation-direction: reverse;           /* Play backward */
  animation-direction: alternate;         /* Forward, then backward, repeat */
  animation-direction: alternate-reverse; /* Backward, then forward, repeat */
}

/* Fill mode (state before/after animation) */
.fill-modes {
  animation-fill-mode: none;      /* Default state before/after */
  animation-fill-mode: forwards;  /* Keep final state */
  animation-fill-mode: backwards; /* Apply first keyframe before start */
  animation-fill-mode: both;      /* Both forwards and backwards */
}`}),e.jsx(C,{title:"Animation Duration Examples",children:e.jsx("div",{className:"space-y-4",children:[{duration:"0.5s",label:"Fast (0.5s)"},{duration:"1s",label:"Medium (1s)"},{duration:"2s",label:"Slow (2s)"},{duration:"3s",label:"Very Slow (3s)"}].map(({duration:i,label:l})=>e.jsxs("div",{children:[e.jsx("p",{className:"text-sm mb-2 text-zinc-600 dark:text-zinc-400",children:l}),e.jsxs("div",{className:"bg-blue-500 text-white p-4 rounded-lg text-center font-bold",style:{animation:`slideRight ${i} ease-in-out infinite`},children:[e.jsx("style",{children:`
                    @keyframes slideRight {
                      from { transform: translateX(0); }
                      to { transform: translateX(100px); }
                    }
                  `}),"Animating →"]})]},i))})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Animation Direction"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Control whether animations play forward, backward, or alternate between directions."}),e.jsx(w,{title:"Animation Direction Values",code:`/* normal - Play forward (0% → 100%) */
.normal {
  animation: slide 2s linear infinite normal;
}

/* reverse - Play backward (100% → 0%) */
.reverse {
  animation: slide 2s linear infinite reverse;
}

/* alternate - Forward, then backward, repeat */
.alternate {
  animation: slide 2s linear infinite alternate;
  /* Plays: 0%→100% then 100%→0%, repeat */
}

/* alternate-reverse - Backward, then forward, repeat */
.alternate-reverse {
  animation: slide 2s linear infinite alternate-reverse;
  /* Plays: 100%→0% then 0%→100%, repeat */
}`}),e.jsx(C,{title:"Direction Comparison",children:e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"normal (forward)"}),e.jsxs("div",{className:"bg-blue-500 text-white p-4 rounded-lg text-center font-bold animate-[slideAcross_2s_linear_infinite_normal]",children:[e.jsx("style",{children:`
                  @keyframes slideAcross {
                    from { transform: translateX(0); }
                    to { transform: translateX(150px); }
                  }
                `}),"→"]})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"reverse (backward)"}),e.jsx("div",{className:"bg-green-500 text-white p-4 rounded-lg text-center font-bold animate-[slideAcross_2s_linear_infinite_reverse]",children:"←"})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"alternate (back & forth)"}),e.jsx("div",{className:"bg-purple-500 text-white p-4 rounded-lg text-center font-bold animate-[slideAcross_2s_linear_infinite_alternate]",children:"↔"})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"alternate-reverse"}),e.jsx("div",{className:"bg-pink-500 text-white p-4 rounded-lg text-center font-bold animate-[slideAcross_2s_linear_infinite_alternate-reverse]",children:"↔"})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Animation Fill Mode"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Fill mode controls what styles apply before and after the animation runs."}),e.jsx(w,{title:"Fill Mode Behavior",code:`@keyframes slideIn {
  from {
    transform: translateX(-100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

/* none (default) - No styles before/after */
.fill-none {
  animation: slideIn 2s ease-out none;
  /* Before: original styles */
  /* During: animated */
  /* After: back to original styles */
}

/* forwards - Keep final keyframe styles */
.fill-forwards {
  animation: slideIn 2s ease-out forwards;
  /* Before: original styles */
  /* During: animated */
  /* After: stays at 'to' state (opacity: 1, translateX(0)) */
}

/* backwards - Apply first keyframe during delay */
.fill-backwards {
  animation: slideIn 2s ease-out 1s backwards;
  /* Before delay: applies 'from' state immediately */
  /* During: animated */
  /* After: back to original styles */
}

/* both - Apply both forwards and backwards */
.fill-both {
  animation: slideIn 2s ease-out 1s both;
  /* Before delay: applies 'from' state */
  /* During: animated */
  /* After: stays at 'to' state */
}`}),e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-6",children:[e.jsx("h4",{className:"font-semibold text-blue-900 dark:text-blue-300 mb-3",children:"When to Use Fill Modes"}),e.jsxs("ul",{className:"space-y-2 text-sm text-zinc-700 dark:text-zinc-300",children:[e.jsxs("li",{children:["• ",e.jsx("strong",{children:"forwards"})," - Keep final animation state (most common)"]}),e.jsxs("li",{children:["• ",e.jsx("strong",{children:"backwards"})," - Apply starting state during delay"]}),e.jsxs("li",{children:["• ",e.jsx("strong",{children:"both"})," - For animations with delays that should keep final state"]}),e.jsxs("li",{children:["• ",e.jsx("strong",{children:"none"})," - Default, animation doesn't affect non-animated state"]})]})]})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Common Animation Patterns"}),e.jsx(C,{title:"Popular Animation Effects",children:e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"text-center",children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Spin"}),e.jsx("div",{className:"flex justify-center",children:e.jsx("div",{className:"w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-[spin_1s_linear_infinite]",children:e.jsx("style",{children:`
                    @keyframes spin {
                      to { transform: rotate(360deg); }
                    }
                  `})})})]}),e.jsxs("div",{className:"text-center",children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Ping"}),e.jsx("div",{className:"flex justify-center",children:e.jsxs("div",{className:"relative w-16 h-16 flex items-center justify-center",children:[e.jsx("span",{className:"absolute inline-flex h-full w-full rounded-full bg-green-400 animate-[ping_1s_ease-in-out_infinite]"}),e.jsx("style",{children:`
                    @keyframes ping {
                      75%, 100% {
                        transform: scale(2);
                        opacity: 0;
                      }
                    }
                  `}),e.jsx("span",{className:"relative inline-flex rounded-full h-8 w-8 bg-green-500"})]})})]}),e.jsxs("div",{className:"text-center",children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Shake"}),e.jsxs("div",{className:"bg-red-500 text-white p-4 rounded-lg inline-block font-bold animate-[shake_0.5s_ease-in-out_infinite]",children:[e.jsx("style",{children:`
                  @keyframes shake {
                    0%, 100% { transform: translateX(0); }
                    25% { transform: translateX(-10px); }
                    75% { transform: translateX(10px); }
                  }
                `}),"Error!"]})]}),e.jsxs("div",{className:"text-center",children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Wiggle"}),e.jsxs("div",{className:"bg-purple-500 text-white p-4 rounded-lg inline-block font-bold animate-[wiggle_1s_ease-in-out_infinite]",children:[e.jsx("style",{children:`
                  @keyframes wiggle {
                    0%, 100% { transform: rotate(0deg); }
                    25% { transform: rotate(-5deg); }
                    75% { transform: rotate(5deg); }
                  }
                `}),"👋"]})]}),e.jsxs("div",{className:"text-center",children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Heartbeat"}),e.jsxs("div",{className:"text-5xl animate-[heartbeat_1s_ease-in-out_infinite]",children:[e.jsx("style",{children:`
                  @keyframes heartbeat {
                    0%, 100% { transform: scale(1); }
                    25% { transform: scale(1.1); }
                    50% { transform: scale(1); }
                  }
                `}),"❤️"]})]}),e.jsxs("div",{className:"text-center",children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Float"}),e.jsxs("div",{className:"bg-cyan-500 text-white p-4 rounded-lg inline-block font-bold animate-[float_3s_ease-in-out_infinite]",children:[e.jsx("style",{children:`
                  @keyframes float {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-15px); }
                  }
                `}),"Floating"]})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Practical Animation Examples"}),e.jsx(C,{title:"Real-World Animations",children:e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Loading Spinner"}),e.jsxs("div",{className:"flex gap-6 items-center",children:[e.jsx("div",{className:"w-12 h-12 border-4 border-blue-200 dark:border-blue-900 border-t-blue-600 dark:border-t-blue-400 rounded-full animate-[spin_1s_linear_infinite]"}),e.jsx("div",{className:"flex gap-2",children:[0,.1,.2].map((i,l)=>e.jsx("div",{className:"w-3 h-3 bg-blue-600 dark:bg-blue-400 rounded-full animate-[bounce_1s_ease-in-out_infinite]",style:{animationDelay:`${i}s`}},l))})]})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Notification Badge"}),e.jsxs("div",{className:"relative inline-block",children:[e.jsx("div",{className:"bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold",children:"Messages"}),e.jsx("span",{className:"absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full animate-[pulse_2s_ease-in-out_infinite]",children:"3"})]})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Skeleton Loader"}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("div",{className:"h-4 bg-zinc-200 dark:bg-zinc-700 rounded animate-[pulse_1.5s_ease-in-out_infinite]"}),e.jsx("div",{className:"h-4 bg-zinc-200 dark:bg-zinc-700 rounded animate-[pulse_1.5s_ease-in-out_infinite]",style:{animationDelay:"0.1s"}}),e.jsx("div",{className:"h-4 bg-zinc-200 dark:bg-zinc-700 rounded w-2/3 animate-[pulse_1.5s_ease-in-out_infinite]",style:{animationDelay:"0.2s"}})]})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Animated Progress Bar"}),e.jsx("div",{className:"w-full bg-zinc-200 dark:bg-zinc-700 rounded-full h-4 overflow-hidden",children:e.jsx("div",{className:"h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full animate-[progressBar_2s_ease-out_forwards]",children:e.jsx("style",{children:`
                    @keyframes progressBar {
                      from { width: 0%; }
                      to { width: 75%; }
                    }
                  `})})})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Performance Tips"}),e.jsx(w,{title:"Optimizing Animations",code:`/* ✅ GOOD - GPU accelerated properties */
@keyframes optimized {
  from {
    transform: translateX(0);    /* GPU accelerated */
    opacity: 0;                  /* GPU accelerated */
  }
  to {
    transform: translateX(100px);
    opacity: 1;
  }
}

/* ❌ BAD - Triggers layout recalculation */
@keyframes notOptimized {
  from {
    left: 0;           /* Triggers layout */
    width: 100px;      /* Triggers layout */
    margin-left: 0;    /* Triggers layout */
  }
  to {
    left: 100px;
    width: 200px;
    margin-left: 50px;
  }
}

/* Use will-change for complex animations */
.complex-animation {
  will-change: transform, opacity;
  /* Browser prepares for animation */
}

/* Remove will-change after animation */
.complex-animation.done {
  will-change: auto;
}

/* Prefer transform over position */
/* ✅ Good */ transform: translateX(100px);
/* ❌ Bad  */ left: 100px;

/* Prefer opacity over visibility */
/* ✅ Good */ opacity: 0;
/* ❌ Bad  */ visibility: hidden;`}),e.jsxs(G,{type:"warning",title:"Animation Performance",children:["Only animate properties that are GPU-accelerated for smooth 60fps animations:",e.jsxs("ul",{className:"mt-3 space-y-1",children:[e.jsxs("li",{children:["• ✅ ",e.jsx("strong",{children:"transform"})," - translate, rotate, scale, skew"]}),e.jsxs("li",{children:["• ✅ ",e.jsx("strong",{children:"opacity"})," - fading effects"]}),e.jsx("li",{children:"• ❌ Avoid animating: width, height, top, left, margin, padding"}),e.jsx("li",{children:"• ❌ Color animations are OK but less performant than transform/opacity"})]})]})]}),e.jsx(G,{type:"success",title:"Animation Best Practices",children:e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Use transform and opacity"})," - GPU accelerated, 60fps performance"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Keep animations subtle"})," - Don't distract from content"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Use appropriate duration"})," - 200-500ms for UI, longer for complex effects"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Respect prefers-reduced-motion"})," - Disable for accessibility"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Use animation-fill-mode: forwards"})," - Keep final state"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Name keyframes descriptively"})," - fadeIn, slideUp, not anim1"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Test on real devices"})," - Ensure smooth performance"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Avoid infinite animations on page load"})," - Can be annoying"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Use animations purposefully"})," - Enhance UX, don't just add motion"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Consider battery life"})," - Constant animations drain mobile batteries"]})]})})]})}function Vg(){return e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4",children:"CSS Variables (Custom Properties)"}),e.jsx("p",{className:"text-lg text-zinc-600 dark:text-zinc-400",children:"Use CSS custom properties (variables) to store and reuse values throughout your stylesheet for maintainable, themeable designs."})]}),e.jsx(G,{type:"info",title:"CSS Variables Overview",children:"CSS custom properties (variables) let you store values that can be reused throughout your stylesheet. Define variables with double-dash prefix (--variable-name), use with var() function. Variables cascade and inherit, enabling dynamic theming, responsive designs, and JavaScript manipulation. More powerful than preprocessor variables because they're live in the browser."}),e.jsxs("div",{className:"bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-950/30 dark:to-teal-950/30 border border-emerald-200 dark:border-emerald-800 rounded-xl p-6",children:[e.jsx("h3",{className:"text-xl font-semibold text-emerald-900 dark:text-emerald-300 mb-3",children:"Definition"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 leading-relaxed",children:[e.jsx("strong",{className:"text-emerald-700 dark:text-emerald-400",children:"CSS Custom Properties (Variables)"})," are named values that can be reused throughout CSS. Declared with ",e.jsx("code",{children:"--property-name: value"})," syntax and accessed with ",e.jsx("code",{children:"var(--property-name)"})," function. Unlike preprocessor variables (Sass, Less), CSS variables are ",e.jsx("strong",{children:"live"})," - they update in real-time, cascade through the DOM, can be changed with JavaScript, and support inheritance. Commonly defined in ",e.jsx("code",{children:":root"})," for global scope. Perfect for theming, design systems, responsive values, and dynamic styling."]})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Declaring CSS Variables"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Variables are declared with double-dash prefix (--) and can be scoped globally or locally."}),e.jsx(w,{title:"Variable Declaration Syntax",code:`/* Global variables in :root (recommended) */
:root {
  --primary-color: #3b82f6;
  --secondary-color: #10b981;
  --text-color: #1f2937;
  --spacing-unit: 8px;
  --border-radius: 8px;
  --font-size-base: 16px;
}

/* Scoped to specific element */
.card {
  --card-padding: 24px;
  --card-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

/* Variable names are case-sensitive */
:root {
  --primary-Color: blue;  /* Different from --primary-color */
}

/* Variables can contain any CSS value */
:root {
  --color: red;
  --size: 100px;
  --gradient: linear-gradient(to right, blue, purple);
  --shadow: 0 2px 4px rgba(0,0,0,0.1);
  --animation: spin 1s linear infinite;
  --font-stack: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
}

/* Numeric values for calculations */
:root {
  --spacing: 16;        /* Number without unit */
  --multiplier: 1.5;
}

/* Use with calc() */
.element {
  padding: calc(var(--spacing) * 1px);
  font-size: calc(var(--font-size-base) * var(--multiplier));
}`}),e.jsx(C,{title:"Variable Declaration Examples",children:e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsx("div",{className:"space-y-4",children:e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-2 text-zinc-700 dark:text-zinc-300",children:"Global Variables (:root)"}),e.jsxs("div",{className:"bg-zinc-100 dark:bg-zinc-800 p-4 rounded-lg",children:[e.jsx("style",{children:`
                    :root {
                      --demo-primary: #3b82f6;
                      --demo-secondary: #10b981;
                    }
                  `}),e.jsx("div",{style:{backgroundColor:"var(--demo-primary)",color:"white",padding:"12px",borderRadius:"8px",marginBottom:"8px"},children:"Primary Color"}),e.jsx("div",{style:{backgroundColor:"var(--demo-secondary)",color:"white",padding:"12px",borderRadius:"8px"},children:"Secondary Color"})]})]})}),e.jsx("div",{className:"space-y-4",children:e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-2 text-zinc-700 dark:text-zinc-300",children:"Local Variables (Scoped)"}),e.jsxs("div",{className:"bg-zinc-100 dark:bg-zinc-800 p-4 rounded-lg",style:{"--local-color":"#8b5cf6"},children:[e.jsx("style",{children:`
                    .local-demo {
                      --local-spacing: 16px;
                    }
                  `}),e.jsx("div",{className:"local-demo",style:{backgroundColor:"var(--local-color)",color:"white",padding:"var(--local-spacing)",borderRadius:"8px"},children:"Scoped Variable"})]})]})})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Using Variables with var()"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Access variable values using the var() function. Supports fallback values for undefined variables."}),e.jsx(w,{title:"var() Function Syntax",code:`/* Basic usage */
.element {
  color: var(--primary-color);
  padding: var(--spacing-unit);
  border-radius: var(--border-radius);
}

/* With fallback value (if variable undefined) */
.element {
  color: var(--text-color, #333);
  /* Uses --text-color if defined, otherwise #333 */
}

/* Nested fallbacks */
.element {
  color: var(--text-color, var(--fallback-color, black));
  /* Tries --text-color, then --fallback-color, then black */
}

/* In calc() expressions */
.element {
  width: calc(var(--container-width) - 40px);
  padding: calc(var(--base-spacing) * 2);
  font-size: calc(var(--font-size-base) * 1.5);
}

/* In gradients */
.gradient {
  background: linear-gradient(
    to right,
    var(--color-start),
    var(--color-end)
  );
}

/* In shorthand properties */
.box {
  margin: var(--spacing-md) var(--spacing-lg);
  border: var(--border-width) solid var(--border-color);
}

/* Multiple variables in one declaration */
.element {
  box-shadow: 
    var(--shadow-offset-x) 
    var(--shadow-offset-y) 
    var(--shadow-blur) 
    var(--shadow-color);
}`}),e.jsx(C,{title:"var() Function Examples",children:e.jsxs("div",{className:"space-y-6",children:[e.jsx("style",{children:`
              :root {
                --theme-primary: #3b82f6;
                --theme-spacing: 16px;
                --theme-radius: 12px;
                --theme-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
              }
            `}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Using Variables in Styles"}),e.jsx("div",{style:{backgroundColor:"var(--theme-primary)",color:"white",padding:"var(--theme-spacing)",borderRadius:"var(--theme-radius)",boxShadow:"var(--theme-shadow)",fontWeight:"bold"},children:"Styled with CSS Variables"})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"With Fallback Values"}),e.jsxs("div",{className:"grid grid-cols-2 gap-4",children:[e.jsx("div",{style:{backgroundColor:"var(--undefined-color, #10b981)",color:"white",padding:"12px",borderRadius:"8px",textAlign:"center"},children:"Fallback Works"}),e.jsx("div",{style:{padding:"var(--undefined-spacing, 12px)",backgroundColor:"#f3f4f6",borderRadius:"8px",textAlign:"center"},children:"Fallback Spacing"})]})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Variable Scope and Inheritance"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Variables follow CSS cascade and inheritance rules - they're inherited by child elements."}),e.jsx(w,{title:"Variable Scope Examples",code:`/* Global scope - available everywhere */
:root {
  --global-color: blue;
}

/* Component scope - only in .card and children */
.card {
  --card-bg: white;
  --card-padding: 20px;
  background: var(--card-bg);
  padding: var(--card-padding);
}

.card .title {
  /* Can access parent's variables */
  padding: var(--card-padding);
}

/* Overriding variables in child elements */
.card.featured {
  --card-bg: yellow;  /* Overrides parent value */
}

/* Inheritance example */
.parent {
  --text-size: 16px;
}

.child {
  font-size: var(--text-size);  /* Inherits from .parent */
}

/* Media query scoping */
:root {
  --container-width: 100%;
}

@media (min-width: 768px) {
  :root {
    --container-width: 750px;
  }
}

@media (min-width: 1024px) {
  :root {
    --container-width: 1000px;
  }
}

.container {
  width: var(--container-width);
  /* Automatically responsive! */
}`}),e.jsx(C,{title:"Scope and Inheritance Demo",children:e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-950/30 p-6 rounded-lg",style:{"--parent-color":"#3b82f6","--parent-spacing":"12px"},children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Parent Scope"}),e.jsx("div",{style:{backgroundColor:"var(--parent-color)",color:"white",padding:"var(--parent-spacing)",borderRadius:"8px",marginBottom:"8px"},children:"Parent (defines variables)"}),e.jsx("div",{style:{backgroundColor:"var(--parent-color)",color:"white",padding:"var(--parent-spacing)",borderRadius:"8px"},children:"Child (inherits variables)"})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-950/30 p-6 rounded-lg",style:{"--parent-color":"#10b981"},children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Overriding Variables"}),e.jsx("div",{style:{backgroundColor:"var(--parent-color)",color:"white",padding:"12px",borderRadius:"8px"},children:"Different color in this scope"})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Theming with Variables"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"CSS variables are perfect for creating theme systems. Change one variable to theme entire site."}),e.jsx(w,{title:"Theme System Pattern",code:`/* Define light theme (default) */
:root {
  --bg-primary: #ffffff;
  --bg-secondary: #f3f4f6;
  --text-primary: #1f2937;
  --text-secondary: #6b7280;
  --border-color: #e5e7eb;
  --accent-color: #3b82f6;
}

/* Dark theme override */
[data-theme="dark"] {
  --bg-primary: #1f2937;
  --bg-secondary: #111827;
  --text-primary: #f9fafb;
  --text-secondary: #d1d5db;
  --border-color: #374151;
  --accent-color: #60a5fa;
}

/* Use variables throughout */
body {
  background-color: var(--bg-primary);
  color: var(--text-primary);
}

.card {
  background-color: var(--bg-secondary);
  border: 1px solid var(--border-color);
  color: var(--text-primary);
}

.button {
  background-color: var(--accent-color);
  color: white;
}

/* Switch theme with JavaScript */
document.documentElement.setAttribute('data-theme', 'dark');

/* Multiple themes */
[data-theme="blue"] {
  --accent-color: #3b82f6;
}

[data-theme="green"] {
  --accent-color: #10b981;
}

[data-theme="purple"] {
  --accent-color: #8b5cf6;
}`}),e.jsx(C,{title:"Theme Switcher Demo",children:e.jsx("div",{className:"space-y-6",children:e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Multiple Color Themes"}),e.jsxs("div",{className:"grid grid-cols-3 gap-4",children:[e.jsx("div",{style:{"--theme-accent":"#3b82f6"},children:e.jsx("div",{style:{backgroundColor:"var(--theme-accent)",color:"white",padding:"16px",borderRadius:"8px",textAlign:"center",fontWeight:"bold"},children:"Blue Theme"})}),e.jsx("div",{style:{"--theme-accent":"#10b981"},children:e.jsx("div",{style:{backgroundColor:"var(--theme-accent)",color:"white",padding:"16px",borderRadius:"8px",textAlign:"center",fontWeight:"bold"},children:"Green Theme"})}),e.jsx("div",{style:{"--theme-accent":"#8b5cf6"},children:e.jsx("div",{style:{backgroundColor:"var(--theme-accent)",color:"white",padding:"16px",borderRadius:"8px",textAlign:"center",fontWeight:"bold"},children:"Purple Theme"})})]})]})})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Responsive Variables"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Change variable values at different breakpoints for responsive designs."}),e.jsx(w,{title:"Responsive Variable Pattern",code:`/* Mobile-first responsive variables */
:root {
  /* Mobile values */
  --container-padding: 16px;
  --font-size-heading: 24px;
  --grid-columns: 1;
  --spacing: 12px;
}

/* Tablet */
@media (min-width: 768px) {
  :root {
    --container-padding: 32px;
    --font-size-heading: 32px;
    --grid-columns: 2;
    --spacing: 16px;
  }
}

/* Desktop */
@media (min-width: 1024px) {
  :root {
    --container-padding: 48px;
    --font-size-heading: 48px;
    --grid-columns: 3;
    --spacing: 24px;
  }
}

/* Use responsive variables */
.container {
  padding: var(--container-padding);
}

h1 {
  font-size: var(--font-size-heading);
}

.grid {
  display: grid;
  grid-template-columns: repeat(var(--grid-columns), 1fr);
  gap: var(--spacing);
}

/* Fluid typography with clamp() and variables */
:root {
  --fluid-min: 16;
  --fluid-max: 24;
  --fluid-font-size: clamp(
    calc(var(--fluid-min) * 1px),
    calc(var(--fluid-min) * 1px + (var(--fluid-max) - var(--fluid-min)) * ((100vw - 320px) / (1200 - 320))),
    calc(var(--fluid-max) * 1px)
  );
}

body {
  font-size: var(--fluid-font-size);
}`}),e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-6",children:[e.jsx("h4",{className:"font-semibold text-blue-900 dark:text-blue-300 mb-3",children:"💡 Responsive Variables Tip"}),e.jsx("p",{className:"text-sm text-zinc-700 dark:text-zinc-300 mb-3",children:"Define variables at different breakpoints to create truly responsive designs. Change once in media query, affects everywhere used."}),e.jsx("p",{className:"text-xs text-blue-700 dark:text-blue-400",children:"Example: --container-width changes at breakpoints, automatically updating all containers."})]})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"JavaScript Integration"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"CSS variables can be read and modified with JavaScript for dynamic styling."}),e.jsx(w,{title:"JavaScript Variable Manipulation",code:`/* Get variable value */
const root = document.documentElement;
const primaryColor = getComputedStyle(root)
  .getPropertyValue('--primary-color');

console.log(primaryColor); // "#3b82f6"

/* Set variable value */
root.style.setProperty('--primary-color', '#10b981');

/* Remove variable */
root.style.removeProperty('--primary-color');

/* Set variable on specific element */
const card = document.querySelector('.card');
card.style.setProperty('--card-bg', 'lightblue');

/* Practical example: Dynamic theme */
function setThemeColor(color) {
  document.documentElement.style.setProperty('--accent-color', color);
}

setThemeColor('#8b5cf6'); // Change entire site accent color

/* Animation with variables */
let hue = 0;
setInterval(() => {
  hue = (hue + 1) % 360;
  document.documentElement.style.setProperty(
    '--dynamic-color',
    \`hsl(\${hue}, 70%, 50%)\`
  );
}, 50);

/* Responsive to user interaction */
document.addEventListener('mousemove', (e) => {
  const x = e.clientX / window.innerWidth;
  const y = e.clientY / window.innerHeight;
  
  document.documentElement.style.setProperty('--mouse-x', x);
  document.documentElement.style.setProperty('--mouse-y', y);
});

/* CSS can use these values */
.element {
  transform: translate(
    calc(var(--mouse-x) * 100px),
    calc(var(--mouse-y) * 100px)
  );
}`})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Practical Variable Patterns"}),e.jsx(C,{title:"Design System with Variables",children:e.jsxs("div",{className:"space-y-6",children:[e.jsx("style",{children:`
              :root {
                --ds-color-primary: #3b82f6;
                --ds-color-success: #10b981;
                --ds-color-warning: #f59e0b;
                --ds-color-danger: #ef4444;
                --ds-spacing-xs: 4px;
                --ds-spacing-sm: 8px;
                --ds-spacing-md: 16px;
                --ds-spacing-lg: 24px;
                --ds-radius-sm: 4px;
                --ds-radius-md: 8px;
                --ds-radius-lg: 12px;
              }
            `}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Color System"}),e.jsxs("div",{className:"grid grid-cols-4 gap-4",children:[e.jsx("div",{style:{backgroundColor:"var(--ds-color-primary)",color:"white",padding:"var(--ds-spacing-md)",borderRadius:"var(--ds-radius-md)",textAlign:"center",fontSize:"14px",fontWeight:"bold"},children:"Primary"}),e.jsx("div",{style:{backgroundColor:"var(--ds-color-success)",color:"white",padding:"var(--ds-spacing-md)",borderRadius:"var(--ds-radius-md)",textAlign:"center",fontSize:"14px",fontWeight:"bold"},children:"Success"}),e.jsx("div",{style:{backgroundColor:"var(--ds-color-warning)",color:"white",padding:"var(--ds-spacing-md)",borderRadius:"var(--ds-radius-md)",textAlign:"center",fontSize:"14px",fontWeight:"bold"},children:"Warning"}),e.jsx("div",{style:{backgroundColor:"var(--ds-color-danger)",color:"white",padding:"var(--ds-spacing-md)",borderRadius:"var(--ds-radius-md)",textAlign:"center",fontSize:"14px",fontWeight:"bold"},children:"Danger"})]})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Spacing System"}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("div",{style:{backgroundColor:"#3b82f6",height:"var(--ds-spacing-xs)",borderRadius:"var(--ds-radius-sm)"}}),e.jsx("div",{style:{backgroundColor:"#3b82f6",height:"var(--ds-spacing-sm)",borderRadius:"var(--ds-radius-sm)"}}),e.jsx("div",{style:{backgroundColor:"#3b82f6",height:"var(--ds-spacing-md)",borderRadius:"var(--ds-radius-sm)"}}),e.jsx("div",{style:{backgroundColor:"#3b82f6",height:"var(--ds-spacing-lg)",borderRadius:"var(--ds-radius-sm)"}})]})]})]})})]}),e.jsx(G,{type:"success",title:"CSS Variables Best Practices",children:e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Use descriptive names"})," - --primary-color not --color1"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Prefix for organization"})," - --theme-, --spacing-, --color-"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Define in :root"})," - Makes variables global and easy to find"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Group related variables"})," - Keep colors, spacing, etc. together"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Provide fallback values"})," - var(--color, blue) for safety"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Use for theming"})," - Perfect for light/dark mode switches"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Combine with calc()"})," - For computed values"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Document your variables"})," - Comment what each variable is for"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Use in design systems"})," - Maintain consistency across large projects"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Test browser support"})," - Supported in all modern browsers (IE not supported)"]})]})})]})}function $g(){return e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4",children:"CSS Functions"}),e.jsx("p",{className:"text-lg text-zinc-600 dark:text-zinc-400",children:"Use built-in CSS functions to perform calculations, manipulate values, and create dynamic, responsive designs."})]}),e.jsx(G,{type:"info",title:"CSS Functions Overview",children:"CSS functions are built-in utilities that process values and return results. Popular functions include calc() for calculations, min/max/clamp() for responsive sizing, var() for variables, and color functions like rgb() and hsl(). Functions make CSS more powerful and maintainable by enabling dynamic values."}),e.jsxs("div",{className:"bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-950/30 dark:to-red-950/30 border border-orange-200 dark:border-orange-800 rounded-xl p-6",children:[e.jsx("h3",{className:"text-xl font-semibold text-orange-900 dark:text-orange-300 mb-3",children:"Definition"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 leading-relaxed",children:[e.jsx("strong",{className:"text-orange-700 dark:text-orange-400",children:"CSS Functions"})," are built-in utilities that process input values and return computed results. Key math functions include: ",e.jsx("strong",{children:"calc()"})," (perform calculations mixing units),",e.jsx("strong",{children:"min()"})," (return smallest value), ",e.jsx("strong",{children:"max()"})," (return largest value), and ",e.jsx("strong",{children:"clamp()"})," (constrain between min/max). Other categories include color functions (rgb, hsl), transform functions (rotate, scale), filter functions (blur, brightness), and value functions (var, attr). Functions enable responsive designs, dynamic calculations, and maintainable CSS."]})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"calc() Function"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Perform mathematical calculations with mixed units. Perfect for responsive layouts and dynamic sizing."}),e.jsx(w,{title:"calc() Syntax and Examples",code:`/* Basic arithmetic operations */
.element {
  width: calc(100% - 80px);        /* Subtraction */
  height: calc(100vh - 60px);      /* Viewport units */
  padding: calc(1rem + 10px);      /* Addition */
  margin: calc(20px * 2);          /* Multiplication */
  font-size: calc(16px / 2);       /* Division */
}

/* Mixing different units */
.container {
  width: calc(100vw - 2rem - 40px);
  padding: calc(2em + 20px);
  height: calc(100% - 5rem);
}

/* With CSS variables */
.box {
  --base-size: 100px;
  --multiplier: 1.5;
  width: calc(var(--base-size) * var(--multiplier));
}

/* Common patterns */

/* Full width minus fixed sidebars */
.main-content {
  width: calc(100% - 300px);  /* Sidebar width */
}

/* Equal columns with gaps */
.column {
  width: calc(33.333% - 20px);  /* 3 columns with gap */
}

/* Responsive with variable spacing */
.responsive {
  width: calc(100% - var(--spacing) * 2);
  padding: calc(var(--base-padding) + 1rem);
}

/* Negative values */
.negative {
  margin-left: calc(-100px);
  transform: translateX(calc(-50% - 20px));
}

/* Nested calc() */
.nested {
  width: calc(100% - calc(2rem + 40px));
}

/* Operator spacing (required!) */
/* ✅ Correct */ calc(100% - 20px)
/* ❌ Wrong   */ calc(100%-20px)
/* Spaces required around + and - */`}),e.jsx(C,{title:"calc() Demonstrations",children:e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"100% minus fixed pixels"}),e.jsx("div",{className:"bg-blue-500 text-white p-4 rounded-lg text-center font-bold",style:{width:"calc(100% - 100px)"},children:"width: calc(100% - 100px)"})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Equal columns with gaps"}),e.jsxs("div",{className:"flex gap-4",children:[e.jsx("div",{className:"bg-green-500 text-white p-4 rounded-lg text-center font-bold",style:{width:"calc(50% - 8px)"},children:"50% - 8px"}),e.jsx("div",{className:"bg-purple-500 text-white p-4 rounded-lg text-center font-bold",style:{width:"calc(50% - 8px)"},children:"50% - 8px"})]})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Three columns"}),e.jsx("div",{className:"flex gap-4",children:[1,2,3].map(i=>e.jsx("div",{className:"bg-orange-500 text-white p-4 rounded-lg text-center font-bold",style:{width:"calc(33.333% - 11px)"},children:"33.3%"},i))})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"With CSS variables"}),e.jsx("div",{style:{"--box-size":"150px"},children:e.jsx("div",{className:"bg-pink-500 text-white p-4 rounded-lg text-center font-bold inline-block",style:{width:"calc(var(--box-size) + 50px)",height:"calc(var(--box-size) / 2)"},children:"calc(var(--box-size) + 50px)"})})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"min() Function"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Returns the smallest value from a list of comma-separated values. Perfect for setting maximum sizes."}),e.jsx(w,{title:"min() Syntax and Usage",code:`/* Basic syntax */
.element {
  width: min(500px, 100%);
  /* Uses 500px OR 100%, whichever is smaller */
}

/* Responsive container without media queries */
.container {
  width: min(1200px, 100%);
  /* Max width 1200px, but shrinks to 100% on smaller screens */
  padding: min(5%, 40px);
  /* Max 40px padding, but scales down with viewport */
}

/* Multiple values */
.box {
  width: min(300px, 50%, 90vw);
  /* Picks the smallest of the three */
}

/* With calc() */
.responsive {
  width: min(800px, calc(100% - 40px));
  font-size: min(5vw, 32px);
}

/* Practical examples */

/* Responsive max width */
.content {
  max-width: min(65ch, 90%);
  /* Readable line length, max 65 characters or 90% */
}

/* Responsive padding */
.section {
  padding: min(10vw, 80px);
  /* Scales with viewport but never exceeds 80px */
}

/* Image sizing */
img {
  width: min(600px, 100%);
  /* Never larger than 600px, responsive below that */
}

/* Font sizing */
h1 {
  font-size: min(10vw, 72px);
  /* Fluid but capped at 72px */
}`}),e.jsx(C,{title:"min() Examples",children:e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"min(500px, 100%) - Responsive max width"}),e.jsx("div",{className:"bg-blue-500 text-white p-6 rounded-lg text-center font-bold",style:{width:"min(500px, 100%)"},children:"Never wider than 500px"}),e.jsx("p",{className:"text-xs text-zinc-600 dark:text-zinc-400 mt-2",children:"Resize window: stays at 100% until it would exceed 500px"})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"min(5vw, 32px) - Fluid font with max size"}),e.jsx("div",{className:"bg-green-500 text-white p-6 rounded-lg text-center font-bold",style:{fontSize:"min(5vw, 32px)"},children:"Responsive Text Size"}),e.jsx("p",{className:"text-xs text-zinc-600 dark:text-zinc-400 mt-2",children:"Font scales with viewport but never exceeds 32px"})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"max() Function"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Returns the largest value from a list of comma-separated values. Perfect for setting minimum sizes."}),e.jsx(w,{title:"max() Syntax and Usage",code:`/* Basic syntax */
.element {
  width: max(300px, 50%);
  /* Uses 300px OR 50%, whichever is larger */
}

/* Responsive minimum sizes */
.button {
  min-width: max(120px, 20%);
  /* At least 120px, but can grow with viewport */
  padding: max(12px, 1vw);
  /* Padding scales but never below 12px */
}

/* Multiple values */
.box {
  height: max(200px, 30vh, 50%);
  /* Picks the largest of the three */
}

/* With calc() */
.container {
  width: max(400px, calc(50% - 40px));
  font-size: max(14px, 1.5vw);
}

/* Practical examples */

/* Minimum touch target size (accessibility) */
.touch-target {
  min-width: max(44px, 3rem);
  min-height: max(44px, 3rem);
  /* Ensures minimum 44px for touch */
}

/* Readable text */
.text {
  font-size: max(16px, 1rem);
  /* Never smaller than 16px (accessibility) */
}

/* Responsive columns */
.grid {
  grid-template-columns: repeat(auto-fit, minmax(max(200px, 20%), 1fr));
  /* Columns at least 200px or 20% of container */
}

/* Spacing */
.section {
  padding: max(20px, 5vw);
  /* Scales up but never below 20px */
}`}),e.jsx(C,{title:"max() Examples",children:e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"max(300px, 50%) - Responsive min width"}),e.jsx("div",{className:"bg-purple-500 text-white p-6 rounded-lg text-center font-bold",style:{width:"max(300px, 50%)"},children:"Never narrower than 300px"}),e.jsx("p",{className:"text-xs text-zinc-600 dark:text-zinc-400 mt-2",children:"Resize window: stays at 50% but never goes below 300px"})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"max(16px, 1vw) - Minimum font size"}),e.jsx("div",{className:"bg-orange-500 text-white p-6 rounded-lg text-center font-bold",style:{fontSize:"max(16px, 1vw)"},children:"Always Readable (min 16px)"}),e.jsx("p",{className:"text-xs text-zinc-600 dark:text-zinc-400 mt-2",children:"Font scales with viewport but never below 16px"})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"clamp() Function"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Constrains a value between a minimum and maximum. The most powerful responsive sizing function."}),e.jsx(w,{title:"clamp() Syntax and Usage",code:`/* Syntax: clamp(MIN, PREFERRED, MAX) */
.element {
  font-size: clamp(16px, 5vw, 32px);
  /* Min: 16px, Preferred: 5vw, Max: 32px */
}

/* How it works */
.explanation {
  width: clamp(300px, 50%, 800px);
  /* 
    If 50% < 300px: use 300px (minimum)
    If 300px < 50% < 800px: use 50% (preferred, fluid)
    If 50% > 800px: use 800px (maximum)
  */
}

/* Fluid typography (most common use) */
h1 {
  font-size: clamp(24px, 5vw, 72px);
  /* Scales from 24px to 72px based on viewport */
}

body {
  font-size: clamp(16px, 1vw + 0.5rem, 20px);
  /* Fluid body text that stays readable */
}

/* Responsive spacing */
.section {
  padding: clamp(20px, 5vw, 80px);
  margin-bottom: clamp(40px, 8vh, 120px);
}

/* Container widths */
.container {
  width: clamp(320px, 90%, 1200px);
  /* Responsive container with min/max */
}

/* With calc() */
.advanced {
  font-size: clamp(
    1rem,
    calc(1rem + 2vw),
    3rem
  );
}

/* Perfect line-height scaling */
p {
  font-size: clamp(16px, 1.125vw, 20px);
  line-height: clamp(1.5, 1.4 + 0.3vw, 1.8);
}

/* Practical formula for fluid typography */
/* clamp(MIN, MIN + (MAX - MIN) * viewport-factor, MAX) */
.fluid-heading {
  font-size: clamp(
    2rem,                          /* 32px minimum */
    2rem + 2 * ((100vw - 20rem) / 60),  /* Fluid middle */
    4rem                           /* 64px maximum */
  );
}`}),e.jsx(C,{title:"clamp() Demonstrations",children:e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"clamp(24px, 5vw, 72px) - Fluid heading"}),e.jsx("div",{className:"bg-gradient-to-r from-blue-500 to-purple-500 text-white p-8 rounded-lg text-center font-bold",style:{fontSize:"clamp(24px, 5vw, 72px)"},children:"Fluid Typography"}),e.jsx("p",{className:"text-xs text-zinc-600 dark:text-zinc-400 mt-2",children:"Resize window: text scales smoothly between 24px and 72px"})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"clamp(16px, 2vw, 24px) - Body text"}),e.jsx("div",{className:"bg-green-500 text-white p-6 rounded-lg",style:{fontSize:"clamp(16px, 2vw, 24px)"},children:"This body text stays readable at all viewport sizes. It scales smoothly from 16px minimum to 24px maximum based on viewport width, providing optimal reading experience across devices."})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"clamp(20px, 5vw, 80px) - Padding"}),e.jsx("div",{className:"bg-orange-500 text-white rounded-lg",style:{padding:"clamp(20px, 5vw, 80px)"},children:e.jsx("div",{className:"bg-orange-600 p-4 rounded-lg text-center font-bold",children:"Responsive Padding"})}),e.jsx("p",{className:"text-xs text-zinc-600 dark:text-zinc-400 mt-2",children:"Padding scales from 20px to 80px based on viewport"})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"clamp(300px, 50%, 800px) - Width"}),e.jsx("div",{className:"bg-pink-500 text-white p-6 rounded-lg text-center font-bold mx-auto",style:{width:"clamp(300px, 50%, 800px)"},children:"Fluid Container Width"}),e.jsx("p",{className:"text-xs text-zinc-600 dark:text-zinc-400 mt-2",children:"Container is 50% width but constrained between 300px-800px"})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Comparing min, max, and clamp"}),e.jsxs("div",{className:"grid md:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-6",children:[e.jsx("h4",{className:"font-semibold text-blue-900 dark:text-blue-300 mb-3",children:"min()"}),e.jsxs("p",{className:"text-sm text-zinc-700 dark:text-zinc-300 mb-3",children:["Sets ",e.jsx("strong",{children:"maximum"})," size"]}),e.jsx("code",{className:"text-xs bg-blue-100 dark:bg-blue-900 px-2 py-1 rounded block mb-2",children:"width: min(500px, 100%)"}),e.jsx("p",{className:"text-xs text-zinc-600 dark:text-zinc-400",children:'"Never wider than 500px"'})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-lg p-6",children:[e.jsx("h4",{className:"font-semibold text-green-900 dark:text-green-300 mb-3",children:"max()"}),e.jsxs("p",{className:"text-sm text-zinc-700 dark:text-zinc-300 mb-3",children:["Sets ",e.jsx("strong",{children:"minimum"})," size"]}),e.jsx("code",{className:"text-xs bg-green-100 dark:bg-green-900 px-2 py-1 rounded block mb-2",children:"width: max(300px, 50%)"}),e.jsx("p",{className:"text-xs text-zinc-600 dark:text-zinc-400",children:'"Never narrower than 300px"'})]}),e.jsxs("div",{className:"bg-purple-50 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-800 rounded-lg p-6",children:[e.jsx("h4",{className:"font-semibold text-purple-900 dark:text-purple-300 mb-3",children:"clamp()"}),e.jsxs("p",{className:"text-sm text-zinc-700 dark:text-zinc-300 mb-3",children:["Sets ",e.jsx("strong",{children:"min & max"})]}),e.jsx("code",{className:"text-xs bg-purple-100 dark:bg-purple-900 px-2 py-1 rounded block mb-2",children:"width: clamp(300px, 50%, 800px)"}),e.jsx("p",{className:"text-xs text-zinc-600 dark:text-zinc-400",children:'"Between 300px-800px"'})]})]}),e.jsxs("div",{className:"mt-6 bg-zinc-100 dark:bg-zinc-800 p-6 rounded-lg",children:[e.jsx("h4",{className:"font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"When to Use Each:"}),e.jsxs("ul",{className:"space-y-2 text-sm text-zinc-700 dark:text-zinc-300",children:[e.jsxs("li",{children:["• ",e.jsx("strong",{children:"min()"})," - When you want a maximum size (responsive max-width)"]}),e.jsxs("li",{children:["• ",e.jsx("strong",{children:"max()"})," - When you want a minimum size (accessible font sizes)"]}),e.jsxs("li",{children:["• ",e.jsx("strong",{children:"clamp()"})," - When you want both min and max (fluid typography, spacing)"]})]})]})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Other Useful Functions"}),e.jsx(w,{title:"Additional CSS Functions",code:`/* var() - CSS Variables */
.element {
  color: var(--primary-color, blue);
  /* Use variable, fallback to blue */
}

/* attr() - Use HTML attribute values */
.tooltip::after {
  content: attr(data-tooltip);
  /* Use data-tooltip attribute value */
}

/* url() - Link to resources */
.background {
  background-image: url('image.jpg');
}

/* rgb() / rgba() - Colors */
.color {
  color: rgb(59, 130, 246);
  background: rgba(59, 130, 246, 0.5);
}

/* hsl() / hsla() - Colors (Hue, Saturation, Lightness) */
.hsl-color {
  color: hsl(217, 91%, 60%);
  background: hsla(217, 91%, 60%, 0.5);
}

/* Color functions (modern) */
.modern-color {
  color: color-mix(in srgb, blue 50%, red);
  /* Mix two colors */
}

/* abs() - Absolute value */
.absolute {
  width: abs(-100px);  /* 100px */
}

/* round() - Rounding */
.rounded {
  width: round(100.7px);  /* 101px */
}

/* sin/cos/tan - Trigonometry */
.trig {
  transform: rotate(calc(sin(45) * 1deg));
}

/* Transform functions */
.transform {
  transform: 
    translateX(50px)
    rotate(45deg)
    scale(1.5)
    skew(10deg);
}

/* Filter functions */
.filtered {
  filter: 
    blur(5px)
    brightness(1.2)
    contrast(1.5)
    grayscale(50%);
}`})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Practical Function Combinations"}),e.jsx(C,{title:"Real-World Function Usage",children:e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Fluid Container System"}),e.jsxs("div",{className:"bg-gradient-to-r from-blue-500 to-purple-500 text-white p-6 rounded-lg mx-auto",style:{width:"clamp(320px, 90%, 1200px)",padding:"clamp(20px, 5vw, 60px)"},children:[e.jsx("div",{className:"text-center font-bold",style:{fontSize:"clamp(20px, 3vw, 36px)"},children:"Fully Responsive Container"}),e.jsx("p",{className:"mt-2 text-center opacity-90",style:{fontSize:"clamp(14px, 1.5vw, 18px)"},children:"Width, padding, and text all scale smoothly"})]})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Responsive Card Grid"}),e.jsx("div",{className:"grid gap-4",style:{gridTemplateColumns:"repeat(auto-fit, minmax(min(250px, 100%), 1fr))"},children:[1,2,3].map(i=>e.jsxs("div",{className:"bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg overflow-hidden",children:[e.jsx("div",{className:"h-32 bg-gradient-to-br from-green-400 to-blue-500"}),e.jsxs("div",{style:{padding:"clamp(12px, 3vw, 24px)"},children:[e.jsxs("h5",{className:"font-bold mb-2 dark:text-zinc-100",style:{fontSize:"clamp(16px, 2vw, 20px)"},children:["Card ",i]}),e.jsx("p",{className:"text-zinc-600 dark:text-zinc-400",style:{fontSize:"clamp(14px, 1.5vw, 16px)"},children:"Fully fluid card design"})]})]},i))})]})]})})]}),e.jsx(G,{type:"success",title:"CSS Functions Best Practices",children:e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Use clamp() for fluid typography"})," - Best for responsive text sizing"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Use calc() with variables"})," - Dynamic calculations with maintainable values"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Add spaces around + and -"})," - Required in calc() for proper parsing"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Use min() for max-width"})," - Replaces max-width in many cases"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Use max() for min-width"})," - Ensures minimum sizes (accessibility)"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Combine functions"})," - clamp(min(), calc(), max()) for complex logic"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Test in real browsers"})," - Some functions have different support levels"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Provide fallbacks"})," - For older browsers that don't support functions"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Use functions for maintainability"})," - Easier to update than magic numbers"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Document complex calculations"})," - Add comments explaining the math"]})]})})]})}function Gg(){return e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4",children:"CSS Filters"}),e.jsx("p",{className:"text-lg text-zinc-600 dark:text-zinc-400",children:"Apply graphical effects like blur, brightness, contrast, saturation, and more to transform the appearance of elements with GPU-accelerated filters."})]}),e.jsx(G,{type:"info",title:"Filters Overview",children:"CSS filters apply visual effects to elements using GPU acceleration. The filter property accepts functions like blur(), brightness(), contrast(), grayscale(), and more. Filters can be combined, are hardware-accelerated for smooth performance, and work on images, backgrounds, and entire elements including their children."}),e.jsxs("div",{className:"bg-gradient-to-r from-cyan-50 to-sky-50 dark:from-cyan-950/30 dark:to-sky-950/30 border border-cyan-200 dark:border-cyan-800 rounded-xl p-6",children:[e.jsx("h3",{className:"text-xl font-semibold text-cyan-900 dark:text-cyan-300 mb-3",children:"Definition"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 leading-relaxed",children:[e.jsx("strong",{className:"text-cyan-700 dark:text-cyan-400",children:"CSS Filters"})," apply graphical effects to elements using the ",e.jsx("strong",{children:"filter"})," property. Available filter functions include: ",e.jsx("strong",{children:"blur()"})," (Gaussian blur), ",e.jsx("strong",{children:"brightness()"})," (lightness),",e.jsx("strong",{children:"contrast()"})," (color intensity), ",e.jsx("strong",{children:"grayscale()"})," (remove color), ",e.jsx("strong",{children:"saturate()"})," (color intensity),",e.jsx("strong",{children:"hue-rotate()"})," (color shifting), ",e.jsx("strong",{children:"invert()"})," (negative), ",e.jsx("strong",{children:"opacity()"})," (transparency),",e.jsx("strong",{children:"sepia()"})," (warm tone), ",e.jsx("strong",{children:"drop-shadow()"})," (shadow), and ",e.jsx("strong",{children:"url()"})," (SVG filters). Multiple filters can be combined. Filters are GPU-accelerated and affect the entire element including descendants."]})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"1. blur()"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Applies Gaussian blur to the element. Takes length value (px, rem, em). Larger values create more blur."}),e.jsx(w,{title:"blur() Filter Examples",code:`/* Basic blur */
.blur-light {
  filter: blur(2px);
  /* Slight blur */
}

.blur-medium {
  filter: blur(5px);
  /* Medium blur */
}

.blur-heavy {
  filter: blur(10px);
  /* Heavy blur */
}

/* Blur on hover (image galleries) */
.card:hover img {
  filter: blur(3px);
  transition: filter 0.3s;
}

/* Background blur (frosted glass effect) */
.glass-effect {
  backdrop-filter: blur(10px);
  background: rgba(255, 255, 255, 0.1);
  /* Blurs content behind element */
}

/* Blur overlay */
.modal-backdrop {
  filter: blur(8px);
  /* Blurs page content behind modal */
}

/* Common values */
/* blur(0) - No blur (default) */
/* blur(1px-3px) - Subtle blur */
/* blur(5px-10px) - Medium blur */
/* blur(15px+) - Heavy blur */

/* Performance note: blur is GPU-accelerated */`}),e.jsx(C,{title:"blur() Demonstrations",children:e.jsx("div",{className:"grid grid-cols-2 md:grid-cols-4 gap-4",children:[{blur:0,label:"No Blur"},{blur:2,label:"blur(2px)"},{blur:5,label:"blur(5px)"},{blur:10,label:"blur(10px)"}].map(({blur:i,label:l})=>e.jsxs("div",{className:"text-center",children:[e.jsx("div",{className:"bg-gradient-to-br from-blue-500 to-purple-500 text-white p-6 mb-2 rounded-lg font-bold",style:{filter:`blur(${i}px)`},children:"Filter"}),e.jsx("p",{className:"text-sm text-zinc-600 dark:text-zinc-400",children:l})]},i))})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"2. brightness()"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Adjusts brightness. Values: 0 (black), 1 (original), >1 (brighter). Accepts number or percentage."}),e.jsx(w,{title:"brightness() Filter Examples",code:`/* Brightness values */
.darken {
  filter: brightness(0.5);
  /* 50% darker */
}

.normal {
  filter: brightness(1);
  /* Original brightness (default) */
}

.brighten {
  filter: brightness(1.5);
  /* 50% brighter */
}

.very-bright {
  filter: brightness(2);
  /* 2x brightness */
}

/* Percentage syntax */
.dark {
  filter: brightness(50%);
  /* Same as brightness(0.5) */
}

/* Hover effects */
.image:hover {
  filter: brightness(1.2);
  transition: filter 0.3s;
  /* Brighten on hover */
}

/* Darken backgrounds */
.overlay {
  filter: brightness(0.3);
  /* Darken 70% */
}

/* Common patterns */
/* brightness(0) - Completely black */
/* brightness(0.5) - 50% darker */
/* brightness(1) - Original (default) */
/* brightness(1.5) - 50% brighter */
/* brightness(2) - 100% brighter */

/* Combine with other effects */
.card:hover {
  filter: brightness(1.1) contrast(1.1);
}`}),e.jsx(C,{title:"brightness() Demonstrations",children:e.jsx("div",{className:"grid grid-cols-2 md:grid-cols-5 gap-4",children:[.3,.6,1,1.5,2].map(i=>e.jsxs("div",{className:"text-center",children:[e.jsxs("div",{className:"bg-gradient-to-br from-green-500 to-blue-500 text-white p-6 mb-2 rounded-lg font-bold",style:{filter:`brightness(${i})`},children:[i,"x"]}),e.jsxs("p",{className:"text-sm text-zinc-600 dark:text-zinc-400",children:["brightness(",i,")"]})]},i))})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"3. contrast()"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Adjusts color contrast. Values: 0 (gray), 1 (original), >1 (more contrast)."}),e.jsx(w,{title:"contrast() Filter Examples",code:`/* Contrast values */
.low-contrast {
  filter: contrast(0.5);
  /* 50% less contrast */
}

.normal {
  filter: contrast(1);
  /* Original contrast (default) */
}

.high-contrast {
  filter: contrast(1.5);
  /* 50% more contrast */
}

.very-high-contrast {
  filter: contrast(2);
  /* Double contrast */
}

/* Accessibility - high contrast mode */
@media (prefers-contrast: high) {
  img {
    filter: contrast(1.2);
  }
}

/* Image enhancement */
.photo {
  filter: contrast(1.1) brightness(1.05);
  /* Slightly enhance photos */
}

/* Hover states */
.thumbnail:hover {
  filter: contrast(1.3);
  transition: filter 0.3s;
}

/* Common values */
/* contrast(0) - Completely gray */
/* contrast(0.5) - Low contrast */
/* contrast(1) - Original (default) */
/* contrast(1.5) - High contrast */
/* contrast(2+) - Very high contrast */`}),e.jsx(C,{title:"contrast() Demonstrations",children:e.jsx("div",{className:"grid grid-cols-2 md:grid-cols-5 gap-4",children:[.3,.6,1,1.5,2].map(i=>e.jsxs("div",{className:"text-center",children:[e.jsxs("div",{className:"bg-gradient-to-br from-orange-500 to-pink-500 text-white p-6 mb-2 rounded-lg font-bold",style:{filter:`contrast(${i})`},children:[i,"x"]}),e.jsxs("p",{className:"text-sm text-zinc-600 dark:text-zinc-400",children:["contrast(",i,")"]})]},i))})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"4. grayscale()"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Converts element to grayscale. Values: 0 (full color), 1 or 100% (fully grayscale)."}),e.jsx(w,{title:"grayscale() Filter Examples",code:`/* Grayscale values */
.color {
  filter: grayscale(0);
  /* Full color (default) */
}

.partial-gray {
  filter: grayscale(0.5);
  /* 50% grayscale */
}

.grayscale {
  filter: grayscale(1);
  /* Fully grayscale */
}

/* Percentage syntax */
.gray {
  filter: grayscale(100%);
  /* Same as grayscale(1) */
}

/* Hover effects - color on hover */
.photo {
  filter: grayscale(1);
  transition: filter 0.3s;
}

.photo:hover {
  filter: grayscale(0);
  /* Restore color on hover */
}

/* Disabled state */
button:disabled {
  filter: grayscale(1) opacity(0.6);
  cursor: not-allowed;
}

/* Image galleries */
.gallery img {
  filter: grayscale(100%);
}

.gallery img:hover {
  filter: grayscale(0);
}

/* Inactive tabs */
.tab:not(.active) {
  filter: grayscale(1);
  opacity: 0.7;
}`}),e.jsxs(C,{title:"grayscale() Demonstrations",children:[e.jsx("div",{className:"grid grid-cols-2 md:grid-cols-4 gap-4",children:[0,.33,.66,1].map(i=>e.jsxs("div",{className:"text-center",children:[e.jsx("div",{className:"bg-gradient-to-br from-pink-500 via-purple-500 to-blue-500 text-white p-6 mb-2 rounded-lg font-bold",style:{filter:`grayscale(${i})`},children:"Color"}),e.jsxs("p",{className:"text-sm text-zinc-600 dark:text-zinc-400",children:["grayscale(",i,")"]})]},i))}),e.jsxs("div",{className:"mt-6",children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Hover to restore color:"}),e.jsx("div",{className:"grid grid-cols-3 gap-4",children:["blue","green","purple"].map(i=>e.jsx("div",{className:`bg-${i}-500 text-white p-6 rounded-lg font-bold text-center transition-all duration-300 cursor-pointer`,style:{filter:"grayscale(1)"},onMouseEnter:l=>l.currentTarget.style.filter="grayscale(0)",onMouseLeave:l=>l.currentTarget.style.filter="grayscale(1)",children:"Hover Me"},i))})]})]})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"5. saturate()"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Adjusts color saturation. Values: 0 (completely unsaturated), 1 (original), >1 (oversaturated)."}),e.jsx(w,{title:"saturate() Filter Examples",code:`/* Saturation values */
.desaturated {
  filter: saturate(0);
  /* No color saturation (grayscale) */
}

.low-saturation {
  filter: saturate(0.5);
  /* 50% less saturated */
}

.normal {
  filter: saturate(1);
  /* Original saturation (default) */
}

.vibrant {
  filter: saturate(1.5);
  /* 50% more saturated */
}

.super-saturated {
  filter: saturate(2);
  /* Double saturation - very vibrant */
}

/* Enhance images */
.photo {
  filter: saturate(1.2);
  /* Slightly boost colors */
}

/* Muted aesthetic */
.muted-design {
  filter: saturate(0.7);
  /* Reduce color intensity */
}

/* Hover effect */
.card {
  filter: saturate(0.8);
  transition: filter 0.3s;
}

.card:hover {
  filter: saturate(1.2);
  /* Boost colors on hover */
}`}),e.jsx(C,{title:"saturate() Demonstrations",children:e.jsx("div",{className:"grid grid-cols-2 md:grid-cols-5 gap-4",children:[0,.5,1,1.5,2.5].map(i=>e.jsxs("div",{className:"text-center",children:[e.jsxs("div",{className:"bg-gradient-to-br from-red-500 via-yellow-500 to-green-500 text-white p-6 mb-2 rounded-lg font-bold",style:{filter:`saturate(${i})`},children:[i,"x"]}),e.jsxs("p",{className:"text-sm text-zinc-600 dark:text-zinc-400",children:["saturate(",i,")"]})]},i))})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"6. hue-rotate()"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Rotates hue around the color wheel. Takes angle value (deg, rad, turn). 0deg to 360deg."}),e.jsx(w,{title:"hue-rotate() Filter Examples",code:`/* Hue rotation values */
.original {
  filter: hue-rotate(0deg);
  /* No rotation (default) */
}

.rotate-90 {
  filter: hue-rotate(90deg);
  /* Rotate 90 degrees */
}

.rotate-180 {
  filter: hue-rotate(180deg);
  /* Rotate 180 degrees (complementary color) */
}

.rotate-270 {
  filter: hue-rotate(270deg);
  /* Rotate 270 degrees */
}

/* Full rotation */
.full-rotation {
  filter: hue-rotate(360deg);
  /* Same as 0deg */
}

/* Negative values */
.rotate-negative {
  filter: hue-rotate(-90deg);
  /* Rotate backwards */
}

/* Other units */
.rotate-rad {
  filter: hue-rotate(3.14rad);
  /* Radians */
}

.rotate-turn {
  filter: hue-rotate(0.5turn);
  /* Turn (0.5 = 180deg) */
}

/* Color theme variations */
.theme-variant {
  filter: hue-rotate(30deg);
  /* Shift entire element's colors */
}

/* Animation */
@keyframes rainbow {
  from { filter: hue-rotate(0deg); }
  to { filter: hue-rotate(360deg); }
}

.rainbow-animation {
  animation: rainbow 3s linear infinite;
}`}),e.jsxs(C,{title:"hue-rotate() Demonstrations",children:[e.jsx("div",{className:"grid grid-cols-2 md:grid-cols-4 gap-4",children:[0,90,180,270].map(i=>e.jsxs("div",{className:"text-center",children:[e.jsxs("div",{className:"bg-gradient-to-br from-blue-500 to-purple-500 text-white p-6 mb-2 rounded-lg font-bold",style:{filter:`hue-rotate(${i}deg)`},children:[i,"°"]}),e.jsxs("p",{className:"text-sm text-zinc-600 dark:text-zinc-400",children:["hue-rotate(",i,"deg)"]})]},i))}),e.jsxs("div",{className:"mt-6",children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Continuous rotation:"}),e.jsxs("div",{className:"bg-gradient-to-r from-red-500 via-yellow-500 via-green-500 via-blue-500 to-purple-500 text-white p-8 rounded-lg font-bold text-center text-2xl",style:{animation:"rainbow-spin 5s linear infinite"},children:[e.jsx("style",{children:`
                @keyframes rainbow-spin {
                  from { filter: hue-rotate(0deg); }
                  to { filter: hue-rotate(360deg); }
                }
              `}),"Rainbow Animation"]})]})]})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"7. invert()"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Inverts colors (negative effect). Values: 0 (original), 1 or 100% (fully inverted)."}),e.jsx(w,{title:"invert() Filter Examples",code:`/* Invert values */
.original {
  filter: invert(0);
  /* Original colors (default) */
}

.partial-invert {
  filter: invert(0.5);
  /* 50% inverted */
}

.inverted {
  filter: invert(1);
  /* Fully inverted (negative) */
}

/* Percentage syntax */
.negative {
  filter: invert(100%);
  /* Same as invert(1) */
}

/* Dark mode toggle (quick hack) */
body.dark-mode {
  filter: invert(1) hue-rotate(180deg);
  /* Invert everything for dark mode */
}

/* Invert icons */
.icon-dark-bg {
  filter: invert(1);
  /* White icons on dark backgrounds */
}

/* Hover effect */
.logo:hover {
  filter: invert(1);
  transition: filter 0.3s;
}

/* Common use cases */
/* - Create negative images */
/* - Quickly invert UI colors */
/* - Toggle dark/light themes */
/* - Invert logos/icons for contrast */`}),e.jsxs(C,{title:"invert() Demonstrations",children:[e.jsx("div",{className:"grid grid-cols-2 md:grid-cols-4 gap-4",children:[0,.33,.66,1].map(i=>e.jsxs("div",{className:"text-center",children:[e.jsx("div",{className:"bg-gradient-to-br from-blue-500 via-green-500 to-yellow-500 text-white p-6 mb-2 rounded-lg font-bold",style:{filter:`invert(${i})`},children:"Invert"}),e.jsxs("p",{className:"text-sm text-zinc-600 dark:text-zinc-400",children:["invert(",i,")"]})]},i))}),e.jsxs("div",{className:"mt-6 grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-white dark:bg-zinc-800 p-6 rounded-lg border border-zinc-200 dark:border-zinc-700",children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Original"}),e.jsx("div",{className:"bg-blue-600 text-white p-4 rounded-lg text-center font-bold",children:"Blue Text"})]}),e.jsxs("div",{className:"bg-white dark:bg-zinc-800 p-6 rounded-lg border border-zinc-200 dark:border-zinc-700",children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Inverted"}),e.jsx("div",{className:"bg-blue-600 text-white p-4 rounded-lg text-center font-bold",style:{filter:"invert(1)"},children:"Inverted Colors"})]})]})]})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"8. opacity()"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Adjusts transparency. Values: 0 (fully transparent), 1 (fully opaque). Similar to opacity property."}),e.jsx(w,{title:"opacity() Filter Examples",code:`/* Opacity values */
.transparent {
  filter: opacity(0);
  /* Fully transparent */
}

.semi-transparent {
  filter: opacity(0.5);
  /* 50% transparent */
}

.opaque {
  filter: opacity(1);
  /* Fully opaque (default) */
}

/* Percentage syntax */
.faded {
  filter: opacity(75%);
  /* 75% opaque */
}

/* vs opacity property */
.filter-opacity {
  filter: opacity(0.5);
  /* Can be combined with other filters */
}

.property-opacity {
  opacity: 0.5;
  /* Standard opacity property */
}

/* Combining filters */
.faded-blur {
  filter: opacity(0.7) blur(2px);
  /* Semi-transparent with blur */
}

/* Hover fade */
.overlay:hover {
  filter: opacity(0.8);
  transition: filter 0.3s;
}

/* Note: Use opacity property instead for just transparency */
/* Use filter: opacity() when combining with other filters */`}),e.jsx(C,{title:"opacity() Demonstrations",children:e.jsx("div",{className:"grid grid-cols-2 md:grid-cols-5 gap-4",children:[.2,.4,.6,.8,1].map(i=>e.jsxs("div",{className:"text-center",children:[e.jsx("div",{className:"bg-gradient-to-br from-purple-500 to-pink-500 text-white p-6 mb-2 rounded-lg font-bold",style:{filter:`opacity(${i})`},children:i}),e.jsxs("p",{className:"text-sm text-zinc-600 dark:text-zinc-400",children:["opacity(",i,")"]})]},i))})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"9. sepia()"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Applies sepia tone (warm, brownish vintage effect). Values: 0 (no effect), 1 (full sepia)."}),e.jsx(w,{title:"sepia() Filter Examples",code:`/* Sepia values */
.original {
  filter: sepia(0);
  /* No sepia (default) */
}

.partial-sepia {
  filter: sepia(0.5);
  /* 50% sepia */
}

.sepia {
  filter: sepia(1);
  /* Full sepia tone */
}

/* Percentage syntax */
.vintage {
  filter: sepia(100%);
  /* Same as sepia(1) */
}

/* Vintage photo effect */
.vintage-photo {
  filter: sepia(0.8) contrast(1.2) brightness(0.9);
  /* Combine filters for old photo look */
}

/* Hover effect */
.gallery-item {
  filter: sepia(1);
  transition: filter 0.3s;
}

.gallery-item:hover {
  filter: sepia(0);
  /* Remove sepia on hover */
}

/* Old newspaper effect */
.newspaper {
  filter: sepia(1) contrast(1.3);
}`}),e.jsxs(C,{title:"sepia() Demonstrations",children:[e.jsx("div",{className:"grid grid-cols-2 md:grid-cols-4 gap-4",children:[0,.33,.66,1].map(i=>e.jsxs("div",{className:"text-center",children:[e.jsx("div",{className:"bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 text-white p-6 mb-2 rounded-lg font-bold",style:{filter:`sepia(${i})`},children:"Sepia"}),e.jsxs("p",{className:"text-sm text-zinc-600 dark:text-zinc-400",children:["sepia(",i,")"]})]},i))}),e.jsxs("div",{className:"mt-6",children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Vintage photo effect (combined filters):"}),e.jsx("div",{className:"bg-gradient-to-br from-sky-400 via-green-400 to-yellow-400 text-white p-8 rounded-lg font-bold text-center text-xl",style:{filter:"sepia(0.8) contrast(1.2) brightness(0.9)"},children:"Old Photo Effect"})]})]})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"10. drop-shadow()"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Applies shadow to element's shape (unlike box-shadow, follows transparency). Syntax: offset-x offset-y blur-radius color."}),e.jsx(w,{title:"drop-shadow() Filter Examples",code:`/* Basic shadow */
.shadow {
  filter: drop-shadow(0 4px 6px rgba(0, 0, 0, 0.1));
  /* x-offset y-offset blur color */
}

/* Multiple values */
.custom-shadow {
  filter: drop-shadow(2px 4px 6px rgba(0, 0, 0, 0.3));
  /* offset-x: 2px, offset-y: 4px, blur: 6px */
}

/* Colored shadows */
.blue-shadow {
  filter: drop-shadow(0 4px 8px rgba(59, 130, 246, 0.5));
}

.pink-shadow {
  filter: drop-shadow(0 4px 8px rgba(236, 72, 153, 0.5));
}

/* vs box-shadow */
.box-shadow-demo {
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  /* Applies to box */
}

.drop-shadow-demo {
  filter: drop-shadow(0 4px 6px rgba(0, 0, 0, 0.1));
  /* Follows element shape, including transparent areas */
}

/* Multiple shadows */
.multi-shadow {
  filter: 
    drop-shadow(0 1px 2px rgba(0, 0, 0, 0.1))
    drop-shadow(0 4px 6px rgba(0, 0, 0, 0.1));
}

/* Glow effect */
.glow {
  filter: drop-shadow(0 0 10px rgba(59, 130, 246, 0.8));
}

/* Elevated card */
.card {
  filter: drop-shadow(0 10px 25px rgba(0, 0, 0, 0.15));
}

/* Hover lift */
.button:hover {
  filter: drop-shadow(0 6px 12px rgba(0, 0, 0, 0.2));
  transition: filter 0.3s;
}`}),e.jsx(C,{title:"drop-shadow() Demonstrations",children:e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{className:"grid grid-cols-2 md:grid-cols-3 gap-6",children:[e.jsxs("div",{className:"text-center",children:[e.jsx("div",{className:"bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 p-6 rounded-lg font-bold inline-block",style:{filter:"drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1))"},children:"Small"}),e.jsx("p",{className:"text-sm text-zinc-600 dark:text-zinc-400 mt-2",children:"Subtle shadow"})]}),e.jsxs("div",{className:"text-center",children:[e.jsx("div",{className:"bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 p-6 rounded-lg font-bold inline-block",style:{filter:"drop-shadow(0 4px 8px rgba(0, 0, 0, 0.15))"},children:"Medium"}),e.jsx("p",{className:"text-sm text-zinc-600 dark:text-zinc-400 mt-2",children:"Medium shadow"})]}),e.jsxs("div",{className:"text-center",children:[e.jsx("div",{className:"bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 p-6 rounded-lg font-bold inline-block",style:{filter:"drop-shadow(0 10px 25px rgba(0, 0, 0, 0.25))"},children:"Large"}),e.jsx("p",{className:"text-sm text-zinc-600 dark:text-zinc-400 mt-2",children:"Large shadow"})]})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Colored shadows:"}),e.jsx("div",{className:"grid grid-cols-2 md:grid-cols-4 gap-4",children:[{color:"rgba(59, 130, 246, 0.6)",label:"Blue",bg:"from-blue-500"},{color:"rgba(236, 72, 153, 0.6)",label:"Pink",bg:"from-pink-500"},{color:"rgba(16, 185, 129, 0.6)",label:"Green",bg:"from-green-500"},{color:"rgba(168, 85, 247, 0.6)",label:"Purple",bg:"from-purple-500"}].map(({color:i,label:l,bg:o})=>e.jsx("div",{className:"text-center",children:e.jsx("div",{className:`bg-gradient-to-br ${o} to-white text-zinc-900 p-6 rounded-lg font-bold inline-block`,style:{filter:`drop-shadow(0 8px 16px ${i})`},children:l})},l))})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-4 text-zinc-700 dark:text-zinc-300",children:"Glow effect:"}),e.jsxs("div",{className:"grid grid-cols-3 gap-4",children:[e.jsx("div",{className:"bg-blue-500 text-white p-6 rounded-lg font-bold text-center",style:{filter:"drop-shadow(0 0 20px rgba(59, 130, 246, 0.8))"},children:"Blue Glow"}),e.jsx("div",{className:"bg-green-500 text-white p-6 rounded-lg font-bold text-center",style:{filter:"drop-shadow(0 0 20px rgba(16, 185, 129, 0.8))"},children:"Green Glow"}),e.jsx("div",{className:"bg-purple-500 text-white p-6 rounded-lg font-bold text-center",style:{filter:"drop-shadow(0 0 20px rgba(168, 85, 247, 0.8))"},children:"Purple Glow"})]})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Combining Multiple Filters"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Multiple filter functions can be combined in a single filter property for complex effects."}),e.jsx(w,{title:"Combining Filters",code:`/* Multiple filters (space-separated) */
.enhanced-photo {
  filter: 
    brightness(1.1)
    contrast(1.2)
    saturate(1.3);
  /* Apply all three filters */
}

/* Order matters! */
.effect-1 {
  filter: blur(5px) brightness(1.5);
  /* Blur first, then brighten */
}

.effect-2 {
  filter: brightness(1.5) blur(5px);
  /* Brighten first, then blur (different result) */
}

/* Complex combinations */
.vintage-photo {
  filter:
    sepia(0.6)
    contrast(1.2)
    brightness(0.9)
    saturate(0.8);
}

.neon-glow {
  filter:
    brightness(1.5)
    saturate(2)
    drop-shadow(0 0 10px rgba(59, 130, 246, 1))
    drop-shadow(0 0 20px rgba(59, 130, 246, 0.5));
}

.frosted-glass {
  filter:
    blur(10px)
    brightness(1.1)
    opacity(0.9);
  background: rgba(255, 255, 255, 0.1);
}

/* Disabled state */
.disabled {
  filter:
    grayscale(1)
    opacity(0.5)
    blur(0.5px);
  cursor: not-allowed;
}

/* Hover effects */
.card {
  filter: saturate(0.8);
  transition: filter 0.3s;
}

.card:hover {
  filter: 
    saturate(1.2)
    brightness(1.05)
    drop-shadow(0 10px 20px rgba(0, 0, 0, 0.1));
}

/* Photo enhancements */
.instagram-filter {
  filter:
    contrast(1.1)
    brightness(1.05)
    saturate(1.2)
    hue-rotate(5deg);
}`}),e.jsx(C,{title:"Combined Filter Effects",children:e.jsx("div",{className:"space-y-8",children:e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Vintage Photo Effect"}),e.jsx("div",{className:"bg-gradient-to-br from-sky-400 via-blue-400 to-purple-400 text-white p-8 rounded-lg font-bold text-center text-xl",style:{filter:"sepia(0.6) contrast(1.2) brightness(0.9) saturate(0.8)"},children:"Vintage"}),e.jsx("p",{className:"text-xs text-zinc-600 dark:text-zinc-400 mt-2",children:"sepia + contrast + brightness + saturate"})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Enhanced Photo"}),e.jsx("div",{className:"bg-gradient-to-br from-green-400 via-emerald-400 to-teal-400 text-white p-8 rounded-lg font-bold text-center text-xl",style:{filter:"brightness(1.1) contrast(1.2) saturate(1.3)"},children:"Enhanced"}),e.jsx("p",{className:"text-xs text-zinc-600 dark:text-zinc-400 mt-2",children:"brightness + contrast + saturate"})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Neon Glow"}),e.jsx("div",{className:"bg-gradient-to-br from-blue-500 to-purple-500 text-white p-8 rounded-lg font-bold text-center text-xl",style:{filter:"brightness(1.5) saturate(2) drop-shadow(0 0 10px rgba(59, 130, 246, 1)) drop-shadow(0 0 20px rgba(59, 130, 246, 0.5))"},children:"Neon"}),e.jsx("p",{className:"text-xs text-zinc-600 dark:text-zinc-400 mt-2",children:"brightness + saturate + double drop-shadow"})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Disabled State"}),e.jsx("div",{className:"bg-gradient-to-br from-orange-400 to-red-400 text-white p-8 rounded-lg font-bold text-center text-xl",style:{filter:"grayscale(1) opacity(0.5) blur(0.5px)"},children:"Disabled"}),e.jsx("p",{className:"text-xs text-zinc-600 dark:text-zinc-400 mt-2",children:"grayscale + opacity + blur"})]})]})})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"backdrop-filter"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Apply filters to the area behind an element (frosted glass effect). Uses same filter functions."}),e.jsx(w,{title:"backdrop-filter Examples",code:`/* Frosted glass effect */
.glass {
  backdrop-filter: blur(10px);
  background: rgba(255, 255, 255, 0.1);
  /* Blurs content behind element */
}

/* Complete glass card */
.glass-card {
  backdrop-filter: blur(10px) saturate(180%);
  background: rgba(255, 255, 255, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.3);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
}

/* Dark glass */
.dark-glass {
  backdrop-filter: blur(10px) brightness(0.7);
  background: rgba(0, 0, 0, 0.2);
}

/* Modal backdrop */
.modal-backdrop {
  backdrop-filter: blur(5px) brightness(0.8);
  background: rgba(0, 0, 0, 0.3);
}

/* Navigation bar */
.navbar {
  backdrop-filter: blur(20px) saturate(180%);
  background: rgba(255, 255, 255, 0.8);
  border-bottom: 1px solid rgba(0, 0, 0, 0.1);
}

/* Grayscale backdrop */
.grayscale-backdrop {
  backdrop-filter: grayscale(1) blur(3px);
  background: rgba(255, 255, 255, 0.5);
}

/* Browser support */
/* Modern browsers (Safari, Chrome, Edge, Firefox 103+) */
/* Use with -webkit- prefix for older Safari */
.glass-fallback {
  -webkit-backdrop-filter: blur(10px);
  backdrop-filter: blur(10px);
}`}),e.jsx(C,{title:"backdrop-filter Demonstrations",children:e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"relative h-64 rounded-lg overflow-hidden",children:[e.jsx("div",{className:"absolute inset-0 bg-gradient-to-br from-pink-400 via-purple-400 to-blue-400 flex items-center justify-center",children:e.jsx("div",{className:"text-white text-6xl font-bold opacity-50",children:"BACKGROUND"})}),e.jsxs("div",{className:"absolute inset-0 flex items-center justify-center gap-4 p-4",children:[e.jsx("div",{className:"p-6 rounded-lg text-white font-bold backdrop-blur-sm",style:{backdropFilter:"blur(10px)",background:"rgba(255, 255, 255, 0.15)",border:"1px solid rgba(255, 255, 255, 0.3)"},children:"Frosted Glass"}),e.jsx("div",{className:"p-6 rounded-lg text-white font-bold",style:{backdropFilter:"blur(10px) saturate(180%)",background:"rgba(255, 255, 255, 0.2)",border:"1px solid rgba(255, 255, 255, 0.3)"},children:"Glass Card"})]})]}),e.jsxs("div",{className:"relative h-64 rounded-lg overflow-hidden",children:[e.jsx("div",{className:"absolute inset-0",children:e.jsxs("div",{className:"grid grid-cols-4 h-full",children:[e.jsx("div",{className:"bg-red-400"}),e.jsx("div",{className:"bg-yellow-400"}),e.jsx("div",{className:"bg-green-400"}),e.jsx("div",{className:"bg-blue-400"})]})}),e.jsxs("div",{className:"absolute inset-0 flex items-center justify-center gap-4 p-4",children:[e.jsx("div",{className:"p-4 rounded-lg text-white font-bold text-sm text-center",style:{backdropFilter:"blur(5px)",background:"rgba(0, 0, 0, 0.2)"},children:"Blur"}),e.jsx("div",{className:"p-4 rounded-lg text-white font-bold text-sm text-center",style:{backdropFilter:"grayscale(1)",background:"rgba(255, 255, 255, 0.2)"},children:"Grayscale"}),e.jsx("div",{className:"p-4 rounded-lg text-white font-bold text-sm text-center",style:{backdropFilter:"invert(1)",background:"rgba(255, 255, 255, 0.2)"},children:"Invert"})]})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Performance Considerations"}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-lg p-6",children:[e.jsx("h4",{className:"font-semibold text-green-900 dark:text-green-300 mb-3",children:"✅ GPU Accelerated"}),e.jsxs("ul",{className:"space-y-2 text-sm text-zinc-700 dark:text-zinc-300",children:[e.jsx("li",{children:"• All CSS filters are GPU-accelerated"}),e.jsx("li",{children:"• Smooth animations and transitions"}),e.jsx("li",{children:"• blur() performs well on modern devices"}),e.jsx("li",{children:"• drop-shadow() better than multiple box-shadows"}),e.jsx("li",{children:"• backdrop-filter is hardware-accelerated"})]})]}),e.jsxs("div",{className:"bg-orange-50 dark:bg-orange-950/30 border border-orange-200 dark:border-orange-800 rounded-lg p-6",children:[e.jsx("h4",{className:"font-semibold text-orange-900 dark:text-orange-300 mb-3",children:"⚠️ Use Carefully"}),e.jsxs("ul",{className:"space-y-2 text-sm text-zinc-700 dark:text-zinc-300",children:[e.jsx("li",{children:"• blur() can be expensive on large areas"}),e.jsx("li",{children:"• backdrop-filter can impact performance"}),e.jsx("li",{children:"• Avoid animating blur on mobile"}),e.jsx("li",{children:"• Test on low-end devices"}),e.jsx("li",{children:"• Combine filters sparingly"})]})]})]}),e.jsx(w,{title:"Performance Tips",code:`/* ✅ Good - animate on small elements */
.icon:hover {
  filter: brightness(1.2);
  transition: filter 0.2s;
}

/* ⚠️ Careful - large blur areas */
.full-page-blur {
  filter: blur(10px);
  /* May cause performance issues */
}

/* ✅ Good - use will-change for animations */
.animated-filter {
  will-change: filter;
  transition: filter 0.3s;
}

.animated-filter:hover {
  filter: blur(5px) brightness(1.2);
}

/* Remove will-change when done */
.animated-filter:not(:hover) {
  will-change: auto;
}

/* ✅ Good - prefer simple filters */
.simple {
  filter: grayscale(1);
  /* Fast and efficient */
}

/* ⚠️ Careful - many combined filters */
.complex {
  filter: 
    blur(5px)
    brightness(1.2)
    contrast(1.3)
    saturate(1.5)
    hue-rotate(30deg)
    drop-shadow(0 5px 10px black);
  /* May impact performance */
}`})]}),e.jsx(G,{type:"success",title:"Filter Best Practices",children:e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"GPU-accelerated"})," - All filters use hardware acceleration"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Combine filters"})," - Use multiple space-separated functions"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Order matters"})," - Filter order affects final result"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Use backdrop-filter for glass effects"})," - Blurs content behind element"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Test performance"})," - blur() can be expensive on large areas"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Animate carefully"})," - Use will-change for smoother animations"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Provide fallbacks"})," - Not all filters supported in all browsers"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Use for hover effects"})," - Great for interactive states"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Accessibility"})," - Don't rely solely on color filters"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Mobile considerations"})," - Heavy blur can drain battery"]})]})})]})}function qg(){return e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4",children:"CSS Best Practices"}),e.jsx("p",{className:"text-lg text-zinc-600 dark:text-zinc-400",children:"Professional guidelines for writing clean, maintainable, performant, and scalable CSS that stands the test of time."})]}),e.jsx(G,{type:"info",title:"Best Practices Overview",children:"Writing great CSS is about more than making things look good. Professional CSS is organized, maintainable, performant, accessible, and scalable. Follow established conventions like BEM for naming, keep specificity low, use CSS variables for theming, optimize for performance, ensure accessibility, and write mobile-first responsive designs."}),e.jsxs("div",{className:"bg-gradient-to-r from-emerald-50 to-green-50 dark:from-emerald-950/30 dark:to-green-950/30 border border-emerald-200 dark:border-emerald-800 rounded-xl p-6",children:[e.jsx("h3",{className:"text-xl font-semibold text-emerald-900 dark:text-emerald-300 mb-3",children:"Definition"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 leading-relaxed",children:[e.jsx("strong",{className:"text-emerald-700 dark:text-emerald-400",children:"CSS Best Practices"})," are established guidelines that help developers write professional, maintainable code. Key principles include: ",e.jsx("strong",{children:"organize code logically"})," (group related rules, use comments),",e.jsx("strong",{children:"follow naming conventions"})," (BEM, semantic names), ",e.jsx("strong",{children:"keep specificity low"})," (avoid IDs, !important),",e.jsx("strong",{children:"use CSS variables"})," (for theming and reusability), ",e.jsx("strong",{children:"write mobile-first"})," (responsive design),",e.jsx("strong",{children:"optimize performance"})," (minimize reflows, use efficient selectors), ",e.jsx("strong",{children:"ensure accessibility"})," (color contrast, focus states),",e.jsx("strong",{children:"use preprocessors wisely"})," (don't over-nest), and ",e.jsx("strong",{children:"maintain consistency"})," (formatting, patterns). These practices lead to code that's easier to read, debug, maintain, and scale."]})]}),e.jsxs("section",{children:[e.jsxs("div",{className:"flex items-center gap-3 mb-4",children:[e.jsx(Af,{className:"w-6 h-6 text-emerald-600 dark:text-emerald-400"}),e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100",children:"1. Code Organization"})]}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Well-organized CSS is easier to maintain, debug, and scale. Use logical structure and clear comments."}),e.jsx(w,{title:"CSS Organization Structure",code:`/* =================================
   TABLE OF CONTENTS
   =================================
   1. CSS Reset / Normalize
   2. CSS Variables
   3. Base Styles
   4. Layout
   5. Components
   6. Utilities
   7. Media Queries
   ================================= */

/* ========== 1. CSS Reset ========== */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

/* ========== 2. CSS Variables ========== */
:root {
  /* Colors */
  --color-primary: #3b82f6;
  --color-secondary: #6b7280;
  
  /* Spacing */
  --spacing-xs: 4px;
  --spacing-sm: 8px;
  --spacing-md: 16px;
  --spacing-lg: 24px;
  --spacing-xl: 32px;
  
  /* Typography */
  --font-primary: -apple-system, sans-serif;
  --font-size-sm: 14px;
  --font-size-base: 16px;
  --font-size-lg: 18px;
}

/* ========== 3. Base Styles ========== */
body {
  font-family: var(--font-primary);
  font-size: var(--font-size-base);
  line-height: 1.6;
  color: #1f2937;
}

h1, h2, h3, h4, h5, h6 {
  margin-bottom: var(--spacing-md);
  font-weight: bold;
  line-height: 1.2;
}

a {
  color: var(--color-primary);
  text-decoration: none;
}

/* ========== 4. Layout ========== */
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 var(--spacing-md);
}

.grid {
  display: grid;
  gap: var(--spacing-md);
}

/* ========== 5. Components ========== */
.button {
  padding: var(--spacing-sm) var(--spacing-md);
  background: var(--color-primary);
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.card {
  padding: var(--spacing-lg);
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

/* ========== 6. Utilities ========== */
.text-center { text-align: center; }
.mt-4 { margin-top: var(--spacing-md); }
.mb-4 { margin-bottom: var(--spacing-md); }

/* ========== 7. Media Queries ========== */
@media (min-width: 768px) {
  .container {
    padding: 0 var(--spacing-lg);
  }
}`}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 mt-6",children:[e.jsxs("div",{className:"bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 rounded-lg p-6",children:[e.jsxs("div",{className:"flex items-center gap-2 mb-3",children:[e.jsx(as,{className:"w-5 h-5 text-red-600 dark:text-red-400"}),e.jsx("h3",{className:"font-semibold text-red-700 dark:text-red-400",children:"Bad Organization"})]}),e.jsxs("ul",{className:"text-sm space-y-2 text-zinc-700 dark:text-zinc-300",children:[e.jsx("li",{children:"• No structure or grouping"}),e.jsx("li",{children:"• Random order of rules"}),e.jsx("li",{children:"• No comments or sections"}),e.jsx("li",{children:"• Mixed concerns (layout with components)"}),e.jsx("li",{children:"• Hard to find specific styles"})]})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-lg p-6",children:[e.jsxs("div",{className:"flex items-center gap-2 mb-3",children:[e.jsx(En,{className:"w-5 h-5 text-green-600 dark:text-green-400"}),e.jsx("h3",{className:"font-semibold text-green-700 dark:text-green-400",children:"Good Organization"})]}),e.jsxs("ul",{className:"text-sm space-y-2 text-zinc-700 dark:text-zinc-300",children:[e.jsx("li",{children:"✓ Logical sections with comments"}),e.jsx("li",{children:"✓ Variables at the top"}),e.jsx("li",{children:"✓ Base styles before components"}),e.jsx("li",{children:"✓ Media queries grouped"}),e.jsx("li",{children:"✓ Easy to navigate and maintain"})]})]})]})]}),e.jsxs("section",{children:[e.jsxs("div",{className:"flex items-center gap-3 mb-4",children:[e.jsx(kf,{className:"w-6 h-6 text-blue-600 dark:text-blue-400"}),e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100",children:"2. Naming Conventions"})]}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Use semantic, descriptive class names. BEM (Block Element Modifier) is the most popular methodology."}),e.jsx(w,{title:"BEM Naming Convention",code:`/* BEM Structure: block__element--modifier */

/* ========== Block (Component) ========== */
.card {
  padding: 20px;
  background: white;
  border-radius: 8px;
}

/* ========== Elements (Parts of Block) ========== */
.card__header {
  margin-bottom: 16px;
  border-bottom: 1px solid #e5e7eb;
}

.card__title {
  font-size: 24px;
  font-weight: bold;
  color: #1f2937;
}

.card__content {
  color: #6b7280;
  line-height: 1.6;
}

.card__footer {
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid #e5e7eb;
}

.card__button {
  padding: 8px 16px;
  background: #3b82f6;
  color: white;
  border-radius: 4px;
}

/* ========== Modifiers (Variations) ========== */
.card--featured {
  border: 2px solid #3b82f6;
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.2);
}

.card--dark {
  background: #1f2937;
  color: white;
}

.card__button--primary {
  background: #3b82f6;
}

.card__button--secondary {
  background: #6b7280;
}

.card__button--large {
  padding: 12px 24px;
  font-size: 18px;
}

/* ========== Benefits of BEM ========== */
/* ✓ Clear component structure */
/* ✓ Avoids naming conflicts */
/* ✓ Low specificity (single class) */
/* ✓ Self-documenting */
/* ✓ Easy to understand relationships */`}),e.jsxs("div",{className:"grid md:grid-cols-3 gap-4 mt-6",children:[e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-4",children:[e.jsx("h4",{className:"font-semibold text-blue-900 dark:text-blue-300 mb-3",children:"BEM"}),e.jsx("code",{className:"text-sm bg-white dark:bg-blue-900 px-2 py-1 rounded block mb-1",children:".block__element--modifier"}),e.jsx("p",{className:"text-xs text-zinc-600 dark:text-zinc-400 mt-2",children:"Most popular, clear structure"})]}),e.jsxs("div",{className:"bg-purple-50 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-800 rounded-lg p-4",children:[e.jsx("h4",{className:"font-semibold text-purple-900 dark:text-purple-300 mb-3",children:"Semantic"}),e.jsx("code",{className:"text-sm bg-white dark:bg-purple-900 px-2 py-1 rounded block mb-1",children:".nav-primary"}),e.jsx("p",{className:"text-xs text-zinc-600 dark:text-zinc-400 mt-2",children:"Describes purpose, not style"})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-lg p-4",children:[e.jsx("h4",{className:"font-semibold text-green-900 dark:text-green-300 mb-3",children:"Utility"}),e.jsx("code",{className:"text-sm bg-white dark:bg-green-900 px-2 py-1 rounded block mb-1",children:".mt-4 .text-center"}),e.jsx("p",{className:"text-xs text-zinc-600 dark:text-zinc-400 mt-2",children:"Single-purpose classes"})]})]}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6 mt-6",children:[e.jsxs("div",{className:"bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 rounded-lg p-4",children:[e.jsx("h4",{className:"font-semibold text-red-900 dark:text-red-400 mb-3",children:"❌ Bad Names"}),e.jsxs("ul",{className:"text-sm space-y-2 text-zinc-700 dark:text-zinc-300",children:[e.jsxs("li",{children:[e.jsx("code",{className:"bg-white dark:bg-red-900 px-2 py-1 rounded",children:".div1"})," - Not descriptive"]}),e.jsxs("li",{children:[e.jsx("code",{className:"bg-white dark:bg-red-900 px-2 py-1 rounded",children:".redButton"})," - Describes style"]}),e.jsxs("li",{children:[e.jsx("code",{className:"bg-white dark:bg-red-900 px-2 py-1 rounded",children:".HEADER"})," - Inconsistent case"]}),e.jsxs("li",{children:[e.jsx("code",{className:"bg-white dark:bg-red-900 px-2 py-1 rounded",children:".data"})," - Too generic"]}),e.jsxs("li",{children:[e.jsx("code",{className:"bg-white dark:bg-red-900 px-2 py-1 rounded",children:".left_side"})," - Presentation-based"]})]})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-lg p-4",children:[e.jsx("h4",{className:"font-semibold text-green-900 dark:text-green-400 mb-3",children:"✅ Good Names"}),e.jsxs("ul",{className:"text-sm space-y-2 text-zinc-700 dark:text-zinc-300",children:[e.jsxs("li",{children:[e.jsx("code",{className:"bg-white dark:bg-green-900 px-2 py-1 rounded",children:".user-profile"})," - Semantic"]}),e.jsxs("li",{children:[e.jsx("code",{className:"bg-white dark:bg-green-900 px-2 py-1 rounded",children:".btn-primary"})," - Purpose-based"]}),e.jsxs("li",{children:[e.jsx("code",{className:"bg-white dark:bg-green-900 px-2 py-1 rounded",children:".site-header"})," - Consistent case"]}),e.jsxs("li",{children:[e.jsx("code",{className:"bg-white dark:bg-green-900 px-2 py-1 rounded",children:".article-meta"})," - Specific"]}),e.jsxs("li",{children:[e.jsx("code",{className:"bg-white dark:bg-green-900 px-2 py-1 rounded",children:".sidebar"})," - Functional"]})]})]})]})]}),e.jsxs("section",{children:[e.jsxs("div",{className:"flex items-center gap-3 mb-4",children:[e.jsx(Yf,{className:"w-6 h-6 text-purple-600 dark:text-purple-400"}),e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100",children:"3. Keep Specificity Low"})]}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Low specificity makes CSS easier to maintain and override. Avoid IDs and !important."}),e.jsx(w,{title:"Specificity Best Practices",code:`/* ❌ BAD: High specificity */
#header .navigation ul li a {
  /* Specificity: 0,1,0,4 - Very specific! */
  color: blue;
}

body#home div.content div.sidebar ul#menu li a.active {
  /* Specificity: 0,2,0,6 - Extremely specific! */
  color: red !important;  /* Even worse! */
}

/* ✅ GOOD: Low specificity */
.nav-link {
  /* Specificity: 0,0,1,0 - Easy to override */
  color: blue;
}

.nav-link--active {
  /* Specificity: 0,0,1,0 - Same level */
  color: red;
}

/* ========== Specificity Rules ========== */

/* 1. Avoid IDs for styling */
/* ❌ Bad */
#header { color: blue; }

/* ✅ Good */
.header { color: blue; }

/* 2. Avoid !important */
/* ❌ Bad */
.button { color: red !important; }

/* ✅ Good */
.button { color: red; }
.button--primary { color: blue; }  /* Overrides naturally */

/* 3. Keep nesting shallow */
/* ❌ Bad */
.header .nav .menu .item .link { }

/* ✅ Good */
.nav-link { }

/* 4. Use single classes when possible */
/* ❌ Bad */
div.container.main { }

/* ✅ Good */
.main-container { }

/* 5. Avoid tag + class */
/* ❌ Bad */
div.card { }
a.button { }

/* ✅ Good */
.card { }
.button { }

/* ========== Benefits of Low Specificity ========== */
/* ✓ Easier to override */
/* ✓ More maintainable */
/* ✓ Less debugging */
/* ✓ Better for theming */
/* ✓ Follows CSS cascade naturally */`}),e.jsxs("div",{className:"bg-yellow-50 dark:bg-yellow-950/30 border border-yellow-200 dark:border-yellow-800 rounded-lg p-6 mt-6",children:[e.jsx("h4",{className:"font-semibold text-yellow-900 dark:text-yellow-300 mb-3",children:"⚠️ Specificity Hierarchy"}),e.jsxs("div",{className:"space-y-2 text-sm",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"bg-red-600 text-white px-3 py-1 rounded font-mono font-bold",children:"!important"}),e.jsx("span",{className:"text-zinc-700 dark:text-zinc-300",children:"Nuclear option - avoid!"})]}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"bg-orange-600 text-white px-3 py-1 rounded font-mono font-bold",children:"Inline styles"}),e.jsx("span",{className:"text-zinc-700 dark:text-zinc-300",children:"1000 - avoid in CSS"})]}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"bg-yellow-600 text-white px-3 py-1 rounded font-mono font-bold",children:"IDs"}),e.jsx("span",{className:"text-zinc-700 dark:text-zinc-300",children:"100 - use for JS only"})]}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"bg-green-600 text-white px-3 py-1 rounded font-mono font-bold",children:"Classes"}),e.jsx("span",{className:"text-zinc-700 dark:text-zinc-300",children:"10 - perfect for styling ✓"})]}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"bg-blue-600 text-white px-3 py-1 rounded font-mono font-bold",children:"Elements"}),e.jsx("span",{className:"text-zinc-700 dark:text-zinc-300",children:"1 - use for base styles"})]})]})]})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"4. Use CSS Variables"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"CSS custom properties (variables) make theming, maintenance, and consistency easy."}),e.jsx(w,{title:"CSS Variables Best Practices",code:`/* ========== Define Variables at :root ========== */
:root {
  /* Color System */
  --color-primary: #3b82f6;
  --color-primary-dark: #2563eb;
  --color-primary-light: #60a5fa;
  
  --color-secondary: #6b7280;
  --color-success: #10b981;
  --color-warning: #f59e0b;
  --color-danger: #ef4444;
  
  /* Neutral Colors */
  --color-text: #1f2937;
  --color-text-muted: #6b7280;
  --color-background: #ffffff;
  --color-border: #e5e7eb;
  
  /* Spacing Scale */
  --space-xs: 4px;
  --space-sm: 8px;
  --space-md: 16px;
  --space-lg: 24px;
  --space-xl: 32px;
  --space-2xl: 48px;
  --space-3xl: 64px;
  
  /* Typography */
  --font-sans: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  --font-serif: 'Georgia', serif;
  --font-mono: 'Monaco', 'Courier New', monospace;
  
  --font-size-xs: 12px;
  --font-size-sm: 14px;
  --font-size-base: 16px;
  --font-size-lg: 18px;
  --font-size-xl: 20px;
  --font-size-2xl: 24px;
  --font-size-3xl: 32px;
  
  /* Sizing */
  --container-sm: 640px;
  --container-md: 768px;
  --container-lg: 1024px;
  --container-xl: 1280px;
  
  /* Borders */
  --border-width: 1px;
  --border-radius-sm: 4px;
  --border-radius-md: 8px;
  --border-radius-lg: 12px;
  --border-radius-full: 9999px;
  
  /* Shadows */
  --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05);
  --shadow-md: 0 4px 6px rgba(0, 0, 0, 0.1);
  --shadow-lg: 0 10px 25px rgba(0, 0, 0, 0.15);
  
  /* Transitions */
  --transition-fast: 150ms;
  --transition-base: 300ms;
  --transition-slow: 500ms;
}

/* ========== Dark Mode Theme ========== */
[data-theme="dark"] {
  --color-text: #f9fafb;
  --color-text-muted: #d1d5db;
  --color-background: #1f2937;
  --color-border: #374151;
}

/* ========== Use Variables ========== */
.button {
  padding: var(--space-sm) var(--space-md);
  font-size: var(--font-size-base);
  color: white;
  background: var(--color-primary);
  border-radius: var(--border-radius-md);
  transition: background var(--transition-base);
}

.button:hover {
  background: var(--color-primary-dark);
}

.card {
  padding: var(--space-lg);
  background: var(--color-background);
  border: var(--border-width) solid var(--color-border);
  border-radius: var(--border-radius-lg);
  box-shadow: var(--shadow-md);
}

/* ========== Benefits ========== */
/* ✓ Easy theming (light/dark mode) */
/* ✓ Consistent values across codebase */
/* ✓ Change once, update everywhere */
/* ✓ Better than preprocessor variables (runtime!) */
/* ✓ Can be changed with JavaScript */`})]}),e.jsxs("section",{children:[e.jsxs("div",{className:"flex items-center gap-3 mb-4",children:[e.jsx(M0,{className:"w-6 h-6 text-yellow-600 dark:text-yellow-400"}),e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100",children:"5. Performance Optimization"})]}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Write performant CSS that renders quickly and doesn't cause layout thrashing."}),e.jsx(w,{title:"Performance Best Practices",code:`/* ========== 1. Efficient Selectors ========== */

/* ❌ BAD: Slow universal selector */
* {
  box-sizing: border-box;  /* Affects every element! */
}

/* ✅ GOOD: Target specific elements */
html {
  box-sizing: border-box;
}

*,
*::before,
*::after {
  box-sizing: inherit;
}

/* ❌ BAD: Expensive descendant selectors */
div div div p {
  /* Browser searches deeply */
}

/* ✅ GOOD: Use classes */
.article-text {
  /* Direct match */
}

/* ========== 2. Avoid Layout Thrashing ========== */

/* ❌ BAD: Properties that trigger reflow */
.slow {
  width: calc(100% - 20px);  /* Recalculates on every resize */
  margin-top: 10px;
  margin-bottom: 10px;
  margin-left: 5px;
}

/* ✅ GOOD: Use transform and opacity */
.fast {
  transform: translateX(10px);  /* GPU-accelerated */
  opacity: 0.8;                 /* GPU-accelerated */
}

/* ========== 3. Use will-change Sparingly ========== */

/* ❌ BAD: Overusing will-change */
.every-element {
  will-change: transform, opacity, width, height;
  /* Too many properties, wastes memory */
}

/* ✅ GOOD: Only when needed */
.animated-element:hover {
  will-change: transform;
}

.animated-element {
  transition: transform 0.3s;
}

/* Remove when done */
.animated-element:not(:hover) {
  will-change: auto;
}

/* ========== 4. Minimize Repaints/Reflows ========== */

/* Properties that trigger REFLOW (expensive): */
/* width, height, margin, padding, border, position, */
/* top, left, right, bottom, display, float */

/* Properties that trigger REPAINT only (better): */
/* color, background-color, visibility, box-shadow */

/* Properties that trigger COMPOSITE only (fastest): */
/* transform, opacity */

/* ✅ GOOD: Animate with transform */
.slide-in {
  transform: translateX(0);
  transition: transform 0.3s;
}

.slide-in.hidden {
  transform: translateX(-100%);
}

/* ❌ BAD: Animate with left */
.slide-slow {
  left: 0;
  transition: left 0.3s;  /* Triggers reflow! */
}

/* ========== 5. Optimize Animations ========== */

/* ✅ GOOD: Use transform and opacity */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* ❌ BAD: Animate width/height */
@keyframes expand {
  from { width: 100px; }  /* Triggers reflow! */
  to { width: 200px; }
}

/* ========== 6. Reduce CSS File Size ========== */

/* ✓ Remove unused CSS */
/* ✓ Minify CSS in production */
/* ✓ Use shorthand properties */
/* ✓ Combine similar rules */

/* ❌ BAD: Verbose */
.button {
  margin-top: 10px;
  margin-right: 10px;
  margin-bottom: 10px;
  margin-left: 10px;
  padding-top: 5px;
  padding-right: 15px;
  padding-bottom: 5px;
  padding-left: 15px;
}

/* ✅ GOOD: Shorthand */
.button {
  margin: 10px;
  padding: 5px 15px;
}`}),e.jsxs("div",{className:"grid md:grid-cols-3 gap-4 mt-6",children:[e.jsxs("div",{className:"bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-lg p-4",children:[e.jsx("h4",{className:"font-semibold text-green-900 dark:text-green-300 mb-3",children:"✅ Fast (Composite)"}),e.jsxs("ul",{className:"text-sm space-y-1 text-zinc-700 dark:text-zinc-300",children:[e.jsxs("li",{children:["• ",e.jsx("code",{className:"bg-white dark:bg-green-900 px-2 py-1 rounded",children:"transform"})]}),e.jsxs("li",{children:["• ",e.jsx("code",{className:"bg-white dark:bg-green-900 px-2 py-1 rounded",children:"opacity"})]}),e.jsx("li",{children:"• GPU accelerated"}),e.jsx("li",{children:"• Use for animations"})]})]}),e.jsxs("div",{className:"bg-yellow-50 dark:bg-yellow-950/30 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4",children:[e.jsx("h4",{className:"font-semibold text-yellow-900 dark:text-yellow-300 mb-3",children:"⚠️ Slow (Repaint)"}),e.jsxs("ul",{className:"text-sm space-y-1 text-zinc-700 dark:text-zinc-300",children:[e.jsxs("li",{children:["• ",e.jsx("code",{className:"bg-white dark:bg-yellow-900 px-2 py-1 rounded",children:"color"})]}),e.jsxs("li",{children:["• ",e.jsx("code",{className:"bg-white dark:bg-yellow-900 px-2 py-1 rounded",children:"background"})]}),e.jsxs("li",{children:["• ",e.jsx("code",{className:"bg-white dark:bg-yellow-900 px-2 py-1 rounded",children:"box-shadow"})]}),e.jsx("li",{children:"• Repaints pixels"})]})]}),e.jsxs("div",{className:"bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 rounded-lg p-4",children:[e.jsx("h4",{className:"font-semibold text-red-900 dark:text-red-300 mb-3",children:"❌ Slowest (Reflow)"}),e.jsxs("ul",{className:"text-sm space-y-1 text-zinc-700 dark:text-zinc-300",children:[e.jsxs("li",{children:["• ",e.jsx("code",{className:"bg-white dark:bg-red-900 px-2 py-1 rounded",children:"width"})," / ",e.jsx("code",{className:"bg-white dark:bg-red-900 px-2 py-1 rounded",children:"height"})]}),e.jsxs("li",{children:["• ",e.jsx("code",{className:"bg-white dark:bg-red-900 px-2 py-1 rounded",children:"margin"})," / ",e.jsx("code",{className:"bg-white dark:bg-red-900 px-2 py-1 rounded",children:"padding"})]}),e.jsxs("li",{children:["• ",e.jsx("code",{className:"bg-white dark:bg-red-900 px-2 py-1 rounded",children:"top"})," / ",e.jsx("code",{className:"bg-white dark:bg-red-900 px-2 py-1 rounded",children:"left"})]}),e.jsx("li",{children:"• Recalculates layout"})]})]})]})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"6. Mobile-First Responsive Design"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Start with mobile styles, then add complexity for larger screens with min-width media queries."}),e.jsx(w,{title:"Mobile-First Approach",code:`/* ========== Mobile-First (Recommended) ========== */

/* ✅ GOOD: Start with mobile (base styles) */
.container {
  /* Mobile styles (default) */
  padding: 16px;
  width: 100%;
}

.grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
}

.card {
  padding: 16px;
}

/* Tablet (min-width 768px) */
@media (min-width: 768px) {
  .container {
    padding: 24px;
  }
  
  .grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 24px;
  }
  
  .card {
    padding: 24px;
  }
}

/* Desktop (min-width 1024px) */
@media (min-width: 1024px) {
  .container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 32px;
  }
  
  .grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 32px;
  }
  
  .card {
    padding: 32px;
  }
}

/* Large Desktop (min-width 1280px) */
@media (min-width: 1280px) {
  .grid {
    grid-template-columns: repeat(4, 1fr);
  }
}

/* ========== Desktop-First (Not Recommended) ========== */

/* ❌ BAD: Start with desktop, work down */
.container {
  /* Desktop styles (default) */
  max-width: 1200px;
  padding: 32px;
}

/* Then override for smaller screens */
@media (max-width: 1024px) {
  .container {
    padding: 24px;
  }
}

@media (max-width: 768px) {
  .container {
    padding: 16px;
  }
}

/* ========== Common Breakpoints ========== */
/* Mobile: 0px - 767px (base styles) */
/* Tablet: 768px - 1023px */
/* Desktop: 1024px - 1279px */
/* Large Desktop: 1280px+ */

/* ========== Responsive Typography ========== */
:root {
  /* Mobile sizes (default) */
  --font-size-base: 16px;
  --font-size-lg: 18px;
  --font-size-xl: 24px;
}

@media (min-width: 768px) {
  :root {
    --font-size-base: 18px;
    --font-size-lg: 20px;
    --font-size-xl: 28px;
  }
}

@media (min-width: 1024px) {
  :root {
    --font-size-base: 18px;
    --font-size-lg: 24px;
    --font-size-xl: 32px;
  }
}

/* ========== Benefits of Mobile-First ========== */
/* ✓ Progressive enhancement */
/* ✓ Better performance on mobile */
/* ✓ Simpler media queries */
/* ✓ Easier to maintain */
/* ✓ Mobile-first mindset */`})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"7. Accessibility (a11y)"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Ensure your CSS is accessible to all users, including those with disabilities."}),e.jsx(w,{title:"Accessibility Best Practices",code:`/* ========== 1. Color Contrast ========== */

/* ❌ BAD: Low contrast (fails WCAG) */
.text-low-contrast {
  color: #999999;
  background: #ffffff;
  /* Contrast ratio: 2.8:1 - Too low! */
}

/* ✅ GOOD: High contrast (WCAG AAA) */
.text-high-contrast {
  color: #1f2937;
  background: #ffffff;
  /* Contrast ratio: 16.1:1 - Excellent! */
}

/* Minimum WCAG AA: 4.5:1 for normal text */
/* Minimum WCAG AAA: 7:1 for normal text */

/* ========== 2. Focus Styles ========== */

/* ❌ BAD: Removing focus outline */
button:focus {
  outline: none;  /* Never do this without replacement! */
}

/* ✅ GOOD: Clear focus indicator */
button:focus {
  outline: 2px solid #3b82f6;
  outline-offset: 2px;
}

/* Even better: Use :focus-visible */
button:focus-visible {
  outline: 2px solid #3b82f6;
  outline-offset: 2px;
}

button:focus:not(:focus-visible) {
  outline: none;
  /* Remove outline for mouse users */
}

/* ========== 3. Don't Rely on Color Alone ========== */

/* ❌ BAD: Color only */
.error {
  color: red;
  /* Screen reader users can't see color */
}

/* ✅ GOOD: Color + icon/text */
.error {
  color: #ef4444;
}

.error::before {
  content: "⚠ ";
  /* Visual indicator beyond color */
}

/* ========== 4. Text Sizing ========== */

/* ❌ BAD: Fixed pixel sizes */
.text {
  font-size: 14px;
  /* Can't be scaled by user */
}

/* ✅ GOOD: Relative units */
.text {
  font-size: 1rem;  /* or 0.875rem for 14px equivalent */
  /* Respects user font size preferences */
}

/* ========== 5. Hidden Content ========== */

/* ❌ BAD: display: none removes from screen readers */
.hidden-bad {
  display: none;
  /* Not announced to screen readers */
}

/* ✅ GOOD: Visually hidden but accessible */
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
  /* Hidden visually, but read by screen readers */
}

/* ========== 6. Skip Links ========== */
.skip-link {
  position: absolute;
  top: -40px;
  left: 0;
  background: #3b82f6;
  color: white;
  padding: 8px 16px;
  text-decoration: none;
  z-index: 100;
}

.skip-link:focus {
  top: 0;
  /* Appears when focused */
}

/* ========== 7. Reduced Motion ========== */

/* Respect user's motion preferences */
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

/* ========== 8. Touch Targets ========== */

/* ❌ BAD: Too small */
.button-small {
  padding: 4px 8px;
  /* Touch target too small! */
}

/* ✅ GOOD: Minimum 44x44px (WCAG) */
.button-accessible {
  min-width: 44px;
  min-height: 44px;
  padding: 12px 16px;
  /* Easy to tap on mobile */
}

/* ========== 9. Readable Line Length ========== */

/* ❌ BAD: Lines too long */
.content-wide {
  max-width: 100%;
  /* Hard to read! */
}

/* ✅ GOOD: Optimal 50-75 characters */
.content-readable {
  max-width: 65ch;
  /* "ch" unit = width of "0" character */
}

/* ========== 10. Dark Mode Support ========== */

/* Support system dark mode preference */
@media (prefers-color-scheme: dark) {
  :root {
    --color-text: #f9fafb;
    --color-background: #1f2937;
  }
}

body {
  color: var(--color-text);
  background: var(--color-background);
}`}),e.jsx(G,{type:"warning",title:"Accessibility Checklist",children:e.jsxs("ul",{className:"space-y-2",children:[e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Color contrast:"})," Minimum 4.5:1 for text (WCAG AA)"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Focus indicators:"})," Always visible for keyboard users"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Don't rely on color:"})," Use icons/text for status"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Relative font sizes:"})," Use rem/em, not px"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Touch targets:"})," Minimum 44x44px"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Reduced motion:"})," Respect prefers-reduced-motion"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Skip links:"})," Provide keyboard navigation shortcuts"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"Readable line length:"})," Max 65-75 characters"]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"8. Write Maintainable CSS"}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Code that's easy to understand, modify, and extend by you and your team."}),e.jsx(w,{title:"Maintainability Best Practices",code:`/* ========== 1. Use Comments ========== */

/* ✅ GOOD: Clear section comments */
/* =================================
   BUTTON COMPONENTS
   ================================= */

/**
 * Primary button component
 * Used for main CTAs throughout the site
 * @see design-system.md for variants
 */
.btn-primary {
  padding: 12px 24px;
  background: var(--color-primary);
  color: white;
}

/* ========== 2. Group Related Styles ========== */

/* ✅ GOOD: Logical grouping */
/* Layout */
.container { }
.row { }
.col { }

/* Typography */
.heading { }
.text { }
.caption { }

/* Components */
.button { }
.card { }
.modal { }

/* ========== 3. DRY (Don't Repeat Yourself) ========== */

/* ❌ BAD: Repetition */
.button-primary {
  padding: 12px 24px;
  border-radius: 4px;
  font-weight: 600;
}

.button-secondary {
  padding: 12px 24px;
  border-radius: 4px;
  font-weight: 600;
}

/* ✅ GOOD: Shared base styles */
.button {
  padding: 12px 24px;
  border-radius: 4px;
  font-weight: 600;
}

.button--primary {
  background: var(--color-primary);
}

.button--secondary {
  background: var(--color-secondary);
}

/* ========== 4. Avoid Magic Numbers ========== */

/* ❌ BAD: Unexplained values */
.header {
  padding-top: 23px;
  margin-left: 17px;
  /* Why these specific numbers? */
}

/* ✅ GOOD: Use variables with meaning */
:root {
  --header-padding: 24px;  /* Based on 8px grid */
  --content-offset: 16px;  /* Standard spacing */
}

.header {
  padding-top: var(--header-padding);
  margin-left: var(--content-offset);
}

/* ========== 5. Consistent Formatting ========== */

/* ✅ GOOD: Consistent style */
.selector {
  property: value;
  another-property: value;
}

.another-selector,
.grouped-selector {
  property: value;
}

/* ========== 6. Order Properties Logically ========== */

/* ✅ GOOD: Grouped by type */
.element {
  /* Positioning */
  position: relative;
  top: 0;
  left: 0;
  z-index: 10;
  
  /* Display & Box Model */
  display: flex;
  width: 100%;
  height: auto;
  margin: 0;
  padding: 16px;
  
  /* Typography */
  font-family: sans-serif;
  font-size: 16px;
  line-height: 1.5;
  color: #333;
  
  /* Visual */
  background: white;
  border: 1px solid #ddd;
  border-radius: 4px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  
  /* Animation */
  transition: all 0.3s ease;
}

/* ========== 7. Avoid Over-Nesting (SCSS/SASS) ========== */

/* ❌ BAD: Too much nesting */
.header {
  .nav {
    .menu {
      .item {
        .link {
          /* 5 levels deep! */
        }
      }
    }
  }
}

/* ✅ GOOD: Flat structure */
.header { }
.header-nav { }
.header-menu { }
.header-menu-item { }
.header-menu-link { }

/* ========== 8. Separate Concerns ========== */

/* ✅ GOOD: Separate structure, layout, and skin */
/* Structure */
.media {
  display: flex;
}

.media__image {
  flex-shrink: 0;
  margin-right: 16px;
}

.media__content {
  flex: 1;
}

/* Skin/Theme */
.media--card {
  padding: 20px;
  background: white;
  border-radius: 8px;
}`})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"Summary: Golden Rules"}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30 border border-green-200 dark:border-green-800 rounded-lg p-6",children:[e.jsx("h3",{className:"font-semibold text-green-900 dark:text-green-300 mb-4 text-lg",children:"✅ DO"}),e.jsxs("ul",{className:"space-y-2 text-sm text-zinc-700 dark:text-zinc-300",children:[e.jsx("li",{children:"✓ Organize code into logical sections"}),e.jsx("li",{children:"✓ Use semantic, descriptive class names (BEM)"}),e.jsx("li",{children:"✓ Keep specificity low (classes > IDs)"}),e.jsx("li",{children:"✓ Use CSS variables for theming"}),e.jsx("li",{children:"✓ Write mobile-first responsive CSS"}),e.jsx("li",{children:"✓ Optimize for performance (transform, opacity)"}),e.jsx("li",{children:"✓ Ensure accessibility (contrast, focus, a11y)"}),e.jsx("li",{children:"✓ Comment complex code"}),e.jsx("li",{children:"✓ Follow DRY principle"}),e.jsx("li",{children:"✓ Use consistent formatting"}),e.jsx("li",{children:"✓ Test on multiple devices"}),e.jsx("li",{children:"✓ Validate your CSS"})]})]}),e.jsxs("div",{className:"bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-950/30 dark:to-orange-950/30 border border-red-200 dark:border-red-800 rounded-lg p-6",children:[e.jsx("h3",{className:"font-semibold text-red-900 dark:text-red-300 mb-4 text-lg",children:"❌ DON'T"}),e.jsxs("ul",{className:"space-y-2 text-sm text-zinc-700 dark:text-zinc-300",children:[e.jsx("li",{children:"✗ Use IDs for styling"}),e.jsx("li",{children:"✗ Use !important (except rare cases)"}),e.jsx("li",{children:"✗ Write inline styles"}),e.jsx("li",{children:"✗ Use overly specific selectors"}),e.jsx("li",{children:"✗ Rely on color alone for meaning"}),e.jsx("li",{children:"✗ Remove focus outlines without replacement"}),e.jsx("li",{children:"✗ Use fixed pixel font sizes"}),e.jsx("li",{children:"✗ Animate width/height (use transform)"}),e.jsx("li",{children:"✗ Write desktop-first CSS"}),e.jsx("li",{children:"✗ Over-nest selectors (especially in SCSS)"}),e.jsx("li",{children:"✗ Use magic numbers without explanation"}),e.jsx("li",{children:"✗ Forget to test accessibility"})]})]})]})]}),e.jsx(G,{type:"success",title:"CSS Best Practices Checklist",children:e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-3 text-emerald-900 dark:text-emerald-300",children:"Code Quality"}),e.jsxs("ul",{className:"space-y-2 text-sm",children:[e.jsx("li",{children:"☐ Organized with clear sections"}),e.jsx("li",{children:"☐ Semantic BEM naming"}),e.jsx("li",{children:"☐ Low specificity (avoid IDs)"}),e.jsx("li",{children:"☐ CSS variables for theming"}),e.jsx("li",{children:"☐ Consistent formatting"}),e.jsx("li",{children:"☐ Well-commented"})]})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-3 text-emerald-900 dark:text-emerald-300",children:"Performance & UX"}),e.jsxs("ul",{className:"space-y-2 text-sm",children:[e.jsx("li",{children:"☐ Mobile-first responsive"}),e.jsx("li",{children:"☐ Optimized animations (transform/opacity)"}),e.jsx("li",{children:"☐ Accessible (WCAG AA)"}),e.jsx("li",{children:"☐ Good color contrast"}),e.jsx("li",{children:"☐ Clear focus indicators"}),e.jsx("li",{children:"☐ Supports reduced motion"})]})]})]})})]})}function Yg(){return e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4",children:"CSS Units"}),e.jsx("p",{className:"text-lg text-zinc-600 dark:text-zinc-400",children:"Understanding absolute and relative units is crucial for responsive design. Learn when to use px, em, rem, %, vw, vh, and more."})]}),e.jsx(G,{type:"info",title:"Units Overview",children:"CSS supports two main categories of units: Absolute units (fixed size like px, pt, cm) and Relative units (based on other values like em, rem, %, vw, vh). Absolute units are consistent across devices but don't scale. Relative units adapt to context (font size, viewport, parent element) making them ideal for responsive design. Modern best practice: use rem for typography, % or viewport units for layout, and px only when you need exact values."}),e.jsxs("div",{className:"bg-gradient-to-r from-violet-50 to-purple-50 dark:from-violet-950/30 dark:to-purple-950/30 border border-violet-200 dark:border-violet-800 rounded-xl p-6",children:[e.jsx("h3",{className:"text-xl font-semibold text-violet-900 dark:text-violet-300 mb-3",children:"Definition"}),e.jsxs("p",{className:"text-zinc-700 dark:text-zinc-300 leading-relaxed",children:[e.jsx("strong",{className:"text-violet-700 dark:text-violet-400",children:"CSS Units"})," define sizes and distances in stylesheets.",e.jsx("strong",{children:"Absolute units"})," have fixed sizes: ",e.jsx("strong",{children:"px"})," (pixels), ",e.jsx("strong",{children:"pt"})," (points - 1pt = 1.33px),",e.jsx("strong",{children:"cm"})," (centimeters - 1cm = 37.8px), ",e.jsx("strong",{children:"mm"})," (millimeters - 1mm = 3.78px),",e.jsx("strong",{children:"in"})," (inches - 1in = 96px), ",e.jsx("strong",{children:"pc"})," (picas - 1pc = 16px).",e.jsx("strong",{children:"Relative units"})," scale based on context: ",e.jsx("strong",{children:"em"})," (relative to parent font-size),",e.jsx("strong",{children:"rem"})," (relative to root font-size), ",e.jsx("strong",{children:"%"})," (percentage of parent),",e.jsx("strong",{children:"vw/vh"})," (viewport width/height), ",e.jsx("strong",{children:"vmin/vmax"})," (smallest/largest viewport dimension),",e.jsx("strong",{children:"ch"}),' (width of "0" character), ',e.jsx("strong",{children:"ex"})," (x-height of font). Choose units based on use case: rem for scalable typography, % for flexible layouts, vw/vh for viewport-relative sizing."]})]}),e.jsxs("section",{children:[e.jsxs("div",{className:"flex items-center gap-3 mb-4",children:[e.jsx(Wf,{className:"w-6 h-6 text-violet-600 dark:text-violet-400"}),e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100",children:"Absolute Units"})]}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Absolute units have fixed sizes that don't change based on context. They're consistent across devices."}),e.jsx(w,{title:"Absolute Units - Pixel Conversions",code:`/* ========== PIXELS (px) - Most Common ========== */
/* 1px = 1 pixel on screen */
/* Standard unit for precise control */

.box-16px {
  width: 16px;
  height: 16px;
  /* Exactly 16 pixels */
}

.box-32px {
  width: 32px;
  height: 32px;
  /* Exactly 32 pixels */
}

.font-14px {
  font-size: 14px;
  /* Exactly 14 pixels tall */
}

.font-16px {
  font-size: 16px;
  /* Default browser size */
}

.font-24px {
  font-size: 24px;
  /* Exactly 24 pixels tall */
}

/* Common pixel values */
/* 8px, 12px, 14px, 16px, 18px, 20px, 24px, 32px, 48px, 64px */

/* ========== POINTS (pt) ========== */
/* Primarily used in print media */
/* 1pt = 1.33px (approximately) */

.font-12pt {
  font-size: 12pt;
  /* = 16px (12 × 1.33 = 16) */
}

.font-14pt {
  font-size: 14pt;
  /* = 18.67px (14 × 1.33 ≈ 19px) */
}

.font-16pt {
  font-size: 16pt;
  /* = 21.33px (16 × 1.33 ≈ 21px) */
}

/* ========== INCHES (in) ========== */
/* Physical measurement */
/* 1in = 96px */

.width-1in {
  width: 1in;
  /* = 96px */
}

.width-2in {
  width: 2in;
  /* = 192px (2 × 96) */
}

.margin-half-inch {
  margin: 0.5in;
  /* = 48px (0.5 × 96) */
}

/* ========== CENTIMETERS (cm) ========== */
/* Physical measurement */
/* 1cm = 37.8px (approximately) */

.width-5cm {
  width: 5cm;
  /* = 189px (5 × 37.8) */
}

.padding-1cm {
  padding: 1cm;
  /* = 37.8px ≈ 38px */
}

.height-10cm {
  height: 10cm;
  /* = 378px (10 × 37.8) */
}

/* ========== MILLIMETERS (mm) ========== */
/* Physical measurement */
/* 1mm = 3.78px (approximately) */

.border-5mm {
  border-width: 5mm;
  /* = 18.9px (5 × 3.78 ≈ 19px) */
}

.width-50mm {
  width: 50mm;
  /* = 189px (50 × 3.78) */
}

/* ========== PICAS (pc) ========== */
/* Typographic unit */
/* 1pc = 16px */

.font-1pc {
  font-size: 1pc;
  /* = 16px */
}

.margin-2pc {
  margin: 2pc;
  /* = 32px (2 × 16) */
}

/* ========== CONVERSION TABLE ========== */
/* 
Unit    | Pixels       | Use Case
--------|--------------|------------------
1px     | 1px          | Precise control
1pt     | 1.33px       | Print media
1in     | 96px         | Print media
1cm     | 37.8px       | Print media
1mm     | 3.78px       | Print media
1pc     | 16px         | Typography

Common conversions:
12pt = 16px
14pt = 19px
16pt = 21px
1cm  = 38px
1in  = 96px
*/`}),e.jsx(C,{title:"Absolute Units Comparison - All in Pixels",children:e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Pixels (px) - Base Unit"}),e.jsx("div",{className:"grid grid-cols-2 md:grid-cols-5 gap-4",children:[{px:8,label:"8px"},{px:16,label:"16px"},{px:24,label:"24px"},{px:32,label:"32px"},{px:48,label:"48px"}].map(({px:i,label:l})=>e.jsxs("div",{className:"text-center",children:[e.jsx("div",{className:"bg-violet-500 mx-auto mb-2",style:{width:`${i}px`,height:`${i}px`}}),e.jsx("p",{className:"text-sm text-zinc-600 dark:text-zinc-400",children:l}),e.jsxs("p",{className:"text-xs text-zinc-500 dark:text-zinc-500",children:[i,"px"]})]},i))})]}),e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-4",children:[e.jsx("h4",{className:"font-semibold mb-3 text-blue-900 dark:text-blue-300",children:"Points (pt) → Pixels (1pt = 1.33px)"}),e.jsx("div",{className:"grid grid-cols-2 md:grid-cols-4 gap-4",children:[{pt:12,px:16,label:"12pt = 16px"},{pt:14,px:19,label:"14pt ≈ 19px"},{pt:16,px:21,label:"16pt ≈ 21px"},{pt:18,px:24,label:"18pt = 24px"}].map(({pt:i,px:l,label:o})=>e.jsxs("div",{className:"text-center",children:[e.jsx("div",{className:"bg-blue-500 mx-auto mb-2",style:{width:`${l}px`,height:`${l}px`}}),e.jsx("p",{className:"text-sm text-zinc-700 dark:text-zinc-300",children:o})]},i))})]}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-lg p-4",children:[e.jsx("h4",{className:"font-semibold mb-3 text-green-900 dark:text-green-300",children:"Inches (in) → Pixels (1in = 96px)"}),e.jsx("div",{className:"grid grid-cols-2 md:grid-cols-3 gap-4",children:[{inch:.25,px:24,label:"0.25in = 24px"},{inch:.5,px:48,label:"0.5in = 48px"},{inch:1,px:96,label:"1in = 96px"}].map(({inch:i,px:l,label:o})=>e.jsxs("div",{className:"text-center",children:[e.jsx("div",{className:"bg-green-500 mx-auto mb-2",style:{width:`${l}px`,height:`${l}px`}}),e.jsx("p",{className:"text-sm text-zinc-700 dark:text-zinc-300",children:o})]},i))})]}),e.jsxs("div",{className:"bg-purple-50 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-800 rounded-lg p-4",children:[e.jsx("h4",{className:"font-semibold mb-3 text-purple-900 dark:text-purple-300",children:"Centimeters (cm) → Pixels (1cm ≈ 38px)"}),e.jsx("div",{className:"grid grid-cols-2 md:grid-cols-3 gap-4",children:[{cm:1,px:38,label:"1cm ≈ 38px"},{cm:2,px:76,label:"2cm ≈ 76px"},{cm:3,px:113,label:"3cm ≈ 113px"}].map(({cm:i,px:l,label:o})=>e.jsxs("div",{className:"text-center",children:[e.jsx("div",{className:"bg-purple-500 mx-auto mb-2",style:{width:`${l}px`,height:`${l}px`}}),e.jsx("p",{className:"text-sm text-zinc-700 dark:text-zinc-300",children:o})]},i))})]}),e.jsxs("div",{className:"bg-zinc-100 dark:bg-zinc-800 rounded-lg p-6",children:[e.jsx("h4",{className:"font-semibold mb-4 text-zinc-900 dark:text-zinc-100",children:"Quick Conversion Reference"}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-4 text-sm",children:[e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex justify-between p-2 bg-white dark:bg-zinc-700 rounded",children:[e.jsx("span",{className:"font-mono text-zinc-700 dark:text-zinc-300",children:"1px"}),e.jsx("span",{className:"text-violet-600 dark:text-violet-400",children:"= 1 pixel"})]}),e.jsxs("div",{className:"flex justify-between p-2 bg-white dark:bg-zinc-700 rounded",children:[e.jsx("span",{className:"font-mono text-zinc-700 dark:text-zinc-300",children:"1pt"}),e.jsx("span",{className:"text-blue-600 dark:text-blue-400",children:"= 1.33px"})]}),e.jsxs("div",{className:"flex justify-between p-2 bg-white dark:bg-zinc-700 rounded",children:[e.jsx("span",{className:"font-mono text-zinc-700 dark:text-zinc-300",children:"1pc"}),e.jsx("span",{className:"text-green-600 dark:text-green-400",children:"= 16px"})]})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex justify-between p-2 bg-white dark:bg-zinc-700 rounded",children:[e.jsx("span",{className:"font-mono text-zinc-700 dark:text-zinc-300",children:"1in"}),e.jsx("span",{className:"text-purple-600 dark:text-purple-400",children:"= 96px"})]}),e.jsxs("div",{className:"flex justify-between p-2 bg-white dark:bg-zinc-700 rounded",children:[e.jsx("span",{className:"font-mono text-zinc-700 dark:text-zinc-300",children:"1cm"}),e.jsx("span",{className:"text-pink-600 dark:text-pink-400",children:"= 37.8px"})]}),e.jsxs("div",{className:"flex justify-between p-2 bg-white dark:bg-zinc-700 rounded",children:[e.jsx("span",{className:"font-mono text-zinc-700 dark:text-zinc-300",children:"1mm"}),e.jsx("span",{className:"text-orange-600 dark:text-orange-400",children:"= 3.78px"})]})]})]})]})]})})]}),e.jsxs("section",{children:[e.jsxs("div",{className:"flex items-center gap-3 mb-4",children:[e.jsx(Rf,{className:"w-6 h-6 text-blue-600 dark:text-blue-400"}),e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100",children:"Relative Units"})]}),e.jsx("p",{className:"text-zinc-700 dark:text-zinc-300 mb-4",children:"Relative units scale based on other values (font size, viewport, parent). Essential for responsive design."}),e.jsx(w,{title:"Relative Units - Pixel Examples",code:`/* ========== EM - Relative to PARENT font-size ========== */
/* If parent font-size is 16px: */

.parent {
  font-size: 16px;  /* Base size */
}

.child-1em {
  font-size: 1em;
  /* = 16px (1 × 16px) */
}

.child-1-5em {
  font-size: 1.5em;
  /* = 24px (1.5 × 16px) */
}

.child-2em {
  font-size: 2em;
  /* = 32px (2 × 16px) */
}

.padding-1em {
  padding: 1em;
  /* = 16px if font-size is 16px */
  /* = 24px if font-size is 24px */
  /* Scales with font size! */
}

/* ⚠️ EM COMPOUNDS with nesting! */
.parent {
  font-size: 16px;
}

.child {
  font-size: 1.5em;
  /* = 24px (1.5 × 16px) */
}

.grandchild {
  font-size: 1.5em;
  /* = 36px (1.5 × 24px) - COMPOUNDED! */
}

/* ========== REM - Relative to ROOT (html) font-size ========== */
/* Default browser root font-size: 16px */
/* REM does NOT compound! */

html {
  font-size: 16px;  /* Root size */
}

.text-1rem {
  font-size: 1rem;
  /* = 16px (1 × 16px root) */
}

.text-1-25rem {
  font-size: 1.25rem;
  /* = 20px (1.25 × 16px root) */
}

.text-1-5rem {
  font-size: 1.5rem;
  /* = 24px (1.5 × 16px root) */
}

.text-2rem {
  font-size: 2rem;
  /* = 32px (2 × 16px root) */
}

.padding-1rem {
  padding: 1rem;
  /* = 16px (always, regardless of element's font-size) */
}

.margin-2rem {
  margin: 2rem;
  /* = 32px (2 × 16px root) */
}

/* Common REM values (assuming 16px root): */
/* 0.5rem  = 8px   */
/* 0.75rem = 12px  */
/* 0.875rem = 14px */
/* 1rem    = 16px  */
/* 1.125rem = 18px */
/* 1.25rem = 20px  */
/* 1.5rem  = 24px  */
/* 2rem    = 32px  */
/* 3rem    = 48px  */
/* 4rem    = 64px  */

/* ========== PERCENTAGE (%) - Relative to PARENT ========== */

.parent {
  width: 400px;
  font-size: 20px;
}

.child-50-percent {
  width: 50%;
  /* = 200px (50% of 400px parent) */
}

.child-75-percent {
  width: 75%;
  /* = 300px (75% of 400px parent) */
}

.child-100-percent {
  width: 100%;
  /* = 400px (100% of 400px parent) */
}

.font-150-percent {
  font-size: 150%;
  /* = 30px (150% of 20px parent) */
}

/* ========== VW (Viewport Width) ========== */
/* Relative to viewport width */
/* If viewport is 1000px wide: */

.width-10vw {
  width: 10vw;
  /* = 100px (10% of 1000px viewport) */
}

.width-50vw {
  width: 50vw;
  /* = 500px (50% of 1000px viewport) */
}

.width-100vw {
  width: 100vw;
  /* = 1000px (100% of 1000px viewport) */
}

/* Common use: Full-width sections */
.hero {
  width: 100vw;
  /* Always full viewport width */
}

/* ========== VH (Viewport Height) ========== */
/* Relative to viewport height */
/* If viewport is 800px tall: */

.height-50vh {
  height: 50vh;
  /* = 400px (50% of 800px viewport height) */
}

.height-100vh {
  height: 100vh;
  /* = 800px (100% of 800px viewport height) */
}

/* Common use: Full-height sections */
.hero {
  height: 100vh;
  /* Always full viewport height */
}

/* ========== VMIN (Smaller of VW or VH) ========== */
/* If viewport is 1000px wide × 800px tall: */
/* vmin uses 800px (smaller dimension) */

.square-50vmin {
  width: 50vmin;
  height: 50vmin;
  /* = 400px × 400px (50% of 800px) */
  /* Always a square! */
}

/* ========== VMAX (Larger of VW or VH) ========== */
/* If viewport is 1000px wide × 800px tall: */
/* vmax uses 1000px (larger dimension) */

.size-50vmax {
  width: 50vmax;
  /* = 500px (50% of 1000px) */
}

/* ========== CH (Character Width) ========== */
/* 1ch = width of "0" character in current font */
/* Useful for limiting line length */

.readable-text {
  max-width: 60ch;
  /* Limits line to ~60 characters */
  /* If "0" is 10px wide: max-width = 600px */
}

/* ========== EX (x-height) ========== */
/* 1ex = height of lowercase "x" in current font */
/* Rarely used, font-dependent */

.small-icon {
  width: 1ex;
  height: 1ex;
  /* Scales with font's x-height */
}`}),e.jsx(C,{title:"Relative Units Comparison - All in Pixels",children:e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"EM - Relative to Parent Font Size"}),e.jsxs("div",{className:"bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-6",children:[e.jsx("p",{className:"text-sm mb-4 text-zinc-600 dark:text-zinc-400",children:"Parent font-size: 16px"}),e.jsx("div",{className:"grid grid-cols-2 md:grid-cols-5 gap-4",children:[{em:.5,px:8,label:"0.5em = 8px"},{em:1,px:16,label:"1em = 16px"},{em:1.5,px:24,label:"1.5em = 24px"},{em:2,px:32,label:"2em = 32px"},{em:3,px:48,label:"3em = 48px"}].map(({em:i,px:l,label:o})=>e.jsxs("div",{className:"text-center",children:[e.jsx("div",{className:"bg-blue-500 mx-auto mb-2",style:{width:`${l}px`,height:`${l}px`}}),e.jsx("p",{className:"text-xs text-zinc-700 dark:text-zinc-300 font-mono",children:o})]},i))}),e.jsx("div",{className:"mt-4 p-3 bg-yellow-50 dark:bg-yellow-950/30 border border-yellow-200 dark:border-yellow-800 rounded",children:e.jsxs("p",{className:"text-sm text-yellow-900 dark:text-yellow-300",children:["⚠️ ",e.jsx("strong",{children:"Warning:"})," EM compounds with nesting! 1.5em inside 1.5em = 2.25em (36px)"]})})]})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"REM - Relative to Root (HTML) Font Size"}),e.jsxs("div",{className:"bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-lg p-6",children:[e.jsx("p",{className:"text-sm mb-4 text-zinc-600 dark:text-zinc-400",children:"Root font-size: 16px (browser default)"}),e.jsx("div",{className:"grid grid-cols-2 md:grid-cols-6 gap-4",children:[{rem:.5,px:8,label:"0.5rem = 8px"},{rem:.875,px:14,label:"0.875rem = 14px"},{rem:1,px:16,label:"1rem = 16px"},{rem:1.5,px:24,label:"1.5rem = 24px"},{rem:2,px:32,label:"2rem = 32px"},{rem:4,px:64,label:"4rem = 64px"}].map(({rem:i,px:l,label:o})=>e.jsxs("div",{className:"text-center",children:[e.jsx("div",{className:"bg-green-500 mx-auto mb-2",style:{width:`${l}px`,height:`${l}px`}}),e.jsx("p",{className:"text-xs text-zinc-700 dark:text-zinc-300 font-mono",children:o})]},i))}),e.jsx("div",{className:"mt-4 p-3 bg-green-100 dark:bg-green-900/30 border border-green-300 dark:border-green-700 rounded",children:e.jsxs("p",{className:"text-sm text-green-900 dark:text-green-300",children:["✓ ",e.jsx("strong",{children:"Best Practice:"})," REM doesn't compound! Always relative to root. Recommended for typography."]})})]})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Percentage (%) - Relative to Parent"}),e.jsxs("div",{className:"bg-purple-50 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-800 rounded-lg p-6",children:[e.jsx("p",{className:"text-sm mb-4 text-zinc-600 dark:text-zinc-400",children:"Parent width: 400px"}),e.jsx("div",{className:"space-y-3",children:[{percent:25,px:100,label:"25% = 100px"},{percent:50,px:200,label:"50% = 200px"},{percent:75,px:300,label:"75% = 300px"},{percent:100,px:400,label:"100% = 400px"}].map(({percent:i,px:l,label:o})=>e.jsxs("div",{children:[e.jsx("p",{className:"text-sm mb-1 text-zinc-700 dark:text-zinc-300 font-mono",children:o}),e.jsxs("div",{className:"bg-purple-500 h-12 flex items-center justify-center text-white font-bold",style:{width:`${i}%`,maxWidth:"400px"},children:[i,"%"]})]},i))})]})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"Viewport Units - Relative to Viewport Size"}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"bg-pink-50 dark:bg-pink-950/30 border border-pink-200 dark:border-pink-800 rounded-lg p-4",children:[e.jsx("h5",{className:"font-semibold text-pink-900 dark:text-pink-300 mb-3",children:"VW (Viewport Width)"}),e.jsx("p",{className:"text-sm mb-3 text-zinc-600 dark:text-zinc-400",children:"If viewport is 1000px wide:"}),e.jsxs("div",{className:"space-y-2 text-sm font-mono",children:[e.jsxs("div",{className:"flex justify-between p-2 bg-white dark:bg-pink-900/30 rounded",children:[e.jsx("span",{className:"text-zinc-700 dark:text-zinc-300",children:"10vw"}),e.jsx("span",{className:"text-pink-600 dark:text-pink-400",children:"= 100px"})]}),e.jsxs("div",{className:"flex justify-between p-2 bg-white dark:bg-pink-900/30 rounded",children:[e.jsx("span",{className:"text-zinc-700 dark:text-zinc-300",children:"25vw"}),e.jsx("span",{className:"text-pink-600 dark:text-pink-400",children:"= 250px"})]}),e.jsxs("div",{className:"flex justify-between p-2 bg-white dark:bg-pink-900/30 rounded",children:[e.jsx("span",{className:"text-zinc-700 dark:text-zinc-300",children:"50vw"}),e.jsx("span",{className:"text-pink-600 dark:text-pink-400",children:"= 500px"})]}),e.jsxs("div",{className:"flex justify-between p-2 bg-white dark:bg-pink-900/30 rounded",children:[e.jsx("span",{className:"text-zinc-700 dark:text-zinc-300",children:"100vw"}),e.jsx("span",{className:"text-pink-600 dark:text-pink-400",children:"= 1000px"})]})]})]}),e.jsxs("div",{className:"bg-cyan-50 dark:bg-cyan-950/30 border border-cyan-200 dark:border-cyan-800 rounded-lg p-4",children:[e.jsx("h5",{className:"font-semibold text-cyan-900 dark:text-cyan-300 mb-3",children:"VH (Viewport Height)"}),e.jsx("p",{className:"text-sm mb-3 text-zinc-600 dark:text-zinc-400",children:"If viewport is 800px tall:"}),e.jsxs("div",{className:"space-y-2 text-sm font-mono",children:[e.jsxs("div",{className:"flex justify-between p-2 bg-white dark:bg-cyan-900/30 rounded",children:[e.jsx("span",{className:"text-zinc-700 dark:text-zinc-300",children:"10vh"}),e.jsx("span",{className:"text-cyan-600 dark:text-cyan-400",children:"= 80px"})]}),e.jsxs("div",{className:"flex justify-between p-2 bg-white dark:bg-cyan-900/30 rounded",children:[e.jsx("span",{className:"text-zinc-700 dark:text-zinc-300",children:"25vh"}),e.jsx("span",{className:"text-cyan-600 dark:text-cyan-400",children:"= 200px"})]}),e.jsxs("div",{className:"flex justify-between p-2 bg-white dark:bg-cyan-900/30 rounded",children:[e.jsx("span",{className:"text-zinc-700 dark:text-zinc-300",children:"50vh"}),e.jsx("span",{className:"text-cyan-600 dark:text-cyan-400",children:"= 400px"})]}),e.jsxs("div",{className:"flex justify-between p-2 bg-white dark:bg-cyan-900/30 rounded",children:[e.jsx("span",{className:"text-zinc-700 dark:text-zinc-300",children:"100vh"}),e.jsx("span",{className:"text-cyan-600 dark:text-cyan-400",children:"= 800px"})]})]})]})]})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-3 text-zinc-700 dark:text-zinc-300",children:"CH - Character Width Unit"}),e.jsxs("div",{className:"bg-orange-50 dark:bg-orange-950/30 border border-orange-200 dark:border-orange-800 rounded-lg p-6",children:[e.jsx("p",{className:"text-sm mb-4 text-zinc-600 dark:text-zinc-400",children:'1ch = width of "0" character (useful for limiting line length)'}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-2 text-zinc-700 dark:text-zinc-300",children:"40ch width (optimal for mobile):"}),e.jsx("div",{className:"bg-white dark:bg-orange-900/30 p-4 rounded",style:{maxWidth:"40ch"},children:e.jsx("p",{className:"text-sm text-zinc-700 dark:text-zinc-300",children:"This text is limited to 40 characters wide, perfect for mobile reading. Each line is comfortable to read."})})]}),e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-semibold mb-2 text-zinc-700 dark:text-zinc-300",children:"65ch width (optimal for desktop):"}),e.jsx("div",{className:"bg-white dark:bg-orange-900/30 p-4 rounded",style:{maxWidth:"65ch"},children:e.jsx("p",{className:"text-sm text-zinc-700 dark:text-zinc-300",children:"This text is limited to 65 characters wide, which is considered optimal for desktop reading. Studies show 50-75 characters per line is most readable."})})]})]})]})]}),e.jsxs("div",{className:"bg-zinc-100 dark:bg-zinc-800 rounded-lg p-6",children:[e.jsx("h4",{className:"font-semibold mb-4 text-zinc-900 dark:text-zinc-100",children:"Complete Conversion Reference"}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-sm",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b-2 border-zinc-300 dark:border-zinc-600",children:[e.jsx("th",{className:"text-left p-2 text-zinc-700 dark:text-zinc-300",children:"Unit"}),e.jsx("th",{className:"text-left p-2 text-zinc-700 dark:text-zinc-300",children:"Relative To"}),e.jsx("th",{className:"text-left p-2 text-zinc-700 dark:text-zinc-300",children:"Example"}),e.jsx("th",{className:"text-left p-2 text-zinc-700 dark:text-zinc-300",children:"In Pixels"})]})}),e.jsxs("tbody",{className:"text-zinc-600 dark:text-zinc-400",children:[e.jsxs("tr",{className:"border-b border-zinc-200 dark:border-zinc-700",children:[e.jsx("td",{className:"p-2 font-mono font-bold",children:"em"}),e.jsx("td",{className:"p-2",children:"Parent font-size"}),e.jsx("td",{className:"p-2 font-mono",children:"1.5em"}),e.jsx("td",{className:"p-2",children:"24px (if parent is 16px)"})]}),e.jsxs("tr",{className:"border-b border-zinc-200 dark:border-zinc-700",children:[e.jsx("td",{className:"p-2 font-mono font-bold",children:"rem"}),e.jsx("td",{className:"p-2",children:"Root font-size"}),e.jsx("td",{className:"p-2 font-mono",children:"1.5rem"}),e.jsx("td",{className:"p-2",children:"24px (if root is 16px)"})]}),e.jsxs("tr",{className:"border-b border-zinc-200 dark:border-zinc-700",children:[e.jsx("td",{className:"p-2 font-mono font-bold",children:"%"}),e.jsx("td",{className:"p-2",children:"Parent size"}),e.jsx("td",{className:"p-2 font-mono",children:"50%"}),e.jsx("td",{className:"p-2",children:"200px (if parent is 400px)"})]}),e.jsxs("tr",{className:"border-b border-zinc-200 dark:border-zinc-700",children:[e.jsx("td",{className:"p-2 font-mono font-bold",children:"vw"}),e.jsx("td",{className:"p-2",children:"Viewport width"}),e.jsx("td",{className:"p-2 font-mono",children:"10vw"}),e.jsx("td",{className:"p-2",children:"100px (if viewport is 1000px)"})]}),e.jsxs("tr",{className:"border-b border-zinc-200 dark:border-zinc-700",children:[e.jsx("td",{className:"p-2 font-mono font-bold",children:"vh"}),e.jsx("td",{className:"p-2",children:"Viewport height"}),e.jsx("td",{className:"p-2 font-mono",children:"50vh"}),e.jsx("td",{className:"p-2",children:"400px (if viewport is 800px)"})]}),e.jsxs("tr",{className:"border-b border-zinc-200 dark:border-zinc-700",children:[e.jsx("td",{className:"p-2 font-mono font-bold",children:"vmin"}),e.jsx("td",{className:"p-2",children:"Smaller viewport dimension"}),e.jsx("td",{className:"p-2 font-mono",children:"50vmin"}),e.jsx("td",{className:"p-2",children:"400px (if min is 800px)"})]}),e.jsxs("tr",{className:"border-b border-zinc-200 dark:border-zinc-700",children:[e.jsx("td",{className:"p-2 font-mono font-bold",children:"vmax"}),e.jsx("td",{className:"p-2",children:"Larger viewport dimension"}),e.jsx("td",{className:"p-2 font-mono",children:"50vmax"}),e.jsx("td",{className:"p-2",children:"500px (if max is 1000px)"})]}),e.jsxs("tr",{children:[e.jsx("td",{className:"p-2 font-mono font-bold",children:"ch"}),e.jsx("td",{className:"p-2",children:'Width of "0" character'}),e.jsx("td",{className:"p-2 font-mono",children:"60ch"}),e.jsx("td",{className:"p-2",children:'~600px (if "0" is 10px wide)'})]})]})]})})]})]})})]}),e.jsxs("section",{children:[e.jsx("h2",{className:"text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4",children:"When to Use Each Unit"}),e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-lg p-6",children:[e.jsx("h3",{className:"font-semibold text-green-900 dark:text-green-300 mb-4",children:"✅ Best Practices"}),e.jsxs("ul",{className:"space-y-3 text-sm text-zinc-700 dark:text-zinc-300",children:[e.jsxs("li",{className:"flex gap-2",children:[e.jsx("span",{className:"font-bold text-green-600 dark:text-green-400",children:"rem:"}),e.jsx("span",{children:"Typography (font-size, line-height, margins) - scales with user preferences"})]}),e.jsxs("li",{className:"flex gap-2",children:[e.jsx("span",{className:"font-bold text-green-600 dark:text-green-400",children:"%:"}),e.jsx("span",{children:"Widths, flexible layouts - responsive to parent container"})]}),e.jsxs("li",{className:"flex gap-2",children:[e.jsx("span",{className:"font-bold text-green-600 dark:text-green-400",children:"vw/vh:"}),e.jsx("span",{children:"Full-screen sections, hero images, viewport-relative sizing"})]}),e.jsxs("li",{className:"flex gap-2",children:[e.jsx("span",{className:"font-bold text-green-600 dark:text-green-400",children:"ch:"}),e.jsx("span",{children:"Text line length limits (max-width: 65ch for readability)"})]}),e.jsxs("li",{className:"flex gap-2",children:[e.jsx("span",{className:"font-bold text-green-600 dark:text-green-400",children:"px:"}),e.jsx("span",{children:"Borders (1px), small fixed sizes, precise control"})]})]})]}),e.jsxs("div",{className:"bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 rounded-lg p-6",children:[e.jsx("h3",{className:"font-semibold text-red-900 dark:text-red-300 mb-4",children:"❌ Avoid"}),e.jsxs("ul",{className:"space-y-3 text-sm text-zinc-700 dark:text-zinc-300",children:[e.jsxs("li",{className:"flex gap-2",children:[e.jsx("span",{className:"font-bold text-red-600 dark:text-red-400",children:"px:"}),e.jsx("span",{children:"For font sizes - doesn't respect user zoom/accessibility"})]}),e.jsxs("li",{className:"flex gap-2",children:[e.jsx("span",{className:"font-bold text-red-600 dark:text-red-400",children:"em:"}),e.jsx("span",{children:"For spacing - compounds with nesting, hard to predict"})]}),e.jsxs("li",{className:"flex gap-2",children:[e.jsx("span",{className:"font-bold text-red-600 dark:text-red-400",children:"pt/cm/in:"}),e.jsx("span",{children:"For screen - designed for print media"})]}),e.jsxs("li",{className:"flex gap-2",children:[e.jsx("span",{className:"font-bold text-red-600 dark:text-red-400",children:"100vw:"}),e.jsx("span",{children:"If scrollbar exists - causes horizontal scroll"})]}),e.jsxs("li",{className:"flex gap-2",children:[e.jsx("span",{className:"font-bold text-red-600 dark:text-red-400",children:"Fixed px:"}),e.jsx("span",{children:"For responsive layouts - won't adapt to different screens"})]})]})]})]}),e.jsx(w,{title:"Modern Best Practice: REM-based Spacing System",code:`/* ========== Recommended Approach ========== */

/* 1. Set root font size (optional, default is 16px) */
html {
  font-size: 16px;
  /* Now 1rem = 16px */
}

/* 2. Use REM for all typography */
h1 { font-size: 2.5rem;    /* 40px */ }
h2 { font-size: 2rem;      /* 32px */ }
h3 { font-size: 1.5rem;    /* 24px */ }
p  { font-size: 1rem;      /* 16px */ }
small { font-size: 0.875rem; /* 14px */ }

/* 3. Use REM for spacing (consistent scale) */
:root {
  --space-xs: 0.25rem;   /* 4px */
  --space-sm: 0.5rem;    /* 8px */
  --space-md: 1rem;      /* 16px */
  --space-lg: 1.5rem;    /* 24px */
  --space-xl: 2rem;      /* 32px */
  --space-2xl: 3rem;     /* 48px */
  --space-3xl: 4rem;     /* 64px */
}

.component {
  padding: var(--space-md);      /* 16px */
  margin-bottom: var(--space-lg); /* 24px */
}

/* 4. Use % for widths */
.container {
  width: 100%;
  max-width: 1200px;  /* px for max-width is OK */
}

.column {
  width: 50%;  /* Half of parent */
}

/* 5. Use vw/vh for viewport-relative */
.hero {
  height: 100vh;  /* Full viewport height */
  width: 100vw;   /* Full viewport width */
}

.hero-title {
  font-size: clamp(2rem, 5vw, 4rem);
  /* Responsive: min 32px, scales with viewport, max 64px */
}

/* 6. Use ch for line length */
.article-content {
  max-width: 65ch;  /* Optimal reading width */
}

/* 7. Use px only for borders and small fixed values */
.card {
  border: 1px solid #e5e7eb;  /* px for borders */
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);  /* px for shadows */
}

/* ========== Result: Fully Responsive, Accessible ========== */
/* ✓ Typography scales with user preferences */
/* ✓ Spacing is consistent */
/* ✓ Layout adapts to viewport */
/* ✓ Text remains readable */
/* ✓ Easy to maintain */`})]}),e.jsx(G,{type:"success",title:"CSS Units Best Practices Summary",children:e.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-3 text-emerald-900 dark:text-emerald-300",children:"Modern Recommendations"}),e.jsxs("ul",{className:"space-y-2 text-sm",children:[e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"rem"})," for all typography and spacing"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"%"})," for flexible widths"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"vw/vh"})," for viewport-relative sizing"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"ch"})," for text line length (max-width: 65ch)"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"px"})," only for borders (1px) and tiny values"]}),e.jsxs("li",{children:["✓ ",e.jsx("strong",{children:"clamp()"})," for responsive fluid typography"]})]})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-3 text-emerald-900 dark:text-emerald-300",children:"Quick Conversions (16px root)"}),e.jsxs("ul",{className:"space-y-1 text-sm font-mono",children:[e.jsx("li",{children:"0.5rem = 8px"}),e.jsx("li",{children:"0.875rem = 14px"}),e.jsx("li",{children:"1rem = 16px"}),e.jsx("li",{children:"1.25rem = 20px"}),e.jsx("li",{children:"1.5rem = 24px"}),e.jsx("li",{children:"2rem = 32px"}),e.jsx("li",{children:"3rem = 48px"}),e.jsx("li",{children:"4rem = 64px"})]})]})]})})]})}const Xg=Hp([{path:"/",Component:fg,children:[{index:!0,Component:gg},{path:"introduction",Component:jg},{path:"types",Component:vg},{path:"selectors",Component:yg},{path:"colors",Component:kg},{path:"background",Component:wg},{path:"borders",Component:zg},{path:"margin",Component:Ng},{path:"padding",Component:Sg},{path:"box-model",Component:Cg},{path:"width-height",Component:Tg},{path:"text",Component:Eg},{path:"fonts",Component:Rg},{path:"icons",Component:Pg},{path:"links",Component:Mg},{path:"lists",Component:Dg},{path:"tables",Component:Lg},{path:"display",Component:Fg},{path:"position",Component:Ig},{path:"float",Component:Ag},{path:"flexbox",Component:Bg},{path:"grid",Component:Og},{path:"responsive",Component:_g},{path:"transforms",Component:Ug},{path:"transitions",Component:Hg},{path:"animations",Component:Wg},{path:"variables",Component:Vg},{path:"functions",Component:$g},{path:"filters",Component:Gg},{path:"best-practices",Component:qg},{path:"units",Component:Yg}]}]);function Qg(){return e.jsx(hg,{children:e.jsx(up,{router:Xg})})}Nh.createRoot(document.getElementById("root")).render(e.jsx(Qg,{}));
