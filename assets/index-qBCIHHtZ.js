(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const c of document.querySelectorAll('link[rel="modulepreload"]'))r(c);new MutationObserver(c=>{for(const f of c)if(f.type==="childList")for(const d of f.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&r(d)}).observe(document,{childList:!0,subtree:!0});function a(c){const f={};return c.integrity&&(f.integrity=c.integrity),c.referrerPolicy&&(f.referrerPolicy=c.referrerPolicy),c.crossOrigin==="use-credentials"?f.credentials="include":c.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function r(c){if(c.ep)return;c.ep=!0;const f=a(c);fetch(c.href,f)}})();function rb(l){return l&&l.__esModule&&Object.prototype.hasOwnProperty.call(l,"default")?l.default:l}var Zd={exports:{}},Zl={};var Bg;function lb(){if(Bg)return Zl;Bg=1;var l=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function a(r,c,f){var d=null;if(f!==void 0&&(d=""+f),c.key!==void 0&&(d=""+c.key),"key"in c){f={};for(var h in c)h!=="key"&&(f[h]=c[h])}else f=c;return c=f.ref,{$$typeof:l,type:r,key:d,ref:c!==void 0?c:null,props:f}}return Zl.Fragment=t,Zl.jsx=a,Zl.jsxs=a,Zl}var Fg;function ob(){return Fg||(Fg=1,Zd.exports=lb()),Zd.exports}var m=ob(),Kd={exports:{}},ut={};var Hg;function cb(){if(Hg)return ut;Hg=1;var l=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),a=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),c=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),v=Symbol.for("react.suspense"),x=Symbol.for("react.memo"),y=Symbol.for("react.lazy"),p=Symbol.for("react.activity"),_=Symbol.for("react.view_transition"),M=Symbol.iterator;function A(B){return B===null||typeof B!="object"?null:(B=M&&B[M]||B["@@iterator"],typeof B=="function"?B:null)}var w={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},b=Object.assign,S={};function N(B,de,$){this.props=B,this.context=de,this.refs=S,this.updater=$||w}N.prototype.isReactComponent={},N.prototype.setState=function(B,de){if(typeof B!="object"&&typeof B!="function"&&B!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,B,de,"setState")},N.prototype.forceUpdate=function(B){this.updater.enqueueForceUpdate(this,B,"forceUpdate")};function U(){}U.prototype=N.prototype;function O(B,de,$){this.props=B,this.context=de,this.refs=S,this.updater=$||w}var G=O.prototype=new U;G.constructor=O,b(G,N.prototype),G.isPureReactComponent=!0;var P=Array.isArray;function I(){}var X={H:null,A:null,T:null,S:null},D=Object.prototype.hasOwnProperty;function C(B,de,$){var ie=$.ref;return{$$typeof:l,type:B,key:de,ref:ie!==void 0?ie:null,props:$}}function j(B,de){return C(B.type,de,B.props)}function ne(B){return typeof B=="object"&&B!==null&&B.$$typeof===l}function ce(B){var de={"=":"=0",":":"=2"};return"$"+B.replace(/[=:]/g,function($){return de[$]})}var xe=/\/+/g;function fe(B,de){return typeof B=="object"&&B!==null&&B.key!=null?ce(""+B.key):de.toString(36)}function Z(B){switch(B.status){case"fulfilled":return B.value;case"rejected":throw B.reason;default:switch(typeof B.status=="string"?B.then(I,I):(B.status="pending",B.then(function(de){B.status==="pending"&&(B.status="fulfilled",B.value=de)},function(de){B.status==="pending"&&(B.status="rejected",B.reason=de)})),B.status){case"fulfilled":return B.value;case"rejected":throw B.reason}}throw B}function re(B,de,$,ie,be){var Pe=typeof B;(Pe==="undefined"||Pe==="boolean")&&(B=null);var Re=!1;if(B===null)Re=!0;else switch(Pe){case"bigint":case"string":case"number":Re=!0;break;case"object":switch(B.$$typeof){case l:case t:Re=!0;break;case y:return Re=B._init,re(Re(B._payload),de,$,ie,be)}}if(Re)return be=be(B),Re=ie===""?"."+fe(B,0):ie,P(be)?($="",Re!=null&&($=Re.replace(xe,"$&/")+"/"),re(be,de,$,"",function(lt){return lt})):be!=null&&(ne(be)&&(be=j(be,$+(be.key==null||B&&B.key===be.key?"":(""+be.key).replace(xe,"$&/")+"/")+Re)),de.push(be)),1;Re=0;var Me=ie===""?".":ie+":";if(P(B))for(var Ge=0;Ge<B.length;Ge++)ie=B[Ge],Pe=Me+fe(ie,Ge),Re+=re(ie,de,$,Pe,be);else if(Ge=A(B),typeof Ge=="function")for(B=Ge.call(B),Ge=0;!(ie=B.next()).done;)ie=ie.value,Pe=Me+fe(ie,Ge++),Re+=re(ie,de,$,Pe,be);else if(Pe==="object"){if(typeof B.then=="function")return re(Z(B),de,$,ie,be);throw de=String(B),Error("Objects are not valid as a React child (found: "+(de==="[object Object]"?"object with keys {"+Object.keys(B).join(", ")+"}":de)+"). If you meant to render a collection of children, use an array instead.")}return Re}function Q(B,de,$){if(B==null)return B;var ie=[],be=0;return re(B,ie,"","",function(Pe){return de.call($,Pe,be++)}),ie}function ve(B){if(B._status===-1){var de=B._result,$=de();$.then(function(ie){(B._status===0||B._status===-1)&&(B._status=1,B._result=ie,$.status===void 0&&($.status="fulfilled",$.value=ie))},function(ie){(B._status===0||B._status===-1)&&(B._status=2,B._result=ie,$.status===void 0&&($.status="rejected",$.reason=ie))}),B._status===-1&&(B._status=0,B._result=$)}if(B._status===1)return B._result.default;throw B._result}var _e=typeof reportError=="function"?reportError:function(B){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var de=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof B=="object"&&B!==null&&typeof B.message=="string"?String(B.message):String(B),error:B});if(!window.dispatchEvent(de))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",B);return}console.error(B)};function Xe(B){var de=X.T,$={};$.types=de!==null?de.types:null,X.T=$;try{var ie=B(),be=X.S;be!==null&&be($,ie),typeof ie=="object"&&ie!==null&&typeof ie.then=="function"&&ie.then(I,_e)}catch(Pe){_e(Pe)}finally{de!==null&&$.types!==null&&(de.types=$.types),X.T=de}}function ft(B){var de=X.T;if(de!==null){var $=de.types;$===null?de.types=[B]:$.indexOf(B)===-1&&$.push(B)}else Xe(ft.bind(null,B))}var Mt={map:Q,forEach:function(B,de,$){Q(B,function(){de.apply(this,arguments)},$)},count:function(B){var de=0;return Q(B,function(){de++}),de},toArray:function(B){return Q(B,function(de){return de})||[]},only:function(B){if(!ne(B))throw Error("React.Children.only expected to receive a single React element child.");return B}};return ut.Activity=p,ut.Children=Mt,ut.Component=N,ut.Fragment=a,ut.Profiler=c,ut.PureComponent=O,ut.StrictMode=r,ut.Suspense=v,ut.ViewTransition=_,ut.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=X,ut.__COMPILER_RUNTIME={__proto__:null,c:function(B){return X.H.useMemoCache(B)}},ut.addTransitionType=ft,ut.cache=function(B){return function(){return B.apply(null,arguments)}},ut.cacheSignal=function(){return null},ut.cloneElement=function(B,de,$){if(B==null)throw Error("The argument must be a React element, but you passed "+B+".");var ie=b({},B.props),be=B.key;if(de!=null)for(Pe in de.key!==void 0&&(be=""+de.key),de)!D.call(de,Pe)||Pe==="key"||Pe==="__self"||Pe==="__source"||Pe==="ref"&&de.ref===void 0||(ie[Pe]=de[Pe]);var Pe=arguments.length-2;if(Pe===1)ie.children=$;else if(1<Pe){for(var Re=Array(Pe),Me=0;Me<Pe;Me++)Re[Me]=arguments[Me+2];ie.children=Re}return C(B.type,be,ie)},ut.createContext=function(B){return B={$$typeof:d,_currentValue:B,_currentValue2:B,_threadCount:0,Provider:null,Consumer:null},B.Provider=B,B.Consumer={$$typeof:f,_context:B},B},ut.createElement=function(B,de,$){var ie,be={},Pe=null;if(de!=null)for(ie in de.key!==void 0&&(Pe=""+de.key),de)D.call(de,ie)&&ie!=="key"&&ie!=="__self"&&ie!=="__source"&&(be[ie]=de[ie]);var Re=arguments.length-2;if(Re===1)be.children=$;else if(1<Re){for(var Me=Array(Re),Ge=0;Ge<Re;Ge++)Me[Ge]=arguments[Ge+2];be.children=Me}if(B&&B.defaultProps)for(ie in Re=B.defaultProps,Re)be[ie]===void 0&&(be[ie]=Re[ie]);return C(B,Pe,be)},ut.createRef=function(){return{current:null}},ut.forwardRef=function(B){return{$$typeof:h,render:B}},ut.isValidElement=ne,ut.lazy=function(B){return{$$typeof:y,_payload:{_status:-1,_result:B},_init:ve}},ut.memo=function(B,de){return{$$typeof:x,type:B,compare:de===void 0?null:de}},ut.startTransition=Xe,ut.unstable_useCacheRefresh=function(){return X.H.useCacheRefresh()},ut.use=function(B){return X.H.use(B)},ut.useActionState=function(B,de,$){return X.H.useActionState(B,de,$)},ut.useCallback=function(B,de){return X.H.useCallback(B,de)},ut.useContext=function(B){return X.H.useContext(B)},ut.useDebugValue=function(){},ut.useDeferredValue=function(B,de){return X.H.useDeferredValue(B,de)},ut.useEffect=function(B,de){return X.H.useEffect(B,de)},ut.useEffectEvent=function(B){return X.H.useEffectEvent(B)},ut.useId=function(){return X.H.useId()},ut.useImperativeHandle=function(B,de,$){return X.H.useImperativeHandle(B,de,$)},ut.useInsertionEffect=function(B,de){return X.H.useInsertionEffect(B,de)},ut.useLayoutEffect=function(B,de){return X.H.useLayoutEffect(B,de)},ut.useMemo=function(B,de){return X.H.useMemo(B,de)},ut.useOptimistic=function(B,de){return X.H.useOptimistic(B,de)},ut.useReducer=function(B,de,$){return X.H.useReducer(B,de,$)},ut.useRef=function(B){return X.H.useRef(B)},ut.useState=function(B){return X.H.useState(B)},ut.useSyncExternalStore=function(B,de,$){return X.H.useSyncExternalStore(B,de,$)},ut.useTransition=function(){return X.H.useTransition()},ut.version="19.3.1",ut}var Gg;function Sp(){return Gg||(Gg=1,Kd.exports=cb()),Kd.exports}var Mn=Sp();const ub=rb(Mn);var Qd={exports:{}},Kl={},Jd={exports:{}},$d={};var Vg;function fb(){return Vg||(Vg=1,(function(l){function t(Z,re){var Q=Z.length;Z.push(re);e:for(;0<Q;){var ve=Q-1>>>1,_e=Z[ve];if(0<c(_e,re))Z[ve]=re,Z[Q]=_e,Q=ve;else break e}}function a(Z){return Z.length===0?null:Z[0]}function r(Z){if(Z.length===0)return null;var re=Z[0],Q=Z.pop();if(Q!==re){Z[0]=Q;e:for(var ve=0,_e=Z.length,Xe=_e>>>1;ve<Xe;){var ft=2*(ve+1)-1,Mt=Z[ft],B=ft+1,de=Z[B];if(0>c(Mt,Q))B<_e&&0>c(de,Mt)?(Z[ve]=de,Z[B]=Q,ve=B):(Z[ve]=Mt,Z[ft]=Q,ve=ft);else if(B<_e&&0>c(de,Q))Z[ve]=de,Z[B]=Q,ve=B;else break e}}return re}function c(Z,re){var Q=Z.sortIndex-re.sortIndex;return Q!==0?Q:Z.id-re.id}if(l.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;l.unstable_now=function(){return f.now()}}else{var d=Date,h=d.now();l.unstable_now=function(){return d.now()-h}}var v=[],x=[],y=1,p=null,_=3,M=!1,A=!1,w=!1,b=!1,S=typeof setTimeout=="function"?setTimeout:null,N=typeof clearTimeout=="function"?clearTimeout:null,U=typeof setImmediate<"u"?setImmediate:null;function O(Z){for(var re=a(x);re!==null;){if(re.callback===null)r(x);else if(re.startTime<=Z)r(x),re.sortIndex=re.expirationTime,t(v,re);else break;re=a(x)}}function G(Z){if(w=!1,O(Z),!A)if(a(v)!==null)A=!0,P||(P=!0,ne());else{var re=a(x);re!==null&&fe(G,re.startTime-Z)}}var P=!1,I=-1,X=5,D=-1;function C(){return b?!0:!(l.unstable_now()-D<X)}function j(){if(b=!1,P){var Z=l.unstable_now();D=Z;var re=!0;try{e:{A=!1,w&&(w=!1,N(I),I=-1),M=!0;var Q=_;try{t:{for(O(Z),p=a(v);p!==null&&!(p.expirationTime>Z&&C());){var ve=p.callback;if(typeof ve=="function"){p.callback=null,_=p.priorityLevel;var _e=ve(p.expirationTime<=Z);if(Z=l.unstable_now(),typeof _e=="function"){p.callback=_e,O(Z),re=!0;break t}p===a(v)&&r(v),O(Z)}else r(v);p=a(v)}if(p!==null)re=!0;else{var Xe=a(x);Xe!==null&&fe(G,Xe.startTime-Z),re=!1}}break e}finally{p=null,_=Q,M=!1}re=void 0}}finally{re?ne():P=!1}}}var ne;if(typeof U=="function")ne=function(){U(j)};else if(typeof MessageChannel<"u"){var ce=new MessageChannel,xe=ce.port2;ce.port1.onmessage=j,ne=function(){xe.postMessage(null)}}else ne=function(){S(j,0)};function fe(Z,re){I=S(function(){Z(l.unstable_now())},re)}l.unstable_IdlePriority=5,l.unstable_ImmediatePriority=1,l.unstable_LowPriority=4,l.unstable_NormalPriority=3,l.unstable_Profiling=null,l.unstable_UserBlockingPriority=2,l.unstable_cancelCallback=function(Z){Z.callback=null},l.unstable_forceFrameRate=function(Z){0>Z||125<Z?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):X=0<Z?Math.floor(1e3/Z):5},l.unstable_getCurrentPriorityLevel=function(){return _},l.unstable_next=function(Z){switch(_){case 1:case 2:case 3:var re=3;break;default:re=_}var Q=_;_=re;try{return Z()}finally{_=Q}},l.unstable_requestPaint=function(){b=!0},l.unstable_runWithPriority=function(Z,re){switch(Z){case 1:case 2:case 3:case 4:case 5:break;default:Z=3}var Q=_;_=Z;try{return re()}finally{_=Q}},l.unstable_scheduleCallback=function(Z,re,Q){var ve=l.unstable_now();switch(typeof Q=="object"&&Q!==null?(Q=Q.delay,Q=typeof Q=="number"&&0<Q?ve+Q:ve):Q=ve,Z){case 1:var _e=-1;break;case 2:_e=250;break;case 5:_e=1073741823;break;case 4:_e=1e4;break;default:_e=5e3}return _e=Q+_e,Z={id:y++,callback:re,priorityLevel:Z,startTime:Q,expirationTime:_e,sortIndex:-1},Q>ve?(Z.sortIndex=Q,t(x,Z),a(v)===null&&Z===a(x)&&(w?(N(I),I=-1):w=!0,fe(G,Q-ve))):(Z.sortIndex=_e,t(v,Z),A||M||(A=!0,P||(P=!0,ne()))),Z},l.unstable_shouldYield=C,l.unstable_wrapCallback=function(Z){var re=_;return function(){var Q=_;_=re;try{return Z.apply(this,arguments)}finally{_=Q}}}})($d)),$d}var jg;function db(){return jg||(jg=1,Jd.exports=fb()),Jd.exports}var eh={exports:{}},Nn={};var kg;function hb(){if(kg)return Nn;kg=1;var l=Sp();function t(y){var p="https://react.dev/errors/"+y;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var _=2;_<arguments.length;_++)p+="&args[]="+encodeURIComponent(arguments[_])}return"Minified React error #"+y+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function a(){}var r={d:{f:a,r:function(){throw Error(t(522))},D:a,C:a,L:a,m:a,X:a,S:a,M:a},p:0,findDOMNode:null},c=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function h(y,p,_){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:c,key:M==null?null:M===d?d:""+M,children:y,containerInfo:p,implementation:_}}var v=l.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function x(y,p){if(y==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return Nn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,Nn.browser=function(y){return{$$typeof:f,_reason:y}},Nn.createPortal=function(y,p){var _=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(t(299));return h(y,p,null,_)},Nn.flushSync=function(y){var p=v.T,_=r.p;try{if(v.T=null,r.p=2,y)return y()}finally{v.T=p,r.p=_,r.d.f()}},Nn.preconnect=function(y,p){typeof y=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,r.d.C(y,p))},Nn.prefetchDNS=function(y){typeof y=="string"&&r.d.D(y)},Nn.preinit=function(y,p){if(typeof y=="string"&&p&&typeof p.as=="string"){var _=p.as,M=x(_,p.crossOrigin),A=typeof p.integrity=="string"?p.integrity:void 0,w=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;_==="style"?r.d.S(y,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:M,integrity:A,fetchPriority:w}):_==="script"&&r.d.X(y,{crossOrigin:M,integrity:A,fetchPriority:w,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},Nn.preinitModule=function(y,p){if(typeof y=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var _=x(p.as,p.crossOrigin);r.d.M(y,{crossOrigin:_,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}}else p==null&&r.d.M(y)},Nn.preload=function(y,p){if(typeof y=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var _=p.as,M=x(_,p.crossOrigin);r.d.L(y,_,{crossOrigin:M,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},Nn.preloadModule=function(y,p){if(typeof y=="string")if(p){var _=x(p.as,p.crossOrigin);r.d.m(y,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:_,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}else r.d.m(y)},Nn.requestFormReset=function(y){r.d.r(y)},Nn.unstable_batchedUpdates=function(y,p){return y(p)},Nn.useFormState=function(y,p,_){return v.H.useFormState(y,p,_)},Nn.useFormStatus=function(){return v.H.useHostTransitionStatus()},Nn.version="19.3.1",Nn}var Xg;function pb(){if(Xg)return eh.exports;Xg=1;function l(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l)}catch(t){console.error(t)}}return l(),eh.exports=hb(),eh.exports}var qg;function mb(){if(qg)return Kl;qg=1;var l=db(),t=Sp(),a=pb();function r(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var i=2;i<arguments.length;i++)n+="&args[]="+encodeURIComponent(arguments[i])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function c(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function f(e){for(var n=e,i=n;i&&!i.alternate;)n=i,(n.flags&4098)!==0&&(e=n.return),i=n.return;for(;n.return;)n=n.return;return n.tag===3?e:null}function d(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function h(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function v(e){if(f(e)!==e)throw Error(r(188))}function x(e){var n=e.alternate;if(!n){if(n=f(e),n===null)throw Error(r(188));return n!==e?null:e}for(var i=e,s=n;;){var o=i.return;if(o===null)break;var u=o.alternate;if(u===null){if(s=o.return,s!==null){i=s;continue}break}if(o.child===u.child){for(u=o.child;u;){if(u===i)return v(o),e;if(u===s)return v(o),n;u=u.sibling}throw Error(r(188))}if(i.return!==s.return)i=o,s=u;else{for(var g=!1,E=o.child;E;){if(E===i){g=!0,i=o,s=u;break}if(E===s){g=!0,s=o,i=u;break}E=E.sibling}if(!g){for(E=u.child;E;){if(E===i){g=!0,i=u,s=o;break}if(E===s){g=!0,s=u,i=o;break}E=E.sibling}if(!g)throw Error(r(189))}}if(i.alternate!==s)throw Error(r(190))}if(i.tag!==3)throw Error(r(188));return i.stateNode.current===i?e:n}function y(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=y(e),n!==null)return n;e=e.sibling}return null}function p(e,n,i,s,o,u){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&i(e,s,o,u)||(e.tag!==22||e.memoizedState===null)&&(n||e.tag!==5&&e.tag!==27)&&p(e.child,n,i,s,o,u))return!0;e=e.sibling}return!1}function _(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function M(e){var n=!1;for(e=e.return;e!==null&&(e.tag===4&&(n=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return n}function A(e){var n=[null,null],i=_(e);return i===null||w(n,e,i.child,{foundSelf:!1}),n}function w(e,n,i,s){for(;i!==null;){if(i===n)s.foundSelf=!0;else if(i.tag===5||i.tag===27||i.tag===6){if(s.foundSelf)return e[1]=i,!0;e[0]=i}else if((i.tag!==22||i.memoizedState===null)&&w(e,n,i.child,s))return!0;i=i.sibling}return!1}function b(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(r(559))}}var S=null,N=null;function U(e,n,i){return e===i?!0:e===n?(S=e,!0):!1}function O(e,n,i){return e===i?(N=e,!1):e===n?(N!==null&&(S=e),!0):!1}function G(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function P(e,n,i){for(var s=0,o=e;o;o=i(o))s++;o=0;for(var u=n;u;u=i(u))o++;for(;0<s-o;)e=i(e),s--;for(;0<o-s;)n=i(n),o--;for(;s--;){if(e===n||n!==null&&e===n.alternate)return e;e=i(e),n=i(n)}return null}var I=Object.assign,X=Symbol.for("react.element"),D=Symbol.for("react.transitional.element"),C=Symbol.for("react.portal"),j=Symbol.for("react.fragment"),ne=Symbol.for("react.strict_mode"),ce=Symbol.for("react.profiler"),xe=Symbol.for("react.consumer"),fe=Symbol.for("react.context"),Z=Symbol.for("react.forward_ref"),re=Symbol.for("react.suspense"),Q=Symbol.for("react.suspense_list"),ve=Symbol.for("react.memo"),_e=Symbol.for("react.lazy"),Xe=Symbol.for("react.activity"),ft=Symbol.for("react.legacy_hidden"),Mt=Symbol.for("react.memo_cache_sentinel"),B=Symbol.for("react.view_transition"),de=Symbol.for("react.recoverable"),$=Symbol.iterator;function ie(e){return e===null||typeof e!="object"?null:(e=$&&e[$]||e["@@iterator"],typeof e=="function"?e:null)}var be=Symbol.for("react.client.reference");function Pe(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===be?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case j:return"Fragment";case ce:return"Profiler";case ne:return"StrictMode";case re:return"Suspense";case Q:return"SuspenseList";case Xe:return"Activity";case B:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case C:return"Portal";case fe:return e.displayName||"Context";case xe:return(e._context.displayName||"Context")+".Consumer";case Z:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case ve:return n=e.displayName||null,n!==null?n:Pe(e.type)||"Memo";case _e:n=e._payload,e=e._init;try{return Pe(e(n))}catch{}}return null}var Re=Array.isArray,Me=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ge=a.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,lt={pending:!1,data:null,method:null,action:null},jt=[],H=-1;function ot(e){return{current:e}}function Je(e){0>H||(e.current=jt[H],jt[H]=null,H--)}function et(e,n){H++,jt[H]=e.current,e.current=n}var Be=ot(null),Bt=ot(null),qe=ot(null),st=ot(null);function L(e,n){switch(et(qe,n),et(Bt,e),et(Be,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?Yx(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=Yx(n),e=Wx(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Je(Be),et(Be,e)}function T(){Je(Be),Je(Bt),Je(qe)}function te(e){var n=e.memoizedState;n!==null&&(Nr._currentValue=n.memoizedState,et(st,e)),n=Be.current;var i=Wx(n,e.type);n!==i&&(et(Bt,e),et(Be,i))}function me(e){Bt.current===e&&(Je(Be),Je(Bt)),st.current===e&&(Je(st),Nr._currentValue=lt)}var ye,ue;function Ve(e){if(ye===void 0)try{throw Error()}catch(i){var n=i.stack.trim().match(/\n( *(at )?)/);ye=n&&n[1]||"",ue=-1<i.stack.indexOf(`
    at`)?" (<anonymous>)":-1<i.stack.indexOf("@")?"@unknown:0:0":""}return`
`+ye+e+ue}var Ue=!1;function Ke(e,n){if(!e||Ue)return"";Ue=!0;var i=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var s={DetermineComponentFrameRoot:function(){try{if(n){var pe=function(){throw Error()};if(Object.defineProperty(pe.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(pe,[])}catch(De){var k=De}Reflect.construct(e,[],pe)}else{try{pe.call()}catch(De){k=De}pe=!1;try{var ee=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),pe=!0,new e}finally{pe&&(ee!==void 0?Object.defineProperty(e.prototype,"props",ee):delete e.prototype.props)}}}else{try{throw Error()}catch(De){k=De}(pe=e())&&typeof pe.catch=="function"&&pe.catch(function(){})}}catch(De){if(De&&k&&typeof De.stack=="string")return[De.stack,k.stack]}return[null,null]}};s.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var o=Object.getOwnPropertyDescriptor(s.DetermineComponentFrameRoot,"name");o&&o.configurable&&Object.defineProperty(s.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var u=s.DetermineComponentFrameRoot(),g=u[0],E=u[1];if(g&&E){var z=g.split(`
`),Y=E.split(`
`);for(o=s=0;s<z.length&&!z[s].includes("DetermineComponentFrameRoot");)s++;for(;o<Y.length&&!Y[o].includes("DetermineComponentFrameRoot");)o++;if(s===z.length||o===Y.length)for(s=z.length-1,o=Y.length-1;1<=s&&0<=o&&z[s]!==Y[o];)o--;for(;1<=s&&0<=o;s--,o--)if(z[s]!==Y[o]){if(s!==1||o!==1)do if(s--,o--,0>o||z[s]!==Y[o]){var ae=`
`+z[s].replace(" at new "," at ");return e.displayName&&ae.includes("<anonymous>")&&(ae=ae.replace("<anonymous>",e.displayName)),ae}while(1<=s&&0<=o);break}}}finally{Ue=!1,Error.prepareStackTrace=i}return(i=e?e.displayName||e.name:"")?Ve(i):""}function Ye(e,n){switch(e.tag){case 26:case 27:case 5:return Ve(e.type);case 16:return Ve("Lazy");case 13:return e.child!==n&&n!==null?Ve("Suspense Fallback"):Ve("Suspense");case 19:return Ve("SuspenseList");case 0:case 15:return Ke(e.type,!1);case 11:return Ke(e.type.render,!1);case 1:return Ke(e.type,!0);case 31:return Ve("Activity");case 30:return Ve("ViewTransition");default:return""}}function Se(e){try{var n="",i=null;do n+=Ye(e,i),i=e,e=e.return;while(e);return n}catch(s){return`
Error generating stack: `+s.message+`
`+s.stack}}var Ce=Object.prototype.hasOwnProperty,tt=l.unstable_scheduleCallback,$e=l.unstable_cancelCallback,Fe=l.unstable_shouldYield,rt=l.unstable_requestPaint,F=l.unstable_now,Le=l.unstable_getCurrentPriorityLevel,we=l.unstable_ImmediatePriority,Ne=l.unstable_UserBlockingPriority,Ee=l.unstable_NormalPriority,ge=l.unstable_LowPriority,je=l.unstable_IdlePriority,ct=l.log,qt=l.unstable_setDisableYieldValue,Ct=null,Jt=null;function on(e){if(typeof ct=="function"&&qt(e),Jt&&typeof Jt.setStrictMode=="function")try{Jt.setStrictMode(Ct,e)}catch{}}var Pn=Math.clz32?Math.clz32:Qi,mo=Math.log,xo=Math.LN2;function Qi(e){return e>>>=0,e===0?32:31-(mo(e)/xo|0)|0}var Ca=256,ds=262144,hs=4194304;function oi(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function ps(e,n,i){var s=e.pendingLanes;if(s===0)return 0;var o=0,u=e.suspendedLanes,g=e.pingedLanes;e=e.warmLanes;var E=s&134217727;return E!==0?(s=E&~u,s!==0?o=oi(s):(g&=E,g!==0?o=oi(g):i||(i=E&~e,i!==0&&(o=oi(i))))):(E=s&~u,E!==0?o=oi(E):g!==0?o=oi(g):i||(i=s&~e,i!==0&&(o=oi(i)))),o===0?0:n!==0&&n!==o&&(n&u)===0&&(u=o&-o,i=n&-n,u>=i||u===32&&(i&4194048)!==0)?n:o}function Pi(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function al(e,n){(n&8)!==0&&(n|=n&32);var i=e.entangledLanes;if(i!==0)for(e=e.entanglements,i&=n;0<i;){var s=31-Pn(i),o=1<<s;n|=e[s],i&=~o}return n}function go(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function vo(){var e=hs;return hs<<=1,(hs&62914560)===0&&(hs=4194304),e}function sl(e){for(var n=[],i=0;31>i;i++)n.push(e);return n}function ms(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Mu(e,n,i,s,o,u){var g=e.pendingLanes;e.pendingLanes=i,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=i,e.entangledLanes&=i,e.errorRecoveryDisabledLanes&=i,e.shellSuspendCounter=0;var E=e.entanglements,z=e.expirationTimes,Y=e.hiddenUpdates;for(i=g&~i;0<i;){var ae=31-Pn(i),pe=1<<ae;E[ae]=0,z[ae]=-1;var k=Y[ae];if(k!==null)for(Y[ae]=null,ae=0;ae<k.length;ae++){var ee=k[ae];ee!==null&&(ee.lane&=-536870913)}i&=~pe}s!==0&&_o(e,s,0),u!==0&&o===0&&e.tag!==0&&(e.suspendedLanes|=u&~(g&~n))}function _o(e,n,i){e.pendingLanes|=n,e.suspendedLanes&=~n;var s=31-Pn(n);e.entangledLanes|=n,e.entanglements[s]=e.entanglements[s]|1073741824|i&261930}function yo(e,n){var i=e.entangledLanes|=n;for(e=e.entanglements;i;){var s=31-Pn(i),o=1<<s;o&n|e[s]&n&&(e[s]|=n),i&=~o}}function R(e,n){var i=n&-n;return i=(i&42)!==0?1:W(i),(i&(e.suspendedLanes|n))!==0?0:i}function W(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function se(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function le(){var e=Ge.p;return e!==0?e:(e=window.event,e===void 0?32:Dg(e.type))}function K(e,n){var i=Ge.p;try{return Ge.p=e,n()}finally{Ge.p=i}}var Te=Math.random().toString(36).slice(2),Ae="__reactFiber$"+Te,Oe="__reactProps$"+Te,Ie="__reactContainer$"+Te,nt="__reactEvents$"+Te,at="__reactListeners$"+Te,Qe="__reactHandles$"+Te,vt="__reactResources$"+Te,wt="__reactMarker$"+Te,Yt="__reactLoad$"+Te;function Wt(e){delete e[Ae],delete e[Oe],delete e[at],delete e[Qe]}function Rt(e){var n;if(n=e[Ae])return n;for(var i=e.parentNode;i;){if(n=i[Ie]||i[Ae]){if(i=n.alternate,n.child!==null||i!==null&&i.child!==null)for(e=fg(e);e!==null;){if(i=e[Ae])return i;e=fg(e)}return n}e=i,i=e.parentNode}return null}function We(e){if(e=e[Ae]||e[Ie]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function Ft(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(r(33))}function _t(e){var n=e[vt];return n||(n=e[vt]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Lt(e){e[wt]=!0}function Ji(e){e[Yt]=void 0}var Dn=new Set,wa={};function Pt(e,n){an(e,n),an(e+"Capture",n)}function an(e,n){for(wa[e]=n,e=0;e<n.length;e++)Dn.add(n[e])}var Vn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),vn={},En={};function rl(e){return Ce.call(En,e)?!0:Ce.call(vn,e)?!1:Vn.test(e)?En[e]=!0:(vn[e]=!0,!1)}var xt=!1;function Lp(){var e=xt;return xt=!1,e}function So(e,n,i){if(rl(n))if(i===null)e.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var s=n.toLowerCase().slice(0,5);if(s!=="data-"&&s!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,i)}}function bo(e,n,i){if(i===null)e.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,i)}}function $i(e,n,i,s){if(s===null)e.removeAttribute(i);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(i);return}e.setAttributeNS(n,i,s)}}function Qn(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Op(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function A_(e,n,i){var s=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var o=s.get,u=s.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return o.call(this)},set:function(g){i=""+g,u.call(this,g)}}),Object.defineProperty(e,n,{enumerable:s.enumerable}),{getValue:function(){return i},setValue:function(g){i=""+g},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function Eu(e){if(!e._valueTracker){var n=Op(e)?"checked":"value";e._valueTracker=A_(e,n,""+e[n])}}function Pp(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var i=n.getValue(),s="";return e&&(s=Op(e)?e.checked?"true":"false":e.value),e=s,e!==i?(n.setValue(e),!0):!1}var R_=/[\n"\\]/g;function ci(e){return e.replace(R_,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Tu(e,n,i,s,o,u,g,E){e.name="",g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"?e.type=g:e.removeAttribute("type"),n!=null?g==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+Qn(n)):e.value!==""+Qn(n)&&(e.value=""+Qn(n)):g!=="submit"&&g!=="reset"||e.removeAttribute("value"),n!=null?g==="number"&&e.value==n?Au(e,Qn(e.value)):Au(e,Qn(n)):i!=null?Au(e,Qn(i)):s!=null&&e.removeAttribute("value"),o==null&&u!=null&&(e.defaultChecked=!!u),o!=null&&(e.checked=o&&typeof o!="function"&&typeof o!="symbol"),E!=null&&typeof E!="function"&&typeof E!="symbol"&&typeof E!="boolean"?e.name=""+Qn(E):e.removeAttribute("name")}function zp(e,n,i,s,o,u,g,E){if(u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(e.type=u),n!=null||i!=null){if(!(u!=="submit"&&u!=="reset"||n!=null)){Eu(e);return}i=i!=null?""+Qn(i):"",n=n!=null?""+Qn(n):i,E||n===e.value||(e.value=n),e.defaultValue=n}s=s??o,s=typeof s!="function"&&typeof s!="symbol"&&!!s,e.checked=E?e.checked:!!s,e.defaultChecked=!!s,g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"&&(e.name=g),Eu(e)}function Au(e,n){e.defaultValue!==""+n&&(e.defaultValue=""+n)}function Ws(e,n,i,s){if(e=e.options,n){n={};for(var o=0;o<i.length;o++)n["$"+i[o]]=!0;for(i=0;i<e.length;i++)o=n.hasOwnProperty("$"+e[i].value),e[i].selected!==o&&(e[i].selected=o),o&&s&&(e[i].defaultSelected=!0)}else{for(i=""+Qn(i),n=null,o=0;o<e.length;o++){if(e[o].value===i){e[o].selected=!0,s&&(e[o].defaultSelected=!0);return}n!==null||e[o].disabled||(n=e[o])}n!==null&&(n.selected=!0)}}function Ip(e,n,i){if(n!=null&&(n=""+Qn(n),n!==e.value&&(e.value=n),i==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=i!=null?""+Qn(i):""}function Bp(e,n,i,s){if(n==null){if(s!=null){if(i!=null)throw Error(r(92));if(Re(s)){if(1<s.length)throw Error(r(93));s=s[0]}i=s}i==null&&(i=""),n=i}i=Qn(n),e.defaultValue=i,s=e.textContent,s===i&&s!==""&&s!==null&&(e.value=s),Eu(e)}function Zs(e,n){if(n){var i=e.firstChild;if(i&&i===e.lastChild&&i.nodeType===3){i.nodeValue=n;return}}e.textContent=n}var C_=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Fp(e,n,i){var s=n.indexOf("--")===0;i==null||typeof i=="boolean"||i===""?s?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":s?e.setProperty(n,i):typeof i!="number"||i===0||C_.has(n)?n==="float"?e.cssFloat=i:e[n]=(""+i).trim():e[n]=i+"px"}function Hp(e,n,i){if(n!=null&&typeof n!="object")throw Error(r(62));if(e=e.style,i!=null){for(var s in i)!i.hasOwnProperty(s)||n!=null&&n.hasOwnProperty(s)||(s.indexOf("--")===0?e.setProperty(s,""):s==="float"?e.cssFloat="":e[s]="",xt=!0);for(var o in n)s=n[o],n.hasOwnProperty(o)&&i[o]!==s&&(Fp(e,o,s),xt=!0)}else for(var u in n)n.hasOwnProperty(u)&&Fp(e,u,n[u])}function Ru(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var w_=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),N_=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Mo(e){return N_.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function zi(){}var Cu=null;function wu(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Ks=null,Qs=null;function Gp(e){var n=We(e);if(n&&(e=n.stateNode)){var i=e[Oe]||null;e:switch(e=n.stateNode,n.type){case"input":if(Tu(e,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name),n=i.name,i.type==="radio"&&n!=null){for(i=e;i.parentNode;)i=i.parentNode;for(i=i.querySelectorAll('input[name="'+ci(""+n)+'"][type="radio"]'),n=0;n<i.length;n++){var s=i[n];if(s!==e&&s.form===e.form){var o=s[Oe]||null;if(!o)throw Error(r(90));Tu(s,o.value,o.defaultValue,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name)}}for(n=0;n<i.length;n++)s=i[n],s.form===e.form&&Pp(s)}break e;case"textarea":Ip(e,i.value,i.defaultValue);break e;case"select":n=i.value,n!=null&&Ws(e,!!i.multiple,n,!1)}}}var Nu=!1;function Vp(e,n,i){if(Nu)return e(n,i);Nu=!0;try{var s=e(n);return s}finally{if(Nu=!1,(Ks!==null||Qs!==null)&&(Mc(),Ks&&(n=Ks,e=Qs,Qs=Ks=null,Gp(n),e)))for(n=0;n<e.length;n++)Gp(e[n])}}function ll(e,n){var i=e.stateNode;if(i===null)return null;var s=i[Oe]||null;if(s===null)return null;i=s[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(e=e.type,s=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!s;break e;default:e=!1}if(e)return null;if(i&&typeof i!="function")throw Error(r(231,n,typeof i));return i}var ea=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Du=!1;if(ea)try{var ol={};Object.defineProperty(ol,"passive",{get:function(){Du=!0}}),window.addEventListener("test",ol,ol),window.removeEventListener("test",ol,ol)}catch{Du=!1}var Na=null,Uu=null,Eo=null;function jp(){if(Eo)return Eo;var e,n=Uu,i=n.length,s,o="value"in Na?Na.value:Na.textContent,u=o.length;for(e=0;e<i&&n[e]===o[e];e++);var g=i-e;for(s=1;s<=g&&n[i-s]===o[u-s];s++);return Eo=o.slice(e,1<s?1-s:void 0)}function To(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function Ao(){return!0}function kp(){return!1}function zn(e){function n(i,s,o,u,g){this._reactName=i,this._targetInst=o,this.type=s,this.nativeEvent=u,this.target=g,this.currentTarget=null;for(var E in e)e.hasOwnProperty(E)&&(i=e[E],this[E]=i?i(u):u[E]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?Ao:kp,this.isPropagationStopped=kp,this}return I(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var i=this.nativeEvent;i&&(i.preventDefault?i.preventDefault():typeof i.returnValue!="unknown"&&(i.returnValue=!1),this.isDefaultPrevented=Ao)},stopPropagation:function(){var i=this.nativeEvent;i&&(i.stopPropagation?i.stopPropagation():typeof i.cancelBubble!="unknown"&&(i.cancelBubble=!0),this.isPropagationStopped=Ao)},persist:function(){},isPersistent:Ao}),n}var Da={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ro=zn(Da),cl=I({},Da,{view:0,detail:0}),D_=zn(cl),Lu,Ou,ul,Co=I({},cl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:zu,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==ul&&(ul&&e.type==="mousemove"?(Lu=e.screenX-ul.screenX,Ou=e.screenY-ul.screenY):Ou=Lu=0,ul=e),Lu)},movementY:function(e){return"movementY"in e?e.movementY:Ou}}),Xp=zn(Co),U_=I({},Co,{dataTransfer:0}),L_=zn(U_),O_=I({},cl,{relatedTarget:0}),Pu=zn(O_),P_=I({},Da,{animationName:0,elapsedTime:0,pseudoElement:0}),z_=zn(P_),I_=I({},Da,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),B_=zn(I_),F_=I({},Da,{data:0}),qp=zn(F_),H_={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},G_={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},V_={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function j_(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=V_[e])?!!n[e]:!1}function zu(){return j_}var k_=I({},cl,{key:function(e){if(e.key){var n=H_[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=To(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?G_[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:zu,charCode:function(e){return e.type==="keypress"?To(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?To(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),X_=zn(k_),q_=I({},Co,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Yp=zn(q_),Y_=I({},Da,{submitter:0}),W_=zn(Y_),Z_=I({},cl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:zu}),K_=zn(Z_),Q_=I({},Da,{propertyName:0,elapsedTime:0,pseudoElement:0}),J_=zn(Q_),$_=I({},Co,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),ey=zn($_),ty=I({},Da,{newState:0,oldState:0,source:0}),ny=zn(ty),iy=[9,13,27,32],Iu=ea&&"CompositionEvent"in window,fl=null;ea&&"documentMode"in document&&(fl=document.documentMode);var ay=ea&&"TextEvent"in window&&!fl,Wp=ea&&(!Iu||fl&&8<fl&&11>=fl),Zp=" ",Kp=!1;function Qp(e,n){switch(e){case"keyup":return iy.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Jp(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Js=!1;function sy(e,n){switch(e){case"compositionend":return Jp(n);case"keypress":return n.which!==32?null:(Kp=!0,Zp);case"textInput":return e=n.data,e===Zp&&Kp?null:e;default:return null}}function ry(e,n){if(Js)return e==="compositionend"||!Iu&&Qp(e,n)?(e=jp(),Eo=Uu=Na=null,Js=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Wp&&n.locale!=="ko"?null:n.data;default:return null}}var ly={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function $p(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!ly[e.type]:n==="textarea"}function em(e,n,i,s){Ks?Qs?Qs.push(s):Qs=[s]:Ks=s,n=wc(n,"onChange"),0<n.length&&(i=new Ro("onChange","change",null,i,s),e.push({event:i,listeners:n}))}var dl=null,hl=null;function oy(e){Gx(e,0)}function wo(e){var n=Ft(e);if(Pp(n))return e}function tm(e,n){if(e==="change")return n}var nm=!1;if(ea){var Bu;if(ea){var Fu="oninput"in document;if(!Fu){var im=document.createElement("div");im.setAttribute("oninput","return;"),Fu=typeof im.oninput=="function"}Bu=Fu}else Bu=!1;nm=Bu&&(!document.documentMode||9<document.documentMode)}function am(){dl&&(dl.detachEvent("onpropertychange",sm),hl=dl=null)}function sm(e){if(e.propertyName==="value"&&wo(hl)){var n=[];em(n,hl,e,wu(e)),Vp(oy,n)}}function cy(e,n,i){e==="focusin"?(am(),dl=n,hl=i,dl.attachEvent("onpropertychange",sm)):e==="focusout"&&am()}function uy(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return wo(hl)}function fy(e,n){if(e==="click")return wo(n)}function dy(e,n){if(e==="input"||e==="change")return wo(n)}function hy(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var Jn=typeof Object.is=="function"?Object.is:hy;function pl(e,n){if(Jn(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var i=Object.keys(e),s=Object.keys(n);if(i.length!==s.length)return!1;for(s=0;s<i.length;s++){var o=i[s];if(!Ce.call(n,o)||!Jn(e[o],n[o]))return!1}return!0}function Hu(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function rm(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function lm(e,n){var i=rm(e);e=0;for(var s;i;){if(i.nodeType===3){if(s=e+i.textContent.length,e<=n&&s>=n)return{node:i,offset:n-e};e=s}e:{for(;i;){if(i.nextSibling){i=i.nextSibling;break e}i=i.parentNode}i=void 0}i=rm(i)}}function om(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?om(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function cm(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=Hu(e.document);n instanceof e.HTMLIFrameElement;){try{var i=typeof n.contentWindow.location.href=="string"}catch{i=!1}if(i)e=n.contentWindow;else break;n=Hu(e.document)}return n}function Gu(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var py=ea&&"documentMode"in document&&11>=document.documentMode,$s=null,Vu=null,ml=null,ju=!1;function um(e,n,i){var s=i.window===i?i.document:i.nodeType===9?i:i.ownerDocument;ju||$s==null||$s!==Hu(s)||(s=$s,"selectionStart"in s&&Gu(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),ml&&pl(ml,s)||(ml=s,s=wc(Vu,"onSelect"),0<s.length&&(n=new Ro("onSelect","select",null,n,i),e.push({event:n,listeners:s}),n.target=$s)))}function xs(e,n){var i={};return i[e.toLowerCase()]=n.toLowerCase(),i["Webkit"+e]="webkit"+n,i["Moz"+e]="moz"+n,i}var er={animationend:xs("Animation","AnimationEnd"),animationiteration:xs("Animation","AnimationIteration"),animationstart:xs("Animation","AnimationStart"),transitionrun:xs("Transition","TransitionRun"),transitionstart:xs("Transition","TransitionStart"),transitioncancel:xs("Transition","TransitionCancel"),transitionend:xs("Transition","TransitionEnd")},ku={},fm={};ea&&(fm=document.createElement("div").style,"AnimationEvent"in window||(delete er.animationend.animation,delete er.animationiteration.animation,delete er.animationstart.animation),"TransitionEvent"in window||delete er.transitionend.transition);function gs(e){if(ku[e])return ku[e];if(!er[e])return e;var n=er[e],i;for(i in n)if(n.hasOwnProperty(i)&&i in fm)return ku[e]=n[i];return e}var dm=gs("animationend"),hm=gs("animationiteration"),pm=gs("animationstart"),my=gs("transitionrun"),xy=gs("transitionstart"),gy=gs("transitioncancel"),mm=gs("transitionend"),xm=new Map,Xu="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Xu.push("scrollEnd");function bi(e,n){xm.set(e,n),Pt(n,[e])}var vy=0;function ta(e,n){if(e.name!=null&&e.name!=="auto")return e.name;if(n.autoName!==null)return n.autoName;e=Ai.identifierPrefix;var i=vy++;return e="_"+e+"t_"+i.toString(32)+"_",n.autoName=e}function gm(e){if(e==null||typeof e=="string")return e;var n=null,i=yr;if(i!==null)for(var s=0;s<i.length;s++){var o=e[i[s]];if(o!=null){if(o==="none")return"none";n=n==null?o:n+(" "+o)}}return n??e.default}function na(e,n){return e=gm(e),n=gm(n),n==null?e==="auto"?null:e:n==="auto"?null:n}var No=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},ui=[],tr=0,qu=0;function Do(){for(var e=tr,n=qu=tr=0;n<e;){var i=ui[n];ui[n++]=null;var s=ui[n];ui[n++]=null;var o=ui[n];ui[n++]=null;var u=ui[n];if(ui[n++]=null,s!==null&&o!==null){var g=s.pending;g===null?o.next=o:(o.next=g.next,g.next=o),s.pending=o}u!==0&&vm(i,o,u)}}function Uo(e,n,i,s){ui[tr++]=e,ui[tr++]=n,ui[tr++]=i,ui[tr++]=s,qu|=s,e.lanes|=s,e=e.alternate,e!==null&&(e.lanes|=s)}function Yu(e,n,i,s){return Uo(e,n,i,s),Lo(e)}function vs(e,n){return Uo(e,null,null,n),Lo(e)}function vm(e,n,i){e.lanes|=i;var s=e.alternate;s!==null&&(s.lanes|=i);for(var o=!1,u=e.return;u!==null;)u.childLanes|=i,s=u.alternate,s!==null&&(s.childLanes|=i),u.tag===22&&(e=u.stateNode,e===null||e._visibility&1||(o=!0)),e=u,u=u.return;return e.tag===3?(u=e.stateNode,o&&n!==null&&(o=31-Pn(i),e=u.hiddenUpdates,s=e[o],s===null?e[o]=[n]:s.push(n),n.lane=i|536870912),u):null}function Lo(e){if(50<Il)throw Il=0,bc=null,Error(r(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var nr={};function _y(e,n,i,s){this.tag=e,this.key=i,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function jn(e,n,i,s){return new _y(e,n,i,s)}function Wu(e){return e=e.prototype,!(!e||!e.isReactComponent)}function ia(e,n){var i=e.alternate;return i===null?(i=jn(e.tag,n,e.key,e.mode),i.elementType=e.elementType,i.type=e.type,i.stateNode=e.stateNode,i.alternate=e,e.alternate=i):(i.pendingProps=n,i.type=e.type,i.flags=0,i.subtreeFlags=0,i.deletions=null),i.flags=e.flags&1206910976,i.childLanes=e.childLanes,i.lanes=e.lanes,i.child=e.child,i.memoizedProps=e.memoizedProps,i.memoizedState=e.memoizedState,i.updateQueue=e.updateQueue,n=e.dependencies,i.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},i.sibling=e.sibling,i.index=e.index,i.ref=e.ref,i.refCleanup=e.refCleanup,i}function _m(e,n){e.flags&=1206910978;var i=e.alternate;return i===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=i.childLanes,e.lanes=i.lanes,e.child=i.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=i.memoizedProps,e.memoizedState=i.memoizedState,e.updateQueue=i.updateQueue,e.type=i.type,n=i.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function Oo(e,n,i,s,o,u){var g=0;if(s=e,typeof s=="function")Wu(s)&&(g=1);else if(typeof s=="string")g=YS(e,i,Be.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(s){case Xe:return e=jn(31,i,n,o),e.elementType=Xe,e.lanes=u,e;case j:return _s(i.children,o,u,n);case ne:g=8,o|=24;break;case ce:return e=jn(12,i,n,o|2),e.elementType=ce,e.lanes=u,e;case re:return e=jn(13,i,n,o),e.elementType=re,e.lanes=u,e;case Q:return e=jn(19,i,n,o),e.elementType=Q,e.lanes=u,e;case ft:case B:return e=o|32,e=jn(30,i,n,e),e.elementType=B,e.lanes=u,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof s=="object"&&s!==null)switch(s.$$typeof){case fe:g=10;break e;case xe:g=9;break e;case Z:g=11;break e;case ve:g=14;break e;case _e:g=16,s=null;break e}g=29,i=Error(r(130,e===null?"null":typeof e,"")),s=null}return n=jn(g,i,n,o),n.elementType=e,n.type=s,n.lanes=u,n}function _s(e,n,i,s){return e=jn(7,e,s,n),e.lanes=i,e}function Zu(e,n,i){return e=jn(6,e,null,n),e.lanes=i,e}function ym(e){var n=jn(18,null,null,0);return n.stateNode=e,n}function Ku(e,n,i){return n=jn(4,e.children!==null?e.children:[],e.key,n),n.lanes=i,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var Sm=new WeakMap;function fi(e,n){if(typeof e=="object"&&e!==null){var i=Sm.get(e);return i!==void 0?i:(n={value:e,source:n,stack:Se(n)},Sm.set(e,n),n)}return{value:e,source:n,stack:Se(n)}}var ir=[],ar=0,Po=null,xl=0,di=[],hi=0,Ua=null,Ii=1,Bi="";function aa(e,n){ir[ar++]=xl,ir[ar++]=Po,Po=e,xl=n}function bm(e,n,i){di[hi++]=Ii,di[hi++]=Bi,di[hi++]=Ua,Ua=e;var s=Ii;e=Bi;var o=32-Pn(s)-1;s&=~(1<<o),i+=1;var u=32-Pn(n)+o;if(30<u){var g=o-o%5;u=(s&(1<<g)-1).toString(32),s>>=g,o-=g,Ii=1<<32-Pn(n)+o|i<<o|s,Bi=u+e}else Ii=1<<u|i<<o|s,Bi=e}function zo(e){e.return!==null&&(aa(e,1),bm(e,1,0))}function Qu(e){for(;e===Po;)Po=ir[--ar],ir[ar]=null,xl=ir[--ar],ir[ar]=null;for(;e===Ua;)Ua=di[--hi],di[hi]=null,Bi=di[--hi],di[hi]=null,Ii=di[--hi],di[hi]=null}function Mm(e,n){di[hi++]=Ii,di[hi++]=Bi,di[hi++]=Ua,Ii=n.id,Bi=n.overflow,Ua=e}var _n=null,Kt=null,yt=!1,La=null,pi=!1,Ju=Error(r(519));function Oa(e){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw gl(fi(n,e)),Ju}function Em(e){var n=e.stateNode,i=e.type,s=e.memoizedProps;switch(n[Ae]=e,n[Oe]=s,i){case"dialog":bt("cancel",n),bt("close",n);break;case"iframe":case"object":case"embed":bt("load",n);break;case"video":case"audio":for(i=0;i<Fl.length;i++)bt(Fl[i],n);break;case"source":bt("error",n);break;case"img":case"image":case"link":bt("error",n),bt("load",n);break;case"details":bt("toggle",n);break;case"input":bt("invalid",n),zp(n,s.value,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name,!0);break;case"select":bt("invalid",n);break;case"textarea":bt("invalid",n),Bp(n,s.value,s.defaultValue,s.children)}i=s.children,typeof i!="string"&&typeof i!="number"&&typeof i!="bigint"||n.textContent===""+i||s.suppressHydrationWarning===!0||Xx(n.textContent,i)?(s.popover!=null&&(bt("beforetoggle",n),bt("toggle",n)),s.onScroll!=null&&bt("scroll",n),s.onScrollEnd!=null&&bt("scrollend",n),s.onClick!=null&&(n.onclick=zi),n=!0):n=!1,n||Oa(e,!0)}function Io(e){for(_n=e.return;_n;)switch(_n.tag){case 5:case 31:case 13:pi=!1;return;case 27:case 3:pi=!0;return;default:_n=_n.return}}function sr(e){if(e!==_n)return!1;if(!yt)return Io(e),yt=!0,!1;var n=e.tag,i;if((i=n!==3&&n!==27)&&((i=n===5)&&(i=e.type,i=!(i!=="form"&&i!=="button")||wd(e.type,e.memoizedProps)),i=!i),i&&Kt&&Oa(e),Io(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(317));Kt=ug(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(317));Kt=ug(e)}else n===27?(n=Kt,Ka(e.type)?(e=Bd,Bd=null,Kt=e):Kt=n):Kt=_n?xi(e.stateNode.nextSibling):null;return!0}function ys(){Kt=_n=null,yt=!1}function $u(){var e=La;return e!==null&&(qn===null?qn=e:qn.push.apply(qn,e),La=null),e}function gl(e){La===null?La=[e]:La.push(e)}var ef=ot(null),Ss=null,sa=null;function Pa(e,n,i){et(ef,n._currentValue),n._currentValue=i}function ra(e){e._currentValue=ef.current,Je(ef)}function Bo(e,n,i){for(;e!==null;){var s=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,s!==null&&(s.childLanes|=n)):s!==null&&(s.childLanes&n)!==n&&(s.childLanes|=n),e===i)break;e=e.return}}function tf(e,n,i,s){var o=e.child;for(o!==null&&(o.return=e);o!==null;){var u=o.dependencies;if(u!==null){var g=o.child;u=u.firstContext;e:for(;u!==null;){var E=u;u=o;for(var z=0;z<n.length;z++)if(E.context===n[z]){u.lanes|=i,E=u.alternate,E!==null&&(E.lanes|=i),Bo(u.return,i,e),s||(g=null);break e}u=E.next}}else if(o.tag===18){if(g=o.return,g===null)throw Error(r(341));g.lanes|=i,u=g.alternate,u!==null&&(u.lanes|=i),Bo(g,i,e),g=null}else o.tag===13&&o.memoizedState!==null&&o.memoizedState.dehydrated===null?(o.lanes|=i,g=o.alternate,g!==null&&(g.lanes|=i),Bo(o.return,i,e),g=o.child,g=g!==null?g.sibling:null):g=o.child;if(g!==null)g.return=o;else for(g=o;g!==null;){if(g===e){g=null;break}if(o=g.sibling,o!==null){o.return=g.return,g=o;break}g=g.return}o=g}}function bs(e,n,i,s){e=null;for(var o=n,u=!1;o!==null;){if(!u){if((o.flags&524288)!==0)u=!0;else if((o.flags&262144)!==0)break}if(o.tag===10){var g=o.alternate;if(g===null)throw Error(r(387));if(g=g.memoizedProps,g!==null){var E=o.type;Jn(o.pendingProps.value,g.value)||(e!==null?e.push(E):e=[E])}}else if(o===st.current){if(g=o.alternate,g===null)throw Error(r(387));g.memoizedState.memoizedState!==o.memoizedState.memoizedState&&(e!==null?e.push(Nr):e=[Nr])}o=o.return}return e!==null&&tf(n,e,i,s),n.flags|=262144,e!==null}function Fo(e){for(e=e.firstContext;e!==null;){if(!Jn(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Ms(e){Ss=e,sa=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Tn(e){return Tm(Ss,e)}function Ho(e,n){return Ss===null&&Ms(e),Tm(e,n)}function Tm(e,n){var i=n._currentValue;if(n={context:n,memoizedValue:i,next:null},sa===null){if(e===null)throw Error(r(308));sa=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else sa=sa.next=n;return i}var yy=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(i,s){e.push(s)}};this.abort=function(){n.aborted=!0,e.forEach(function(i){return i()})}},Sy=l.unstable_scheduleCallback,by=l.unstable_NormalPriority,cn={$$typeof:fe,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function nf(){return{controller:new yy,data:new Map,refCount:0}}function vl(e){e.refCount--,e.refCount===0&&Sy(by,function(){e.controller.abort()})}function Am(e,n){if((e.pendingLanes&4194048)!==0){var i=e.transitionTypes;for(i===null&&(i=e.transitionTypes=[]),e=0;e<n.length;e++){var s=n[e];i.indexOf(s)===-1&&i.push(s)}}}var _l=null;function My(e){var n=e.transitionTypes;return e.transitionTypes=null,n}var yl=null,af=0,Es=0,rr=null;function Ey(e,n){if(yl===null){var i=yl=[];af=0,Es=yd(),rr={status:"pending",value:void 0,then:function(s){i.push(s)}}}return af++,n.then(Rm,Rm),n}function Rm(){if(--af===0&&(_l=null,yl!==null)){rr!==null&&(rr.status="fulfilled");var e=yl;yl=null,Es=0,rr=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function Ty(e,n){var i=[],s={status:"pending",value:null,reason:null,then:function(o){i.push(o)}};return e.then(function(){s.status="fulfilled",s.value=n;for(var o=0;o<i.length;o++)(0,i[o])(n)},function(o){for(s.status="rejected",s.reason=o,o=0;o<i.length;o++)(0,i[o])(void 0)}),s}var Cm=Me.S;Me.S=function(e,n){if(yx=F(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&Ey(e,n),_l!==null)for(var i=Er;i!==null;)Am(i,_l),i=i.next;if(i=e.types,i!==null){for(var s=Er;s!==null;)Am(s,i),s=s.next;if(Es!==0){s=_l,s===null&&(s=_l=[]);for(var o=0;o<i.length;o++){var u=i[o];s.indexOf(u)===-1&&s.push(u)}}}Cm!==null&&Cm(e,n)};var Ts=ot(null);function sf(){var e=Ts.current;return e!==null?e:Zt.pooledCache}function Go(e,n){n===null?et(Ts,Ts.current):et(Ts,n.pool)}function wm(){var e=sf();return e===null?null:{parent:cn._currentValue,pool:e}}var lr=Error(r(460)),rf=Error(r(474)),Vo=Error(r(542)),jo={then:function(){}};function Nm(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Dm(e,n,i){switch(i=e[i],i===void 0?e.push(n):i!==n&&(n.then(zi,zi),n=i),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,Lm(e),e===void 0&&!("reason"in n)?Error(r(600)):e;default:if(typeof n.status=="string")n.then(zi,zi);else{if(e=Zt,e!==null&&100<e.shellSuspendCounter)throw Error(r(482));e=n,e.status="pending",e.then(function(s){if(n.status==="pending"){var o=n;o.status="fulfilled",o.value=s}},function(s){if(n.status==="pending"){var o=n;o.status="rejected",o.reason=s}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,Lm(e),e}throw Rs=n,lr}}function As(e){try{var n=e._init;return n(e._payload)}catch(i){throw i!==null&&typeof i=="object"&&typeof i.then=="function"?(Rs=i,lr):i}}var Rs=null;function Um(){if(Rs===null)throw Error(r(459));var e=Rs;return Rs=null,e}function Lm(e){if(e===lr||e===Vo)throw Error(r(483))}var or=null,Sl=0;function ko(e){var n=Sl;return Sl+=1,or===null&&(or=[]),Dm(or,e,n)}function za(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function Xo(e,n){throw n.$$typeof===X?Error(r(525)):(e=Object.prototype.toString.call(n),Error(r(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function Om(e){function n(q,V){if(e){var J=q.deletions;J===null?(q.deletions=[V],q.flags|=16):J.push(V)}}function i(q,V){if(!e)return null;for(;V!==null;)n(q,V),V=V.sibling;return null}function s(q){for(var V=new Map;q!==null;)q.key===null?V.set(q.index,q):V.set(q.key,q),q=q.sibling;return V}function o(q,V){return q=ia(q,V),q.index=0,q.sibling=null,q}function u(q,V,J){return q.index=J,e?(J=q.alternate,J!==null?(J=J.index,J<V?(q.flags|=2,V):J):(q.flags|=134217730,V)):(q.flags|=1048576,V)}function g(q){return e&&q.alternate===null&&(q.flags|=134217730),q}function E(q,V,J,he){return V===null||V.tag!==6?(V=Zu(J,q.mode,he),V.return=q,V):(V=o(V,J),V.return=q,V)}function z(q,V,J,he){var He=J.type;return He===j?(q=ae(q,V,J.props.children,he,J.key),za(q,J),q):V!==null&&(V.elementType===He||typeof He=="object"&&He!==null&&He.$$typeof===_e&&As(He)===V.type)?(V=o(V,J.props),za(V,J),V.return=q,V):(V=Oo(J.type,J.key,J.props,null,q.mode,he),za(V,J),V.return=q,V)}function Y(q,V,J,he){return V===null||V.tag!==4||V.stateNode.containerInfo!==J.containerInfo||V.stateNode.implementation!==J.implementation?(V=Ku(J,q.mode,he),V.return=q,V):(V=o(V,J.children||[]),V.return=q,V)}function ae(q,V,J,he,He){return V===null||V.tag!==7?(V=_s(J,q.mode,he,He),V.return=q,V):(V=o(V,J),V.return=q,V)}function pe(q,V,J){if(typeof V=="string"&&V!==""||typeof V=="number"||typeof V=="bigint")return V=Zu(""+V,q.mode,J),V.return=q,V;if(typeof V=="object"&&V!==null){switch(V.$$typeof){case D:return J=Oo(V.type,V.key,V.props,null,q.mode,J),za(J,V),J.return=q,J;case C:return V=Ku(V,q.mode,J),V.return=q,V;case _e:return V=As(V),pe(q,V,J)}if(Re(V)||ie(V))return V=_s(V,q.mode,J,null),V.return=q,V;if(typeof V.then=="function")return pe(q,ko(V),J);if(V.$$typeof===fe)return pe(q,Ho(q,V),J);Xo(q,V)}return null}function k(q,V,J,he){var He=V!==null?V.key:null;if(typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint")return He!==null?null:E(q,V,""+J,he);if(typeof J=="object"&&J!==null){switch(J.$$typeof){case D:return J.key===He?z(q,V,J,he):null;case C:return J.key===He?Y(q,V,J,he):null;case _e:return J=As(J),k(q,V,J,he)}if(Re(J)||ie(J))return He!==null?null:ae(q,V,J,he,null);if(typeof J.then=="function")return k(q,V,ko(J),he);if(J.$$typeof===fe)return k(q,V,Ho(q,J),he);Xo(q,J)}return null}function ee(q,V,J,he,He){if(typeof he=="string"&&he!==""||typeof he=="number"||typeof he=="bigint")return q=q.get(J)||null,E(V,q,""+he,He);if(typeof he=="object"&&he!==null){switch(he.$$typeof){case D:return q=q.get(he.key===null?J:he.key)||null,z(V,q,he,He);case C:return q=q.get(he.key===null?J:he.key)||null,Y(V,q,he,He);case _e:return he=As(he),ee(q,V,J,he,He)}if(Re(he)||ie(he))return q=q.get(J)||null,ae(V,q,he,He,null);if(typeof he.then=="function")return ee(q,V,J,ko(he),He);if(he.$$typeof===fe)return ee(q,V,J,Ho(V,he),He);Xo(V,he)}return null}function De(q,V,J,he){for(var He=null,Tt=null,Ze=V,it=V=0,dn=null;Ze!==null&&it<J.length;it++){Ze.index>it?(dn=Ze,Ze=null):dn=Ze.sibling;var Nt=k(q,Ze,J[it],he);if(Nt===null){Ze===null&&(Ze=dn);break}e&&Ze&&Nt.alternate===null&&n(q,Ze),V=u(Nt,V,it),Tt===null?He=Nt:Tt.sibling=Nt,Tt=Nt,Ze=dn}if(it===J.length)return i(q,Ze),yt&&aa(q,it),He;if(Ze===null){for(;it<J.length;it++)Ze=pe(q,J[it],he),Ze!==null&&(V=u(Ze,V,it),Tt===null?He=Ze:Tt.sibling=Ze,Tt=Ze);return yt&&aa(q,it),He}for(Ze=s(Ze);it<J.length;it++)dn=ee(Ze,q,it,J[it],he),dn!==null&&(e&&(Nt=dn.alternate,Nt!==null&&Ze.delete(Nt.key===null?it:Nt.key)),V=u(dn,V,it),Tt===null?He=dn:Tt.sibling=dn,Tt=dn);return e&&Ze.forEach(function(ts){return n(q,ts)}),yt&&aa(q,it),He}function ke(q,V,J,he){if(J==null)throw Error(r(151));for(var He=null,Tt=null,Ze=V,it=V=0,dn=null,Nt=J.next();Ze!==null&&!Nt.done;it++,Nt=J.next()){Ze.index>it?(dn=Ze,Ze=null):dn=Ze.sibling;var ts=k(q,Ze,Nt.value,he);if(ts===null){Ze===null&&(Ze=dn);break}e&&Ze&&ts.alternate===null&&n(q,Ze),V=u(ts,V,it),Tt===null?He=ts:Tt.sibling=ts,Tt=ts,Ze=dn}if(Nt.done)return i(q,Ze),yt&&aa(q,it),He;if(Ze===null){for(;!Nt.done;it++,Nt=J.next())Nt=pe(q,Nt.value,he),Nt!==null&&(V=u(Nt,V,it),Tt===null?He=Nt:Tt.sibling=Nt,Tt=Nt);return yt&&aa(q,it),He}for(Ze=s(Ze);!Nt.done;it++,Nt=J.next())Nt=ee(Ze,q,it,Nt.value,he),Nt!==null&&(e&&(dn=Nt.alternate,dn!==null&&Ze.delete(dn.key===null?it:dn.key)),V=u(Nt,V,it),Tt===null?He=Nt:Tt.sibling=Nt,Tt=Nt);return e&&Ze.forEach(function(sb){return n(q,sb)}),yt&&aa(q,it),He}function ht(q,V,J,he){if(typeof J=="object"&&J!==null&&J.type===j&&J.key===null&&J.props.ref===void 0&&(J=J.props.children),typeof J=="object"&&J!==null){switch(J.$$typeof){case D:e:{for(var He=J.key;V!==null;){if(V.key===He){if(He=J.type,He===j){if(V.tag===7){i(q,V.sibling),he=o(V,J.props.children),za(he,J),he.return=q,q=he;break e}}else if(V.elementType===He||typeof He=="object"&&He!==null&&He.$$typeof===_e&&As(He)===V.type){i(q,V.sibling),he=o(V,J.props),za(he,J),he.return=q,q=he;break e}i(q,V);break}else n(q,V);V=V.sibling}J.type===j?(he=_s(J.props.children,q.mode,he,J.key),za(he,J),he.return=q,q=he):(he=Oo(J.type,J.key,J.props,null,q.mode,he),za(he,J),he.return=q,q=he)}return g(q);case C:e:{for(He=J.key;V!==null;){if(V.key===He)if(V.tag===4&&V.stateNode.containerInfo===J.containerInfo&&V.stateNode.implementation===J.implementation){i(q,V.sibling),he=o(V,J.children||[]),he.return=q,q=he;break e}else{i(q,V);break}else n(q,V);V=V.sibling}he=Ku(J,q.mode,he),he.return=q,q=he}return g(q);case _e:return J=As(J),ht(q,V,J,he)}if(Re(J))return De(q,V,J,he);if(ie(J)){if(He=ie(J),typeof He!="function")throw Error(r(150));return J=He.call(J),ke(q,V,J,he)}if(typeof J.then=="function")return ht(q,V,ko(J),he);if(J.$$typeof===fe)return ht(q,V,Ho(q,J),he);Xo(q,J)}return typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint"?(J=""+J,V!==null&&V.tag===6?(i(q,V.sibling),he=o(V,J),he.return=q,q=he):(i(q,V),he=Zu(J,q.mode,he),he.return=q,q=he),g(q)):i(q,V)}return function(q,V,J,he){try{Sl=0;var He=ht(q,V,J,he);return or=null,He}catch(Ze){if(Ze===lr||Ze===Vo)throw Ze;var Tt=jn(29,Ze,null,q.mode);return Tt.lanes=he,Tt.return=q,Tt}}}var Cs=Om(!0),Pm=Om(!1),Ia=!1;function lf(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function of(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Ba(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Fa(e,n,i){var s=e.updateQueue;if(s===null)return null;if(s=s.shared,(zt&2)!==0){var o=s.pending;return o===null?n.next=n:(n.next=o.next,o.next=n),s.pending=n,n=Lo(e),vm(e,null,i),n}return Uo(e,s,n,i),Lo(e)}function bl(e,n,i){if(n=n.updateQueue,n!==null&&(n=n.shared,(i&4194048)!==0)){var s=n.lanes;s&=e.pendingLanes,i|=s,n.lanes=i,yo(e,i)}}function cf(e,n){var i=e.updateQueue,s=e.alternate;if(s!==null&&(s=s.updateQueue,i===s)){var o=null,u=null;if(i=i.firstBaseUpdate,i!==null){do{var g={lane:i.lane,tag:i.tag,payload:i.payload,callback:null,next:null};u===null?o=u=g:u=u.next=g,i=i.next}while(i!==null);u===null?o=u=n:u=u.next=n}else o=u=n;i={baseState:s.baseState,firstBaseUpdate:o,lastBaseUpdate:u,shared:s.shared,callbacks:s.callbacks},e.updateQueue=i;return}e=i.lastBaseUpdate,e===null?i.firstBaseUpdate=n:e.next=n,i.lastBaseUpdate=n}var uf=!1;function Ml(){if(uf){var e=rr;if(e!==null)throw e}}function El(e,n,i,s){uf=!1;var o=e.updateQueue;Ia=!1;var u=o.firstBaseUpdate,g=o.lastBaseUpdate,E=o.shared.pending;if(E!==null){o.shared.pending=null;var z=E,Y=z.next;z.next=null,g===null?u=Y:g.next=Y,g=z;var ae=e.alternate;ae!==null&&(ae=ae.updateQueue,E=ae.lastBaseUpdate,E!==g&&(E===null?ae.firstBaseUpdate=Y:E.next=Y,ae.lastBaseUpdate=z))}if(u!==null){var pe=o.baseState;g=0,ae=Y=z=null,E=u;do{var k=E.lane&-536870913,ee=k!==E.lane;if(ee?(Et&k)===k:(s&k)===k){k!==0&&k===Es&&(uf=!0),ae!==null&&(ae=ae.next={lane:0,tag:E.tag,payload:E.payload,callback:null,next:null});e:{var De=e,ke=E;k=n;var ht=i;switch(ke.tag){case 1:if(De=ke.payload,typeof De=="function"){pe=De.call(ht,pe,k);break e}pe=De;break e;case 3:De.flags=De.flags&-65537|128;case 0:if(De=ke.payload,k=typeof De=="function"?De.call(ht,pe,k):De,k==null)break e;pe=I({},pe,k);break e;case 2:Ia=!0}}k=E.callback,k!==null&&(e.flags|=64,ee&&(e.flags|=8192),ee=o.callbacks,ee===null?o.callbacks=[k]:ee.push(k))}else ee={lane:k,tag:E.tag,payload:E.payload,callback:E.callback,next:null},ae===null?(Y=ae=ee,z=pe):ae=ae.next=ee,g|=k;if(E=E.next,E===null){if(E=o.shared.pending,E===null)break;ee=E,E=ee.next,ee.next=null,o.lastBaseUpdate=ee,o.shared.pending=null}}while(!0);ae===null&&(z=pe),o.baseState=z,o.firstBaseUpdate=Y,o.lastBaseUpdate=ae,u===null&&(o.shared.lanes=0),qa|=g,e.lanes=g,e.memoizedState=pe}}function zm(e,n){if(typeof e!="function")throw Error(r(191,e));e.call(n)}function Im(e,n){var i=e.callbacks;if(i!==null)for(e.callbacks=null,e=0;e<i.length;e++)zm(i[e],n)}var Ha=ot(null),qo=ot(0);function Bm(e,n){e=fa,et(qo,e),et(Ha,n),fa=e|n.baseLanes}function ff(){et(qo,fa),et(Ha,Ha.current)}function df(){fa=qo.current,Je(Ha),Je(qo)}var An=ot(null),Un=null;function Ga(e){var n=e.alternate;et(Rn,Rn.current&1),et(An,e),Un===null&&(n===null||Ha.current!==null||n.memoizedState!==null)&&(Un=e)}function hf(e){et(Rn,Rn.current),et(An,e),Un===null&&(Un=e)}function Fm(e){e.tag===22?(et(Rn,Rn.current),et(An,e),Un===null&&(Un=e)):Va()}function Va(){et(Rn,Rn.current),et(An,An.current)}function $n(e){Je(An),Un===e&&(Un=null),Je(Rn)}var Rn=ot(0);function Tl(e,n){et(An,An.current),et(Rn,n)}function pf(e){Je(Rn),Je(An),Un===e&&(Un=null)}function Yo(e){for(var n=e;n!==null;){if(n.tag===13){var i=n.memoizedState;if(i!==null&&(i=i.dehydrated,i===null||zd(i)||Id(i)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var la=0,dt=null,kt=null,un=null,Wo=!1,cr=!1,ws=!1,Zo=0,Al=0,ur=null,Ay=0;function tn(){throw Error(r(321))}function mf(e,n){if(n===null)return!1;for(var i=0;i<n.length&&i<e.length;i++)if(!Jn(e[i],n[i]))return!1;return!0}function xf(e,n,i,s,o,u){return la=u,dt=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Me.H=e===null||e.memoizedState===null?b0:M0,ws=!1,u=i(s,o),ws=!1,cr&&(u=Gm(n,i,s,o)),Hm(e),u}function Hm(e){Me.H=nc;var n=kt!==null&&kt.next!==null;if(la=0,un=kt=dt=null,Wo=!1,Al=0,ur=null,n)throw Error(r(300));e===null||fn||(e=e.dependencies,e!==null&&Fo(e)&&(fn=!0))}function Gm(e,n,i,s){dt=e;var o=0;do{if(cr&&(ur=null),Al=0,cr=!1,25<=o)throw Error(r(301));if(o+=1,un=kt=null,e.updateQueue!=null){var u=e.updateQueue;u.lastEffect=null,u.events=null,u.stores=null,u.memoCache!=null&&(u.memoCache.index=0)}Me.H=Oy,u=n(i,s)}while(cr);return u}function Ry(){var e=Me.H,n=e.useState()[0];return n=typeof n.then=="function"?Rl(n):n,e=e.useState()[0],(kt!==null?kt.memoizedState:null)!==e&&(dt.flags|=1024),n}function gf(){var e=Zo!==0;return Zo=0,e}function vf(e,n,i){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~i}function _f(e){if(Wo){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}Wo=!1}la=0,un=kt=dt=null,cr=!1,Al=Zo=0,ur=null}function In(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return un===null?dt.memoizedState=un=e:un=un.next=e,un}function sn(){if(kt===null){var e=dt.alternate;e=e!==null?e.memoizedState:null}else e=kt.next;var n=un===null?dt.memoizedState:un.next;if(n!==null)un=n,kt=e;else{if(e===null)throw dt.alternate===null?Error(r(467)):Error(r(310));kt=e,e={memoizedState:kt.memoizedState,baseState:kt.baseState,baseQueue:kt.baseQueue,queue:kt.queue,next:null},un===null?dt.memoizedState=un=e:un=un.next=e}return un}function Ko(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Rl(e){var n=Al;return Al+=1,ur===null&&(ur=[]),e=Dm(ur,e,n),n=dt,(un===null?n.memoizedState:un.next)===null&&(n=n.alternate,Me.H=n===null||n.memoizedState===null?b0:M0),e}function Qo(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Rl(e);if(e.$$typeof===de)return;if(e.$$typeof===fe)return Tn(e)}throw Error(r(438,String(e)))}function yf(e){var n=null,i=dt.updateQueue;if(i!==null&&(n=i.memoCache),n==null){var s=dt.alternate;s!==null&&(s=s.updateQueue,s!==null&&(s=s.memoCache,s!=null&&(n={data:s.data.map(function(o){return o.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),i===null&&(i=Ko(),dt.updateQueue=i),i.memoCache=n,i=n.data[n.index],i===void 0)for(i=n.data[n.index]=Array(e),s=0;s<e;s++)i[s]=Mt;return n.index++,i}function oa(e,n){return typeof n=="function"?n(e):n}function Jo(e){var n=sn();return Sf(n,kt,e)}function Sf(e,n,i){var s=e.queue;if(s===null)throw Error(r(311));s.lastRenderedReducer=i;var o=e.baseQueue,u=s.pending;if(u!==null){if(o!==null){var g=o.next;o.next=u.next,u.next=g}n.baseQueue=o=u,s.pending=null}if(u=e.baseState,o===null)e.memoizedState=u;else{n=o.next;var E=g=null,z=null,Y=n,ae=!1;do{var pe=Y.lane&-536870913;if(pe!==Y.lane?(Et&pe)===pe:(la&pe)===pe){var k=Y.revertLane;if(k===0)z!==null&&(z=z.next={lane:0,revertLane:0,gesture:null,action:Y.action,hasEagerState:Y.hasEagerState,eagerState:Y.eagerState,next:null}),pe===Es&&(ae=!0);else if((la&k)===k){Y=Y.next,k===Es&&(ae=!0);continue}else pe={lane:0,revertLane:Y.revertLane,gesture:null,action:Y.action,hasEagerState:Y.hasEagerState,eagerState:Y.eagerState,next:null},z===null?(E=z=pe,g=u):z=z.next=pe,dt.lanes|=k,qa|=k;pe=Y.action,ws&&i(u,pe),u=Y.hasEagerState?Y.eagerState:i(u,pe)}else k={lane:pe,revertLane:Y.revertLane,gesture:Y.gesture,action:Y.action,hasEagerState:Y.hasEagerState,eagerState:Y.eagerState,next:null},z===null?(E=z=k,g=u):z=z.next=k,dt.lanes|=pe,qa|=pe;Y=Y.next}while(Y!==null&&Y!==n);if(z===null?g=u:z.next=E,!Jn(u,e.memoizedState)&&(fn=!0,ae&&(i=rr,i!==null)))throw i;e.memoizedState=u,e.baseState=g,e.baseQueue=z,s.lastRenderedState=u}return o===null&&(s.lanes=0),[e.memoizedState,s.dispatch]}function bf(e){var n=sn(),i=n.queue;if(i===null)throw Error(r(311));i.lastRenderedReducer=e;var s=i.dispatch,o=i.pending,u=n.memoizedState;if(o!==null){i.pending=null;var g=o=o.next;do u=e(u,g.action),g=g.next;while(g!==o);Jn(u,n.memoizedState)||(fn=!0),n.memoizedState=u,n.baseQueue===null&&(n.baseState=u),i.lastRenderedState=u}return[u,s]}function Vm(e,n,i){var s=dt,o=sn(),u=yt;if(u){if(i===void 0)throw Error(r(407));i=i()}else i=n();var g=!Jn((kt||o).memoizedState,i);if(g&&(o.memoizedState=i,fn=!0),o=o.queue,Tf(Xm.bind(null,s,o,e),[e]),e=o.getSnapshot!==n||g||un!==null&&(un.memoizedState.tag&1)!==0,fr(e?9:8,{destroy:void 0},km.bind(null,s,o,i,n),null),e){if(s.flags|=2048,Zt===null)throw Error(r(349));u||(la&127)!==0||jm(s,n,i)}return i}function jm(e,n,i){e.flags|=16384,e={getSnapshot:n,value:i},n=dt.updateQueue,n===null?(n=Ko(),dt.updateQueue=n,n.stores=[e]):(i=n.stores,i===null?n.stores=[e]:i.push(e))}function km(e,n,i,s){n.value=i,n.getSnapshot=s,qm(n)&&Ym(e)}function Xm(e,n,i){return i(function(){qm(n)&&Ym(e)})}function qm(e){var n=e.getSnapshot;e=e.value;try{var i=n();return!Jn(e,i)}catch{return!0}}function Ym(e){var n=vs(e,2);n!==null&&Yn(n,e,2)}function Mf(e){var n=In();if(typeof e=="function"){var i=e;if(e=i(),ws){on(!0);try{i()}finally{on(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:oa,lastRenderedState:e},n}function Wm(e,n,i,s){return e.baseState=i,Sf(e,kt,typeof s=="function"?s:oa)}function Cy(e,n,i,s,o){if(tc(e))throw Error(r(485));if(e=n.action,e!==null){var u={payload:o,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(g){u.listeners.push(g)}};Me.T!==null?i(!0):u.isTransition=!1,s(u),i=n.pending,i===null?(u.next=n.pending=u,Zm(n,u)):(u.next=i.next,n.pending=i.next=u)}}function Zm(e,n){var i=n.action,s=n.payload,o=e.state;if(n.isTransition){var u=Me.T,g={};g.types=u!==null?u.types:null,Me.T=g;try{var E=i(o,s),z=Me.S;z!==null&&z(g,E),Km(e,n,E)}catch(Y){Ef(e,n,Y)}finally{u!==null&&g.types!==null&&(u.types=g.types),Me.T=u}}else try{u=i(o,s),Km(e,n,u)}catch(Y){Ef(e,n,Y)}}function Km(e,n,i){i!==null&&typeof i=="object"&&typeof i.then=="function"?i.then(function(s){Qm(e,n,s)},function(s){return Ef(e,n,s)}):Qm(e,n,i)}function Qm(e,n,i){n.status="fulfilled",n.value=i,Jm(n),e.state=i,n=e.pending,n!==null&&(i=n.next,i===n?e.pending=null:(i=i.next,n.next=i,Zm(e,i)))}function Ef(e,n,i){var s=e.pending;if(e.pending=null,s!==null){s=s.next;do n.status="rejected",n.reason=i,Jm(n),n=n.next;while(n!==s)}e.action=null}function Jm(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function $m(e,n){return n}function e0(e,n){if(yt){var i=Zt.formState;if(i!==null){e:{var s=dt;if(yt){if(Kt){t:{for(var o=Kt,u=pi;o.nodeType!==8;){if(!u){o=null;break t}if(o=xi(o.nextSibling),o===null){o=null;break t}}u=o.data,o=u==="F!"||u==="F"?o:null}if(o){Kt=xi(o.nextSibling),s=o.data==="F!";break e}}Oa(s)}s=!1}s&&(n=i[0])}}return i=In(),i.memoizedState=i.baseState=n,s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:$m,lastRenderedState:n},i.queue=s,i=_0.bind(null,dt,s),s.dispatch=i,s=Mf(!1),u=Nf.bind(null,dt,!1,s.queue),s=In(),o={state:n,dispatch:null,action:e,pending:null},s.queue=o,i=Cy.bind(null,dt,o,u,i),o.dispatch=i,s.memoizedState=e,[n,i,!1]}function t0(e){var n=sn();return n0(n,kt,e)}function n0(e,n,i){if(n=Sf(e,n,$m)[0],e=Jo(oa)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var s=Rl(n)}catch(g){throw g===lr?Vo:g}else s=n;n=sn();var o=n.queue,u=o.dispatch;return i!==n.memoizedState&&(dt.flags|=2048,fr(9,{destroy:void 0},wy.bind(null,o,i),null)),[s,u,e]}function wy(e,n){e.action=n}function i0(e){var n=sn(),i=kt;if(i!==null)return n0(n,i,e);sn(),n=n.memoizedState,i=sn();var s=i.queue.dispatch;return i.memoizedState=e,[n,s,!1]}function fr(e,n,i,s){return e={tag:e,create:i,deps:s,inst:n,next:null},n=dt.updateQueue,n===null&&(n=Ko(),dt.updateQueue=n),i=n.lastEffect,i===null?n.lastEffect=e.next=e:(s=i.next,i.next=e,e.next=s,n.lastEffect=e),e}function a0(){return sn().memoizedState}function $o(e,n,i,s){var o=In();dt.flags|=e,o.memoizedState=fr(1|n,{destroy:void 0},i,s===void 0?null:s)}function ec(e,n,i,s){var o=sn();s=s===void 0?null:s;var u=o.memoizedState.inst;kt!==null&&s!==null&&mf(s,kt.memoizedState.deps)?o.memoizedState=fr(n,u,i,s):(dt.flags|=e,o.memoizedState=fr(1|n,u,i,s))}function s0(e,n){$o(8390656,8,e,n)}function Tf(e,n){ec(2048,8,e,n)}function Ny(e){dt.flags|=4;var n=dt.updateQueue;if(n===null)n=Ko(),dt.updateQueue=n,n.events=[e];else{var i=n.events;i===null?n.events=[e]:i.push(e)}}function r0(e){var n=sn().memoizedState;return Ny({ref:n,nextImpl:e}),function(){if((zt&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function l0(e,n){return ec(4,2,e,n)}function o0(e,n){return ec(4,4,e,n)}function c0(e,n){if(typeof n=="function"){e=e();var i=n(e);return function(){typeof i=="function"?i():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function u0(e,n,i){i=i!=null?i.concat([e]):null,ec(4,4,c0.bind(null,n,e),i)}function Af(){}function f0(e,n){var i=sn();n=n===void 0?null:n;var s=i.memoizedState;return n!==null&&mf(n,s[1])?s[0]:(i.memoizedState=[e,n],e)}function d0(e,n){var i=sn();n=n===void 0?null:n;var s=i.memoizedState;if(n!==null&&mf(n,s[1]))return s[0];if(s=e(),ws){on(!0);try{e()}finally{on(!1)}}return i.memoizedState=[s,n],s}function Rf(e,n,i){return i===void 0||(la&1073741824)!==0&&(Et&261930)===0?e.memoizedState=n:(e.memoizedState=i,e=bx(),dt.lanes|=e,qa|=e,i)}function h0(e,n,i,s){return Jn(i,n)?i:Ha.current!==null?(e=Rf(e,i,s),Jn(e,n)||(fn=!0),e):(la&106)===0||(la&1073741824)!==0&&(Et&261930)===0?(fn=!0,e.memoizedState=i):(e=bx(),dt.lanes|=e,qa|=e,n)}function p0(e,n,i,s,o){var u=Ge.p;Ge.p=u!==0&&8>u?u:8;var g=Me.T,E={};E.types=g!==null?g.types:null,Me.T=E,Nf(e,!1,n,i);try{var z=o(),Y=Me.S;if(Y!==null&&Y(E,z),z!==null&&typeof z=="object"&&typeof z.then=="function"){var ae=Ty(z,s);Cl(e,n,ae,ii(e))}else Cl(e,n,s,ii(e))}catch(pe){Cl(e,n,{then:function(){},status:"rejected",reason:pe},ii())}finally{Ge.p=u,g!==null&&E.types!==null&&(g.types=E.types),Me.T=g}}function Dy(){}function Cf(e,n,i,s){if(e.tag!==5)throw Error(r(476));var o=m0(e).queue;p0(e,o,n,lt,i===null?Dy:function(){return x0(e),i(s)})}function m0(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:lt,baseState:lt,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:oa,lastRenderedState:lt},next:null};var i={};return n.next={memoizedState:i,baseState:i,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:oa,lastRenderedState:i},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function x0(e){var n=m0(e);n.next===null&&(n=e.alternate.memoizedState),Cl(e,n.next.queue,{},ii())}function wf(){return Tn(Nr)}function g0(){return sn().memoizedState}function v0(){return sn().memoizedState}function Uy(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var i=ii();e=Ba(i);var s=Fa(n,e,i);s!==null&&(Yn(s,n,i),bl(s,n,i)),n={cache:nf()},e.payload=n;return}n=n.return}}function Ly(e,n,i){var s=ii();i={lane:s,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},tc(e)?y0(n,i):(i=Yu(e,n,i,s),i!==null&&(Yn(i,e,s),S0(i,n,s)))}function _0(e,n,i){var s=ii();Cl(e,n,i,s)}function Cl(e,n,i,s){var o={lane:s,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null};if(tc(e))y0(n,o);else{var u=e.alternate;if(e.lanes===0&&(u===null||u.lanes===0)&&(u=n.lastRenderedReducer,u!==null))try{var g=n.lastRenderedState,E=u(g,i);if(o.hasEagerState=!0,o.eagerState=E,Jn(E,g))return Uo(e,n,o,0),Zt===null&&Do(),!1}catch{}if(i=Yu(e,n,o,s),i!==null)return Yn(i,e,s),S0(i,n,s),!0}return!1}function Nf(e,n,i,s){if(s={lane:2,revertLane:yd(),gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},tc(e)){if(n)throw Error(r(479))}else n=Yu(e,i,s,2),n!==null&&Yn(n,e,2)}function tc(e){var n=e.alternate;return e===dt||n!==null&&n===dt}function y0(e,n){cr=Wo=!0;var i=e.pending;i===null?n.next=n:(n.next=i.next,i.next=n),e.pending=n}function S0(e,n,i){if((i&4194048)!==0){var s=n.lanes;s&=e.pendingLanes,i|=s,n.lanes=i,yo(e,i)}}var nc={readContext:Tn,use:Qo,useCallback:tn,useContext:tn,useEffect:tn,useImperativeHandle:tn,useLayoutEffect:tn,useInsertionEffect:tn,useMemo:tn,useReducer:tn,useRef:tn,useState:tn,useDebugValue:tn,useDeferredValue:tn,useTransition:tn,useSyncExternalStore:tn,useId:tn,useHostTransitionStatus:tn,useFormState:tn,useActionState:tn,useOptimistic:tn,useMemoCache:tn,useCacheRefresh:tn,useEffectEvent:tn},b0={readContext:Tn,use:Qo,useCallback:function(e,n){return In().memoizedState=[e,n===void 0?null:n],e},useContext:Tn,useEffect:s0,useImperativeHandle:function(e,n,i){i=i!=null?i.concat([e]):null,$o(4194308,4,c0.bind(null,n,e),i)},useLayoutEffect:function(e,n){return $o(4194308,4,e,n)},useInsertionEffect:function(e,n){$o(4,2,e,n)},useMemo:function(e,n){var i=In();n=n===void 0?null:n;var s=e();if(ws){on(!0);try{e()}finally{on(!1)}}return i.memoizedState=[s,n],s},useReducer:function(e,n,i){var s=In();if(i!==void 0){var o=i(n);if(ws){on(!0);try{i(n)}finally{on(!1)}}}else o=n;return s.memoizedState=s.baseState=o,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:o},s.queue=e,e=e.dispatch=Ly.bind(null,dt,e),[s.memoizedState,e]},useRef:function(e){var n=In();return e={current:e},n.memoizedState=e},useState:function(e){e=Mf(e);var n=e.queue,i=_0.bind(null,dt,n);return n.dispatch=i,[e.memoizedState,i]},useDebugValue:Af,useDeferredValue:function(e,n){var i=In();return Rf(i,e,n)},useTransition:function(){var e=Mf(!1);return e=p0.bind(null,dt,e.queue,!0,!1),In().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,i){var s=dt,o=In();if(yt){if(i===void 0)throw Error(r(407));i=i()}else{if(i=n(),Zt===null)throw Error(r(349));(Et&127)!==0||jm(s,n,i)}o.memoizedState=i;var u={value:i,getSnapshot:n};return o.queue=u,s0(Xm.bind(null,s,u,e),[e]),s.flags|=2048,fr(9,{destroy:void 0},km.bind(null,s,u,i,n),null),i},useId:function(){var e=In(),n=Zt.identifierPrefix;if(yt){var i=Bi,s=Ii;i=(s&~(1<<32-Pn(s)-1)).toString(32)+i,n="_"+n+"R_"+i,i=Zo++,0<i&&(n+="H"+i.toString(32)),n+="_"}else i=Ay++,n="_"+n+"r_"+i.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:wf,useFormState:e0,useActionState:e0,useOptimistic:function(e){var n=In();n.memoizedState=n.baseState=e;var i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=i,n=Nf.bind(null,dt,!0,i),i.dispatch=n,[e,n]},useMemoCache:yf,useCacheRefresh:function(){return In().memoizedState=Uy.bind(null,dt)},useEffectEvent:function(e){var n=In(),i={impl:e};return n.memoizedState=i,function(){if((zt&2)!==0)throw Error(r(440));return i.impl.apply(void 0,arguments)}}},M0={readContext:Tn,use:Qo,useCallback:f0,useContext:Tn,useEffect:Tf,useImperativeHandle:u0,useInsertionEffect:l0,useLayoutEffect:o0,useMemo:d0,useReducer:Jo,useRef:a0,useState:function(){return Jo(oa)},useDebugValue:Af,useDeferredValue:function(e,n){var i=sn();return h0(i,kt.memoizedState,e,n)},useTransition:function(){var e=Jo(oa)[0],n=sn().memoizedState;return[typeof e=="boolean"?e:Rl(e),n]},useSyncExternalStore:Vm,useId:g0,useHostTransitionStatus:wf,useFormState:t0,useActionState:t0,useOptimistic:function(e,n){var i=sn();return Wm(i,kt,e,n)},useMemoCache:yf,useCacheRefresh:v0,useEffectEvent:r0},Oy={readContext:Tn,use:Qo,useCallback:f0,useContext:Tn,useEffect:Tf,useImperativeHandle:u0,useInsertionEffect:l0,useLayoutEffect:o0,useMemo:d0,useReducer:bf,useRef:a0,useState:function(){return bf(oa)},useDebugValue:Af,useDeferredValue:function(e,n){var i=sn();return kt===null?Rf(i,e,n):h0(i,kt.memoizedState,e,n)},useTransition:function(){var e=bf(oa)[0],n=sn().memoizedState;return[typeof e=="boolean"?e:Rl(e),n]},useSyncExternalStore:Vm,useId:g0,useHostTransitionStatus:wf,useFormState:i0,useActionState:i0,useOptimistic:function(e,n){var i=sn();return kt!==null?Wm(i,kt,e,n):(i.baseState=e,[e,i.queue.dispatch])},useMemoCache:yf,useCacheRefresh:v0,useEffectEvent:r0};function Df(e,n,i,s){n=e.memoizedState,i=i(s,n),i=i==null?n:I({},n,i),e.memoizedState=i,e.lanes===0&&(e.updateQueue.baseState=i)}var Uf={enqueueSetState:function(e,n,i){e=e._reactInternals;var s=ii(),o=Ba(s);o.payload=n,i!=null&&(o.callback=i),n=Fa(e,o,s),n!==null&&(Yn(n,e,s),bl(n,e,s))},enqueueReplaceState:function(e,n,i){e=e._reactInternals;var s=ii(),o=Ba(s);o.tag=1,o.payload=n,i!=null&&(o.callback=i),n=Fa(e,o,s),n!==null&&(Yn(n,e,s),bl(n,e,s))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var i=ii(),s=Ba(i);s.tag=2,n!=null&&(s.callback=n),n=Fa(e,s,i),n!==null&&(Yn(n,e,i),bl(n,e,i))}};function E0(e,n,i,s,o,u,g){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(s,u,g):n.prototype&&n.prototype.isPureReactComponent?!pl(i,s)||!pl(o,u):!0}function T0(e,n,i,s){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(i,s),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(i,s),n.state!==e&&Uf.enqueueReplaceState(n,n.state,null)}function Ns(e,n){var i=n;if("ref"in n){i={};for(var s in n)s!=="ref"&&(i[s]=n[s])}if(e=e.defaultProps){i===n&&(i=I({},i));for(var o in e)i[o]===void 0&&(i[o]=e[o])}return i}function A0(e){No(e)}function R0(e){console.error(e)}function C0(e){No(e)}function ic(e,n){try{var i=e.onUncaughtError;i(n.value,{componentStack:n.stack})}catch(s){setTimeout(function(){throw s})}}function w0(e,n,i){try{var s=e.onCaughtError;s(i.value,{componentStack:i.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(o){setTimeout(function(){throw o})}}function Lf(e,n,i){return i=Ba(i),i.tag=3,i.payload={element:null},i.callback=function(){ic(e,n)},i}function N0(e){return e=Ba(e),e.tag=3,e}function D0(e,n,i,s){var o=i.type.getDerivedStateFromError;if(typeof o=="function"){var u=s.value;e.payload=function(){return o(u)},e.callback=function(){w0(n,i,s)}}var g=i.stateNode;g!==null&&typeof g.componentDidCatch=="function"&&(e.callback=function(){w0(n,i,s),typeof o!="function"&&(Ya===null?Ya=new Set([this]):Ya.add(this));var E=s.stack;this.componentDidCatch(s.value,{componentStack:E!==null?E:""})})}function Py(e,n,i,s,o){if(i.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){if(n=i.alternate,n!==null&&bs(n,i,o,!0),i=An.current,i!==null){switch(i.tag){case 31:case 13:case 19:return Un===null?Ec():i.alternate===null&&nn===0&&(nn=3),i.flags&=-257,i.flags|=65536,i.lanes=o,s===jo?i.flags|=16384:(n=i.updateQueue,n===null?i.updateQueue=new Set([s]):n.add(s),gd(e,s,o)),!1;case 22:return i.flags|=65536,s===jo?i.flags|=16384:(n=i.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([s])},i.updateQueue=n):(i=n.retryQueue,i===null?n.retryQueue=new Set([s]):i.add(s)),gd(e,s,o)),!1}throw Error(r(435,i.tag))}return gd(e,s,o),Ec(),!1}if(yt)return n=An.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=o,s!==Ju&&(e=Error(r(422),{cause:s}),gl(fi(e,i)))):(s!==Ju&&(n=Error(r(423),{cause:s}),gl(fi(n,i))),e=e.current.alternate,e.flags|=65536,o&=-o,e.lanes|=o,s=fi(s,i),o=Lf(e.stateNode,s,o),cf(e,o),nn!==4&&(nn=2)),!1;var u=Error(r(520),{cause:s});if(u=fi(u,i),zl===null?zl=[u]:zl.push(u),nn!==4&&(nn=2),n===null)return!0;s=fi(s,i),i=n;do{switch(i.tag){case 3:return i.flags|=65536,e=o&-o,i.lanes|=e,e=Lf(i.stateNode,s,e),cf(i,e),!1;case 1:if(n=i.type,u=i.stateNode,(i.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||u!==null&&typeof u.componentDidCatch=="function"&&(Ya===null||!Ya.has(u))))return i.flags|=65536,o&=-o,i.lanes|=o,o=N0(o),D0(o,e,i,s),cf(i,o),!1;break;case 22:if(i.memoizedState!==null)return i.flags|=65536,!1}i=i.return}while(i!==null);return!1}var Of=Error(r(461)),fn=!1;function mn(e,n,i,s){n.child=e===null?Pm(n,null,i,s):Cs(n,e.child,i,s)}function U0(e,n,i,s,o){i=i.render;var u=n.ref;if("ref"in s){var g={};for(var E in s)E!=="ref"&&(g[E]=s[E])}else g=s;return Ms(n),s=xf(e,n,i,g,u,o),E=gf(),e!==null&&!fn?(vf(e,n,o),ca(e,n,o)):(yt&&E&&zo(n),n.flags|=1,mn(e,n,s,o),n.child)}function L0(e,n,i,s,o){if(e===null){var u=i.type;return typeof u=="function"&&!Wu(u)&&u.defaultProps===void 0&&i.compare===null?(n.tag=15,n.type=u,O0(e,n,u,s,o)):(e=Oo(i.type,null,s,n,n.mode,o),e.ref=n.ref,e.return=n,n.child=e)}if(u=e.child,!Vf(e,o)){var g=u.memoizedProps;if(i=i.compare,i=i!==null?i:pl,i(g,s)&&e.ref===n.ref)return ca(e,n,o)}return n.flags|=1,e=ia(u,s),e.ref=n.ref,e.return=n,n.child=e}function O0(e,n,i,s,o){if(e!==null){var u=e.memoizedProps;if(pl(u,s)&&e.ref===n.ref)if(fn=!1,n.pendingProps=s=u,Vf(e,o))(e.flags&131072)!==0&&(fn=!0);else return n.lanes=e.lanes,ca(e,n,o)}return Pf(e,n,i,s,o)}function P0(e,n,i,s){var o=s.children,u=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),s.mode==="hidden"){if((n.flags&128)!==0){if(u=u!==null?u.baseLanes|i:i,e!==null){for(s=n.child=e.child,o=0;s!==null;)o=o|s.lanes|s.childLanes,s=s.sibling;s=o&~u}else s=0,n.child=null;return z0(e,n,u,i,s)}if((i&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&Go(n,u!==null?u.cachePool:null),u!==null?Bm(n,u):ff(),Fm(n);else return s=n.lanes=536870912,z0(e,n,u!==null?u.baseLanes|i:i,i,s)}else u!==null?(Go(n,u.cachePool),Bm(n,u),Va(),n.memoizedState=null):(e!==null&&Go(n,null),ff(),Va());return mn(e,n,o,i),n.child}function wl(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function z0(e,n,i,s,o){var u=sf();return u=u===null?null:{parent:cn._currentValue,pool:u},n.memoizedState={baseLanes:i,cachePool:u},e!==null&&Go(n,null),ff(),Fm(n),e!==null&&bs(e,n,s,!0),n.childLanes=o,null}function ac(e,n){return n=sc({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function I0(e,n,i){return Cs(n,e.child,null,i),e=ac(n,n.pendingProps),e.flags|=2,$n(n),n.memoizedState=null,e}function zy(e,n,i){var s=n.pendingProps,o=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(yt){if(s.mode==="hidden")return e=ac(n,s),n.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},wl(null,e);if(hf(n),(e=Kt)?(e=cg(e,pi),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Ua!==null?{id:Ii,overflow:Bi}:null,retryLane:536870912,hydrationErrors:null},i=ym(e),i.return=n,n.child=i,_n=n,Kt=null)):e=null,e===null)throw Oa(n);return n.lanes=536870912,null}return ac(n,s)}var u=e.memoizedState;if(u!==null){var g=u.dehydrated;if(hf(n),o)if(n.flags&256)n.flags&=-257,n=I0(e,n,i);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(r(558));else if(fn||bs(e,n,i,!1),o=(i&e.childLanes)!==0,fn||o){if(Ha.current===null){if(s=Zt,s!==null&&(g=R(s,i),g!==0&&g!==u.retryLane))throw u.retryLane=g,vs(e,g),Yn(s,e,g),Of;Ec()}n=I0(e,n,i)}else e=u.treeContext,Kt=xi(g.nextSibling),_n=n,yt=!0,La=null,pi=!1,e!==null&&Mm(n,e),n=ac(n,s),n.flags|=134221824;return n}return e=ia(e.child,{mode:s.mode,children:s.children}),e.ref=n.ref,n.child=e,e.return=n,e}function dr(e,n){var i=n.ref;if(i===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof i!="function"&&typeof i!="object")throw Error(r(284));(e===null||e.ref!==i)&&(n.flags|=4194816)}}function Pf(e,n,i,s,o){return Ms(n),i=xf(e,n,i,s,void 0,o),s=gf(),e!==null&&!fn?(vf(e,n,o),ca(e,n,o)):(yt&&s&&zo(n),n.flags|=1,mn(e,n,i,o),n.child)}function B0(e,n,i,s,o,u){return Ms(n),n.updateQueue=null,i=Gm(n,s,i,o),Hm(e),s=gf(),e!==null&&!fn?(vf(e,n,u),ca(e,n,u)):(yt&&s&&zo(n),n.flags|=1,mn(e,n,i,u),n.child)}function F0(e,n,i,s,o){if(Ms(n),n.stateNode===null){var u=nr,g=i.contextType;typeof g=="object"&&g!==null&&(u=Tn(g)),u=new i(s,u),n.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,u.updater=Uf,n.stateNode=u,u._reactInternals=n,u=n.stateNode,u.props=s,u.state=n.memoizedState,u.refs={},lf(n),g=i.contextType,u.context=typeof g=="object"&&g!==null?Tn(g):nr,u.state=n.memoizedState,g=i.getDerivedStateFromProps,typeof g=="function"&&(Df(n,i,g,s),u.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof u.getSnapshotBeforeUpdate=="function"||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(g=u.state,typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount(),g!==u.state&&Uf.enqueueReplaceState(u,u.state,null),El(n,s,u,o),Ml(),u.state=n.memoizedState),typeof u.componentDidMount=="function"&&(n.flags|=4194308),s=!0}else if(e===null){u=n.stateNode;var E=n.memoizedProps,z=Ns(i,E);u.props=z;var Y=u.context,ae=i.contextType;g=nr,typeof ae=="object"&&ae!==null&&(g=Tn(ae));var pe=i.getDerivedStateFromProps;ae=typeof pe=="function"||typeof u.getSnapshotBeforeUpdate=="function",E=n.pendingProps!==E,ae||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(E||Y!==g)&&T0(n,u,s,g),Ia=!1;var k=n.memoizedState;u.state=k,El(n,s,u,o),Ml(),Y=n.memoizedState,E||k!==Y||Ia?(typeof pe=="function"&&(Df(n,i,pe,s),Y=n.memoizedState),(z=Ia||E0(n,i,z,s,k,Y,g))?(ae||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(n.flags|=4194308)):(typeof u.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=s,n.memoizedState=Y),u.props=s,u.state=Y,u.context=g,s=z):(typeof u.componentDidMount=="function"&&(n.flags|=4194308),s=!1)}else{u=n.stateNode,of(e,n),g=n.memoizedProps,ae=Ns(i,g),u.props=ae,pe=n.pendingProps,k=u.context,Y=i.contextType,z=nr,typeof Y=="object"&&Y!==null&&(z=Tn(Y)),E=i.getDerivedStateFromProps,(Y=typeof E=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(g!==pe||k!==z)&&T0(n,u,s,z),Ia=!1,k=n.memoizedState,u.state=k,El(n,s,u,o),Ml();var ee=n.memoizedState;g!==pe||k!==ee||Ia||e!==null&&e.dependencies!==null&&Fo(e.dependencies)?(typeof E=="function"&&(Df(n,i,E,s),ee=n.memoizedState),(ae=Ia||E0(n,i,ae,s,k,ee,z)||e!==null&&e.dependencies!==null&&Fo(e.dependencies))?(Y||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(s,ee,z),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(s,ee,z)),typeof u.componentDidUpdate=="function"&&(n.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof u.componentDidUpdate!="function"||g===e.memoizedProps&&k===e.memoizedState||(n.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||g===e.memoizedProps&&k===e.memoizedState||(n.flags|=1024),n.memoizedProps=s,n.memoizedState=ee),u.props=s,u.state=ee,u.context=z,s=ae):(typeof u.componentDidUpdate!="function"||g===e.memoizedProps&&k===e.memoizedState||(n.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||g===e.memoizedProps&&k===e.memoizedState||(n.flags|=1024),s=!1)}return u=s,dr(e,n),s=(n.flags&128)!==0,u||s?(u=n.stateNode,i=s&&typeof i.getDerivedStateFromError!="function"?null:u.render(),n.flags|=1,e!==null&&s?(n.child=Cs(n,e.child,null,o),n.child=Cs(n,null,i,o)):mn(e,n,i,o),n.memoizedState=u.state,e=n.child):e=ca(e,n,o),e}function H0(e,n,i,s){return ys(),n.flags|=256,mn(e,n,i,s),n.child}var zf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function If(e){return{baseLanes:e,cachePool:wm()}}function Bf(e,n,i){return e=e!==null?e.childLanes&~i:0,n&&(e|=ni),e}function G0(e,n,i){var s=n.pendingProps,o=!1,u=(n.flags&128)!==0,g;if((g=u)||(g=e!==null&&e.memoizedState===null?!1:(Rn.current&2)!==0),g&&(o=!0,n.flags&=-129),g=(n.flags&32)!==0,n.flags&=-33,e===null){if(yt){if(o?Ga(n):Va(),(e=Kt)?(e=cg(e,pi),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Ua!==null?{id:Ii,overflow:Bi}:null,retryLane:536870912,hydrationErrors:null},i=ym(e),i.return=n,n.child=i,_n=n,Kt=null)):e=null,e===null)throw Oa(n);return Id(e)?n.lanes=32:n.lanes=536870912,null}return u=s.children,s=s.fallback,o?(Va(),o=n.mode,u=sc({mode:"hidden",children:u},o),s=_s(s,o,i,null),u.return=n,s.return=n,u.sibling=s,n.child=u,s=n.child,s.memoizedState=If(i),s.childLanes=Bf(e,g,i),n.memoizedState=zf,wl(null,s)):(Ga(n),Ff(n,u))}var E=e.memoizedState;if(E!==null){var z=E.dehydrated;if(z!==null)return Iy(e,n,u,g,s,z,E,i)}return o?(Va(),o=s.fallback,u=n.mode,E=e.child,z=E.sibling,s=ia(E,{mode:"hidden",children:s.children}),s.subtreeFlags=E.subtreeFlags&1206910976,z!==null?o=ia(z,o):(o=_s(o,u,i,null),o.flags|=2),o.return=n,s.return=n,s.sibling=o,n.child=s,wl(null,s),s=n.child,o=e.child.memoizedState,o===null?o=If(i):(u=o.cachePool,u!==null?(E=cn._currentValue,u=u.parent!==E?{parent:E,pool:E}:u):u=wm(),o={baseLanes:o.baseLanes|i,cachePool:u}),s.memoizedState=o,s.childLanes=Bf(e,g,i),n.memoizedState=zf,wl(e.child,s)):(Ga(n),i=e.child,e=i.sibling,i=ia(i,{mode:"visible",children:s.children}),i.return=n,i.sibling=null,e!==null&&(g=n.deletions,g===null?(n.deletions=[e],n.flags|=16):g.push(e)),n.child=i,n.memoizedState=null,i)}function Ff(e,n){return n=sc({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function sc(e,n){return e=jn(22,e,null,n),e.lanes=0,e}function rc(e,n,i){return Cs(n,e.child,null,i),e=Ff(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function Iy(e,n,i,s,o,u,g,E){if(i)return n.flags&256?(Ga(n),n.flags&=-257,rc(e,n,E)):n.memoizedState!==null?(Va(),n.child=e.child,n.flags|=128,null):(Va(),u=o.fallback,g=n.mode,o=sc({mode:"visible",children:o.children},g),u=_s(u,g,E,null),u.flags|=2,o.return=n,u.return=n,o.sibling=u,n.child=o,Cs(n,e.child,null,E),o=n.child,o.memoizedState=If(E),o.childLanes=Bf(e,s,E),n.memoizedState=zf,wl(null,o));if(Ga(n),Id(u)){if(s=u.nextSibling&&u.nextSibling.dataset,s)var z=s.dgst;return s=z,s!==""&&(o=Error(r(419)),o.stack="",o.digest=s,gl({value:o,source:null,stack:null})),rc(e,n,E)}if(fn||bs(e,n,E,!1),s=(E&e.childLanes)!==0,fn||s){if(Ha.current!==null)return rc(e,n,E);if(s=Zt,s!==null&&(o=R(s,E),o!==0&&o!==g.retryLane))throw g.retryLane=o,vs(e,o),Yn(s,e,o),Of;return zd(u)||Ec(),rc(e,n,E)}return zd(u)?(n.flags|=192,n.child=e.child,null):(e=g.treeContext,Kt=xi(u.nextSibling),_n=n,yt=!0,La=null,pi=!1,e!==null&&Mm(n,e),n=Ff(n,o.children),n.flags|=134221824,n)}function V0(e,n,i){e.lanes|=n;var s=e.alternate;s!==null&&(s.lanes|=n),Bo(e.return,n,i)}function j0(e){for(var n=null;e!==null;){var i=e.alternate;i!==null&&Yo(i)===null&&(n=e),e=e.sibling}return n}function lc(e,n,i,s,o,u){var g=e.memoizedState;g===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:s,tail:i,tailMode:o,treeForkCount:u}:(g.isBackwards=n,g.rendering=null,g.renderingStartTime=0,g.last=s,g.tail=i,g.tailMode=o,g.treeForkCount=u)}function Hf(e){var n=e.child;for(e.child=null;n!==null;){var i=n.sibling;n.sibling=e.child,e.child=n,n=i}}function Gf(e,n,i){var s=n.pendingProps,o=s.revealOrder,u=s.tail;s=s.children;var g=Rn.current;if(n.flags&128)return Tl(n,g),null;var E=(g&2)!==0;if(E?(g=g&1|2,n.flags|=128):g&=1,Tl(n,g),o==="backwards"&&e!==null?(Hf(e),mn(e,n,s,i),Hf(e)):mn(e,n,s,i),s=yt?xl:0,!E&&e!==null&&(e.flags&128)!==0)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&V0(e,i,n);else if(e.tag===19)V0(e,i,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(o){case"backwards":i=j0(n.child),i===null?(o=n.child,n.child=null):(o=i.sibling,i.sibling=null,Hf(n)),lc(n,!0,o,null,u,s);break;case"unstable_legacy-backwards":for(i=null,o=n.child,n.child=null;o!==null;){if(e=o.alternate,e!==null&&Yo(e)===null){n.child=o;break}e=o.sibling,o.sibling=i,i=o,o=e}lc(n,!0,i,null,u,s);break;case"together":lc(n,!1,null,null,void 0,s);break;case"independent":n.memoizedState=null;break;default:i=j0(n.child),i===null?(o=n.child,n.child=null):(o=i.sibling,i.sibling=null),lc(n,!1,o,i,u,s)}return n.child}function k0(e,n,i){var s=n.pendingProps;return Pa(n,n.type,s.value),mn(e,n,s.children,i),n.child}function ca(e,n,i){if(e!==null&&(n.dependencies=e.dependencies),qa|=n.lanes,(i&n.childLanes)===0)if(e!==null){if(bs(e,n,i,!1),(i&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(r(153));if(n.child!==null){for(e=n.child,i=ia(e,e.pendingProps),n.child=i,i.return=n;e.sibling!==null;)e=e.sibling,i=i.sibling=ia(e,e.pendingProps),i.return=n;i.sibling=null}return n.child}function Vf(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&Fo(e)))}function By(e,n,i){switch(n.tag){case 3:L(n,n.stateNode.containerInfo),Pa(n,cn,e.memoizedState.cache),ys();break;case 27:case 5:te(n);break;case 4:L(n,n.stateNode.containerInfo);break;case 10:Pa(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,hf(n),null;break;case 13:var s=n.memoizedState;if(s!==null){if(s.dehydrated!==null)return Ga(n),n.flags|=128,null;s=bs(e,n,i,!1);var o=n.child.childLanes;return s||(i&o)!==0?G0(e,n,i):(Ga(n),e=ca(e,n,i),e!==null?e.sibling:null)}Ga(n);break;case 19:if(n.flags&128)return Gf(e,n,i);if(o=(e.flags&128)!==0,s=(i&n.childLanes)!==0,s||(bs(e,n,i,!1),s=(i&n.childLanes)!==0),o){if(s)return Gf(e,n,i);n.flags|=128}if(o=n.memoizedState,o!==null&&(o.rendering=null,o.tail=null,o.lastEffect=null),Tl(n,Rn.current),s)break;return null;case 22:return n.lanes=0,P0(e,n,i,n.pendingProps);case 24:Pa(n,cn,e.memoizedState.cache)}return ca(e,n,i)}function X0(e,n,i){if(e!==null)if(e.memoizedProps!==n.pendingProps)fn=!0;else{if(!Vf(e,i)&&(n.flags&128)===0)return fn=!1,By(e,n,i);fn=(e.flags&131072)!==0}else fn=!1,yt&&(n.flags&1048576)!==0&&bm(n,xl,n.index);switch(n.lanes=0,n.tag){case 16:e:{var s=n.pendingProps;if(e=As(n.elementType),n.type=e,typeof e=="function")Wu(e)?(s=Ns(e,s),n.tag=1,n=F0(null,n,e,s,i)):(n.tag=0,n=Pf(null,n,e,s,i));else{if(e!=null){var o=e.$$typeof;if(o===Z){n.tag=11,n=U0(null,n,e,s,i);break e}else if(o===ve){n.tag=14,n=L0(null,n,e,s,i);break e}else if(o===fe){n.tag=10,n.type=e,n=k0(null,n,i);break e}}throw n=Pe(e)||e,Error(r(306,n,""))}}return n;case 0:return Pf(e,n,n.type,n.pendingProps,i);case 1:return s=n.type,o=Ns(s,n.pendingProps),F0(e,n,s,o,i);case 3:e:{if(L(n,n.stateNode.containerInfo),e===null)throw Error(r(387));s=n.pendingProps;var u=n.memoizedState;o=u.element,of(e,n),El(n,s,null,i);var g=n.memoizedState;if(s=g.cache,Pa(n,cn,s),s!==u.cache&&tf(n,[cn],i,!0),Ml(),s=g.element,u.isDehydrated)if(u={element:s,isDehydrated:!1,cache:g.cache},n.updateQueue.baseState=u,n.memoizedState=u,n.flags&256){n=H0(e,n,s,i);break e}else if(s!==o){o=fi(Error(r(424)),n),gl(o),n=H0(e,n,s,i);break e}else for(e=n.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,Kt=xi(e.firstChild),_n=n,yt=!0,La=null,pi=!0,i=Pm(n,null,s,i),n.child=i;i;)i.flags=i.flags&-3|134221824,i=i.sibling;else{if(ys(),s===o){n=ca(e,n,i);break e}mn(e,n,s,i)}n=n.child}return n;case 26:return dr(e,n),e===null?(i=xg(n.type,null,n.pendingProps,null))?n.memoizedState=i:yt||(n.stateNode=Zx(n.type,n.pendingProps,qe.current,n)):n.memoizedState=xg(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return te(n),e===null&&yt&&(s=n.stateNode=dg(n.type,n.pendingProps,qe.current),_n=n,pi=!0,o=Kt,Ka(n.type)?(Bd=o,Kt=xi(s.firstChild)):Kt=o),mn(e,n,n.pendingProps.children,i),dr(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&yt&&((o=s=Kt)&&(s=US(s,n.type,n.pendingProps,pi),s!==null?(n.stateNode=s,_n=n,Kt=xi(s.firstChild),pi=!1,o=!0):o=!1),o||Oa(n)),te(n),o=n.type,u=n.pendingProps,g=e!==null?e.memoizedProps:null,s=u.children,wd(o,u)?s=null:g!==null&&wd(o,g)&&(n.flags|=32),n.memoizedState!==null&&(o=xf(e,n,Ry,null,null,i),Nr._currentValue=o),dr(e,n),mn(e,n,s,i),n.child;case 6:return e===null&&yt&&((e=i=Kt)&&(i=LS(i,n.pendingProps,pi),i!==null?(n.stateNode=i,_n=n,Kt=null,e=!0):e=!1),e||Oa(n)),null;case 13:return G0(e,n,i);case 4:return L(n,n.stateNode.containerInfo),s=n.pendingProps,e===null?n.child=Cs(n,null,s,i):mn(e,n,s,i),n.child;case 11:return U0(e,n,n.type,n.pendingProps,i);case 7:return s=n.pendingProps,dr(e,n),mn(e,n,s,i),n.child;case 8:return mn(e,n,n.pendingProps.children,i),n.child;case 12:return mn(e,n,n.pendingProps.children,i),n.child;case 10:return k0(e,n,i);case 9:return o=n.type._context,s=n.pendingProps.children,Ms(n),o=Tn(o),s=s(o),n.flags|=1,mn(e,n,s,i),n.child;case 14:return L0(e,n,n.type,n.pendingProps,i);case 15:return O0(e,n,n.type,n.pendingProps,i);case 19:return Gf(e,n,i);case 31:return zy(e,n,i);case 22:return P0(e,n,i,n.pendingProps);case 24:return Ms(n),s=Tn(cn),e===null?(o=sf(),o===null&&(o=Zt,u=nf(),o.pooledCache=u,u.refCount++,u!==null&&(o.pooledCacheLanes|=i),o=u),n.memoizedState={parent:s,cache:o},lf(n),Pa(n,cn,o)):((e.lanes&i)!==0&&(of(e,n),El(n,null,null,i),Ml()),o=e.memoizedState,u=n.memoizedState,o.parent!==s?(o={parent:s,cache:s},n.memoizedState=o,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=o),Pa(n,cn,s)):(s=u.cache,Pa(n,cn,s),s!==o.cache&&tf(n,[cn],i,!0))),mn(e,n,n.pendingProps.children,i),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),s=n.pendingProps,s.name!=null&&s.name!=="auto"?n.flags|=e===null?18882560:18874368:yt&&zo(n),e!==null&&e.memoizedProps.name!==s.name?n.flags|=4194816:dr(e,n),mn(e,n,s.children,i),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function ua(e){e.flags|=4}function jf(e,n,i,s,o){var u;if((u=(e.mode&32)!==0)&&(u=i===null?yg(n,s):yg(n,s)&&(s.src!==i.src||s.srcSet!==i.srcSet)),u){if(e.flags|=16777216,(o&335544128)===o)if(e.stateNode.complete)e.flags|=8192;else if(Ax())e.flags|=8192;else throw Rs=jo,rf}else e.flags&=-16777217}function q0(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Sg(n))if(Ax())e.flags|=8192;else throw Rs=jo,rf}function oc(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?vo():536870912,e.lanes|=n,gr|=n)}function Nl(e,n){if(!yt)switch(e.tailMode){case"visible":break;case"collapsed":for(var i=e.tail,s=null;i!==null;)i.alternate!==null&&(s=i),i=i.sibling;s===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:s.sibling=null;break;default:for(n=e.tail,i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e.tail=null:i.sibling=null}}function Qt(e){var n=e.alternate!==null&&e.alternate.child===e.child,i=0,s=0;if(n)for(var o=e.child;o!==null;)i|=o.lanes|o.childLanes,s|=o.subtreeFlags&1206910976,s|=o.flags&1206910976,o.return=e,o=o.sibling;else for(o=e.child;o!==null;)i|=o.lanes|o.childLanes,s|=o.subtreeFlags,s|=o.flags,o.return=e,o=o.sibling;return e.subtreeFlags|=s,e.childLanes=i,n}function Fy(e,n,i){var s=n.pendingProps;switch(Qu(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Qt(n),null;case 1:return Qt(n),null;case 3:return i=n.stateNode,s=null,e!==null&&(s=e.memoizedState.cache),n.memoizedState.cache!==s&&(n.flags|=2048),ra(cn),T(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(e===null||e.child===null)&&(sr(n)?ua(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,$u())),Qt(n),null;case 26:var o=n.type,u=n.memoizedState;return e===null?(ua(n),u!==null?(Qt(n),q0(n,u)):(Qt(n),jf(n,o,null,s,i))):u?u!==e.memoizedState?(ua(n),Qt(n),q0(n,u)):(Qt(n),n.flags&=-16777217):(e=e.memoizedProps,e!==s&&ua(n),Qt(n),jf(n,o,e,s,i)),null;case 27:if(me(n),i=qe.current,o=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==s&&ua(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return Qt(n),n.subtreeFlags&=-33554433,null}e=Be.current,sr(n)?Em(n):(e=dg(o,s,i),n.stateNode=e,ua(n))}return Qt(n),n.subtreeFlags&=-33554433,null;case 5:if(me(n),o=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==s&&ua(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return Qt(n),n.subtreeFlags&=-33554433,null}if(u=Be.current,sr(n))Em(n);else{var g=Gl(qe.current);switch(u){case 1:u=g.createElementNS("http://www.w3.org/2000/svg",o);break;case 2:u=g.createElementNS("http://www.w3.org/1998/Math/MathML",o);break;default:switch(o){case"svg":u=g.createElementNS("http://www.w3.org/2000/svg",o);break;case"math":u=g.createElementNS("http://www.w3.org/1998/Math/MathML",o);break;case"script":u=g.createElement("div"),u.innerHTML="<script><\/script>",u=u.removeChild(u.firstChild);break;case"select":u=typeof s.is=="string"?g.createElement("select",{is:s.is}):g.createElement("select"),s.multiple?u.multiple=!0:s.size&&(u.size=s.size);break;default:u=typeof s.is=="string"?g.createElement(o,{is:s.is}):g.createElement(o)}}u[Ae]=n,u[Oe]=s;e:for(g=n.child;g!==null;){if(g.tag===5||g.tag===6)u.appendChild(g.stateNode);else if(g.tag!==4&&g.tag!==27&&g.child!==null){g.child.return=g,g=g.child;continue}if(g===n)break e;for(;g.sibling===null;){if(g.return===null||g.return===n)break e;g=g.return}g.sibling.return=g.return,g=g.sibling}n.stateNode=u;e:switch(wn(u,o,s),o){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break e;case"img":s=!0;break e;default:s=!1}s&&ua(n)}}return Qt(n),n.subtreeFlags&=-33554433,jf(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,i),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==s&&ua(n);else{if(typeof s!="string"&&n.stateNode===null)throw Error(r(166));if(e=qe.current,sr(n)){if(e=n.stateNode,i=n.memoizedProps,s=null,o=_n,o!==null)switch(o.tag){case 27:case 5:s=o.memoizedProps}e[Ae]=n,e=!!(e.nodeValue===i||s!==null&&s.suppressHydrationWarning===!0||Xx(e.nodeValue,i)),e||Oa(n,!0)}else e=Gl(e).createTextNode(s),e[Ae]=n,n.stateNode=e}return Qt(n),null;case 31:if(i=n.memoizedState,e===null||e.memoizedState!==null){if(s=sr(n),i!==null){if(e===null){if(!s)throw Error(r(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(557));e[Ae]=n}else ys(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Qt(n),e=!1}else i=$u(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),e=!0;if(!e)return n.flags&256?($n(n),n):($n(n),null);if((n.flags&128)!==0)throw Error(r(558))}return Qt(n),null;case 13:if(s=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(o=sr(n),s!==null&&s.dehydrated!==null){if(e===null){if(!o)throw Error(r(318));if(o=n.memoizedState,o=o!==null?o.dehydrated:null,!o)throw Error(r(317));o[Ae]=n}else ys(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Qt(n),o=!1}else o=$u(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=o),o=!0;if(!o)return n.flags&256?($n(n),n):($n(n),null)}return $n(n),(n.flags&128)!==0?(n.lanes=i,n):(i=s!==null,e=e!==null&&e.memoizedState!==null,i&&(s=n.child,o=null,s.alternate!==null&&s.alternate.memoizedState!==null&&s.alternate.memoizedState.cachePool!==null&&(o=s.alternate.memoizedState.cachePool.pool),u=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(u=s.memoizedState.cachePool.pool),u!==o&&(s.flags|=2048)),i!==e&&i&&(n.child.flags|=8192),oc(n,n.updateQueue),Qt(n),null);case 4:return T(),e===null&&Ed(n.stateNode.containerInfo),n.flags|=67108864,Qt(n),null;case 10:return ra(n.type),Qt(n),null;case 19:if(pf(n),s=n.memoizedState,s===null)return Qt(n),null;if(o=(n.flags&128)!==0,u=s.rendering,u===null)if(o)Nl(s,!1);else{if(nn!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(u=Yo(e),u!==null){for(n.flags|=128,Nl(s,!1),e=u.updateQueue,n.updateQueue=e,oc(n,e),n.subtreeFlags=0,e=i,i=n.child;i!==null;)_m(i,e),i=i.sibling;return Tl(n,Rn.current&1|2),yt&&aa(n,s.treeForkCount),n.child}e=e.sibling}s.tail!==null&&F()>yc&&(n.flags|=128,o=!0,Nl(s,!1),n.lanes=4194304)}else{if(!o)if(e=Yo(u),e!==null){if(n.flags|=128,o=!0,e=e.updateQueue,n.updateQueue=e,oc(n,e),Nl(s,!0),s.tail===null&&s.tailMode!=="collapsed"&&s.tailMode!=="visible"&&!u.alternate&&!yt)return Qt(n),null}else 2*F()-s.renderingStartTime>yc&&i!==536870912&&(n.flags|=128,o=!0,Nl(s,!1),n.lanes=4194304);s.isBackwards?(u.sibling=n.child,n.child=u):(e=s.last,e!==null?e.sibling=u:n.child=u,s.last=u)}if(s.tail!==null){e=s.tail;e:{for(i=e;i!==null;){if(i.alternate!==null){i=!1;break e}i=i.sibling}i=!0}return s.rendering=e,s.tail=e.sibling,s.renderingStartTime=F(),e.sibling=null,u=Rn.current,u=o?u&1|2:u&1,s.tailMode==="visible"||s.tailMode==="collapsed"||!i||yt?Tl(n,u):(i=u,et(An,n),et(Rn,i),Un===null&&(Un=n)),yt&&aa(n,s.treeForkCount),e}return Qt(n),null;case 22:case 23:return $n(n),df(),s=n.memoizedState!==null,e!==null?e.memoizedState!==null!==s&&(n.flags|=8192):s&&(n.flags|=8192),s?(i&536870912)!==0&&(n.flags&128)===0&&(Qt(n),n.subtreeFlags&6&&(n.flags|=8192)):Qt(n),i=n.updateQueue,i!==null&&oc(n,i.retryQueue),i=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(i=e.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==i&&(n.flags|=2048),e!==null&&Je(Ts),null;case 24:return i=null,e!==null&&(i=e.memoizedState.cache),n.memoizedState.cache!==i&&(n.flags|=2048),ra(cn),Qt(n),null;case 25:return null;case 30:return n.flags|=33554432,Qt(n),null}throw Error(r(156,n.tag))}function Hy(e,n){switch(Qu(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return ra(cn),T(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return me(n),null;case 31:if(n.memoizedState!==null){if($n(n),n.alternate===null)throw Error(r(340));ys()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if($n(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(r(340));ys()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return pf(n),e=n.flags,e&65536?(n.flags=e&-65537|128,e=n.memoizedState,e!==null&&(e.rendering=null,e.tail=null),n.flags|=4,n):null;case 4:return T(),null;case 10:return ra(n.type),null;case 22:case 23:return $n(n),df(),e!==null&&Je(Ts),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return ra(cn),null;case 25:return null;default:return null}}function Y0(e,n){switch(Qu(n),n.tag){case 3:ra(cn),T();break;case 26:case 27:case 5:me(n);break;case 4:T();break;case 31:n.memoizedState!==null&&$n(n);break;case 13:$n(n);break;case 19:pf(n);break;case 10:ra(n.type);break;case 22:case 23:$n(n),df(),e!==null&&Je(Ts);break;case 24:ra(cn)}}function Dl(e,n){try{var i=n.updateQueue,s=i!==null?i.lastEffect:null;if(s!==null){var o=s.next;i=o;do{if((i.tag&e)===e){s=void 0;var u=i.create,g=i.inst;s=u(),g.destroy=s}i=i.next}while(i!==o)}}catch(E){Gt(n,n.return,E)}}function ja(e,n,i){try{var s=n.updateQueue,o=s!==null?s.lastEffect:null;if(o!==null){var u=o.next;s=u;do{if((s.tag&e)===e){var g=s.inst,E=g.destroy;if(E!==void 0){g.destroy=void 0,o=n;var z=i,Y=E;try{Y()}catch(ae){Gt(o,z,ae)}}}s=s.next}while(s!==u)}}catch(ae){Gt(n,n.return,ae)}}function W0(e){var n=e.updateQueue;if(n!==null){var i=e.stateNode;try{Im(n,i)}catch(s){Gt(e,e.return,s)}}}function Z0(e,n,i){i.props=Ns(e.type,e.memoizedProps),i.state=e.memoizedState;try{i.componentWillUnmount()}catch(s){Gt(e,n,s)}}function Fi(e,n){try{var i=e.ref;if(i!==null){switch(e.tag){case 26:case 27:case 5:var s=e.stateNode;break;case 30:var o=e.stateNode,u=ta(e.memoizedProps,o);(o.ref===null||o.ref.name!==u)&&(o.ref=ng(u)),s=o.ref;break;case 7:if(e.stateNode===null){var g=new ai(e);p(e.child,!1,NS,g,void 0,void 0),e.stateNode=g}s=e.stateNode;break;default:s=e.stateNode}typeof i=="function"?e.refCleanup=i(s):i.current=s}}catch(E){Gt(e,n,E)}}function Cn(e,n){var i=e.ref,s=e.refCleanup;if(i!==null)if(typeof s=="function")try{s()}catch(o){Gt(e,n,o)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof i=="function")try{i(null)}catch(o){Gt(e,n,o)}else i.current=null}function cc(e,n){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&n!==null)for(var i=0;i<n.length;i++)og(e.stateNode,n[i])}function K0(e){for(var n=e.return;n!==null&&(Xf(n)&&og(e.stateNode,n.stateNode),!kf(n));)n=n.return}function Ul(e){for(var n=e.return;n!==null&&(Xf(n)&&DS(e.stateNode,n.stateNode),!kf(n));)n=n.return}function kf(e){return e.tag===5||e.tag===3||e.tag===27}function Xf(e){return e&&e.tag===7&&e.stateNode!==null}function qf(e){var n=e.type,i=e.memoizedProps,s=e.stateNode;try{e:switch(n){case"button":case"input":case"select":case"textarea":i.autoFocus&&s.focus();break e;case"img":i.src?s.src=i.src:i.srcSet&&(s.srcset=i.srcSet)}}catch(o){Gt(e,e.return,o)}}function Yf(e,n,i){try{var s=e.stateNode;dS(s,e.type,i,n),s[Oe]=n}catch(o){Gt(e,e.return,o)}}function Q0(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Ka(e.type)||e.tag===4}function Wf(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Q0(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Ka(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Zf(e,n,i,s){var o=e.tag;if(o===5||o===6)o=e.stateNode,n?(i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i).insertBefore(o,n):(n=i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i,n.appendChild(o),i=i._reactRootContainer,i!=null||n.onclick!==null||(n.onclick=zi)),cc(e,s),xt=!0;else if(o!==4&&(o===27&&(cc(e,s),s=null,Ka(e.type)&&(i=e.stateNode,n=null)),e=e.child,e!==null))for(Zf(e,n,i,s),e=e.sibling;e!==null;)Zf(e,n,i,s),e=e.sibling}function uc(e,n,i,s){var o=e.tag;if(o===5||o===6)o=e.stateNode,n?i.insertBefore(o,n):i.appendChild(o),cc(e,s),xt=!0;else if(o!==4&&(o===27&&(cc(e,s),s=null,Ka(e.type)&&(i=e.stateNode)),e=e.child,e!==null))for(uc(e,n,i,s),e=e.sibling;e!==null;)uc(e,n,i,s),e=e.sibling}function J0(e){var n=e.stateNode,i=e.memoizedProps;try{for(var s=e.type,o=n.attributes;o.length;)n.removeAttributeNode(o[0]);wn(n,s,i),n[Ae]=e,n[Oe]=i}catch(u){Gt(e,e.return,u)}}var fc=!1,ei=null;function $0(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(fc=!0)}var Hi=null;function ex(){var e=Hi;return Hi=null,e}var kn=0;function hr(e,n,i,s,o){return kn=0,tx(e.child,n,i,s,o)}function tx(e,n,i,s,o){for(var u=!1;e!==null;){if(e.tag===5){var g=e.stateNode;if(s!==null){var E=Ud(g);s.push(E),E.view&&(u=!0)}else u||Ud(g).view&&(u=!0);fc=!0,eg(g,kn===0?n:n+"_"+kn,i),kn++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&o||tx(e.child,n,i,s,o)&&(u=!0));e=e.sibling}return u}function Gi(e,n){for(;e!==null;)e.tag===5?tg(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&n||Gi(e.child,n)),e=e.sibling}function dc(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(dc(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var n=e.memoizedProps;if(n.name==null||n.name==="auto")throw Error(r(544));var i=n.name;n=na(n.default,n.share),n!=="none"&&(hr(e,i,n,null,!1)||Gi(e.child,!1))}e=e.sibling}}function Kf(e,n){if(e.tag===30){var i=e.stateNode,s=e.memoizedProps,o=ta(s,i),u=na(s.default,i.paired?s.share:s.enter);u!=="none"?hr(e,o,u,null,!1)?(dc(e),i.paired||n||Sr(e,s.onEnter)):Gi(e.child,!1):dc(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Kf(e,n),e=e.sibling;else dc(e)}function Qf(e){if(ei!==null&&ei.size!==0){var n=ei;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var i=e.memoizedProps,s=i.name;if(s!=null&&s!=="auto"){var o=n.get(s);if(o!==void 0){var u=na(i.default,i.share);if(u!=="none"&&(hr(e,s,u,null,!1)?(u=e.stateNode,o.paired=u,u.paired=o,Sr(e,i.onShare)):Gi(e.child,!1)),n.delete(s),n.size===0)break}}}Qf(e)}e=e.sibling}}}function Jf(e){if(e.tag===30){var n=e.memoizedProps,i=ta(n,e.stateNode),s=ei!==null?ei.get(i):void 0,o=na(n.default,s!==void 0?n.share:n.exit);o!=="none"&&(hr(e,i,o,null,!1)?s!==void 0?(o=e.stateNode,s.paired=o,o.paired=s,ei.delete(i),Sr(e,n.onShare)):Sr(e,n.onExit):Gi(e.child,!1)),ei!==null&&Qf(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Jf(e),e=e.sibling;else ei!==null&&Qf(e)}function nx(e){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,i=ta(n,e.stateNode);n=na(n.default,n.update),e.flags&=-5,n!=="none"&&hr(e,i,n,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&nx(e);e=e.sibling}}function $f(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.stateNode;n.paired!==null&&(n.paired=null,Gi(e.child,!1))}$f(e)}e=e.sibling}}function hc(e){if(e.tag===30)e.stateNode.paired=null,Gi(e.child,!1),$f(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)hc(e),e=e.sibling;else $f(e)}function ix(e){for(e=e.child;e!==null;)e.tag===30?Gi(e.child,!1):(e.subtreeFlags&33554432)!==0&&ix(e),e=e.sibling}function ed(e,n,i,s,o,u,g){for(var E=!1;n!==null;){if(n.tag===5){var z=n.stateNode;if(u!==null&&kn<u.length){var Y=u[kn],ae=Ud(z);(Y.view||ae.view)&&(E=!0);var pe;if(pe=(e.flags&4)===0)if(ae.clip)pe=!0;else{pe=Y.rect;var k=ae.rect;pe=pe.y!==k.y||pe.x!==k.x||pe.height!==k.height||pe.width!==k.width}pe&&(e.flags|=4),ae.abs?ae=!Y.abs:(Y=Y.rect,ae=ae.rect,ae=Y.height!==ae.height||Y.width!==ae.width),ae&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&eg(z,kn===0?i:i+"_"+kn,o),E&&(e.flags&4)!==0||(Hi===null&&(Hi=[]),Hi.push(z,kn===0?s:s+"_"+kn,n.memoizedProps)),kn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&g?e.flags|=n.flags&32:ed(e,n.child,i,s,o,u,g)&&(E=!0));n=n.sibling}return E}function ax(e,n){for(e=e.child;e!==null;){if(e.tag===30){var i=e.memoizedProps,s=e.stateNode,o=ta(i,s),u=na(i.default,i.update),g;g=e.memoizedState,e.memoizedState=null,s=e;var E=e.child;kn=0,o=ed(s,E,o,o,u,g,!1),(e.flags&4)!==0&&o&&Sr(e,i.onUpdate)}else(e.subtreeFlags&33554432)!==0&&ax(e);e=e.sibling}}var yn=!1,It=!1,Vi=!1,td=!1,sx=typeof WeakSet=="function"?WeakSet:Set,Sn=null,ji=!1,Ll=!1,pc=!1,nd=!1;function Gy(e,n,i){if(e=e.containerInfo,Rd=Dr,e=cm(e),Gu(e)){if("selectionStart"in e)var s={start:e.selectionStart,end:e.selectionEnd};else e:{s=(s=e.ownerDocument)&&s.defaultView||window;var o=s.getSelection&&s.getSelection();if(o&&o.rangeCount!==0){s=o.anchorNode;var u=o.anchorOffset,g=o.focusNode;o=o.focusOffset;try{s.nodeType,g.nodeType}catch{s=null;break e}var E=0,z=-1,Y=-1,ae=0,pe=0,k=e,ee=null;t:for(;;){for(var De;k!==s||u!==0&&k.nodeType!==3||(z=E+u),k!==g||o!==0&&k.nodeType!==3||(Y=E+o),k.nodeType===3&&(E+=k.nodeValue.length),(De=k.firstChild)!==null;)ee=k,k=De;for(;;){if(k===e)break t;if(ee===s&&++ae===u&&(z=E),ee===g&&++pe===o&&(Y=E),(De=k.nextSibling)!==null)break;k=ee,ee=k.parentNode}k=De}s=z===-1||Y===-1?null:{start:z,end:Y}}else s=null}s=s||{start:0,end:0}}else s=null;for(Cd={focusedElem:e,selectionRange:s},Dr=!1,i=(i&335544064)===i,Sn=n,n=i?9270:1024;Sn!==null;){if(e=Sn,i&&(s=e.deletions,s!==null))for(u=0;u<s.length;u++)i&&Jf(s[u]);if(e.alternate===null&&(e.flags&2)!==0)i&&$0(e),mc(i);else{if(e.tag===22){if(s=e.alternate,e.memoizedState!==null){s!==null&&s.memoizedState===null&&i&&Jf(s),mc(i);continue}else if(s!==null&&s.memoizedState!==null){i&&$0(e),mc(i);continue}}s=e.child,(e.subtreeFlags&n)!==0&&s!==null?(s.return=e,Sn=s):(i&&nx(e),mc(i))}}ei=null}function mc(e){for(;Sn!==null;){var n=Sn,i=e,s=n.alternate,o=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((o&1024)!==0&&s!==null){i=void 0,o=s.memoizedProps,s=s.memoizedState;var u=n.stateNode;try{var g=Ns(n.type,o);i=u.getSnapshotBeforeUpdate(g,s),u.__reactInternalSnapshotBeforeUpdate=i}catch(E){Gt(n,n.return,E)}}break;case 3:if((o&1024)!==0){if(s=n.stateNode.containerInfo,i=s.nodeType,i===9)Pd(s);else if(i===1)switch(s.nodeName){case"HEAD":case"HTML":case"BODY":Pd(s);break;default:s.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:i&&s!==null&&(i=ta(s.memoizedProps,s.stateNode),o=n.memoizedProps,o=na(o.default,o.update),o!=="none"&&hr(s,i,o,s.memoizedState=[],!0));break;default:if((o&1024)!==0)throw Error(r(163))}if(s=n.sibling,s!==null){s.return=n.return,Sn=s;break}Sn=n.return}}function rx(e,n,i){var s=i.flags;switch(i.tag){case 0:case 11:case 15:ki(e,i),s&4&&Dl(5,i);break;case 1:if(ki(e,i),s&4)if(e=i.stateNode,n===null)try{e.componentDidMount()}catch(g){Gt(i,i.return,g)}else{var o=Ns(i.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(o,n,e.__reactInternalSnapshotBeforeUpdate)}catch(g){Gt(i,i.return,g)}}s&64&&W0(i),s&512&&Fi(i,i.return);break;case 3:if(ki(e,i),s&64&&(e=i.updateQueue,e!==null)){if(n=null,i.child!==null)switch(i.child.tag){case 27:case 5:n=i.child.stateNode;break;case 1:n=i.child.stateNode}try{Im(e,n)}catch(g){Gt(i,i.return,g)}}break;case 27:n===null&&s&4&&J0(i);case 26:case 5:ki(e,i),n===null&&s&4&&qf(i),s&512&&Fi(i,i.return);break;case 12:ki(e,i);break;case 31:ki(e,i),s&4&&ux(e,i);break;case 13:ki(e,i),s&4&&fx(e,i),s&64&&(e=i.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(i=$y.bind(null,i),OS(e,i))));break;case 22:if(s=i.memoizedState!==null||yn,!s){var u=n!==null&&n.memoizedState!==null||It;n=yn,o=It,yn=s,(It=u)&&!o?(s=2,(i.subtreeFlags&8772)!==0&&(s|=1),Ti(e,i,s)):ki(e,i),yn=n,It=o}break;case 30:ki(e,i),s&512&&Fi(i,i.return);break;case 7:s&512&&Fi(i,i.return);default:ki(e,i)}}function id(e,n){for(e=e.child;e!==null;)lx(e,n),e=e.sibling}function lx(e,n){switch(e.tag){case 5:case 26:try{var i=e.stateNode;if(n){var s=i.style;typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"}else{var o=e.stateNode,u=e.memoizedProps.style,g=u!=null&&u.hasOwnProperty("display")?u.display:null;o.style.display=g==null||typeof g=="boolean"?"":(""+g).trim()}}catch(z){Gt(e,e.return,z)}ad(e,n);break;case 6:try{e.stateNode.nodeValue=n?"":e.memoizedProps,xt=!0}catch(z){Gt(e,e.return,z)}break;case 18:try{var E=e.stateNode;n?$x(E,!0):$x(e.stateNode,!1)}catch(z){Gt(e,e.return,z)}break;case 22:case 23:e.memoizedState===null&&id(e,n);break;default:id(e,n)}}function ad(e,n){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var i=e,s=n;switch(i.tag){case 4:lx(i,s);break e;case 22:i.memoizedState===null&&ad(i,s);break e;default:ad(i,s)}}e=e.sibling}}function ox(e){var n=e.alternate;n!==null&&(e.alternate=null,ox(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&Wt(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var $t=null,Xn=!1;function Mi(e,n,i){for(i=i.child;i!==null;)cx(e,n,i),i=i.sibling}function cx(e,n,i){if(Jt&&typeof Jt.onCommitFiberUnmount=="function")try{Jt.onCommitFiberUnmount(Ct,i)}catch{}switch(i.tag){case 26:It||Cn(i,n),Mi(e,n,i),i.memoizedState?i.memoizedState.count--:i.stateNode&&!It&&(i=i.stateNode,i.parentNode.removeChild(i));break;case 27:It||Cn(i,n),Ul(i);var s=$t,o=Xn;Ka(i.type)&&($t=i.stateNode,Xn=!1),Mi(e,n,i),hg(i.stateNode,i.type,i.memoizedProps),$t=s,Xn=o;break;case 5:It||Cn(i,n),Ul(i);case 6:if(i.tag===6&&Ul(i),s=$t,o=Xn,$t=null,Mi(e,n,i),$t=s,Xn=o,$t!==null)if(Xn)try{($t.nodeType===9?$t.body:$t.nodeName==="HTML"?$t.ownerDocument.body:$t).removeChild(i.stateNode),xt=!0}catch(u){Gt(i,n,u)}else try{$t.removeChild(i.stateNode),xt=!0}catch(u){Gt(i,n,u)}break;case 18:$t!==null&&(Xn?(e=$t,Jx(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,i.stateNode),Ur(e)):Jx($t,i.stateNode));break;case 4:s=$t,o=Xn,$t=i.stateNode.containerInfo,Xn=!0,Mi(e,n,i),$t=s,Xn=o;break;case 0:case 11:case 14:case 15:ja(2,i,n),It||ja(4,i,n),Mi(e,n,i);break;case 1:It||(Cn(i,n),s=i.stateNode,typeof s.componentWillUnmount=="function"&&Z0(i,n,s)),Mi(e,n,i);break;case 21:Mi(e,n,i);break;case 22:It=(s=It)||i.memoizedState!==null,Mi(e,n,i),It=s;break;case 30:Cn(i,n),Mi(e,n,i);break;case 7:It||Cn(i,n),Mi(e,n,i);break;default:Mi(e,n,i)}}function ux(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Ur(e)}catch(i){Gt(n,n.return,i)}}}function fx(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Ur(e)}catch(i){Gt(n,n.return,i)}}function Vy(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new sx),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new sx),n;default:throw Error(r(435,e.tag))}}function xc(e,n){var i=Vy(e);n.forEach(function(s){if(!i.has(s)){i.add(s);var o=eS.bind(null,e,s);s.then(o,o)}})}function Bn(e,n,i){var s=n.deletions;if(s!==null)for(var o=0;o<s.length;o++){var u=s[o],g=e,E=n,z=E;e:for(;z!==null;){switch(z.tag){case 27:if(Ka(z.type)){$t=z.stateNode,Xn=!1;break e}break;case 5:$t=z.stateNode,Xn=!1;break e;case 3:case 4:$t=z.stateNode.containerInfo,Xn=!0;break e}z=z.return}if($t===null)throw Error(r(160));cx(g,E,u),$t=null,Xn=!1,g=u.alternate,g!==null&&(g.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)dx(n,e,i),n=n.sibling}var Ei=null;function dx(e,n,i){var s=e.alternate,o=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(o&4&&(s=e.updateQueue,s=s!==null?s.events:null,s!==null))for(var u=0;u<s.length;u++){var g=s[u];g.ref.impl=g.nextImpl}Bn(n,e,i),Fn(e),o&4&&(ja(3,e,e.return),Dl(3,e),ja(5,e,e.return));break;case 1:Bn(n,e,i),Fn(e),o&512&&(It||s===null||Cn(s,s.return)),o&64&&yn&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(i=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=i===null?n:i.concat(n))));break;case 26:if(u=Ei,Bn(n,e,i),Fn(e),o&512&&(It||s===null||Cn(s,s.return)),o&4)if(o=s!==null?s.memoizedState:null,i=e.memoizedState,s===null)if(i===null)if(e.stateNode===null)if(yn)e.stateNode=Zx(e.type,e.memoizedProps,n.containerInfo,e);else{e:{n=e.type,i=e.memoizedProps,o=u.ownerDocument||u;t:switch(n){case"title":s=o.getElementsByTagName("title")[0],(!s||s[wt]||s[Ae]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=o.createElement(n),o.head.insertBefore(s,o.querySelector("head > title"))),wn(s,n,i),s[Ae]=e,Lt(s),n=s;break e;case"link":if(u=_g("link","href",o).get(n+(i.href||""))){for(g=0;g<u.length;g++)if(s=u[g],s.getAttribute("href")===(i.href==null||i.href===""?null:i.href)&&s.getAttribute("rel")===(i.rel==null?null:i.rel)&&s.getAttribute("title")===(i.title==null?null:i.title)&&s.getAttribute("crossorigin")===(i.crossOrigin==null?null:i.crossOrigin)){u.splice(g,1);break t}}s=o.createElement(n),wn(s,n,i),o.head.appendChild(s);break;case"meta":if(u=_g("meta","content",o).get(n+(i.content||""))){for(g=0;g<u.length;g++)if(s=u[g],s.getAttribute("content")===(i.content==null?null:""+i.content)&&s.getAttribute("name")===(i.name==null?null:i.name)&&s.getAttribute("property")===(i.property==null?null:i.property)&&s.getAttribute("http-equiv")===(i.httpEquiv==null?null:i.httpEquiv)&&s.getAttribute("charset")===(i.charSet==null?null:i.charSet)){u.splice(g,1);break t}}s=o.createElement(n),wn(s,n,i),o.head.appendChild(s);break;default:throw Error(r(468,n))}s[Ae]=e,Lt(s),n=s}e.stateNode=n}else yn||Vd(u,e.type,e.stateNode);else e.stateNode=vg(u,i,e.memoizedProps);else o!==i?(o===null?(n=s.stateNode,n===null||It||n.parentNode.removeChild(n)):o.count--,i===null?yn||Vd(u,e.type,e.stateNode):vg(u,i,e.memoizedProps)):i===null&&e.stateNode!==null&&Yf(e,e.memoizedProps,s.memoizedProps);break;case 27:Bn(n,e,i),Fn(e),o&512&&(It||s===null||Cn(s,s.return)),s!==null&&o&4&&Yf(e,e.memoizedProps,s.memoizedProps);break;case 5:if(u=Vi,Vi=!1,Bn(n,e,i),Vi=u,Fn(e),o&512&&(It||s===null||Cn(s,s.return)),e.flags&32){n=e.stateNode;try{Zs(n,""),xt=!0}catch(ae){Gt(e,e.return,ae)}}o&4&&e.stateNode!=null&&(n=e.memoizedProps,Yf(e,n,s!==null?s.memoizedProps:n)),o&1024&&(td=!0);break;case 6:if(Bn(n,e,i),Fn(e),o&4){if(e.stateNode===null)throw Error(r(162));n=e.memoizedProps,i=e.stateNode;try{i.nodeValue=n,xt=!0}catch(ae){Gt(e,e.return,ae)}}break;case 3:if(xt=!1,Dc=null,u=Ei,Ei=Vl(n.containerInfo),Bn(n,e,i),Ei=u,Fn(e),o&4&&s!==null&&s.memoizedState.isDehydrated)try{Ur(n.containerInfo)}catch(ae){Gt(e,e.return,ae)}td&&(td=!1,hx(e)),xt=!1;break;case 4:o=Vi,Vi=yn,s=Lp(),u=Ei,Ei=Vl(e.stateNode.containerInfo),Bn(n,e,i),Fn(e),Ei=u,xt&&Ll&&(pc=!0),xt=s,Vi=o;break;case 12:Bn(n,e,i),Fn(e);break;case 31:Bn(n,e,i),Fn(e),o&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,xc(e,n)));break;case 13:Bn(n,e,i),Fn(e),e.child.flags&8192&&e.memoizedState!==null!=(s!==null&&s.memoizedState!==null)&&(_c=F()),o&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,xc(e,n)));break;case 22:u=e.memoizedState!==null,g=s!==null&&s.memoizedState!==null;var E=yn,z=It,Y=Vi;yn=E||u,Vi=Y||u,It=z||g,Bn(n,e,i),It=z,Vi=Y,yn=E,Fn(e),o&8192&&(n=e.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,!u||s===null||g||yn||It||(n=g||It,i=yn,s=It,yn=u||yn,It=n,ka(e,2),yn=i,It=s),!u&&Vi||id(e,u)),o&4&&(n=e.updateQueue,n!==null&&(i=n.retryQueue,i!==null&&(n.retryQueue=null,xc(e,i))));break;case 19:Bn(n,e,i),Fn(e),o&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,xc(e,n)));break;case 30:o&512&&(It||s===null||Cn(s,s.return)),o=Lp(),u=Ll,g=(i&335544064)===i,E=e.memoizedProps,Ll=g&&na(E.default,E.update)!=="none",Bn(n,e,i),Fn(e),g&&s!==null&&xt&&(e.flags|=4),Ll=u,xt=o;break;case 21:break;case 7:o&512&&(It||s===null||Cn(s,s.return)),s&&s.stateNode!==null&&(s.stateNode._fragmentFiber=e);default:Bn(n,e,i),Fn(e)}}function Fn(e){var n=e.flags;if(n&2){try{for(var i,s=e.return;s!==null;){if(Q0(s)){i=s;break}s=s.return}s=null;for(var o=e.return;o!==null;){if(Xf(o)){var u=o.stateNode;s===null?s=[u]:s.push(u)}if(kf(o))break;o=o.return}var g=s;if(i==null)throw Error(r(160));switch(i.tag){case 27:var E=i.stateNode,z=Wf(e);uc(e,z,E,g);break;case 5:var Y=i.stateNode;i.flags&32&&(Zs(Y,""),i.flags&=-33);var ae=Wf(e);uc(e,ae,Y,g);break;case 3:case 4:var pe=i.stateNode.containerInfo,k=Wf(e);Zf(e,k,pe,g);break;default:throw Error(r(161))}}catch(ee){Gt(e,e.return,ee)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function hx(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;hx(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Dr=!0,n.reset(),Dr=!1),e=e.sibling}}function pr(e,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)px(n,e),n=n.sibling;else ax(n)}function px(e,n){var i=e.alternate;if(i===null)Kf(e,!1);else switch(e.tag){case 3:if(nd=ji=!1,ex(),pr(n,e),!ji&&!pc){if(e=Hi,e!==null)for(var s=0;s<e.length;s+=3){i=e[s];var o=e[s+1];tg(i,e[s+2]),i=i.ownerDocument.documentElement,i!==null&&i.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+o+")"})}e=n.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),nd=!0}Hi=null;break;case 5:pr(n,e);break;case 4:s=ji,ji=!1,pr(n,e),ji&&(pc=!0),ji=s;break;case 22:e.memoizedState===null&&(i.memoizedState!==null?Kf(e,!1):pr(n,e));break;case 30:s=ji,o=ex(),ji=!1,pr(n,e),ji&&(e.flags|=4);var u=e.memoizedProps,g=e.stateNode;n=ta(u,g),g=ta(i.memoizedProps,g);var E=na(u.default,u.update);E==="none"?n=!1:(u=i.memoizedState,i.memoizedState=null,i=e.child,kn=0,n=ed(e,i,n,g,E,u,!0),kn!==(u===null?0:u.length)&&(e.flags|=32)),(e.flags&4)!==0&&n?(Sr(e,e.memoizedProps.onUpdate),Hi=o):o!==null&&(o.push.apply(o,Hi),Hi=o),ji=(e.flags&32)!==0?!0:s;break;default:pr(n,e)}}function ki(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)rx(e,n.alternate,n),n=n.sibling}function ka(e,n){for(e=e.child;e!==null;){var i=e,s=n;switch(i.tag){case 0:case 11:case 14:case 15:ja(4,i,i.return),ka(i,s);break;case 1:Cn(i,i.return);var o=i.stateNode;typeof o.componentWillUnmount=="function"&&Z0(i,i.return,o),ka(i,s);break;case 27:(s&2)!==0&&hg(i.stateNode,i.type,i.memoizedProps);case 5:Cn(i,i.return),i.tag!==5&&i.tag!==27||Ul(i),ka(i,s);break;case 6:Ul(i);break;case 26:Cn(i,i.return),o=i.stateNode,i.memoizedState!==null||o===null||It||o.parentNode.removeChild(o),ka(i,s);break;case 22:i.memoizedState===null&&ka(i,s);break;case 30:Cn(i,i.return),ka(i,s);break;case 7:Cn(i,i.return);default:ka(i,s)}e=e.sibling}}function Ti(e,n,i){for(i=(n.subtreeFlags&8772)!==0?i:i&-2,n=n.child;n!==null;){var s=n.alternate,o=e,u=n,g=u.flags,E=(i&1)!==0;switch(u.tag){case 0:case 11:case 15:Ti(o,u,i),Dl(4,u);break;case 1:if(Ti(o,u,i),s=u,o=s.stateNode,typeof o.componentDidMount=="function")try{o.componentDidMount()}catch(ae){Gt(s,s.return,ae)}if(s=u,o=s.updateQueue,o!==null){var z=s.stateNode;try{var Y=o.shared.hiddenCallbacks;if(Y!==null)for(o.shared.hiddenCallbacks=null,o=0;o<Y.length;o++)zm(Y[o],z)}catch(ae){Gt(s,s.return,ae)}}E&&g&64&&W0(u),Fi(u,u.return);break;case 27:(i&2)!==0&&J0(u);case 5:u.tag!==5&&u.tag!==27||K0(u),Ti(o,u,i),E&&s===null&&g&4&&qf(u),Fi(u,u.return);break;case 6:K0(u);break;case 26:z=u.stateNode,u.memoizedState!==null||z===null||yn||Vd(Vl(z.ownerDocument),u.type,z),Ti(o,u,i),E&&s===null&&g&4&&qf(u),Fi(u,u.return);break;case 12:Ti(o,u,i);break;case 31:Ti(o,u,i),E&&g&4&&ux(o,u);break;case 13:Ti(o,u,i),E&&g&4&&fx(o,u);break;case 22:u.memoizedState===null&&Ti(o,u,i),Fi(u,u.return);break;case 30:Ti(o,u,i),Fi(u,u.return);break;case 7:Fi(u,u.return);default:Ti(o,u,i)}n=n.sibling}}function sd(e,n){var i=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(i=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==i&&(e!=null&&e.refCount++,i!=null&&vl(i))}function rd(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&vl(e))}function mi(e,n,i,s){var o=(i&335544064)===i;if(n.subtreeFlags&(o?10262:10256))for(n=n.child;n!==null;)mx(e,n,i,s),n=n.sibling;else o&&ix(n)}function mx(e,n,i,s){var o=(i&335544064)===i;o&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&hc(n);var u=n.flags;switch(n.tag){case 0:case 11:case 15:mi(e,n,i,s),u&2048&&Dl(9,n);break;case 1:mi(e,n,i,s);break;case 3:mi(e,n,i,s),o&&nd&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),u&2048&&(u=null,n.alternate!==null&&(u=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==u&&(n.refCount++,u!=null&&vl(u)));break;case 12:if(u&2048){mi(e,n,i,s),u=n.stateNode;try{var g=n.memoizedProps,E=g.id,z=g.onPostCommit;typeof z=="function"&&z(E,n.alternate===null?"mount":"update",u.passiveEffectDuration,-0)}catch(Y){Gt(n,n.return,Y)}}else mi(e,n,i,s);break;case 31:mi(e,n,i,s);break;case 13:mi(e,n,i,s);break;case 23:break;case 22:g=n.stateNode,E=n.alternate,n.memoizedState!==null?(o&&E!==null&&E.memoizedState===null&&hc(E),g._visibility&2?mi(e,n,i,s):Ol(e,n)):(o&&E!==null&&E.memoizedState!==null&&hc(n),g._visibility&2?mi(e,n,i,s):(g._visibility|=2,mr(e,n,i,s,(n.subtreeFlags&10256)!==0||!1))),u&2048&&sd(E,n);break;case 24:mi(e,n,i,s),u&2048&&rd(n.alternate,n);break;case 30:o&&(u=n.alternate,u!==null&&(Gi(u.child,!0),Gi(n.child,!0))),mi(e,n,i,s);break;default:mi(e,n,i,s)}}function mr(e,n,i,s,o){for(o=o&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var u=e,g=n,E=i,z=s,Y=g.flags;switch(g.tag){case 0:case 11:case 15:mr(u,g,E,z,o),Dl(8,g);break;case 23:break;case 22:var ae=g.stateNode;g.memoizedState!==null?ae._visibility&2?mr(u,g,E,z,o):Ol(u,g):(ae._visibility|=2,mr(u,g,E,z,o)),o&&Y&2048&&sd(g.alternate,g);break;case 24:mr(u,g,E,z,o),o&&Y&2048&&rd(g.alternate,g);break;default:mr(u,g,E,z,o)}n=n.sibling}}function Ol(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var i=e,s=n,o=s.flags;switch(s.tag){case 22:Ol(i,s),o&2048&&sd(s.alternate,s);break;case 24:Ol(i,s),o&2048&&rd(s.alternate,s);break;default:Ol(i,s)}n=n.sibling}}var Ds=8192;function Us(e,n,i){if(e.subtreeFlags&Ds)for(e=e.child;e!==null;)xx(e,n,i),e=e.sibling}function xx(e,n,i){switch(e.tag){case 26:Us(e,n,i),e.flags&Ds&&(e.memoizedState!==null?WS(i,Ei,e.memoizedState,e.memoizedProps):(e=e.stateNode,(n&335544128)===n&&Mg(i,e)));break;case 5:Us(e,n,i),e.flags&Ds&&(e=e.stateNode,(n&335544128)===n&&Mg(i,e));break;case 3:case 4:var s=Ei;Ei=Vl(e.stateNode.containerInfo),Us(e,n,i),Ei=s;break;case 22:e.memoizedState===null&&(s=e.alternate,s!==null&&s.memoizedState!==null?(s=Ds,Ds=16777216,Us(e,n,i),Ds=s):Us(e,n,i));break;case 30:if((e.flags&Ds)!==0&&(s=e.memoizedProps.name,s!=null&&s!=="auto")){var o=e.stateNode;o.paired=null,ei===null&&(ei=new Map),ei.set(s,o)}Us(e,n,i);break;default:Us(e,n,i)}}function gx(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function Pl(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var i=0;i<n.length;i++){var s=n[i];Sn=s,_x(s,e)}gx(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)vx(e),e=e.sibling}function vx(e){switch(e.tag){case 0:case 11:case 15:Pl(e),e.flags&2048&&ja(9,e,e.return);break;case 3:Pl(e);break;case 12:Pl(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,gc(e)):Pl(e);break;default:Pl(e)}}function gc(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var i=0;i<n.length;i++){var s=n[i];Sn=s,_x(s,e)}gx(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:ja(8,n,n.return),gc(n);break;case 22:i=n.stateNode,i._visibility&2&&(i._visibility&=-3,gc(n));break;default:gc(n)}e=e.sibling}}function _x(e,n){for(;Sn!==null;){var i=Sn;switch(i.tag){case 0:case 11:case 15:ja(8,i,n);break;case 23:case 22:if(i.memoizedState!==null&&i.memoizedState.cachePool!==null){var s=i.memoizedState.cachePool.pool;s!=null&&s.refCount++}break;case 24:vl(i.memoizedState.cache)}if(s=i.child,s!==null)s.return=i,Sn=s;else e:for(i=e;Sn!==null;){s=Sn;var o=s.sibling,u=s.return;if(ox(s),s===i){Sn=null;break e}if(o!==null){o.return=u,Sn=o;break e}Sn=u}}}var jy={getCacheForType:function(e){var n=Tn(cn),i=n.data.get(e);return i===void 0&&(i=e(),n.data.set(e,i)),i},cacheSignal:function(){return Tn(cn).controller.signal}},ky=typeof WeakMap=="function"?WeakMap:Map,zt=0,Zt=null,St=null,Et=0,Ht=0,ti=null,Xa=!1,xr=!1,ld=!1,fa=0,nn=0,qa=0,Ls=0,vc=0,ni=0,gr=0,zl=null,qn=null,od=!1,_c=0,yx=0,yc=1/0,Sc=null,Ya=null,en=0,Ai=null,Os=null,Xi=0,cd=0,ud=null,Sx=null,vr=null,_r=null,yr=null,Il=0,bc=null;function ii(){return(zt&2)!==0&&Et!==0?Et&-Et:Me.T!==null?yd():le()}function bx(){if(ni===0)if((Et&536870912)===0||yt){var e=ds;ds<<=1,(ds&3932160)===0&&(ds=262144),ni=e}else ni=536870912;return e=An.current,e!==null&&(e.flags|=32),ni}function Sr(e,n){if(n!=null){var i=e.stateNode,s=i.ref;s===null&&(s=i.ref=ng(ta(e.memoizedProps,i))),_r===null&&(_r=[]),_r.push(n.bind(null,s))}}function Yn(e,n,i){(e===Zt&&(Ht===2||Ht===9)||e.cancelPendingCommit!==null)&&(br(e,0),Wa(e,Et,ni,!1)),ms(e,i),((zt&2)===0||e!==Zt)&&(e===Zt&&((zt&2)===0&&(Ls|=i),nn===4&&Wa(e,Et,ni,!1)),qi(e))}function Mx(e,n,i){if((zt&6)!==0)throw Error(r(327));var s=!i&&(n&127)===0&&(n&e.expiredLanes)===0||Pi(e,n),o=s?Yy(e,n):dd(e,n,!0),u=s;do{if(o===0){xr&&!s&&Wa(e,n,0,!1);break}else{if(i=e.current.alternate,u&&!Xy(i)){o=dd(e,n,!1),u=!1;continue}if(o===2){if(u=n,e.errorRecoveryDisabledLanes&u)var g=0;else g=e.pendingLanes&-536870913,g=g!==0?g:g&536870912?536870912:0;if(g!==0){n=g;e:{var E=e;o=zl;var z=E.current.memoizedState.isDehydrated;if(z&&(br(E,g).flags|=256),g=dd(E,g,!1),g!==2&&g!==6){if(ld&&!z){E.errorRecoveryDisabledLanes|=u,Ls|=u,o=4;break e}u=qn,qn=o,u!==null&&(qn===null?qn=u:qn.push.apply(qn,u))}o=g}if(u=!1,o!==2)continue}}if(o===1){br(e,0),Wa(e,n,0,!0);break}e:{switch(s=e,u=o,u){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:Wa(s,n,ni,!Xa);break e;case 2:qn=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(o=_c+300-F(),10<o)){if(Wa(s,n,ni,!Xa),ps(s,0,!0)!==0)break e;Xi=n,s.timeoutHandle=Dd(Ex.bind(null,s,i,qn,Sc,od,n,ni,Ls,gr,Xa,u,"Throttled",-0,0),o);break e}Ex(s,i,qn,Sc,od,n,ni,Ls,gr,Xa,u,null,-0,0)}}break}while(!0);qi(e)}function Ex(e,n,i,s,o,u,g,E,z,Y,ae,pe,k,ee){e.timeoutHandle=-1;var De=n.subtreeFlags,ke=(u&335544064)===u;if(pe=null,(ke||De&8192||(De&16785408)===16785408)&&(pe={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:zi},ei=null,xx(n,u,pe),ke&&(De=pe,ke=e.containerInfo,ke=(ke.nodeType===9?ke:ke.ownerDocument).__reactViewTransition,ke!=null&&(De.count++,De.waitingForViewTransition=!0,De=Xl.bind(De),ke.finished.then(De,De))),De=(u&62914560)===u?_c-F():(u&4194048)===u?yx-F():0,De=ZS(pe,De),De!==null)){Xi=u,e.cancelPendingCommit=De(Ux.bind(null,e,n,u,i,s,o,g,E,z,Y,ae,pe,null,k,ee)),Wa(e,u,g,!Y);return}Ux(e,n,u,i,s,o,g,E,z,Y,ae,pe)}function Xy(e){for(var n=e;;){var i=n.tag;if((i===0||i===11||i===15)&&n.flags&16384&&(i=n.updateQueue,i!==null&&(i=i.stores,i!==null)))for(var s=0;s<i.length;s++){var o=i[s],u=o.getSnapshot;o=o.value;try{if(!Jn(u(),o))return!1}catch{return!1}}if(i=n.child,n.subtreeFlags&16384&&i!==null)i.return=n,n=i;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Wa(e,n,i,s){n=al(e,n),n&=~vc,n&=~Ls,e.suspendedLanes|=n,e.pingedLanes&=~n,s&&(e.warmLanes|=n),s=e.expirationTimes;for(var o=n;0<o;){var u=31-Pn(o),g=1<<u;s[u]=-1,o&=~g}i!==0&&_o(e,i,n)}function Mc(){return(zt&6)===0?(Bl(0),!1):!0}function fd(){if(St!==null){if(Ht===0)var e=St.return;else e=St,sa=Ss=null,_f(e),or=null,Sl=0,e=St;for(;e!==null;)Y0(e.alternate,e),e=e.return;St=null}}function br(e,n){var i=e.timeoutHandle;return i!==-1&&(e.timeoutHandle=-1,mS(i)),i=e.cancelPendingCommit,i!==null&&(e.cancelPendingCommit=null,i()),Xi=0,fd(),Zt=e,St=i=ia(e.current,null),Et=n,Ht=0,ti=null,Xa=!1,xr=Pi(e,n),ld=!1,gr=ni=vc=Ls=qa=nn=0,qn=zl=null,od=!1,fa=al(e,n),Do(),i}function Tx(e,n){dt=null,Me.H=nc,n===lr||n===Vo?(n=Um(),Ht=3):n===rf?(n=Um(),Ht=4):Ht=n===Of?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,ti=n,St===null&&(nn=1,ic(e,fi(n,e.current)))}function Ax(){var e=An.current;return e===null?!0:(Et&4194048)===Et?Un===null:(Et&62914560)===Et||(Et&536870912)!==0?e===Un:!1}function Rx(){var e=Me.H;return Me.H=nc,e===null?nc:e}function Cx(){var e=Me.A;return Me.A=jy,e}function Ec(){nn=4,Xa||(Et&4194048)!==Et&&An.current!==null||(xr=!0),(qa&134217727)===0&&(Ls&134217727)===0||Zt===null||Wa(Zt,Et,ni,!1)}function dd(e,n,i){var s=zt;zt|=2;var o=Rx(),u=Cx();(Zt!==e||Et!==n)&&(Sc=null,br(e,n)),n=!1;var g=nn;e:do try{if(Ht!==0&&St!==null){var E=St,z=ti;switch(Ht){case 8:fd(),g=6;break e;case 3:case 2:case 9:case 6:An.current===null&&(n=!0);var Y=Ht;if(Ht=0,ti=null,Mr(e,E,z,Y),i&&xr){g=0;break e}break;default:Y=Ht,Ht=0,ti=null,Mr(e,E,z,Y)}}qy(),g=nn;break}catch(ae){Tx(e,ae)}while(!0);return n&&e.shellSuspendCounter++,sa=Ss=null,zt=s,Me.H=o,Me.A=u,St===null&&(Zt=null,Et=0,Do()),g}function qy(){for(;St!==null;)wx(St)}function Yy(e,n){var i=zt;zt|=2;var s=Rx(),o=Cx();Zt!==e||Et!==n?(Sc=null,yc=F()+500,br(e,n)):xr=Pi(e,n);e:do try{if(Ht!==0&&St!==null){n=St;var u=ti;t:switch(Ht){case 1:Ht=0,ti=null,Mr(e,n,u,1);break;case 2:case 9:if(Nm(u)){Ht=0,ti=null,Nx(n);break}n=function(){Ht!==2&&Ht!==9||Zt!==e||(Ht=7),qi(e)},u.then(n,n);break e;case 3:Ht=7;break e;case 4:Ht=5;break e;case 7:Nm(u)?(Ht=0,ti=null,Nx(n)):(Ht=0,ti=null,Mr(e,n,u,7));break;case 5:var g=null;switch(St.tag){case 26:g=St.memoizedState;case 5:case 27:var E=St;if(g?Sg(g):E.stateNode.complete){Ht=0,ti=null;var z=E.sibling;if(z!==null)St=z;else{var Y=E.return;Y!==null?(St=Y,Tc(Y)):St=null}break t}}Ht=0,ti=null,Mr(e,n,u,5);break;case 6:Ht=0,ti=null,Mr(e,n,u,6);break;case 8:fd(),nn=6;break e;default:throw Error(r(462))}}Wy();break}catch(ae){Tx(e,ae)}while(!0);return sa=Ss=null,Me.H=s,Me.A=o,zt=i,St!==null?0:(Zt=null,Et=0,Do(),nn)}function Wy(){for(;St!==null&&!Fe();)wx(St)}function wx(e){var n=X0(e.alternate,e,fa);e.memoizedProps=e.pendingProps,n===null?Tc(e):St=n}function Nx(e){var n=e,i=n.alternate;switch(n.tag){case 15:case 0:n=B0(i,n,n.pendingProps,n.type,void 0,Et);break;case 11:n=B0(i,n,n.pendingProps,n.type.render,n.ref,Et);break;case 5:_f(n);var s=n;s===_n&&(yt?(Io(s),s.tag===5&&s.stateNode!=null&&(Kt=s.stateNode)):(Io(s),yt=!0));default:Y0(i,n),n=St=_m(n,fa),n=X0(i,n,fa)}e.memoizedProps=e.pendingProps,n===null?Tc(e):St=n}function Mr(e,n,i,s){sa=Ss=null,_f(n),or=null,Sl=0;var o=n.return;try{if(Py(e,o,n,i,Et)){nn=1,ic(e,fi(i,e.current)),St=null;return}}catch(u){if(o!==null)throw St=o,u;nn=1,ic(e,fi(i,e.current)),St=null;return}n.flags&32768?(yt||s===1?e=!0:xr||(Et&536870912)!==0?e=!1:(Xa=e=!0,(s===2||s===9||s===3||s===6)&&(s=An.current,s!==null&&s.tag===13&&(s.flags|=16384))),Dx(n,e)):Tc(n)}function Tc(e){var n=e;do{if((n.flags&32768)!==0){Dx(n,Xa);return}e=n.return;var i=Fy(n.alternate,n,fa);if(i!==null){St=i;return}if(n=n.sibling,n!==null){St=n;return}St=n=e}while(n!==null);nn===0&&(nn=5)}function Dx(e,n){do{var i=Hy(e.alternate,e);if(i!==null){i.flags&=32767,St=i;return}if(i=e.return,i!==null&&(i.flags|=32768,i.subtreeFlags=0,i.deletions=null),!n&&(e=e.sibling,e!==null)){St=e;return}St=e=i}while(e!==null);nn=6,St=null}function Ux(e,n,i,s,o,u,g,E,z,Y,ae,pe){e.cancelPendingCommit=null;do Ac();while(en!==0);if((zt&6)!==0)throw Error(r(327));if(n!==null){if(n===e.current)throw Error(r(177));e===Zt&&(St=Zt=null,Et=0),Os=n,Ai=e,Xi=i,ud=o,Sx=s,Zy(e,n,i,g,E,z,pe)}}function Zy(e,n,i,s,o,u,g){var E=n.lanes|n.childLanes;if(cd=E,E|=qu,Mu(e,i,E,s,o,u),_r=null,(i&335544064)===i?(yr=My(e),s=10262):(yr=null,s=10256),(n.subtreeFlags&s)!==0||(n.flags&s)!==0?(e.callbackNode=null,e.callbackPriority=0,tS(Ee,function(){return xd(),null})):(e.callbackNode=null,e.callbackPriority=0),fc=!1,s=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||s){s=Me.T,Me.T=null,o=Ge.p,Ge.p=2,u=zt,zt|=4;try{Gy(e,n,i)}finally{zt=u,Ge.p=o,Me.T=s}}en=1,fc?vr=SS(g,e.containerInfo,yr,hd,pd,Qy,md,xd,Ky):(hd(),pd(),md())}function Ky(e){if(en!==0){var n=Ai.onRecoverableError;n(e,{componentStack:null})}}function Qy(){en===3&&(en=0,px(Os,Ai),en=4)}function hd(){if(en===1){en=0;var e=Ai,n=Os,i=Xi,s=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||s){s=Me.T,Me.T=null;var o=Ge.p;Ge.p=2;var u=zt;zt|=4;try{Ll=pc=!1,dx(n,e,i),i=Cd;var g=cm(e.containerInfo),E=i.focusedElem,z=i.selectionRange;if(g!==E&&E&&E.ownerDocument&&om(E.ownerDocument.documentElement,E)){if(z!==null&&Gu(E)){var Y=z.start,ae=z.end;if(ae===void 0&&(ae=Y),"selectionStart"in E)E.selectionStart=Y,E.selectionEnd=Math.min(ae,E.value.length);else{var pe=E.ownerDocument||document,k=pe&&pe.defaultView||window;if(k.getSelection){var ee=k.getSelection(),De=E.textContent.length,ke=Math.min(z.start,De),ht=z.end===void 0?ke:Math.min(z.end,De);!ee.extend&&ke>ht&&(g=ht,ht=ke,ke=g);var q=lm(E,ke),V=lm(E,ht);if(q&&V&&(ee.rangeCount!==1||ee.anchorNode!==q.node||ee.anchorOffset!==q.offset||ee.focusNode!==V.node||ee.focusOffset!==V.offset)){var J=pe.createRange();J.setStart(q.node,q.offset),ee.removeAllRanges(),ke>ht?(ee.addRange(J),ee.extend(V.node,V.offset)):(J.setEnd(V.node,V.offset),ee.addRange(J))}}}}for(pe=[],ee=E;ee=ee.parentNode;)ee.nodeType===1&&pe.push({element:ee,left:ee.scrollLeft,top:ee.scrollTop});for(typeof E.focus=="function"&&E.focus(),E=0;E<pe.length;E++){var he=pe[E];he.element.scrollLeft=he.left,he.element.scrollTop=he.top}}Dr=!!Rd,Cd=Rd=null}finally{zt=u,Ge.p=o,Me.T=s}}e.current=n,en=2}}function pd(){if(en===2){en=0;var e=Ai,n=Os,i=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||i){i=Me.T,Me.T=null;var s=Ge.p;Ge.p=2;var o=zt;zt|=4;try{rx(e,n.alternate,n)}finally{zt=o,Ge.p=s,Me.T=i}}en=3}}function md(){if(en===4||en===3){en=0;var e=vr;vr=null,rt();var n=Ai,i=Os,s=Xi,o=Sx,u=(s&335544064)===s?10262:10256;if((i.subtreeFlags&u)!==0||(i.flags&u)!==0?en=5:(en=0,Os=Ai=null,Lx(n,n.pendingLanes)),u=n.pendingLanes,u===0&&(Ya=null),se(s),i=i.stateNode,Jt&&typeof Jt.onCommitFiberRoot=="function")try{Jt.onCommitFiberRoot(Ct,i,void 0,(i.current.flags&128)===128)}catch{}if(o!==null){i=Me.T,u=Ge.p,Ge.p=2,Me.T=null;try{for(var g=n.onRecoverableError,E=0;E<o.length;E++){var z=o[E];g(z.value,{componentStack:z.stack})}}finally{Me.T=i,Ge.p=u}}if(o=_r,g=yr,yr=null,o!==null&&(_r=null,g===null&&(g=[]),e!==null))for(z=0;z<o.length;z++)i=(0,o[z])(g),i!==void 0&&e.finished.finally(i);(Xi&3)!==0&&Ac(),qi(n),u=n.pendingLanes,(s&261930)!==0&&(u&42)!==0?n===bc?Il++:(Il=0,bc=n):(Il=0,bc=null),Bl(0)}}function Lx(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,vl(n)))}function Ac(){return vr!==null&&(vr.skipTransition(),vr=null),hd(),pd(),md(),xd()}function xd(){if(en!==5)return!1;var e=Ai,n=cd;cd=0;var i=se(Xi),s=Me.T,o=Ge.p;try{Ge.p=32>i?32:i,Me.T=null,i=ud,ud=null;var u=Ai,g=Xi;if(en=0,Os=Ai=null,Xi=0,(zt&6)!==0)throw Error(r(331));var E=zt;if(zt|=4,vx(u.current),mx(u,u.current,g,i),zt=E,Bl(0,!1),Jt&&typeof Jt.onPostCommitFiberRoot=="function")try{Jt.onPostCommitFiberRoot(Ct,u)}catch{}return!0}finally{Ge.p=o,Me.T=s,Lx(e,n)}}function Ox(e,n,i){n=fi(i,n),n=Lf(e.stateNode,n,2),e=Fa(e,n,2),e!==null&&(ms(e,2),qi(e))}function Gt(e,n,i){if(e.tag===3)Ox(e,e,i);else for(;n!==null;){if(n.tag===3){Ox(n,e,i);break}else if(n.tag===1){var s=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(Ya===null||!Ya.has(s))){e=fi(i,e),i=N0(2),s=Fa(n,i,2),s!==null&&(D0(i,s,n,e),ms(s,2),qi(s));break}}n=n.return}}function gd(e,n,i){var s=e.pingCache;if(s===null){s=e.pingCache=new ky;var o=new Set;s.set(n,o)}else o=s.get(n),o===void 0&&(o=new Set,s.set(n,o));o.has(i)||(ld=!0,o.add(i),e=Jy.bind(null,e,n,i),n.then(e,e))}function Jy(e,n,i){var s=e.pingCache;s!==null&&s.delete(n),e.pingedLanes|=e.suspendedLanes&i,e.warmLanes&=~i,Zt===e&&(Et&i)===i&&((nn===4||nn===3&&(Et&62914560)===Et&&300>F()-_c)&&(zt&2)===0?br(e,0):vc|=i,gr===Et&&(gr=0)),qi(e)}function Px(e,n){n===0&&(n=vo()),e=vs(e,n),e!==null&&(ms(e,n),qi(e))}function $y(e){var n=e.memoizedState,i=0;n!==null&&(i=n.retryLane),Px(e,i)}function eS(e,n){var i=0;switch(e.tag){case 31:case 13:var s=e.stateNode,o=e.memoizedState;o!==null&&(i=o.retryLane);break;case 19:s=e.stateNode;break;case 22:s=e.stateNode._retryCache;break;default:throw Error(r(314))}s!==null&&s.delete(n),Px(e,i)}function tS(e,n){return tt(e,n)}var Er=null,Tr=null,vd=!1,Rc=!1,_d=!1,Za=0;function qi(e){e!==Tr&&e.next===null&&(Tr===null?Er=Tr=e:Tr=Tr.next=e),Rc=!0,vd||(vd=!0,iS())}function Bl(e,n){if(!_d&&Rc){_d=!0;do for(var i=!1,s=Er;s!==null;){if(e!==0){var o=s.pendingLanes;if(o===0)var u=0;else{var g=s.suspendedLanes,E=s.pingedLanes;u=(1<<31-Pn(42|e)+1)-1,u&=o&~(g&~E),u=u&201326741?u&201326741|1:u?u|2:0}u!==0&&(i=!0,Fx(s,u))}else u=Et,u=ps(s,s===Zt?u:0,s.cancelPendingCommit!==null||s.timeoutHandle!==-1),(u&3)===0||Pi(s,u)||(i=!0,Fx(s,u));s=s.next}while(i);_d=!1}}function nS(){zx()}function zx(){Rc=vd=!1;var e=0;Za!==0&&pS()&&(e=Za);for(var n=F(),i=null,s=Er;s!==null;){var o=s.next,u=Ix(s,n);u===0?(s.next=null,i===null?Er=o:i.next=o,o===null&&(Tr=i)):(i=s,(e!==0||(u&3)!==0)&&(Rc=!0)),s=o}en!==0&&en!==5||Bl(e),Za!==0&&(Za=0)}function Ix(e,n){for(var i=e.suspendedLanes,s=e.pingedLanes,o=e.expirationTimes,u=e.pendingLanes&-62914561;0<u;){var g=31-Pn(u),E=1<<g,z=o[g];z===-1?((E&i)===0||(E&s)!==0)&&(o[g]=go(E,n)):z<=n&&(e.expiredLanes|=E),u&=~E}if(n=Zt,i=Et,i=ps(e,e===n?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),s=e.callbackNode,i===0||e===n&&(Ht===2||Ht===9)||e.cancelPendingCommit!==null)return s!==null&&s!==null&&$e(s),e.callbackNode=null,e.callbackPriority=0;if((i&3)===0||Pi(e,i)){if(n=i&-i,n===e.callbackPriority)return n;switch(s!==null&&$e(s),se(i)){case 2:case 8:i=Ne;break;case 32:i=Ee;break;case 268435456:i=je;break;default:i=Ee}return s=Bx.bind(null,e),i=tt(i,s),e.callbackPriority=n,e.callbackNode=i,n}return s!==null&&s!==null&&$e(s),e.callbackPriority=2,e.callbackNode=null,2}function Bx(e,n){if(en!==0&&en!==5)return e.callbackNode=null,e.callbackPriority=0,null;var i=e.callbackNode;if(Ac()&&e.callbackNode!==i)return null;var s=Et;return s=ps(e,e===Zt?s:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),s===0?null:(Mx(e,s,n),Ix(e,F()),e.callbackNode!=null&&e.callbackNode===i?Bx.bind(null,e):null)}function Fx(e,n){if(Ac())return null;Mx(e,n,!0)}function iS(){xS(function(){(zt&6)!==0?tt(we,nS):zx()})}function yd(){if(Za===0){var e=Es;e===0&&(e=Ca,Ca<<=1,(Ca&261888)===0&&(Ca=256)),Za=e}return Za}function Hx(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Mo(e)}function aS(e,n,i,s,o){if(n==="submit"&&i&&i.stateNode===o){var u=Hx((o[Oe]||null).action),g=s.submitter;g&&(n=(n=g[Oe]||null)?Hx(n.formAction):g.getAttribute("formAction"),n!==null&&(u=n,g=null));var E=new Ro("action","action",null,s,o);e.push({event:E,listeners:[{instance:null,listener:function(){if(s.defaultPrevented){if(Za!==0){var z=new FormData(o,g);Cf(i,{pending:!0,data:z,method:o.method,action:u},null,z)}}else typeof u=="function"&&(E.preventDefault(),z=new FormData(o,g),Cf(i,{pending:!0,data:z,method:o.method,action:u},u,z))},currentTarget:o}]})}}for(var Sd=0;Sd<Xu.length;Sd++){var bd=Xu[Sd],sS=bd.toLowerCase(),rS=bd[0].toUpperCase()+bd.slice(1);bi(sS,"on"+rS)}bi(dm,"onAnimationEnd"),bi(hm,"onAnimationIteration"),bi(pm,"onAnimationStart"),bi("dblclick","onDoubleClick"),bi("focusin","onFocus"),bi("focusout","onBlur"),bi(my,"onTransitionRun"),bi(xy,"onTransitionStart"),bi(gy,"onTransitionCancel"),bi(mm,"onTransitionEnd"),an("onMouseEnter",["mouseout","mouseover"]),an("onMouseLeave",["mouseout","mouseover"]),an("onPointerEnter",["pointerout","pointerover"]),an("onPointerLeave",["pointerout","pointerover"]),Pt("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Pt("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Pt("onBeforeInput",["compositionend","keypress","textInput","paste"]),Pt("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Pt("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Pt("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Fl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),lS=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Fl));function Gx(e,n){n=(n&4)!==0;for(var i=0;i<e.length;i++){var s=e[i],o=s.event;s=s.listeners;e:{var u=void 0;if(n)for(var g=s.length-1;0<=g;g--){var E=s[g],z=E.instance,Y=E.currentTarget;if(E=E.listener,z!==u&&o.isPropagationStopped())break e;u=E,o.currentTarget=Y;try{u(o)}catch(ae){No(ae)}o.currentTarget=null,u=z}else for(g=0;g<s.length;g++){if(E=s[g],z=E.instance,Y=E.currentTarget,E=E.listener,z!==u&&o.isPropagationStopped())break e;u=E,o.currentTarget=Y;try{u(o)}catch(ae){No(ae)}o.currentTarget=null,u=z}}}}function bt(e,n){var i=n[nt];i===void 0&&(i=n[nt]=new Set);var s=e+"__bubble";i.has(s)||(Vx(n,e,2,!1),i.add(s))}function Md(e,n,i){var s=0;n&&(s|=4),Vx(i,e,s,n)}var Cc="_reactListening"+Math.random().toString(36).slice(2);function Ed(e){if(!e[Cc]){e[Cc]=!0,Dn.forEach(function(i){i!=="selectionchange"&&(lS.has(i)||Md(i,!1,e),Md(i,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[Cc]||(n[Cc]=!0,Md("selectionchange",!1,n))}}function Vx(e,n,i,s){switch(Dg(n)){case 2:var o=$S;break;case 8:o=eb;break;default:o=kd}i=o.bind(null,n,i,e),o=void 0,!Du||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(o=!0),s?o!==void 0?e.addEventListener(n,i,{capture:!0,passive:o}):e.addEventListener(n,i,!0):o!==void 0?e.addEventListener(n,i,{passive:o}):e.addEventListener(n,i,!1)}function Td(e,n,i,s,o){var u=s;if((n&1)===0&&(n&2)===0&&s!==null)e:for(;;){if(s===null)return;var g=s.tag;if(g===3||g===4){var E=s.stateNode.containerInfo;if(E===o)break;if(g===4)for(g=s.return;g!==null;){var z=g.tag;if((z===3||z===4)&&g.stateNode.containerInfo===o)return;g=g.return}for(;E!==null;){if(g=Rt(E),g===null)return;if(z=g.tag,z===5||z===6||z===26||z===27){s=u=g;continue e}E=E.parentNode}}s=s.return}Vp(function(){var Y=u,ae=wu(i),pe=[];e:{var k=xm.get(e);if(k!==void 0){var ee=Ro,De=e;switch(e){case"keypress":if(To(i)===0)break e;case"keydown":case"keyup":ee=X_;break;case"focusin":De="focus",ee=Pu;break;case"focusout":De="blur",ee=Pu;break;case"beforeblur":case"afterblur":ee=Pu;break;case"click":if(i.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ee=Xp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ee=L_;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ee=K_;break;case dm:case hm:case pm:ee=z_;break;case mm:ee=J_;break;case"scroll":case"scrollend":ee=D_;break;case"wheel":ee=ey;break;case"copy":case"cut":case"paste":ee=B_;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ee=Yp;break;case"submit":ee=W_;break;case"toggle":case"beforetoggle":ee=ny}var ke=(n&4)!==0,ht=!ke&&(e==="scroll"||e==="scrollend"),q=ke?k!==null?k+"Capture":null:k;ke=[];for(var V=Y,J;V!==null;){var he=V;if(J=he.stateNode,he=he.tag,he!==5&&he!==26&&he!==27||J===null||q===null||(he=ll(V,q),he!=null&&ke.push(Hl(V,he,J))),ht)break;V=V.return}0<ke.length&&(k=new ee(k,De,null,i,ae),pe.push({event:k,listeners:ke}))}}if((n&7)===0){e:{if(ee=e==="mouseover"||e==="pointerover",k=e==="mouseout"||e==="pointerout",ee&&i!==Cu&&(De=i.relatedTarget||i.fromElement)&&(Rt(De)||De[Ie]))break e;(k||ee)&&(De=ae.window===ae?ae:(ee=ae.ownerDocument)?ee.defaultView||ee.parentWindow:window,k?(ee=i.relatedTarget||i.toElement,k=Y,ee=ee?Rt(ee):null,ee!==null&&(ht=f(ee),ke=ee.tag,ee!==ht||ke!==5&&ke!==27&&ke!==6)&&(ee=null)):(k=null,ee=Y),k!==ee&&(ke=Xp,he="onMouseLeave",q="onMouseEnter",V="mouse",(e==="pointerout"||e==="pointerover")&&(ke=Yp,he="onPointerLeave",q="onPointerEnter",V="pointer"),ht=k==null?De:Ft(k),J=ee==null?De:Ft(ee),De=new ke(he,V+"leave",k,i,ae),De.target=ht,De.relatedTarget=J,he=null,Rt(ae)===Y&&(ke=new ke(q,V+"enter",ee,i,ae),ke.target=J,ke.relatedTarget=ht,he=ke),ht=he,ke=k&&ee?P(k,ee,oS):null,k!==null&&jx(pe,De,k,ke,!1),ee!==null&&ht!==null&&jx(pe,ht,ee,ke,!0)))}e:{if(k=Y?Ft(Y):window,ee=k.nodeName&&k.nodeName.toLowerCase(),ee==="select"||ee==="input"&&k.type==="file")var He=tm;else if($p(k))if(nm)He=dy;else{He=uy;var Tt=cy}else ee=k.nodeName,!ee||ee.toLowerCase()!=="input"||k.type!=="checkbox"&&k.type!=="radio"?Y&&Ru(Y.elementType)&&(He=tm):He=fy;if(He&&(He=He(e,Y))){em(pe,He,i,ae);break e}Tt&&Tt(e,k,Y)}switch(Tt=Y?Ft(Y):window,e){case"focusin":($p(Tt)||Tt.contentEditable==="true")&&($s=Tt,Vu=Y,ml=null);break;case"focusout":ml=Vu=$s=null;break;case"mousedown":ju=!0;break;case"contextmenu":case"mouseup":case"dragend":ju=!1,um(pe,i,ae);break;case"selectionchange":if(py)break;case"keydown":case"keyup":um(pe,i,ae)}var Ze;if(Iu)e:{switch(e){case"compositionstart":var it="onCompositionStart";break e;case"compositionend":it="onCompositionEnd";break e;case"compositionupdate":it="onCompositionUpdate";break e}it=void 0}else Js?Qp(e,i)&&(it="onCompositionEnd"):e==="keydown"&&i.keyCode===229&&(it="onCompositionStart");it&&(Wp&&i.locale!=="ko"&&(Js||it!=="onCompositionStart"?it==="onCompositionEnd"&&Js&&(Ze=jp()):(Na=ae,Uu="value"in Na?Na.value:Na.textContent,Js=!0)),Tt=wc(Y,it),0<Tt.length&&(it=new qp(it,e,null,i,ae),pe.push({event:it,listeners:Tt}),Ze?it.data=Ze:(Ze=Jp(i),Ze!==null&&(it.data=Ze)))),(Ze=ay?sy(e,i):ry(e,i))&&(it=wc(Y,"onBeforeInput"),0<it.length&&(Tt=new qp("onBeforeInput","beforeinput",null,i,ae),pe.push({event:Tt,listeners:it}),Tt.data=Ze)),aS(pe,e,Y,i,ae)}Gx(pe,n)})}function Hl(e,n,i){return{instance:e,listener:n,currentTarget:i}}function wc(e,n){for(var i=n+"Capture",s=[];e!==null;){var o=e,u=o.stateNode;if(o=o.tag,o!==5&&o!==26&&o!==27||u===null||(o=ll(e,i),o!=null&&s.unshift(Hl(e,o,u)),o=ll(e,n),o!=null&&s.push(Hl(e,o,u))),e.tag===3)return s;e=e.return}return[]}function oS(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function jx(e,n,i,s,o){for(var u=n._reactName,g=[];i!==null&&i!==s;){var E=i,z=E.alternate,Y=E.stateNode;if(E=E.tag,z!==null&&z===s)break;E!==5&&E!==26&&E!==27||Y===null||(z=Y,o?(Y=ll(i,u),Y!=null&&g.unshift(Hl(i,Y,z))):o||(Y=ll(i,u),Y!=null&&g.push(Hl(i,Y,z)))),i=i.return}g.length!==0&&e.push({event:n,listeners:g})}var cS=/\r\n?/g,uS=/\u0000|\uFFFD/g;function kx(e){return(typeof e=="string"?e:""+e).replace(cS,`
`).replace(uS,"")}function Xx(e,n){return n=kx(n),kx(e)===n}function Vt(e,n,i,s,o,u){switch(i){case"children":if(typeof s=="string")n==="body"||n==="textarea"&&s===""||Zs(e,s);else if(typeof s=="number"||typeof s=="bigint")n!=="body"&&Zs(e,""+s);else return;break;case"className":bo(e,"class",s);break;case"tabIndex":bo(e,"tabindex",s);break;case"dir":case"role":case"viewBox":case"width":case"height":bo(e,i,s);break;case"style":Hp(e,s,u);return;case"data":if(n!=="object"){bo(e,"data",s);break}case"src":case"href":if(s===""&&(n!=="a"||i!=="href")){e.removeAttribute(i);break}if(s==null||typeof s=="function"||typeof s=="symbol"||typeof s=="boolean"){e.removeAttribute(i);break}s=Mo(s),e.setAttribute(i,s);break;case"action":case"formAction":if(typeof s=="function"){e.setAttribute(i,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof u=="function"&&(i==="formAction"?(n!=="input"&&Vt(e,n,"name",o.name,o,null),Vt(e,n,"formEncType",o.formEncType,o,null),Vt(e,n,"formMethod",o.formMethod,o,null),Vt(e,n,"formTarget",o.formTarget,o,null)):(Vt(e,n,"encType",o.encType,o,null),Vt(e,n,"method",o.method,o,null),Vt(e,n,"target",o.target,o,null)));if(s==null||typeof s=="symbol"||typeof s=="boolean"){e.removeAttribute(i);break}s=Mo(s),e.setAttribute(i,s);break;case"onClick":s!=null&&(e.onclick=zi);return;case"onScroll":s!=null&&bt("scroll",e);return;case"onScrollEnd":s!=null&&bt("scrollend",e);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(i=s.__html,i!=null){if(o.children!=null)throw Error(r(60));u?.__html!==i&&(e.innerHTML=i)}}break;case"multiple":e.multiple=s&&typeof s!="function"&&typeof s!="symbol";break;case"muted":e.muted=s&&typeof s!="function"&&typeof s!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(s==null||typeof s=="function"||typeof s=="boolean"||typeof s=="symbol"){e.removeAttribute("xlink:href");break}i=Mo(s),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",i);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":s!=null&&typeof s!="function"&&typeof s!="symbol"?e.setAttribute(i,s):e.removeAttribute(i);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":s&&typeof s!="function"&&typeof s!="symbol"?e.setAttribute(i,""):e.removeAttribute(i);break;case"capture":case"download":s===!0?e.setAttribute(i,""):s!==!1&&s!=null&&typeof s!="function"&&typeof s!="symbol"?e.setAttribute(i,s):e.removeAttribute(i);break;case"cols":case"rows":case"size":case"span":s!=null&&typeof s!="function"&&typeof s!="symbol"&&!isNaN(s)&&1<=s?e.setAttribute(i,s):e.removeAttribute(i);break;case"rowSpan":case"start":s==null||typeof s=="function"||typeof s=="symbol"||isNaN(s)?e.removeAttribute(i):e.setAttribute(i,s);break;case"popover":bt("beforetoggle",e),bt("toggle",e),So(e,"popover",s);break;case"xlinkActuate":$i(e,"http://www.w3.org/1999/xlink","xlink:actuate",s);break;case"xlinkArcrole":$i(e,"http://www.w3.org/1999/xlink","xlink:arcrole",s);break;case"xlinkRole":$i(e,"http://www.w3.org/1999/xlink","xlink:role",s);break;case"xlinkShow":$i(e,"http://www.w3.org/1999/xlink","xlink:show",s);break;case"xlinkTitle":$i(e,"http://www.w3.org/1999/xlink","xlink:title",s);break;case"xlinkType":$i(e,"http://www.w3.org/1999/xlink","xlink:type",s);break;case"xmlBase":$i(e,"http://www.w3.org/XML/1998/namespace","xml:base",s);break;case"xmlLang":$i(e,"http://www.w3.org/XML/1998/namespace","xml:lang",s);break;case"xmlSpace":$i(e,"http://www.w3.org/XML/1998/namespace","xml:space",s);break;case"is":So(e,"is",s);break;case"innerText":case"textContent":return;default:if(!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")i=w_.get(i)||i,So(e,i,s);else return}xt=!0}function Ad(e,n,i,s,o,u){switch(i){case"style":Hp(e,s,u);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(i=s.__html,i!=null){if(o.children!=null)throw Error(r(60));u?.__html!==i&&(e.innerHTML=i)}}break;case"children":if(typeof s=="string")Zs(e,s);else if(typeof s=="number"||typeof s=="bigint")Zs(e,""+s);else return;break;case"onScroll":s!=null&&bt("scroll",e);return;case"onScrollEnd":s!=null&&bt("scrollend",e);return;case"onClick":s!=null&&(e.onclick=zi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!wa.hasOwnProperty(i))e:{if(i[0]==="o"&&i[1]==="n"&&(o=i.endsWith("Capture"),u=i.slice(2,o?i.length-7:void 0),n=e[Oe]||null,n=n!=null?n[i]:null,typeof n=="function"&&e.removeEventListener(u,n,o),typeof s=="function")){typeof n!="function"&&n!==null&&(i in e?e[i]=null:e.hasAttribute(i)&&e.removeAttribute(i)),e.addEventListener(u,s,o);break e}xt=!0,i in e?e[i]=s:s===!0?e.setAttribute(i,""):So(e,i,s)}return}xt=!0}function wn(e,n,i){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":bt("error",e),bt("load",e);var s=!1,o=!1,u;for(u in i)if(i.hasOwnProperty(u)){var g=i[u];if(g!=null)switch(u){case"src":s=!0;break;case"srcSet":o=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Vt(e,n,u,g,i,null)}}o&&Vt(e,n,"srcSet",i.srcSet,i,null),s&&Vt(e,n,"src",i.src,i,null);return;case"input":bt("invalid",e);var E=u=g=o=null,z=null,Y=null;for(s in i)if(i.hasOwnProperty(s)){var ae=i[s];if(ae!=null)switch(s){case"name":o=ae;break;case"type":g=ae;break;case"checked":z=ae;break;case"defaultChecked":Y=ae;break;case"value":u=ae;break;case"defaultValue":E=ae;break;case"children":case"dangerouslySetInnerHTML":if(ae!=null)throw Error(r(137,n));break;default:Vt(e,n,s,ae,i,null)}}zp(e,u,E,z,Y,g,o,!1);return;case"select":bt("invalid",e),s=g=u=null;for(o in i)if(i.hasOwnProperty(o)&&(E=i[o],E!=null))switch(o){case"value":u=E;break;case"defaultValue":g=E;break;case"multiple":s=E;default:Vt(e,n,o,E,i,null)}n=u,i=g,e.multiple=!!s,n!=null?Ws(e,!!s,n,!1):i!=null&&Ws(e,!!s,i,!0);return;case"textarea":bt("invalid",e),u=o=s=null;for(g in i)if(i.hasOwnProperty(g)&&(E=i[g],E!=null))switch(g){case"value":s=E;break;case"defaultValue":o=E;break;case"children":u=E;break;case"dangerouslySetInnerHTML":if(E!=null)throw Error(r(91));break;default:Vt(e,n,g,E,i,null)}Bp(e,s,o,u);return;case"option":for(z in i)i.hasOwnProperty(z)&&(s=i[z],s!=null)&&(z==="selected"?e.selected=s&&typeof s!="function"&&typeof s!="symbol":Vt(e,n,z,s,i,null));return;case"dialog":bt("beforetoggle",e),bt("toggle",e),bt("cancel",e),bt("close",e);break;case"iframe":case"object":bt("load",e);break;case"video":case"audio":for(s=0;s<Fl.length;s++)bt(Fl[s],e);break;case"image":bt("error",e),bt("load",e);break;case"details":bt("toggle",e);break;case"embed":case"source":case"link":bt("error",e),bt("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(Y in i)if(i.hasOwnProperty(Y)&&(s=i[Y],s!=null))switch(Y){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Vt(e,n,Y,s,i,null)}return;default:if(Ru(n)){for(ae in i)i.hasOwnProperty(ae)&&(s=i[ae],s!==void 0&&Ad(e,n,ae,s,i,void 0));return}}for(E in i)i.hasOwnProperty(E)&&(s=i[E],s!=null&&Vt(e,n,E,s,i,null))}var fS={};function dS(e,n,i,s){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var o=null,u=null,g=null,E=null,z=null,Y=null,ae=null;for(ee in i){var pe=i[ee];if(i.hasOwnProperty(ee)&&pe!=null)switch(ee){case"checked":break;case"value":break;case"defaultValue":z=pe;default:s.hasOwnProperty(ee)||Vt(e,n,ee,null,s,pe)}}for(var k in s){var ee=s[k];if(pe=i[k],s.hasOwnProperty(k)&&(ee!=null||pe!=null))switch(k){case"type":ee!==pe&&(xt=!0),u=ee;break;case"name":ee!==pe&&(xt=!0),o=ee;break;case"checked":ee!==pe&&(xt=!0),Y=ee;break;case"defaultChecked":ee!==pe&&(xt=!0),ae=ee;break;case"value":ee!==pe&&(xt=!0),g=ee;break;case"defaultValue":ee!==pe&&(xt=!0),E=ee;break;case"children":case"dangerouslySetInnerHTML":if(ee!=null)throw Error(r(137,n));break;default:ee!==pe&&Vt(e,n,k,ee,s,pe)}}Tu(e,g,E,z,Y,ae,u,o);return;case"select":ee=g=E=k=null;for(u in i)if(z=i[u],i.hasOwnProperty(u)&&z!=null)switch(u){case"value":break;case"multiple":ee=z;default:s.hasOwnProperty(u)||Vt(e,n,u,null,s,z)}for(o in s)if(u=s[o],z=i[o],s.hasOwnProperty(o)&&(u!=null||z!=null))switch(o){case"value":u!==z&&(xt=!0),k=u;break;case"defaultValue":u!==z&&(xt=!0),E=u;break;case"multiple":u!==z&&(xt=!0),g=u;default:u!==z&&Vt(e,n,o,u,s,z)}n=E,i=g,s=ee,k!=null?Ws(e,!!i,k,!1):!!s!=!!i&&(n!=null?Ws(e,!!i,n,!0):Ws(e,!!i,i?[]:"",!1));return;case"textarea":ee=k=null;for(E in i)if(o=i[E],i.hasOwnProperty(E)&&o!=null&&!s.hasOwnProperty(E))switch(E){case"value":break;case"children":break;default:Vt(e,n,E,null,s,o)}for(g in s)if(o=s[g],u=i[g],s.hasOwnProperty(g)&&(o!=null||u!=null))switch(g){case"value":o!==u&&(xt=!0),k=o;break;case"defaultValue":o!==u&&(xt=!0),ee=o;break;case"children":break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(r(91));break;default:o!==u&&Vt(e,n,g,o,s,u)}Ip(e,k,ee);return;case"option":for(var De in i)k=i[De],i.hasOwnProperty(De)&&k!=null&&!s.hasOwnProperty(De)&&(De==="selected"?e.selected=!1:Vt(e,n,De,null,s,k));for(z in s)k=s[z],ee=i[z],s.hasOwnProperty(z)&&k!==ee&&(k!=null||ee!=null)&&(z==="selected"?(k!==ee&&(xt=!0),e.selected=k&&typeof k!="function"&&typeof k!="symbol"):Vt(e,n,z,k,s,ee));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var ke in i)k=i[ke],i.hasOwnProperty(ke)&&k!=null&&!s.hasOwnProperty(ke)&&Vt(e,n,ke,null,s,k);for(Y in s)if(k=s[Y],ee=i[Y],s.hasOwnProperty(Y)&&k!==ee&&(k!=null||ee!=null))switch(Y){case"children":case"dangerouslySetInnerHTML":if(k!=null)throw Error(r(137,n));break;default:Vt(e,n,Y,k,s,ee)}return;default:if(Ru(n)){for(var ht in i)k=i[ht],i.hasOwnProperty(ht)&&k!==void 0&&!s.hasOwnProperty(ht)&&Ad(e,n,ht,void 0,s,k);for(ae in s)k=s[ae],ee=i[ae],!s.hasOwnProperty(ae)||k===ee||k===void 0&&ee===void 0||Ad(e,n,ae,k,s,ee);return}}for(var q in i)k=i[q],i.hasOwnProperty(q)&&k!=null&&!s.hasOwnProperty(q)&&Vt(e,n,q,null,s,k);for(pe in s)k=s[pe],ee=i[pe],!s.hasOwnProperty(pe)||k===ee||k==null&&ee==null||Vt(e,n,pe,k,s,ee)}function qx(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function hS(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,i=performance.getEntriesByType("resource"),s=0;s<i.length;s++){var o=i[s],u=o.transferSize,g=o.initiatorType,E=o.duration;if(u&&E&&qx(g)){for(g=0,E=o.responseEnd,s+=1;s<i.length;s++){var z=i[s],Y=z.startTime;if(Y>E)break;var ae=z.transferSize,pe=z.initiatorType;ae&&qx(pe)&&(z=z.responseEnd,g+=ae*(z<E?1:(E-Y)/(z-Y)))}if(--s,n+=8*(u+g)/(o.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Rd=null,Cd=null;function Gl(e){return e.nodeType===9?e:e.ownerDocument}function Yx(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Wx(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function Zx(e,n,i,s){return i=Gl(i).createElement(e),i[Ae]=s,i[Oe]=n,wn(i,e,n),Lt(i),i}function wd(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Nd=null;function pS(){var e=window.event;return e&&e.type==="popstate"?e===Nd?!1:(Nd=e,!0):(Nd=null,!1)}var Dd=typeof setTimeout=="function"?setTimeout:void 0,mS=typeof clearTimeout=="function"?clearTimeout:void 0,Kx=typeof Promise=="function"?Promise:void 0,Qx=typeof requestAnimationFrame=="function"?requestAnimationFrame:Dd,xS=typeof queueMicrotask=="function"?queueMicrotask:typeof Kx<"u"?function(e){return Kx.resolve(null).then(e).catch(gS)}:Dd;function gS(e){setTimeout(function(){throw e})}function Ka(e){return e==="head"}function Jx(e,n){var i=n,s=0;do{var o=i.nextSibling;if(e.removeChild(i),o&&o.nodeType===8)if(i=o.data,i==="/$"||i==="/&"){if(s===0){e.removeChild(o),Ur(n);return}s--}else if(i==="$"||i==="$?"||i==="$~"||i==="$!"||i==="&")s++;else if(i==="html")Fd(e.ownerDocument.documentElement);else if(i==="head"){i=e.ownerDocument.head,Fd(i);for(var u=i.firstChild;u;){var g=u.nextSibling,E=u.nodeName;u[wt]||E==="SCRIPT"||E==="STYLE"||E==="LINK"&&u.rel.toLowerCase()==="stylesheet"||i.removeChild(u),u=g}}else i==="body"&&Fd(e.ownerDocument.body);i=o}while(i);Ur(n)}function $x(e,n){var i=e;e=0;do{var s=i.nextSibling;if(i.nodeType===1?n?(i._stashedDisplay=i.style.display,i.style.display="none"):(i.style.display=i._stashedDisplay||"",i.getAttribute("style")===""&&i.removeAttribute("style")):i.nodeType===3&&(n?(i._stashedText=i.nodeValue,i.nodeValue=""):i.nodeValue=i._stashedText||""),s&&s.nodeType===8)if(i=s.data,i==="/$"){if(e===0)break;e--}else i!=="$"&&i!=="$?"&&i!=="$~"&&i!=="$!"||e++;i=s}while(i)}function eg(e,n,i){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,e.style.viewTransitionName=n,i!=null&&(e.style.viewTransitionClass=i),i=getComputedStyle(e),i.display==="inline"){if(n=e.getClientRects(),n.length===1)var s=1;else for(var o=s=0;o<n.length;o++){var u=n[o];0<u.width&&0<u.height&&s++}s===1&&(e=e.style,e.display=n.length===1?"inline-block":"block",e.marginTop="-"+i.paddingTop,e.marginBottom="-"+i.paddingBottom)}}function tg(e,n){e=e.style,n=n.style;var i=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;e.viewTransitionName=i==null||typeof i=="boolean"?"":(""+i).trim(),i=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,e.viewTransitionClass=i==null||typeof i=="boolean"?"":(""+i).trim(),e.display==="inline-block"&&(n==null?e.display=e.margin="":(i=n.display,e.display=i==null||typeof i=="boolean"?"":i,i=n.margin,i!=null?e.margin=i:(i=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],e.marginTop=i==null||typeof i=="boolean"?"":i,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],e.marginBottom=n==null||typeof n=="boolean"?"":n)))}function vS(e,n,i){return i=i.ownerDocument.defaultView,{rect:e,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=i.innerHeight&&e.left<=i.innerWidth}}function Ud(e){var n=e.getBoundingClientRect(),i=getComputedStyle(e);return vS(n,i,e)}function _S(e){return e.documentElement.clientHeight}function yS(e){this.addEventListener("load",e),this.addEventListener("error",e)}function SS(e,n,i,s,o,u,g,E,z){var Y=n.nodeType===9?n:n.ownerDocument;try{var ae=Y.startViewTransition({update:function(){var k=Y.defaultView,ee=k.navigation&&k.navigation.transition,De=Y.fonts.status;s();var ke=[];if(De==="loaded"&&(_S(Y),Y.fonts.status==="loading"&&ke.push(Y.fonts.ready)),De=ke.length,e!==null)for(var ht=e.suspenseyImages,q=0,V=0;V<ht.length;V++){var J=ht[V];if(!J.complete){var he=J.getBoundingClientRect();if(0<he.bottom&&0<he.right&&he.top<k.innerHeight&&he.left<k.innerWidth){if(q+=bg(J),q>Uc){ke.length=De;break}J=new Promise(yS.bind(J)),ke.push(J)}}}if(0<ke.length)return k=Promise.race([Promise.all(ke),new Promise(function(He){return setTimeout(He,500)})]).then(o,o),(ee?Promise.allSettled([ee.finished,k]):k).then(u,u);if(o(),ee)return ee.finished.then(u,u);u()},types:i});Y.__reactViewTransition=ae;var pe=[];return ae.ready.then(function(){for(var k=Y.documentElement.getAnimations({subtree:!0}),ee=0;ee<k.length;ee++){var De=k[ee],ke=De.effect,ht=ke.pseudoElement;if(ht!=null&&ht.startsWith("::view-transition")){pe.push(De),De=ke.getKeyframes();for(var q=ht=void 0,V=!0,J=0;J<De.length;J++){var he=De[J],He=he.width;if(ht===void 0)ht=He;else if(ht!==He){V=!1;break}if(He=he.height,q===void 0)q=He;else if(q!==He){V=!1;break}delete he.width,delete he.height,he.transform==="none"&&delete he.transform}V&&ht!==void 0&&q!==void 0&&(ke.setKeyframes(De),V=getComputedStyle(ke.target,ke.pseudoElement),V.width!==ht||V.height!==q)&&(V=De[0],V.width=ht,V.height=q,V=De[De.length-1],V.width=ht,V.height=q,ke.setKeyframes(De))}}g()},function(k){Y.__reactViewTransition===ae&&(Y.__reactViewTransition=null);try{typeof k=="object"&&k!==null&&k.name==="InvalidStateError"&&(k.message==="View transition was skipped because document visibility state is hidden."||k.message==="Skipping view transition because document visibility state has become hidden."||k.message==="Skipping view transition because viewport size changed."||k.message==="Transition was aborted because of invalid state")&&(k=null),k!==null&&z(k)}finally{s(),o(),g()}}),ae.finished.finally(function(){for(var k=0;k<pe.length;k++)pe[k].cancel();Y.__reactViewTransition===ae&&(Y.__reactViewTransition=null),E()}),ae}catch{return s(),o(),g(),null}}function Ps(e,n){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+n+")"}Ps.prototype.animate=function(e,n){return n=typeof n=="number"?{duration:n}:I({},n),n.pseudoElement=this._selector,this._scope.animate(e,n)},Ps.prototype.getAnimations=function(){for(var e=this._scope,n=this._selector,i=e.getAnimations({subtree:!0}),s=[],o=0;o<i.length;o++){var u=i[o].effect;u!==null&&u.target===e&&u.pseudoElement===n&&s.push(i[o])}return s},Ps.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function ng(e){return{name:e,group:new Ps("group",e),imagePair:new Ps("image-pair",e),old:new Ps("old",e),new:new Ps("new",e)}}function ai(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}ai.prototype.addEventListener=function(e,n,i){var s=null,o=null;if(!(i!=null&&typeof i!="boolean"&&(s=i.signal||null,s!==null&&s.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var u=this._eventListeners;if(ag(u,e,n,i)===-1){var g=this,E=n;i!=null&&typeof i!="boolean"&&i.once===!0&&(E=function(z){g.removeEventListener(e,n,i),typeof n=="function"?n.call(this,z):n.handleEvent(z)}),s!==null&&(o=g.removeEventListener.bind(g,e,n,i),s.addEventListener("abort",o,{once:!0}),o=s.removeEventListener.bind(s,"abort",o)),s=Ar(i),u.push({type:e,listener:n,optionsOrUseCapture:i,attachedListener:E,cleanup:o}),p(this._fragmentFiber.child,!1,bS,e,E,s)}this._eventListeners=u}};function bS(e,n,i,s){return b(e).addEventListener(n,i,s),!1}ai.prototype.removeEventListener=function(e,n,i){var s=this._eventListeners;if(s!==null&&(n=ag(s,e,n,i),n!==-1)){var o=s[n];i=o.attachedListener;var u=o.cleanup;o=Ar(o.optionsOrUseCapture),p(this._fragmentFiber.child,!1,MS,e,i,o),s.splice(n,1),u!==null&&u()}};function MS(e,n,i,s){return b(e).removeEventListener(n,i,s),!1}function Ar(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function ig(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function ag(e,n,i,s){if(e.length===0)return-1;s=ig(s);for(var o=0;o<e.length;o++){var u=e[o];if(u.type===n&&u.listener===i&&ig(u.optionsOrUseCapture)===s)return o}return-1}ai.prototype.dispatchEvent=function(e){var n=_(this._fragmentFiber);if(n===null)return!0;n=b(n);var i=this._eventListeners;if(i!==null&&0<i.length||!e.bubbles){var s=n.nodeType===9?n.createComment(""):document.createTextNode("");if(i)for(var o=0;o<i.length;o++){var u=i[o];s.addEventListener(u.type,u.attachedListener,Ar(u.optionsOrUseCapture))}if(n.appendChild(s),e=s.dispatchEvent(e),i)for(o=0;o<i.length;o++)u=i[o],s.removeEventListener(u.type,u.attachedListener,Ar(u.optionsOrUseCapture));return n.removeChild(s),e}return n.dispatchEvent(e)},ai.prototype.focus=function(e){p(this._fragmentFiber.child,!0,sg,e,void 0,void 0)};function sg(e,n){return e.tag===6?!1:(e=b(e),PS(e,n))}ai.prototype.focusLast=function(e){var n=[];p(this._fragmentFiber.child,!0,Ld,n,void 0,void 0);for(var i=n.length-1;0<=i&&!sg(n[i],e);i--);};function Ld(e,n){return n.push(e),!1}ai.prototype.blur=function(){var e=_(this._fragmentFiber);e!==null&&(e=b(e),e=Gl(e).activeElement,e!==null&&p(this._fragmentFiber.child,!1,ES,e,void 0,void 0))};function ES(e,n){return e.tag===6?!1:(e=b(e),e===n||e.contains(n)?(n.blur(),!0):!1)}ai.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),p(this._fragmentFiber.child,!1,TS,e,void 0,void 0)};function TS(e,n){return e.tag===6||(e=b(e),n.observe(e)),!1}ai.prototype.unobserveUsing=function(e){var n=this._observers;if(n!==null&&n.has(e)){n.delete(e),p(this._fragmentFiber.child,!1,AS,e,void 0,void 0);for(var i=n=0;i<Ri.length;i++){var s=Ri[i];s.fragmentInstance===this&&s.observer===e?e.unobserve(s.instance):Ri[n++]=s}Ri.length=n}};function AS(e,n){return e.tag===6||(e=b(e),n.unobserve(e)),!1}var Ri=[],Od=!1;function RS(e,n,i){Ri.push({fragmentInstance:e,observer:n,instance:i}),Od||(Od=!0,zS(function(){Od=!1;var s=Ri;Ri=[];for(var o=0;o<s.length;o++){var u=s[o];u.observer.unobserve(u.instance)}}))}ai.prototype.getClientRects=function(){var e=[];return p(this._fragmentFiber.child,!1,CS,e,void 0,void 0),e};function CS(e,n){if(e.tag===6){e=e.stateNode;var i=e.ownerDocument.createRange();i.selectNodeContents(e),n.push.apply(n,i.getClientRects())}else e=b(e),n.push.apply(n,e.getClientRects());return!1}ai.prototype.getRootNode=function(e){var n=_(this._fragmentFiber);return n===null?this:b(n).getRootNode(e)},ai.prototype.compareDocumentPosition=function(e){var n=_(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var i=[];p(this._fragmentFiber.child,!1,Ld,i,void 0,void 0);var s=b(n);if(i.length===0){if(i=s,M(this._fragmentFiber)){e:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break e}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(i=n)}n=this._fragmentFiber;var o=s=i.compareDocumentPosition(e);return i===e?o=Node.DOCUMENT_POSITION_CONTAINS:s&Node.DOCUMENT_POSITION_CONTAINED_BY&&(i=A(n)[1],i===null?o=Node.DOCUMENT_POSITION_PRECEDING:(e=b(i).compareDocumentPosition(e),o=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),o|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=b(i[0]),o=b(i[i.length-1]);var u=M(this._fragmentFiber)?n.parentElement:s;if(u==null)return Node.DOCUMENT_POSITION_DISCONNECTED;s=u.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,u=u.compareDocumentPosition(o)&Node.DOCUMENT_POSITION_CONTAINED_BY;var g=n.compareDocumentPosition(e),E=o.compareDocumentPosition(e),z=g&Node.DOCUMENT_POSITION_CONTAINED_BY||E&Node.DOCUMENT_POSITION_CONTAINED_BY;return E=s&&u&&g&Node.DOCUMENT_POSITION_FOLLOWING&&E&Node.DOCUMENT_POSITION_PRECEDING,n=s&&n===e||u&&o===e||z||E?Node.DOCUMENT_POSITION_CONTAINED_BY:!s&&n===e||!u&&o===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:g,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||wS(n,this._fragmentFiber,i[0],i[i.length-1],e)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function wS(e,n,i,s,o){var u=Rt(o);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(i=!!u)e:{for(;u!==null;){if(u.tag===7&&(u===n||u.alternate===n)){i=!0;break e}u=u.return}i=!1}return i}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(u===null)return u=o.ownerDocument,o===u||o===u.documentElement||o===u.body;e:{for(u=n,n=_(n);u!==null;){if(!(u.tag!==5&&u.tag!==3&&u.tag!==27||u!==n&&u.alternate!==n)){u=!0;break e}u=u.return}u=!1}return u}return e&Node.DOCUMENT_POSITION_PRECEDING?((n=!!u)&&!(n=u===i)&&(n=P(i,u,G),n===null?n=!1:(p(n,!0,U,u,i),u=S,S=null,n=u!==null)),n):e&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!u)&&!(n=u===s)&&(n=P(s,u,G),n===null?n=!1:(p(n,!0,O,u,s),u=S,N=S=null,n=u!==null)),n):!1}function rg(e,n){var i=e.ownerDocument.createRange();i.selectNodeContents(e),e=i.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,n?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}ai.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(r(566));var n=[];p(this._fragmentFiber.child,!1,Ld,n,void 0,void 0);var i=e!==!1;if(n.length===0){var s=A(this._fragmentFiber);if(s=i?s[1]||s[0]||_(this._fragmentFiber):s[0]||s[1],s===null)return;if(s.tag===6){e=b(s),rg(e,i);return}if(s=b(s),s.nodeType!==9){if(s.nodeType===11){i="host"in s?s.host:null,i!==null&&i.scrollIntoView(e);return}s.scrollIntoView(e)}}for(s=i?n.length-1:0;s!==(i?-1:n.length);){var o=n[s];o.tag===6?(o=b(o),rg(o,i)):b(o).scrollIntoView(e),s+=i?-1:1}};function NS(e,n){return e=b(e),lg(e,n),!1}function lg(e,n){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(n)}function og(e,n){var i=n._eventListeners;if(i!==null)for(var s=0;s<i.length;s++){var o=i[s];e.addEventListener(o.type,o.attachedListener,Ar(o.optionsOrUseCapture))}e.nodeType!==3&&(i=n._observers,i!==null&&i.forEach(function(u){for(var g=0,E=0;E<Ri.length;E++){var z=Ri[E];(z.fragmentInstance!==n||z.observer!==u||z.instance!==e)&&(Ri[g++]=z)}Ri.length=g,u.observe(e)}),lg(e,n))}function DS(e,n){var i=n._eventListeners;if(i!==null)for(var s=0;s<i.length;s++){var o=i[s];e.removeEventListener(o.type,o.attachedListener,Ar(o.optionsOrUseCapture))}e.nodeType!==3&&(i=n._observers,i!==null&&i.forEach(function(u){typeof u.rootMargin=="string"?RS(n,u,e):u.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(n))}function Pd(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var i=n;switch(n=n.nextSibling,i.nodeName){case"HTML":case"HEAD":case"BODY":Pd(i),Wt(i);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(i.rel.toLowerCase()==="stylesheet")continue}e.removeChild(i)}}function US(e,n,i,s){for(;e.nodeType===1;){var o=i;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!s&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(s){if(!e[wt])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(u=e.getAttribute("rel"),u==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(u!==o.rel||e.getAttribute("href")!==(o.href==null||o.href===""?null:o.href)||e.getAttribute("crossorigin")!==(o.crossOrigin==null?null:o.crossOrigin)||e.getAttribute("title")!==(o.title==null?null:o.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(u=e.getAttribute("src"),(u!==(o.src==null?null:o.src)||e.getAttribute("type")!==(o.type==null?null:o.type)||e.getAttribute("crossorigin")!==(o.crossOrigin==null?null:o.crossOrigin))&&u&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var u=o.name==null?null:""+o.name;if(o.type==="hidden"&&e.getAttribute("name")===u)return e}else return e;if(e=xi(e.nextSibling),e===null)break}return null}function LS(e,n,i){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!i||(e=xi(e.nextSibling),e===null))return null;return e}function cg(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=xi(e.nextSibling),e===null))return null;return e}function zd(e){return e.data==="$?"||e.data==="$~"}function Id(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function OS(e,n){var i=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||i.readyState!=="loading")n();else{var s=function(){n(),i.removeEventListener("DOMContentLoaded",s)};i.addEventListener("DOMContentLoaded",s),e._reactRetry=s}}function xi(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var Bd=null;function ug(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var i=e.data;if(i==="/$"||i==="/&"){if(n===0)return xi(e.nextSibling);n--}else i!=="$"&&i!=="$!"&&i!=="$?"&&i!=="$~"&&i!=="&"||n++}e=e.nextSibling}return null}function fg(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var i=e.data;if(i==="$"||i==="$!"||i==="$?"||i==="$~"||i==="&"){if(n===0)return e;n--}else i!=="/$"&&i!=="/&"||n++}e=e.previousSibling}return null}function PS(e,n){function i(){s=!0}if(e.ownerDocument.activeElement===e)return!0;var s=!1;try{e.ownerDocument.addEventListener("focus",i,!0),(e.focus||HTMLElement.prototype.focus).call(e,n)}finally{e.ownerDocument.removeEventListener("focus",i,!0)}return s}function zS(e){Qx(function(){Qx(function(n){return e(n)})})}function dg(e,n,i){switch(n=Gl(i),e){case"html":if(e=n.documentElement,!e)throw Error(r(452));return e;case"head":if(e=n.head,!e)throw Error(r(453));return e;case"body":if(e=n.body,!e)throw Error(r(454));return e;default:throw Error(r(451))}}function hg(e,n,i){for(var s in i){var o=i[s];i.hasOwnProperty(s)&&o!=null&&Vt(e,n,s,null,fS,o)}i.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===zi&&(e.onclick=null),Wt(e)}function Fd(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);Wt(e)}var gi=new Map,pg=new Set;function Vl(e){if(typeof e.getRootNode=="function"){var n=e.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return e.nodeType===9?e:e.ownerDocument}var da=Ge.d;Ge.d={f:IS,r:BS,D:FS,C:HS,L:GS,m:VS,X:kS,S:jS,M:XS};function IS(){var e=da.f(),n=Mc();return e||n}function BS(e){var n=We(e);n!==null&&n.tag===5&&n.type==="form"?x0(n):da.r(e)}var Rr=typeof document>"u"?null:document;function mg(e,n,i){var s=Rr;if(s&&typeof n=="string"&&n){var o=ci(n);o='link[rel="'+e+'"][href="'+o+'"]',typeof i=="string"&&(o+='[crossorigin="'+i+'"]'),pg.has(o)||(pg.add(o),e={rel:e,crossOrigin:i,href:n},s.querySelector(o)===null&&(n=s.createElement("link"),wn(n,"link",e),Lt(n),s.head.appendChild(n)))}}function FS(e){da.D(e),mg("dns-prefetch",e,null)}function HS(e,n){da.C(e,n),mg("preconnect",e,n)}function GS(e,n,i){da.L(e,n,i);var s=Rr;if(s&&e&&n){var o='link[rel="preload"][as="'+ci(n)+'"]';n==="image"&&i&&i.imageSrcSet?(o+='[imagesrcset="'+ci(i.imageSrcSet)+'"]',typeof i.imageSizes=="string"&&(o+='[imagesizes="'+ci(i.imageSizes)+'"]')):o+='[href="'+ci(e)+'"]';var u=o;switch(n){case"style":u=Cr(e);break;case"script":u=wr(e)}if(!(gi.has(u)||(e=I({rel:"preload",href:n==="image"&&i&&i.imageSrcSet?void 0:e,as:n},i),gi.set(u,e),s.querySelector(o)!==null||n==="style"&&s.querySelector(jl(u))||n==="script"&&s.querySelector(kl(u))))){var g=s.createElement("link");wn(g,"link",e),n==="style"&&(g[Yt]=!0,g.onload=g.onerror=function(){Ji(g)}),Lt(g),s.head.appendChild(g)}}}function VS(e,n){da.m(e,n);var i=Rr;if(i&&e){var s=n&&typeof n.as=="string"?n.as:"script",o='link[rel="modulepreload"][as="'+ci(s)+'"][href="'+ci(e)+'"]',u=o;switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":u=wr(e)}if(!gi.has(u)&&(e=I({rel:"modulepreload",href:e},n),gi.set(u,e),i.querySelector(o)===null)){switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(i.querySelector(kl(u)))return}s=i.createElement("link"),wn(s,"link",e),Lt(s),i.head.appendChild(s)}}}function jS(e,n,i){da.S(e,n,i);var s=Rr;if(s&&e){var o=_t(s).hoistableStyles,u=Cr(e);n=n||"default";var g=o.get(u);if(!g){var E={loading:0,preload:null};if(g=s.querySelector(jl(u)))E.loading=5;else{e=I({rel:"stylesheet",href:e,"data-precedence":n},i),(i=gi.get(u))&&Hd(e,i);var z=g=s.createElement("link");Lt(z),wn(z,"link",e),z._p=new Promise(function(Y,ae){z.onload=Y,z.onerror=ae}),z.addEventListener("load",function(){E.loading|=1}),z.addEventListener("error",function(){E.loading|=2}),E.loading|=4,Nc(g,n,s)}g={type:"stylesheet",instance:g,count:1,state:E},o.set(u,g)}}}function kS(e,n){da.X(e,n);var i=Rr;if(i&&e){var s=_t(i).hoistableScripts,o=wr(e),u=s.get(o);u||(u=i.querySelector(kl(o)),u||(e=I({src:e,async:!0},n),(n=gi.get(o))&&Gd(e,n),u=i.createElement("script"),Lt(u),wn(u,"link",e),i.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},s.set(o,u))}}function XS(e,n){da.M(e,n);var i=Rr;if(i&&e){var s=_t(i).hoistableScripts,o=wr(e),u=s.get(o);u||(u=i.querySelector(kl(o)),u||(e=I({src:e,async:!0,type:"module"},n),(n=gi.get(o))&&Gd(e,n),u=i.createElement("script"),Lt(u),wn(u,"link",e),i.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},s.set(o,u))}}function xg(e,n,i,s){var o=(o=qe.current)?Vl(o):null;if(!o)throw Error(r(446));switch(e){case"meta":case"title":return null;case"style":return typeof i.precedence=="string"&&typeof i.href=="string"?(i=Cr(i.href),n=_t(o).hoistableStyles,s=n.get(i),s||(s={type:"style",instance:null,count:0,state:null},n.set(i,s)),s):{type:"void",instance:null,count:0,state:null};case"link":if(i.rel==="stylesheet"&&typeof i.href=="string"&&typeof i.precedence=="string"){e=Cr(i.href);var u=_t(o).hoistableStyles,g=u.get(e);if(g||(o=o.ownerDocument||o,g={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},u.set(e,g),(u=o.querySelector(jl(e)))?u._p||(g.instance=u,g.state.loading=5):(u=gi.get(e),u||(u={rel:"preload",as:"style",href:i.href,crossOrigin:i.crossOrigin,integrity:i.integrity,media:i.media,hrefLang:i.hrefLang,referrerPolicy:i.referrerPolicy},gi.set(e,u)),qS(o,e,u,g.state))),n&&s===null)throw Error(r(528,""));return g}if(n&&s!==null)throw Error(r(529,""));return null;case"script":return n=i.async,i=i.src,typeof i=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(i=wr(i),n=_t(o).hoistableScripts,s=n.get(i),s||(s={type:"script",instance:null,count:0,state:null},n.set(i,s)),s):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,e))}}function Cr(e){return'href="'+ci(e)+'"'}function jl(e){return'link[rel="stylesheet"]['+e+"]"}function gg(e){return I({},e,{"data-precedence":e.precedence,precedence:null})}function qS(e,n,i,s){if(n=e.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Yt]!==!0){s.loading=1;return}}else n=e.createElement("link"),n[Yt]=!0,n.onload=n.onerror=Ji.bind(null,n),wn(n,"link",i),Lt(n),e.head.appendChild(n);s.preload=n,n.addEventListener("load",function(){return s.loading|=1}),n.addEventListener("error",function(){return s.loading|=2})}function wr(e){return'[src="'+ci(e)+'"]'}function kl(e){return"script[async]"+e}function vg(e,n,i){if(n.count++,n.instance===null)switch(n.type){case"style":var s=e.querySelector('style[data-href~="'+ci(i.href)+'"]');if(s)return n.instance=s,Lt(s),s;var o=I({},i,{"data-href":i.href,"data-precedence":i.precedence,href:null,precedence:null});return s=(e.ownerDocument||e).createElement("style"),Lt(s),wn(s,"style",o),Nc(s,i.precedence,e),n.instance=s;case"stylesheet":o=Cr(i.href);var u=e.querySelector(jl(o));if(u)return n.state.loading|=4,n.instance=u,Lt(u),u;s=gg(i),(o=gi.get(o))&&Hd(s,o),u=(e.ownerDocument||e).createElement("link"),Lt(u);var g=u;return g._p=new Promise(function(E,z){g.onload=E,g.onerror=z}),wn(u,"link",s),n.state.loading|=4,Nc(u,i.precedence,e),n.instance=u;case"script":return u=wr(i.src),(o=e.querySelector(kl(u)))?(n.instance=o,Lt(o),o):(s=i,(o=gi.get(u))&&(s=I({},i),Gd(s,o)),e=e.ownerDocument||e,o=e.createElement("script"),Lt(o),wn(o,"link",s),e.head.appendChild(o),n.instance=o);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(s=n.instance,n.state.loading|=4,Nc(s,i.precedence,e));return n.instance}function Nc(e,n,i){for(var s=i.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),o=s.length?s[s.length-1]:null,u=o,g=0;g<s.length;g++){var E=s[g];if(E.dataset.precedence===n)u=E;else if(u!==o)break}u?u.parentNode.insertBefore(e,u.nextSibling):(n=i.nodeType===9?i.head:i,n.insertBefore(e,n.firstChild))}function Hd(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function Gd(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var Dc=null;function _g(e,n,i){if(Dc===null){var s=new Map,o=Dc=new Map;o.set(i,s)}else o=Dc,s=o.get(i),s||(s=new Map,o.set(i,s));if(s.has(e))return s;for(s.set(e,null),i=i.getElementsByTagName(e),o=0;o<i.length;o++){var u=i[o];if(!(u[wt]||u[Ae]||e==="link"&&u.getAttribute("rel")==="stylesheet")&&u.namespaceURI!=="http://www.w3.org/2000/svg"){var g=u.getAttribute(n)||"";g=e+g;var E=s.get(g);E?E.push(u):s.set(g,[u])}}return s}function Vd(e,n,i){e=e.ownerDocument||e,e.head.insertBefore(i,n==="title"?e.querySelector("head > title"):null)}function YS(e,n,i){if(i===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(e=n.disabled,typeof n.precedence=="string"&&e==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function yg(e,n){return e==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function Sg(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function bg(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Mg(e,n){typeof n.decode=="function"&&(e.imgCount++,n.complete||(e.imgBytes+=bg(n),e.suspenseyImages.push(n)),e=KS.bind(e),n.decode().then(e,e))}function WS(e,n,i,s){if(i.type==="stylesheet"&&(typeof s.media!="string"||matchMedia(s.media).matches!==!1)&&(i.state.loading&4)===0){if(i.instance===null){var o=Cr(s.href),u=n.querySelector(jl(o));if(u){n=u._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=Xl.bind(e),n.then(e,e)),i.state.loading|=4,i.instance=u,Lt(u);return}u=n.ownerDocument||n,s=gg(s),(o=gi.get(o))&&Hd(s,o),u=u.createElement("link"),Lt(u);var g=u;g._p=new Promise(function(E,z){g.onload=E,g.onerror=z}),wn(u,"link",s),i.instance=u}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(i,n),(n=i.state.preload)&&(i.state.loading&3)===0&&(e.count++,i=Xl.bind(e),n.addEventListener("load",i),n.addEventListener("error",i))}}var Uc=0;function ZS(e,n){return e.stylesheets&&e.count===0&&Oc(e,e.stylesheets),0<e.count||0<e.imgCount?function(i){var s=setTimeout(function(){if(e.stylesheets&&Oc(e,e.stylesheets),e.unsuspend){var u=e.unsuspend;e.unsuspend=null,u()}},6e4+n);0<e.imgBytes&&Uc===0&&(Uc=62500*hS());var o=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Oc(e,e.stylesheets),e.unsuspend)){var u=e.unsuspend;e.unsuspend=null,u()}},(e.imgBytes>Uc?50:800)+n);return e.unsuspend=i,function(){e.unsuspend=null,clearTimeout(s),clearTimeout(o)}}:null}function Eg(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)Oc(e,e.stylesheets);else if(e.unsuspend){var n=e.unsuspend;e.unsuspend=null,n()}}}function Xl(){this.count--,Eg(this)}function KS(){this.imgCount--,Eg(this)}var Lc=null;function Oc(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Lc=new Map,n.forEach(QS,e),Lc=null,Xl.call(e))}function QS(e,n){if(!(n.state.loading&4)){var i=Lc.get(e);if(i)var s=i.get(null);else{i=new Map,Lc.set(e,i);for(var o=e.querySelectorAll("link[data-precedence],style[data-precedence]"),u=0;u<o.length;u++){var g=o[u];(g.nodeName==="LINK"||g.getAttribute("media")!=="not all")&&(i.set(g.dataset.precedence,g),s=g)}s&&i.set(null,s)}o=n.instance,g=o.getAttribute("data-precedence"),u=i.get(g)||s,u===s&&i.set(null,o),i.set(g,o),this.count++,s=Xl.bind(this),o.addEventListener("load",s),o.addEventListener("error",s),u?u.parentNode.insertBefore(o,u.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(o,e.firstChild)),n.state.loading|=4}}var Nr={$$typeof:fe,Provider:null,Consumer:null,_currentValue:lt,_currentValue2:lt,_threadCount:0};function JS(e,n,i,s,o,u,g,E,z){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=sl(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=sl(0),this.hiddenUpdates=sl(null),this.identifierPrefix=s,this.onUncaughtError=o,this.onCaughtError=u,this.onRecoverableError=g,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=z,this.transitionTypes=null,this.incompleteTransitions=new Map}function Tg(e,n,i,s,o,u,g,E,z,Y,ae,pe){return e=new JS(e,n,i,g,z,Y,ae,pe,E),n=1,u===!0&&(n|=24),u=jn(3,null,null,n),e.current=u,u.stateNode=e,n=nf(),n.refCount++,e.pooledCache=n,n.refCount++,u.memoizedState={element:s,isDehydrated:i,cache:n},lf(u),e}function Ag(e){return e?(e=nr,e):nr}function Rg(e,n,i,s,o,u){o=Ag(o),s.context===null?s.context=o:s.pendingContext=o,s=Ba(n),s.payload={element:i},u=u===void 0?null:u,u!==null&&(s.callback=u),i=Fa(e,s,n),i!==null&&(Yn(i,e,n),bl(i,e,n))}function Cg(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var i=e.retryLane;e.retryLane=i!==0&&i<n?i:n}}function jd(e,n){Cg(e,n),(e=e.alternate)&&Cg(e,n)}function wg(e){if(e.tag===13||e.tag===31){var n=vs(e,67108864);n!==null&&Yn(n,e,67108864),jd(e,67108864)}}function Ng(e){if(e.tag===13||e.tag===31){var n=ii();n=W(n);var i=vs(e,n);i!==null&&Yn(i,e,n),jd(e,n)}}var Dr=!0;function $S(e,n,i,s){var o=Me.T;Me.T=null;var u=Ge.p;try{Ge.p=2,kd(e,n,i,s)}finally{Ge.p=u,Me.T=o}}function eb(e,n,i,s){var o=Me.T;Me.T=null;var u=Ge.p;try{Ge.p=8,kd(e,n,i,s)}finally{Ge.p=u,Me.T=o}}function kd(e,n,i,s){if(Dr){var o=Xd(s);if(o===null)Td(e,n,s,Pc,i),Ug(e,s);else if(nb(o,e,n,i,s))s.stopPropagation();else if(Ug(e,s),n&4&&-1<tb.indexOf(e)){for(;o!==null;){var u=We(o);if(u!==null)switch(u.tag){case 3:if(u=u.stateNode,u.current.memoizedState.isDehydrated){var g=oi(u.pendingLanes);if(g!==0){var E=u;for(E.pendingLanes|=2,E.entangledLanes|=2;g;){var z=1<<31-Pn(g);E.entanglements[1]|=z,g&=~z}qi(u),(zt&6)===0&&(yc=F()+500,Bl(0))}}break;case 31:case 13:E=vs(u,2),E!==null&&Yn(E,u,2),Mc(),jd(u,2)}if(u=Xd(s),u===null&&Td(e,n,s,Pc,i),u===o)break;o=u}o!==null&&s.stopPropagation()}else Td(e,n,s,null,i)}}function Xd(e){return e=wu(e),qd(e)}var Pc=null;function qd(e){if(Pc=null,e=Rt(e),e!==null){var n=f(e);if(n===null)e=null;else{var i=n.tag;if(i===13){if(e=d(n),e!==null)return e;e=null}else if(i===31){if(e=h(n),e!==null)return e;e=null}else if(i===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return Pc=e,null}function Dg(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Le()){case we:return 2;case Ne:return 8;case Ee:case ge:return 32;case je:return 268435456;default:return 32}default:return 32}}var Yd=!1,Qa=null,Ja=null,$a=null,ql=new Map,Yl=new Map,es=[],tb="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Ug(e,n){switch(e){case"focusin":case"focusout":Qa=null;break;case"dragenter":case"dragleave":Ja=null;break;case"mouseover":case"mouseout":$a=null;break;case"pointerover":case"pointerout":ql.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Yl.delete(n.pointerId)}}function Wl(e,n,i,s,o,u){return e===null||e.nativeEvent!==u?(e={blockedOn:n,domEventName:i,eventSystemFlags:s,nativeEvent:u,targetContainers:[o]},n!==null&&(n=We(n),n!==null&&wg(n)),e):(e.eventSystemFlags|=s,n=e.targetContainers,o!==null&&n.indexOf(o)===-1&&n.push(o),e)}function nb(e,n,i,s,o){switch(n){case"focusin":return Qa=Wl(Qa,e,n,i,s,o),!0;case"dragenter":return Ja=Wl(Ja,e,n,i,s,o),!0;case"mouseover":return $a=Wl($a,e,n,i,s,o),!0;case"pointerover":var u=o.pointerId;return ql.set(u,Wl(ql.get(u)||null,e,n,i,s,o)),!0;case"gotpointercapture":return u=o.pointerId,Yl.set(u,Wl(Yl.get(u)||null,e,n,i,s,o)),!0}return!1}function Lg(e){var n=Rt(e.target);if(n!==null){var i=f(n);if(i!==null){if(n=i.tag,n===13){if(n=d(i),n!==null){e.blockedOn=n,K(e.priority,function(){Ng(i)});return}}else if(n===31){if(n=h(i),n!==null){e.blockedOn=n,K(e.priority,function(){Ng(i)});return}}else if(n===3&&i.stateNode.current.memoizedState.isDehydrated){e.blockedOn=i.tag===3?i.stateNode.containerInfo:null;return}}}e.blockedOn=null}function zc(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var i=Xd(e.nativeEvent);if(i===null){i=e.nativeEvent;var s=new i.constructor(i.type,i);Cu=s,i.target.dispatchEvent(s),Cu=null}else return n=We(i),n!==null&&wg(n),e.blockedOn=i,!1;n.shift()}return!0}function Og(e,n,i){zc(e)&&i.delete(n)}function ib(){Yd=!1,Qa!==null&&zc(Qa)&&(Qa=null),Ja!==null&&zc(Ja)&&(Ja=null),$a!==null&&zc($a)&&($a=null),ql.forEach(Og),Yl.forEach(Og)}function Ic(e,n){e.blockedOn===n&&(e.blockedOn=null,Yd||(Yd=!0,l.unstable_scheduleCallback(l.unstable_NormalPriority,ib)))}var Bc=null;function Pg(e){Bc!==e&&(Bc=e,l.unstable_scheduleCallback(l.unstable_NormalPriority,function(){Bc===e&&(Bc=null);for(var n=0;n<e.length;n+=3){var i=e[n],s=e[n+1],o=e[n+2];if(typeof s!="function"){if(qd(s||i)===null)continue;break}var u=We(i);u!==null&&(e.splice(n,3),n-=3,Cf(u,{pending:!0,data:o,method:i.method,action:s},s,o))}}))}function Ur(e){function n(z){return Ic(z,e)}Qa!==null&&Ic(Qa,e),Ja!==null&&Ic(Ja,e),$a!==null&&Ic($a,e),ql.forEach(n),Yl.forEach(n);for(var i=0;i<es.length;i++){var s=es[i];s.blockedOn===e&&(s.blockedOn=null)}for(;0<es.length&&(i=es[0],i.blockedOn===null);)Lg(i),i.blockedOn===null&&es.shift();if(i=(e.ownerDocument||e).$$reactFormReplay,i!=null)for(s=0;s<i.length;s+=3){var o=i[s],u=i[s+1],g=o[Oe]||null;if(typeof u=="function")g||Pg(i);else if(g){var E=null;if(u&&u.hasAttribute("formAction")){if(o=u,g=u[Oe]||null)E=g.formAction;else if(qd(o)!==null)continue}else E=g.action;typeof E=="function"?i[s+1]=E:(i.splice(s,3),s-=3),Pg(i)}}}function zg(){function e(u){u.canIntercept&&u.info==="react-transition"&&u.intercept({handler:function(){return new Promise(function(g){return o=g})},focusReset:"manual",scroll:"manual"})}function n(){o!==null&&(o(),o=null),s||setTimeout(i,20)}function i(){if(!s&&!navigation.transition){var u=navigation.currentEntry;u&&u.url!=null&&navigation.navigate(u.url,{state:u.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var s=!1,o=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(i,100),function(){s=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),o!==null&&(o(),o=null)}}}function Wd(e){this._internalRoot=e}Fc.prototype.render=Wd.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(r(409));var i=n.current,s=ii();Rg(i,s,e,n,null,null)},Fc.prototype.unmount=Wd.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;Rg(e.current,2,null,e,null,null),Mc(),n[Ie]=null}};function Fc(e){this._internalRoot=e}Fc.prototype.unstable_scheduleHydration=function(e){if(e){var n=le();e={blockedOn:null,target:e,priority:n};for(var i=0;i<es.length&&n!==0&&n<es[i].priority;i++);es.splice(i,0,e),i===0&&Lg(e)}};var Ig=t.version;if(Ig!=="19.3.1")throw Error(r(527,Ig,"19.3.1"));Ge.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(r(188)):(e=Object.keys(e).join(","),Error(r(268,e)));return e=x(n),e=e!==null?y(e):null,e=e===null?null:e.stateNode,e};var ab={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Me,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Hc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Hc.isDisabled&&Hc.supportsFiber)try{Ct=Hc.inject(ab),Jt=Hc}catch{}}return Kl.createRoot=function(e,n){if(!c(e))throw Error(r(299));var i=!1,s="",o=A0,u=R0,g=C0;return n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(o=n.onUncaughtError),n.onCaughtError!==void 0&&(u=n.onCaughtError),n.onRecoverableError!==void 0&&(g=n.onRecoverableError)),n=Tg(e,1,!1,null,null,i,s,null,o,u,g,zg),e[Ie]=n.current,Ed(e),new Wd(n)},Kl.hydrateRoot=function(e,n,i){if(!c(e))throw Error(r(299));var s=!1,o="",u=A0,g=R0,E=C0,z=null;return i!=null&&(i.unstable_strictMode===!0&&(s=!0),i.identifierPrefix!==void 0&&(o=i.identifierPrefix),i.onUncaughtError!==void 0&&(u=i.onUncaughtError),i.onCaughtError!==void 0&&(g=i.onCaughtError),i.onRecoverableError!==void 0&&(E=i.onRecoverableError),i.formState!==void 0&&(z=i.formState)),n=Tg(e,1,!0,n,i??null,s,o,z,u,g,E,zg),n.context=Ag(null),i=n.current,s=ii(),s=W(s),o=Ba(s),o.callback=null,Fa(i,o,s),i=s,n.current.lanes=i,ms(n,i),qi(n),e[Ie]=n.current,Ed(e),new Fc(n)},Kl.version="19.3.1",Kl}var Yg;function xb(){if(Yg)return Qd.exports;Yg=1;function l(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l)}catch(t){console.error(t)}}return l(),Qd.exports=mb(),Qd.exports}var gb=xb();const bp="181",vb=0,Wg=1,_b=2,Wv=1,yb=2,_a=3,fs=0,Zn=1,ya=2,Ma=0,Yr=1,Zg=2,Kg=3,Qg=4,Sb=5,js=100,bb=101,Mb=102,Eb=103,Tb=104,Ab=200,Rb=201,Cb=202,wb=203,Dh=204,Uh=205,Nb=206,Db=207,Ub=208,Lb=209,Ob=210,Pb=211,zb=212,Ib=213,Bb=214,Lh=0,Oh=1,Ph=2,Zr=3,zh=4,Ih=5,Bh=6,Fh=7,Zv=0,Fb=1,Hb=2,us=0,Gb=1,Vb=2,jb=3,kb=4,Xb=5,qb=6,Yb=7,Kv=300,Kr=301,Qr=302,Hh=303,Gh=304,vu=306,Vh=1e3,Sa=1001,jh=1002,li=1003,Wb=1004,Gc=1005,Si=1006,th=1007,Xs=1008,Ta=1009,Qv=1010,Jv=1011,so=1012,Mp=1013,qs=1014,ba=1015,el=1016,Ep=1017,Tp=1018,ro=1020,$v=35902,e_=35899,t_=1021,n_=1022,Ui=1023,lo=1026,oo=1027,i_=1028,Ap=1029,Rp=1030,Cp=1031,wp=1033,cu=33776,uu=33777,fu=33778,du=33779,kh=35840,Xh=35841,qh=35842,Yh=35843,Wh=36196,Zh=37492,Kh=37496,Qh=37808,Jh=37809,$h=37810,ep=37811,tp=37812,np=37813,ip=37814,ap=37815,sp=37816,rp=37817,lp=37818,op=37819,cp=37820,up=37821,fp=36492,dp=36494,hp=36495,pp=36283,mp=36284,xp=36285,gp=36286,Zb=3200,Kb=3201,a_=0,Qb=1,os="",_i="srgb",Jr="srgb-linear",pu="linear",Xt="srgb",Lr=7680,Jg=519,Jb=512,$b=513,eM=514,s_=515,tM=516,nM=517,iM=518,aM=519,$g=35044,ev="300 es",Wi=2e3,mu=2001;function r_(l){for(let t=l.length-1;t>=0;--t)if(l[t]>=65535)return!0;return!1}function xu(l){return document.createElementNS("http://www.w3.org/1999/xhtml",l)}function sM(){const l=xu("canvas");return l.style.display="block",l}const tv={};function nv(...l){const t="THREE."+l.shift();console.log(t,...l)}function pt(...l){const t="THREE."+l.shift();console.warn(t,...l)}function rn(...l){const t="THREE."+l.shift();console.error(t,...l)}function co(...l){const t=l.join(" ");t in tv||(tv[t]=!0,pt(...l))}function rM(l,t,a){return new Promise(function(r,c){function f(){switch(l.clientWaitSync(t,l.SYNC_FLUSH_COMMANDS_BIT,0)){case l.WAIT_FAILED:c();break;case l.TIMEOUT_EXPIRED:setTimeout(f,a);break;default:r()}}setTimeout(f,a)})}class tl{addEventListener(t,a){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[t]===void 0&&(r[t]=[]),r[t].indexOf(a)===-1&&r[t].push(a)}hasEventListener(t,a){const r=this._listeners;return r===void 0?!1:r[t]!==void 0&&r[t].indexOf(a)!==-1}removeEventListener(t,a){const r=this._listeners;if(r===void 0)return;const c=r[t];if(c!==void 0){const f=c.indexOf(a);f!==-1&&c.splice(f,1)}}dispatchEvent(t){const a=this._listeners;if(a===void 0)return;const r=a[t.type];if(r!==void 0){t.target=this;const c=r.slice(0);for(let f=0,d=c.length;f<d;f++)c[f].call(this,t);t.target=null}}}const Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],nh=Math.PI/180,vp=180/Math.PI;function uo(){const l=Math.random()*4294967295|0,t=Math.random()*4294967295|0,a=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Ln[l&255]+Ln[l>>8&255]+Ln[l>>16&255]+Ln[l>>24&255]+"-"+Ln[t&255]+Ln[t>>8&255]+"-"+Ln[t>>16&15|64]+Ln[t>>24&255]+"-"+Ln[a&63|128]+Ln[a>>8&255]+"-"+Ln[a>>16&255]+Ln[a>>24&255]+Ln[r&255]+Ln[r>>8&255]+Ln[r>>16&255]+Ln[r>>24&255]).toLowerCase()}function At(l,t,a){return Math.max(t,Math.min(a,l))}function lM(l,t){return(l%t+t)%t}function ih(l,t,a){return(1-a)*l+a*t}function Ql(l,t){switch(t.constructor){case Float32Array:return l;case Uint32Array:return l/4294967295;case Uint16Array:return l/65535;case Uint8Array:return l/255;case Int32Array:return Math.max(l/2147483647,-1);case Int16Array:return Math.max(l/32767,-1);case Int8Array:return Math.max(l/127,-1);default:throw new Error("Invalid component type.")}}function Wn(l,t){switch(t.constructor){case Float32Array:return l;case Uint32Array:return Math.round(l*4294967295);case Uint16Array:return Math.round(l*65535);case Uint8Array:return Math.round(l*255);case Int32Array:return Math.round(l*2147483647);case Int16Array:return Math.round(l*32767);case Int8Array:return Math.round(l*127);default:throw new Error("Invalid component type.")}}class Ut{constructor(t=0,a=0){Ut.prototype.isVector2=!0,this.x=t,this.y=a}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,a){return this.x=t,this.y=a,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,a){switch(t){case 0:this.x=a;break;case 1:this.y=a;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,a){return this.x=t.x+a.x,this.y=t.y+a.y,this}addScaledVector(t,a){return this.x+=t.x*a,this.y+=t.y*a,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,a){return this.x=t.x-a.x,this.y=t.y-a.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const a=this.x,r=this.y,c=t.elements;return this.x=c[0]*a+c[3]*r+c[6],this.y=c[1]*a+c[4]*r+c[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,a){return this.x=At(this.x,t.x,a.x),this.y=At(this.y,t.y,a.y),this}clampScalar(t,a){return this.x=At(this.x,t,a),this.y=At(this.y,t,a),this}clampLength(t,a){const r=this.length();return this.divideScalar(r||1).multiplyScalar(At(r,t,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const a=Math.sqrt(this.lengthSq()*t.lengthSq());if(a===0)return Math.PI/2;const r=this.dot(t)/a;return Math.acos(At(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const a=this.x-t.x,r=this.y-t.y;return a*a+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,a){return this.x+=(t.x-this.x)*a,this.y+=(t.y-this.y)*a,this}lerpVectors(t,a,r){return this.x=t.x+(a.x-t.x)*r,this.y=t.y+(a.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,a=0){return this.x=t[a],this.y=t[a+1],this}toArray(t=[],a=0){return t[a]=this.x,t[a+1]=this.y,t}fromBufferAttribute(t,a){return this.x=t.getX(a),this.y=t.getY(a),this}rotateAround(t,a){const r=Math.cos(a),c=Math.sin(a),f=this.x-t.x,d=this.y-t.y;return this.x=f*r-d*c+t.x,this.y=f*c+d*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class fo{constructor(t=0,a=0,r=0,c=1){this.isQuaternion=!0,this._x=t,this._y=a,this._z=r,this._w=c}static slerpFlat(t,a,r,c,f,d,h){let v=r[c+0],x=r[c+1],y=r[c+2],p=r[c+3],_=f[d+0],M=f[d+1],A=f[d+2],w=f[d+3];if(h<=0){t[a+0]=v,t[a+1]=x,t[a+2]=y,t[a+3]=p;return}if(h>=1){t[a+0]=_,t[a+1]=M,t[a+2]=A,t[a+3]=w;return}if(p!==w||v!==_||x!==M||y!==A){let b=v*_+x*M+y*A+p*w;b<0&&(_=-_,M=-M,A=-A,w=-w,b=-b);let S=1-h;if(b<.9995){const N=Math.acos(b),U=Math.sin(N);S=Math.sin(S*N)/U,h=Math.sin(h*N)/U,v=v*S+_*h,x=x*S+M*h,y=y*S+A*h,p=p*S+w*h}else{v=v*S+_*h,x=x*S+M*h,y=y*S+A*h,p=p*S+w*h;const N=1/Math.sqrt(v*v+x*x+y*y+p*p);v*=N,x*=N,y*=N,p*=N}}t[a]=v,t[a+1]=x,t[a+2]=y,t[a+3]=p}static multiplyQuaternionsFlat(t,a,r,c,f,d){const h=r[c],v=r[c+1],x=r[c+2],y=r[c+3],p=f[d],_=f[d+1],M=f[d+2],A=f[d+3];return t[a]=h*A+y*p+v*M-x*_,t[a+1]=v*A+y*_+x*p-h*M,t[a+2]=x*A+y*M+h*_-v*p,t[a+3]=y*A-h*p-v*_-x*M,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,a,r,c){return this._x=t,this._y=a,this._z=r,this._w=c,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,a=!0){const r=t._x,c=t._y,f=t._z,d=t._order,h=Math.cos,v=Math.sin,x=h(r/2),y=h(c/2),p=h(f/2),_=v(r/2),M=v(c/2),A=v(f/2);switch(d){case"XYZ":this._x=_*y*p+x*M*A,this._y=x*M*p-_*y*A,this._z=x*y*A+_*M*p,this._w=x*y*p-_*M*A;break;case"YXZ":this._x=_*y*p+x*M*A,this._y=x*M*p-_*y*A,this._z=x*y*A-_*M*p,this._w=x*y*p+_*M*A;break;case"ZXY":this._x=_*y*p-x*M*A,this._y=x*M*p+_*y*A,this._z=x*y*A+_*M*p,this._w=x*y*p-_*M*A;break;case"ZYX":this._x=_*y*p-x*M*A,this._y=x*M*p+_*y*A,this._z=x*y*A-_*M*p,this._w=x*y*p+_*M*A;break;case"YZX":this._x=_*y*p+x*M*A,this._y=x*M*p+_*y*A,this._z=x*y*A-_*M*p,this._w=x*y*p-_*M*A;break;case"XZY":this._x=_*y*p-x*M*A,this._y=x*M*p-_*y*A,this._z=x*y*A+_*M*p,this._w=x*y*p+_*M*A;break;default:pt("Quaternion: .setFromEuler() encountered an unknown order: "+d)}return a===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,a){const r=a/2,c=Math.sin(r);return this._x=t.x*c,this._y=t.y*c,this._z=t.z*c,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(t){const a=t.elements,r=a[0],c=a[4],f=a[8],d=a[1],h=a[5],v=a[9],x=a[2],y=a[6],p=a[10],_=r+h+p;if(_>0){const M=.5/Math.sqrt(_+1);this._w=.25/M,this._x=(y-v)*M,this._y=(f-x)*M,this._z=(d-c)*M}else if(r>h&&r>p){const M=2*Math.sqrt(1+r-h-p);this._w=(y-v)/M,this._x=.25*M,this._y=(c+d)/M,this._z=(f+x)/M}else if(h>p){const M=2*Math.sqrt(1+h-r-p);this._w=(f-x)/M,this._x=(c+d)/M,this._y=.25*M,this._z=(v+y)/M}else{const M=2*Math.sqrt(1+p-r-h);this._w=(d-c)/M,this._x=(f+x)/M,this._y=(v+y)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(t,a){let r=t.dot(a)+1;return r<1e-8?(r=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=r):(this._x=0,this._y=-t.z,this._z=t.y,this._w=r)):(this._x=t.y*a.z-t.z*a.y,this._y=t.z*a.x-t.x*a.z,this._z=t.x*a.y-t.y*a.x,this._w=r),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(At(this.dot(t),-1,1)))}rotateTowards(t,a){const r=this.angleTo(t);if(r===0)return this;const c=Math.min(1,a/r);return this.slerp(t,c),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,a){const r=t._x,c=t._y,f=t._z,d=t._w,h=a._x,v=a._y,x=a._z,y=a._w;return this._x=r*y+d*h+c*x-f*v,this._y=c*y+d*v+f*h-r*x,this._z=f*y+d*x+r*v-c*h,this._w=d*y-r*h-c*v-f*x,this._onChangeCallback(),this}slerp(t,a){if(a<=0)return this;if(a>=1)return this.copy(t);let r=t._x,c=t._y,f=t._z,d=t._w,h=this.dot(t);h<0&&(r=-r,c=-c,f=-f,d=-d,h=-h);let v=1-a;if(h<.9995){const x=Math.acos(h),y=Math.sin(x);v=Math.sin(v*x)/y,a=Math.sin(a*x)/y,this._x=this._x*v+r*a,this._y=this._y*v+c*a,this._z=this._z*v+f*a,this._w=this._w*v+d*a,this._onChangeCallback()}else this._x=this._x*v+r*a,this._y=this._y*v+c*a,this._z=this._z*v+f*a,this._w=this._w*v+d*a,this.normalize();return this}slerpQuaternions(t,a,r){return this.copy(t).slerp(a,r)}random(){const t=2*Math.PI*Math.random(),a=2*Math.PI*Math.random(),r=Math.random(),c=Math.sqrt(1-r),f=Math.sqrt(r);return this.set(c*Math.sin(t),c*Math.cos(t),f*Math.sin(a),f*Math.cos(a))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,a=0){return this._x=t[a],this._y=t[a+1],this._z=t[a+2],this._w=t[a+3],this._onChangeCallback(),this}toArray(t=[],a=0){return t[a]=this._x,t[a+1]=this._y,t[a+2]=this._z,t[a+3]=this._w,t}fromBufferAttribute(t,a){return this._x=t.getX(a),this._y=t.getY(a),this._z=t.getZ(a),this._w=t.getW(a),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class oe{constructor(t=0,a=0,r=0){oe.prototype.isVector3=!0,this.x=t,this.y=a,this.z=r}set(t,a,r){return r===void 0&&(r=this.z),this.x=t,this.y=a,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,a){switch(t){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,a){return this.x=t.x+a.x,this.y=t.y+a.y,this.z=t.z+a.z,this}addScaledVector(t,a){return this.x+=t.x*a,this.y+=t.y*a,this.z+=t.z*a,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,a){return this.x=t.x-a.x,this.y=t.y-a.y,this.z=t.z-a.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,a){return this.x=t.x*a.x,this.y=t.y*a.y,this.z=t.z*a.z,this}applyEuler(t){return this.applyQuaternion(iv.setFromEuler(t))}applyAxisAngle(t,a){return this.applyQuaternion(iv.setFromAxisAngle(t,a))}applyMatrix3(t){const a=this.x,r=this.y,c=this.z,f=t.elements;return this.x=f[0]*a+f[3]*r+f[6]*c,this.y=f[1]*a+f[4]*r+f[7]*c,this.z=f[2]*a+f[5]*r+f[8]*c,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const a=this.x,r=this.y,c=this.z,f=t.elements,d=1/(f[3]*a+f[7]*r+f[11]*c+f[15]);return this.x=(f[0]*a+f[4]*r+f[8]*c+f[12])*d,this.y=(f[1]*a+f[5]*r+f[9]*c+f[13])*d,this.z=(f[2]*a+f[6]*r+f[10]*c+f[14])*d,this}applyQuaternion(t){const a=this.x,r=this.y,c=this.z,f=t.x,d=t.y,h=t.z,v=t.w,x=2*(d*c-h*r),y=2*(h*a-f*c),p=2*(f*r-d*a);return this.x=a+v*x+d*p-h*y,this.y=r+v*y+h*x-f*p,this.z=c+v*p+f*y-d*x,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const a=this.x,r=this.y,c=this.z,f=t.elements;return this.x=f[0]*a+f[4]*r+f[8]*c,this.y=f[1]*a+f[5]*r+f[9]*c,this.z=f[2]*a+f[6]*r+f[10]*c,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,a){return this.x=At(this.x,t.x,a.x),this.y=At(this.y,t.y,a.y),this.z=At(this.z,t.z,a.z),this}clampScalar(t,a){return this.x=At(this.x,t,a),this.y=At(this.y,t,a),this.z=At(this.z,t,a),this}clampLength(t,a){const r=this.length();return this.divideScalar(r||1).multiplyScalar(At(r,t,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,a){return this.x+=(t.x-this.x)*a,this.y+=(t.y-this.y)*a,this.z+=(t.z-this.z)*a,this}lerpVectors(t,a,r){return this.x=t.x+(a.x-t.x)*r,this.y=t.y+(a.y-t.y)*r,this.z=t.z+(a.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,a){const r=t.x,c=t.y,f=t.z,d=a.x,h=a.y,v=a.z;return this.x=c*v-f*h,this.y=f*d-r*v,this.z=r*h-c*d,this}projectOnVector(t){const a=t.lengthSq();if(a===0)return this.set(0,0,0);const r=t.dot(this)/a;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return ah.copy(this).projectOnVector(t),this.sub(ah)}reflect(t){return this.sub(ah.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const a=Math.sqrt(this.lengthSq()*t.lengthSq());if(a===0)return Math.PI/2;const r=this.dot(t)/a;return Math.acos(At(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const a=this.x-t.x,r=this.y-t.y,c=this.z-t.z;return a*a+r*r+c*c}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,a,r){const c=Math.sin(a)*t;return this.x=c*Math.sin(r),this.y=Math.cos(a)*t,this.z=c*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,a,r){return this.x=t*Math.sin(a),this.y=r,this.z=t*Math.cos(a),this}setFromMatrixPosition(t){const a=t.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this}setFromMatrixScale(t){const a=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),c=this.setFromMatrixColumn(t,2).length();return this.x=a,this.y=r,this.z=c,this}setFromMatrixColumn(t,a){return this.fromArray(t.elements,a*4)}setFromMatrix3Column(t,a){return this.fromArray(t.elements,a*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,a=0){return this.x=t[a],this.y=t[a+1],this.z=t[a+2],this}toArray(t=[],a=0){return t[a]=this.x,t[a+1]=this.y,t[a+2]=this.z,t}fromBufferAttribute(t,a){return this.x=t.getX(a),this.y=t.getY(a),this.z=t.getZ(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,a=Math.random()*2-1,r=Math.sqrt(1-a*a);return this.x=r*Math.cos(t),this.y=a,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ah=new oe,iv=new fo;class mt{constructor(t,a,r,c,f,d,h,v,x){mt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,a,r,c,f,d,h,v,x)}set(t,a,r,c,f,d,h,v,x){const y=this.elements;return y[0]=t,y[1]=c,y[2]=h,y[3]=a,y[4]=f,y[5]=v,y[6]=r,y[7]=d,y[8]=x,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const a=this.elements,r=t.elements;return a[0]=r[0],a[1]=r[1],a[2]=r[2],a[3]=r[3],a[4]=r[4],a[5]=r[5],a[6]=r[6],a[7]=r[7],a[8]=r[8],this}extractBasis(t,a,r){return t.setFromMatrix3Column(this,0),a.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const a=t.elements;return this.set(a[0],a[4],a[8],a[1],a[5],a[9],a[2],a[6],a[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,a){const r=t.elements,c=a.elements,f=this.elements,d=r[0],h=r[3],v=r[6],x=r[1],y=r[4],p=r[7],_=r[2],M=r[5],A=r[8],w=c[0],b=c[3],S=c[6],N=c[1],U=c[4],O=c[7],G=c[2],P=c[5],I=c[8];return f[0]=d*w+h*N+v*G,f[3]=d*b+h*U+v*P,f[6]=d*S+h*O+v*I,f[1]=x*w+y*N+p*G,f[4]=x*b+y*U+p*P,f[7]=x*S+y*O+p*I,f[2]=_*w+M*N+A*G,f[5]=_*b+M*U+A*P,f[8]=_*S+M*O+A*I,this}multiplyScalar(t){const a=this.elements;return a[0]*=t,a[3]*=t,a[6]*=t,a[1]*=t,a[4]*=t,a[7]*=t,a[2]*=t,a[5]*=t,a[8]*=t,this}determinant(){const t=this.elements,a=t[0],r=t[1],c=t[2],f=t[3],d=t[4],h=t[5],v=t[6],x=t[7],y=t[8];return a*d*y-a*h*x-r*f*y+r*h*v+c*f*x-c*d*v}invert(){const t=this.elements,a=t[0],r=t[1],c=t[2],f=t[3],d=t[4],h=t[5],v=t[6],x=t[7],y=t[8],p=y*d-h*x,_=h*v-y*f,M=x*f-d*v,A=a*p+r*_+c*M;if(A===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/A;return t[0]=p*w,t[1]=(c*x-y*r)*w,t[2]=(h*r-c*d)*w,t[3]=_*w,t[4]=(y*a-c*v)*w,t[5]=(c*f-h*a)*w,t[6]=M*w,t[7]=(r*v-x*a)*w,t[8]=(d*a-r*f)*w,this}transpose(){let t;const a=this.elements;return t=a[1],a[1]=a[3],a[3]=t,t=a[2],a[2]=a[6],a[6]=t,t=a[5],a[5]=a[7],a[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const a=this.elements;return t[0]=a[0],t[1]=a[3],t[2]=a[6],t[3]=a[1],t[4]=a[4],t[5]=a[7],t[6]=a[2],t[7]=a[5],t[8]=a[8],this}setUvTransform(t,a,r,c,f,d,h){const v=Math.cos(f),x=Math.sin(f);return this.set(r*v,r*x,-r*(v*d+x*h)+d+t,-c*x,c*v,-c*(-x*d+v*h)+h+a,0,0,1),this}scale(t,a){return this.premultiply(sh.makeScale(t,a)),this}rotate(t){return this.premultiply(sh.makeRotation(-t)),this}translate(t,a){return this.premultiply(sh.makeTranslation(t,a)),this}makeTranslation(t,a){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,a,0,0,1),this}makeRotation(t){const a=Math.cos(t),r=Math.sin(t);return this.set(a,-r,0,r,a,0,0,0,1),this}makeScale(t,a){return this.set(t,0,0,0,a,0,0,0,1),this}equals(t){const a=this.elements,r=t.elements;for(let c=0;c<9;c++)if(a[c]!==r[c])return!1;return!0}fromArray(t,a=0){for(let r=0;r<9;r++)this.elements[r]=t[r+a];return this}toArray(t=[],a=0){const r=this.elements;return t[a]=r[0],t[a+1]=r[1],t[a+2]=r[2],t[a+3]=r[3],t[a+4]=r[4],t[a+5]=r[5],t[a+6]=r[6],t[a+7]=r[7],t[a+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const sh=new mt,av=new mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sv=new mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function oM(){const l={enabled:!0,workingColorSpace:Jr,spaces:{},convert:function(c,f,d){return this.enabled===!1||f===d||!f||!d||(this.spaces[f].transfer===Xt&&(c.r=Ea(c.r),c.g=Ea(c.g),c.b=Ea(c.b)),this.spaces[f].primaries!==this.spaces[d].primaries&&(c.applyMatrix3(this.spaces[f].toXYZ),c.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===Xt&&(c.r=Wr(c.r),c.g=Wr(c.g),c.b=Wr(c.b))),c},workingToColorSpace:function(c,f){return this.convert(c,this.workingColorSpace,f)},colorSpaceToWorking:function(c,f){return this.convert(c,f,this.workingColorSpace)},getPrimaries:function(c){return this.spaces[c].primaries},getTransfer:function(c){return c===os?pu:this.spaces[c].transfer},getToneMappingMode:function(c){return this.spaces[c].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(c,f=this.workingColorSpace){return c.fromArray(this.spaces[f].luminanceCoefficients)},define:function(c){Object.assign(this.spaces,c)},_getMatrix:function(c,f,d){return c.copy(this.spaces[f].toXYZ).multiply(this.spaces[d].fromXYZ)},_getDrawingBufferColorSpace:function(c){return this.spaces[c].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(c=this.workingColorSpace){return this.spaces[c].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(c,f){return co("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),l.workingToColorSpace(c,f)},toWorkingColorSpace:function(c,f){return co("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),l.colorSpaceToWorking(c,f)}},t=[.64,.33,.3,.6,.15,.06],a=[.2126,.7152,.0722],r=[.3127,.329];return l.define({[Jr]:{primaries:t,whitePoint:r,transfer:pu,toXYZ:av,fromXYZ:sv,luminanceCoefficients:a,workingColorSpaceConfig:{unpackColorSpace:_i},outputColorSpaceConfig:{drawingBufferColorSpace:_i}},[_i]:{primaries:t,whitePoint:r,transfer:Xt,toXYZ:av,fromXYZ:sv,luminanceCoefficients:a,outputColorSpaceConfig:{drawingBufferColorSpace:_i}}}),l}const Ot=oM();function Ea(l){return l<.04045?l*.0773993808:Math.pow(l*.9478672986+.0521327014,2.4)}function Wr(l){return l<.0031308?l*12.92:1.055*Math.pow(l,.41666)-.055}let Or;class cM{static getDataURL(t,a="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let r;if(t instanceof HTMLCanvasElement)r=t;else{Or===void 0&&(Or=xu("canvas")),Or.width=t.width,Or.height=t.height;const c=Or.getContext("2d");t instanceof ImageData?c.putImageData(t,0,0):c.drawImage(t,0,0,t.width,t.height),r=Or}return r.toDataURL(a)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const a=xu("canvas");a.width=t.width,a.height=t.height;const r=a.getContext("2d");r.drawImage(t,0,0,t.width,t.height);const c=r.getImageData(0,0,t.width,t.height),f=c.data;for(let d=0;d<f.length;d++)f[d]=Ea(f[d]/255)*255;return r.putImageData(c,0,0),a}else if(t.data){const a=t.data.slice(0);for(let r=0;r<a.length;r++)a instanceof Uint8Array||a instanceof Uint8ClampedArray?a[r]=Math.floor(Ea(a[r]/255)*255):a[r]=Ea(a[r]);return{data:a,width:t.width,height:t.height}}else return pt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let uM=0;class Np{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:uM++}),this.uuid=uo(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const a=this.data;return typeof HTMLVideoElement<"u"&&a instanceof HTMLVideoElement?t.set(a.videoWidth,a.videoHeight,0):a instanceof VideoFrame?t.set(a.displayHeight,a.displayWidth,0):a!==null?t.set(a.width,a.height,a.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const a=t===void 0||typeof t=="string";if(!a&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const r={uuid:this.uuid,url:""},c=this.data;if(c!==null){let f;if(Array.isArray(c)){f=[];for(let d=0,h=c.length;d<h;d++)c[d].isDataTexture?f.push(rh(c[d].image)):f.push(rh(c[d]))}else f=rh(c);r.url=f}return a||(t.images[this.uuid]=r),r}}function rh(l){return typeof HTMLImageElement<"u"&&l instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&l instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&l instanceof ImageBitmap?cM.getDataURL(l):l.data?{data:Array.from(l.data),width:l.width,height:l.height,type:l.data.constructor.name}:(pt("Texture: Unable to serialize Texture."),{})}let fM=0;const lh=new oe;class Gn extends tl{constructor(t=Gn.DEFAULT_IMAGE,a=Gn.DEFAULT_MAPPING,r=Sa,c=Sa,f=Si,d=Xs,h=Ui,v=Ta,x=Gn.DEFAULT_ANISOTROPY,y=os){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fM++}),this.uuid=uo(),this.name="",this.source=new Np(t),this.mipmaps=[],this.mapping=a,this.channel=0,this.wrapS=r,this.wrapT=c,this.magFilter=f,this.minFilter=d,this.anisotropy=x,this.format=h,this.internalFormat=null,this.type=v,this.offset=new Ut(0,0),this.repeat=new Ut(1,1),this.center=new Ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new mt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=y,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(lh).x}get height(){return this.source.getSize(lh).y}get depth(){return this.source.getSize(lh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,a){this.updateRanges.push({start:t,count:a})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const a in t){const r=t[a];if(r===void 0){pt(`Texture.setValues(): parameter '${a}' has value of undefined.`);continue}const c=this[a];if(c===void 0){pt(`Texture.setValues(): property '${a}' does not exist.`);continue}c&&r&&c.isVector2&&r.isVector2||c&&r&&c.isVector3&&r.isVector3||c&&r&&c.isMatrix3&&r.isMatrix3?c.copy(r):this[a]=r}}toJSON(t){const a=t===void 0||typeof t=="string";if(!a&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),a||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Kv)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Vh:t.x=t.x-Math.floor(t.x);break;case Sa:t.x=t.x<0?0:1;break;case jh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Vh:t.y=t.y-Math.floor(t.y);break;case Sa:t.y=t.y<0?0:1;break;case jh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Gn.DEFAULT_IMAGE=null;Gn.DEFAULT_MAPPING=Kv;Gn.DEFAULT_ANISOTROPY=1;class ln{constructor(t=0,a=0,r=0,c=1){ln.prototype.isVector4=!0,this.x=t,this.y=a,this.z=r,this.w=c}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,a,r,c){return this.x=t,this.y=a,this.z=r,this.w=c,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,a){switch(t){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;case 3:this.w=a;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,a){return this.x=t.x+a.x,this.y=t.y+a.y,this.z=t.z+a.z,this.w=t.w+a.w,this}addScaledVector(t,a){return this.x+=t.x*a,this.y+=t.y*a,this.z+=t.z*a,this.w+=t.w*a,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,a){return this.x=t.x-a.x,this.y=t.y-a.y,this.z=t.z-a.z,this.w=t.w-a.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const a=this.x,r=this.y,c=this.z,f=this.w,d=t.elements;return this.x=d[0]*a+d[4]*r+d[8]*c+d[12]*f,this.y=d[1]*a+d[5]*r+d[9]*c+d[13]*f,this.z=d[2]*a+d[6]*r+d[10]*c+d[14]*f,this.w=d[3]*a+d[7]*r+d[11]*c+d[15]*f,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const a=Math.sqrt(1-t.w*t.w);return a<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/a,this.y=t.y/a,this.z=t.z/a),this}setAxisAngleFromRotationMatrix(t){let a,r,c,f;const v=t.elements,x=v[0],y=v[4],p=v[8],_=v[1],M=v[5],A=v[9],w=v[2],b=v[6],S=v[10];if(Math.abs(y-_)<.01&&Math.abs(p-w)<.01&&Math.abs(A-b)<.01){if(Math.abs(y+_)<.1&&Math.abs(p+w)<.1&&Math.abs(A+b)<.1&&Math.abs(x+M+S-3)<.1)return this.set(1,0,0,0),this;a=Math.PI;const U=(x+1)/2,O=(M+1)/2,G=(S+1)/2,P=(y+_)/4,I=(p+w)/4,X=(A+b)/4;return U>O&&U>G?U<.01?(r=0,c=.707106781,f=.707106781):(r=Math.sqrt(U),c=P/r,f=I/r):O>G?O<.01?(r=.707106781,c=0,f=.707106781):(c=Math.sqrt(O),r=P/c,f=X/c):G<.01?(r=.707106781,c=.707106781,f=0):(f=Math.sqrt(G),r=I/f,c=X/f),this.set(r,c,f,a),this}let N=Math.sqrt((b-A)*(b-A)+(p-w)*(p-w)+(_-y)*(_-y));return Math.abs(N)<.001&&(N=1),this.x=(b-A)/N,this.y=(p-w)/N,this.z=(_-y)/N,this.w=Math.acos((x+M+S-1)/2),this}setFromMatrixPosition(t){const a=t.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this.w=a[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,a){return this.x=At(this.x,t.x,a.x),this.y=At(this.y,t.y,a.y),this.z=At(this.z,t.z,a.z),this.w=At(this.w,t.w,a.w),this}clampScalar(t,a){return this.x=At(this.x,t,a),this.y=At(this.y,t,a),this.z=At(this.z,t,a),this.w=At(this.w,t,a),this}clampLength(t,a){const r=this.length();return this.divideScalar(r||1).multiplyScalar(At(r,t,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,a){return this.x+=(t.x-this.x)*a,this.y+=(t.y-this.y)*a,this.z+=(t.z-this.z)*a,this.w+=(t.w-this.w)*a,this}lerpVectors(t,a,r){return this.x=t.x+(a.x-t.x)*r,this.y=t.y+(a.y-t.y)*r,this.z=t.z+(a.z-t.z)*r,this.w=t.w+(a.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,a=0){return this.x=t[a],this.y=t[a+1],this.z=t[a+2],this.w=t[a+3],this}toArray(t=[],a=0){return t[a]=this.x,t[a+1]=this.y,t[a+2]=this.z,t[a+3]=this.w,t}fromBufferAttribute(t,a){return this.x=t.getX(a),this.y=t.getY(a),this.z=t.getZ(a),this.w=t.getW(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class dM extends tl{constructor(t=1,a=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Si,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},r),this.isRenderTarget=!0,this.width=t,this.height=a,this.depth=r.depth,this.scissor=new ln(0,0,t,a),this.scissorTest=!1,this.viewport=new ln(0,0,t,a);const c={width:t,height:a,depth:r.depth},f=new Gn(c);this.textures=[];const d=r.count;for(let h=0;h<d;h++)this.textures[h]=f.clone(),this.textures[h].isRenderTargetTexture=!0,this.textures[h].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview}_setTextureOptions(t={}){const a={minFilter:Si,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(a.mapping=t.mapping),t.wrapS!==void 0&&(a.wrapS=t.wrapS),t.wrapT!==void 0&&(a.wrapT=t.wrapT),t.wrapR!==void 0&&(a.wrapR=t.wrapR),t.magFilter!==void 0&&(a.magFilter=t.magFilter),t.minFilter!==void 0&&(a.minFilter=t.minFilter),t.format!==void 0&&(a.format=t.format),t.type!==void 0&&(a.type=t.type),t.anisotropy!==void 0&&(a.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(a.colorSpace=t.colorSpace),t.flipY!==void 0&&(a.flipY=t.flipY),t.generateMipmaps!==void 0&&(a.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(a.internalFormat=t.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(a)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,a,r=1){if(this.width!==t||this.height!==a||this.depth!==r){this.width=t,this.height=a,this.depth=r;for(let c=0,f=this.textures.length;c<f;c++)this.textures[c].image.width=t,this.textures[c].image.height=a,this.textures[c].image.depth=r,this.textures[c].isData3DTexture!==!0&&(this.textures[c].isArrayTexture=this.textures[c].image.depth>1);this.dispose()}this.viewport.set(0,0,t,a),this.scissor.set(0,0,t,a)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let a=0,r=t.textures.length;a<r;a++){this.textures[a]=t.textures[a].clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;const c=Object.assign({},t.textures[a].image);this.textures[a].source=new Np(c)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ys extends dM{constructor(t=1,a=1,r={}){super(t,a,r),this.isWebGLRenderTarget=!0}}class l_ extends Gn{constructor(t=null,a=1,r=1,c=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:a,height:r,depth:c},this.magFilter=li,this.minFilter=li,this.wrapR=Sa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class hM extends Gn{constructor(t=null,a=1,r=1,c=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:a,height:r,depth:c},this.magFilter=li,this.minFilter=li,this.wrapR=Sa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ho{constructor(t=new oe(1/0,1/0,1/0),a=new oe(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=a}set(t,a){return this.min.copy(t),this.max.copy(a),this}setFromArray(t){this.makeEmpty();for(let a=0,r=t.length;a<r;a+=3)this.expandByPoint(Ci.fromArray(t,a));return this}setFromBufferAttribute(t){this.makeEmpty();for(let a=0,r=t.count;a<r;a++)this.expandByPoint(Ci.fromBufferAttribute(t,a));return this}setFromPoints(t){this.makeEmpty();for(let a=0,r=t.length;a<r;a++)this.expandByPoint(t[a]);return this}setFromCenterAndSize(t,a){const r=Ci.copy(a).multiplyScalar(.5);return this.min.copy(t).sub(r),this.max.copy(t).add(r),this}setFromObject(t,a=!1){return this.makeEmpty(),this.expandByObject(t,a)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,a=!1){t.updateWorldMatrix(!1,!1);const r=t.geometry;if(r!==void 0){const f=r.getAttribute("position");if(a===!0&&f!==void 0&&t.isInstancedMesh!==!0)for(let d=0,h=f.count;d<h;d++)t.isMesh===!0?t.getVertexPosition(d,Ci):Ci.fromBufferAttribute(f,d),Ci.applyMatrix4(t.matrixWorld),this.expandByPoint(Ci);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Vc.copy(t.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Vc.copy(r.boundingBox)),Vc.applyMatrix4(t.matrixWorld),this.union(Vc)}const c=t.children;for(let f=0,d=c.length;f<d;f++)this.expandByObject(c[f],a);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,a){return a.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ci),Ci.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let a,r;return t.normal.x>0?(a=t.normal.x*this.min.x,r=t.normal.x*this.max.x):(a=t.normal.x*this.max.x,r=t.normal.x*this.min.x),t.normal.y>0?(a+=t.normal.y*this.min.y,r+=t.normal.y*this.max.y):(a+=t.normal.y*this.max.y,r+=t.normal.y*this.min.y),t.normal.z>0?(a+=t.normal.z*this.min.z,r+=t.normal.z*this.max.z):(a+=t.normal.z*this.max.z,r+=t.normal.z*this.min.z),a<=-t.constant&&r>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Jl),jc.subVectors(this.max,Jl),Pr.subVectors(t.a,Jl),zr.subVectors(t.b,Jl),Ir.subVectors(t.c,Jl),ns.subVectors(zr,Pr),is.subVectors(Ir,zr),zs.subVectors(Pr,Ir);let a=[0,-ns.z,ns.y,0,-is.z,is.y,0,-zs.z,zs.y,ns.z,0,-ns.x,is.z,0,-is.x,zs.z,0,-zs.x,-ns.y,ns.x,0,-is.y,is.x,0,-zs.y,zs.x,0];return!oh(a,Pr,zr,Ir,jc)||(a=[1,0,0,0,1,0,0,0,1],!oh(a,Pr,zr,Ir,jc))?!1:(kc.crossVectors(ns,is),a=[kc.x,kc.y,kc.z],oh(a,Pr,zr,Ir,jc))}clampPoint(t,a){return a.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ci).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ci).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ha[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ha[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ha[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ha[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ha[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ha[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ha[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ha[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ha),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ha=[new oe,new oe,new oe,new oe,new oe,new oe,new oe,new oe],Ci=new oe,Vc=new ho,Pr=new oe,zr=new oe,Ir=new oe,ns=new oe,is=new oe,zs=new oe,Jl=new oe,jc=new oe,kc=new oe,Is=new oe;function oh(l,t,a,r,c){for(let f=0,d=l.length-3;f<=d;f+=3){Is.fromArray(l,f);const h=c.x*Math.abs(Is.x)+c.y*Math.abs(Is.y)+c.z*Math.abs(Is.z),v=t.dot(Is),x=a.dot(Is),y=r.dot(Is);if(Math.max(-Math.max(v,x,y),Math.min(v,x,y))>h)return!1}return!0}const pM=new ho,$l=new oe,ch=new oe;class _u{constructor(t=new oe,a=-1){this.isSphere=!0,this.center=t,this.radius=a}set(t,a){return this.center.copy(t),this.radius=a,this}setFromPoints(t,a){const r=this.center;a!==void 0?r.copy(a):pM.setFromPoints(t).getCenter(r);let c=0;for(let f=0,d=t.length;f<d;f++)c=Math.max(c,r.distanceToSquared(t[f]));return this.radius=Math.sqrt(c),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const a=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=a*a}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,a){const r=this.center.distanceToSquared(t);return a.copy(t),r>this.radius*this.radius&&(a.sub(this.center).normalize(),a.multiplyScalar(this.radius).add(this.center)),a}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$l.subVectors(t,this.center);const a=$l.lengthSq();if(a>this.radius*this.radius){const r=Math.sqrt(a),c=(r-this.radius)*.5;this.center.addScaledVector($l,c/r),this.radius+=c}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ch.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($l.copy(t.center).add(ch)),this.expandByPoint($l.copy(t.center).sub(ch))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const pa=new oe,uh=new oe,Xc=new oe,as=new oe,fh=new oe,qc=new oe,dh=new oe;class o_{constructor(t=new oe,a=new oe(0,0,-1)){this.origin=t,this.direction=a}set(t,a){return this.origin.copy(t),this.direction.copy(a),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,a){return a.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,pa)),this}closestPointToPoint(t,a){a.subVectors(t,this.origin);const r=a.dot(this.direction);return r<0?a.copy(this.origin):a.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const a=pa.subVectors(t,this.origin).dot(this.direction);return a<0?this.origin.distanceToSquared(t):(pa.copy(this.origin).addScaledVector(this.direction,a),pa.distanceToSquared(t))}distanceSqToSegment(t,a,r,c){uh.copy(t).add(a).multiplyScalar(.5),Xc.copy(a).sub(t).normalize(),as.copy(this.origin).sub(uh);const f=t.distanceTo(a)*.5,d=-this.direction.dot(Xc),h=as.dot(this.direction),v=-as.dot(Xc),x=as.lengthSq(),y=Math.abs(1-d*d);let p,_,M,A;if(y>0)if(p=d*v-h,_=d*h-v,A=f*y,p>=0)if(_>=-A)if(_<=A){const w=1/y;p*=w,_*=w,M=p*(p+d*_+2*h)+_*(d*p+_+2*v)+x}else _=f,p=Math.max(0,-(d*_+h)),M=-p*p+_*(_+2*v)+x;else _=-f,p=Math.max(0,-(d*_+h)),M=-p*p+_*(_+2*v)+x;else _<=-A?(p=Math.max(0,-(-d*f+h)),_=p>0?-f:Math.min(Math.max(-f,-v),f),M=-p*p+_*(_+2*v)+x):_<=A?(p=0,_=Math.min(Math.max(-f,-v),f),M=_*(_+2*v)+x):(p=Math.max(0,-(d*f+h)),_=p>0?f:Math.min(Math.max(-f,-v),f),M=-p*p+_*(_+2*v)+x);else _=d>0?-f:f,p=Math.max(0,-(d*_+h)),M=-p*p+_*(_+2*v)+x;return r&&r.copy(this.origin).addScaledVector(this.direction,p),c&&c.copy(uh).addScaledVector(Xc,_),M}intersectSphere(t,a){pa.subVectors(t.center,this.origin);const r=pa.dot(this.direction),c=pa.dot(pa)-r*r,f=t.radius*t.radius;if(c>f)return null;const d=Math.sqrt(f-c),h=r-d,v=r+d;return v<0?null:h<0?this.at(v,a):this.at(h,a)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const a=t.normal.dot(this.direction);if(a===0)return t.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(t.normal)+t.constant)/a;return r>=0?r:null}intersectPlane(t,a){const r=this.distanceToPlane(t);return r===null?null:this.at(r,a)}intersectsPlane(t){const a=t.distanceToPoint(this.origin);return a===0||t.normal.dot(this.direction)*a<0}intersectBox(t,a){let r,c,f,d,h,v;const x=1/this.direction.x,y=1/this.direction.y,p=1/this.direction.z,_=this.origin;return x>=0?(r=(t.min.x-_.x)*x,c=(t.max.x-_.x)*x):(r=(t.max.x-_.x)*x,c=(t.min.x-_.x)*x),y>=0?(f=(t.min.y-_.y)*y,d=(t.max.y-_.y)*y):(f=(t.max.y-_.y)*y,d=(t.min.y-_.y)*y),r>d||f>c||((f>r||isNaN(r))&&(r=f),(d<c||isNaN(c))&&(c=d),p>=0?(h=(t.min.z-_.z)*p,v=(t.max.z-_.z)*p):(h=(t.max.z-_.z)*p,v=(t.min.z-_.z)*p),r>v||h>c)||((h>r||r!==r)&&(r=h),(v<c||c!==c)&&(c=v),c<0)?null:this.at(r>=0?r:c,a)}intersectsBox(t){return this.intersectBox(t,pa)!==null}intersectTriangle(t,a,r,c,f){fh.subVectors(a,t),qc.subVectors(r,t),dh.crossVectors(fh,qc);let d=this.direction.dot(dh),h;if(d>0){if(c)return null;h=1}else if(d<0)h=-1,d=-d;else return null;as.subVectors(this.origin,t);const v=h*this.direction.dot(qc.crossVectors(as,qc));if(v<0)return null;const x=h*this.direction.dot(fh.cross(as));if(x<0||v+x>d)return null;const y=-h*as.dot(dh);return y<0?null:this.at(y/d,f)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class pn{constructor(t,a,r,c,f,d,h,v,x,y,p,_,M,A,w,b){pn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,a,r,c,f,d,h,v,x,y,p,_,M,A,w,b)}set(t,a,r,c,f,d,h,v,x,y,p,_,M,A,w,b){const S=this.elements;return S[0]=t,S[4]=a,S[8]=r,S[12]=c,S[1]=f,S[5]=d,S[9]=h,S[13]=v,S[2]=x,S[6]=y,S[10]=p,S[14]=_,S[3]=M,S[7]=A,S[11]=w,S[15]=b,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pn().fromArray(this.elements)}copy(t){const a=this.elements,r=t.elements;return a[0]=r[0],a[1]=r[1],a[2]=r[2],a[3]=r[3],a[4]=r[4],a[5]=r[5],a[6]=r[6],a[7]=r[7],a[8]=r[8],a[9]=r[9],a[10]=r[10],a[11]=r[11],a[12]=r[12],a[13]=r[13],a[14]=r[14],a[15]=r[15],this}copyPosition(t){const a=this.elements,r=t.elements;return a[12]=r[12],a[13]=r[13],a[14]=r[14],this}setFromMatrix3(t){const a=t.elements;return this.set(a[0],a[3],a[6],0,a[1],a[4],a[7],0,a[2],a[5],a[8],0,0,0,0,1),this}extractBasis(t,a,r){return t.setFromMatrixColumn(this,0),a.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(t,a,r){return this.set(t.x,a.x,r.x,0,t.y,a.y,r.y,0,t.z,a.z,r.z,0,0,0,0,1),this}extractRotation(t){const a=this.elements,r=t.elements,c=1/Br.setFromMatrixColumn(t,0).length(),f=1/Br.setFromMatrixColumn(t,1).length(),d=1/Br.setFromMatrixColumn(t,2).length();return a[0]=r[0]*c,a[1]=r[1]*c,a[2]=r[2]*c,a[3]=0,a[4]=r[4]*f,a[5]=r[5]*f,a[6]=r[6]*f,a[7]=0,a[8]=r[8]*d,a[9]=r[9]*d,a[10]=r[10]*d,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromEuler(t){const a=this.elements,r=t.x,c=t.y,f=t.z,d=Math.cos(r),h=Math.sin(r),v=Math.cos(c),x=Math.sin(c),y=Math.cos(f),p=Math.sin(f);if(t.order==="XYZ"){const _=d*y,M=d*p,A=h*y,w=h*p;a[0]=v*y,a[4]=-v*p,a[8]=x,a[1]=M+A*x,a[5]=_-w*x,a[9]=-h*v,a[2]=w-_*x,a[6]=A+M*x,a[10]=d*v}else if(t.order==="YXZ"){const _=v*y,M=v*p,A=x*y,w=x*p;a[0]=_+w*h,a[4]=A*h-M,a[8]=d*x,a[1]=d*p,a[5]=d*y,a[9]=-h,a[2]=M*h-A,a[6]=w+_*h,a[10]=d*v}else if(t.order==="ZXY"){const _=v*y,M=v*p,A=x*y,w=x*p;a[0]=_-w*h,a[4]=-d*p,a[8]=A+M*h,a[1]=M+A*h,a[5]=d*y,a[9]=w-_*h,a[2]=-d*x,a[6]=h,a[10]=d*v}else if(t.order==="ZYX"){const _=d*y,M=d*p,A=h*y,w=h*p;a[0]=v*y,a[4]=A*x-M,a[8]=_*x+w,a[1]=v*p,a[5]=w*x+_,a[9]=M*x-A,a[2]=-x,a[6]=h*v,a[10]=d*v}else if(t.order==="YZX"){const _=d*v,M=d*x,A=h*v,w=h*x;a[0]=v*y,a[4]=w-_*p,a[8]=A*p+M,a[1]=p,a[5]=d*y,a[9]=-h*y,a[2]=-x*y,a[6]=M*p+A,a[10]=_-w*p}else if(t.order==="XZY"){const _=d*v,M=d*x,A=h*v,w=h*x;a[0]=v*y,a[4]=-p,a[8]=x*y,a[1]=_*p+w,a[5]=d*y,a[9]=M*p-A,a[2]=A*p-M,a[6]=h*y,a[10]=w*p+_}return a[3]=0,a[7]=0,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromQuaternion(t){return this.compose(mM,t,xM)}lookAt(t,a,r){const c=this.elements;return si.subVectors(t,a),si.lengthSq()===0&&(si.z=1),si.normalize(),ss.crossVectors(r,si),ss.lengthSq()===0&&(Math.abs(r.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),ss.crossVectors(r,si)),ss.normalize(),Yc.crossVectors(si,ss),c[0]=ss.x,c[4]=Yc.x,c[8]=si.x,c[1]=ss.y,c[5]=Yc.y,c[9]=si.y,c[2]=ss.z,c[6]=Yc.z,c[10]=si.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,a){const r=t.elements,c=a.elements,f=this.elements,d=r[0],h=r[4],v=r[8],x=r[12],y=r[1],p=r[5],_=r[9],M=r[13],A=r[2],w=r[6],b=r[10],S=r[14],N=r[3],U=r[7],O=r[11],G=r[15],P=c[0],I=c[4],X=c[8],D=c[12],C=c[1],j=c[5],ne=c[9],ce=c[13],xe=c[2],fe=c[6],Z=c[10],re=c[14],Q=c[3],ve=c[7],_e=c[11],Xe=c[15];return f[0]=d*P+h*C+v*xe+x*Q,f[4]=d*I+h*j+v*fe+x*ve,f[8]=d*X+h*ne+v*Z+x*_e,f[12]=d*D+h*ce+v*re+x*Xe,f[1]=y*P+p*C+_*xe+M*Q,f[5]=y*I+p*j+_*fe+M*ve,f[9]=y*X+p*ne+_*Z+M*_e,f[13]=y*D+p*ce+_*re+M*Xe,f[2]=A*P+w*C+b*xe+S*Q,f[6]=A*I+w*j+b*fe+S*ve,f[10]=A*X+w*ne+b*Z+S*_e,f[14]=A*D+w*ce+b*re+S*Xe,f[3]=N*P+U*C+O*xe+G*Q,f[7]=N*I+U*j+O*fe+G*ve,f[11]=N*X+U*ne+O*Z+G*_e,f[15]=N*D+U*ce+O*re+G*Xe,this}multiplyScalar(t){const a=this.elements;return a[0]*=t,a[4]*=t,a[8]*=t,a[12]*=t,a[1]*=t,a[5]*=t,a[9]*=t,a[13]*=t,a[2]*=t,a[6]*=t,a[10]*=t,a[14]*=t,a[3]*=t,a[7]*=t,a[11]*=t,a[15]*=t,this}determinant(){const t=this.elements,a=t[0],r=t[4],c=t[8],f=t[12],d=t[1],h=t[5],v=t[9],x=t[13],y=t[2],p=t[6],_=t[10],M=t[14],A=t[3],w=t[7],b=t[11],S=t[15];return A*(+f*v*p-c*x*p-f*h*_+r*x*_+c*h*M-r*v*M)+w*(+a*v*M-a*x*_+f*d*_-c*d*M+c*x*y-f*v*y)+b*(+a*x*p-a*h*M-f*d*p+r*d*M+f*h*y-r*x*y)+S*(-c*h*y-a*v*p+a*h*_+c*d*p-r*d*_+r*v*y)}transpose(){const t=this.elements;let a;return a=t[1],t[1]=t[4],t[4]=a,a=t[2],t[2]=t[8],t[8]=a,a=t[6],t[6]=t[9],t[9]=a,a=t[3],t[3]=t[12],t[12]=a,a=t[7],t[7]=t[13],t[13]=a,a=t[11],t[11]=t[14],t[14]=a,this}setPosition(t,a,r){const c=this.elements;return t.isVector3?(c[12]=t.x,c[13]=t.y,c[14]=t.z):(c[12]=t,c[13]=a,c[14]=r),this}invert(){const t=this.elements,a=t[0],r=t[1],c=t[2],f=t[3],d=t[4],h=t[5],v=t[6],x=t[7],y=t[8],p=t[9],_=t[10],M=t[11],A=t[12],w=t[13],b=t[14],S=t[15],N=p*b*x-w*_*x+w*v*M-h*b*M-p*v*S+h*_*S,U=A*_*x-y*b*x-A*v*M+d*b*M+y*v*S-d*_*S,O=y*w*x-A*p*x+A*h*M-d*w*M-y*h*S+d*p*S,G=A*p*v-y*w*v-A*h*_+d*w*_+y*h*b-d*p*b,P=a*N+r*U+c*O+f*G;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/P;return t[0]=N*I,t[1]=(w*_*f-p*b*f-w*c*M+r*b*M+p*c*S-r*_*S)*I,t[2]=(h*b*f-w*v*f+w*c*x-r*b*x-h*c*S+r*v*S)*I,t[3]=(p*v*f-h*_*f-p*c*x+r*_*x+h*c*M-r*v*M)*I,t[4]=U*I,t[5]=(y*b*f-A*_*f+A*c*M-a*b*M-y*c*S+a*_*S)*I,t[6]=(A*v*f-d*b*f-A*c*x+a*b*x+d*c*S-a*v*S)*I,t[7]=(d*_*f-y*v*f+y*c*x-a*_*x-d*c*M+a*v*M)*I,t[8]=O*I,t[9]=(A*p*f-y*w*f-A*r*M+a*w*M+y*r*S-a*p*S)*I,t[10]=(d*w*f-A*h*f+A*r*x-a*w*x-d*r*S+a*h*S)*I,t[11]=(y*h*f-d*p*f-y*r*x+a*p*x+d*r*M-a*h*M)*I,t[12]=G*I,t[13]=(y*w*c-A*p*c+A*r*_-a*w*_-y*r*b+a*p*b)*I,t[14]=(A*h*c-d*w*c-A*r*v+a*w*v+d*r*b-a*h*b)*I,t[15]=(d*p*c-y*h*c+y*r*v-a*p*v-d*r*_+a*h*_)*I,this}scale(t){const a=this.elements,r=t.x,c=t.y,f=t.z;return a[0]*=r,a[4]*=c,a[8]*=f,a[1]*=r,a[5]*=c,a[9]*=f,a[2]*=r,a[6]*=c,a[10]*=f,a[3]*=r,a[7]*=c,a[11]*=f,this}getMaxScaleOnAxis(){const t=this.elements,a=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],c=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(a,r,c))}makeTranslation(t,a,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,a,0,0,1,r,0,0,0,1),this}makeRotationX(t){const a=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,a,-r,0,0,r,a,0,0,0,0,1),this}makeRotationY(t){const a=Math.cos(t),r=Math.sin(t);return this.set(a,0,r,0,0,1,0,0,-r,0,a,0,0,0,0,1),this}makeRotationZ(t){const a=Math.cos(t),r=Math.sin(t);return this.set(a,-r,0,0,r,a,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,a){const r=Math.cos(a),c=Math.sin(a),f=1-r,d=t.x,h=t.y,v=t.z,x=f*d,y=f*h;return this.set(x*d+r,x*h-c*v,x*v+c*h,0,x*h+c*v,y*h+r,y*v-c*d,0,x*v-c*h,y*v+c*d,f*v*v+r,0,0,0,0,1),this}makeScale(t,a,r){return this.set(t,0,0,0,0,a,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,a,r,c,f,d){return this.set(1,r,f,0,t,1,d,0,a,c,1,0,0,0,0,1),this}compose(t,a,r){const c=this.elements,f=a._x,d=a._y,h=a._z,v=a._w,x=f+f,y=d+d,p=h+h,_=f*x,M=f*y,A=f*p,w=d*y,b=d*p,S=h*p,N=v*x,U=v*y,O=v*p,G=r.x,P=r.y,I=r.z;return c[0]=(1-(w+S))*G,c[1]=(M+O)*G,c[2]=(A-U)*G,c[3]=0,c[4]=(M-O)*P,c[5]=(1-(_+S))*P,c[6]=(b+N)*P,c[7]=0,c[8]=(A+U)*I,c[9]=(b-N)*I,c[10]=(1-(_+w))*I,c[11]=0,c[12]=t.x,c[13]=t.y,c[14]=t.z,c[15]=1,this}decompose(t,a,r){const c=this.elements;let f=Br.set(c[0],c[1],c[2]).length();const d=Br.set(c[4],c[5],c[6]).length(),h=Br.set(c[8],c[9],c[10]).length();this.determinant()<0&&(f=-f),t.x=c[12],t.y=c[13],t.z=c[14],wi.copy(this);const x=1/f,y=1/d,p=1/h;return wi.elements[0]*=x,wi.elements[1]*=x,wi.elements[2]*=x,wi.elements[4]*=y,wi.elements[5]*=y,wi.elements[6]*=y,wi.elements[8]*=p,wi.elements[9]*=p,wi.elements[10]*=p,a.setFromRotationMatrix(wi),r.x=f,r.y=d,r.z=h,this}makePerspective(t,a,r,c,f,d,h=Wi,v=!1){const x=this.elements,y=2*f/(a-t),p=2*f/(r-c),_=(a+t)/(a-t),M=(r+c)/(r-c);let A,w;if(v)A=f/(d-f),w=d*f/(d-f);else if(h===Wi)A=-(d+f)/(d-f),w=-2*d*f/(d-f);else if(h===mu)A=-d/(d-f),w=-d*f/(d-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return x[0]=y,x[4]=0,x[8]=_,x[12]=0,x[1]=0,x[5]=p,x[9]=M,x[13]=0,x[2]=0,x[6]=0,x[10]=A,x[14]=w,x[3]=0,x[7]=0,x[11]=-1,x[15]=0,this}makeOrthographic(t,a,r,c,f,d,h=Wi,v=!1){const x=this.elements,y=2/(a-t),p=2/(r-c),_=-(a+t)/(a-t),M=-(r+c)/(r-c);let A,w;if(v)A=1/(d-f),w=d/(d-f);else if(h===Wi)A=-2/(d-f),w=-(d+f)/(d-f);else if(h===mu)A=-1/(d-f),w=-f/(d-f);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return x[0]=y,x[4]=0,x[8]=0,x[12]=_,x[1]=0,x[5]=p,x[9]=0,x[13]=M,x[2]=0,x[6]=0,x[10]=A,x[14]=w,x[3]=0,x[7]=0,x[11]=0,x[15]=1,this}equals(t){const a=this.elements,r=t.elements;for(let c=0;c<16;c++)if(a[c]!==r[c])return!1;return!0}fromArray(t,a=0){for(let r=0;r<16;r++)this.elements[r]=t[r+a];return this}toArray(t=[],a=0){const r=this.elements;return t[a]=r[0],t[a+1]=r[1],t[a+2]=r[2],t[a+3]=r[3],t[a+4]=r[4],t[a+5]=r[5],t[a+6]=r[6],t[a+7]=r[7],t[a+8]=r[8],t[a+9]=r[9],t[a+10]=r[10],t[a+11]=r[11],t[a+12]=r[12],t[a+13]=r[13],t[a+14]=r[14],t[a+15]=r[15],t}}const Br=new oe,wi=new pn,mM=new oe(0,0,0),xM=new oe(1,1,1),ss=new oe,Yc=new oe,si=new oe,rv=new pn,lv=new fo;class Ki{constructor(t=0,a=0,r=0,c=Ki.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=a,this._z=r,this._order=c}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,a,r,c=this._order){return this._x=t,this._y=a,this._z=r,this._order=c,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,a=this._order,r=!0){const c=t.elements,f=c[0],d=c[4],h=c[8],v=c[1],x=c[5],y=c[9],p=c[2],_=c[6],M=c[10];switch(a){case"XYZ":this._y=Math.asin(At(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-y,M),this._z=Math.atan2(-d,f)):(this._x=Math.atan2(_,x),this._z=0);break;case"YXZ":this._x=Math.asin(-At(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(h,M),this._z=Math.atan2(v,x)):(this._y=Math.atan2(-p,f),this._z=0);break;case"ZXY":this._x=Math.asin(At(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-p,M),this._z=Math.atan2(-d,x)):(this._y=0,this._z=Math.atan2(v,f));break;case"ZYX":this._y=Math.asin(-At(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(_,M),this._z=Math.atan2(v,f)):(this._x=0,this._z=Math.atan2(-d,x));break;case"YZX":this._z=Math.asin(At(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(-y,x),this._y=Math.atan2(-p,f)):(this._x=0,this._y=Math.atan2(h,M));break;case"XZY":this._z=Math.asin(-At(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(_,x),this._y=Math.atan2(h,f)):(this._x=Math.atan2(-y,M),this._y=0);break;default:pt("Euler: .setFromRotationMatrix() encountered an unknown order: "+a)}return this._order=a,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,a,r){return rv.makeRotationFromQuaternion(t),this.setFromRotationMatrix(rv,a,r)}setFromVector3(t,a=this._order){return this.set(t.x,t.y,t.z,a)}reorder(t){return lv.setFromEuler(this),this.setFromQuaternion(lv,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],a=0){return t[a]=this._x,t[a+1]=this._y,t[a+2]=this._z,t[a+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ki.DEFAULT_ORDER="XYZ";class c_{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let gM=0;const ov=new oe,Fr=new fo,ma=new pn,Wc=new oe,eo=new oe,vM=new oe,_M=new fo,cv=new oe(1,0,0),uv=new oe(0,1,0),fv=new oe(0,0,1),dv={type:"added"},yM={type:"removed"},Hr={type:"childadded",child:null},hh={type:"childremoved",child:null};class Kn extends tl{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gM++}),this.uuid=uo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Kn.DEFAULT_UP.clone();const t=new oe,a=new Ki,r=new fo,c=new oe(1,1,1);function f(){r.setFromEuler(a,!1)}function d(){a.setFromQuaternion(r,void 0,!1)}a._onChange(f),r._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:a},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:c},modelViewMatrix:{value:new pn},normalMatrix:{value:new mt}}),this.matrix=new pn,this.matrixWorld=new pn,this.matrixAutoUpdate=Kn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Kn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new c_,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,a){this.quaternion.setFromAxisAngle(t,a)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,a){return Fr.setFromAxisAngle(t,a),this.quaternion.multiply(Fr),this}rotateOnWorldAxis(t,a){return Fr.setFromAxisAngle(t,a),this.quaternion.premultiply(Fr),this}rotateX(t){return this.rotateOnAxis(cv,t)}rotateY(t){return this.rotateOnAxis(uv,t)}rotateZ(t){return this.rotateOnAxis(fv,t)}translateOnAxis(t,a){return ov.copy(t).applyQuaternion(this.quaternion),this.position.add(ov.multiplyScalar(a)),this}translateX(t){return this.translateOnAxis(cv,t)}translateY(t){return this.translateOnAxis(uv,t)}translateZ(t){return this.translateOnAxis(fv,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ma.copy(this.matrixWorld).invert())}lookAt(t,a,r){t.isVector3?Wc.copy(t):Wc.set(t,a,r);const c=this.parent;this.updateWorldMatrix(!0,!1),eo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ma.lookAt(eo,Wc,this.up):ma.lookAt(Wc,eo,this.up),this.quaternion.setFromRotationMatrix(ma),c&&(ma.extractRotation(c.matrixWorld),Fr.setFromRotationMatrix(ma),this.quaternion.premultiply(Fr.invert()))}add(t){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.add(arguments[a]);return this}return t===this?(rn("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(dv),Hr.child=t,this.dispatchEvent(Hr),Hr.child=null):rn("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const a=this.children.indexOf(t);return a!==-1&&(t.parent=null,this.children.splice(a,1),t.dispatchEvent(yM),hh.child=t,this.dispatchEvent(hh),hh.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ma.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ma.multiply(t.parent.matrixWorld)),t.applyMatrix4(ma),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(dv),Hr.child=t,this.dispatchEvent(Hr),Hr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,a){if(this[t]===a)return this;for(let r=0,c=this.children.length;r<c;r++){const d=this.children[r].getObjectByProperty(t,a);if(d!==void 0)return d}}getObjectsByProperty(t,a,r=[]){this[t]===a&&r.push(this);const c=this.children;for(let f=0,d=c.length;f<d;f++)c[f].getObjectsByProperty(t,a,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eo,t,vM),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eo,_M,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const a=this.matrixWorld.elements;return t.set(a[8],a[9],a[10]).normalize()}raycast(){}traverse(t){t(this);const a=this.children;for(let r=0,c=a.length;r<c;r++)a[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const a=this.children;for(let r=0,c=a.length;r<c;r++)a[r].traverseVisible(t)}traverseAncestors(t){const a=this.parent;a!==null&&(t(a),a.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const a=this.children;for(let r=0,c=a.length;r<c;r++)a[r].updateMatrixWorld(t)}updateWorldMatrix(t,a){const r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),a===!0){const c=this.children;for(let f=0,d=c.length;f<d;f++)c[f].updateWorldMatrix(!1,!0)}}toJSON(t){const a=t===void 0||typeof t=="string",r={};a&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const c={};c.uuid=this.uuid,c.type=this.type,this.name!==""&&(c.name=this.name),this.castShadow===!0&&(c.castShadow=!0),this.receiveShadow===!0&&(c.receiveShadow=!0),this.visible===!1&&(c.visible=!1),this.frustumCulled===!1&&(c.frustumCulled=!1),this.renderOrder!==0&&(c.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(c.userData=this.userData),c.layers=this.layers.mask,c.matrix=this.matrix.toArray(),c.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(c.matrixAutoUpdate=!1),this.isInstancedMesh&&(c.type="InstancedMesh",c.count=this.count,c.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(c.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(c.type="BatchedMesh",c.perObjectFrustumCulled=this.perObjectFrustumCulled,c.sortObjects=this.sortObjects,c.drawRanges=this._drawRanges,c.reservedRanges=this._reservedRanges,c.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),c.instanceInfo=this._instanceInfo.map(h=>({...h})),c.availableInstanceIds=this._availableInstanceIds.slice(),c.availableGeometryIds=this._availableGeometryIds.slice(),c.nextIndexStart=this._nextIndexStart,c.nextVertexStart=this._nextVertexStart,c.geometryCount=this._geometryCount,c.maxInstanceCount=this._maxInstanceCount,c.maxVertexCount=this._maxVertexCount,c.maxIndexCount=this._maxIndexCount,c.geometryInitialized=this._geometryInitialized,c.matricesTexture=this._matricesTexture.toJSON(t),c.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(c.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(c.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(c.boundingBox=this.boundingBox.toJSON()));function f(h,v){return h[v.uuid]===void 0&&(h[v.uuid]=v.toJSON(t)),v.uuid}if(this.isScene)this.background&&(this.background.isColor?c.background=this.background.toJSON():this.background.isTexture&&(c.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(c.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){c.geometry=f(t.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const v=h.shapes;if(Array.isArray(v))for(let x=0,y=v.length;x<y;x++){const p=v[x];f(t.shapes,p)}else f(t.shapes,v)}}if(this.isSkinnedMesh&&(c.bindMode=this.bindMode,c.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(t.skeletons,this.skeleton),c.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let v=0,x=this.material.length;v<x;v++)h.push(f(t.materials,this.material[v]));c.material=h}else c.material=f(t.materials,this.material);if(this.children.length>0){c.children=[];for(let h=0;h<this.children.length;h++)c.children.push(this.children[h].toJSON(t).object)}if(this.animations.length>0){c.animations=[];for(let h=0;h<this.animations.length;h++){const v=this.animations[h];c.animations.push(f(t.animations,v))}}if(a){const h=d(t.geometries),v=d(t.materials),x=d(t.textures),y=d(t.images),p=d(t.shapes),_=d(t.skeletons),M=d(t.animations),A=d(t.nodes);h.length>0&&(r.geometries=h),v.length>0&&(r.materials=v),x.length>0&&(r.textures=x),y.length>0&&(r.images=y),p.length>0&&(r.shapes=p),_.length>0&&(r.skeletons=_),M.length>0&&(r.animations=M),A.length>0&&(r.nodes=A)}return r.object=c,r;function d(h){const v=[];for(const x in h){const y=h[x];delete y.metadata,v.push(y)}return v}}clone(t){return new this.constructor().copy(this,t)}copy(t,a=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),a===!0)for(let r=0;r<t.children.length;r++){const c=t.children[r];this.add(c.clone())}return this}}Kn.DEFAULT_UP=new oe(0,1,0);Kn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Kn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ni=new oe,xa=new oe,ph=new oe,ga=new oe,Gr=new oe,Vr=new oe,hv=new oe,mh=new oe,xh=new oe,gh=new oe,vh=new ln,_h=new ln,yh=new ln;class Di{constructor(t=new oe,a=new oe,r=new oe){this.a=t,this.b=a,this.c=r}static getNormal(t,a,r,c){c.subVectors(r,a),Ni.subVectors(t,a),c.cross(Ni);const f=c.lengthSq();return f>0?c.multiplyScalar(1/Math.sqrt(f)):c.set(0,0,0)}static getBarycoord(t,a,r,c,f){Ni.subVectors(c,a),xa.subVectors(r,a),ph.subVectors(t,a);const d=Ni.dot(Ni),h=Ni.dot(xa),v=Ni.dot(ph),x=xa.dot(xa),y=xa.dot(ph),p=d*x-h*h;if(p===0)return f.set(0,0,0),null;const _=1/p,M=(x*v-h*y)*_,A=(d*y-h*v)*_;return f.set(1-M-A,A,M)}static containsPoint(t,a,r,c){return this.getBarycoord(t,a,r,c,ga)===null?!1:ga.x>=0&&ga.y>=0&&ga.x+ga.y<=1}static getInterpolation(t,a,r,c,f,d,h,v){return this.getBarycoord(t,a,r,c,ga)===null?(v.x=0,v.y=0,"z"in v&&(v.z=0),"w"in v&&(v.w=0),null):(v.setScalar(0),v.addScaledVector(f,ga.x),v.addScaledVector(d,ga.y),v.addScaledVector(h,ga.z),v)}static getInterpolatedAttribute(t,a,r,c,f,d){return vh.setScalar(0),_h.setScalar(0),yh.setScalar(0),vh.fromBufferAttribute(t,a),_h.fromBufferAttribute(t,r),yh.fromBufferAttribute(t,c),d.setScalar(0),d.addScaledVector(vh,f.x),d.addScaledVector(_h,f.y),d.addScaledVector(yh,f.z),d}static isFrontFacing(t,a,r,c){return Ni.subVectors(r,a),xa.subVectors(t,a),Ni.cross(xa).dot(c)<0}set(t,a,r){return this.a.copy(t),this.b.copy(a),this.c.copy(r),this}setFromPointsAndIndices(t,a,r,c){return this.a.copy(t[a]),this.b.copy(t[r]),this.c.copy(t[c]),this}setFromAttributeAndIndices(t,a,r,c){return this.a.fromBufferAttribute(t,a),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,c),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ni.subVectors(this.c,this.b),xa.subVectors(this.a,this.b),Ni.cross(xa).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Di.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,a){return Di.getBarycoord(t,this.a,this.b,this.c,a)}getInterpolation(t,a,r,c,f){return Di.getInterpolation(t,this.a,this.b,this.c,a,r,c,f)}containsPoint(t){return Di.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Di.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,a){const r=this.a,c=this.b,f=this.c;let d,h;Gr.subVectors(c,r),Vr.subVectors(f,r),mh.subVectors(t,r);const v=Gr.dot(mh),x=Vr.dot(mh);if(v<=0&&x<=0)return a.copy(r);xh.subVectors(t,c);const y=Gr.dot(xh),p=Vr.dot(xh);if(y>=0&&p<=y)return a.copy(c);const _=v*p-y*x;if(_<=0&&v>=0&&y<=0)return d=v/(v-y),a.copy(r).addScaledVector(Gr,d);gh.subVectors(t,f);const M=Gr.dot(gh),A=Vr.dot(gh);if(A>=0&&M<=A)return a.copy(f);const w=M*x-v*A;if(w<=0&&x>=0&&A<=0)return h=x/(x-A),a.copy(r).addScaledVector(Vr,h);const b=y*A-M*p;if(b<=0&&p-y>=0&&M-A>=0)return hv.subVectors(f,c),h=(p-y)/(p-y+(M-A)),a.copy(c).addScaledVector(hv,h);const S=1/(b+w+_);return d=w*S,h=_*S,a.copy(r).addScaledVector(Gr,d).addScaledVector(Vr,h)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const u_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rs={h:0,s:0,l:0},Zc={h:0,s:0,l:0};function Sh(l,t,a){return a<0&&(a+=1),a>1&&(a-=1),a<1/6?l+(t-l)*6*a:a<1/2?t:a<2/3?l+(t-l)*6*(2/3-a):l}class Dt{constructor(t,a,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,a,r)}set(t,a,r){if(a===void 0&&r===void 0){const c=t;c&&c.isColor?this.copy(c):typeof c=="number"?this.setHex(c):typeof c=="string"&&this.setStyle(c)}else this.setRGB(t,a,r);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,a=_i){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ot.colorSpaceToWorking(this,a),this}setRGB(t,a,r,c=Ot.workingColorSpace){return this.r=t,this.g=a,this.b=r,Ot.colorSpaceToWorking(this,c),this}setHSL(t,a,r,c=Ot.workingColorSpace){if(t=lM(t,1),a=At(a,0,1),r=At(r,0,1),a===0)this.r=this.g=this.b=r;else{const f=r<=.5?r*(1+a):r+a-r*a,d=2*r-f;this.r=Sh(d,f,t+1/3),this.g=Sh(d,f,t),this.b=Sh(d,f,t-1/3)}return Ot.colorSpaceToWorking(this,c),this}setStyle(t,a=_i){function r(f){f!==void 0&&parseFloat(f)<1&&pt("Color: Alpha component of "+t+" will be ignored.")}let c;if(c=/^(\w+)\(([^\)]*)\)/.exec(t)){let f;const d=c[1],h=c[2];switch(d){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,a);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,a);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,a);break;default:pt("Color: Unknown color model "+t)}}else if(c=/^\#([A-Fa-f\d]+)$/.exec(t)){const f=c[1],d=f.length;if(d===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,a);if(d===6)return this.setHex(parseInt(f,16),a);pt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,a);return this}setColorName(t,a=_i){const r=u_[t.toLowerCase()];return r!==void 0?this.setHex(r,a):pt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ea(t.r),this.g=Ea(t.g),this.b=Ea(t.b),this}copyLinearToSRGB(t){return this.r=Wr(t.r),this.g=Wr(t.g),this.b=Wr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=_i){return Ot.workingToColorSpace(On.copy(this),t),Math.round(At(On.r*255,0,255))*65536+Math.round(At(On.g*255,0,255))*256+Math.round(At(On.b*255,0,255))}getHexString(t=_i){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,a=Ot.workingColorSpace){Ot.workingToColorSpace(On.copy(this),a);const r=On.r,c=On.g,f=On.b,d=Math.max(r,c,f),h=Math.min(r,c,f);let v,x;const y=(h+d)/2;if(h===d)v=0,x=0;else{const p=d-h;switch(x=y<=.5?p/(d+h):p/(2-d-h),d){case r:v=(c-f)/p+(c<f?6:0);break;case c:v=(f-r)/p+2;break;case f:v=(r-c)/p+4;break}v/=6}return t.h=v,t.s=x,t.l=y,t}getRGB(t,a=Ot.workingColorSpace){return Ot.workingToColorSpace(On.copy(this),a),t.r=On.r,t.g=On.g,t.b=On.b,t}getStyle(t=_i){Ot.workingToColorSpace(On.copy(this),t);const a=On.r,r=On.g,c=On.b;return t!==_i?`color(${t} ${a.toFixed(3)} ${r.toFixed(3)} ${c.toFixed(3)})`:`rgb(${Math.round(a*255)},${Math.round(r*255)},${Math.round(c*255)})`}offsetHSL(t,a,r){return this.getHSL(rs),this.setHSL(rs.h+t,rs.s+a,rs.l+r)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,a){return this.r=t.r+a.r,this.g=t.g+a.g,this.b=t.b+a.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,a){return this.r+=(t.r-this.r)*a,this.g+=(t.g-this.g)*a,this.b+=(t.b-this.b)*a,this}lerpColors(t,a,r){return this.r=t.r+(a.r-t.r)*r,this.g=t.g+(a.g-t.g)*r,this.b=t.b+(a.b-t.b)*r,this}lerpHSL(t,a){this.getHSL(rs),t.getHSL(Zc);const r=ih(rs.h,Zc.h,a),c=ih(rs.s,Zc.s,a),f=ih(rs.l,Zc.l,a);return this.setHSL(r,c,f),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const a=this.r,r=this.g,c=this.b,f=t.elements;return this.r=f[0]*a+f[3]*r+f[6]*c,this.g=f[1]*a+f[4]*r+f[7]*c,this.b=f[2]*a+f[5]*r+f[8]*c,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,a=0){return this.r=t[a],this.g=t[a+1],this.b=t[a+2],this}toArray(t=[],a=0){return t[a]=this.r,t[a+1]=this.g,t[a+2]=this.b,t}fromBufferAttribute(t,a){return this.r=t.getX(a),this.g=t.getY(a),this.b=t.getZ(a),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const On=new Dt;Dt.NAMES=u_;let SM=0;class nl extends tl{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:SM++}),this.uuid=uo(),this.name="",this.type="Material",this.blending=Yr,this.side=fs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dh,this.blendDst=Uh,this.blendEquation=js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=Zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Lr,this.stencilZFail=Lr,this.stencilZPass=Lr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const a in t){const r=t[a];if(r===void 0){pt(`Material: parameter '${a}' has value of undefined.`);continue}const c=this[a];if(c===void 0){pt(`Material: '${a}' is not a property of THREE.${this.type}.`);continue}c&&c.isColor?c.set(r):c&&c.isVector3&&r&&r.isVector3?c.copy(r):this[a]=r}}toJSON(t){const a=t===void 0||typeof t=="string";a&&(t={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(t).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(t).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(t).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(t).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(t).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==Yr&&(r.blending=this.blending),this.side!==fs&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Dh&&(r.blendSrc=this.blendSrc),this.blendDst!==Uh&&(r.blendDst=this.blendDst),this.blendEquation!==js&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==Zr&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jg&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Lr&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Lr&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Lr&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function c(f){const d=[];for(const h in f){const v=f[h];delete v.metadata,d.push(v)}return d}if(a){const f=c(t.textures),d=c(t.images);f.length>0&&(r.textures=f),d.length>0&&(r.images=d)}return r}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const a=t.clippingPlanes;let r=null;if(a!==null){const c=a.length;r=new Array(c);for(let f=0;f!==c;++f)r[f]=a[f].clone()}return this.clippingPlanes=r,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class f_ extends nl{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ki,this.combine=Zv,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const hn=new oe,Kc=new Ut;let bM=0;class Li{constructor(t,a,r=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bM++}),this.name="",this.array=t,this.itemSize=a,this.count=t!==void 0?t.length/a:0,this.normalized=r,this.usage=$g,this.updateRanges=[],this.gpuType=ba,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,a){this.updateRanges.push({start:t,count:a})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,a,r){t*=this.itemSize,r*=a.itemSize;for(let c=0,f=this.itemSize;c<f;c++)this.array[t+c]=a.array[r+c];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let a=0,r=this.count;a<r;a++)Kc.fromBufferAttribute(this,a),Kc.applyMatrix3(t),this.setXY(a,Kc.x,Kc.y);else if(this.itemSize===3)for(let a=0,r=this.count;a<r;a++)hn.fromBufferAttribute(this,a),hn.applyMatrix3(t),this.setXYZ(a,hn.x,hn.y,hn.z);return this}applyMatrix4(t){for(let a=0,r=this.count;a<r;a++)hn.fromBufferAttribute(this,a),hn.applyMatrix4(t),this.setXYZ(a,hn.x,hn.y,hn.z);return this}applyNormalMatrix(t){for(let a=0,r=this.count;a<r;a++)hn.fromBufferAttribute(this,a),hn.applyNormalMatrix(t),this.setXYZ(a,hn.x,hn.y,hn.z);return this}transformDirection(t){for(let a=0,r=this.count;a<r;a++)hn.fromBufferAttribute(this,a),hn.transformDirection(t),this.setXYZ(a,hn.x,hn.y,hn.z);return this}set(t,a=0){return this.array.set(t,a),this}getComponent(t,a){let r=this.array[t*this.itemSize+a];return this.normalized&&(r=Ql(r,this.array)),r}setComponent(t,a,r){return this.normalized&&(r=Wn(r,this.array)),this.array[t*this.itemSize+a]=r,this}getX(t){let a=this.array[t*this.itemSize];return this.normalized&&(a=Ql(a,this.array)),a}setX(t,a){return this.normalized&&(a=Wn(a,this.array)),this.array[t*this.itemSize]=a,this}getY(t){let a=this.array[t*this.itemSize+1];return this.normalized&&(a=Ql(a,this.array)),a}setY(t,a){return this.normalized&&(a=Wn(a,this.array)),this.array[t*this.itemSize+1]=a,this}getZ(t){let a=this.array[t*this.itemSize+2];return this.normalized&&(a=Ql(a,this.array)),a}setZ(t,a){return this.normalized&&(a=Wn(a,this.array)),this.array[t*this.itemSize+2]=a,this}getW(t){let a=this.array[t*this.itemSize+3];return this.normalized&&(a=Ql(a,this.array)),a}setW(t,a){return this.normalized&&(a=Wn(a,this.array)),this.array[t*this.itemSize+3]=a,this}setXY(t,a,r){return t*=this.itemSize,this.normalized&&(a=Wn(a,this.array),r=Wn(r,this.array)),this.array[t+0]=a,this.array[t+1]=r,this}setXYZ(t,a,r,c){return t*=this.itemSize,this.normalized&&(a=Wn(a,this.array),r=Wn(r,this.array),c=Wn(c,this.array)),this.array[t+0]=a,this.array[t+1]=r,this.array[t+2]=c,this}setXYZW(t,a,r,c,f){return t*=this.itemSize,this.normalized&&(a=Wn(a,this.array),r=Wn(r,this.array),c=Wn(c,this.array),f=Wn(f,this.array)),this.array[t+0]=a,this.array[t+1]=r,this.array[t+2]=c,this.array[t+3]=f,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==$g&&(t.usage=this.usage),t}}class d_ extends Li{constructor(t,a,r){super(new Uint16Array(t),a,r)}}class h_ extends Li{constructor(t,a,r){super(new Uint32Array(t),a,r)}}class Zi extends Li{constructor(t,a,r){super(new Float32Array(t),a,r)}}let MM=0;const vi=new pn,bh=new Kn,jr=new oe,ri=new ho,to=new ho,bn=new oe;class Oi extends tl{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:MM++}),this.uuid=uo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(r_(t)?h_:d_)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,a){return this.attributes[t]=a,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,a,r=0){this.groups.push({start:t,count:a,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,a){this.drawRange.start=t,this.drawRange.count=a}applyMatrix4(t){const a=this.attributes.position;a!==void 0&&(a.applyMatrix4(t),a.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const f=new mt().getNormalMatrix(t);r.applyNormalMatrix(f),r.needsUpdate=!0}const c=this.attributes.tangent;return c!==void 0&&(c.transformDirection(t),c.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return vi.makeRotationFromQuaternion(t),this.applyMatrix4(vi),this}rotateX(t){return vi.makeRotationX(t),this.applyMatrix4(vi),this}rotateY(t){return vi.makeRotationY(t),this.applyMatrix4(vi),this}rotateZ(t){return vi.makeRotationZ(t),this.applyMatrix4(vi),this}translate(t,a,r){return vi.makeTranslation(t,a,r),this.applyMatrix4(vi),this}scale(t,a,r){return vi.makeScale(t,a,r),this.applyMatrix4(vi),this}lookAt(t){return bh.lookAt(t),bh.updateMatrix(),this.applyMatrix4(bh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(jr).negate(),this.translate(jr.x,jr.y,jr.z),this}setFromPoints(t){const a=this.getAttribute("position");if(a===void 0){const r=[];for(let c=0,f=t.length;c<f;c++){const d=t[c];r.push(d.x,d.y,d.z||0)}this.setAttribute("position",new Zi(r,3))}else{const r=Math.min(t.length,a.count);for(let c=0;c<r;c++){const f=t[c];a.setXYZ(c,f.x,f.y,f.z||0)}t.length>a.count&&pt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),a.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ho);const t=this.attributes.position,a=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){rn("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new oe(-1/0,-1/0,-1/0),new oe(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),a)for(let r=0,c=a.length;r<c;r++){const f=a[r];ri.setFromBufferAttribute(f),this.morphTargetsRelative?(bn.addVectors(this.boundingBox.min,ri.min),this.boundingBox.expandByPoint(bn),bn.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(bn)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rn('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _u);const t=this.attributes.position,a=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){rn("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new oe,1/0);return}if(t){const r=this.boundingSphere.center;if(ri.setFromBufferAttribute(t),a)for(let f=0,d=a.length;f<d;f++){const h=a[f];to.setFromBufferAttribute(h),this.morphTargetsRelative?(bn.addVectors(ri.min,to.min),ri.expandByPoint(bn),bn.addVectors(ri.max,to.max),ri.expandByPoint(bn)):(ri.expandByPoint(to.min),ri.expandByPoint(to.max))}ri.getCenter(r);let c=0;for(let f=0,d=t.count;f<d;f++)bn.fromBufferAttribute(t,f),c=Math.max(c,r.distanceToSquared(bn));if(a)for(let f=0,d=a.length;f<d;f++){const h=a[f],v=this.morphTargetsRelative;for(let x=0,y=h.count;x<y;x++)bn.fromBufferAttribute(h,x),v&&(jr.fromBufferAttribute(t,x),bn.add(jr)),c=Math.max(c,r.distanceToSquared(bn))}this.boundingSphere.radius=Math.sqrt(c),isNaN(this.boundingSphere.radius)&&rn('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,a=this.attributes;if(t===null||a.position===void 0||a.normal===void 0||a.uv===void 0){rn("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=a.position,c=a.normal,f=a.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Li(new Float32Array(4*r.count),4));const d=this.getAttribute("tangent"),h=[],v=[];for(let X=0;X<r.count;X++)h[X]=new oe,v[X]=new oe;const x=new oe,y=new oe,p=new oe,_=new Ut,M=new Ut,A=new Ut,w=new oe,b=new oe;function S(X,D,C){x.fromBufferAttribute(r,X),y.fromBufferAttribute(r,D),p.fromBufferAttribute(r,C),_.fromBufferAttribute(f,X),M.fromBufferAttribute(f,D),A.fromBufferAttribute(f,C),y.sub(x),p.sub(x),M.sub(_),A.sub(_);const j=1/(M.x*A.y-A.x*M.y);isFinite(j)&&(w.copy(y).multiplyScalar(A.y).addScaledVector(p,-M.y).multiplyScalar(j),b.copy(p).multiplyScalar(M.x).addScaledVector(y,-A.x).multiplyScalar(j),h[X].add(w),h[D].add(w),h[C].add(w),v[X].add(b),v[D].add(b),v[C].add(b))}let N=this.groups;N.length===0&&(N=[{start:0,count:t.count}]);for(let X=0,D=N.length;X<D;++X){const C=N[X],j=C.start,ne=C.count;for(let ce=j,xe=j+ne;ce<xe;ce+=3)S(t.getX(ce+0),t.getX(ce+1),t.getX(ce+2))}const U=new oe,O=new oe,G=new oe,P=new oe;function I(X){G.fromBufferAttribute(c,X),P.copy(G);const D=h[X];U.copy(D),U.sub(G.multiplyScalar(G.dot(D))).normalize(),O.crossVectors(P,D);const j=O.dot(v[X])<0?-1:1;d.setXYZW(X,U.x,U.y,U.z,j)}for(let X=0,D=N.length;X<D;++X){const C=N[X],j=C.start,ne=C.count;for(let ce=j,xe=j+ne;ce<xe;ce+=3)I(t.getX(ce+0)),I(t.getX(ce+1)),I(t.getX(ce+2))}}computeVertexNormals(){const t=this.index,a=this.getAttribute("position");if(a!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Li(new Float32Array(a.count*3),3),this.setAttribute("normal",r);else for(let _=0,M=r.count;_<M;_++)r.setXYZ(_,0,0,0);const c=new oe,f=new oe,d=new oe,h=new oe,v=new oe,x=new oe,y=new oe,p=new oe;if(t)for(let _=0,M=t.count;_<M;_+=3){const A=t.getX(_+0),w=t.getX(_+1),b=t.getX(_+2);c.fromBufferAttribute(a,A),f.fromBufferAttribute(a,w),d.fromBufferAttribute(a,b),y.subVectors(d,f),p.subVectors(c,f),y.cross(p),h.fromBufferAttribute(r,A),v.fromBufferAttribute(r,w),x.fromBufferAttribute(r,b),h.add(y),v.add(y),x.add(y),r.setXYZ(A,h.x,h.y,h.z),r.setXYZ(w,v.x,v.y,v.z),r.setXYZ(b,x.x,x.y,x.z)}else for(let _=0,M=a.count;_<M;_+=3)c.fromBufferAttribute(a,_+0),f.fromBufferAttribute(a,_+1),d.fromBufferAttribute(a,_+2),y.subVectors(d,f),p.subVectors(c,f),y.cross(p),r.setXYZ(_+0,y.x,y.y,y.z),r.setXYZ(_+1,y.x,y.y,y.z),r.setXYZ(_+2,y.x,y.y,y.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let a=0,r=t.count;a<r;a++)bn.fromBufferAttribute(t,a),bn.normalize(),t.setXYZ(a,bn.x,bn.y,bn.z)}toNonIndexed(){function t(h,v){const x=h.array,y=h.itemSize,p=h.normalized,_=new x.constructor(v.length*y);let M=0,A=0;for(let w=0,b=v.length;w<b;w++){h.isInterleavedBufferAttribute?M=v[w]*h.data.stride+h.offset:M=v[w]*y;for(let S=0;S<y;S++)_[A++]=x[M++]}return new Li(_,y,p)}if(this.index===null)return pt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const a=new Oi,r=this.index.array,c=this.attributes;for(const h in c){const v=c[h],x=t(v,r);a.setAttribute(h,x)}const f=this.morphAttributes;for(const h in f){const v=[],x=f[h];for(let y=0,p=x.length;y<p;y++){const _=x[y],M=t(_,r);v.push(M)}a.morphAttributes[h]=v}a.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,v=d.length;h<v;h++){const x=d[h];a.addGroup(x.start,x.count,x.materialIndex)}return a}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const v=this.parameters;for(const x in v)v[x]!==void 0&&(t[x]=v[x]);return t}t.data={attributes:{}};const a=this.index;a!==null&&(t.data.index={type:a.array.constructor.name,array:Array.prototype.slice.call(a.array)});const r=this.attributes;for(const v in r){const x=r[v];t.data.attributes[v]=x.toJSON(t.data)}const c={};let f=!1;for(const v in this.morphAttributes){const x=this.morphAttributes[v],y=[];for(let p=0,_=x.length;p<_;p++){const M=x[p];y.push(M.toJSON(t.data))}y.length>0&&(c[v]=y,f=!0)}f&&(t.data.morphAttributes=c,t.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(t.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(t.data.boundingSphere=h.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const a={};this.name=t.name;const r=t.index;r!==null&&this.setIndex(r.clone());const c=t.attributes;for(const x in c){const y=c[x];this.setAttribute(x,y.clone(a))}const f=t.morphAttributes;for(const x in f){const y=[],p=f[x];for(let _=0,M=p.length;_<M;_++)y.push(p[_].clone(a));this.morphAttributes[x]=y}this.morphTargetsRelative=t.morphTargetsRelative;const d=t.groups;for(let x=0,y=d.length;x<y;x++){const p=d[x];this.addGroup(p.start,p.count,p.materialIndex)}const h=t.boundingBox;h!==null&&(this.boundingBox=h.clone());const v=t.boundingSphere;return v!==null&&(this.boundingSphere=v.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const pv=new pn,Bs=new o_,Qc=new _u,mv=new oe,Jc=new oe,$c=new oe,eu=new oe,Mh=new oe,tu=new oe,xv=new oe,nu=new oe;class Aa extends Kn{constructor(t=new Oi,a=new f_){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=a,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,a){return super.copy(t,a),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const a=this.geometry.morphAttributes,r=Object.keys(a);if(r.length>0){const c=a[r[0]];if(c!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,d=c.length;f<d;f++){const h=c[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=f}}}}getVertexPosition(t,a){const r=this.geometry,c=r.attributes.position,f=r.morphAttributes.position,d=r.morphTargetsRelative;a.fromBufferAttribute(c,t);const h=this.morphTargetInfluences;if(f&&h){tu.set(0,0,0);for(let v=0,x=f.length;v<x;v++){const y=h[v],p=f[v];y!==0&&(Mh.fromBufferAttribute(p,t),d?tu.addScaledVector(Mh,y):tu.addScaledVector(Mh.sub(a),y))}a.add(tu)}return a}raycast(t,a){const r=this.geometry,c=this.material,f=this.matrixWorld;c!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Qc.copy(r.boundingSphere),Qc.applyMatrix4(f),Bs.copy(t.ray).recast(t.near),!(Qc.containsPoint(Bs.origin)===!1&&(Bs.intersectSphere(Qc,mv)===null||Bs.origin.distanceToSquared(mv)>(t.far-t.near)**2))&&(pv.copy(f).invert(),Bs.copy(t.ray).applyMatrix4(pv),!(r.boundingBox!==null&&Bs.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(t,a,Bs)))}_computeIntersections(t,a,r){let c;const f=this.geometry,d=this.material,h=f.index,v=f.attributes.position,x=f.attributes.uv,y=f.attributes.uv1,p=f.attributes.normal,_=f.groups,M=f.drawRange;if(h!==null)if(Array.isArray(d))for(let A=0,w=_.length;A<w;A++){const b=_[A],S=d[b.materialIndex],N=Math.max(b.start,M.start),U=Math.min(h.count,Math.min(b.start+b.count,M.start+M.count));for(let O=N,G=U;O<G;O+=3){const P=h.getX(O),I=h.getX(O+1),X=h.getX(O+2);c=iu(this,S,t,r,x,y,p,P,I,X),c&&(c.faceIndex=Math.floor(O/3),c.face.materialIndex=b.materialIndex,a.push(c))}}else{const A=Math.max(0,M.start),w=Math.min(h.count,M.start+M.count);for(let b=A,S=w;b<S;b+=3){const N=h.getX(b),U=h.getX(b+1),O=h.getX(b+2);c=iu(this,d,t,r,x,y,p,N,U,O),c&&(c.faceIndex=Math.floor(b/3),a.push(c))}}else if(v!==void 0)if(Array.isArray(d))for(let A=0,w=_.length;A<w;A++){const b=_[A],S=d[b.materialIndex],N=Math.max(b.start,M.start),U=Math.min(v.count,Math.min(b.start+b.count,M.start+M.count));for(let O=N,G=U;O<G;O+=3){const P=O,I=O+1,X=O+2;c=iu(this,S,t,r,x,y,p,P,I,X),c&&(c.faceIndex=Math.floor(O/3),c.face.materialIndex=b.materialIndex,a.push(c))}}else{const A=Math.max(0,M.start),w=Math.min(v.count,M.start+M.count);for(let b=A,S=w;b<S;b+=3){const N=b,U=b+1,O=b+2;c=iu(this,d,t,r,x,y,p,N,U,O),c&&(c.faceIndex=Math.floor(b/3),a.push(c))}}}}function EM(l,t,a,r,c,f,d,h){let v;if(t.side===Zn?v=r.intersectTriangle(d,f,c,!0,h):v=r.intersectTriangle(c,f,d,t.side===fs,h),v===null)return null;nu.copy(h),nu.applyMatrix4(l.matrixWorld);const x=a.ray.origin.distanceTo(nu);return x<a.near||x>a.far?null:{distance:x,point:nu.clone(),object:l}}function iu(l,t,a,r,c,f,d,h,v,x){l.getVertexPosition(h,Jc),l.getVertexPosition(v,$c),l.getVertexPosition(x,eu);const y=EM(l,t,a,r,Jc,$c,eu,xv);if(y){const p=new oe;Di.getBarycoord(xv,Jc,$c,eu,p),c&&(y.uv=Di.getInterpolatedAttribute(c,h,v,x,p,new Ut)),f&&(y.uv1=Di.getInterpolatedAttribute(f,h,v,x,p,new Ut)),d&&(y.normal=Di.getInterpolatedAttribute(d,h,v,x,p,new oe),y.normal.dot(r.direction)>0&&y.normal.multiplyScalar(-1));const _={a:h,b:v,c:x,normal:new oe,materialIndex:0};Di.getNormal(Jc,$c,eu,_.normal),y.face=_,y.barycoord=p}return y}class po extends Oi{constructor(t=1,a=1,r=1,c=1,f=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:a,depth:r,widthSegments:c,heightSegments:f,depthSegments:d};const h=this;c=Math.floor(c),f=Math.floor(f),d=Math.floor(d);const v=[],x=[],y=[],p=[];let _=0,M=0;A("z","y","x",-1,-1,r,a,t,d,f,0),A("z","y","x",1,-1,r,a,-t,d,f,1),A("x","z","y",1,1,t,r,a,c,d,2),A("x","z","y",1,-1,t,r,-a,c,d,3),A("x","y","z",1,-1,t,a,r,c,f,4),A("x","y","z",-1,-1,t,a,-r,c,f,5),this.setIndex(v),this.setAttribute("position",new Zi(x,3)),this.setAttribute("normal",new Zi(y,3)),this.setAttribute("uv",new Zi(p,2));function A(w,b,S,N,U,O,G,P,I,X,D){const C=O/I,j=G/X,ne=O/2,ce=G/2,xe=P/2,fe=I+1,Z=X+1;let re=0,Q=0;const ve=new oe;for(let _e=0;_e<Z;_e++){const Xe=_e*j-ce;for(let ft=0;ft<fe;ft++){const Mt=ft*C-ne;ve[w]=Mt*N,ve[b]=Xe*U,ve[S]=xe,x.push(ve.x,ve.y,ve.z),ve[w]=0,ve[b]=0,ve[S]=P>0?1:-1,y.push(ve.x,ve.y,ve.z),p.push(ft/I),p.push(1-_e/X),re+=1}}for(let _e=0;_e<X;_e++)for(let Xe=0;Xe<I;Xe++){const ft=_+Xe+fe*_e,Mt=_+Xe+fe*(_e+1),B=_+(Xe+1)+fe*(_e+1),de=_+(Xe+1)+fe*_e;v.push(ft,Mt,de),v.push(Mt,B,de),Q+=6}h.addGroup(M,Q,D),M+=Q,_+=re}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new po(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function $r(l){const t={};for(const a in l){t[a]={};for(const r in l[a]){const c=l[a][r];c&&(c.isColor||c.isMatrix3||c.isMatrix4||c.isVector2||c.isVector3||c.isVector4||c.isTexture||c.isQuaternion)?c.isRenderTargetTexture?(pt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[a][r]=null):t[a][r]=c.clone():Array.isArray(c)?t[a][r]=c.slice():t[a][r]=c}}return t}function Hn(l){const t={};for(let a=0;a<l.length;a++){const r=$r(l[a]);for(const c in r)t[c]=r[c]}return t}function TM(l){const t=[];for(let a=0;a<l.length;a++)t.push(l[a].clone());return t}function p_(l){const t=l.getRenderTarget();return t===null?l.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ot.workingColorSpace}const AM={clone:$r,merge:Hn};var RM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,CM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ra extends nl{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=RM,this.fragmentShader=CM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=$r(t.uniforms),this.uniformsGroups=TM(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const a=super.toJSON(t);a.glslVersion=this.glslVersion,a.uniforms={};for(const c in this.uniforms){const d=this.uniforms[c].value;d&&d.isTexture?a.uniforms[c]={type:"t",value:d.toJSON(t).uuid}:d&&d.isColor?a.uniforms[c]={type:"c",value:d.getHex()}:d&&d.isVector2?a.uniforms[c]={type:"v2",value:d.toArray()}:d&&d.isVector3?a.uniforms[c]={type:"v3",value:d.toArray()}:d&&d.isVector4?a.uniforms[c]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?a.uniforms[c]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?a.uniforms[c]={type:"m4",value:d.toArray()}:a.uniforms[c]={value:d}}Object.keys(this.defines).length>0&&(a.defines=this.defines),a.vertexShader=this.vertexShader,a.fragmentShader=this.fragmentShader,a.lights=this.lights,a.clipping=this.clipping;const r={};for(const c in this.extensions)this.extensions[c]===!0&&(r[c]=!0);return Object.keys(r).length>0&&(a.extensions=r),a}}class m_ extends Kn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pn,this.projectionMatrix=new pn,this.projectionMatrixInverse=new pn,this.coordinateSystem=Wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,a){return super.copy(t,a),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,a){super.updateWorldMatrix(t,a),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ls=new oe,gv=new Ut,vv=new Ut;class yi extends m_{constructor(t=50,a=1,r=.1,c=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=r,this.far=c,this.focus=10,this.aspect=a,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,a){return super.copy(t,a),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const a=.5*this.getFilmHeight()/t;this.fov=vp*2*Math.atan(a),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(nh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vp*2*Math.atan(Math.tan(nh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,a,r){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(ls.x,ls.y).multiplyScalar(-t/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(ls.x,ls.y).multiplyScalar(-t/ls.z)}getViewSize(t,a){return this.getViewBounds(t,gv,vv),a.subVectors(vv,gv)}setViewOffset(t,a,r,c,f,d){this.aspect=t/a,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=a,this.view.offsetX=r,this.view.offsetY=c,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let a=t*Math.tan(nh*.5*this.fov)/this.zoom,r=2*a,c=this.aspect*r,f=-.5*c;const d=this.view;if(this.view!==null&&this.view.enabled){const v=d.fullWidth,x=d.fullHeight;f+=d.offsetX*c/v,a-=d.offsetY*r/x,c*=d.width/v,r*=d.height/x}const h=this.filmOffset;h!==0&&(f+=t*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+c,a,a-r,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const a=super.toJSON(t);return a.object.fov=this.fov,a.object.zoom=this.zoom,a.object.near=this.near,a.object.far=this.far,a.object.focus=this.focus,a.object.aspect=this.aspect,this.view!==null&&(a.object.view=Object.assign({},this.view)),a.object.filmGauge=this.filmGauge,a.object.filmOffset=this.filmOffset,a}}const kr=-90,Xr=1;class wM extends Kn{constructor(t,a,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const c=new yi(kr,Xr,t,a);c.layers=this.layers,this.add(c);const f=new yi(kr,Xr,t,a);f.layers=this.layers,this.add(f);const d=new yi(kr,Xr,t,a);d.layers=this.layers,this.add(d);const h=new yi(kr,Xr,t,a);h.layers=this.layers,this.add(h);const v=new yi(kr,Xr,t,a);v.layers=this.layers,this.add(v);const x=new yi(kr,Xr,t,a);x.layers=this.layers,this.add(x)}updateCoordinateSystem(){const t=this.coordinateSystem,a=this.children.concat(),[r,c,f,d,h,v]=a;for(const x of a)this.remove(x);if(t===Wi)r.up.set(0,1,0),r.lookAt(1,0,0),c.up.set(0,1,0),c.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),v.up.set(0,1,0),v.lookAt(0,0,-1);else if(t===mu)r.up.set(0,-1,0),r.lookAt(-1,0,0),c.up.set(0,-1,0),c.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),v.up.set(0,-1,0),v.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const x of a)this.add(x),x.updateMatrixWorld()}update(t,a){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:c}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[f,d,h,v,x,y]=this.children,p=t.getRenderTarget(),_=t.getActiveCubeFace(),M=t.getActiveMipmapLevel(),A=t.xr.enabled;t.xr.enabled=!1;const w=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,t.setRenderTarget(r,0,c),t.render(a,f),t.setRenderTarget(r,1,c),t.render(a,d),t.setRenderTarget(r,2,c),t.render(a,h),t.setRenderTarget(r,3,c),t.render(a,v),t.setRenderTarget(r,4,c),t.render(a,x),r.texture.generateMipmaps=w,t.setRenderTarget(r,5,c),t.render(a,y),t.setRenderTarget(p,_,M),t.xr.enabled=A,r.texture.needsPMREMUpdate=!0}}class x_ extends Gn{constructor(t=[],a=Kr,r,c,f,d,h,v,x,y){super(t,a,r,c,f,d,h,v,x,y),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class NM extends Ys{constructor(t=1,a={}){super(t,t,a),this.isWebGLCubeRenderTarget=!0;const r={width:t,height:t,depth:1},c=[r,r,r,r,r,r];this.texture=new x_(c),this._setTextureOptions(a),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,a){this.texture.type=a.type,this.texture.colorSpace=a.colorSpace,this.texture.generateMipmaps=a.generateMipmaps,this.texture.minFilter=a.minFilter,this.texture.magFilter=a.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},c=new po(5,5,5),f=new Ra({name:"CubemapFromEquirect",uniforms:$r(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Zn,blending:Ma});f.uniforms.tEquirect.value=a;const d=new Aa(c,f),h=a.minFilter;return a.minFilter===Xs&&(a.minFilter=Si),new wM(1,10,this).update(t,d),a.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(t,a=!0,r=!0,c=!0){const f=t.getRenderTarget();for(let d=0;d<6;d++)t.setRenderTarget(this,d),t.clear(a,r,c);t.setRenderTarget(f)}}class io extends Kn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const DM={type:"move"};class Eh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new io,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new io,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new oe,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new oe),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new io,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new oe,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new oe),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const a=this._hand;if(a)for(const r of t.hand.values())this._getHandJoint(a,r)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,a,r){let c=null,f=null,d=null;const h=this._targetRay,v=this._grip,x=this._hand;if(t&&a.session.visibilityState!=="visible-blurred"){if(x&&t.hand){d=!0;for(const w of t.hand.values()){const b=a.getJointPose(w,r),S=this._getHandJoint(x,w);b!==null&&(S.matrix.fromArray(b.transform.matrix),S.matrix.decompose(S.position,S.rotation,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=b.radius),S.visible=b!==null}const y=x.joints["index-finger-tip"],p=x.joints["thumb-tip"],_=y.position.distanceTo(p.position),M=.02,A=.005;x.inputState.pinching&&_>M+A?(x.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!x.inputState.pinching&&_<=M-A&&(x.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else v!==null&&t.gripSpace&&(f=a.getPose(t.gripSpace,r),f!==null&&(v.matrix.fromArray(f.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,f.linearVelocity?(v.hasLinearVelocity=!0,v.linearVelocity.copy(f.linearVelocity)):v.hasLinearVelocity=!1,f.angularVelocity?(v.hasAngularVelocity=!0,v.angularVelocity.copy(f.angularVelocity)):v.hasAngularVelocity=!1));h!==null&&(c=a.getPose(t.targetRaySpace,r),c===null&&f!==null&&(c=f),c!==null&&(h.matrix.fromArray(c.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,c.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(c.linearVelocity)):h.hasLinearVelocity=!1,c.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(c.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(DM)))}return h!==null&&(h.visible=c!==null),v!==null&&(v.visible=f!==null),x!==null&&(x.visible=d!==null),this}_getHandJoint(t,a){if(t.joints[a.jointName]===void 0){const r=new io;r.matrixAutoUpdate=!1,r.visible=!1,t.joints[a.jointName]=r,t.add(r)}return t.joints[a.jointName]}}class UM extends Kn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ki,this.environmentIntensity=1,this.environmentRotation=new Ki,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,a){return super.copy(t,a),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const a=super.toJSON(t);return this.fog!==null&&(a.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(a.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(a.object.backgroundIntensity=this.backgroundIntensity),a.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(a.object.environmentIntensity=this.environmentIntensity),a.object.environmentRotation=this.environmentRotation.toArray(),a}}class LM extends Gn{constructor(t=null,a=1,r=1,c,f,d,h,v,x=li,y=li,p,_){super(null,d,h,v,x,y,c,f,p,_),this.isDataTexture=!0,this.image={data:t,width:a,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Th=new oe,OM=new oe,PM=new mt;class Vs{constructor(t=new oe(1,0,0),a=0){this.isPlane=!0,this.normal=t,this.constant=a}set(t,a){return this.normal.copy(t),this.constant=a,this}setComponents(t,a,r,c){return this.normal.set(t,a,r),this.constant=c,this}setFromNormalAndCoplanarPoint(t,a){return this.normal.copy(t),this.constant=-a.dot(this.normal),this}setFromCoplanarPoints(t,a,r){const c=Th.subVectors(r,a).cross(OM.subVectors(t,a)).normalize();return this.setFromNormalAndCoplanarPoint(c,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,a){return a.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,a){const r=t.delta(Th),c=this.normal.dot(r);if(c===0)return this.distanceToPoint(t.start)===0?a.copy(t.start):null;const f=-(t.start.dot(this.normal)+this.constant)/c;return f<0||f>1?null:a.copy(t.start).addScaledVector(r,f)}intersectsLine(t){const a=this.distanceToPoint(t.start),r=this.distanceToPoint(t.end);return a<0&&r>0||r<0&&a>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,a){const r=a||PM.getNormalMatrix(t),c=this.coplanarPoint(Th).applyMatrix4(t),f=this.normal.applyMatrix3(r).normalize();return this.constant=-c.dot(f),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Fs=new _u,zM=new Ut(.5,.5),au=new oe;class g_{constructor(t=new Vs,a=new Vs,r=new Vs,c=new Vs,f=new Vs,d=new Vs){this.planes=[t,a,r,c,f,d]}set(t,a,r,c,f,d){const h=this.planes;return h[0].copy(t),h[1].copy(a),h[2].copy(r),h[3].copy(c),h[4].copy(f),h[5].copy(d),this}copy(t){const a=this.planes;for(let r=0;r<6;r++)a[r].copy(t.planes[r]);return this}setFromProjectionMatrix(t,a=Wi,r=!1){const c=this.planes,f=t.elements,d=f[0],h=f[1],v=f[2],x=f[3],y=f[4],p=f[5],_=f[6],M=f[7],A=f[8],w=f[9],b=f[10],S=f[11],N=f[12],U=f[13],O=f[14],G=f[15];if(c[0].setComponents(x-d,M-y,S-A,G-N).normalize(),c[1].setComponents(x+d,M+y,S+A,G+N).normalize(),c[2].setComponents(x+h,M+p,S+w,G+U).normalize(),c[3].setComponents(x-h,M-p,S-w,G-U).normalize(),r)c[4].setComponents(v,_,b,O).normalize(),c[5].setComponents(x-v,M-_,S-b,G-O).normalize();else if(c[4].setComponents(x-v,M-_,S-b,G-O).normalize(),a===Wi)c[5].setComponents(x+v,M+_,S+b,G+O).normalize();else if(a===mu)c[5].setComponents(v,_,b,O).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+a);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Fs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const a=t.geometry;a.boundingSphere===null&&a.computeBoundingSphere(),Fs.copy(a.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Fs)}intersectsSprite(t){Fs.center.set(0,0,0);const a=zM.distanceTo(t.center);return Fs.radius=.7071067811865476+a,Fs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Fs)}intersectsSphere(t){const a=this.planes,r=t.center,c=-t.radius;for(let f=0;f<6;f++)if(a[f].distanceToPoint(r)<c)return!1;return!0}intersectsBox(t){const a=this.planes;for(let r=0;r<6;r++){const c=a[r];if(au.x=c.normal.x>0?t.max.x:t.min.x,au.y=c.normal.y>0?t.max.y:t.min.y,au.z=c.normal.z>0?t.max.z:t.min.z,c.distanceToPoint(au)<0)return!1}return!0}containsPoint(t){const a=this.planes;for(let r=0;r<6;r++)if(a[r].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class v_ extends nl{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Dt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const _v=new pn,_p=new o_,su=new _u,ru=new oe;class IM extends Kn{constructor(t=new Oi,a=new v_){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=a,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,a){return super.copy(t,a),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,a){const r=this.geometry,c=this.matrixWorld,f=t.params.Points.threshold,d=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),su.copy(r.boundingSphere),su.applyMatrix4(c),su.radius+=f,t.ray.intersectsSphere(su)===!1)return;_v.copy(c).invert(),_p.copy(t.ray).applyMatrix4(_v);const h=f/((this.scale.x+this.scale.y+this.scale.z)/3),v=h*h,x=r.index,p=r.attributes.position;if(x!==null){const _=Math.max(0,d.start),M=Math.min(x.count,d.start+d.count);for(let A=_,w=M;A<w;A++){const b=x.getX(A);ru.fromBufferAttribute(p,b),yv(ru,b,v,c,t,a,this)}}else{const _=Math.max(0,d.start),M=Math.min(p.count,d.start+d.count);for(let A=_,w=M;A<w;A++)ru.fromBufferAttribute(p,A),yv(ru,A,v,c,t,a,this)}}updateMorphTargets(){const a=this.geometry.morphAttributes,r=Object.keys(a);if(r.length>0){const c=a[r[0]];if(c!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,d=c.length;f<d;f++){const h=c[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=f}}}}}function yv(l,t,a,r,c,f,d){const h=_p.distanceSqToPoint(l);if(h<a){const v=new oe;_p.closestPointToPoint(l,v),v.applyMatrix4(r);const x=c.ray.origin.distanceTo(v);if(x<c.near||x>c.far)return;f.push({distance:x,distanceToRay:Math.sqrt(h),point:v,index:t,face:null,faceIndex:null,barycoord:null,object:d})}}class __ extends Gn{constructor(t,a,r=qs,c,f,d,h=li,v=li,x,y=lo,p=1){if(y!==lo&&y!==oo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const _={width:t,height:a,depth:p};super(_,c,f,d,h,v,y,r,x),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Np(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const a=super.toJSON(t);return this.compareFunction!==null&&(a.compareFunction=this.compareFunction),a}}class y_ extends Gn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Dp extends Oi{constructor(t=[],a=[],r=1,c=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:a,radius:r,detail:c};const f=[],d=[];h(c),x(r),y(),this.setAttribute("position",new Zi(f,3)),this.setAttribute("normal",new Zi(f.slice(),3)),this.setAttribute("uv",new Zi(d,2)),c===0?this.computeVertexNormals():this.normalizeNormals();function h(N){const U=new oe,O=new oe,G=new oe;for(let P=0;P<a.length;P+=3)M(a[P+0],U),M(a[P+1],O),M(a[P+2],G),v(U,O,G,N)}function v(N,U,O,G){const P=G+1,I=[];for(let X=0;X<=P;X++){I[X]=[];const D=N.clone().lerp(O,X/P),C=U.clone().lerp(O,X/P),j=P-X;for(let ne=0;ne<=j;ne++)ne===0&&X===P?I[X][ne]=D:I[X][ne]=D.clone().lerp(C,ne/j)}for(let X=0;X<P;X++)for(let D=0;D<2*(P-X)-1;D++){const C=Math.floor(D/2);D%2===0?(_(I[X][C+1]),_(I[X+1][C]),_(I[X][C])):(_(I[X][C+1]),_(I[X+1][C+1]),_(I[X+1][C]))}}function x(N){const U=new oe;for(let O=0;O<f.length;O+=3)U.x=f[O+0],U.y=f[O+1],U.z=f[O+2],U.normalize().multiplyScalar(N),f[O+0]=U.x,f[O+1]=U.y,f[O+2]=U.z}function y(){const N=new oe;for(let U=0;U<f.length;U+=3){N.x=f[U+0],N.y=f[U+1],N.z=f[U+2];const O=b(N)/2/Math.PI+.5,G=S(N)/Math.PI+.5;d.push(O,1-G)}A(),p()}function p(){for(let N=0;N<d.length;N+=6){const U=d[N+0],O=d[N+2],G=d[N+4],P=Math.max(U,O,G),I=Math.min(U,O,G);P>.9&&I<.1&&(U<.2&&(d[N+0]+=1),O<.2&&(d[N+2]+=1),G<.2&&(d[N+4]+=1))}}function _(N){f.push(N.x,N.y,N.z)}function M(N,U){const O=N*3;U.x=t[O+0],U.y=t[O+1],U.z=t[O+2]}function A(){const N=new oe,U=new oe,O=new oe,G=new oe,P=new Ut,I=new Ut,X=new Ut;for(let D=0,C=0;D<f.length;D+=9,C+=6){N.set(f[D+0],f[D+1],f[D+2]),U.set(f[D+3],f[D+4],f[D+5]),O.set(f[D+6],f[D+7],f[D+8]),P.set(d[C+0],d[C+1]),I.set(d[C+2],d[C+3]),X.set(d[C+4],d[C+5]),G.copy(N).add(U).add(O).divideScalar(3);const j=b(G);w(P,C+0,N,j),w(I,C+2,U,j),w(X,C+4,O,j)}}function w(N,U,O,G){G<0&&N.x===1&&(d[U]=N.x-1),O.x===0&&O.z===0&&(d[U]=G/2/Math.PI+.5)}function b(N){return Math.atan2(N.z,-N.x)}function S(N){return Math.atan2(-N.y,Math.sqrt(N.x*N.x+N.z*N.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dp(t.vertices,t.indices,t.radius,t.details)}}class Up extends Dp{constructor(t=1,a=0){const r=(1+Math.sqrt(5))/2,c=[-1,r,0,1,r,0,-1,-r,0,1,-r,0,0,-1,r,0,1,r,0,-1,-r,0,1,-r,r,0,-1,r,0,1,-r,0,-1,-r,0,1],f=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(c,f,t,a),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:a}}static fromJSON(t){return new Up(t.radius,t.detail)}}class yu extends Oi{constructor(t=1,a=1,r=1,c=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:a,widthSegments:r,heightSegments:c};const f=t/2,d=a/2,h=Math.floor(r),v=Math.floor(c),x=h+1,y=v+1,p=t/h,_=a/v,M=[],A=[],w=[],b=[];for(let S=0;S<y;S++){const N=S*_-d;for(let U=0;U<x;U++){const O=U*p-f;A.push(O,-N,0),w.push(0,0,1),b.push(U/h),b.push(1-S/v)}}for(let S=0;S<v;S++)for(let N=0;N<h;N++){const U=N+x*S,O=N+x*(S+1),G=N+1+x*(S+1),P=N+1+x*S;M.push(U,O,P),M.push(O,G,P)}this.setIndex(M),this.setAttribute("position",new Zi(A,3)),this.setAttribute("normal",new Zi(w,3)),this.setAttribute("uv",new Zi(b,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yu(t.width,t.height,t.widthSegments,t.heightSegments)}}class BM extends nl{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=a_,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ki,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class FM extends BM{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ut(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return At(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(a){this.ior=(1+.4*a)/(1-.4*a)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Dt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Dt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Dt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class HM extends nl{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zb,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class GM extends nl{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class VM extends m_{constructor(t=-1,a=1,r=1,c=-1,f=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=a,this.top=r,this.bottom=c,this.near=f,this.far=d,this.updateProjectionMatrix()}copy(t,a){return super.copy(t,a),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,a,r,c,f,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=a,this.view.offsetX=r,this.view.offsetY=c,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),a=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,c=(this.top+this.bottom)/2;let f=r-t,d=r+t,h=c+a,v=c-a;if(this.view!==null&&this.view.enabled){const x=(this.right-this.left)/this.view.fullWidth/this.zoom,y=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=x*this.view.offsetX,d=f+x*this.view.width,h-=y*this.view.offsetY,v=h-y*this.view.height}this.projectionMatrix.makeOrthographic(f,d,h,v,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const a=super.toJSON(t);return a.object.zoom=this.zoom,a.object.left=this.left,a.object.right=this.right,a.object.top=this.top,a.object.bottom=this.bottom,a.object.near=this.near,a.object.far=this.far,this.view!==null&&(a.object.view=Object.assign({},this.view)),a}}class jM extends yi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class kM{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const a=performance.now();t=(a-this.oldTime)/1e3,this.oldTime=a,this.elapsedTime+=t}return t}}function Sv(l,t,a,r){const c=XM(r);switch(a){case t_:return l*t;case i_:return l*t/c.components*c.byteLength;case Ap:return l*t/c.components*c.byteLength;case Rp:return l*t*2/c.components*c.byteLength;case Cp:return l*t*2/c.components*c.byteLength;case n_:return l*t*3/c.components*c.byteLength;case Ui:return l*t*4/c.components*c.byteLength;case wp:return l*t*4/c.components*c.byteLength;case cu:case uu:return Math.floor((l+3)/4)*Math.floor((t+3)/4)*8;case fu:case du:return Math.floor((l+3)/4)*Math.floor((t+3)/4)*16;case Xh:case Yh:return Math.max(l,16)*Math.max(t,8)/4;case kh:case qh:return Math.max(l,8)*Math.max(t,8)/2;case Wh:case Zh:return Math.floor((l+3)/4)*Math.floor((t+3)/4)*8;case Kh:return Math.floor((l+3)/4)*Math.floor((t+3)/4)*16;case Qh:return Math.floor((l+3)/4)*Math.floor((t+3)/4)*16;case Jh:return Math.floor((l+4)/5)*Math.floor((t+3)/4)*16;case $h:return Math.floor((l+4)/5)*Math.floor((t+4)/5)*16;case ep:return Math.floor((l+5)/6)*Math.floor((t+4)/5)*16;case tp:return Math.floor((l+5)/6)*Math.floor((t+5)/6)*16;case np:return Math.floor((l+7)/8)*Math.floor((t+4)/5)*16;case ip:return Math.floor((l+7)/8)*Math.floor((t+5)/6)*16;case ap:return Math.floor((l+7)/8)*Math.floor((t+7)/8)*16;case sp:return Math.floor((l+9)/10)*Math.floor((t+4)/5)*16;case rp:return Math.floor((l+9)/10)*Math.floor((t+5)/6)*16;case lp:return Math.floor((l+9)/10)*Math.floor((t+7)/8)*16;case op:return Math.floor((l+9)/10)*Math.floor((t+9)/10)*16;case cp:return Math.floor((l+11)/12)*Math.floor((t+9)/10)*16;case up:return Math.floor((l+11)/12)*Math.floor((t+11)/12)*16;case fp:case dp:case hp:return Math.ceil(l/4)*Math.ceil(t/4)*16;case pp:case mp:return Math.ceil(l/4)*Math.ceil(t/4)*8;case xp:case gp:return Math.ceil(l/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${a} format.`)}function XM(l){switch(l){case Ta:case Qv:return{byteLength:1,components:1};case so:case Jv:case el:return{byteLength:2,components:1};case Ep:case Tp:return{byteLength:2,components:4};case qs:case Mp:case ba:return{byteLength:4,components:1};case $v:case e_:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${l}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:bp}}));typeof window<"u"&&(window.__THREE__?pt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=bp);function S_(){let l=null,t=!1,a=null,r=null;function c(f,d){a(f,d),r=l.requestAnimationFrame(c)}return{start:function(){t!==!0&&a!==null&&(r=l.requestAnimationFrame(c),t=!0)},stop:function(){l.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(f){a=f},setContext:function(f){l=f}}}function qM(l){const t=new WeakMap;function a(h,v){const x=h.array,y=h.usage,p=x.byteLength,_=l.createBuffer();l.bindBuffer(v,_),l.bufferData(v,x,y),h.onUploadCallback();let M;if(x instanceof Float32Array)M=l.FLOAT;else if(typeof Float16Array<"u"&&x instanceof Float16Array)M=l.HALF_FLOAT;else if(x instanceof Uint16Array)h.isFloat16BufferAttribute?M=l.HALF_FLOAT:M=l.UNSIGNED_SHORT;else if(x instanceof Int16Array)M=l.SHORT;else if(x instanceof Uint32Array)M=l.UNSIGNED_INT;else if(x instanceof Int32Array)M=l.INT;else if(x instanceof Int8Array)M=l.BYTE;else if(x instanceof Uint8Array)M=l.UNSIGNED_BYTE;else if(x instanceof Uint8ClampedArray)M=l.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+x);return{buffer:_,type:M,bytesPerElement:x.BYTES_PER_ELEMENT,version:h.version,size:p}}function r(h,v,x){const y=v.array,p=v.updateRanges;if(l.bindBuffer(x,h),p.length===0)l.bufferSubData(x,0,y);else{p.sort((M,A)=>M.start-A.start);let _=0;for(let M=1;M<p.length;M++){const A=p[_],w=p[M];w.start<=A.start+A.count+1?A.count=Math.max(A.count,w.start+w.count-A.start):(++_,p[_]=w)}p.length=_+1;for(let M=0,A=p.length;M<A;M++){const w=p[M];l.bufferSubData(x,w.start*y.BYTES_PER_ELEMENT,y,w.start,w.count)}v.clearUpdateRanges()}v.onUploadCallback()}function c(h){return h.isInterleavedBufferAttribute&&(h=h.data),t.get(h)}function f(h){h.isInterleavedBufferAttribute&&(h=h.data);const v=t.get(h);v&&(l.deleteBuffer(v.buffer),t.delete(h))}function d(h,v){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const y=t.get(h);(!y||y.version<h.version)&&t.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const x=t.get(h);if(x===void 0)t.set(h,a(h,v));else if(x.version<h.version){if(x.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(x.buffer,h,v),x.version=h.version}}return{get:c,remove:f,update:d}}var YM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,WM=`#ifdef USE_ALPHAHASH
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
#endif`,ZM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,KM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,QM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,JM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$M=`#ifdef USE_AOMAP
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
#endif`,e3=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,t3=`#ifdef USE_BATCHING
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
#endif`,n3=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,i3=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,a3=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,s3=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,r3=`#ifdef USE_IRIDESCENCE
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
#endif`,l3=`#ifdef USE_BUMPMAP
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
#endif`,o3=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,c3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,u3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,f3=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,d3=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,h3=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,p3=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,m3=`#if defined( USE_COLOR_ALPHA )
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
#endif`,x3=`#define PI 3.141592653589793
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
} // validated`,g3=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,v3=`vec3 transformedNormal = objectNormal;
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
#endif`,_3=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,y3=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,S3=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,b3=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,M3="gl_FragColor = linearToOutputTexel( gl_FragColor );",E3=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,T3=`#ifdef USE_ENVMAP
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
#endif`,A3=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,R3=`#ifdef USE_ENVMAP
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
#endif`,C3=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,w3=`#ifdef USE_ENVMAP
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
#endif`,N3=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,D3=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,U3=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,L3=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,O3=`#ifdef USE_GRADIENTMAP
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
}`,P3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,z3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,I3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,B3=`uniform bool receiveShadow;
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
#endif`,F3=`#ifdef USE_ENVMAP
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
#endif`,H3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,G3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,V3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,j3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,k3=`PhysicalMaterial material;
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
#endif`,X3=`uniform sampler2D dfgLUT;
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
}`,q3=`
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
#endif`,Y3=`#if defined( RE_IndirectDiffuse )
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
#endif`,W3=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Z3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,K3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Q3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,J3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,eE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nE=`#if defined( USE_POINTS_UV )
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
#endif`,iE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,aE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rE=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,lE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,oE=`#ifdef USE_MORPHTARGETS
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
#endif`,cE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,mE=`#ifdef USE_NORMALMAP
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
#endif`,xE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_E=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,SE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ME=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,EE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,TE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,AE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,RE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,CE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,NE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,DE=`float getShadowMask() {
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
}`,UE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,LE=`#ifdef USE_SKINNING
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
#endif`,OE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,PE=`#ifdef USE_SKINNING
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
#endif`,zE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,IE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,BE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,FE=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,HE=`#ifdef USE_TRANSMISSION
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
#endif`,GE=`#ifdef USE_TRANSMISSION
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
#endif`,VE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,XE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const qE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,YE=`uniform sampler2D t2D;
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
}`,WE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ZE=`#ifdef ENVMAP_TYPE_CUBE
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
}`,KE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,QE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,JE=`#include <common>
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
}`,$E=`#if DEPTH_PACKING == 3200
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
}`,e1=`#define DISTANCE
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
}`,t1=`#define DISTANCE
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
}`,n1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,i1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a1=`uniform float scale;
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
}`,s1=`uniform vec3 diffuse;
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
}`,r1=`#include <common>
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
}`,l1=`uniform vec3 diffuse;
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
}`,o1=`#define LAMBERT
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
}`,c1=`#define LAMBERT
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
}`,u1=`#define MATCAP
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
}`,f1=`#define MATCAP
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
}`,d1=`#define NORMAL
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
}`,h1=`#define NORMAL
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
}`,p1=`#define PHONG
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
}`,m1=`#define PHONG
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
}`,x1=`#define STANDARD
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
}`,g1=`#define STANDARD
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
}`,v1=`#define TOON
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
}`,_1=`#define TOON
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
}`,y1=`uniform float size;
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
}`,S1=`uniform vec3 diffuse;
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
}`,b1=`#include <common>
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
}`,M1=`uniform vec3 color;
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
}`,E1=`uniform float rotation;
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
}`,T1=`uniform vec3 diffuse;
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
}`,gt={alphahash_fragment:YM,alphahash_pars_fragment:WM,alphamap_fragment:ZM,alphamap_pars_fragment:KM,alphatest_fragment:QM,alphatest_pars_fragment:JM,aomap_fragment:$M,aomap_pars_fragment:e3,batching_pars_vertex:t3,batching_vertex:n3,begin_vertex:i3,beginnormal_vertex:a3,bsdfs:s3,iridescence_fragment:r3,bumpmap_pars_fragment:l3,clipping_planes_fragment:o3,clipping_planes_pars_fragment:c3,clipping_planes_pars_vertex:u3,clipping_planes_vertex:f3,color_fragment:d3,color_pars_fragment:h3,color_pars_vertex:p3,color_vertex:m3,common:x3,cube_uv_reflection_fragment:g3,defaultnormal_vertex:v3,displacementmap_pars_vertex:_3,displacementmap_vertex:y3,emissivemap_fragment:S3,emissivemap_pars_fragment:b3,colorspace_fragment:M3,colorspace_pars_fragment:E3,envmap_fragment:T3,envmap_common_pars_fragment:A3,envmap_pars_fragment:R3,envmap_pars_vertex:C3,envmap_physical_pars_fragment:F3,envmap_vertex:w3,fog_vertex:N3,fog_pars_vertex:D3,fog_fragment:U3,fog_pars_fragment:L3,gradientmap_pars_fragment:O3,lightmap_pars_fragment:P3,lights_lambert_fragment:z3,lights_lambert_pars_fragment:I3,lights_pars_begin:B3,lights_toon_fragment:H3,lights_toon_pars_fragment:G3,lights_phong_fragment:V3,lights_phong_pars_fragment:j3,lights_physical_fragment:k3,lights_physical_pars_fragment:X3,lights_fragment_begin:q3,lights_fragment_maps:Y3,lights_fragment_end:W3,logdepthbuf_fragment:Z3,logdepthbuf_pars_fragment:K3,logdepthbuf_pars_vertex:Q3,logdepthbuf_vertex:J3,map_fragment:$3,map_pars_fragment:eE,map_particle_fragment:tE,map_particle_pars_fragment:nE,metalnessmap_fragment:iE,metalnessmap_pars_fragment:aE,morphinstance_vertex:sE,morphcolor_vertex:rE,morphnormal_vertex:lE,morphtarget_pars_vertex:oE,morphtarget_vertex:cE,normal_fragment_begin:uE,normal_fragment_maps:fE,normal_pars_fragment:dE,normal_pars_vertex:hE,normal_vertex:pE,normalmap_pars_fragment:mE,clearcoat_normal_fragment_begin:xE,clearcoat_normal_fragment_maps:gE,clearcoat_pars_fragment:vE,iridescence_pars_fragment:_E,opaque_fragment:yE,packing:SE,premultiplied_alpha_fragment:bE,project_vertex:ME,dithering_fragment:EE,dithering_pars_fragment:TE,roughnessmap_fragment:AE,roughnessmap_pars_fragment:RE,shadowmap_pars_fragment:CE,shadowmap_pars_vertex:wE,shadowmap_vertex:NE,shadowmask_pars_fragment:DE,skinbase_vertex:UE,skinning_pars_vertex:LE,skinning_vertex:OE,skinnormal_vertex:PE,specularmap_fragment:zE,specularmap_pars_fragment:IE,tonemapping_fragment:BE,tonemapping_pars_fragment:FE,transmission_fragment:HE,transmission_pars_fragment:GE,uv_pars_fragment:VE,uv_pars_vertex:jE,uv_vertex:kE,worldpos_vertex:XE,background_vert:qE,background_frag:YE,backgroundCube_vert:WE,backgroundCube_frag:ZE,cube_vert:KE,cube_frag:QE,depth_vert:JE,depth_frag:$E,distanceRGBA_vert:e1,distanceRGBA_frag:t1,equirect_vert:n1,equirect_frag:i1,linedashed_vert:a1,linedashed_frag:s1,meshbasic_vert:r1,meshbasic_frag:l1,meshlambert_vert:o1,meshlambert_frag:c1,meshmatcap_vert:u1,meshmatcap_frag:f1,meshnormal_vert:d1,meshnormal_frag:h1,meshphong_vert:p1,meshphong_frag:m1,meshphysical_vert:x1,meshphysical_frag:g1,meshtoon_vert:v1,meshtoon_frag:_1,points_vert:y1,points_frag:S1,shadow_vert:b1,shadow_frag:M1,sprite_vert:E1,sprite_frag:T1},ze={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mt}},envmap:{envMap:{value:null},envMapRotation:{value:new mt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mt},normalScale:{value:new Ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0},uvTransform:{value:new mt}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new Ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}}},Yi={basic:{uniforms:Hn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:gt.meshbasic_vert,fragmentShader:gt.meshbasic_frag},lambert:{uniforms:Hn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new Dt(0)}}]),vertexShader:gt.meshlambert_vert,fragmentShader:gt.meshlambert_frag},phong:{uniforms:Hn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30}}]),vertexShader:gt.meshphong_vert,fragmentShader:gt.meshphong_frag},standard:{uniforms:Hn([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag},toon:{uniforms:Hn([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new Dt(0)}}]),vertexShader:gt.meshtoon_vert,fragmentShader:gt.meshtoon_frag},matcap:{uniforms:Hn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:gt.meshmatcap_vert,fragmentShader:gt.meshmatcap_frag},points:{uniforms:Hn([ze.points,ze.fog]),vertexShader:gt.points_vert,fragmentShader:gt.points_frag},dashed:{uniforms:Hn([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gt.linedashed_vert,fragmentShader:gt.linedashed_frag},depth:{uniforms:Hn([ze.common,ze.displacementmap]),vertexShader:gt.depth_vert,fragmentShader:gt.depth_frag},normal:{uniforms:Hn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:gt.meshnormal_vert,fragmentShader:gt.meshnormal_frag},sprite:{uniforms:Hn([ze.sprite,ze.fog]),vertexShader:gt.sprite_vert,fragmentShader:gt.sprite_frag},background:{uniforms:{uvTransform:{value:new mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gt.background_vert,fragmentShader:gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new mt}},vertexShader:gt.backgroundCube_vert,fragmentShader:gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gt.cube_vert,fragmentShader:gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gt.equirect_vert,fragmentShader:gt.equirect_frag},distanceRGBA:{uniforms:Hn([ze.common,ze.displacementmap,{referencePosition:{value:new oe},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gt.distanceRGBA_vert,fragmentShader:gt.distanceRGBA_frag},shadow:{uniforms:Hn([ze.lights,ze.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:gt.shadow_vert,fragmentShader:gt.shadow_frag}};Yi.physical={uniforms:Hn([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mt},clearcoatNormalScale:{value:new Ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mt},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mt},transmissionSamplerSize:{value:new Ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mt},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mt},anisotropyVector:{value:new Ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mt}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag};const lu={r:0,b:0,g:0},Hs=new Ki,A1=new pn;function R1(l,t,a,r,c,f,d){const h=new Dt(0);let v=f===!0?0:1,x,y,p=null,_=0,M=null;function A(U){let O=U.isScene===!0?U.background:null;return O&&O.isTexture&&(O=(U.backgroundBlurriness>0?a:t).get(O)),O}function w(U){let O=!1;const G=A(U);G===null?S(h,v):G&&G.isColor&&(S(G,1),O=!0);const P=l.xr.getEnvironmentBlendMode();P==="additive"?r.buffers.color.setClear(0,0,0,1,d):P==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,d),(l.autoClear||O)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),l.clear(l.autoClearColor,l.autoClearDepth,l.autoClearStencil))}function b(U,O){const G=A(O);G&&(G.isCubeTexture||G.mapping===vu)?(y===void 0&&(y=new Aa(new po(1,1,1),new Ra({name:"BackgroundCubeMaterial",uniforms:$r(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),y.geometry.deleteAttribute("normal"),y.geometry.deleteAttribute("uv"),y.onBeforeRender=function(P,I,X){this.matrixWorld.copyPosition(X.matrixWorld)},Object.defineProperty(y.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),c.update(y)),Hs.copy(O.backgroundRotation),Hs.x*=-1,Hs.y*=-1,Hs.z*=-1,G.isCubeTexture&&G.isRenderTargetTexture===!1&&(Hs.y*=-1,Hs.z*=-1),y.material.uniforms.envMap.value=G,y.material.uniforms.flipEnvMap.value=G.isCubeTexture&&G.isRenderTargetTexture===!1?-1:1,y.material.uniforms.backgroundBlurriness.value=O.backgroundBlurriness,y.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,y.material.uniforms.backgroundRotation.value.setFromMatrix4(A1.makeRotationFromEuler(Hs)),y.material.toneMapped=Ot.getTransfer(G.colorSpace)!==Xt,(p!==G||_!==G.version||M!==l.toneMapping)&&(y.material.needsUpdate=!0,p=G,_=G.version,M=l.toneMapping),y.layers.enableAll(),U.unshift(y,y.geometry,y.material,0,0,null)):G&&G.isTexture&&(x===void 0&&(x=new Aa(new yu(2,2),new Ra({name:"BackgroundMaterial",uniforms:$r(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:fs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),x.geometry.deleteAttribute("normal"),Object.defineProperty(x.material,"map",{get:function(){return this.uniforms.t2D.value}}),c.update(x)),x.material.uniforms.t2D.value=G,x.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,x.material.toneMapped=Ot.getTransfer(G.colorSpace)!==Xt,G.matrixAutoUpdate===!0&&G.updateMatrix(),x.material.uniforms.uvTransform.value.copy(G.matrix),(p!==G||_!==G.version||M!==l.toneMapping)&&(x.material.needsUpdate=!0,p=G,_=G.version,M=l.toneMapping),x.layers.enableAll(),U.unshift(x,x.geometry,x.material,0,0,null))}function S(U,O){U.getRGB(lu,p_(l)),r.buffers.color.setClear(lu.r,lu.g,lu.b,O,d)}function N(){y!==void 0&&(y.geometry.dispose(),y.material.dispose(),y=void 0),x!==void 0&&(x.geometry.dispose(),x.material.dispose(),x=void 0)}return{getClearColor:function(){return h},setClearColor:function(U,O=1){h.set(U),v=O,S(h,v)},getClearAlpha:function(){return v},setClearAlpha:function(U){v=U,S(h,v)},render:w,addToRenderList:b,dispose:N}}function C1(l,t){const a=l.getParameter(l.MAX_VERTEX_ATTRIBS),r={},c=_(null);let f=c,d=!1;function h(C,j,ne,ce,xe){let fe=!1;const Z=p(ce,ne,j);f!==Z&&(f=Z,x(f.object)),fe=M(C,ce,ne,xe),fe&&A(C,ce,ne,xe),xe!==null&&t.update(xe,l.ELEMENT_ARRAY_BUFFER),(fe||d)&&(d=!1,O(C,j,ne,ce),xe!==null&&l.bindBuffer(l.ELEMENT_ARRAY_BUFFER,t.get(xe).buffer))}function v(){return l.createVertexArray()}function x(C){return l.bindVertexArray(C)}function y(C){return l.deleteVertexArray(C)}function p(C,j,ne){const ce=ne.wireframe===!0;let xe=r[C.id];xe===void 0&&(xe={},r[C.id]=xe);let fe=xe[j.id];fe===void 0&&(fe={},xe[j.id]=fe);let Z=fe[ce];return Z===void 0&&(Z=_(v()),fe[ce]=Z),Z}function _(C){const j=[],ne=[],ce=[];for(let xe=0;xe<a;xe++)j[xe]=0,ne[xe]=0,ce[xe]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:j,enabledAttributes:ne,attributeDivisors:ce,object:C,attributes:{},index:null}}function M(C,j,ne,ce){const xe=f.attributes,fe=j.attributes;let Z=0;const re=ne.getAttributes();for(const Q in re)if(re[Q].location>=0){const _e=xe[Q];let Xe=fe[Q];if(Xe===void 0&&(Q==="instanceMatrix"&&C.instanceMatrix&&(Xe=C.instanceMatrix),Q==="instanceColor"&&C.instanceColor&&(Xe=C.instanceColor)),_e===void 0||_e.attribute!==Xe||Xe&&_e.data!==Xe.data)return!0;Z++}return f.attributesNum!==Z||f.index!==ce}function A(C,j,ne,ce){const xe={},fe=j.attributes;let Z=0;const re=ne.getAttributes();for(const Q in re)if(re[Q].location>=0){let _e=fe[Q];_e===void 0&&(Q==="instanceMatrix"&&C.instanceMatrix&&(_e=C.instanceMatrix),Q==="instanceColor"&&C.instanceColor&&(_e=C.instanceColor));const Xe={};Xe.attribute=_e,_e&&_e.data&&(Xe.data=_e.data),xe[Q]=Xe,Z++}f.attributes=xe,f.attributesNum=Z,f.index=ce}function w(){const C=f.newAttributes;for(let j=0,ne=C.length;j<ne;j++)C[j]=0}function b(C){S(C,0)}function S(C,j){const ne=f.newAttributes,ce=f.enabledAttributes,xe=f.attributeDivisors;ne[C]=1,ce[C]===0&&(l.enableVertexAttribArray(C),ce[C]=1),xe[C]!==j&&(l.vertexAttribDivisor(C,j),xe[C]=j)}function N(){const C=f.newAttributes,j=f.enabledAttributes;for(let ne=0,ce=j.length;ne<ce;ne++)j[ne]!==C[ne]&&(l.disableVertexAttribArray(ne),j[ne]=0)}function U(C,j,ne,ce,xe,fe,Z){Z===!0?l.vertexAttribIPointer(C,j,ne,xe,fe):l.vertexAttribPointer(C,j,ne,ce,xe,fe)}function O(C,j,ne,ce){w();const xe=ce.attributes,fe=ne.getAttributes(),Z=j.defaultAttributeValues;for(const re in fe){const Q=fe[re];if(Q.location>=0){let ve=xe[re];if(ve===void 0&&(re==="instanceMatrix"&&C.instanceMatrix&&(ve=C.instanceMatrix),re==="instanceColor"&&C.instanceColor&&(ve=C.instanceColor)),ve!==void 0){const _e=ve.normalized,Xe=ve.itemSize,ft=t.get(ve);if(ft===void 0)continue;const Mt=ft.buffer,B=ft.type,de=ft.bytesPerElement,$=B===l.INT||B===l.UNSIGNED_INT||ve.gpuType===Mp;if(ve.isInterleavedBufferAttribute){const ie=ve.data,be=ie.stride,Pe=ve.offset;if(ie.isInstancedInterleavedBuffer){for(let Re=0;Re<Q.locationSize;Re++)S(Q.location+Re,ie.meshPerAttribute);C.isInstancedMesh!==!0&&ce._maxInstanceCount===void 0&&(ce._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Re=0;Re<Q.locationSize;Re++)b(Q.location+Re);l.bindBuffer(l.ARRAY_BUFFER,Mt);for(let Re=0;Re<Q.locationSize;Re++)U(Q.location+Re,Xe/Q.locationSize,B,_e,be*de,(Pe+Xe/Q.locationSize*Re)*de,$)}else{if(ve.isInstancedBufferAttribute){for(let ie=0;ie<Q.locationSize;ie++)S(Q.location+ie,ve.meshPerAttribute);C.isInstancedMesh!==!0&&ce._maxInstanceCount===void 0&&(ce._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let ie=0;ie<Q.locationSize;ie++)b(Q.location+ie);l.bindBuffer(l.ARRAY_BUFFER,Mt);for(let ie=0;ie<Q.locationSize;ie++)U(Q.location+ie,Xe/Q.locationSize,B,_e,Xe*de,Xe/Q.locationSize*ie*de,$)}}else if(Z!==void 0){const _e=Z[re];if(_e!==void 0)switch(_e.length){case 2:l.vertexAttrib2fv(Q.location,_e);break;case 3:l.vertexAttrib3fv(Q.location,_e);break;case 4:l.vertexAttrib4fv(Q.location,_e);break;default:l.vertexAttrib1fv(Q.location,_e)}}}}N()}function G(){X();for(const C in r){const j=r[C];for(const ne in j){const ce=j[ne];for(const xe in ce)y(ce[xe].object),delete ce[xe];delete j[ne]}delete r[C]}}function P(C){if(r[C.id]===void 0)return;const j=r[C.id];for(const ne in j){const ce=j[ne];for(const xe in ce)y(ce[xe].object),delete ce[xe];delete j[ne]}delete r[C.id]}function I(C){for(const j in r){const ne=r[j];if(ne[C.id]===void 0)continue;const ce=ne[C.id];for(const xe in ce)y(ce[xe].object),delete ce[xe];delete ne[C.id]}}function X(){D(),d=!0,f!==c&&(f=c,x(f.object))}function D(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:h,reset:X,resetDefaultState:D,dispose:G,releaseStatesOfGeometry:P,releaseStatesOfProgram:I,initAttributes:w,enableAttribute:b,disableUnusedAttributes:N}}function w1(l,t,a){let r;function c(x){r=x}function f(x,y){l.drawArrays(r,x,y),a.update(y,r,1)}function d(x,y,p){p!==0&&(l.drawArraysInstanced(r,x,y,p),a.update(y,r,p))}function h(x,y,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,x,0,y,0,p);let M=0;for(let A=0;A<p;A++)M+=y[A];a.update(M,r,1)}function v(x,y,p,_){if(p===0)return;const M=t.get("WEBGL_multi_draw");if(M===null)for(let A=0;A<x.length;A++)d(x[A],y[A],_[A]);else{M.multiDrawArraysInstancedWEBGL(r,x,0,y,0,_,0,p);let A=0;for(let w=0;w<p;w++)A+=y[w]*_[w];a.update(A,r,1)}}this.setMode=c,this.render=f,this.renderInstances=d,this.renderMultiDraw=h,this.renderMultiDrawInstances=v}function N1(l,t,a,r){let c;function f(){if(c!==void 0)return c;if(t.has("EXT_texture_filter_anisotropic")===!0){const I=t.get("EXT_texture_filter_anisotropic");c=l.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else c=0;return c}function d(I){return!(I!==Ui&&r.convert(I)!==l.getParameter(l.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(I){const X=I===el&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==Ta&&r.convert(I)!==l.getParameter(l.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==ba&&!X)}function v(I){if(I==="highp"){if(l.getShaderPrecisionFormat(l.VERTEX_SHADER,l.HIGH_FLOAT).precision>0&&l.getShaderPrecisionFormat(l.FRAGMENT_SHADER,l.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&l.getShaderPrecisionFormat(l.VERTEX_SHADER,l.MEDIUM_FLOAT).precision>0&&l.getShaderPrecisionFormat(l.FRAGMENT_SHADER,l.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let x=a.precision!==void 0?a.precision:"highp";const y=v(x);y!==x&&(pt("WebGLRenderer:",x,"not supported, using",y,"instead."),x=y);const p=a.logarithmicDepthBuffer===!0,_=a.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),M=l.getParameter(l.MAX_TEXTURE_IMAGE_UNITS),A=l.getParameter(l.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=l.getParameter(l.MAX_TEXTURE_SIZE),b=l.getParameter(l.MAX_CUBE_MAP_TEXTURE_SIZE),S=l.getParameter(l.MAX_VERTEX_ATTRIBS),N=l.getParameter(l.MAX_VERTEX_UNIFORM_VECTORS),U=l.getParameter(l.MAX_VARYING_VECTORS),O=l.getParameter(l.MAX_FRAGMENT_UNIFORM_VECTORS),G=A>0,P=l.getParameter(l.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:v,textureFormatReadable:d,textureTypeReadable:h,precision:x,logarithmicDepthBuffer:p,reversedDepthBuffer:_,maxTextures:M,maxVertexTextures:A,maxTextureSize:w,maxCubemapSize:b,maxAttributes:S,maxVertexUniforms:N,maxVaryings:U,maxFragmentUniforms:O,vertexTextures:G,maxSamples:P}}function D1(l){const t=this;let a=null,r=0,c=!1,f=!1;const d=new Vs,h=new mt,v={value:null,needsUpdate:!1};this.uniform=v,this.numPlanes=0,this.numIntersection=0,this.init=function(p,_){const M=p.length!==0||_||r!==0||c;return c=_,r=p.length,M},this.beginShadows=function(){f=!0,y(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(p,_){a=y(p,_,0)},this.setState=function(p,_,M){const A=p.clippingPlanes,w=p.clipIntersection,b=p.clipShadows,S=l.get(p);if(!c||A===null||A.length===0||f&&!b)f?y(null):x();else{const N=f?0:r,U=N*4;let O=S.clippingState||null;v.value=O,O=y(A,_,U,M);for(let G=0;G!==U;++G)O[G]=a[G];S.clippingState=O,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=N}};function x(){v.value!==a&&(v.value=a,v.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function y(p,_,M,A){const w=p!==null?p.length:0;let b=null;if(w!==0){if(b=v.value,A!==!0||b===null){const S=M+w*4,N=_.matrixWorldInverse;h.getNormalMatrix(N),(b===null||b.length<S)&&(b=new Float32Array(S));for(let U=0,O=M;U!==w;++U,O+=4)d.copy(p[U]).applyMatrix4(N,h),d.normal.toArray(b,O),b[O+3]=d.constant}v.value=b,v.needsUpdate=!0}return t.numPlanes=w,t.numIntersection=0,b}}function U1(l){let t=new WeakMap;function a(d,h){return h===Hh?d.mapping=Kr:h===Gh&&(d.mapping=Qr),d}function r(d){if(d&&d.isTexture){const h=d.mapping;if(h===Hh||h===Gh)if(t.has(d)){const v=t.get(d).texture;return a(v,d.mapping)}else{const v=d.image;if(v&&v.height>0){const x=new NM(v.height);return x.fromEquirectangularTexture(l,d),t.set(d,x),d.addEventListener("dispose",c),a(x.texture,d.mapping)}else return null}}return d}function c(d){const h=d.target;h.removeEventListener("dispose",c);const v=t.get(h);v!==void 0&&(t.delete(h),v.dispose())}function f(){t=new WeakMap}return{get:r,dispose:f}}const cs=4,bv=[.125,.215,.35,.446,.526,.582],ks=20,L1=256,no=new VM,Mv=new Dt;let Ah=null,Rh=0,Ch=0,wh=!1;const O1=new oe;class Ev{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,a=0,r=.1,c=100,f={}){const{size:d=256,position:h=O1}=f;Ah=this._renderer.getRenderTarget(),Rh=this._renderer.getActiveCubeFace(),Ch=this._renderer.getActiveMipmapLevel(),wh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(d);const v=this._allocateTargets();return v.depthBuffer=!0,this._sceneToCubeUV(t,r,c,v,h),a>0&&this._blur(v,0,0,a),this._applyPMREM(v),this._cleanup(v),v}fromEquirectangular(t,a=null){return this._fromTexture(t,a)}fromCubemap(t,a=null){return this._fromTexture(t,a)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Av(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Ah,Rh,Ch),this._renderer.xr.enabled=wh,t.scissorTest=!1,qr(t,0,0,t.width,t.height)}_fromTexture(t,a){t.mapping===Kr||t.mapping===Qr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ah=this._renderer.getRenderTarget(),Rh=this._renderer.getActiveCubeFace(),Ch=this._renderer.getActiveMipmapLevel(),wh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=a||this._allocateTargets();return this._textureToCubeUV(t,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),a=4*this._cubeSize,r={magFilter:Si,minFilter:Si,generateMipmaps:!1,type:el,format:Ui,colorSpace:Jr,depthBuffer:!1},c=Tv(t,a,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==a){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Tv(t,a,r);const{_lodMax:f}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=P1(f)),this._blurMaterial=I1(f,t,a),this._ggxMaterial=z1(f,t,a)}return c}_compileMaterial(t){const a=new Aa(new Oi,t);this._renderer.compile(a,no)}_sceneToCubeUV(t,a,r,c,f){const v=new yi(90,1,a,r),x=[1,-1,1,1,1,1],y=[1,1,1,-1,-1,-1],p=this._renderer,_=p.autoClear,M=p.toneMapping;p.getClearColor(Mv),p.toneMapping=us,p.autoClear=!1,p.state.buffers.depth.getReversed()&&(p.setRenderTarget(c),p.clearDepth(),p.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Aa(new po,new f_({name:"PMREM.Background",side:Zn,depthWrite:!1,depthTest:!1})));const w=this._backgroundBox,b=w.material;let S=!1;const N=t.background;N?N.isColor&&(b.color.copy(N),t.background=null,S=!0):(b.color.copy(Mv),S=!0);for(let U=0;U<6;U++){const O=U%3;O===0?(v.up.set(0,x[U],0),v.position.set(f.x,f.y,f.z),v.lookAt(f.x+y[U],f.y,f.z)):O===1?(v.up.set(0,0,x[U]),v.position.set(f.x,f.y,f.z),v.lookAt(f.x,f.y+y[U],f.z)):(v.up.set(0,x[U],0),v.position.set(f.x,f.y,f.z),v.lookAt(f.x,f.y,f.z+y[U]));const G=this._cubeSize;qr(c,O*G,U>2?G:0,G,G),p.setRenderTarget(c),S&&p.render(w,v),p.render(t,v)}p.toneMapping=M,p.autoClear=_,t.background=N}_textureToCubeUV(t,a){const r=this._renderer,c=t.mapping===Kr||t.mapping===Qr;c?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rv()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Av());const f=c?this._cubemapMaterial:this._equirectMaterial,d=this._lodMeshes[0];d.material=f;const h=f.uniforms;h.envMap.value=t;const v=this._cubeSize;qr(a,0,0,3*v,2*v),r.setRenderTarget(a),r.render(d,no)}_applyPMREM(t){const a=this._renderer,r=a.autoClear;a.autoClear=!1;const c=this._lodMeshes.length;for(let f=1;f<c;f++)this._applyGGXFilter(t,f-1,f);a.autoClear=r}_applyGGXFilter(t,a,r){const c=this._renderer,f=this._pingPongRenderTarget,d=this._ggxMaterial,h=this._lodMeshes[r];h.material=d;const v=d.uniforms,x=r/(this._lodMeshes.length-1),y=a/(this._lodMeshes.length-1),p=Math.sqrt(x*x-y*y),_=.05+x*.95,M=p*_,{_lodMax:A}=this,w=this._sizeLods[r],b=3*w*(r>A-cs?r-A+cs:0),S=4*(this._cubeSize-w);v.envMap.value=t.texture,v.roughness.value=M,v.mipInt.value=A-a,qr(f,b,S,3*w,2*w),c.setRenderTarget(f),c.render(h,no),v.envMap.value=f.texture,v.roughness.value=0,v.mipInt.value=A-r,qr(t,b,S,3*w,2*w),c.setRenderTarget(t),c.render(h,no)}_blur(t,a,r,c,f){const d=this._pingPongRenderTarget;this._halfBlur(t,d,a,r,c,"latitudinal",f),this._halfBlur(d,t,r,r,c,"longitudinal",f)}_halfBlur(t,a,r,c,f,d,h){const v=this._renderer,x=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&rn("blur direction must be either latitudinal or longitudinal!");const y=3,p=this._lodMeshes[c];p.material=x;const _=x.uniforms,M=this._sizeLods[r]-1,A=isFinite(f)?Math.PI/(2*M):2*Math.PI/(2*ks-1),w=f/A,b=isFinite(f)?1+Math.floor(y*w):ks;b>ks&&pt(`sigmaRadians, ${f}, is too large and will clip, as it requested ${b} samples when the maximum is set to ${ks}`);const S=[];let N=0;for(let I=0;I<ks;++I){const X=I/w,D=Math.exp(-X*X/2);S.push(D),I===0?N+=D:I<b&&(N+=2*D)}for(let I=0;I<S.length;I++)S[I]=S[I]/N;_.envMap.value=t.texture,_.samples.value=b,_.weights.value=S,_.latitudinal.value=d==="latitudinal",h&&(_.poleAxis.value=h);const{_lodMax:U}=this;_.dTheta.value=A,_.mipInt.value=U-r;const O=this._sizeLods[c],G=3*O*(c>U-cs?c-U+cs:0),P=4*(this._cubeSize-O);qr(a,G,P,3*O,2*O),v.setRenderTarget(a),v.render(p,no)}}function P1(l){const t=[],a=[],r=[];let c=l;const f=l-cs+1+bv.length;for(let d=0;d<f;d++){const h=Math.pow(2,c);t.push(h);let v=1/h;d>l-cs?v=bv[d-l+cs-1]:d===0&&(v=0),a.push(v);const x=1/(h-2),y=-x,p=1+x,_=[y,y,p,y,p,p,y,y,p,p,y,p],M=6,A=6,w=3,b=2,S=1,N=new Float32Array(w*A*M),U=new Float32Array(b*A*M),O=new Float32Array(S*A*M);for(let P=0;P<M;P++){const I=P%3*2/3-1,X=P>2?0:-1,D=[I,X,0,I+2/3,X,0,I+2/3,X+1,0,I,X,0,I+2/3,X+1,0,I,X+1,0];N.set(D,w*A*P),U.set(_,b*A*P);const C=[P,P,P,P,P,P];O.set(C,S*A*P)}const G=new Oi;G.setAttribute("position",new Li(N,w)),G.setAttribute("uv",new Li(U,b)),G.setAttribute("faceIndex",new Li(O,S)),r.push(new Aa(G,null)),c>cs&&c--}return{lodMeshes:r,sizeLods:t,sigmas:a}}function Tv(l,t,a){const r=new Ys(l,t,a);return r.texture.mapping=vu,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function qr(l,t,a,r,c){l.viewport.set(t,a,r,c),l.scissor.set(t,a,r,c)}function z1(l,t,a){return new Ra({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:L1,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/a,CUBEUV_MAX_MIP:`${l}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Su(),fragmentShader:`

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
		`,blending:Ma,depthTest:!1,depthWrite:!1})}function I1(l,t,a){const r=new Float32Array(ks),c=new oe(0,1,0);return new Ra({name:"SphericalGaussianBlur",defines:{n:ks,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/a,CUBEUV_MAX_MIP:`${l}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:c}},vertexShader:Su(),fragmentShader:`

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
		`,blending:Ma,depthTest:!1,depthWrite:!1})}function Av(){return new Ra({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Su(),fragmentShader:`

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
		`,blending:Ma,depthTest:!1,depthWrite:!1})}function Rv(){return new Ra({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Su(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ma,depthTest:!1,depthWrite:!1})}function Su(){return`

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
	`}function B1(l){let t=new WeakMap,a=null;function r(h){if(h&&h.isTexture){const v=h.mapping,x=v===Hh||v===Gh,y=v===Kr||v===Qr;if(x||y){let p=t.get(h);const _=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==_)return a===null&&(a=new Ev(l)),p=x?a.fromEquirectangular(h,p):a.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),p.texture;if(p!==void 0)return p.texture;{const M=h.image;return x&&M&&M.height>0||y&&M&&c(M)?(a===null&&(a=new Ev(l)),p=x?a.fromEquirectangular(h):a.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),h.addEventListener("dispose",f),p.texture):null}}}return h}function c(h){let v=0;const x=6;for(let y=0;y<x;y++)h[y]!==void 0&&v++;return v===x}function f(h){const v=h.target;v.removeEventListener("dispose",f);const x=t.get(v);x!==void 0&&(t.delete(v),x.dispose())}function d(){t=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:r,dispose:d}}function F1(l){const t={};function a(r){if(t[r]!==void 0)return t[r];const c=l.getExtension(r);return t[r]=c,c}return{has:function(r){return a(r)!==null},init:function(){a("EXT_color_buffer_float"),a("WEBGL_clip_cull_distance"),a("OES_texture_float_linear"),a("EXT_color_buffer_half_float"),a("WEBGL_multisampled_render_to_texture"),a("WEBGL_render_shared_exponent")},get:function(r){const c=a(r);return c===null&&co("WebGLRenderer: "+r+" extension not supported."),c}}}function H1(l,t,a,r){const c={},f=new WeakMap;function d(p){const _=p.target;_.index!==null&&t.remove(_.index);for(const A in _.attributes)t.remove(_.attributes[A]);_.removeEventListener("dispose",d),delete c[_.id];const M=f.get(_);M&&(t.remove(M),f.delete(_)),r.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,a.memory.geometries--}function h(p,_){return c[_.id]===!0||(_.addEventListener("dispose",d),c[_.id]=!0,a.memory.geometries++),_}function v(p){const _=p.attributes;for(const M in _)t.update(_[M],l.ARRAY_BUFFER)}function x(p){const _=[],M=p.index,A=p.attributes.position;let w=0;if(M!==null){const N=M.array;w=M.version;for(let U=0,O=N.length;U<O;U+=3){const G=N[U+0],P=N[U+1],I=N[U+2];_.push(G,P,P,I,I,G)}}else if(A!==void 0){const N=A.array;w=A.version;for(let U=0,O=N.length/3-1;U<O;U+=3){const G=U+0,P=U+1,I=U+2;_.push(G,P,P,I,I,G)}}else return;const b=new(r_(_)?h_:d_)(_,1);b.version=w;const S=f.get(p);S&&t.remove(S),f.set(p,b)}function y(p){const _=f.get(p);if(_){const M=p.index;M!==null&&_.version<M.version&&x(p)}else x(p);return f.get(p)}return{get:h,update:v,getWireframeAttribute:y}}function G1(l,t,a){let r;function c(_){r=_}let f,d;function h(_){f=_.type,d=_.bytesPerElement}function v(_,M){l.drawElements(r,M,f,_*d),a.update(M,r,1)}function x(_,M,A){A!==0&&(l.drawElementsInstanced(r,M,f,_*d,A),a.update(M,r,A))}function y(_,M,A){if(A===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,M,0,f,_,0,A);let b=0;for(let S=0;S<A;S++)b+=M[S];a.update(b,r,1)}function p(_,M,A,w){if(A===0)return;const b=t.get("WEBGL_multi_draw");if(b===null)for(let S=0;S<_.length;S++)x(_[S]/d,M[S],w[S]);else{b.multiDrawElementsInstancedWEBGL(r,M,0,f,_,0,w,0,A);let S=0;for(let N=0;N<A;N++)S+=M[N]*w[N];a.update(S,r,1)}}this.setMode=c,this.setIndex=h,this.render=v,this.renderInstances=x,this.renderMultiDraw=y,this.renderMultiDrawInstances=p}function V1(l){const t={geometries:0,textures:0},a={frame:0,calls:0,triangles:0,points:0,lines:0};function r(f,d,h){switch(a.calls++,d){case l.TRIANGLES:a.triangles+=h*(f/3);break;case l.LINES:a.lines+=h*(f/2);break;case l.LINE_STRIP:a.lines+=h*(f-1);break;case l.LINE_LOOP:a.lines+=h*f;break;case l.POINTS:a.points+=h*f;break;default:rn("WebGLInfo: Unknown draw mode:",d);break}}function c(){a.calls=0,a.triangles=0,a.points=0,a.lines=0}return{memory:t,render:a,programs:null,autoReset:!0,reset:c,update:r}}function j1(l,t,a){const r=new WeakMap,c=new ln;function f(d,h,v){const x=d.morphTargetInfluences,y=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,p=y!==void 0?y.length:0;let _=r.get(h);if(_===void 0||_.count!==p){let C=function(){X.dispose(),r.delete(h),h.removeEventListener("dispose",C)};var M=C;_!==void 0&&_.texture.dispose();const A=h.morphAttributes.position!==void 0,w=h.morphAttributes.normal!==void 0,b=h.morphAttributes.color!==void 0,S=h.morphAttributes.position||[],N=h.morphAttributes.normal||[],U=h.morphAttributes.color||[];let O=0;A===!0&&(O=1),w===!0&&(O=2),b===!0&&(O=3);let G=h.attributes.position.count*O,P=1;G>t.maxTextureSize&&(P=Math.ceil(G/t.maxTextureSize),G=t.maxTextureSize);const I=new Float32Array(G*P*4*p),X=new l_(I,G,P,p);X.type=ba,X.needsUpdate=!0;const D=O*4;for(let j=0;j<p;j++){const ne=S[j],ce=N[j],xe=U[j],fe=G*P*4*j;for(let Z=0;Z<ne.count;Z++){const re=Z*D;A===!0&&(c.fromBufferAttribute(ne,Z),I[fe+re+0]=c.x,I[fe+re+1]=c.y,I[fe+re+2]=c.z,I[fe+re+3]=0),w===!0&&(c.fromBufferAttribute(ce,Z),I[fe+re+4]=c.x,I[fe+re+5]=c.y,I[fe+re+6]=c.z,I[fe+re+7]=0),b===!0&&(c.fromBufferAttribute(xe,Z),I[fe+re+8]=c.x,I[fe+re+9]=c.y,I[fe+re+10]=c.z,I[fe+re+11]=xe.itemSize===4?c.w:1)}}_={count:p,texture:X,size:new Ut(G,P)},r.set(h,_),h.addEventListener("dispose",C)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)v.getUniforms().setValue(l,"morphTexture",d.morphTexture,a);else{let A=0;for(let b=0;b<x.length;b++)A+=x[b];const w=h.morphTargetsRelative?1:1-A;v.getUniforms().setValue(l,"morphTargetBaseInfluence",w),v.getUniforms().setValue(l,"morphTargetInfluences",x)}v.getUniforms().setValue(l,"morphTargetsTexture",_.texture,a),v.getUniforms().setValue(l,"morphTargetsTextureSize",_.size)}return{update:f}}function k1(l,t,a,r){let c=new WeakMap;function f(v){const x=r.render.frame,y=v.geometry,p=t.get(v,y);if(c.get(p)!==x&&(t.update(p),c.set(p,x)),v.isInstancedMesh&&(v.hasEventListener("dispose",h)===!1&&v.addEventListener("dispose",h),c.get(v)!==x&&(a.update(v.instanceMatrix,l.ARRAY_BUFFER),v.instanceColor!==null&&a.update(v.instanceColor,l.ARRAY_BUFFER),c.set(v,x))),v.isSkinnedMesh){const _=v.skeleton;c.get(_)!==x&&(_.update(),c.set(_,x))}return p}function d(){c=new WeakMap}function h(v){const x=v.target;x.removeEventListener("dispose",h),a.remove(x.instanceMatrix),x.instanceColor!==null&&a.remove(x.instanceColor)}return{update:f,dispose:d}}const b_=new Gn,Cv=new __(1,1),M_=new l_,E_=new hM,T_=new x_,wv=[],Nv=[],Dv=new Float32Array(16),Uv=new Float32Array(9),Lv=new Float32Array(4);function il(l,t,a){const r=l[0];if(r<=0||r>0)return l;const c=t*a;let f=wv[c];if(f===void 0&&(f=new Float32Array(c),wv[c]=f),t!==0){r.toArray(f,0);for(let d=1,h=0;d!==t;++d)h+=a,l[d].toArray(f,h)}return f}function xn(l,t){if(l.length!==t.length)return!1;for(let a=0,r=l.length;a<r;a++)if(l[a]!==t[a])return!1;return!0}function gn(l,t){for(let a=0,r=t.length;a<r;a++)l[a]=t[a]}function bu(l,t){let a=Nv[t];a===void 0&&(a=new Int32Array(t),Nv[t]=a);for(let r=0;r!==t;++r)a[r]=l.allocateTextureUnit();return a}function X1(l,t){const a=this.cache;a[0]!==t&&(l.uniform1f(this.addr,t),a[0]=t)}function q1(l,t){const a=this.cache;if(t.x!==void 0)(a[0]!==t.x||a[1]!==t.y)&&(l.uniform2f(this.addr,t.x,t.y),a[0]=t.x,a[1]=t.y);else{if(xn(a,t))return;l.uniform2fv(this.addr,t),gn(a,t)}}function Y1(l,t){const a=this.cache;if(t.x!==void 0)(a[0]!==t.x||a[1]!==t.y||a[2]!==t.z)&&(l.uniform3f(this.addr,t.x,t.y,t.z),a[0]=t.x,a[1]=t.y,a[2]=t.z);else if(t.r!==void 0)(a[0]!==t.r||a[1]!==t.g||a[2]!==t.b)&&(l.uniform3f(this.addr,t.r,t.g,t.b),a[0]=t.r,a[1]=t.g,a[2]=t.b);else{if(xn(a,t))return;l.uniform3fv(this.addr,t),gn(a,t)}}function W1(l,t){const a=this.cache;if(t.x!==void 0)(a[0]!==t.x||a[1]!==t.y||a[2]!==t.z||a[3]!==t.w)&&(l.uniform4f(this.addr,t.x,t.y,t.z,t.w),a[0]=t.x,a[1]=t.y,a[2]=t.z,a[3]=t.w);else{if(xn(a,t))return;l.uniform4fv(this.addr,t),gn(a,t)}}function Z1(l,t){const a=this.cache,r=t.elements;if(r===void 0){if(xn(a,t))return;l.uniformMatrix2fv(this.addr,!1,t),gn(a,t)}else{if(xn(a,r))return;Lv.set(r),l.uniformMatrix2fv(this.addr,!1,Lv),gn(a,r)}}function K1(l,t){const a=this.cache,r=t.elements;if(r===void 0){if(xn(a,t))return;l.uniformMatrix3fv(this.addr,!1,t),gn(a,t)}else{if(xn(a,r))return;Uv.set(r),l.uniformMatrix3fv(this.addr,!1,Uv),gn(a,r)}}function Q1(l,t){const a=this.cache,r=t.elements;if(r===void 0){if(xn(a,t))return;l.uniformMatrix4fv(this.addr,!1,t),gn(a,t)}else{if(xn(a,r))return;Dv.set(r),l.uniformMatrix4fv(this.addr,!1,Dv),gn(a,r)}}function J1(l,t){const a=this.cache;a[0]!==t&&(l.uniform1i(this.addr,t),a[0]=t)}function $1(l,t){const a=this.cache;if(t.x!==void 0)(a[0]!==t.x||a[1]!==t.y)&&(l.uniform2i(this.addr,t.x,t.y),a[0]=t.x,a[1]=t.y);else{if(xn(a,t))return;l.uniform2iv(this.addr,t),gn(a,t)}}function eT(l,t){const a=this.cache;if(t.x!==void 0)(a[0]!==t.x||a[1]!==t.y||a[2]!==t.z)&&(l.uniform3i(this.addr,t.x,t.y,t.z),a[0]=t.x,a[1]=t.y,a[2]=t.z);else{if(xn(a,t))return;l.uniform3iv(this.addr,t),gn(a,t)}}function tT(l,t){const a=this.cache;if(t.x!==void 0)(a[0]!==t.x||a[1]!==t.y||a[2]!==t.z||a[3]!==t.w)&&(l.uniform4i(this.addr,t.x,t.y,t.z,t.w),a[0]=t.x,a[1]=t.y,a[2]=t.z,a[3]=t.w);else{if(xn(a,t))return;l.uniform4iv(this.addr,t),gn(a,t)}}function nT(l,t){const a=this.cache;a[0]!==t&&(l.uniform1ui(this.addr,t),a[0]=t)}function iT(l,t){const a=this.cache;if(t.x!==void 0)(a[0]!==t.x||a[1]!==t.y)&&(l.uniform2ui(this.addr,t.x,t.y),a[0]=t.x,a[1]=t.y);else{if(xn(a,t))return;l.uniform2uiv(this.addr,t),gn(a,t)}}function aT(l,t){const a=this.cache;if(t.x!==void 0)(a[0]!==t.x||a[1]!==t.y||a[2]!==t.z)&&(l.uniform3ui(this.addr,t.x,t.y,t.z),a[0]=t.x,a[1]=t.y,a[2]=t.z);else{if(xn(a,t))return;l.uniform3uiv(this.addr,t),gn(a,t)}}function sT(l,t){const a=this.cache;if(t.x!==void 0)(a[0]!==t.x||a[1]!==t.y||a[2]!==t.z||a[3]!==t.w)&&(l.uniform4ui(this.addr,t.x,t.y,t.z,t.w),a[0]=t.x,a[1]=t.y,a[2]=t.z,a[3]=t.w);else{if(xn(a,t))return;l.uniform4uiv(this.addr,t),gn(a,t)}}function rT(l,t,a){const r=this.cache,c=a.allocateTextureUnit();r[0]!==c&&(l.uniform1i(this.addr,c),r[0]=c);let f;this.type===l.SAMPLER_2D_SHADOW?(Cv.compareFunction=s_,f=Cv):f=b_,a.setTexture2D(t||f,c)}function lT(l,t,a){const r=this.cache,c=a.allocateTextureUnit();r[0]!==c&&(l.uniform1i(this.addr,c),r[0]=c),a.setTexture3D(t||E_,c)}function oT(l,t,a){const r=this.cache,c=a.allocateTextureUnit();r[0]!==c&&(l.uniform1i(this.addr,c),r[0]=c),a.setTextureCube(t||T_,c)}function cT(l,t,a){const r=this.cache,c=a.allocateTextureUnit();r[0]!==c&&(l.uniform1i(this.addr,c),r[0]=c),a.setTexture2DArray(t||M_,c)}function uT(l){switch(l){case 5126:return X1;case 35664:return q1;case 35665:return Y1;case 35666:return W1;case 35674:return Z1;case 35675:return K1;case 35676:return Q1;case 5124:case 35670:return J1;case 35667:case 35671:return $1;case 35668:case 35672:return eT;case 35669:case 35673:return tT;case 5125:return nT;case 36294:return iT;case 36295:return aT;case 36296:return sT;case 35678:case 36198:case 36298:case 36306:case 35682:return rT;case 35679:case 36299:case 36307:return lT;case 35680:case 36300:case 36308:case 36293:return oT;case 36289:case 36303:case 36311:case 36292:return cT}}function fT(l,t){l.uniform1fv(this.addr,t)}function dT(l,t){const a=il(t,this.size,2);l.uniform2fv(this.addr,a)}function hT(l,t){const a=il(t,this.size,3);l.uniform3fv(this.addr,a)}function pT(l,t){const a=il(t,this.size,4);l.uniform4fv(this.addr,a)}function mT(l,t){const a=il(t,this.size,4);l.uniformMatrix2fv(this.addr,!1,a)}function xT(l,t){const a=il(t,this.size,9);l.uniformMatrix3fv(this.addr,!1,a)}function gT(l,t){const a=il(t,this.size,16);l.uniformMatrix4fv(this.addr,!1,a)}function vT(l,t){l.uniform1iv(this.addr,t)}function _T(l,t){l.uniform2iv(this.addr,t)}function yT(l,t){l.uniform3iv(this.addr,t)}function ST(l,t){l.uniform4iv(this.addr,t)}function bT(l,t){l.uniform1uiv(this.addr,t)}function MT(l,t){l.uniform2uiv(this.addr,t)}function ET(l,t){l.uniform3uiv(this.addr,t)}function TT(l,t){l.uniform4uiv(this.addr,t)}function AT(l,t,a){const r=this.cache,c=t.length,f=bu(a,c);xn(r,f)||(l.uniform1iv(this.addr,f),gn(r,f));for(let d=0;d!==c;++d)a.setTexture2D(t[d]||b_,f[d])}function RT(l,t,a){const r=this.cache,c=t.length,f=bu(a,c);xn(r,f)||(l.uniform1iv(this.addr,f),gn(r,f));for(let d=0;d!==c;++d)a.setTexture3D(t[d]||E_,f[d])}function CT(l,t,a){const r=this.cache,c=t.length,f=bu(a,c);xn(r,f)||(l.uniform1iv(this.addr,f),gn(r,f));for(let d=0;d!==c;++d)a.setTextureCube(t[d]||T_,f[d])}function wT(l,t,a){const r=this.cache,c=t.length,f=bu(a,c);xn(r,f)||(l.uniform1iv(this.addr,f),gn(r,f));for(let d=0;d!==c;++d)a.setTexture2DArray(t[d]||M_,f[d])}function NT(l){switch(l){case 5126:return fT;case 35664:return dT;case 35665:return hT;case 35666:return pT;case 35674:return mT;case 35675:return xT;case 35676:return gT;case 5124:case 35670:return vT;case 35667:case 35671:return _T;case 35668:case 35672:return yT;case 35669:case 35673:return ST;case 5125:return bT;case 36294:return MT;case 36295:return ET;case 36296:return TT;case 35678:case 36198:case 36298:case 36306:case 35682:return AT;case 35679:case 36299:case 36307:return RT;case 35680:case 36300:case 36308:case 36293:return CT;case 36289:case 36303:case 36311:case 36292:return wT}}class DT{constructor(t,a,r){this.id=t,this.addr=r,this.cache=[],this.type=a.type,this.setValue=uT(a.type)}}class UT{constructor(t,a,r){this.id=t,this.addr=r,this.cache=[],this.type=a.type,this.size=a.size,this.setValue=NT(a.type)}}class LT{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,a,r){const c=this.seq;for(let f=0,d=c.length;f!==d;++f){const h=c[f];h.setValue(t,a[h.id],r)}}}const Nh=/(\w+)(\])?(\[|\.)?/g;function Ov(l,t){l.seq.push(t),l.map[t.id]=t}function OT(l,t,a){const r=l.name,c=r.length;for(Nh.lastIndex=0;;){const f=Nh.exec(r),d=Nh.lastIndex;let h=f[1];const v=f[2]==="]",x=f[3];if(v&&(h=h|0),x===void 0||x==="["&&d+2===c){Ov(a,x===void 0?new DT(h,l,t):new UT(h,l,t));break}else{let p=a.map[h];p===void 0&&(p=new LT(h),Ov(a,p)),a=p}}}class hu{constructor(t,a){this.seq=[],this.map={};const r=t.getProgramParameter(a,t.ACTIVE_UNIFORMS);for(let c=0;c<r;++c){const f=t.getActiveUniform(a,c),d=t.getUniformLocation(a,f.name);OT(f,d,this)}}setValue(t,a,r,c){const f=this.map[a];f!==void 0&&f.setValue(t,r,c)}setOptional(t,a,r){const c=a[r];c!==void 0&&this.setValue(t,r,c)}static upload(t,a,r,c){for(let f=0,d=a.length;f!==d;++f){const h=a[f],v=r[h.id];v.needsUpdate!==!1&&h.setValue(t,v.value,c)}}static seqWithValue(t,a){const r=[];for(let c=0,f=t.length;c!==f;++c){const d=t[c];d.id in a&&r.push(d)}return r}}function Pv(l,t,a){const r=l.createShader(t);return l.shaderSource(r,a),l.compileShader(r),r}const PT=37297;let zT=0;function IT(l,t){const a=l.split(`
`),r=[],c=Math.max(t-6,0),f=Math.min(t+6,a.length);for(let d=c;d<f;d++){const h=d+1;r.push(`${h===t?">":" "} ${h}: ${a[d]}`)}return r.join(`
`)}const zv=new mt;function BT(l){Ot._getMatrix(zv,Ot.workingColorSpace,l);const t=`mat3( ${zv.elements.map(a=>a.toFixed(4))} )`;switch(Ot.getTransfer(l)){case pu:return[t,"LinearTransferOETF"];case Xt:return[t,"sRGBTransferOETF"];default:return pt("WebGLProgram: Unsupported color space: ",l),[t,"LinearTransferOETF"]}}function Iv(l,t,a){const r=l.getShaderParameter(t,l.COMPILE_STATUS),f=(l.getShaderInfoLog(t)||"").trim();if(r&&f==="")return"";const d=/ERROR: 0:(\d+)/.exec(f);if(d){const h=parseInt(d[1]);return a.toUpperCase()+`

`+f+`

`+IT(l.getShaderSource(t),h)}else return f}function FT(l,t){const a=BT(t);return[`vec4 ${l}( vec4 value ) {`,`	return ${a[1]}( vec4( value.rgb * ${a[0]}, value.a ) );`,"}"].join(`
`)}function HT(l,t){let a;switch(t){case Gb:a="Linear";break;case Vb:a="Reinhard";break;case jb:a="Cineon";break;case kb:a="ACESFilmic";break;case qb:a="AgX";break;case Yb:a="Neutral";break;case Xb:a="Custom";break;default:pt("WebGLProgram: Unsupported toneMapping:",t),a="Linear"}return"vec3 "+l+"( vec3 color ) { return "+a+"ToneMapping( color ); }"}const ou=new oe;function GT(){Ot.getLuminanceCoefficients(ou);const l=ou.x.toFixed(4),t=ou.y.toFixed(4),a=ou.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${l}, ${t}, ${a} );`,"	return dot( weights, rgb );","}"].join(`
`)}function VT(l){return[l.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",l.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ao).join(`
`)}function jT(l){const t=[];for(const a in l){const r=l[a];r!==!1&&t.push("#define "+a+" "+r)}return t.join(`
`)}function kT(l,t){const a={},r=l.getProgramParameter(t,l.ACTIVE_ATTRIBUTES);for(let c=0;c<r;c++){const f=l.getActiveAttrib(t,c),d=f.name;let h=1;f.type===l.FLOAT_MAT2&&(h=2),f.type===l.FLOAT_MAT3&&(h=3),f.type===l.FLOAT_MAT4&&(h=4),a[d]={type:f.type,location:l.getAttribLocation(t,d),locationSize:h}}return a}function ao(l){return l!==""}function Bv(l,t){const a=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return l.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,a).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Fv(l,t){return l.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const XT=/^[ \t]*#include +<([\w\d./]+)>/gm;function yp(l){return l.replace(XT,YT)}const qT=new Map;function YT(l,t){let a=gt[t];if(a===void 0){const r=qT.get(t);if(r!==void 0)a=gt[r],pt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,r);else throw new Error("Can not resolve #include <"+t+">")}return yp(a)}const WT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hv(l){return l.replace(WT,ZT)}function ZT(l,t,a,r){let c="";for(let f=parseInt(t);f<parseInt(a);f++)c+=r.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return c}function Gv(l){let t=`precision ${l.precision} float;
	precision ${l.precision} int;
	precision ${l.precision} sampler2D;
	precision ${l.precision} samplerCube;
	precision ${l.precision} sampler3D;
	precision ${l.precision} sampler2DArray;
	precision ${l.precision} sampler2DShadow;
	precision ${l.precision} samplerCubeShadow;
	precision ${l.precision} sampler2DArrayShadow;
	precision ${l.precision} isampler2D;
	precision ${l.precision} isampler3D;
	precision ${l.precision} isamplerCube;
	precision ${l.precision} isampler2DArray;
	precision ${l.precision} usampler2D;
	precision ${l.precision} usampler3D;
	precision ${l.precision} usamplerCube;
	precision ${l.precision} usampler2DArray;
	`;return l.precision==="highp"?t+=`
#define HIGH_PRECISION`:l.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:l.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function KT(l){let t="SHADOWMAP_TYPE_BASIC";return l.shadowMapType===Wv?t="SHADOWMAP_TYPE_PCF":l.shadowMapType===yb?t="SHADOWMAP_TYPE_PCF_SOFT":l.shadowMapType===_a&&(t="SHADOWMAP_TYPE_VSM"),t}function QT(l){let t="ENVMAP_TYPE_CUBE";if(l.envMap)switch(l.envMapMode){case Kr:case Qr:t="ENVMAP_TYPE_CUBE";break;case vu:t="ENVMAP_TYPE_CUBE_UV";break}return t}function JT(l){let t="ENVMAP_MODE_REFLECTION";return l.envMap&&l.envMapMode===Qr&&(t="ENVMAP_MODE_REFRACTION"),t}function $T(l){let t="ENVMAP_BLENDING_NONE";if(l.envMap)switch(l.combine){case Zv:t="ENVMAP_BLENDING_MULTIPLY";break;case Fb:t="ENVMAP_BLENDING_MIX";break;case Hb:t="ENVMAP_BLENDING_ADD";break}return t}function eA(l){const t=l.envMapCubeUVHeight;if(t===null)return null;const a=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,a),112)),texelHeight:r,maxMip:a}}function tA(l,t,a,r){const c=l.getContext(),f=a.defines;let d=a.vertexShader,h=a.fragmentShader;const v=KT(a),x=QT(a),y=JT(a),p=$T(a),_=eA(a),M=VT(a),A=jT(f),w=c.createProgram();let b,S,N=a.glslVersion?"#version "+a.glslVersion+`
`:"";a.isRawShaderMaterial?(b=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,A].filter(ao).join(`
`),b.length>0&&(b+=`
`),S=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,A].filter(ao).join(`
`),S.length>0&&(S+=`
`)):(b=[Gv(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,A,a.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",a.batching?"#define USE_BATCHING":"",a.batchingColor?"#define USE_BATCHING_COLOR":"",a.instancing?"#define USE_INSTANCING":"",a.instancingColor?"#define USE_INSTANCING_COLOR":"",a.instancingMorph?"#define USE_INSTANCING_MORPH":"",a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.map?"#define USE_MAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+y:"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.displacementMap?"#define USE_DISPLACEMENTMAP":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.mapUv?"#define MAP_UV "+a.mapUv:"",a.alphaMapUv?"#define ALPHAMAP_UV "+a.alphaMapUv:"",a.lightMapUv?"#define LIGHTMAP_UV "+a.lightMapUv:"",a.aoMapUv?"#define AOMAP_UV "+a.aoMapUv:"",a.emissiveMapUv?"#define EMISSIVEMAP_UV "+a.emissiveMapUv:"",a.bumpMapUv?"#define BUMPMAP_UV "+a.bumpMapUv:"",a.normalMapUv?"#define NORMALMAP_UV "+a.normalMapUv:"",a.displacementMapUv?"#define DISPLACEMENTMAP_UV "+a.displacementMapUv:"",a.metalnessMapUv?"#define METALNESSMAP_UV "+a.metalnessMapUv:"",a.roughnessMapUv?"#define ROUGHNESSMAP_UV "+a.roughnessMapUv:"",a.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+a.anisotropyMapUv:"",a.clearcoatMapUv?"#define CLEARCOATMAP_UV "+a.clearcoatMapUv:"",a.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+a.clearcoatNormalMapUv:"",a.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+a.clearcoatRoughnessMapUv:"",a.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+a.iridescenceMapUv:"",a.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+a.iridescenceThicknessMapUv:"",a.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+a.sheenColorMapUv:"",a.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+a.sheenRoughnessMapUv:"",a.specularMapUv?"#define SPECULARMAP_UV "+a.specularMapUv:"",a.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+a.specularColorMapUv:"",a.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+a.specularIntensityMapUv:"",a.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+a.transmissionMapUv:"",a.thicknessMapUv?"#define THICKNESSMAP_UV "+a.thicknessMapUv:"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.flatShading?"#define FLAT_SHADED":"",a.skinning?"#define USE_SKINNING":"",a.morphTargets?"#define USE_MORPHTARGETS":"",a.morphNormals&&a.flatShading===!1?"#define USE_MORPHNORMALS":"",a.morphColors?"#define USE_MORPHCOLORS":"",a.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+a.morphTextureStride:"",a.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+a.morphTargetsCount:"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+v:"",a.sizeAttenuation?"#define USE_SIZEATTENUATION":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ao).join(`
`),S=[Gv(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,A,a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",a.map?"#define USE_MAP":"",a.matcap?"#define USE_MATCAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+x:"",a.envMap?"#define "+y:"",a.envMap?"#define "+p:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoat?"#define USE_CLEARCOAT":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.dispersion?"#define USE_DISPERSION":"",a.iridescence?"#define USE_IRIDESCENCE":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaTest?"#define USE_ALPHATEST":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.sheen?"#define USE_SHEEN":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors||a.instancingColor||a.batchingColor?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.gradientMap?"#define USE_GRADIENTMAP":"",a.flatShading?"#define FLAT_SHADED":"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+v:"",a.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",a.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",a.toneMapping!==us?"#define TONE_MAPPING":"",a.toneMapping!==us?gt.tonemapping_pars_fragment:"",a.toneMapping!==us?HT("toneMapping",a.toneMapping):"",a.dithering?"#define DITHERING":"",a.opaque?"#define OPAQUE":"",gt.colorspace_pars_fragment,FT("linearToOutputTexel",a.outputColorSpace),GT(),a.useDepthPacking?"#define DEPTH_PACKING "+a.depthPacking:"",`
`].filter(ao).join(`
`)),d=yp(d),d=Bv(d,a),d=Fv(d,a),h=yp(h),h=Bv(h,a),h=Fv(h,a),d=Hv(d),h=Hv(h),a.isRawShaderMaterial!==!0&&(N=`#version 300 es
`,b=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,S=["#define varying in",a.glslVersion===ev?"":"layout(location = 0) out highp vec4 pc_fragColor;",a.glslVersion===ev?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const U=N+b+d,O=N+S+h,G=Pv(c,c.VERTEX_SHADER,U),P=Pv(c,c.FRAGMENT_SHADER,O);c.attachShader(w,G),c.attachShader(w,P),a.index0AttributeName!==void 0?c.bindAttribLocation(w,0,a.index0AttributeName):a.morphTargets===!0&&c.bindAttribLocation(w,0,"position"),c.linkProgram(w);function I(j){if(l.debug.checkShaderErrors){const ne=c.getProgramInfoLog(w)||"",ce=c.getShaderInfoLog(G)||"",xe=c.getShaderInfoLog(P)||"",fe=ne.trim(),Z=ce.trim(),re=xe.trim();let Q=!0,ve=!0;if(c.getProgramParameter(w,c.LINK_STATUS)===!1)if(Q=!1,typeof l.debug.onShaderError=="function")l.debug.onShaderError(c,w,G,P);else{const _e=Iv(c,G,"vertex"),Xe=Iv(c,P,"fragment");rn("THREE.WebGLProgram: Shader Error "+c.getError()+" - VALIDATE_STATUS "+c.getProgramParameter(w,c.VALIDATE_STATUS)+`

Material Name: `+j.name+`
Material Type: `+j.type+`

Program Info Log: `+fe+`
`+_e+`
`+Xe)}else fe!==""?pt("WebGLProgram: Program Info Log:",fe):(Z===""||re==="")&&(ve=!1);ve&&(j.diagnostics={runnable:Q,programLog:fe,vertexShader:{log:Z,prefix:b},fragmentShader:{log:re,prefix:S}})}c.deleteShader(G),c.deleteShader(P),X=new hu(c,w),D=kT(c,w)}let X;this.getUniforms=function(){return X===void 0&&I(this),X};let D;this.getAttributes=function(){return D===void 0&&I(this),D};let C=a.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=c.getProgramParameter(w,PT)),C},this.destroy=function(){r.releaseStatesOfProgram(this),c.deleteProgram(w),this.program=void 0},this.type=a.shaderType,this.name=a.shaderName,this.id=zT++,this.cacheKey=t,this.usedTimes=1,this.program=w,this.vertexShader=G,this.fragmentShader=P,this}let nA=0;class iA{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const a=t.vertexShader,r=t.fragmentShader,c=this._getShaderStage(a),f=this._getShaderStage(r),d=this._getShaderCacheForMaterial(t);return d.has(c)===!1&&(d.add(c),c.usedTimes++),d.has(f)===!1&&(d.add(f),f.usedTimes++),this}remove(t){const a=this.materialCache.get(t);for(const r of a)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const a=this.materialCache;let r=a.get(t);return r===void 0&&(r=new Set,a.set(t,r)),r}_getShaderStage(t){const a=this.shaderCache;let r=a.get(t);return r===void 0&&(r=new aA(t),a.set(t,r)),r}}class aA{constructor(t){this.id=nA++,this.code=t,this.usedTimes=0}}function sA(l,t,a,r,c,f,d){const h=new c_,v=new iA,x=new Set,y=[],p=c.logarithmicDepthBuffer,_=c.vertexTextures;let M=c.precision;const A={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function w(D){return x.add(D),D===0?"uv":`uv${D}`}function b(D,C,j,ne,ce){const xe=ne.fog,fe=ce.geometry,Z=D.isMeshStandardMaterial?ne.environment:null,re=(D.isMeshStandardMaterial?a:t).get(D.envMap||Z),Q=re&&re.mapping===vu?re.image.height:null,ve=A[D.type];D.precision!==null&&(M=c.getMaxPrecision(D.precision),M!==D.precision&&pt("WebGLProgram.getParameters:",D.precision,"not supported, using",M,"instead."));const _e=fe.morphAttributes.position||fe.morphAttributes.normal||fe.morphAttributes.color,Xe=_e!==void 0?_e.length:0;let ft=0;fe.morphAttributes.position!==void 0&&(ft=1),fe.morphAttributes.normal!==void 0&&(ft=2),fe.morphAttributes.color!==void 0&&(ft=3);let Mt,B,de,$;if(ve){const Ct=Yi[ve];Mt=Ct.vertexShader,B=Ct.fragmentShader}else Mt=D.vertexShader,B=D.fragmentShader,v.update(D),de=v.getVertexShaderID(D),$=v.getFragmentShaderID(D);const ie=l.getRenderTarget(),be=l.state.buffers.depth.getReversed(),Pe=ce.isInstancedMesh===!0,Re=ce.isBatchedMesh===!0,Me=!!D.map,Ge=!!D.matcap,lt=!!re,jt=!!D.aoMap,H=!!D.lightMap,ot=!!D.bumpMap,Je=!!D.normalMap,et=!!D.displacementMap,Be=!!D.emissiveMap,Bt=!!D.metalnessMap,qe=!!D.roughnessMap,st=D.anisotropy>0,L=D.clearcoat>0,T=D.dispersion>0,te=D.iridescence>0,me=D.sheen>0,ye=D.transmission>0,ue=st&&!!D.anisotropyMap,Ve=L&&!!D.clearcoatMap,Ue=L&&!!D.clearcoatNormalMap,Ke=L&&!!D.clearcoatRoughnessMap,Ye=te&&!!D.iridescenceMap,Se=te&&!!D.iridescenceThicknessMap,Ce=me&&!!D.sheenColorMap,tt=me&&!!D.sheenRoughnessMap,$e=!!D.specularMap,Fe=!!D.specularColorMap,rt=!!D.specularIntensityMap,F=ye&&!!D.transmissionMap,Le=ye&&!!D.thicknessMap,we=!!D.gradientMap,Ne=!!D.alphaMap,Ee=D.alphaTest>0,ge=!!D.alphaHash,je=!!D.extensions;let ct=us;D.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(ct=l.toneMapping);const qt={shaderID:ve,shaderType:D.type,shaderName:D.name,vertexShader:Mt,fragmentShader:B,defines:D.defines,customVertexShaderID:de,customFragmentShaderID:$,isRawShaderMaterial:D.isRawShaderMaterial===!0,glslVersion:D.glslVersion,precision:M,batching:Re,batchingColor:Re&&ce._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&ce.instanceColor!==null,instancingMorph:Pe&&ce.morphTexture!==null,supportsVertexTextures:_,outputColorSpace:ie===null?l.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Jr,alphaToCoverage:!!D.alphaToCoverage,map:Me,matcap:Ge,envMap:lt,envMapMode:lt&&re.mapping,envMapCubeUVHeight:Q,aoMap:jt,lightMap:H,bumpMap:ot,normalMap:Je,displacementMap:_&&et,emissiveMap:Be,normalMapObjectSpace:Je&&D.normalMapType===Qb,normalMapTangentSpace:Je&&D.normalMapType===a_,metalnessMap:Bt,roughnessMap:qe,anisotropy:st,anisotropyMap:ue,clearcoat:L,clearcoatMap:Ve,clearcoatNormalMap:Ue,clearcoatRoughnessMap:Ke,dispersion:T,iridescence:te,iridescenceMap:Ye,iridescenceThicknessMap:Se,sheen:me,sheenColorMap:Ce,sheenRoughnessMap:tt,specularMap:$e,specularColorMap:Fe,specularIntensityMap:rt,transmission:ye,transmissionMap:F,thicknessMap:Le,gradientMap:we,opaque:D.transparent===!1&&D.blending===Yr&&D.alphaToCoverage===!1,alphaMap:Ne,alphaTest:Ee,alphaHash:ge,combine:D.combine,mapUv:Me&&w(D.map.channel),aoMapUv:jt&&w(D.aoMap.channel),lightMapUv:H&&w(D.lightMap.channel),bumpMapUv:ot&&w(D.bumpMap.channel),normalMapUv:Je&&w(D.normalMap.channel),displacementMapUv:et&&w(D.displacementMap.channel),emissiveMapUv:Be&&w(D.emissiveMap.channel),metalnessMapUv:Bt&&w(D.metalnessMap.channel),roughnessMapUv:qe&&w(D.roughnessMap.channel),anisotropyMapUv:ue&&w(D.anisotropyMap.channel),clearcoatMapUv:Ve&&w(D.clearcoatMap.channel),clearcoatNormalMapUv:Ue&&w(D.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ke&&w(D.clearcoatRoughnessMap.channel),iridescenceMapUv:Ye&&w(D.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&w(D.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&w(D.sheenColorMap.channel),sheenRoughnessMapUv:tt&&w(D.sheenRoughnessMap.channel),specularMapUv:$e&&w(D.specularMap.channel),specularColorMapUv:Fe&&w(D.specularColorMap.channel),specularIntensityMapUv:rt&&w(D.specularIntensityMap.channel),transmissionMapUv:F&&w(D.transmissionMap.channel),thicknessMapUv:Le&&w(D.thicknessMap.channel),alphaMapUv:Ne&&w(D.alphaMap.channel),vertexTangents:!!fe.attributes.tangent&&(Je||st),vertexColors:D.vertexColors,vertexAlphas:D.vertexColors===!0&&!!fe.attributes.color&&fe.attributes.color.itemSize===4,pointsUvs:ce.isPoints===!0&&!!fe.attributes.uv&&(Me||Ne),fog:!!xe,useFog:D.fog===!0,fogExp2:!!xe&&xe.isFogExp2,flatShading:D.flatShading===!0&&D.wireframe===!1,sizeAttenuation:D.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:be,skinning:ce.isSkinnedMesh===!0,morphTargets:fe.morphAttributes.position!==void 0,morphNormals:fe.morphAttributes.normal!==void 0,morphColors:fe.morphAttributes.color!==void 0,morphTargetsCount:Xe,morphTextureStride:ft,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:D.dithering,shadowMapEnabled:l.shadowMap.enabled&&j.length>0,shadowMapType:l.shadowMap.type,toneMapping:ct,decodeVideoTexture:Me&&D.map.isVideoTexture===!0&&Ot.getTransfer(D.map.colorSpace)===Xt,decodeVideoTextureEmissive:Be&&D.emissiveMap.isVideoTexture===!0&&Ot.getTransfer(D.emissiveMap.colorSpace)===Xt,premultipliedAlpha:D.premultipliedAlpha,doubleSided:D.side===ya,flipSided:D.side===Zn,useDepthPacking:D.depthPacking>=0,depthPacking:D.depthPacking||0,index0AttributeName:D.index0AttributeName,extensionClipCullDistance:je&&D.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&D.extensions.multiDraw===!0||Re)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:D.customProgramCacheKey()};return qt.vertexUv1s=x.has(1),qt.vertexUv2s=x.has(2),qt.vertexUv3s=x.has(3),x.clear(),qt}function S(D){const C=[];if(D.shaderID?C.push(D.shaderID):(C.push(D.customVertexShaderID),C.push(D.customFragmentShaderID)),D.defines!==void 0)for(const j in D.defines)C.push(j),C.push(D.defines[j]);return D.isRawShaderMaterial===!1&&(N(C,D),U(C,D),C.push(l.outputColorSpace)),C.push(D.customProgramCacheKey),C.join()}function N(D,C){D.push(C.precision),D.push(C.outputColorSpace),D.push(C.envMapMode),D.push(C.envMapCubeUVHeight),D.push(C.mapUv),D.push(C.alphaMapUv),D.push(C.lightMapUv),D.push(C.aoMapUv),D.push(C.bumpMapUv),D.push(C.normalMapUv),D.push(C.displacementMapUv),D.push(C.emissiveMapUv),D.push(C.metalnessMapUv),D.push(C.roughnessMapUv),D.push(C.anisotropyMapUv),D.push(C.clearcoatMapUv),D.push(C.clearcoatNormalMapUv),D.push(C.clearcoatRoughnessMapUv),D.push(C.iridescenceMapUv),D.push(C.iridescenceThicknessMapUv),D.push(C.sheenColorMapUv),D.push(C.sheenRoughnessMapUv),D.push(C.specularMapUv),D.push(C.specularColorMapUv),D.push(C.specularIntensityMapUv),D.push(C.transmissionMapUv),D.push(C.thicknessMapUv),D.push(C.combine),D.push(C.fogExp2),D.push(C.sizeAttenuation),D.push(C.morphTargetsCount),D.push(C.morphAttributeCount),D.push(C.numDirLights),D.push(C.numPointLights),D.push(C.numSpotLights),D.push(C.numSpotLightMaps),D.push(C.numHemiLights),D.push(C.numRectAreaLights),D.push(C.numDirLightShadows),D.push(C.numPointLightShadows),D.push(C.numSpotLightShadows),D.push(C.numSpotLightShadowsWithMaps),D.push(C.numLightProbes),D.push(C.shadowMapType),D.push(C.toneMapping),D.push(C.numClippingPlanes),D.push(C.numClipIntersection),D.push(C.depthPacking)}function U(D,C){h.disableAll(),C.supportsVertexTextures&&h.enable(0),C.instancing&&h.enable(1),C.instancingColor&&h.enable(2),C.instancingMorph&&h.enable(3),C.matcap&&h.enable(4),C.envMap&&h.enable(5),C.normalMapObjectSpace&&h.enable(6),C.normalMapTangentSpace&&h.enable(7),C.clearcoat&&h.enable(8),C.iridescence&&h.enable(9),C.alphaTest&&h.enable(10),C.vertexColors&&h.enable(11),C.vertexAlphas&&h.enable(12),C.vertexUv1s&&h.enable(13),C.vertexUv2s&&h.enable(14),C.vertexUv3s&&h.enable(15),C.vertexTangents&&h.enable(16),C.anisotropy&&h.enable(17),C.alphaHash&&h.enable(18),C.batching&&h.enable(19),C.dispersion&&h.enable(20),C.batchingColor&&h.enable(21),C.gradientMap&&h.enable(22),D.push(h.mask),h.disableAll(),C.fog&&h.enable(0),C.useFog&&h.enable(1),C.flatShading&&h.enable(2),C.logarithmicDepthBuffer&&h.enable(3),C.reversedDepthBuffer&&h.enable(4),C.skinning&&h.enable(5),C.morphTargets&&h.enable(6),C.morphNormals&&h.enable(7),C.morphColors&&h.enable(8),C.premultipliedAlpha&&h.enable(9),C.shadowMapEnabled&&h.enable(10),C.doubleSided&&h.enable(11),C.flipSided&&h.enable(12),C.useDepthPacking&&h.enable(13),C.dithering&&h.enable(14),C.transmission&&h.enable(15),C.sheen&&h.enable(16),C.opaque&&h.enable(17),C.pointsUvs&&h.enable(18),C.decodeVideoTexture&&h.enable(19),C.decodeVideoTextureEmissive&&h.enable(20),C.alphaToCoverage&&h.enable(21),D.push(h.mask)}function O(D){const C=A[D.type];let j;if(C){const ne=Yi[C];j=AM.clone(ne.uniforms)}else j=D.uniforms;return j}function G(D,C){let j;for(let ne=0,ce=y.length;ne<ce;ne++){const xe=y[ne];if(xe.cacheKey===C){j=xe,++j.usedTimes;break}}return j===void 0&&(j=new tA(l,C,D,f),y.push(j)),j}function P(D){if(--D.usedTimes===0){const C=y.indexOf(D);y[C]=y[y.length-1],y.pop(),D.destroy()}}function I(D){v.remove(D)}function X(){v.dispose()}return{getParameters:b,getProgramCacheKey:S,getUniforms:O,acquireProgram:G,releaseProgram:P,releaseShaderCache:I,programs:y,dispose:X}}function rA(){let l=new WeakMap;function t(d){return l.has(d)}function a(d){let h=l.get(d);return h===void 0&&(h={},l.set(d,h)),h}function r(d){l.delete(d)}function c(d,h,v){l.get(d)[h]=v}function f(){l=new WeakMap}return{has:t,get:a,remove:r,update:c,dispose:f}}function lA(l,t){return l.groupOrder!==t.groupOrder?l.groupOrder-t.groupOrder:l.renderOrder!==t.renderOrder?l.renderOrder-t.renderOrder:l.material.id!==t.material.id?l.material.id-t.material.id:l.z!==t.z?l.z-t.z:l.id-t.id}function Vv(l,t){return l.groupOrder!==t.groupOrder?l.groupOrder-t.groupOrder:l.renderOrder!==t.renderOrder?l.renderOrder-t.renderOrder:l.z!==t.z?t.z-l.z:l.id-t.id}function jv(){const l=[];let t=0;const a=[],r=[],c=[];function f(){t=0,a.length=0,r.length=0,c.length=0}function d(p,_,M,A,w,b){let S=l[t];return S===void 0?(S={id:p.id,object:p,geometry:_,material:M,groupOrder:A,renderOrder:p.renderOrder,z:w,group:b},l[t]=S):(S.id=p.id,S.object=p,S.geometry=_,S.material=M,S.groupOrder=A,S.renderOrder=p.renderOrder,S.z=w,S.group=b),t++,S}function h(p,_,M,A,w,b){const S=d(p,_,M,A,w,b);M.transmission>0?r.push(S):M.transparent===!0?c.push(S):a.push(S)}function v(p,_,M,A,w,b){const S=d(p,_,M,A,w,b);M.transmission>0?r.unshift(S):M.transparent===!0?c.unshift(S):a.unshift(S)}function x(p,_){a.length>1&&a.sort(p||lA),r.length>1&&r.sort(_||Vv),c.length>1&&c.sort(_||Vv)}function y(){for(let p=t,_=l.length;p<_;p++){const M=l[p];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:a,transmissive:r,transparent:c,init:f,push:h,unshift:v,finish:y,sort:x}}function oA(){let l=new WeakMap;function t(r,c){const f=l.get(r);let d;return f===void 0?(d=new jv,l.set(r,[d])):c>=f.length?(d=new jv,f.push(d)):d=f[c],d}function a(){l=new WeakMap}return{get:t,dispose:a}}function cA(){const l={};return{get:function(t){if(l[t.id]!==void 0)return l[t.id];let a;switch(t.type){case"DirectionalLight":a={direction:new oe,color:new Dt};break;case"SpotLight":a={position:new oe,direction:new oe,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":a={position:new oe,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":a={direction:new oe,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":a={color:new Dt,position:new oe,halfWidth:new oe,halfHeight:new oe};break}return l[t.id]=a,a}}}function uA(){const l={};return{get:function(t){if(l[t.id]!==void 0)return l[t.id];let a;switch(t.type){case"DirectionalLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"SpotLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"PointLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return l[t.id]=a,a}}}let fA=0;function dA(l,t){return(t.castShadow?2:0)-(l.castShadow?2:0)+(t.map?1:0)-(l.map?1:0)}function hA(l){const t=new cA,a=uA(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let x=0;x<9;x++)r.probe.push(new oe);const c=new oe,f=new pn,d=new pn;function h(x){let y=0,p=0,_=0;for(let D=0;D<9;D++)r.probe[D].set(0,0,0);let M=0,A=0,w=0,b=0,S=0,N=0,U=0,O=0,G=0,P=0,I=0;x.sort(dA);for(let D=0,C=x.length;D<C;D++){const j=x[D],ne=j.color,ce=j.intensity,xe=j.distance,fe=j.shadow&&j.shadow.map?j.shadow.map.texture:null;if(j.isAmbientLight)y+=ne.r*ce,p+=ne.g*ce,_+=ne.b*ce;else if(j.isLightProbe){for(let Z=0;Z<9;Z++)r.probe[Z].addScaledVector(j.sh.coefficients[Z],ce);I++}else if(j.isDirectionalLight){const Z=t.get(j);if(Z.color.copy(j.color).multiplyScalar(j.intensity),j.castShadow){const re=j.shadow,Q=a.get(j);Q.shadowIntensity=re.intensity,Q.shadowBias=re.bias,Q.shadowNormalBias=re.normalBias,Q.shadowRadius=re.radius,Q.shadowMapSize=re.mapSize,r.directionalShadow[M]=Q,r.directionalShadowMap[M]=fe,r.directionalShadowMatrix[M]=j.shadow.matrix,N++}r.directional[M]=Z,M++}else if(j.isSpotLight){const Z=t.get(j);Z.position.setFromMatrixPosition(j.matrixWorld),Z.color.copy(ne).multiplyScalar(ce),Z.distance=xe,Z.coneCos=Math.cos(j.angle),Z.penumbraCos=Math.cos(j.angle*(1-j.penumbra)),Z.decay=j.decay,r.spot[w]=Z;const re=j.shadow;if(j.map&&(r.spotLightMap[G]=j.map,G++,re.updateMatrices(j),j.castShadow&&P++),r.spotLightMatrix[w]=re.matrix,j.castShadow){const Q=a.get(j);Q.shadowIntensity=re.intensity,Q.shadowBias=re.bias,Q.shadowNormalBias=re.normalBias,Q.shadowRadius=re.radius,Q.shadowMapSize=re.mapSize,r.spotShadow[w]=Q,r.spotShadowMap[w]=fe,O++}w++}else if(j.isRectAreaLight){const Z=t.get(j);Z.color.copy(ne).multiplyScalar(ce),Z.halfWidth.set(j.width*.5,0,0),Z.halfHeight.set(0,j.height*.5,0),r.rectArea[b]=Z,b++}else if(j.isPointLight){const Z=t.get(j);if(Z.color.copy(j.color).multiplyScalar(j.intensity),Z.distance=j.distance,Z.decay=j.decay,j.castShadow){const re=j.shadow,Q=a.get(j);Q.shadowIntensity=re.intensity,Q.shadowBias=re.bias,Q.shadowNormalBias=re.normalBias,Q.shadowRadius=re.radius,Q.shadowMapSize=re.mapSize,Q.shadowCameraNear=re.camera.near,Q.shadowCameraFar=re.camera.far,r.pointShadow[A]=Q,r.pointShadowMap[A]=fe,r.pointShadowMatrix[A]=j.shadow.matrix,U++}r.point[A]=Z,A++}else if(j.isHemisphereLight){const Z=t.get(j);Z.skyColor.copy(j.color).multiplyScalar(ce),Z.groundColor.copy(j.groundColor).multiplyScalar(ce),r.hemi[S]=Z,S++}}b>0&&(l.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=ze.LTC_FLOAT_1,r.rectAreaLTC2=ze.LTC_FLOAT_2):(r.rectAreaLTC1=ze.LTC_HALF_1,r.rectAreaLTC2=ze.LTC_HALF_2)),r.ambient[0]=y,r.ambient[1]=p,r.ambient[2]=_;const X=r.hash;(X.directionalLength!==M||X.pointLength!==A||X.spotLength!==w||X.rectAreaLength!==b||X.hemiLength!==S||X.numDirectionalShadows!==N||X.numPointShadows!==U||X.numSpotShadows!==O||X.numSpotMaps!==G||X.numLightProbes!==I)&&(r.directional.length=M,r.spot.length=w,r.rectArea.length=b,r.point.length=A,r.hemi.length=S,r.directionalShadow.length=N,r.directionalShadowMap.length=N,r.pointShadow.length=U,r.pointShadowMap.length=U,r.spotShadow.length=O,r.spotShadowMap.length=O,r.directionalShadowMatrix.length=N,r.pointShadowMatrix.length=U,r.spotLightMatrix.length=O+G-P,r.spotLightMap.length=G,r.numSpotLightShadowsWithMaps=P,r.numLightProbes=I,X.directionalLength=M,X.pointLength=A,X.spotLength=w,X.rectAreaLength=b,X.hemiLength=S,X.numDirectionalShadows=N,X.numPointShadows=U,X.numSpotShadows=O,X.numSpotMaps=G,X.numLightProbes=I,r.version=fA++)}function v(x,y){let p=0,_=0,M=0,A=0,w=0;const b=y.matrixWorldInverse;for(let S=0,N=x.length;S<N;S++){const U=x[S];if(U.isDirectionalLight){const O=r.directional[p];O.direction.setFromMatrixPosition(U.matrixWorld),c.setFromMatrixPosition(U.target.matrixWorld),O.direction.sub(c),O.direction.transformDirection(b),p++}else if(U.isSpotLight){const O=r.spot[M];O.position.setFromMatrixPosition(U.matrixWorld),O.position.applyMatrix4(b),O.direction.setFromMatrixPosition(U.matrixWorld),c.setFromMatrixPosition(U.target.matrixWorld),O.direction.sub(c),O.direction.transformDirection(b),M++}else if(U.isRectAreaLight){const O=r.rectArea[A];O.position.setFromMatrixPosition(U.matrixWorld),O.position.applyMatrix4(b),d.identity(),f.copy(U.matrixWorld),f.premultiply(b),d.extractRotation(f),O.halfWidth.set(U.width*.5,0,0),O.halfHeight.set(0,U.height*.5,0),O.halfWidth.applyMatrix4(d),O.halfHeight.applyMatrix4(d),A++}else if(U.isPointLight){const O=r.point[_];O.position.setFromMatrixPosition(U.matrixWorld),O.position.applyMatrix4(b),_++}else if(U.isHemisphereLight){const O=r.hemi[w];O.direction.setFromMatrixPosition(U.matrixWorld),O.direction.transformDirection(b),w++}}}return{setup:h,setupView:v,state:r}}function kv(l){const t=new hA(l),a=[],r=[];function c(y){x.camera=y,a.length=0,r.length=0}function f(y){a.push(y)}function d(y){r.push(y)}function h(){t.setup(a)}function v(y){t.setupView(a,y)}const x={lightsArray:a,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:c,state:x,setupLights:h,setupLightsView:v,pushLight:f,pushShadow:d}}function pA(l){let t=new WeakMap;function a(c,f=0){const d=t.get(c);let h;return d===void 0?(h=new kv(l),t.set(c,[h])):f>=d.length?(h=new kv(l),d.push(h)):h=d[f],h}function r(){t=new WeakMap}return{get:a,dispose:r}}const mA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xA=`uniform sampler2D shadow_pass;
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
}`;function gA(l,t,a){let r=new g_;const c=new Ut,f=new Ut,d=new ln,h=new HM({depthPacking:Kb}),v=new GM,x={},y=a.maxTextureSize,p={[fs]:Zn,[Zn]:fs,[ya]:ya},_=new Ra({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ut},radius:{value:4}},vertexShader:mA,fragmentShader:xA}),M=_.clone();M.defines.HORIZONTAL_PASS=1;const A=new Oi;A.setAttribute("position",new Li(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new Aa(A,_),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wv;let S=this.type;this.render=function(P,I,X){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||P.length===0)return;const D=l.getRenderTarget(),C=l.getActiveCubeFace(),j=l.getActiveMipmapLevel(),ne=l.state;ne.setBlending(Ma),ne.buffers.depth.getReversed()===!0?ne.buffers.color.setClear(0,0,0,0):ne.buffers.color.setClear(1,1,1,1),ne.buffers.depth.setTest(!0),ne.setScissorTest(!1);const ce=S!==_a&&this.type===_a,xe=S===_a&&this.type!==_a;for(let fe=0,Z=P.length;fe<Z;fe++){const re=P[fe],Q=re.shadow;if(Q===void 0){pt("WebGLShadowMap:",re,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;c.copy(Q.mapSize);const ve=Q.getFrameExtents();if(c.multiply(ve),f.copy(Q.mapSize),(c.x>y||c.y>y)&&(c.x>y&&(f.x=Math.floor(y/ve.x),c.x=f.x*ve.x,Q.mapSize.x=f.x),c.y>y&&(f.y=Math.floor(y/ve.y),c.y=f.y*ve.y,Q.mapSize.y=f.y)),Q.map===null||ce===!0||xe===!0){const Xe=this.type!==_a?{minFilter:li,magFilter:li}:{};Q.map!==null&&Q.map.dispose(),Q.map=new Ys(c.x,c.y,Xe),Q.map.texture.name=re.name+".shadowMap",Q.camera.updateProjectionMatrix()}l.setRenderTarget(Q.map),l.clear();const _e=Q.getViewportCount();for(let Xe=0;Xe<_e;Xe++){const ft=Q.getViewport(Xe);d.set(f.x*ft.x,f.y*ft.y,f.x*ft.z,f.y*ft.w),ne.viewport(d),Q.updateMatrices(re,Xe),r=Q.getFrustum(),O(I,X,Q.camera,re,this.type)}Q.isPointLightShadow!==!0&&this.type===_a&&N(Q,X),Q.needsUpdate=!1}S=this.type,b.needsUpdate=!1,l.setRenderTarget(D,C,j)};function N(P,I){const X=t.update(w);_.defines.VSM_SAMPLES!==P.blurSamples&&(_.defines.VSM_SAMPLES=P.blurSamples,M.defines.VSM_SAMPLES=P.blurSamples,_.needsUpdate=!0,M.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new Ys(c.x,c.y)),_.uniforms.shadow_pass.value=P.map.texture,_.uniforms.resolution.value=P.mapSize,_.uniforms.radius.value=P.radius,l.setRenderTarget(P.mapPass),l.clear(),l.renderBufferDirect(I,null,X,_,w,null),M.uniforms.shadow_pass.value=P.mapPass.texture,M.uniforms.resolution.value=P.mapSize,M.uniforms.radius.value=P.radius,l.setRenderTarget(P.map),l.clear(),l.renderBufferDirect(I,null,X,M,w,null)}function U(P,I,X,D){let C=null;const j=X.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(j!==void 0)C=j;else if(C=X.isPointLight===!0?v:h,l.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){const ne=C.uuid,ce=I.uuid;let xe=x[ne];xe===void 0&&(xe={},x[ne]=xe);let fe=xe[ce];fe===void 0&&(fe=C.clone(),xe[ce]=fe,I.addEventListener("dispose",G)),C=fe}if(C.visible=I.visible,C.wireframe=I.wireframe,D===_a?C.side=I.shadowSide!==null?I.shadowSide:I.side:C.side=I.shadowSide!==null?I.shadowSide:p[I.side],C.alphaMap=I.alphaMap,C.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,C.map=I.map,C.clipShadows=I.clipShadows,C.clippingPlanes=I.clippingPlanes,C.clipIntersection=I.clipIntersection,C.displacementMap=I.displacementMap,C.displacementScale=I.displacementScale,C.displacementBias=I.displacementBias,C.wireframeLinewidth=I.wireframeLinewidth,C.linewidth=I.linewidth,X.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const ne=l.properties.get(C);ne.light=X}return C}function O(P,I,X,D,C){if(P.visible===!1)return;if(P.layers.test(I.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&C===_a)&&(!P.frustumCulled||r.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,P.matrixWorld);const ce=t.update(P),xe=P.material;if(Array.isArray(xe)){const fe=ce.groups;for(let Z=0,re=fe.length;Z<re;Z++){const Q=fe[Z],ve=xe[Q.materialIndex];if(ve&&ve.visible){const _e=U(P,ve,D,C);P.onBeforeShadow(l,P,I,X,ce,_e,Q),l.renderBufferDirect(X,null,ce,_e,P,Q),P.onAfterShadow(l,P,I,X,ce,_e,Q)}}}else if(xe.visible){const fe=U(P,xe,D,C);P.onBeforeShadow(l,P,I,X,ce,fe,null),l.renderBufferDirect(X,null,ce,fe,P,null),P.onAfterShadow(l,P,I,X,ce,fe,null)}}const ne=P.children;for(let ce=0,xe=ne.length;ce<xe;ce++)O(ne[ce],I,X,D,C)}function G(P){P.target.removeEventListener("dispose",G);for(const X in x){const D=x[X],C=P.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}const vA={[Lh]:Oh,[Ph]:Bh,[zh]:Fh,[Zr]:Ih,[Oh]:Lh,[Bh]:Ph,[Fh]:zh,[Ih]:Zr};function _A(l,t){function a(){let F=!1;const Le=new ln;let we=null;const Ne=new ln(0,0,0,0);return{setMask:function(Ee){we!==Ee&&!F&&(l.colorMask(Ee,Ee,Ee,Ee),we=Ee)},setLocked:function(Ee){F=Ee},setClear:function(Ee,ge,je,ct,qt){qt===!0&&(Ee*=ct,ge*=ct,je*=ct),Le.set(Ee,ge,je,ct),Ne.equals(Le)===!1&&(l.clearColor(Ee,ge,je,ct),Ne.copy(Le))},reset:function(){F=!1,we=null,Ne.set(-1,0,0,0)}}}function r(){let F=!1,Le=!1,we=null,Ne=null,Ee=null;return{setReversed:function(ge){if(Le!==ge){const je=t.get("EXT_clip_control");ge?je.clipControlEXT(je.LOWER_LEFT_EXT,je.ZERO_TO_ONE_EXT):je.clipControlEXT(je.LOWER_LEFT_EXT,je.NEGATIVE_ONE_TO_ONE_EXT),Le=ge;const ct=Ee;Ee=null,this.setClear(ct)}},getReversed:function(){return Le},setTest:function(ge){ge?ie(l.DEPTH_TEST):be(l.DEPTH_TEST)},setMask:function(ge){we!==ge&&!F&&(l.depthMask(ge),we=ge)},setFunc:function(ge){if(Le&&(ge=vA[ge]),Ne!==ge){switch(ge){case Lh:l.depthFunc(l.NEVER);break;case Oh:l.depthFunc(l.ALWAYS);break;case Ph:l.depthFunc(l.LESS);break;case Zr:l.depthFunc(l.LEQUAL);break;case zh:l.depthFunc(l.EQUAL);break;case Ih:l.depthFunc(l.GEQUAL);break;case Bh:l.depthFunc(l.GREATER);break;case Fh:l.depthFunc(l.NOTEQUAL);break;default:l.depthFunc(l.LEQUAL)}Ne=ge}},setLocked:function(ge){F=ge},setClear:function(ge){Ee!==ge&&(Le&&(ge=1-ge),l.clearDepth(ge),Ee=ge)},reset:function(){F=!1,we=null,Ne=null,Ee=null,Le=!1}}}function c(){let F=!1,Le=null,we=null,Ne=null,Ee=null,ge=null,je=null,ct=null,qt=null;return{setTest:function(Ct){F||(Ct?ie(l.STENCIL_TEST):be(l.STENCIL_TEST))},setMask:function(Ct){Le!==Ct&&!F&&(l.stencilMask(Ct),Le=Ct)},setFunc:function(Ct,Jt,on){(we!==Ct||Ne!==Jt||Ee!==on)&&(l.stencilFunc(Ct,Jt,on),we=Ct,Ne=Jt,Ee=on)},setOp:function(Ct,Jt,on){(ge!==Ct||je!==Jt||ct!==on)&&(l.stencilOp(Ct,Jt,on),ge=Ct,je=Jt,ct=on)},setLocked:function(Ct){F=Ct},setClear:function(Ct){qt!==Ct&&(l.clearStencil(Ct),qt=Ct)},reset:function(){F=!1,Le=null,we=null,Ne=null,Ee=null,ge=null,je=null,ct=null,qt=null}}}const f=new a,d=new r,h=new c,v=new WeakMap,x=new WeakMap;let y={},p={},_=new WeakMap,M=[],A=null,w=!1,b=null,S=null,N=null,U=null,O=null,G=null,P=null,I=new Dt(0,0,0),X=0,D=!1,C=null,j=null,ne=null,ce=null,xe=null;const fe=l.getParameter(l.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Z=!1,re=0;const Q=l.getParameter(l.VERSION);Q.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(Q)[1]),Z=re>=1):Q.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),Z=re>=2);let ve=null,_e={};const Xe=l.getParameter(l.SCISSOR_BOX),ft=l.getParameter(l.VIEWPORT),Mt=new ln().fromArray(Xe),B=new ln().fromArray(ft);function de(F,Le,we,Ne){const Ee=new Uint8Array(4),ge=l.createTexture();l.bindTexture(F,ge),l.texParameteri(F,l.TEXTURE_MIN_FILTER,l.NEAREST),l.texParameteri(F,l.TEXTURE_MAG_FILTER,l.NEAREST);for(let je=0;je<we;je++)F===l.TEXTURE_3D||F===l.TEXTURE_2D_ARRAY?l.texImage3D(Le,0,l.RGBA,1,1,Ne,0,l.RGBA,l.UNSIGNED_BYTE,Ee):l.texImage2D(Le+je,0,l.RGBA,1,1,0,l.RGBA,l.UNSIGNED_BYTE,Ee);return ge}const $={};$[l.TEXTURE_2D]=de(l.TEXTURE_2D,l.TEXTURE_2D,1),$[l.TEXTURE_CUBE_MAP]=de(l.TEXTURE_CUBE_MAP,l.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[l.TEXTURE_2D_ARRAY]=de(l.TEXTURE_2D_ARRAY,l.TEXTURE_2D_ARRAY,1,1),$[l.TEXTURE_3D]=de(l.TEXTURE_3D,l.TEXTURE_3D,1,1),f.setClear(0,0,0,1),d.setClear(1),h.setClear(0),ie(l.DEPTH_TEST),d.setFunc(Zr),ot(!1),Je(Wg),ie(l.CULL_FACE),jt(Ma);function ie(F){y[F]!==!0&&(l.enable(F),y[F]=!0)}function be(F){y[F]!==!1&&(l.disable(F),y[F]=!1)}function Pe(F,Le){return p[F]!==Le?(l.bindFramebuffer(F,Le),p[F]=Le,F===l.DRAW_FRAMEBUFFER&&(p[l.FRAMEBUFFER]=Le),F===l.FRAMEBUFFER&&(p[l.DRAW_FRAMEBUFFER]=Le),!0):!1}function Re(F,Le){let we=M,Ne=!1;if(F){we=_.get(Le),we===void 0&&(we=[],_.set(Le,we));const Ee=F.textures;if(we.length!==Ee.length||we[0]!==l.COLOR_ATTACHMENT0){for(let ge=0,je=Ee.length;ge<je;ge++)we[ge]=l.COLOR_ATTACHMENT0+ge;we.length=Ee.length,Ne=!0}}else we[0]!==l.BACK&&(we[0]=l.BACK,Ne=!0);Ne&&l.drawBuffers(we)}function Me(F){return A!==F?(l.useProgram(F),A=F,!0):!1}const Ge={[js]:l.FUNC_ADD,[bb]:l.FUNC_SUBTRACT,[Mb]:l.FUNC_REVERSE_SUBTRACT};Ge[Eb]=l.MIN,Ge[Tb]=l.MAX;const lt={[Ab]:l.ZERO,[Rb]:l.ONE,[Cb]:l.SRC_COLOR,[Dh]:l.SRC_ALPHA,[Ob]:l.SRC_ALPHA_SATURATE,[Ub]:l.DST_COLOR,[Nb]:l.DST_ALPHA,[wb]:l.ONE_MINUS_SRC_COLOR,[Uh]:l.ONE_MINUS_SRC_ALPHA,[Lb]:l.ONE_MINUS_DST_COLOR,[Db]:l.ONE_MINUS_DST_ALPHA,[Pb]:l.CONSTANT_COLOR,[zb]:l.ONE_MINUS_CONSTANT_COLOR,[Ib]:l.CONSTANT_ALPHA,[Bb]:l.ONE_MINUS_CONSTANT_ALPHA};function jt(F,Le,we,Ne,Ee,ge,je,ct,qt,Ct){if(F===Ma){w===!0&&(be(l.BLEND),w=!1);return}if(w===!1&&(ie(l.BLEND),w=!0),F!==Sb){if(F!==b||Ct!==D){if((S!==js||O!==js)&&(l.blendEquation(l.FUNC_ADD),S=js,O=js),Ct)switch(F){case Yr:l.blendFuncSeparate(l.ONE,l.ONE_MINUS_SRC_ALPHA,l.ONE,l.ONE_MINUS_SRC_ALPHA);break;case Zg:l.blendFunc(l.ONE,l.ONE);break;case Kg:l.blendFuncSeparate(l.ZERO,l.ONE_MINUS_SRC_COLOR,l.ZERO,l.ONE);break;case Qg:l.blendFuncSeparate(l.DST_COLOR,l.ONE_MINUS_SRC_ALPHA,l.ZERO,l.ONE);break;default:rn("WebGLState: Invalid blending: ",F);break}else switch(F){case Yr:l.blendFuncSeparate(l.SRC_ALPHA,l.ONE_MINUS_SRC_ALPHA,l.ONE,l.ONE_MINUS_SRC_ALPHA);break;case Zg:l.blendFuncSeparate(l.SRC_ALPHA,l.ONE,l.ONE,l.ONE);break;case Kg:rn("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qg:rn("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:rn("WebGLState: Invalid blending: ",F);break}N=null,U=null,G=null,P=null,I.set(0,0,0),X=0,b=F,D=Ct}return}Ee=Ee||Le,ge=ge||we,je=je||Ne,(Le!==S||Ee!==O)&&(l.blendEquationSeparate(Ge[Le],Ge[Ee]),S=Le,O=Ee),(we!==N||Ne!==U||ge!==G||je!==P)&&(l.blendFuncSeparate(lt[we],lt[Ne],lt[ge],lt[je]),N=we,U=Ne,G=ge,P=je),(ct.equals(I)===!1||qt!==X)&&(l.blendColor(ct.r,ct.g,ct.b,qt),I.copy(ct),X=qt),b=F,D=!1}function H(F,Le){F.side===ya?be(l.CULL_FACE):ie(l.CULL_FACE);let we=F.side===Zn;Le&&(we=!we),ot(we),F.blending===Yr&&F.transparent===!1?jt(Ma):jt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),d.setFunc(F.depthFunc),d.setTest(F.depthTest),d.setMask(F.depthWrite),f.setMask(F.colorWrite);const Ne=F.stencilWrite;h.setTest(Ne),Ne&&(h.setMask(F.stencilWriteMask),h.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),h.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Be(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ie(l.SAMPLE_ALPHA_TO_COVERAGE):be(l.SAMPLE_ALPHA_TO_COVERAGE)}function ot(F){C!==F&&(F?l.frontFace(l.CW):l.frontFace(l.CCW),C=F)}function Je(F){F!==vb?(ie(l.CULL_FACE),F!==j&&(F===Wg?l.cullFace(l.BACK):F===_b?l.cullFace(l.FRONT):l.cullFace(l.FRONT_AND_BACK))):be(l.CULL_FACE),j=F}function et(F){F!==ne&&(Z&&l.lineWidth(F),ne=F)}function Be(F,Le,we){F?(ie(l.POLYGON_OFFSET_FILL),(ce!==Le||xe!==we)&&(l.polygonOffset(Le,we),ce=Le,xe=we)):be(l.POLYGON_OFFSET_FILL)}function Bt(F){F?ie(l.SCISSOR_TEST):be(l.SCISSOR_TEST)}function qe(F){F===void 0&&(F=l.TEXTURE0+fe-1),ve!==F&&(l.activeTexture(F),ve=F)}function st(F,Le,we){we===void 0&&(ve===null?we=l.TEXTURE0+fe-1:we=ve);let Ne=_e[we];Ne===void 0&&(Ne={type:void 0,texture:void 0},_e[we]=Ne),(Ne.type!==F||Ne.texture!==Le)&&(ve!==we&&(l.activeTexture(we),ve=we),l.bindTexture(F,Le||$[F]),Ne.type=F,Ne.texture=Le)}function L(){const F=_e[ve];F!==void 0&&F.type!==void 0&&(l.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function T(){try{l.compressedTexImage2D(...arguments)}catch(F){F("WebGLState:",F)}}function te(){try{l.compressedTexImage3D(...arguments)}catch(F){F("WebGLState:",F)}}function me(){try{l.texSubImage2D(...arguments)}catch(F){F("WebGLState:",F)}}function ye(){try{l.texSubImage3D(...arguments)}catch(F){F("WebGLState:",F)}}function ue(){try{l.compressedTexSubImage2D(...arguments)}catch(F){F("WebGLState:",F)}}function Ve(){try{l.compressedTexSubImage3D(...arguments)}catch(F){F("WebGLState:",F)}}function Ue(){try{l.texStorage2D(...arguments)}catch(F){F("WebGLState:",F)}}function Ke(){try{l.texStorage3D(...arguments)}catch(F){F("WebGLState:",F)}}function Ye(){try{l.texImage2D(...arguments)}catch(F){F("WebGLState:",F)}}function Se(){try{l.texImage3D(...arguments)}catch(F){F("WebGLState:",F)}}function Ce(F){Mt.equals(F)===!1&&(l.scissor(F.x,F.y,F.z,F.w),Mt.copy(F))}function tt(F){B.equals(F)===!1&&(l.viewport(F.x,F.y,F.z,F.w),B.copy(F))}function $e(F,Le){let we=x.get(Le);we===void 0&&(we=new WeakMap,x.set(Le,we));let Ne=we.get(F);Ne===void 0&&(Ne=l.getUniformBlockIndex(Le,F.name),we.set(F,Ne))}function Fe(F,Le){const Ne=x.get(Le).get(F);v.get(Le)!==Ne&&(l.uniformBlockBinding(Le,Ne,F.__bindingPointIndex),v.set(Le,Ne))}function rt(){l.disable(l.BLEND),l.disable(l.CULL_FACE),l.disable(l.DEPTH_TEST),l.disable(l.POLYGON_OFFSET_FILL),l.disable(l.SCISSOR_TEST),l.disable(l.STENCIL_TEST),l.disable(l.SAMPLE_ALPHA_TO_COVERAGE),l.blendEquation(l.FUNC_ADD),l.blendFunc(l.ONE,l.ZERO),l.blendFuncSeparate(l.ONE,l.ZERO,l.ONE,l.ZERO),l.blendColor(0,0,0,0),l.colorMask(!0,!0,!0,!0),l.clearColor(0,0,0,0),l.depthMask(!0),l.depthFunc(l.LESS),d.setReversed(!1),l.clearDepth(1),l.stencilMask(4294967295),l.stencilFunc(l.ALWAYS,0,4294967295),l.stencilOp(l.KEEP,l.KEEP,l.KEEP),l.clearStencil(0),l.cullFace(l.BACK),l.frontFace(l.CCW),l.polygonOffset(0,0),l.activeTexture(l.TEXTURE0),l.bindFramebuffer(l.FRAMEBUFFER,null),l.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),l.bindFramebuffer(l.READ_FRAMEBUFFER,null),l.useProgram(null),l.lineWidth(1),l.scissor(0,0,l.canvas.width,l.canvas.height),l.viewport(0,0,l.canvas.width,l.canvas.height),y={},ve=null,_e={},p={},_=new WeakMap,M=[],A=null,w=!1,b=null,S=null,N=null,U=null,O=null,G=null,P=null,I=new Dt(0,0,0),X=0,D=!1,C=null,j=null,ne=null,ce=null,xe=null,Mt.set(0,0,l.canvas.width,l.canvas.height),B.set(0,0,l.canvas.width,l.canvas.height),f.reset(),d.reset(),h.reset()}return{buffers:{color:f,depth:d,stencil:h},enable:ie,disable:be,bindFramebuffer:Pe,drawBuffers:Re,useProgram:Me,setBlending:jt,setMaterial:H,setFlipSided:ot,setCullFace:Je,setLineWidth:et,setPolygonOffset:Be,setScissorTest:Bt,activeTexture:qe,bindTexture:st,unbindTexture:L,compressedTexImage2D:T,compressedTexImage3D:te,texImage2D:Ye,texImage3D:Se,updateUBOMapping:$e,uniformBlockBinding:Fe,texStorage2D:Ue,texStorage3D:Ke,texSubImage2D:me,texSubImage3D:ye,compressedTexSubImage2D:ue,compressedTexSubImage3D:Ve,scissor:Ce,viewport:tt,reset:rt}}function yA(l,t,a,r,c,f,d){const h=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,v=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),x=new Ut,y=new WeakMap;let p;const _=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function A(L,T){return M?new OffscreenCanvas(L,T):xu("canvas")}function w(L,T,te){let me=1;const ye=st(L);if((ye.width>te||ye.height>te)&&(me=te/Math.max(ye.width,ye.height)),me<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const ue=Math.floor(me*ye.width),Ve=Math.floor(me*ye.height);p===void 0&&(p=A(ue,Ve));const Ue=T?A(ue,Ve):p;return Ue.width=ue,Ue.height=Ve,Ue.getContext("2d").drawImage(L,0,0,ue,Ve),pt("WebGLRenderer: Texture has been resized from ("+ye.width+"x"+ye.height+") to ("+ue+"x"+Ve+")."),Ue}else return"data"in L&&pt("WebGLRenderer: Image in DataTexture is too big ("+ye.width+"x"+ye.height+")."),L;return L}function b(L){return L.generateMipmaps}function S(L){l.generateMipmap(L)}function N(L){return L.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?l.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function U(L,T,te,me,ye=!1){if(L!==null){if(l[L]!==void 0)return l[L];pt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ue=T;if(T===l.RED&&(te===l.FLOAT&&(ue=l.R32F),te===l.HALF_FLOAT&&(ue=l.R16F),te===l.UNSIGNED_BYTE&&(ue=l.R8)),T===l.RED_INTEGER&&(te===l.UNSIGNED_BYTE&&(ue=l.R8UI),te===l.UNSIGNED_SHORT&&(ue=l.R16UI),te===l.UNSIGNED_INT&&(ue=l.R32UI),te===l.BYTE&&(ue=l.R8I),te===l.SHORT&&(ue=l.R16I),te===l.INT&&(ue=l.R32I)),T===l.RG&&(te===l.FLOAT&&(ue=l.RG32F),te===l.HALF_FLOAT&&(ue=l.RG16F),te===l.UNSIGNED_BYTE&&(ue=l.RG8)),T===l.RG_INTEGER&&(te===l.UNSIGNED_BYTE&&(ue=l.RG8UI),te===l.UNSIGNED_SHORT&&(ue=l.RG16UI),te===l.UNSIGNED_INT&&(ue=l.RG32UI),te===l.BYTE&&(ue=l.RG8I),te===l.SHORT&&(ue=l.RG16I),te===l.INT&&(ue=l.RG32I)),T===l.RGB_INTEGER&&(te===l.UNSIGNED_BYTE&&(ue=l.RGB8UI),te===l.UNSIGNED_SHORT&&(ue=l.RGB16UI),te===l.UNSIGNED_INT&&(ue=l.RGB32UI),te===l.BYTE&&(ue=l.RGB8I),te===l.SHORT&&(ue=l.RGB16I),te===l.INT&&(ue=l.RGB32I)),T===l.RGBA_INTEGER&&(te===l.UNSIGNED_BYTE&&(ue=l.RGBA8UI),te===l.UNSIGNED_SHORT&&(ue=l.RGBA16UI),te===l.UNSIGNED_INT&&(ue=l.RGBA32UI),te===l.BYTE&&(ue=l.RGBA8I),te===l.SHORT&&(ue=l.RGBA16I),te===l.INT&&(ue=l.RGBA32I)),T===l.RGB&&(te===l.UNSIGNED_INT_5_9_9_9_REV&&(ue=l.RGB9_E5),te===l.UNSIGNED_INT_10F_11F_11F_REV&&(ue=l.R11F_G11F_B10F)),T===l.RGBA){const Ve=ye?pu:Ot.getTransfer(me);te===l.FLOAT&&(ue=l.RGBA32F),te===l.HALF_FLOAT&&(ue=l.RGBA16F),te===l.UNSIGNED_BYTE&&(ue=Ve===Xt?l.SRGB8_ALPHA8:l.RGBA8),te===l.UNSIGNED_SHORT_4_4_4_4&&(ue=l.RGBA4),te===l.UNSIGNED_SHORT_5_5_5_1&&(ue=l.RGB5_A1)}return(ue===l.R16F||ue===l.R32F||ue===l.RG16F||ue===l.RG32F||ue===l.RGBA16F||ue===l.RGBA32F)&&t.get("EXT_color_buffer_float"),ue}function O(L,T){let te;return L?T===null||T===qs||T===ro?te=l.DEPTH24_STENCIL8:T===ba?te=l.DEPTH32F_STENCIL8:T===so&&(te=l.DEPTH24_STENCIL8,pt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===qs||T===ro?te=l.DEPTH_COMPONENT24:T===ba?te=l.DEPTH_COMPONENT32F:T===so&&(te=l.DEPTH_COMPONENT16),te}function G(L,T){return b(L)===!0||L.isFramebufferTexture&&L.minFilter!==li&&L.minFilter!==Si?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function P(L){const T=L.target;T.removeEventListener("dispose",P),X(T),T.isVideoTexture&&y.delete(T)}function I(L){const T=L.target;T.removeEventListener("dispose",I),C(T)}function X(L){const T=r.get(L);if(T.__webglInit===void 0)return;const te=L.source,me=_.get(te);if(me){const ye=me[T.__cacheKey];ye.usedTimes--,ye.usedTimes===0&&D(L),Object.keys(me).length===0&&_.delete(te)}r.remove(L)}function D(L){const T=r.get(L);l.deleteTexture(T.__webglTexture);const te=L.source,me=_.get(te);delete me[T.__cacheKey],d.memory.textures--}function C(L){const T=r.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),r.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(T.__webglFramebuffer[me]))for(let ye=0;ye<T.__webglFramebuffer[me].length;ye++)l.deleteFramebuffer(T.__webglFramebuffer[me][ye]);else l.deleteFramebuffer(T.__webglFramebuffer[me]);T.__webglDepthbuffer&&l.deleteRenderbuffer(T.__webglDepthbuffer[me])}else{if(Array.isArray(T.__webglFramebuffer))for(let me=0;me<T.__webglFramebuffer.length;me++)l.deleteFramebuffer(T.__webglFramebuffer[me]);else l.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&l.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&l.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let me=0;me<T.__webglColorRenderbuffer.length;me++)T.__webglColorRenderbuffer[me]&&l.deleteRenderbuffer(T.__webglColorRenderbuffer[me]);T.__webglDepthRenderbuffer&&l.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const te=L.textures;for(let me=0,ye=te.length;me<ye;me++){const ue=r.get(te[me]);ue.__webglTexture&&(l.deleteTexture(ue.__webglTexture),d.memory.textures--),r.remove(te[me])}r.remove(L)}let j=0;function ne(){j=0}function ce(){const L=j;return L>=c.maxTextures&&pt("WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+c.maxTextures),j+=1,L}function xe(L){const T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function fe(L,T){const te=r.get(L);if(L.isVideoTexture&&Bt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&te.__version!==L.version){const me=L.image;if(me===null)pt("WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)pt("WebGLRenderer: Texture marked for update but image is incomplete");else{$(te,L,T);return}}else L.isExternalTexture&&(te.__webglTexture=L.sourceTexture?L.sourceTexture:null);a.bindTexture(l.TEXTURE_2D,te.__webglTexture,l.TEXTURE0+T)}function Z(L,T){const te=r.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&te.__version!==L.version){$(te,L,T);return}else L.isExternalTexture&&(te.__webglTexture=L.sourceTexture?L.sourceTexture:null);a.bindTexture(l.TEXTURE_2D_ARRAY,te.__webglTexture,l.TEXTURE0+T)}function re(L,T){const te=r.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&te.__version!==L.version){$(te,L,T);return}a.bindTexture(l.TEXTURE_3D,te.__webglTexture,l.TEXTURE0+T)}function Q(L,T){const te=r.get(L);if(L.version>0&&te.__version!==L.version){ie(te,L,T);return}a.bindTexture(l.TEXTURE_CUBE_MAP,te.__webglTexture,l.TEXTURE0+T)}const ve={[Vh]:l.REPEAT,[Sa]:l.CLAMP_TO_EDGE,[jh]:l.MIRRORED_REPEAT},_e={[li]:l.NEAREST,[Wb]:l.NEAREST_MIPMAP_NEAREST,[Gc]:l.NEAREST_MIPMAP_LINEAR,[Si]:l.LINEAR,[th]:l.LINEAR_MIPMAP_NEAREST,[Xs]:l.LINEAR_MIPMAP_LINEAR},Xe={[Jb]:l.NEVER,[aM]:l.ALWAYS,[$b]:l.LESS,[s_]:l.LEQUAL,[eM]:l.EQUAL,[iM]:l.GEQUAL,[tM]:l.GREATER,[nM]:l.NOTEQUAL};function ft(L,T){if(T.type===ba&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Si||T.magFilter===th||T.magFilter===Gc||T.magFilter===Xs||T.minFilter===Si||T.minFilter===th||T.minFilter===Gc||T.minFilter===Xs)&&pt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),l.texParameteri(L,l.TEXTURE_WRAP_S,ve[T.wrapS]),l.texParameteri(L,l.TEXTURE_WRAP_T,ve[T.wrapT]),(L===l.TEXTURE_3D||L===l.TEXTURE_2D_ARRAY)&&l.texParameteri(L,l.TEXTURE_WRAP_R,ve[T.wrapR]),l.texParameteri(L,l.TEXTURE_MAG_FILTER,_e[T.magFilter]),l.texParameteri(L,l.TEXTURE_MIN_FILTER,_e[T.minFilter]),T.compareFunction&&(l.texParameteri(L,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(L,l.TEXTURE_COMPARE_FUNC,Xe[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===li||T.minFilter!==Gc&&T.minFilter!==Xs||T.type===ba&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||r.get(T).__currentAnisotropy){const te=t.get("EXT_texture_filter_anisotropic");l.texParameterf(L,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,c.getMaxAnisotropy())),r.get(T).__currentAnisotropy=T.anisotropy}}}function Mt(L,T){let te=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",P));const me=T.source;let ye=_.get(me);ye===void 0&&(ye={},_.set(me,ye));const ue=xe(T);if(ue!==L.__cacheKey){ye[ue]===void 0&&(ye[ue]={texture:l.createTexture(),usedTimes:0},d.memory.textures++,te=!0),ye[ue].usedTimes++;const Ve=ye[L.__cacheKey];Ve!==void 0&&(ye[L.__cacheKey].usedTimes--,Ve.usedTimes===0&&D(T)),L.__cacheKey=ue,L.__webglTexture=ye[ue].texture}return te}function B(L,T,te){return Math.floor(Math.floor(L/te)/T)}function de(L,T,te,me){const ue=L.updateRanges;if(ue.length===0)a.texSubImage2D(l.TEXTURE_2D,0,0,0,T.width,T.height,te,me,T.data);else{ue.sort((Se,Ce)=>Se.start-Ce.start);let Ve=0;for(let Se=1;Se<ue.length;Se++){const Ce=ue[Ve],tt=ue[Se],$e=Ce.start+Ce.count,Fe=B(tt.start,T.width,4),rt=B(Ce.start,T.width,4);tt.start<=$e+1&&Fe===rt&&B(tt.start+tt.count-1,T.width,4)===Fe?Ce.count=Math.max(Ce.count,tt.start+tt.count-Ce.start):(++Ve,ue[Ve]=tt)}ue.length=Ve+1;const Ue=l.getParameter(l.UNPACK_ROW_LENGTH),Ke=l.getParameter(l.UNPACK_SKIP_PIXELS),Ye=l.getParameter(l.UNPACK_SKIP_ROWS);l.pixelStorei(l.UNPACK_ROW_LENGTH,T.width);for(let Se=0,Ce=ue.length;Se<Ce;Se++){const tt=ue[Se],$e=Math.floor(tt.start/4),Fe=Math.ceil(tt.count/4),rt=$e%T.width,F=Math.floor($e/T.width),Le=Fe,we=1;l.pixelStorei(l.UNPACK_SKIP_PIXELS,rt),l.pixelStorei(l.UNPACK_SKIP_ROWS,F),a.texSubImage2D(l.TEXTURE_2D,0,rt,F,Le,we,te,me,T.data)}L.clearUpdateRanges(),l.pixelStorei(l.UNPACK_ROW_LENGTH,Ue),l.pixelStorei(l.UNPACK_SKIP_PIXELS,Ke),l.pixelStorei(l.UNPACK_SKIP_ROWS,Ye)}}function $(L,T,te){let me=l.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(me=l.TEXTURE_2D_ARRAY),T.isData3DTexture&&(me=l.TEXTURE_3D);const ye=Mt(L,T),ue=T.source;a.bindTexture(me,L.__webglTexture,l.TEXTURE0+te);const Ve=r.get(ue);if(ue.version!==Ve.__version||ye===!0){a.activeTexture(l.TEXTURE0+te);const Ue=Ot.getPrimaries(Ot.workingColorSpace),Ke=T.colorSpace===os?null:Ot.getPrimaries(T.colorSpace),Ye=T.colorSpace===os||Ue===Ke?l.NONE:l.BROWSER_DEFAULT_WEBGL;l.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,T.flipY),l.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),l.pixelStorei(l.UNPACK_ALIGNMENT,T.unpackAlignment),l.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye);let Se=w(T.image,!1,c.maxTextureSize);Se=qe(T,Se);const Ce=f.convert(T.format,T.colorSpace),tt=f.convert(T.type);let $e=U(T.internalFormat,Ce,tt,T.colorSpace,T.isVideoTexture);ft(me,T);let Fe;const rt=T.mipmaps,F=T.isVideoTexture!==!0,Le=Ve.__version===void 0||ye===!0,we=ue.dataReady,Ne=G(T,Se);if(T.isDepthTexture)$e=O(T.format===oo,T.type),Le&&(F?a.texStorage2D(l.TEXTURE_2D,1,$e,Se.width,Se.height):a.texImage2D(l.TEXTURE_2D,0,$e,Se.width,Se.height,0,Ce,tt,null));else if(T.isDataTexture)if(rt.length>0){F&&Le&&a.texStorage2D(l.TEXTURE_2D,Ne,$e,rt[0].width,rt[0].height);for(let Ee=0,ge=rt.length;Ee<ge;Ee++)Fe=rt[Ee],F?we&&a.texSubImage2D(l.TEXTURE_2D,Ee,0,0,Fe.width,Fe.height,Ce,tt,Fe.data):a.texImage2D(l.TEXTURE_2D,Ee,$e,Fe.width,Fe.height,0,Ce,tt,Fe.data);T.generateMipmaps=!1}else F?(Le&&a.texStorage2D(l.TEXTURE_2D,Ne,$e,Se.width,Se.height),we&&de(T,Se,Ce,tt)):a.texImage2D(l.TEXTURE_2D,0,$e,Se.width,Se.height,0,Ce,tt,Se.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){F&&Le&&a.texStorage3D(l.TEXTURE_2D_ARRAY,Ne,$e,rt[0].width,rt[0].height,Se.depth);for(let Ee=0,ge=rt.length;Ee<ge;Ee++)if(Fe=rt[Ee],T.format!==Ui)if(Ce!==null)if(F){if(we)if(T.layerUpdates.size>0){const je=Sv(Fe.width,Fe.height,T.format,T.type);for(const ct of T.layerUpdates){const qt=Fe.data.subarray(ct*je/Fe.data.BYTES_PER_ELEMENT,(ct+1)*je/Fe.data.BYTES_PER_ELEMENT);a.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,Ee,0,0,ct,Fe.width,Fe.height,1,Ce,qt)}T.clearLayerUpdates()}else a.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,Ee,0,0,0,Fe.width,Fe.height,Se.depth,Ce,Fe.data)}else a.compressedTexImage3D(l.TEXTURE_2D_ARRAY,Ee,$e,Fe.width,Fe.height,Se.depth,0,Fe.data,0,0);else pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?we&&a.texSubImage3D(l.TEXTURE_2D_ARRAY,Ee,0,0,0,Fe.width,Fe.height,Se.depth,Ce,tt,Fe.data):a.texImage3D(l.TEXTURE_2D_ARRAY,Ee,$e,Fe.width,Fe.height,Se.depth,0,Ce,tt,Fe.data)}else{F&&Le&&a.texStorage2D(l.TEXTURE_2D,Ne,$e,rt[0].width,rt[0].height);for(let Ee=0,ge=rt.length;Ee<ge;Ee++)Fe=rt[Ee],T.format!==Ui?Ce!==null?F?we&&a.compressedTexSubImage2D(l.TEXTURE_2D,Ee,0,0,Fe.width,Fe.height,Ce,Fe.data):a.compressedTexImage2D(l.TEXTURE_2D,Ee,$e,Fe.width,Fe.height,0,Fe.data):pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?we&&a.texSubImage2D(l.TEXTURE_2D,Ee,0,0,Fe.width,Fe.height,Ce,tt,Fe.data):a.texImage2D(l.TEXTURE_2D,Ee,$e,Fe.width,Fe.height,0,Ce,tt,Fe.data)}else if(T.isDataArrayTexture)if(F){if(Le&&a.texStorage3D(l.TEXTURE_2D_ARRAY,Ne,$e,Se.width,Se.height,Se.depth),we)if(T.layerUpdates.size>0){const Ee=Sv(Se.width,Se.height,T.format,T.type);for(const ge of T.layerUpdates){const je=Se.data.subarray(ge*Ee/Se.data.BYTES_PER_ELEMENT,(ge+1)*Ee/Se.data.BYTES_PER_ELEMENT);a.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,ge,Se.width,Se.height,1,Ce,tt,je)}T.clearLayerUpdates()}else a.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,Se.width,Se.height,Se.depth,Ce,tt,Se.data)}else a.texImage3D(l.TEXTURE_2D_ARRAY,0,$e,Se.width,Se.height,Se.depth,0,Ce,tt,Se.data);else if(T.isData3DTexture)F?(Le&&a.texStorage3D(l.TEXTURE_3D,Ne,$e,Se.width,Se.height,Se.depth),we&&a.texSubImage3D(l.TEXTURE_3D,0,0,0,0,Se.width,Se.height,Se.depth,Ce,tt,Se.data)):a.texImage3D(l.TEXTURE_3D,0,$e,Se.width,Se.height,Se.depth,0,Ce,tt,Se.data);else if(T.isFramebufferTexture){if(Le)if(F)a.texStorage2D(l.TEXTURE_2D,Ne,$e,Se.width,Se.height);else{let Ee=Se.width,ge=Se.height;for(let je=0;je<Ne;je++)a.texImage2D(l.TEXTURE_2D,je,$e,Ee,ge,0,Ce,tt,null),Ee>>=1,ge>>=1}}else if(rt.length>0){if(F&&Le){const Ee=st(rt[0]);a.texStorage2D(l.TEXTURE_2D,Ne,$e,Ee.width,Ee.height)}for(let Ee=0,ge=rt.length;Ee<ge;Ee++)Fe=rt[Ee],F?we&&a.texSubImage2D(l.TEXTURE_2D,Ee,0,0,Ce,tt,Fe):a.texImage2D(l.TEXTURE_2D,Ee,$e,Ce,tt,Fe);T.generateMipmaps=!1}else if(F){if(Le){const Ee=st(Se);a.texStorage2D(l.TEXTURE_2D,Ne,$e,Ee.width,Ee.height)}we&&a.texSubImage2D(l.TEXTURE_2D,0,0,0,Ce,tt,Se)}else a.texImage2D(l.TEXTURE_2D,0,$e,Ce,tt,Se);b(T)&&S(me),Ve.__version=ue.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function ie(L,T,te){if(T.image.length!==6)return;const me=Mt(L,T),ye=T.source;a.bindTexture(l.TEXTURE_CUBE_MAP,L.__webglTexture,l.TEXTURE0+te);const ue=r.get(ye);if(ye.version!==ue.__version||me===!0){a.activeTexture(l.TEXTURE0+te);const Ve=Ot.getPrimaries(Ot.workingColorSpace),Ue=T.colorSpace===os?null:Ot.getPrimaries(T.colorSpace),Ke=T.colorSpace===os||Ve===Ue?l.NONE:l.BROWSER_DEFAULT_WEBGL;l.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,T.flipY),l.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),l.pixelStorei(l.UNPACK_ALIGNMENT,T.unpackAlignment),l.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke);const Ye=T.isCompressedTexture||T.image[0].isCompressedTexture,Se=T.image[0]&&T.image[0].isDataTexture,Ce=[];for(let ge=0;ge<6;ge++)!Ye&&!Se?Ce[ge]=w(T.image[ge],!0,c.maxCubemapSize):Ce[ge]=Se?T.image[ge].image:T.image[ge],Ce[ge]=qe(T,Ce[ge]);const tt=Ce[0],$e=f.convert(T.format,T.colorSpace),Fe=f.convert(T.type),rt=U(T.internalFormat,$e,Fe,T.colorSpace),F=T.isVideoTexture!==!0,Le=ue.__version===void 0||me===!0,we=ye.dataReady;let Ne=G(T,tt);ft(l.TEXTURE_CUBE_MAP,T);let Ee;if(Ye){F&&Le&&a.texStorage2D(l.TEXTURE_CUBE_MAP,Ne,rt,tt.width,tt.height);for(let ge=0;ge<6;ge++){Ee=Ce[ge].mipmaps;for(let je=0;je<Ee.length;je++){const ct=Ee[je];T.format!==Ui?$e!==null?F?we&&a.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+ge,je,0,0,ct.width,ct.height,$e,ct.data):a.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+ge,je,rt,ct.width,ct.height,0,ct.data):pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?we&&a.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+ge,je,0,0,ct.width,ct.height,$e,Fe,ct.data):a.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+ge,je,rt,ct.width,ct.height,0,$e,Fe,ct.data)}}}else{if(Ee=T.mipmaps,F&&Le){Ee.length>0&&Ne++;const ge=st(Ce[0]);a.texStorage2D(l.TEXTURE_CUBE_MAP,Ne,rt,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(Se){F?we&&a.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,Ce[ge].width,Ce[ge].height,$e,Fe,Ce[ge].data):a.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,rt,Ce[ge].width,Ce[ge].height,0,$e,Fe,Ce[ge].data);for(let je=0;je<Ee.length;je++){const qt=Ee[je].image[ge].image;F?we&&a.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+ge,je+1,0,0,qt.width,qt.height,$e,Fe,qt.data):a.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+ge,je+1,rt,qt.width,qt.height,0,$e,Fe,qt.data)}}else{F?we&&a.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,$e,Fe,Ce[ge]):a.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,rt,$e,Fe,Ce[ge]);for(let je=0;je<Ee.length;je++){const ct=Ee[je];F?we&&a.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+ge,je+1,0,0,$e,Fe,ct.image[ge]):a.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+ge,je+1,rt,$e,Fe,ct.image[ge])}}}b(T)&&S(l.TEXTURE_CUBE_MAP),ue.__version=ye.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function be(L,T,te,me,ye,ue){const Ve=f.convert(te.format,te.colorSpace),Ue=f.convert(te.type),Ke=U(te.internalFormat,Ve,Ue,te.colorSpace),Ye=r.get(T),Se=r.get(te);if(Se.__renderTarget=T,!Ye.__hasExternalTextures){const Ce=Math.max(1,T.width>>ue),tt=Math.max(1,T.height>>ue);ye===l.TEXTURE_3D||ye===l.TEXTURE_2D_ARRAY?a.texImage3D(ye,ue,Ke,Ce,tt,T.depth,0,Ve,Ue,null):a.texImage2D(ye,ue,Ke,Ce,tt,0,Ve,Ue,null)}a.bindFramebuffer(l.FRAMEBUFFER,L),Be(T)?h.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,me,ye,Se.__webglTexture,0,et(T)):(ye===l.TEXTURE_2D||ye>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&ye<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,me,ye,Se.__webglTexture,ue),a.bindFramebuffer(l.FRAMEBUFFER,null)}function Pe(L,T,te){if(l.bindRenderbuffer(l.RENDERBUFFER,L),T.depthBuffer){const me=T.depthTexture,ye=me&&me.isDepthTexture?me.type:null,ue=O(T.stencilBuffer,ye),Ve=T.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,Ue=et(T);Be(T)?h.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Ue,ue,T.width,T.height):te?l.renderbufferStorageMultisample(l.RENDERBUFFER,Ue,ue,T.width,T.height):l.renderbufferStorage(l.RENDERBUFFER,ue,T.width,T.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,Ve,l.RENDERBUFFER,L)}else{const me=T.textures;for(let ye=0;ye<me.length;ye++){const ue=me[ye],Ve=f.convert(ue.format,ue.colorSpace),Ue=f.convert(ue.type),Ke=U(ue.internalFormat,Ve,Ue,ue.colorSpace),Ye=et(T);te&&Be(T)===!1?l.renderbufferStorageMultisample(l.RENDERBUFFER,Ye,Ke,T.width,T.height):Be(T)?h.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Ye,Ke,T.width,T.height):l.renderbufferStorage(l.RENDERBUFFER,Ke,T.width,T.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function Re(L,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(a.bindFramebuffer(l.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const me=r.get(T.depthTexture);me.__renderTarget=T,(!me.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),fe(T.depthTexture,0);const ye=me.__webglTexture,ue=et(T);if(T.depthTexture.format===lo)Be(T)?h.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,l.DEPTH_ATTACHMENT,l.TEXTURE_2D,ye,0,ue):l.framebufferTexture2D(l.FRAMEBUFFER,l.DEPTH_ATTACHMENT,l.TEXTURE_2D,ye,0);else if(T.depthTexture.format===oo)Be(T)?h.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,l.DEPTH_STENCIL_ATTACHMENT,l.TEXTURE_2D,ye,0,ue):l.framebufferTexture2D(l.FRAMEBUFFER,l.DEPTH_STENCIL_ATTACHMENT,l.TEXTURE_2D,ye,0);else throw new Error("Unknown depthTexture format")}function Me(L){const T=r.get(L),te=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){const me=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),me){const ye=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,me.removeEventListener("dispose",ye)};me.addEventListener("dispose",ye),T.__depthDisposeCallback=ye}T.__boundDepthTexture=me}if(L.depthTexture&&!T.__autoAllocateDepthBuffer){if(te)throw new Error("target.depthTexture not supported in Cube render targets");const me=L.texture.mipmaps;me&&me.length>0?Re(T.__webglFramebuffer[0],L):Re(T.__webglFramebuffer,L)}else if(te){T.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(a.bindFramebuffer(l.FRAMEBUFFER,T.__webglFramebuffer[me]),T.__webglDepthbuffer[me]===void 0)T.__webglDepthbuffer[me]=l.createRenderbuffer(),Pe(T.__webglDepthbuffer[me],L,!1);else{const ye=L.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,ue=T.__webglDepthbuffer[me];l.bindRenderbuffer(l.RENDERBUFFER,ue),l.framebufferRenderbuffer(l.FRAMEBUFFER,ye,l.RENDERBUFFER,ue)}}else{const me=L.texture.mipmaps;if(me&&me.length>0?a.bindFramebuffer(l.FRAMEBUFFER,T.__webglFramebuffer[0]):a.bindFramebuffer(l.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=l.createRenderbuffer(),Pe(T.__webglDepthbuffer,L,!1);else{const ye=L.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,ue=T.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,ue),l.framebufferRenderbuffer(l.FRAMEBUFFER,ye,l.RENDERBUFFER,ue)}}a.bindFramebuffer(l.FRAMEBUFFER,null)}function Ge(L,T,te){const me=r.get(L);T!==void 0&&be(me.__webglFramebuffer,L,L.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),te!==void 0&&Me(L)}function lt(L){const T=L.texture,te=r.get(L),me=r.get(T);L.addEventListener("dispose",I);const ye=L.textures,ue=L.isWebGLCubeRenderTarget===!0,Ve=ye.length>1;if(Ve||(me.__webglTexture===void 0&&(me.__webglTexture=l.createTexture()),me.__version=T.version,d.memory.textures++),ue){te.__webglFramebuffer=[];for(let Ue=0;Ue<6;Ue++)if(T.mipmaps&&T.mipmaps.length>0){te.__webglFramebuffer[Ue]=[];for(let Ke=0;Ke<T.mipmaps.length;Ke++)te.__webglFramebuffer[Ue][Ke]=l.createFramebuffer()}else te.__webglFramebuffer[Ue]=l.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){te.__webglFramebuffer=[];for(let Ue=0;Ue<T.mipmaps.length;Ue++)te.__webglFramebuffer[Ue]=l.createFramebuffer()}else te.__webglFramebuffer=l.createFramebuffer();if(Ve)for(let Ue=0,Ke=ye.length;Ue<Ke;Ue++){const Ye=r.get(ye[Ue]);Ye.__webglTexture===void 0&&(Ye.__webglTexture=l.createTexture(),d.memory.textures++)}if(L.samples>0&&Be(L)===!1){te.__webglMultisampledFramebuffer=l.createFramebuffer(),te.__webglColorRenderbuffer=[],a.bindFramebuffer(l.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let Ue=0;Ue<ye.length;Ue++){const Ke=ye[Ue];te.__webglColorRenderbuffer[Ue]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,te.__webglColorRenderbuffer[Ue]);const Ye=f.convert(Ke.format,Ke.colorSpace),Se=f.convert(Ke.type),Ce=U(Ke.internalFormat,Ye,Se,Ke.colorSpace,L.isXRRenderTarget===!0),tt=et(L);l.renderbufferStorageMultisample(l.RENDERBUFFER,tt,Ce,L.width,L.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+Ue,l.RENDERBUFFER,te.__webglColorRenderbuffer[Ue])}l.bindRenderbuffer(l.RENDERBUFFER,null),L.depthBuffer&&(te.__webglDepthRenderbuffer=l.createRenderbuffer(),Pe(te.__webglDepthRenderbuffer,L,!0)),a.bindFramebuffer(l.FRAMEBUFFER,null)}}if(ue){a.bindTexture(l.TEXTURE_CUBE_MAP,me.__webglTexture),ft(l.TEXTURE_CUBE_MAP,T);for(let Ue=0;Ue<6;Ue++)if(T.mipmaps&&T.mipmaps.length>0)for(let Ke=0;Ke<T.mipmaps.length;Ke++)be(te.__webglFramebuffer[Ue][Ke],L,T,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Ke);else be(te.__webglFramebuffer[Ue],L,T,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0);b(T)&&S(l.TEXTURE_CUBE_MAP),a.unbindTexture()}else if(Ve){for(let Ue=0,Ke=ye.length;Ue<Ke;Ue++){const Ye=ye[Ue],Se=r.get(Ye);let Ce=l.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Ce=L.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),a.bindTexture(Ce,Se.__webglTexture),ft(Ce,Ye),be(te.__webglFramebuffer,L,Ye,l.COLOR_ATTACHMENT0+Ue,Ce,0),b(Ye)&&S(Ce)}a.unbindTexture()}else{let Ue=l.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Ue=L.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),a.bindTexture(Ue,me.__webglTexture),ft(Ue,T),T.mipmaps&&T.mipmaps.length>0)for(let Ke=0;Ke<T.mipmaps.length;Ke++)be(te.__webglFramebuffer[Ke],L,T,l.COLOR_ATTACHMENT0,Ue,Ke);else be(te.__webglFramebuffer,L,T,l.COLOR_ATTACHMENT0,Ue,0);b(T)&&S(Ue),a.unbindTexture()}L.depthBuffer&&Me(L)}function jt(L){const T=L.textures;for(let te=0,me=T.length;te<me;te++){const ye=T[te];if(b(ye)){const ue=N(L),Ve=r.get(ye).__webglTexture;a.bindTexture(ue,Ve),S(ue),a.unbindTexture()}}}const H=[],ot=[];function Je(L){if(L.samples>0){if(Be(L)===!1){const T=L.textures,te=L.width,me=L.height;let ye=l.COLOR_BUFFER_BIT;const ue=L.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,Ve=r.get(L),Ue=T.length>1;if(Ue)for(let Ye=0;Ye<T.length;Ye++)a.bindFramebuffer(l.FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+Ye,l.RENDERBUFFER,null),a.bindFramebuffer(l.FRAMEBUFFER,Ve.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+Ye,l.TEXTURE_2D,null,0);a.bindFramebuffer(l.READ_FRAMEBUFFER,Ve.__webglMultisampledFramebuffer);const Ke=L.texture.mipmaps;Ke&&Ke.length>0?a.bindFramebuffer(l.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer[0]):a.bindFramebuffer(l.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer);for(let Ye=0;Ye<T.length;Ye++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ye|=l.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ye|=l.STENCIL_BUFFER_BIT)),Ue){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,Ve.__webglColorRenderbuffer[Ye]);const Se=r.get(T[Ye]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,Se,0)}l.blitFramebuffer(0,0,te,me,0,0,te,me,ye,l.NEAREST),v===!0&&(H.length=0,ot.length=0,H.push(l.COLOR_ATTACHMENT0+Ye),L.depthBuffer&&L.resolveDepthBuffer===!1&&(H.push(ue),ot.push(ue),l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,ot)),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,H))}if(a.bindFramebuffer(l.READ_FRAMEBUFFER,null),a.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),Ue)for(let Ye=0;Ye<T.length;Ye++){a.bindFramebuffer(l.FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+Ye,l.RENDERBUFFER,Ve.__webglColorRenderbuffer[Ye]);const Se=r.get(T[Ye]).__webglTexture;a.bindFramebuffer(l.FRAMEBUFFER,Ve.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+Ye,l.TEXTURE_2D,Se,0)}a.bindFramebuffer(l.DRAW_FRAMEBUFFER,Ve.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&v){const T=L.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[T])}}}function et(L){return Math.min(c.maxSamples,L.samples)}function Be(L){const T=r.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Bt(L){const T=d.render.frame;y.get(L)!==T&&(y.set(L,T),L.update())}function qe(L,T){const te=L.colorSpace,me=L.format,ye=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||te!==Jr&&te!==os&&(Ot.getTransfer(te)===Xt?(me!==Ui||ye!==Ta)&&pt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):rn("WebGLTextures: Unsupported texture color space:",te)),T}function st(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(x.width=L.naturalWidth||L.width,x.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(x.width=L.displayWidth,x.height=L.displayHeight):(x.width=L.width,x.height=L.height),x}this.allocateTextureUnit=ce,this.resetTextureUnits=ne,this.setTexture2D=fe,this.setTexture2DArray=Z,this.setTexture3D=re,this.setTextureCube=Q,this.rebindTextures=Ge,this.setupRenderTarget=lt,this.updateRenderTargetMipmap=jt,this.updateMultisampleRenderTarget=Je,this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=be,this.useMultisampledRTT=Be}function SA(l,t){function a(r,c=os){let f;const d=Ot.getTransfer(c);if(r===Ta)return l.UNSIGNED_BYTE;if(r===Ep)return l.UNSIGNED_SHORT_4_4_4_4;if(r===Tp)return l.UNSIGNED_SHORT_5_5_5_1;if(r===$v)return l.UNSIGNED_INT_5_9_9_9_REV;if(r===e_)return l.UNSIGNED_INT_10F_11F_11F_REV;if(r===Qv)return l.BYTE;if(r===Jv)return l.SHORT;if(r===so)return l.UNSIGNED_SHORT;if(r===Mp)return l.INT;if(r===qs)return l.UNSIGNED_INT;if(r===ba)return l.FLOAT;if(r===el)return l.HALF_FLOAT;if(r===t_)return l.ALPHA;if(r===n_)return l.RGB;if(r===Ui)return l.RGBA;if(r===lo)return l.DEPTH_COMPONENT;if(r===oo)return l.DEPTH_STENCIL;if(r===i_)return l.RED;if(r===Ap)return l.RED_INTEGER;if(r===Rp)return l.RG;if(r===Cp)return l.RG_INTEGER;if(r===wp)return l.RGBA_INTEGER;if(r===cu||r===uu||r===fu||r===du)if(d===Xt)if(f=t.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(r===cu)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===uu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===fu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===du)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=t.get("WEBGL_compressed_texture_s3tc"),f!==null){if(r===cu)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===uu)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===fu)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===du)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===kh||r===Xh||r===qh||r===Yh)if(f=t.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(r===kh)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Xh)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===qh)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Yh)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Wh||r===Zh||r===Kh)if(f=t.get("WEBGL_compressed_texture_etc"),f!==null){if(r===Wh||r===Zh)return d===Xt?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(r===Kh)return d===Xt?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Qh||r===Jh||r===$h||r===ep||r===tp||r===np||r===ip||r===ap||r===sp||r===rp||r===lp||r===op||r===cp||r===up)if(f=t.get("WEBGL_compressed_texture_astc"),f!==null){if(r===Qh)return d===Xt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Jh)return d===Xt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===$h)return d===Xt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===ep)return d===Xt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===tp)return d===Xt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===np)return d===Xt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===ip)return d===Xt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===ap)return d===Xt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===sp)return d===Xt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===rp)return d===Xt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===lp)return d===Xt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===op)return d===Xt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===cp)return d===Xt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===up)return d===Xt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===fp||r===dp||r===hp)if(f=t.get("EXT_texture_compression_bptc"),f!==null){if(r===fp)return d===Xt?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===dp)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===hp)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===pp||r===mp||r===xp||r===gp)if(f=t.get("EXT_texture_compression_rgtc"),f!==null){if(r===pp)return f.COMPRESSED_RED_RGTC1_EXT;if(r===mp)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===xp)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===gp)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ro?l.UNSIGNED_INT_24_8:l[r]!==void 0?l[r]:null}return{convert:a}}const bA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,MA=`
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

}`;class EA{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,a){if(this.texture===null){const r=new y_(t.texture);(t.depthNear!==a.depthNear||t.depthFar!==a.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(t){if(this.texture!==null&&this.mesh===null){const a=t.cameras[0].viewport,r=new Ra({vertexShader:bA,fragmentShader:MA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:a.z},depthHeight:{value:a.w}}});this.mesh=new Aa(new yu(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class TA extends tl{constructor(t,a){super();const r=this;let c=null,f=1,d=null,h="local-floor",v=1,x=null,y=null,p=null,_=null,M=null,A=null;const w=typeof XRWebGLBinding<"u",b=new EA,S={},N=a.getContextAttributes();let U=null,O=null;const G=[],P=[],I=new Ut;let X=null;const D=new yi;D.viewport=new ln;const C=new yi;C.viewport=new ln;const j=[D,C],ne=new jM;let ce=null,xe=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ie=G[$];return ie===void 0&&(ie=new Eh,G[$]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function($){let ie=G[$];return ie===void 0&&(ie=new Eh,G[$]=ie),ie.getGripSpace()},this.getHand=function($){let ie=G[$];return ie===void 0&&(ie=new Eh,G[$]=ie),ie.getHandSpace()};function fe($){const ie=P.indexOf($.inputSource);if(ie===-1)return;const be=G[ie];be!==void 0&&(be.update($.inputSource,$.frame,x||d),be.dispatchEvent({type:$.type,data:$.inputSource}))}function Z(){c.removeEventListener("select",fe),c.removeEventListener("selectstart",fe),c.removeEventListener("selectend",fe),c.removeEventListener("squeeze",fe),c.removeEventListener("squeezestart",fe),c.removeEventListener("squeezeend",fe),c.removeEventListener("end",Z),c.removeEventListener("inputsourceschange",re);for(let $=0;$<G.length;$++){const ie=P[$];ie!==null&&(P[$]=null,G[$].disconnect(ie))}ce=null,xe=null,b.reset();for(const $ in S)delete S[$];t.setRenderTarget(U),M=null,_=null,p=null,c=null,O=null,de.stop(),r.isPresenting=!1,t.setPixelRatio(X),t.setSize(I.width,I.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){f=$,r.isPresenting===!0&&pt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){h=$,r.isPresenting===!0&&pt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return x||d},this.setReferenceSpace=function($){x=$},this.getBaseLayer=function(){return _!==null?_:M},this.getBinding=function(){return p===null&&w&&(p=new XRWebGLBinding(c,a)),p},this.getFrame=function(){return A},this.getSession=function(){return c},this.setSession=async function($){if(c=$,c!==null){if(U=t.getRenderTarget(),c.addEventListener("select",fe),c.addEventListener("selectstart",fe),c.addEventListener("selectend",fe),c.addEventListener("squeeze",fe),c.addEventListener("squeezestart",fe),c.addEventListener("squeezeend",fe),c.addEventListener("end",Z),c.addEventListener("inputsourceschange",re),N.xrCompatible!==!0&&await a.makeXRCompatible(),X=t.getPixelRatio(),t.getSize(I),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,Pe=null,Re=null;N.depth&&(Re=N.stencil?a.DEPTH24_STENCIL8:a.DEPTH_COMPONENT24,be=N.stencil?oo:lo,Pe=N.stencil?ro:qs);const Me={colorFormat:a.RGBA8,depthFormat:Re,scaleFactor:f};p=this.getBinding(),_=p.createProjectionLayer(Me),c.updateRenderState({layers:[_]}),t.setPixelRatio(1),t.setSize(_.textureWidth,_.textureHeight,!1),O=new Ys(_.textureWidth,_.textureHeight,{format:Ui,type:Ta,depthTexture:new __(_.textureWidth,_.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:N.stencil,colorSpace:t.outputColorSpace,samples:N.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1})}else{const be={antialias:N.antialias,alpha:!0,depth:N.depth,stencil:N.stencil,framebufferScaleFactor:f};M=new XRWebGLLayer(c,a,be),c.updateRenderState({baseLayer:M}),t.setPixelRatio(1),t.setSize(M.framebufferWidth,M.framebufferHeight,!1),O=new Ys(M.framebufferWidth,M.framebufferHeight,{format:Ui,type:Ta,colorSpace:t.outputColorSpace,stencilBuffer:N.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1})}O.isXRRenderTarget=!0,this.setFoveation(v),x=null,d=await c.requestReferenceSpace(h),de.setContext(c),de.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(c!==null)return c.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function re($){for(let ie=0;ie<$.removed.length;ie++){const be=$.removed[ie],Pe=P.indexOf(be);Pe>=0&&(P[Pe]=null,G[Pe].disconnect(be))}for(let ie=0;ie<$.added.length;ie++){const be=$.added[ie];let Pe=P.indexOf(be);if(Pe===-1){for(let Me=0;Me<G.length;Me++)if(Me>=P.length){P.push(be),Pe=Me;break}else if(P[Me]===null){P[Me]=be,Pe=Me;break}if(Pe===-1)break}const Re=G[Pe];Re&&Re.connect(be)}}const Q=new oe,ve=new oe;function _e($,ie,be){Q.setFromMatrixPosition(ie.matrixWorld),ve.setFromMatrixPosition(be.matrixWorld);const Pe=Q.distanceTo(ve),Re=ie.projectionMatrix.elements,Me=be.projectionMatrix.elements,Ge=Re[14]/(Re[10]-1),lt=Re[14]/(Re[10]+1),jt=(Re[9]+1)/Re[5],H=(Re[9]-1)/Re[5],ot=(Re[8]-1)/Re[0],Je=(Me[8]+1)/Me[0],et=Ge*ot,Be=Ge*Je,Bt=Pe/(-ot+Je),qe=Bt*-ot;if(ie.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(qe),$.translateZ(Bt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Re[10]===-1)$.projectionMatrix.copy(ie.projectionMatrix),$.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{const st=Ge+Bt,L=lt+Bt,T=et-qe,te=Be+(Pe-qe),me=jt*lt/L*st,ye=H*lt/L*st;$.projectionMatrix.makePerspective(T,te,me,ye,st,L),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function Xe($,ie){ie===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ie.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(c===null)return;let ie=$.near,be=$.far;b.texture!==null&&(b.depthNear>0&&(ie=b.depthNear),b.depthFar>0&&(be=b.depthFar)),ne.near=C.near=D.near=ie,ne.far=C.far=D.far=be,(ce!==ne.near||xe!==ne.far)&&(c.updateRenderState({depthNear:ne.near,depthFar:ne.far}),ce=ne.near,xe=ne.far),ne.layers.mask=$.layers.mask|6,D.layers.mask=ne.layers.mask&3,C.layers.mask=ne.layers.mask&5;const Pe=$.parent,Re=ne.cameras;Xe(ne,Pe);for(let Me=0;Me<Re.length;Me++)Xe(Re[Me],Pe);Re.length===2?_e(ne,D,C):ne.projectionMatrix.copy(D.projectionMatrix),ft($,ne,Pe)};function ft($,ie,be){be===null?$.matrix.copy(ie.matrixWorld):($.matrix.copy(be.matrixWorld),$.matrix.invert(),$.matrix.multiply(ie.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ie.projectionMatrix),$.projectionMatrixInverse.copy(ie.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=vp*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return ne},this.getFoveation=function(){if(!(_===null&&M===null))return v},this.setFoveation=function($){v=$,_!==null&&(_.fixedFoveation=$),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=$)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(ne)},this.getCameraTexture=function($){return S[$]};let Mt=null;function B($,ie){if(y=ie.getViewerPose(x||d),A=ie,y!==null){const be=y.views;M!==null&&(t.setRenderTargetFramebuffer(O,M.framebuffer),t.setRenderTarget(O));let Pe=!1;be.length!==ne.cameras.length&&(ne.cameras.length=0,Pe=!0);for(let lt=0;lt<be.length;lt++){const jt=be[lt];let H=null;if(M!==null)H=M.getViewport(jt);else{const Je=p.getViewSubImage(_,jt);H=Je.viewport,lt===0&&(t.setRenderTargetTextures(O,Je.colorTexture,Je.depthStencilTexture),t.setRenderTarget(O))}let ot=j[lt];ot===void 0&&(ot=new yi,ot.layers.enable(lt),ot.viewport=new ln,j[lt]=ot),ot.matrix.fromArray(jt.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(jt.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(H.x,H.y,H.width,H.height),lt===0&&(ne.matrix.copy(ot.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale)),Pe===!0&&ne.cameras.push(ot)}const Re=c.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&c.depthUsage=="gpu-optimized"&&w){p=r.getBinding();const lt=p.getDepthInformation(be[0]);lt&&lt.isValid&&lt.texture&&b.init(lt,c.renderState)}if(Re&&Re.includes("camera-access")&&w){t.state.unbindTexture(),p=r.getBinding();for(let lt=0;lt<be.length;lt++){const jt=be[lt].camera;if(jt){let H=S[jt];H||(H=new y_,S[jt]=H);const ot=p.getCameraImage(jt);H.sourceTexture=ot}}}}for(let be=0;be<G.length;be++){const Pe=P[be],Re=G[be];Pe!==null&&Re!==void 0&&Re.update(Pe,ie,x||d)}Mt&&Mt($,ie),ie.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:ie}),A=null}const de=new S_;de.setAnimationLoop(B),this.setAnimationLoop=function($){Mt=$},this.dispose=function(){}}}const Gs=new Ki,AA=new pn;function RA(l,t){function a(b,S){b.matrixAutoUpdate===!0&&b.updateMatrix(),S.value.copy(b.matrix)}function r(b,S){S.color.getRGB(b.fogColor.value,p_(l)),S.isFog?(b.fogNear.value=S.near,b.fogFar.value=S.far):S.isFogExp2&&(b.fogDensity.value=S.density)}function c(b,S,N,U,O){S.isMeshBasicMaterial||S.isMeshLambertMaterial?f(b,S):S.isMeshToonMaterial?(f(b,S),p(b,S)):S.isMeshPhongMaterial?(f(b,S),y(b,S)):S.isMeshStandardMaterial?(f(b,S),_(b,S),S.isMeshPhysicalMaterial&&M(b,S,O)):S.isMeshMatcapMaterial?(f(b,S),A(b,S)):S.isMeshDepthMaterial?f(b,S):S.isMeshDistanceMaterial?(f(b,S),w(b,S)):S.isMeshNormalMaterial?f(b,S):S.isLineBasicMaterial?(d(b,S),S.isLineDashedMaterial&&h(b,S)):S.isPointsMaterial?v(b,S,N,U):S.isSpriteMaterial?x(b,S):S.isShadowMaterial?(b.color.value.copy(S.color),b.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function f(b,S){b.opacity.value=S.opacity,S.color&&b.diffuse.value.copy(S.color),S.emissive&&b.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(b.map.value=S.map,a(S.map,b.mapTransform)),S.alphaMap&&(b.alphaMap.value=S.alphaMap,a(S.alphaMap,b.alphaMapTransform)),S.bumpMap&&(b.bumpMap.value=S.bumpMap,a(S.bumpMap,b.bumpMapTransform),b.bumpScale.value=S.bumpScale,S.side===Zn&&(b.bumpScale.value*=-1)),S.normalMap&&(b.normalMap.value=S.normalMap,a(S.normalMap,b.normalMapTransform),b.normalScale.value.copy(S.normalScale),S.side===Zn&&b.normalScale.value.negate()),S.displacementMap&&(b.displacementMap.value=S.displacementMap,a(S.displacementMap,b.displacementMapTransform),b.displacementScale.value=S.displacementScale,b.displacementBias.value=S.displacementBias),S.emissiveMap&&(b.emissiveMap.value=S.emissiveMap,a(S.emissiveMap,b.emissiveMapTransform)),S.specularMap&&(b.specularMap.value=S.specularMap,a(S.specularMap,b.specularMapTransform)),S.alphaTest>0&&(b.alphaTest.value=S.alphaTest);const N=t.get(S),U=N.envMap,O=N.envMapRotation;U&&(b.envMap.value=U,Gs.copy(O),Gs.x*=-1,Gs.y*=-1,Gs.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(Gs.y*=-1,Gs.z*=-1),b.envMapRotation.value.setFromMatrix4(AA.makeRotationFromEuler(Gs)),b.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,b.reflectivity.value=S.reflectivity,b.ior.value=S.ior,b.refractionRatio.value=S.refractionRatio),S.lightMap&&(b.lightMap.value=S.lightMap,b.lightMapIntensity.value=S.lightMapIntensity,a(S.lightMap,b.lightMapTransform)),S.aoMap&&(b.aoMap.value=S.aoMap,b.aoMapIntensity.value=S.aoMapIntensity,a(S.aoMap,b.aoMapTransform))}function d(b,S){b.diffuse.value.copy(S.color),b.opacity.value=S.opacity,S.map&&(b.map.value=S.map,a(S.map,b.mapTransform))}function h(b,S){b.dashSize.value=S.dashSize,b.totalSize.value=S.dashSize+S.gapSize,b.scale.value=S.scale}function v(b,S,N,U){b.diffuse.value.copy(S.color),b.opacity.value=S.opacity,b.size.value=S.size*N,b.scale.value=U*.5,S.map&&(b.map.value=S.map,a(S.map,b.uvTransform)),S.alphaMap&&(b.alphaMap.value=S.alphaMap,a(S.alphaMap,b.alphaMapTransform)),S.alphaTest>0&&(b.alphaTest.value=S.alphaTest)}function x(b,S){b.diffuse.value.copy(S.color),b.opacity.value=S.opacity,b.rotation.value=S.rotation,S.map&&(b.map.value=S.map,a(S.map,b.mapTransform)),S.alphaMap&&(b.alphaMap.value=S.alphaMap,a(S.alphaMap,b.alphaMapTransform)),S.alphaTest>0&&(b.alphaTest.value=S.alphaTest)}function y(b,S){b.specular.value.copy(S.specular),b.shininess.value=Math.max(S.shininess,1e-4)}function p(b,S){S.gradientMap&&(b.gradientMap.value=S.gradientMap)}function _(b,S){b.metalness.value=S.metalness,S.metalnessMap&&(b.metalnessMap.value=S.metalnessMap,a(S.metalnessMap,b.metalnessMapTransform)),b.roughness.value=S.roughness,S.roughnessMap&&(b.roughnessMap.value=S.roughnessMap,a(S.roughnessMap,b.roughnessMapTransform)),S.envMap&&(b.envMapIntensity.value=S.envMapIntensity)}function M(b,S,N){b.ior.value=S.ior,S.sheen>0&&(b.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),b.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(b.sheenColorMap.value=S.sheenColorMap,a(S.sheenColorMap,b.sheenColorMapTransform)),S.sheenRoughnessMap&&(b.sheenRoughnessMap.value=S.sheenRoughnessMap,a(S.sheenRoughnessMap,b.sheenRoughnessMapTransform))),S.clearcoat>0&&(b.clearcoat.value=S.clearcoat,b.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(b.clearcoatMap.value=S.clearcoatMap,a(S.clearcoatMap,b.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(b.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,a(S.clearcoatRoughnessMap,b.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(b.clearcoatNormalMap.value=S.clearcoatNormalMap,a(S.clearcoatNormalMap,b.clearcoatNormalMapTransform),b.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===Zn&&b.clearcoatNormalScale.value.negate())),S.dispersion>0&&(b.dispersion.value=S.dispersion),S.iridescence>0&&(b.iridescence.value=S.iridescence,b.iridescenceIOR.value=S.iridescenceIOR,b.iridescenceThicknessMinimum.value=S.iridescenceThicknessRange[0],b.iridescenceThicknessMaximum.value=S.iridescenceThicknessRange[1],S.iridescenceMap&&(b.iridescenceMap.value=S.iridescenceMap,a(S.iridescenceMap,b.iridescenceMapTransform)),S.iridescenceThicknessMap&&(b.iridescenceThicknessMap.value=S.iridescenceThicknessMap,a(S.iridescenceThicknessMap,b.iridescenceThicknessMapTransform))),S.transmission>0&&(b.transmission.value=S.transmission,b.transmissionSamplerMap.value=N.texture,b.transmissionSamplerSize.value.set(N.width,N.height),S.transmissionMap&&(b.transmissionMap.value=S.transmissionMap,a(S.transmissionMap,b.transmissionMapTransform)),b.thickness.value=S.thickness,S.thicknessMap&&(b.thicknessMap.value=S.thicknessMap,a(S.thicknessMap,b.thicknessMapTransform)),b.attenuationDistance.value=S.attenuationDistance,b.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(b.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(b.anisotropyMap.value=S.anisotropyMap,a(S.anisotropyMap,b.anisotropyMapTransform))),b.specularIntensity.value=S.specularIntensity,b.specularColor.value.copy(S.specularColor),S.specularColorMap&&(b.specularColorMap.value=S.specularColorMap,a(S.specularColorMap,b.specularColorMapTransform)),S.specularIntensityMap&&(b.specularIntensityMap.value=S.specularIntensityMap,a(S.specularIntensityMap,b.specularIntensityMapTransform))}function A(b,S){S.matcap&&(b.matcap.value=S.matcap)}function w(b,S){const N=t.get(S).light;b.referencePosition.value.setFromMatrixPosition(N.matrixWorld),b.nearDistance.value=N.shadow.camera.near,b.farDistance.value=N.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:c}}function CA(l,t,a,r){let c={},f={},d=[];const h=l.getParameter(l.MAX_UNIFORM_BUFFER_BINDINGS);function v(N,U){const O=U.program;r.uniformBlockBinding(N,O)}function x(N,U){let O=c[N.id];O===void 0&&(A(N),O=y(N),c[N.id]=O,N.addEventListener("dispose",b));const G=U.program;r.updateUBOMapping(N,G);const P=t.render.frame;f[N.id]!==P&&(_(N),f[N.id]=P)}function y(N){const U=p();N.__bindingPointIndex=U;const O=l.createBuffer(),G=N.__size,P=N.usage;return l.bindBuffer(l.UNIFORM_BUFFER,O),l.bufferData(l.UNIFORM_BUFFER,G,P),l.bindBuffer(l.UNIFORM_BUFFER,null),l.bindBufferBase(l.UNIFORM_BUFFER,U,O),O}function p(){for(let N=0;N<h;N++)if(d.indexOf(N)===-1)return d.push(N),N;return rn("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(N){const U=c[N.id],O=N.uniforms,G=N.__cache;l.bindBuffer(l.UNIFORM_BUFFER,U);for(let P=0,I=O.length;P<I;P++){const X=Array.isArray(O[P])?O[P]:[O[P]];for(let D=0,C=X.length;D<C;D++){const j=X[D];if(M(j,P,D,G)===!0){const ne=j.__offset,ce=Array.isArray(j.value)?j.value:[j.value];let xe=0;for(let fe=0;fe<ce.length;fe++){const Z=ce[fe],re=w(Z);typeof Z=="number"||typeof Z=="boolean"?(j.__data[0]=Z,l.bufferSubData(l.UNIFORM_BUFFER,ne+xe,j.__data)):Z.isMatrix3?(j.__data[0]=Z.elements[0],j.__data[1]=Z.elements[1],j.__data[2]=Z.elements[2],j.__data[3]=0,j.__data[4]=Z.elements[3],j.__data[5]=Z.elements[4],j.__data[6]=Z.elements[5],j.__data[7]=0,j.__data[8]=Z.elements[6],j.__data[9]=Z.elements[7],j.__data[10]=Z.elements[8],j.__data[11]=0):(Z.toArray(j.__data,xe),xe+=re.storage/Float32Array.BYTES_PER_ELEMENT)}l.bufferSubData(l.UNIFORM_BUFFER,ne,j.__data)}}}l.bindBuffer(l.UNIFORM_BUFFER,null)}function M(N,U,O,G){const P=N.value,I=U+"_"+O;if(G[I]===void 0)return typeof P=="number"||typeof P=="boolean"?G[I]=P:G[I]=P.clone(),!0;{const X=G[I];if(typeof P=="number"||typeof P=="boolean"){if(X!==P)return G[I]=P,!0}else if(X.equals(P)===!1)return X.copy(P),!0}return!1}function A(N){const U=N.uniforms;let O=0;const G=16;for(let I=0,X=U.length;I<X;I++){const D=Array.isArray(U[I])?U[I]:[U[I]];for(let C=0,j=D.length;C<j;C++){const ne=D[C],ce=Array.isArray(ne.value)?ne.value:[ne.value];for(let xe=0,fe=ce.length;xe<fe;xe++){const Z=ce[xe],re=w(Z),Q=O%G,ve=Q%re.boundary,_e=Q+ve;O+=ve,_e!==0&&G-_e<re.storage&&(O+=G-_e),ne.__data=new Float32Array(re.storage/Float32Array.BYTES_PER_ELEMENT),ne.__offset=O,O+=re.storage}}}const P=O%G;return P>0&&(O+=G-P),N.__size=O,N.__cache={},this}function w(N){const U={boundary:0,storage:0};return typeof N=="number"||typeof N=="boolean"?(U.boundary=4,U.storage=4):N.isVector2?(U.boundary=8,U.storage=8):N.isVector3||N.isColor?(U.boundary=16,U.storage=12):N.isVector4?(U.boundary=16,U.storage=16):N.isMatrix3?(U.boundary=48,U.storage=48):N.isMatrix4?(U.boundary=64,U.storage=64):N.isTexture?pt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):pt("WebGLRenderer: Unsupported uniform value type.",N),U}function b(N){const U=N.target;U.removeEventListener("dispose",b);const O=d.indexOf(U.__bindingPointIndex);d.splice(O,1),l.deleteBuffer(c[U.id]),delete c[U.id],delete f[U.id]}function S(){for(const N in c)l.deleteBuffer(c[N]);d=[],c={},f={}}return{bind:v,update:x,dispose:S}}const wA=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]);let va=null;function NA(){return va===null&&(va=new LM(wA,32,32,Rp,el),va.minFilter=Si,va.magFilter=Si,va.wrapS=Sa,va.wrapT=Sa,va.generateMipmaps=!1,va.needsUpdate=!0),va}class DA{constructor(t={}){const{canvas:a=sM(),context:r=null,depth:c=!0,stencil:f=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:v=!0,preserveDrawingBuffer:x=!1,powerPreference:y="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:_=!1}=t;this.isWebGLRenderer=!0;let M;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=r.getContextAttributes().alpha}else M=d;const A=new Set([wp,Cp,Ap]),w=new Set([Ta,qs,so,ro,Ep,Tp]),b=new Uint32Array(4),S=new Int32Array(4);let N=null,U=null;const O=[],G=[];this.domElement=a,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=us,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const P=this;let I=!1;this._outputColorSpace=_i;let X=0,D=0,C=null,j=-1,ne=null;const ce=new ln,xe=new ln;let fe=null;const Z=new Dt(0);let re=0,Q=a.width,ve=a.height,_e=1,Xe=null,ft=null;const Mt=new ln(0,0,Q,ve),B=new ln(0,0,Q,ve);let de=!1;const $=new g_;let ie=!1,be=!1;const Pe=new pn,Re=new oe,Me=new ln,Ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let lt=!1;function jt(){return C===null?_e:1}let H=r;function ot(R,W){return a.getContext(R,W)}try{const R={alpha:!0,depth:c,stencil:f,antialias:h,premultipliedAlpha:v,preserveDrawingBuffer:x,powerPreference:y,failIfMajorPerformanceCaveat:p};if("setAttribute"in a&&a.setAttribute("data-engine",`three.js r${bp}`),a.addEventListener("webglcontextlost",Ee,!1),a.addEventListener("webglcontextrestored",ge,!1),a.addEventListener("webglcontextcreationerror",je,!1),H===null){const W="webgl2";if(H=ot(W,R),H===null)throw ot(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw R("WebGLRenderer: "+R.message),R}let Je,et,Be,Bt,qe,st,L,T,te,me,ye,ue,Ve,Ue,Ke,Ye,Se,Ce,tt,$e,Fe,rt,F,Le;function we(){Je=new F1(H),Je.init(),rt=new SA(H,Je),et=new N1(H,Je,t,rt),Be=new _A(H,Je),et.reversedDepthBuffer&&_&&Be.buffers.depth.setReversed(!0),Bt=new V1(H),qe=new rA,st=new yA(H,Je,Be,qe,et,rt,Bt),L=new U1(P),T=new B1(P),te=new qM(H),F=new C1(H,te),me=new H1(H,te,Bt,F),ye=new k1(H,me,te,Bt),tt=new j1(H,et,st),Ye=new D1(qe),ue=new sA(P,L,T,Je,et,F,Ye),Ve=new RA(P,qe),Ue=new oA,Ke=new pA(Je),Ce=new R1(P,L,T,Be,ye,M,v),Se=new gA(P,ye,et),Le=new CA(H,Bt,et,Be),$e=new w1(H,Je,Bt),Fe=new G1(H,Je,Bt),Bt.programs=ue.programs,P.capabilities=et,P.extensions=Je,P.properties=qe,P.renderLists=Ue,P.shadowMap=Se,P.state=Be,P.info=Bt}we();const Ne=new TA(P,H);this.xr=Ne,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const R=Je.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Je.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(R){R!==void 0&&(_e=R,this.setSize(Q,ve,!1))},this.getSize=function(R){return R.set(Q,ve)},this.setSize=function(R,W,se=!0){if(Ne.isPresenting){pt("WebGLRenderer: Can't change size while VR device is presenting.");return}Q=R,ve=W,a.width=Math.floor(R*_e),a.height=Math.floor(W*_e),se===!0&&(a.style.width=R+"px",a.style.height=W+"px"),this.setViewport(0,0,R,W)},this.getDrawingBufferSize=function(R){return R.set(Q*_e,ve*_e).floor()},this.setDrawingBufferSize=function(R,W,se){Q=R,ve=W,_e=se,a.width=Math.floor(R*se),a.height=Math.floor(W*se),this.setViewport(0,0,R,W)},this.getCurrentViewport=function(R){return R.copy(ce)},this.getViewport=function(R){return R.copy(Mt)},this.setViewport=function(R,W,se,le){R.isVector4?Mt.set(R.x,R.y,R.z,R.w):Mt.set(R,W,se,le),Be.viewport(ce.copy(Mt).multiplyScalar(_e).round())},this.getScissor=function(R){return R.copy(B)},this.setScissor=function(R,W,se,le){R.isVector4?B.set(R.x,R.y,R.z,R.w):B.set(R,W,se,le),Be.scissor(xe.copy(B).multiplyScalar(_e).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(R){Be.setScissorTest(de=R)},this.setOpaqueSort=function(R){Xe=R},this.setTransparentSort=function(R){ft=R},this.getClearColor=function(R){return R.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor(...arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha(...arguments)},this.clear=function(R=!0,W=!0,se=!0){let le=0;if(R){let K=!1;if(C!==null){const Te=C.texture.format;K=A.has(Te)}if(K){const Te=C.texture.type,Ae=w.has(Te),Oe=Ce.getClearColor(),Ie=Ce.getClearAlpha(),nt=Oe.r,at=Oe.g,Qe=Oe.b;Ae?(b[0]=nt,b[1]=at,b[2]=Qe,b[3]=Ie,H.clearBufferuiv(H.COLOR,0,b)):(S[0]=nt,S[1]=at,S[2]=Qe,S[3]=Ie,H.clearBufferiv(H.COLOR,0,S))}else le|=H.COLOR_BUFFER_BIT}W&&(le|=H.DEPTH_BUFFER_BIT),se&&(le|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){a.removeEventListener("webglcontextlost",Ee,!1),a.removeEventListener("webglcontextrestored",ge,!1),a.removeEventListener("webglcontextcreationerror",je,!1),Ce.dispose(),Ue.dispose(),Ke.dispose(),qe.dispose(),L.dispose(),T.dispose(),ye.dispose(),F.dispose(),Le.dispose(),ue.dispose(),Ne.dispose(),Ne.removeEventListener("sessionstart",mo),Ne.removeEventListener("sessionend",xo),Qi.stop()};function Ee(R){R.preventDefault(),nv("WebGLRenderer: Context Lost."),I=!0}function ge(){nv("WebGLRenderer: Context Restored."),I=!1;const R=Bt.autoReset,W=Se.enabled,se=Se.autoUpdate,le=Se.needsUpdate,K=Se.type;we(),Bt.autoReset=R,Se.enabled=W,Se.autoUpdate=se,Se.needsUpdate=le,Se.type=K}function je(R){rn("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ct(R){const W=R.target;W.removeEventListener("dispose",ct),qt(W)}function qt(R){Ct(R),qe.remove(R)}function Ct(R){const W=qe.get(R).programs;W!==void 0&&(W.forEach(function(se){ue.releaseProgram(se)}),R.isShaderMaterial&&ue.releaseShaderCache(R))}this.renderBufferDirect=function(R,W,se,le,K,Te){W===null&&(W=Ge);const Ae=K.isMesh&&K.matrixWorld.determinant()<0,Oe=vo(R,W,se,le,K);Be.setMaterial(le,Ae);let Ie=se.index,nt=1;if(le.wireframe===!0){if(Ie=me.getWireframeAttribute(se),Ie===void 0)return;nt=2}const at=se.drawRange,Qe=se.attributes.position;let vt=at.start*nt,wt=(at.start+at.count)*nt;Te!==null&&(vt=Math.max(vt,Te.start*nt),wt=Math.min(wt,(Te.start+Te.count)*nt)),Ie!==null?(vt=Math.max(vt,0),wt=Math.min(wt,Ie.count)):Qe!=null&&(vt=Math.max(vt,0),wt=Math.min(wt,Qe.count));const Yt=wt-vt;if(Yt<0||Yt===1/0)return;F.setup(K,le,Oe,se,Ie);let Wt,Rt=$e;if(Ie!==null&&(Wt=te.get(Ie),Rt=Fe,Rt.setIndex(Wt)),K.isMesh)le.wireframe===!0?(Be.setLineWidth(le.wireframeLinewidth*jt()),Rt.setMode(H.LINES)):Rt.setMode(H.TRIANGLES);else if(K.isLine){let We=le.linewidth;We===void 0&&(We=1),Be.setLineWidth(We*jt()),K.isLineSegments?Rt.setMode(H.LINES):K.isLineLoop?Rt.setMode(H.LINE_LOOP):Rt.setMode(H.LINE_STRIP)}else K.isPoints?Rt.setMode(H.POINTS):K.isSprite&&Rt.setMode(H.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)co("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Rt.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(Je.get("WEBGL_multi_draw"))Rt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const We=K._multiDrawStarts,Ft=K._multiDrawCounts,_t=K._multiDrawCount,Lt=Ie?te.get(Ie).bytesPerElement:1,Ji=qe.get(le).currentProgram.getUniforms();for(let Dn=0;Dn<_t;Dn++)Ji.setValue(H,"_gl_DrawID",Dn),Rt.render(We[Dn]/Lt,Ft[Dn])}else if(K.isInstancedMesh)Rt.renderInstances(vt,Yt,K.count);else if(se.isInstancedBufferGeometry){const We=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,Ft=Math.min(se.instanceCount,We);Rt.renderInstances(vt,Yt,Ft)}else Rt.render(vt,Yt)};function Jt(R,W,se){R.transparent===!0&&R.side===ya&&R.forceSinglePass===!1?(R.side=Zn,R.needsUpdate=!0,Pi(R,W,se),R.side=fs,R.needsUpdate=!0,Pi(R,W,se),R.side=ya):Pi(R,W,se)}this.compile=function(R,W,se=null){se===null&&(se=R),U=Ke.get(se),U.init(W),G.push(U),se.traverseVisible(function(K){K.isLight&&K.layers.test(W.layers)&&(U.pushLight(K),K.castShadow&&U.pushShadow(K))}),R!==se&&R.traverseVisible(function(K){K.isLight&&K.layers.test(W.layers)&&(U.pushLight(K),K.castShadow&&U.pushShadow(K))}),U.setupLights();const le=new Set;return R.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const Te=K.material;if(Te)if(Array.isArray(Te))for(let Ae=0;Ae<Te.length;Ae++){const Oe=Te[Ae];Jt(Oe,se,K),le.add(Oe)}else Jt(Te,se,K),le.add(Te)}),U=G.pop(),le},this.compileAsync=function(R,W,se=null){const le=this.compile(R,W,se);return new Promise(K=>{function Te(){if(le.forEach(function(Ae){qe.get(Ae).currentProgram.isReady()&&le.delete(Ae)}),le.size===0){K(R);return}setTimeout(Te,10)}Je.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let on=null;function Pn(R){on&&on(R)}function mo(){Qi.stop()}function xo(){Qi.start()}const Qi=new S_;Qi.setAnimationLoop(Pn),typeof self<"u"&&Qi.setContext(self),this.setAnimationLoop=function(R){on=R,Ne.setAnimationLoop(R),R===null?Qi.stop():Qi.start()},Ne.addEventListener("sessionstart",mo),Ne.addEventListener("sessionend",xo),this.render=function(R,W){if(W!==void 0&&W.isCamera!==!0){rn("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),Ne.enabled===!0&&Ne.isPresenting===!0&&(Ne.cameraAutoUpdate===!0&&Ne.updateCamera(W),W=Ne.getCamera()),R.isScene===!0&&R.onBeforeRender(P,R,W,C),U=Ke.get(R,G.length),U.init(W),G.push(U),Pe.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),$.setFromProjectionMatrix(Pe,Wi,W.reversedDepth),be=this.localClippingEnabled,ie=Ye.init(this.clippingPlanes,be),N=Ue.get(R,O.length),N.init(),O.push(N),Ne.enabled===!0&&Ne.isPresenting===!0){const Te=P.xr.getDepthSensingMesh();Te!==null&&Ca(Te,W,-1/0,P.sortObjects)}Ca(R,W,0,P.sortObjects),N.finish(),P.sortObjects===!0&&N.sort(Xe,ft),lt=Ne.enabled===!1||Ne.isPresenting===!1||Ne.hasDepthSensing()===!1,lt&&Ce.addToRenderList(N,R),this.info.render.frame++,ie===!0&&Ye.beginShadows();const se=U.state.shadowsArray;Se.render(se,R,W),ie===!0&&Ye.endShadows(),this.info.autoReset===!0&&this.info.reset();const le=N.opaque,K=N.transmissive;if(U.setupLights(),W.isArrayCamera){const Te=W.cameras;if(K.length>0)for(let Ae=0,Oe=Te.length;Ae<Oe;Ae++){const Ie=Te[Ae];hs(le,K,R,Ie)}lt&&Ce.render(R);for(let Ae=0,Oe=Te.length;Ae<Oe;Ae++){const Ie=Te[Ae];ds(N,R,Ie,Ie.viewport)}}else K.length>0&&hs(le,K,R,W),lt&&Ce.render(R),ds(N,R,W);C!==null&&D===0&&(st.updateMultisampleRenderTarget(C),st.updateRenderTargetMipmap(C)),R.isScene===!0&&R.onAfterRender(P,R,W),F.resetDefaultState(),j=-1,ne=null,G.pop(),G.length>0?(U=G[G.length-1],ie===!0&&Ye.setGlobalState(P.clippingPlanes,U.state.camera)):U=null,O.pop(),O.length>0?N=O[O.length-1]:N=null};function Ca(R,W,se,le){if(R.visible===!1)return;if(R.layers.test(W.layers)){if(R.isGroup)se=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(W);else if(R.isLight)U.pushLight(R),R.castShadow&&U.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||$.intersectsSprite(R)){le&&Me.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Pe);const Ae=ye.update(R),Oe=R.material;Oe.visible&&N.push(R,Ae,Oe,se,Me.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||$.intersectsObject(R))){const Ae=ye.update(R),Oe=R.material;if(le&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Me.copy(R.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),Me.copy(Ae.boundingSphere.center)),Me.applyMatrix4(R.matrixWorld).applyMatrix4(Pe)),Array.isArray(Oe)){const Ie=Ae.groups;for(let nt=0,at=Ie.length;nt<at;nt++){const Qe=Ie[nt],vt=Oe[Qe.materialIndex];vt&&vt.visible&&N.push(R,Ae,vt,se,Me.z,Qe)}}else Oe.visible&&N.push(R,Ae,Oe,se,Me.z,null)}}const Te=R.children;for(let Ae=0,Oe=Te.length;Ae<Oe;Ae++)Ca(Te[Ae],W,se,le)}function ds(R,W,se,le){const{opaque:K,transmissive:Te,transparent:Ae}=R;U.setupLightsView(se),ie===!0&&Ye.setGlobalState(P.clippingPlanes,se),le&&Be.viewport(ce.copy(le)),K.length>0&&oi(K,W,se),Te.length>0&&oi(Te,W,se),Ae.length>0&&oi(Ae,W,se),Be.buffers.depth.setTest(!0),Be.buffers.depth.setMask(!0),Be.buffers.color.setMask(!0),Be.setPolygonOffset(!1)}function hs(R,W,se,le){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;U.state.transmissionRenderTarget[le.id]===void 0&&(U.state.transmissionRenderTarget[le.id]=new Ys(1,1,{generateMipmaps:!0,type:Je.has("EXT_color_buffer_half_float")||Je.has("EXT_color_buffer_float")?el:Ta,minFilter:Xs,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ot.workingColorSpace}));const Te=U.state.transmissionRenderTarget[le.id],Ae=le.viewport||ce;Te.setSize(Ae.z*P.transmissionResolutionScale,Ae.w*P.transmissionResolutionScale);const Oe=P.getRenderTarget(),Ie=P.getActiveCubeFace(),nt=P.getActiveMipmapLevel();P.setRenderTarget(Te),P.getClearColor(Z),re=P.getClearAlpha(),re<1&&P.setClearColor(16777215,.5),P.clear(),lt&&Ce.render(se);const at=P.toneMapping;P.toneMapping=us;const Qe=le.viewport;if(le.viewport!==void 0&&(le.viewport=void 0),U.setupLightsView(le),ie===!0&&Ye.setGlobalState(P.clippingPlanes,le),oi(R,se,le),st.updateMultisampleRenderTarget(Te),st.updateRenderTargetMipmap(Te),Je.has("WEBGL_multisampled_render_to_texture")===!1){let vt=!1;for(let wt=0,Yt=W.length;wt<Yt;wt++){const Wt=W[wt],{object:Rt,geometry:We,material:Ft,group:_t}=Wt;if(Ft.side===ya&&Rt.layers.test(le.layers)){const Lt=Ft.side;Ft.side=Zn,Ft.needsUpdate=!0,ps(Rt,se,le,We,Ft,_t),Ft.side=Lt,Ft.needsUpdate=!0,vt=!0}}vt===!0&&(st.updateMultisampleRenderTarget(Te),st.updateRenderTargetMipmap(Te))}P.setRenderTarget(Oe,Ie,nt),P.setClearColor(Z,re),Qe!==void 0&&(le.viewport=Qe),P.toneMapping=at}function oi(R,W,se){const le=W.isScene===!0?W.overrideMaterial:null;for(let K=0,Te=R.length;K<Te;K++){const Ae=R[K],{object:Oe,geometry:Ie,group:nt}=Ae;let at=Ae.material;at.allowOverride===!0&&le!==null&&(at=le),Oe.layers.test(se.layers)&&ps(Oe,W,se,Ie,at,nt)}}function ps(R,W,se,le,K,Te){R.onBeforeRender(P,W,se,le,K,Te),R.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),K.onBeforeRender(P,W,se,le,R,Te),K.transparent===!0&&K.side===ya&&K.forceSinglePass===!1?(K.side=Zn,K.needsUpdate=!0,P.renderBufferDirect(se,W,le,K,R,Te),K.side=fs,K.needsUpdate=!0,P.renderBufferDirect(se,W,le,K,R,Te),K.side=ya):P.renderBufferDirect(se,W,le,K,R,Te),R.onAfterRender(P,W,se,le,K,Te)}function Pi(R,W,se){W.isScene!==!0&&(W=Ge);const le=qe.get(R),K=U.state.lights,Te=U.state.shadowsArray,Ae=K.state.version,Oe=ue.getParameters(R,K.state,Te,W,se),Ie=ue.getProgramCacheKey(Oe);let nt=le.programs;le.environment=R.isMeshStandardMaterial?W.environment:null,le.fog=W.fog,le.envMap=(R.isMeshStandardMaterial?T:L).get(R.envMap||le.environment),le.envMapRotation=le.environment!==null&&R.envMap===null?W.environmentRotation:R.envMapRotation,nt===void 0&&(R.addEventListener("dispose",ct),nt=new Map,le.programs=nt);let at=nt.get(Ie);if(at!==void 0){if(le.currentProgram===at&&le.lightsStateVersion===Ae)return go(R,Oe),at}else Oe.uniforms=ue.getUniforms(R),R.onBeforeCompile(Oe,P),at=ue.acquireProgram(Oe,Ie),nt.set(Ie,at),le.uniforms=Oe.uniforms;const Qe=le.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Qe.clippingPlanes=Ye.uniform),go(R,Oe),le.needsLights=ms(R),le.lightsStateVersion=Ae,le.needsLights&&(Qe.ambientLightColor.value=K.state.ambient,Qe.lightProbe.value=K.state.probe,Qe.directionalLights.value=K.state.directional,Qe.directionalLightShadows.value=K.state.directionalShadow,Qe.spotLights.value=K.state.spot,Qe.spotLightShadows.value=K.state.spotShadow,Qe.rectAreaLights.value=K.state.rectArea,Qe.ltc_1.value=K.state.rectAreaLTC1,Qe.ltc_2.value=K.state.rectAreaLTC2,Qe.pointLights.value=K.state.point,Qe.pointLightShadows.value=K.state.pointShadow,Qe.hemisphereLights.value=K.state.hemi,Qe.directionalShadowMap.value=K.state.directionalShadowMap,Qe.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Qe.spotShadowMap.value=K.state.spotShadowMap,Qe.spotLightMatrix.value=K.state.spotLightMatrix,Qe.spotLightMap.value=K.state.spotLightMap,Qe.pointShadowMap.value=K.state.pointShadowMap,Qe.pointShadowMatrix.value=K.state.pointShadowMatrix),le.currentProgram=at,le.uniformsList=null,at}function al(R){if(R.uniformsList===null){const W=R.currentProgram.getUniforms();R.uniformsList=hu.seqWithValue(W.seq,R.uniforms)}return R.uniformsList}function go(R,W){const se=qe.get(R);se.outputColorSpace=W.outputColorSpace,se.batching=W.batching,se.batchingColor=W.batchingColor,se.instancing=W.instancing,se.instancingColor=W.instancingColor,se.instancingMorph=W.instancingMorph,se.skinning=W.skinning,se.morphTargets=W.morphTargets,se.morphNormals=W.morphNormals,se.morphColors=W.morphColors,se.morphTargetsCount=W.morphTargetsCount,se.numClippingPlanes=W.numClippingPlanes,se.numIntersection=W.numClipIntersection,se.vertexAlphas=W.vertexAlphas,se.vertexTangents=W.vertexTangents,se.toneMapping=W.toneMapping}function vo(R,W,se,le,K){W.isScene!==!0&&(W=Ge),st.resetTextureUnits();const Te=W.fog,Ae=le.isMeshStandardMaterial?W.environment:null,Oe=C===null?P.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Jr,Ie=(le.isMeshStandardMaterial?T:L).get(le.envMap||Ae),nt=le.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,at=!!se.attributes.tangent&&(!!le.normalMap||le.anisotropy>0),Qe=!!se.morphAttributes.position,vt=!!se.morphAttributes.normal,wt=!!se.morphAttributes.color;let Yt=us;le.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Yt=P.toneMapping);const Wt=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,Rt=Wt!==void 0?Wt.length:0,We=qe.get(le),Ft=U.state.lights;if(ie===!0&&(be===!0||R!==ne)){const vn=R===ne&&le.id===j;Ye.setState(le,R,vn)}let _t=!1;le.version===We.__version?(We.needsLights&&We.lightsStateVersion!==Ft.state.version||We.outputColorSpace!==Oe||K.isBatchedMesh&&We.batching===!1||!K.isBatchedMesh&&We.batching===!0||K.isBatchedMesh&&We.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&We.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&We.instancing===!1||!K.isInstancedMesh&&We.instancing===!0||K.isSkinnedMesh&&We.skinning===!1||!K.isSkinnedMesh&&We.skinning===!0||K.isInstancedMesh&&We.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&We.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&We.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&We.instancingMorph===!1&&K.morphTexture!==null||We.envMap!==Ie||le.fog===!0&&We.fog!==Te||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==Ye.numPlanes||We.numIntersection!==Ye.numIntersection)||We.vertexAlphas!==nt||We.vertexTangents!==at||We.morphTargets!==Qe||We.morphNormals!==vt||We.morphColors!==wt||We.toneMapping!==Yt||We.morphTargetsCount!==Rt)&&(_t=!0):(_t=!0,We.__version=le.version);let Lt=We.currentProgram;_t===!0&&(Lt=Pi(le,W,K));let Ji=!1,Dn=!1,wa=!1;const Pt=Lt.getUniforms(),an=We.uniforms;if(Be.useProgram(Lt.program)&&(Ji=!0,Dn=!0,wa=!0),le.id!==j&&(j=le.id,Dn=!0),Ji||ne!==R){Be.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Pt.setValue(H,"projectionMatrix",R.projectionMatrix),Pt.setValue(H,"viewMatrix",R.matrixWorldInverse);const En=Pt.map.cameraPosition;En!==void 0&&En.setValue(H,Re.setFromMatrixPosition(R.matrixWorld)),et.logarithmicDepthBuffer&&Pt.setValue(H,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(le.isMeshPhongMaterial||le.isMeshToonMaterial||le.isMeshLambertMaterial||le.isMeshBasicMaterial||le.isMeshStandardMaterial||le.isShaderMaterial)&&Pt.setValue(H,"isOrthographic",R.isOrthographicCamera===!0),ne!==R&&(ne=R,Dn=!0,wa=!0)}if(K.isSkinnedMesh){Pt.setOptional(H,K,"bindMatrix"),Pt.setOptional(H,K,"bindMatrixInverse");const vn=K.skeleton;vn&&(vn.boneTexture===null&&vn.computeBoneTexture(),Pt.setValue(H,"boneTexture",vn.boneTexture,st))}K.isBatchedMesh&&(Pt.setOptional(H,K,"batchingTexture"),Pt.setValue(H,"batchingTexture",K._matricesTexture,st),Pt.setOptional(H,K,"batchingIdTexture"),Pt.setValue(H,"batchingIdTexture",K._indirectTexture,st),Pt.setOptional(H,K,"batchingColorTexture"),K._colorsTexture!==null&&Pt.setValue(H,"batchingColorTexture",K._colorsTexture,st));const Vn=se.morphAttributes;if((Vn.position!==void 0||Vn.normal!==void 0||Vn.color!==void 0)&&tt.update(K,se,Lt),(Dn||We.receiveShadow!==K.receiveShadow)&&(We.receiveShadow=K.receiveShadow,Pt.setValue(H,"receiveShadow",K.receiveShadow)),le.isMeshGouraudMaterial&&le.envMap!==null&&(an.envMap.value=Ie,an.flipEnvMap.value=Ie.isCubeTexture&&Ie.isRenderTargetTexture===!1?-1:1),le.isMeshStandardMaterial&&le.envMap===null&&W.environment!==null&&(an.envMapIntensity.value=W.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=NA()),Dn&&(Pt.setValue(H,"toneMappingExposure",P.toneMappingExposure),We.needsLights&&sl(an,wa),Te&&le.fog===!0&&Ve.refreshFogUniforms(an,Te),Ve.refreshMaterialUniforms(an,le,_e,ve,U.state.transmissionRenderTarget[R.id]),hu.upload(H,al(We),an,st)),le.isShaderMaterial&&le.uniformsNeedUpdate===!0&&(hu.upload(H,al(We),an,st),le.uniformsNeedUpdate=!1),le.isSpriteMaterial&&Pt.setValue(H,"center",K.center),Pt.setValue(H,"modelViewMatrix",K.modelViewMatrix),Pt.setValue(H,"normalMatrix",K.normalMatrix),Pt.setValue(H,"modelMatrix",K.matrixWorld),le.isShaderMaterial||le.isRawShaderMaterial){const vn=le.uniformsGroups;for(let En=0,rl=vn.length;En<rl;En++){const xt=vn[En];Le.update(xt,Lt),Le.bind(xt,Lt)}}return Lt}function sl(R,W){R.ambientLightColor.needsUpdate=W,R.lightProbe.needsUpdate=W,R.directionalLights.needsUpdate=W,R.directionalLightShadows.needsUpdate=W,R.pointLights.needsUpdate=W,R.pointLightShadows.needsUpdate=W,R.spotLights.needsUpdate=W,R.spotLightShadows.needsUpdate=W,R.rectAreaLights.needsUpdate=W,R.hemisphereLights.needsUpdate=W}function ms(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(R,W,se){const le=qe.get(R);le.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,le.__autoAllocateDepthBuffer===!1&&(le.__useRenderToTexture=!1),qe.get(R.texture).__webglTexture=W,qe.get(R.depthTexture).__webglTexture=le.__autoAllocateDepthBuffer?void 0:se,le.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,W){const se=qe.get(R);se.__webglFramebuffer=W,se.__useDefaultFramebuffer=W===void 0};const Mu=H.createFramebuffer();this.setRenderTarget=function(R,W=0,se=0){C=R,X=W,D=se;let le=!0,K=null,Te=!1,Ae=!1;if(R){const Ie=qe.get(R);if(Ie.__useDefaultFramebuffer!==void 0)Be.bindFramebuffer(H.FRAMEBUFFER,null),le=!1;else if(Ie.__webglFramebuffer===void 0)st.setupRenderTarget(R);else if(Ie.__hasExternalTextures)st.rebindTextures(R,qe.get(R.texture).__webglTexture,qe.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Qe=R.depthTexture;if(Ie.__boundDepthTexture!==Qe){if(Qe!==null&&qe.has(Qe)&&(R.width!==Qe.image.width||R.height!==Qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");st.setupDepthRenderbuffer(R)}}const nt=R.texture;(nt.isData3DTexture||nt.isDataArrayTexture||nt.isCompressedArrayTexture)&&(Ae=!0);const at=qe.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(at[W])?K=at[W][se]:K=at[W],Te=!0):R.samples>0&&st.useMultisampledRTT(R)===!1?K=qe.get(R).__webglMultisampledFramebuffer:Array.isArray(at)?K=at[se]:K=at,ce.copy(R.viewport),xe.copy(R.scissor),fe=R.scissorTest}else ce.copy(Mt).multiplyScalar(_e).floor(),xe.copy(B).multiplyScalar(_e).floor(),fe=de;if(se!==0&&(K=Mu),Be.bindFramebuffer(H.FRAMEBUFFER,K)&&le&&Be.drawBuffers(R,K),Be.viewport(ce),Be.scissor(xe),Be.setScissorTest(fe),Te){const Ie=qe.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ie.__webglTexture,se)}else if(Ae){const Ie=W;for(let nt=0;nt<R.textures.length;nt++){const at=qe.get(R.textures[nt]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+nt,at.__webglTexture,se,Ie)}}else if(R!==null&&se!==0){const Ie=qe.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ie.__webglTexture,se)}j=-1},this.readRenderTargetPixels=function(R,W,se,le,K,Te,Ae,Oe=0){if(!(R&&R.isWebGLRenderTarget)){rn("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=qe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ie=Ie[Ae]),Ie){Be.bindFramebuffer(H.FRAMEBUFFER,Ie);try{const nt=R.textures[Oe],at=nt.format,Qe=nt.type;if(!et.textureFormatReadable(at)){rn("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!et.textureTypeReadable(Qe)){rn("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=R.width-le&&se>=0&&se<=R.height-K&&(R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Oe),H.readPixels(W,se,le,K,rt.convert(at),rt.convert(Qe),Te))}finally{const nt=C!==null?qe.get(C).__webglFramebuffer:null;Be.bindFramebuffer(H.FRAMEBUFFER,nt)}}},this.readRenderTargetPixelsAsync=async function(R,W,se,le,K,Te,Ae,Oe=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=qe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ie=Ie[Ae]),Ie)if(W>=0&&W<=R.width-le&&se>=0&&se<=R.height-K){Be.bindFramebuffer(H.FRAMEBUFFER,Ie);const nt=R.textures[Oe],at=nt.format,Qe=nt.type;if(!et.textureFormatReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!et.textureTypeReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const vt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,vt),H.bufferData(H.PIXEL_PACK_BUFFER,Te.byteLength,H.STREAM_READ),R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Oe),H.readPixels(W,se,le,K,rt.convert(at),rt.convert(Qe),0);const wt=C!==null?qe.get(C).__webglFramebuffer:null;Be.bindFramebuffer(H.FRAMEBUFFER,wt);const Yt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await rM(H,Yt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,vt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Te),H.deleteBuffer(vt),H.deleteSync(Yt),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,W=null,se=0){const le=Math.pow(2,-se),K=Math.floor(R.image.width*le),Te=Math.floor(R.image.height*le),Ae=W!==null?W.x:0,Oe=W!==null?W.y:0;st.setTexture2D(R,0),H.copyTexSubImage2D(H.TEXTURE_2D,se,0,0,Ae,Oe,K,Te),Be.unbindTexture()};const _o=H.createFramebuffer(),yo=H.createFramebuffer();this.copyTextureToTexture=function(R,W,se=null,le=null,K=0,Te=null){Te===null&&(K!==0?(co("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Te=K,K=0):Te=0);let Ae,Oe,Ie,nt,at,Qe,vt,wt,Yt;const Wt=R.isCompressedTexture?R.mipmaps[Te]:R.image;if(se!==null)Ae=se.max.x-se.min.x,Oe=se.max.y-se.min.y,Ie=se.isBox3?se.max.z-se.min.z:1,nt=se.min.x,at=se.min.y,Qe=se.isBox3?se.min.z:0;else{const Vn=Math.pow(2,-K);Ae=Math.floor(Wt.width*Vn),Oe=Math.floor(Wt.height*Vn),R.isDataArrayTexture?Ie=Wt.depth:R.isData3DTexture?Ie=Math.floor(Wt.depth*Vn):Ie=1,nt=0,at=0,Qe=0}le!==null?(vt=le.x,wt=le.y,Yt=le.z):(vt=0,wt=0,Yt=0);const Rt=rt.convert(W.format),We=rt.convert(W.type);let Ft;W.isData3DTexture?(st.setTexture3D(W,0),Ft=H.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(st.setTexture2DArray(W,0),Ft=H.TEXTURE_2D_ARRAY):(st.setTexture2D(W,0),Ft=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,W.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,W.unpackAlignment);const _t=H.getParameter(H.UNPACK_ROW_LENGTH),Lt=H.getParameter(H.UNPACK_IMAGE_HEIGHT),Ji=H.getParameter(H.UNPACK_SKIP_PIXELS),Dn=H.getParameter(H.UNPACK_SKIP_ROWS),wa=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,Wt.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Wt.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,nt),H.pixelStorei(H.UNPACK_SKIP_ROWS,at),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Qe);const Pt=R.isDataArrayTexture||R.isData3DTexture,an=W.isDataArrayTexture||W.isData3DTexture;if(R.isDepthTexture){const Vn=qe.get(R),vn=qe.get(W),En=qe.get(Vn.__renderTarget),rl=qe.get(vn.__renderTarget);Be.bindFramebuffer(H.READ_FRAMEBUFFER,En.__webglFramebuffer),Be.bindFramebuffer(H.DRAW_FRAMEBUFFER,rl.__webglFramebuffer);for(let xt=0;xt<Ie;xt++)Pt&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,qe.get(R).__webglTexture,K,Qe+xt),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,qe.get(W).__webglTexture,Te,Yt+xt)),H.blitFramebuffer(nt,at,Ae,Oe,vt,wt,Ae,Oe,H.DEPTH_BUFFER_BIT,H.NEAREST);Be.bindFramebuffer(H.READ_FRAMEBUFFER,null),Be.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(K!==0||R.isRenderTargetTexture||qe.has(R)){const Vn=qe.get(R),vn=qe.get(W);Be.bindFramebuffer(H.READ_FRAMEBUFFER,_o),Be.bindFramebuffer(H.DRAW_FRAMEBUFFER,yo);for(let En=0;En<Ie;En++)Pt?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Vn.__webglTexture,K,Qe+En):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Vn.__webglTexture,K),an?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,vn.__webglTexture,Te,Yt+En):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,vn.__webglTexture,Te),K!==0?H.blitFramebuffer(nt,at,Ae,Oe,vt,wt,Ae,Oe,H.COLOR_BUFFER_BIT,H.NEAREST):an?H.copyTexSubImage3D(Ft,Te,vt,wt,Yt+En,nt,at,Ae,Oe):H.copyTexSubImage2D(Ft,Te,vt,wt,nt,at,Ae,Oe);Be.bindFramebuffer(H.READ_FRAMEBUFFER,null),Be.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else an?R.isDataTexture||R.isData3DTexture?H.texSubImage3D(Ft,Te,vt,wt,Yt,Ae,Oe,Ie,Rt,We,Wt.data):W.isCompressedArrayTexture?H.compressedTexSubImage3D(Ft,Te,vt,wt,Yt,Ae,Oe,Ie,Rt,Wt.data):H.texSubImage3D(Ft,Te,vt,wt,Yt,Ae,Oe,Ie,Rt,We,Wt):R.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Te,vt,wt,Ae,Oe,Rt,We,Wt.data):R.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Te,vt,wt,Wt.width,Wt.height,Rt,Wt.data):H.texSubImage2D(H.TEXTURE_2D,Te,vt,wt,Ae,Oe,Rt,We,Wt);H.pixelStorei(H.UNPACK_ROW_LENGTH,_t),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Lt),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Ji),H.pixelStorei(H.UNPACK_SKIP_ROWS,Dn),H.pixelStorei(H.UNPACK_SKIP_IMAGES,wa),Te===0&&W.generateMipmaps&&H.generateMipmap(Ft),Be.unbindTexture()},this.initRenderTarget=function(R){qe.get(R).__webglFramebuffer===void 0&&st.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?st.setTextureCube(R,0):R.isData3DTexture?st.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?st.setTexture2DArray(R,0):st.setTexture2D(R,0),Be.unbindTexture()},this.resetState=function(){X=0,D=0,C=null,Be.reset(),F.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const a=this.getContext();a.drawingBufferColorSpace=Ot._getDrawingBufferColorSpace(t),a.unpackColorSpace=Ot._getUnpackColorSpace()}}const gu="2210nency@gmail.com",Xv=l=>`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(gu)}&su=${encodeURIComponent(l)}`,qv=l=>`mailto:${gu}?subject=${encodeURIComponent(l)}`,UA=[{number:"01",title:"Love Flower",type:"Creative development · Live project",description:"A playful, immersive web experience shaped with expressive motion and real-time 3D graphics.",tags:["React","Three.js","Vite"],link:"https://love-flower-rho.vercel.app/",linkLabel:"Visit live site",visual:"flower"},{number:"02",title:"Nency Portfolio",type:"Web design & development · Personal project",description:"A personal portfolio exploring editorial typography, warm neutrals, and small interactive details.",tags:["React","CSS","Three.js"],link:"https://nencysarvaiya9.github.io/nency-portfolio/",linkLabel:"View live site",visual:"portfolio"},{number:"03",title:"Luma Bakery",type:"Brand identity + website · Concept project",description:"A warm bakery identity and interactive café experience, from packaging and social launch graphics to a filterable menu.",tags:["Branding","Packaging","Web"],linkLabel:"View case study",visual:"bakery",concept:!0,category:"Artisanal bakery & café",deliverables:["Minimalist logo system with wordmark and round packaging stamp","Warm palette with editorial serif and clean sans-serif typography","Coffee sleeve, pastry box, and 3-slide Instagram launch mockups","Responsive landing page with smooth-scroll animations","Filterable menu for All, Coffee, Pastries, and Seasonal","Pre-order or table-booking modal with validation"]},{number:"04",title:"Orbit",type:"SaaS landing page · Concept project",description:"A calm productivity workspace concept with a Kinetix-branded SaaS landing page, keyboard-first workflows, and a responsive bento-grid.",tags:["UI/UX","SaaS","Interaction"],linkLabel:"View case study",visual:"saas",concept:!0,category:"Minimal productivity platform",deliverables:["Kinetix app icon, wordmark, and dark/light design tokens","Responsive dashboard hero and five-feature bento grid","Interactive monthly/yearly pricing for Starter, Pro, and Team","Light/dark mode switcher powered by CSS variables","Workflow, social proof, and email waitlist sections"]},{number:"05",title:"Frame Creative",type:"Personal brand + booking site · Concept project",description:"A personality-driven studio site with gallery browsing, service comparisons, FAQ interactions, and guided inquiries.",tags:["Branding","Portfolio","Booking"],linkLabel:"View case study",visual:"booking",concept:!0,category:"Creative studio personal brand",deliverables:["Bold identity with personality-led social media templates","Font hierarchy, button styles, and hover-state style guide","Before-and-after visuals and service tier cards","Mobile-first gallery with expandable lightbox images","Interactive FAQ accordion","Three-step inquiry form for service, date/budget, and contact"]}],LA=[{number:"01",name:"Brand identity & logo design",detail:"Distinctive visual foundations, from logo directions to color and type systems."},{number:"02",name:"Social media visuals",detail:"On-brand posts, campaign graphics, and swipeable carousel designs."},{number:"03",name:"Responsive website design",detail:"Clear, responsive page designs made to feel considered on every screen."},{number:"04",name:"Website development & landing pages",detail:"Fast, interactive websites and focused landing pages built for the web."}],OA=["Brand identity","Social visuals","Web design & development"],Yv=[{category:"Pastries",name:"Brown Butter Croissant",description:"27-layer French pastry baked with cultured Normandy butter.",price:4.5,tag:"Bestseller",art:"croissant"},{category:"Pastries",name:"Cardamom Morning Bun",description:"Flaky brioche dough swirled with freshly ground cardamom and orange zest.",price:4.75,tag:"Chef's Pick",art:"bun"},{category:"Pastries",name:"Pistachio & Rose Danish",description:"Crisp puff pastry filled with roasted pistachio frangipane and dried rose petals.",price:5.5,tag:"New",art:"danish"},{category:"Bread",name:"Country Sourdough Loaf",description:"36-hour cold-fermented loaf with a blistered crust and chewy crumb.",price:8.5,tag:"Daily Bake",art:"loaf"},{category:"Bread",name:"Rosemary & Sea Salt Focaccia",description:"Olive oil-rich flatbread topped with flaky Maldon salt and fresh rosemary.",price:6,tag:"Vegan",art:"focaccia"},{category:"Coffee",name:"Honey Oat Cortado",description:"Double shot of house espresso balanced with steamed oat milk and wildflower honey.",price:4.75,tag:"Popular",art:"cortado"},{category:"Coffee",name:"Cold Brew Tonic",description:"18-hour slow-steeped cold brew poured over artisanal botanical tonic and orange peel.",price:5.25,tag:"Refreshing",art:"tonic"},{category:"Coffee",name:"Ceremonial Matcha Latte",description:"First-harvest Uji matcha whisked to order with your choice of milk.",price:5.75,tag:"",art:"matcha"}],PA=l=>`$${l.toFixed(2)}`;function zA({dialogRef:l,onClose:t}){const[a,r]=Mn.useState("All"),[c,f]=Mn.useState({}),[d,h]=Mn.useState(!1),[v,x]=Mn.useState(!1),y=["All","Pastries","Bread","Coffee"],p=a==="All"?Yv:Yv.filter(N=>N.category===a),_=Object.values(c).reduce((N,U)=>N+U,0),M=new Date,A=`${M.getFullYear()}-${String(M.getMonth()+1).padStart(2,"0")}-${String(M.getDate()).padStart(2,"0")}`,w=N=>{f(U=>({...U,[N]:(U[N]||0)+1}))},b=N=>{N.preventDefault(),N.currentTarget.reportValidity()&&h(!0)},S=N=>{N.preventDefault(),N.currentTarget.reportValidity()&&x(!0)};return m.jsxs("section",{className:"bakery-dialog",role:"dialog","aria-modal":"true","aria-label":"Luma Bakery concept website",tabIndex:-1,ref:l,children:[m.jsxs("header",{className:"bakery-nav",children:[m.jsxs("a",{className:"bakery-wordmark",href:"#luma-home",children:["Luma",m.jsx("span",{children:" Bakery"})]}),m.jsxs("nav",{"aria-label":"Luma Bakery navigation",children:[m.jsx("a",{href:"#luma-story",children:"Our Story"}),m.jsx("a",{href:"#luma-menu",children:"Menu"}),m.jsx("a",{href:"#luma-visit",children:"Visit Us"})]}),m.jsxs("div",{className:"bakery-nav-actions",children:[m.jsx("a",{className:"bakery-order-link",href:"#luma-menu",children:"Order Pickup"}),m.jsxs("span",{className:"bakery-cart","aria-live":"polite","aria-label":`${_} items in pickup cart`,children:["Bag ",m.jsx("b",{children:_})]}),m.jsx("button",{className:"bakery-close",type:"button",onClick:t,"aria-label":"Close Luma Bakery concept",children:"×"})]})]}),m.jsxs("main",{className:"bakery-page",children:[m.jsxs("section",{className:"bakery-hero",id:"luma-home",children:[m.jsxs("div",{className:"bakery-hero-copy",children:[m.jsxs("p",{className:"bakery-eyebrow",children:[m.jsx("span",{})," ARTISANAL BAKERY · EST. 2026"]}),m.jsxs("h1",{children:["Baked at Dawn.",m.jsx("br",{}),m.jsx("em",{children:"Served Warm"})," All Day."]}),m.jsx("p",{children:"Small-batch sourdough, flaky laminated pastries, and specialty coffee in the heart of town."}),m.jsxs("div",{className:"bakery-hero-actions",children:[m.jsxs("a",{className:"bakery-button bakery-button-dark",href:"#luma-menu",children:["Explore Menu ",m.jsx("span",{children:"↘"})]}),m.jsxs("a",{className:"bakery-text-link",href:"#luma-visit",children:["Book a Table ",m.jsx("span",{children:"↗"})]})]}),m.jsxs("div",{className:"bakery-note",children:[m.jsx("span",{children:"✳"})," Slow-baked every morning. Poured with care."]})]}),m.jsxs("div",{className:"bakery-hero-art",role:"img","aria-label":"Illustrated croissant and latte on warm linen",children:[m.jsx("div",{className:"bakery-linen"}),m.jsx("div",{className:"bakery-plate",children:m.jsx("span",{className:"bakery-croissant"})}),m.jsx("div",{className:"bakery-cup",children:m.jsx("span",{className:"latte-art",children:"✿"})}),m.jsx("span",{className:"bakery-photo-caption",children:"A little pause, made fresh."}),m.jsxs("div",{className:"bakery-round-stamp",children:[m.jsx("span",{children:"ARTISANAL BAKERY"}),m.jsx("b",{children:"✳"}),m.jsx("span",{children:"EST. 2026"})]})]})]}),m.jsxs("section",{className:"bakery-menu-section",id:"luma-menu",children:[m.jsxs("div",{className:"bakery-section-heading",children:[m.jsxs("div",{children:[m.jsx("p",{className:"bakery-eyebrow",children:"MADE SLOWLY, ENJOYED ANYTIME"}),m.jsxs("h2",{children:["From our oven",m.jsx("br",{}),"and our bar."]})]}),m.jsx("p",{children:"Little-batch favorites, baked and poured fresh each day."})]}),m.jsxs("div",{className:"bakery-menu-controls",children:[m.jsx("div",{className:"bakery-tabs",role:"tablist","aria-label":"Filter menu by category",children:y.map(N=>m.jsx("button",{type:"button",role:"tab","aria-selected":a===N,className:a===N?"active":"",onClick:()=>r(N),children:N},N))}),m.jsxs("span",{className:"bakery-menu-count",children:[p.length," fresh favorites"]})]}),m.jsx("div",{className:"bakery-menu-grid",children:p.map(N=>m.jsxs("article",{className:"bakery-menu-card",children:[m.jsxs("div",{className:`bakery-menu-art art-${N.art}`,"aria-hidden":"true",children:[m.jsx("span",{className:"bakery-food-shape"}),N.tag&&m.jsx("span",{className:"bakery-food-tag",children:N.tag})]}),m.jsxs("div",{className:"bakery-menu-info",children:[m.jsxs("div",{className:"bakery-item-heading",children:[m.jsxs("div",{children:[m.jsx("p",{children:N.category}),m.jsx("h3",{children:N.name})]}),m.jsx("strong",{children:PA(N.price)})]}),m.jsx("p",{className:"bakery-item-description",children:N.description}),m.jsxs("button",{className:"bakery-add-button",type:"button",onClick:()=>w(N.name),children:["Add to Pickup ",m.jsx("span",{children:"+"})]})]})]},N.name))})]}),m.jsxs("section",{className:"bakery-brand-world","aria-label":"Luma Bakery identity and packaging concept",children:[m.jsxs("div",{className:"bakery-brand-copy",children:[m.jsx("p",{className:"bakery-eyebrow",children:"A LITTLE SOMETHING TO TAKE HOME"}),m.jsxs("h2",{children:["Good things,",m.jsx("br",{}),m.jsx("em",{children:"beautifully wrapped."})]}),m.jsx("p",{children:"A warm wordmark, a little wheat-and-coffee stamp, and thoughtful packaging made to feel at home on your kitchen table."}),m.jsxs("div",{className:"bakery-swatch-row","aria-label":"Brand color palette",children:[m.jsx("span",{title:"Warm Cream"}),m.jsx("span",{title:"Toasted Oat"}),m.jsx("span",{title:"Espresso Roast"}),m.jsx("span",{title:"Terracotta Crust"}),m.jsx("span",{title:"Sage Leaf"})]}),m.jsx("small",{children:"WARM CREAM · TOASTED OAT · ESPRESSO · TERRACOTTA · SAGE"})]}),m.jsxs("div",{className:"bakery-brand-mockups",children:[m.jsxs("div",{className:"bakery-box-mockup",children:[m.jsxs("span",{className:"bakery-box-stamp",children:["L",m.jsx("br",{}),m.jsx("small",{children:"✳"})]}),m.jsx("b",{children:"Luma Bakery"}),m.jsx("i",{children:"slow-baked, shared gladly"})]}),m.jsx("div",{className:"bakery-sleeve-mockup",children:m.jsx("span",{children:"✳ LUMA · FRESH EVERY MORNING"})}),m.jsxs("div",{className:"bakery-social-trio","aria-label":"Three Instagram launch post concepts",children:[m.jsxs("div",{children:[m.jsx("small",{children:"01 · HELLO, NEIGHBOR"}),m.jsxs("b",{children:["Luma",m.jsx("br",{}),"is rising."]})]}),m.jsxs("div",{children:[m.jsx("small",{children:"02 · FROM OUR OVEN"}),m.jsxs("b",{children:["Slow rise.",m.jsx("br",{}),"Golden crust."]})]}),m.jsxs("div",{children:[m.jsx("small",{children:"03 · YOUR NEW RITUAL"}),m.jsxs("b",{children:["A warm cup",m.jsx("br",{}),"is waiting."]})]})]})]})]}),m.jsxs("section",{className:"bakery-story",id:"luma-story",children:[m.jsxs("div",{className:"bakery-story-art","aria-hidden":"true",children:[m.jsxs("div",{className:"fermentation-dough",children:[m.jsx("span",{children:"36"}),m.jsx("small",{children:"hours"})]}),m.jsx("i",{className:"story-spark spark-one",children:"✳"}),m.jsx("i",{className:"story-spark spark-two",children:"✳"})]}),m.jsxs("div",{className:"bakery-story-copy",children:[m.jsx("p",{className:"bakery-eyebrow",children:"TIME IS OUR SECRET INGREDIENT"}),m.jsxs("h2",{children:["Good bread",m.jsx("br",{}),"can’t be ",m.jsx("em",{children:"hurried."})]}),m.jsx("p",{children:"We mix by hand, fold with patience, and let every loaf rest for 36 hours. The result? A deep, tangy crumb and a crust that sings when it cools."}),m.jsxs("div",{className:"bakery-craft-points",children:[m.jsxs("div",{children:[m.jsx("span",{children:"01"}),m.jsx("b",{children:"Organic stone-milled flour"})]}),m.jsxs("div",{children:[m.jsx("span",{children:"02"}),m.jsx("b",{children:"Butter cultured with care"})]}),m.jsxs("div",{children:[m.jsx("span",{children:"03"}),m.jsx("b",{children:"Direct-trade coffee beans"})]})]}),m.jsx("p",{className:"bakery-interior-note",children:"A neighborhood room with arched glass, pale oak and travertine, terracotta underfoot, and a linen banquette made for lingering."})]})]}),m.jsxs("section",{className:"bakery-visit",id:"luma-visit",children:[m.jsxs("div",{className:"bakery-visit-info",children:[m.jsx("p",{className:"bakery-eyebrow",children:"COME BY, STAY A WHILE"}),m.jsxs("h2",{children:["Your corner",m.jsx("br",{}),"of the ",m.jsx("em",{children:"neighborhood."})]}),m.jsxs("div",{className:"bakery-address",children:[m.jsx("span",{children:"FIND US"}),m.jsxs("p",{children:["14 Willow Lane",m.jsx("br",{}),"Old Town, Gujarat"]})]}),m.jsxs("div",{className:"bakery-address",children:[m.jsx("span",{children:"OPEN TUESDAY—SUNDAY"}),m.jsxs("p",{children:["7:00 AM – 4:00 PM",m.jsx("br",{}),"Fresh bakes till they’re gone."]})]}),m.jsxs("div",{className:"bakery-map",role:"img","aria-label":"Stylized map showing Luma Bakery on Willow Lane",children:[m.jsx("span",{className:"map-road road-one"}),m.jsx("span",{className:"map-road road-two"}),m.jsxs("span",{className:"map-park",children:["OLIVE",m.jsx("br",{}),"GARDEN"]}),m.jsx("span",{className:"map-pin",children:"✳"}),m.jsx("b",{children:"WILLOW LANE"}),m.jsx("small",{children:"OLD TOWN"})]})]}),m.jsxs("div",{className:"bakery-reservation",children:[m.jsx("p",{className:"bakery-eyebrow",children:"A TABLE WITH YOUR NAME ON IT"}),m.jsx("h3",{children:"Reserve a corner."}),d?m.jsxs("div",{className:"bakery-confirmation",role:"status",children:[m.jsx("span",{children:"✳"}),m.jsx("h4",{children:"Your table request is in."}),m.jsx("p",{children:"Thanks for choosing Luma. We can’t wait to welcome you in."}),m.jsx("button",{type:"button",onClick:()=>h(!1),children:"Make another reservation"})]}):m.jsxs("form",{className:"bakery-form",onSubmit:b,children:[m.jsxs("label",{children:["Your name",m.jsx("input",{name:"name",autoComplete:"name",placeholder:"How should we greet you?",required:!0,minLength:2})]}),m.jsxs("div",{className:"bakery-form-row",children:[m.jsxs("label",{children:["Date",m.jsx("input",{name:"date",type:"date",min:A,required:!0})]}),m.jsxs("label",{children:["Time",m.jsxs("select",{name:"time",defaultValue:"",required:!0,children:[m.jsx("option",{value:"",disabled:!0,children:"Choose a time"}),m.jsx("option",{children:"7:00 AM"}),m.jsx("option",{children:"8:30 AM"}),m.jsx("option",{children:"10:00 AM"}),m.jsx("option",{children:"11:30 AM"}),m.jsx("option",{children:"1:00 PM"}),m.jsx("option",{children:"2:30 PM"})]})]})]}),m.jsxs("label",{children:["Party size",m.jsxs("select",{name:"party",defaultValue:"",required:!0,children:[m.jsx("option",{value:"",disabled:!0,children:"How many guests?"}),m.jsx("option",{children:"1 guest"}),m.jsx("option",{children:"2 guests"}),m.jsx("option",{children:"3 guests"}),m.jsx("option",{children:"4 guests"}),m.jsx("option",{children:"5 guests"}),m.jsx("option",{children:"6 guests"})]})]}),m.jsxs("button",{className:"bakery-button bakery-button-terracotta",type:"submit",children:["Request a table ",m.jsx("span",{children:"↗"})]}),m.jsx("small",{children:"We’ll hold your little corner for 15 minutes."})]})]})]}),m.jsxs("footer",{className:"bakery-footer",children:[m.jsxs("div",{className:"bakery-footer-top",children:[m.jsxs("div",{className:"bakery-footer-brand",children:[m.jsxs("div",{className:"bakery-footer-stamp",children:[m.jsx("span",{children:"ARTISANAL BAKERY"}),m.jsx("b",{children:"☕"}),m.jsx("span",{children:"EST. 2026"})]}),m.jsxs("a",{className:"bakery-wordmark",href:"#luma-home",children:["Luma",m.jsx("span",{children:" Bakery"})]}),m.jsxs("p",{children:["Slow-baked every morning.",m.jsx("br",{}),"Poured with care."]})]}),m.jsxs("div",{className:"bakery-instagram",children:[m.jsx("p",{className:"bakery-eyebrow",children:"A LITTLE LOOK AT LUMA · @LUMABAKERY"}),m.jsxs("div",{className:"bakery-insta-grid","aria-label":"Four illustrated Instagram preview tiles",children:[m.jsx("span",{className:"insta-croissant",children:"🥐"}),m.jsx("span",{className:"insta-coffee",children:"☕"}),m.jsxs("span",{className:"insta-bread",children:["✳",m.jsx("small",{children:"slow rise"})]}),m.jsx("span",{className:"insta-pastry",children:"✿"})]})]}),m.jsxs("div",{className:"bakery-newsletter",children:[m.jsx("p",{className:"bakery-eyebrow",children:"A FRESH NOTE FROM OUR OVEN"}),m.jsxs("h3",{children:["Good things rise",m.jsx("br",{}),"in your inbox."]}),v?m.jsx("p",{className:"bakery-news-success",role:"status",children:"You’re on the list. Fresh news coming your way."}):m.jsxs("form",{onSubmit:S,children:[m.jsx("label",{className:"visually-hidden",htmlFor:"luma-newsletter-email",children:"Your email address"}),m.jsx("input",{id:"luma-newsletter-email",type:"email",placeholder:"Your email address",required:!0}),m.jsx("button",{type:"submit","aria-label":"Join the Luma newsletter",children:"↗"})]}),m.jsx("small",{children:"Get notified when fresh loaves come out of the oven."})]})]}),m.jsxs("div",{className:"bakery-footer-bottom",children:[m.jsx("span",{children:"© Luma Bakery · A self-initiated concept project"}),m.jsxs("span",{children:["Brand & Website designed and built by ",m.jsx("b",{children:"Nency.builds"})]}),m.jsx("button",{type:"button",onClick:t,children:"Back to portfolio ↗"})]})]})]}),m.jsxs("a",{className:"bakery-cart-floating",href:"#luma-menu","aria-label":`Pickup bag with ${_} items`,children:["Pickup bag ",m.jsx("b",{children:_})]})]})}const IA=[{name:"Starter",monthly:"$0",yearly:"$0",suffix:"",audience:"Solo builders & students",features:["Unlimited personal tasks","Basic focus timer","7-day history"]},{name:"Pro",monthly:"$12",yearly:"$9.50",suffix:" / mo",audience:"Freelancers & creators",popular:!0,features:["Unlimited workspaces","⌘K workflows","Custom themes","Offline mode"]},{name:"Team",monthly:"$29",yearly:"$23",suffix:" / seat",audience:"Growing remote teams",features:["Shared roadmaps","Real-time presence","Priority support","SSO"]}];function BA({dialogRef:l,onClose:t}){const[a,r]=Mn.useState(!1),[c,f]=Mn.useState(!1),[d,h]=Mn.useState(!1),v=x=>{x.preventDefault(),x.currentTarget.reportValidity()&&h(!0)};return m.jsxs("section",{className:"kinetix-dialog","data-theme":a?"light":"dark",role:"dialog","aria-modal":"true","aria-labelledby":"kinetix-brand",tabIndex:-1,ref:l,children:[m.jsxs("header",{className:"kinetix-nav",children:[m.jsxs("a",{className:"kinetix-brand",href:"#kinetix-home",id:"kinetix-brand",children:[m.jsx("span",{className:"kinetix-app-icon","aria-hidden":"true",children:"K"}),"kinetix"]}),m.jsxs("nav",{"aria-label":"Kinetix navigation",children:[m.jsx("a",{href:"#kinetix-features",children:"Features"}),m.jsx("a",{href:"#kinetix-workflow",children:"Workflow"}),m.jsx("a",{href:"#kinetix-pricing",children:"Pricing"})]}),m.jsxs("div",{className:"kinetix-nav-actions",children:[m.jsxs("button",{className:"kinetix-theme-toggle",type:"button",onClick:()=>r(x=>!x),"aria-label":`Switch to ${a?"dark":"light"} mode`,"aria-pressed":a,children:[m.jsx("span",{"aria-hidden":"true",children:a?"☾":"☼"}),m.jsx("span",{children:a?"Light":"Dark"})]}),m.jsxs("a",{className:"kinetix-button kinetix-button-primary",href:"#kinetix-pricing",children:["Start free ",m.jsx("span",{children:"↗"})]}),m.jsx("button",{className:"kinetix-close",type:"button",onClick:t,"aria-label":"Close Kinetix concept",children:"×"})]})]}),m.jsxs("main",{className:"kinetix-page",children:[m.jsxs("section",{className:"kinetix-hero",id:"kinetix-home",children:[m.jsxs("div",{className:"kinetix-hero-copy",children:[m.jsxs("a",{className:"kinetix-release",href:"#kinetix-workflow",children:["v2.4 is now live ",m.jsx("span",{children:"·"})," Faster Sync ",m.jsx("b",{children:"→"})]}),m.jsxs("p",{className:"kinetix-eyebrow",children:[m.jsx("span",{})," CALM SOFTWARE FOR FOCUSED WORK"]}),m.jsxs("h1",{children:["Organize work.",m.jsx("br",{}),m.jsx("em",{children:"Protect your focus."})]}),m.jsx("p",{className:"kinetix-lede",children:"The minimalist workspace built for designers, developers, and teams who value clarity over clutter."}),m.jsxs("div",{className:"kinetix-hero-actions",children:[m.jsxs("a",{className:"kinetix-button kinetix-button-primary",href:"#kinetix-pricing",children:["Start for free ",m.jsx("span",{children:"↗"})]}),m.jsxs("a",{className:"kinetix-button kinetix-button-ghost",href:"#kinetix-workflow",children:[m.jsx("span",{children:"▷"})," Watch 60s demo"]})]}),m.jsxs("p",{className:"kinetix-hero-note",children:[m.jsx("span",{children:"✳"})," No credit card. No noisy notifications. Just your next clear step."]})]}),m.jsxs("div",{className:"kinetix-hero-visual","aria-label":"Preview of the Kinetix project dashboard",children:[m.jsxs("div",{className:"kinetix-dashboard",children:[m.jsxs("div",{className:"kinetix-dash-top",children:[m.jsx("span",{className:"kinetix-mini-mark",children:"K"}),m.jsx("b",{children:"Studio workspace"}),m.jsxs("span",{className:"kinetix-online",children:[m.jsx("i",{})," All changes saved"]})]}),m.jsxs("div",{className:"kinetix-dash-body",children:[m.jsxs("aside",{children:[m.jsx("b",{children:"Workspace"}),m.jsx("span",{className:"is-current",children:"◈   My tasks"}),m.jsx("span",{children:"◷   Focus"}),m.jsx("span",{children:"▤   Roadmap"}),m.jsx("small",{children:"YOUR SPACES"}),m.jsx("span",{children:"◌   Website refresh"}),m.jsx("span",{children:"◌   Q3 launch"})]}),m.jsxs("div",{className:"kinetix-board",children:[m.jsxs("div",{className:"kinetix-board-head",children:[m.jsxs("div",{children:[m.jsx("small",{children:"MONDAY, JUNE 16"}),m.jsx("b",{children:"Your focus, in one place."})]}),m.jsx("span",{className:"kinetix-avatar",children:"N"})]}),m.jsxs("div",{className:"kinetix-focus-card",children:[m.jsx("span",{className:"kinetix-focus-icon",children:"◷"}),m.jsxs("div",{children:[m.jsx("b",{children:"Design the new homepage"}),m.jsx("small",{children:"Website refresh · Today"})]}),m.jsx("span",{className:"kinetix-priority",children:"IN FOCUS"})]}),m.jsxs("div",{className:"kinetix-progress-row",children:[m.jsx("span",{children:"Today’s progress"}),m.jsx("b",{children:"3 of 5 tasks"})]}),m.jsx("div",{className:"kinetix-progress",children:m.jsx("span",{})}),m.jsxs("div",{className:"kinetix-dash-task",children:[m.jsx("i",{})," Review the type scale ",m.jsx("span",{children:"10:30"})]}),m.jsxs("div",{className:"kinetix-dash-task",children:[m.jsx("i",{})," Share first direction ",m.jsx("span",{children:"01:00"})]})]})]}),m.jsxs("div",{className:"kinetix-command-float",children:[m.jsx("span",{children:"⌘ K"}),"   Search anything or jump to... ",m.jsx("b",{children:"↵"})]})]}),m.jsx("span",{className:"kinetix-orb orb-one"}),m.jsx("span",{className:"kinetix-orb orb-two"})]})]}),m.jsxs("section",{className:"kinetix-proof","aria-label":"Teams who trust Kinetix",children:[m.jsx("p",{children:"CLARITY FOR TEAMS BUILDING WHAT’S NEXT"}),m.jsxs("div",{children:[m.jsx("b",{children:"northstar"}),m.jsxs("b",{children:["mono",m.jsx("span",{children:"."})]}),m.jsxs("b",{children:[m.jsx("i",{children:"✳"})," pulse"]}),m.jsx("b",{children:"frame"}),m.jsx("b",{children:"orbit"})]})]}),m.jsxs("section",{className:"kinetix-features",id:"kinetix-features",children:[m.jsxs("div",{className:"kinetix-section-intro",children:[m.jsx("p",{className:"kinetix-eyebrow",children:"LESS TOOLING. MORE MOMENTUM."}),m.jsxs("h2",{children:["Everything in its place.",m.jsx("br",{}),m.jsx("em",{children:"Nothing in your way."})]}),m.jsx("p",{children:"Small, thoughtful tools that help good work move forward."})]}),m.jsxs("div",{className:"kinetix-bento",children:[m.jsxs("article",{className:"kinetix-feature-card command-card",children:[m.jsxs("div",{children:[m.jsx("p",{className:"kinetix-eyebrow",children:"01 / COMMAND PALETTE"}),m.jsx("h3",{children:"Move at the speed of thought."}),m.jsx("p",{children:"Your whole workspace, one shortcut away."})]}),m.jsxs("div",{className:"kinetix-palette",children:[m.jsxs("div",{children:[m.jsx("span",{children:"⌕"})," What would you like to do?",m.jsx("kbd",{children:"ESC"})]}),m.jsx("small",{children:"QUICK ACTIONS"}),m.jsxs("span",{className:"kinetix-action-row",children:[m.jsx("b",{children:"＋"})," Create task ",m.jsx("kbd",{children:"N"})]}),m.jsxs("span",{className:"kinetix-action-row",children:[m.jsx("b",{children:"◷"})," Start focus timer ",m.jsx("kbd",{children:"F"})]}),m.jsxs("span",{className:"kinetix-action-row",children:[m.jsx("b",{children:"◈"})," Switch workspace ",m.jsx("kbd",{children:"⌘ 1"})]})]})]}),m.jsxs("article",{className:"kinetix-feature-card focus-card",children:[m.jsxs("div",{children:[m.jsx("p",{className:"kinetix-eyebrow",children:"02 / FOCUS CYCLES"}),m.jsx("h3",{children:"Deep work, uninterrupted."})]}),m.jsxs("div",{className:"kinetix-timer",children:[m.jsx("span",{children:"25:00"}),m.jsx("small",{children:"FOCUS SESSION"})]}),m.jsxs("div",{className:"kinetix-dnd",children:[m.jsx("i",{})," Do Not Disturb ",m.jsx("span",{children:"ON"})]})]}),m.jsxs("article",{className:"kinetix-feature-card keys-card",children:[m.jsxs("div",{children:[m.jsx("p",{className:"kinetix-eyebrow",children:"03 / KEYBOARD FIRST"}),m.jsx("h3",{children:"Zero mouse required."})]}),m.jsxs("div",{className:"kinetix-keycaps",children:[m.jsx("kbd",{children:"⌘"}),m.jsx("kbd",{children:"K"}),m.jsx("kbd",{children:"N"}),m.jsx("kbd",{children:"Space"})]}),m.jsx("p",{children:"Keep your hands where ideas happen."})]}),m.jsxs("article",{className:"kinetix-feature-card sync-card",children:[m.jsxs("div",{children:[m.jsx("p",{className:"kinetix-eyebrow",children:"04 / INSTANT SYNC"}),m.jsx("h3",{children:"Offline-ready speed."})]}),m.jsxs("div",{className:"kinetix-sync-visual",children:[m.jsxs("span",{children:["12",m.jsx("small",{children:"ms"})]}),m.jsx("svg",{viewBox:"0 0 220 50",role:"img","aria-label":"A smooth low-latency sync waveform",children:m.jsx("path",{d:"M0 26h25l9-15 12 30 14-21 10 6h20l11-12 12 23 14-17 11 6h18l12-14 12 24 11-10h19"})})]}),m.jsxs("p",{children:[m.jsx("i",{})," Synced across every device"]})]}),m.jsxs("article",{className:"kinetix-feature-card roadmap-card",children:[m.jsxs("div",{children:[m.jsx("p",{className:"kinetix-eyebrow",children:"05 / SMART ROADMAP"}),m.jsx("h3",{children:"Visual timelines without the mess."}),m.jsx("p",{children:"See what’s moving, what’s next, and what’s already shipped."})]}),m.jsxs("div",{className:"kinetix-roadmap",children:[m.jsxs("div",{children:[m.jsx("b",{children:"BACKLOG"}),m.jsx("span",{children:m.jsx("i",{style:{width:"43%"}})}),m.jsx("small",{children:"Homepage audit"}),m.jsx("span",{children:m.jsx("i",{style:{width:"64%"}})}),m.jsx("small",{children:"Customer interviews"})]}),m.jsxs("div",{children:[m.jsx("b",{children:"IN PROGRESS"}),m.jsx("span",{children:m.jsx("i",{style:{width:"76%"}})}),m.jsx("small",{children:"Visual direction"}),m.jsx("span",{children:m.jsx("i",{style:{width:"36%"}})}),m.jsx("small",{children:"Mobile prototype"})]}),m.jsxs("div",{children:[m.jsx("b",{children:"SHIPPED"}),m.jsx("span",{children:m.jsx("i",{style:{width:"100%"}})}),m.jsx("small",{children:"Design system"}),m.jsx("span",{children:m.jsx("i",{style:{width:"100%"}})}),m.jsx("small",{children:"Core navigation"})]})]})]})]})]}),m.jsxs("section",{className:"kinetix-workflow",id:"kinetix-workflow",children:[m.jsxs("div",{className:"kinetix-workflow-copy",children:[m.jsx("p",{className:"kinetix-eyebrow",children:"A LITTLE LESS BUSYWORK"}),m.jsxs("h2",{children:["Make room for",m.jsx("br",{}),m.jsx("em",{children:"the work that matters."})]}),m.jsx("p",{children:"Capture the thought, give it your attention, and move it forward. Kinetix keeps your process simple so your ideas can get somewhere."}),m.jsxs("a",{href:"#kinetix-pricing",className:"kinetix-text-link",children:["Find your flow ",m.jsx("span",{children:"↗"})]})]}),m.jsxs("div",{className:"kinetix-steps",children:[m.jsxs("div",{children:[m.jsx("span",{children:"01"}),m.jsx("i",{children:"⌕"}),m.jsxs("section",{children:[m.jsx("b",{children:"Capture"}),m.jsx("small",{children:"Get it out of your head and into your workspace."})]})]}),m.jsxs("div",{children:[m.jsx("span",{children:"02"}),m.jsx("i",{children:"◷"}),m.jsxs("section",{children:[m.jsx("b",{children:"Focus"}),m.jsx("small",{children:"Protect a little time for your next important thing."})]})]}),m.jsxs("div",{children:[m.jsx("span",{children:"03"}),m.jsx("i",{children:"↗"}),m.jsxs("section",{children:[m.jsx("b",{children:"Move forward"}),m.jsx("small",{children:"See progress clearly. Celebrate what’s done."})]})]})]})]}),m.jsxs("section",{className:"kinetix-pricing",id:"kinetix-pricing",children:[m.jsxs("div",{className:"kinetix-section-intro",children:[m.jsx("p",{className:"kinetix-eyebrow",children:"SIMPLE PLANS, ROOM TO GROW"}),m.jsxs("h2",{children:["A calmer way to ",m.jsx("em",{children:"get things done."})]}),m.jsx("p",{children:"Start small. Find your rhythm. Bring your team along."})]}),m.jsxs("div",{className:"kinetix-billing",role:"group","aria-label":"Choose billing period",children:[m.jsx("button",{type:"button",className:c?"":"active",onClick:()=>f(!1),"aria-pressed":!c,children:"Monthly"}),m.jsxs("button",{type:"button",className:c?"active":"",onClick:()=>f(!0),"aria-pressed":c,children:["Yearly ",m.jsx("span",{children:"Save 20%"})]})]}),m.jsx("div",{className:"kinetix-plans",children:IA.map(x=>m.jsxs("article",{className:`kinetix-plan${x.popular?" is-popular":""}`,children:[x.popular&&m.jsx("span",{className:"kinetix-popular",children:"MOST POPULAR"}),m.jsx("p",{children:x.name}),m.jsxs("div",{className:"kinetix-price",children:[m.jsx("strong",{children:c?x.yearly:x.monthly}),m.jsx("span",{children:x.suffix})]}),m.jsx("small",{className:"kinetix-audience",children:x.audience}),m.jsxs("a",{className:x.popular?"kinetix-button kinetix-button-primary":"kinetix-button kinetix-button-ghost",href:"#kinetix-waitlist",children:["Choose ",x.name," ",m.jsx("span",{children:"↗"})]}),m.jsx("ul",{children:x.features.map(y=>m.jsxs("li",{children:[m.jsx("span",{children:"✓"}),y]},y))})]},x.name))})]}),m.jsxs("footer",{className:"kinetix-footer",id:"kinetix-waitlist",children:[m.jsxs("div",{className:"kinetix-footer-top",children:[m.jsxs("div",{className:"kinetix-footer-brand",children:[m.jsxs("a",{className:"kinetix-brand",href:"#kinetix-home",children:[m.jsx("span",{className:"kinetix-app-icon",children:"K"}),"kinetix"]}),m.jsx("p",{children:"Calm software for focused work."})]}),m.jsxs("div",{children:[m.jsx("b",{children:"PRODUCT"}),m.jsx("a",{href:"#kinetix-features",children:"Features"}),m.jsx("a",{href:"#kinetix-workflow",children:"Workflow"}),m.jsx("a",{href:"#kinetix-pricing",children:"Pricing"})]}),m.jsxs("div",{children:[m.jsx("b",{children:"COMPANY"}),m.jsx("a",{href:"#kinetix-home",children:"About Kinetix"}),m.jsx("a",{href:"#kinetix-workflow",children:"Our approach"}),m.jsx("a",{href:"#kinetix-home",children:"Changelog"})]}),m.jsxs("div",{className:"kinetix-waitlist",children:[m.jsx("b",{children:"NOTES FOR YOUR NEXT FOCUS SESSION"}),d?m.jsx("p",{role:"status",children:"You’re on the list. Stay in your flow."}):m.jsxs("form",{onSubmit:v,children:[m.jsx("label",{className:"visually-hidden",htmlFor:"kinetix-email",children:"Email address"}),m.jsx("input",{id:"kinetix-email",type:"email",placeholder:"you@somewhere.com",required:!0}),m.jsx("button",{type:"submit","aria-label":"Join the Kinetix waitlist",children:"↗"})]}),m.jsx("small",{children:"One thoughtful update now and then."})]})]}),m.jsxs("div",{className:"kinetix-footer-bottom",children:[m.jsx("span",{children:"© KINETIX · A SELF-INITIATED CONCEPT PROJECT"}),m.jsxs("span",{children:["Brand & UI engineered by ",m.jsx("b",{children:"Nency.builds"})]}),m.jsx("button",{type:"button",onClick:t,children:"Back to portfolio ↗"})]})]})]})]})}function FA(){const l=Mn.useRef(null);return Mn.useEffect(()=>{const t=l.current;if(!t)return;const a=new UM,r=new yi(42,1,.1,100);r.position.z=5;const c=new DA({antialias:!0,alpha:!0});c.setPixelRatio(Math.min(window.devicePixelRatio,2)),t.appendChild(c.domElement);const f=new io;a.add(f);const d=new Up(1.55,2),h=new FM({color:9272575,wireframe:!0,transparent:!0,opacity:.72,roughness:.2}),v=new Aa(d,h);f.add(v);const x=new Oi,y=180,p=new Float32Array(y*3);for(let O=0;O<y*3;O+=3){const G=2+Math.random()*2.2,P=Math.random()*Math.PI*2,I=Math.acos(2*Math.random()-1);p[O]=G*Math.sin(I)*Math.cos(P),p[O+1]=G*Math.sin(I)*Math.sin(P),p[O+2]=G*Math.cos(I)}x.setAttribute("position",new Li(p,3));const _=new IM(x,new v_({color:12168703,size:.018,transparent:!0,opacity:.75}));a.add(_);const M=()=>{const{width:O,height:G}=t.getBoundingRect?t.getBoundingRect():t.getBoundingClientRect();c.setSize(O,G,!1),r.aspect=O/G,r.updateProjectionMatrix()};M();let A=0,w=0;const b=O=>{const G=t.getBoundingClientRect();A=((O.clientX-G.left)/G.width-.5)*.6,w=((O.clientY-G.top)/G.height-.5)*.6};t.addEventListener("pointermove",b),window.addEventListener("resize",M);let S;const N=new kM,U=()=>{const O=N.getElapsedTime();v.rotation.x=O*.12+w,v.rotation.y=O*.16+A,_.rotation.y=O*.018,_.rotation.x=O*.008,f.scale.setScalar(1+Math.sin(O*.8)*.025),c.render(a,r),S=requestAnimationFrame(U)};return U(),()=>{cancelAnimationFrame(S),t.removeEventListener("pointermove",b),window.removeEventListener("resize",M),d.dispose(),h.dispose(),x.dispose(),c.dispose(),t.removeChild(c.domElement)}},[]),m.jsx("div",{className:"scene",ref:l,"aria-hidden":"true"})}function HA(){const[l,t]=Mn.useState(!1),[a,r]=Mn.useState("home"),[c,f]=Mn.useState(null),[d,h]=Mn.useState(0),v=Mn.useRef(null),x=Mn.useRef(null);Mn.useEffect(()=>{const p=[...document.querySelectorAll("section[id]")],_=new IntersectionObserver(M=>{const A=M.filter(w=>w.isIntersecting).sort((w,b)=>b.intersectionRatio-w.intersectionRatio)[0];A&&r(A.target.id)},{threshold:[.25,.55]});return p.forEach(M=>_.observe(M)),()=>_.disconnect()},[]),Mn.useEffect(()=>{if(!c)return;x.current=document.activeElement,v.current?.focus();const p=_=>{_.key==="Escape"&&f(null)};return window.addEventListener("keydown",p),()=>{window.removeEventListener("keydown",p),x.current?.focus()}},[c]);const y=[["work","Work"],["services","Services"],["about","About"]];return m.jsxs(m.Fragment,{children:[m.jsx("header",{className:"nav-shell",children:m.jsxs("nav",{className:"nav","aria-label":"Primary navigation",children:[m.jsxs("a",{className:"brand",href:"#home","aria-label":"Go to top",children:["NS",m.jsx("span",{children:"."})]}),m.jsxs("button",{className:"menu-button",type:"button","aria-expanded":l,"aria-label":"Toggle navigation",onClick:()=>t(p=>!p),children:[m.jsx("span",{}),m.jsx("span",{})]}),m.jsxs("div",{className:`nav-links ${l?"open":""}`,children:[y.map(([p,_])=>m.jsx("a",{className:a===p?"active":"",href:`#${p}`,onClick:()=>t(!1),children:_},p)),m.jsx("a",{className:"nav-contact",href:"#contact",onClick:()=>t(!1),children:"Let's talk"})]})]})}),m.jsxs("main",{children:[m.jsxs("section",{className:"hero",id:"home",children:[m.jsx(FA,{}),m.jsxs("div",{className:"hero-copy",children:[m.jsxs("p",{className:"eyebrow",children:[m.jsx("span",{})," Graphic designer & web developer"]}),m.jsxs("h1",{children:["Ideas made",m.jsx("br",{}),m.jsx("em",{children:"visible."})]}),m.jsx("p",{className:"hero-intro",children:"Thoughtful visuals and engaging websites for people building something meaningful."}),m.jsx("div",{className:"hero-actions",children:m.jsxs("a",{className:"button primary",href:"#work",children:["Explore selected work ",m.jsx("span",{children:"↘"})]})})]}),m.jsxs("div",{className:"hero-stamp","aria-hidden":"true",children:[m.jsx("span",{children:"DESIGN"}),m.jsx("b",{children:"×"}),m.jsx("span",{children:"DEVELOP"})]}),m.jsxs("div",{className:"hero-index","aria-label":"Portfolio introduction",children:[m.jsx("span",{children:"Based in"}),m.jsx("strong",{children:"Gujarat, IN"})]})]}),m.jsx("section",{className:"capabilities","aria-label":"Capabilities",children:m.jsx("div",{className:"capability-carousel",children:m.jsx("div",{className:"orbit-stage",role:"group","aria-label":"Move the pointer across the orbit to rotate the capabilities",onPointerMove:p=>{const _=p.currentTarget.getBoundingClientRect(),M=(p.clientX-_.left)/_.width-.5;h(M*240)},children:OA.map((p,_)=>{const M=(_*120+d)*Math.PI/180,A=Math.cos(M),w=(A+1)/2,b=.35+w*.65;return m.jsx("span",{className:"orbit-label",style:{left:`${50+Math.sin(M)*38}%`,top:"50%",transform:`translate(-50%, -50%) translateZ(${A*230}px) scale(${b})`,opacity:.22+w*.78,zIndex:Math.round(w*10)},children:p},p)})})})}),m.jsxs("section",{className:"work section",id:"work",children:[m.jsxs("div",{className:"section-heading",children:[m.jsx("p",{className:"section-label",children:"01 / Selected work"}),m.jsx("span",{children:"A few things I’ve made"})]}),m.jsx("div",{className:"project-grid",children:UA.map(p=>{const _=!!p.concept,M=m.jsxs(m.Fragment,{children:[m.jsx("span",{className:"project-number",children:p.number}),_?m.jsxs("div",{className:"concept-art","aria-hidden":"true",children:[m.jsx("span",{className:"concept-kicker",children:p.category}),m.jsx("strong",{children:p.title}),p.visual==="bakery"&&m.jsx("i",{children:"freshly considered"}),p.visual==="saas"&&m.jsx("i",{children:"clarity at every step"}),p.visual==="booking"&&m.jsx("i",{children:"work beautifully"})]}):m.jsxs(m.Fragment,{children:[m.jsx("div",{className:"project-orbit"}),m.jsx("div",{className:"project-sphere"}),m.jsx("span",{className:"visual-caption",children:p.visual==="flower"?"A little moment of wonder":"Personal design playground"})]})]});return m.jsxs("article",{className:"project-card",children:[_?m.jsx("button",{className:`project-visual visual-${p.visual}`,type:"button",onClick:()=>f(p),"aria-haspopup":"dialog","aria-label":p.linkLabel,children:M}):m.jsx("a",{className:`project-visual visual-${p.visual}`,href:p.link,target:"_blank",rel:"noreferrer","aria-label":p.linkLabel,children:M}),m.jsxs("div",{className:"project-meta",children:[m.jsx("p",{children:p.type}),m.jsx("h3",{children:p.title}),m.jsx("p",{className:"project-description",children:p.description}),m.jsxs("div",{className:"project-footer",children:[m.jsx("div",{className:"tags",children:p.tags.map(A=>m.jsx("span",{children:A},A))}),_?m.jsxs("button",{className:"project-action",type:"button",onClick:()=>f(p),"aria-haspopup":"dialog",children:[p.linkLabel," ",m.jsx("span",{children:"↗"})]}):m.jsxs("a",{className:"project-action",href:p.link,target:"_blank",rel:"noreferrer","aria-label":p.linkLabel,children:[p.linkLabel," ",m.jsx("span",{children:"↗"})]})]})]})]},p.title)})})]}),m.jsxs("section",{className:"services section",id:"services",children:[m.jsxs("div",{className:"section-heading",children:[m.jsx("p",{className:"section-label",children:"02 / Ways I can help"}),m.jsx("span",{children:"From first sketch to final launch"})]}),m.jsxs("div",{className:"services-layout",children:[m.jsxs("h2",{children:["Good design,",m.jsx("br",{}),m.jsx("em",{children:"made useful."})]}),m.jsx("div",{className:"service-list",children:LA.map(p=>m.jsxs("article",{className:"service-row",children:[m.jsx("span",{children:p.number}),m.jsxs("div",{children:[m.jsx("h3",{children:p.name}),m.jsx("p",{children:p.detail})]}),m.jsx("b",{"aria-hidden":"true",children:"↗"})]},p.number))})]})]}),m.jsxs("section",{className:"about section",id:"about",children:[m.jsx("p",{className:"section-label",children:"03 / A little about me"}),m.jsxs("div",{className:"about-grid",children:[m.jsxs("h2",{children:["Design-minded.",m.jsx("br",{}),m.jsx("em",{children:"Code-curious."})]}),m.jsxs("div",{className:"about-copy",children:[m.jsx("p",{children:"I’m Nency, a graphic designer and web developer in Gujarat. I bring visual ideas and code together to make identities and digital experiences feel clear, thoughtful, and a little unexpected."}),m.jsxs("div",{className:"trust-note",children:[m.jsx("span",{children:"✦"}),m.jsxs("p",{children:["Independent creative · Ahmedabad, India",m.jsx("br",{}),"Currently open to thoughtful collaborations"]})]})]})]})]}),m.jsxs("section",{className:"contact",id:"contact",children:[m.jsx("p",{className:"section-label",children:"04 / Get in touch"}),m.jsxs("h2",{children:["Let’s make",m.jsx("br",{}),"something ",m.jsx("em",{children:"good."})]}),m.jsx("p",{className:"contact-intro",children:"Have a brand, website, or creative idea in mind? Tell me a little about it."}),m.jsxs("a",{href:qv("Let’s work together"),className:"contact-button",children:["Email me ",m.jsx("span",{children:"↗"})]}),m.jsxs("p",{className:"email-fallback",children:[m.jsx("a",{href:`mailto:${gu}`,children:gu}),m.jsx("span",{children:" · "}),m.jsx("a",{href:Xv("Let’s work together"),target:"_blank",rel:"noreferrer",children:"Open Gmail"})]})]})]}),m.jsxs("footer",{children:[m.jsxs("a",{className:"brand",href:"#home",children:["NS",m.jsx("span",{children:"."})]}),m.jsx("p",{children:"Independent creative · Gujarat, India"}),m.jsx("a",{href:"#home",children:"Back to top ↑"})]}),c&&m.jsx("div",{className:"concept-backdrop",onMouseDown:p=>{p.target===p.currentTarget&&f(null)},children:c.visual==="bakery"?m.jsx(zA,{dialogRef:v,onClose:()=>f(null)}):c.visual==="saas"?m.jsx(BA,{dialogRef:v,onClose:()=>f(null)}):m.jsxs("section",{className:"concept-dialog",role:"dialog","aria-modal":"true","aria-labelledby":"concept-title",tabIndex:-1,ref:v,children:[m.jsx("button",{className:"concept-close",type:"button",onClick:()=>f(null),"aria-label":`Close ${c.title} case study`,children:"×"}),m.jsx("div",{className:`concept-preview visual-${c.visual}`,children:m.jsxs("div",{className:"concept-art","aria-hidden":"true",children:[m.jsx("span",{className:"concept-kicker",children:c.category}),m.jsx("strong",{children:c.title}),c.visual==="bakery"&&m.jsx("i",{children:"freshly considered"}),c.visual==="saas"&&m.jsx("i",{children:"clarity at every step"}),c.visual==="booking"&&m.jsx("i",{children:"work beautifully"})]})}),m.jsx("p",{className:"section-label",children:"Self-initiated concept project"}),m.jsx("h2",{id:"concept-title",children:c.title}),m.jsx("p",{className:"concept-description",children:c.description}),m.jsx("ul",{className:"concept-deliverables",children:c.deliverables.map(p=>m.jsx("li",{children:p},p))}),m.jsx("p",{className:"concept-disclaimer",children:"Exploratory portfolio concept · Not commissioned client work"}),m.jsxs("a",{className:"contact-button",href:qv(`Let’s discuss ${c.title}`),children:["Discuss a similar project ",m.jsx("span",{children:"↗"})]}),m.jsxs("p",{className:"email-fallback",children:["Or ",m.jsx("a",{href:Xv(`Let’s discuss ${c.title}`),target:"_blank",rel:"noreferrer",children:"open Gmail"})]})]})})]})}gb.createRoot(document.getElementById("root")).render(m.jsx(ub.StrictMode,{children:m.jsx(HA,{})}));
