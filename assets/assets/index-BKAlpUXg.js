(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const u of document.querySelectorAll('link[rel="modulepreload"]'))s(u);new MutationObserver(u=>{for(const f of u)if(f.type==="childList")for(const h of f.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function a(u){const f={};return u.integrity&&(f.integrity=u.integrity),u.referrerPolicy&&(f.referrerPolicy=u.referrerPolicy),u.crossOrigin==="use-credentials"?f.credentials="include":u.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function s(u){if(u.ep)return;u.ep=!0;const f=a(u);fetch(u.href,f)}})();function nM(o){return o&&o.__esModule&&Object.prototype.hasOwnProperty.call(o,"default")?o.default:o}var jh={exports:{}},Ko={};var Ig;function iM(){if(Ig)return Ko;Ig=1;var o=Symbol.for("react.transitional.element"),n=Symbol.for("react.fragment");function a(s,u,f){var h=null;if(f!==void 0&&(h=""+f),u.key!==void 0&&(h=""+u.key),"key"in u){f={};for(var d in u)d!=="key"&&(f[d]=u[d])}else f=u;return u=f.ref,{$$typeof:o,type:s,key:h,ref:u!==void 0?u:null,props:f}}return Ko.Fragment=n,Ko.jsx=a,Ko.jsxs=a,Ko}var Bg;function aM(){return Bg||(Bg=1,jh.exports=iM()),jh.exports}var Tt=aM(),Zh={exports:{}},ce={};var Fg;function rM(){if(Fg)return ce;Fg=1;var o=Symbol.for("react.transitional.element"),n=Symbol.for("react.portal"),a=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),u=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),x=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),g=Symbol.for("react.activity"),v=Symbol.for("react.view_transition"),M=Symbol.iterator;function T(I){return I===null||typeof I!="object"?null:(I=M&&I[M]||I["@@iterator"],typeof I=="function"?I:null)}var C={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},y=Object.assign,S={};function U(I,ft,J){this.props=I,this.context=ft,this.refs=S,this.updater=J||C}U.prototype.isReactComponent={},U.prototype.setState=function(I,ft){if(typeof I!="object"&&typeof I!="function"&&I!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,I,ft,"setState")},U.prototype.forceUpdate=function(I){this.updater.enqueueForceUpdate(this,I,"forceUpdate")};function D(){}D.prototype=U.prototype;function L(I,ft,J){this.props=I,this.context=ft,this.refs=S,this.updater=J||C}var H=L.prototype=new D;H.constructor=L,y(H,U.prototype),H.isPureReactComponent=!0;var O=Array.isArray;function P(){}var q={H:null,A:null,T:null,S:null},w=Object.prototype.hasOwnProperty;function R(I,ft,J){var nt=J.ref;return{$$typeof:o,type:I,key:ft,ref:nt!==void 0?nt:null,props:J}}function G(I,ft){return R(I.type,ft,I.props)}function et(I){return typeof I=="object"&&I!==null&&I.$$typeof===o}function lt(I){var ft={"=":"=0",":":"=2"};return"$"+I.replace(/[=:]/g,function(J){return ft[J]})}var mt=/\/+/g;function ct(I,ft){return typeof I=="object"&&I!==null&&I.key!=null?lt(""+I.key):ft.toString(36)}function j(I){switch(I.status){case"fulfilled":return I.value;case"rejected":throw I.reason;default:switch(typeof I.status=="string"?I.then(P,P):(I.status="pending",I.then(function(ft){I.status==="pending"&&(I.status="fulfilled",I.value=ft)},function(ft){I.status==="pending"&&(I.status="rejected",I.reason=ft)})),I.status){case"fulfilled":return I.value;case"rejected":throw I.reason}}throw I}function rt(I,ft,J,nt,yt){var zt=typeof I;(zt==="undefined"||zt==="boolean")&&(I=null);var Rt=!1;if(I===null)Rt=!0;else switch(zt){case"bigint":case"string":case"number":Rt=!0;break;case"object":switch(I.$$typeof){case o:case n:Rt=!0;break;case _:return Rt=I._init,rt(Rt(I._payload),ft,J,nt,yt)}}if(Rt)return yt=yt(I),Rt=nt===""?"."+ct(I,0):nt,O(yt)?(J="",Rt!=null&&(J=Rt.replace(mt,"$&/")+"/"),rt(yt,ft,J,"",function(oe){return oe})):yt!=null&&(et(yt)&&(yt=G(yt,J+(yt.key==null||I&&I.key===yt.key?"":(""+yt.key).replace(mt,"$&/")+"/")+Rt)),ft.push(yt)),1;Rt=0;var Mt=nt===""?".":nt+":";if(O(I))for(var Vt=0;Vt<I.length;Vt++)nt=I[Vt],zt=Mt+ct(nt,Vt),Rt+=rt(nt,ft,J,zt,yt);else if(Vt=T(I),typeof Vt=="function")for(I=Vt.call(I),Vt=0;!(nt=I.next()).done;)nt=nt.value,zt=Mt+ct(nt,Vt++),Rt+=rt(nt,ft,J,zt,yt);else if(zt==="object"){if(typeof I.then=="function")return rt(j(I),ft,J,nt,yt);throw ft=String(I),Error("Objects are not valid as a React child (found: "+(ft==="[object Object]"?"object with keys {"+Object.keys(I).join(", ")+"}":ft)+"). If you meant to render a collection of children, use an array instead.")}return Rt}function K(I,ft,J){if(I==null)return I;var nt=[],yt=0;return rt(I,nt,"","",function(zt){return ft.call(J,zt,yt++)}),nt}function gt(I){if(I._status===-1){var ft=I._result,J=ft();J.then(function(nt){(I._status===0||I._status===-1)&&(I._status=1,I._result=nt,J.status===void 0&&(J.status="fulfilled",J.value=nt))},function(nt){(I._status===0||I._status===-1)&&(I._status=2,I._result=nt,J.status===void 0&&(J.status="rejected",J.reason=nt))}),I._status===-1&&(I._status=0,I._result=J)}if(I._status===1)return I._result.default;throw I._result}var _t=typeof reportError=="function"?reportError:function(I){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var ft=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof I=="object"&&I!==null&&typeof I.message=="string"?String(I.message):String(I),error:I});if(!window.dispatchEvent(ft))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",I);return}console.error(I)};function kt(I){var ft=q.T,J={};J.types=ft!==null?ft.types:null,q.T=J;try{var nt=I(),yt=q.S;yt!==null&&yt(J,nt),typeof nt=="object"&&nt!==null&&typeof nt.then=="function"&&nt.then(P,_t)}catch(zt){_t(zt)}finally{ft!==null&&J.types!==null&&(ft.types=J.types),q.T=ft}}function fe(I){var ft=q.T;if(ft!==null){var J=ft.types;J===null?ft.types=[I]:J.indexOf(I)===-1&&J.push(I)}else kt(fe.bind(null,I))}var be={map:K,forEach:function(I,ft,J){K(I,function(){ft.apply(this,arguments)},J)},count:function(I){var ft=0;return K(I,function(){ft++}),ft},toArray:function(I){return K(I,function(ft){return ft})||[]},only:function(I){if(!et(I))throw Error("React.Children.only expected to receive a single React element child.");return I}};return ce.Activity=g,ce.Children=be,ce.Component=U,ce.Fragment=a,ce.Profiler=u,ce.PureComponent=L,ce.StrictMode=s,ce.Suspense=x,ce.ViewTransition=v,ce.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=q,ce.__COMPILER_RUNTIME={__proto__:null,c:function(I){return q.H.useMemoCache(I)}},ce.addTransitionType=fe,ce.cache=function(I){return function(){return I.apply(null,arguments)}},ce.cacheSignal=function(){return null},ce.cloneElement=function(I,ft,J){if(I==null)throw Error("The argument must be a React element, but you passed "+I+".");var nt=y({},I.props),yt=I.key;if(ft!=null)for(zt in ft.key!==void 0&&(yt=""+ft.key),ft)!w.call(ft,zt)||zt==="key"||zt==="__self"||zt==="__source"||zt==="ref"&&ft.ref===void 0||(nt[zt]=ft[zt]);var zt=arguments.length-2;if(zt===1)nt.children=J;else if(1<zt){for(var Rt=Array(zt),Mt=0;Mt<zt;Mt++)Rt[Mt]=arguments[Mt+2];nt.children=Rt}return R(I.type,yt,nt)},ce.createContext=function(I){return I={$$typeof:h,_currentValue:I,_currentValue2:I,_threadCount:0,Provider:null,Consumer:null},I.Provider=I,I.Consumer={$$typeof:f,_context:I},I},ce.createElement=function(I,ft,J){var nt,yt={},zt=null;if(ft!=null)for(nt in ft.key!==void 0&&(zt=""+ft.key),ft)w.call(ft,nt)&&nt!=="key"&&nt!=="__self"&&nt!=="__source"&&(yt[nt]=ft[nt]);var Rt=arguments.length-2;if(Rt===1)yt.children=J;else if(1<Rt){for(var Mt=Array(Rt),Vt=0;Vt<Rt;Vt++)Mt[Vt]=arguments[Vt+2];yt.children=Mt}if(I&&I.defaultProps)for(nt in Rt=I.defaultProps,Rt)yt[nt]===void 0&&(yt[nt]=Rt[nt]);return R(I,zt,yt)},ce.createRef=function(){return{current:null}},ce.forwardRef=function(I){return{$$typeof:d,render:I}},ce.isValidElement=et,ce.lazy=function(I){return{$$typeof:_,_payload:{_status:-1,_result:I},_init:gt}},ce.memo=function(I,ft){return{$$typeof:m,type:I,compare:ft===void 0?null:ft}},ce.startTransition=kt,ce.unstable_useCacheRefresh=function(){return q.H.useCacheRefresh()},ce.use=function(I){return q.H.use(I)},ce.useActionState=function(I,ft,J){return q.H.useActionState(I,ft,J)},ce.useCallback=function(I,ft){return q.H.useCallback(I,ft)},ce.useContext=function(I){return q.H.useContext(I)},ce.useDebugValue=function(){},ce.useDeferredValue=function(I,ft){return q.H.useDeferredValue(I,ft)},ce.useEffect=function(I,ft){return q.H.useEffect(I,ft)},ce.useEffectEvent=function(I){return q.H.useEffectEvent(I)},ce.useId=function(){return q.H.useId()},ce.useImperativeHandle=function(I,ft,J){return q.H.useImperativeHandle(I,ft,J)},ce.useInsertionEffect=function(I,ft){return q.H.useInsertionEffect(I,ft)},ce.useLayoutEffect=function(I,ft){return q.H.useLayoutEffect(I,ft)},ce.useMemo=function(I,ft){return q.H.useMemo(I,ft)},ce.useOptimistic=function(I,ft){return q.H.useOptimistic(I,ft)},ce.useReducer=function(I,ft,J){return q.H.useReducer(I,ft,J)},ce.useRef=function(I){return q.H.useRef(I)},ce.useState=function(I){return q.H.useState(I)},ce.useSyncExternalStore=function(I,ft,J){return q.H.useSyncExternalStore(I,ft,J)},ce.useTransition=function(){return q.H.useTransition()},ce.version="19.3.1",ce}var Hg;function Sp(){return Hg||(Hg=1,Zh.exports=rM()),Zh.exports}var qr=Sp();const sM=nM(qr);var Kh={exports:{}},Qo={},Qh={exports:{}},Jh={};var Vg;function oM(){return Vg||(Vg=1,(function(o){function n(j,rt){var K=j.length;j.push(rt);t:for(;0<K;){var gt=K-1>>>1,_t=j[gt];if(0<u(_t,rt))j[gt]=rt,j[K]=_t,K=gt;else break t}}function a(j){return j.length===0?null:j[0]}function s(j){if(j.length===0)return null;var rt=j[0],K=j.pop();if(K!==rt){j[0]=K;t:for(var gt=0,_t=j.length,kt=_t>>>1;gt<kt;){var fe=2*(gt+1)-1,be=j[fe],I=fe+1,ft=j[I];if(0>u(be,K))I<_t&&0>u(ft,be)?(j[gt]=ft,j[I]=K,gt=I):(j[gt]=be,j[fe]=K,gt=fe);else if(I<_t&&0>u(ft,K))j[gt]=ft,j[I]=K,gt=I;else break t}}return rt}function u(j,rt){var K=j.sortIndex-rt.sortIndex;return K!==0?K:j.id-rt.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var x=[],m=[],_=1,g=null,v=3,M=!1,T=!1,C=!1,y=!1,S=typeof setTimeout=="function"?setTimeout:null,U=typeof clearTimeout=="function"?clearTimeout:null,D=typeof setImmediate<"u"?setImmediate:null;function L(j){for(var rt=a(m);rt!==null;){if(rt.callback===null)s(m);else if(rt.startTime<=j)s(m),rt.sortIndex=rt.expirationTime,n(x,rt);else break;rt=a(m)}}function H(j){if(C=!1,L(j),!T)if(a(x)!==null)T=!0,O||(O=!0,et());else{var rt=a(m);rt!==null&&ct(H,rt.startTime-j)}}var O=!1,P=-1,q=5,w=-1;function R(){return y?!0:!(o.unstable_now()-w<q)}function G(){if(y=!1,O){var j=o.unstable_now();w=j;var rt=!0;try{t:{T=!1,C&&(C=!1,U(P),P=-1),M=!0;var K=v;try{e:{for(L(j),g=a(x);g!==null&&!(g.expirationTime>j&&R());){var gt=g.callback;if(typeof gt=="function"){g.callback=null,v=g.priorityLevel;var _t=gt(g.expirationTime<=j);if(j=o.unstable_now(),typeof _t=="function"){g.callback=_t,L(j),rt=!0;break e}g===a(x)&&s(x),L(j)}else s(x);g=a(x)}if(g!==null)rt=!0;else{var kt=a(m);kt!==null&&ct(H,kt.startTime-j),rt=!1}}break t}finally{g=null,v=K,M=!1}rt=void 0}}finally{rt?et():O=!1}}}var et;if(typeof D=="function")et=function(){D(G)};else if(typeof MessageChannel<"u"){var lt=new MessageChannel,mt=lt.port2;lt.port1.onmessage=G,et=function(){mt.postMessage(null)}}else et=function(){S(G,0)};function ct(j,rt){P=S(function(){j(o.unstable_now())},rt)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(j){j.callback=null},o.unstable_forceFrameRate=function(j){0>j||125<j?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):q=0<j?Math.floor(1e3/j):5},o.unstable_getCurrentPriorityLevel=function(){return v},o.unstable_next=function(j){switch(v){case 1:case 2:case 3:var rt=3;break;default:rt=v}var K=v;v=rt;try{return j()}finally{v=K}},o.unstable_requestPaint=function(){y=!0},o.unstable_runWithPriority=function(j,rt){switch(j){case 1:case 2:case 3:case 4:case 5:break;default:j=3}var K=v;v=j;try{return rt()}finally{v=K}},o.unstable_scheduleCallback=function(j,rt,K){var gt=o.unstable_now();switch(typeof K=="object"&&K!==null?(K=K.delay,K=typeof K=="number"&&0<K?gt+K:gt):K=gt,j){case 1:var _t=-1;break;case 2:_t=250;break;case 5:_t=1073741823;break;case 4:_t=1e4;break;default:_t=5e3}return _t=K+_t,j={id:_++,callback:rt,priorityLevel:j,startTime:K,expirationTime:_t,sortIndex:-1},K>gt?(j.sortIndex=K,n(m,j),a(x)===null&&j===a(m)&&(C?(U(P),P=-1):C=!0,ct(H,K-gt))):(j.sortIndex=_t,n(x,j),T||M||(T=!0,O||(O=!0,et()))),j},o.unstable_shouldYield=R,o.unstable_wrapCallback=function(j){var rt=v;return function(){var K=v;v=rt;try{return j.apply(this,arguments)}finally{v=K}}}})(Jh)),Jh}var Gg;function lM(){return Gg||(Gg=1,Qh.exports=oM()),Qh.exports}var $h={exports:{}},wn={};var Xg;function uM(){if(Xg)return wn;Xg=1;var o=Sp();function n(_){var g="https://react.dev/errors/"+_;if(1<arguments.length){g+="?args[]="+encodeURIComponent(arguments[1]);for(var v=2;v<arguments.length;v++)g+="&args[]="+encodeURIComponent(arguments[v])}return"Minified React error #"+_+"; visit "+g+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function a(){}var s={d:{f:a,r:function(){throw Error(n(522))},D:a,C:a,L:a,m:a,X:a,S:a,M:a},p:0,findDOMNode:null},u=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(_,g,v){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:u,key:M==null?null:M===h?h:""+M,children:_,containerInfo:g,implementation:v}}var x=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(_,g){if(_==="font")return"";if(typeof g=="string")return g==="use-credentials"?g:""}return wn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,wn.browser=function(_){return{$$typeof:f,_reason:_}},wn.createPortal=function(_,g){var v=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!g||g.nodeType!==1&&g.nodeType!==9&&g.nodeType!==11)throw Error(n(299));return d(_,g,null,v)},wn.flushSync=function(_){var g=x.T,v=s.p;try{if(x.T=null,s.p=2,_)return _()}finally{x.T=g,s.p=v,s.d.f()}},wn.preconnect=function(_,g){typeof _=="string"&&(g?(g=g.crossOrigin,g=typeof g=="string"?g==="use-credentials"?g:"":void 0):g=null,s.d.C(_,g))},wn.prefetchDNS=function(_){typeof _=="string"&&s.d.D(_)},wn.preinit=function(_,g){if(typeof _=="string"&&g&&typeof g.as=="string"){var v=g.as,M=m(v,g.crossOrigin),T=typeof g.integrity=="string"?g.integrity:void 0,C=typeof g.fetchPriority=="string"?g.fetchPriority:void 0;v==="style"?s.d.S(_,typeof g.precedence=="string"?g.precedence:void 0,{crossOrigin:M,integrity:T,fetchPriority:C}):v==="script"&&s.d.X(_,{crossOrigin:M,integrity:T,fetchPriority:C,nonce:typeof g.nonce=="string"?g.nonce:void 0})}},wn.preinitModule=function(_,g){if(typeof _=="string")if(typeof g=="object"&&g!==null){if(g.as==null||g.as==="script"){var v=m(g.as,g.crossOrigin);s.d.M(_,{crossOrigin:v,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}}else g==null&&s.d.M(_)},wn.preload=function(_,g){if(typeof _=="string"&&typeof g=="object"&&g!==null&&typeof g.as=="string"){var v=g.as,M=m(v,g.crossOrigin);s.d.L(_,v,{crossOrigin:M,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,type:typeof g.type=="string"?g.type:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0,referrerPolicy:typeof g.referrerPolicy=="string"?g.referrerPolicy:void 0,imageSrcSet:typeof g.imageSrcSet=="string"?g.imageSrcSet:void 0,imageSizes:typeof g.imageSizes=="string"?g.imageSizes:void 0,media:typeof g.media=="string"?g.media:void 0})}},wn.preloadModule=function(_,g){if(typeof _=="string")if(g){var v=m(g.as,g.crossOrigin);s.d.m(_,{as:typeof g.as=="string"&&g.as!=="script"?g.as:void 0,crossOrigin:v,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}else s.d.m(_)},wn.requestFormReset=function(_){s.d.r(_)},wn.unstable_batchedUpdates=function(_,g){return _(g)},wn.useFormState=function(_,g,v){return x.H.useFormState(_,g,v)},wn.useFormStatus=function(){return x.H.useHostTransitionStatus()},wn.version="19.3.1",wn}var qg;function cM(){if(qg)return $h.exports;qg=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(n){console.error(n)}}return o(),$h.exports=uM(),$h.exports}var kg;function fM(){if(kg)return Qo;kg=1;var o=lM(),n=Sp(),a=cM();function s(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var i=2;i<arguments.length;i++)e+="&args[]="+encodeURIComponent(arguments[i])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function u(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var e=t,i=e;i&&!i.alternate;)e=i,(e.flags&4098)!==0&&(t=e.return),i=e.return;for(;e.return;)e=e.return;return e.tag===3?t:null}function h(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function d(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function x(t){if(f(t)!==t)throw Error(s(188))}function m(t){var e=t.alternate;if(!e){if(e=f(t),e===null)throw Error(s(188));return e!==t?null:t}for(var i=t,r=e;;){var l=i.return;if(l===null)break;var c=l.alternate;if(c===null){if(r=l.return,r!==null){i=r;continue}break}if(l.child===c.child){for(c=l.child;c;){if(c===i)return x(l),t;if(c===r)return x(l),e;c=c.sibling}throw Error(s(188))}if(i.return!==r.return)i=l,r=c;else{for(var p=!1,b=l.child;b;){if(b===i){p=!0,i=l,r=c;break}if(b===r){p=!0,r=l,i=c;break}b=b.sibling}if(!p){for(b=c.child;b;){if(b===i){p=!0,i=c,r=l;break}if(b===r){p=!0,r=c,i=l;break}b=b.sibling}if(!p)throw Error(s(189))}}if(i.alternate!==r)throw Error(s(190))}if(i.tag!==3)throw Error(s(188));return i.stateNode.current===i?t:e}function _(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=_(t),e!==null)return e;t=t.sibling}return null}function g(t,e,i,r,l,c){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&i(t,r,l,c)||(t.tag!==22||t.memoizedState===null)&&(e||t.tag!==5&&t.tag!==27)&&g(t.child,e,i,r,l,c))return!0;t=t.sibling}return!1}function v(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function M(t){var e=!1;for(t=t.return;t!==null&&(t.tag===4&&(e=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return e}function T(t){var e=[null,null],i=v(t);return i===null||C(e,t,i.child,{foundSelf:!1}),e}function C(t,e,i,r){for(;i!==null;){if(i===e)r.foundSelf=!0;else if(i.tag===5||i.tag===27||i.tag===6){if(r.foundSelf)return t[1]=i,!0;t[0]=i}else if((i.tag!==22||i.memoizedState===null)&&C(t,e,i.child,r))return!0;i=i.sibling}return!1}function y(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var S=null,U=null;function D(t,e,i){return t===i?!0:t===e?(S=t,!0):!1}function L(t,e,i){return t===i?(U=t,!1):t===e?(U!==null&&(S=t),!0):!1}function H(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function O(t,e,i){for(var r=0,l=t;l;l=i(l))r++;l=0;for(var c=e;c;c=i(c))l++;for(;0<r-l;)t=i(t),r--;for(;0<l-r;)e=i(e),l--;for(;r--;){if(t===e||e!==null&&t===e.alternate)return t;t=i(t),e=i(e)}return null}var P=Object.assign,q=Symbol.for("react.element"),w=Symbol.for("react.transitional.element"),R=Symbol.for("react.portal"),G=Symbol.for("react.fragment"),et=Symbol.for("react.strict_mode"),lt=Symbol.for("react.profiler"),mt=Symbol.for("react.consumer"),ct=Symbol.for("react.context"),j=Symbol.for("react.forward_ref"),rt=Symbol.for("react.suspense"),K=Symbol.for("react.suspense_list"),gt=Symbol.for("react.memo"),_t=Symbol.for("react.lazy"),kt=Symbol.for("react.activity"),fe=Symbol.for("react.legacy_hidden"),be=Symbol.for("react.memo_cache_sentinel"),I=Symbol.for("react.view_transition"),ft=Symbol.for("react.recoverable"),J=Symbol.iterator;function nt(t){return t===null||typeof t!="object"?null:(t=J&&t[J]||t["@@iterator"],typeof t=="function"?t:null)}var yt=Symbol.for("react.client.reference");function zt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===yt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case G:return"Fragment";case lt:return"Profiler";case et:return"StrictMode";case rt:return"Suspense";case K:return"SuspenseList";case kt:return"Activity";case I:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case R:return"Portal";case ct:return t.displayName||"Context";case mt:return(t._context.displayName||"Context")+".Consumer";case j:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case gt:return e=t.displayName||null,e!==null?e:zt(t.type)||"Memo";case _t:e=t._payload,t=t._init;try{return zt(t(e))}catch{}}return null}var Rt=Array.isArray,Mt=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Vt=a.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,oe={pending:!1,data:null,method:null,action:null},Xe=[],F=-1;function le(t){return{current:t}}function Jt(t){0>F||(t.current=Xe[F],Xe[F]=null,F--)}function te(t,e){F++,Xe[F]=t.current,t.current=e}var Bt=le(null),Be=le(null),Yt=le(null),re=le(null);function N(t,e){switch(te(Yt,e),te(Be,t),te(Bt,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?Yx(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=Yx(e),t=Wx(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Jt(Bt),te(Bt,t)}function E(){Jt(Bt),Jt(Be),Jt(Yt)}function tt(t){var e=t.memoizedState;e!==null&&(Ds._currentValue=e.memoizedState,te(re,t)),e=Bt.current;var i=Wx(e,t.type);e!==i&&(te(Be,t),te(Bt,i))}function pt(t){Be.current===t&&(Jt(Bt),Jt(Be)),re.current===t&&(Jt(re),Ds._currentValue=oe)}var vt,ut;function Gt(t){if(vt===void 0)try{throw Error()}catch(i){var e=i.stack.trim().match(/\n( *(at )?)/);vt=e&&e[1]||"",ut=-1<i.stack.indexOf(`
    at`)?" (<anonymous>)":-1<i.stack.indexOf("@")?"@unknown:0:0":""}return`
`+vt+t+ut}var Nt=!1;function Kt(t,e){if(!t||Nt)return"";Nt=!0;var i=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(e){var dt=function(){throw Error()};if(Object.defineProperty(dt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(dt,[])}catch(Ut){var X=Ut}Reflect.construct(t,[],dt)}else{try{dt.call()}catch(Ut){X=Ut}dt=!1;try{var $=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),dt=!0,new t}finally{dt&&($!==void 0?Object.defineProperty(t.prototype,"props",$):delete t.prototype.props)}}}else{try{throw Error()}catch(Ut){X=Ut}(dt=t())&&typeof dt.catch=="function"&&dt.catch(function(){})}}catch(Ut){if(Ut&&X&&typeof Ut.stack=="string")return[Ut.stack,X.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=r.DetermineComponentFrameRoot(),p=c[0],b=c[1];if(p&&b){var z=p.split(`
`),Y=b.split(`
`);for(l=r=0;r<z.length&&!z[r].includes("DetermineComponentFrameRoot");)r++;for(;l<Y.length&&!Y[l].includes("DetermineComponentFrameRoot");)l++;if(r===z.length||l===Y.length)for(r=z.length-1,l=Y.length-1;1<=r&&0<=l&&z[r]!==Y[l];)l--;for(;1<=r&&0<=l;r--,l--)if(z[r]!==Y[l]){if(r!==1||l!==1)do if(r--,l--,0>l||z[r]!==Y[l]){var it=`
`+z[r].replace(" at new "," at ");return t.displayName&&it.includes("<anonymous>")&&(it=it.replace("<anonymous>",t.displayName)),it}while(1<=r&&0<=l);break}}}finally{Nt=!1,Error.prepareStackTrace=i}return(i=t?t.displayName||t.name:"")?Gt(i):""}function Wt(t,e){switch(t.tag){case 26:case 27:case 5:return Gt(t.type);case 16:return Gt("Lazy");case 13:return t.child!==e&&e!==null?Gt("Suspense Fallback"):Gt("Suspense");case 19:return Gt("SuspenseList");case 0:case 15:return Kt(t.type,!1);case 11:return Kt(t.type.render,!1);case 1:return Kt(t.type,!0);case 31:return Gt("Activity");case 30:return Gt("ViewTransition");default:return""}}function St(t){try{var e="",i=null;do e+=Wt(t,i),i=t,t=t.return;while(t);return e}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var Ct=Object.prototype.hasOwnProperty,ee=o.unstable_scheduleCallback,$t=o.unstable_cancelCallback,Ft=o.unstable_shouldYield,se=o.unstable_requestPaint,B=o.unstable_now,Lt=o.unstable_getCurrentPriorityLevel,wt=o.unstable_ImmediatePriority,Dt=o.unstable_UserBlockingPriority,bt=o.unstable_NormalPriority,xt=o.unstable_LowPriority,Xt=o.unstable_IdlePriority,ue=o.log,Ye=o.unstable_setDisableYieldValue,Ce=null,Je=null;function ln(t){if(typeof ue=="function"&&Ye(t),Je&&typeof Je.setStrictMode=="function")try{Je.setStrictMode(Ce,t)}catch{}}var On=Math.clz32?Math.clz32:Ki,ml=Math.log,xl=Math.LN2;function Ki(t){return t>>>=0,t===0?32:31-(ml(t)/xl|0)|0}var Ra=256,fr=262144,hr=4194304;function oi(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function dr(t,e,i){var r=t.pendingLanes;if(r===0)return 0;var l=0,c=t.suspendedLanes,p=t.pingedLanes;t=t.warmLanes;var b=r&134217727;return b!==0?(r=b&~c,r!==0?l=oi(r):(p&=b,p!==0?l=oi(p):i||(i=b&~t,i!==0&&(l=oi(i))))):(b=r&~c,b!==0?l=oi(b):p!==0?l=oi(p):i||(i=r&~t,i!==0&&(l=oi(i)))),l===0?0:e!==0&&e!==l&&(e&c)===0&&(c=l&-l,i=e&-e,c>=i||c===32&&(i&4194048)!==0)?e:l}function Oi(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function ao(t,e){(e&8)!==0&&(e|=e&32);var i=t.entangledLanes;if(i!==0)for(t=t.entanglements,i&=e;0<i;){var r=31-On(i),l=1<<r;e|=t[r],i&=~l}return e}function gl(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function _l(){var t=hr;return hr<<=1,(hr&62914560)===0&&(hr=4194304),t}function ro(t){for(var e=[],i=0;31>i;i++)e.push(t);return e}function pr(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Mc(t,e,i,r,l,c){var p=t.pendingLanes;t.pendingLanes=i,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=i,t.entangledLanes&=i,t.errorRecoveryDisabledLanes&=i,t.shellSuspendCounter=0;var b=t.entanglements,z=t.expirationTimes,Y=t.hiddenUpdates;for(i=p&~i;0<i;){var it=31-On(i),dt=1<<it;b[it]=0,z[it]=-1;var X=Y[it];if(X!==null)for(Y[it]=null,it=0;it<X.length;it++){var $=X[it];$!==null&&($.lane&=-536870913)}i&=~dt}r!==0&&vl(t,r,0),c!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=c&~(p&~e))}function vl(t,e,i){t.pendingLanes|=e,t.suspendedLanes&=~e;var r=31-On(e);t.entangledLanes|=e,t.entanglements[r]=t.entanglements[r]|1073741824|i&261930}function Sl(t,e){var i=t.entangledLanes|=e;for(t=t.entanglements;i;){var r=31-On(i),l=1<<r;l&e|t[r]&e&&(t[r]|=e),i&=~l}}function A(t,e){var i=e&-e;return i=(i&42)!==0?1:W(i),(i&(t.suspendedLanes|e))!==0?0:i}function W(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function at(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function st(){var t=Vt.p;return t!==0?t:(t=window.event,t===void 0?32:Dg(t.type))}function Z(t,e){var i=Vt.p;try{return Vt.p=t,e()}finally{Vt.p=i}}var Et=Math.random().toString(36).slice(2),At="__reactFiber$"+Et,Ot="__reactProps$"+Et,It="__reactContainer$"+Et,ne="__reactEvents$"+Et,ae="__reactListeners$"+Et,Qt="__reactHandles$"+Et,_e="__reactResources$"+Et,we="__reactMarker$"+Et,We="__reactLoad$"+Et;function je(t){delete t[At],delete t[Ot],delete t[ae],delete t[Qt]}function Re(t){var e;if(e=t[At])return e;for(var i=t.parentNode;i;){if(e=i[It]||i[At]){if(i=e.alternate,e.child!==null||i!==null&&i.child!==null)for(t=cg(t);t!==null;){if(i=t[At])return i;t=cg(t)}return e}t=i,i=t.parentNode}return null}function jt(t){if(t=t[At]||t[It]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function Fe(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(s(33))}function ve(t){var e=t[_e];return e||(e=t[_e]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function Le(t){t[we]=!0}function Qi(t){t[We]=void 0}var Dn=new Set,Ca={};function ze(t,e){an(t,e),an(t+"Capture",e)}function an(t,e){for(Ca[t]=e,t=0;t<e.length;t++)Dn.add(e[t])}var Vn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),_n={},bn={};function so(t){return Ct.call(bn,t)?!0:Ct.call(_n,t)?!1:Vn.test(t)?bn[t]=!0:(_n[t]=!0,!1)}var xe=!1;function Np(){var t=xe;return xe=!1,t}function yl(t,e,i){if(so(e))if(i===null)t.removeAttribute(e);else{switch(typeof i){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var r=e.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,i)}}function Ml(t,e,i){if(i===null)t.removeAttribute(e);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,i)}}function Ji(t,e,i,r){if(r===null)t.removeAttribute(i);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(i);return}t.setAttributeNS(e,i,r)}}function Kn(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Lp(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function Mv(t,e,i){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var l=r.get,c=r.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return l.call(this)},set:function(p){i=""+p,c.call(this,p)}}),Object.defineProperty(t,e,{enumerable:r.enumerable}),{getValue:function(){return i},setValue:function(p){i=""+p},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function bc(t){if(!t._valueTracker){var e=Lp(t)?"checked":"value";t._valueTracker=Mv(t,e,""+t[e])}}function Op(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var i=e.getValue(),r="";return t&&(r=Lp(t)?t.checked?"true":"false":t.value),t=r,t!==i?(e.setValue(t),!0):!1}var bv=/[\n"\\]/g;function li(t){return t.replace(bv,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function Ec(t,e,i,r,l,c,p,b){t.name="",p!=null&&typeof p!="function"&&typeof p!="symbol"&&typeof p!="boolean"?t.type=p:t.removeAttribute("type"),e!=null?p==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+Kn(e)):t.value!==""+Kn(e)&&(t.value=""+Kn(e)):p!=="submit"&&p!=="reset"||t.removeAttribute("value"),e!=null?p==="number"&&t.value==e?Tc(t,Kn(t.value)):Tc(t,Kn(e)):i!=null?Tc(t,Kn(i)):r!=null&&t.removeAttribute("value"),l==null&&c!=null&&(t.defaultChecked=!!c),l!=null&&(t.checked=l&&typeof l!="function"&&typeof l!="symbol"),b!=null&&typeof b!="function"&&typeof b!="symbol"&&typeof b!="boolean"?t.name=""+Kn(b):t.removeAttribute("name")}function zp(t,e,i,r,l,c,p,b){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(t.type=c),e!=null||i!=null){if(!(c!=="submit"&&c!=="reset"||e!=null)){bc(t);return}i=i!=null?""+Kn(i):"",e=e!=null?""+Kn(e):i,b||e===t.value||(t.value=e),t.defaultValue=e}r=r??l,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=b?t.checked:!!r,t.defaultChecked=!!r,p!=null&&typeof p!="function"&&typeof p!="symbol"&&typeof p!="boolean"&&(t.name=p),bc(t)}function Tc(t,e){t.defaultValue!==""+e&&(t.defaultValue=""+e)}function jr(t,e,i,r){if(t=t.options,e){e={};for(var l=0;l<i.length;l++)e["$"+i[l]]=!0;for(i=0;i<t.length;i++)l=e.hasOwnProperty("$"+t[i].value),t[i].selected!==l&&(t[i].selected=l),l&&r&&(t[i].defaultSelected=!0)}else{for(i=""+Kn(i),e=null,l=0;l<t.length;l++){if(t[l].value===i){t[l].selected=!0,r&&(t[l].defaultSelected=!0);return}e!==null||t[l].disabled||(e=t[l])}e!==null&&(e.selected=!0)}}function Pp(t,e,i){if(e!=null&&(e=""+Kn(e),e!==t.value&&(t.value=e),i==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=i!=null?""+Kn(i):""}function Ip(t,e,i,r){if(e==null){if(r!=null){if(i!=null)throw Error(s(92));if(Rt(r)){if(1<r.length)throw Error(s(93));r=r[0]}i=r}i==null&&(i=""),e=i}i=Kn(e),t.defaultValue=i,r=t.textContent,r===i&&r!==""&&r!==null&&(t.value=r),bc(t)}function Zr(t,e){if(e){var i=t.firstChild;if(i&&i===t.lastChild&&i.nodeType===3){i.nodeValue=e;return}}t.textContent=e}var Ev=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Bp(t,e,i){var r=e.indexOf("--")===0;i==null||typeof i=="boolean"||i===""?r?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":r?t.setProperty(e,i):typeof i!="number"||i===0||Ev.has(e)?e==="float"?t.cssFloat=i:t[e]=(""+i).trim():t[e]=i+"px"}function Fp(t,e,i){if(e!=null&&typeof e!="object")throw Error(s(62));if(t=t.style,i!=null){for(var r in i)!i.hasOwnProperty(r)||e!=null&&e.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",xe=!0);for(var l in e)r=e[l],e.hasOwnProperty(l)&&i[l]!==r&&(Bp(t,l,r),xe=!0)}else for(var c in e)e.hasOwnProperty(c)&&Bp(t,c,e[c])}function Ac(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Tv=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Av=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function bl(t){return Av.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function zi(){}var Rc=null;function Cc(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Kr=null,Qr=null;function Hp(t){var e=jt(t);if(e&&(t=e.stateNode)){var i=t[Ot]||null;t:switch(t=e.stateNode,e.type){case"input":if(Ec(t,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name),e=i.name,i.type==="radio"&&e!=null){for(i=t;i.parentNode;)i=i.parentNode;for(i=i.querySelectorAll('input[name="'+li(""+e)+'"][type="radio"]'),e=0;e<i.length;e++){var r=i[e];if(r!==t&&r.form===t.form){var l=r[Ot]||null;if(!l)throw Error(s(90));Ec(r,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(e=0;e<i.length;e++)r=i[e],r.form===t.form&&Op(r)}break t;case"textarea":Pp(t,i.value,i.defaultValue);break t;case"select":e=i.value,e!=null&&jr(t,!!i.multiple,e,!1)}}}var wc=!1;function Vp(t,e,i){if(wc)return t(e,i);wc=!0;try{var r=t(e);return r}finally{if(wc=!1,(Kr!==null||Qr!==null)&&(bu(),Kr&&(e=Kr,t=Qr,Qr=Kr=null,Hp(e),t)))for(e=0;e<t.length;e++)Hp(t[e])}}function oo(t,e){var i=t.stateNode;if(i===null)return null;var r=i[Ot]||null;if(r===null)return null;i=r[e];t:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(i&&typeof i!="function")throw Error(s(231,e,typeof i));return i}var $i=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Dc=!1;if($i)try{var lo={};Object.defineProperty(lo,"passive",{get:function(){Dc=!0}}),window.addEventListener("test",lo,lo),window.removeEventListener("test",lo,lo)}catch{Dc=!1}var wa=null,Uc=null,El=null;function Gp(){if(El)return El;var t,e=Uc,i=e.length,r,l="value"in wa?wa.value:wa.textContent,c=l.length;for(t=0;t<i&&e[t]===l[t];t++);var p=i-t;for(r=1;r<=p&&e[i-r]===l[c-r];r++);return El=l.slice(t,1<r?1-r:void 0)}function Tl(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Al(){return!0}function Xp(){return!1}function zn(t){function e(i,r,l,c,p){this._reactName=i,this._targetInst=l,this.type=r,this.nativeEvent=c,this.target=p,this.currentTarget=null;for(var b in t)t.hasOwnProperty(b)&&(i=t[b],this[b]=i?i(c):c[b]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?Al:Xp,this.isPropagationStopped=Xp,this}return P(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var i=this.nativeEvent;i&&(i.preventDefault?i.preventDefault():typeof i.returnValue!="unknown"&&(i.returnValue=!1),this.isDefaultPrevented=Al)},stopPropagation:function(){var i=this.nativeEvent;i&&(i.stopPropagation?i.stopPropagation():typeof i.cancelBubble!="unknown"&&(i.cancelBubble=!0),this.isPropagationStopped=Al)},persist:function(){},isPersistent:Al}),e}var Da={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Rl=zn(Da),uo=P({},Da,{view:0,detail:0}),Rv=zn(uo),Nc,Lc,co,Cl=P({},uo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:zc,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==co&&(co&&t.type==="mousemove"?(Nc=t.screenX-co.screenX,Lc=t.screenY-co.screenY):Lc=Nc=0,co=t),Nc)},movementY:function(t){return"movementY"in t?t.movementY:Lc}}),qp=zn(Cl),Cv=P({},Cl,{dataTransfer:0}),wv=zn(Cv),Dv=P({},uo,{relatedTarget:0}),Oc=zn(Dv),Uv=P({},Da,{animationName:0,elapsedTime:0,pseudoElement:0}),Nv=zn(Uv),Lv=P({},Da,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Ov=zn(Lv),zv=P({},Da,{data:0}),kp=zn(zv),Pv={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Iv={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Bv={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Fv(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=Bv[t])?!!e[t]:!1}function zc(){return Fv}var Hv=P({},uo,{key:function(t){if(t.key){var e=Pv[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Tl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Iv[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:zc,charCode:function(t){return t.type==="keypress"?Tl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Tl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Vv=zn(Hv),Gv=P({},Cl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Yp=zn(Gv),Xv=P({},Da,{submitter:0}),qv=zn(Xv),kv=P({},uo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:zc}),Yv=zn(kv),Wv=P({},Da,{propertyName:0,elapsedTime:0,pseudoElement:0}),jv=zn(Wv),Zv=P({},Cl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Kv=zn(Zv),Qv=P({},Da,{newState:0,oldState:0,source:0}),Jv=zn(Qv),$v=[9,13,27,32],Pc=$i&&"CompositionEvent"in window,fo=null;$i&&"documentMode"in document&&(fo=document.documentMode);var tS=$i&&"TextEvent"in window&&!fo,Wp=$i&&(!Pc||fo&&8<fo&&11>=fo),jp=" ",Zp=!1;function Kp(t,e){switch(t){case"keyup":return $v.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Qp(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Jr=!1;function eS(t,e){switch(t){case"compositionend":return Qp(e);case"keypress":return e.which!==32?null:(Zp=!0,jp);case"textInput":return t=e.data,t===jp&&Zp?null:t;default:return null}}function nS(t,e){if(Jr)return t==="compositionend"||!Pc&&Kp(t,e)?(t=Gp(),El=Uc=wa=null,Jr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Wp&&e.locale!=="ko"?null:e.data;default:return null}}var iS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Jp(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!iS[t.type]:e==="textarea"}function $p(t,e,i,r){Kr?Qr?Qr.push(r):Qr=[r]:Kr=r,e=wu(e,"onChange"),0<e.length&&(i=new Rl("onChange","change",null,i,r),t.push({event:i,listeners:e}))}var ho=null,po=null;function aS(t){Hx(t,0)}function wl(t){var e=Fe(t);if(Op(e))return t}function t0(t,e){if(t==="change")return e}var e0=!1;if($i){var Ic;if($i){var Bc="oninput"in document;if(!Bc){var n0=document.createElement("div");n0.setAttribute("oninput","return;"),Bc=typeof n0.oninput=="function"}Ic=Bc}else Ic=!1;e0=Ic&&(!document.documentMode||9<document.documentMode)}function i0(){ho&&(ho.detachEvent("onpropertychange",a0),po=ho=null)}function a0(t){if(t.propertyName==="value"&&wl(po)){var e=[];$p(e,po,t,Cc(t)),Vp(aS,e)}}function rS(t,e,i){t==="focusin"?(i0(),ho=e,po=i,ho.attachEvent("onpropertychange",a0)):t==="focusout"&&i0()}function sS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return wl(po)}function oS(t,e){if(t==="click")return wl(e)}function lS(t,e){if(t==="input"||t==="change")return wl(e)}function uS(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Qn=typeof Object.is=="function"?Object.is:uS;function mo(t,e){if(Qn(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var i=Object.keys(t),r=Object.keys(e);if(i.length!==r.length)return!1;for(r=0;r<i.length;r++){var l=i[r];if(!Ct.call(e,l)||!Qn(t[l],e[l]))return!1}return!0}function Fc(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function r0(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function s0(t,e){var i=r0(t);t=0;for(var r;i;){if(i.nodeType===3){if(r=t+i.textContent.length,t<=e&&r>=e)return{node:i,offset:e-t};t=r}t:{for(;i;){if(i.nextSibling){i=i.nextSibling;break t}i=i.parentNode}i=void 0}i=r0(i)}}function o0(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?o0(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function l0(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=Fc(t.document);e instanceof t.HTMLIFrameElement;){try{var i=typeof e.contentWindow.location.href=="string"}catch{i=!1}if(i)t=e.contentWindow;else break;e=Fc(t.document)}return e}function Hc(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var cS=$i&&"documentMode"in document&&11>=document.documentMode,$r=null,Vc=null,xo=null,Gc=!1;function u0(t,e,i){var r=i.window===i?i.document:i.nodeType===9?i:i.ownerDocument;Gc||$r==null||$r!==Fc(r)||(r=$r,"selectionStart"in r&&Hc(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),xo&&mo(xo,r)||(xo=r,r=wu(Vc,"onSelect"),0<r.length&&(e=new Rl("onSelect","select",null,e,i),t.push({event:e,listeners:r}),e.target=$r)))}function mr(t,e){var i={};return i[t.toLowerCase()]=e.toLowerCase(),i["Webkit"+t]="webkit"+e,i["Moz"+t]="moz"+e,i}var ts={animationend:mr("Animation","AnimationEnd"),animationiteration:mr("Animation","AnimationIteration"),animationstart:mr("Animation","AnimationStart"),transitionrun:mr("Transition","TransitionRun"),transitionstart:mr("Transition","TransitionStart"),transitioncancel:mr("Transition","TransitionCancel"),transitionend:mr("Transition","TransitionEnd")},Xc={},c0={};$i&&(c0=document.createElement("div").style,"AnimationEvent"in window||(delete ts.animationend.animation,delete ts.animationiteration.animation,delete ts.animationstart.animation),"TransitionEvent"in window||delete ts.transitionend.transition);function xr(t){if(Xc[t])return Xc[t];if(!ts[t])return t;var e=ts[t],i;for(i in e)if(e.hasOwnProperty(i)&&i in c0)return Xc[t]=e[i];return t}var f0=xr("animationend"),h0=xr("animationiteration"),d0=xr("animationstart"),fS=xr("transitionrun"),hS=xr("transitionstart"),dS=xr("transitioncancel"),p0=xr("transitionend"),m0=new Map,qc="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");qc.push("scrollEnd");function yi(t,e){m0.set(t,e),ze(e,[t])}var pS=0;function ta(t,e){if(t.name!=null&&t.name!=="auto")return t.name;if(e.autoName!==null)return e.autoName;t=Ti.identifierPrefix;var i=pS++;return t="_"+t+"t_"+i.toString(32)+"_",e.autoName=t}function x0(t){if(t==null||typeof t=="string")return t;var e=null,i=Ss;if(i!==null)for(var r=0;r<i.length;r++){var l=t[i[r]];if(l!=null){if(l==="none")return"none";e=e==null?l:e+(" "+l)}}return e??t.default}function ea(t,e){return t=x0(t),e=x0(e),e==null?t==="auto"?null:t:e==="auto"?null:e}var Dl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},ui=[],es=0,kc=0;function Ul(){for(var t=es,e=kc=es=0;e<t;){var i=ui[e];ui[e++]=null;var r=ui[e];ui[e++]=null;var l=ui[e];ui[e++]=null;var c=ui[e];if(ui[e++]=null,r!==null&&l!==null){var p=r.pending;p===null?l.next=l:(l.next=p.next,p.next=l),r.pending=l}c!==0&&g0(i,l,c)}}function Nl(t,e,i,r){ui[es++]=t,ui[es++]=e,ui[es++]=i,ui[es++]=r,kc|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function Yc(t,e,i,r){return Nl(t,e,i,r),Ll(t)}function gr(t,e){return Nl(t,null,null,e),Ll(t)}function g0(t,e,i){t.lanes|=i;var r=t.alternate;r!==null&&(r.lanes|=i);for(var l=!1,c=t.return;c!==null;)c.childLanes|=i,r=c.alternate,r!==null&&(r.childLanes|=i),c.tag===22&&(t=c.stateNode,t===null||t._visibility&1||(l=!0)),t=c,c=c.return;return t.tag===3?(c=t.stateNode,l&&e!==null&&(l=31-On(i),t=c.hiddenUpdates,r=t[l],r===null?t[l]=[e]:r.push(e),e.lane=i|536870912),c):null}function Ll(t){if(50<Bo)throw Bo=0,Mu=null,Error(s(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var ns={};function mS(t,e,i,r){this.tag=t,this.key=i,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Gn(t,e,i,r){return new mS(t,e,i,r)}function Wc(t){return t=t.prototype,!(!t||!t.isReactComponent)}function na(t,e){var i=t.alternate;return i===null?(i=Gn(t.tag,e,t.key,t.mode),i.elementType=t.elementType,i.type=t.type,i.stateNode=t.stateNode,i.alternate=t,t.alternate=i):(i.pendingProps=e,i.type=t.type,i.flags=0,i.subtreeFlags=0,i.deletions=null),i.flags=t.flags&1206910976,i.childLanes=t.childLanes,i.lanes=t.lanes,i.child=t.child,i.memoizedProps=t.memoizedProps,i.memoizedState=t.memoizedState,i.updateQueue=t.updateQueue,e=t.dependencies,i.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},i.sibling=t.sibling,i.index=t.index,i.ref=t.ref,i.refCleanup=t.refCleanup,i}function _0(t,e){t.flags&=1206910978;var i=t.alternate;return i===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=i.childLanes,t.lanes=i.lanes,t.child=i.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=i.memoizedProps,t.memoizedState=i.memoizedState,t.updateQueue=i.updateQueue,t.type=i.type,e=i.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function Ol(t,e,i,r,l,c){var p=0;if(r=t,typeof r=="function")Wc(r)&&(p=1);else if(typeof r=="string")p=Xy(t,i,Bt.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case kt:return t=Gn(31,i,e,l),t.elementType=kt,t.lanes=c,t;case G:return _r(i.children,l,c,e);case et:p=8,l|=24;break;case lt:return t=Gn(12,i,e,l|2),t.elementType=lt,t.lanes=c,t;case rt:return t=Gn(13,i,e,l),t.elementType=rt,t.lanes=c,t;case K:return t=Gn(19,i,e,l),t.elementType=K,t.lanes=c,t;case fe:case I:return t=l|32,t=Gn(30,i,e,t),t.elementType=I,t.lanes=c,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case ct:p=10;break t;case mt:p=9;break t;case j:p=11;break t;case gt:p=14;break t;case _t:p=16,r=null;break t}p=29,i=Error(s(130,t===null?"null":typeof t,"")),r=null}return e=Gn(p,i,e,l),e.elementType=t,e.type=r,e.lanes=c,e}function _r(t,e,i,r){return t=Gn(7,t,r,e),t.lanes=i,t}function jc(t,e,i){return t=Gn(6,t,null,e),t.lanes=i,t}function v0(t){var e=Gn(18,null,null,0);return e.stateNode=t,e}function Zc(t,e,i){return e=Gn(4,t.children!==null?t.children:[],t.key,e),e.lanes=i,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var S0=new WeakMap;function ci(t,e){if(typeof t=="object"&&t!==null){var i=S0.get(t);return i!==void 0?i:(e={value:t,source:e,stack:St(e)},S0.set(t,e),e)}return{value:t,source:e,stack:St(e)}}var is=[],as=0,zl=null,go=0,fi=[],hi=0,Ua=null,Pi=1,Ii="";function ia(t,e){is[as++]=go,is[as++]=zl,zl=t,go=e}function y0(t,e,i){fi[hi++]=Pi,fi[hi++]=Ii,fi[hi++]=Ua,Ua=t;var r=Pi;t=Ii;var l=32-On(r)-1;r&=~(1<<l),i+=1;var c=32-On(e)+l;if(30<c){var p=l-l%5;c=(r&(1<<p)-1).toString(32),r>>=p,l-=p,Pi=1<<32-On(e)+l|i<<l|r,Ii=c+t}else Pi=1<<c|i<<l|r,Ii=t}function Pl(t){t.return!==null&&(ia(t,1),y0(t,1,0))}function Kc(t){for(;t===zl;)zl=is[--as],is[as]=null,go=is[--as],is[as]=null;for(;t===Ua;)Ua=fi[--hi],fi[hi]=null,Ii=fi[--hi],fi[hi]=null,Pi=fi[--hi],fi[hi]=null}function M0(t,e){fi[hi++]=Pi,fi[hi++]=Ii,fi[hi++]=Ua,Pi=e.id,Ii=e.overflow,Ua=t}var vn=null,Ke=null,Se=!1,Na=null,di=!1,Qc=Error(s(519));function La(t){var e=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw _o(ci(e,t)),Qc}function b0(t){var e=t.stateNode,i=t.type,r=t.memoizedProps;switch(e[At]=t,e[Ot]=r,i){case"dialog":Me("cancel",e),Me("close",e);break;case"iframe":case"object":case"embed":Me("load",e);break;case"video":case"audio":for(i=0;i<Ho.length;i++)Me(Ho[i],e);break;case"source":Me("error",e);break;case"img":case"image":case"link":Me("error",e),Me("load",e);break;case"details":Me("toggle",e);break;case"input":Me("invalid",e),zp(e,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":Me("invalid",e);break;case"textarea":Me("invalid",e),Ip(e,r.value,r.defaultValue,r.children)}i=r.children,typeof i!="string"&&typeof i!="number"&&typeof i!="bigint"||e.textContent===""+i||r.suppressHydrationWarning===!0||qx(e.textContent,i)?(r.popover!=null&&(Me("beforetoggle",e),Me("toggle",e)),r.onScroll!=null&&Me("scroll",e),r.onScrollEnd!=null&&Me("scrollend",e),r.onClick!=null&&(e.onclick=zi),e=!0):e=!1,e||La(t,!0)}function Il(t){for(vn=t.return;vn;)switch(vn.tag){case 5:case 31:case 13:di=!1;return;case 27:case 3:di=!0;return;default:vn=vn.return}}function rs(t){if(t!==vn)return!1;if(!Se)return Il(t),Se=!0,!1;var e=t.tag,i;if((i=e!==3&&e!==27)&&((i=e===5)&&(i=t.type,i=!(i!=="form"&&i!=="button")||Ch(t.type,t.memoizedProps)),i=!i),i&&Ke&&La(t),Il(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Ke=ug(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Ke=ug(t)}else e===27?(e=Ke,Za(t.type)?(t=Ih,Ih=null,Ke=t):Ke=e):Ke=vn?mi(t.stateNode.nextSibling):null;return!0}function vr(){Ke=vn=null,Se=!1}function Jc(){var t=Na;return t!==null&&(kn===null?kn=t:kn.push.apply(kn,t),Na=null),t}function _o(t){Na===null?Na=[t]:Na.push(t)}var $c=le(null),Sr=null,aa=null;function Oa(t,e,i){te($c,e._currentValue),e._currentValue=i}function ra(t){t._currentValue=$c.current,Jt($c)}function Bl(t,e,i){for(;t!==null;){var r=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,r!==null&&(r.childLanes|=e)):r!==null&&(r.childLanes&e)!==e&&(r.childLanes|=e),t===i)break;t=t.return}}function tf(t,e,i,r){var l=t.child;for(l!==null&&(l.return=t);l!==null;){var c=l.dependencies;if(c!==null){var p=l.child;c=c.firstContext;t:for(;c!==null;){var b=c;c=l;for(var z=0;z<e.length;z++)if(b.context===e[z]){c.lanes|=i,b=c.alternate,b!==null&&(b.lanes|=i),Bl(c.return,i,t),r||(p=null);break t}c=b.next}}else if(l.tag===18){if(p=l.return,p===null)throw Error(s(341));p.lanes|=i,c=p.alternate,c!==null&&(c.lanes|=i),Bl(p,i,t),p=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=i,p=l.alternate,p!==null&&(p.lanes|=i),Bl(l.return,i,t),p=l.child,p=p!==null?p.sibling:null):p=l.child;if(p!==null)p.return=l;else for(p=l;p!==null;){if(p===t){p=null;break}if(l=p.sibling,l!==null){l.return=p.return,p=l;break}p=p.return}l=p}}function yr(t,e,i,r){t=null;for(var l=e,c=!1;l!==null;){if(!c){if((l.flags&524288)!==0)c=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var p=l.alternate;if(p===null)throw Error(s(387));if(p=p.memoizedProps,p!==null){var b=l.type;Qn(l.pendingProps.value,p.value)||(t!==null?t.push(b):t=[b])}}else if(l===re.current){if(p=l.alternate,p===null)throw Error(s(387));p.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(Ds):t=[Ds])}l=l.return}return t!==null&&tf(e,t,i,r),e.flags|=262144,t!==null}function Fl(t){for(t=t.firstContext;t!==null;){if(!Qn(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Mr(t){Sr=t,aa=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function En(t){return E0(Sr,t)}function Hl(t,e){return Sr===null&&Mr(t),E0(t,e)}function E0(t,e){var i=e._currentValue;if(e={context:e,memoizedValue:i,next:null},aa===null){if(t===null)throw Error(s(308));aa=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else aa=aa.next=e;return i}var xS=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(i,r){t.push(r)}};this.abort=function(){e.aborted=!0,t.forEach(function(i){return i()})}},gS=o.unstable_scheduleCallback,_S=o.unstable_NormalPriority,un={$$typeof:ct,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function ef(){return{controller:new xS,data:new Map,refCount:0}}function vo(t){t.refCount--,t.refCount===0&&gS(_S,function(){t.controller.abort()})}function T0(t,e){if((t.pendingLanes&4194048)!==0){var i=t.transitionTypes;for(i===null&&(i=t.transitionTypes=[]),t=0;t<e.length;t++){var r=e[t];i.indexOf(r)===-1&&i.push(r)}}}var So=null;function vS(t){var e=t.transitionTypes;return t.transitionTypes=null,e}var yo=null,nf=0,br=0,ss=null;function SS(t,e){if(yo===null){var i=yo=[];nf=0,br=vh(),ss={status:"pending",value:void 0,then:function(r){i.push(r)}}}return nf++,e.then(A0,A0),e}function A0(){if(--nf===0&&(So=null,yo!==null)){ss!==null&&(ss.status="fulfilled");var t=yo;yo=null,br=0,ss=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function yS(t,e){var i=[],r={status:"pending",value:null,reason:null,then:function(l){i.push(l)}};return t.then(function(){r.status="fulfilled",r.value=e;for(var l=0;l<i.length;l++)(0,i[l])(e)},function(l){for(r.status="rejected",r.reason=l,l=0;l<i.length;l++)(0,i[l])(void 0)}),r}var R0=Mt.S;Mt.S=function(t,e){if(vx=B(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&SS(t,e),So!==null)for(var i=Es;i!==null;)T0(i,So),i=i.next;if(i=t.types,i!==null){for(var r=Es;r!==null;)T0(r,i),r=r.next;if(br!==0){r=So,r===null&&(r=So=[]);for(var l=0;l<i.length;l++){var c=i[l];r.indexOf(c)===-1&&r.push(c)}}}R0!==null&&R0(t,e)};var Er=le(null);function af(){var t=Er.current;return t!==null?t:Ze.pooledCache}function Vl(t,e){e===null?te(Er,Er.current):te(Er,e.pool)}function C0(){var t=af();return t===null?null:{parent:un._currentValue,pool:t}}var os=Error(s(460)),rf=Error(s(474)),Gl=Error(s(542)),Xl={then:function(){}};function w0(t){return t=t.status,t==="fulfilled"||t==="rejected"}function D0(t,e,i){switch(i=t[i],i===void 0?t.push(e):i!==e&&(e.then(zi,zi),e=i),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,N0(t),t===void 0&&!("reason"in e)?Error(s(600)):t;default:if(typeof e.status=="string")e.then(zi,zi);else{if(t=Ze,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=e,t.status="pending",t.then(function(r){if(e.status==="pending"){var l=e;l.status="fulfilled",l.value=r}},function(r){if(e.status==="pending"){var l=e;l.status="rejected",l.reason=r}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,N0(t),t}throw Ar=e,os}}function Tr(t){try{var e=t._init;return e(t._payload)}catch(i){throw i!==null&&typeof i=="object"&&typeof i.then=="function"?(Ar=i,os):i}}var Ar=null;function U0(){if(Ar===null)throw Error(s(459));var t=Ar;return Ar=null,t}function N0(t){if(t===os||t===Gl)throw Error(s(483))}var ls=null,Mo=0;function ql(t){var e=Mo;return Mo+=1,ls===null&&(ls=[]),D0(ls,t,e)}function za(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function kl(t,e){throw e.$$typeof===q?Error(s(525)):(t=Object.prototype.toString.call(e),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function L0(t){function e(k,V){if(t){var Q=k.deletions;Q===null?(k.deletions=[V],k.flags|=16):Q.push(V)}}function i(k,V){if(!t)return null;for(;V!==null;)e(k,V),V=V.sibling;return null}function r(k){for(var V=new Map;k!==null;)k.key===null?V.set(k.index,k):V.set(k.key,k),k=k.sibling;return V}function l(k,V){return k=na(k,V),k.index=0,k.sibling=null,k}function c(k,V,Q){return k.index=Q,t?(Q=k.alternate,Q!==null?(Q=Q.index,Q<V?(k.flags|=2,V):Q):(k.flags|=134217730,V)):(k.flags|=1048576,V)}function p(k){return t&&k.alternate===null&&(k.flags|=134217730),k}function b(k,V,Q,ht){return V===null||V.tag!==6?(V=jc(Q,k.mode,ht),V.return=k,V):(V=l(V,Q),V.return=k,V)}function z(k,V,Q,ht){var Ht=Q.type;return Ht===G?(k=it(k,V,Q.props.children,ht,Q.key),za(k,Q),k):V!==null&&(V.elementType===Ht||typeof Ht=="object"&&Ht!==null&&Ht.$$typeof===_t&&Tr(Ht)===V.type)?(V=l(V,Q.props),za(V,Q),V.return=k,V):(V=Ol(Q.type,Q.key,Q.props,null,k.mode,ht),za(V,Q),V.return=k,V)}function Y(k,V,Q,ht){return V===null||V.tag!==4||V.stateNode.containerInfo!==Q.containerInfo||V.stateNode.implementation!==Q.implementation?(V=Zc(Q,k.mode,ht),V.return=k,V):(V=l(V,Q.children||[]),V.return=k,V)}function it(k,V,Q,ht,Ht){return V===null||V.tag!==7?(V=_r(Q,k.mode,ht,Ht),V.return=k,V):(V=l(V,Q),V.return=k,V)}function dt(k,V,Q){if(typeof V=="string"&&V!==""||typeof V=="number"||typeof V=="bigint")return V=jc(""+V,k.mode,Q),V.return=k,V;if(typeof V=="object"&&V!==null){switch(V.$$typeof){case w:return Q=Ol(V.type,V.key,V.props,null,k.mode,Q),za(Q,V),Q.return=k,Q;case R:return V=Zc(V,k.mode,Q),V.return=k,V;case _t:return V=Tr(V),dt(k,V,Q)}if(Rt(V)||nt(V))return V=_r(V,k.mode,Q,null),V.return=k,V;if(typeof V.then=="function")return dt(k,ql(V),Q);if(V.$$typeof===ct)return dt(k,Hl(k,V),Q);kl(k,V)}return null}function X(k,V,Q,ht){var Ht=V!==null?V.key:null;if(typeof Q=="string"&&Q!==""||typeof Q=="number"||typeof Q=="bigint")return Ht!==null?null:b(k,V,""+Q,ht);if(typeof Q=="object"&&Q!==null){switch(Q.$$typeof){case w:return Q.key===Ht?z(k,V,Q,ht):null;case R:return Q.key===Ht?Y(k,V,Q,ht):null;case _t:return Q=Tr(Q),X(k,V,Q,ht)}if(Rt(Q)||nt(Q))return Ht!==null?null:it(k,V,Q,ht,null);if(typeof Q.then=="function")return X(k,V,ql(Q),ht);if(Q.$$typeof===ct)return X(k,V,Hl(k,Q),ht);kl(k,Q)}return null}function $(k,V,Q,ht,Ht){if(typeof ht=="string"&&ht!==""||typeof ht=="number"||typeof ht=="bigint")return k=k.get(Q)||null,b(V,k,""+ht,Ht);if(typeof ht=="object"&&ht!==null){switch(ht.$$typeof){case w:return k=k.get(ht.key===null?Q:ht.key)||null,z(V,k,ht,Ht);case R:return k=k.get(ht.key===null?Q:ht.key)||null,Y(V,k,ht,Ht);case _t:return ht=Tr(ht),$(k,V,Q,ht,Ht)}if(Rt(ht)||nt(ht))return k=k.get(Q)||null,it(V,k,ht,Ht,null);if(typeof ht.then=="function")return $(k,V,Q,ql(ht),Ht);if(ht.$$typeof===ct)return $(k,V,Q,Hl(V,ht),Ht);kl(V,ht)}return null}function Ut(k,V,Q,ht){for(var Ht=null,Te=null,Zt=V,ie=V=0,hn=null;Zt!==null&&ie<Q.length;ie++){Zt.index>ie?(hn=Zt,Zt=null):hn=Zt.sibling;var De=X(k,Zt,Q[ie],ht);if(De===null){Zt===null&&(Zt=hn);break}t&&Zt&&De.alternate===null&&e(k,Zt),V=c(De,V,ie),Te===null?Ht=De:Te.sibling=De,Te=De,Zt=hn}if(ie===Q.length)return i(k,Zt),Se&&ia(k,ie),Ht;if(Zt===null){for(;ie<Q.length;ie++)Zt=dt(k,Q[ie],ht),Zt!==null&&(V=c(Zt,V,ie),Te===null?Ht=Zt:Te.sibling=Zt,Te=Zt);return Se&&ia(k,ie),Ht}for(Zt=r(Zt);ie<Q.length;ie++)hn=$(Zt,k,ie,Q[ie],ht),hn!==null&&(t&&(De=hn.alternate,De!==null&&Zt.delete(De.key===null?ie:De.key)),V=c(hn,V,ie),Te===null?Ht=hn:Te.sibling=hn,Te=hn);return t&&Zt.forEach(function(tr){return e(k,tr)}),Se&&ia(k,ie),Ht}function qt(k,V,Q,ht){if(Q==null)throw Error(s(151));for(var Ht=null,Te=null,Zt=V,ie=V=0,hn=null,De=Q.next();Zt!==null&&!De.done;ie++,De=Q.next()){Zt.index>ie?(hn=Zt,Zt=null):hn=Zt.sibling;var tr=X(k,Zt,De.value,ht);if(tr===null){Zt===null&&(Zt=hn);break}t&&Zt&&tr.alternate===null&&e(k,Zt),V=c(tr,V,ie),Te===null?Ht=tr:Te.sibling=tr,Te=tr,Zt=hn}if(De.done)return i(k,Zt),Se&&ia(k,ie),Ht;if(Zt===null){for(;!De.done;ie++,De=Q.next())De=dt(k,De.value,ht),De!==null&&(V=c(De,V,ie),Te===null?Ht=De:Te.sibling=De,Te=De);return Se&&ia(k,ie),Ht}for(Zt=r(Zt);!De.done;ie++,De=Q.next())De=$(Zt,k,ie,De.value,ht),De!==null&&(t&&(hn=De.alternate,hn!==null&&Zt.delete(hn.key===null?ie:hn.key)),V=c(De,V,ie),Te===null?Ht=De:Te.sibling=De,Te=De);return t&&Zt.forEach(function(eM){return e(k,eM)}),Se&&ia(k,ie),Ht}function de(k,V,Q,ht){if(typeof Q=="object"&&Q!==null&&Q.type===G&&Q.key===null&&Q.props.ref===void 0&&(Q=Q.props.children),typeof Q=="object"&&Q!==null){switch(Q.$$typeof){case w:t:{for(var Ht=Q.key;V!==null;){if(V.key===Ht){if(Ht=Q.type,Ht===G){if(V.tag===7){i(k,V.sibling),ht=l(V,Q.props.children),za(ht,Q),ht.return=k,k=ht;break t}}else if(V.elementType===Ht||typeof Ht=="object"&&Ht!==null&&Ht.$$typeof===_t&&Tr(Ht)===V.type){i(k,V.sibling),ht=l(V,Q.props),za(ht,Q),ht.return=k,k=ht;break t}i(k,V);break}else e(k,V);V=V.sibling}Q.type===G?(ht=_r(Q.props.children,k.mode,ht,Q.key),za(ht,Q),ht.return=k,k=ht):(ht=Ol(Q.type,Q.key,Q.props,null,k.mode,ht),za(ht,Q),ht.return=k,k=ht)}return p(k);case R:t:{for(Ht=Q.key;V!==null;){if(V.key===Ht)if(V.tag===4&&V.stateNode.containerInfo===Q.containerInfo&&V.stateNode.implementation===Q.implementation){i(k,V.sibling),ht=l(V,Q.children||[]),ht.return=k,k=ht;break t}else{i(k,V);break}else e(k,V);V=V.sibling}ht=Zc(Q,k.mode,ht),ht.return=k,k=ht}return p(k);case _t:return Q=Tr(Q),de(k,V,Q,ht)}if(Rt(Q))return Ut(k,V,Q,ht);if(nt(Q)){if(Ht=nt(Q),typeof Ht!="function")throw Error(s(150));return Q=Ht.call(Q),qt(k,V,Q,ht)}if(typeof Q.then=="function")return de(k,V,ql(Q),ht);if(Q.$$typeof===ct)return de(k,V,Hl(k,Q),ht);kl(k,Q)}return typeof Q=="string"&&Q!==""||typeof Q=="number"||typeof Q=="bigint"?(Q=""+Q,V!==null&&V.tag===6?(i(k,V.sibling),ht=l(V,Q),ht.return=k,k=ht):(i(k,V),ht=jc(Q,k.mode,ht),ht.return=k,k=ht),p(k)):i(k,V)}return function(k,V,Q,ht){try{Mo=0;var Ht=de(k,V,Q,ht);return ls=null,Ht}catch(Zt){if(Zt===os||Zt===Gl)throw Zt;var Te=Gn(29,Zt,null,k.mode);return Te.lanes=ht,Te.return=k,Te}}}var Rr=L0(!0),O0=L0(!1),Pa=!1;function sf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function of(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ia(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Ba(t,e,i){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Pe&2)!==0){var l=r.pending;return l===null?e.next=e:(e.next=l.next,l.next=e),r.pending=e,e=Ll(t),g0(t,null,i),e}return Nl(t,r,e,i),Ll(t)}function bo(t,e,i){if(e=e.updateQueue,e!==null&&(e=e.shared,(i&4194048)!==0)){var r=e.lanes;r&=t.pendingLanes,i|=r,e.lanes=i,Sl(t,i)}}function lf(t,e){var i=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,i===r)){var l=null,c=null;if(i=i.firstBaseUpdate,i!==null){do{var p={lane:i.lane,tag:i.tag,payload:i.payload,callback:null,next:null};c===null?l=c=p:c=c.next=p,i=i.next}while(i!==null);c===null?l=c=e:c=c.next=e}else l=c=e;i={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:c,shared:r.shared,callbacks:r.callbacks},t.updateQueue=i;return}t=i.lastBaseUpdate,t===null?i.firstBaseUpdate=e:t.next=e,i.lastBaseUpdate=e}var uf=!1;function Eo(){if(uf){var t=ss;if(t!==null)throw t}}function To(t,e,i,r){uf=!1;var l=t.updateQueue;Pa=!1;var c=l.firstBaseUpdate,p=l.lastBaseUpdate,b=l.shared.pending;if(b!==null){l.shared.pending=null;var z=b,Y=z.next;z.next=null,p===null?c=Y:p.next=Y,p=z;var it=t.alternate;it!==null&&(it=it.updateQueue,b=it.lastBaseUpdate,b!==p&&(b===null?it.firstBaseUpdate=Y:b.next=Y,it.lastBaseUpdate=z))}if(c!==null){var dt=l.baseState;p=0,it=Y=z=null,b=c;do{var X=b.lane&-536870913,$=X!==b.lane;if($?(Ee&X)===X:(r&X)===X){X!==0&&X===br&&(uf=!0),it!==null&&(it=it.next={lane:0,tag:b.tag,payload:b.payload,callback:null,next:null});t:{var Ut=t,qt=b;X=e;var de=i;switch(qt.tag){case 1:if(Ut=qt.payload,typeof Ut=="function"){dt=Ut.call(de,dt,X);break t}dt=Ut;break t;case 3:Ut.flags=Ut.flags&-65537|128;case 0:if(Ut=qt.payload,X=typeof Ut=="function"?Ut.call(de,dt,X):Ut,X==null)break t;dt=P({},dt,X);break t;case 2:Pa=!0}}X=b.callback,X!==null&&(t.flags|=64,$&&(t.flags|=8192),$=l.callbacks,$===null?l.callbacks=[X]:$.push(X))}else $={lane:X,tag:b.tag,payload:b.payload,callback:b.callback,next:null},it===null?(Y=it=$,z=dt):it=it.next=$,p|=X;if(b=b.next,b===null){if(b=l.shared.pending,b===null)break;$=b,b=$.next,$.next=null,l.lastBaseUpdate=$,l.shared.pending=null}}while(!0);it===null&&(z=dt),l.baseState=z,l.firstBaseUpdate=Y,l.lastBaseUpdate=it,c===null&&(l.shared.lanes=0),ka|=p,t.lanes=p,t.memoizedState=dt}}function z0(t,e){if(typeof t!="function")throw Error(s(191,t));t.call(e)}function P0(t,e){var i=t.callbacks;if(i!==null)for(t.callbacks=null,t=0;t<i.length;t++)z0(i[t],e)}var Fa=le(null),Yl=le(0);function I0(t,e){t=ca,te(Yl,t),te(Fa,e),ca=t|e.baseLanes}function cf(){te(Yl,ca),te(Fa,Fa.current)}function ff(){ca=Yl.current,Jt(Fa),Jt(Yl)}var Tn=le(null),Un=null;function Ha(t){var e=t.alternate;te(An,An.current&1),te(Tn,t),Un===null&&(e===null||Fa.current!==null||e.memoizedState!==null)&&(Un=t)}function hf(t){te(An,An.current),te(Tn,t),Un===null&&(Un=t)}function B0(t){t.tag===22?(te(An,An.current),te(Tn,t),Un===null&&(Un=t)):Va()}function Va(){te(An,An.current),te(Tn,Tn.current)}function Jn(t){Jt(Tn),Un===t&&(Un=null),Jt(An)}var An=le(0);function Ao(t,e){te(Tn,Tn.current),te(An,e)}function df(t){Jt(An),Jt(Tn),Un===t&&(Un=null)}function Wl(t){for(var e=t;e!==null;){if(e.tag===13){var i=e.memoizedState;if(i!==null&&(i=i.dehydrated,i===null||zh(i)||Ph(i)))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!=="independent"){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var sa=0,he=null,qe=null,cn=null,jl=!1,us=!1,Cr=!1,Zl=0,Ro=0,cs=null,MS=0;function en(){throw Error(s(321))}function pf(t,e){if(e===null)return!1;for(var i=0;i<e.length&&i<t.length;i++)if(!Qn(t[i],e[i]))return!1;return!0}function mf(t,e,i,r,l,c){return sa=c,he=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Mt.H=t===null||t.memoizedState===null?ym:Mm,Cr=!1,c=i(r,l),Cr=!1,us&&(c=H0(e,i,r,l)),F0(t),c}function F0(t){Mt.H=nu;var e=qe!==null&&qe.next!==null;if(sa=0,cn=qe=he=null,jl=!1,Ro=0,cs=null,e)throw Error(s(300));t===null||fn||(t=t.dependencies,t!==null&&Fl(t)&&(fn=!0))}function H0(t,e,i,r){he=t;var l=0;do{if(us&&(cs=null),Ro=0,us=!1,25<=l)throw Error(s(301));if(l+=1,cn=qe=null,t.updateQueue!=null){var c=t.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}Mt.H=DS,c=e(i,r)}while(us);return c}function bS(){var t=Mt.H,e=t.useState()[0];return e=typeof e.then=="function"?Co(e):e,t=t.useState()[0],(qe!==null?qe.memoizedState:null)!==t&&(he.flags|=1024),e}function xf(){var t=Zl!==0;return Zl=0,t}function gf(t,e,i){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~i}function _f(t){if(jl){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}jl=!1}sa=0,cn=qe=he=null,us=!1,Ro=Zl=0,cs=null}function Pn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return cn===null?he.memoizedState=cn=t:cn=cn.next=t,cn}function rn(){if(qe===null){var t=he.alternate;t=t!==null?t.memoizedState:null}else t=qe.next;var e=cn===null?he.memoizedState:cn.next;if(e!==null)cn=e,qe=t;else{if(t===null)throw he.alternate===null?Error(s(467)):Error(s(310));qe=t,t={memoizedState:qe.memoizedState,baseState:qe.baseState,baseQueue:qe.baseQueue,queue:qe.queue,next:null},cn===null?he.memoizedState=cn=t:cn=cn.next=t}return cn}function Kl(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Co(t){var e=Ro;return Ro+=1,cs===null&&(cs=[]),t=D0(cs,t,e),e=he,(cn===null?e.memoizedState:cn.next)===null&&(e=e.alternate,Mt.H=e===null||e.memoizedState===null?ym:Mm),t}function Ql(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Co(t);if(t.$$typeof===ft)return;if(t.$$typeof===ct)return En(t)}throw Error(s(438,String(t)))}function vf(t){var e=null,i=he.updateQueue;if(i!==null&&(e=i.memoCache),e==null){var r=he.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(e={data:r.data.map(function(l){return l.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),i===null&&(i=Kl(),he.updateQueue=i),i.memoCache=e,i=e.data[e.index],i===void 0)for(i=e.data[e.index]=Array(t),r=0;r<t;r++)i[r]=be;return e.index++,i}function oa(t,e){return typeof e=="function"?e(t):e}function Jl(t){var e=rn();return Sf(e,qe,t)}function Sf(t,e,i){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=i;var l=t.baseQueue,c=r.pending;if(c!==null){if(l!==null){var p=l.next;l.next=c.next,c.next=p}e.baseQueue=l=c,r.pending=null}if(c=t.baseState,l===null)t.memoizedState=c;else{e=l.next;var b=p=null,z=null,Y=e,it=!1;do{var dt=Y.lane&-536870913;if(dt!==Y.lane?(Ee&dt)===dt:(sa&dt)===dt){var X=Y.revertLane;if(X===0)z!==null&&(z=z.next={lane:0,revertLane:0,gesture:null,action:Y.action,hasEagerState:Y.hasEagerState,eagerState:Y.eagerState,next:null}),dt===br&&(it=!0);else if((sa&X)===X){Y=Y.next,X===br&&(it=!0);continue}else dt={lane:0,revertLane:Y.revertLane,gesture:null,action:Y.action,hasEagerState:Y.hasEagerState,eagerState:Y.eagerState,next:null},z===null?(b=z=dt,p=c):z=z.next=dt,he.lanes|=X,ka|=X;dt=Y.action,Cr&&i(c,dt),c=Y.hasEagerState?Y.eagerState:i(c,dt)}else X={lane:dt,revertLane:Y.revertLane,gesture:Y.gesture,action:Y.action,hasEagerState:Y.hasEagerState,eagerState:Y.eagerState,next:null},z===null?(b=z=X,p=c):z=z.next=X,he.lanes|=dt,ka|=dt;Y=Y.next}while(Y!==null&&Y!==e);if(z===null?p=c:z.next=b,!Qn(c,t.memoizedState)&&(fn=!0,it&&(i=ss,i!==null)))throw i;t.memoizedState=c,t.baseState=p,t.baseQueue=z,r.lastRenderedState=c}return l===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function yf(t){var e=rn(),i=e.queue;if(i===null)throw Error(s(311));i.lastRenderedReducer=t;var r=i.dispatch,l=i.pending,c=e.memoizedState;if(l!==null){i.pending=null;var p=l=l.next;do c=t(c,p.action),p=p.next;while(p!==l);Qn(c,e.memoizedState)||(fn=!0),e.memoizedState=c,e.baseQueue===null&&(e.baseState=c),i.lastRenderedState=c}return[c,r]}function V0(t,e,i){var r=he,l=rn(),c=Se;if(c){if(i===void 0)throw Error(s(407));i=i()}else i=e();var p=!Qn((qe||l).memoizedState,i);if(p&&(l.memoizedState=i,fn=!0),l=l.queue,Ef(q0.bind(null,r,l,t),[t]),t=l.getSnapshot!==e||p||cn!==null&&(cn.memoizedState.tag&1)!==0,fs(t?9:8,{destroy:void 0},X0.bind(null,r,l,i,e),null),t){if(r.flags|=2048,Ze===null)throw Error(s(349));c||(sa&127)!==0||G0(r,e,i)}return i}function G0(t,e,i){t.flags|=16384,t={getSnapshot:e,value:i},e=he.updateQueue,e===null?(e=Kl(),he.updateQueue=e,e.stores=[t]):(i=e.stores,i===null?e.stores=[t]:i.push(t))}function X0(t,e,i,r){e.value=i,e.getSnapshot=r,k0(e)&&Y0(t)}function q0(t,e,i){return i(function(){k0(e)&&Y0(t)})}function k0(t){var e=t.getSnapshot;t=t.value;try{var i=e();return!Qn(t,i)}catch{return!0}}function Y0(t){var e=gr(t,2);e!==null&&Yn(e,t,2)}function Mf(t){var e=Pn();if(typeof t=="function"){var i=t;if(t=i(),Cr){ln(!0);try{i()}finally{ln(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:oa,lastRenderedState:t},e}function W0(t,e,i,r){return t.baseState=i,Sf(t,qe,typeof r=="function"?r:oa)}function ES(t,e,i,r,l){if(eu(t))throw Error(s(485));if(t=e.action,t!==null){var c={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(p){c.listeners.push(p)}};Mt.T!==null?i(!0):c.isTransition=!1,r(c),i=e.pending,i===null?(c.next=e.pending=c,j0(e,c)):(c.next=i.next,e.pending=i.next=c)}}function j0(t,e){var i=e.action,r=e.payload,l=t.state;if(e.isTransition){var c=Mt.T,p={};p.types=c!==null?c.types:null,Mt.T=p;try{var b=i(l,r),z=Mt.S;z!==null&&z(p,b),Z0(t,e,b)}catch(Y){bf(t,e,Y)}finally{c!==null&&p.types!==null&&(c.types=p.types),Mt.T=c}}else try{c=i(l,r),Z0(t,e,c)}catch(Y){bf(t,e,Y)}}function Z0(t,e,i){i!==null&&typeof i=="object"&&typeof i.then=="function"?i.then(function(r){K0(t,e,r)},function(r){return bf(t,e,r)}):K0(t,e,i)}function K0(t,e,i){e.status="fulfilled",e.value=i,Q0(e),t.state=i,e=t.pending,e!==null&&(i=e.next,i===e?t.pending=null:(i=i.next,e.next=i,j0(t,i)))}function bf(t,e,i){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do e.status="rejected",e.reason=i,Q0(e),e=e.next;while(e!==r)}t.action=null}function Q0(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function J0(t,e){return e}function $0(t,e){if(Se){var i=Ze.formState;if(i!==null){t:{var r=he;if(Se){if(Ke){e:{for(var l=Ke,c=di;l.nodeType!==8;){if(!c){l=null;break e}if(l=mi(l.nextSibling),l===null){l=null;break e}}c=l.data,l=c==="F!"||c==="F"?l:null}if(l){Ke=mi(l.nextSibling),r=l.data==="F!";break t}}La(r)}r=!1}r&&(e=i[0])}}return i=Pn(),i.memoizedState=i.baseState=e,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:J0,lastRenderedState:e},i.queue=r,i=_m.bind(null,he,r),r.dispatch=i,r=Mf(!1),c=wf.bind(null,he,!1,r.queue),r=Pn(),l={state:e,dispatch:null,action:t,pending:null},r.queue=l,i=ES.bind(null,he,l,c,i),l.dispatch=i,r.memoizedState=t,[e,i,!1]}function tm(t){var e=rn();return em(e,qe,t)}function em(t,e,i){if(e=Sf(t,e,J0)[0],t=Jl(oa)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var r=Co(e)}catch(p){throw p===os?Gl:p}else r=e;e=rn();var l=e.queue,c=l.dispatch;return i!==e.memoizedState&&(he.flags|=2048,fs(9,{destroy:void 0},TS.bind(null,l,i),null)),[r,c,t]}function TS(t,e){t.action=e}function nm(t){var e=rn(),i=qe;if(i!==null)return em(e,i,t);rn(),e=e.memoizedState,i=rn();var r=i.queue.dispatch;return i.memoizedState=t,[e,r,!1]}function fs(t,e,i,r){return t={tag:t,create:i,deps:r,inst:e,next:null},e=he.updateQueue,e===null&&(e=Kl(),he.updateQueue=e),i=e.lastEffect,i===null?e.lastEffect=t.next=t:(r=i.next,i.next=t,t.next=r,e.lastEffect=t),t}function im(){return rn().memoizedState}function $l(t,e,i,r){var l=Pn();he.flags|=t,l.memoizedState=fs(1|e,{destroy:void 0},i,r===void 0?null:r)}function tu(t,e,i,r){var l=rn();r=r===void 0?null:r;var c=l.memoizedState.inst;qe!==null&&r!==null&&pf(r,qe.memoizedState.deps)?l.memoizedState=fs(e,c,i,r):(he.flags|=t,l.memoizedState=fs(1|e,c,i,r))}function am(t,e){$l(8390656,8,t,e)}function Ef(t,e){tu(2048,8,t,e)}function AS(t){he.flags|=4;var e=he.updateQueue;if(e===null)e=Kl(),he.updateQueue=e,e.events=[t];else{var i=e.events;i===null?e.events=[t]:i.push(t)}}function rm(t){var e=rn().memoizedState;return AS({ref:e,nextImpl:t}),function(){if((Pe&2)!==0)throw Error(s(440));return e.impl.apply(void 0,arguments)}}function sm(t,e){return tu(4,2,t,e)}function om(t,e){return tu(4,4,t,e)}function lm(t,e){if(typeof e=="function"){t=t();var i=e(t);return function(){typeof i=="function"?i():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function um(t,e,i){i=i!=null?i.concat([t]):null,tu(4,4,lm.bind(null,e,t),i)}function Tf(){}function cm(t,e){var i=rn();e=e===void 0?null:e;var r=i.memoizedState;return e!==null&&pf(e,r[1])?r[0]:(i.memoizedState=[t,e],t)}function fm(t,e){var i=rn();e=e===void 0?null:e;var r=i.memoizedState;if(e!==null&&pf(e,r[1]))return r[0];if(r=t(),Cr){ln(!0);try{t()}finally{ln(!1)}}return i.memoizedState=[r,e],r}function Af(t,e,i){return i===void 0||(sa&1073741824)!==0&&(Ee&261930)===0?t.memoizedState=e:(t.memoizedState=i,t=yx(),he.lanes|=t,ka|=t,i)}function hm(t,e,i,r){return Qn(i,e)?i:Fa.current!==null?(t=Af(t,i,r),Qn(t,e)||(fn=!0),t):(sa&106)===0||(sa&1073741824)!==0&&(Ee&261930)===0?(fn=!0,t.memoizedState=i):(t=yx(),he.lanes|=t,ka|=t,e)}function dm(t,e,i,r,l){var c=Vt.p;Vt.p=c!==0&&8>c?c:8;var p=Mt.T,b={};b.types=p!==null?p.types:null,Mt.T=b,wf(t,!1,e,i);try{var z=l(),Y=Mt.S;if(Y!==null&&Y(b,z),z!==null&&typeof z=="object"&&typeof z.then=="function"){var it=yS(z,r);wo(t,e,it,ni(t))}else wo(t,e,r,ni(t))}catch(dt){wo(t,e,{then:function(){},status:"rejected",reason:dt},ni())}finally{Vt.p=c,p!==null&&b.types!==null&&(p.types=b.types),Mt.T=p}}function RS(){}function Rf(t,e,i,r){if(t.tag!==5)throw Error(s(476));var l=pm(t).queue;dm(t,l,e,oe,i===null?RS:function(){return mm(t),i(r)})}function pm(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:oe,baseState:oe,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:oa,lastRenderedState:oe},next:null};var i={};return e.next={memoizedState:i,baseState:i,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:oa,lastRenderedState:i},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function mm(t){var e=pm(t);e.next===null&&(e=t.alternate.memoizedState),wo(t,e.next.queue,{},ni())}function Cf(){return En(Ds)}function xm(){return rn().memoizedState}function gm(){return rn().memoizedState}function CS(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var i=ni();t=Ia(i);var r=Ba(e,t,i);r!==null&&(Yn(r,e,i),bo(r,e,i)),e={cache:ef()},t.payload=e;return}e=e.return}}function wS(t,e,i){var r=ni();i={lane:r,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},eu(t)?vm(e,i):(i=Yc(t,e,i,r),i!==null&&(Yn(i,t,r),Sm(i,e,r)))}function _m(t,e,i){var r=ni();wo(t,e,i,r)}function wo(t,e,i,r){var l={lane:r,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null};if(eu(t))vm(e,l);else{var c=t.alternate;if(t.lanes===0&&(c===null||c.lanes===0)&&(c=e.lastRenderedReducer,c!==null))try{var p=e.lastRenderedState,b=c(p,i);if(l.hasEagerState=!0,l.eagerState=b,Qn(b,p))return Nl(t,e,l,0),Ze===null&&Ul(),!1}catch{}if(i=Yc(t,e,l,r),i!==null)return Yn(i,t,r),Sm(i,e,r),!0}return!1}function wf(t,e,i,r){if(r={lane:2,revertLane:vh(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},eu(t)){if(e)throw Error(s(479))}else e=Yc(t,i,r,2),e!==null&&Yn(e,t,2)}function eu(t){var e=t.alternate;return t===he||e!==null&&e===he}function vm(t,e){us=jl=!0;var i=t.pending;i===null?e.next=e:(e.next=i.next,i.next=e),t.pending=e}function Sm(t,e,i){if((i&4194048)!==0){var r=e.lanes;r&=t.pendingLanes,i|=r,e.lanes=i,Sl(t,i)}}var nu={readContext:En,use:Ql,useCallback:en,useContext:en,useEffect:en,useImperativeHandle:en,useLayoutEffect:en,useInsertionEffect:en,useMemo:en,useReducer:en,useRef:en,useState:en,useDebugValue:en,useDeferredValue:en,useTransition:en,useSyncExternalStore:en,useId:en,useHostTransitionStatus:en,useFormState:en,useActionState:en,useOptimistic:en,useMemoCache:en,useCacheRefresh:en,useEffectEvent:en},ym={readContext:En,use:Ql,useCallback:function(t,e){return Pn().memoizedState=[t,e===void 0?null:e],t},useContext:En,useEffect:am,useImperativeHandle:function(t,e,i){i=i!=null?i.concat([t]):null,$l(4194308,4,lm.bind(null,e,t),i)},useLayoutEffect:function(t,e){return $l(4194308,4,t,e)},useInsertionEffect:function(t,e){$l(4,2,t,e)},useMemo:function(t,e){var i=Pn();e=e===void 0?null:e;var r=t();if(Cr){ln(!0);try{t()}finally{ln(!1)}}return i.memoizedState=[r,e],r},useReducer:function(t,e,i){var r=Pn();if(i!==void 0){var l=i(e);if(Cr){ln(!0);try{i(e)}finally{ln(!1)}}}else l=e;return r.memoizedState=r.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},r.queue=t,t=t.dispatch=wS.bind(null,he,t),[r.memoizedState,t]},useRef:function(t){var e=Pn();return t={current:t},e.memoizedState=t},useState:function(t){t=Mf(t);var e=t.queue,i=_m.bind(null,he,e);return e.dispatch=i,[t.memoizedState,i]},useDebugValue:Tf,useDeferredValue:function(t,e){var i=Pn();return Af(i,t,e)},useTransition:function(){var t=Mf(!1);return t=dm.bind(null,he,t.queue,!0,!1),Pn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,i){var r=he,l=Pn();if(Se){if(i===void 0)throw Error(s(407));i=i()}else{if(i=e(),Ze===null)throw Error(s(349));(Ee&127)!==0||G0(r,e,i)}l.memoizedState=i;var c={value:i,getSnapshot:e};return l.queue=c,am(q0.bind(null,r,c,t),[t]),r.flags|=2048,fs(9,{destroy:void 0},X0.bind(null,r,c,i,e),null),i},useId:function(){var t=Pn(),e=Ze.identifierPrefix;if(Se){var i=Ii,r=Pi;i=(r&~(1<<32-On(r)-1)).toString(32)+i,e="_"+e+"R_"+i,i=Zl++,0<i&&(e+="H"+i.toString(32)),e+="_"}else i=MS++,e="_"+e+"r_"+i.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:Cf,useFormState:$0,useActionState:$0,useOptimistic:function(t){var e=Pn();e.memoizedState=e.baseState=t;var i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=i,e=wf.bind(null,he,!0,i),i.dispatch=e,[t,e]},useMemoCache:vf,useCacheRefresh:function(){return Pn().memoizedState=CS.bind(null,he)},useEffectEvent:function(t){var e=Pn(),i={impl:t};return e.memoizedState=i,function(){if((Pe&2)!==0)throw Error(s(440));return i.impl.apply(void 0,arguments)}}},Mm={readContext:En,use:Ql,useCallback:cm,useContext:En,useEffect:Ef,useImperativeHandle:um,useInsertionEffect:sm,useLayoutEffect:om,useMemo:fm,useReducer:Jl,useRef:im,useState:function(){return Jl(oa)},useDebugValue:Tf,useDeferredValue:function(t,e){var i=rn();return hm(i,qe.memoizedState,t,e)},useTransition:function(){var t=Jl(oa)[0],e=rn().memoizedState;return[typeof t=="boolean"?t:Co(t),e]},useSyncExternalStore:V0,useId:xm,useHostTransitionStatus:Cf,useFormState:tm,useActionState:tm,useOptimistic:function(t,e){var i=rn();return W0(i,qe,t,e)},useMemoCache:vf,useCacheRefresh:gm,useEffectEvent:rm},DS={readContext:En,use:Ql,useCallback:cm,useContext:En,useEffect:Ef,useImperativeHandle:um,useInsertionEffect:sm,useLayoutEffect:om,useMemo:fm,useReducer:yf,useRef:im,useState:function(){return yf(oa)},useDebugValue:Tf,useDeferredValue:function(t,e){var i=rn();return qe===null?Af(i,t,e):hm(i,qe.memoizedState,t,e)},useTransition:function(){var t=yf(oa)[0],e=rn().memoizedState;return[typeof t=="boolean"?t:Co(t),e]},useSyncExternalStore:V0,useId:xm,useHostTransitionStatus:Cf,useFormState:nm,useActionState:nm,useOptimistic:function(t,e){var i=rn();return qe!==null?W0(i,qe,t,e):(i.baseState=t,[t,i.queue.dispatch])},useMemoCache:vf,useCacheRefresh:gm,useEffectEvent:rm};function Df(t,e,i,r){e=t.memoizedState,i=i(r,e),i=i==null?e:P({},e,i),t.memoizedState=i,t.lanes===0&&(t.updateQueue.baseState=i)}var Uf={enqueueSetState:function(t,e,i){t=t._reactInternals;var r=ni(),l=Ia(r);l.payload=e,i!=null&&(l.callback=i),e=Ba(t,l,r),e!==null&&(Yn(e,t,r),bo(e,t,r))},enqueueReplaceState:function(t,e,i){t=t._reactInternals;var r=ni(),l=Ia(r);l.tag=1,l.payload=e,i!=null&&(l.callback=i),e=Ba(t,l,r),e!==null&&(Yn(e,t,r),bo(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var i=ni(),r=Ia(i);r.tag=2,e!=null&&(r.callback=e),e=Ba(t,r,i),e!==null&&(Yn(e,t,i),bo(e,t,i))}};function bm(t,e,i,r,l,c,p){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,c,p):e.prototype&&e.prototype.isPureReactComponent?!mo(i,r)||!mo(l,c):!0}function Em(t,e,i,r){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(i,r),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(i,r),e.state!==t&&Uf.enqueueReplaceState(e,e.state,null)}function wr(t,e){var i=e;if("ref"in e){i={};for(var r in e)r!=="ref"&&(i[r]=e[r])}if(t=t.defaultProps){i===e&&(i=P({},i));for(var l in t)i[l]===void 0&&(i[l]=t[l])}return i}function Tm(t){Dl(t)}function Am(t){console.error(t)}function Rm(t){Dl(t)}function iu(t,e){try{var i=t.onUncaughtError;i(e.value,{componentStack:e.stack})}catch(r){setTimeout(function(){throw r})}}function Cm(t,e,i){try{var r=t.onCaughtError;r(i.value,{componentStack:i.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function Nf(t,e,i){return i=Ia(i),i.tag=3,i.payload={element:null},i.callback=function(){iu(t,e)},i}function wm(t){return t=Ia(t),t.tag=3,t}function Dm(t,e,i,r){var l=i.type.getDerivedStateFromError;if(typeof l=="function"){var c=r.value;t.payload=function(){return l(c)},t.callback=function(){Cm(e,i,r)}}var p=i.stateNode;p!==null&&typeof p.componentDidCatch=="function"&&(t.callback=function(){Cm(e,i,r),typeof l!="function"&&(Ya===null?Ya=new Set([this]):Ya.add(this));var b=r.stack;this.componentDidCatch(r.value,{componentStack:b!==null?b:""})})}function US(t,e,i,r,l){if(i.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(e=i.alternate,e!==null&&yr(e,i,l,!0),i=Tn.current,i!==null){switch(i.tag){case 31:case 13:case 19:return Un===null?Eu():i.alternate===null&&nn===0&&(nn=3),i.flags&=-257,i.flags|=65536,i.lanes=l,r===Xl?i.flags|=16384:(e=i.updateQueue,e===null?i.updateQueue=new Set([r]):e.add(r),xh(t,r,l)),!1;case 22:return i.flags|=65536,r===Xl?i.flags|=16384:(e=i.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([r])},i.updateQueue=e):(i=e.retryQueue,i===null?e.retryQueue=new Set([r]):i.add(r)),xh(t,r,l)),!1}throw Error(s(435,i.tag))}return xh(t,r,l),Eu(),!1}if(Se)return e=Tn.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=l,r!==Qc&&(t=Error(s(422),{cause:r}),_o(ci(t,i)))):(r!==Qc&&(e=Error(s(423),{cause:r}),_o(ci(e,i))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,r=ci(r,i),l=Nf(t.stateNode,r,l),lf(t,l),nn!==4&&(nn=2)),!1;var c=Error(s(520),{cause:r});if(c=ci(c,i),Io===null?Io=[c]:Io.push(c),nn!==4&&(nn=2),e===null)return!0;r=ci(r,i),i=e;do{switch(i.tag){case 3:return i.flags|=65536,t=l&-l,i.lanes|=t,t=Nf(i.stateNode,r,t),lf(i,t),!1;case 1:if(e=i.type,c=i.stateNode,(i.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(Ya===null||!Ya.has(c))))return i.flags|=65536,l&=-l,i.lanes|=l,l=wm(l),Dm(l,t,i,r),lf(i,l),!1;break;case 22:if(i.memoizedState!==null)return i.flags|=65536,!1}i=i.return}while(i!==null);return!1}var Lf=Error(s(461)),fn=!1;function mn(t,e,i,r){e.child=t===null?O0(e,null,i,r):Rr(e,t.child,i,r)}function Um(t,e,i,r,l){i=i.render;var c=e.ref;if("ref"in r){var p={};for(var b in r)b!=="ref"&&(p[b]=r[b])}else p=r;return Mr(e),r=mf(t,e,i,p,c,l),b=xf(),t!==null&&!fn?(gf(t,e,l),la(t,e,l)):(Se&&b&&Pl(e),e.flags|=1,mn(t,e,r,l),e.child)}function Nm(t,e,i,r,l){if(t===null){var c=i.type;return typeof c=="function"&&!Wc(c)&&c.defaultProps===void 0&&i.compare===null?(e.tag=15,e.type=c,Lm(t,e,c,r,l)):(t=Ol(i.type,null,r,e,e.mode,l),t.ref=e.ref,t.return=e,e.child=t)}if(c=t.child,!Vf(t,l)){var p=c.memoizedProps;if(i=i.compare,i=i!==null?i:mo,i(p,r)&&t.ref===e.ref)return la(t,e,l)}return e.flags|=1,t=na(c,r),t.ref=e.ref,t.return=e,e.child=t}function Lm(t,e,i,r,l){if(t!==null){var c=t.memoizedProps;if(mo(c,r)&&t.ref===e.ref)if(fn=!1,e.pendingProps=r=c,Vf(t,l))(t.flags&131072)!==0&&(fn=!0);else return e.lanes=t.lanes,la(t,e,l)}return Of(t,e,i,r,l)}function Om(t,e,i,r){var l=r.children,c=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((e.flags&128)!==0){if(c=c!==null?c.baseLanes|i:i,t!==null){for(r=e.child=t.child,l=0;r!==null;)l=l|r.lanes|r.childLanes,r=r.sibling;r=l&~c}else r=0,e.child=null;return zm(t,e,c,i,r)}if((i&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&Vl(e,c!==null?c.cachePool:null),c!==null?I0(e,c):cf(),B0(e);else return r=e.lanes=536870912,zm(t,e,c!==null?c.baseLanes|i:i,i,r)}else c!==null?(Vl(e,c.cachePool),I0(e,c),Va(),e.memoizedState=null):(t!==null&&Vl(e,null),cf(),Va());return mn(t,e,l,i),e.child}function Do(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function zm(t,e,i,r,l){var c=af();return c=c===null?null:{parent:un._currentValue,pool:c},e.memoizedState={baseLanes:i,cachePool:c},t!==null&&Vl(e,null),cf(),B0(e),t!==null&&yr(t,e,r,!0),e.childLanes=l,null}function au(t,e){return e=ru({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function Pm(t,e,i){return Rr(e,t.child,null,i),t=au(e,e.pendingProps),t.flags|=2,Jn(e),e.memoizedState=null,t}function NS(t,e,i){var r=e.pendingProps,l=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(Se){if(r.mode==="hidden")return t=au(e,r),e.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Do(null,t);if(hf(e),(t=Ke)?(t=lg(t,di),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Ua!==null?{id:Pi,overflow:Ii}:null,retryLane:536870912,hydrationErrors:null},i=v0(t),i.return=e,e.child=i,vn=e,Ke=null)):t=null,t===null)throw La(e);return e.lanes=536870912,null}return au(e,r)}var c=t.memoizedState;if(c!==null){var p=c.dehydrated;if(hf(e),l)if(e.flags&256)e.flags&=-257,e=Pm(t,e,i);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(s(558));else if(fn||yr(t,e,i,!1),l=(i&t.childLanes)!==0,fn||l){if(Fa.current===null){if(r=Ze,r!==null&&(p=A(r,i),p!==0&&p!==c.retryLane))throw c.retryLane=p,gr(t,p),Yn(r,t,p),Lf;Eu()}e=Pm(t,e,i)}else t=c.treeContext,Ke=mi(p.nextSibling),vn=e,Se=!0,Na=null,di=!1,t!==null&&M0(e,t),e=au(e,r),e.flags|=134221824;return e}return t=na(t.child,{mode:r.mode,children:r.children}),t.ref=e.ref,e.child=t,t.return=e,t}function hs(t,e){var i=e.ref;if(i===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof i!="function"&&typeof i!="object")throw Error(s(284));(t===null||t.ref!==i)&&(e.flags|=4194816)}}function Of(t,e,i,r,l){return Mr(e),i=mf(t,e,i,r,void 0,l),r=xf(),t!==null&&!fn?(gf(t,e,l),la(t,e,l)):(Se&&r&&Pl(e),e.flags|=1,mn(t,e,i,l),e.child)}function Im(t,e,i,r,l,c){return Mr(e),e.updateQueue=null,i=H0(e,r,i,l),F0(t),r=xf(),t!==null&&!fn?(gf(t,e,c),la(t,e,c)):(Se&&r&&Pl(e),e.flags|=1,mn(t,e,i,c),e.child)}function Bm(t,e,i,r,l){if(Mr(e),e.stateNode===null){var c=ns,p=i.contextType;typeof p=="object"&&p!==null&&(c=En(p)),c=new i(r,c),e.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=Uf,e.stateNode=c,c._reactInternals=e,c=e.stateNode,c.props=r,c.state=e.memoizedState,c.refs={},sf(e),p=i.contextType,c.context=typeof p=="object"&&p!==null?En(p):ns,c.state=e.memoizedState,p=i.getDerivedStateFromProps,typeof p=="function"&&(Df(e,i,p,r),c.state=e.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(p=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),p!==c.state&&Uf.enqueueReplaceState(c,c.state,null),To(e,r,c,l),Eo(),c.state=e.memoizedState),typeof c.componentDidMount=="function"&&(e.flags|=4194308),r=!0}else if(t===null){c=e.stateNode;var b=e.memoizedProps,z=wr(i,b);c.props=z;var Y=c.context,it=i.contextType;p=ns,typeof it=="object"&&it!==null&&(p=En(it));var dt=i.getDerivedStateFromProps;it=typeof dt=="function"||typeof c.getSnapshotBeforeUpdate=="function",b=e.pendingProps!==b,it||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(b||Y!==p)&&Em(e,c,r,p),Pa=!1;var X=e.memoizedState;c.state=X,To(e,r,c,l),Eo(),Y=e.memoizedState,b||X!==Y||Pa?(typeof dt=="function"&&(Df(e,i,dt,r),Y=e.memoizedState),(z=Pa||bm(e,i,z,r,X,Y,p))?(it||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(e.flags|=4194308)):(typeof c.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=r,e.memoizedState=Y),c.props=r,c.state=Y,c.context=p,r=z):(typeof c.componentDidMount=="function"&&(e.flags|=4194308),r=!1)}else{c=e.stateNode,of(t,e),p=e.memoizedProps,it=wr(i,p),c.props=it,dt=e.pendingProps,X=c.context,Y=i.contextType,z=ns,typeof Y=="object"&&Y!==null&&(z=En(Y)),b=i.getDerivedStateFromProps,(Y=typeof b=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(p!==dt||X!==z)&&Em(e,c,r,z),Pa=!1,X=e.memoizedState,c.state=X,To(e,r,c,l),Eo();var $=e.memoizedState;p!==dt||X!==$||Pa||t!==null&&t.dependencies!==null&&Fl(t.dependencies)?(typeof b=="function"&&(Df(e,i,b,r),$=e.memoizedState),(it=Pa||bm(e,i,it,r,X,$,z)||t!==null&&t.dependencies!==null&&Fl(t.dependencies))?(Y||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(r,$,z),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(r,$,z)),typeof c.componentDidUpdate=="function"&&(e.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof c.componentDidUpdate!="function"||p===t.memoizedProps&&X===t.memoizedState||(e.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||p===t.memoizedProps&&X===t.memoizedState||(e.flags|=1024),e.memoizedProps=r,e.memoizedState=$),c.props=r,c.state=$,c.context=z,r=it):(typeof c.componentDidUpdate!="function"||p===t.memoizedProps&&X===t.memoizedState||(e.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||p===t.memoizedProps&&X===t.memoizedState||(e.flags|=1024),r=!1)}return c=r,hs(t,e),r=(e.flags&128)!==0,c||r?(c=e.stateNode,i=r&&typeof i.getDerivedStateFromError!="function"?null:c.render(),e.flags|=1,t!==null&&r?(e.child=Rr(e,t.child,null,l),e.child=Rr(e,null,i,l)):mn(t,e,i,l),e.memoizedState=c.state,t=e.child):t=la(t,e,l),t}function Fm(t,e,i,r){return vr(),e.flags|=256,mn(t,e,i,r),e.child}var zf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Pf(t){return{baseLanes:t,cachePool:C0()}}function If(t,e,i){return t=t!==null?t.childLanes&~i:0,e&&(t|=ei),t}function Hm(t,e,i){var r=e.pendingProps,l=!1,c=(e.flags&128)!==0,p;if((p=c)||(p=t!==null&&t.memoizedState===null?!1:(An.current&2)!==0),p&&(l=!0,e.flags&=-129),p=(e.flags&32)!==0,e.flags&=-33,t===null){if(Se){if(l?Ha(e):Va(),(t=Ke)?(t=lg(t,di),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Ua!==null?{id:Pi,overflow:Ii}:null,retryLane:536870912,hydrationErrors:null},i=v0(t),i.return=e,e.child=i,vn=e,Ke=null)):t=null,t===null)throw La(e);return Ph(t)?e.lanes=32:e.lanes=536870912,null}return c=r.children,r=r.fallback,l?(Va(),l=e.mode,c=ru({mode:"hidden",children:c},l),r=_r(r,l,i,null),c.return=e,r.return=e,c.sibling=r,e.child=c,r=e.child,r.memoizedState=Pf(i),r.childLanes=If(t,p,i),e.memoizedState=zf,Do(null,r)):(Ha(e),Bf(e,c))}var b=t.memoizedState;if(b!==null){var z=b.dehydrated;if(z!==null)return LS(t,e,c,p,r,z,b,i)}return l?(Va(),l=r.fallback,c=e.mode,b=t.child,z=b.sibling,r=na(b,{mode:"hidden",children:r.children}),r.subtreeFlags=b.subtreeFlags&1206910976,z!==null?l=na(z,l):(l=_r(l,c,i,null),l.flags|=2),l.return=e,r.return=e,r.sibling=l,e.child=r,Do(null,r),r=e.child,l=t.child.memoizedState,l===null?l=Pf(i):(c=l.cachePool,c!==null?(b=un._currentValue,c=c.parent!==b?{parent:b,pool:b}:c):c=C0(),l={baseLanes:l.baseLanes|i,cachePool:c}),r.memoizedState=l,r.childLanes=If(t,p,i),e.memoizedState=zf,Do(t.child,r)):(Ha(e),i=t.child,t=i.sibling,i=na(i,{mode:"visible",children:r.children}),i.return=e,i.sibling=null,t!==null&&(p=e.deletions,p===null?(e.deletions=[t],e.flags|=16):p.push(t)),e.child=i,e.memoizedState=null,i)}function Bf(t,e){return e=ru({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function ru(t,e){return t=Gn(22,t,null,e),t.lanes=0,t}function su(t,e,i){return Rr(e,t.child,null,i),t=Bf(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function LS(t,e,i,r,l,c,p,b){if(i)return e.flags&256?(Ha(e),e.flags&=-257,su(t,e,b)):e.memoizedState!==null?(Va(),e.child=t.child,e.flags|=128,null):(Va(),c=l.fallback,p=e.mode,l=ru({mode:"visible",children:l.children},p),c=_r(c,p,b,null),c.flags|=2,l.return=e,c.return=e,l.sibling=c,e.child=l,Rr(e,t.child,null,b),l=e.child,l.memoizedState=Pf(b),l.childLanes=If(t,r,b),e.memoizedState=zf,Do(null,l));if(Ha(e),Ph(c)){if(r=c.nextSibling&&c.nextSibling.dataset,r)var z=r.dgst;return r=z,r!==""&&(l=Error(s(419)),l.stack="",l.digest=r,_o({value:l,source:null,stack:null})),su(t,e,b)}if(fn||yr(t,e,b,!1),r=(b&t.childLanes)!==0,fn||r){if(Fa.current!==null)return su(t,e,b);if(r=Ze,r!==null&&(l=A(r,b),l!==0&&l!==p.retryLane))throw p.retryLane=l,gr(t,l),Yn(r,t,l),Lf;return zh(c)||Eu(),su(t,e,b)}return zh(c)?(e.flags|=192,e.child=t.child,null):(t=p.treeContext,Ke=mi(c.nextSibling),vn=e,Se=!0,Na=null,di=!1,t!==null&&M0(e,t),e=Bf(e,l.children),e.flags|=134221824,e)}function Vm(t,e,i){t.lanes|=e;var r=t.alternate;r!==null&&(r.lanes|=e),Bl(t.return,e,i)}function Gm(t){for(var e=null;t!==null;){var i=t.alternate;i!==null&&Wl(i)===null&&(e=t),t=t.sibling}return e}function ou(t,e,i,r,l,c){var p=t.memoizedState;p===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:r,tail:i,tailMode:l,treeForkCount:c}:(p.isBackwards=e,p.rendering=null,p.renderingStartTime=0,p.last=r,p.tail=i,p.tailMode=l,p.treeForkCount=c)}function Ff(t){var e=t.child;for(t.child=null;e!==null;){var i=e.sibling;e.sibling=t.child,t.child=e,e=i}}function Hf(t,e,i){var r=e.pendingProps,l=r.revealOrder,c=r.tail;r=r.children;var p=An.current;if(e.flags&128)return Ao(e,p),null;var b=(p&2)!==0;if(b?(p=p&1|2,e.flags|=128):p&=1,Ao(e,p),l==="backwards"&&t!==null?(Ff(t),mn(t,e,r,i),Ff(t)):mn(t,e,r,i),r=Se?go:0,!b&&t!==null&&(t.flags&128)!==0)t:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Vm(t,i,e);else if(t.tag===19)Vm(t,i,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break t;for(;t.sibling===null;){if(t.return===null||t.return===e)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"backwards":i=Gm(e.child),i===null?(l=e.child,e.child=null):(l=i.sibling,i.sibling=null,Ff(e)),ou(e,!0,l,null,c,r);break;case"unstable_legacy-backwards":for(i=null,l=e.child,e.child=null;l!==null;){if(t=l.alternate,t!==null&&Wl(t)===null){e.child=l;break}t=l.sibling,l.sibling=i,i=l,l=t}ou(e,!0,i,null,c,r);break;case"together":ou(e,!1,null,null,void 0,r);break;case"independent":e.memoizedState=null;break;default:i=Gm(e.child),i===null?(l=e.child,e.child=null):(l=i.sibling,i.sibling=null),ou(e,!1,l,i,c,r)}return e.child}function Xm(t,e,i){var r=e.pendingProps;return Oa(e,e.type,r.value),mn(t,e,r.children,i),e.child}function la(t,e,i){if(t!==null&&(e.dependencies=t.dependencies),ka|=e.lanes,(i&e.childLanes)===0)if(t!==null){if(yr(t,e,i,!1),(i&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(s(153));if(e.child!==null){for(t=e.child,i=na(t,t.pendingProps),e.child=i,i.return=e;t.sibling!==null;)t=t.sibling,i=i.sibling=na(t,t.pendingProps),i.return=e;i.sibling=null}return e.child}function Vf(t,e){return(t.lanes&e)!==0?!0:(t=t.dependencies,!!(t!==null&&Fl(t)))}function OS(t,e,i){switch(e.tag){case 3:N(e,e.stateNode.containerInfo),Oa(e,un,t.memoizedState.cache),vr();break;case 27:case 5:tt(e);break;case 4:N(e,e.stateNode.containerInfo);break;case 10:Oa(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,hf(e),null;break;case 13:var r=e.memoizedState;if(r!==null){if(r.dehydrated!==null)return Ha(e),e.flags|=128,null;r=yr(t,e,i,!1);var l=e.child.childLanes;return r||(i&l)!==0?Hm(t,e,i):(Ha(e),t=la(t,e,i),t!==null?t.sibling:null)}Ha(e);break;case 19:if(e.flags&128)return Hf(t,e,i);if(l=(t.flags&128)!==0,r=(i&e.childLanes)!==0,r||(yr(t,e,i,!1),r=(i&e.childLanes)!==0),l){if(r)return Hf(t,e,i);e.flags|=128}if(l=e.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Ao(e,An.current),r)break;return null;case 22:return e.lanes=0,Om(t,e,i,e.pendingProps);case 24:Oa(e,un,t.memoizedState.cache)}return la(t,e,i)}function qm(t,e,i){if(t!==null)if(t.memoizedProps!==e.pendingProps)fn=!0;else{if(!Vf(t,i)&&(e.flags&128)===0)return fn=!1,OS(t,e,i);fn=(t.flags&131072)!==0}else fn=!1,Se&&(e.flags&1048576)!==0&&y0(e,go,e.index);switch(e.lanes=0,e.tag){case 16:t:{var r=e.pendingProps;if(t=Tr(e.elementType),e.type=t,typeof t=="function")Wc(t)?(r=wr(t,r),e.tag=1,e=Bm(null,e,t,r,i)):(e.tag=0,e=Of(null,e,t,r,i));else{if(t!=null){var l=t.$$typeof;if(l===j){e.tag=11,e=Um(null,e,t,r,i);break t}else if(l===gt){e.tag=14,e=Nm(null,e,t,r,i);break t}else if(l===ct){e.tag=10,e.type=t,e=Xm(null,e,i);break t}}throw e=zt(t)||t,Error(s(306,e,""))}}return e;case 0:return Of(t,e,e.type,e.pendingProps,i);case 1:return r=e.type,l=wr(r,e.pendingProps),Bm(t,e,r,l,i);case 3:t:{if(N(e,e.stateNode.containerInfo),t===null)throw Error(s(387));r=e.pendingProps;var c=e.memoizedState;l=c.element,of(t,e),To(e,r,null,i);var p=e.memoizedState;if(r=p.cache,Oa(e,un,r),r!==c.cache&&tf(e,[un],i,!0),Eo(),r=p.element,c.isDehydrated)if(c={element:r,isDehydrated:!1,cache:p.cache},e.updateQueue.baseState=c,e.memoizedState=c,e.flags&256){e=Fm(t,e,r,i);break t}else if(r!==l){l=ci(Error(s(424)),e),_o(l),e=Fm(t,e,r,i);break t}else for(t=e.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,Ke=mi(t.firstChild),vn=e,Se=!0,Na=null,di=!0,i=O0(e,null,r,i),e.child=i;i;)i.flags=i.flags&-3|134221824,i=i.sibling;else{if(vr(),r===l){e=la(t,e,i);break t}mn(t,e,r,i)}e=e.child}return e;case 26:return hs(t,e),t===null?(i=mg(e.type,null,e.pendingProps,null))?e.memoizedState=i:Se||(e.stateNode=jx(e.type,e.pendingProps,Yt.current,e)):e.memoizedState=mg(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return tt(e),t===null&&Se&&(r=e.stateNode=fg(e.type,e.pendingProps,Yt.current),vn=e,di=!0,l=Ke,Za(e.type)?(Ih=l,Ke=mi(r.firstChild)):Ke=l),mn(t,e,e.pendingProps.children,i),hs(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&Se&&((l=r=Ke)&&(r=Cy(r,e.type,e.pendingProps,di),r!==null?(e.stateNode=r,vn=e,Ke=mi(r.firstChild),di=!1,l=!0):l=!1),l||La(e)),tt(e),l=e.type,c=e.pendingProps,p=t!==null?t.memoizedProps:null,r=c.children,Ch(l,c)?r=null:p!==null&&Ch(l,p)&&(e.flags|=32),e.memoizedState!==null&&(l=mf(t,e,bS,null,null,i),Ds._currentValue=l),hs(t,e),mn(t,e,r,i),e.child;case 6:return t===null&&Se&&((t=i=Ke)&&(i=wy(i,e.pendingProps,di),i!==null?(e.stateNode=i,vn=e,Ke=null,t=!0):t=!1),t||La(e)),null;case 13:return Hm(t,e,i);case 4:return N(e,e.stateNode.containerInfo),r=e.pendingProps,t===null?e.child=Rr(e,null,r,i):mn(t,e,r,i),e.child;case 11:return Um(t,e,e.type,e.pendingProps,i);case 7:return r=e.pendingProps,hs(t,e),mn(t,e,r,i),e.child;case 8:return mn(t,e,e.pendingProps.children,i),e.child;case 12:return mn(t,e,e.pendingProps.children,i),e.child;case 10:return Xm(t,e,i);case 9:return l=e.type._context,r=e.pendingProps.children,Mr(e),l=En(l),r=r(l),e.flags|=1,mn(t,e,r,i),e.child;case 14:return Nm(t,e,e.type,e.pendingProps,i);case 15:return Lm(t,e,e.type,e.pendingProps,i);case 19:return Hf(t,e,i);case 31:return NS(t,e,i);case 22:return Om(t,e,i,e.pendingProps);case 24:return Mr(e),r=En(un),t===null?(l=af(),l===null&&(l=Ze,c=ef(),l.pooledCache=c,c.refCount++,c!==null&&(l.pooledCacheLanes|=i),l=c),e.memoizedState={parent:r,cache:l},sf(e),Oa(e,un,l)):((t.lanes&i)!==0&&(of(t,e),To(e,null,null,i),Eo()),l=t.memoizedState,c=e.memoizedState,l.parent!==r?(l={parent:r,cache:r},e.memoizedState=l,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=l),Oa(e,un,r)):(r=c.cache,Oa(e,un,r),r!==l.cache&&tf(e,[un],i,!0))),mn(t,e,e.pendingProps.children,i),e.child;case 30:return e.stateNode===null&&(e.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=e.pendingProps,r.name!=null&&r.name!=="auto"?e.flags|=t===null?18882560:18874368:Se&&Pl(e),t!==null&&t.memoizedProps.name!==r.name?e.flags|=4194816:hs(t,e),mn(t,e,r.children,i),e.child;case 29:throw e.pendingProps}throw Error(s(156,e.tag))}function ua(t){t.flags|=4}function Gf(t,e,i,r,l){var c;if((c=(t.mode&32)!==0)&&(c=i===null?vg(e,r):vg(e,r)&&(r.src!==i.src||r.srcSet!==i.srcSet)),c){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(Tx())t.flags|=8192;else throw Ar=Xl,rf}else t.flags&=-16777217}function km(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!Sg(e))if(Tx())t.flags|=8192;else throw Ar=Xl,rf}function lu(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?_l():536870912,t.lanes|=e,gs|=e)}function Uo(t,e){if(!Se)switch(t.tailMode){case"visible":break;case"collapsed":for(var i=t.tail,r=null;i!==null;)i.alternate!==null&&(r=i),i=i.sibling;r===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(e=t.tail,i=null;e!==null;)e.alternate!==null&&(i=e),e=e.sibling;i===null?t.tail=null:i.sibling=null}}function Qe(t){var e=t.alternate!==null&&t.alternate.child===t.child,i=0,r=0;if(e)for(var l=t.child;l!==null;)i|=l.lanes|l.childLanes,r|=l.subtreeFlags&1206910976,r|=l.flags&1206910976,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)i|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=r,t.childLanes=i,e}function zS(t,e,i){var r=e.pendingProps;switch(Kc(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Qe(e),null;case 1:return Qe(e),null;case 3:return i=e.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),e.memoizedState.cache!==r&&(e.flags|=2048),ra(un),E(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(rs(e)?ua(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,Jc())),Qe(e),null;case 26:var l=e.type,c=e.memoizedState;return t===null?(ua(e),c!==null?(Qe(e),km(e,c)):(Qe(e),Gf(e,l,null,r,i))):c?c!==t.memoizedState?(ua(e),Qe(e),km(e,c)):(Qe(e),e.flags&=-16777217):(t=t.memoizedProps,t!==r&&ua(e),Qe(e),Gf(e,l,t,r,i)),null;case 27:if(pt(e),i=Yt.current,l=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==r&&ua(e);else{if(!r){if(e.stateNode===null)throw Error(s(166));return Qe(e),e.subtreeFlags&=-33554433,null}t=Bt.current,rs(e)?b0(e):(t=fg(l,r,i),e.stateNode=t,ua(e))}return Qe(e),e.subtreeFlags&=-33554433,null;case 5:if(pt(e),l=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==r&&ua(e);else{if(!r){if(e.stateNode===null)throw Error(s(166));return Qe(e),e.subtreeFlags&=-33554433,null}if(c=Bt.current,rs(e))b0(e);else{var p=Go(Yt.current);switch(c){case 1:c=p.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:c=p.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":c=p.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":c=p.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":c=p.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof r.is=="string"?p.createElement("select",{is:r.is}):p.createElement("select"),r.multiple?c.multiple=!0:r.size&&(c.size=r.size);break;default:c=typeof r.is=="string"?p.createElement(l,{is:r.is}):p.createElement(l)}}c[At]=e,c[Ot]=r;t:for(p=e.child;p!==null;){if(p.tag===5||p.tag===6)c.appendChild(p.stateNode);else if(p.tag!==4&&p.tag!==27&&p.child!==null){p.child.return=p,p=p.child;continue}if(p===e)break t;for(;p.sibling===null;){if(p.return===null||p.return===e)break t;p=p.return}p.sibling.return=p.return,p=p.sibling}e.stateNode=c;t:switch(Cn(c,l,r),l){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&ua(e)}}return Qe(e),e.subtreeFlags&=-33554433,Gf(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,i),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==r&&ua(e);else{if(typeof r!="string"&&e.stateNode===null)throw Error(s(166));if(t=Yt.current,rs(e)){if(t=e.stateNode,i=e.memoizedProps,r=null,l=vn,l!==null)switch(l.tag){case 27:case 5:r=l.memoizedProps}t[At]=e,t=!!(t.nodeValue===i||r!==null&&r.suppressHydrationWarning===!0||qx(t.nodeValue,i)),t||La(e,!0)}else t=Go(t).createTextNode(r),t[At]=e,e.stateNode=t}return Qe(e),null;case 31:if(i=e.memoizedState,t===null||t.memoizedState!==null){if(r=rs(e),i!==null){if(t===null){if(!r)throw Error(s(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[At]=e}else vr(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Qe(e),t=!1}else i=Jc(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=i),t=!0;if(!t)return e.flags&256?(Jn(e),e):(Jn(e),null);if((e.flags&128)!==0)throw Error(s(558))}return Qe(e),null;case 13:if(r=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=rs(e),r!==null&&r.dehydrated!==null){if(t===null){if(!l)throw Error(s(318));if(l=e.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(s(317));l[At]=e}else vr(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Qe(e),l=!1}else l=Jc(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l)return e.flags&256?(Jn(e),e):(Jn(e),null)}return Jn(e),(e.flags&128)!==0?(e.lanes=i,e):(i=r!==null,t=t!==null&&t.memoizedState!==null,i&&(r=e.child,l=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(l=r.alternate.memoizedState.cachePool.pool),c=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(c=r.memoizedState.cachePool.pool),c!==l&&(r.flags|=2048)),i!==t&&i&&(e.child.flags|=8192),lu(e,e.updateQueue),Qe(e),null);case 4:return E(),t===null&&bh(e.stateNode.containerInfo),e.flags|=67108864,Qe(e),null;case 10:return ra(e.type),Qe(e),null;case 19:if(df(e),r=e.memoizedState,r===null)return Qe(e),null;if(l=(e.flags&128)!==0,c=r.rendering,c===null)if(l)Uo(r,!1);else{if(nn!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(c=Wl(t),c!==null){for(e.flags|=128,Uo(r,!1),t=c.updateQueue,e.updateQueue=t,lu(e,t),e.subtreeFlags=0,t=i,i=e.child;i!==null;)_0(i,t),i=i.sibling;return Ao(e,An.current&1|2),Se&&ia(e,r.treeForkCount),e.child}t=t.sibling}r.tail!==null&&B()>Su&&(e.flags|=128,l=!0,Uo(r,!1),e.lanes=4194304)}else{if(!l)if(t=Wl(c),t!==null){if(e.flags|=128,l=!0,t=t.updateQueue,e.updateQueue=t,lu(e,t),Uo(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!c.alternate&&!Se)return Qe(e),null}else 2*B()-r.renderingStartTime>Su&&i!==536870912&&(e.flags|=128,l=!0,Uo(r,!1),e.lanes=4194304);r.isBackwards?(c.sibling=e.child,e.child=c):(t=r.last,t!==null?t.sibling=c:e.child=c,r.last=c)}if(r.tail!==null){t=r.tail;t:{for(i=t;i!==null;){if(i.alternate!==null){i=!1;break t}i=i.sibling}i=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=B(),t.sibling=null,c=An.current,c=l?c&1|2:c&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!i||Se?Ao(e,c):(i=c,te(Tn,e),te(An,i),Un===null&&(Un=e)),Se&&ia(e,r.treeForkCount),t}return Qe(e),null;case 22:case 23:return Jn(e),ff(),r=e.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(e.flags|=8192):r&&(e.flags|=8192),r?(i&536870912)!==0&&(e.flags&128)===0&&(Qe(e),e.subtreeFlags&6&&(e.flags|=8192)):Qe(e),i=e.updateQueue,i!==null&&lu(e,i.retryQueue),i=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),r=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(r=e.memoizedState.cachePool.pool),r!==i&&(e.flags|=2048),t!==null&&Jt(Er),null;case 24:return i=null,t!==null&&(i=t.memoizedState.cache),e.memoizedState.cache!==i&&(e.flags|=2048),ra(un),Qe(e),null;case 25:return null;case 30:return e.flags|=33554432,Qe(e),null}throw Error(s(156,e.tag))}function PS(t,e){switch(Kc(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return ra(un),E(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return pt(e),null;case 31:if(e.memoizedState!==null){if(Jn(e),e.alternate===null)throw Error(s(340));vr()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(Jn(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(s(340));vr()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return df(e),t=e.flags,t&65536?(e.flags=t&-65537|128,t=e.memoizedState,t!==null&&(t.rendering=null,t.tail=null),e.flags|=4,e):null;case 4:return E(),null;case 10:return ra(e.type),null;case 22:case 23:return Jn(e),ff(),t!==null&&Jt(Er),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return ra(un),null;case 25:return null;default:return null}}function Ym(t,e){switch(Kc(e),e.tag){case 3:ra(un),E();break;case 26:case 27:case 5:pt(e);break;case 4:E();break;case 31:e.memoizedState!==null&&Jn(e);break;case 13:Jn(e);break;case 19:df(e);break;case 10:ra(e.type);break;case 22:case 23:Jn(e),ff(),t!==null&&Jt(Er);break;case 24:ra(un)}}function No(t,e){try{var i=e.updateQueue,r=i!==null?i.lastEffect:null;if(r!==null){var l=r.next;i=l;do{if((i.tag&t)===t){r=void 0;var c=i.create,p=i.inst;r=c(),p.destroy=r}i=i.next}while(i!==l)}}catch(b){Ve(e,e.return,b)}}function Ga(t,e,i){try{var r=e.updateQueue,l=r!==null?r.lastEffect:null;if(l!==null){var c=l.next;r=c;do{if((r.tag&t)===t){var p=r.inst,b=p.destroy;if(b!==void 0){p.destroy=void 0,l=e;var z=i,Y=b;try{Y()}catch(it){Ve(l,z,it)}}}r=r.next}while(r!==c)}}catch(it){Ve(e,e.return,it)}}function Wm(t){var e=t.updateQueue;if(e!==null){var i=t.stateNode;try{P0(e,i)}catch(r){Ve(t,t.return,r)}}}function jm(t,e,i){i.props=wr(t.type,t.memoizedProps),i.state=t.memoizedState;try{i.componentWillUnmount()}catch(r){Ve(t,e,r)}}function Bi(t,e){try{var i=t.ref;if(i!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var l=t.stateNode,c=ta(t.memoizedProps,l);(l.ref===null||l.ref.name!==c)&&(l.ref=eg(c)),r=l.ref;break;case 7:if(t.stateNode===null){var p=new ii(t);g(t.child,!1,Ay,p,void 0,void 0),t.stateNode=p}r=t.stateNode;break;default:r=t.stateNode}typeof i=="function"?t.refCleanup=i(r):i.current=r}}catch(b){Ve(t,e,b)}}function Rn(t,e){var i=t.ref,r=t.refCleanup;if(i!==null)if(typeof r=="function")try{r()}catch(l){Ve(t,e,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof i=="function")try{i(null)}catch(l){Ve(t,e,l)}else i.current=null}function uu(t,e){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&e!==null)for(var i=0;i<e.length;i++)og(t.stateNode,e[i])}function Zm(t){for(var e=t.return;e!==null&&(qf(e)&&og(t.stateNode,e.stateNode),!Xf(e));)e=e.return}function Lo(t){for(var e=t.return;e!==null&&(qf(e)&&Ry(t.stateNode,e.stateNode),!Xf(e));)e=e.return}function Xf(t){return t.tag===5||t.tag===3||t.tag===27}function qf(t){return t&&t.tag===7&&t.stateNode!==null}function kf(t){var e=t.type,i=t.memoizedProps,r=t.stateNode;try{t:switch(e){case"button":case"input":case"select":case"textarea":i.autoFocus&&r.focus();break t;case"img":i.src?r.src=i.src:i.srcSet&&(r.srcset=i.srcSet)}}catch(l){Ve(t,t.return,l)}}function Yf(t,e,i){try{var r=t.stateNode;ly(r,t.type,i,e),r[Ot]=e}catch(l){Ve(t,t.return,l)}}function Km(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Za(t.type)||t.tag===4}function Wf(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||Km(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Za(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function jf(t,e,i,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,e?(i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i).insertBefore(l,e):(e=i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i,e.appendChild(l),i=i._reactRootContainer,i!=null||e.onclick!==null||(e.onclick=zi)),uu(t,r),xe=!0;else if(l!==4&&(l===27&&(uu(t,r),r=null,Za(t.type)&&(i=t.stateNode,e=null)),t=t.child,t!==null))for(jf(t,e,i,r),t=t.sibling;t!==null;)jf(t,e,i,r),t=t.sibling}function cu(t,e,i,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,e?i.insertBefore(l,e):i.appendChild(l),uu(t,r),xe=!0;else if(l!==4&&(l===27&&(uu(t,r),r=null,Za(t.type)&&(i=t.stateNode)),t=t.child,t!==null))for(cu(t,e,i,r),t=t.sibling;t!==null;)cu(t,e,i,r),t=t.sibling}function Qm(t){var e=t.stateNode,i=t.memoizedProps;try{for(var r=t.type,l=e.attributes;l.length;)e.removeAttributeNode(l[0]);Cn(e,r,i),e[At]=t,e[Ot]=i}catch(c){Ve(t,t.return,c)}}var fu=!1,$n=null;function Jm(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(fu=!0)}var Fi=null;function $m(){var t=Fi;return Fi=null,t}var Xn=0;function ds(t,e,i,r,l){return Xn=0,tx(t.child,e,i,r,l)}function tx(t,e,i,r,l){for(var c=!1;t!==null;){if(t.tag===5){var p=t.stateNode;if(r!==null){var b=Uh(p);r.push(b),b.view&&(c=!0)}else c||Uh(p).view&&(c=!0);fu=!0,$x(p,Xn===0?e:e+"_"+Xn,i),Xn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l||tx(t.child,e,i,r,l)&&(c=!0));t=t.sibling}return c}function Hi(t,e){for(;t!==null;)t.tag===5?tg(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&e||Hi(t.child,e)),t=t.sibling}function hu(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(hu(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var e=t.memoizedProps;if(e.name==null||e.name==="auto")throw Error(s(544));var i=e.name;e=ea(e.default,e.share),e!=="none"&&(ds(t,i,e,null,!1)||Hi(t.child,!1))}t=t.sibling}}function Zf(t,e){if(t.tag===30){var i=t.stateNode,r=t.memoizedProps,l=ta(r,i),c=ea(r.default,i.paired?r.share:r.enter);c!=="none"?ds(t,l,c,null,!1)?(hu(t),i.paired||e||ys(t,r.onEnter)):Hi(t.child,!1):hu(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Zf(t,e),t=t.sibling;else hu(t)}function Kf(t){if($n!==null&&$n.size!==0){var e=$n;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var i=t.memoizedProps,r=i.name;if(r!=null&&r!=="auto"){var l=e.get(r);if(l!==void 0){var c=ea(i.default,i.share);if(c!=="none"&&(ds(t,r,c,null,!1)?(c=t.stateNode,l.paired=c,c.paired=l,ys(t,i.onShare)):Hi(t.child,!1)),e.delete(r),e.size===0)break}}}Kf(t)}t=t.sibling}}}function Qf(t){if(t.tag===30){var e=t.memoizedProps,i=ta(e,t.stateNode),r=$n!==null?$n.get(i):void 0,l=ea(e.default,r!==void 0?e.share:e.exit);l!=="none"&&(ds(t,i,l,null,!1)?r!==void 0?(l=t.stateNode,r.paired=l,l.paired=r,$n.delete(i),ys(t,e.onShare)):ys(t,e.onExit):Hi(t.child,!1)),$n!==null&&Kf(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Qf(t),t=t.sibling;else $n!==null&&Kf(t)}function ex(t){for(t=t.child;t!==null;){if(t.tag===30){var e=t.memoizedProps,i=ta(e,t.stateNode);e=ea(e.default,e.update),t.flags&=-5,e!=="none"&&ds(t,i,e,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&ex(t);t=t.sibling}}function Jf(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var e=t.stateNode;e.paired!==null&&(e.paired=null,Hi(t.child,!1))}Jf(t)}t=t.sibling}}function du(t){if(t.tag===30)t.stateNode.paired=null,Hi(t.child,!1),Jf(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)du(t),t=t.sibling;else Jf(t)}function nx(t){for(t=t.child;t!==null;)t.tag===30?Hi(t.child,!1):(t.subtreeFlags&33554432)!==0&&nx(t),t=t.sibling}function $f(t,e,i,r,l,c,p){for(var b=!1;e!==null;){if(e.tag===5){var z=e.stateNode;if(c!==null&&Xn<c.length){var Y=c[Xn],it=Uh(z);(Y.view||it.view)&&(b=!0);var dt;if(dt=(t.flags&4)===0)if(it.clip)dt=!0;else{dt=Y.rect;var X=it.rect;dt=dt.y!==X.y||dt.x!==X.x||dt.height!==X.height||dt.width!==X.width}dt&&(t.flags|=4),it.abs?it=!Y.abs:(Y=Y.rect,it=it.rect,it=Y.height!==it.height||Y.width!==it.width),it&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&$x(z,Xn===0?i:i+"_"+Xn,l),b&&(t.flags&4)!==0||(Fi===null&&(Fi=[]),Fi.push(z,Xn===0?r:r+"_"+Xn,e.memoizedProps)),Xn++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&p?t.flags|=e.flags&32:$f(t,e.child,i,r,l,c,p)&&(b=!0));e=e.sibling}return b}function ix(t,e){for(t=t.child;t!==null;){if(t.tag===30){var i=t.memoizedProps,r=t.stateNode,l=ta(i,r),c=ea(i.default,i.update),p;p=t.memoizedState,t.memoizedState=null,r=t;var b=t.child;Xn=0,l=$f(r,b,l,l,c,p,!1),(t.flags&4)!==0&&l&&ys(t,i.onUpdate)}else(t.subtreeFlags&33554432)!==0&&ix(t);t=t.sibling}}var Sn=!1,Ie=!1,Vi=!1,th=!1,ax=typeof WeakSet=="function"?WeakSet:Set,yn=null,Gi=!1,Oo=!1,pu=!1,eh=!1;function IS(t,e,i){if(t=t.containerInfo,Ah=Us,t=l0(t),Hc(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var l=r.getSelection&&r.getSelection();if(l&&l.rangeCount!==0){r=l.anchorNode;var c=l.anchorOffset,p=l.focusNode;l=l.focusOffset;try{r.nodeType,p.nodeType}catch{r=null;break t}var b=0,z=-1,Y=-1,it=0,dt=0,X=t,$=null;e:for(;;){for(var Ut;X!==r||c!==0&&X.nodeType!==3||(z=b+c),X!==p||l!==0&&X.nodeType!==3||(Y=b+l),X.nodeType===3&&(b+=X.nodeValue.length),(Ut=X.firstChild)!==null;)$=X,X=Ut;for(;;){if(X===t)break e;if($===r&&++it===c&&(z=b),$===p&&++dt===l&&(Y=b),(Ut=X.nextSibling)!==null)break;X=$,$=X.parentNode}X=Ut}r=z===-1||Y===-1?null:{start:z,end:Y}}else r=null}r=r||{start:0,end:0}}else r=null;for(Rh={focusedElem:t,selectionRange:r},Us=!1,i=(i&335544064)===i,yn=e,e=i?9270:1024;yn!==null;){if(t=yn,i&&(r=t.deletions,r!==null))for(c=0;c<r.length;c++)i&&Qf(r[c]);if(t.alternate===null&&(t.flags&2)!==0)i&&Jm(t),mu(i);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&i&&Qf(r),mu(i);continue}else if(r!==null&&r.memoizedState!==null){i&&Jm(t),mu(i);continue}}r=t.child,(t.subtreeFlags&e)!==0&&r!==null?(r.return=t,yn=r):(i&&ex(t),mu(i))}}$n=null}function mu(t){for(;yn!==null;){var e=yn,i=t,r=e.alternate,l=e.flags;switch(e.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&r!==null){i=void 0,l=r.memoizedProps,r=r.memoizedState;var c=e.stateNode;try{var p=wr(e.type,l);i=c.getSnapshotBeforeUpdate(p,r),c.__reactInternalSnapshotBeforeUpdate=i}catch(b){Ve(e,e.return,b)}}break;case 3:if((l&1024)!==0){if(r=e.stateNode.containerInfo,i=r.nodeType,i===9)Oh(r);else if(i===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":Oh(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:i&&r!==null&&(i=ta(r.memoizedProps,r.stateNode),l=e.memoizedProps,l=ea(l.default,l.update),l!=="none"&&ds(r,i,l,r.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(s(163))}if(r=e.sibling,r!==null){r.return=e.return,yn=r;break}yn=e.return}}function rx(t,e,i){var r=i.flags;switch(i.tag){case 0:case 11:case 15:Xi(t,i),r&4&&No(5,i);break;case 1:if(Xi(t,i),r&4)if(t=i.stateNode,e===null)try{t.componentDidMount()}catch(p){Ve(i,i.return,p)}else{var l=wr(i.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(l,e,t.__reactInternalSnapshotBeforeUpdate)}catch(p){Ve(i,i.return,p)}}r&64&&Wm(i),r&512&&Bi(i,i.return);break;case 3:if(Xi(t,i),r&64&&(t=i.updateQueue,t!==null)){if(e=null,i.child!==null)switch(i.child.tag){case 27:case 5:e=i.child.stateNode;break;case 1:e=i.child.stateNode}try{P0(t,e)}catch(p){Ve(i,i.return,p)}}break;case 27:e===null&&r&4&&Qm(i);case 26:case 5:Xi(t,i),e===null&&r&4&&kf(i),r&512&&Bi(i,i.return);break;case 12:Xi(t,i);break;case 31:Xi(t,i),r&4&&ux(t,i);break;case 13:Xi(t,i),r&4&&cx(t,i),r&64&&(t=i.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(i=ZS.bind(null,i),Dy(t,i))));break;case 22:if(r=i.memoizedState!==null||Sn,!r){var c=e!==null&&e.memoizedState!==null||Ie;e=Sn,l=Ie,Sn=r,(Ie=c)&&!l?(r=2,(i.subtreeFlags&8772)!==0&&(r|=1),Ei(t,i,r)):Xi(t,i),Sn=e,Ie=l}break;case 30:Xi(t,i),r&512&&Bi(i,i.return);break;case 7:r&512&&Bi(i,i.return);default:Xi(t,i)}}function nh(t,e){for(t=t.child;t!==null;)sx(t,e),t=t.sibling}function sx(t,e){switch(t.tag){case 5:case 26:try{var i=t.stateNode;if(e){var r=i.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var l=t.stateNode,c=t.memoizedProps.style,p=c!=null&&c.hasOwnProperty("display")?c.display:null;l.style.display=p==null||typeof p=="boolean"?"":(""+p).trim()}}catch(z){Ve(t,t.return,z)}ih(t,e);break;case 6:try{t.stateNode.nodeValue=e?"":t.memoizedProps,xe=!0}catch(z){Ve(t,t.return,z)}break;case 18:try{var b=t.stateNode;e?Jx(b,!0):Jx(t.stateNode,!1)}catch(z){Ve(t,t.return,z)}break;case 22:case 23:t.memoizedState===null&&nh(t,e);break;default:nh(t,e)}}function ih(t,e){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var i=t,r=e;switch(i.tag){case 4:sx(i,r);break t;case 22:i.memoizedState===null&&ih(i,r);break t;default:ih(i,r)}}t=t.sibling}}function ox(t){var e=t.alternate;e!==null&&(t.alternate=null,ox(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&je(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var $e=null,qn=!1;function Mi(t,e,i){for(i=i.child;i!==null;)lx(t,e,i),i=i.sibling}function lx(t,e,i){if(Je&&typeof Je.onCommitFiberUnmount=="function")try{Je.onCommitFiberUnmount(Ce,i)}catch{}switch(i.tag){case 26:Ie||Rn(i,e),Mi(t,e,i),i.memoizedState?i.memoizedState.count--:i.stateNode&&!Ie&&(i=i.stateNode,i.parentNode.removeChild(i));break;case 27:Ie||Rn(i,e),Lo(i);var r=$e,l=qn;Za(i.type)&&($e=i.stateNode,qn=!1),Mi(t,e,i),hg(i.stateNode,i.type,i.memoizedProps),$e=r,qn=l;break;case 5:Ie||Rn(i,e),Lo(i);case 6:if(i.tag===6&&Lo(i),r=$e,l=qn,$e=null,Mi(t,e,i),$e=r,qn=l,$e!==null)if(qn)try{($e.nodeType===9?$e.body:$e.nodeName==="HTML"?$e.ownerDocument.body:$e).removeChild(i.stateNode),xe=!0}catch(c){Ve(i,e,c)}else try{$e.removeChild(i.stateNode),xe=!0}catch(c){Ve(i,e,c)}break;case 18:$e!==null&&(qn?(t=$e,Qx(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,i.stateNode),Ns(t)):Qx($e,i.stateNode));break;case 4:r=$e,l=qn,$e=i.stateNode.containerInfo,qn=!0,Mi(t,e,i),$e=r,qn=l;break;case 0:case 11:case 14:case 15:Ga(2,i,e),Ie||Ga(4,i,e),Mi(t,e,i);break;case 1:Ie||(Rn(i,e),r=i.stateNode,typeof r.componentWillUnmount=="function"&&jm(i,e,r)),Mi(t,e,i);break;case 21:Mi(t,e,i);break;case 22:Ie=(r=Ie)||i.memoizedState!==null,Mi(t,e,i),Ie=r;break;case 30:Rn(i,e),Mi(t,e,i);break;case 7:Ie||Rn(i,e),Mi(t,e,i);break;default:Mi(t,e,i)}}function ux(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Ns(t)}catch(i){Ve(e,e.return,i)}}}function cx(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Ns(t)}catch(i){Ve(e,e.return,i)}}function BS(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new ax),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new ax),e;default:throw Error(s(435,t.tag))}}function xu(t,e){var i=BS(t);e.forEach(function(r){if(!i.has(r)){i.add(r);var l=KS.bind(null,t,r);r.then(l,l)}})}function In(t,e,i){var r=e.deletions;if(r!==null)for(var l=0;l<r.length;l++){var c=r[l],p=t,b=e,z=b;t:for(;z!==null;){switch(z.tag){case 27:if(Za(z.type)){$e=z.stateNode,qn=!1;break t}break;case 5:$e=z.stateNode,qn=!1;break t;case 3:case 4:$e=z.stateNode.containerInfo,qn=!0;break t}z=z.return}if($e===null)throw Error(s(160));lx(p,b,c),$e=null,qn=!1,p=c.alternate,p!==null&&(p.return=null),c.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)fx(e,t,i),e=e.sibling}var bi=null;function fx(t,e,i){var r=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(l&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var c=0;c<r.length;c++){var p=r[c];p.ref.impl=p.nextImpl}In(e,t,i),Bn(t),l&4&&(Ga(3,t,t.return),No(3,t),Ga(5,t,t.return));break;case 1:In(e,t,i),Bn(t),l&512&&(Ie||r===null||Rn(r,r.return)),l&64&&Sn&&(t=t.updateQueue,t!==null&&(e=t.callbacks,e!==null&&(i=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=i===null?e:i.concat(e))));break;case 26:if(c=bi,In(e,t,i),Bn(t),l&512&&(Ie||r===null||Rn(r,r.return)),l&4)if(l=r!==null?r.memoizedState:null,i=t.memoizedState,r===null)if(i===null)if(t.stateNode===null)if(Sn)t.stateNode=jx(t.type,t.memoizedProps,e.containerInfo,t);else{t:{e=t.type,i=t.memoizedProps,l=c.ownerDocument||c;e:switch(e){case"title":r=l.getElementsByTagName("title")[0],(!r||r[we]||r[At]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=l.createElement(e),l.head.insertBefore(r,l.querySelector("head > title"))),Cn(r,e,i),r[At]=t,Le(r),e=r;break t;case"link":if(c=_g("link","href",l).get(e+(i.href||""))){for(p=0;p<c.length;p++)if(r=c[p],r.getAttribute("href")===(i.href==null||i.href===""?null:i.href)&&r.getAttribute("rel")===(i.rel==null?null:i.rel)&&r.getAttribute("title")===(i.title==null?null:i.title)&&r.getAttribute("crossorigin")===(i.crossOrigin==null?null:i.crossOrigin)){c.splice(p,1);break e}}r=l.createElement(e),Cn(r,e,i),l.head.appendChild(r);break;case"meta":if(c=_g("meta","content",l).get(e+(i.content||""))){for(p=0;p<c.length;p++)if(r=c[p],r.getAttribute("content")===(i.content==null?null:""+i.content)&&r.getAttribute("name")===(i.name==null?null:i.name)&&r.getAttribute("property")===(i.property==null?null:i.property)&&r.getAttribute("http-equiv")===(i.httpEquiv==null?null:i.httpEquiv)&&r.getAttribute("charset")===(i.charSet==null?null:i.charSet)){c.splice(p,1);break e}}r=l.createElement(e),Cn(r,e,i),l.head.appendChild(r);break;default:throw Error(s(468,e))}r[At]=t,Le(r),e=r}t.stateNode=e}else Sn||Vh(c,t.type,t.stateNode);else t.stateNode=gg(c,i,t.memoizedProps);else l!==i?(l===null?(e=r.stateNode,e===null||Ie||e.parentNode.removeChild(e)):l.count--,i===null?Sn||Vh(c,t.type,t.stateNode):gg(c,i,t.memoizedProps)):i===null&&t.stateNode!==null&&Yf(t,t.memoizedProps,r.memoizedProps);break;case 27:In(e,t,i),Bn(t),l&512&&(Ie||r===null||Rn(r,r.return)),r!==null&&l&4&&Yf(t,t.memoizedProps,r.memoizedProps);break;case 5:if(c=Vi,Vi=!1,In(e,t,i),Vi=c,Bn(t),l&512&&(Ie||r===null||Rn(r,r.return)),t.flags&32){e=t.stateNode;try{Zr(e,""),xe=!0}catch(it){Ve(t,t.return,it)}}l&4&&t.stateNode!=null&&(e=t.memoizedProps,Yf(t,e,r!==null?r.memoizedProps:e)),l&1024&&(th=!0);break;case 6:if(In(e,t,i),Bn(t),l&4){if(t.stateNode===null)throw Error(s(162));e=t.memoizedProps,i=t.stateNode;try{i.nodeValue=e,xe=!0}catch(it){Ve(t,t.return,it)}}break;case 3:if(xe=!1,Uu=null,c=bi,bi=Xo(e.containerInfo),In(e,t,i),bi=c,Bn(t),l&4&&r!==null&&r.memoizedState.isDehydrated)try{Ns(e.containerInfo)}catch(it){Ve(t,t.return,it)}th&&(th=!1,hx(t)),xe=!1;break;case 4:l=Vi,Vi=Sn,r=Np(),c=bi,bi=Xo(t.stateNode.containerInfo),In(e,t,i),Bn(t),bi=c,xe&&Oo&&(pu=!0),xe=r,Vi=l;break;case 12:In(e,t,i),Bn(t);break;case 31:In(e,t,i),Bn(t),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,xu(t,e)));break;case 13:In(e,t,i),Bn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(vu=B()),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,xu(t,e)));break;case 22:c=t.memoizedState!==null,p=r!==null&&r.memoizedState!==null;var b=Sn,z=Ie,Y=Vi;Sn=b||c,Vi=Y||c,Ie=z||p,In(e,t,i),Ie=z,Vi=Y,Sn=b,Bn(t),l&8192&&(e=t.stateNode,e._visibility=c?e._visibility&-2:e._visibility|1,!c||r===null||p||Sn||Ie||(e=p||Ie,i=Sn,r=Ie,Sn=c||Sn,Ie=e,Xa(t,2),Sn=i,Ie=r),!c&&Vi||nh(t,c)),l&4&&(e=t.updateQueue,e!==null&&(i=e.retryQueue,i!==null&&(e.retryQueue=null,xu(t,i))));break;case 19:In(e,t,i),Bn(t),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,xu(t,e)));break;case 30:l&512&&(Ie||r===null||Rn(r,r.return)),l=Np(),c=Oo,p=(i&335544064)===i,b=t.memoizedProps,Oo=p&&ea(b.default,b.update)!=="none",In(e,t,i),Bn(t),p&&r!==null&&xe&&(t.flags|=4),Oo=c,xe=l;break;case 21:break;case 7:l&512&&(Ie||r===null||Rn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:In(e,t,i),Bn(t)}}function Bn(t){var e=t.flags;if(e&2){try{for(var i,r=t.return;r!==null;){if(Km(r)){i=r;break}r=r.return}r=null;for(var l=t.return;l!==null;){if(qf(l)){var c=l.stateNode;r===null?r=[c]:r.push(c)}if(Xf(l))break;l=l.return}var p=r;if(i==null)throw Error(s(160));switch(i.tag){case 27:var b=i.stateNode,z=Wf(t);cu(t,z,b,p);break;case 5:var Y=i.stateNode;i.flags&32&&(Zr(Y,""),i.flags&=-33);var it=Wf(t);cu(t,it,Y,p);break;case 3:case 4:var dt=i.stateNode.containerInfo,X=Wf(t);jf(t,X,dt,p);break;default:throw Error(s(161))}}catch($){Ve(t,t.return,$)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function hx(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;hx(e),e.tag===5&&e.flags&1024&&(e=e.stateNode,Us=!0,e.reset(),Us=!1),t=t.sibling}}function ps(t,e){if(e.subtreeFlags&9270)for(e=e.child;e!==null;)dx(e,t),e=e.sibling;else ix(e)}function dx(t,e){var i=t.alternate;if(i===null)Zf(t,!1);else switch(t.tag){case 3:if(eh=Gi=!1,$m(),ps(e,t),!Gi&&!pu){if(t=Fi,t!==null)for(var r=0;r<t.length;r+=3){i=t[r];var l=t[r+1];tg(i,t[r+2]),i=i.ownerDocument.documentElement,i!==null&&i.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}t=e.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),eh=!0}Fi=null;break;case 5:ps(e,t);break;case 4:r=Gi,Gi=!1,ps(e,t),Gi&&(pu=!0),Gi=r;break;case 22:t.memoizedState===null&&(i.memoizedState!==null?Zf(t,!1):ps(e,t));break;case 30:r=Gi,l=$m(),Gi=!1,ps(e,t),Gi&&(t.flags|=4);var c=t.memoizedProps,p=t.stateNode;e=ta(c,p),p=ta(i.memoizedProps,p);var b=ea(c.default,c.update);b==="none"?e=!1:(c=i.memoizedState,i.memoizedState=null,i=t.child,Xn=0,e=$f(t,i,e,p,b,c,!0),Xn!==(c===null?0:c.length)&&(t.flags|=32)),(t.flags&4)!==0&&e?(ys(t,t.memoizedProps.onUpdate),Fi=l):l!==null&&(l.push.apply(l,Fi),Fi=l),Gi=(t.flags&32)!==0?!0:r;break;default:ps(e,t)}}function Xi(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)rx(t,e.alternate,e),e=e.sibling}function Xa(t,e){for(t=t.child;t!==null;){var i=t,r=e;switch(i.tag){case 0:case 11:case 14:case 15:Ga(4,i,i.return),Xa(i,r);break;case 1:Rn(i,i.return);var l=i.stateNode;typeof l.componentWillUnmount=="function"&&jm(i,i.return,l),Xa(i,r);break;case 27:(r&2)!==0&&hg(i.stateNode,i.type,i.memoizedProps);case 5:Rn(i,i.return),i.tag!==5&&i.tag!==27||Lo(i),Xa(i,r);break;case 6:Lo(i);break;case 26:Rn(i,i.return),l=i.stateNode,i.memoizedState!==null||l===null||Ie||l.parentNode.removeChild(l),Xa(i,r);break;case 22:i.memoizedState===null&&Xa(i,r);break;case 30:Rn(i,i.return),Xa(i,r);break;case 7:Rn(i,i.return);default:Xa(i,r)}t=t.sibling}}function Ei(t,e,i){for(i=(e.subtreeFlags&8772)!==0?i:i&-2,e=e.child;e!==null;){var r=e.alternate,l=t,c=e,p=c.flags,b=(i&1)!==0;switch(c.tag){case 0:case 11:case 15:Ei(l,c,i),No(4,c);break;case 1:if(Ei(l,c,i),r=c,l=r.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(it){Ve(r,r.return,it)}if(r=c,l=r.updateQueue,l!==null){var z=r.stateNode;try{var Y=l.shared.hiddenCallbacks;if(Y!==null)for(l.shared.hiddenCallbacks=null,l=0;l<Y.length;l++)z0(Y[l],z)}catch(it){Ve(r,r.return,it)}}b&&p&64&&Wm(c),Bi(c,c.return);break;case 27:(i&2)!==0&&Qm(c);case 5:c.tag!==5&&c.tag!==27||Zm(c),Ei(l,c,i),b&&r===null&&p&4&&kf(c),Bi(c,c.return);break;case 6:Zm(c);break;case 26:z=c.stateNode,c.memoizedState!==null||z===null||Sn||Vh(Xo(z.ownerDocument),c.type,z),Ei(l,c,i),b&&r===null&&p&4&&kf(c),Bi(c,c.return);break;case 12:Ei(l,c,i);break;case 31:Ei(l,c,i),b&&p&4&&ux(l,c);break;case 13:Ei(l,c,i),b&&p&4&&cx(l,c);break;case 22:c.memoizedState===null&&Ei(l,c,i),Bi(c,c.return);break;case 30:Ei(l,c,i),Bi(c,c.return);break;case 7:Bi(c,c.return);default:Ei(l,c,i)}e=e.sibling}}function ah(t,e){var i=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==i&&(t!=null&&t.refCount++,i!=null&&vo(i))}function rh(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&vo(t))}function pi(t,e,i,r){var l=(i&335544064)===i;if(e.subtreeFlags&(l?10262:10256))for(e=e.child;e!==null;)px(t,e,i,r),e=e.sibling;else l&&nx(e)}function px(t,e,i,r){var l=(i&335544064)===i;l&&e.alternate===null&&e.return!==null&&e.return.alternate!==null&&du(e);var c=e.flags;switch(e.tag){case 0:case 11:case 15:pi(t,e,i,r),c&2048&&No(9,e);break;case 1:pi(t,e,i,r);break;case 3:pi(t,e,i,r),l&&eh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),c&2048&&(c=null,e.alternate!==null&&(c=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==c&&(e.refCount++,c!=null&&vo(c)));break;case 12:if(c&2048){pi(t,e,i,r),c=e.stateNode;try{var p=e.memoizedProps,b=p.id,z=p.onPostCommit;typeof z=="function"&&z(b,e.alternate===null?"mount":"update",c.passiveEffectDuration,-0)}catch(Y){Ve(e,e.return,Y)}}else pi(t,e,i,r);break;case 31:pi(t,e,i,r);break;case 13:pi(t,e,i,r);break;case 23:break;case 22:p=e.stateNode,b=e.alternate,e.memoizedState!==null?(l&&b!==null&&b.memoizedState===null&&du(b),p._visibility&2?pi(t,e,i,r):zo(t,e)):(l&&b!==null&&b.memoizedState!==null&&du(e),p._visibility&2?pi(t,e,i,r):(p._visibility|=2,ms(t,e,i,r,(e.subtreeFlags&10256)!==0||!1))),c&2048&&ah(b,e);break;case 24:pi(t,e,i,r),c&2048&&rh(e.alternate,e);break;case 30:l&&(c=e.alternate,c!==null&&(Hi(c.child,!0),Hi(e.child,!0))),pi(t,e,i,r);break;default:pi(t,e,i,r)}}function ms(t,e,i,r,l){for(l=l&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var c=t,p=e,b=i,z=r,Y=p.flags;switch(p.tag){case 0:case 11:case 15:ms(c,p,b,z,l),No(8,p);break;case 23:break;case 22:var it=p.stateNode;p.memoizedState!==null?it._visibility&2?ms(c,p,b,z,l):zo(c,p):(it._visibility|=2,ms(c,p,b,z,l)),l&&Y&2048&&ah(p.alternate,p);break;case 24:ms(c,p,b,z,l),l&&Y&2048&&rh(p.alternate,p);break;default:ms(c,p,b,z,l)}e=e.sibling}}function zo(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var i=t,r=e,l=r.flags;switch(r.tag){case 22:zo(i,r),l&2048&&ah(r.alternate,r);break;case 24:zo(i,r),l&2048&&rh(r.alternate,r);break;default:zo(i,r)}e=e.sibling}}var Dr=8192;function Ur(t,e,i){if(t.subtreeFlags&Dr)for(t=t.child;t!==null;)mx(t,e,i),t=t.sibling}function mx(t,e,i){switch(t.tag){case 26:Ur(t,e,i),t.flags&Dr&&(t.memoizedState!==null?qy(i,bi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(e&335544128)===e&&Mg(i,t)));break;case 5:Ur(t,e,i),t.flags&Dr&&(t=t.stateNode,(e&335544128)===e&&Mg(i,t));break;case 3:case 4:var r=bi;bi=Xo(t.stateNode.containerInfo),Ur(t,e,i),bi=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=Dr,Dr=16777216,Ur(t,e,i),Dr=r):Ur(t,e,i));break;case 30:if((t.flags&Dr)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var l=t.stateNode;l.paired=null,$n===null&&($n=new Map),$n.set(r,l)}Ur(t,e,i);break;default:Ur(t,e,i)}}function xx(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function Po(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var i=0;i<e.length;i++){var r=e[i];yn=r,_x(r,t)}xx(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)gx(t),t=t.sibling}function gx(t){switch(t.tag){case 0:case 11:case 15:Po(t),t.flags&2048&&Ga(9,t,t.return);break;case 3:Po(t);break;case 12:Po(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,gu(t)):Po(t);break;default:Po(t)}}function gu(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var i=0;i<e.length;i++){var r=e[i];yn=r,_x(r,t)}xx(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:Ga(8,e,e.return),gu(e);break;case 22:i=e.stateNode,i._visibility&2&&(i._visibility&=-3,gu(e));break;default:gu(e)}t=t.sibling}}function _x(t,e){for(;yn!==null;){var i=yn;switch(i.tag){case 0:case 11:case 15:Ga(8,i,e);break;case 23:case 22:if(i.memoizedState!==null&&i.memoizedState.cachePool!==null){var r=i.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:vo(i.memoizedState.cache)}if(r=i.child,r!==null)r.return=i,yn=r;else t:for(i=t;yn!==null;){r=yn;var l=r.sibling,c=r.return;if(ox(r),r===i){yn=null;break t}if(l!==null){l.return=c,yn=l;break t}yn=c}}}var FS={getCacheForType:function(t){var e=En(un),i=e.data.get(t);return i===void 0&&(i=t(),e.data.set(t,i)),i},cacheSignal:function(){return En(un).controller.signal}},HS=typeof WeakMap=="function"?WeakMap:Map,Pe=0,Ze=null,ye=null,Ee=0,He=0,ti=null,qa=!1,xs=!1,sh=!1,ca=0,nn=0,ka=0,Nr=0,_u=0,ei=0,gs=0,Io=null,kn=null,oh=!1,vu=0,vx=0,Su=1/0,yu=null,Ya=null,tn=0,Ti=null,Lr=null,qi=0,lh=0,uh=null,Sx=null,_s=null,vs=null,Ss=null,Bo=0,Mu=null;function ni(){return(Pe&2)!==0&&Ee!==0?Ee&-Ee:Mt.T!==null?vh():st()}function yx(){if(ei===0)if((Ee&536870912)===0||Se){var t=fr;fr<<=1,(fr&3932160)===0&&(fr=262144),ei=t}else ei=536870912;return t=Tn.current,t!==null&&(t.flags|=32),ei}function ys(t,e){if(e!=null){var i=t.stateNode,r=i.ref;r===null&&(r=i.ref=eg(ta(t.memoizedProps,i))),vs===null&&(vs=[]),vs.push(e.bind(null,r))}}function Yn(t,e,i){(t===Ze&&(He===2||He===9)||t.cancelPendingCommit!==null)&&(Ms(t,0),Wa(t,Ee,ei,!1)),pr(t,i),((Pe&2)===0||t!==Ze)&&(t===Ze&&((Pe&2)===0&&(Nr|=i),nn===4&&Wa(t,Ee,ei,!1)),ki(t))}function Mx(t,e,i){if((Pe&6)!==0)throw Error(s(327));var r=!i&&(e&127)===0&&(e&t.expiredLanes)===0||Oi(t,e),l=r?XS(t,e):fh(t,e,!0),c=r;do{if(l===0){xs&&!r&&Wa(t,e,0,!1);break}else{if(i=t.current.alternate,c&&!VS(i)){l=fh(t,e,!1),c=!1;continue}if(l===2){if(c=e,t.errorRecoveryDisabledLanes&c)var p=0;else p=t.pendingLanes&-536870913,p=p!==0?p:p&536870912?536870912:0;if(p!==0){e=p;t:{var b=t;l=Io;var z=b.current.memoizedState.isDehydrated;if(z&&(Ms(b,p).flags|=256),p=fh(b,p,!1),p!==2&&p!==6){if(sh&&!z){b.errorRecoveryDisabledLanes|=c,Nr|=c,l=4;break t}c=kn,kn=l,c!==null&&(kn===null?kn=c:kn.push.apply(kn,c))}l=p}if(c=!1,l!==2)continue}}if(l===1){Ms(t,0),Wa(t,e,0,!0);break}t:{switch(r=t,c=l,c){case 0:case 1:throw Error(s(345));case 4:if((e&4194048)!==e&&(e&62914560)!==e)break;case 6:Wa(r,e,ei,!qa);break t;case 2:kn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((e&62914560)===e&&(l=vu+300-B(),10<l)){if(Wa(r,e,ei,!qa),dr(r,0,!0)!==0)break t;qi=e,r.timeoutHandle=Dh(bx.bind(null,r,i,kn,yu,oh,e,ei,Nr,gs,qa,c,"Throttled",-0,0),l);break t}bx(r,i,kn,yu,oh,e,ei,Nr,gs,qa,c,null,-0,0)}}break}while(!0);ki(t)}function bx(t,e,i,r,l,c,p,b,z,Y,it,dt,X,$){t.timeoutHandle=-1;var Ut=e.subtreeFlags,qt=(c&335544064)===c;if(dt=null,(qt||Ut&8192||(Ut&16785408)===16785408)&&(dt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:zi},$n=null,mx(e,c,dt),qt&&(Ut=dt,qt=t.containerInfo,qt=(qt.nodeType===9?qt:qt.ownerDocument).__reactViewTransition,qt!=null&&(Ut.count++,Ut.waitingForViewTransition=!0,Ut=Yo.bind(Ut),qt.finished.then(Ut,Ut))),Ut=(c&62914560)===c?vu-B():(c&4194048)===c?vx-B():0,Ut=ky(dt,Ut),Ut!==null)){qi=c,t.cancelPendingCommit=Ut(Ux.bind(null,t,e,c,i,r,l,p,b,z,Y,it,dt,null,X,$)),Wa(t,c,p,!Y);return}Ux(t,e,c,i,r,l,p,b,z,Y,it,dt)}function VS(t){for(var e=t;;){var i=e.tag;if((i===0||i===11||i===15)&&e.flags&16384&&(i=e.updateQueue,i!==null&&(i=i.stores,i!==null)))for(var r=0;r<i.length;r++){var l=i[r],c=l.getSnapshot;l=l.value;try{if(!Qn(c(),l))return!1}catch{return!1}}if(i=e.child,e.subtreeFlags&16384&&i!==null)i.return=e,e=i;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Wa(t,e,i,r){e=ao(t,e),e&=~_u,e&=~Nr,t.suspendedLanes|=e,t.pingedLanes&=~e,r&&(t.warmLanes|=e),r=t.expirationTimes;for(var l=e;0<l;){var c=31-On(l),p=1<<c;r[c]=-1,l&=~p}i!==0&&vl(t,i,e)}function bu(){return(Pe&6)===0?(Fo(0),!1):!0}function ch(){if(ye!==null){if(He===0)var t=ye.return;else t=ye,aa=Sr=null,_f(t),ls=null,Mo=0,t=ye;for(;t!==null;)Ym(t.alternate,t),t=t.return;ye=null}}function Ms(t,e){var i=t.timeoutHandle;return i!==-1&&(t.timeoutHandle=-1,fy(i)),i=t.cancelPendingCommit,i!==null&&(t.cancelPendingCommit=null,i()),qi=0,ch(),Ze=t,ye=i=na(t.current,null),Ee=e,He=0,ti=null,qa=!1,xs=Oi(t,e),sh=!1,gs=ei=_u=Nr=ka=nn=0,kn=Io=null,oh=!1,ca=ao(t,e),Ul(),i}function Ex(t,e){he=null,Mt.H=nu,e===os||e===Gl?(e=U0(),He=3):e===rf?(e=U0(),He=4):He=e===Lf?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,ti=e,ye===null&&(nn=1,iu(t,ci(e,t.current)))}function Tx(){var t=Tn.current;return t===null?!0:(Ee&4194048)===Ee?Un===null:(Ee&62914560)===Ee||(Ee&536870912)!==0?t===Un:!1}function Ax(){var t=Mt.H;return Mt.H=nu,t===null?nu:t}function Rx(){var t=Mt.A;return Mt.A=FS,t}function Eu(){nn=4,qa||(Ee&4194048)!==Ee&&Tn.current!==null||(xs=!0),(ka&134217727)===0&&(Nr&134217727)===0||Ze===null||Wa(Ze,Ee,ei,!1)}function fh(t,e,i){var r=Pe;Pe|=2;var l=Ax(),c=Rx();(Ze!==t||Ee!==e)&&(yu=null,Ms(t,e)),e=!1;var p=nn;t:do try{if(He!==0&&ye!==null){var b=ye,z=ti;switch(He){case 8:ch(),p=6;break t;case 3:case 2:case 9:case 6:Tn.current===null&&(e=!0);var Y=He;if(He=0,ti=null,bs(t,b,z,Y),i&&xs){p=0;break t}break;default:Y=He,He=0,ti=null,bs(t,b,z,Y)}}GS(),p=nn;break}catch(it){Ex(t,it)}while(!0);return e&&t.shellSuspendCounter++,aa=Sr=null,Pe=r,Mt.H=l,Mt.A=c,ye===null&&(Ze=null,Ee=0,Ul()),p}function GS(){for(;ye!==null;)Cx(ye)}function XS(t,e){var i=Pe;Pe|=2;var r=Ax(),l=Rx();Ze!==t||Ee!==e?(yu=null,Su=B()+500,Ms(t,e)):xs=Oi(t,e);t:do try{if(He!==0&&ye!==null){e=ye;var c=ti;e:switch(He){case 1:He=0,ti=null,bs(t,e,c,1);break;case 2:case 9:if(w0(c)){He=0,ti=null,wx(e);break}e=function(){He!==2&&He!==9||Ze!==t||(He=7),ki(t)},c.then(e,e);break t;case 3:He=7;break t;case 4:He=5;break t;case 7:w0(c)?(He=0,ti=null,wx(e)):(He=0,ti=null,bs(t,e,c,7));break;case 5:var p=null;switch(ye.tag){case 26:p=ye.memoizedState;case 5:case 27:var b=ye;if(p?Sg(p):b.stateNode.complete){He=0,ti=null;var z=b.sibling;if(z!==null)ye=z;else{var Y=b.return;Y!==null?(ye=Y,Tu(Y)):ye=null}break e}}He=0,ti=null,bs(t,e,c,5);break;case 6:He=0,ti=null,bs(t,e,c,6);break;case 8:ch(),nn=6;break t;default:throw Error(s(462))}}qS();break}catch(it){Ex(t,it)}while(!0);return aa=Sr=null,Mt.H=r,Mt.A=l,Pe=i,ye!==null?0:(Ze=null,Ee=0,Ul(),nn)}function qS(){for(;ye!==null&&!Ft();)Cx(ye)}function Cx(t){var e=qm(t.alternate,t,ca);t.memoizedProps=t.pendingProps,e===null?Tu(t):ye=e}function wx(t){var e=t,i=e.alternate;switch(e.tag){case 15:case 0:e=Im(i,e,e.pendingProps,e.type,void 0,Ee);break;case 11:e=Im(i,e,e.pendingProps,e.type.render,e.ref,Ee);break;case 5:_f(e);var r=e;r===vn&&(Se?(Il(r),r.tag===5&&r.stateNode!=null&&(Ke=r.stateNode)):(Il(r),Se=!0));default:Ym(i,e),e=ye=_0(e,ca),e=qm(i,e,ca)}t.memoizedProps=t.pendingProps,e===null?Tu(t):ye=e}function bs(t,e,i,r){aa=Sr=null,_f(e),ls=null,Mo=0;var l=e.return;try{if(US(t,l,e,i,Ee)){nn=1,iu(t,ci(i,t.current)),ye=null;return}}catch(c){if(l!==null)throw ye=l,c;nn=1,iu(t,ci(i,t.current)),ye=null;return}e.flags&32768?(Se||r===1?t=!0:xs||(Ee&536870912)!==0?t=!1:(qa=t=!0,(r===2||r===9||r===3||r===6)&&(r=Tn.current,r!==null&&r.tag===13&&(r.flags|=16384))),Dx(e,t)):Tu(e)}function Tu(t){var e=t;do{if((e.flags&32768)!==0){Dx(e,qa);return}t=e.return;var i=zS(e.alternate,e,ca);if(i!==null){ye=i;return}if(e=e.sibling,e!==null){ye=e;return}ye=e=t}while(e!==null);nn===0&&(nn=5)}function Dx(t,e){do{var i=PS(t.alternate,t);if(i!==null){i.flags&=32767,ye=i;return}if(i=t.return,i!==null&&(i.flags|=32768,i.subtreeFlags=0,i.deletions=null),!e&&(t=t.sibling,t!==null)){ye=t;return}ye=t=i}while(t!==null);nn=6,ye=null}function Ux(t,e,i,r,l,c,p,b,z,Y,it,dt){t.cancelPendingCommit=null;do Au();while(tn!==0);if((Pe&6)!==0)throw Error(s(327));if(e!==null){if(e===t.current)throw Error(s(177));t===Ze&&(ye=Ze=null,Ee=0),Lr=e,Ti=t,qi=i,uh=l,Sx=r,kS(t,e,i,p,b,z,dt)}}function kS(t,e,i,r,l,c,p){var b=e.lanes|e.childLanes;if(lh=b,b|=kc,Mc(t,i,b,r,l,c),vs=null,(i&335544064)===i?(Ss=vS(t),r=10262):(Ss=null,r=10256),(e.subtreeFlags&r)!==0||(e.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,QS(bt,function(){return mh(),null})):(t.callbackNode=null,t.callbackPriority=0),fu=!1,r=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||r){r=Mt.T,Mt.T=null,l=Vt.p,Vt.p=2,c=Pe,Pe|=4;try{IS(t,e,i)}finally{Pe=c,Vt.p=l,Mt.T=r}}tn=1,fu?_s=gy(p,t.containerInfo,Ss,hh,dh,WS,ph,mh,YS):(hh(),dh(),ph())}function YS(t){if(tn!==0){var e=Ti.onRecoverableError;e(t,{componentStack:null})}}function WS(){tn===3&&(tn=0,dx(Lr,Ti),tn=4)}function hh(){if(tn===1){tn=0;var t=Ti,e=Lr,i=qi,r=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||r){r=Mt.T,Mt.T=null;var l=Vt.p;Vt.p=2;var c=Pe;Pe|=4;try{Oo=pu=!1,fx(e,t,i),i=Rh;var p=l0(t.containerInfo),b=i.focusedElem,z=i.selectionRange;if(p!==b&&b&&b.ownerDocument&&o0(b.ownerDocument.documentElement,b)){if(z!==null&&Hc(b)){var Y=z.start,it=z.end;if(it===void 0&&(it=Y),"selectionStart"in b)b.selectionStart=Y,b.selectionEnd=Math.min(it,b.value.length);else{var dt=b.ownerDocument||document,X=dt&&dt.defaultView||window;if(X.getSelection){var $=X.getSelection(),Ut=b.textContent.length,qt=Math.min(z.start,Ut),de=z.end===void 0?qt:Math.min(z.end,Ut);!$.extend&&qt>de&&(p=de,de=qt,qt=p);var k=s0(b,qt),V=s0(b,de);if(k&&V&&($.rangeCount!==1||$.anchorNode!==k.node||$.anchorOffset!==k.offset||$.focusNode!==V.node||$.focusOffset!==V.offset)){var Q=dt.createRange();Q.setStart(k.node,k.offset),$.removeAllRanges(),qt>de?($.addRange(Q),$.extend(V.node,V.offset)):(Q.setEnd(V.node,V.offset),$.addRange(Q))}}}}for(dt=[],$=b;$=$.parentNode;)$.nodeType===1&&dt.push({element:$,left:$.scrollLeft,top:$.scrollTop});for(typeof b.focus=="function"&&b.focus(),b=0;b<dt.length;b++){var ht=dt[b];ht.element.scrollLeft=ht.left,ht.element.scrollTop=ht.top}}Us=!!Ah,Rh=Ah=null}finally{Pe=c,Vt.p=l,Mt.T=r}}t.current=e,tn=2}}function dh(){if(tn===2){tn=0;var t=Ti,e=Lr,i=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||i){i=Mt.T,Mt.T=null;var r=Vt.p;Vt.p=2;var l=Pe;Pe|=4;try{rx(t,e.alternate,e)}finally{Pe=l,Vt.p=r,Mt.T=i}}tn=3}}function ph(){if(tn===4||tn===3){tn=0;var t=_s;_s=null,se();var e=Ti,i=Lr,r=qi,l=Sx,c=(r&335544064)===r?10262:10256;if((i.subtreeFlags&c)!==0||(i.flags&c)!==0?tn=5:(tn=0,Lr=Ti=null,Nx(e,e.pendingLanes)),c=e.pendingLanes,c===0&&(Ya=null),at(r),i=i.stateNode,Je&&typeof Je.onCommitFiberRoot=="function")try{Je.onCommitFiberRoot(Ce,i,void 0,(i.current.flags&128)===128)}catch{}if(l!==null){i=Mt.T,c=Vt.p,Vt.p=2,Mt.T=null;try{for(var p=e.onRecoverableError,b=0;b<l.length;b++){var z=l[b];p(z.value,{componentStack:z.stack})}}finally{Mt.T=i,Vt.p=c}}if(l=vs,p=Ss,Ss=null,l!==null&&(vs=null,p===null&&(p=[]),t!==null))for(z=0;z<l.length;z++)i=(0,l[z])(p),i!==void 0&&t.finished.finally(i);(qi&3)!==0&&Au(),ki(e),c=e.pendingLanes,(r&261930)!==0&&(c&42)!==0?e===Mu?Bo++:(Bo=0,Mu=e):(Bo=0,Mu=null),Fo(0)}}function Nx(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,vo(e)))}function Au(){return _s!==null&&(_s.skipTransition(),_s=null),hh(),dh(),ph(),mh()}function mh(){if(tn!==5)return!1;var t=Ti,e=lh;lh=0;var i=at(qi),r=Mt.T,l=Vt.p;try{Vt.p=32>i?32:i,Mt.T=null,i=uh,uh=null;var c=Ti,p=qi;if(tn=0,Lr=Ti=null,qi=0,(Pe&6)!==0)throw Error(s(331));var b=Pe;if(Pe|=4,gx(c.current),px(c,c.current,p,i),Pe=b,Fo(0,!1),Je&&typeof Je.onPostCommitFiberRoot=="function")try{Je.onPostCommitFiberRoot(Ce,c)}catch{}return!0}finally{Vt.p=l,Mt.T=r,Nx(t,e)}}function Lx(t,e,i){e=ci(i,e),e=Nf(t.stateNode,e,2),t=Ba(t,e,2),t!==null&&(pr(t,2),ki(t))}function Ve(t,e,i){if(t.tag===3)Lx(t,t,i);else for(;e!==null;){if(e.tag===3){Lx(e,t,i);break}else if(e.tag===1){var r=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Ya===null||!Ya.has(r))){t=ci(i,t),i=wm(2),r=Ba(e,i,2),r!==null&&(Dm(i,r,e,t),pr(r,2),ki(r));break}}e=e.return}}function xh(t,e,i){var r=t.pingCache;if(r===null){r=t.pingCache=new HS;var l=new Set;r.set(e,l)}else l=r.get(e),l===void 0&&(l=new Set,r.set(e,l));l.has(i)||(sh=!0,l.add(i),t=jS.bind(null,t,e,i),e.then(t,t))}function jS(t,e,i){var r=t.pingCache;r!==null&&r.delete(e),t.pingedLanes|=t.suspendedLanes&i,t.warmLanes&=~i,Ze===t&&(Ee&i)===i&&((nn===4||nn===3&&(Ee&62914560)===Ee&&300>B()-vu)&&(Pe&2)===0?Ms(t,0):_u|=i,gs===Ee&&(gs=0)),ki(t)}function Ox(t,e){e===0&&(e=_l()),t=gr(t,e),t!==null&&(pr(t,e),ki(t))}function ZS(t){var e=t.memoizedState,i=0;e!==null&&(i=e.retryLane),Ox(t,i)}function KS(t,e){var i=0;switch(t.tag){case 31:case 13:var r=t.stateNode,l=t.memoizedState;l!==null&&(i=l.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(e),Ox(t,i)}function QS(t,e){return ee(t,e)}var Es=null,Ts=null,gh=!1,Ru=!1,_h=!1,ja=0;function ki(t){t!==Ts&&t.next===null&&(Ts===null?Es=Ts=t:Ts=Ts.next=t),Ru=!0,gh||(gh=!0,$S())}function Fo(t,e){if(!_h&&Ru){_h=!0;do for(var i=!1,r=Es;r!==null;){if(t!==0){var l=r.pendingLanes;if(l===0)var c=0;else{var p=r.suspendedLanes,b=r.pingedLanes;c=(1<<31-On(42|t)+1)-1,c&=l&~(p&~b),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(i=!0,Bx(r,c))}else c=Ee,c=dr(r,r===Ze?c:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(c&3)===0||Oi(r,c)||(i=!0,Bx(r,c));r=r.next}while(i);_h=!1}}function JS(){zx()}function zx(){Ru=gh=!1;var t=0;ja!==0&&cy()&&(t=ja);for(var e=B(),i=null,r=Es;r!==null;){var l=r.next,c=Px(r,e);c===0?(r.next=null,i===null?Es=l:i.next=l,l===null&&(Ts=i)):(i=r,(t!==0||(c&3)!==0)&&(Ru=!0)),r=l}tn!==0&&tn!==5||Fo(t),ja!==0&&(ja=0)}function Px(t,e){for(var i=t.suspendedLanes,r=t.pingedLanes,l=t.expirationTimes,c=t.pendingLanes&-62914561;0<c;){var p=31-On(c),b=1<<p,z=l[p];z===-1?((b&i)===0||(b&r)!==0)&&(l[p]=gl(b,e)):z<=e&&(t.expiredLanes|=b),c&=~b}if(e=Ze,i=Ee,i=dr(t,t===e?i:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,i===0||t===e&&(He===2||He===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&$t(r),t.callbackNode=null,t.callbackPriority=0;if((i&3)===0||Oi(t,i)){if(e=i&-i,e===t.callbackPriority)return e;switch(r!==null&&$t(r),at(i)){case 2:case 8:i=Dt;break;case 32:i=bt;break;case 268435456:i=Xt;break;default:i=bt}return r=Ix.bind(null,t),i=ee(i,r),t.callbackPriority=e,t.callbackNode=i,e}return r!==null&&r!==null&&$t(r),t.callbackPriority=2,t.callbackNode=null,2}function Ix(t,e){if(tn!==0&&tn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var i=t.callbackNode;if(Au()&&t.callbackNode!==i)return null;var r=Ee;return r=dr(t,t===Ze?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(Mx(t,r,e),Px(t,B()),t.callbackNode!=null&&t.callbackNode===i?Ix.bind(null,t):null)}function Bx(t,e){if(Au())return null;Mx(t,e,!0)}function $S(){hy(function(){(Pe&6)!==0?ee(wt,JS):zx()})}function vh(){if(ja===0){var t=br;t===0&&(t=Ra,Ra<<=1,(Ra&261888)===0&&(Ra=256)),ja=t}return ja}function Fx(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:bl(t)}function ty(t,e,i,r,l){if(e==="submit"&&i&&i.stateNode===l){var c=Fx((l[Ot]||null).action),p=r.submitter;p&&(e=(e=p[Ot]||null)?Fx(e.formAction):p.getAttribute("formAction"),e!==null&&(c=e,p=null));var b=new Rl("action","action",null,r,l);t.push({event:b,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(ja!==0){var z=new FormData(l,p);Rf(i,{pending:!0,data:z,method:l.method,action:c},null,z)}}else typeof c=="function"&&(b.preventDefault(),z=new FormData(l,p),Rf(i,{pending:!0,data:z,method:l.method,action:c},c,z))},currentTarget:l}]})}}for(var Sh=0;Sh<qc.length;Sh++){var yh=qc[Sh],ey=yh.toLowerCase(),ny=yh[0].toUpperCase()+yh.slice(1);yi(ey,"on"+ny)}yi(f0,"onAnimationEnd"),yi(h0,"onAnimationIteration"),yi(d0,"onAnimationStart"),yi("dblclick","onDoubleClick"),yi("focusin","onFocus"),yi("focusout","onBlur"),yi(fS,"onTransitionRun"),yi(hS,"onTransitionStart"),yi(dS,"onTransitionCancel"),yi(p0,"onTransitionEnd"),an("onMouseEnter",["mouseout","mouseover"]),an("onMouseLeave",["mouseout","mouseover"]),an("onPointerEnter",["pointerout","pointerover"]),an("onPointerLeave",["pointerout","pointerover"]),ze("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),ze("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),ze("onBeforeInput",["compositionend","keypress","textInput","paste"]),ze("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),ze("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),ze("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ho="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),iy=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ho));function Hx(t,e){e=(e&4)!==0;for(var i=0;i<t.length;i++){var r=t[i],l=r.event;r=r.listeners;t:{var c=void 0;if(e)for(var p=r.length-1;0<=p;p--){var b=r[p],z=b.instance,Y=b.currentTarget;if(b=b.listener,z!==c&&l.isPropagationStopped())break t;c=b,l.currentTarget=Y;try{c(l)}catch(it){Dl(it)}l.currentTarget=null,c=z}else for(p=0;p<r.length;p++){if(b=r[p],z=b.instance,Y=b.currentTarget,b=b.listener,z!==c&&l.isPropagationStopped())break t;c=b,l.currentTarget=Y;try{c(l)}catch(it){Dl(it)}l.currentTarget=null,c=z}}}}function Me(t,e){var i=e[ne];i===void 0&&(i=e[ne]=new Set);var r=t+"__bubble";i.has(r)||(Vx(e,t,2,!1),i.add(r))}function Mh(t,e,i){var r=0;e&&(r|=4),Vx(i,t,r,e)}var Cu="_reactListening"+Math.random().toString(36).slice(2);function bh(t){if(!t[Cu]){t[Cu]=!0,Dn.forEach(function(i){i!=="selectionchange"&&(iy.has(i)||Mh(i,!1,t),Mh(i,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Cu]||(e[Cu]=!0,Mh("selectionchange",!1,e))}}function Vx(t,e,i,r){switch(Dg(e)){case 2:var l=Zy;break;case 8:l=Ky;break;default:l=Xh}i=l.bind(null,e,i,t),l=void 0,!Dc||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(l=!0),r?l!==void 0?t.addEventListener(e,i,{capture:!0,passive:l}):t.addEventListener(e,i,!0):l!==void 0?t.addEventListener(e,i,{passive:l}):t.addEventListener(e,i,!1)}function Eh(t,e,i,r,l){var c=r;if((e&1)===0&&(e&2)===0&&r!==null)t:for(;;){if(r===null)return;var p=r.tag;if(p===3||p===4){var b=r.stateNode.containerInfo;if(b===l)break;if(p===4)for(p=r.return;p!==null;){var z=p.tag;if((z===3||z===4)&&p.stateNode.containerInfo===l)return;p=p.return}for(;b!==null;){if(p=Re(b),p===null)return;if(z=p.tag,z===5||z===6||z===26||z===27){r=c=p;continue t}b=b.parentNode}}r=r.return}Vp(function(){var Y=c,it=Cc(i),dt=[];t:{var X=m0.get(t);if(X!==void 0){var $=Rl,Ut=t;switch(t){case"keypress":if(Tl(i)===0)break t;case"keydown":case"keyup":$=Vv;break;case"focusin":Ut="focus",$=Oc;break;case"focusout":Ut="blur",$=Oc;break;case"beforeblur":case"afterblur":$=Oc;break;case"click":if(i.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":$=qp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":$=wv;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":$=Yv;break;case f0:case h0:case d0:$=Nv;break;case p0:$=jv;break;case"scroll":case"scrollend":$=Rv;break;case"wheel":$=Kv;break;case"copy":case"cut":case"paste":$=Ov;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":$=Yp;break;case"submit":$=qv;break;case"toggle":case"beforetoggle":$=Jv}var qt=(e&4)!==0,de=!qt&&(t==="scroll"||t==="scrollend"),k=qt?X!==null?X+"Capture":null:X;qt=[];for(var V=Y,Q;V!==null;){var ht=V;if(Q=ht.stateNode,ht=ht.tag,ht!==5&&ht!==26&&ht!==27||Q===null||k===null||(ht=oo(V,k),ht!=null&&qt.push(Vo(V,ht,Q))),de)break;V=V.return}0<qt.length&&(X=new $(X,Ut,null,i,it),dt.push({event:X,listeners:qt}))}}if((e&7)===0){t:{if($=t==="mouseover"||t==="pointerover",X=t==="mouseout"||t==="pointerout",$&&i!==Rc&&(Ut=i.relatedTarget||i.fromElement)&&(Re(Ut)||Ut[It]))break t;(X||$)&&(Ut=it.window===it?it:($=it.ownerDocument)?$.defaultView||$.parentWindow:window,X?($=i.relatedTarget||i.toElement,X=Y,$=$?Re($):null,$!==null&&(de=f($),qt=$.tag,$!==de||qt!==5&&qt!==27&&qt!==6)&&($=null)):(X=null,$=Y),X!==$&&(qt=qp,ht="onMouseLeave",k="onMouseEnter",V="mouse",(t==="pointerout"||t==="pointerover")&&(qt=Yp,ht="onPointerLeave",k="onPointerEnter",V="pointer"),de=X==null?Ut:Fe(X),Q=$==null?Ut:Fe($),Ut=new qt(ht,V+"leave",X,i,it),Ut.target=de,Ut.relatedTarget=Q,ht=null,Re(it)===Y&&(qt=new qt(k,V+"enter",$,i,it),qt.target=Q,qt.relatedTarget=de,ht=qt),de=ht,qt=X&&$?O(X,$,ay):null,X!==null&&Gx(dt,Ut,X,qt,!1),$!==null&&de!==null&&Gx(dt,de,$,qt,!0)))}t:{if(X=Y?Fe(Y):window,$=X.nodeName&&X.nodeName.toLowerCase(),$==="select"||$==="input"&&X.type==="file")var Ht=t0;else if(Jp(X))if(e0)Ht=lS;else{Ht=sS;var Te=rS}else $=X.nodeName,!$||$.toLowerCase()!=="input"||X.type!=="checkbox"&&X.type!=="radio"?Y&&Ac(Y.elementType)&&(Ht=t0):Ht=oS;if(Ht&&(Ht=Ht(t,Y))){$p(dt,Ht,i,it);break t}Te&&Te(t,X,Y)}switch(Te=Y?Fe(Y):window,t){case"focusin":(Jp(Te)||Te.contentEditable==="true")&&($r=Te,Vc=Y,xo=null);break;case"focusout":xo=Vc=$r=null;break;case"mousedown":Gc=!0;break;case"contextmenu":case"mouseup":case"dragend":Gc=!1,u0(dt,i,it);break;case"selectionchange":if(cS)break;case"keydown":case"keyup":u0(dt,i,it)}var Zt;if(Pc)t:{switch(t){case"compositionstart":var ie="onCompositionStart";break t;case"compositionend":ie="onCompositionEnd";break t;case"compositionupdate":ie="onCompositionUpdate";break t}ie=void 0}else Jr?Kp(t,i)&&(ie="onCompositionEnd"):t==="keydown"&&i.keyCode===229&&(ie="onCompositionStart");ie&&(Wp&&i.locale!=="ko"&&(Jr||ie!=="onCompositionStart"?ie==="onCompositionEnd"&&Jr&&(Zt=Gp()):(wa=it,Uc="value"in wa?wa.value:wa.textContent,Jr=!0)),Te=wu(Y,ie),0<Te.length&&(ie=new kp(ie,t,null,i,it),dt.push({event:ie,listeners:Te}),Zt?ie.data=Zt:(Zt=Qp(i),Zt!==null&&(ie.data=Zt)))),(Zt=tS?eS(t,i):nS(t,i))&&(ie=wu(Y,"onBeforeInput"),0<ie.length&&(Te=new kp("onBeforeInput","beforeinput",null,i,it),dt.push({event:Te,listeners:ie}),Te.data=Zt)),ty(dt,t,Y,i,it)}Hx(dt,e)})}function Vo(t,e,i){return{instance:t,listener:e,currentTarget:i}}function wu(t,e){for(var i=e+"Capture",r=[];t!==null;){var l=t,c=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||c===null||(l=oo(t,i),l!=null&&r.unshift(Vo(t,l,c)),l=oo(t,e),l!=null&&r.push(Vo(t,l,c))),t.tag===3)return r;t=t.return}return[]}function ay(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function Gx(t,e,i,r,l){for(var c=e._reactName,p=[];i!==null&&i!==r;){var b=i,z=b.alternate,Y=b.stateNode;if(b=b.tag,z!==null&&z===r)break;b!==5&&b!==26&&b!==27||Y===null||(z=Y,l?(Y=oo(i,c),Y!=null&&p.unshift(Vo(i,Y,z))):l||(Y=oo(i,c),Y!=null&&p.push(Vo(i,Y,z)))),i=i.return}p.length!==0&&t.push({event:e,listeners:p})}var ry=/\r\n?/g,sy=/\u0000|\uFFFD/g;function Xx(t){return(typeof t=="string"?t:""+t).replace(ry,`
`).replace(sy,"")}function qx(t,e){return e=Xx(e),Xx(t)===e}function Ge(t,e,i,r,l,c){switch(i){case"children":if(typeof r=="string")e==="body"||e==="textarea"&&r===""||Zr(t,r);else if(typeof r=="number"||typeof r=="bigint")e!=="body"&&Zr(t,""+r);else return;break;case"className":Ml(t,"class",r);break;case"tabIndex":Ml(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":Ml(t,i,r);break;case"style":Fp(t,r,c);return;case"data":if(e!=="object"){Ml(t,"data",r);break}case"src":case"href":if(r===""&&(e!=="a"||i!=="href")){t.removeAttribute(i);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(i);break}r=bl(r),t.setAttribute(i,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(i,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(i==="formAction"?(e!=="input"&&Ge(t,e,"name",l.name,l,null),Ge(t,e,"formEncType",l.formEncType,l,null),Ge(t,e,"formMethod",l.formMethod,l,null),Ge(t,e,"formTarget",l.formTarget,l,null)):(Ge(t,e,"encType",l.encType,l,null),Ge(t,e,"method",l.method,l,null),Ge(t,e,"target",l.target,l,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(i);break}r=bl(r),t.setAttribute(i,r);break;case"onClick":r!=null&&(t.onclick=zi);return;case"onScroll":r!=null&&Me("scroll",t);return;case"onScrollEnd":r!=null&&Me("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(i=r.__html,i!=null){if(l.children!=null)throw Error(s(60));c?.__html!==i&&(t.innerHTML=i)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}i=bl(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",i);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,r):t.removeAttribute(i);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,""):t.removeAttribute(i);break;case"capture":case"download":r===!0?t.setAttribute(i,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,r):t.removeAttribute(i);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(i,r):t.removeAttribute(i);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(i):t.setAttribute(i,r);break;case"popover":Me("beforetoggle",t),Me("toggle",t),yl(t,"popover",r);break;case"xlinkActuate":Ji(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":Ji(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":Ji(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":Ji(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":Ji(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":Ji(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":Ji(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":Ji(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":Ji(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":yl(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")i=Tv.get(i)||i,yl(t,i,r);else return}xe=!0}function Th(t,e,i,r,l,c){switch(i){case"style":Fp(t,r,c);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(i=r.__html,i!=null){if(l.children!=null)throw Error(s(60));c?.__html!==i&&(t.innerHTML=i)}}break;case"children":if(typeof r=="string")Zr(t,r);else if(typeof r=="number"||typeof r=="bigint")Zr(t,""+r);else return;break;case"onScroll":r!=null&&Me("scroll",t);return;case"onScrollEnd":r!=null&&Me("scrollend",t);return;case"onClick":r!=null&&(t.onclick=zi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Ca.hasOwnProperty(i))t:{if(i[0]==="o"&&i[1]==="n"&&(l=i.endsWith("Capture"),c=i.slice(2,l?i.length-7:void 0),e=t[Ot]||null,e=e!=null?e[i]:null,typeof e=="function"&&t.removeEventListener(c,e,l),typeof r=="function")){typeof e!="function"&&e!==null&&(i in t?t[i]=null:t.hasAttribute(i)&&t.removeAttribute(i)),t.addEventListener(c,r,l);break t}xe=!0,i in t?t[i]=r:r===!0?t.setAttribute(i,""):yl(t,i,r)}return}xe=!0}function Cn(t,e,i){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Me("error",t),Me("load",t);var r=!1,l=!1,c;for(c in i)if(i.hasOwnProperty(c)){var p=i[c];if(p!=null)switch(c){case"src":r=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,e));default:Ge(t,e,c,p,i,null)}}l&&Ge(t,e,"srcSet",i.srcSet,i,null),r&&Ge(t,e,"src",i.src,i,null);return;case"input":Me("invalid",t);var b=c=p=l=null,z=null,Y=null;for(r in i)if(i.hasOwnProperty(r)){var it=i[r];if(it!=null)switch(r){case"name":l=it;break;case"type":p=it;break;case"checked":z=it;break;case"defaultChecked":Y=it;break;case"value":c=it;break;case"defaultValue":b=it;break;case"children":case"dangerouslySetInnerHTML":if(it!=null)throw Error(s(137,e));break;default:Ge(t,e,r,it,i,null)}}zp(t,c,b,z,Y,p,l,!1);return;case"select":Me("invalid",t),r=p=c=null;for(l in i)if(i.hasOwnProperty(l)&&(b=i[l],b!=null))switch(l){case"value":c=b;break;case"defaultValue":p=b;break;case"multiple":r=b;default:Ge(t,e,l,b,i,null)}e=c,i=p,t.multiple=!!r,e!=null?jr(t,!!r,e,!1):i!=null&&jr(t,!!r,i,!0);return;case"textarea":Me("invalid",t),c=l=r=null;for(p in i)if(i.hasOwnProperty(p)&&(b=i[p],b!=null))switch(p){case"value":r=b;break;case"defaultValue":l=b;break;case"children":c=b;break;case"dangerouslySetInnerHTML":if(b!=null)throw Error(s(91));break;default:Ge(t,e,p,b,i,null)}Ip(t,r,l,c);return;case"option":for(z in i)i.hasOwnProperty(z)&&(r=i[z],r!=null)&&(z==="selected"?t.selected=r&&typeof r!="function"&&typeof r!="symbol":Ge(t,e,z,r,i,null));return;case"dialog":Me("beforetoggle",t),Me("toggle",t),Me("cancel",t),Me("close",t);break;case"iframe":case"object":Me("load",t);break;case"video":case"audio":for(r=0;r<Ho.length;r++)Me(Ho[r],t);break;case"image":Me("error",t),Me("load",t);break;case"details":Me("toggle",t);break;case"embed":case"source":case"link":Me("error",t),Me("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(Y in i)if(i.hasOwnProperty(Y)&&(r=i[Y],r!=null))switch(Y){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,e));default:Ge(t,e,Y,r,i,null)}return;default:if(Ac(e)){for(it in i)i.hasOwnProperty(it)&&(r=i[it],r!==void 0&&Th(t,e,it,r,i,void 0));return}}for(b in i)i.hasOwnProperty(b)&&(r=i[b],r!=null&&Ge(t,e,b,r,i,null))}var oy={};function ly(t,e,i,r){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,c=null,p=null,b=null,z=null,Y=null,it=null;for($ in i){var dt=i[$];if(i.hasOwnProperty($)&&dt!=null)switch($){case"checked":break;case"value":break;case"defaultValue":z=dt;default:r.hasOwnProperty($)||Ge(t,e,$,null,r,dt)}}for(var X in r){var $=r[X];if(dt=i[X],r.hasOwnProperty(X)&&($!=null||dt!=null))switch(X){case"type":$!==dt&&(xe=!0),c=$;break;case"name":$!==dt&&(xe=!0),l=$;break;case"checked":$!==dt&&(xe=!0),Y=$;break;case"defaultChecked":$!==dt&&(xe=!0),it=$;break;case"value":$!==dt&&(xe=!0),p=$;break;case"defaultValue":$!==dt&&(xe=!0),b=$;break;case"children":case"dangerouslySetInnerHTML":if($!=null)throw Error(s(137,e));break;default:$!==dt&&Ge(t,e,X,$,r,dt)}}Ec(t,p,b,z,Y,it,c,l);return;case"select":$=p=b=X=null;for(c in i)if(z=i[c],i.hasOwnProperty(c)&&z!=null)switch(c){case"value":break;case"multiple":$=z;default:r.hasOwnProperty(c)||Ge(t,e,c,null,r,z)}for(l in r)if(c=r[l],z=i[l],r.hasOwnProperty(l)&&(c!=null||z!=null))switch(l){case"value":c!==z&&(xe=!0),X=c;break;case"defaultValue":c!==z&&(xe=!0),b=c;break;case"multiple":c!==z&&(xe=!0),p=c;default:c!==z&&Ge(t,e,l,c,r,z)}e=b,i=p,r=$,X!=null?jr(t,!!i,X,!1):!!r!=!!i&&(e!=null?jr(t,!!i,e,!0):jr(t,!!i,i?[]:"",!1));return;case"textarea":$=X=null;for(b in i)if(l=i[b],i.hasOwnProperty(b)&&l!=null&&!r.hasOwnProperty(b))switch(b){case"value":break;case"children":break;default:Ge(t,e,b,null,r,l)}for(p in r)if(l=r[p],c=i[p],r.hasOwnProperty(p)&&(l!=null||c!=null))switch(p){case"value":l!==c&&(xe=!0),X=l;break;case"defaultValue":l!==c&&(xe=!0),$=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(s(91));break;default:l!==c&&Ge(t,e,p,l,r,c)}Pp(t,X,$);return;case"option":for(var Ut in i)X=i[Ut],i.hasOwnProperty(Ut)&&X!=null&&!r.hasOwnProperty(Ut)&&(Ut==="selected"?t.selected=!1:Ge(t,e,Ut,null,r,X));for(z in r)X=r[z],$=i[z],r.hasOwnProperty(z)&&X!==$&&(X!=null||$!=null)&&(z==="selected"?(X!==$&&(xe=!0),t.selected=X&&typeof X!="function"&&typeof X!="symbol"):Ge(t,e,z,X,r,$));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var qt in i)X=i[qt],i.hasOwnProperty(qt)&&X!=null&&!r.hasOwnProperty(qt)&&Ge(t,e,qt,null,r,X);for(Y in r)if(X=r[Y],$=i[Y],r.hasOwnProperty(Y)&&X!==$&&(X!=null||$!=null))switch(Y){case"children":case"dangerouslySetInnerHTML":if(X!=null)throw Error(s(137,e));break;default:Ge(t,e,Y,X,r,$)}return;default:if(Ac(e)){for(var de in i)X=i[de],i.hasOwnProperty(de)&&X!==void 0&&!r.hasOwnProperty(de)&&Th(t,e,de,void 0,r,X);for(it in r)X=r[it],$=i[it],!r.hasOwnProperty(it)||X===$||X===void 0&&$===void 0||Th(t,e,it,X,r,$);return}}for(var k in i)X=i[k],i.hasOwnProperty(k)&&X!=null&&!r.hasOwnProperty(k)&&Ge(t,e,k,null,r,X);for(dt in r)X=r[dt],$=i[dt],!r.hasOwnProperty(dt)||X===$||X==null&&$==null||Ge(t,e,dt,X,r,$)}function kx(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function uy(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,i=performance.getEntriesByType("resource"),r=0;r<i.length;r++){var l=i[r],c=l.transferSize,p=l.initiatorType,b=l.duration;if(c&&b&&kx(p)){for(p=0,b=l.responseEnd,r+=1;r<i.length;r++){var z=i[r],Y=z.startTime;if(Y>b)break;var it=z.transferSize,dt=z.initiatorType;it&&kx(dt)&&(z=z.responseEnd,p+=it*(z<b?1:(b-Y)/(z-Y)))}if(--r,e+=8*(c+p)/(l.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Ah=null,Rh=null;function Go(t){return t.nodeType===9?t:t.ownerDocument}function Yx(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Wx(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function jx(t,e,i,r){return i=Go(i).createElement(t),i[At]=r,i[Ot]=e,Cn(i,t,e),Le(i),i}function Ch(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var wh=null;function cy(){var t=window.event;return t&&t.type==="popstate"?t===wh?!1:(wh=t,!0):(wh=null,!1)}var Dh=typeof setTimeout=="function"?setTimeout:void 0,fy=typeof clearTimeout=="function"?clearTimeout:void 0,Zx=typeof Promise=="function"?Promise:void 0,Kx=typeof requestAnimationFrame=="function"?requestAnimationFrame:Dh,hy=typeof queueMicrotask=="function"?queueMicrotask:typeof Zx<"u"?function(t){return Zx.resolve(null).then(t).catch(dy)}:Dh;function dy(t){setTimeout(function(){throw t})}function Za(t){return t==="head"}function Qx(t,e){var i=e,r=0;do{var l=i.nextSibling;if(t.removeChild(i),l&&l.nodeType===8)if(i=l.data,i==="/$"||i==="/&"){if(r===0){t.removeChild(l),Ns(e);return}r--}else if(i==="$"||i==="$?"||i==="$~"||i==="$!"||i==="&")r++;else if(i==="html")Bh(t.ownerDocument.documentElement);else if(i==="head"){i=t.ownerDocument.head,Bh(i);for(var c=i.firstChild;c;){var p=c.nextSibling,b=c.nodeName;c[we]||b==="SCRIPT"||b==="STYLE"||b==="LINK"&&c.rel.toLowerCase()==="stylesheet"||i.removeChild(c),c=p}}else i==="body"&&Bh(t.ownerDocument.body);i=l}while(i);Ns(e)}function Jx(t,e){var i=t;t=0;do{var r=i.nextSibling;if(i.nodeType===1?e?(i._stashedDisplay=i.style.display,i.style.display="none"):(i.style.display=i._stashedDisplay||"",i.getAttribute("style")===""&&i.removeAttribute("style")):i.nodeType===3&&(e?(i._stashedText=i.nodeValue,i.nodeValue=""):i.nodeValue=i._stashedText||""),r&&r.nodeType===8)if(i=r.data,i==="/$"){if(t===0)break;t--}else i!=="$"&&i!=="$?"&&i!=="$~"&&i!=="$!"||t++;i=r}while(i)}function $x(t,e,i){if(e=CSS.escape(e)!==e?"r-"+btoa(e).replace(/=/g,""):e,t.style.viewTransitionName=e,i!=null&&(t.style.viewTransitionClass=i),i=getComputedStyle(t),i.display==="inline"){if(e=t.getClientRects(),e.length===1)var r=1;else for(var l=r=0;l<e.length;l++){var c=e[l];0<c.width&&0<c.height&&r++}r===1&&(t=t.style,t.display=e.length===1?"inline-block":"block",t.marginTop="-"+i.paddingTop,t.marginBottom="-"+i.paddingBottom)}}function tg(t,e){t=t.style,e=e.style;var i=e!=null?e.hasOwnProperty("viewTransitionName")?e.viewTransitionName:e.hasOwnProperty("view-transition-name")?e["view-transition-name"]:null:null;t.viewTransitionName=i==null||typeof i=="boolean"?"":(""+i).trim(),i=e!=null?e.hasOwnProperty("viewTransitionClass")?e.viewTransitionClass:e.hasOwnProperty("view-transition-class")?e["view-transition-class"]:null:null,t.viewTransitionClass=i==null||typeof i=="boolean"?"":(""+i).trim(),t.display==="inline-block"&&(e==null?t.display=t.margin="":(i=e.display,t.display=i==null||typeof i=="boolean"?"":i,i=e.margin,i!=null?t.margin=i:(i=e.hasOwnProperty("marginTop")?e.marginTop:e["margin-top"],t.marginTop=i==null||typeof i=="boolean"?"":i,e=e.hasOwnProperty("marginBottom")?e.marginBottom:e["margin-bottom"],t.marginBottom=e==null||typeof e=="boolean"?"":e)))}function py(t,e,i){return i=i.ownerDocument.defaultView,{rect:t,abs:e.position==="absolute"||e.position==="fixed",clip:e.clipPath!=="none"||e.overflow!=="visible"||e.filter!=="none"||e.mask!=="none"||e.mask!=="none"||e.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=i.innerHeight&&t.left<=i.innerWidth}}function Uh(t){var e=t.getBoundingClientRect(),i=getComputedStyle(t);return py(e,i,t)}function my(t){return t.documentElement.clientHeight}function xy(t){this.addEventListener("load",t),this.addEventListener("error",t)}function gy(t,e,i,r,l,c,p,b,z){var Y=e.nodeType===9?e:e.ownerDocument;try{var it=Y.startViewTransition({update:function(){var X=Y.defaultView,$=X.navigation&&X.navigation.transition,Ut=Y.fonts.status;r();var qt=[];if(Ut==="loaded"&&(my(Y),Y.fonts.status==="loading"&&qt.push(Y.fonts.ready)),Ut=qt.length,t!==null)for(var de=t.suspenseyImages,k=0,V=0;V<de.length;V++){var Q=de[V];if(!Q.complete){var ht=Q.getBoundingClientRect();if(0<ht.bottom&&0<ht.right&&ht.top<X.innerHeight&&ht.left<X.innerWidth){if(k+=yg(Q),k>Nu){qt.length=Ut;break}Q=new Promise(xy.bind(Q)),qt.push(Q)}}}if(0<qt.length)return X=Promise.race([Promise.all(qt),new Promise(function(Ht){return setTimeout(Ht,500)})]).then(l,l),($?Promise.allSettled([$.finished,X]):X).then(c,c);if(l(),$)return $.finished.then(c,c);c()},types:i});Y.__reactViewTransition=it;var dt=[];return it.ready.then(function(){for(var X=Y.documentElement.getAnimations({subtree:!0}),$=0;$<X.length;$++){var Ut=X[$],qt=Ut.effect,de=qt.pseudoElement;if(de!=null&&de.startsWith("::view-transition")){dt.push(Ut),Ut=qt.getKeyframes();for(var k=de=void 0,V=!0,Q=0;Q<Ut.length;Q++){var ht=Ut[Q],Ht=ht.width;if(de===void 0)de=Ht;else if(de!==Ht){V=!1;break}if(Ht=ht.height,k===void 0)k=Ht;else if(k!==Ht){V=!1;break}delete ht.width,delete ht.height,ht.transform==="none"&&delete ht.transform}V&&de!==void 0&&k!==void 0&&(qt.setKeyframes(Ut),V=getComputedStyle(qt.target,qt.pseudoElement),V.width!==de||V.height!==k)&&(V=Ut[0],V.width=de,V.height=k,V=Ut[Ut.length-1],V.width=de,V.height=k,qt.setKeyframes(Ut))}}p()},function(X){Y.__reactViewTransition===it&&(Y.__reactViewTransition=null);try{typeof X=="object"&&X!==null&&X.name==="InvalidStateError"&&(X.message==="View transition was skipped because document visibility state is hidden."||X.message==="Skipping view transition because document visibility state has become hidden."||X.message==="Skipping view transition because viewport size changed."||X.message==="Transition was aborted because of invalid state")&&(X=null),X!==null&&z(X)}finally{r(),l(),p()}}),it.finished.finally(function(){for(var X=0;X<dt.length;X++)dt[X].cancel();Y.__reactViewTransition===it&&(Y.__reactViewTransition=null),b()}),it}catch{return r(),l(),p(),null}}function Or(t,e){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+e+")"}Or.prototype.animate=function(t,e){return e=typeof e=="number"?{duration:e}:P({},e),e.pseudoElement=this._selector,this._scope.animate(t,e)},Or.prototype.getAnimations=function(){for(var t=this._scope,e=this._selector,i=t.getAnimations({subtree:!0}),r=[],l=0;l<i.length;l++){var c=i[l].effect;c!==null&&c.target===t&&c.pseudoElement===e&&r.push(i[l])}return r},Or.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function eg(t){return{name:t,group:new Or("group",t),imagePair:new Or("image-pair",t),old:new Or("old",t),new:new Or("new",t)}}function ii(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}ii.prototype.addEventListener=function(t,e,i){var r=null,l=null;if(!(i!=null&&typeof i!="boolean"&&(r=i.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var c=this._eventListeners;if(ig(c,t,e,i)===-1){var p=this,b=e;i!=null&&typeof i!="boolean"&&i.once===!0&&(b=function(z){p.removeEventListener(t,e,i),typeof e=="function"?e.call(this,z):e.handleEvent(z)}),r!==null&&(l=p.removeEventListener.bind(p,t,e,i),r.addEventListener("abort",l,{once:!0}),l=r.removeEventListener.bind(r,"abort",l)),r=As(i),c.push({type:t,listener:e,optionsOrUseCapture:i,attachedListener:b,cleanup:l}),g(this._fragmentFiber.child,!1,_y,t,b,r)}this._eventListeners=c}};function _y(t,e,i,r){return y(t).addEventListener(e,i,r),!1}ii.prototype.removeEventListener=function(t,e,i){var r=this._eventListeners;if(r!==null&&(e=ig(r,t,e,i),e!==-1)){var l=r[e];i=l.attachedListener;var c=l.cleanup;l=As(l.optionsOrUseCapture),g(this._fragmentFiber.child,!1,vy,t,i,l),r.splice(e,1),c!==null&&c()}};function vy(t,e,i,r){return y(t).removeEventListener(e,i,r),!1}function As(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function ng(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function ig(t,e,i,r){if(t.length===0)return-1;r=ng(r);for(var l=0;l<t.length;l++){var c=t[l];if(c.type===e&&c.listener===i&&ng(c.optionsOrUseCapture)===r)return l}return-1}ii.prototype.dispatchEvent=function(t){var e=v(this._fragmentFiber);if(e===null)return!0;e=y(e);var i=this._eventListeners;if(i!==null&&0<i.length||!t.bubbles){var r=e.nodeType===9?e.createComment(""):document.createTextNode("");if(i)for(var l=0;l<i.length;l++){var c=i[l];r.addEventListener(c.type,c.attachedListener,As(c.optionsOrUseCapture))}if(e.appendChild(r),t=r.dispatchEvent(t),i)for(l=0;l<i.length;l++)c=i[l],r.removeEventListener(c.type,c.attachedListener,As(c.optionsOrUseCapture));return e.removeChild(r),t}return e.dispatchEvent(t)},ii.prototype.focus=function(t){g(this._fragmentFiber.child,!0,ag,t,void 0,void 0)};function ag(t,e){return t.tag===6?!1:(t=y(t),Uy(t,e))}ii.prototype.focusLast=function(t){var e=[];g(this._fragmentFiber.child,!0,Nh,e,void 0,void 0);for(var i=e.length-1;0<=i&&!ag(e[i],t);i--);};function Nh(t,e){return e.push(t),!1}ii.prototype.blur=function(){var t=v(this._fragmentFiber);t!==null&&(t=y(t),t=Go(t).activeElement,t!==null&&g(this._fragmentFiber.child,!1,Sy,t,void 0,void 0))};function Sy(t,e){return t.tag===6?!1:(t=y(t),t===e||t.contains(e)?(e.blur(),!0):!1)}ii.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),g(this._fragmentFiber.child,!1,yy,t,void 0,void 0)};function yy(t,e){return t.tag===6||(t=y(t),e.observe(t)),!1}ii.prototype.unobserveUsing=function(t){var e=this._observers;if(e!==null&&e.has(t)){e.delete(t),g(this._fragmentFiber.child,!1,My,t,void 0,void 0);for(var i=e=0;i<Ai.length;i++){var r=Ai[i];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):Ai[e++]=r}Ai.length=e}};function My(t,e){return t.tag===6||(t=y(t),e.unobserve(t)),!1}var Ai=[],Lh=!1;function by(t,e,i){Ai.push({fragmentInstance:t,observer:e,instance:i}),Lh||(Lh=!0,Ny(function(){Lh=!1;var r=Ai;Ai=[];for(var l=0;l<r.length;l++){var c=r[l];c.observer.unobserve(c.instance)}}))}ii.prototype.getClientRects=function(){var t=[];return g(this._fragmentFiber.child,!1,Ey,t,void 0,void 0),t};function Ey(t,e){if(t.tag===6){t=t.stateNode;var i=t.ownerDocument.createRange();i.selectNodeContents(t),e.push.apply(e,i.getClientRects())}else t=y(t),e.push.apply(e,t.getClientRects());return!1}ii.prototype.getRootNode=function(t){var e=v(this._fragmentFiber);return e===null?this:y(e).getRootNode(t)},ii.prototype.compareDocumentPosition=function(t){var e=v(this._fragmentFiber);if(e===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var i=[];g(this._fragmentFiber.child,!1,Nh,i,void 0,void 0);var r=y(e);if(i.length===0){if(i=r,M(this._fragmentFiber)){t:{for(e=this._fragmentFiber.return;e!==null;){if(e.tag===4){e=e.stateNode.containerInfo;break t}if(e.tag===3||e.tag===5||e.tag===27)break;e=e.return}e=null}e!=null&&(i=e)}e=this._fragmentFiber;var l=r=i.compareDocumentPosition(t);return i===t?l=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(i=T(e)[1],i===null?l=Node.DOCUMENT_POSITION_PRECEDING:(t=y(i).compareDocumentPosition(t),l=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}e=y(i[0]),l=y(i[i.length-1]);var c=M(this._fragmentFiber)?e.parentElement:r;if(c==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=c.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_CONTAINED_BY,c=c.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var p=e.compareDocumentPosition(t),b=l.compareDocumentPosition(t),z=p&Node.DOCUMENT_POSITION_CONTAINED_BY||b&Node.DOCUMENT_POSITION_CONTAINED_BY;return b=r&&c&&p&Node.DOCUMENT_POSITION_FOLLOWING&&b&Node.DOCUMENT_POSITION_PRECEDING,e=r&&e===t||c&&l===t||z||b?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&e===t||!c&&l===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:p,e&Node.DOCUMENT_POSITION_DISCONNECTED||e&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Ty(e,this._fragmentFiber,i[0],i[i.length-1],t)?e:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Ty(t,e,i,r,l){var c=Re(l);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(i=!!c)t:{for(;c!==null;){if(c.tag===7&&(c===e||c.alternate===e)){i=!0;break t}c=c.return}i=!1}return i}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(c===null)return c=l.ownerDocument,l===c||l===c.documentElement||l===c.body;t:{for(c=e,e=v(e);c!==null;){if(!(c.tag!==5&&c.tag!==3&&c.tag!==27||c!==e&&c.alternate!==e)){c=!0;break t}c=c.return}c=!1}return c}return t&Node.DOCUMENT_POSITION_PRECEDING?((e=!!c)&&!(e=c===i)&&(e=O(i,c,H),e===null?e=!1:(g(e,!0,D,c,i),c=S,S=null,e=c!==null)),e):t&Node.DOCUMENT_POSITION_FOLLOWING?((e=!!c)&&!(e=c===r)&&(e=O(r,c,H),e===null?e=!1:(g(e,!0,L,c,r),c=S,U=S=null,e=c!==null)),e):!1}function rg(t,e){var i=t.ownerDocument.createRange();i.selectNodeContents(t),t=i.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,e?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}ii.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var e=[];g(this._fragmentFiber.child,!1,Nh,e,void 0,void 0);var i=t!==!1;if(e.length===0){var r=T(this._fragmentFiber);if(r=i?r[1]||r[0]||v(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=y(r),rg(t,i);return}if(r=y(r),r.nodeType!==9){if(r.nodeType===11){i="host"in r?r.host:null,i!==null&&i.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=i?e.length-1:0;r!==(i?-1:e.length);){var l=e[r];l.tag===6?(l=y(l),rg(l,i)):y(l).scrollIntoView(t),r+=i?-1:1}};function Ay(t,e){return t=y(t),sg(t,e),!1}function sg(t,e){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(e)}function og(t,e){var i=e._eventListeners;if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];t.addEventListener(l.type,l.attachedListener,As(l.optionsOrUseCapture))}t.nodeType!==3&&(i=e._observers,i!==null&&i.forEach(function(c){for(var p=0,b=0;b<Ai.length;b++){var z=Ai[b];(z.fragmentInstance!==e||z.observer!==c||z.instance!==t)&&(Ai[p++]=z)}Ai.length=p,c.observe(t)}),sg(t,e))}function Ry(t,e){var i=e._eventListeners;if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];t.removeEventListener(l.type,l.attachedListener,As(l.optionsOrUseCapture))}t.nodeType!==3&&(i=e._observers,i!==null&&i.forEach(function(c){typeof c.rootMargin=="string"?by(e,c,t):c.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(e))}function Oh(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var i=e;switch(e=e.nextSibling,i.nodeName){case"HTML":case"HEAD":case"BODY":Oh(i),je(i);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(i.rel.toLowerCase()==="stylesheet")continue}t.removeChild(i)}}function Cy(t,e,i,r){for(;t.nodeType===1;){var l=i;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[we])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(c=t.getAttribute("rel"),c==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(c!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(c=t.getAttribute("src"),(c!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&c&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var c=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===c)return t}else return t;if(t=mi(t.nextSibling),t===null)break}return null}function wy(t,e,i){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!i||(t=mi(t.nextSibling),t===null))return null;return t}function lg(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=mi(t.nextSibling),t===null))return null;return t}function zh(t){return t.data==="$?"||t.data==="$~"}function Ph(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function Dy(t,e){var i=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||i.readyState!=="loading")e();else{var r=function(){e(),i.removeEventListener("DOMContentLoaded",r)};i.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function mi(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var Ih=null;function ug(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var i=t.data;if(i==="/$"||i==="/&"){if(e===0)return mi(t.nextSibling);e--}else i!=="$"&&i!=="$!"&&i!=="$?"&&i!=="$~"&&i!=="&"||e++}t=t.nextSibling}return null}function cg(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var i=t.data;if(i==="$"||i==="$!"||i==="$?"||i==="$~"||i==="&"){if(e===0)return t;e--}else i!=="/$"&&i!=="/&"||e++}t=t.previousSibling}return null}function Uy(t,e){function i(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",i,!0),(t.focus||HTMLElement.prototype.focus).call(t,e)}finally{t.ownerDocument.removeEventListener("focus",i,!0)}return r}function Ny(t){Kx(function(){Kx(function(e){return t(e)})})}function fg(t,e,i){switch(e=Go(i),t){case"html":if(t=e.documentElement,!t)throw Error(s(452));return t;case"head":if(t=e.head,!t)throw Error(s(453));return t;case"body":if(t=e.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function hg(t,e,i){for(var r in i){var l=i[r];i.hasOwnProperty(r)&&l!=null&&Ge(t,e,r,null,oy,l)}i.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===zi&&(t.onclick=null),je(t)}function Bh(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);je(t)}var xi=new Map,dg=new Set;function Xo(t){if(typeof t.getRootNode=="function"){var e=t.getRootNode();if(e.nodeType===9||e.nodeType===11)return e}return t.nodeType===9?t:t.ownerDocument}var fa=Vt.d;Vt.d={f:Ly,r:Oy,D:zy,C:Py,L:Iy,m:By,X:Hy,S:Fy,M:Vy};function Ly(){var t=fa.f(),e=bu();return t||e}function Oy(t){var e=jt(t);e!==null&&e.tag===5&&e.type==="form"?mm(e):fa.r(t)}var Rs=typeof document>"u"?null:document;function pg(t,e,i){var r=Rs;if(r&&typeof e=="string"&&e){var l=li(e);l='link[rel="'+t+'"][href="'+l+'"]',typeof i=="string"&&(l+='[crossorigin="'+i+'"]'),dg.has(l)||(dg.add(l),t={rel:t,crossOrigin:i,href:e},r.querySelector(l)===null&&(e=r.createElement("link"),Cn(e,"link",t),Le(e),r.head.appendChild(e)))}}function zy(t){fa.D(t),pg("dns-prefetch",t,null)}function Py(t,e){fa.C(t,e),pg("preconnect",t,e)}function Iy(t,e,i){fa.L(t,e,i);var r=Rs;if(r&&t&&e){var l='link[rel="preload"][as="'+li(e)+'"]';e==="image"&&i&&i.imageSrcSet?(l+='[imagesrcset="'+li(i.imageSrcSet)+'"]',typeof i.imageSizes=="string"&&(l+='[imagesizes="'+li(i.imageSizes)+'"]')):l+='[href="'+li(t)+'"]';var c=l;switch(e){case"style":c=Cs(t);break;case"script":c=ws(t)}if(!(xi.has(c)||(t=P({rel:"preload",href:e==="image"&&i&&i.imageSrcSet?void 0:t,as:e},i),xi.set(c,t),r.querySelector(l)!==null||e==="style"&&r.querySelector(qo(c))||e==="script"&&r.querySelector(ko(c))))){var p=r.createElement("link");Cn(p,"link",t),e==="style"&&(p[We]=!0,p.onload=p.onerror=function(){Qi(p)}),Le(p),r.head.appendChild(p)}}}function By(t,e){fa.m(t,e);var i=Rs;if(i&&t){var r=e&&typeof e.as=="string"?e.as:"script",l='link[rel="modulepreload"][as="'+li(r)+'"][href="'+li(t)+'"]',c=l;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=ws(t)}if(!xi.has(c)&&(t=P({rel:"modulepreload",href:t},e),xi.set(c,t),i.querySelector(l)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(i.querySelector(ko(c)))return}r=i.createElement("link"),Cn(r,"link",t),Le(r),i.head.appendChild(r)}}}function Fy(t,e,i){fa.S(t,e,i);var r=Rs;if(r&&t){var l=ve(r).hoistableStyles,c=Cs(t);e=e||"default";var p=l.get(c);if(!p){var b={loading:0,preload:null};if(p=r.querySelector(qo(c)))b.loading=5;else{t=P({rel:"stylesheet",href:t,"data-precedence":e},i),(i=xi.get(c))&&Fh(t,i);var z=p=r.createElement("link");Le(z),Cn(z,"link",t),z._p=new Promise(function(Y,it){z.onload=Y,z.onerror=it}),z.addEventListener("load",function(){b.loading|=1}),z.addEventListener("error",function(){b.loading|=2}),b.loading|=4,Du(p,e,r)}p={type:"stylesheet",instance:p,count:1,state:b},l.set(c,p)}}}function Hy(t,e){fa.X(t,e);var i=Rs;if(i&&t){var r=ve(i).hoistableScripts,l=ws(t),c=r.get(l);c||(c=i.querySelector(ko(l)),c||(t=P({src:t,async:!0},e),(e=xi.get(l))&&Hh(t,e),c=i.createElement("script"),Le(c),Cn(c,"link",t),i.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(l,c))}}function Vy(t,e){fa.M(t,e);var i=Rs;if(i&&t){var r=ve(i).hoistableScripts,l=ws(t),c=r.get(l);c||(c=i.querySelector(ko(l)),c||(t=P({src:t,async:!0,type:"module"},e),(e=xi.get(l))&&Hh(t,e),c=i.createElement("script"),Le(c),Cn(c,"link",t),i.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(l,c))}}function mg(t,e,i,r){var l=(l=Yt.current)?Xo(l):null;if(!l)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof i.precedence=="string"&&typeof i.href=="string"?(i=Cs(i.href),e=ve(l).hoistableStyles,r=e.get(i),r||(r={type:"style",instance:null,count:0,state:null},e.set(i,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(i.rel==="stylesheet"&&typeof i.href=="string"&&typeof i.precedence=="string"){t=Cs(i.href);var c=ve(l).hoistableStyles,p=c.get(t);if(p||(l=l.ownerDocument||l,p={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(t,p),(c=l.querySelector(qo(t)))?c._p||(p.instance=c,p.state.loading=5):(c=xi.get(t),c||(c={rel:"preload",as:"style",href:i.href,crossOrigin:i.crossOrigin,integrity:i.integrity,media:i.media,hrefLang:i.hrefLang,referrerPolicy:i.referrerPolicy},xi.set(t,c)),Gy(l,t,c,p.state))),e&&r===null)throw Error(s(528,""));return p}if(e&&r!==null)throw Error(s(529,""));return null;case"script":return e=i.async,i=i.src,typeof i=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(i=ws(i),e=ve(l).hoistableScripts,r=e.get(i),r||(r={type:"script",instance:null,count:0,state:null},e.set(i,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function Cs(t){return'href="'+li(t)+'"'}function qo(t){return'link[rel="stylesheet"]['+t+"]"}function xg(t){return P({},t,{"data-precedence":t.precedence,precedence:null})}function Gy(t,e,i,r){if(e=t.querySelector('link[rel="preload"][as="style"]['+e+"]")){if(e[We]!==!0){r.loading=1;return}}else e=t.createElement("link"),e[We]=!0,e.onload=e.onerror=Qi.bind(null,e),Cn(e,"link",i),Le(e),t.head.appendChild(e);r.preload=e,e.addEventListener("load",function(){return r.loading|=1}),e.addEventListener("error",function(){return r.loading|=2})}function ws(t){return'[src="'+li(t)+'"]'}function ko(t){return"script[async]"+t}function gg(t,e,i){if(e.count++,e.instance===null)switch(e.type){case"style":var r=t.querySelector('style[data-href~="'+li(i.href)+'"]');if(r)return e.instance=r,Le(r),r;var l=P({},i,{"data-href":i.href,"data-precedence":i.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),Le(r),Cn(r,"style",l),Du(r,i.precedence,t),e.instance=r;case"stylesheet":l=Cs(i.href);var c=t.querySelector(qo(l));if(c)return e.state.loading|=4,e.instance=c,Le(c),c;r=xg(i),(l=xi.get(l))&&Fh(r,l),c=(t.ownerDocument||t).createElement("link"),Le(c);var p=c;return p._p=new Promise(function(b,z){p.onload=b,p.onerror=z}),Cn(c,"link",r),e.state.loading|=4,Du(c,i.precedence,t),e.instance=c;case"script":return c=ws(i.src),(l=t.querySelector(ko(c)))?(e.instance=l,Le(l),l):(r=i,(l=xi.get(c))&&(r=P({},i),Hh(r,l)),t=t.ownerDocument||t,l=t.createElement("script"),Le(l),Cn(l,"link",r),t.head.appendChild(l),e.instance=l);case"void":return null;default:throw Error(s(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(r=e.instance,e.state.loading|=4,Du(r,i.precedence,t));return e.instance}function Du(t,e,i){for(var r=i.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=r.length?r[r.length-1]:null,c=l,p=0;p<r.length;p++){var b=r[p];if(b.dataset.precedence===e)c=b;else if(c!==l)break}c?c.parentNode.insertBefore(t,c.nextSibling):(e=i.nodeType===9?i.head:i,e.insertBefore(t,e.firstChild))}function Fh(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function Hh(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var Uu=null;function _g(t,e,i){if(Uu===null){var r=new Map,l=Uu=new Map;l.set(i,r)}else l=Uu,r=l.get(i),r||(r=new Map,l.set(i,r));if(r.has(t))return r;for(r.set(t,null),i=i.getElementsByTagName(t),l=0;l<i.length;l++){var c=i[l];if(!(c[we]||c[At]||t==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var p=c.getAttribute(e)||"";p=t+p;var b=r.get(p);b?b.push(c):r.set(p,[c])}}return r}function Vh(t,e,i){t=t.ownerDocument||t,t.head.insertBefore(i,e==="title"?t.querySelector("head > title"):null)}function Xy(t,e,i){if(i===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;return e.rel==="stylesheet"?(t=e.disabled,typeof e.precedence=="string"&&t==null):!0;case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function vg(t,e){return t==="img"&&e.src!=null&&e.src!==""&&e.onLoad==null&&e.loading!=="lazy"}function Sg(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function yg(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Mg(t,e){typeof e.decode=="function"&&(t.imgCount++,e.complete||(t.imgBytes+=yg(e),t.suspenseyImages.push(e)),t=Yy.bind(t),e.decode().then(t,t))}function qy(t,e,i,r){if(i.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(i.state.loading&4)===0){if(i.instance===null){var l=Cs(r.href),c=e.querySelector(qo(l));if(c){e=c._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=Yo.bind(t),e.then(t,t)),i.state.loading|=4,i.instance=c,Le(c);return}c=e.ownerDocument||e,r=xg(r),(l=xi.get(l))&&Fh(r,l),c=c.createElement("link"),Le(c);var p=c;p._p=new Promise(function(b,z){p.onload=b,p.onerror=z}),Cn(c,"link",r),i.instance=c}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(i,e),(e=i.state.preload)&&(i.state.loading&3)===0&&(t.count++,i=Yo.bind(t),e.addEventListener("load",i),e.addEventListener("error",i))}}var Nu=0;function ky(t,e){return t.stylesheets&&t.count===0&&Ou(t,t.stylesheets),0<t.count||0<t.imgCount?function(i){var r=setTimeout(function(){if(t.stylesheets&&Ou(t,t.stylesheets),t.unsuspend){var c=t.unsuspend;t.unsuspend=null,c()}},6e4+e);0<t.imgBytes&&Nu===0&&(Nu=62500*uy());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Ou(t,t.stylesheets),t.unsuspend)){var c=t.unsuspend;t.unsuspend=null,c()}},(t.imgBytes>Nu?50:800)+e);return t.unsuspend=i,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(l)}}:null}function bg(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Ou(t,t.stylesheets);else if(t.unsuspend){var e=t.unsuspend;t.unsuspend=null,e()}}}function Yo(){this.count--,bg(this)}function Yy(){this.imgCount--,bg(this)}var Lu=null;function Ou(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Lu=new Map,e.forEach(Wy,t),Lu=null,Yo.call(t))}function Wy(t,e){if(!(e.state.loading&4)){var i=Lu.get(t);if(i)var r=i.get(null);else{i=new Map,Lu.set(t,i);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<l.length;c++){var p=l[c];(p.nodeName==="LINK"||p.getAttribute("media")!=="not all")&&(i.set(p.dataset.precedence,p),r=p)}r&&i.set(null,r)}l=e.instance,p=l.getAttribute("data-precedence"),c=i.get(p)||r,c===r&&i.set(null,l),i.set(p,l),this.count++,r=Yo.bind(this),l.addEventListener("load",r),l.addEventListener("error",r),c?c.parentNode.insertBefore(l,c.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),e.state.loading|=4}}var Ds={$$typeof:ct,Provider:null,Consumer:null,_currentValue:oe,_currentValue2:oe,_threadCount:0};function jy(t,e,i,r,l,c,p,b,z){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ro(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ro(0),this.hiddenUpdates=ro(null),this.identifierPrefix=r,this.onUncaughtError=l,this.onCaughtError=c,this.onRecoverableError=p,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=z,this.transitionTypes=null,this.incompleteTransitions=new Map}function Eg(t,e,i,r,l,c,p,b,z,Y,it,dt){return t=new jy(t,e,i,p,z,Y,it,dt,b),e=1,c===!0&&(e|=24),c=Gn(3,null,null,e),t.current=c,c.stateNode=t,e=ef(),e.refCount++,t.pooledCache=e,e.refCount++,c.memoizedState={element:r,isDehydrated:i,cache:e},sf(c),t}function Tg(t){return t?(t=ns,t):ns}function Ag(t,e,i,r,l,c){l=Tg(l),r.context===null?r.context=l:r.pendingContext=l,r=Ia(e),r.payload={element:i},c=c===void 0?null:c,c!==null&&(r.callback=c),i=Ba(t,r,e),i!==null&&(Yn(i,t,e),bo(i,t,e))}function Rg(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var i=t.retryLane;t.retryLane=i!==0&&i<e?i:e}}function Gh(t,e){Rg(t,e),(t=t.alternate)&&Rg(t,e)}function Cg(t){if(t.tag===13||t.tag===31){var e=gr(t,67108864);e!==null&&Yn(e,t,67108864),Gh(t,67108864)}}function wg(t){if(t.tag===13||t.tag===31){var e=ni();e=W(e);var i=gr(t,e);i!==null&&Yn(i,t,e),Gh(t,e)}}var Us=!0;function Zy(t,e,i,r){var l=Mt.T;Mt.T=null;var c=Vt.p;try{Vt.p=2,Xh(t,e,i,r)}finally{Vt.p=c,Mt.T=l}}function Ky(t,e,i,r){var l=Mt.T;Mt.T=null;var c=Vt.p;try{Vt.p=8,Xh(t,e,i,r)}finally{Vt.p=c,Mt.T=l}}function Xh(t,e,i,r){if(Us){var l=qh(r);if(l===null)Eh(t,e,r,zu,i),Ug(t,r);else if(Jy(l,t,e,i,r))r.stopPropagation();else if(Ug(t,r),e&4&&-1<Qy.indexOf(t)){for(;l!==null;){var c=jt(l);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var p=oi(c.pendingLanes);if(p!==0){var b=c;for(b.pendingLanes|=2,b.entangledLanes|=2;p;){var z=1<<31-On(p);b.entanglements[1]|=z,p&=~z}ki(c),(Pe&6)===0&&(Su=B()+500,Fo(0))}}break;case 31:case 13:b=gr(c,2),b!==null&&Yn(b,c,2),bu(),Gh(c,2)}if(c=qh(r),c===null&&Eh(t,e,r,zu,i),c===l)break;l=c}l!==null&&r.stopPropagation()}else Eh(t,e,r,null,i)}}function qh(t){return t=Cc(t),kh(t)}var zu=null;function kh(t){if(zu=null,t=Re(t),t!==null){var e=f(t);if(e===null)t=null;else{var i=e.tag;if(i===13){if(t=h(e),t!==null)return t;t=null}else if(i===31){if(t=d(e),t!==null)return t;t=null}else if(i===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return zu=t,null}function Dg(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Lt()){case wt:return 2;case Dt:return 8;case bt:case xt:return 32;case Xt:return 268435456;default:return 32}default:return 32}}var Yh=!1,Ka=null,Qa=null,Ja=null,Wo=new Map,jo=new Map,$a=[],Qy="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Ug(t,e){switch(t){case"focusin":case"focusout":Ka=null;break;case"dragenter":case"dragleave":Qa=null;break;case"mouseover":case"mouseout":Ja=null;break;case"pointerover":case"pointerout":Wo.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":jo.delete(e.pointerId)}}function Zo(t,e,i,r,l,c){return t===null||t.nativeEvent!==c?(t={blockedOn:e,domEventName:i,eventSystemFlags:r,nativeEvent:c,targetContainers:[l]},e!==null&&(e=jt(e),e!==null&&Cg(e)),t):(t.eventSystemFlags|=r,e=t.targetContainers,l!==null&&e.indexOf(l)===-1&&e.push(l),t)}function Jy(t,e,i,r,l){switch(e){case"focusin":return Ka=Zo(Ka,t,e,i,r,l),!0;case"dragenter":return Qa=Zo(Qa,t,e,i,r,l),!0;case"mouseover":return Ja=Zo(Ja,t,e,i,r,l),!0;case"pointerover":var c=l.pointerId;return Wo.set(c,Zo(Wo.get(c)||null,t,e,i,r,l)),!0;case"gotpointercapture":return c=l.pointerId,jo.set(c,Zo(jo.get(c)||null,t,e,i,r,l)),!0}return!1}function Ng(t){var e=Re(t.target);if(e!==null){var i=f(e);if(i!==null){if(e=i.tag,e===13){if(e=h(i),e!==null){t.blockedOn=e,Z(t.priority,function(){wg(i)});return}}else if(e===31){if(e=d(i),e!==null){t.blockedOn=e,Z(t.priority,function(){wg(i)});return}}else if(e===3&&i.stateNode.current.memoizedState.isDehydrated){t.blockedOn=i.tag===3?i.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Pu(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var i=qh(t.nativeEvent);if(i===null){i=t.nativeEvent;var r=new i.constructor(i.type,i);Rc=r,i.target.dispatchEvent(r),Rc=null}else return e=jt(i),e!==null&&Cg(e),t.blockedOn=i,!1;e.shift()}return!0}function Lg(t,e,i){Pu(t)&&i.delete(e)}function $y(){Yh=!1,Ka!==null&&Pu(Ka)&&(Ka=null),Qa!==null&&Pu(Qa)&&(Qa=null),Ja!==null&&Pu(Ja)&&(Ja=null),Wo.forEach(Lg),jo.forEach(Lg)}function Iu(t,e){t.blockedOn===e&&(t.blockedOn=null,Yh||(Yh=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,$y)))}var Bu=null;function Og(t){Bu!==t&&(Bu=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Bu===t&&(Bu=null);for(var e=0;e<t.length;e+=3){var i=t[e],r=t[e+1],l=t[e+2];if(typeof r!="function"){if(kh(r||i)===null)continue;break}var c=jt(i);c!==null&&(t.splice(e,3),e-=3,Rf(c,{pending:!0,data:l,method:i.method,action:r},r,l))}}))}function Ns(t){function e(z){return Iu(z,t)}Ka!==null&&Iu(Ka,t),Qa!==null&&Iu(Qa,t),Ja!==null&&Iu(Ja,t),Wo.forEach(e),jo.forEach(e);for(var i=0;i<$a.length;i++){var r=$a[i];r.blockedOn===t&&(r.blockedOn=null)}for(;0<$a.length&&(i=$a[0],i.blockedOn===null);)Ng(i),i.blockedOn===null&&$a.shift();if(i=(t.ownerDocument||t).$$reactFormReplay,i!=null)for(r=0;r<i.length;r+=3){var l=i[r],c=i[r+1],p=l[Ot]||null;if(typeof c=="function")p||Og(i);else if(p){var b=null;if(c&&c.hasAttribute("formAction")){if(l=c,p=c[Ot]||null)b=p.formAction;else if(kh(l)!==null)continue}else b=p.action;typeof b=="function"?i[r+1]=b:(i.splice(r,3),r-=3),Og(i)}}}function zg(){function t(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(p){return l=p})},focusReset:"manual",scroll:"manual"})}function e(){l!==null&&(l(),l=null),r||setTimeout(i,20)}function i(){if(!r&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(i,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),l!==null&&(l(),l=null)}}}function Wh(t){this._internalRoot=t}Fu.prototype.render=Wh.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(s(409));var i=e.current,r=ni();Ag(i,r,t,e,null,null)},Fu.prototype.unmount=Wh.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;Ag(t.current,2,null,t,null,null),bu(),e[It]=null}};function Fu(t){this._internalRoot=t}Fu.prototype.unstable_scheduleHydration=function(t){if(t){var e=st();t={blockedOn:null,target:t,priority:e};for(var i=0;i<$a.length&&e!==0&&e<$a[i].priority;i++);$a.splice(i,0,t),i===0&&Ng(t)}};var Pg=n.version;if(Pg!=="19.3.1")throw Error(s(527,Pg,"19.3.1"));Vt.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=m(e),t=t!==null?_(t):null,t=t===null?null:t.stateNode,t};var tM={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Mt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Hu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Hu.isDisabled&&Hu.supportsFiber)try{Ce=Hu.inject(tM),Je=Hu}catch{}}return Qo.createRoot=function(t,e){if(!u(t))throw Error(s(299));var i=!1,r="",l=Tm,c=Am,p=Rm;return e!=null&&(e.unstable_strictMode===!0&&(i=!0),e.identifierPrefix!==void 0&&(r=e.identifierPrefix),e.onUncaughtError!==void 0&&(l=e.onUncaughtError),e.onCaughtError!==void 0&&(c=e.onCaughtError),e.onRecoverableError!==void 0&&(p=e.onRecoverableError)),e=Eg(t,1,!1,null,null,i,r,null,l,c,p,zg),t[It]=e.current,bh(t),new Wh(e)},Qo.hydrateRoot=function(t,e,i){if(!u(t))throw Error(s(299));var r=!1,l="",c=Tm,p=Am,b=Rm,z=null;return i!=null&&(i.unstable_strictMode===!0&&(r=!0),i.identifierPrefix!==void 0&&(l=i.identifierPrefix),i.onUncaughtError!==void 0&&(c=i.onUncaughtError),i.onCaughtError!==void 0&&(p=i.onCaughtError),i.onRecoverableError!==void 0&&(b=i.onRecoverableError),i.formState!==void 0&&(z=i.formState)),e=Eg(t,1,!0,e,i??null,r,l,z,c,p,b,zg),e.context=Tg(null),i=e.current,r=ni(),r=W(r),l=Ia(r),l.callback=null,Ba(i,l,r),i=r,e.current.lanes=i,pr(e,i),ki(e),t[It]=e.current,bh(t),new Fu(e)},Qo.version="19.3.1",Qo}var Yg;function hM(){if(Yg)return Kh.exports;Yg=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(n){console.error(n)}}return o(),Kh.exports=fM(),Kh.exports}var dM=hM();const yp="181",pM=0,Wg=1,mM=2,q_=1,xM=2,_a=3,cr=0,jn=1,va=2,Ma=0,Ws=1,jg=2,Zg=3,Kg=4,gM=5,Gr=100,_M=101,vM=102,SM=103,yM=104,MM=200,bM=201,EM=202,TM=203,Dd=204,Ud=205,AM=206,RM=207,CM=208,wM=209,DM=210,UM=211,NM=212,LM=213,OM=214,Nd=0,Ld=1,Od=2,Zs=3,zd=4,Pd=5,Id=6,Bd=7,k_=0,zM=1,PM=2,ur=0,IM=1,BM=2,FM=3,HM=4,VM=5,GM=6,XM=7,Y_=300,Ks=301,Qs=302,Fd=303,Hd=304,gc=306,Vd=1e3,Sa=1001,Gd=1002,si=1003,qM=1004,Vu=1005,Si=1006,td=1007,kr=1008,Ea=1009,W_=1010,j_=1011,sl=1012,Mp=1013,Yr=1014,ya=1015,to=1016,bp=1017,Ep=1018,ol=1020,Z_=35902,K_=35899,Q_=1021,J_=1022,Ui=1023,ll=1026,ul=1027,$_=1028,Tp=1029,Ap=1030,Rp=1031,Cp=1033,uc=33776,cc=33777,fc=33778,hc=33779,Xd=35840,qd=35841,kd=35842,Yd=35843,Wd=36196,jd=37492,Zd=37496,Kd=37808,Qd=37809,Jd=37810,$d=37811,tp=37812,ep=37813,np=37814,ip=37815,ap=37816,rp=37817,sp=37818,op=37819,lp=37820,up=37821,cp=36492,fp=36494,hp=36495,dp=36283,pp=36284,mp=36285,xp=36286,kM=3200,YM=3201,tv=0,WM=1,or="",_i="srgb",Js="srgb-linear",pc="linear",ke="srgb",Ls=7680,Qg=519,jM=512,ZM=513,KM=514,ev=515,QM=516,JM=517,$M=518,tb=519,Jg=35044,$g="300 es",Wi=2e3,mc=2001;function nv(o){for(let n=o.length-1;n>=0;--n)if(o[n]>=65535)return!0;return!1}function xc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function eb(){const o=xc("canvas");return o.style.display="block",o}const t_={};function e_(...o){const n="THREE."+o.shift();console.log(n,...o)}function pe(...o){const n="THREE."+o.shift();console.warn(n,...o)}function sn(...o){const n="THREE."+o.shift();console.error(n,...o)}function cl(...o){const n=o.join(" ");n in t_||(t_[n]=!0,pe(...o))}function nb(o,n,a){return new Promise(function(s,u){function f(){switch(o.clientWaitSync(n,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:u();break;case o.TIMEOUT_EXPIRED:setTimeout(f,a);break;default:s()}}setTimeout(f,a)})}class eo{addEventListener(n,a){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[n]===void 0&&(s[n]=[]),s[n].indexOf(a)===-1&&s[n].push(a)}hasEventListener(n,a){const s=this._listeners;return s===void 0?!1:s[n]!==void 0&&s[n].indexOf(a)!==-1}removeEventListener(n,a){const s=this._listeners;if(s===void 0)return;const u=s[n];if(u!==void 0){const f=u.indexOf(a);f!==-1&&u.splice(f,1)}}dispatchEvent(n){const a=this._listeners;if(a===void 0)return;const s=a[n.type];if(s!==void 0){n.target=this;const u=s.slice(0);for(let f=0,h=u.length;f<h;f++)u[f].call(this,n);n.target=null}}}const Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ed=Math.PI/180,gp=180/Math.PI;function fl(){const o=Math.random()*4294967295|0,n=Math.random()*4294967295|0,a=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Nn[o&255]+Nn[o>>8&255]+Nn[o>>16&255]+Nn[o>>24&255]+"-"+Nn[n&255]+Nn[n>>8&255]+"-"+Nn[n>>16&15|64]+Nn[n>>24&255]+"-"+Nn[a&63|128]+Nn[a>>8&255]+"-"+Nn[a>>16&255]+Nn[a>>24&255]+Nn[s&255]+Nn[s>>8&255]+Nn[s>>16&255]+Nn[s>>24&255]).toLowerCase()}function Ae(o,n,a){return Math.max(n,Math.min(a,o))}function ib(o,n){return(o%n+n)%n}function nd(o,n,a){return(1-a)*o+a*n}function Jo(o,n){switch(n.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Wn(o,n){switch(n.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}class Ne{constructor(n=0,a=0){Ne.prototype.isVector2=!0,this.x=n,this.y=a}get width(){return this.x}set width(n){this.x=n}get height(){return this.y}set height(n){this.y=n}set(n,a){return this.x=n,this.y=a,this}setScalar(n){return this.x=n,this.y=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;default:throw new Error("index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y)}copy(n){return this.x=n.x,this.y=n.y,this}add(n){return this.x+=n.x,this.y+=n.y,this}addScalar(n){return this.x+=n,this.y+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this}subScalar(n){return this.x-=n,this.y-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this}multiply(n){return this.x*=n.x,this.y*=n.y,this}multiplyScalar(n){return this.x*=n,this.y*=n,this}divide(n){return this.x/=n.x,this.y/=n.y,this}divideScalar(n){return this.multiplyScalar(1/n)}applyMatrix3(n){const a=this.x,s=this.y,u=n.elements;return this.x=u[0]*a+u[3]*s+u[6],this.y=u[1]*a+u[4]*s+u[7],this}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this}clamp(n,a){return this.x=Ae(this.x,n.x,a.x),this.y=Ae(this.y,n.y,a.y),this}clampScalar(n,a){return this.x=Ae(this.x,n,a),this.y=Ae(this.y,n,a),this}clampLength(n,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ae(s,n,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(n){return this.x*n.x+this.y*n.y}cross(n){return this.x*n.y-this.y*n.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(n){const a=Math.sqrt(this.lengthSq()*n.lengthSq());if(a===0)return Math.PI/2;const s=this.dot(n)/a;return Math.acos(Ae(s,-1,1))}distanceTo(n){return Math.sqrt(this.distanceToSquared(n))}distanceToSquared(n){const a=this.x-n.x,s=this.y-n.y;return a*a+s*s}manhattanDistanceTo(n){return Math.abs(this.x-n.x)+Math.abs(this.y-n.y)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this}lerpVectors(n,a,s){return this.x=n.x+(a.x-n.x)*s,this.y=n.y+(a.y-n.y)*s,this}equals(n){return n.x===this.x&&n.y===this.y}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this}rotateAround(n,a){const s=Math.cos(a),u=Math.sin(a),f=this.x-n.x,h=this.y-n.y;return this.x=f*s-h*u+n.x,this.y=f*u+h*s+n.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class hl{constructor(n=0,a=0,s=0,u=1){this.isQuaternion=!0,this._x=n,this._y=a,this._z=s,this._w=u}static slerpFlat(n,a,s,u,f,h,d){let x=s[u+0],m=s[u+1],_=s[u+2],g=s[u+3],v=f[h+0],M=f[h+1],T=f[h+2],C=f[h+3];if(d<=0){n[a+0]=x,n[a+1]=m,n[a+2]=_,n[a+3]=g;return}if(d>=1){n[a+0]=v,n[a+1]=M,n[a+2]=T,n[a+3]=C;return}if(g!==C||x!==v||m!==M||_!==T){let y=x*v+m*M+_*T+g*C;y<0&&(v=-v,M=-M,T=-T,C=-C,y=-y);let S=1-d;if(y<.9995){const U=Math.acos(y),D=Math.sin(U);S=Math.sin(S*U)/D,d=Math.sin(d*U)/D,x=x*S+v*d,m=m*S+M*d,_=_*S+T*d,g=g*S+C*d}else{x=x*S+v*d,m=m*S+M*d,_=_*S+T*d,g=g*S+C*d;const U=1/Math.sqrt(x*x+m*m+_*_+g*g);x*=U,m*=U,_*=U,g*=U}}n[a]=x,n[a+1]=m,n[a+2]=_,n[a+3]=g}static multiplyQuaternionsFlat(n,a,s,u,f,h){const d=s[u],x=s[u+1],m=s[u+2],_=s[u+3],g=f[h],v=f[h+1],M=f[h+2],T=f[h+3];return n[a]=d*T+_*g+x*M-m*v,n[a+1]=x*T+_*v+m*g-d*M,n[a+2]=m*T+_*M+d*v-x*g,n[a+3]=_*T-d*g-x*v-m*M,n}get x(){return this._x}set x(n){this._x=n,this._onChangeCallback()}get y(){return this._y}set y(n){this._y=n,this._onChangeCallback()}get z(){return this._z}set z(n){this._z=n,this._onChangeCallback()}get w(){return this._w}set w(n){this._w=n,this._onChangeCallback()}set(n,a,s,u){return this._x=n,this._y=a,this._z=s,this._w=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(n){return this._x=n.x,this._y=n.y,this._z=n.z,this._w=n.w,this._onChangeCallback(),this}setFromEuler(n,a=!0){const s=n._x,u=n._y,f=n._z,h=n._order,d=Math.cos,x=Math.sin,m=d(s/2),_=d(u/2),g=d(f/2),v=x(s/2),M=x(u/2),T=x(f/2);switch(h){case"XYZ":this._x=v*_*g+m*M*T,this._y=m*M*g-v*_*T,this._z=m*_*T+v*M*g,this._w=m*_*g-v*M*T;break;case"YXZ":this._x=v*_*g+m*M*T,this._y=m*M*g-v*_*T,this._z=m*_*T-v*M*g,this._w=m*_*g+v*M*T;break;case"ZXY":this._x=v*_*g-m*M*T,this._y=m*M*g+v*_*T,this._z=m*_*T+v*M*g,this._w=m*_*g-v*M*T;break;case"ZYX":this._x=v*_*g-m*M*T,this._y=m*M*g+v*_*T,this._z=m*_*T-v*M*g,this._w=m*_*g+v*M*T;break;case"YZX":this._x=v*_*g+m*M*T,this._y=m*M*g+v*_*T,this._z=m*_*T-v*M*g,this._w=m*_*g-v*M*T;break;case"XZY":this._x=v*_*g-m*M*T,this._y=m*M*g-v*_*T,this._z=m*_*T+v*M*g,this._w=m*_*g+v*M*T;break;default:pe("Quaternion: .setFromEuler() encountered an unknown order: "+h)}return a===!0&&this._onChangeCallback(),this}setFromAxisAngle(n,a){const s=a/2,u=Math.sin(s);return this._x=n.x*u,this._y=n.y*u,this._z=n.z*u,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(n){const a=n.elements,s=a[0],u=a[4],f=a[8],h=a[1],d=a[5],x=a[9],m=a[2],_=a[6],g=a[10],v=s+d+g;if(v>0){const M=.5/Math.sqrt(v+1);this._w=.25/M,this._x=(_-x)*M,this._y=(f-m)*M,this._z=(h-u)*M}else if(s>d&&s>g){const M=2*Math.sqrt(1+s-d-g);this._w=(_-x)/M,this._x=.25*M,this._y=(u+h)/M,this._z=(f+m)/M}else if(d>g){const M=2*Math.sqrt(1+d-s-g);this._w=(f-m)/M,this._x=(u+h)/M,this._y=.25*M,this._z=(x+_)/M}else{const M=2*Math.sqrt(1+g-s-d);this._w=(h-u)/M,this._x=(f+m)/M,this._y=(x+_)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(n,a){let s=n.dot(a)+1;return s<1e-8?(s=0,Math.abs(n.x)>Math.abs(n.z)?(this._x=-n.y,this._y=n.x,this._z=0,this._w=s):(this._x=0,this._y=-n.z,this._z=n.y,this._w=s)):(this._x=n.y*a.z-n.z*a.y,this._y=n.z*a.x-n.x*a.z,this._z=n.x*a.y-n.y*a.x,this._w=s),this.normalize()}angleTo(n){return 2*Math.acos(Math.abs(Ae(this.dot(n),-1,1)))}rotateTowards(n,a){const s=this.angleTo(n);if(s===0)return this;const u=Math.min(1,a/s);return this.slerp(n,u),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(n){return this._x*n._x+this._y*n._y+this._z*n._z+this._w*n._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let n=this.length();return n===0?(this._x=0,this._y=0,this._z=0,this._w=1):(n=1/n,this._x=this._x*n,this._y=this._y*n,this._z=this._z*n,this._w=this._w*n),this._onChangeCallback(),this}multiply(n){return this.multiplyQuaternions(this,n)}premultiply(n){return this.multiplyQuaternions(n,this)}multiplyQuaternions(n,a){const s=n._x,u=n._y,f=n._z,h=n._w,d=a._x,x=a._y,m=a._z,_=a._w;return this._x=s*_+h*d+u*m-f*x,this._y=u*_+h*x+f*d-s*m,this._z=f*_+h*m+s*x-u*d,this._w=h*_-s*d-u*x-f*m,this._onChangeCallback(),this}slerp(n,a){if(a<=0)return this;if(a>=1)return this.copy(n);let s=n._x,u=n._y,f=n._z,h=n._w,d=this.dot(n);d<0&&(s=-s,u=-u,f=-f,h=-h,d=-d);let x=1-a;if(d<.9995){const m=Math.acos(d),_=Math.sin(m);x=Math.sin(x*m)/_,a=Math.sin(a*m)/_,this._x=this._x*x+s*a,this._y=this._y*x+u*a,this._z=this._z*x+f*a,this._w=this._w*x+h*a,this._onChangeCallback()}else this._x=this._x*x+s*a,this._y=this._y*x+u*a,this._z=this._z*x+f*a,this._w=this._w*x+h*a,this.normalize();return this}slerpQuaternions(n,a,s){return this.copy(n).slerp(a,s)}random(){const n=2*Math.PI*Math.random(),a=2*Math.PI*Math.random(),s=Math.random(),u=Math.sqrt(1-s),f=Math.sqrt(s);return this.set(u*Math.sin(n),u*Math.cos(n),f*Math.sin(a),f*Math.cos(a))}equals(n){return n._x===this._x&&n._y===this._y&&n._z===this._z&&n._w===this._w}fromArray(n,a=0){return this._x=n[a],this._y=n[a+1],this._z=n[a+2],this._w=n[a+3],this._onChangeCallback(),this}toArray(n=[],a=0){return n[a]=this._x,n[a+1]=this._y,n[a+2]=this._z,n[a+3]=this._w,n}fromBufferAttribute(n,a){return this._x=n.getX(a),this._y=n.getY(a),this._z=n.getZ(a),this._w=n.getW(a),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(n){return this._onChangeCallback=n,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ot{constructor(n=0,a=0,s=0){ot.prototype.isVector3=!0,this.x=n,this.y=a,this.z=s}set(n,a,s){return s===void 0&&(s=this.z),this.x=n,this.y=a,this.z=s,this}setScalar(n){return this.x=n,this.y=n,this.z=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setZ(n){return this.z=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;default:throw new Error("index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(n){return this.x=n.x,this.y=n.y,this.z=n.z,this}add(n){return this.x+=n.x,this.y+=n.y,this.z+=n.z,this}addScalar(n){return this.x+=n,this.y+=n,this.z+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this.z=n.z+a.z,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this.z+=n.z*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this.z-=n.z,this}subScalar(n){return this.x-=n,this.y-=n,this.z-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this.z=n.z-a.z,this}multiply(n){return this.x*=n.x,this.y*=n.y,this.z*=n.z,this}multiplyScalar(n){return this.x*=n,this.y*=n,this.z*=n,this}multiplyVectors(n,a){return this.x=n.x*a.x,this.y=n.y*a.y,this.z=n.z*a.z,this}applyEuler(n){return this.applyQuaternion(n_.setFromEuler(n))}applyAxisAngle(n,a){return this.applyQuaternion(n_.setFromAxisAngle(n,a))}applyMatrix3(n){const a=this.x,s=this.y,u=this.z,f=n.elements;return this.x=f[0]*a+f[3]*s+f[6]*u,this.y=f[1]*a+f[4]*s+f[7]*u,this.z=f[2]*a+f[5]*s+f[8]*u,this}applyNormalMatrix(n){return this.applyMatrix3(n).normalize()}applyMatrix4(n){const a=this.x,s=this.y,u=this.z,f=n.elements,h=1/(f[3]*a+f[7]*s+f[11]*u+f[15]);return this.x=(f[0]*a+f[4]*s+f[8]*u+f[12])*h,this.y=(f[1]*a+f[5]*s+f[9]*u+f[13])*h,this.z=(f[2]*a+f[6]*s+f[10]*u+f[14])*h,this}applyQuaternion(n){const a=this.x,s=this.y,u=this.z,f=n.x,h=n.y,d=n.z,x=n.w,m=2*(h*u-d*s),_=2*(d*a-f*u),g=2*(f*s-h*a);return this.x=a+x*m+h*g-d*_,this.y=s+x*_+d*m-f*g,this.z=u+x*g+f*_-h*m,this}project(n){return this.applyMatrix4(n.matrixWorldInverse).applyMatrix4(n.projectionMatrix)}unproject(n){return this.applyMatrix4(n.projectionMatrixInverse).applyMatrix4(n.matrixWorld)}transformDirection(n){const a=this.x,s=this.y,u=this.z,f=n.elements;return this.x=f[0]*a+f[4]*s+f[8]*u,this.y=f[1]*a+f[5]*s+f[9]*u,this.z=f[2]*a+f[6]*s+f[10]*u,this.normalize()}divide(n){return this.x/=n.x,this.y/=n.y,this.z/=n.z,this}divideScalar(n){return this.multiplyScalar(1/n)}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this.z=Math.min(this.z,n.z),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this.z=Math.max(this.z,n.z),this}clamp(n,a){return this.x=Ae(this.x,n.x,a.x),this.y=Ae(this.y,n.y,a.y),this.z=Ae(this.z,n.z,a.z),this}clampScalar(n,a){return this.x=Ae(this.x,n,a),this.y=Ae(this.y,n,a),this.z=Ae(this.z,n,a),this}clampLength(n,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ae(s,n,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(n){return this.x*n.x+this.y*n.y+this.z*n.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this.z+=(n.z-this.z)*a,this}lerpVectors(n,a,s){return this.x=n.x+(a.x-n.x)*s,this.y=n.y+(a.y-n.y)*s,this.z=n.z+(a.z-n.z)*s,this}cross(n){return this.crossVectors(this,n)}crossVectors(n,a){const s=n.x,u=n.y,f=n.z,h=a.x,d=a.y,x=a.z;return this.x=u*x-f*d,this.y=f*h-s*x,this.z=s*d-u*h,this}projectOnVector(n){const a=n.lengthSq();if(a===0)return this.set(0,0,0);const s=n.dot(this)/a;return this.copy(n).multiplyScalar(s)}projectOnPlane(n){return id.copy(this).projectOnVector(n),this.sub(id)}reflect(n){return this.sub(id.copy(n).multiplyScalar(2*this.dot(n)))}angleTo(n){const a=Math.sqrt(this.lengthSq()*n.lengthSq());if(a===0)return Math.PI/2;const s=this.dot(n)/a;return Math.acos(Ae(s,-1,1))}distanceTo(n){return Math.sqrt(this.distanceToSquared(n))}distanceToSquared(n){const a=this.x-n.x,s=this.y-n.y,u=this.z-n.z;return a*a+s*s+u*u}manhattanDistanceTo(n){return Math.abs(this.x-n.x)+Math.abs(this.y-n.y)+Math.abs(this.z-n.z)}setFromSpherical(n){return this.setFromSphericalCoords(n.radius,n.phi,n.theta)}setFromSphericalCoords(n,a,s){const u=Math.sin(a)*n;return this.x=u*Math.sin(s),this.y=Math.cos(a)*n,this.z=u*Math.cos(s),this}setFromCylindrical(n){return this.setFromCylindricalCoords(n.radius,n.theta,n.y)}setFromCylindricalCoords(n,a,s){return this.x=n*Math.sin(a),this.y=s,this.z=n*Math.cos(a),this}setFromMatrixPosition(n){const a=n.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this}setFromMatrixScale(n){const a=this.setFromMatrixColumn(n,0).length(),s=this.setFromMatrixColumn(n,1).length(),u=this.setFromMatrixColumn(n,2).length();return this.x=a,this.y=s,this.z=u,this}setFromMatrixColumn(n,a){return this.fromArray(n.elements,a*4)}setFromMatrix3Column(n,a){return this.fromArray(n.elements,a*3)}setFromEuler(n){return this.x=n._x,this.y=n._y,this.z=n._z,this}setFromColor(n){return this.x=n.r,this.y=n.g,this.z=n.b,this}equals(n){return n.x===this.x&&n.y===this.y&&n.z===this.z}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this.z=n[a+2],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n[a+2]=this.z,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this.z=n.getZ(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const n=Math.random()*Math.PI*2,a=Math.random()*2-1,s=Math.sqrt(1-a*a);return this.x=s*Math.cos(n),this.y=a,this.z=s*Math.sin(n),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const id=new ot,n_=new hl;class me{constructor(n,a,s,u,f,h,d,x,m){me.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],n!==void 0&&this.set(n,a,s,u,f,h,d,x,m)}set(n,a,s,u,f,h,d,x,m){const _=this.elements;return _[0]=n,_[1]=u,_[2]=d,_[3]=a,_[4]=f,_[5]=x,_[6]=s,_[7]=h,_[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(n){const a=this.elements,s=n.elements;return a[0]=s[0],a[1]=s[1],a[2]=s[2],a[3]=s[3],a[4]=s[4],a[5]=s[5],a[6]=s[6],a[7]=s[7],a[8]=s[8],this}extractBasis(n,a,s){return n.setFromMatrix3Column(this,0),a.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(n){const a=n.elements;return this.set(a[0],a[4],a[8],a[1],a[5],a[9],a[2],a[6],a[10]),this}multiply(n){return this.multiplyMatrices(this,n)}premultiply(n){return this.multiplyMatrices(n,this)}multiplyMatrices(n,a){const s=n.elements,u=a.elements,f=this.elements,h=s[0],d=s[3],x=s[6],m=s[1],_=s[4],g=s[7],v=s[2],M=s[5],T=s[8],C=u[0],y=u[3],S=u[6],U=u[1],D=u[4],L=u[7],H=u[2],O=u[5],P=u[8];return f[0]=h*C+d*U+x*H,f[3]=h*y+d*D+x*O,f[6]=h*S+d*L+x*P,f[1]=m*C+_*U+g*H,f[4]=m*y+_*D+g*O,f[7]=m*S+_*L+g*P,f[2]=v*C+M*U+T*H,f[5]=v*y+M*D+T*O,f[8]=v*S+M*L+T*P,this}multiplyScalar(n){const a=this.elements;return a[0]*=n,a[3]*=n,a[6]*=n,a[1]*=n,a[4]*=n,a[7]*=n,a[2]*=n,a[5]*=n,a[8]*=n,this}determinant(){const n=this.elements,a=n[0],s=n[1],u=n[2],f=n[3],h=n[4],d=n[5],x=n[6],m=n[7],_=n[8];return a*h*_-a*d*m-s*f*_+s*d*x+u*f*m-u*h*x}invert(){const n=this.elements,a=n[0],s=n[1],u=n[2],f=n[3],h=n[4],d=n[5],x=n[6],m=n[7],_=n[8],g=_*h-d*m,v=d*x-_*f,M=m*f-h*x,T=a*g+s*v+u*M;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const C=1/T;return n[0]=g*C,n[1]=(u*m-_*s)*C,n[2]=(d*s-u*h)*C,n[3]=v*C,n[4]=(_*a-u*x)*C,n[5]=(u*f-d*a)*C,n[6]=M*C,n[7]=(s*x-m*a)*C,n[8]=(h*a-s*f)*C,this}transpose(){let n;const a=this.elements;return n=a[1],a[1]=a[3],a[3]=n,n=a[2],a[2]=a[6],a[6]=n,n=a[5],a[5]=a[7],a[7]=n,this}getNormalMatrix(n){return this.setFromMatrix4(n).invert().transpose()}transposeIntoArray(n){const a=this.elements;return n[0]=a[0],n[1]=a[3],n[2]=a[6],n[3]=a[1],n[4]=a[4],n[5]=a[7],n[6]=a[2],n[7]=a[5],n[8]=a[8],this}setUvTransform(n,a,s,u,f,h,d){const x=Math.cos(f),m=Math.sin(f);return this.set(s*x,s*m,-s*(x*h+m*d)+h+n,-u*m,u*x,-u*(-m*h+x*d)+d+a,0,0,1),this}scale(n,a){return this.premultiply(ad.makeScale(n,a)),this}rotate(n){return this.premultiply(ad.makeRotation(-n)),this}translate(n,a){return this.premultiply(ad.makeTranslation(n,a)),this}makeTranslation(n,a){return n.isVector2?this.set(1,0,n.x,0,1,n.y,0,0,1):this.set(1,0,n,0,1,a,0,0,1),this}makeRotation(n){const a=Math.cos(n),s=Math.sin(n);return this.set(a,-s,0,s,a,0,0,0,1),this}makeScale(n,a){return this.set(n,0,0,0,a,0,0,0,1),this}equals(n){const a=this.elements,s=n.elements;for(let u=0;u<9;u++)if(a[u]!==s[u])return!1;return!0}fromArray(n,a=0){for(let s=0;s<9;s++)this.elements[s]=n[s+a];return this}toArray(n=[],a=0){const s=this.elements;return n[a]=s[0],n[a+1]=s[1],n[a+2]=s[2],n[a+3]=s[3],n[a+4]=s[4],n[a+5]=s[5],n[a+6]=s[6],n[a+7]=s[7],n[a+8]=s[8],n}clone(){return new this.constructor().fromArray(this.elements)}}const ad=new me,i_=new me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),a_=new me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ab(){const o={enabled:!0,workingColorSpace:Js,spaces:{},convert:function(u,f,h){return this.enabled===!1||f===h||!f||!h||(this.spaces[f].transfer===ke&&(u.r=ba(u.r),u.g=ba(u.g),u.b=ba(u.b)),this.spaces[f].primaries!==this.spaces[h].primaries&&(u.applyMatrix3(this.spaces[f].toXYZ),u.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===ke&&(u.r=js(u.r),u.g=js(u.g),u.b=js(u.b))),u},workingToColorSpace:function(u,f){return this.convert(u,this.workingColorSpace,f)},colorSpaceToWorking:function(u,f){return this.convert(u,f,this.workingColorSpace)},getPrimaries:function(u){return this.spaces[u].primaries},getTransfer:function(u){return u===or?pc:this.spaces[u].transfer},getToneMappingMode:function(u){return this.spaces[u].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(u,f=this.workingColorSpace){return u.fromArray(this.spaces[f].luminanceCoefficients)},define:function(u){Object.assign(this.spaces,u)},_getMatrix:function(u,f,h){return u.copy(this.spaces[f].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(u){return this.spaces[u].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(u=this.workingColorSpace){return this.spaces[u].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(u,f){return cl("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(u,f)},toWorkingColorSpace:function(u,f){return cl("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(u,f)}},n=[.64,.33,.3,.6,.15,.06],a=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[Js]:{primaries:n,whitePoint:s,transfer:pc,toXYZ:i_,fromXYZ:a_,luminanceCoefficients:a,workingColorSpaceConfig:{unpackColorSpace:_i},outputColorSpaceConfig:{drawingBufferColorSpace:_i}},[_i]:{primaries:n,whitePoint:s,transfer:ke,toXYZ:i_,fromXYZ:a_,luminanceCoefficients:a,outputColorSpaceConfig:{drawingBufferColorSpace:_i}}}),o}const Oe=ab();function ba(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function js(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Os;class rb{static getDataURL(n,a="image/png"){if(/^data:/i.test(n.src)||typeof HTMLCanvasElement>"u")return n.src;let s;if(n instanceof HTMLCanvasElement)s=n;else{Os===void 0&&(Os=xc("canvas")),Os.width=n.width,Os.height=n.height;const u=Os.getContext("2d");n instanceof ImageData?u.putImageData(n,0,0):u.drawImage(n,0,0,n.width,n.height),s=Os}return s.toDataURL(a)}static sRGBToLinear(n){if(typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap){const a=xc("canvas");a.width=n.width,a.height=n.height;const s=a.getContext("2d");s.drawImage(n,0,0,n.width,n.height);const u=s.getImageData(0,0,n.width,n.height),f=u.data;for(let h=0;h<f.length;h++)f[h]=ba(f[h]/255)*255;return s.putImageData(u,0,0),a}else if(n.data){const a=n.data.slice(0);for(let s=0;s<a.length;s++)a instanceof Uint8Array||a instanceof Uint8ClampedArray?a[s]=Math.floor(ba(a[s]/255)*255):a[s]=ba(a[s]);return{data:a,width:n.width,height:n.height}}else return pe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),n}}let sb=0;class wp{constructor(n=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sb++}),this.uuid=fl(),this.data=n,this.dataReady=!0,this.version=0}getSize(n){const a=this.data;return typeof HTMLVideoElement<"u"&&a instanceof HTMLVideoElement?n.set(a.videoWidth,a.videoHeight,0):a instanceof VideoFrame?n.set(a.displayHeight,a.displayWidth,0):a!==null?n.set(a.width,a.height,a.depth||0):n.set(0,0,0),n}set needsUpdate(n){n===!0&&this.version++}toJSON(n){const a=n===void 0||typeof n=="string";if(!a&&n.images[this.uuid]!==void 0)return n.images[this.uuid];const s={uuid:this.uuid,url:""},u=this.data;if(u!==null){let f;if(Array.isArray(u)){f=[];for(let h=0,d=u.length;h<d;h++)u[h].isDataTexture?f.push(rd(u[h].image)):f.push(rd(u[h]))}else f=rd(u);s.url=f}return a||(n.images[this.uuid]=s),s}}function rd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?rb.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(pe("Texture: Unable to serialize Texture."),{})}let ob=0;const sd=new ot;class Hn extends eo{constructor(n=Hn.DEFAULT_IMAGE,a=Hn.DEFAULT_MAPPING,s=Sa,u=Sa,f=Si,h=kr,d=Ui,x=Ea,m=Hn.DEFAULT_ANISOTROPY,_=or){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ob++}),this.uuid=fl(),this.name="",this.source=new wp(n),this.mipmaps=[],this.mapping=a,this.channel=0,this.wrapS=s,this.wrapT=u,this.magFilter=f,this.minFilter=h,this.anisotropy=m,this.format=d,this.internalFormat=null,this.type=x,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new me,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(n&&n.depth&&n.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(sd).x}get height(){return this.source.getSize(sd).y}get depth(){return this.source.getSize(sd).z}get image(){return this.source.data}set image(n=null){this.source.data=n}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(n,a){this.updateRanges.push({start:n,count:a})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(n){return this.name=n.name,this.source=n.source,this.mipmaps=n.mipmaps.slice(0),this.mapping=n.mapping,this.channel=n.channel,this.wrapS=n.wrapS,this.wrapT=n.wrapT,this.magFilter=n.magFilter,this.minFilter=n.minFilter,this.anisotropy=n.anisotropy,this.format=n.format,this.internalFormat=n.internalFormat,this.type=n.type,this.offset.copy(n.offset),this.repeat.copy(n.repeat),this.center.copy(n.center),this.rotation=n.rotation,this.matrixAutoUpdate=n.matrixAutoUpdate,this.matrix.copy(n.matrix),this.generateMipmaps=n.generateMipmaps,this.premultiplyAlpha=n.premultiplyAlpha,this.flipY=n.flipY,this.unpackAlignment=n.unpackAlignment,this.colorSpace=n.colorSpace,this.renderTarget=n.renderTarget,this.isRenderTargetTexture=n.isRenderTargetTexture,this.isArrayTexture=n.isArrayTexture,this.userData=JSON.parse(JSON.stringify(n.userData)),this.needsUpdate=!0,this}setValues(n){for(const a in n){const s=n[a];if(s===void 0){pe(`Texture.setValues(): parameter '${a}' has value of undefined.`);continue}const u=this[a];if(u===void 0){pe(`Texture.setValues(): property '${a}' does not exist.`);continue}u&&s&&u.isVector2&&s.isVector2||u&&s&&u.isVector3&&s.isVector3||u&&s&&u.isMatrix3&&s.isMatrix3?u.copy(s):this[a]=s}}toJSON(n){const a=n===void 0||typeof n=="string";if(!a&&n.textures[this.uuid]!==void 0)return n.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(n).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),a||(n.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(n){if(this.mapping!==Y_)return n;if(n.applyMatrix3(this.matrix),n.x<0||n.x>1)switch(this.wrapS){case Vd:n.x=n.x-Math.floor(n.x);break;case Sa:n.x=n.x<0?0:1;break;case Gd:Math.abs(Math.floor(n.x)%2)===1?n.x=Math.ceil(n.x)-n.x:n.x=n.x-Math.floor(n.x);break}if(n.y<0||n.y>1)switch(this.wrapT){case Vd:n.y=n.y-Math.floor(n.y);break;case Sa:n.y=n.y<0?0:1;break;case Gd:Math.abs(Math.floor(n.y)%2)===1?n.y=Math.ceil(n.y)-n.y:n.y=n.y-Math.floor(n.y);break}return this.flipY&&(n.y=1-n.y),n}set needsUpdate(n){n===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(n){n===!0&&this.pmremVersion++}}Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=Y_;Hn.DEFAULT_ANISOTROPY=1;class on{constructor(n=0,a=0,s=0,u=1){on.prototype.isVector4=!0,this.x=n,this.y=a,this.z=s,this.w=u}get width(){return this.z}set width(n){this.z=n}get height(){return this.w}set height(n){this.w=n}set(n,a,s,u){return this.x=n,this.y=a,this.z=s,this.w=u,this}setScalar(n){return this.x=n,this.y=n,this.z=n,this.w=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setZ(n){return this.z=n,this}setW(n){return this.w=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;case 3:this.w=a;break;default:throw new Error("index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(n){return this.x=n.x,this.y=n.y,this.z=n.z,this.w=n.w!==void 0?n.w:1,this}add(n){return this.x+=n.x,this.y+=n.y,this.z+=n.z,this.w+=n.w,this}addScalar(n){return this.x+=n,this.y+=n,this.z+=n,this.w+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this.z=n.z+a.z,this.w=n.w+a.w,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this.z+=n.z*a,this.w+=n.w*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this.z-=n.z,this.w-=n.w,this}subScalar(n){return this.x-=n,this.y-=n,this.z-=n,this.w-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this.z=n.z-a.z,this.w=n.w-a.w,this}multiply(n){return this.x*=n.x,this.y*=n.y,this.z*=n.z,this.w*=n.w,this}multiplyScalar(n){return this.x*=n,this.y*=n,this.z*=n,this.w*=n,this}applyMatrix4(n){const a=this.x,s=this.y,u=this.z,f=this.w,h=n.elements;return this.x=h[0]*a+h[4]*s+h[8]*u+h[12]*f,this.y=h[1]*a+h[5]*s+h[9]*u+h[13]*f,this.z=h[2]*a+h[6]*s+h[10]*u+h[14]*f,this.w=h[3]*a+h[7]*s+h[11]*u+h[15]*f,this}divide(n){return this.x/=n.x,this.y/=n.y,this.z/=n.z,this.w/=n.w,this}divideScalar(n){return this.multiplyScalar(1/n)}setAxisAngleFromQuaternion(n){this.w=2*Math.acos(n.w);const a=Math.sqrt(1-n.w*n.w);return a<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=n.x/a,this.y=n.y/a,this.z=n.z/a),this}setAxisAngleFromRotationMatrix(n){let a,s,u,f;const x=n.elements,m=x[0],_=x[4],g=x[8],v=x[1],M=x[5],T=x[9],C=x[2],y=x[6],S=x[10];if(Math.abs(_-v)<.01&&Math.abs(g-C)<.01&&Math.abs(T-y)<.01){if(Math.abs(_+v)<.1&&Math.abs(g+C)<.1&&Math.abs(T+y)<.1&&Math.abs(m+M+S-3)<.1)return this.set(1,0,0,0),this;a=Math.PI;const D=(m+1)/2,L=(M+1)/2,H=(S+1)/2,O=(_+v)/4,P=(g+C)/4,q=(T+y)/4;return D>L&&D>H?D<.01?(s=0,u=.707106781,f=.707106781):(s=Math.sqrt(D),u=O/s,f=P/s):L>H?L<.01?(s=.707106781,u=0,f=.707106781):(u=Math.sqrt(L),s=O/u,f=q/u):H<.01?(s=.707106781,u=.707106781,f=0):(f=Math.sqrt(H),s=P/f,u=q/f),this.set(s,u,f,a),this}let U=Math.sqrt((y-T)*(y-T)+(g-C)*(g-C)+(v-_)*(v-_));return Math.abs(U)<.001&&(U=1),this.x=(y-T)/U,this.y=(g-C)/U,this.z=(v-_)/U,this.w=Math.acos((m+M+S-1)/2),this}setFromMatrixPosition(n){const a=n.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this.w=a[15],this}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this.z=Math.min(this.z,n.z),this.w=Math.min(this.w,n.w),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this.z=Math.max(this.z,n.z),this.w=Math.max(this.w,n.w),this}clamp(n,a){return this.x=Ae(this.x,n.x,a.x),this.y=Ae(this.y,n.y,a.y),this.z=Ae(this.z,n.z,a.z),this.w=Ae(this.w,n.w,a.w),this}clampScalar(n,a){return this.x=Ae(this.x,n,a),this.y=Ae(this.y,n,a),this.z=Ae(this.z,n,a),this.w=Ae(this.w,n,a),this}clampLength(n,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ae(s,n,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(n){return this.x*n.x+this.y*n.y+this.z*n.z+this.w*n.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this.z+=(n.z-this.z)*a,this.w+=(n.w-this.w)*a,this}lerpVectors(n,a,s){return this.x=n.x+(a.x-n.x)*s,this.y=n.y+(a.y-n.y)*s,this.z=n.z+(a.z-n.z)*s,this.w=n.w+(a.w-n.w)*s,this}equals(n){return n.x===this.x&&n.y===this.y&&n.z===this.z&&n.w===this.w}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this.z=n[a+2],this.w=n[a+3],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n[a+2]=this.z,n[a+3]=this.w,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this.z=n.getZ(a),this.w=n.getW(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class lb extends eo{constructor(n=1,a=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Si,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},s),this.isRenderTarget=!0,this.width=n,this.height=a,this.depth=s.depth,this.scissor=new on(0,0,n,a),this.scissorTest=!1,this.viewport=new on(0,0,n,a);const u={width:n,height:a,depth:s.depth},f=new Hn(u);this.textures=[];const h=s.count;for(let d=0;d<h;d++)this.textures[d]=f.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview}_setTextureOptions(n={}){const a={minFilter:Si,generateMipmaps:!1,flipY:!1,internalFormat:null};n.mapping!==void 0&&(a.mapping=n.mapping),n.wrapS!==void 0&&(a.wrapS=n.wrapS),n.wrapT!==void 0&&(a.wrapT=n.wrapT),n.wrapR!==void 0&&(a.wrapR=n.wrapR),n.magFilter!==void 0&&(a.magFilter=n.magFilter),n.minFilter!==void 0&&(a.minFilter=n.minFilter),n.format!==void 0&&(a.format=n.format),n.type!==void 0&&(a.type=n.type),n.anisotropy!==void 0&&(a.anisotropy=n.anisotropy),n.colorSpace!==void 0&&(a.colorSpace=n.colorSpace),n.flipY!==void 0&&(a.flipY=n.flipY),n.generateMipmaps!==void 0&&(a.generateMipmaps=n.generateMipmaps),n.internalFormat!==void 0&&(a.internalFormat=n.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(a)}get texture(){return this.textures[0]}set texture(n){this.textures[0]=n}set depthTexture(n){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),n!==null&&(n.renderTarget=this),this._depthTexture=n}get depthTexture(){return this._depthTexture}setSize(n,a,s=1){if(this.width!==n||this.height!==a||this.depth!==s){this.width=n,this.height=a,this.depth=s;for(let u=0,f=this.textures.length;u<f;u++)this.textures[u].image.width=n,this.textures[u].image.height=a,this.textures[u].image.depth=s,this.textures[u].isData3DTexture!==!0&&(this.textures[u].isArrayTexture=this.textures[u].image.depth>1);this.dispose()}this.viewport.set(0,0,n,a),this.scissor.set(0,0,n,a)}clone(){return new this.constructor().copy(this)}copy(n){this.width=n.width,this.height=n.height,this.depth=n.depth,this.scissor.copy(n.scissor),this.scissorTest=n.scissorTest,this.viewport.copy(n.viewport),this.textures.length=0;for(let a=0,s=n.textures.length;a<s;a++){this.textures[a]=n.textures[a].clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;const u=Object.assign({},n.textures[a].image);this.textures[a].source=new wp(u)}return this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,n.depthTexture!==null&&(this.depthTexture=n.depthTexture.clone()),this.samples=n.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Wr extends lb{constructor(n=1,a=1,s={}){super(n,a,s),this.isWebGLRenderTarget=!0}}class iv extends Hn{constructor(n=null,a=1,s=1,u=1){super(null),this.isDataArrayTexture=!0,this.image={data:n,width:a,height:s,depth:u},this.magFilter=si,this.minFilter=si,this.wrapR=Sa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(n){this.layerUpdates.add(n)}clearLayerUpdates(){this.layerUpdates.clear()}}class ub extends Hn{constructor(n=null,a=1,s=1,u=1){super(null),this.isData3DTexture=!0,this.image={data:n,width:a,height:s,depth:u},this.magFilter=si,this.minFilter=si,this.wrapR=Sa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class dl{constructor(n=new ot(1/0,1/0,1/0),a=new ot(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=n,this.max=a}set(n,a){return this.min.copy(n),this.max.copy(a),this}setFromArray(n){this.makeEmpty();for(let a=0,s=n.length;a<s;a+=3)this.expandByPoint(Ri.fromArray(n,a));return this}setFromBufferAttribute(n){this.makeEmpty();for(let a=0,s=n.count;a<s;a++)this.expandByPoint(Ri.fromBufferAttribute(n,a));return this}setFromPoints(n){this.makeEmpty();for(let a=0,s=n.length;a<s;a++)this.expandByPoint(n[a]);return this}setFromCenterAndSize(n,a){const s=Ri.copy(a).multiplyScalar(.5);return this.min.copy(n).sub(s),this.max.copy(n).add(s),this}setFromObject(n,a=!1){return this.makeEmpty(),this.expandByObject(n,a)}clone(){return new this.constructor().copy(this)}copy(n){return this.min.copy(n.min),this.max.copy(n.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(n){return this.isEmpty()?n.set(0,0,0):n.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(n){return this.isEmpty()?n.set(0,0,0):n.subVectors(this.max,this.min)}expandByPoint(n){return this.min.min(n),this.max.max(n),this}expandByVector(n){return this.min.sub(n),this.max.add(n),this}expandByScalar(n){return this.min.addScalar(-n),this.max.addScalar(n),this}expandByObject(n,a=!1){n.updateWorldMatrix(!1,!1);const s=n.geometry;if(s!==void 0){const f=s.getAttribute("position");if(a===!0&&f!==void 0&&n.isInstancedMesh!==!0)for(let h=0,d=f.count;h<d;h++)n.isMesh===!0?n.getVertexPosition(h,Ri):Ri.fromBufferAttribute(f,h),Ri.applyMatrix4(n.matrixWorld),this.expandByPoint(Ri);else n.boundingBox!==void 0?(n.boundingBox===null&&n.computeBoundingBox(),Gu.copy(n.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Gu.copy(s.boundingBox)),Gu.applyMatrix4(n.matrixWorld),this.union(Gu)}const u=n.children;for(let f=0,h=u.length;f<h;f++)this.expandByObject(u[f],a);return this}containsPoint(n){return n.x>=this.min.x&&n.x<=this.max.x&&n.y>=this.min.y&&n.y<=this.max.y&&n.z>=this.min.z&&n.z<=this.max.z}containsBox(n){return this.min.x<=n.min.x&&n.max.x<=this.max.x&&this.min.y<=n.min.y&&n.max.y<=this.max.y&&this.min.z<=n.min.z&&n.max.z<=this.max.z}getParameter(n,a){return a.set((n.x-this.min.x)/(this.max.x-this.min.x),(n.y-this.min.y)/(this.max.y-this.min.y),(n.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(n){return n.max.x>=this.min.x&&n.min.x<=this.max.x&&n.max.y>=this.min.y&&n.min.y<=this.max.y&&n.max.z>=this.min.z&&n.min.z<=this.max.z}intersectsSphere(n){return this.clampPoint(n.center,Ri),Ri.distanceToSquared(n.center)<=n.radius*n.radius}intersectsPlane(n){let a,s;return n.normal.x>0?(a=n.normal.x*this.min.x,s=n.normal.x*this.max.x):(a=n.normal.x*this.max.x,s=n.normal.x*this.min.x),n.normal.y>0?(a+=n.normal.y*this.min.y,s+=n.normal.y*this.max.y):(a+=n.normal.y*this.max.y,s+=n.normal.y*this.min.y),n.normal.z>0?(a+=n.normal.z*this.min.z,s+=n.normal.z*this.max.z):(a+=n.normal.z*this.max.z,s+=n.normal.z*this.min.z),a<=-n.constant&&s>=-n.constant}intersectsTriangle(n){if(this.isEmpty())return!1;this.getCenter($o),Xu.subVectors(this.max,$o),zs.subVectors(n.a,$o),Ps.subVectors(n.b,$o),Is.subVectors(n.c,$o),er.subVectors(Ps,zs),nr.subVectors(Is,Ps),zr.subVectors(zs,Is);let a=[0,-er.z,er.y,0,-nr.z,nr.y,0,-zr.z,zr.y,er.z,0,-er.x,nr.z,0,-nr.x,zr.z,0,-zr.x,-er.y,er.x,0,-nr.y,nr.x,0,-zr.y,zr.x,0];return!od(a,zs,Ps,Is,Xu)||(a=[1,0,0,0,1,0,0,0,1],!od(a,zs,Ps,Is,Xu))?!1:(qu.crossVectors(er,nr),a=[qu.x,qu.y,qu.z],od(a,zs,Ps,Is,Xu))}clampPoint(n,a){return a.copy(n).clamp(this.min,this.max)}distanceToPoint(n){return this.clampPoint(n,Ri).distanceTo(n)}getBoundingSphere(n){return this.isEmpty()?n.makeEmpty():(this.getCenter(n.center),n.radius=this.getSize(Ri).length()*.5),n}intersect(n){return this.min.max(n.min),this.max.min(n.max),this.isEmpty()&&this.makeEmpty(),this}union(n){return this.min.min(n.min),this.max.max(n.max),this}applyMatrix4(n){return this.isEmpty()?this:(ha[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(n),ha[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(n),ha[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(n),ha[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(n),ha[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(n),ha[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(n),ha[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(n),ha[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(n),this.setFromPoints(ha),this)}translate(n){return this.min.add(n),this.max.add(n),this}equals(n){return n.min.equals(this.min)&&n.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(n){return this.min.fromArray(n.min),this.max.fromArray(n.max),this}}const ha=[new ot,new ot,new ot,new ot,new ot,new ot,new ot,new ot],Ri=new ot,Gu=new dl,zs=new ot,Ps=new ot,Is=new ot,er=new ot,nr=new ot,zr=new ot,$o=new ot,Xu=new ot,qu=new ot,Pr=new ot;function od(o,n,a,s,u){for(let f=0,h=o.length-3;f<=h;f+=3){Pr.fromArray(o,f);const d=u.x*Math.abs(Pr.x)+u.y*Math.abs(Pr.y)+u.z*Math.abs(Pr.z),x=n.dot(Pr),m=a.dot(Pr),_=s.dot(Pr);if(Math.max(-Math.max(x,m,_),Math.min(x,m,_))>d)return!1}return!0}const cb=new dl,tl=new ot,ld=new ot;class _c{constructor(n=new ot,a=-1){this.isSphere=!0,this.center=n,this.radius=a}set(n,a){return this.center.copy(n),this.radius=a,this}setFromPoints(n,a){const s=this.center;a!==void 0?s.copy(a):cb.setFromPoints(n).getCenter(s);let u=0;for(let f=0,h=n.length;f<h;f++)u=Math.max(u,s.distanceToSquared(n[f]));return this.radius=Math.sqrt(u),this}copy(n){return this.center.copy(n.center),this.radius=n.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(n){return n.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(n){return n.distanceTo(this.center)-this.radius}intersectsSphere(n){const a=this.radius+n.radius;return n.center.distanceToSquared(this.center)<=a*a}intersectsBox(n){return n.intersectsSphere(this)}intersectsPlane(n){return Math.abs(n.distanceToPoint(this.center))<=this.radius}clampPoint(n,a){const s=this.center.distanceToSquared(n);return a.copy(n),s>this.radius*this.radius&&(a.sub(this.center).normalize(),a.multiplyScalar(this.radius).add(this.center)),a}getBoundingBox(n){return this.isEmpty()?(n.makeEmpty(),n):(n.set(this.center,this.center),n.expandByScalar(this.radius),n)}applyMatrix4(n){return this.center.applyMatrix4(n),this.radius=this.radius*n.getMaxScaleOnAxis(),this}translate(n){return this.center.add(n),this}expandByPoint(n){if(this.isEmpty())return this.center.copy(n),this.radius=0,this;tl.subVectors(n,this.center);const a=tl.lengthSq();if(a>this.radius*this.radius){const s=Math.sqrt(a),u=(s-this.radius)*.5;this.center.addScaledVector(tl,u/s),this.radius+=u}return this}union(n){return n.isEmpty()?this:this.isEmpty()?(this.copy(n),this):(this.center.equals(n.center)===!0?this.radius=Math.max(this.radius,n.radius):(ld.subVectors(n.center,this.center).setLength(n.radius),this.expandByPoint(tl.copy(n.center).add(ld)),this.expandByPoint(tl.copy(n.center).sub(ld))),this)}equals(n){return n.center.equals(this.center)&&n.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(n){return this.radius=n.radius,this.center.fromArray(n.center),this}}const da=new ot,ud=new ot,ku=new ot,ir=new ot,cd=new ot,Yu=new ot,fd=new ot;class av{constructor(n=new ot,a=new ot(0,0,-1)){this.origin=n,this.direction=a}set(n,a){return this.origin.copy(n),this.direction.copy(a),this}copy(n){return this.origin.copy(n.origin),this.direction.copy(n.direction),this}at(n,a){return a.copy(this.origin).addScaledVector(this.direction,n)}lookAt(n){return this.direction.copy(n).sub(this.origin).normalize(),this}recast(n){return this.origin.copy(this.at(n,da)),this}closestPointToPoint(n,a){a.subVectors(n,this.origin);const s=a.dot(this.direction);return s<0?a.copy(this.origin):a.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(n){return Math.sqrt(this.distanceSqToPoint(n))}distanceSqToPoint(n){const a=da.subVectors(n,this.origin).dot(this.direction);return a<0?this.origin.distanceToSquared(n):(da.copy(this.origin).addScaledVector(this.direction,a),da.distanceToSquared(n))}distanceSqToSegment(n,a,s,u){ud.copy(n).add(a).multiplyScalar(.5),ku.copy(a).sub(n).normalize(),ir.copy(this.origin).sub(ud);const f=n.distanceTo(a)*.5,h=-this.direction.dot(ku),d=ir.dot(this.direction),x=-ir.dot(ku),m=ir.lengthSq(),_=Math.abs(1-h*h);let g,v,M,T;if(_>0)if(g=h*x-d,v=h*d-x,T=f*_,g>=0)if(v>=-T)if(v<=T){const C=1/_;g*=C,v*=C,M=g*(g+h*v+2*d)+v*(h*g+v+2*x)+m}else v=f,g=Math.max(0,-(h*v+d)),M=-g*g+v*(v+2*x)+m;else v=-f,g=Math.max(0,-(h*v+d)),M=-g*g+v*(v+2*x)+m;else v<=-T?(g=Math.max(0,-(-h*f+d)),v=g>0?-f:Math.min(Math.max(-f,-x),f),M=-g*g+v*(v+2*x)+m):v<=T?(g=0,v=Math.min(Math.max(-f,-x),f),M=v*(v+2*x)+m):(g=Math.max(0,-(h*f+d)),v=g>0?f:Math.min(Math.max(-f,-x),f),M=-g*g+v*(v+2*x)+m);else v=h>0?-f:f,g=Math.max(0,-(h*v+d)),M=-g*g+v*(v+2*x)+m;return s&&s.copy(this.origin).addScaledVector(this.direction,g),u&&u.copy(ud).addScaledVector(ku,v),M}intersectSphere(n,a){da.subVectors(n.center,this.origin);const s=da.dot(this.direction),u=da.dot(da)-s*s,f=n.radius*n.radius;if(u>f)return null;const h=Math.sqrt(f-u),d=s-h,x=s+h;return x<0?null:d<0?this.at(x,a):this.at(d,a)}intersectsSphere(n){return n.radius<0?!1:this.distanceSqToPoint(n.center)<=n.radius*n.radius}distanceToPlane(n){const a=n.normal.dot(this.direction);if(a===0)return n.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(n.normal)+n.constant)/a;return s>=0?s:null}intersectPlane(n,a){const s=this.distanceToPlane(n);return s===null?null:this.at(s,a)}intersectsPlane(n){const a=n.distanceToPoint(this.origin);return a===0||n.normal.dot(this.direction)*a<0}intersectBox(n,a){let s,u,f,h,d,x;const m=1/this.direction.x,_=1/this.direction.y,g=1/this.direction.z,v=this.origin;return m>=0?(s=(n.min.x-v.x)*m,u=(n.max.x-v.x)*m):(s=(n.max.x-v.x)*m,u=(n.min.x-v.x)*m),_>=0?(f=(n.min.y-v.y)*_,h=(n.max.y-v.y)*_):(f=(n.max.y-v.y)*_,h=(n.min.y-v.y)*_),s>h||f>u||((f>s||isNaN(s))&&(s=f),(h<u||isNaN(u))&&(u=h),g>=0?(d=(n.min.z-v.z)*g,x=(n.max.z-v.z)*g):(d=(n.max.z-v.z)*g,x=(n.min.z-v.z)*g),s>x||d>u)||((d>s||s!==s)&&(s=d),(x<u||u!==u)&&(u=x),u<0)?null:this.at(s>=0?s:u,a)}intersectsBox(n){return this.intersectBox(n,da)!==null}intersectTriangle(n,a,s,u,f){cd.subVectors(a,n),Yu.subVectors(s,n),fd.crossVectors(cd,Yu);let h=this.direction.dot(fd),d;if(h>0){if(u)return null;d=1}else if(h<0)d=-1,h=-h;else return null;ir.subVectors(this.origin,n);const x=d*this.direction.dot(Yu.crossVectors(ir,Yu));if(x<0)return null;const m=d*this.direction.dot(cd.cross(ir));if(m<0||x+m>h)return null;const _=-d*ir.dot(fd);return _<0?null:this.at(_/h,f)}applyMatrix4(n){return this.origin.applyMatrix4(n),this.direction.transformDirection(n),this}equals(n){return n.origin.equals(this.origin)&&n.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class pn{constructor(n,a,s,u,f,h,d,x,m,_,g,v,M,T,C,y){pn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],n!==void 0&&this.set(n,a,s,u,f,h,d,x,m,_,g,v,M,T,C,y)}set(n,a,s,u,f,h,d,x,m,_,g,v,M,T,C,y){const S=this.elements;return S[0]=n,S[4]=a,S[8]=s,S[12]=u,S[1]=f,S[5]=h,S[9]=d,S[13]=x,S[2]=m,S[6]=_,S[10]=g,S[14]=v,S[3]=M,S[7]=T,S[11]=C,S[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pn().fromArray(this.elements)}copy(n){const a=this.elements,s=n.elements;return a[0]=s[0],a[1]=s[1],a[2]=s[2],a[3]=s[3],a[4]=s[4],a[5]=s[5],a[6]=s[6],a[7]=s[7],a[8]=s[8],a[9]=s[9],a[10]=s[10],a[11]=s[11],a[12]=s[12],a[13]=s[13],a[14]=s[14],a[15]=s[15],this}copyPosition(n){const a=this.elements,s=n.elements;return a[12]=s[12],a[13]=s[13],a[14]=s[14],this}setFromMatrix3(n){const a=n.elements;return this.set(a[0],a[3],a[6],0,a[1],a[4],a[7],0,a[2],a[5],a[8],0,0,0,0,1),this}extractBasis(n,a,s){return n.setFromMatrixColumn(this,0),a.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(n,a,s){return this.set(n.x,a.x,s.x,0,n.y,a.y,s.y,0,n.z,a.z,s.z,0,0,0,0,1),this}extractRotation(n){const a=this.elements,s=n.elements,u=1/Bs.setFromMatrixColumn(n,0).length(),f=1/Bs.setFromMatrixColumn(n,1).length(),h=1/Bs.setFromMatrixColumn(n,2).length();return a[0]=s[0]*u,a[1]=s[1]*u,a[2]=s[2]*u,a[3]=0,a[4]=s[4]*f,a[5]=s[5]*f,a[6]=s[6]*f,a[7]=0,a[8]=s[8]*h,a[9]=s[9]*h,a[10]=s[10]*h,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromEuler(n){const a=this.elements,s=n.x,u=n.y,f=n.z,h=Math.cos(s),d=Math.sin(s),x=Math.cos(u),m=Math.sin(u),_=Math.cos(f),g=Math.sin(f);if(n.order==="XYZ"){const v=h*_,M=h*g,T=d*_,C=d*g;a[0]=x*_,a[4]=-x*g,a[8]=m,a[1]=M+T*m,a[5]=v-C*m,a[9]=-d*x,a[2]=C-v*m,a[6]=T+M*m,a[10]=h*x}else if(n.order==="YXZ"){const v=x*_,M=x*g,T=m*_,C=m*g;a[0]=v+C*d,a[4]=T*d-M,a[8]=h*m,a[1]=h*g,a[5]=h*_,a[9]=-d,a[2]=M*d-T,a[6]=C+v*d,a[10]=h*x}else if(n.order==="ZXY"){const v=x*_,M=x*g,T=m*_,C=m*g;a[0]=v-C*d,a[4]=-h*g,a[8]=T+M*d,a[1]=M+T*d,a[5]=h*_,a[9]=C-v*d,a[2]=-h*m,a[6]=d,a[10]=h*x}else if(n.order==="ZYX"){const v=h*_,M=h*g,T=d*_,C=d*g;a[0]=x*_,a[4]=T*m-M,a[8]=v*m+C,a[1]=x*g,a[5]=C*m+v,a[9]=M*m-T,a[2]=-m,a[6]=d*x,a[10]=h*x}else if(n.order==="YZX"){const v=h*x,M=h*m,T=d*x,C=d*m;a[0]=x*_,a[4]=C-v*g,a[8]=T*g+M,a[1]=g,a[5]=h*_,a[9]=-d*_,a[2]=-m*_,a[6]=M*g+T,a[10]=v-C*g}else if(n.order==="XZY"){const v=h*x,M=h*m,T=d*x,C=d*m;a[0]=x*_,a[4]=-g,a[8]=m*_,a[1]=v*g+C,a[5]=h*_,a[9]=M*g-T,a[2]=T*g-M,a[6]=d*_,a[10]=C*g+v}return a[3]=0,a[7]=0,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromQuaternion(n){return this.compose(fb,n,hb)}lookAt(n,a,s){const u=this.elements;return ai.subVectors(n,a),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),ar.crossVectors(s,ai),ar.lengthSq()===0&&(Math.abs(s.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),ar.crossVectors(s,ai)),ar.normalize(),Wu.crossVectors(ai,ar),u[0]=ar.x,u[4]=Wu.x,u[8]=ai.x,u[1]=ar.y,u[5]=Wu.y,u[9]=ai.y,u[2]=ar.z,u[6]=Wu.z,u[10]=ai.z,this}multiply(n){return this.multiplyMatrices(this,n)}premultiply(n){return this.multiplyMatrices(n,this)}multiplyMatrices(n,a){const s=n.elements,u=a.elements,f=this.elements,h=s[0],d=s[4],x=s[8],m=s[12],_=s[1],g=s[5],v=s[9],M=s[13],T=s[2],C=s[6],y=s[10],S=s[14],U=s[3],D=s[7],L=s[11],H=s[15],O=u[0],P=u[4],q=u[8],w=u[12],R=u[1],G=u[5],et=u[9],lt=u[13],mt=u[2],ct=u[6],j=u[10],rt=u[14],K=u[3],gt=u[7],_t=u[11],kt=u[15];return f[0]=h*O+d*R+x*mt+m*K,f[4]=h*P+d*G+x*ct+m*gt,f[8]=h*q+d*et+x*j+m*_t,f[12]=h*w+d*lt+x*rt+m*kt,f[1]=_*O+g*R+v*mt+M*K,f[5]=_*P+g*G+v*ct+M*gt,f[9]=_*q+g*et+v*j+M*_t,f[13]=_*w+g*lt+v*rt+M*kt,f[2]=T*O+C*R+y*mt+S*K,f[6]=T*P+C*G+y*ct+S*gt,f[10]=T*q+C*et+y*j+S*_t,f[14]=T*w+C*lt+y*rt+S*kt,f[3]=U*O+D*R+L*mt+H*K,f[7]=U*P+D*G+L*ct+H*gt,f[11]=U*q+D*et+L*j+H*_t,f[15]=U*w+D*lt+L*rt+H*kt,this}multiplyScalar(n){const a=this.elements;return a[0]*=n,a[4]*=n,a[8]*=n,a[12]*=n,a[1]*=n,a[5]*=n,a[9]*=n,a[13]*=n,a[2]*=n,a[6]*=n,a[10]*=n,a[14]*=n,a[3]*=n,a[7]*=n,a[11]*=n,a[15]*=n,this}determinant(){const n=this.elements,a=n[0],s=n[4],u=n[8],f=n[12],h=n[1],d=n[5],x=n[9],m=n[13],_=n[2],g=n[6],v=n[10],M=n[14],T=n[3],C=n[7],y=n[11],S=n[15];return T*(+f*x*g-u*m*g-f*d*v+s*m*v+u*d*M-s*x*M)+C*(+a*x*M-a*m*v+f*h*v-u*h*M+u*m*_-f*x*_)+y*(+a*m*g-a*d*M-f*h*g+s*h*M+f*d*_-s*m*_)+S*(-u*d*_-a*x*g+a*d*v+u*h*g-s*h*v+s*x*_)}transpose(){const n=this.elements;let a;return a=n[1],n[1]=n[4],n[4]=a,a=n[2],n[2]=n[8],n[8]=a,a=n[6],n[6]=n[9],n[9]=a,a=n[3],n[3]=n[12],n[12]=a,a=n[7],n[7]=n[13],n[13]=a,a=n[11],n[11]=n[14],n[14]=a,this}setPosition(n,a,s){const u=this.elements;return n.isVector3?(u[12]=n.x,u[13]=n.y,u[14]=n.z):(u[12]=n,u[13]=a,u[14]=s),this}invert(){const n=this.elements,a=n[0],s=n[1],u=n[2],f=n[3],h=n[4],d=n[5],x=n[6],m=n[7],_=n[8],g=n[9],v=n[10],M=n[11],T=n[12],C=n[13],y=n[14],S=n[15],U=g*y*m-C*v*m+C*x*M-d*y*M-g*x*S+d*v*S,D=T*v*m-_*y*m-T*x*M+h*y*M+_*x*S-h*v*S,L=_*C*m-T*g*m+T*d*M-h*C*M-_*d*S+h*g*S,H=T*g*x-_*C*x-T*d*v+h*C*v+_*d*y-h*g*y,O=a*U+s*D+u*L+f*H;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/O;return n[0]=U*P,n[1]=(C*v*f-g*y*f-C*u*M+s*y*M+g*u*S-s*v*S)*P,n[2]=(d*y*f-C*x*f+C*u*m-s*y*m-d*u*S+s*x*S)*P,n[3]=(g*x*f-d*v*f-g*u*m+s*v*m+d*u*M-s*x*M)*P,n[4]=D*P,n[5]=(_*y*f-T*v*f+T*u*M-a*y*M-_*u*S+a*v*S)*P,n[6]=(T*x*f-h*y*f-T*u*m+a*y*m+h*u*S-a*x*S)*P,n[7]=(h*v*f-_*x*f+_*u*m-a*v*m-h*u*M+a*x*M)*P,n[8]=L*P,n[9]=(T*g*f-_*C*f-T*s*M+a*C*M+_*s*S-a*g*S)*P,n[10]=(h*C*f-T*d*f+T*s*m-a*C*m-h*s*S+a*d*S)*P,n[11]=(_*d*f-h*g*f-_*s*m+a*g*m+h*s*M-a*d*M)*P,n[12]=H*P,n[13]=(_*C*u-T*g*u+T*s*v-a*C*v-_*s*y+a*g*y)*P,n[14]=(T*d*u-h*C*u-T*s*x+a*C*x+h*s*y-a*d*y)*P,n[15]=(h*g*u-_*d*u+_*s*x-a*g*x-h*s*v+a*d*v)*P,this}scale(n){const a=this.elements,s=n.x,u=n.y,f=n.z;return a[0]*=s,a[4]*=u,a[8]*=f,a[1]*=s,a[5]*=u,a[9]*=f,a[2]*=s,a[6]*=u,a[10]*=f,a[3]*=s,a[7]*=u,a[11]*=f,this}getMaxScaleOnAxis(){const n=this.elements,a=n[0]*n[0]+n[1]*n[1]+n[2]*n[2],s=n[4]*n[4]+n[5]*n[5]+n[6]*n[6],u=n[8]*n[8]+n[9]*n[9]+n[10]*n[10];return Math.sqrt(Math.max(a,s,u))}makeTranslation(n,a,s){return n.isVector3?this.set(1,0,0,n.x,0,1,0,n.y,0,0,1,n.z,0,0,0,1):this.set(1,0,0,n,0,1,0,a,0,0,1,s,0,0,0,1),this}makeRotationX(n){const a=Math.cos(n),s=Math.sin(n);return this.set(1,0,0,0,0,a,-s,0,0,s,a,0,0,0,0,1),this}makeRotationY(n){const a=Math.cos(n),s=Math.sin(n);return this.set(a,0,s,0,0,1,0,0,-s,0,a,0,0,0,0,1),this}makeRotationZ(n){const a=Math.cos(n),s=Math.sin(n);return this.set(a,-s,0,0,s,a,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(n,a){const s=Math.cos(a),u=Math.sin(a),f=1-s,h=n.x,d=n.y,x=n.z,m=f*h,_=f*d;return this.set(m*h+s,m*d-u*x,m*x+u*d,0,m*d+u*x,_*d+s,_*x-u*h,0,m*x-u*d,_*x+u*h,f*x*x+s,0,0,0,0,1),this}makeScale(n,a,s){return this.set(n,0,0,0,0,a,0,0,0,0,s,0,0,0,0,1),this}makeShear(n,a,s,u,f,h){return this.set(1,s,f,0,n,1,h,0,a,u,1,0,0,0,0,1),this}compose(n,a,s){const u=this.elements,f=a._x,h=a._y,d=a._z,x=a._w,m=f+f,_=h+h,g=d+d,v=f*m,M=f*_,T=f*g,C=h*_,y=h*g,S=d*g,U=x*m,D=x*_,L=x*g,H=s.x,O=s.y,P=s.z;return u[0]=(1-(C+S))*H,u[1]=(M+L)*H,u[2]=(T-D)*H,u[3]=0,u[4]=(M-L)*O,u[5]=(1-(v+S))*O,u[6]=(y+U)*O,u[7]=0,u[8]=(T+D)*P,u[9]=(y-U)*P,u[10]=(1-(v+C))*P,u[11]=0,u[12]=n.x,u[13]=n.y,u[14]=n.z,u[15]=1,this}decompose(n,a,s){const u=this.elements;let f=Bs.set(u[0],u[1],u[2]).length();const h=Bs.set(u[4],u[5],u[6]).length(),d=Bs.set(u[8],u[9],u[10]).length();this.determinant()<0&&(f=-f),n.x=u[12],n.y=u[13],n.z=u[14],Ci.copy(this);const m=1/f,_=1/h,g=1/d;return Ci.elements[0]*=m,Ci.elements[1]*=m,Ci.elements[2]*=m,Ci.elements[4]*=_,Ci.elements[5]*=_,Ci.elements[6]*=_,Ci.elements[8]*=g,Ci.elements[9]*=g,Ci.elements[10]*=g,a.setFromRotationMatrix(Ci),s.x=f,s.y=h,s.z=d,this}makePerspective(n,a,s,u,f,h,d=Wi,x=!1){const m=this.elements,_=2*f/(a-n),g=2*f/(s-u),v=(a+n)/(a-n),M=(s+u)/(s-u);let T,C;if(x)T=f/(h-f),C=h*f/(h-f);else if(d===Wi)T=-(h+f)/(h-f),C=-2*h*f/(h-f);else if(d===mc)T=-h/(h-f),C=-h*f/(h-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return m[0]=_,m[4]=0,m[8]=v,m[12]=0,m[1]=0,m[5]=g,m[9]=M,m[13]=0,m[2]=0,m[6]=0,m[10]=T,m[14]=C,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(n,a,s,u,f,h,d=Wi,x=!1){const m=this.elements,_=2/(a-n),g=2/(s-u),v=-(a+n)/(a-n),M=-(s+u)/(s-u);let T,C;if(x)T=1/(h-f),C=h/(h-f);else if(d===Wi)T=-2/(h-f),C=-(h+f)/(h-f);else if(d===mc)T=-1/(h-f),C=-f/(h-f);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return m[0]=_,m[4]=0,m[8]=0,m[12]=v,m[1]=0,m[5]=g,m[9]=0,m[13]=M,m[2]=0,m[6]=0,m[10]=T,m[14]=C,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(n){const a=this.elements,s=n.elements;for(let u=0;u<16;u++)if(a[u]!==s[u])return!1;return!0}fromArray(n,a=0){for(let s=0;s<16;s++)this.elements[s]=n[s+a];return this}toArray(n=[],a=0){const s=this.elements;return n[a]=s[0],n[a+1]=s[1],n[a+2]=s[2],n[a+3]=s[3],n[a+4]=s[4],n[a+5]=s[5],n[a+6]=s[6],n[a+7]=s[7],n[a+8]=s[8],n[a+9]=s[9],n[a+10]=s[10],n[a+11]=s[11],n[a+12]=s[12],n[a+13]=s[13],n[a+14]=s[14],n[a+15]=s[15],n}}const Bs=new ot,Ci=new pn,fb=new ot(0,0,0),hb=new ot(1,1,1),ar=new ot,Wu=new ot,ai=new ot,r_=new pn,s_=new hl;class Zi{constructor(n=0,a=0,s=0,u=Zi.DEFAULT_ORDER){this.isEuler=!0,this._x=n,this._y=a,this._z=s,this._order=u}get x(){return this._x}set x(n){this._x=n,this._onChangeCallback()}get y(){return this._y}set y(n){this._y=n,this._onChangeCallback()}get z(){return this._z}set z(n){this._z=n,this._onChangeCallback()}get order(){return this._order}set order(n){this._order=n,this._onChangeCallback()}set(n,a,s,u=this._order){return this._x=n,this._y=a,this._z=s,this._order=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(n){return this._x=n._x,this._y=n._y,this._z=n._z,this._order=n._order,this._onChangeCallback(),this}setFromRotationMatrix(n,a=this._order,s=!0){const u=n.elements,f=u[0],h=u[4],d=u[8],x=u[1],m=u[5],_=u[9],g=u[2],v=u[6],M=u[10];switch(a){case"XYZ":this._y=Math.asin(Ae(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-_,M),this._z=Math.atan2(-h,f)):(this._x=Math.atan2(v,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Ae(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(d,M),this._z=Math.atan2(x,m)):(this._y=Math.atan2(-g,f),this._z=0);break;case"ZXY":this._x=Math.asin(Ae(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-g,M),this._z=Math.atan2(-h,m)):(this._y=0,this._z=Math.atan2(x,f));break;case"ZYX":this._y=Math.asin(-Ae(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(v,M),this._z=Math.atan2(x,f)):(this._x=0,this._z=Math.atan2(-h,m));break;case"YZX":this._z=Math.asin(Ae(x,-1,1)),Math.abs(x)<.9999999?(this._x=Math.atan2(-_,m),this._y=Math.atan2(-g,f)):(this._x=0,this._y=Math.atan2(d,M));break;case"XZY":this._z=Math.asin(-Ae(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(v,m),this._y=Math.atan2(d,f)):(this._x=Math.atan2(-_,M),this._y=0);break;default:pe("Euler: .setFromRotationMatrix() encountered an unknown order: "+a)}return this._order=a,s===!0&&this._onChangeCallback(),this}setFromQuaternion(n,a,s){return r_.makeRotationFromQuaternion(n),this.setFromRotationMatrix(r_,a,s)}setFromVector3(n,a=this._order){return this.set(n.x,n.y,n.z,a)}reorder(n){return s_.setFromEuler(this),this.setFromQuaternion(s_,n)}equals(n){return n._x===this._x&&n._y===this._y&&n._z===this._z&&n._order===this._order}fromArray(n){return this._x=n[0],this._y=n[1],this._z=n[2],n[3]!==void 0&&(this._order=n[3]),this._onChangeCallback(),this}toArray(n=[],a=0){return n[a]=this._x,n[a+1]=this._y,n[a+2]=this._z,n[a+3]=this._order,n}_onChange(n){return this._onChangeCallback=n,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Zi.DEFAULT_ORDER="XYZ";class rv{constructor(){this.mask=1}set(n){this.mask=(1<<n|0)>>>0}enable(n){this.mask|=1<<n|0}enableAll(){this.mask=-1}toggle(n){this.mask^=1<<n|0}disable(n){this.mask&=~(1<<n|0)}disableAll(){this.mask=0}test(n){return(this.mask&n.mask)!==0}isEnabled(n){return(this.mask&(1<<n|0))!==0}}let db=0;const o_=new ot,Fs=new hl,pa=new pn,ju=new ot,el=new ot,pb=new ot,mb=new hl,l_=new ot(1,0,0),u_=new ot(0,1,0),c_=new ot(0,0,1),f_={type:"added"},xb={type:"removed"},Hs={type:"childadded",child:null},hd={type:"childremoved",child:null};class Zn extends eo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:db++}),this.uuid=fl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Zn.DEFAULT_UP.clone();const n=new ot,a=new Zi,s=new hl,u=new ot(1,1,1);function f(){s.setFromEuler(a,!1)}function h(){a.setFromQuaternion(s,void 0,!1)}a._onChange(f),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:n},rotation:{configurable:!0,enumerable:!0,value:a},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:u},modelViewMatrix:{value:new pn},normalMatrix:{value:new me}}),this.matrix=new pn,this.matrixWorld=new pn,this.matrixAutoUpdate=Zn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Zn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new rv,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(n){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(n),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(n){return this.quaternion.premultiply(n),this}setRotationFromAxisAngle(n,a){this.quaternion.setFromAxisAngle(n,a)}setRotationFromEuler(n){this.quaternion.setFromEuler(n,!0)}setRotationFromMatrix(n){this.quaternion.setFromRotationMatrix(n)}setRotationFromQuaternion(n){this.quaternion.copy(n)}rotateOnAxis(n,a){return Fs.setFromAxisAngle(n,a),this.quaternion.multiply(Fs),this}rotateOnWorldAxis(n,a){return Fs.setFromAxisAngle(n,a),this.quaternion.premultiply(Fs),this}rotateX(n){return this.rotateOnAxis(l_,n)}rotateY(n){return this.rotateOnAxis(u_,n)}rotateZ(n){return this.rotateOnAxis(c_,n)}translateOnAxis(n,a){return o_.copy(n).applyQuaternion(this.quaternion),this.position.add(o_.multiplyScalar(a)),this}translateX(n){return this.translateOnAxis(l_,n)}translateY(n){return this.translateOnAxis(u_,n)}translateZ(n){return this.translateOnAxis(c_,n)}localToWorld(n){return this.updateWorldMatrix(!0,!1),n.applyMatrix4(this.matrixWorld)}worldToLocal(n){return this.updateWorldMatrix(!0,!1),n.applyMatrix4(pa.copy(this.matrixWorld).invert())}lookAt(n,a,s){n.isVector3?ju.copy(n):ju.set(n,a,s);const u=this.parent;this.updateWorldMatrix(!0,!1),el.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pa.lookAt(el,ju,this.up):pa.lookAt(ju,el,this.up),this.quaternion.setFromRotationMatrix(pa),u&&(pa.extractRotation(u.matrixWorld),Fs.setFromRotationMatrix(pa),this.quaternion.premultiply(Fs.invert()))}add(n){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.add(arguments[a]);return this}return n===this?(sn("Object3D.add: object can't be added as a child of itself.",n),this):(n&&n.isObject3D?(n.removeFromParent(),n.parent=this,this.children.push(n),n.dispatchEvent(f_),Hs.child=n,this.dispatchEvent(Hs),Hs.child=null):sn("Object3D.add: object not an instance of THREE.Object3D.",n),this)}remove(n){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const a=this.children.indexOf(n);return a!==-1&&(n.parent=null,this.children.splice(a,1),n.dispatchEvent(xb),hd.child=n,this.dispatchEvent(hd),hd.child=null),this}removeFromParent(){const n=this.parent;return n!==null&&n.remove(this),this}clear(){return this.remove(...this.children)}attach(n){return this.updateWorldMatrix(!0,!1),pa.copy(this.matrixWorld).invert(),n.parent!==null&&(n.parent.updateWorldMatrix(!0,!1),pa.multiply(n.parent.matrixWorld)),n.applyMatrix4(pa),n.removeFromParent(),n.parent=this,this.children.push(n),n.updateWorldMatrix(!1,!0),n.dispatchEvent(f_),Hs.child=n,this.dispatchEvent(Hs),Hs.child=null,this}getObjectById(n){return this.getObjectByProperty("id",n)}getObjectByName(n){return this.getObjectByProperty("name",n)}getObjectByProperty(n,a){if(this[n]===a)return this;for(let s=0,u=this.children.length;s<u;s++){const h=this.children[s].getObjectByProperty(n,a);if(h!==void 0)return h}}getObjectsByProperty(n,a,s=[]){this[n]===a&&s.push(this);const u=this.children;for(let f=0,h=u.length;f<h;f++)u[f].getObjectsByProperty(n,a,s);return s}getWorldPosition(n){return this.updateWorldMatrix(!0,!1),n.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(n){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(el,n,pb),n}getWorldScale(n){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(el,mb,n),n}getWorldDirection(n){this.updateWorldMatrix(!0,!1);const a=this.matrixWorld.elements;return n.set(a[8],a[9],a[10]).normalize()}raycast(){}traverse(n){n(this);const a=this.children;for(let s=0,u=a.length;s<u;s++)a[s].traverse(n)}traverseVisible(n){if(this.visible===!1)return;n(this);const a=this.children;for(let s=0,u=a.length;s<u;s++)a[s].traverseVisible(n)}traverseAncestors(n){const a=this.parent;a!==null&&(n(a),a.traverseAncestors(n))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(n){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0);const a=this.children;for(let s=0,u=a.length;s<u;s++)a[s].updateMatrixWorld(n)}updateWorldMatrix(n,a){const s=this.parent;if(n===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),a===!0){const u=this.children;for(let f=0,h=u.length;f<h;f++)u[f].updateWorldMatrix(!1,!0)}}toJSON(n){const a=n===void 0||typeof n=="string",s={};a&&(n={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const u={};u.uuid=this.uuid,u.type=this.type,this.name!==""&&(u.name=this.name),this.castShadow===!0&&(u.castShadow=!0),this.receiveShadow===!0&&(u.receiveShadow=!0),this.visible===!1&&(u.visible=!1),this.frustumCulled===!1&&(u.frustumCulled=!1),this.renderOrder!==0&&(u.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(u.userData=this.userData),u.layers=this.layers.mask,u.matrix=this.matrix.toArray(),u.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(u.matrixAutoUpdate=!1),this.isInstancedMesh&&(u.type="InstancedMesh",u.count=this.count,u.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(u.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(u.type="BatchedMesh",u.perObjectFrustumCulled=this.perObjectFrustumCulled,u.sortObjects=this.sortObjects,u.drawRanges=this._drawRanges,u.reservedRanges=this._reservedRanges,u.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),u.instanceInfo=this._instanceInfo.map(d=>({...d})),u.availableInstanceIds=this._availableInstanceIds.slice(),u.availableGeometryIds=this._availableGeometryIds.slice(),u.nextIndexStart=this._nextIndexStart,u.nextVertexStart=this._nextVertexStart,u.geometryCount=this._geometryCount,u.maxInstanceCount=this._maxInstanceCount,u.maxVertexCount=this._maxVertexCount,u.maxIndexCount=this._maxIndexCount,u.geometryInitialized=this._geometryInitialized,u.matricesTexture=this._matricesTexture.toJSON(n),u.indirectTexture=this._indirectTexture.toJSON(n),this._colorsTexture!==null&&(u.colorsTexture=this._colorsTexture.toJSON(n)),this.boundingSphere!==null&&(u.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(u.boundingBox=this.boundingBox.toJSON()));function f(d,x){return d[x.uuid]===void 0&&(d[x.uuid]=x.toJSON(n)),x.uuid}if(this.isScene)this.background&&(this.background.isColor?u.background=this.background.toJSON():this.background.isTexture&&(u.background=this.background.toJSON(n).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(u.environment=this.environment.toJSON(n).uuid);else if(this.isMesh||this.isLine||this.isPoints){u.geometry=f(n.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const x=d.shapes;if(Array.isArray(x))for(let m=0,_=x.length;m<_;m++){const g=x[m];f(n.shapes,g)}else f(n.shapes,x)}}if(this.isSkinnedMesh&&(u.bindMode=this.bindMode,u.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(n.skeletons,this.skeleton),u.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let x=0,m=this.material.length;x<m;x++)d.push(f(n.materials,this.material[x]));u.material=d}else u.material=f(n.materials,this.material);if(this.children.length>0){u.children=[];for(let d=0;d<this.children.length;d++)u.children.push(this.children[d].toJSON(n).object)}if(this.animations.length>0){u.animations=[];for(let d=0;d<this.animations.length;d++){const x=this.animations[d];u.animations.push(f(n.animations,x))}}if(a){const d=h(n.geometries),x=h(n.materials),m=h(n.textures),_=h(n.images),g=h(n.shapes),v=h(n.skeletons),M=h(n.animations),T=h(n.nodes);d.length>0&&(s.geometries=d),x.length>0&&(s.materials=x),m.length>0&&(s.textures=m),_.length>0&&(s.images=_),g.length>0&&(s.shapes=g),v.length>0&&(s.skeletons=v),M.length>0&&(s.animations=M),T.length>0&&(s.nodes=T)}return s.object=u,s;function h(d){const x=[];for(const m in d){const _=d[m];delete _.metadata,x.push(_)}return x}}clone(n){return new this.constructor().copy(this,n)}copy(n,a=!0){if(this.name=n.name,this.up.copy(n.up),this.position.copy(n.position),this.rotation.order=n.rotation.order,this.quaternion.copy(n.quaternion),this.scale.copy(n.scale),this.matrix.copy(n.matrix),this.matrixWorld.copy(n.matrixWorld),this.matrixAutoUpdate=n.matrixAutoUpdate,this.matrixWorldAutoUpdate=n.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=n.matrixWorldNeedsUpdate,this.layers.mask=n.layers.mask,this.visible=n.visible,this.castShadow=n.castShadow,this.receiveShadow=n.receiveShadow,this.frustumCulled=n.frustumCulled,this.renderOrder=n.renderOrder,this.animations=n.animations.slice(),this.userData=JSON.parse(JSON.stringify(n.userData)),a===!0)for(let s=0;s<n.children.length;s++){const u=n.children[s];this.add(u.clone())}return this}}Zn.DEFAULT_UP=new ot(0,1,0);Zn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Zn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const wi=new ot,ma=new ot,dd=new ot,xa=new ot,Vs=new ot,Gs=new ot,h_=new ot,pd=new ot,md=new ot,xd=new ot,gd=new on,_d=new on,vd=new on;class Di{constructor(n=new ot,a=new ot,s=new ot){this.a=n,this.b=a,this.c=s}static getNormal(n,a,s,u){u.subVectors(s,a),wi.subVectors(n,a),u.cross(wi);const f=u.lengthSq();return f>0?u.multiplyScalar(1/Math.sqrt(f)):u.set(0,0,0)}static getBarycoord(n,a,s,u,f){wi.subVectors(u,a),ma.subVectors(s,a),dd.subVectors(n,a);const h=wi.dot(wi),d=wi.dot(ma),x=wi.dot(dd),m=ma.dot(ma),_=ma.dot(dd),g=h*m-d*d;if(g===0)return f.set(0,0,0),null;const v=1/g,M=(m*x-d*_)*v,T=(h*_-d*x)*v;return f.set(1-M-T,T,M)}static containsPoint(n,a,s,u){return this.getBarycoord(n,a,s,u,xa)===null?!1:xa.x>=0&&xa.y>=0&&xa.x+xa.y<=1}static getInterpolation(n,a,s,u,f,h,d,x){return this.getBarycoord(n,a,s,u,xa)===null?(x.x=0,x.y=0,"z"in x&&(x.z=0),"w"in x&&(x.w=0),null):(x.setScalar(0),x.addScaledVector(f,xa.x),x.addScaledVector(h,xa.y),x.addScaledVector(d,xa.z),x)}static getInterpolatedAttribute(n,a,s,u,f,h){return gd.setScalar(0),_d.setScalar(0),vd.setScalar(0),gd.fromBufferAttribute(n,a),_d.fromBufferAttribute(n,s),vd.fromBufferAttribute(n,u),h.setScalar(0),h.addScaledVector(gd,f.x),h.addScaledVector(_d,f.y),h.addScaledVector(vd,f.z),h}static isFrontFacing(n,a,s,u){return wi.subVectors(s,a),ma.subVectors(n,a),wi.cross(ma).dot(u)<0}set(n,a,s){return this.a.copy(n),this.b.copy(a),this.c.copy(s),this}setFromPointsAndIndices(n,a,s,u){return this.a.copy(n[a]),this.b.copy(n[s]),this.c.copy(n[u]),this}setFromAttributeAndIndices(n,a,s,u){return this.a.fromBufferAttribute(n,a),this.b.fromBufferAttribute(n,s),this.c.fromBufferAttribute(n,u),this}clone(){return new this.constructor().copy(this)}copy(n){return this.a.copy(n.a),this.b.copy(n.b),this.c.copy(n.c),this}getArea(){return wi.subVectors(this.c,this.b),ma.subVectors(this.a,this.b),wi.cross(ma).length()*.5}getMidpoint(n){return n.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(n){return Di.getNormal(this.a,this.b,this.c,n)}getPlane(n){return n.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(n,a){return Di.getBarycoord(n,this.a,this.b,this.c,a)}getInterpolation(n,a,s,u,f){return Di.getInterpolation(n,this.a,this.b,this.c,a,s,u,f)}containsPoint(n){return Di.containsPoint(n,this.a,this.b,this.c)}isFrontFacing(n){return Di.isFrontFacing(this.a,this.b,this.c,n)}intersectsBox(n){return n.intersectsTriangle(this)}closestPointToPoint(n,a){const s=this.a,u=this.b,f=this.c;let h,d;Vs.subVectors(u,s),Gs.subVectors(f,s),pd.subVectors(n,s);const x=Vs.dot(pd),m=Gs.dot(pd);if(x<=0&&m<=0)return a.copy(s);md.subVectors(n,u);const _=Vs.dot(md),g=Gs.dot(md);if(_>=0&&g<=_)return a.copy(u);const v=x*g-_*m;if(v<=0&&x>=0&&_<=0)return h=x/(x-_),a.copy(s).addScaledVector(Vs,h);xd.subVectors(n,f);const M=Vs.dot(xd),T=Gs.dot(xd);if(T>=0&&M<=T)return a.copy(f);const C=M*m-x*T;if(C<=0&&m>=0&&T<=0)return d=m/(m-T),a.copy(s).addScaledVector(Gs,d);const y=_*T-M*g;if(y<=0&&g-_>=0&&M-T>=0)return h_.subVectors(f,u),d=(g-_)/(g-_+(M-T)),a.copy(u).addScaledVector(h_,d);const S=1/(y+C+v);return h=C*S,d=v*S,a.copy(s).addScaledVector(Vs,h).addScaledVector(Gs,d)}equals(n){return n.a.equals(this.a)&&n.b.equals(this.b)&&n.c.equals(this.c)}}const sv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rr={h:0,s:0,l:0},Zu={h:0,s:0,l:0};function Sd(o,n,a){return a<0&&(a+=1),a>1&&(a-=1),a<1/6?o+(n-o)*6*a:a<1/2?n:a<2/3?o+(n-o)*6*(2/3-a):o}class Ue{constructor(n,a,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(n,a,s)}set(n,a,s){if(a===void 0&&s===void 0){const u=n;u&&u.isColor?this.copy(u):typeof u=="number"?this.setHex(u):typeof u=="string"&&this.setStyle(u)}else this.setRGB(n,a,s);return this}setScalar(n){return this.r=n,this.g=n,this.b=n,this}setHex(n,a=_i){return n=Math.floor(n),this.r=(n>>16&255)/255,this.g=(n>>8&255)/255,this.b=(n&255)/255,Oe.colorSpaceToWorking(this,a),this}setRGB(n,a,s,u=Oe.workingColorSpace){return this.r=n,this.g=a,this.b=s,Oe.colorSpaceToWorking(this,u),this}setHSL(n,a,s,u=Oe.workingColorSpace){if(n=ib(n,1),a=Ae(a,0,1),s=Ae(s,0,1),a===0)this.r=this.g=this.b=s;else{const f=s<=.5?s*(1+a):s+a-s*a,h=2*s-f;this.r=Sd(h,f,n+1/3),this.g=Sd(h,f,n),this.b=Sd(h,f,n-1/3)}return Oe.colorSpaceToWorking(this,u),this}setStyle(n,a=_i){function s(f){f!==void 0&&parseFloat(f)<1&&pe("Color: Alpha component of "+n+" will be ignored.")}let u;if(u=/^(\w+)\(([^\)]*)\)/.exec(n)){let f;const h=u[1],d=u[2];switch(h){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,a);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,a);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,a);break;default:pe("Color: Unknown color model "+n)}}else if(u=/^\#([A-Fa-f\d]+)$/.exec(n)){const f=u[1],h=f.length;if(h===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,a);if(h===6)return this.setHex(parseInt(f,16),a);pe("Color: Invalid hex color "+n)}else if(n&&n.length>0)return this.setColorName(n,a);return this}setColorName(n,a=_i){const s=sv[n.toLowerCase()];return s!==void 0?this.setHex(s,a):pe("Color: Unknown color "+n),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(n){return this.r=n.r,this.g=n.g,this.b=n.b,this}copySRGBToLinear(n){return this.r=ba(n.r),this.g=ba(n.g),this.b=ba(n.b),this}copyLinearToSRGB(n){return this.r=js(n.r),this.g=js(n.g),this.b=js(n.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(n=_i){return Oe.workingToColorSpace(Ln.copy(this),n),Math.round(Ae(Ln.r*255,0,255))*65536+Math.round(Ae(Ln.g*255,0,255))*256+Math.round(Ae(Ln.b*255,0,255))}getHexString(n=_i){return("000000"+this.getHex(n).toString(16)).slice(-6)}getHSL(n,a=Oe.workingColorSpace){Oe.workingToColorSpace(Ln.copy(this),a);const s=Ln.r,u=Ln.g,f=Ln.b,h=Math.max(s,u,f),d=Math.min(s,u,f);let x,m;const _=(d+h)/2;if(d===h)x=0,m=0;else{const g=h-d;switch(m=_<=.5?g/(h+d):g/(2-h-d),h){case s:x=(u-f)/g+(u<f?6:0);break;case u:x=(f-s)/g+2;break;case f:x=(s-u)/g+4;break}x/=6}return n.h=x,n.s=m,n.l=_,n}getRGB(n,a=Oe.workingColorSpace){return Oe.workingToColorSpace(Ln.copy(this),a),n.r=Ln.r,n.g=Ln.g,n.b=Ln.b,n}getStyle(n=_i){Oe.workingToColorSpace(Ln.copy(this),n);const a=Ln.r,s=Ln.g,u=Ln.b;return n!==_i?`color(${n} ${a.toFixed(3)} ${s.toFixed(3)} ${u.toFixed(3)})`:`rgb(${Math.round(a*255)},${Math.round(s*255)},${Math.round(u*255)})`}offsetHSL(n,a,s){return this.getHSL(rr),this.setHSL(rr.h+n,rr.s+a,rr.l+s)}add(n){return this.r+=n.r,this.g+=n.g,this.b+=n.b,this}addColors(n,a){return this.r=n.r+a.r,this.g=n.g+a.g,this.b=n.b+a.b,this}addScalar(n){return this.r+=n,this.g+=n,this.b+=n,this}sub(n){return this.r=Math.max(0,this.r-n.r),this.g=Math.max(0,this.g-n.g),this.b=Math.max(0,this.b-n.b),this}multiply(n){return this.r*=n.r,this.g*=n.g,this.b*=n.b,this}multiplyScalar(n){return this.r*=n,this.g*=n,this.b*=n,this}lerp(n,a){return this.r+=(n.r-this.r)*a,this.g+=(n.g-this.g)*a,this.b+=(n.b-this.b)*a,this}lerpColors(n,a,s){return this.r=n.r+(a.r-n.r)*s,this.g=n.g+(a.g-n.g)*s,this.b=n.b+(a.b-n.b)*s,this}lerpHSL(n,a){this.getHSL(rr),n.getHSL(Zu);const s=nd(rr.h,Zu.h,a),u=nd(rr.s,Zu.s,a),f=nd(rr.l,Zu.l,a);return this.setHSL(s,u,f),this}setFromVector3(n){return this.r=n.x,this.g=n.y,this.b=n.z,this}applyMatrix3(n){const a=this.r,s=this.g,u=this.b,f=n.elements;return this.r=f[0]*a+f[3]*s+f[6]*u,this.g=f[1]*a+f[4]*s+f[7]*u,this.b=f[2]*a+f[5]*s+f[8]*u,this}equals(n){return n.r===this.r&&n.g===this.g&&n.b===this.b}fromArray(n,a=0){return this.r=n[a],this.g=n[a+1],this.b=n[a+2],this}toArray(n=[],a=0){return n[a]=this.r,n[a+1]=this.g,n[a+2]=this.b,n}fromBufferAttribute(n,a){return this.r=n.getX(a),this.g=n.getY(a),this.b=n.getZ(a),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ln=new Ue;Ue.NAMES=sv;let gb=0;class no extends eo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gb++}),this.uuid=fl(),this.name="",this.type="Material",this.blending=Ws,this.side=cr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dd,this.blendDst=Ud,this.blendEquation=Gr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=Zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ls,this.stencilZFail=Ls,this.stencilZPass=Ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(n){this._alphaTest>0!=n>0&&this.version++,this._alphaTest=n}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(n){if(n!==void 0)for(const a in n){const s=n[a];if(s===void 0){pe(`Material: parameter '${a}' has value of undefined.`);continue}const u=this[a];if(u===void 0){pe(`Material: '${a}' is not a property of THREE.${this.type}.`);continue}u&&u.isColor?u.set(s):u&&u.isVector3&&s&&s.isVector3?u.copy(s):this[a]=s}}toJSON(n){const a=n===void 0||typeof n=="string";a&&(n={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(n).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(n).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(n).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(n).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(n).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(n).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(n).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(n).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(n).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(n).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(n).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(n).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(n).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(n).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(n).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(n).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(n).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(n).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(n).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(n).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(n).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(n).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(n).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(n).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(n).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(n).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==Ws&&(s.blending=this.blending),this.side!==cr&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Dd&&(s.blendSrc=this.blendSrc),this.blendDst!==Ud&&(s.blendDst=this.blendDst),this.blendEquation!==Gr&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==Zs&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qg&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ls&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Ls&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Ls&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function u(f){const h=[];for(const d in f){const x=f[d];delete x.metadata,h.push(x)}return h}if(a){const f=u(n.textures),h=u(n.images);f.length>0&&(s.textures=f),h.length>0&&(s.images=h)}return s}clone(){return new this.constructor().copy(this)}copy(n){this.name=n.name,this.blending=n.blending,this.side=n.side,this.vertexColors=n.vertexColors,this.opacity=n.opacity,this.transparent=n.transparent,this.blendSrc=n.blendSrc,this.blendDst=n.blendDst,this.blendEquation=n.blendEquation,this.blendSrcAlpha=n.blendSrcAlpha,this.blendDstAlpha=n.blendDstAlpha,this.blendEquationAlpha=n.blendEquationAlpha,this.blendColor.copy(n.blendColor),this.blendAlpha=n.blendAlpha,this.depthFunc=n.depthFunc,this.depthTest=n.depthTest,this.depthWrite=n.depthWrite,this.stencilWriteMask=n.stencilWriteMask,this.stencilFunc=n.stencilFunc,this.stencilRef=n.stencilRef,this.stencilFuncMask=n.stencilFuncMask,this.stencilFail=n.stencilFail,this.stencilZFail=n.stencilZFail,this.stencilZPass=n.stencilZPass,this.stencilWrite=n.stencilWrite;const a=n.clippingPlanes;let s=null;if(a!==null){const u=a.length;s=new Array(u);for(let f=0;f!==u;++f)s[f]=a[f].clone()}return this.clippingPlanes=s,this.clipIntersection=n.clipIntersection,this.clipShadows=n.clipShadows,this.shadowSide=n.shadowSide,this.colorWrite=n.colorWrite,this.precision=n.precision,this.polygonOffset=n.polygonOffset,this.polygonOffsetFactor=n.polygonOffsetFactor,this.polygonOffsetUnits=n.polygonOffsetUnits,this.dithering=n.dithering,this.alphaTest=n.alphaTest,this.alphaHash=n.alphaHash,this.alphaToCoverage=n.alphaToCoverage,this.premultipliedAlpha=n.premultipliedAlpha,this.forceSinglePass=n.forceSinglePass,this.visible=n.visible,this.toneMapped=n.toneMapped,this.userData=JSON.parse(JSON.stringify(n.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(n){n===!0&&this.version++}}class ov extends no{constructor(n){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zi,this.combine=k_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(n)}copy(n){return super.copy(n),this.color.copy(n.color),this.map=n.map,this.lightMap=n.lightMap,this.lightMapIntensity=n.lightMapIntensity,this.aoMap=n.aoMap,this.aoMapIntensity=n.aoMapIntensity,this.specularMap=n.specularMap,this.alphaMap=n.alphaMap,this.envMap=n.envMap,this.envMapRotation.copy(n.envMapRotation),this.combine=n.combine,this.reflectivity=n.reflectivity,this.refractionRatio=n.refractionRatio,this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this.wireframeLinecap=n.wireframeLinecap,this.wireframeLinejoin=n.wireframeLinejoin,this.fog=n.fog,this}}const dn=new ot,Ku=new Ne;let _b=0;class Ni{constructor(n,a,s=!1){if(Array.isArray(n))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_b++}),this.name="",this.array=n,this.itemSize=a,this.count=n!==void 0?n.length/a:0,this.normalized=s,this.usage=Jg,this.updateRanges=[],this.gpuType=ya,this.version=0}onUploadCallback(){}set needsUpdate(n){n===!0&&this.version++}setUsage(n){return this.usage=n,this}addUpdateRange(n,a){this.updateRanges.push({start:n,count:a})}clearUpdateRanges(){this.updateRanges.length=0}copy(n){return this.name=n.name,this.array=new n.array.constructor(n.array),this.itemSize=n.itemSize,this.count=n.count,this.normalized=n.normalized,this.usage=n.usage,this.gpuType=n.gpuType,this}copyAt(n,a,s){n*=this.itemSize,s*=a.itemSize;for(let u=0,f=this.itemSize;u<f;u++)this.array[n+u]=a.array[s+u];return this}copyArray(n){return this.array.set(n),this}applyMatrix3(n){if(this.itemSize===2)for(let a=0,s=this.count;a<s;a++)Ku.fromBufferAttribute(this,a),Ku.applyMatrix3(n),this.setXY(a,Ku.x,Ku.y);else if(this.itemSize===3)for(let a=0,s=this.count;a<s;a++)dn.fromBufferAttribute(this,a),dn.applyMatrix3(n),this.setXYZ(a,dn.x,dn.y,dn.z);return this}applyMatrix4(n){for(let a=0,s=this.count;a<s;a++)dn.fromBufferAttribute(this,a),dn.applyMatrix4(n),this.setXYZ(a,dn.x,dn.y,dn.z);return this}applyNormalMatrix(n){for(let a=0,s=this.count;a<s;a++)dn.fromBufferAttribute(this,a),dn.applyNormalMatrix(n),this.setXYZ(a,dn.x,dn.y,dn.z);return this}transformDirection(n){for(let a=0,s=this.count;a<s;a++)dn.fromBufferAttribute(this,a),dn.transformDirection(n),this.setXYZ(a,dn.x,dn.y,dn.z);return this}set(n,a=0){return this.array.set(n,a),this}getComponent(n,a){let s=this.array[n*this.itemSize+a];return this.normalized&&(s=Jo(s,this.array)),s}setComponent(n,a,s){return this.normalized&&(s=Wn(s,this.array)),this.array[n*this.itemSize+a]=s,this}getX(n){let a=this.array[n*this.itemSize];return this.normalized&&(a=Jo(a,this.array)),a}setX(n,a){return this.normalized&&(a=Wn(a,this.array)),this.array[n*this.itemSize]=a,this}getY(n){let a=this.array[n*this.itemSize+1];return this.normalized&&(a=Jo(a,this.array)),a}setY(n,a){return this.normalized&&(a=Wn(a,this.array)),this.array[n*this.itemSize+1]=a,this}getZ(n){let a=this.array[n*this.itemSize+2];return this.normalized&&(a=Jo(a,this.array)),a}setZ(n,a){return this.normalized&&(a=Wn(a,this.array)),this.array[n*this.itemSize+2]=a,this}getW(n){let a=this.array[n*this.itemSize+3];return this.normalized&&(a=Jo(a,this.array)),a}setW(n,a){return this.normalized&&(a=Wn(a,this.array)),this.array[n*this.itemSize+3]=a,this}setXY(n,a,s){return n*=this.itemSize,this.normalized&&(a=Wn(a,this.array),s=Wn(s,this.array)),this.array[n+0]=a,this.array[n+1]=s,this}setXYZ(n,a,s,u){return n*=this.itemSize,this.normalized&&(a=Wn(a,this.array),s=Wn(s,this.array),u=Wn(u,this.array)),this.array[n+0]=a,this.array[n+1]=s,this.array[n+2]=u,this}setXYZW(n,a,s,u,f){return n*=this.itemSize,this.normalized&&(a=Wn(a,this.array),s=Wn(s,this.array),u=Wn(u,this.array),f=Wn(f,this.array)),this.array[n+0]=a,this.array[n+1]=s,this.array[n+2]=u,this.array[n+3]=f,this}onUpload(n){return this.onUploadCallback=n,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const n={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(n.name=this.name),this.usage!==Jg&&(n.usage=this.usage),n}}class lv extends Ni{constructor(n,a,s){super(new Uint16Array(n),a,s)}}class uv extends Ni{constructor(n,a,s){super(new Uint32Array(n),a,s)}}class ji extends Ni{constructor(n,a,s){super(new Float32Array(n),a,s)}}let vb=0;const gi=new pn,yd=new Zn,Xs=new ot,ri=new dl,nl=new dl,Mn=new ot;class Li extends eo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vb++}),this.uuid=fl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(n){return Array.isArray(n)?this.index=new(nv(n)?uv:lv)(n,1):this.index=n,this}setIndirect(n){return this.indirect=n,this}getIndirect(){return this.indirect}getAttribute(n){return this.attributes[n]}setAttribute(n,a){return this.attributes[n]=a,this}deleteAttribute(n){return delete this.attributes[n],this}hasAttribute(n){return this.attributes[n]!==void 0}addGroup(n,a,s=0){this.groups.push({start:n,count:a,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(n,a){this.drawRange.start=n,this.drawRange.count=a}applyMatrix4(n){const a=this.attributes.position;a!==void 0&&(a.applyMatrix4(n),a.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const f=new me().getNormalMatrix(n);s.applyNormalMatrix(f),s.needsUpdate=!0}const u=this.attributes.tangent;return u!==void 0&&(u.transformDirection(n),u.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(n){return gi.makeRotationFromQuaternion(n),this.applyMatrix4(gi),this}rotateX(n){return gi.makeRotationX(n),this.applyMatrix4(gi),this}rotateY(n){return gi.makeRotationY(n),this.applyMatrix4(gi),this}rotateZ(n){return gi.makeRotationZ(n),this.applyMatrix4(gi),this}translate(n,a,s){return gi.makeTranslation(n,a,s),this.applyMatrix4(gi),this}scale(n,a,s){return gi.makeScale(n,a,s),this.applyMatrix4(gi),this}lookAt(n){return yd.lookAt(n),yd.updateMatrix(),this.applyMatrix4(yd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(n){const a=this.getAttribute("position");if(a===void 0){const s=[];for(let u=0,f=n.length;u<f;u++){const h=n[u];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new ji(s,3))}else{const s=Math.min(n.length,a.count);for(let u=0;u<s;u++){const f=n[u];a.setXYZ(u,f.x,f.y,f.z||0)}n.length>a.count&&pe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),a.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dl);const n=this.attributes.position,a=this.morphAttributes.position;if(n&&n.isGLBufferAttribute){sn("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ot(-1/0,-1/0,-1/0),new ot(1/0,1/0,1/0));return}if(n!==void 0){if(this.boundingBox.setFromBufferAttribute(n),a)for(let s=0,u=a.length;s<u;s++){const f=a[s];ri.setFromBufferAttribute(f),this.morphTargetsRelative?(Mn.addVectors(this.boundingBox.min,ri.min),this.boundingBox.expandByPoint(Mn),Mn.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(Mn)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&sn('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _c);const n=this.attributes.position,a=this.morphAttributes.position;if(n&&n.isGLBufferAttribute){sn("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ot,1/0);return}if(n){const s=this.boundingSphere.center;if(ri.setFromBufferAttribute(n),a)for(let f=0,h=a.length;f<h;f++){const d=a[f];nl.setFromBufferAttribute(d),this.morphTargetsRelative?(Mn.addVectors(ri.min,nl.min),ri.expandByPoint(Mn),Mn.addVectors(ri.max,nl.max),ri.expandByPoint(Mn)):(ri.expandByPoint(nl.min),ri.expandByPoint(nl.max))}ri.getCenter(s);let u=0;for(let f=0,h=n.count;f<h;f++)Mn.fromBufferAttribute(n,f),u=Math.max(u,s.distanceToSquared(Mn));if(a)for(let f=0,h=a.length;f<h;f++){const d=a[f],x=this.morphTargetsRelative;for(let m=0,_=d.count;m<_;m++)Mn.fromBufferAttribute(d,m),x&&(Xs.fromBufferAttribute(n,m),Mn.add(Xs)),u=Math.max(u,s.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(u),isNaN(this.boundingSphere.radius)&&sn('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const n=this.index,a=this.attributes;if(n===null||a.position===void 0||a.normal===void 0||a.uv===void 0){sn("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=a.position,u=a.normal,f=a.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ni(new Float32Array(4*s.count),4));const h=this.getAttribute("tangent"),d=[],x=[];for(let q=0;q<s.count;q++)d[q]=new ot,x[q]=new ot;const m=new ot,_=new ot,g=new ot,v=new Ne,M=new Ne,T=new Ne,C=new ot,y=new ot;function S(q,w,R){m.fromBufferAttribute(s,q),_.fromBufferAttribute(s,w),g.fromBufferAttribute(s,R),v.fromBufferAttribute(f,q),M.fromBufferAttribute(f,w),T.fromBufferAttribute(f,R),_.sub(m),g.sub(m),M.sub(v),T.sub(v);const G=1/(M.x*T.y-T.x*M.y);isFinite(G)&&(C.copy(_).multiplyScalar(T.y).addScaledVector(g,-M.y).multiplyScalar(G),y.copy(g).multiplyScalar(M.x).addScaledVector(_,-T.x).multiplyScalar(G),d[q].add(C),d[w].add(C),d[R].add(C),x[q].add(y),x[w].add(y),x[R].add(y))}let U=this.groups;U.length===0&&(U=[{start:0,count:n.count}]);for(let q=0,w=U.length;q<w;++q){const R=U[q],G=R.start,et=R.count;for(let lt=G,mt=G+et;lt<mt;lt+=3)S(n.getX(lt+0),n.getX(lt+1),n.getX(lt+2))}const D=new ot,L=new ot,H=new ot,O=new ot;function P(q){H.fromBufferAttribute(u,q),O.copy(H);const w=d[q];D.copy(w),D.sub(H.multiplyScalar(H.dot(w))).normalize(),L.crossVectors(O,w);const G=L.dot(x[q])<0?-1:1;h.setXYZW(q,D.x,D.y,D.z,G)}for(let q=0,w=U.length;q<w;++q){const R=U[q],G=R.start,et=R.count;for(let lt=G,mt=G+et;lt<mt;lt+=3)P(n.getX(lt+0)),P(n.getX(lt+1)),P(n.getX(lt+2))}}computeVertexNormals(){const n=this.index,a=this.getAttribute("position");if(a!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Ni(new Float32Array(a.count*3),3),this.setAttribute("normal",s);else for(let v=0,M=s.count;v<M;v++)s.setXYZ(v,0,0,0);const u=new ot,f=new ot,h=new ot,d=new ot,x=new ot,m=new ot,_=new ot,g=new ot;if(n)for(let v=0,M=n.count;v<M;v+=3){const T=n.getX(v+0),C=n.getX(v+1),y=n.getX(v+2);u.fromBufferAttribute(a,T),f.fromBufferAttribute(a,C),h.fromBufferAttribute(a,y),_.subVectors(h,f),g.subVectors(u,f),_.cross(g),d.fromBufferAttribute(s,T),x.fromBufferAttribute(s,C),m.fromBufferAttribute(s,y),d.add(_),x.add(_),m.add(_),s.setXYZ(T,d.x,d.y,d.z),s.setXYZ(C,x.x,x.y,x.z),s.setXYZ(y,m.x,m.y,m.z)}else for(let v=0,M=a.count;v<M;v+=3)u.fromBufferAttribute(a,v+0),f.fromBufferAttribute(a,v+1),h.fromBufferAttribute(a,v+2),_.subVectors(h,f),g.subVectors(u,f),_.cross(g),s.setXYZ(v+0,_.x,_.y,_.z),s.setXYZ(v+1,_.x,_.y,_.z),s.setXYZ(v+2,_.x,_.y,_.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const n=this.attributes.normal;for(let a=0,s=n.count;a<s;a++)Mn.fromBufferAttribute(n,a),Mn.normalize(),n.setXYZ(a,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function n(d,x){const m=d.array,_=d.itemSize,g=d.normalized,v=new m.constructor(x.length*_);let M=0,T=0;for(let C=0,y=x.length;C<y;C++){d.isInterleavedBufferAttribute?M=x[C]*d.data.stride+d.offset:M=x[C]*_;for(let S=0;S<_;S++)v[T++]=m[M++]}return new Ni(v,_,g)}if(this.index===null)return pe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const a=new Li,s=this.index.array,u=this.attributes;for(const d in u){const x=u[d],m=n(x,s);a.setAttribute(d,m)}const f=this.morphAttributes;for(const d in f){const x=[],m=f[d];for(let _=0,g=m.length;_<g;_++){const v=m[_],M=n(v,s);x.push(M)}a.morphAttributes[d]=x}a.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,x=h.length;d<x;d++){const m=h[d];a.addGroup(m.start,m.count,m.materialIndex)}return a}toJSON(){const n={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),Object.keys(this.userData).length>0&&(n.userData=this.userData),this.parameters!==void 0){const x=this.parameters;for(const m in x)x[m]!==void 0&&(n[m]=x[m]);return n}n.data={attributes:{}};const a=this.index;a!==null&&(n.data.index={type:a.array.constructor.name,array:Array.prototype.slice.call(a.array)});const s=this.attributes;for(const x in s){const m=s[x];n.data.attributes[x]=m.toJSON(n.data)}const u={};let f=!1;for(const x in this.morphAttributes){const m=this.morphAttributes[x],_=[];for(let g=0,v=m.length;g<v;g++){const M=m[g];_.push(M.toJSON(n.data))}_.length>0&&(u[x]=_,f=!0)}f&&(n.data.morphAttributes=u,n.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(n.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(n.data.boundingSphere=d.toJSON()),n}clone(){return new this.constructor().copy(this)}copy(n){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const a={};this.name=n.name;const s=n.index;s!==null&&this.setIndex(s.clone());const u=n.attributes;for(const m in u){const _=u[m];this.setAttribute(m,_.clone(a))}const f=n.morphAttributes;for(const m in f){const _=[],g=f[m];for(let v=0,M=g.length;v<M;v++)_.push(g[v].clone(a));this.morphAttributes[m]=_}this.morphTargetsRelative=n.morphTargetsRelative;const h=n.groups;for(let m=0,_=h.length;m<_;m++){const g=h[m];this.addGroup(g.start,g.count,g.materialIndex)}const d=n.boundingBox;d!==null&&(this.boundingBox=d.clone());const x=n.boundingSphere;return x!==null&&(this.boundingSphere=x.clone()),this.drawRange.start=n.drawRange.start,this.drawRange.count=n.drawRange.count,this.userData=n.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const d_=new pn,Ir=new av,Qu=new _c,p_=new ot,Ju=new ot,$u=new ot,tc=new ot,Md=new ot,ec=new ot,m_=new ot,nc=new ot;class Ta extends Zn{constructor(n=new Li,a=new ov){super(),this.isMesh=!0,this.type="Mesh",this.geometry=n,this.material=a,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(n,a){return super.copy(n,a),n.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=n.morphTargetInfluences.slice()),n.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},n.morphTargetDictionary)),this.material=Array.isArray(n.material)?n.material.slice():n.material,this.geometry=n.geometry,this}updateMorphTargets(){const a=this.geometry.morphAttributes,s=Object.keys(a);if(s.length>0){const u=a[s[0]];if(u!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=u.length;f<h;f++){const d=u[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}getVertexPosition(n,a){const s=this.geometry,u=s.attributes.position,f=s.morphAttributes.position,h=s.morphTargetsRelative;a.fromBufferAttribute(u,n);const d=this.morphTargetInfluences;if(f&&d){ec.set(0,0,0);for(let x=0,m=f.length;x<m;x++){const _=d[x],g=f[x];_!==0&&(Md.fromBufferAttribute(g,n),h?ec.addScaledVector(Md,_):ec.addScaledVector(Md.sub(a),_))}a.add(ec)}return a}raycast(n,a){const s=this.geometry,u=this.material,f=this.matrixWorld;u!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),Qu.copy(s.boundingSphere),Qu.applyMatrix4(f),Ir.copy(n.ray).recast(n.near),!(Qu.containsPoint(Ir.origin)===!1&&(Ir.intersectSphere(Qu,p_)===null||Ir.origin.distanceToSquared(p_)>(n.far-n.near)**2))&&(d_.copy(f).invert(),Ir.copy(n.ray).applyMatrix4(d_),!(s.boundingBox!==null&&Ir.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(n,a,Ir)))}_computeIntersections(n,a,s){let u;const f=this.geometry,h=this.material,d=f.index,x=f.attributes.position,m=f.attributes.uv,_=f.attributes.uv1,g=f.attributes.normal,v=f.groups,M=f.drawRange;if(d!==null)if(Array.isArray(h))for(let T=0,C=v.length;T<C;T++){const y=v[T],S=h[y.materialIndex],U=Math.max(y.start,M.start),D=Math.min(d.count,Math.min(y.start+y.count,M.start+M.count));for(let L=U,H=D;L<H;L+=3){const O=d.getX(L),P=d.getX(L+1),q=d.getX(L+2);u=ic(this,S,n,s,m,_,g,O,P,q),u&&(u.faceIndex=Math.floor(L/3),u.face.materialIndex=y.materialIndex,a.push(u))}}else{const T=Math.max(0,M.start),C=Math.min(d.count,M.start+M.count);for(let y=T,S=C;y<S;y+=3){const U=d.getX(y),D=d.getX(y+1),L=d.getX(y+2);u=ic(this,h,n,s,m,_,g,U,D,L),u&&(u.faceIndex=Math.floor(y/3),a.push(u))}}else if(x!==void 0)if(Array.isArray(h))for(let T=0,C=v.length;T<C;T++){const y=v[T],S=h[y.materialIndex],U=Math.max(y.start,M.start),D=Math.min(x.count,Math.min(y.start+y.count,M.start+M.count));for(let L=U,H=D;L<H;L+=3){const O=L,P=L+1,q=L+2;u=ic(this,S,n,s,m,_,g,O,P,q),u&&(u.faceIndex=Math.floor(L/3),u.face.materialIndex=y.materialIndex,a.push(u))}}else{const T=Math.max(0,M.start),C=Math.min(x.count,M.start+M.count);for(let y=T,S=C;y<S;y+=3){const U=y,D=y+1,L=y+2;u=ic(this,h,n,s,m,_,g,U,D,L),u&&(u.faceIndex=Math.floor(y/3),a.push(u))}}}}function Sb(o,n,a,s,u,f,h,d){let x;if(n.side===jn?x=s.intersectTriangle(h,f,u,!0,d):x=s.intersectTriangle(u,f,h,n.side===cr,d),x===null)return null;nc.copy(d),nc.applyMatrix4(o.matrixWorld);const m=a.ray.origin.distanceTo(nc);return m<a.near||m>a.far?null:{distance:m,point:nc.clone(),object:o}}function ic(o,n,a,s,u,f,h,d,x,m){o.getVertexPosition(d,Ju),o.getVertexPosition(x,$u),o.getVertexPosition(m,tc);const _=Sb(o,n,a,s,Ju,$u,tc,m_);if(_){const g=new ot;Di.getBarycoord(m_,Ju,$u,tc,g),u&&(_.uv=Di.getInterpolatedAttribute(u,d,x,m,g,new Ne)),f&&(_.uv1=Di.getInterpolatedAttribute(f,d,x,m,g,new Ne)),h&&(_.normal=Di.getInterpolatedAttribute(h,d,x,m,g,new ot),_.normal.dot(s.direction)>0&&_.normal.multiplyScalar(-1));const v={a:d,b:x,c:m,normal:new ot,materialIndex:0};Di.getNormal(Ju,$u,tc,v.normal),_.face=v,_.barycoord=g}return _}class pl extends Li{constructor(n=1,a=1,s=1,u=1,f=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:n,height:a,depth:s,widthSegments:u,heightSegments:f,depthSegments:h};const d=this;u=Math.floor(u),f=Math.floor(f),h=Math.floor(h);const x=[],m=[],_=[],g=[];let v=0,M=0;T("z","y","x",-1,-1,s,a,n,h,f,0),T("z","y","x",1,-1,s,a,-n,h,f,1),T("x","z","y",1,1,n,s,a,u,h,2),T("x","z","y",1,-1,n,s,-a,u,h,3),T("x","y","z",1,-1,n,a,s,u,f,4),T("x","y","z",-1,-1,n,a,-s,u,f,5),this.setIndex(x),this.setAttribute("position",new ji(m,3)),this.setAttribute("normal",new ji(_,3)),this.setAttribute("uv",new ji(g,2));function T(C,y,S,U,D,L,H,O,P,q,w){const R=L/P,G=H/q,et=L/2,lt=H/2,mt=O/2,ct=P+1,j=q+1;let rt=0,K=0;const gt=new ot;for(let _t=0;_t<j;_t++){const kt=_t*G-lt;for(let fe=0;fe<ct;fe++){const be=fe*R-et;gt[C]=be*U,gt[y]=kt*D,gt[S]=mt,m.push(gt.x,gt.y,gt.z),gt[C]=0,gt[y]=0,gt[S]=O>0?1:-1,_.push(gt.x,gt.y,gt.z),g.push(fe/P),g.push(1-_t/q),rt+=1}}for(let _t=0;_t<q;_t++)for(let kt=0;kt<P;kt++){const fe=v+kt+ct*_t,be=v+kt+ct*(_t+1),I=v+(kt+1)+ct*(_t+1),ft=v+(kt+1)+ct*_t;x.push(fe,be,ft),x.push(be,I,ft),K+=6}d.addGroup(M,K,w),M+=K,v+=rt}}copy(n){return super.copy(n),this.parameters=Object.assign({},n.parameters),this}static fromJSON(n){return new pl(n.width,n.height,n.depth,n.widthSegments,n.heightSegments,n.depthSegments)}}function $s(o){const n={};for(const a in o){n[a]={};for(const s in o[a]){const u=o[a][s];u&&(u.isColor||u.isMatrix3||u.isMatrix4||u.isVector2||u.isVector3||u.isVector4||u.isTexture||u.isQuaternion)?u.isRenderTargetTexture?(pe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),n[a][s]=null):n[a][s]=u.clone():Array.isArray(u)?n[a][s]=u.slice():n[a][s]=u}}return n}function Fn(o){const n={};for(let a=0;a<o.length;a++){const s=$s(o[a]);for(const u in s)n[u]=s[u]}return n}function yb(o){const n=[];for(let a=0;a<o.length;a++)n.push(o[a].clone());return n}function cv(o){const n=o.getRenderTarget();return n===null?o.outputColorSpace:n.isXRRenderTarget===!0?n.texture.colorSpace:Oe.workingColorSpace}const Mb={clone:$s,merge:Fn};var bb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Eb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Aa extends no{constructor(n){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bb,this.fragmentShader=Eb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,n!==void 0&&this.setValues(n)}copy(n){return super.copy(n),this.fragmentShader=n.fragmentShader,this.vertexShader=n.vertexShader,this.uniforms=$s(n.uniforms),this.uniformsGroups=yb(n.uniformsGroups),this.defines=Object.assign({},n.defines),this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this.fog=n.fog,this.lights=n.lights,this.clipping=n.clipping,this.extensions=Object.assign({},n.extensions),this.glslVersion=n.glslVersion,this}toJSON(n){const a=super.toJSON(n);a.glslVersion=this.glslVersion,a.uniforms={};for(const u in this.uniforms){const h=this.uniforms[u].value;h&&h.isTexture?a.uniforms[u]={type:"t",value:h.toJSON(n).uuid}:h&&h.isColor?a.uniforms[u]={type:"c",value:h.getHex()}:h&&h.isVector2?a.uniforms[u]={type:"v2",value:h.toArray()}:h&&h.isVector3?a.uniforms[u]={type:"v3",value:h.toArray()}:h&&h.isVector4?a.uniforms[u]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?a.uniforms[u]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?a.uniforms[u]={type:"m4",value:h.toArray()}:a.uniforms[u]={value:h}}Object.keys(this.defines).length>0&&(a.defines=this.defines),a.vertexShader=this.vertexShader,a.fragmentShader=this.fragmentShader,a.lights=this.lights,a.clipping=this.clipping;const s={};for(const u in this.extensions)this.extensions[u]===!0&&(s[u]=!0);return Object.keys(s).length>0&&(a.extensions=s),a}}class fv extends Zn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pn,this.projectionMatrix=new pn,this.projectionMatrixInverse=new pn,this.coordinateSystem=Wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(n,a){return super.copy(n,a),this.matrixWorldInverse.copy(n.matrixWorldInverse),this.projectionMatrix.copy(n.projectionMatrix),this.projectionMatrixInverse.copy(n.projectionMatrixInverse),this.coordinateSystem=n.coordinateSystem,this}getWorldDirection(n){return super.getWorldDirection(n).negate()}updateMatrixWorld(n){super.updateMatrixWorld(n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(n,a){super.updateWorldMatrix(n,a),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const sr=new ot,x_=new Ne,g_=new Ne;class vi extends fv{constructor(n=50,a=1,s=.1,u=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=n,this.zoom=1,this.near=s,this.far=u,this.focus=10,this.aspect=a,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(n,a){return super.copy(n,a),this.fov=n.fov,this.zoom=n.zoom,this.near=n.near,this.far=n.far,this.focus=n.focus,this.aspect=n.aspect,this.view=n.view===null?null:Object.assign({},n.view),this.filmGauge=n.filmGauge,this.filmOffset=n.filmOffset,this}setFocalLength(n){const a=.5*this.getFilmHeight()/n;this.fov=gp*2*Math.atan(a),this.updateProjectionMatrix()}getFocalLength(){const n=Math.tan(ed*.5*this.fov);return .5*this.getFilmHeight()/n}getEffectiveFOV(){return gp*2*Math.atan(Math.tan(ed*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(n,a,s){sr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(sr.x,sr.y).multiplyScalar(-n/sr.z),sr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(sr.x,sr.y).multiplyScalar(-n/sr.z)}getViewSize(n,a){return this.getViewBounds(n,x_,g_),a.subVectors(g_,x_)}setViewOffset(n,a,s,u,f,h){this.aspect=n/a,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=n,this.view.fullHeight=a,this.view.offsetX=s,this.view.offsetY=u,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const n=this.near;let a=n*Math.tan(ed*.5*this.fov)/this.zoom,s=2*a,u=this.aspect*s,f=-.5*u;const h=this.view;if(this.view!==null&&this.view.enabled){const x=h.fullWidth,m=h.fullHeight;f+=h.offsetX*u/x,a-=h.offsetY*s/m,u*=h.width/x,s*=h.height/m}const d=this.filmOffset;d!==0&&(f+=n*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+u,a,a-s,n,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(n){const a=super.toJSON(n);return a.object.fov=this.fov,a.object.zoom=this.zoom,a.object.near=this.near,a.object.far=this.far,a.object.focus=this.focus,a.object.aspect=this.aspect,this.view!==null&&(a.object.view=Object.assign({},this.view)),a.object.filmGauge=this.filmGauge,a.object.filmOffset=this.filmOffset,a}}const qs=-90,ks=1;class Tb extends Zn{constructor(n,a,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const u=new vi(qs,ks,n,a);u.layers=this.layers,this.add(u);const f=new vi(qs,ks,n,a);f.layers=this.layers,this.add(f);const h=new vi(qs,ks,n,a);h.layers=this.layers,this.add(h);const d=new vi(qs,ks,n,a);d.layers=this.layers,this.add(d);const x=new vi(qs,ks,n,a);x.layers=this.layers,this.add(x);const m=new vi(qs,ks,n,a);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const n=this.coordinateSystem,a=this.children.concat(),[s,u,f,h,d,x]=a;for(const m of a)this.remove(m);if(n===Wi)s.up.set(0,1,0),s.lookAt(1,0,0),u.up.set(0,1,0),u.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),x.up.set(0,1,0),x.lookAt(0,0,-1);else if(n===mc)s.up.set(0,-1,0),s.lookAt(-1,0,0),u.up.set(0,-1,0),u.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),x.up.set(0,-1,0),x.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+n);for(const m of a)this.add(m),m.updateMatrixWorld()}update(n,a){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:u}=this;this.coordinateSystem!==n.coordinateSystem&&(this.coordinateSystem=n.coordinateSystem,this.updateCoordinateSystem());const[f,h,d,x,m,_]=this.children,g=n.getRenderTarget(),v=n.getActiveCubeFace(),M=n.getActiveMipmapLevel(),T=n.xr.enabled;n.xr.enabled=!1;const C=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,n.setRenderTarget(s,0,u),n.render(a,f),n.setRenderTarget(s,1,u),n.render(a,h),n.setRenderTarget(s,2,u),n.render(a,d),n.setRenderTarget(s,3,u),n.render(a,x),n.setRenderTarget(s,4,u),n.render(a,m),s.texture.generateMipmaps=C,n.setRenderTarget(s,5,u),n.render(a,_),n.setRenderTarget(g,v,M),n.xr.enabled=T,s.texture.needsPMREMUpdate=!0}}class hv extends Hn{constructor(n=[],a=Ks,s,u,f,h,d,x,m,_){super(n,a,s,u,f,h,d,x,m,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(n){this.image=n}}class Ab extends Wr{constructor(n=1,a={}){super(n,n,a),this.isWebGLCubeRenderTarget=!0;const s={width:n,height:n,depth:1},u=[s,s,s,s,s,s];this.texture=new hv(u),this._setTextureOptions(a),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,a){this.texture.type=a.type,this.texture.colorSpace=a.colorSpace,this.texture.generateMipmaps=a.generateMipmaps,this.texture.minFilter=a.minFilter,this.texture.magFilter=a.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},u=new pl(5,5,5),f=new Aa({name:"CubemapFromEquirect",uniforms:$s(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:jn,blending:Ma});f.uniforms.tEquirect.value=a;const h=new Ta(u,f),d=a.minFilter;return a.minFilter===kr&&(a.minFilter=Si),new Tb(1,10,this).update(n,h),a.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(n,a=!0,s=!0,u=!0){const f=n.getRenderTarget();for(let h=0;h<6;h++)n.setRenderTarget(this,h),n.clear(a,s,u);n.setRenderTarget(f)}}class al extends Zn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Rb={type:"move"};class bd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new al,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new al,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ot,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ot),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new al,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ot,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ot),this._grip}dispatchEvent(n){return this._targetRay!==null&&this._targetRay.dispatchEvent(n),this._grip!==null&&this._grip.dispatchEvent(n),this._hand!==null&&this._hand.dispatchEvent(n),this}connect(n){if(n&&n.hand){const a=this._hand;if(a)for(const s of n.hand.values())this._getHandJoint(a,s)}return this.dispatchEvent({type:"connected",data:n}),this}disconnect(n){return this.dispatchEvent({type:"disconnected",data:n}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(n,a,s){let u=null,f=null,h=null;const d=this._targetRay,x=this._grip,m=this._hand;if(n&&a.session.visibilityState!=="visible-blurred"){if(m&&n.hand){h=!0;for(const C of n.hand.values()){const y=a.getJointPose(C,s),S=this._getHandJoint(m,C);y!==null&&(S.matrix.fromArray(y.transform.matrix),S.matrix.decompose(S.position,S.rotation,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=y.radius),S.visible=y!==null}const _=m.joints["index-finger-tip"],g=m.joints["thumb-tip"],v=_.position.distanceTo(g.position),M=.02,T=.005;m.inputState.pinching&&v>M+T?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:n.handedness,target:this})):!m.inputState.pinching&&v<=M-T&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:n.handedness,target:this}))}else x!==null&&n.gripSpace&&(f=a.getPose(n.gripSpace,s),f!==null&&(x.matrix.fromArray(f.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,f.linearVelocity?(x.hasLinearVelocity=!0,x.linearVelocity.copy(f.linearVelocity)):x.hasLinearVelocity=!1,f.angularVelocity?(x.hasAngularVelocity=!0,x.angularVelocity.copy(f.angularVelocity)):x.hasAngularVelocity=!1));d!==null&&(u=a.getPose(n.targetRaySpace,s),u===null&&f!==null&&(u=f),u!==null&&(d.matrix.fromArray(u.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,u.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(u.linearVelocity)):d.hasLinearVelocity=!1,u.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(u.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(Rb)))}return d!==null&&(d.visible=u!==null),x!==null&&(x.visible=f!==null),m!==null&&(m.visible=h!==null),this}_getHandJoint(n,a){if(n.joints[a.jointName]===void 0){const s=new al;s.matrixAutoUpdate=!1,s.visible=!1,n.joints[a.jointName]=s,n.add(s)}return n.joints[a.jointName]}}class Cb extends Zn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zi,this.environmentIntensity=1,this.environmentRotation=new Zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(n,a){return super.copy(n,a),n.background!==null&&(this.background=n.background.clone()),n.environment!==null&&(this.environment=n.environment.clone()),n.fog!==null&&(this.fog=n.fog.clone()),this.backgroundBlurriness=n.backgroundBlurriness,this.backgroundIntensity=n.backgroundIntensity,this.backgroundRotation.copy(n.backgroundRotation),this.environmentIntensity=n.environmentIntensity,this.environmentRotation.copy(n.environmentRotation),n.overrideMaterial!==null&&(this.overrideMaterial=n.overrideMaterial.clone()),this.matrixAutoUpdate=n.matrixAutoUpdate,this}toJSON(n){const a=super.toJSON(n);return this.fog!==null&&(a.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(a.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(a.object.backgroundIntensity=this.backgroundIntensity),a.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(a.object.environmentIntensity=this.environmentIntensity),a.object.environmentRotation=this.environmentRotation.toArray(),a}}class wb extends Hn{constructor(n=null,a=1,s=1,u,f,h,d,x,m=si,_=si,g,v){super(null,h,d,x,m,_,u,f,g,v),this.isDataTexture=!0,this.image={data:n,width:a,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ed=new ot,Db=new ot,Ub=new me;class Vr{constructor(n=new ot(1,0,0),a=0){this.isPlane=!0,this.normal=n,this.constant=a}set(n,a){return this.normal.copy(n),this.constant=a,this}setComponents(n,a,s,u){return this.normal.set(n,a,s),this.constant=u,this}setFromNormalAndCoplanarPoint(n,a){return this.normal.copy(n),this.constant=-a.dot(this.normal),this}setFromCoplanarPoints(n,a,s){const u=Ed.subVectors(s,a).cross(Db.subVectors(n,a)).normalize();return this.setFromNormalAndCoplanarPoint(u,n),this}copy(n){return this.normal.copy(n.normal),this.constant=n.constant,this}normalize(){const n=1/this.normal.length();return this.normal.multiplyScalar(n),this.constant*=n,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(n){return this.normal.dot(n)+this.constant}distanceToSphere(n){return this.distanceToPoint(n.center)-n.radius}projectPoint(n,a){return a.copy(n).addScaledVector(this.normal,-this.distanceToPoint(n))}intersectLine(n,a){const s=n.delta(Ed),u=this.normal.dot(s);if(u===0)return this.distanceToPoint(n.start)===0?a.copy(n.start):null;const f=-(n.start.dot(this.normal)+this.constant)/u;return f<0||f>1?null:a.copy(n.start).addScaledVector(s,f)}intersectsLine(n){const a=this.distanceToPoint(n.start),s=this.distanceToPoint(n.end);return a<0&&s>0||s<0&&a>0}intersectsBox(n){return n.intersectsPlane(this)}intersectsSphere(n){return n.intersectsPlane(this)}coplanarPoint(n){return n.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(n,a){const s=a||Ub.getNormalMatrix(n),u=this.coplanarPoint(Ed).applyMatrix4(n),f=this.normal.applyMatrix3(s).normalize();return this.constant=-u.dot(f),this}translate(n){return this.constant-=n.dot(this.normal),this}equals(n){return n.normal.equals(this.normal)&&n.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Br=new _c,Nb=new Ne(.5,.5),ac=new ot;class dv{constructor(n=new Vr,a=new Vr,s=new Vr,u=new Vr,f=new Vr,h=new Vr){this.planes=[n,a,s,u,f,h]}set(n,a,s,u,f,h){const d=this.planes;return d[0].copy(n),d[1].copy(a),d[2].copy(s),d[3].copy(u),d[4].copy(f),d[5].copy(h),this}copy(n){const a=this.planes;for(let s=0;s<6;s++)a[s].copy(n.planes[s]);return this}setFromProjectionMatrix(n,a=Wi,s=!1){const u=this.planes,f=n.elements,h=f[0],d=f[1],x=f[2],m=f[3],_=f[4],g=f[5],v=f[6],M=f[7],T=f[8],C=f[9],y=f[10],S=f[11],U=f[12],D=f[13],L=f[14],H=f[15];if(u[0].setComponents(m-h,M-_,S-T,H-U).normalize(),u[1].setComponents(m+h,M+_,S+T,H+U).normalize(),u[2].setComponents(m+d,M+g,S+C,H+D).normalize(),u[3].setComponents(m-d,M-g,S-C,H-D).normalize(),s)u[4].setComponents(x,v,y,L).normalize(),u[5].setComponents(m-x,M-v,S-y,H-L).normalize();else if(u[4].setComponents(m-x,M-v,S-y,H-L).normalize(),a===Wi)u[5].setComponents(m+x,M+v,S+y,H+L).normalize();else if(a===mc)u[5].setComponents(x,v,y,L).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+a);return this}intersectsObject(n){if(n.boundingSphere!==void 0)n.boundingSphere===null&&n.computeBoundingSphere(),Br.copy(n.boundingSphere).applyMatrix4(n.matrixWorld);else{const a=n.geometry;a.boundingSphere===null&&a.computeBoundingSphere(),Br.copy(a.boundingSphere).applyMatrix4(n.matrixWorld)}return this.intersectsSphere(Br)}intersectsSprite(n){Br.center.set(0,0,0);const a=Nb.distanceTo(n.center);return Br.radius=.7071067811865476+a,Br.applyMatrix4(n.matrixWorld),this.intersectsSphere(Br)}intersectsSphere(n){const a=this.planes,s=n.center,u=-n.radius;for(let f=0;f<6;f++)if(a[f].distanceToPoint(s)<u)return!1;return!0}intersectsBox(n){const a=this.planes;for(let s=0;s<6;s++){const u=a[s];if(ac.x=u.normal.x>0?n.max.x:n.min.x,ac.y=u.normal.y>0?n.max.y:n.min.y,ac.z=u.normal.z>0?n.max.z:n.min.z,u.distanceToPoint(ac)<0)return!1}return!0}containsPoint(n){const a=this.planes;for(let s=0;s<6;s++)if(a[s].distanceToPoint(n)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class pv extends no{constructor(n){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(n)}copy(n){return super.copy(n),this.color.copy(n.color),this.map=n.map,this.alphaMap=n.alphaMap,this.size=n.size,this.sizeAttenuation=n.sizeAttenuation,this.fog=n.fog,this}}const __=new pn,_p=new av,rc=new _c,sc=new ot;class Lb extends Zn{constructor(n=new Li,a=new pv){super(),this.isPoints=!0,this.type="Points",this.geometry=n,this.material=a,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(n,a){return super.copy(n,a),this.material=Array.isArray(n.material)?n.material.slice():n.material,this.geometry=n.geometry,this}raycast(n,a){const s=this.geometry,u=this.matrixWorld,f=n.params.Points.threshold,h=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),rc.copy(s.boundingSphere),rc.applyMatrix4(u),rc.radius+=f,n.ray.intersectsSphere(rc)===!1)return;__.copy(u).invert(),_p.copy(n.ray).applyMatrix4(__);const d=f/((this.scale.x+this.scale.y+this.scale.z)/3),x=d*d,m=s.index,g=s.attributes.position;if(m!==null){const v=Math.max(0,h.start),M=Math.min(m.count,h.start+h.count);for(let T=v,C=M;T<C;T++){const y=m.getX(T);sc.fromBufferAttribute(g,y),v_(sc,y,x,u,n,a,this)}}else{const v=Math.max(0,h.start),M=Math.min(g.count,h.start+h.count);for(let T=v,C=M;T<C;T++)sc.fromBufferAttribute(g,T),v_(sc,T,x,u,n,a,this)}}updateMorphTargets(){const a=this.geometry.morphAttributes,s=Object.keys(a);if(s.length>0){const u=a[s[0]];if(u!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=u.length;f<h;f++){const d=u[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}}function v_(o,n,a,s,u,f,h){const d=_p.distanceSqToPoint(o);if(d<a){const x=new ot;_p.closestPointToPoint(o,x),x.applyMatrix4(s);const m=u.ray.origin.distanceTo(x);if(m<u.near||m>u.far)return;f.push({distance:m,distanceToRay:Math.sqrt(d),point:x,index:n,face:null,faceIndex:null,barycoord:null,object:h})}}class mv extends Hn{constructor(n,a,s=Yr,u,f,h,d=si,x=si,m,_=ll,g=1){if(_!==ll&&_!==ul)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const v={width:n,height:a,depth:g};super(v,u,f,h,d,x,_,s,m),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(n){return super.copy(n),this.source=new wp(Object.assign({},n.image)),this.compareFunction=n.compareFunction,this}toJSON(n){const a=super.toJSON(n);return this.compareFunction!==null&&(a.compareFunction=this.compareFunction),a}}class xv extends Hn{constructor(n=null){super(),this.sourceTexture=n,this.isExternalTexture=!0}copy(n){return super.copy(n),this.sourceTexture=n.sourceTexture,this}}class Dp extends Li{constructor(n=[],a=[],s=1,u=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:n,indices:a,radius:s,detail:u};const f=[],h=[];d(u),m(s),_(),this.setAttribute("position",new ji(f,3)),this.setAttribute("normal",new ji(f.slice(),3)),this.setAttribute("uv",new ji(h,2)),u===0?this.computeVertexNormals():this.normalizeNormals();function d(U){const D=new ot,L=new ot,H=new ot;for(let O=0;O<a.length;O+=3)M(a[O+0],D),M(a[O+1],L),M(a[O+2],H),x(D,L,H,U)}function x(U,D,L,H){const O=H+1,P=[];for(let q=0;q<=O;q++){P[q]=[];const w=U.clone().lerp(L,q/O),R=D.clone().lerp(L,q/O),G=O-q;for(let et=0;et<=G;et++)et===0&&q===O?P[q][et]=w:P[q][et]=w.clone().lerp(R,et/G)}for(let q=0;q<O;q++)for(let w=0;w<2*(O-q)-1;w++){const R=Math.floor(w/2);w%2===0?(v(P[q][R+1]),v(P[q+1][R]),v(P[q][R])):(v(P[q][R+1]),v(P[q+1][R+1]),v(P[q+1][R]))}}function m(U){const D=new ot;for(let L=0;L<f.length;L+=3)D.x=f[L+0],D.y=f[L+1],D.z=f[L+2],D.normalize().multiplyScalar(U),f[L+0]=D.x,f[L+1]=D.y,f[L+2]=D.z}function _(){const U=new ot;for(let D=0;D<f.length;D+=3){U.x=f[D+0],U.y=f[D+1],U.z=f[D+2];const L=y(U)/2/Math.PI+.5,H=S(U)/Math.PI+.5;h.push(L,1-H)}T(),g()}function g(){for(let U=0;U<h.length;U+=6){const D=h[U+0],L=h[U+2],H=h[U+4],O=Math.max(D,L,H),P=Math.min(D,L,H);O>.9&&P<.1&&(D<.2&&(h[U+0]+=1),L<.2&&(h[U+2]+=1),H<.2&&(h[U+4]+=1))}}function v(U){f.push(U.x,U.y,U.z)}function M(U,D){const L=U*3;D.x=n[L+0],D.y=n[L+1],D.z=n[L+2]}function T(){const U=new ot,D=new ot,L=new ot,H=new ot,O=new Ne,P=new Ne,q=new Ne;for(let w=0,R=0;w<f.length;w+=9,R+=6){U.set(f[w+0],f[w+1],f[w+2]),D.set(f[w+3],f[w+4],f[w+5]),L.set(f[w+6],f[w+7],f[w+8]),O.set(h[R+0],h[R+1]),P.set(h[R+2],h[R+3]),q.set(h[R+4],h[R+5]),H.copy(U).add(D).add(L).divideScalar(3);const G=y(H);C(O,R+0,U,G),C(P,R+2,D,G),C(q,R+4,L,G)}}function C(U,D,L,H){H<0&&U.x===1&&(h[D]=U.x-1),L.x===0&&L.z===0&&(h[D]=H/2/Math.PI+.5)}function y(U){return Math.atan2(U.z,-U.x)}function S(U){return Math.atan2(-U.y,Math.sqrt(U.x*U.x+U.z*U.z))}}copy(n){return super.copy(n),this.parameters=Object.assign({},n.parameters),this}static fromJSON(n){return new Dp(n.vertices,n.indices,n.radius,n.details)}}class Up extends Dp{constructor(n=1,a=0){const s=(1+Math.sqrt(5))/2,u=[-1,s,0,1,s,0,-1,-s,0,1,-s,0,0,-1,s,0,1,s,0,-1,-s,0,1,-s,s,0,-1,s,0,1,-s,0,-1,-s,0,1],f=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(u,f,n,a),this.type="IcosahedronGeometry",this.parameters={radius:n,detail:a}}static fromJSON(n){return new Up(n.radius,n.detail)}}class vc extends Li{constructor(n=1,a=1,s=1,u=1){super(),this.type="PlaneGeometry",this.parameters={width:n,height:a,widthSegments:s,heightSegments:u};const f=n/2,h=a/2,d=Math.floor(s),x=Math.floor(u),m=d+1,_=x+1,g=n/d,v=a/x,M=[],T=[],C=[],y=[];for(let S=0;S<_;S++){const U=S*v-h;for(let D=0;D<m;D++){const L=D*g-f;T.push(L,-U,0),C.push(0,0,1),y.push(D/d),y.push(1-S/x)}}for(let S=0;S<x;S++)for(let U=0;U<d;U++){const D=U+m*S,L=U+m*(S+1),H=U+1+m*(S+1),O=U+1+m*S;M.push(D,L,O),M.push(L,H,O)}this.setIndex(M),this.setAttribute("position",new ji(T,3)),this.setAttribute("normal",new ji(C,3)),this.setAttribute("uv",new ji(y,2))}copy(n){return super.copy(n),this.parameters=Object.assign({},n.parameters),this}static fromJSON(n){return new vc(n.width,n.height,n.widthSegments,n.heightSegments)}}class Ob extends no{constructor(n){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tv,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(n)}copy(n){return super.copy(n),this.defines={STANDARD:""},this.color.copy(n.color),this.roughness=n.roughness,this.metalness=n.metalness,this.map=n.map,this.lightMap=n.lightMap,this.lightMapIntensity=n.lightMapIntensity,this.aoMap=n.aoMap,this.aoMapIntensity=n.aoMapIntensity,this.emissive.copy(n.emissive),this.emissiveMap=n.emissiveMap,this.emissiveIntensity=n.emissiveIntensity,this.bumpMap=n.bumpMap,this.bumpScale=n.bumpScale,this.normalMap=n.normalMap,this.normalMapType=n.normalMapType,this.normalScale.copy(n.normalScale),this.displacementMap=n.displacementMap,this.displacementScale=n.displacementScale,this.displacementBias=n.displacementBias,this.roughnessMap=n.roughnessMap,this.metalnessMap=n.metalnessMap,this.alphaMap=n.alphaMap,this.envMap=n.envMap,this.envMapRotation.copy(n.envMapRotation),this.envMapIntensity=n.envMapIntensity,this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this.wireframeLinecap=n.wireframeLinecap,this.wireframeLinejoin=n.wireframeLinejoin,this.flatShading=n.flatShading,this.fog=n.fog,this}}class zb extends Ob{constructor(n){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ne(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ae(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(a){this.ior=(1+.4*a)/(1-.4*a)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(n)}get anisotropy(){return this._anisotropy}set anisotropy(n){this._anisotropy>0!=n>0&&this.version++,this._anisotropy=n}get clearcoat(){return this._clearcoat}set clearcoat(n){this._clearcoat>0!=n>0&&this.version++,this._clearcoat=n}get iridescence(){return this._iridescence}set iridescence(n){this._iridescence>0!=n>0&&this.version++,this._iridescence=n}get dispersion(){return this._dispersion}set dispersion(n){this._dispersion>0!=n>0&&this.version++,this._dispersion=n}get sheen(){return this._sheen}set sheen(n){this._sheen>0!=n>0&&this.version++,this._sheen=n}get transmission(){return this._transmission}set transmission(n){this._transmission>0!=n>0&&this.version++,this._transmission=n}copy(n){return super.copy(n),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=n.anisotropy,this.anisotropyRotation=n.anisotropyRotation,this.anisotropyMap=n.anisotropyMap,this.clearcoat=n.clearcoat,this.clearcoatMap=n.clearcoatMap,this.clearcoatRoughness=n.clearcoatRoughness,this.clearcoatRoughnessMap=n.clearcoatRoughnessMap,this.clearcoatNormalMap=n.clearcoatNormalMap,this.clearcoatNormalScale.copy(n.clearcoatNormalScale),this.dispersion=n.dispersion,this.ior=n.ior,this.iridescence=n.iridescence,this.iridescenceMap=n.iridescenceMap,this.iridescenceIOR=n.iridescenceIOR,this.iridescenceThicknessRange=[...n.iridescenceThicknessRange],this.iridescenceThicknessMap=n.iridescenceThicknessMap,this.sheen=n.sheen,this.sheenColor.copy(n.sheenColor),this.sheenColorMap=n.sheenColorMap,this.sheenRoughness=n.sheenRoughness,this.sheenRoughnessMap=n.sheenRoughnessMap,this.transmission=n.transmission,this.transmissionMap=n.transmissionMap,this.thickness=n.thickness,this.thicknessMap=n.thicknessMap,this.attenuationDistance=n.attenuationDistance,this.attenuationColor.copy(n.attenuationColor),this.specularIntensity=n.specularIntensity,this.specularIntensityMap=n.specularIntensityMap,this.specularColor.copy(n.specularColor),this.specularColorMap=n.specularColorMap,this}}class Pb extends no{constructor(n){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kM,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(n)}copy(n){return super.copy(n),this.depthPacking=n.depthPacking,this.map=n.map,this.alphaMap=n.alphaMap,this.displacementMap=n.displacementMap,this.displacementScale=n.displacementScale,this.displacementBias=n.displacementBias,this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this}}class Ib extends no{constructor(n){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(n)}copy(n){return super.copy(n),this.map=n.map,this.alphaMap=n.alphaMap,this.displacementMap=n.displacementMap,this.displacementScale=n.displacementScale,this.displacementBias=n.displacementBias,this}}class Bb extends fv{constructor(n=-1,a=1,s=1,u=-1,f=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=n,this.right=a,this.top=s,this.bottom=u,this.near=f,this.far=h,this.updateProjectionMatrix()}copy(n,a){return super.copy(n,a),this.left=n.left,this.right=n.right,this.top=n.top,this.bottom=n.bottom,this.near=n.near,this.far=n.far,this.zoom=n.zoom,this.view=n.view===null?null:Object.assign({},n.view),this}setViewOffset(n,a,s,u,f,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=n,this.view.fullHeight=a,this.view.offsetX=s,this.view.offsetY=u,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const n=(this.right-this.left)/(2*this.zoom),a=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,u=(this.top+this.bottom)/2;let f=s-n,h=s+n,d=u+a,x=u-a;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=m*this.view.offsetX,h=f+m*this.view.width,d-=_*this.view.offsetY,x=d-_*this.view.height}this.projectionMatrix.makeOrthographic(f,h,d,x,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(n){const a=super.toJSON(n);return a.object.zoom=this.zoom,a.object.left=this.left,a.object.right=this.right,a.object.top=this.top,a.object.bottom=this.bottom,a.object.near=this.near,a.object.far=this.far,this.view!==null&&(a.object.view=Object.assign({},this.view)),a}}class Fb extends vi{constructor(n=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=n}}class Hb{constructor(n=!0){this.autoStart=n,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let n=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const a=performance.now();n=(a-this.oldTime)/1e3,this.oldTime=a,this.elapsedTime+=n}return n}}function S_(o,n,a,s){const u=Vb(s);switch(a){case Q_:return o*n;case $_:return o*n/u.components*u.byteLength;case Tp:return o*n/u.components*u.byteLength;case Ap:return o*n*2/u.components*u.byteLength;case Rp:return o*n*2/u.components*u.byteLength;case J_:return o*n*3/u.components*u.byteLength;case Ui:return o*n*4/u.components*u.byteLength;case Cp:return o*n*4/u.components*u.byteLength;case uc:case cc:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*8;case fc:case hc:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*16;case qd:case Yd:return Math.max(o,16)*Math.max(n,8)/4;case Xd:case kd:return Math.max(o,8)*Math.max(n,8)/2;case Wd:case jd:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*8;case Zd:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*16;case Kd:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*16;case Qd:return Math.floor((o+4)/5)*Math.floor((n+3)/4)*16;case Jd:return Math.floor((o+4)/5)*Math.floor((n+4)/5)*16;case $d:return Math.floor((o+5)/6)*Math.floor((n+4)/5)*16;case tp:return Math.floor((o+5)/6)*Math.floor((n+5)/6)*16;case ep:return Math.floor((o+7)/8)*Math.floor((n+4)/5)*16;case np:return Math.floor((o+7)/8)*Math.floor((n+5)/6)*16;case ip:return Math.floor((o+7)/8)*Math.floor((n+7)/8)*16;case ap:return Math.floor((o+9)/10)*Math.floor((n+4)/5)*16;case rp:return Math.floor((o+9)/10)*Math.floor((n+5)/6)*16;case sp:return Math.floor((o+9)/10)*Math.floor((n+7)/8)*16;case op:return Math.floor((o+9)/10)*Math.floor((n+9)/10)*16;case lp:return Math.floor((o+11)/12)*Math.floor((n+9)/10)*16;case up:return Math.floor((o+11)/12)*Math.floor((n+11)/12)*16;case cp:case fp:case hp:return Math.ceil(o/4)*Math.ceil(n/4)*16;case dp:case pp:return Math.ceil(o/4)*Math.ceil(n/4)*8;case mp:case xp:return Math.ceil(o/4)*Math.ceil(n/4)*16}throw new Error(`Unable to determine texture byte length for ${a} format.`)}function Vb(o){switch(o){case Ea:case W_:return{byteLength:1,components:1};case sl:case j_:case to:return{byteLength:2,components:1};case bp:case Ep:return{byteLength:2,components:4};case Yr:case Mp:case ya:return{byteLength:4,components:1};case Z_:case K_:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:yp}}));typeof window<"u"&&(window.__THREE__?pe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=yp);function gv(){let o=null,n=!1,a=null,s=null;function u(f,h){a(f,h),s=o.requestAnimationFrame(u)}return{start:function(){n!==!0&&a!==null&&(s=o.requestAnimationFrame(u),n=!0)},stop:function(){o.cancelAnimationFrame(s),n=!1},setAnimationLoop:function(f){a=f},setContext:function(f){o=f}}}function Gb(o){const n=new WeakMap;function a(d,x){const m=d.array,_=d.usage,g=m.byteLength,v=o.createBuffer();o.bindBuffer(x,v),o.bufferData(x,m,_),d.onUploadCallback();let M;if(m instanceof Float32Array)M=o.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)M=o.HALF_FLOAT;else if(m instanceof Uint16Array)d.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(m instanceof Int16Array)M=o.SHORT;else if(m instanceof Uint32Array)M=o.UNSIGNED_INT;else if(m instanceof Int32Array)M=o.INT;else if(m instanceof Int8Array)M=o.BYTE;else if(m instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:v,type:M,bytesPerElement:m.BYTES_PER_ELEMENT,version:d.version,size:g}}function s(d,x,m){const _=x.array,g=x.updateRanges;if(o.bindBuffer(m,d),g.length===0)o.bufferSubData(m,0,_);else{g.sort((M,T)=>M.start-T.start);let v=0;for(let M=1;M<g.length;M++){const T=g[v],C=g[M];C.start<=T.start+T.count+1?T.count=Math.max(T.count,C.start+C.count-T.start):(++v,g[v]=C)}g.length=v+1;for(let M=0,T=g.length;M<T;M++){const C=g[M];o.bufferSubData(m,C.start*_.BYTES_PER_ELEMENT,_,C.start,C.count)}x.clearUpdateRanges()}x.onUploadCallback()}function u(d){return d.isInterleavedBufferAttribute&&(d=d.data),n.get(d)}function f(d){d.isInterleavedBufferAttribute&&(d=d.data);const x=n.get(d);x&&(o.deleteBuffer(x.buffer),n.delete(d))}function h(d,x){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const _=n.get(d);(!_||_.version<d.version)&&n.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const m=n.get(d);if(m===void 0)n.set(d,a(d,x));else if(m.version<d.version){if(m.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(m.buffer,d,x),m.version=d.version}}return{get:u,remove:f,update:h}}var Xb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qb=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,kb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zb=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Kb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qb=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Jb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$b=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,t3=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,e3=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,n3=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,i3=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,a3=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,r3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,s3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,o3=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,l3=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,u3=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,c3=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,f3=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,h3=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,d3=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,p3=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,m3=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,x3=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,g3=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_3=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,v3="gl_FragColor = linearToOutputTexel( gl_FragColor );",S3=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,y3=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,M3=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,b3=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,E3=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,T3=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,A3=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,R3=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,C3=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,w3=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,D3=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,U3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,N3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,L3=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,O3=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,z3=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,P3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,I3=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,B3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,F3=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,H3=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,V3=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 uv = vec2( roughness, dotNV );
	return texture2D( dfgLUT, uv ).rg;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNV * dotNV), 0.0, dotNV), material.roughness );
	vec2 dfgL = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNL * dotNL), 0.0, dotNL), material.roughness );
	vec3 FssEss_V = material.specularColor * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColor * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColor + ( 1.0 - material.specularColor ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,G3=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,X3=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,q3=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,k3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Y3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Z3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,K3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Q3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,J3=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,t1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,e1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,n1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,i1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a1=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,r1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,o1=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,l1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,u1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,f1=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,h1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,d1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,p1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,m1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,x1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,g1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,_1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,v1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,S1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,y1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,M1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,b1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,E1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,T1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,A1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,R1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,C1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,w1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,D1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,U1=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,N1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,L1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,O1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,z1=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,P1=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,I1=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,B1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,F1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,H1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,V1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const G1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,X1=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,k1=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Z1=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,K1=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Q1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,J1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tE=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,eE=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,nE=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,iE=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,aE=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,rE=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sE=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,oE=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lE=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,uE=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,cE=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,fE=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hE=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,dE=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pE=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,mE=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xE=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,gE=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,_E=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,vE=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,SE=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,yE=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ge={alphahash_fragment:Xb,alphahash_pars_fragment:qb,alphamap_fragment:kb,alphamap_pars_fragment:Yb,alphatest_fragment:Wb,alphatest_pars_fragment:jb,aomap_fragment:Zb,aomap_pars_fragment:Kb,batching_pars_vertex:Qb,batching_vertex:Jb,begin_vertex:$b,beginnormal_vertex:t3,bsdfs:e3,iridescence_fragment:n3,bumpmap_pars_fragment:i3,clipping_planes_fragment:a3,clipping_planes_pars_fragment:r3,clipping_planes_pars_vertex:s3,clipping_planes_vertex:o3,color_fragment:l3,color_pars_fragment:u3,color_pars_vertex:c3,color_vertex:f3,common:h3,cube_uv_reflection_fragment:d3,defaultnormal_vertex:p3,displacementmap_pars_vertex:m3,displacementmap_vertex:x3,emissivemap_fragment:g3,emissivemap_pars_fragment:_3,colorspace_fragment:v3,colorspace_pars_fragment:S3,envmap_fragment:y3,envmap_common_pars_fragment:M3,envmap_pars_fragment:b3,envmap_pars_vertex:E3,envmap_physical_pars_fragment:z3,envmap_vertex:T3,fog_vertex:A3,fog_pars_vertex:R3,fog_fragment:C3,fog_pars_fragment:w3,gradientmap_pars_fragment:D3,lightmap_pars_fragment:U3,lights_lambert_fragment:N3,lights_lambert_pars_fragment:L3,lights_pars_begin:O3,lights_toon_fragment:P3,lights_toon_pars_fragment:I3,lights_phong_fragment:B3,lights_phong_pars_fragment:F3,lights_physical_fragment:H3,lights_physical_pars_fragment:V3,lights_fragment_begin:G3,lights_fragment_maps:X3,lights_fragment_end:q3,logdepthbuf_fragment:k3,logdepthbuf_pars_fragment:Y3,logdepthbuf_pars_vertex:W3,logdepthbuf_vertex:j3,map_fragment:Z3,map_pars_fragment:K3,map_particle_fragment:Q3,map_particle_pars_fragment:J3,metalnessmap_fragment:$3,metalnessmap_pars_fragment:t1,morphinstance_vertex:e1,morphcolor_vertex:n1,morphnormal_vertex:i1,morphtarget_pars_vertex:a1,morphtarget_vertex:r1,normal_fragment_begin:s1,normal_fragment_maps:o1,normal_pars_fragment:l1,normal_pars_vertex:u1,normal_vertex:c1,normalmap_pars_fragment:f1,clearcoat_normal_fragment_begin:h1,clearcoat_normal_fragment_maps:d1,clearcoat_pars_fragment:p1,iridescence_pars_fragment:m1,opaque_fragment:x1,packing:g1,premultiplied_alpha_fragment:_1,project_vertex:v1,dithering_fragment:S1,dithering_pars_fragment:y1,roughnessmap_fragment:M1,roughnessmap_pars_fragment:b1,shadowmap_pars_fragment:E1,shadowmap_pars_vertex:T1,shadowmap_vertex:A1,shadowmask_pars_fragment:R1,skinbase_vertex:C1,skinning_pars_vertex:w1,skinning_vertex:D1,skinnormal_vertex:U1,specularmap_fragment:N1,specularmap_pars_fragment:L1,tonemapping_fragment:O1,tonemapping_pars_fragment:z1,transmission_fragment:P1,transmission_pars_fragment:I1,uv_pars_fragment:B1,uv_pars_vertex:F1,uv_vertex:H1,worldpos_vertex:V1,background_vert:G1,background_frag:X1,backgroundCube_vert:q1,backgroundCube_frag:k1,cube_vert:Y1,cube_frag:W1,depth_vert:j1,depth_frag:Z1,distanceRGBA_vert:K1,distanceRGBA_frag:Q1,equirect_vert:J1,equirect_frag:$1,linedashed_vert:tE,linedashed_frag:eE,meshbasic_vert:nE,meshbasic_frag:iE,meshlambert_vert:aE,meshlambert_frag:rE,meshmatcap_vert:sE,meshmatcap_frag:oE,meshnormal_vert:lE,meshnormal_frag:uE,meshphong_vert:cE,meshphong_frag:fE,meshphysical_vert:hE,meshphysical_frag:dE,meshtoon_vert:pE,meshtoon_frag:mE,points_vert:xE,points_frag:gE,shadow_vert:_E,shadow_frag:vE,sprite_vert:SE,sprite_frag:yE},Pt={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new me}},envmap:{envMap:{value:null},envMapRotation:{value:new me},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new me},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0},uvTransform:{value:new me}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}}},Yi={basic:{uniforms:Fn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:ge.meshbasic_vert,fragmentShader:ge.meshbasic_frag},lambert:{uniforms:Fn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Ue(0)}}]),vertexShader:ge.meshlambert_vert,fragmentShader:ge.meshlambert_frag},phong:{uniforms:Fn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:ge.meshphong_vert,fragmentShader:ge.meshphong_frag},standard:{uniforms:Fn([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag},toon:{uniforms:Fn([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new Ue(0)}}]),vertexShader:ge.meshtoon_vert,fragmentShader:ge.meshtoon_frag},matcap:{uniforms:Fn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:ge.meshmatcap_vert,fragmentShader:ge.meshmatcap_frag},points:{uniforms:Fn([Pt.points,Pt.fog]),vertexShader:ge.points_vert,fragmentShader:ge.points_frag},dashed:{uniforms:Fn([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ge.linedashed_vert,fragmentShader:ge.linedashed_frag},depth:{uniforms:Fn([Pt.common,Pt.displacementmap]),vertexShader:ge.depth_vert,fragmentShader:ge.depth_frag},normal:{uniforms:Fn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:ge.meshnormal_vert,fragmentShader:ge.meshnormal_frag},sprite:{uniforms:Fn([Pt.sprite,Pt.fog]),vertexShader:ge.sprite_vert,fragmentShader:ge.sprite_frag},background:{uniforms:{uvTransform:{value:new me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ge.background_vert,fragmentShader:ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new me}},vertexShader:ge.backgroundCube_vert,fragmentShader:ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ge.cube_vert,fragmentShader:ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ge.equirect_vert,fragmentShader:ge.equirect_frag},distanceRGBA:{uniforms:Fn([Pt.common,Pt.displacementmap,{referencePosition:{value:new ot},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ge.distanceRGBA_vert,fragmentShader:ge.distanceRGBA_frag},shadow:{uniforms:Fn([Pt.lights,Pt.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:ge.shadow_vert,fragmentShader:ge.shadow_frag}};Yi.physical={uniforms:Fn([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new me},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new me},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new me},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new me},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new me},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new me},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new me}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag};const oc={r:0,b:0,g:0},Fr=new Zi,ME=new pn;function bE(o,n,a,s,u,f,h){const d=new Ue(0);let x=f===!0?0:1,m,_,g=null,v=0,M=null;function T(D){let L=D.isScene===!0?D.background:null;return L&&L.isTexture&&(L=(D.backgroundBlurriness>0?a:n).get(L)),L}function C(D){let L=!1;const H=T(D);H===null?S(d,x):H&&H.isColor&&(S(H,1),L=!0);const O=o.xr.getEnvironmentBlendMode();O==="additive"?s.buffers.color.setClear(0,0,0,1,h):O==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,h),(o.autoClear||L)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function y(D,L){const H=T(L);H&&(H.isCubeTexture||H.mapping===gc)?(_===void 0&&(_=new Ta(new pl(1,1,1),new Aa({name:"BackgroundCubeMaterial",uniforms:$s(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),_.geometry.deleteAttribute("normal"),_.geometry.deleteAttribute("uv"),_.onBeforeRender=function(O,P,q){this.matrixWorld.copyPosition(q.matrixWorld)},Object.defineProperty(_.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),u.update(_)),Fr.copy(L.backgroundRotation),Fr.x*=-1,Fr.y*=-1,Fr.z*=-1,H.isCubeTexture&&H.isRenderTargetTexture===!1&&(Fr.y*=-1,Fr.z*=-1),_.material.uniforms.envMap.value=H,_.material.uniforms.flipEnvMap.value=H.isCubeTexture&&H.isRenderTargetTexture===!1?-1:1,_.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,_.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,_.material.uniforms.backgroundRotation.value.setFromMatrix4(ME.makeRotationFromEuler(Fr)),_.material.toneMapped=Oe.getTransfer(H.colorSpace)!==ke,(g!==H||v!==H.version||M!==o.toneMapping)&&(_.material.needsUpdate=!0,g=H,v=H.version,M=o.toneMapping),_.layers.enableAll(),D.unshift(_,_.geometry,_.material,0,0,null)):H&&H.isTexture&&(m===void 0&&(m=new Ta(new vc(2,2),new Aa({name:"BackgroundMaterial",uniforms:$s(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:cr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),u.update(m)),m.material.uniforms.t2D.value=H,m.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,m.material.toneMapped=Oe.getTransfer(H.colorSpace)!==ke,H.matrixAutoUpdate===!0&&H.updateMatrix(),m.material.uniforms.uvTransform.value.copy(H.matrix),(g!==H||v!==H.version||M!==o.toneMapping)&&(m.material.needsUpdate=!0,g=H,v=H.version,M=o.toneMapping),m.layers.enableAll(),D.unshift(m,m.geometry,m.material,0,0,null))}function S(D,L){D.getRGB(oc,cv(o)),s.buffers.color.setClear(oc.r,oc.g,oc.b,L,h)}function U(){_!==void 0&&(_.geometry.dispose(),_.material.dispose(),_=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return d},setClearColor:function(D,L=1){d.set(D),x=L,S(d,x)},getClearAlpha:function(){return x},setClearAlpha:function(D){x=D,S(d,x)},render:C,addToRenderList:y,dispose:U}}function EE(o,n){const a=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},u=v(null);let f=u,h=!1;function d(R,G,et,lt,mt){let ct=!1;const j=g(lt,et,G);f!==j&&(f=j,m(f.object)),ct=M(R,lt,et,mt),ct&&T(R,lt,et,mt),mt!==null&&n.update(mt,o.ELEMENT_ARRAY_BUFFER),(ct||h)&&(h=!1,L(R,G,et,lt),mt!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,n.get(mt).buffer))}function x(){return o.createVertexArray()}function m(R){return o.bindVertexArray(R)}function _(R){return o.deleteVertexArray(R)}function g(R,G,et){const lt=et.wireframe===!0;let mt=s[R.id];mt===void 0&&(mt={},s[R.id]=mt);let ct=mt[G.id];ct===void 0&&(ct={},mt[G.id]=ct);let j=ct[lt];return j===void 0&&(j=v(x()),ct[lt]=j),j}function v(R){const G=[],et=[],lt=[];for(let mt=0;mt<a;mt++)G[mt]=0,et[mt]=0,lt[mt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:et,attributeDivisors:lt,object:R,attributes:{},index:null}}function M(R,G,et,lt){const mt=f.attributes,ct=G.attributes;let j=0;const rt=et.getAttributes();for(const K in rt)if(rt[K].location>=0){const _t=mt[K];let kt=ct[K];if(kt===void 0&&(K==="instanceMatrix"&&R.instanceMatrix&&(kt=R.instanceMatrix),K==="instanceColor"&&R.instanceColor&&(kt=R.instanceColor)),_t===void 0||_t.attribute!==kt||kt&&_t.data!==kt.data)return!0;j++}return f.attributesNum!==j||f.index!==lt}function T(R,G,et,lt){const mt={},ct=G.attributes;let j=0;const rt=et.getAttributes();for(const K in rt)if(rt[K].location>=0){let _t=ct[K];_t===void 0&&(K==="instanceMatrix"&&R.instanceMatrix&&(_t=R.instanceMatrix),K==="instanceColor"&&R.instanceColor&&(_t=R.instanceColor));const kt={};kt.attribute=_t,_t&&_t.data&&(kt.data=_t.data),mt[K]=kt,j++}f.attributes=mt,f.attributesNum=j,f.index=lt}function C(){const R=f.newAttributes;for(let G=0,et=R.length;G<et;G++)R[G]=0}function y(R){S(R,0)}function S(R,G){const et=f.newAttributes,lt=f.enabledAttributes,mt=f.attributeDivisors;et[R]=1,lt[R]===0&&(o.enableVertexAttribArray(R),lt[R]=1),mt[R]!==G&&(o.vertexAttribDivisor(R,G),mt[R]=G)}function U(){const R=f.newAttributes,G=f.enabledAttributes;for(let et=0,lt=G.length;et<lt;et++)G[et]!==R[et]&&(o.disableVertexAttribArray(et),G[et]=0)}function D(R,G,et,lt,mt,ct,j){j===!0?o.vertexAttribIPointer(R,G,et,mt,ct):o.vertexAttribPointer(R,G,et,lt,mt,ct)}function L(R,G,et,lt){C();const mt=lt.attributes,ct=et.getAttributes(),j=G.defaultAttributeValues;for(const rt in ct){const K=ct[rt];if(K.location>=0){let gt=mt[rt];if(gt===void 0&&(rt==="instanceMatrix"&&R.instanceMatrix&&(gt=R.instanceMatrix),rt==="instanceColor"&&R.instanceColor&&(gt=R.instanceColor)),gt!==void 0){const _t=gt.normalized,kt=gt.itemSize,fe=n.get(gt);if(fe===void 0)continue;const be=fe.buffer,I=fe.type,ft=fe.bytesPerElement,J=I===o.INT||I===o.UNSIGNED_INT||gt.gpuType===Mp;if(gt.isInterleavedBufferAttribute){const nt=gt.data,yt=nt.stride,zt=gt.offset;if(nt.isInstancedInterleavedBuffer){for(let Rt=0;Rt<K.locationSize;Rt++)S(K.location+Rt,nt.meshPerAttribute);R.isInstancedMesh!==!0&&lt._maxInstanceCount===void 0&&(lt._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let Rt=0;Rt<K.locationSize;Rt++)y(K.location+Rt);o.bindBuffer(o.ARRAY_BUFFER,be);for(let Rt=0;Rt<K.locationSize;Rt++)D(K.location+Rt,kt/K.locationSize,I,_t,yt*ft,(zt+kt/K.locationSize*Rt)*ft,J)}else{if(gt.isInstancedBufferAttribute){for(let nt=0;nt<K.locationSize;nt++)S(K.location+nt,gt.meshPerAttribute);R.isInstancedMesh!==!0&&lt._maxInstanceCount===void 0&&(lt._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let nt=0;nt<K.locationSize;nt++)y(K.location+nt);o.bindBuffer(o.ARRAY_BUFFER,be);for(let nt=0;nt<K.locationSize;nt++)D(K.location+nt,kt/K.locationSize,I,_t,kt*ft,kt/K.locationSize*nt*ft,J)}}else if(j!==void 0){const _t=j[rt];if(_t!==void 0)switch(_t.length){case 2:o.vertexAttrib2fv(K.location,_t);break;case 3:o.vertexAttrib3fv(K.location,_t);break;case 4:o.vertexAttrib4fv(K.location,_t);break;default:o.vertexAttrib1fv(K.location,_t)}}}}U()}function H(){q();for(const R in s){const G=s[R];for(const et in G){const lt=G[et];for(const mt in lt)_(lt[mt].object),delete lt[mt];delete G[et]}delete s[R]}}function O(R){if(s[R.id]===void 0)return;const G=s[R.id];for(const et in G){const lt=G[et];for(const mt in lt)_(lt[mt].object),delete lt[mt];delete G[et]}delete s[R.id]}function P(R){for(const G in s){const et=s[G];if(et[R.id]===void 0)continue;const lt=et[R.id];for(const mt in lt)_(lt[mt].object),delete lt[mt];delete et[R.id]}}function q(){w(),h=!0,f!==u&&(f=u,m(f.object))}function w(){u.geometry=null,u.program=null,u.wireframe=!1}return{setup:d,reset:q,resetDefaultState:w,dispose:H,releaseStatesOfGeometry:O,releaseStatesOfProgram:P,initAttributes:C,enableAttribute:y,disableUnusedAttributes:U}}function TE(o,n,a){let s;function u(m){s=m}function f(m,_){o.drawArrays(s,m,_),a.update(_,s,1)}function h(m,_,g){g!==0&&(o.drawArraysInstanced(s,m,_,g),a.update(_,s,g))}function d(m,_,g){if(g===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,m,0,_,0,g);let M=0;for(let T=0;T<g;T++)M+=_[T];a.update(M,s,1)}function x(m,_,g,v){if(g===0)return;const M=n.get("WEBGL_multi_draw");if(M===null)for(let T=0;T<m.length;T++)h(m[T],_[T],v[T]);else{M.multiDrawArraysInstancedWEBGL(s,m,0,_,0,v,0,g);let T=0;for(let C=0;C<g;C++)T+=_[C]*v[C];a.update(T,s,1)}}this.setMode=u,this.render=f,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=x}function AE(o,n,a,s){let u;function f(){if(u!==void 0)return u;if(n.has("EXT_texture_filter_anisotropic")===!0){const P=n.get("EXT_texture_filter_anisotropic");u=o.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else u=0;return u}function h(P){return!(P!==Ui&&s.convert(P)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(P){const q=P===to&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(P!==Ea&&s.convert(P)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==ya&&!q)}function x(P){if(P==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=a.precision!==void 0?a.precision:"highp";const _=x(m);_!==m&&(pe("WebGLRenderer:",m,"not supported, using",_,"instead."),m=_);const g=a.logarithmicDepthBuffer===!0,v=a.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=o.getParameter(o.MAX_TEXTURE_SIZE),y=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),S=o.getParameter(o.MAX_VERTEX_ATTRIBS),U=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),D=o.getParameter(o.MAX_VARYING_VECTORS),L=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),H=T>0,O=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:x,textureFormatReadable:h,textureTypeReadable:d,precision:m,logarithmicDepthBuffer:g,reversedDepthBuffer:v,maxTextures:M,maxVertexTextures:T,maxTextureSize:C,maxCubemapSize:y,maxAttributes:S,maxVertexUniforms:U,maxVaryings:D,maxFragmentUniforms:L,vertexTextures:H,maxSamples:O}}function RE(o){const n=this;let a=null,s=0,u=!1,f=!1;const h=new Vr,d=new me,x={value:null,needsUpdate:!1};this.uniform=x,this.numPlanes=0,this.numIntersection=0,this.init=function(g,v){const M=g.length!==0||v||s!==0||u;return u=v,s=g.length,M},this.beginShadows=function(){f=!0,_(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(g,v){a=_(g,v,0)},this.setState=function(g,v,M){const T=g.clippingPlanes,C=g.clipIntersection,y=g.clipShadows,S=o.get(g);if(!u||T===null||T.length===0||f&&!y)f?_(null):m();else{const U=f?0:s,D=U*4;let L=S.clippingState||null;x.value=L,L=_(T,v,D,M);for(let H=0;H!==D;++H)L[H]=a[H];S.clippingState=L,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=U}};function m(){x.value!==a&&(x.value=a,x.needsUpdate=s>0),n.numPlanes=s,n.numIntersection=0}function _(g,v,M,T){const C=g!==null?g.length:0;let y=null;if(C!==0){if(y=x.value,T!==!0||y===null){const S=M+C*4,U=v.matrixWorldInverse;d.getNormalMatrix(U),(y===null||y.length<S)&&(y=new Float32Array(S));for(let D=0,L=M;D!==C;++D,L+=4)h.copy(g[D]).applyMatrix4(U,d),h.normal.toArray(y,L),y[L+3]=h.constant}x.value=y,x.needsUpdate=!0}return n.numPlanes=C,n.numIntersection=0,y}}function CE(o){let n=new WeakMap;function a(h,d){return d===Fd?h.mapping=Ks:d===Hd&&(h.mapping=Qs),h}function s(h){if(h&&h.isTexture){const d=h.mapping;if(d===Fd||d===Hd)if(n.has(h)){const x=n.get(h).texture;return a(x,h.mapping)}else{const x=h.image;if(x&&x.height>0){const m=new Ab(x.height);return m.fromEquirectangularTexture(o,h),n.set(h,m),h.addEventListener("dispose",u),a(m.texture,h.mapping)}else return null}}return h}function u(h){const d=h.target;d.removeEventListener("dispose",u);const x=n.get(d);x!==void 0&&(n.delete(d),x.dispose())}function f(){n=new WeakMap}return{get:s,dispose:f}}const lr=4,y_=[.125,.215,.35,.446,.526,.582],Xr=20,wE=256,il=new Bb,M_=new Ue;let Td=null,Ad=0,Rd=0,Cd=!1;const DE=new ot;class b_{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(n,a=0,s=.1,u=100,f={}){const{size:h=256,position:d=DE}=f;Td=this._renderer.getRenderTarget(),Ad=this._renderer.getActiveCubeFace(),Rd=this._renderer.getActiveMipmapLevel(),Cd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(h);const x=this._allocateTargets();return x.depthBuffer=!0,this._sceneToCubeUV(n,s,u,x,d),a>0&&this._blur(x,0,0,a),this._applyPMREM(x),this._cleanup(x),x}fromEquirectangular(n,a=null){return this._fromTexture(n,a)}fromCubemap(n,a=null){return this._fromTexture(n,a)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=A_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=T_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodMeshes.length;n++)this._lodMeshes[n].geometry.dispose()}_cleanup(n){this._renderer.setRenderTarget(Td,Ad,Rd),this._renderer.xr.enabled=Cd,n.scissorTest=!1,Ys(n,0,0,n.width,n.height)}_fromTexture(n,a){n.mapping===Ks||n.mapping===Qs?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),Td=this._renderer.getRenderTarget(),Ad=this._renderer.getActiveCubeFace(),Rd=this._renderer.getActiveMipmapLevel(),Cd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=a||this._allocateTargets();return this._textureToCubeUV(n,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),a=4*this._cubeSize,s={magFilter:Si,minFilter:Si,generateMipmaps:!1,type:to,format:Ui,colorSpace:Js,depthBuffer:!1},u=E_(n,a,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==a){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=E_(n,a,s);const{_lodMax:f}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=UE(f)),this._blurMaterial=LE(f,n,a),this._ggxMaterial=NE(f,n,a)}return u}_compileMaterial(n){const a=new Ta(new Li,n);this._renderer.compile(a,il)}_sceneToCubeUV(n,a,s,u,f){const x=new vi(90,1,a,s),m=[1,-1,1,1,1,1],_=[1,1,1,-1,-1,-1],g=this._renderer,v=g.autoClear,M=g.toneMapping;g.getClearColor(M_),g.toneMapping=ur,g.autoClear=!1,g.state.buffers.depth.getReversed()&&(g.setRenderTarget(u),g.clearDepth(),g.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ta(new pl,new ov({name:"PMREM.Background",side:jn,depthWrite:!1,depthTest:!1})));const C=this._backgroundBox,y=C.material;let S=!1;const U=n.background;U?U.isColor&&(y.color.copy(U),n.background=null,S=!0):(y.color.copy(M_),S=!0);for(let D=0;D<6;D++){const L=D%3;L===0?(x.up.set(0,m[D],0),x.position.set(f.x,f.y,f.z),x.lookAt(f.x+_[D],f.y,f.z)):L===1?(x.up.set(0,0,m[D]),x.position.set(f.x,f.y,f.z),x.lookAt(f.x,f.y+_[D],f.z)):(x.up.set(0,m[D],0),x.position.set(f.x,f.y,f.z),x.lookAt(f.x,f.y,f.z+_[D]));const H=this._cubeSize;Ys(u,L*H,D>2?H:0,H,H),g.setRenderTarget(u),S&&g.render(C,x),g.render(n,x)}g.toneMapping=M,g.autoClear=v,n.background=U}_textureToCubeUV(n,a){const s=this._renderer,u=n.mapping===Ks||n.mapping===Qs;u?(this._cubemapMaterial===null&&(this._cubemapMaterial=A_()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=T_());const f=u?this._cubemapMaterial:this._equirectMaterial,h=this._lodMeshes[0];h.material=f;const d=f.uniforms;d.envMap.value=n;const x=this._cubeSize;Ys(a,0,0,3*x,2*x),s.setRenderTarget(a),s.render(h,il)}_applyPMREM(n){const a=this._renderer,s=a.autoClear;a.autoClear=!1;const u=this._lodMeshes.length;for(let f=1;f<u;f++)this._applyGGXFilter(n,f-1,f);a.autoClear=s}_applyGGXFilter(n,a,s){const u=this._renderer,f=this._pingPongRenderTarget,h=this._ggxMaterial,d=this._lodMeshes[s];d.material=h;const x=h.uniforms,m=s/(this._lodMeshes.length-1),_=a/(this._lodMeshes.length-1),g=Math.sqrt(m*m-_*_),v=.05+m*.95,M=g*v,{_lodMax:T}=this,C=this._sizeLods[s],y=3*C*(s>T-lr?s-T+lr:0),S=4*(this._cubeSize-C);x.envMap.value=n.texture,x.roughness.value=M,x.mipInt.value=T-a,Ys(f,y,S,3*C,2*C),u.setRenderTarget(f),u.render(d,il),x.envMap.value=f.texture,x.roughness.value=0,x.mipInt.value=T-s,Ys(n,y,S,3*C,2*C),u.setRenderTarget(n),u.render(d,il)}_blur(n,a,s,u,f){const h=this._pingPongRenderTarget;this._halfBlur(n,h,a,s,u,"latitudinal",f),this._halfBlur(h,n,s,s,u,"longitudinal",f)}_halfBlur(n,a,s,u,f,h,d){const x=this._renderer,m=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&sn("blur direction must be either latitudinal or longitudinal!");const _=3,g=this._lodMeshes[u];g.material=m;const v=m.uniforms,M=this._sizeLods[s]-1,T=isFinite(f)?Math.PI/(2*M):2*Math.PI/(2*Xr-1),C=f/T,y=isFinite(f)?1+Math.floor(_*C):Xr;y>Xr&&pe(`sigmaRadians, ${f}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Xr}`);const S=[];let U=0;for(let P=0;P<Xr;++P){const q=P/C,w=Math.exp(-q*q/2);S.push(w),P===0?U+=w:P<y&&(U+=2*w)}for(let P=0;P<S.length;P++)S[P]=S[P]/U;v.envMap.value=n.texture,v.samples.value=y,v.weights.value=S,v.latitudinal.value=h==="latitudinal",d&&(v.poleAxis.value=d);const{_lodMax:D}=this;v.dTheta.value=T,v.mipInt.value=D-s;const L=this._sizeLods[u],H=3*L*(u>D-lr?u-D+lr:0),O=4*(this._cubeSize-L);Ys(a,H,O,3*L,2*L),x.setRenderTarget(a),x.render(g,il)}}function UE(o){const n=[],a=[],s=[];let u=o;const f=o-lr+1+y_.length;for(let h=0;h<f;h++){const d=Math.pow(2,u);n.push(d);let x=1/d;h>o-lr?x=y_[h-o+lr-1]:h===0&&(x=0),a.push(x);const m=1/(d-2),_=-m,g=1+m,v=[_,_,g,_,g,g,_,_,g,g,_,g],M=6,T=6,C=3,y=2,S=1,U=new Float32Array(C*T*M),D=new Float32Array(y*T*M),L=new Float32Array(S*T*M);for(let O=0;O<M;O++){const P=O%3*2/3-1,q=O>2?0:-1,w=[P,q,0,P+2/3,q,0,P+2/3,q+1,0,P,q,0,P+2/3,q+1,0,P,q+1,0];U.set(w,C*T*O),D.set(v,y*T*O);const R=[O,O,O,O,O,O];L.set(R,S*T*O)}const H=new Li;H.setAttribute("position",new Ni(U,C)),H.setAttribute("uv",new Ni(D,y)),H.setAttribute("faceIndex",new Ni(L,S)),s.push(new Ta(H,null)),u>lr&&u--}return{lodMeshes:s,sizeLods:n,sigmas:a}}function E_(o,n,a){const s=new Wr(o,n,a);return s.texture.mapping=gc,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function Ys(o,n,a,s,u){o.viewport.set(n,a,s,u),o.scissor.set(n,a,s,u)}function NE(o,n,a){return new Aa({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:wE,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/a,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Sc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Ma,depthTest:!1,depthWrite:!1})}function LE(o,n,a){const s=new Float32Array(Xr),u=new ot(0,1,0);return new Aa({name:"SphericalGaussianBlur",defines:{n:Xr,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/a,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:u}},vertexShader:Sc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ma,depthTest:!1,depthWrite:!1})}function T_(){return new Aa({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ma,depthTest:!1,depthWrite:!1})}function A_(){return new Aa({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ma,depthTest:!1,depthWrite:!1})}function Sc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function OE(o){let n=new WeakMap,a=null;function s(d){if(d&&d.isTexture){const x=d.mapping,m=x===Fd||x===Hd,_=x===Ks||x===Qs;if(m||_){let g=n.get(d);const v=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==v)return a===null&&(a=new b_(o)),g=m?a.fromEquirectangular(d,g):a.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,n.set(d,g),g.texture;if(g!==void 0)return g.texture;{const M=d.image;return m&&M&&M.height>0||_&&M&&u(M)?(a===null&&(a=new b_(o)),g=m?a.fromEquirectangular(d):a.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,n.set(d,g),d.addEventListener("dispose",f),g.texture):null}}}return d}function u(d){let x=0;const m=6;for(let _=0;_<m;_++)d[_]!==void 0&&x++;return x===m}function f(d){const x=d.target;x.removeEventListener("dispose",f);const m=n.get(x);m!==void 0&&(n.delete(x),m.dispose())}function h(){n=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:s,dispose:h}}function zE(o){const n={};function a(s){if(n[s]!==void 0)return n[s];const u=o.getExtension(s);return n[s]=u,u}return{has:function(s){return a(s)!==null},init:function(){a("EXT_color_buffer_float"),a("WEBGL_clip_cull_distance"),a("OES_texture_float_linear"),a("EXT_color_buffer_half_float"),a("WEBGL_multisampled_render_to_texture"),a("WEBGL_render_shared_exponent")},get:function(s){const u=a(s);return u===null&&cl("WebGLRenderer: "+s+" extension not supported."),u}}}function PE(o,n,a,s){const u={},f=new WeakMap;function h(g){const v=g.target;v.index!==null&&n.remove(v.index);for(const T in v.attributes)n.remove(v.attributes[T]);v.removeEventListener("dispose",h),delete u[v.id];const M=f.get(v);M&&(n.remove(M),f.delete(v)),s.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,a.memory.geometries--}function d(g,v){return u[v.id]===!0||(v.addEventListener("dispose",h),u[v.id]=!0,a.memory.geometries++),v}function x(g){const v=g.attributes;for(const M in v)n.update(v[M],o.ARRAY_BUFFER)}function m(g){const v=[],M=g.index,T=g.attributes.position;let C=0;if(M!==null){const U=M.array;C=M.version;for(let D=0,L=U.length;D<L;D+=3){const H=U[D+0],O=U[D+1],P=U[D+2];v.push(H,O,O,P,P,H)}}else if(T!==void 0){const U=T.array;C=T.version;for(let D=0,L=U.length/3-1;D<L;D+=3){const H=D+0,O=D+1,P=D+2;v.push(H,O,O,P,P,H)}}else return;const y=new(nv(v)?uv:lv)(v,1);y.version=C;const S=f.get(g);S&&n.remove(S),f.set(g,y)}function _(g){const v=f.get(g);if(v){const M=g.index;M!==null&&v.version<M.version&&m(g)}else m(g);return f.get(g)}return{get:d,update:x,getWireframeAttribute:_}}function IE(o,n,a){let s;function u(v){s=v}let f,h;function d(v){f=v.type,h=v.bytesPerElement}function x(v,M){o.drawElements(s,M,f,v*h),a.update(M,s,1)}function m(v,M,T){T!==0&&(o.drawElementsInstanced(s,M,f,v*h,T),a.update(M,s,T))}function _(v,M,T){if(T===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,M,0,f,v,0,T);let y=0;for(let S=0;S<T;S++)y+=M[S];a.update(y,s,1)}function g(v,M,T,C){if(T===0)return;const y=n.get("WEBGL_multi_draw");if(y===null)for(let S=0;S<v.length;S++)m(v[S]/h,M[S],C[S]);else{y.multiDrawElementsInstancedWEBGL(s,M,0,f,v,0,C,0,T);let S=0;for(let U=0;U<T;U++)S+=M[U]*C[U];a.update(S,s,1)}}this.setMode=u,this.setIndex=d,this.render=x,this.renderInstances=m,this.renderMultiDraw=_,this.renderMultiDrawInstances=g}function BE(o){const n={geometries:0,textures:0},a={frame:0,calls:0,triangles:0,points:0,lines:0};function s(f,h,d){switch(a.calls++,h){case o.TRIANGLES:a.triangles+=d*(f/3);break;case o.LINES:a.lines+=d*(f/2);break;case o.LINE_STRIP:a.lines+=d*(f-1);break;case o.LINE_LOOP:a.lines+=d*f;break;case o.POINTS:a.points+=d*f;break;default:sn("WebGLInfo: Unknown draw mode:",h);break}}function u(){a.calls=0,a.triangles=0,a.points=0,a.lines=0}return{memory:n,render:a,programs:null,autoReset:!0,reset:u,update:s}}function FE(o,n,a){const s=new WeakMap,u=new on;function f(h,d,x){const m=h.morphTargetInfluences,_=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,g=_!==void 0?_.length:0;let v=s.get(d);if(v===void 0||v.count!==g){let R=function(){q.dispose(),s.delete(d),d.removeEventListener("dispose",R)};var M=R;v!==void 0&&v.texture.dispose();const T=d.morphAttributes.position!==void 0,C=d.morphAttributes.normal!==void 0,y=d.morphAttributes.color!==void 0,S=d.morphAttributes.position||[],U=d.morphAttributes.normal||[],D=d.morphAttributes.color||[];let L=0;T===!0&&(L=1),C===!0&&(L=2),y===!0&&(L=3);let H=d.attributes.position.count*L,O=1;H>n.maxTextureSize&&(O=Math.ceil(H/n.maxTextureSize),H=n.maxTextureSize);const P=new Float32Array(H*O*4*g),q=new iv(P,H,O,g);q.type=ya,q.needsUpdate=!0;const w=L*4;for(let G=0;G<g;G++){const et=S[G],lt=U[G],mt=D[G],ct=H*O*4*G;for(let j=0;j<et.count;j++){const rt=j*w;T===!0&&(u.fromBufferAttribute(et,j),P[ct+rt+0]=u.x,P[ct+rt+1]=u.y,P[ct+rt+2]=u.z,P[ct+rt+3]=0),C===!0&&(u.fromBufferAttribute(lt,j),P[ct+rt+4]=u.x,P[ct+rt+5]=u.y,P[ct+rt+6]=u.z,P[ct+rt+7]=0),y===!0&&(u.fromBufferAttribute(mt,j),P[ct+rt+8]=u.x,P[ct+rt+9]=u.y,P[ct+rt+10]=u.z,P[ct+rt+11]=mt.itemSize===4?u.w:1)}}v={count:g,texture:q,size:new Ne(H,O)},s.set(d,v),d.addEventListener("dispose",R)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)x.getUniforms().setValue(o,"morphTexture",h.morphTexture,a);else{let T=0;for(let y=0;y<m.length;y++)T+=m[y];const C=d.morphTargetsRelative?1:1-T;x.getUniforms().setValue(o,"morphTargetBaseInfluence",C),x.getUniforms().setValue(o,"morphTargetInfluences",m)}x.getUniforms().setValue(o,"morphTargetsTexture",v.texture,a),x.getUniforms().setValue(o,"morphTargetsTextureSize",v.size)}return{update:f}}function HE(o,n,a,s){let u=new WeakMap;function f(x){const m=s.render.frame,_=x.geometry,g=n.get(x,_);if(u.get(g)!==m&&(n.update(g),u.set(g,m)),x.isInstancedMesh&&(x.hasEventListener("dispose",d)===!1&&x.addEventListener("dispose",d),u.get(x)!==m&&(a.update(x.instanceMatrix,o.ARRAY_BUFFER),x.instanceColor!==null&&a.update(x.instanceColor,o.ARRAY_BUFFER),u.set(x,m))),x.isSkinnedMesh){const v=x.skeleton;u.get(v)!==m&&(v.update(),u.set(v,m))}return g}function h(){u=new WeakMap}function d(x){const m=x.target;m.removeEventListener("dispose",d),a.remove(m.instanceMatrix),m.instanceColor!==null&&a.remove(m.instanceColor)}return{update:f,dispose:h}}const _v=new Hn,R_=new mv(1,1),vv=new iv,Sv=new ub,yv=new hv,C_=[],w_=[],D_=new Float32Array(16),U_=new Float32Array(9),N_=new Float32Array(4);function io(o,n,a){const s=o[0];if(s<=0||s>0)return o;const u=n*a;let f=C_[u];if(f===void 0&&(f=new Float32Array(u),C_[u]=f),n!==0){s.toArray(f,0);for(let h=1,d=0;h!==n;++h)d+=a,o[h].toArray(f,d)}return f}function xn(o,n){if(o.length!==n.length)return!1;for(let a=0,s=o.length;a<s;a++)if(o[a]!==n[a])return!1;return!0}function gn(o,n){for(let a=0,s=n.length;a<s;a++)o[a]=n[a]}function yc(o,n){let a=w_[n];a===void 0&&(a=new Int32Array(n),w_[n]=a);for(let s=0;s!==n;++s)a[s]=o.allocateTextureUnit();return a}function VE(o,n){const a=this.cache;a[0]!==n&&(o.uniform1f(this.addr,n),a[0]=n)}function GE(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y)&&(o.uniform2f(this.addr,n.x,n.y),a[0]=n.x,a[1]=n.y);else{if(xn(a,n))return;o.uniform2fv(this.addr,n),gn(a,n)}}function XE(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z)&&(o.uniform3f(this.addr,n.x,n.y,n.z),a[0]=n.x,a[1]=n.y,a[2]=n.z);else if(n.r!==void 0)(a[0]!==n.r||a[1]!==n.g||a[2]!==n.b)&&(o.uniform3f(this.addr,n.r,n.g,n.b),a[0]=n.r,a[1]=n.g,a[2]=n.b);else{if(xn(a,n))return;o.uniform3fv(this.addr,n),gn(a,n)}}function qE(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z||a[3]!==n.w)&&(o.uniform4f(this.addr,n.x,n.y,n.z,n.w),a[0]=n.x,a[1]=n.y,a[2]=n.z,a[3]=n.w);else{if(xn(a,n))return;o.uniform4fv(this.addr,n),gn(a,n)}}function kE(o,n){const a=this.cache,s=n.elements;if(s===void 0){if(xn(a,n))return;o.uniformMatrix2fv(this.addr,!1,n),gn(a,n)}else{if(xn(a,s))return;N_.set(s),o.uniformMatrix2fv(this.addr,!1,N_),gn(a,s)}}function YE(o,n){const a=this.cache,s=n.elements;if(s===void 0){if(xn(a,n))return;o.uniformMatrix3fv(this.addr,!1,n),gn(a,n)}else{if(xn(a,s))return;U_.set(s),o.uniformMatrix3fv(this.addr,!1,U_),gn(a,s)}}function WE(o,n){const a=this.cache,s=n.elements;if(s===void 0){if(xn(a,n))return;o.uniformMatrix4fv(this.addr,!1,n),gn(a,n)}else{if(xn(a,s))return;D_.set(s),o.uniformMatrix4fv(this.addr,!1,D_),gn(a,s)}}function jE(o,n){const a=this.cache;a[0]!==n&&(o.uniform1i(this.addr,n),a[0]=n)}function ZE(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y)&&(o.uniform2i(this.addr,n.x,n.y),a[0]=n.x,a[1]=n.y);else{if(xn(a,n))return;o.uniform2iv(this.addr,n),gn(a,n)}}function KE(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z)&&(o.uniform3i(this.addr,n.x,n.y,n.z),a[0]=n.x,a[1]=n.y,a[2]=n.z);else{if(xn(a,n))return;o.uniform3iv(this.addr,n),gn(a,n)}}function QE(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z||a[3]!==n.w)&&(o.uniform4i(this.addr,n.x,n.y,n.z,n.w),a[0]=n.x,a[1]=n.y,a[2]=n.z,a[3]=n.w);else{if(xn(a,n))return;o.uniform4iv(this.addr,n),gn(a,n)}}function JE(o,n){const a=this.cache;a[0]!==n&&(o.uniform1ui(this.addr,n),a[0]=n)}function $E(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y)&&(o.uniform2ui(this.addr,n.x,n.y),a[0]=n.x,a[1]=n.y);else{if(xn(a,n))return;o.uniform2uiv(this.addr,n),gn(a,n)}}function tT(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z)&&(o.uniform3ui(this.addr,n.x,n.y,n.z),a[0]=n.x,a[1]=n.y,a[2]=n.z);else{if(xn(a,n))return;o.uniform3uiv(this.addr,n),gn(a,n)}}function eT(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z||a[3]!==n.w)&&(o.uniform4ui(this.addr,n.x,n.y,n.z,n.w),a[0]=n.x,a[1]=n.y,a[2]=n.z,a[3]=n.w);else{if(xn(a,n))return;o.uniform4uiv(this.addr,n),gn(a,n)}}function nT(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u);let f;this.type===o.SAMPLER_2D_SHADOW?(R_.compareFunction=ev,f=R_):f=_v,a.setTexture2D(n||f,u)}function iT(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),a.setTexture3D(n||Sv,u)}function aT(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),a.setTextureCube(n||yv,u)}function rT(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),a.setTexture2DArray(n||vv,u)}function sT(o){switch(o){case 5126:return VE;case 35664:return GE;case 35665:return XE;case 35666:return qE;case 35674:return kE;case 35675:return YE;case 35676:return WE;case 5124:case 35670:return jE;case 35667:case 35671:return ZE;case 35668:case 35672:return KE;case 35669:case 35673:return QE;case 5125:return JE;case 36294:return $E;case 36295:return tT;case 36296:return eT;case 35678:case 36198:case 36298:case 36306:case 35682:return nT;case 35679:case 36299:case 36307:return iT;case 35680:case 36300:case 36308:case 36293:return aT;case 36289:case 36303:case 36311:case 36292:return rT}}function oT(o,n){o.uniform1fv(this.addr,n)}function lT(o,n){const a=io(n,this.size,2);o.uniform2fv(this.addr,a)}function uT(o,n){const a=io(n,this.size,3);o.uniform3fv(this.addr,a)}function cT(o,n){const a=io(n,this.size,4);o.uniform4fv(this.addr,a)}function fT(o,n){const a=io(n,this.size,4);o.uniformMatrix2fv(this.addr,!1,a)}function hT(o,n){const a=io(n,this.size,9);o.uniformMatrix3fv(this.addr,!1,a)}function dT(o,n){const a=io(n,this.size,16);o.uniformMatrix4fv(this.addr,!1,a)}function pT(o,n){o.uniform1iv(this.addr,n)}function mT(o,n){o.uniform2iv(this.addr,n)}function xT(o,n){o.uniform3iv(this.addr,n)}function gT(o,n){o.uniform4iv(this.addr,n)}function _T(o,n){o.uniform1uiv(this.addr,n)}function vT(o,n){o.uniform2uiv(this.addr,n)}function ST(o,n){o.uniform3uiv(this.addr,n)}function yT(o,n){o.uniform4uiv(this.addr,n)}function MT(o,n,a){const s=this.cache,u=n.length,f=yc(a,u);xn(s,f)||(o.uniform1iv(this.addr,f),gn(s,f));for(let h=0;h!==u;++h)a.setTexture2D(n[h]||_v,f[h])}function bT(o,n,a){const s=this.cache,u=n.length,f=yc(a,u);xn(s,f)||(o.uniform1iv(this.addr,f),gn(s,f));for(let h=0;h!==u;++h)a.setTexture3D(n[h]||Sv,f[h])}function ET(o,n,a){const s=this.cache,u=n.length,f=yc(a,u);xn(s,f)||(o.uniform1iv(this.addr,f),gn(s,f));for(let h=0;h!==u;++h)a.setTextureCube(n[h]||yv,f[h])}function TT(o,n,a){const s=this.cache,u=n.length,f=yc(a,u);xn(s,f)||(o.uniform1iv(this.addr,f),gn(s,f));for(let h=0;h!==u;++h)a.setTexture2DArray(n[h]||vv,f[h])}function AT(o){switch(o){case 5126:return oT;case 35664:return lT;case 35665:return uT;case 35666:return cT;case 35674:return fT;case 35675:return hT;case 35676:return dT;case 5124:case 35670:return pT;case 35667:case 35671:return mT;case 35668:case 35672:return xT;case 35669:case 35673:return gT;case 5125:return _T;case 36294:return vT;case 36295:return ST;case 36296:return yT;case 35678:case 36198:case 36298:case 36306:case 35682:return MT;case 35679:case 36299:case 36307:return bT;case 35680:case 36300:case 36308:case 36293:return ET;case 36289:case 36303:case 36311:case 36292:return TT}}class RT{constructor(n,a,s){this.id=n,this.addr=s,this.cache=[],this.type=a.type,this.setValue=sT(a.type)}}class CT{constructor(n,a,s){this.id=n,this.addr=s,this.cache=[],this.type=a.type,this.size=a.size,this.setValue=AT(a.type)}}class wT{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,a,s){const u=this.seq;for(let f=0,h=u.length;f!==h;++f){const d=u[f];d.setValue(n,a[d.id],s)}}}const wd=/(\w+)(\])?(\[|\.)?/g;function L_(o,n){o.seq.push(n),o.map[n.id]=n}function DT(o,n,a){const s=o.name,u=s.length;for(wd.lastIndex=0;;){const f=wd.exec(s),h=wd.lastIndex;let d=f[1];const x=f[2]==="]",m=f[3];if(x&&(d=d|0),m===void 0||m==="["&&h+2===u){L_(a,m===void 0?new RT(d,o,n):new CT(d,o,n));break}else{let g=a.map[d];g===void 0&&(g=new wT(d),L_(a,g)),a=g}}}class dc{constructor(n,a){this.seq=[],this.map={};const s=n.getProgramParameter(a,n.ACTIVE_UNIFORMS);for(let u=0;u<s;++u){const f=n.getActiveUniform(a,u),h=n.getUniformLocation(a,f.name);DT(f,h,this)}}setValue(n,a,s,u){const f=this.map[a];f!==void 0&&f.setValue(n,s,u)}setOptional(n,a,s){const u=a[s];u!==void 0&&this.setValue(n,s,u)}static upload(n,a,s,u){for(let f=0,h=a.length;f!==h;++f){const d=a[f],x=s[d.id];x.needsUpdate!==!1&&d.setValue(n,x.value,u)}}static seqWithValue(n,a){const s=[];for(let u=0,f=n.length;u!==f;++u){const h=n[u];h.id in a&&s.push(h)}return s}}function O_(o,n,a){const s=o.createShader(n);return o.shaderSource(s,a),o.compileShader(s),s}const UT=37297;let NT=0;function LT(o,n){const a=o.split(`
`),s=[],u=Math.max(n-6,0),f=Math.min(n+6,a.length);for(let h=u;h<f;h++){const d=h+1;s.push(`${d===n?">":" "} ${d}: ${a[h]}`)}return s.join(`
`)}const z_=new me;function OT(o){Oe._getMatrix(z_,Oe.workingColorSpace,o);const n=`mat3( ${z_.elements.map(a=>a.toFixed(4))} )`;switch(Oe.getTransfer(o)){case pc:return[n,"LinearTransferOETF"];case ke:return[n,"sRGBTransferOETF"];default:return pe("WebGLProgram: Unsupported color space: ",o),[n,"LinearTransferOETF"]}}function P_(o,n,a){const s=o.getShaderParameter(n,o.COMPILE_STATUS),f=(o.getShaderInfoLog(n)||"").trim();if(s&&f==="")return"";const h=/ERROR: 0:(\d+)/.exec(f);if(h){const d=parseInt(h[1]);return a.toUpperCase()+`

`+f+`

`+LT(o.getShaderSource(n),d)}else return f}function zT(o,n){const a=OT(n);return[`vec4 ${o}( vec4 value ) {`,`	return ${a[1]}( vec4( value.rgb * ${a[0]}, value.a ) );`,"}"].join(`
`)}function PT(o,n){let a;switch(n){case IM:a="Linear";break;case BM:a="Reinhard";break;case FM:a="Cineon";break;case HM:a="ACESFilmic";break;case GM:a="AgX";break;case XM:a="Neutral";break;case VM:a="Custom";break;default:pe("WebGLProgram: Unsupported toneMapping:",n),a="Linear"}return"vec3 "+o+"( vec3 color ) { return "+a+"ToneMapping( color ); }"}const lc=new ot;function IT(){Oe.getLuminanceCoefficients(lc);const o=lc.x.toFixed(4),n=lc.y.toFixed(4),a=lc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${n}, ${a} );`,"	return dot( weights, rgb );","}"].join(`
`)}function BT(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rl).join(`
`)}function FT(o){const n=[];for(const a in o){const s=o[a];s!==!1&&n.push("#define "+a+" "+s)}return n.join(`
`)}function HT(o,n){const a={},s=o.getProgramParameter(n,o.ACTIVE_ATTRIBUTES);for(let u=0;u<s;u++){const f=o.getActiveAttrib(n,u),h=f.name;let d=1;f.type===o.FLOAT_MAT2&&(d=2),f.type===o.FLOAT_MAT3&&(d=3),f.type===o.FLOAT_MAT4&&(d=4),a[h]={type:f.type,location:o.getAttribLocation(n,h),locationSize:d}}return a}function rl(o){return o!==""}function I_(o,n){const a=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,a).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function B_(o,n){return o.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const VT=/^[ \t]*#include +<([\w\d./]+)>/gm;function vp(o){return o.replace(VT,XT)}const GT=new Map;function XT(o,n){let a=ge[n];if(a===void 0){const s=GT.get(n);if(s!==void 0)a=ge[s],pe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,s);else throw new Error("Can not resolve #include <"+n+">")}return vp(a)}const qT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function F_(o){return o.replace(qT,kT)}function kT(o,n,a,s){let u="";for(let f=parseInt(n);f<parseInt(a);f++)u+=s.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return u}function H_(o){let n=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?n+=`
#define HIGH_PRECISION`:o.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}function YT(o){let n="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===q_?n="SHADOWMAP_TYPE_PCF":o.shadowMapType===xM?n="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===_a&&(n="SHADOWMAP_TYPE_VSM"),n}function WT(o){let n="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case Ks:case Qs:n="ENVMAP_TYPE_CUBE";break;case gc:n="ENVMAP_TYPE_CUBE_UV";break}return n}function jT(o){let n="ENVMAP_MODE_REFLECTION";return o.envMap&&o.envMapMode===Qs&&(n="ENVMAP_MODE_REFRACTION"),n}function ZT(o){let n="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case k_:n="ENVMAP_BLENDING_MULTIPLY";break;case zM:n="ENVMAP_BLENDING_MIX";break;case PM:n="ENVMAP_BLENDING_ADD";break}return n}function KT(o){const n=o.envMapCubeUVHeight;if(n===null)return null;const a=Math.log2(n)-2,s=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,a),112)),texelHeight:s,maxMip:a}}function QT(o,n,a,s){const u=o.getContext(),f=a.defines;let h=a.vertexShader,d=a.fragmentShader;const x=YT(a),m=WT(a),_=jT(a),g=ZT(a),v=KT(a),M=BT(a),T=FT(f),C=u.createProgram();let y,S,U=a.glslVersion?"#version "+a.glslVersion+`
`:"";a.isRawShaderMaterial?(y=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,T].filter(rl).join(`
`),y.length>0&&(y+=`
`),S=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,T].filter(rl).join(`
`),S.length>0&&(S+=`
`)):(y=[H_(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,T,a.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",a.batching?"#define USE_BATCHING":"",a.batchingColor?"#define USE_BATCHING_COLOR":"",a.instancing?"#define USE_INSTANCING":"",a.instancingColor?"#define USE_INSTANCING_COLOR":"",a.instancingMorph?"#define USE_INSTANCING_MORPH":"",a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.map?"#define USE_MAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+_:"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.displacementMap?"#define USE_DISPLACEMENTMAP":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.mapUv?"#define MAP_UV "+a.mapUv:"",a.alphaMapUv?"#define ALPHAMAP_UV "+a.alphaMapUv:"",a.lightMapUv?"#define LIGHTMAP_UV "+a.lightMapUv:"",a.aoMapUv?"#define AOMAP_UV "+a.aoMapUv:"",a.emissiveMapUv?"#define EMISSIVEMAP_UV "+a.emissiveMapUv:"",a.bumpMapUv?"#define BUMPMAP_UV "+a.bumpMapUv:"",a.normalMapUv?"#define NORMALMAP_UV "+a.normalMapUv:"",a.displacementMapUv?"#define DISPLACEMENTMAP_UV "+a.displacementMapUv:"",a.metalnessMapUv?"#define METALNESSMAP_UV "+a.metalnessMapUv:"",a.roughnessMapUv?"#define ROUGHNESSMAP_UV "+a.roughnessMapUv:"",a.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+a.anisotropyMapUv:"",a.clearcoatMapUv?"#define CLEARCOATMAP_UV "+a.clearcoatMapUv:"",a.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+a.clearcoatNormalMapUv:"",a.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+a.clearcoatRoughnessMapUv:"",a.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+a.iridescenceMapUv:"",a.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+a.iridescenceThicknessMapUv:"",a.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+a.sheenColorMapUv:"",a.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+a.sheenRoughnessMapUv:"",a.specularMapUv?"#define SPECULARMAP_UV "+a.specularMapUv:"",a.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+a.specularColorMapUv:"",a.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+a.specularIntensityMapUv:"",a.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+a.transmissionMapUv:"",a.thicknessMapUv?"#define THICKNESSMAP_UV "+a.thicknessMapUv:"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.flatShading?"#define FLAT_SHADED":"",a.skinning?"#define USE_SKINNING":"",a.morphTargets?"#define USE_MORPHTARGETS":"",a.morphNormals&&a.flatShading===!1?"#define USE_MORPHNORMALS":"",a.morphColors?"#define USE_MORPHCOLORS":"",a.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+a.morphTextureStride:"",a.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+a.morphTargetsCount:"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+x:"",a.sizeAttenuation?"#define USE_SIZEATTENUATION":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rl).join(`
`),S=[H_(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,T,a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",a.map?"#define USE_MAP":"",a.matcap?"#define USE_MATCAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+m:"",a.envMap?"#define "+_:"",a.envMap?"#define "+g:"",v?"#define CUBEUV_TEXEL_WIDTH "+v.texelWidth:"",v?"#define CUBEUV_TEXEL_HEIGHT "+v.texelHeight:"",v?"#define CUBEUV_MAX_MIP "+v.maxMip+".0":"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoat?"#define USE_CLEARCOAT":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.dispersion?"#define USE_DISPERSION":"",a.iridescence?"#define USE_IRIDESCENCE":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaTest?"#define USE_ALPHATEST":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.sheen?"#define USE_SHEEN":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors||a.instancingColor||a.batchingColor?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.gradientMap?"#define USE_GRADIENTMAP":"",a.flatShading?"#define FLAT_SHADED":"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+x:"",a.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",a.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",a.toneMapping!==ur?"#define TONE_MAPPING":"",a.toneMapping!==ur?ge.tonemapping_pars_fragment:"",a.toneMapping!==ur?PT("toneMapping",a.toneMapping):"",a.dithering?"#define DITHERING":"",a.opaque?"#define OPAQUE":"",ge.colorspace_pars_fragment,zT("linearToOutputTexel",a.outputColorSpace),IT(),a.useDepthPacking?"#define DEPTH_PACKING "+a.depthPacking:"",`
`].filter(rl).join(`
`)),h=vp(h),h=I_(h,a),h=B_(h,a),d=vp(d),d=I_(d,a),d=B_(d,a),h=F_(h),d=F_(d),a.isRawShaderMaterial!==!0&&(U=`#version 300 es
`,y=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,S=["#define varying in",a.glslVersion===$g?"":"layout(location = 0) out highp vec4 pc_fragColor;",a.glslVersion===$g?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const D=U+y+h,L=U+S+d,H=O_(u,u.VERTEX_SHADER,D),O=O_(u,u.FRAGMENT_SHADER,L);u.attachShader(C,H),u.attachShader(C,O),a.index0AttributeName!==void 0?u.bindAttribLocation(C,0,a.index0AttributeName):a.morphTargets===!0&&u.bindAttribLocation(C,0,"position"),u.linkProgram(C);function P(G){if(o.debug.checkShaderErrors){const et=u.getProgramInfoLog(C)||"",lt=u.getShaderInfoLog(H)||"",mt=u.getShaderInfoLog(O)||"",ct=et.trim(),j=lt.trim(),rt=mt.trim();let K=!0,gt=!0;if(u.getProgramParameter(C,u.LINK_STATUS)===!1)if(K=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(u,C,H,O);else{const _t=P_(u,H,"vertex"),kt=P_(u,O,"fragment");sn("THREE.WebGLProgram: Shader Error "+u.getError()+" - VALIDATE_STATUS "+u.getProgramParameter(C,u.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+ct+`
`+_t+`
`+kt)}else ct!==""?pe("WebGLProgram: Program Info Log:",ct):(j===""||rt==="")&&(gt=!1);gt&&(G.diagnostics={runnable:K,programLog:ct,vertexShader:{log:j,prefix:y},fragmentShader:{log:rt,prefix:S}})}u.deleteShader(H),u.deleteShader(O),q=new dc(u,C),w=HT(u,C)}let q;this.getUniforms=function(){return q===void 0&&P(this),q};let w;this.getAttributes=function(){return w===void 0&&P(this),w};let R=a.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=u.getProgramParameter(C,UT)),R},this.destroy=function(){s.releaseStatesOfProgram(this),u.deleteProgram(C),this.program=void 0},this.type=a.shaderType,this.name=a.shaderName,this.id=NT++,this.cacheKey=n,this.usedTimes=1,this.program=C,this.vertexShader=H,this.fragmentShader=O,this}let JT=0;class $T{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const a=n.vertexShader,s=n.fragmentShader,u=this._getShaderStage(a),f=this._getShaderStage(s),h=this._getShaderCacheForMaterial(n);return h.has(u)===!1&&(h.add(u),u.usedTimes++),h.has(f)===!1&&(h.add(f),f.usedTimes++),this}remove(n){const a=this.materialCache.get(n);for(const s of a)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const a=this.materialCache;let s=a.get(n);return s===void 0&&(s=new Set,a.set(n,s)),s}_getShaderStage(n){const a=this.shaderCache;let s=a.get(n);return s===void 0&&(s=new t2(n),a.set(n,s)),s}}class t2{constructor(n){this.id=JT++,this.code=n,this.usedTimes=0}}function e2(o,n,a,s,u,f,h){const d=new rv,x=new $T,m=new Set,_=[],g=u.logarithmicDepthBuffer,v=u.vertexTextures;let M=u.precision;const T={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function C(w){return m.add(w),w===0?"uv":`uv${w}`}function y(w,R,G,et,lt){const mt=et.fog,ct=lt.geometry,j=w.isMeshStandardMaterial?et.environment:null,rt=(w.isMeshStandardMaterial?a:n).get(w.envMap||j),K=rt&&rt.mapping===gc?rt.image.height:null,gt=T[w.type];w.precision!==null&&(M=u.getMaxPrecision(w.precision),M!==w.precision&&pe("WebGLProgram.getParameters:",w.precision,"not supported, using",M,"instead."));const _t=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,kt=_t!==void 0?_t.length:0;let fe=0;ct.morphAttributes.position!==void 0&&(fe=1),ct.morphAttributes.normal!==void 0&&(fe=2),ct.morphAttributes.color!==void 0&&(fe=3);let be,I,ft,J;if(gt){const Ce=Yi[gt];be=Ce.vertexShader,I=Ce.fragmentShader}else be=w.vertexShader,I=w.fragmentShader,x.update(w),ft=x.getVertexShaderID(w),J=x.getFragmentShaderID(w);const nt=o.getRenderTarget(),yt=o.state.buffers.depth.getReversed(),zt=lt.isInstancedMesh===!0,Rt=lt.isBatchedMesh===!0,Mt=!!w.map,Vt=!!w.matcap,oe=!!rt,Xe=!!w.aoMap,F=!!w.lightMap,le=!!w.bumpMap,Jt=!!w.normalMap,te=!!w.displacementMap,Bt=!!w.emissiveMap,Be=!!w.metalnessMap,Yt=!!w.roughnessMap,re=w.anisotropy>0,N=w.clearcoat>0,E=w.dispersion>0,tt=w.iridescence>0,pt=w.sheen>0,vt=w.transmission>0,ut=re&&!!w.anisotropyMap,Gt=N&&!!w.clearcoatMap,Nt=N&&!!w.clearcoatNormalMap,Kt=N&&!!w.clearcoatRoughnessMap,Wt=tt&&!!w.iridescenceMap,St=tt&&!!w.iridescenceThicknessMap,Ct=pt&&!!w.sheenColorMap,ee=pt&&!!w.sheenRoughnessMap,$t=!!w.specularMap,Ft=!!w.specularColorMap,se=!!w.specularIntensityMap,B=vt&&!!w.transmissionMap,Lt=vt&&!!w.thicknessMap,wt=!!w.gradientMap,Dt=!!w.alphaMap,bt=w.alphaTest>0,xt=!!w.alphaHash,Xt=!!w.extensions;let ue=ur;w.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(ue=o.toneMapping);const Ye={shaderID:gt,shaderType:w.type,shaderName:w.name,vertexShader:be,fragmentShader:I,defines:w.defines,customVertexShaderID:ft,customFragmentShaderID:J,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:M,batching:Rt,batchingColor:Rt&&lt._colorsTexture!==null,instancing:zt,instancingColor:zt&&lt.instanceColor!==null,instancingMorph:zt&&lt.morphTexture!==null,supportsVertexTextures:v,outputColorSpace:nt===null?o.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:Js,alphaToCoverage:!!w.alphaToCoverage,map:Mt,matcap:Vt,envMap:oe,envMapMode:oe&&rt.mapping,envMapCubeUVHeight:K,aoMap:Xe,lightMap:F,bumpMap:le,normalMap:Jt,displacementMap:v&&te,emissiveMap:Bt,normalMapObjectSpace:Jt&&w.normalMapType===WM,normalMapTangentSpace:Jt&&w.normalMapType===tv,metalnessMap:Be,roughnessMap:Yt,anisotropy:re,anisotropyMap:ut,clearcoat:N,clearcoatMap:Gt,clearcoatNormalMap:Nt,clearcoatRoughnessMap:Kt,dispersion:E,iridescence:tt,iridescenceMap:Wt,iridescenceThicknessMap:St,sheen:pt,sheenColorMap:Ct,sheenRoughnessMap:ee,specularMap:$t,specularColorMap:Ft,specularIntensityMap:se,transmission:vt,transmissionMap:B,thicknessMap:Lt,gradientMap:wt,opaque:w.transparent===!1&&w.blending===Ws&&w.alphaToCoverage===!1,alphaMap:Dt,alphaTest:bt,alphaHash:xt,combine:w.combine,mapUv:Mt&&C(w.map.channel),aoMapUv:Xe&&C(w.aoMap.channel),lightMapUv:F&&C(w.lightMap.channel),bumpMapUv:le&&C(w.bumpMap.channel),normalMapUv:Jt&&C(w.normalMap.channel),displacementMapUv:te&&C(w.displacementMap.channel),emissiveMapUv:Bt&&C(w.emissiveMap.channel),metalnessMapUv:Be&&C(w.metalnessMap.channel),roughnessMapUv:Yt&&C(w.roughnessMap.channel),anisotropyMapUv:ut&&C(w.anisotropyMap.channel),clearcoatMapUv:Gt&&C(w.clearcoatMap.channel),clearcoatNormalMapUv:Nt&&C(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Kt&&C(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Wt&&C(w.iridescenceMap.channel),iridescenceThicknessMapUv:St&&C(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&C(w.sheenColorMap.channel),sheenRoughnessMapUv:ee&&C(w.sheenRoughnessMap.channel),specularMapUv:$t&&C(w.specularMap.channel),specularColorMapUv:Ft&&C(w.specularColorMap.channel),specularIntensityMapUv:se&&C(w.specularIntensityMap.channel),transmissionMapUv:B&&C(w.transmissionMap.channel),thicknessMapUv:Lt&&C(w.thicknessMap.channel),alphaMapUv:Dt&&C(w.alphaMap.channel),vertexTangents:!!ct.attributes.tangent&&(Jt||re),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,pointsUvs:lt.isPoints===!0&&!!ct.attributes.uv&&(Mt||Dt),fog:!!mt,useFog:w.fog===!0,fogExp2:!!mt&&mt.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:yt,skinning:lt.isSkinnedMesh===!0,morphTargets:ct.morphAttributes.position!==void 0,morphNormals:ct.morphAttributes.normal!==void 0,morphColors:ct.morphAttributes.color!==void 0,morphTargetsCount:kt,morphTextureStride:fe,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:w.dithering,shadowMapEnabled:o.shadowMap.enabled&&G.length>0,shadowMapType:o.shadowMap.type,toneMapping:ue,decodeVideoTexture:Mt&&w.map.isVideoTexture===!0&&Oe.getTransfer(w.map.colorSpace)===ke,decodeVideoTextureEmissive:Bt&&w.emissiveMap.isVideoTexture===!0&&Oe.getTransfer(w.emissiveMap.colorSpace)===ke,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===va,flipSided:w.side===jn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Xt&&w.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&w.extensions.multiDraw===!0||Rt)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ye.vertexUv1s=m.has(1),Ye.vertexUv2s=m.has(2),Ye.vertexUv3s=m.has(3),m.clear(),Ye}function S(w){const R=[];if(w.shaderID?R.push(w.shaderID):(R.push(w.customVertexShaderID),R.push(w.customFragmentShaderID)),w.defines!==void 0)for(const G in w.defines)R.push(G),R.push(w.defines[G]);return w.isRawShaderMaterial===!1&&(U(R,w),D(R,w),R.push(o.outputColorSpace)),R.push(w.customProgramCacheKey),R.join()}function U(w,R){w.push(R.precision),w.push(R.outputColorSpace),w.push(R.envMapMode),w.push(R.envMapCubeUVHeight),w.push(R.mapUv),w.push(R.alphaMapUv),w.push(R.lightMapUv),w.push(R.aoMapUv),w.push(R.bumpMapUv),w.push(R.normalMapUv),w.push(R.displacementMapUv),w.push(R.emissiveMapUv),w.push(R.metalnessMapUv),w.push(R.roughnessMapUv),w.push(R.anisotropyMapUv),w.push(R.clearcoatMapUv),w.push(R.clearcoatNormalMapUv),w.push(R.clearcoatRoughnessMapUv),w.push(R.iridescenceMapUv),w.push(R.iridescenceThicknessMapUv),w.push(R.sheenColorMapUv),w.push(R.sheenRoughnessMapUv),w.push(R.specularMapUv),w.push(R.specularColorMapUv),w.push(R.specularIntensityMapUv),w.push(R.transmissionMapUv),w.push(R.thicknessMapUv),w.push(R.combine),w.push(R.fogExp2),w.push(R.sizeAttenuation),w.push(R.morphTargetsCount),w.push(R.morphAttributeCount),w.push(R.numDirLights),w.push(R.numPointLights),w.push(R.numSpotLights),w.push(R.numSpotLightMaps),w.push(R.numHemiLights),w.push(R.numRectAreaLights),w.push(R.numDirLightShadows),w.push(R.numPointLightShadows),w.push(R.numSpotLightShadows),w.push(R.numSpotLightShadowsWithMaps),w.push(R.numLightProbes),w.push(R.shadowMapType),w.push(R.toneMapping),w.push(R.numClippingPlanes),w.push(R.numClipIntersection),w.push(R.depthPacking)}function D(w,R){d.disableAll(),R.supportsVertexTextures&&d.enable(0),R.instancing&&d.enable(1),R.instancingColor&&d.enable(2),R.instancingMorph&&d.enable(3),R.matcap&&d.enable(4),R.envMap&&d.enable(5),R.normalMapObjectSpace&&d.enable(6),R.normalMapTangentSpace&&d.enable(7),R.clearcoat&&d.enable(8),R.iridescence&&d.enable(9),R.alphaTest&&d.enable(10),R.vertexColors&&d.enable(11),R.vertexAlphas&&d.enable(12),R.vertexUv1s&&d.enable(13),R.vertexUv2s&&d.enable(14),R.vertexUv3s&&d.enable(15),R.vertexTangents&&d.enable(16),R.anisotropy&&d.enable(17),R.alphaHash&&d.enable(18),R.batching&&d.enable(19),R.dispersion&&d.enable(20),R.batchingColor&&d.enable(21),R.gradientMap&&d.enable(22),w.push(d.mask),d.disableAll(),R.fog&&d.enable(0),R.useFog&&d.enable(1),R.flatShading&&d.enable(2),R.logarithmicDepthBuffer&&d.enable(3),R.reversedDepthBuffer&&d.enable(4),R.skinning&&d.enable(5),R.morphTargets&&d.enable(6),R.morphNormals&&d.enable(7),R.morphColors&&d.enable(8),R.premultipliedAlpha&&d.enable(9),R.shadowMapEnabled&&d.enable(10),R.doubleSided&&d.enable(11),R.flipSided&&d.enable(12),R.useDepthPacking&&d.enable(13),R.dithering&&d.enable(14),R.transmission&&d.enable(15),R.sheen&&d.enable(16),R.opaque&&d.enable(17),R.pointsUvs&&d.enable(18),R.decodeVideoTexture&&d.enable(19),R.decodeVideoTextureEmissive&&d.enable(20),R.alphaToCoverage&&d.enable(21),w.push(d.mask)}function L(w){const R=T[w.type];let G;if(R){const et=Yi[R];G=Mb.clone(et.uniforms)}else G=w.uniforms;return G}function H(w,R){let G;for(let et=0,lt=_.length;et<lt;et++){const mt=_[et];if(mt.cacheKey===R){G=mt,++G.usedTimes;break}}return G===void 0&&(G=new QT(o,R,w,f),_.push(G)),G}function O(w){if(--w.usedTimes===0){const R=_.indexOf(w);_[R]=_[_.length-1],_.pop(),w.destroy()}}function P(w){x.remove(w)}function q(){x.dispose()}return{getParameters:y,getProgramCacheKey:S,getUniforms:L,acquireProgram:H,releaseProgram:O,releaseShaderCache:P,programs:_,dispose:q}}function n2(){let o=new WeakMap;function n(h){return o.has(h)}function a(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function s(h){o.delete(h)}function u(h,d,x){o.get(h)[d]=x}function f(){o=new WeakMap}return{has:n,get:a,remove:s,update:u,dispose:f}}function i2(o,n){return o.groupOrder!==n.groupOrder?o.groupOrder-n.groupOrder:o.renderOrder!==n.renderOrder?o.renderOrder-n.renderOrder:o.material.id!==n.material.id?o.material.id-n.material.id:o.z!==n.z?o.z-n.z:o.id-n.id}function V_(o,n){return o.groupOrder!==n.groupOrder?o.groupOrder-n.groupOrder:o.renderOrder!==n.renderOrder?o.renderOrder-n.renderOrder:o.z!==n.z?n.z-o.z:o.id-n.id}function G_(){const o=[];let n=0;const a=[],s=[],u=[];function f(){n=0,a.length=0,s.length=0,u.length=0}function h(g,v,M,T,C,y){let S=o[n];return S===void 0?(S={id:g.id,object:g,geometry:v,material:M,groupOrder:T,renderOrder:g.renderOrder,z:C,group:y},o[n]=S):(S.id=g.id,S.object=g,S.geometry=v,S.material=M,S.groupOrder=T,S.renderOrder=g.renderOrder,S.z=C,S.group=y),n++,S}function d(g,v,M,T,C,y){const S=h(g,v,M,T,C,y);M.transmission>0?s.push(S):M.transparent===!0?u.push(S):a.push(S)}function x(g,v,M,T,C,y){const S=h(g,v,M,T,C,y);M.transmission>0?s.unshift(S):M.transparent===!0?u.unshift(S):a.unshift(S)}function m(g,v){a.length>1&&a.sort(g||i2),s.length>1&&s.sort(v||V_),u.length>1&&u.sort(v||V_)}function _(){for(let g=n,v=o.length;g<v;g++){const M=o[g];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:a,transmissive:s,transparent:u,init:f,push:d,unshift:x,finish:_,sort:m}}function a2(){let o=new WeakMap;function n(s,u){const f=o.get(s);let h;return f===void 0?(h=new G_,o.set(s,[h])):u>=f.length?(h=new G_,f.push(h)):h=f[u],h}function a(){o=new WeakMap}return{get:n,dispose:a}}function r2(){const o={};return{get:function(n){if(o[n.id]!==void 0)return o[n.id];let a;switch(n.type){case"DirectionalLight":a={direction:new ot,color:new Ue};break;case"SpotLight":a={position:new ot,direction:new ot,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":a={position:new ot,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":a={direction:new ot,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":a={color:new Ue,position:new ot,halfWidth:new ot,halfHeight:new ot};break}return o[n.id]=a,a}}}function s2(){const o={};return{get:function(n){if(o[n.id]!==void 0)return o[n.id];let a;switch(n.type){case"DirectionalLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[n.id]=a,a}}}let o2=0;function l2(o,n){return(n.castShadow?2:0)-(o.castShadow?2:0)+(n.map?1:0)-(o.map?1:0)}function u2(o){const n=new r2,a=s2(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)s.probe.push(new ot);const u=new ot,f=new pn,h=new pn;function d(m){let _=0,g=0,v=0;for(let w=0;w<9;w++)s.probe[w].set(0,0,0);let M=0,T=0,C=0,y=0,S=0,U=0,D=0,L=0,H=0,O=0,P=0;m.sort(l2);for(let w=0,R=m.length;w<R;w++){const G=m[w],et=G.color,lt=G.intensity,mt=G.distance,ct=G.shadow&&G.shadow.map?G.shadow.map.texture:null;if(G.isAmbientLight)_+=et.r*lt,g+=et.g*lt,v+=et.b*lt;else if(G.isLightProbe){for(let j=0;j<9;j++)s.probe[j].addScaledVector(G.sh.coefficients[j],lt);P++}else if(G.isDirectionalLight){const j=n.get(G);if(j.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const rt=G.shadow,K=a.get(G);K.shadowIntensity=rt.intensity,K.shadowBias=rt.bias,K.shadowNormalBias=rt.normalBias,K.shadowRadius=rt.radius,K.shadowMapSize=rt.mapSize,s.directionalShadow[M]=K,s.directionalShadowMap[M]=ct,s.directionalShadowMatrix[M]=G.shadow.matrix,U++}s.directional[M]=j,M++}else if(G.isSpotLight){const j=n.get(G);j.position.setFromMatrixPosition(G.matrixWorld),j.color.copy(et).multiplyScalar(lt),j.distance=mt,j.coneCos=Math.cos(G.angle),j.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),j.decay=G.decay,s.spot[C]=j;const rt=G.shadow;if(G.map&&(s.spotLightMap[H]=G.map,H++,rt.updateMatrices(G),G.castShadow&&O++),s.spotLightMatrix[C]=rt.matrix,G.castShadow){const K=a.get(G);K.shadowIntensity=rt.intensity,K.shadowBias=rt.bias,K.shadowNormalBias=rt.normalBias,K.shadowRadius=rt.radius,K.shadowMapSize=rt.mapSize,s.spotShadow[C]=K,s.spotShadowMap[C]=ct,L++}C++}else if(G.isRectAreaLight){const j=n.get(G);j.color.copy(et).multiplyScalar(lt),j.halfWidth.set(G.width*.5,0,0),j.halfHeight.set(0,G.height*.5,0),s.rectArea[y]=j,y++}else if(G.isPointLight){const j=n.get(G);if(j.color.copy(G.color).multiplyScalar(G.intensity),j.distance=G.distance,j.decay=G.decay,G.castShadow){const rt=G.shadow,K=a.get(G);K.shadowIntensity=rt.intensity,K.shadowBias=rt.bias,K.shadowNormalBias=rt.normalBias,K.shadowRadius=rt.radius,K.shadowMapSize=rt.mapSize,K.shadowCameraNear=rt.camera.near,K.shadowCameraFar=rt.camera.far,s.pointShadow[T]=K,s.pointShadowMap[T]=ct,s.pointShadowMatrix[T]=G.shadow.matrix,D++}s.point[T]=j,T++}else if(G.isHemisphereLight){const j=n.get(G);j.skyColor.copy(G.color).multiplyScalar(lt),j.groundColor.copy(G.groundColor).multiplyScalar(lt),s.hemi[S]=j,S++}}y>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Pt.LTC_FLOAT_1,s.rectAreaLTC2=Pt.LTC_FLOAT_2):(s.rectAreaLTC1=Pt.LTC_HALF_1,s.rectAreaLTC2=Pt.LTC_HALF_2)),s.ambient[0]=_,s.ambient[1]=g,s.ambient[2]=v;const q=s.hash;(q.directionalLength!==M||q.pointLength!==T||q.spotLength!==C||q.rectAreaLength!==y||q.hemiLength!==S||q.numDirectionalShadows!==U||q.numPointShadows!==D||q.numSpotShadows!==L||q.numSpotMaps!==H||q.numLightProbes!==P)&&(s.directional.length=M,s.spot.length=C,s.rectArea.length=y,s.point.length=T,s.hemi.length=S,s.directionalShadow.length=U,s.directionalShadowMap.length=U,s.pointShadow.length=D,s.pointShadowMap.length=D,s.spotShadow.length=L,s.spotShadowMap.length=L,s.directionalShadowMatrix.length=U,s.pointShadowMatrix.length=D,s.spotLightMatrix.length=L+H-O,s.spotLightMap.length=H,s.numSpotLightShadowsWithMaps=O,s.numLightProbes=P,q.directionalLength=M,q.pointLength=T,q.spotLength=C,q.rectAreaLength=y,q.hemiLength=S,q.numDirectionalShadows=U,q.numPointShadows=D,q.numSpotShadows=L,q.numSpotMaps=H,q.numLightProbes=P,s.version=o2++)}function x(m,_){let g=0,v=0,M=0,T=0,C=0;const y=_.matrixWorldInverse;for(let S=0,U=m.length;S<U;S++){const D=m[S];if(D.isDirectionalLight){const L=s.directional[g];L.direction.setFromMatrixPosition(D.matrixWorld),u.setFromMatrixPosition(D.target.matrixWorld),L.direction.sub(u),L.direction.transformDirection(y),g++}else if(D.isSpotLight){const L=s.spot[M];L.position.setFromMatrixPosition(D.matrixWorld),L.position.applyMatrix4(y),L.direction.setFromMatrixPosition(D.matrixWorld),u.setFromMatrixPosition(D.target.matrixWorld),L.direction.sub(u),L.direction.transformDirection(y),M++}else if(D.isRectAreaLight){const L=s.rectArea[T];L.position.setFromMatrixPosition(D.matrixWorld),L.position.applyMatrix4(y),h.identity(),f.copy(D.matrixWorld),f.premultiply(y),h.extractRotation(f),L.halfWidth.set(D.width*.5,0,0),L.halfHeight.set(0,D.height*.5,0),L.halfWidth.applyMatrix4(h),L.halfHeight.applyMatrix4(h),T++}else if(D.isPointLight){const L=s.point[v];L.position.setFromMatrixPosition(D.matrixWorld),L.position.applyMatrix4(y),v++}else if(D.isHemisphereLight){const L=s.hemi[C];L.direction.setFromMatrixPosition(D.matrixWorld),L.direction.transformDirection(y),C++}}}return{setup:d,setupView:x,state:s}}function X_(o){const n=new u2(o),a=[],s=[];function u(_){m.camera=_,a.length=0,s.length=0}function f(_){a.push(_)}function h(_){s.push(_)}function d(){n.setup(a)}function x(_){n.setupView(a,_)}const m={lightsArray:a,shadowsArray:s,camera:null,lights:n,transmissionRenderTarget:{}};return{init:u,state:m,setupLights:d,setupLightsView:x,pushLight:f,pushShadow:h}}function c2(o){let n=new WeakMap;function a(u,f=0){const h=n.get(u);let d;return h===void 0?(d=new X_(o),n.set(u,[d])):f>=h.length?(d=new X_(o),h.push(d)):d=h[f],d}function s(){n=new WeakMap}return{get:a,dispose:s}}const f2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,h2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function d2(o,n,a){let s=new dv;const u=new Ne,f=new Ne,h=new on,d=new Pb({depthPacking:YM}),x=new Ib,m={},_=a.maxTextureSize,g={[cr]:jn,[jn]:cr,[va]:va},v=new Aa({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:f2,fragmentShader:h2}),M=v.clone();M.defines.HORIZONTAL_PASS=1;const T=new Li;T.setAttribute("position",new Ni(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const C=new Ta(T,v),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=q_;let S=this.type;this.render=function(O,P,q){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||O.length===0)return;const w=o.getRenderTarget(),R=o.getActiveCubeFace(),G=o.getActiveMipmapLevel(),et=o.state;et.setBlending(Ma),et.buffers.depth.getReversed()===!0?et.buffers.color.setClear(0,0,0,0):et.buffers.color.setClear(1,1,1,1),et.buffers.depth.setTest(!0),et.setScissorTest(!1);const lt=S!==_a&&this.type===_a,mt=S===_a&&this.type!==_a;for(let ct=0,j=O.length;ct<j;ct++){const rt=O[ct],K=rt.shadow;if(K===void 0){pe("WebGLShadowMap:",rt,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;u.copy(K.mapSize);const gt=K.getFrameExtents();if(u.multiply(gt),f.copy(K.mapSize),(u.x>_||u.y>_)&&(u.x>_&&(f.x=Math.floor(_/gt.x),u.x=f.x*gt.x,K.mapSize.x=f.x),u.y>_&&(f.y=Math.floor(_/gt.y),u.y=f.y*gt.y,K.mapSize.y=f.y)),K.map===null||lt===!0||mt===!0){const kt=this.type!==_a?{minFilter:si,magFilter:si}:{};K.map!==null&&K.map.dispose(),K.map=new Wr(u.x,u.y,kt),K.map.texture.name=rt.name+".shadowMap",K.camera.updateProjectionMatrix()}o.setRenderTarget(K.map),o.clear();const _t=K.getViewportCount();for(let kt=0;kt<_t;kt++){const fe=K.getViewport(kt);h.set(f.x*fe.x,f.y*fe.y,f.x*fe.z,f.y*fe.w),et.viewport(h),K.updateMatrices(rt,kt),s=K.getFrustum(),L(P,q,K.camera,rt,this.type)}K.isPointLightShadow!==!0&&this.type===_a&&U(K,q),K.needsUpdate=!1}S=this.type,y.needsUpdate=!1,o.setRenderTarget(w,R,G)};function U(O,P){const q=n.update(C);v.defines.VSM_SAMPLES!==O.blurSamples&&(v.defines.VSM_SAMPLES=O.blurSamples,M.defines.VSM_SAMPLES=O.blurSamples,v.needsUpdate=!0,M.needsUpdate=!0),O.mapPass===null&&(O.mapPass=new Wr(u.x,u.y)),v.uniforms.shadow_pass.value=O.map.texture,v.uniforms.resolution.value=O.mapSize,v.uniforms.radius.value=O.radius,o.setRenderTarget(O.mapPass),o.clear(),o.renderBufferDirect(P,null,q,v,C,null),M.uniforms.shadow_pass.value=O.mapPass.texture,M.uniforms.resolution.value=O.mapSize,M.uniforms.radius.value=O.radius,o.setRenderTarget(O.map),o.clear(),o.renderBufferDirect(P,null,q,M,C,null)}function D(O,P,q,w){let R=null;const G=q.isPointLight===!0?O.customDistanceMaterial:O.customDepthMaterial;if(G!==void 0)R=G;else if(R=q.isPointLight===!0?x:d,o.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){const et=R.uuid,lt=P.uuid;let mt=m[et];mt===void 0&&(mt={},m[et]=mt);let ct=mt[lt];ct===void 0&&(ct=R.clone(),mt[lt]=ct,P.addEventListener("dispose",H)),R=ct}if(R.visible=P.visible,R.wireframe=P.wireframe,w===_a?R.side=P.shadowSide!==null?P.shadowSide:P.side:R.side=P.shadowSide!==null?P.shadowSide:g[P.side],R.alphaMap=P.alphaMap,R.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,R.map=P.map,R.clipShadows=P.clipShadows,R.clippingPlanes=P.clippingPlanes,R.clipIntersection=P.clipIntersection,R.displacementMap=P.displacementMap,R.displacementScale=P.displacementScale,R.displacementBias=P.displacementBias,R.wireframeLinewidth=P.wireframeLinewidth,R.linewidth=P.linewidth,q.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const et=o.properties.get(R);et.light=q}return R}function L(O,P,q,w,R){if(O.visible===!1)return;if(O.layers.test(P.layers)&&(O.isMesh||O.isLine||O.isPoints)&&(O.castShadow||O.receiveShadow&&R===_a)&&(!O.frustumCulled||s.intersectsObject(O))){O.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,O.matrixWorld);const lt=n.update(O),mt=O.material;if(Array.isArray(mt)){const ct=lt.groups;for(let j=0,rt=ct.length;j<rt;j++){const K=ct[j],gt=mt[K.materialIndex];if(gt&&gt.visible){const _t=D(O,gt,w,R);O.onBeforeShadow(o,O,P,q,lt,_t,K),o.renderBufferDirect(q,null,lt,_t,O,K),O.onAfterShadow(o,O,P,q,lt,_t,K)}}}else if(mt.visible){const ct=D(O,mt,w,R);O.onBeforeShadow(o,O,P,q,lt,ct,null),o.renderBufferDirect(q,null,lt,ct,O,null),O.onAfterShadow(o,O,P,q,lt,ct,null)}}const et=O.children;for(let lt=0,mt=et.length;lt<mt;lt++)L(et[lt],P,q,w,R)}function H(O){O.target.removeEventListener("dispose",H);for(const q in m){const w=m[q],R=O.target.uuid;R in w&&(w[R].dispose(),delete w[R])}}}const p2={[Nd]:Ld,[Od]:Id,[zd]:Bd,[Zs]:Pd,[Ld]:Nd,[Id]:Od,[Bd]:zd,[Pd]:Zs};function m2(o,n){function a(){let B=!1;const Lt=new on;let wt=null;const Dt=new on(0,0,0,0);return{setMask:function(bt){wt!==bt&&!B&&(o.colorMask(bt,bt,bt,bt),wt=bt)},setLocked:function(bt){B=bt},setClear:function(bt,xt,Xt,ue,Ye){Ye===!0&&(bt*=ue,xt*=ue,Xt*=ue),Lt.set(bt,xt,Xt,ue),Dt.equals(Lt)===!1&&(o.clearColor(bt,xt,Xt,ue),Dt.copy(Lt))},reset:function(){B=!1,wt=null,Dt.set(-1,0,0,0)}}}function s(){let B=!1,Lt=!1,wt=null,Dt=null,bt=null;return{setReversed:function(xt){if(Lt!==xt){const Xt=n.get("EXT_clip_control");xt?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT),Lt=xt;const ue=bt;bt=null,this.setClear(ue)}},getReversed:function(){return Lt},setTest:function(xt){xt?nt(o.DEPTH_TEST):yt(o.DEPTH_TEST)},setMask:function(xt){wt!==xt&&!B&&(o.depthMask(xt),wt=xt)},setFunc:function(xt){if(Lt&&(xt=p2[xt]),Dt!==xt){switch(xt){case Nd:o.depthFunc(o.NEVER);break;case Ld:o.depthFunc(o.ALWAYS);break;case Od:o.depthFunc(o.LESS);break;case Zs:o.depthFunc(o.LEQUAL);break;case zd:o.depthFunc(o.EQUAL);break;case Pd:o.depthFunc(o.GEQUAL);break;case Id:o.depthFunc(o.GREATER);break;case Bd:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Dt=xt}},setLocked:function(xt){B=xt},setClear:function(xt){bt!==xt&&(Lt&&(xt=1-xt),o.clearDepth(xt),bt=xt)},reset:function(){B=!1,wt=null,Dt=null,bt=null,Lt=!1}}}function u(){let B=!1,Lt=null,wt=null,Dt=null,bt=null,xt=null,Xt=null,ue=null,Ye=null;return{setTest:function(Ce){B||(Ce?nt(o.STENCIL_TEST):yt(o.STENCIL_TEST))},setMask:function(Ce){Lt!==Ce&&!B&&(o.stencilMask(Ce),Lt=Ce)},setFunc:function(Ce,Je,ln){(wt!==Ce||Dt!==Je||bt!==ln)&&(o.stencilFunc(Ce,Je,ln),wt=Ce,Dt=Je,bt=ln)},setOp:function(Ce,Je,ln){(xt!==Ce||Xt!==Je||ue!==ln)&&(o.stencilOp(Ce,Je,ln),xt=Ce,Xt=Je,ue=ln)},setLocked:function(Ce){B=Ce},setClear:function(Ce){Ye!==Ce&&(o.clearStencil(Ce),Ye=Ce)},reset:function(){B=!1,Lt=null,wt=null,Dt=null,bt=null,xt=null,Xt=null,ue=null,Ye=null}}}const f=new a,h=new s,d=new u,x=new WeakMap,m=new WeakMap;let _={},g={},v=new WeakMap,M=[],T=null,C=!1,y=null,S=null,U=null,D=null,L=null,H=null,O=null,P=new Ue(0,0,0),q=0,w=!1,R=null,G=null,et=null,lt=null,mt=null;const ct=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let j=!1,rt=0;const K=o.getParameter(o.VERSION);K.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(K)[1]),j=rt>=1):K.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),j=rt>=2);let gt=null,_t={};const kt=o.getParameter(o.SCISSOR_BOX),fe=o.getParameter(o.VIEWPORT),be=new on().fromArray(kt),I=new on().fromArray(fe);function ft(B,Lt,wt,Dt){const bt=new Uint8Array(4),xt=o.createTexture();o.bindTexture(B,xt),o.texParameteri(B,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(B,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Xt=0;Xt<wt;Xt++)B===o.TEXTURE_3D||B===o.TEXTURE_2D_ARRAY?o.texImage3D(Lt,0,o.RGBA,1,1,Dt,0,o.RGBA,o.UNSIGNED_BYTE,bt):o.texImage2D(Lt+Xt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,bt);return xt}const J={};J[o.TEXTURE_2D]=ft(o.TEXTURE_2D,o.TEXTURE_2D,1),J[o.TEXTURE_CUBE_MAP]=ft(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[o.TEXTURE_2D_ARRAY]=ft(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),J[o.TEXTURE_3D]=ft(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),h.setClear(1),d.setClear(0),nt(o.DEPTH_TEST),h.setFunc(Zs),le(!1),Jt(Wg),nt(o.CULL_FACE),Xe(Ma);function nt(B){_[B]!==!0&&(o.enable(B),_[B]=!0)}function yt(B){_[B]!==!1&&(o.disable(B),_[B]=!1)}function zt(B,Lt){return g[B]!==Lt?(o.bindFramebuffer(B,Lt),g[B]=Lt,B===o.DRAW_FRAMEBUFFER&&(g[o.FRAMEBUFFER]=Lt),B===o.FRAMEBUFFER&&(g[o.DRAW_FRAMEBUFFER]=Lt),!0):!1}function Rt(B,Lt){let wt=M,Dt=!1;if(B){wt=v.get(Lt),wt===void 0&&(wt=[],v.set(Lt,wt));const bt=B.textures;if(wt.length!==bt.length||wt[0]!==o.COLOR_ATTACHMENT0){for(let xt=0,Xt=bt.length;xt<Xt;xt++)wt[xt]=o.COLOR_ATTACHMENT0+xt;wt.length=bt.length,Dt=!0}}else wt[0]!==o.BACK&&(wt[0]=o.BACK,Dt=!0);Dt&&o.drawBuffers(wt)}function Mt(B){return T!==B?(o.useProgram(B),T=B,!0):!1}const Vt={[Gr]:o.FUNC_ADD,[_M]:o.FUNC_SUBTRACT,[vM]:o.FUNC_REVERSE_SUBTRACT};Vt[SM]=o.MIN,Vt[yM]=o.MAX;const oe={[MM]:o.ZERO,[bM]:o.ONE,[EM]:o.SRC_COLOR,[Dd]:o.SRC_ALPHA,[DM]:o.SRC_ALPHA_SATURATE,[CM]:o.DST_COLOR,[AM]:o.DST_ALPHA,[TM]:o.ONE_MINUS_SRC_COLOR,[Ud]:o.ONE_MINUS_SRC_ALPHA,[wM]:o.ONE_MINUS_DST_COLOR,[RM]:o.ONE_MINUS_DST_ALPHA,[UM]:o.CONSTANT_COLOR,[NM]:o.ONE_MINUS_CONSTANT_COLOR,[LM]:o.CONSTANT_ALPHA,[OM]:o.ONE_MINUS_CONSTANT_ALPHA};function Xe(B,Lt,wt,Dt,bt,xt,Xt,ue,Ye,Ce){if(B===Ma){C===!0&&(yt(o.BLEND),C=!1);return}if(C===!1&&(nt(o.BLEND),C=!0),B!==gM){if(B!==y||Ce!==w){if((S!==Gr||L!==Gr)&&(o.blendEquation(o.FUNC_ADD),S=Gr,L=Gr),Ce)switch(B){case Ws:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case jg:o.blendFunc(o.ONE,o.ONE);break;case Zg:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Kg:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:sn("WebGLState: Invalid blending: ",B);break}else switch(B){case Ws:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case jg:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case Zg:sn("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kg:sn("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:sn("WebGLState: Invalid blending: ",B);break}U=null,D=null,H=null,O=null,P.set(0,0,0),q=0,y=B,w=Ce}return}bt=bt||Lt,xt=xt||wt,Xt=Xt||Dt,(Lt!==S||bt!==L)&&(o.blendEquationSeparate(Vt[Lt],Vt[bt]),S=Lt,L=bt),(wt!==U||Dt!==D||xt!==H||Xt!==O)&&(o.blendFuncSeparate(oe[wt],oe[Dt],oe[xt],oe[Xt]),U=wt,D=Dt,H=xt,O=Xt),(ue.equals(P)===!1||Ye!==q)&&(o.blendColor(ue.r,ue.g,ue.b,Ye),P.copy(ue),q=Ye),y=B,w=!1}function F(B,Lt){B.side===va?yt(o.CULL_FACE):nt(o.CULL_FACE);let wt=B.side===jn;Lt&&(wt=!wt),le(wt),B.blending===Ws&&B.transparent===!1?Xe(Ma):Xe(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),h.setFunc(B.depthFunc),h.setTest(B.depthTest),h.setMask(B.depthWrite),f.setMask(B.colorWrite);const Dt=B.stencilWrite;d.setTest(Dt),Dt&&(d.setMask(B.stencilWriteMask),d.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),d.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Bt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?nt(o.SAMPLE_ALPHA_TO_COVERAGE):yt(o.SAMPLE_ALPHA_TO_COVERAGE)}function le(B){R!==B&&(B?o.frontFace(o.CW):o.frontFace(o.CCW),R=B)}function Jt(B){B!==pM?(nt(o.CULL_FACE),B!==G&&(B===Wg?o.cullFace(o.BACK):B===mM?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):yt(o.CULL_FACE),G=B}function te(B){B!==et&&(j&&o.lineWidth(B),et=B)}function Bt(B,Lt,wt){B?(nt(o.POLYGON_OFFSET_FILL),(lt!==Lt||mt!==wt)&&(o.polygonOffset(Lt,wt),lt=Lt,mt=wt)):yt(o.POLYGON_OFFSET_FILL)}function Be(B){B?nt(o.SCISSOR_TEST):yt(o.SCISSOR_TEST)}function Yt(B){B===void 0&&(B=o.TEXTURE0+ct-1),gt!==B&&(o.activeTexture(B),gt=B)}function re(B,Lt,wt){wt===void 0&&(gt===null?wt=o.TEXTURE0+ct-1:wt=gt);let Dt=_t[wt];Dt===void 0&&(Dt={type:void 0,texture:void 0},_t[wt]=Dt),(Dt.type!==B||Dt.texture!==Lt)&&(gt!==wt&&(o.activeTexture(wt),gt=wt),o.bindTexture(B,Lt||J[B]),Dt.type=B,Dt.texture=Lt)}function N(){const B=_t[gt];B!==void 0&&B.type!==void 0&&(o.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function E(){try{o.compressedTexImage2D(...arguments)}catch(B){B("WebGLState:",B)}}function tt(){try{o.compressedTexImage3D(...arguments)}catch(B){B("WebGLState:",B)}}function pt(){try{o.texSubImage2D(...arguments)}catch(B){B("WebGLState:",B)}}function vt(){try{o.texSubImage3D(...arguments)}catch(B){B("WebGLState:",B)}}function ut(){try{o.compressedTexSubImage2D(...arguments)}catch(B){B("WebGLState:",B)}}function Gt(){try{o.compressedTexSubImage3D(...arguments)}catch(B){B("WebGLState:",B)}}function Nt(){try{o.texStorage2D(...arguments)}catch(B){B("WebGLState:",B)}}function Kt(){try{o.texStorage3D(...arguments)}catch(B){B("WebGLState:",B)}}function Wt(){try{o.texImage2D(...arguments)}catch(B){B("WebGLState:",B)}}function St(){try{o.texImage3D(...arguments)}catch(B){B("WebGLState:",B)}}function Ct(B){be.equals(B)===!1&&(o.scissor(B.x,B.y,B.z,B.w),be.copy(B))}function ee(B){I.equals(B)===!1&&(o.viewport(B.x,B.y,B.z,B.w),I.copy(B))}function $t(B,Lt){let wt=m.get(Lt);wt===void 0&&(wt=new WeakMap,m.set(Lt,wt));let Dt=wt.get(B);Dt===void 0&&(Dt=o.getUniformBlockIndex(Lt,B.name),wt.set(B,Dt))}function Ft(B,Lt){const Dt=m.get(Lt).get(B);x.get(Lt)!==Dt&&(o.uniformBlockBinding(Lt,Dt,B.__bindingPointIndex),x.set(Lt,Dt))}function se(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),_={},gt=null,_t={},g={},v=new WeakMap,M=[],T=null,C=!1,y=null,S=null,U=null,D=null,L=null,H=null,O=null,P=new Ue(0,0,0),q=0,w=!1,R=null,G=null,et=null,lt=null,mt=null,be.set(0,0,o.canvas.width,o.canvas.height),I.set(0,0,o.canvas.width,o.canvas.height),f.reset(),h.reset(),d.reset()}return{buffers:{color:f,depth:h,stencil:d},enable:nt,disable:yt,bindFramebuffer:zt,drawBuffers:Rt,useProgram:Mt,setBlending:Xe,setMaterial:F,setFlipSided:le,setCullFace:Jt,setLineWidth:te,setPolygonOffset:Bt,setScissorTest:Be,activeTexture:Yt,bindTexture:re,unbindTexture:N,compressedTexImage2D:E,compressedTexImage3D:tt,texImage2D:Wt,texImage3D:St,updateUBOMapping:$t,uniformBlockBinding:Ft,texStorage2D:Nt,texStorage3D:Kt,texSubImage2D:pt,texSubImage3D:vt,compressedTexSubImage2D:ut,compressedTexSubImage3D:Gt,scissor:Ct,viewport:ee,reset:se}}function x2(o,n,a,s,u,f,h){const d=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,x=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new Ne,_=new WeakMap;let g;const v=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function T(N,E){return M?new OffscreenCanvas(N,E):xc("canvas")}function C(N,E,tt){let pt=1;const vt=re(N);if((vt.width>tt||vt.height>tt)&&(pt=tt/Math.max(vt.width,vt.height)),pt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const ut=Math.floor(pt*vt.width),Gt=Math.floor(pt*vt.height);g===void 0&&(g=T(ut,Gt));const Nt=E?T(ut,Gt):g;return Nt.width=ut,Nt.height=Gt,Nt.getContext("2d").drawImage(N,0,0,ut,Gt),pe("WebGLRenderer: Texture has been resized from ("+vt.width+"x"+vt.height+") to ("+ut+"x"+Gt+")."),Nt}else return"data"in N&&pe("WebGLRenderer: Image in DataTexture is too big ("+vt.width+"x"+vt.height+")."),N;return N}function y(N){return N.generateMipmaps}function S(N){o.generateMipmap(N)}function U(N){return N.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?o.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function D(N,E,tt,pt,vt=!1){if(N!==null){if(o[N]!==void 0)return o[N];pe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let ut=E;if(E===o.RED&&(tt===o.FLOAT&&(ut=o.R32F),tt===o.HALF_FLOAT&&(ut=o.R16F),tt===o.UNSIGNED_BYTE&&(ut=o.R8)),E===o.RED_INTEGER&&(tt===o.UNSIGNED_BYTE&&(ut=o.R8UI),tt===o.UNSIGNED_SHORT&&(ut=o.R16UI),tt===o.UNSIGNED_INT&&(ut=o.R32UI),tt===o.BYTE&&(ut=o.R8I),tt===o.SHORT&&(ut=o.R16I),tt===o.INT&&(ut=o.R32I)),E===o.RG&&(tt===o.FLOAT&&(ut=o.RG32F),tt===o.HALF_FLOAT&&(ut=o.RG16F),tt===o.UNSIGNED_BYTE&&(ut=o.RG8)),E===o.RG_INTEGER&&(tt===o.UNSIGNED_BYTE&&(ut=o.RG8UI),tt===o.UNSIGNED_SHORT&&(ut=o.RG16UI),tt===o.UNSIGNED_INT&&(ut=o.RG32UI),tt===o.BYTE&&(ut=o.RG8I),tt===o.SHORT&&(ut=o.RG16I),tt===o.INT&&(ut=o.RG32I)),E===o.RGB_INTEGER&&(tt===o.UNSIGNED_BYTE&&(ut=o.RGB8UI),tt===o.UNSIGNED_SHORT&&(ut=o.RGB16UI),tt===o.UNSIGNED_INT&&(ut=o.RGB32UI),tt===o.BYTE&&(ut=o.RGB8I),tt===o.SHORT&&(ut=o.RGB16I),tt===o.INT&&(ut=o.RGB32I)),E===o.RGBA_INTEGER&&(tt===o.UNSIGNED_BYTE&&(ut=o.RGBA8UI),tt===o.UNSIGNED_SHORT&&(ut=o.RGBA16UI),tt===o.UNSIGNED_INT&&(ut=o.RGBA32UI),tt===o.BYTE&&(ut=o.RGBA8I),tt===o.SHORT&&(ut=o.RGBA16I),tt===o.INT&&(ut=o.RGBA32I)),E===o.RGB&&(tt===o.UNSIGNED_INT_5_9_9_9_REV&&(ut=o.RGB9_E5),tt===o.UNSIGNED_INT_10F_11F_11F_REV&&(ut=o.R11F_G11F_B10F)),E===o.RGBA){const Gt=vt?pc:Oe.getTransfer(pt);tt===o.FLOAT&&(ut=o.RGBA32F),tt===o.HALF_FLOAT&&(ut=o.RGBA16F),tt===o.UNSIGNED_BYTE&&(ut=Gt===ke?o.SRGB8_ALPHA8:o.RGBA8),tt===o.UNSIGNED_SHORT_4_4_4_4&&(ut=o.RGBA4),tt===o.UNSIGNED_SHORT_5_5_5_1&&(ut=o.RGB5_A1)}return(ut===o.R16F||ut===o.R32F||ut===o.RG16F||ut===o.RG32F||ut===o.RGBA16F||ut===o.RGBA32F)&&n.get("EXT_color_buffer_float"),ut}function L(N,E){let tt;return N?E===null||E===Yr||E===ol?tt=o.DEPTH24_STENCIL8:E===ya?tt=o.DEPTH32F_STENCIL8:E===sl&&(tt=o.DEPTH24_STENCIL8,pe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Yr||E===ol?tt=o.DEPTH_COMPONENT24:E===ya?tt=o.DEPTH_COMPONENT32F:E===sl&&(tt=o.DEPTH_COMPONENT16),tt}function H(N,E){return y(N)===!0||N.isFramebufferTexture&&N.minFilter!==si&&N.minFilter!==Si?Math.log2(Math.max(E.width,E.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?E.mipmaps.length:1}function O(N){const E=N.target;E.removeEventListener("dispose",O),q(E),E.isVideoTexture&&_.delete(E)}function P(N){const E=N.target;E.removeEventListener("dispose",P),R(E)}function q(N){const E=s.get(N);if(E.__webglInit===void 0)return;const tt=N.source,pt=v.get(tt);if(pt){const vt=pt[E.__cacheKey];vt.usedTimes--,vt.usedTimes===0&&w(N),Object.keys(pt).length===0&&v.delete(tt)}s.remove(N)}function w(N){const E=s.get(N);o.deleteTexture(E.__webglTexture);const tt=N.source,pt=v.get(tt);delete pt[E.__cacheKey],h.memory.textures--}function R(N){const E=s.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),s.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let pt=0;pt<6;pt++){if(Array.isArray(E.__webglFramebuffer[pt]))for(let vt=0;vt<E.__webglFramebuffer[pt].length;vt++)o.deleteFramebuffer(E.__webglFramebuffer[pt][vt]);else o.deleteFramebuffer(E.__webglFramebuffer[pt]);E.__webglDepthbuffer&&o.deleteRenderbuffer(E.__webglDepthbuffer[pt])}else{if(Array.isArray(E.__webglFramebuffer))for(let pt=0;pt<E.__webglFramebuffer.length;pt++)o.deleteFramebuffer(E.__webglFramebuffer[pt]);else o.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&o.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&o.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let pt=0;pt<E.__webglColorRenderbuffer.length;pt++)E.__webglColorRenderbuffer[pt]&&o.deleteRenderbuffer(E.__webglColorRenderbuffer[pt]);E.__webglDepthRenderbuffer&&o.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const tt=N.textures;for(let pt=0,vt=tt.length;pt<vt;pt++){const ut=s.get(tt[pt]);ut.__webglTexture&&(o.deleteTexture(ut.__webglTexture),h.memory.textures--),s.remove(tt[pt])}s.remove(N)}let G=0;function et(){G=0}function lt(){const N=G;return N>=u.maxTextures&&pe("WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+u.maxTextures),G+=1,N}function mt(N){const E=[];return E.push(N.wrapS),E.push(N.wrapT),E.push(N.wrapR||0),E.push(N.magFilter),E.push(N.minFilter),E.push(N.anisotropy),E.push(N.internalFormat),E.push(N.format),E.push(N.type),E.push(N.generateMipmaps),E.push(N.premultiplyAlpha),E.push(N.flipY),E.push(N.unpackAlignment),E.push(N.colorSpace),E.join()}function ct(N,E){const tt=s.get(N);if(N.isVideoTexture&&Be(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&tt.__version!==N.version){const pt=N.image;if(pt===null)pe("WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)pe("WebGLRenderer: Texture marked for update but image is incomplete");else{J(tt,N,E);return}}else N.isExternalTexture&&(tt.__webglTexture=N.sourceTexture?N.sourceTexture:null);a.bindTexture(o.TEXTURE_2D,tt.__webglTexture,o.TEXTURE0+E)}function j(N,E){const tt=s.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&tt.__version!==N.version){J(tt,N,E);return}else N.isExternalTexture&&(tt.__webglTexture=N.sourceTexture?N.sourceTexture:null);a.bindTexture(o.TEXTURE_2D_ARRAY,tt.__webglTexture,o.TEXTURE0+E)}function rt(N,E){const tt=s.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&tt.__version!==N.version){J(tt,N,E);return}a.bindTexture(o.TEXTURE_3D,tt.__webglTexture,o.TEXTURE0+E)}function K(N,E){const tt=s.get(N);if(N.version>0&&tt.__version!==N.version){nt(tt,N,E);return}a.bindTexture(o.TEXTURE_CUBE_MAP,tt.__webglTexture,o.TEXTURE0+E)}const gt={[Vd]:o.REPEAT,[Sa]:o.CLAMP_TO_EDGE,[Gd]:o.MIRRORED_REPEAT},_t={[si]:o.NEAREST,[qM]:o.NEAREST_MIPMAP_NEAREST,[Vu]:o.NEAREST_MIPMAP_LINEAR,[Si]:o.LINEAR,[td]:o.LINEAR_MIPMAP_NEAREST,[kr]:o.LINEAR_MIPMAP_LINEAR},kt={[jM]:o.NEVER,[tb]:o.ALWAYS,[ZM]:o.LESS,[ev]:o.LEQUAL,[KM]:o.EQUAL,[$M]:o.GEQUAL,[QM]:o.GREATER,[JM]:o.NOTEQUAL};function fe(N,E){if(E.type===ya&&n.has("OES_texture_float_linear")===!1&&(E.magFilter===Si||E.magFilter===td||E.magFilter===Vu||E.magFilter===kr||E.minFilter===Si||E.minFilter===td||E.minFilter===Vu||E.minFilter===kr)&&pe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(N,o.TEXTURE_WRAP_S,gt[E.wrapS]),o.texParameteri(N,o.TEXTURE_WRAP_T,gt[E.wrapT]),(N===o.TEXTURE_3D||N===o.TEXTURE_2D_ARRAY)&&o.texParameteri(N,o.TEXTURE_WRAP_R,gt[E.wrapR]),o.texParameteri(N,o.TEXTURE_MAG_FILTER,_t[E.magFilter]),o.texParameteri(N,o.TEXTURE_MIN_FILTER,_t[E.minFilter]),E.compareFunction&&(o.texParameteri(N,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(N,o.TEXTURE_COMPARE_FUNC,kt[E.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===si||E.minFilter!==Vu&&E.minFilter!==kr||E.type===ya&&n.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||s.get(E).__currentAnisotropy){const tt=n.get("EXT_texture_filter_anisotropic");o.texParameterf(N,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,u.getMaxAnisotropy())),s.get(E).__currentAnisotropy=E.anisotropy}}}function be(N,E){let tt=!1;N.__webglInit===void 0&&(N.__webglInit=!0,E.addEventListener("dispose",O));const pt=E.source;let vt=v.get(pt);vt===void 0&&(vt={},v.set(pt,vt));const ut=mt(E);if(ut!==N.__cacheKey){vt[ut]===void 0&&(vt[ut]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,tt=!0),vt[ut].usedTimes++;const Gt=vt[N.__cacheKey];Gt!==void 0&&(vt[N.__cacheKey].usedTimes--,Gt.usedTimes===0&&w(E)),N.__cacheKey=ut,N.__webglTexture=vt[ut].texture}return tt}function I(N,E,tt){return Math.floor(Math.floor(N/tt)/E)}function ft(N,E,tt,pt){const ut=N.updateRanges;if(ut.length===0)a.texSubImage2D(o.TEXTURE_2D,0,0,0,E.width,E.height,tt,pt,E.data);else{ut.sort((St,Ct)=>St.start-Ct.start);let Gt=0;for(let St=1;St<ut.length;St++){const Ct=ut[Gt],ee=ut[St],$t=Ct.start+Ct.count,Ft=I(ee.start,E.width,4),se=I(Ct.start,E.width,4);ee.start<=$t+1&&Ft===se&&I(ee.start+ee.count-1,E.width,4)===Ft?Ct.count=Math.max(Ct.count,ee.start+ee.count-Ct.start):(++Gt,ut[Gt]=ee)}ut.length=Gt+1;const Nt=o.getParameter(o.UNPACK_ROW_LENGTH),Kt=o.getParameter(o.UNPACK_SKIP_PIXELS),Wt=o.getParameter(o.UNPACK_SKIP_ROWS);o.pixelStorei(o.UNPACK_ROW_LENGTH,E.width);for(let St=0,Ct=ut.length;St<Ct;St++){const ee=ut[St],$t=Math.floor(ee.start/4),Ft=Math.ceil(ee.count/4),se=$t%E.width,B=Math.floor($t/E.width),Lt=Ft,wt=1;o.pixelStorei(o.UNPACK_SKIP_PIXELS,se),o.pixelStorei(o.UNPACK_SKIP_ROWS,B),a.texSubImage2D(o.TEXTURE_2D,0,se,B,Lt,wt,tt,pt,E.data)}N.clearUpdateRanges(),o.pixelStorei(o.UNPACK_ROW_LENGTH,Nt),o.pixelStorei(o.UNPACK_SKIP_PIXELS,Kt),o.pixelStorei(o.UNPACK_SKIP_ROWS,Wt)}}function J(N,E,tt){let pt=o.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(pt=o.TEXTURE_2D_ARRAY),E.isData3DTexture&&(pt=o.TEXTURE_3D);const vt=be(N,E),ut=E.source;a.bindTexture(pt,N.__webglTexture,o.TEXTURE0+tt);const Gt=s.get(ut);if(ut.version!==Gt.__version||vt===!0){a.activeTexture(o.TEXTURE0+tt);const Nt=Oe.getPrimaries(Oe.workingColorSpace),Kt=E.colorSpace===or?null:Oe.getPrimaries(E.colorSpace),Wt=E.colorSpace===or||Nt===Kt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,E.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,E.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);let St=C(E.image,!1,u.maxTextureSize);St=Yt(E,St);const Ct=f.convert(E.format,E.colorSpace),ee=f.convert(E.type);let $t=D(E.internalFormat,Ct,ee,E.colorSpace,E.isVideoTexture);fe(pt,E);let Ft;const se=E.mipmaps,B=E.isVideoTexture!==!0,Lt=Gt.__version===void 0||vt===!0,wt=ut.dataReady,Dt=H(E,St);if(E.isDepthTexture)$t=L(E.format===ul,E.type),Lt&&(B?a.texStorage2D(o.TEXTURE_2D,1,$t,St.width,St.height):a.texImage2D(o.TEXTURE_2D,0,$t,St.width,St.height,0,Ct,ee,null));else if(E.isDataTexture)if(se.length>0){B&&Lt&&a.texStorage2D(o.TEXTURE_2D,Dt,$t,se[0].width,se[0].height);for(let bt=0,xt=se.length;bt<xt;bt++)Ft=se[bt],B?wt&&a.texSubImage2D(o.TEXTURE_2D,bt,0,0,Ft.width,Ft.height,Ct,ee,Ft.data):a.texImage2D(o.TEXTURE_2D,bt,$t,Ft.width,Ft.height,0,Ct,ee,Ft.data);E.generateMipmaps=!1}else B?(Lt&&a.texStorage2D(o.TEXTURE_2D,Dt,$t,St.width,St.height),wt&&ft(E,St,Ct,ee)):a.texImage2D(o.TEXTURE_2D,0,$t,St.width,St.height,0,Ct,ee,St.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){B&&Lt&&a.texStorage3D(o.TEXTURE_2D_ARRAY,Dt,$t,se[0].width,se[0].height,St.depth);for(let bt=0,xt=se.length;bt<xt;bt++)if(Ft=se[bt],E.format!==Ui)if(Ct!==null)if(B){if(wt)if(E.layerUpdates.size>0){const Xt=S_(Ft.width,Ft.height,E.format,E.type);for(const ue of E.layerUpdates){const Ye=Ft.data.subarray(ue*Xt/Ft.data.BYTES_PER_ELEMENT,(ue+1)*Xt/Ft.data.BYTES_PER_ELEMENT);a.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,bt,0,0,ue,Ft.width,Ft.height,1,Ct,Ye)}E.clearLayerUpdates()}else a.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,bt,0,0,0,Ft.width,Ft.height,St.depth,Ct,Ft.data)}else a.compressedTexImage3D(o.TEXTURE_2D_ARRAY,bt,$t,Ft.width,Ft.height,St.depth,0,Ft.data,0,0);else pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?wt&&a.texSubImage3D(o.TEXTURE_2D_ARRAY,bt,0,0,0,Ft.width,Ft.height,St.depth,Ct,ee,Ft.data):a.texImage3D(o.TEXTURE_2D_ARRAY,bt,$t,Ft.width,Ft.height,St.depth,0,Ct,ee,Ft.data)}else{B&&Lt&&a.texStorage2D(o.TEXTURE_2D,Dt,$t,se[0].width,se[0].height);for(let bt=0,xt=se.length;bt<xt;bt++)Ft=se[bt],E.format!==Ui?Ct!==null?B?wt&&a.compressedTexSubImage2D(o.TEXTURE_2D,bt,0,0,Ft.width,Ft.height,Ct,Ft.data):a.compressedTexImage2D(o.TEXTURE_2D,bt,$t,Ft.width,Ft.height,0,Ft.data):pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?wt&&a.texSubImage2D(o.TEXTURE_2D,bt,0,0,Ft.width,Ft.height,Ct,ee,Ft.data):a.texImage2D(o.TEXTURE_2D,bt,$t,Ft.width,Ft.height,0,Ct,ee,Ft.data)}else if(E.isDataArrayTexture)if(B){if(Lt&&a.texStorage3D(o.TEXTURE_2D_ARRAY,Dt,$t,St.width,St.height,St.depth),wt)if(E.layerUpdates.size>0){const bt=S_(St.width,St.height,E.format,E.type);for(const xt of E.layerUpdates){const Xt=St.data.subarray(xt*bt/St.data.BYTES_PER_ELEMENT,(xt+1)*bt/St.data.BYTES_PER_ELEMENT);a.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,xt,St.width,St.height,1,Ct,ee,Xt)}E.clearLayerUpdates()}else a.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,St.width,St.height,St.depth,Ct,ee,St.data)}else a.texImage3D(o.TEXTURE_2D_ARRAY,0,$t,St.width,St.height,St.depth,0,Ct,ee,St.data);else if(E.isData3DTexture)B?(Lt&&a.texStorage3D(o.TEXTURE_3D,Dt,$t,St.width,St.height,St.depth),wt&&a.texSubImage3D(o.TEXTURE_3D,0,0,0,0,St.width,St.height,St.depth,Ct,ee,St.data)):a.texImage3D(o.TEXTURE_3D,0,$t,St.width,St.height,St.depth,0,Ct,ee,St.data);else if(E.isFramebufferTexture){if(Lt)if(B)a.texStorage2D(o.TEXTURE_2D,Dt,$t,St.width,St.height);else{let bt=St.width,xt=St.height;for(let Xt=0;Xt<Dt;Xt++)a.texImage2D(o.TEXTURE_2D,Xt,$t,bt,xt,0,Ct,ee,null),bt>>=1,xt>>=1}}else if(se.length>0){if(B&&Lt){const bt=re(se[0]);a.texStorage2D(o.TEXTURE_2D,Dt,$t,bt.width,bt.height)}for(let bt=0,xt=se.length;bt<xt;bt++)Ft=se[bt],B?wt&&a.texSubImage2D(o.TEXTURE_2D,bt,0,0,Ct,ee,Ft):a.texImage2D(o.TEXTURE_2D,bt,$t,Ct,ee,Ft);E.generateMipmaps=!1}else if(B){if(Lt){const bt=re(St);a.texStorage2D(o.TEXTURE_2D,Dt,$t,bt.width,bt.height)}wt&&a.texSubImage2D(o.TEXTURE_2D,0,0,0,Ct,ee,St)}else a.texImage2D(o.TEXTURE_2D,0,$t,Ct,ee,St);y(E)&&S(pt),Gt.__version=ut.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function nt(N,E,tt){if(E.image.length!==6)return;const pt=be(N,E),vt=E.source;a.bindTexture(o.TEXTURE_CUBE_MAP,N.__webglTexture,o.TEXTURE0+tt);const ut=s.get(vt);if(vt.version!==ut.__version||pt===!0){a.activeTexture(o.TEXTURE0+tt);const Gt=Oe.getPrimaries(Oe.workingColorSpace),Nt=E.colorSpace===or?null:Oe.getPrimaries(E.colorSpace),Kt=E.colorSpace===or||Gt===Nt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,E.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,E.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);const Wt=E.isCompressedTexture||E.image[0].isCompressedTexture,St=E.image[0]&&E.image[0].isDataTexture,Ct=[];for(let xt=0;xt<6;xt++)!Wt&&!St?Ct[xt]=C(E.image[xt],!0,u.maxCubemapSize):Ct[xt]=St?E.image[xt].image:E.image[xt],Ct[xt]=Yt(E,Ct[xt]);const ee=Ct[0],$t=f.convert(E.format,E.colorSpace),Ft=f.convert(E.type),se=D(E.internalFormat,$t,Ft,E.colorSpace),B=E.isVideoTexture!==!0,Lt=ut.__version===void 0||pt===!0,wt=vt.dataReady;let Dt=H(E,ee);fe(o.TEXTURE_CUBE_MAP,E);let bt;if(Wt){B&&Lt&&a.texStorage2D(o.TEXTURE_CUBE_MAP,Dt,se,ee.width,ee.height);for(let xt=0;xt<6;xt++){bt=Ct[xt].mipmaps;for(let Xt=0;Xt<bt.length;Xt++){const ue=bt[Xt];E.format!==Ui?$t!==null?B?wt&&a.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Xt,0,0,ue.width,ue.height,$t,ue.data):a.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Xt,se,ue.width,ue.height,0,ue.data):pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?wt&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Xt,0,0,ue.width,ue.height,$t,Ft,ue.data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Xt,se,ue.width,ue.height,0,$t,Ft,ue.data)}}}else{if(bt=E.mipmaps,B&&Lt){bt.length>0&&Dt++;const xt=re(Ct[0]);a.texStorage2D(o.TEXTURE_CUBE_MAP,Dt,se,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(St){B?wt&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,Ct[xt].width,Ct[xt].height,$t,Ft,Ct[xt].data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,se,Ct[xt].width,Ct[xt].height,0,$t,Ft,Ct[xt].data);for(let Xt=0;Xt<bt.length;Xt++){const Ye=bt[Xt].image[xt].image;B?wt&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Xt+1,0,0,Ye.width,Ye.height,$t,Ft,Ye.data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Xt+1,se,Ye.width,Ye.height,0,$t,Ft,Ye.data)}}else{B?wt&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,$t,Ft,Ct[xt]):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,se,$t,Ft,Ct[xt]);for(let Xt=0;Xt<bt.length;Xt++){const ue=bt[Xt];B?wt&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Xt+1,0,0,$t,Ft,ue.image[xt]):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Xt+1,se,$t,Ft,ue.image[xt])}}}y(E)&&S(o.TEXTURE_CUBE_MAP),ut.__version=vt.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function yt(N,E,tt,pt,vt,ut){const Gt=f.convert(tt.format,tt.colorSpace),Nt=f.convert(tt.type),Kt=D(tt.internalFormat,Gt,Nt,tt.colorSpace),Wt=s.get(E),St=s.get(tt);if(St.__renderTarget=E,!Wt.__hasExternalTextures){const Ct=Math.max(1,E.width>>ut),ee=Math.max(1,E.height>>ut);vt===o.TEXTURE_3D||vt===o.TEXTURE_2D_ARRAY?a.texImage3D(vt,ut,Kt,Ct,ee,E.depth,0,Gt,Nt,null):a.texImage2D(vt,ut,Kt,Ct,ee,0,Gt,Nt,null)}a.bindFramebuffer(o.FRAMEBUFFER,N),Bt(E)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,pt,vt,St.__webglTexture,0,te(E)):(vt===o.TEXTURE_2D||vt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&vt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,pt,vt,St.__webglTexture,ut),a.bindFramebuffer(o.FRAMEBUFFER,null)}function zt(N,E,tt){if(o.bindRenderbuffer(o.RENDERBUFFER,N),E.depthBuffer){const pt=E.depthTexture,vt=pt&&pt.isDepthTexture?pt.type:null,ut=L(E.stencilBuffer,vt),Gt=E.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Nt=te(E);Bt(E)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Nt,ut,E.width,E.height):tt?o.renderbufferStorageMultisample(o.RENDERBUFFER,Nt,ut,E.width,E.height):o.renderbufferStorage(o.RENDERBUFFER,ut,E.width,E.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Gt,o.RENDERBUFFER,N)}else{const pt=E.textures;for(let vt=0;vt<pt.length;vt++){const ut=pt[vt],Gt=f.convert(ut.format,ut.colorSpace),Nt=f.convert(ut.type),Kt=D(ut.internalFormat,Gt,Nt,ut.colorSpace),Wt=te(E);tt&&Bt(E)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,Wt,Kt,E.width,E.height):Bt(E)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Wt,Kt,E.width,E.height):o.renderbufferStorage(o.RENDERBUFFER,Kt,E.width,E.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Rt(N,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(a.bindFramebuffer(o.FRAMEBUFFER,N),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const pt=s.get(E.depthTexture);pt.__renderTarget=E,(!pt.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),ct(E.depthTexture,0);const vt=pt.__webglTexture,ut=te(E);if(E.depthTexture.format===ll)Bt(E)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,vt,0,ut):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,vt,0);else if(E.depthTexture.format===ul)Bt(E)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,vt,0,ut):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,vt,0);else throw new Error("Unknown depthTexture format")}function Mt(N){const E=s.get(N),tt=N.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==N.depthTexture){const pt=N.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),pt){const vt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,pt.removeEventListener("dispose",vt)};pt.addEventListener("dispose",vt),E.__depthDisposeCallback=vt}E.__boundDepthTexture=pt}if(N.depthTexture&&!E.__autoAllocateDepthBuffer){if(tt)throw new Error("target.depthTexture not supported in Cube render targets");const pt=N.texture.mipmaps;pt&&pt.length>0?Rt(E.__webglFramebuffer[0],N):Rt(E.__webglFramebuffer,N)}else if(tt){E.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(a.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer[pt]),E.__webglDepthbuffer[pt]===void 0)E.__webglDepthbuffer[pt]=o.createRenderbuffer(),zt(E.__webglDepthbuffer[pt],N,!1);else{const vt=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ut=E.__webglDepthbuffer[pt];o.bindRenderbuffer(o.RENDERBUFFER,ut),o.framebufferRenderbuffer(o.FRAMEBUFFER,vt,o.RENDERBUFFER,ut)}}else{const pt=N.texture.mipmaps;if(pt&&pt.length>0?a.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer[0]):a.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=o.createRenderbuffer(),zt(E.__webglDepthbuffer,N,!1);else{const vt=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ut=E.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,ut),o.framebufferRenderbuffer(o.FRAMEBUFFER,vt,o.RENDERBUFFER,ut)}}a.bindFramebuffer(o.FRAMEBUFFER,null)}function Vt(N,E,tt){const pt=s.get(N);E!==void 0&&yt(pt.__webglFramebuffer,N,N.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),tt!==void 0&&Mt(N)}function oe(N){const E=N.texture,tt=s.get(N),pt=s.get(E);N.addEventListener("dispose",P);const vt=N.textures,ut=N.isWebGLCubeRenderTarget===!0,Gt=vt.length>1;if(Gt||(pt.__webglTexture===void 0&&(pt.__webglTexture=o.createTexture()),pt.__version=E.version,h.memory.textures++),ut){tt.__webglFramebuffer=[];for(let Nt=0;Nt<6;Nt++)if(E.mipmaps&&E.mipmaps.length>0){tt.__webglFramebuffer[Nt]=[];for(let Kt=0;Kt<E.mipmaps.length;Kt++)tt.__webglFramebuffer[Nt][Kt]=o.createFramebuffer()}else tt.__webglFramebuffer[Nt]=o.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){tt.__webglFramebuffer=[];for(let Nt=0;Nt<E.mipmaps.length;Nt++)tt.__webglFramebuffer[Nt]=o.createFramebuffer()}else tt.__webglFramebuffer=o.createFramebuffer();if(Gt)for(let Nt=0,Kt=vt.length;Nt<Kt;Nt++){const Wt=s.get(vt[Nt]);Wt.__webglTexture===void 0&&(Wt.__webglTexture=o.createTexture(),h.memory.textures++)}if(N.samples>0&&Bt(N)===!1){tt.__webglMultisampledFramebuffer=o.createFramebuffer(),tt.__webglColorRenderbuffer=[],a.bindFramebuffer(o.FRAMEBUFFER,tt.__webglMultisampledFramebuffer);for(let Nt=0;Nt<vt.length;Nt++){const Kt=vt[Nt];tt.__webglColorRenderbuffer[Nt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,tt.__webglColorRenderbuffer[Nt]);const Wt=f.convert(Kt.format,Kt.colorSpace),St=f.convert(Kt.type),Ct=D(Kt.internalFormat,Wt,St,Kt.colorSpace,N.isXRRenderTarget===!0),ee=te(N);o.renderbufferStorageMultisample(o.RENDERBUFFER,ee,Ct,N.width,N.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Nt,o.RENDERBUFFER,tt.__webglColorRenderbuffer[Nt])}o.bindRenderbuffer(o.RENDERBUFFER,null),N.depthBuffer&&(tt.__webglDepthRenderbuffer=o.createRenderbuffer(),zt(tt.__webglDepthRenderbuffer,N,!0)),a.bindFramebuffer(o.FRAMEBUFFER,null)}}if(ut){a.bindTexture(o.TEXTURE_CUBE_MAP,pt.__webglTexture),fe(o.TEXTURE_CUBE_MAP,E);for(let Nt=0;Nt<6;Nt++)if(E.mipmaps&&E.mipmaps.length>0)for(let Kt=0;Kt<E.mipmaps.length;Kt++)yt(tt.__webglFramebuffer[Nt][Kt],N,E,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Kt);else yt(tt.__webglFramebuffer[Nt],N,E,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0);y(E)&&S(o.TEXTURE_CUBE_MAP),a.unbindTexture()}else if(Gt){for(let Nt=0,Kt=vt.length;Nt<Kt;Nt++){const Wt=vt[Nt],St=s.get(Wt);let Ct=o.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Ct=N.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),a.bindTexture(Ct,St.__webglTexture),fe(Ct,Wt),yt(tt.__webglFramebuffer,N,Wt,o.COLOR_ATTACHMENT0+Nt,Ct,0),y(Wt)&&S(Ct)}a.unbindTexture()}else{let Nt=o.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Nt=N.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),a.bindTexture(Nt,pt.__webglTexture),fe(Nt,E),E.mipmaps&&E.mipmaps.length>0)for(let Kt=0;Kt<E.mipmaps.length;Kt++)yt(tt.__webglFramebuffer[Kt],N,E,o.COLOR_ATTACHMENT0,Nt,Kt);else yt(tt.__webglFramebuffer,N,E,o.COLOR_ATTACHMENT0,Nt,0);y(E)&&S(Nt),a.unbindTexture()}N.depthBuffer&&Mt(N)}function Xe(N){const E=N.textures;for(let tt=0,pt=E.length;tt<pt;tt++){const vt=E[tt];if(y(vt)){const ut=U(N),Gt=s.get(vt).__webglTexture;a.bindTexture(ut,Gt),S(ut),a.unbindTexture()}}}const F=[],le=[];function Jt(N){if(N.samples>0){if(Bt(N)===!1){const E=N.textures,tt=N.width,pt=N.height;let vt=o.COLOR_BUFFER_BIT;const ut=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Gt=s.get(N),Nt=E.length>1;if(Nt)for(let Wt=0;Wt<E.length;Wt++)a.bindFramebuffer(o.FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Wt,o.RENDERBUFFER,null),a.bindFramebuffer(o.FRAMEBUFFER,Gt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Wt,o.TEXTURE_2D,null,0);a.bindFramebuffer(o.READ_FRAMEBUFFER,Gt.__webglMultisampledFramebuffer);const Kt=N.texture.mipmaps;Kt&&Kt.length>0?a.bindFramebuffer(o.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer[0]):a.bindFramebuffer(o.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer);for(let Wt=0;Wt<E.length;Wt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(vt|=o.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(vt|=o.STENCIL_BUFFER_BIT)),Nt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Gt.__webglColorRenderbuffer[Wt]);const St=s.get(E[Wt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,St,0)}o.blitFramebuffer(0,0,tt,pt,0,0,tt,pt,vt,o.NEAREST),x===!0&&(F.length=0,le.length=0,F.push(o.COLOR_ATTACHMENT0+Wt),N.depthBuffer&&N.resolveDepthBuffer===!1&&(F.push(ut),le.push(ut),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,le)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,F))}if(a.bindFramebuffer(o.READ_FRAMEBUFFER,null),a.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Nt)for(let Wt=0;Wt<E.length;Wt++){a.bindFramebuffer(o.FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Wt,o.RENDERBUFFER,Gt.__webglColorRenderbuffer[Wt]);const St=s.get(E[Wt]).__webglTexture;a.bindFramebuffer(o.FRAMEBUFFER,Gt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Wt,o.TEXTURE_2D,St,0)}a.bindFramebuffer(o.DRAW_FRAMEBUFFER,Gt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&x){const E=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[E])}}}function te(N){return Math.min(u.maxSamples,N.samples)}function Bt(N){const E=s.get(N);return N.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Be(N){const E=h.render.frame;_.get(N)!==E&&(_.set(N,E),N.update())}function Yt(N,E){const tt=N.colorSpace,pt=N.format,vt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||tt!==Js&&tt!==or&&(Oe.getTransfer(tt)===ke?(pt!==Ui||vt!==Ea)&&pe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):sn("WebGLTextures: Unsupported texture color space:",tt)),E}function re(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(m.width=N.naturalWidth||N.width,m.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(m.width=N.displayWidth,m.height=N.displayHeight):(m.width=N.width,m.height=N.height),m}this.allocateTextureUnit=lt,this.resetTextureUnits=et,this.setTexture2D=ct,this.setTexture2DArray=j,this.setTexture3D=rt,this.setTextureCube=K,this.rebindTextures=Vt,this.setupRenderTarget=oe,this.updateRenderTargetMipmap=Xe,this.updateMultisampleRenderTarget=Jt,this.setupDepthRenderbuffer=Mt,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=Bt}function g2(o,n){function a(s,u=or){let f;const h=Oe.getTransfer(u);if(s===Ea)return o.UNSIGNED_BYTE;if(s===bp)return o.UNSIGNED_SHORT_4_4_4_4;if(s===Ep)return o.UNSIGNED_SHORT_5_5_5_1;if(s===Z_)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===K_)return o.UNSIGNED_INT_10F_11F_11F_REV;if(s===W_)return o.BYTE;if(s===j_)return o.SHORT;if(s===sl)return o.UNSIGNED_SHORT;if(s===Mp)return o.INT;if(s===Yr)return o.UNSIGNED_INT;if(s===ya)return o.FLOAT;if(s===to)return o.HALF_FLOAT;if(s===Q_)return o.ALPHA;if(s===J_)return o.RGB;if(s===Ui)return o.RGBA;if(s===ll)return o.DEPTH_COMPONENT;if(s===ul)return o.DEPTH_STENCIL;if(s===$_)return o.RED;if(s===Tp)return o.RED_INTEGER;if(s===Ap)return o.RG;if(s===Rp)return o.RG_INTEGER;if(s===Cp)return o.RGBA_INTEGER;if(s===uc||s===cc||s===fc||s===hc)if(h===ke)if(f=n.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(s===uc)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===cc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===fc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===hc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=n.get("WEBGL_compressed_texture_s3tc"),f!==null){if(s===uc)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===cc)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===fc)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===hc)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Xd||s===qd||s===kd||s===Yd)if(f=n.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(s===Xd)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===qd)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===kd)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Yd)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Wd||s===jd||s===Zd)if(f=n.get("WEBGL_compressed_texture_etc"),f!==null){if(s===Wd||s===jd)return h===ke?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(s===Zd)return h===ke?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===Kd||s===Qd||s===Jd||s===$d||s===tp||s===ep||s===np||s===ip||s===ap||s===rp||s===sp||s===op||s===lp||s===up)if(f=n.get("WEBGL_compressed_texture_astc"),f!==null){if(s===Kd)return h===ke?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Qd)return h===ke?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Jd)return h===ke?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===$d)return h===ke?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===tp)return h===ke?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===ep)return h===ke?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===np)return h===ke?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===ip)return h===ke?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===ap)return h===ke?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===rp)return h===ke?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===sp)return h===ke?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===op)return h===ke?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===lp)return h===ke?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===up)return h===ke?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===cp||s===fp||s===hp)if(f=n.get("EXT_texture_compression_bptc"),f!==null){if(s===cp)return h===ke?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===fp)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===hp)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===dp||s===pp||s===mp||s===xp)if(f=n.get("EXT_texture_compression_rgtc"),f!==null){if(s===dp)return f.COMPRESSED_RED_RGTC1_EXT;if(s===pp)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===mp)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===xp)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===ol?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:a}}const _2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,v2=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class S2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,a){if(this.texture===null){const s=new xv(n.texture);(n.depthNear!==a.depthNear||n.depthFar!==a.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=s}}getMesh(n){if(this.texture!==null&&this.mesh===null){const a=n.cameras[0].viewport,s=new Aa({vertexShader:_2,fragmentShader:v2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:a.z},depthHeight:{value:a.w}}});this.mesh=new Ta(new vc(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class y2 extends eo{constructor(n,a){super();const s=this;let u=null,f=1,h=null,d="local-floor",x=1,m=null,_=null,g=null,v=null,M=null,T=null;const C=typeof XRWebGLBinding<"u",y=new S2,S={},U=a.getContextAttributes();let D=null,L=null;const H=[],O=[],P=new Ne;let q=null;const w=new vi;w.viewport=new on;const R=new vi;R.viewport=new on;const G=[w,R],et=new Fb;let lt=null,mt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let nt=H[J];return nt===void 0&&(nt=new bd,H[J]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(J){let nt=H[J];return nt===void 0&&(nt=new bd,H[J]=nt),nt.getGripSpace()},this.getHand=function(J){let nt=H[J];return nt===void 0&&(nt=new bd,H[J]=nt),nt.getHandSpace()};function ct(J){const nt=O.indexOf(J.inputSource);if(nt===-1)return;const yt=H[nt];yt!==void 0&&(yt.update(J.inputSource,J.frame,m||h),yt.dispatchEvent({type:J.type,data:J.inputSource}))}function j(){u.removeEventListener("select",ct),u.removeEventListener("selectstart",ct),u.removeEventListener("selectend",ct),u.removeEventListener("squeeze",ct),u.removeEventListener("squeezestart",ct),u.removeEventListener("squeezeend",ct),u.removeEventListener("end",j),u.removeEventListener("inputsourceschange",rt);for(let J=0;J<H.length;J++){const nt=O[J];nt!==null&&(O[J]=null,H[J].disconnect(nt))}lt=null,mt=null,y.reset();for(const J in S)delete S[J];n.setRenderTarget(D),M=null,v=null,g=null,u=null,L=null,ft.stop(),s.isPresenting=!1,n.setPixelRatio(q),n.setSize(P.width,P.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){f=J,s.isPresenting===!0&&pe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){d=J,s.isPresenting===!0&&pe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||h},this.setReferenceSpace=function(J){m=J},this.getBaseLayer=function(){return v!==null?v:M},this.getBinding=function(){return g===null&&C&&(g=new XRWebGLBinding(u,a)),g},this.getFrame=function(){return T},this.getSession=function(){return u},this.setSession=async function(J){if(u=J,u!==null){if(D=n.getRenderTarget(),u.addEventListener("select",ct),u.addEventListener("selectstart",ct),u.addEventListener("selectend",ct),u.addEventListener("squeeze",ct),u.addEventListener("squeezestart",ct),u.addEventListener("squeezeend",ct),u.addEventListener("end",j),u.addEventListener("inputsourceschange",rt),U.xrCompatible!==!0&&await a.makeXRCompatible(),q=n.getPixelRatio(),n.getSize(P),C&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,zt=null,Rt=null;U.depth&&(Rt=U.stencil?a.DEPTH24_STENCIL8:a.DEPTH_COMPONENT24,yt=U.stencil?ul:ll,zt=U.stencil?ol:Yr);const Mt={colorFormat:a.RGBA8,depthFormat:Rt,scaleFactor:f};g=this.getBinding(),v=g.createProjectionLayer(Mt),u.updateRenderState({layers:[v]}),n.setPixelRatio(1),n.setSize(v.textureWidth,v.textureHeight,!1),L=new Wr(v.textureWidth,v.textureHeight,{format:Ui,type:Ea,depthTexture:new mv(v.textureWidth,v.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:U.stencil,colorSpace:n.outputColorSpace,samples:U.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1})}else{const yt={antialias:U.antialias,alpha:!0,depth:U.depth,stencil:U.stencil,framebufferScaleFactor:f};M=new XRWebGLLayer(u,a,yt),u.updateRenderState({baseLayer:M}),n.setPixelRatio(1),n.setSize(M.framebufferWidth,M.framebufferHeight,!1),L=new Wr(M.framebufferWidth,M.framebufferHeight,{format:Ui,type:Ea,colorSpace:n.outputColorSpace,stencilBuffer:U.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(x),m=null,h=await u.requestReferenceSpace(d),ft.setContext(u),ft.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(u!==null)return u.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function rt(J){for(let nt=0;nt<J.removed.length;nt++){const yt=J.removed[nt],zt=O.indexOf(yt);zt>=0&&(O[zt]=null,H[zt].disconnect(yt))}for(let nt=0;nt<J.added.length;nt++){const yt=J.added[nt];let zt=O.indexOf(yt);if(zt===-1){for(let Mt=0;Mt<H.length;Mt++)if(Mt>=O.length){O.push(yt),zt=Mt;break}else if(O[Mt]===null){O[Mt]=yt,zt=Mt;break}if(zt===-1)break}const Rt=H[zt];Rt&&Rt.connect(yt)}}const K=new ot,gt=new ot;function _t(J,nt,yt){K.setFromMatrixPosition(nt.matrixWorld),gt.setFromMatrixPosition(yt.matrixWorld);const zt=K.distanceTo(gt),Rt=nt.projectionMatrix.elements,Mt=yt.projectionMatrix.elements,Vt=Rt[14]/(Rt[10]-1),oe=Rt[14]/(Rt[10]+1),Xe=(Rt[9]+1)/Rt[5],F=(Rt[9]-1)/Rt[5],le=(Rt[8]-1)/Rt[0],Jt=(Mt[8]+1)/Mt[0],te=Vt*le,Bt=Vt*Jt,Be=zt/(-le+Jt),Yt=Be*-le;if(nt.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Yt),J.translateZ(Be),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Rt[10]===-1)J.projectionMatrix.copy(nt.projectionMatrix),J.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{const re=Vt+Be,N=oe+Be,E=te-Yt,tt=Bt+(zt-Yt),pt=Xe*oe/N*re,vt=F*oe/N*re;J.projectionMatrix.makePerspective(E,tt,pt,vt,re,N),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function kt(J,nt){nt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(nt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(u===null)return;let nt=J.near,yt=J.far;y.texture!==null&&(y.depthNear>0&&(nt=y.depthNear),y.depthFar>0&&(yt=y.depthFar)),et.near=R.near=w.near=nt,et.far=R.far=w.far=yt,(lt!==et.near||mt!==et.far)&&(u.updateRenderState({depthNear:et.near,depthFar:et.far}),lt=et.near,mt=et.far),et.layers.mask=J.layers.mask|6,w.layers.mask=et.layers.mask&3,R.layers.mask=et.layers.mask&5;const zt=J.parent,Rt=et.cameras;kt(et,zt);for(let Mt=0;Mt<Rt.length;Mt++)kt(Rt[Mt],zt);Rt.length===2?_t(et,w,R):et.projectionMatrix.copy(w.projectionMatrix),fe(J,et,zt)};function fe(J,nt,yt){yt===null?J.matrix.copy(nt.matrixWorld):(J.matrix.copy(yt.matrixWorld),J.matrix.invert(),J.matrix.multiply(nt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(nt.projectionMatrix),J.projectionMatrixInverse.copy(nt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=gp*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return et},this.getFoveation=function(){if(!(v===null&&M===null))return x},this.setFoveation=function(J){x=J,v!==null&&(v.fixedFoveation=J),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=J)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(et)},this.getCameraTexture=function(J){return S[J]};let be=null;function I(J,nt){if(_=nt.getViewerPose(m||h),T=nt,_!==null){const yt=_.views;M!==null&&(n.setRenderTargetFramebuffer(L,M.framebuffer),n.setRenderTarget(L));let zt=!1;yt.length!==et.cameras.length&&(et.cameras.length=0,zt=!0);for(let oe=0;oe<yt.length;oe++){const Xe=yt[oe];let F=null;if(M!==null)F=M.getViewport(Xe);else{const Jt=g.getViewSubImage(v,Xe);F=Jt.viewport,oe===0&&(n.setRenderTargetTextures(L,Jt.colorTexture,Jt.depthStencilTexture),n.setRenderTarget(L))}let le=G[oe];le===void 0&&(le=new vi,le.layers.enable(oe),le.viewport=new on,G[oe]=le),le.matrix.fromArray(Xe.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(Xe.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(F.x,F.y,F.width,F.height),oe===0&&(et.matrix.copy(le.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale)),zt===!0&&et.cameras.push(le)}const Rt=u.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")&&u.depthUsage=="gpu-optimized"&&C){g=s.getBinding();const oe=g.getDepthInformation(yt[0]);oe&&oe.isValid&&oe.texture&&y.init(oe,u.renderState)}if(Rt&&Rt.includes("camera-access")&&C){n.state.unbindTexture(),g=s.getBinding();for(let oe=0;oe<yt.length;oe++){const Xe=yt[oe].camera;if(Xe){let F=S[Xe];F||(F=new xv,S[Xe]=F);const le=g.getCameraImage(Xe);F.sourceTexture=le}}}}for(let yt=0;yt<H.length;yt++){const zt=O[yt],Rt=H[yt];zt!==null&&Rt!==void 0&&Rt.update(zt,nt,m||h)}be&&be(J,nt),nt.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:nt}),T=null}const ft=new gv;ft.setAnimationLoop(I),this.setAnimationLoop=function(J){be=J},this.dispose=function(){}}}const Hr=new Zi,M2=new pn;function b2(o,n){function a(y,S){y.matrixAutoUpdate===!0&&y.updateMatrix(),S.value.copy(y.matrix)}function s(y,S){S.color.getRGB(y.fogColor.value,cv(o)),S.isFog?(y.fogNear.value=S.near,y.fogFar.value=S.far):S.isFogExp2&&(y.fogDensity.value=S.density)}function u(y,S,U,D,L){S.isMeshBasicMaterial||S.isMeshLambertMaterial?f(y,S):S.isMeshToonMaterial?(f(y,S),g(y,S)):S.isMeshPhongMaterial?(f(y,S),_(y,S)):S.isMeshStandardMaterial?(f(y,S),v(y,S),S.isMeshPhysicalMaterial&&M(y,S,L)):S.isMeshMatcapMaterial?(f(y,S),T(y,S)):S.isMeshDepthMaterial?f(y,S):S.isMeshDistanceMaterial?(f(y,S),C(y,S)):S.isMeshNormalMaterial?f(y,S):S.isLineBasicMaterial?(h(y,S),S.isLineDashedMaterial&&d(y,S)):S.isPointsMaterial?x(y,S,U,D):S.isSpriteMaterial?m(y,S):S.isShadowMaterial?(y.color.value.copy(S.color),y.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function f(y,S){y.opacity.value=S.opacity,S.color&&y.diffuse.value.copy(S.color),S.emissive&&y.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(y.map.value=S.map,a(S.map,y.mapTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,a(S.alphaMap,y.alphaMapTransform)),S.bumpMap&&(y.bumpMap.value=S.bumpMap,a(S.bumpMap,y.bumpMapTransform),y.bumpScale.value=S.bumpScale,S.side===jn&&(y.bumpScale.value*=-1)),S.normalMap&&(y.normalMap.value=S.normalMap,a(S.normalMap,y.normalMapTransform),y.normalScale.value.copy(S.normalScale),S.side===jn&&y.normalScale.value.negate()),S.displacementMap&&(y.displacementMap.value=S.displacementMap,a(S.displacementMap,y.displacementMapTransform),y.displacementScale.value=S.displacementScale,y.displacementBias.value=S.displacementBias),S.emissiveMap&&(y.emissiveMap.value=S.emissiveMap,a(S.emissiveMap,y.emissiveMapTransform)),S.specularMap&&(y.specularMap.value=S.specularMap,a(S.specularMap,y.specularMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest);const U=n.get(S),D=U.envMap,L=U.envMapRotation;D&&(y.envMap.value=D,Hr.copy(L),Hr.x*=-1,Hr.y*=-1,Hr.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(Hr.y*=-1,Hr.z*=-1),y.envMapRotation.value.setFromMatrix4(M2.makeRotationFromEuler(Hr)),y.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=S.reflectivity,y.ior.value=S.ior,y.refractionRatio.value=S.refractionRatio),S.lightMap&&(y.lightMap.value=S.lightMap,y.lightMapIntensity.value=S.lightMapIntensity,a(S.lightMap,y.lightMapTransform)),S.aoMap&&(y.aoMap.value=S.aoMap,y.aoMapIntensity.value=S.aoMapIntensity,a(S.aoMap,y.aoMapTransform))}function h(y,S){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,S.map&&(y.map.value=S.map,a(S.map,y.mapTransform))}function d(y,S){y.dashSize.value=S.dashSize,y.totalSize.value=S.dashSize+S.gapSize,y.scale.value=S.scale}function x(y,S,U,D){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.size.value=S.size*U,y.scale.value=D*.5,S.map&&(y.map.value=S.map,a(S.map,y.uvTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,a(S.alphaMap,y.alphaMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest)}function m(y,S){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.rotation.value=S.rotation,S.map&&(y.map.value=S.map,a(S.map,y.mapTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,a(S.alphaMap,y.alphaMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest)}function _(y,S){y.specular.value.copy(S.specular),y.shininess.value=Math.max(S.shininess,1e-4)}function g(y,S){S.gradientMap&&(y.gradientMap.value=S.gradientMap)}function v(y,S){y.metalness.value=S.metalness,S.metalnessMap&&(y.metalnessMap.value=S.metalnessMap,a(S.metalnessMap,y.metalnessMapTransform)),y.roughness.value=S.roughness,S.roughnessMap&&(y.roughnessMap.value=S.roughnessMap,a(S.roughnessMap,y.roughnessMapTransform)),S.envMap&&(y.envMapIntensity.value=S.envMapIntensity)}function M(y,S,U){y.ior.value=S.ior,S.sheen>0&&(y.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),y.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(y.sheenColorMap.value=S.sheenColorMap,a(S.sheenColorMap,y.sheenColorMapTransform)),S.sheenRoughnessMap&&(y.sheenRoughnessMap.value=S.sheenRoughnessMap,a(S.sheenRoughnessMap,y.sheenRoughnessMapTransform))),S.clearcoat>0&&(y.clearcoat.value=S.clearcoat,y.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(y.clearcoatMap.value=S.clearcoatMap,a(S.clearcoatMap,y.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,a(S.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(y.clearcoatNormalMap.value=S.clearcoatNormalMap,a(S.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===jn&&y.clearcoatNormalScale.value.negate())),S.dispersion>0&&(y.dispersion.value=S.dispersion),S.iridescence>0&&(y.iridescence.value=S.iridescence,y.iridescenceIOR.value=S.iridescenceIOR,y.iridescenceThicknessMinimum.value=S.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=S.iridescenceThicknessRange[1],S.iridescenceMap&&(y.iridescenceMap.value=S.iridescenceMap,a(S.iridescenceMap,y.iridescenceMapTransform)),S.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=S.iridescenceThicknessMap,a(S.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),S.transmission>0&&(y.transmission.value=S.transmission,y.transmissionSamplerMap.value=U.texture,y.transmissionSamplerSize.value.set(U.width,U.height),S.transmissionMap&&(y.transmissionMap.value=S.transmissionMap,a(S.transmissionMap,y.transmissionMapTransform)),y.thickness.value=S.thickness,S.thicknessMap&&(y.thicknessMap.value=S.thicknessMap,a(S.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=S.attenuationDistance,y.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(y.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(y.anisotropyMap.value=S.anisotropyMap,a(S.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=S.specularIntensity,y.specularColor.value.copy(S.specularColor),S.specularColorMap&&(y.specularColorMap.value=S.specularColorMap,a(S.specularColorMap,y.specularColorMapTransform)),S.specularIntensityMap&&(y.specularIntensityMap.value=S.specularIntensityMap,a(S.specularIntensityMap,y.specularIntensityMapTransform))}function T(y,S){S.matcap&&(y.matcap.value=S.matcap)}function C(y,S){const U=n.get(S).light;y.referencePosition.value.setFromMatrixPosition(U.matrixWorld),y.nearDistance.value=U.shadow.camera.near,y.farDistance.value=U.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:u}}function E2(o,n,a,s){let u={},f={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function x(U,D){const L=D.program;s.uniformBlockBinding(U,L)}function m(U,D){let L=u[U.id];L===void 0&&(T(U),L=_(U),u[U.id]=L,U.addEventListener("dispose",y));const H=D.program;s.updateUBOMapping(U,H);const O=n.render.frame;f[U.id]!==O&&(v(U),f[U.id]=O)}function _(U){const D=g();U.__bindingPointIndex=D;const L=o.createBuffer(),H=U.__size,O=U.usage;return o.bindBuffer(o.UNIFORM_BUFFER,L),o.bufferData(o.UNIFORM_BUFFER,H,O),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,D,L),L}function g(){for(let U=0;U<d;U++)if(h.indexOf(U)===-1)return h.push(U),U;return sn("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function v(U){const D=u[U.id],L=U.uniforms,H=U.__cache;o.bindBuffer(o.UNIFORM_BUFFER,D);for(let O=0,P=L.length;O<P;O++){const q=Array.isArray(L[O])?L[O]:[L[O]];for(let w=0,R=q.length;w<R;w++){const G=q[w];if(M(G,O,w,H)===!0){const et=G.__offset,lt=Array.isArray(G.value)?G.value:[G.value];let mt=0;for(let ct=0;ct<lt.length;ct++){const j=lt[ct],rt=C(j);typeof j=="number"||typeof j=="boolean"?(G.__data[0]=j,o.bufferSubData(o.UNIFORM_BUFFER,et+mt,G.__data)):j.isMatrix3?(G.__data[0]=j.elements[0],G.__data[1]=j.elements[1],G.__data[2]=j.elements[2],G.__data[3]=0,G.__data[4]=j.elements[3],G.__data[5]=j.elements[4],G.__data[6]=j.elements[5],G.__data[7]=0,G.__data[8]=j.elements[6],G.__data[9]=j.elements[7],G.__data[10]=j.elements[8],G.__data[11]=0):(j.toArray(G.__data,mt),mt+=rt.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,et,G.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(U,D,L,H){const O=U.value,P=D+"_"+L;if(H[P]===void 0)return typeof O=="number"||typeof O=="boolean"?H[P]=O:H[P]=O.clone(),!0;{const q=H[P];if(typeof O=="number"||typeof O=="boolean"){if(q!==O)return H[P]=O,!0}else if(q.equals(O)===!1)return q.copy(O),!0}return!1}function T(U){const D=U.uniforms;let L=0;const H=16;for(let P=0,q=D.length;P<q;P++){const w=Array.isArray(D[P])?D[P]:[D[P]];for(let R=0,G=w.length;R<G;R++){const et=w[R],lt=Array.isArray(et.value)?et.value:[et.value];for(let mt=0,ct=lt.length;mt<ct;mt++){const j=lt[mt],rt=C(j),K=L%H,gt=K%rt.boundary,_t=K+gt;L+=gt,_t!==0&&H-_t<rt.storage&&(L+=H-_t),et.__data=new Float32Array(rt.storage/Float32Array.BYTES_PER_ELEMENT),et.__offset=L,L+=rt.storage}}}const O=L%H;return O>0&&(L+=H-O),U.__size=L,U.__cache={},this}function C(U){const D={boundary:0,storage:0};return typeof U=="number"||typeof U=="boolean"?(D.boundary=4,D.storage=4):U.isVector2?(D.boundary=8,D.storage=8):U.isVector3||U.isColor?(D.boundary=16,D.storage=12):U.isVector4?(D.boundary=16,D.storage=16):U.isMatrix3?(D.boundary=48,D.storage=48):U.isMatrix4?(D.boundary=64,D.storage=64):U.isTexture?pe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):pe("WebGLRenderer: Unsupported uniform value type.",U),D}function y(U){const D=U.target;D.removeEventListener("dispose",y);const L=h.indexOf(D.__bindingPointIndex);h.splice(L,1),o.deleteBuffer(u[D.id]),delete u[D.id],delete f[D.id]}function S(){for(const U in u)o.deleteBuffer(u[U]);h=[],u={},f={}}return{bind:x,update:m,dispose:S}}const T2=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]);let ga=null;function A2(){return ga===null&&(ga=new wb(T2,32,32,Ap,to),ga.minFilter=Si,ga.magFilter=Si,ga.wrapS=Sa,ga.wrapT=Sa,ga.generateMipmaps=!1,ga.needsUpdate=!0),ga}class R2{constructor(n={}){const{canvas:a=eb(),context:s=null,depth:u=!0,stencil:f=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:x=!0,preserveDrawingBuffer:m=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:v=!1}=n;this.isWebGLRenderer=!0;let M;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=s.getContextAttributes().alpha}else M=h;const T=new Set([Cp,Rp,Tp]),C=new Set([Ea,Yr,sl,ol,bp,Ep]),y=new Uint32Array(4),S=new Int32Array(4);let U=null,D=null;const L=[],H=[];this.domElement=a,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ur,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const O=this;let P=!1;this._outputColorSpace=_i;let q=0,w=0,R=null,G=-1,et=null;const lt=new on,mt=new on;let ct=null;const j=new Ue(0);let rt=0,K=a.width,gt=a.height,_t=1,kt=null,fe=null;const be=new on(0,0,K,gt),I=new on(0,0,K,gt);let ft=!1;const J=new dv;let nt=!1,yt=!1;const zt=new pn,Rt=new ot,Mt=new on,Vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let oe=!1;function Xe(){return R===null?_t:1}let F=s;function le(A,W){return a.getContext(A,W)}try{const A={alpha:!0,depth:u,stencil:f,antialias:d,premultipliedAlpha:x,preserveDrawingBuffer:m,powerPreference:_,failIfMajorPerformanceCaveat:g};if("setAttribute"in a&&a.setAttribute("data-engine",`three.js r${yp}`),a.addEventListener("webglcontextlost",bt,!1),a.addEventListener("webglcontextrestored",xt,!1),a.addEventListener("webglcontextcreationerror",Xt,!1),F===null){const W="webgl2";if(F=le(W,A),F===null)throw le(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw A("WebGLRenderer: "+A.message),A}let Jt,te,Bt,Be,Yt,re,N,E,tt,pt,vt,ut,Gt,Nt,Kt,Wt,St,Ct,ee,$t,Ft,se,B,Lt;function wt(){Jt=new zE(F),Jt.init(),se=new g2(F,Jt),te=new AE(F,Jt,n,se),Bt=new m2(F,Jt),te.reversedDepthBuffer&&v&&Bt.buffers.depth.setReversed(!0),Be=new BE(F),Yt=new n2,re=new x2(F,Jt,Bt,Yt,te,se,Be),N=new CE(O),E=new OE(O),tt=new Gb(F),B=new EE(F,tt),pt=new PE(F,tt,Be,B),vt=new HE(F,pt,tt,Be),ee=new FE(F,te,re),Wt=new RE(Yt),ut=new e2(O,N,E,Jt,te,B,Wt),Gt=new b2(O,Yt),Nt=new a2,Kt=new c2(Jt),Ct=new bE(O,N,E,Bt,vt,M,x),St=new d2(O,vt,te),Lt=new E2(F,Be,te,Bt),$t=new TE(F,Jt,Be),Ft=new IE(F,Jt,Be),Be.programs=ut.programs,O.capabilities=te,O.extensions=Jt,O.properties=Yt,O.renderLists=Nt,O.shadowMap=St,O.state=Bt,O.info=Be}wt();const Dt=new y2(O,F);this.xr=Dt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const A=Jt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Jt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return _t},this.setPixelRatio=function(A){A!==void 0&&(_t=A,this.setSize(K,gt,!1))},this.getSize=function(A){return A.set(K,gt)},this.setSize=function(A,W,at=!0){if(Dt.isPresenting){pe("WebGLRenderer: Can't change size while VR device is presenting.");return}K=A,gt=W,a.width=Math.floor(A*_t),a.height=Math.floor(W*_t),at===!0&&(a.style.width=A+"px",a.style.height=W+"px"),this.setViewport(0,0,A,W)},this.getDrawingBufferSize=function(A){return A.set(K*_t,gt*_t).floor()},this.setDrawingBufferSize=function(A,W,at){K=A,gt=W,_t=at,a.width=Math.floor(A*at),a.height=Math.floor(W*at),this.setViewport(0,0,A,W)},this.getCurrentViewport=function(A){return A.copy(lt)},this.getViewport=function(A){return A.copy(be)},this.setViewport=function(A,W,at,st){A.isVector4?be.set(A.x,A.y,A.z,A.w):be.set(A,W,at,st),Bt.viewport(lt.copy(be).multiplyScalar(_t).round())},this.getScissor=function(A){return A.copy(I)},this.setScissor=function(A,W,at,st){A.isVector4?I.set(A.x,A.y,A.z,A.w):I.set(A,W,at,st),Bt.scissor(mt.copy(I).multiplyScalar(_t).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(A){Bt.setScissorTest(ft=A)},this.setOpaqueSort=function(A){kt=A},this.setTransparentSort=function(A){fe=A},this.getClearColor=function(A){return A.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(A=!0,W=!0,at=!0){let st=0;if(A){let Z=!1;if(R!==null){const Et=R.texture.format;Z=T.has(Et)}if(Z){const Et=R.texture.type,At=C.has(Et),Ot=Ct.getClearColor(),It=Ct.getClearAlpha(),ne=Ot.r,ae=Ot.g,Qt=Ot.b;At?(y[0]=ne,y[1]=ae,y[2]=Qt,y[3]=It,F.clearBufferuiv(F.COLOR,0,y)):(S[0]=ne,S[1]=ae,S[2]=Qt,S[3]=It,F.clearBufferiv(F.COLOR,0,S))}else st|=F.COLOR_BUFFER_BIT}W&&(st|=F.DEPTH_BUFFER_BIT),at&&(st|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){a.removeEventListener("webglcontextlost",bt,!1),a.removeEventListener("webglcontextrestored",xt,!1),a.removeEventListener("webglcontextcreationerror",Xt,!1),Ct.dispose(),Nt.dispose(),Kt.dispose(),Yt.dispose(),N.dispose(),E.dispose(),vt.dispose(),B.dispose(),Lt.dispose(),ut.dispose(),Dt.dispose(),Dt.removeEventListener("sessionstart",ml),Dt.removeEventListener("sessionend",xl),Ki.stop()};function bt(A){A.preventDefault(),e_("WebGLRenderer: Context Lost."),P=!0}function xt(){e_("WebGLRenderer: Context Restored."),P=!1;const A=Be.autoReset,W=St.enabled,at=St.autoUpdate,st=St.needsUpdate,Z=St.type;wt(),Be.autoReset=A,St.enabled=W,St.autoUpdate=at,St.needsUpdate=st,St.type=Z}function Xt(A){sn("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ue(A){const W=A.target;W.removeEventListener("dispose",ue),Ye(W)}function Ye(A){Ce(A),Yt.remove(A)}function Ce(A){const W=Yt.get(A).programs;W!==void 0&&(W.forEach(function(at){ut.releaseProgram(at)}),A.isShaderMaterial&&ut.releaseShaderCache(A))}this.renderBufferDirect=function(A,W,at,st,Z,Et){W===null&&(W=Vt);const At=Z.isMesh&&Z.matrixWorld.determinant()<0,Ot=_l(A,W,at,st,Z);Bt.setMaterial(st,At);let It=at.index,ne=1;if(st.wireframe===!0){if(It=pt.getWireframeAttribute(at),It===void 0)return;ne=2}const ae=at.drawRange,Qt=at.attributes.position;let _e=ae.start*ne,we=(ae.start+ae.count)*ne;Et!==null&&(_e=Math.max(_e,Et.start*ne),we=Math.min(we,(Et.start+Et.count)*ne)),It!==null?(_e=Math.max(_e,0),we=Math.min(we,It.count)):Qt!=null&&(_e=Math.max(_e,0),we=Math.min(we,Qt.count));const We=we-_e;if(We<0||We===1/0)return;B.setup(Z,st,Ot,at,It);let je,Re=$t;if(It!==null&&(je=tt.get(It),Re=Ft,Re.setIndex(je)),Z.isMesh)st.wireframe===!0?(Bt.setLineWidth(st.wireframeLinewidth*Xe()),Re.setMode(F.LINES)):Re.setMode(F.TRIANGLES);else if(Z.isLine){let jt=st.linewidth;jt===void 0&&(jt=1),Bt.setLineWidth(jt*Xe()),Z.isLineSegments?Re.setMode(F.LINES):Z.isLineLoop?Re.setMode(F.LINE_LOOP):Re.setMode(F.LINE_STRIP)}else Z.isPoints?Re.setMode(F.POINTS):Z.isSprite&&Re.setMode(F.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)cl("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Re.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(Jt.get("WEBGL_multi_draw"))Re.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{const jt=Z._multiDrawStarts,Fe=Z._multiDrawCounts,ve=Z._multiDrawCount,Le=It?tt.get(It).bytesPerElement:1,Qi=Yt.get(st).currentProgram.getUniforms();for(let Dn=0;Dn<ve;Dn++)Qi.setValue(F,"_gl_DrawID",Dn),Re.render(jt[Dn]/Le,Fe[Dn])}else if(Z.isInstancedMesh)Re.renderInstances(_e,We,Z.count);else if(at.isInstancedBufferGeometry){const jt=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,Fe=Math.min(at.instanceCount,jt);Re.renderInstances(_e,We,Fe)}else Re.render(_e,We)};function Je(A,W,at){A.transparent===!0&&A.side===va&&A.forceSinglePass===!1?(A.side=jn,A.needsUpdate=!0,Oi(A,W,at),A.side=cr,A.needsUpdate=!0,Oi(A,W,at),A.side=va):Oi(A,W,at)}this.compile=function(A,W,at=null){at===null&&(at=A),D=Kt.get(at),D.init(W),H.push(D),at.traverseVisible(function(Z){Z.isLight&&Z.layers.test(W.layers)&&(D.pushLight(Z),Z.castShadow&&D.pushShadow(Z))}),A!==at&&A.traverseVisible(function(Z){Z.isLight&&Z.layers.test(W.layers)&&(D.pushLight(Z),Z.castShadow&&D.pushShadow(Z))}),D.setupLights();const st=new Set;return A.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;const Et=Z.material;if(Et)if(Array.isArray(Et))for(let At=0;At<Et.length;At++){const Ot=Et[At];Je(Ot,at,Z),st.add(Ot)}else Je(Et,at,Z),st.add(Et)}),D=H.pop(),st},this.compileAsync=function(A,W,at=null){const st=this.compile(A,W,at);return new Promise(Z=>{function Et(){if(st.forEach(function(At){Yt.get(At).currentProgram.isReady()&&st.delete(At)}),st.size===0){Z(A);return}setTimeout(Et,10)}Jt.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let ln=null;function On(A){ln&&ln(A)}function ml(){Ki.stop()}function xl(){Ki.start()}const Ki=new gv;Ki.setAnimationLoop(On),typeof self<"u"&&Ki.setContext(self),this.setAnimationLoop=function(A){ln=A,Dt.setAnimationLoop(A),A===null?Ki.stop():Ki.start()},Dt.addEventListener("sessionstart",ml),Dt.addEventListener("sessionend",xl),this.render=function(A,W){if(W!==void 0&&W.isCamera!==!0){sn("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),Dt.enabled===!0&&Dt.isPresenting===!0&&(Dt.cameraAutoUpdate===!0&&Dt.updateCamera(W),W=Dt.getCamera()),A.isScene===!0&&A.onBeforeRender(O,A,W,R),D=Kt.get(A,H.length),D.init(W),H.push(D),zt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),J.setFromProjectionMatrix(zt,Wi,W.reversedDepth),yt=this.localClippingEnabled,nt=Wt.init(this.clippingPlanes,yt),U=Nt.get(A,L.length),U.init(),L.push(U),Dt.enabled===!0&&Dt.isPresenting===!0){const Et=O.xr.getDepthSensingMesh();Et!==null&&Ra(Et,W,-1/0,O.sortObjects)}Ra(A,W,0,O.sortObjects),U.finish(),O.sortObjects===!0&&U.sort(kt,fe),oe=Dt.enabled===!1||Dt.isPresenting===!1||Dt.hasDepthSensing()===!1,oe&&Ct.addToRenderList(U,A),this.info.render.frame++,nt===!0&&Wt.beginShadows();const at=D.state.shadowsArray;St.render(at,A,W),nt===!0&&Wt.endShadows(),this.info.autoReset===!0&&this.info.reset();const st=U.opaque,Z=U.transmissive;if(D.setupLights(),W.isArrayCamera){const Et=W.cameras;if(Z.length>0)for(let At=0,Ot=Et.length;At<Ot;At++){const It=Et[At];hr(st,Z,A,It)}oe&&Ct.render(A);for(let At=0,Ot=Et.length;At<Ot;At++){const It=Et[At];fr(U,A,It,It.viewport)}}else Z.length>0&&hr(st,Z,A,W),oe&&Ct.render(A),fr(U,A,W);R!==null&&w===0&&(re.updateMultisampleRenderTarget(R),re.updateRenderTargetMipmap(R)),A.isScene===!0&&A.onAfterRender(O,A,W),B.resetDefaultState(),G=-1,et=null,H.pop(),H.length>0?(D=H[H.length-1],nt===!0&&Wt.setGlobalState(O.clippingPlanes,D.state.camera)):D=null,L.pop(),L.length>0?U=L[L.length-1]:U=null};function Ra(A,W,at,st){if(A.visible===!1)return;if(A.layers.test(W.layers)){if(A.isGroup)at=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(W);else if(A.isLight)D.pushLight(A),A.castShadow&&D.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||J.intersectsSprite(A)){st&&Mt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(zt);const At=vt.update(A),Ot=A.material;Ot.visible&&U.push(A,At,Ot,at,Mt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||J.intersectsObject(A))){const At=vt.update(A),Ot=A.material;if(st&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Mt.copy(A.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Mt.copy(At.boundingSphere.center)),Mt.applyMatrix4(A.matrixWorld).applyMatrix4(zt)),Array.isArray(Ot)){const It=At.groups;for(let ne=0,ae=It.length;ne<ae;ne++){const Qt=It[ne],_e=Ot[Qt.materialIndex];_e&&_e.visible&&U.push(A,At,_e,at,Mt.z,Qt)}}else Ot.visible&&U.push(A,At,Ot,at,Mt.z,null)}}const Et=A.children;for(let At=0,Ot=Et.length;At<Ot;At++)Ra(Et[At],W,at,st)}function fr(A,W,at,st){const{opaque:Z,transmissive:Et,transparent:At}=A;D.setupLightsView(at),nt===!0&&Wt.setGlobalState(O.clippingPlanes,at),st&&Bt.viewport(lt.copy(st)),Z.length>0&&oi(Z,W,at),Et.length>0&&oi(Et,W,at),At.length>0&&oi(At,W,at),Bt.buffers.depth.setTest(!0),Bt.buffers.depth.setMask(!0),Bt.buffers.color.setMask(!0),Bt.setPolygonOffset(!1)}function hr(A,W,at,st){if((at.isScene===!0?at.overrideMaterial:null)!==null)return;D.state.transmissionRenderTarget[st.id]===void 0&&(D.state.transmissionRenderTarget[st.id]=new Wr(1,1,{generateMipmaps:!0,type:Jt.has("EXT_color_buffer_half_float")||Jt.has("EXT_color_buffer_float")?to:Ea,minFilter:kr,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Oe.workingColorSpace}));const Et=D.state.transmissionRenderTarget[st.id],At=st.viewport||lt;Et.setSize(At.z*O.transmissionResolutionScale,At.w*O.transmissionResolutionScale);const Ot=O.getRenderTarget(),It=O.getActiveCubeFace(),ne=O.getActiveMipmapLevel();O.setRenderTarget(Et),O.getClearColor(j),rt=O.getClearAlpha(),rt<1&&O.setClearColor(16777215,.5),O.clear(),oe&&Ct.render(at);const ae=O.toneMapping;O.toneMapping=ur;const Qt=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),D.setupLightsView(st),nt===!0&&Wt.setGlobalState(O.clippingPlanes,st),oi(A,at,st),re.updateMultisampleRenderTarget(Et),re.updateRenderTargetMipmap(Et),Jt.has("WEBGL_multisampled_render_to_texture")===!1){let _e=!1;for(let we=0,We=W.length;we<We;we++){const je=W[we],{object:Re,geometry:jt,material:Fe,group:ve}=je;if(Fe.side===va&&Re.layers.test(st.layers)){const Le=Fe.side;Fe.side=jn,Fe.needsUpdate=!0,dr(Re,at,st,jt,Fe,ve),Fe.side=Le,Fe.needsUpdate=!0,_e=!0}}_e===!0&&(re.updateMultisampleRenderTarget(Et),re.updateRenderTargetMipmap(Et))}O.setRenderTarget(Ot,It,ne),O.setClearColor(j,rt),Qt!==void 0&&(st.viewport=Qt),O.toneMapping=ae}function oi(A,W,at){const st=W.isScene===!0?W.overrideMaterial:null;for(let Z=0,Et=A.length;Z<Et;Z++){const At=A[Z],{object:Ot,geometry:It,group:ne}=At;let ae=At.material;ae.allowOverride===!0&&st!==null&&(ae=st),Ot.layers.test(at.layers)&&dr(Ot,W,at,It,ae,ne)}}function dr(A,W,at,st,Z,Et){A.onBeforeRender(O,W,at,st,Z,Et),A.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Z.onBeforeRender(O,W,at,st,A,Et),Z.transparent===!0&&Z.side===va&&Z.forceSinglePass===!1?(Z.side=jn,Z.needsUpdate=!0,O.renderBufferDirect(at,W,st,Z,A,Et),Z.side=cr,Z.needsUpdate=!0,O.renderBufferDirect(at,W,st,Z,A,Et),Z.side=va):O.renderBufferDirect(at,W,st,Z,A,Et),A.onAfterRender(O,W,at,st,Z,Et)}function Oi(A,W,at){W.isScene!==!0&&(W=Vt);const st=Yt.get(A),Z=D.state.lights,Et=D.state.shadowsArray,At=Z.state.version,Ot=ut.getParameters(A,Z.state,Et,W,at),It=ut.getProgramCacheKey(Ot);let ne=st.programs;st.environment=A.isMeshStandardMaterial?W.environment:null,st.fog=W.fog,st.envMap=(A.isMeshStandardMaterial?E:N).get(A.envMap||st.environment),st.envMapRotation=st.environment!==null&&A.envMap===null?W.environmentRotation:A.envMapRotation,ne===void 0&&(A.addEventListener("dispose",ue),ne=new Map,st.programs=ne);let ae=ne.get(It);if(ae!==void 0){if(st.currentProgram===ae&&st.lightsStateVersion===At)return gl(A,Ot),ae}else Ot.uniforms=ut.getUniforms(A),A.onBeforeCompile(Ot,O),ae=ut.acquireProgram(Ot,It),ne.set(It,ae),st.uniforms=Ot.uniforms;const Qt=st.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Qt.clippingPlanes=Wt.uniform),gl(A,Ot),st.needsLights=pr(A),st.lightsStateVersion=At,st.needsLights&&(Qt.ambientLightColor.value=Z.state.ambient,Qt.lightProbe.value=Z.state.probe,Qt.directionalLights.value=Z.state.directional,Qt.directionalLightShadows.value=Z.state.directionalShadow,Qt.spotLights.value=Z.state.spot,Qt.spotLightShadows.value=Z.state.spotShadow,Qt.rectAreaLights.value=Z.state.rectArea,Qt.ltc_1.value=Z.state.rectAreaLTC1,Qt.ltc_2.value=Z.state.rectAreaLTC2,Qt.pointLights.value=Z.state.point,Qt.pointLightShadows.value=Z.state.pointShadow,Qt.hemisphereLights.value=Z.state.hemi,Qt.directionalShadowMap.value=Z.state.directionalShadowMap,Qt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Qt.spotShadowMap.value=Z.state.spotShadowMap,Qt.spotLightMatrix.value=Z.state.spotLightMatrix,Qt.spotLightMap.value=Z.state.spotLightMap,Qt.pointShadowMap.value=Z.state.pointShadowMap,Qt.pointShadowMatrix.value=Z.state.pointShadowMatrix),st.currentProgram=ae,st.uniformsList=null,ae}function ao(A){if(A.uniformsList===null){const W=A.currentProgram.getUniforms();A.uniformsList=dc.seqWithValue(W.seq,A.uniforms)}return A.uniformsList}function gl(A,W){const at=Yt.get(A);at.outputColorSpace=W.outputColorSpace,at.batching=W.batching,at.batchingColor=W.batchingColor,at.instancing=W.instancing,at.instancingColor=W.instancingColor,at.instancingMorph=W.instancingMorph,at.skinning=W.skinning,at.morphTargets=W.morphTargets,at.morphNormals=W.morphNormals,at.morphColors=W.morphColors,at.morphTargetsCount=W.morphTargetsCount,at.numClippingPlanes=W.numClippingPlanes,at.numIntersection=W.numClipIntersection,at.vertexAlphas=W.vertexAlphas,at.vertexTangents=W.vertexTangents,at.toneMapping=W.toneMapping}function _l(A,W,at,st,Z){W.isScene!==!0&&(W=Vt),re.resetTextureUnits();const Et=W.fog,At=st.isMeshStandardMaterial?W.environment:null,Ot=R===null?O.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Js,It=(st.isMeshStandardMaterial?E:N).get(st.envMap||At),ne=st.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,ae=!!at.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),Qt=!!at.morphAttributes.position,_e=!!at.morphAttributes.normal,we=!!at.morphAttributes.color;let We=ur;st.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(We=O.toneMapping);const je=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,Re=je!==void 0?je.length:0,jt=Yt.get(st),Fe=D.state.lights;if(nt===!0&&(yt===!0||A!==et)){const _n=A===et&&st.id===G;Wt.setState(st,A,_n)}let ve=!1;st.version===jt.__version?(jt.needsLights&&jt.lightsStateVersion!==Fe.state.version||jt.outputColorSpace!==Ot||Z.isBatchedMesh&&jt.batching===!1||!Z.isBatchedMesh&&jt.batching===!0||Z.isBatchedMesh&&jt.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&jt.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&jt.instancing===!1||!Z.isInstancedMesh&&jt.instancing===!0||Z.isSkinnedMesh&&jt.skinning===!1||!Z.isSkinnedMesh&&jt.skinning===!0||Z.isInstancedMesh&&jt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&jt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&jt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&jt.instancingMorph===!1&&Z.morphTexture!==null||jt.envMap!==It||st.fog===!0&&jt.fog!==Et||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==Wt.numPlanes||jt.numIntersection!==Wt.numIntersection)||jt.vertexAlphas!==ne||jt.vertexTangents!==ae||jt.morphTargets!==Qt||jt.morphNormals!==_e||jt.morphColors!==we||jt.toneMapping!==We||jt.morphTargetsCount!==Re)&&(ve=!0):(ve=!0,jt.__version=st.version);let Le=jt.currentProgram;ve===!0&&(Le=Oi(st,W,Z));let Qi=!1,Dn=!1,Ca=!1;const ze=Le.getUniforms(),an=jt.uniforms;if(Bt.useProgram(Le.program)&&(Qi=!0,Dn=!0,Ca=!0),st.id!==G&&(G=st.id,Dn=!0),Qi||et!==A){Bt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ze.setValue(F,"projectionMatrix",A.projectionMatrix),ze.setValue(F,"viewMatrix",A.matrixWorldInverse);const bn=ze.map.cameraPosition;bn!==void 0&&bn.setValue(F,Rt.setFromMatrixPosition(A.matrixWorld)),te.logarithmicDepthBuffer&&ze.setValue(F,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&ze.setValue(F,"isOrthographic",A.isOrthographicCamera===!0),et!==A&&(et=A,Dn=!0,Ca=!0)}if(Z.isSkinnedMesh){ze.setOptional(F,Z,"bindMatrix"),ze.setOptional(F,Z,"bindMatrixInverse");const _n=Z.skeleton;_n&&(_n.boneTexture===null&&_n.computeBoneTexture(),ze.setValue(F,"boneTexture",_n.boneTexture,re))}Z.isBatchedMesh&&(ze.setOptional(F,Z,"batchingTexture"),ze.setValue(F,"batchingTexture",Z._matricesTexture,re),ze.setOptional(F,Z,"batchingIdTexture"),ze.setValue(F,"batchingIdTexture",Z._indirectTexture,re),ze.setOptional(F,Z,"batchingColorTexture"),Z._colorsTexture!==null&&ze.setValue(F,"batchingColorTexture",Z._colorsTexture,re));const Vn=at.morphAttributes;if((Vn.position!==void 0||Vn.normal!==void 0||Vn.color!==void 0)&&ee.update(Z,at,Le),(Dn||jt.receiveShadow!==Z.receiveShadow)&&(jt.receiveShadow=Z.receiveShadow,ze.setValue(F,"receiveShadow",Z.receiveShadow)),st.isMeshGouraudMaterial&&st.envMap!==null&&(an.envMap.value=It,an.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),st.isMeshStandardMaterial&&st.envMap===null&&W.environment!==null&&(an.envMapIntensity.value=W.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=A2()),Dn&&(ze.setValue(F,"toneMappingExposure",O.toneMappingExposure),jt.needsLights&&ro(an,Ca),Et&&st.fog===!0&&Gt.refreshFogUniforms(an,Et),Gt.refreshMaterialUniforms(an,st,_t,gt,D.state.transmissionRenderTarget[A.id]),dc.upload(F,ao(jt),an,re)),st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(dc.upload(F,ao(jt),an,re),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&ze.setValue(F,"center",Z.center),ze.setValue(F,"modelViewMatrix",Z.modelViewMatrix),ze.setValue(F,"normalMatrix",Z.normalMatrix),ze.setValue(F,"modelMatrix",Z.matrixWorld),st.isShaderMaterial||st.isRawShaderMaterial){const _n=st.uniformsGroups;for(let bn=0,so=_n.length;bn<so;bn++){const xe=_n[bn];Lt.update(xe,Le),Lt.bind(xe,Le)}}return Le}function ro(A,W){A.ambientLightColor.needsUpdate=W,A.lightProbe.needsUpdate=W,A.directionalLights.needsUpdate=W,A.directionalLightShadows.needsUpdate=W,A.pointLights.needsUpdate=W,A.pointLightShadows.needsUpdate=W,A.spotLights.needsUpdate=W,A.spotLightShadows.needsUpdate=W,A.rectAreaLights.needsUpdate=W,A.hemisphereLights.needsUpdate=W}function pr(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(A,W,at){const st=Yt.get(A);st.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,st.__autoAllocateDepthBuffer===!1&&(st.__useRenderToTexture=!1),Yt.get(A.texture).__webglTexture=W,Yt.get(A.depthTexture).__webglTexture=st.__autoAllocateDepthBuffer?void 0:at,st.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,W){const at=Yt.get(A);at.__webglFramebuffer=W,at.__useDefaultFramebuffer=W===void 0};const Mc=F.createFramebuffer();this.setRenderTarget=function(A,W=0,at=0){R=A,q=W,w=at;let st=!0,Z=null,Et=!1,At=!1;if(A){const It=Yt.get(A);if(It.__useDefaultFramebuffer!==void 0)Bt.bindFramebuffer(F.FRAMEBUFFER,null),st=!1;else if(It.__webglFramebuffer===void 0)re.setupRenderTarget(A);else if(It.__hasExternalTextures)re.rebindTextures(A,Yt.get(A.texture).__webglTexture,Yt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Qt=A.depthTexture;if(It.__boundDepthTexture!==Qt){if(Qt!==null&&Yt.has(Qt)&&(A.width!==Qt.image.width||A.height!==Qt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");re.setupDepthRenderbuffer(A)}}const ne=A.texture;(ne.isData3DTexture||ne.isDataArrayTexture||ne.isCompressedArrayTexture)&&(At=!0);const ae=Yt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(ae[W])?Z=ae[W][at]:Z=ae[W],Et=!0):A.samples>0&&re.useMultisampledRTT(A)===!1?Z=Yt.get(A).__webglMultisampledFramebuffer:Array.isArray(ae)?Z=ae[at]:Z=ae,lt.copy(A.viewport),mt.copy(A.scissor),ct=A.scissorTest}else lt.copy(be).multiplyScalar(_t).floor(),mt.copy(I).multiplyScalar(_t).floor(),ct=ft;if(at!==0&&(Z=Mc),Bt.bindFramebuffer(F.FRAMEBUFFER,Z)&&st&&Bt.drawBuffers(A,Z),Bt.viewport(lt),Bt.scissor(mt),Bt.setScissorTest(ct),Et){const It=Yt.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+W,It.__webglTexture,at)}else if(At){const It=W;for(let ne=0;ne<A.textures.length;ne++){const ae=Yt.get(A.textures[ne]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+ne,ae.__webglTexture,at,It)}}else if(A!==null&&at!==0){const It=Yt.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,It.__webglTexture,at)}G=-1},this.readRenderTargetPixels=function(A,W,at,st,Z,Et,At,Ot=0){if(!(A&&A.isWebGLRenderTarget)){sn("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=Yt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&At!==void 0&&(It=It[At]),It){Bt.bindFramebuffer(F.FRAMEBUFFER,It);try{const ne=A.textures[Ot],ae=ne.format,Qt=ne.type;if(!te.textureFormatReadable(ae)){sn("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!te.textureTypeReadable(Qt)){sn("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=A.width-st&&at>=0&&at<=A.height-Z&&(A.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ot),F.readPixels(W,at,st,Z,se.convert(ae),se.convert(Qt),Et))}finally{const ne=R!==null?Yt.get(R).__webglFramebuffer:null;Bt.bindFramebuffer(F.FRAMEBUFFER,ne)}}},this.readRenderTargetPixelsAsync=async function(A,W,at,st,Z,Et,At,Ot=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=Yt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&At!==void 0&&(It=It[At]),It)if(W>=0&&W<=A.width-st&&at>=0&&at<=A.height-Z){Bt.bindFramebuffer(F.FRAMEBUFFER,It);const ne=A.textures[Ot],ae=ne.format,Qt=ne.type;if(!te.textureFormatReadable(ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!te.textureTypeReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const _e=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,_e),F.bufferData(F.PIXEL_PACK_BUFFER,Et.byteLength,F.STREAM_READ),A.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ot),F.readPixels(W,at,st,Z,se.convert(ae),se.convert(Qt),0);const we=R!==null?Yt.get(R).__webglFramebuffer:null;Bt.bindFramebuffer(F.FRAMEBUFFER,we);const We=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await nb(F,We,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,_e),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Et),F.deleteBuffer(_e),F.deleteSync(We),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,W=null,at=0){const st=Math.pow(2,-at),Z=Math.floor(A.image.width*st),Et=Math.floor(A.image.height*st),At=W!==null?W.x:0,Ot=W!==null?W.y:0;re.setTexture2D(A,0),F.copyTexSubImage2D(F.TEXTURE_2D,at,0,0,At,Ot,Z,Et),Bt.unbindTexture()};const vl=F.createFramebuffer(),Sl=F.createFramebuffer();this.copyTextureToTexture=function(A,W,at=null,st=null,Z=0,Et=null){Et===null&&(Z!==0?(cl("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Et=Z,Z=0):Et=0);let At,Ot,It,ne,ae,Qt,_e,we,We;const je=A.isCompressedTexture?A.mipmaps[Et]:A.image;if(at!==null)At=at.max.x-at.min.x,Ot=at.max.y-at.min.y,It=at.isBox3?at.max.z-at.min.z:1,ne=at.min.x,ae=at.min.y,Qt=at.isBox3?at.min.z:0;else{const Vn=Math.pow(2,-Z);At=Math.floor(je.width*Vn),Ot=Math.floor(je.height*Vn),A.isDataArrayTexture?It=je.depth:A.isData3DTexture?It=Math.floor(je.depth*Vn):It=1,ne=0,ae=0,Qt=0}st!==null?(_e=st.x,we=st.y,We=st.z):(_e=0,we=0,We=0);const Re=se.convert(W.format),jt=se.convert(W.type);let Fe;W.isData3DTexture?(re.setTexture3D(W,0),Fe=F.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(re.setTexture2DArray(W,0),Fe=F.TEXTURE_2D_ARRAY):(re.setTexture2D(W,0),Fe=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,W.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,W.unpackAlignment);const ve=F.getParameter(F.UNPACK_ROW_LENGTH),Le=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Qi=F.getParameter(F.UNPACK_SKIP_PIXELS),Dn=F.getParameter(F.UNPACK_SKIP_ROWS),Ca=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,je.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,je.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,ne),F.pixelStorei(F.UNPACK_SKIP_ROWS,ae),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Qt);const ze=A.isDataArrayTexture||A.isData3DTexture,an=W.isDataArrayTexture||W.isData3DTexture;if(A.isDepthTexture){const Vn=Yt.get(A),_n=Yt.get(W),bn=Yt.get(Vn.__renderTarget),so=Yt.get(_n.__renderTarget);Bt.bindFramebuffer(F.READ_FRAMEBUFFER,bn.__webglFramebuffer),Bt.bindFramebuffer(F.DRAW_FRAMEBUFFER,so.__webglFramebuffer);for(let xe=0;xe<It;xe++)ze&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Yt.get(A).__webglTexture,Z,Qt+xe),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Yt.get(W).__webglTexture,Et,We+xe)),F.blitFramebuffer(ne,ae,At,Ot,_e,we,At,Ot,F.DEPTH_BUFFER_BIT,F.NEAREST);Bt.bindFramebuffer(F.READ_FRAMEBUFFER,null),Bt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(Z!==0||A.isRenderTargetTexture||Yt.has(A)){const Vn=Yt.get(A),_n=Yt.get(W);Bt.bindFramebuffer(F.READ_FRAMEBUFFER,vl),Bt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Sl);for(let bn=0;bn<It;bn++)ze?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Vn.__webglTexture,Z,Qt+bn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Vn.__webglTexture,Z),an?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,_n.__webglTexture,Et,We+bn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,_n.__webglTexture,Et),Z!==0?F.blitFramebuffer(ne,ae,At,Ot,_e,we,At,Ot,F.COLOR_BUFFER_BIT,F.NEAREST):an?F.copyTexSubImage3D(Fe,Et,_e,we,We+bn,ne,ae,At,Ot):F.copyTexSubImage2D(Fe,Et,_e,we,ne,ae,At,Ot);Bt.bindFramebuffer(F.READ_FRAMEBUFFER,null),Bt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else an?A.isDataTexture||A.isData3DTexture?F.texSubImage3D(Fe,Et,_e,we,We,At,Ot,It,Re,jt,je.data):W.isCompressedArrayTexture?F.compressedTexSubImage3D(Fe,Et,_e,we,We,At,Ot,It,Re,je.data):F.texSubImage3D(Fe,Et,_e,we,We,At,Ot,It,Re,jt,je):A.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Et,_e,we,At,Ot,Re,jt,je.data):A.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Et,_e,we,je.width,je.height,Re,je.data):F.texSubImage2D(F.TEXTURE_2D,Et,_e,we,At,Ot,Re,jt,je);F.pixelStorei(F.UNPACK_ROW_LENGTH,ve),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Le),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Qi),F.pixelStorei(F.UNPACK_SKIP_ROWS,Dn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ca),Et===0&&W.generateMipmaps&&F.generateMipmap(Fe),Bt.unbindTexture()},this.initRenderTarget=function(A){Yt.get(A).__webglFramebuffer===void 0&&re.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?re.setTextureCube(A,0):A.isData3DTexture?re.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?re.setTexture2DArray(A,0):re.setTexture2D(A,0),Bt.unbindTexture()},this.resetState=function(){q=0,w=0,R=null,Bt.reset(),B.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const a=this.getContext();a.drawingBufferColorSpace=Oe._getDrawingBufferColorSpace(n),a.unpackColorSpace=Oe._getUnpackColorSpace()}}const C2=[{number:"01",title:"Love Flower",type:"Interactive 3D experience",description:"A playful, immersive web experience built around motion, atmosphere, and real-time 3D graphics.",tags:["React","Three.js","Vite"],link:"https://nencysarvaiya9.github.io/love-flower/"},{number:"02",title:"Developer Portfolio",type:"Personal website",description:"A responsive portfolio focused on clear storytelling, strong visual hierarchy, and a memorable interface.",tags:["HTML","CSS","JavaScript"],link:"https://nencysarvaiya9.github.io/nency-portfolio/"}],w2=[["HTML","Semantic structure"],["CSS","Responsive design"],["JavaScript","Interactive interfaces"],["React","Component systems"],["Three.js","3D experiences"],["Git","Version control"]];function D2(){const o=qr.useRef(null);return qr.useEffect(()=>{const n=o.current;if(!n)return;const a=new Cb,s=new vi(42,1,.1,100);s.position.z=5;const u=new R2({antialias:!0,alpha:!0});u.setPixelRatio(Math.min(window.devicePixelRatio,2)),n.appendChild(u.domElement);const f=new al;a.add(f);const h=new Up(1.55,2),d=new zb({color:9272575,wireframe:!0,transparent:!0,opacity:.72,roughness:.2}),x=new Ta(h,d);f.add(x);const m=new Li,_=180,g=new Float32Array(_*3);for(let L=0;L<_*3;L+=3){const H=2+Math.random()*2.2,O=Math.random()*Math.PI*2,P=Math.acos(2*Math.random()-1);g[L]=H*Math.sin(P)*Math.cos(O),g[L+1]=H*Math.sin(P)*Math.sin(O),g[L+2]=H*Math.cos(P)}m.setAttribute("position",new Ni(g,3));const v=new Lb(m,new pv({color:12168703,size:.018,transparent:!0,opacity:.75}));a.add(v);const M=()=>{const{width:L,height:H}=n.getBoundingRect?n.getBoundingRect():n.getBoundingClientRect();u.setSize(L,H,!1),s.aspect=L/H,s.updateProjectionMatrix()};M();let T=0,C=0;const y=L=>{const H=n.getBoundingClientRect();T=((L.clientX-H.left)/H.width-.5)*.6,C=((L.clientY-H.top)/H.height-.5)*.6};n.addEventListener("pointermove",y),window.addEventListener("resize",M);let S;const U=new Hb,D=()=>{const L=U.getElapsedTime();x.rotation.x=L*.12+C,x.rotation.y=L*.16+T,v.rotation.y=L*.018,v.rotation.x=L*.008,f.scale.setScalar(1+Math.sin(L*.8)*.025),u.render(a,s),S=requestAnimationFrame(D)};return D(),()=>{cancelAnimationFrame(S),n.removeEventListener("pointermove",y),window.removeEventListener("resize",M),h.dispose(),d.dispose(),m.dispose(),u.dispose(),n.removeChild(u.domElement)}},[]),Tt.jsx("div",{className:"scene",ref:o,"aria-hidden":"true"})}function U2(){const[o,n]=qr.useState(!1),[a,s]=qr.useState(!1),[u,f]=qr.useState("home");qr.useEffect(()=>{const x=[...document.querySelectorAll("section[id]")],m=new IntersectionObserver(_=>{const g=_.filter(v=>v.isIntersecting).sort((v,M)=>M.intersectionRatio-v.intersectionRatio)[0];g&&f(g.target.id)},{threshold:[.25,.55]});return x.forEach(_=>m.observe(_)),()=>m.disconnect()},[]);const h=async()=>{await navigator.clipboard.writeText("2210nency@gmail.com"),s(!0),window.setTimeout(()=>s(!1),1800)},d=[["home","Home"],["about","About"],["work","Work"],["skills","Skills"]];return Tt.jsxs(Tt.Fragment,{children:[Tt.jsx("header",{className:"nav-shell",children:Tt.jsxs("nav",{className:"nav","aria-label":"Primary navigation",children:[Tt.jsxs("a",{className:"brand",href:"#home","aria-label":"Go to top",children:["NS",Tt.jsx("span",{children:"."})]}),Tt.jsxs("button",{className:"menu-button",type:"button","aria-expanded":o,"aria-label":"Toggle navigation",onClick:()=>n(x=>!x),children:[Tt.jsx("span",{}),Tt.jsx("span",{})]}),Tt.jsxs("div",{className:`nav-links ${o?"open":""}`,children:[d.map(([x,m])=>Tt.jsx("a",{className:u===x?"active":"",href:`#${x}`,onClick:()=>n(!1),children:m},x)),Tt.jsx("a",{className:"nav-contact",href:"#contact",onClick:()=>n(!1),children:"Let's talk"})]})]})}),Tt.jsxs("main",{children:[Tt.jsxs("section",{className:"hero",id:"home",children:[Tt.jsx(D2,{}),Tt.jsxs("div",{className:"hero-copy",children:[Tt.jsxs("p",{className:"eyebrow",children:[Tt.jsx("span",{})," Frontend developer & student"]}),Tt.jsxs("h1",{children:["Designing",Tt.jsx("br",{}),Tt.jsx("em",{children:"digital"})," experiences."]}),Tt.jsx("p",{className:"hero-intro",children:"I’m Nency — a B.E. student in Gujarat crafting thoughtful, accessible interfaces for the web."}),Tt.jsxs("div",{className:"hero-actions",children:[Tt.jsxs("a",{className:"button primary",href:"#work",children:["Explore work ",Tt.jsx("span",{children:"↘"})]}),Tt.jsx("button",{className:"button ghost",type:"button",onClick:h,children:a?"Email copied!":"Copy email"})]})]}),Tt.jsxs("div",{className:"hero-index","aria-label":"Portfolio introduction",children:[Tt.jsx("span",{children:"Portfolio"}),Tt.jsx("strong",{children:"2026"})]})]}),Tt.jsx("section",{className:"marquee","aria-label":"Capabilities",children:Tt.jsxs("div",{children:[Tt.jsx("span",{children:"Frontend development"}),Tt.jsx("b",{children:"✦"}),Tt.jsx("span",{children:"Responsive interfaces"}),Tt.jsx("b",{children:"✦"}),Tt.jsx("span",{children:"Creative coding"}),Tt.jsx("b",{children:"✦"}),Tt.jsx("span",{children:"Frontend development"}),Tt.jsx("b",{children:"✦"}),Tt.jsx("span",{children:"Responsive interfaces"})]})}),Tt.jsxs("section",{className:"about section",id:"about",children:[Tt.jsx("p",{className:"section-label",children:"01 / About"}),Tt.jsxs("div",{className:"about-grid",children:[Tt.jsxs("h2",{children:["I turn ideas into ",Tt.jsx("em",{children:"clear"})," and engaging interfaces."]}),Tt.jsxs("div",{className:"about-copy",children:[Tt.jsx("p",{children:"I’m a frontend-focused developer who enjoys the space where code, design, and interaction meet. I care about clean structure, usable experiences, and the small details that make a website feel alive."}),Tt.jsxs("a",{className:"text-link",href:"https://github.com/nencysarvaiya9",target:"_blank",rel:"noreferrer",children:["View GitHub ",Tt.jsx("span",{children:"↗"})]})]})]})]}),Tt.jsxs("section",{className:"work section",id:"work",children:[Tt.jsxs("div",{className:"section-heading",children:[Tt.jsx("p",{className:"section-label",children:"02 / Selected work"}),Tt.jsx("span",{children:"2025—2026"})]}),Tt.jsx("div",{className:"project-grid",children:C2.map(x=>Tt.jsxs("article",{className:"project-card",children:[Tt.jsxs("div",{className:"project-visual",children:[Tt.jsx("span",{className:"project-number",children:x.number}),Tt.jsx("div",{className:"project-orbit"}),Tt.jsx("div",{className:"project-sphere"})]}),Tt.jsxs("div",{className:"project-meta",children:[Tt.jsx("p",{children:x.type}),Tt.jsx("h3",{children:x.title}),Tt.jsx("p",{className:"project-description",children:x.description}),Tt.jsxs("div",{className:"project-footer",children:[Tt.jsx("div",{className:"tags",children:x.tags.map(m=>Tt.jsx("span",{children:m},m))}),Tt.jsx("a",{href:x.link,target:"_blank",rel:"noreferrer","aria-label":`View ${x.title}`,children:"↗"})]})]})]},x.title))})]}),Tt.jsxs("section",{className:"skills section",id:"skills",children:[Tt.jsx("p",{className:"section-label",children:"03 / Skills"}),Tt.jsxs("div",{className:"skills-layout",children:[Tt.jsx("h2",{children:"Tools I use to bring ideas to life."}),Tt.jsx("div",{className:"skill-list",children:w2.map(([x,m],_)=>Tt.jsxs("div",{className:"skill-row",children:[Tt.jsx("span",{children:String(_+1).padStart(2,"0")}),Tt.jsx("strong",{children:x}),Tt.jsx("p",{children:m}),Tt.jsx("b",{children:"+"})]},x))})]})]}),Tt.jsxs("section",{className:"contact",id:"contact",children:[Tt.jsx("p",{className:"section-label",children:"04 / Contact"}),Tt.jsxs("h2",{children:["Have a project",Tt.jsx("br",{}),"in mind?"]}),Tt.jsxs("a",{href:"mailto:2210nency@gmail.com",className:"contact-link",children:["2210nency@gmail.com ",Tt.jsx("span",{children:"↗"})]})]})]}),Tt.jsxs("footer",{children:[Tt.jsxs("a",{className:"brand",href:"#home",children:["NS",Tt.jsx("span",{children:"."})]}),Tt.jsx("p",{children:"Gujarat, India · 2026"}),Tt.jsx("a",{href:"#home",children:"Back to top ↑"})]})]})}dM.createRoot(document.getElementById("root")).render(Tt.jsx(sM.StrictMode,{children:Tt.jsx(U2,{})}));
