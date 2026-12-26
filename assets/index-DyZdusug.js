(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const c of document.querySelectorAll('link[rel="modulepreload"]'))s(c);new MutationObserver(c=>{for(const f of c)if(f.type==="childList")for(const d of f.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function a(c){const f={};return c.integrity&&(f.integrity=c.integrity),c.referrerPolicy&&(f.referrerPolicy=c.referrerPolicy),c.crossOrigin==="use-credentials"?f.credentials="include":c.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function s(c){if(c.ep)return;c.ep=!0;const f=a(c);fetch(c.href,f)}})();function sb(o){return o&&o.__esModule&&Object.prototype.hasOwnProperty.call(o,"default")?o.default:o}var Zd={exports:{}},Ko={};var Bg;function ob(){if(Bg)return Ko;Bg=1;var o=Symbol.for("react.transitional.element"),n=Symbol.for("react.fragment");function a(s,c,f){var d=null;if(f!==void 0&&(d=""+f),c.key!==void 0&&(d=""+c.key),"key"in c){f={};for(var h in c)h!=="key"&&(f[h]=c[h])}else f=c;return c=f.ref,{$$typeof:o,type:s,key:d,ref:c!==void 0?c:null,props:f}}return Ko.Fragment=n,Ko.jsx=a,Ko.jsxs=a,Ko}var Fg;function lb(){return Fg||(Fg=1,Zd.exports=ob()),Zd.exports}var T=lb(),Kd={exports:{}},ut={};var Hg;function cb(){if(Hg)return ut;Hg=1;var o=Symbol.for("react.transitional.element"),n=Symbol.for("react.portal"),a=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),c=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),g=Symbol.for("react.suspense"),x=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),p=Symbol.for("react.activity"),_=Symbol.for("react.view_transition"),b=Symbol.iterator;function A(B){return B===null||typeof B!="object"?null:(B=b&&B[b]||B["@@iterator"],typeof B=="function"?B:null)}var w={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},y=Object.assign,S={};function D(B,de,$){this.props=B,this.context=de,this.refs=S,this.updater=$||w}D.prototype.isReactComponent={},D.prototype.setState=function(B,de){if(typeof B!="object"&&typeof B!="function"&&B!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,B,de,"setState")},D.prototype.forceUpdate=function(B){this.updater.enqueueForceUpdate(this,B,"forceUpdate")};function U(){}U.prototype=D.prototype;function O(B,de,$){this.props=B,this.context=de,this.refs=S,this.updater=$||w}var G=O.prototype=new U;G.constructor=O,y(G,D.prototype),G.isPureReactComponent=!0;var z=Array.isArray;function I(){}var j={H:null,A:null,T:null,S:null},N=Object.prototype.hasOwnProperty;function C(B,de,$){var ie=$.ref;return{$$typeof:o,type:B,key:de,ref:ie!==void 0?ie:null,props:$}}function k(B,de){return C(B.type,de,B.props)}function ne(B){return typeof B=="object"&&B!==null&&B.$$typeof===o}function ce(B){var de={"=":"=0",":":"=2"};return"$"+B.replace(/[=:]/g,function($){return de[$]})}var xe=/\/+/g;function fe(B,de){return typeof B=="object"&&B!==null&&B.key!=null?ce(""+B.key):de.toString(36)}function Z(B){switch(B.status){case"fulfilled":return B.value;case"rejected":throw B.reason;default:switch(typeof B.status=="string"?B.then(I,I):(B.status="pending",B.then(function(de){B.status==="pending"&&(B.status="fulfilled",B.value=de)},function(de){B.status==="pending"&&(B.status="rejected",B.reason=de)})),B.status){case"fulfilled":return B.value;case"rejected":throw B.reason}}throw B}function se(B,de,$,ie,be){var ze=typeof B;(ze==="undefined"||ze==="boolean")&&(B=null);var Re=!1;if(B===null)Re=!0;else switch(ze){case"bigint":case"string":case"number":Re=!0;break;case"object":switch(B.$$typeof){case o:case n:Re=!0;break;case v:return Re=B._init,se(Re(B._payload),de,$,ie,be)}}if(Re)return be=be(B),Re=ie===""?"."+fe(B,0):ie,z(be)?($="",Re!=null&&($=Re.replace(xe,"$&/")+"/"),se(be,de,$,"",function(ot){return ot})):be!=null&&(ne(be)&&(be=k(be,$+(be.key==null||B&&B.key===be.key?"":(""+be.key).replace(xe,"$&/")+"/")+Re)),de.push(be)),1;Re=0;var Me=ie===""?".":ie+":";if(z(B))for(var Ge=0;Ge<B.length;Ge++)ie=B[Ge],ze=Me+fe(ie,Ge),Re+=se(ie,de,$,ze,be);else if(Ge=A(B),typeof Ge=="function")for(B=Ge.call(B),Ge=0;!(ie=B.next()).done;)ie=ie.value,ze=Me+fe(ie,Ge++),Re+=se(ie,de,$,ze,be);else if(ze==="object"){if(typeof B.then=="function")return se(Z(B),de,$,ie,be);throw de=String(B),Error("Objects are not valid as a React child (found: "+(de==="[object Object]"?"object with keys {"+Object.keys(B).join(", ")+"}":de)+"). If you meant to render a collection of children, use an array instead.")}return Re}function Q(B,de,$){if(B==null)return B;var ie=[],be=0;return se(B,ie,"","",function(ze){return de.call($,ze,be++)}),ie}function _e(B){if(B._status===-1){var de=B._result,$=de();$.then(function(ie){(B._status===0||B._status===-1)&&(B._status=1,B._result=ie,$.status===void 0&&($.status="fulfilled",$.value=ie))},function(ie){(B._status===0||B._status===-1)&&(B._status=2,B._result=ie,$.status===void 0&&($.status="rejected",$.reason=ie))}),B._status===-1&&(B._status=0,B._result=$)}if(B._status===1)return B._result.default;throw B._result}var ve=typeof reportError=="function"?reportError:function(B){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var de=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof B=="object"&&B!==null&&typeof B.message=="string"?String(B.message):String(B),error:B});if(!window.dispatchEvent(de))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",B);return}console.error(B)};function je(B){var de=j.T,$={};$.types=de!==null?de.types:null,j.T=$;try{var ie=B(),be=j.S;be!==null&&be($,ie),typeof ie=="object"&&ie!==null&&typeof ie.then=="function"&&ie.then(I,ve)}catch(ze){ve(ze)}finally{de!==null&&$.types!==null&&(de.types=$.types),j.T=de}}function ft(B){var de=j.T;if(de!==null){var $=de.types;$===null?de.types=[B]:$.indexOf(B)===-1&&$.push(B)}else je(ft.bind(null,B))}var Mt={map:Q,forEach:function(B,de,$){Q(B,function(){de.apply(this,arguments)},$)},count:function(B){var de=0;return Q(B,function(){de++}),de},toArray:function(B){return Q(B,function(de){return de})||[]},only:function(B){if(!ne(B))throw Error("React.Children.only expected to receive a single React element child.");return B}};return ut.Activity=p,ut.Children=Mt,ut.Component=D,ut.Fragment=a,ut.Profiler=c,ut.PureComponent=O,ut.StrictMode=s,ut.Suspense=g,ut.ViewTransition=_,ut.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=j,ut.__COMPILER_RUNTIME={__proto__:null,c:function(B){return j.H.useMemoCache(B)}},ut.addTransitionType=ft,ut.cache=function(B){return function(){return B.apply(null,arguments)}},ut.cacheSignal=function(){return null},ut.cloneElement=function(B,de,$){if(B==null)throw Error("The argument must be a React element, but you passed "+B+".");var ie=y({},B.props),be=B.key;if(de!=null)for(ze in de.key!==void 0&&(be=""+de.key),de)!N.call(de,ze)||ze==="key"||ze==="__self"||ze==="__source"||ze==="ref"&&de.ref===void 0||(ie[ze]=de[ze]);var ze=arguments.length-2;if(ze===1)ie.children=$;else if(1<ze){for(var Re=Array(ze),Me=0;Me<ze;Me++)Re[Me]=arguments[Me+2];ie.children=Re}return C(B.type,be,ie)},ut.createContext=function(B){return B={$$typeof:d,_currentValue:B,_currentValue2:B,_threadCount:0,Provider:null,Consumer:null},B.Provider=B,B.Consumer={$$typeof:f,_context:B},B},ut.createElement=function(B,de,$){var ie,be={},ze=null;if(de!=null)for(ie in de.key!==void 0&&(ze=""+de.key),de)N.call(de,ie)&&ie!=="key"&&ie!=="__self"&&ie!=="__source"&&(be[ie]=de[ie]);var Re=arguments.length-2;if(Re===1)be.children=$;else if(1<Re){for(var Me=Array(Re),Ge=0;Ge<Re;Ge++)Me[Ge]=arguments[Ge+2];be.children=Me}if(B&&B.defaultProps)for(ie in Re=B.defaultProps,Re)be[ie]===void 0&&(be[ie]=Re[ie]);return C(B,ze,be)},ut.createRef=function(){return{current:null}},ut.forwardRef=function(B){return{$$typeof:h,render:B}},ut.isValidElement=ne,ut.lazy=function(B){return{$$typeof:v,_payload:{_status:-1,_result:B},_init:_e}},ut.memo=function(B,de){return{$$typeof:x,type:B,compare:de===void 0?null:de}},ut.startTransition=je,ut.unstable_useCacheRefresh=function(){return j.H.useCacheRefresh()},ut.use=function(B){return j.H.use(B)},ut.useActionState=function(B,de,$){return j.H.useActionState(B,de,$)},ut.useCallback=function(B,de){return j.H.useCallback(B,de)},ut.useContext=function(B){return j.H.useContext(B)},ut.useDebugValue=function(){},ut.useDeferredValue=function(B,de){return j.H.useDeferredValue(B,de)},ut.useEffect=function(B,de){return j.H.useEffect(B,de)},ut.useEffectEvent=function(B){return j.H.useEffectEvent(B)},ut.useId=function(){return j.H.useId()},ut.useImperativeHandle=function(B,de,$){return j.H.useImperativeHandle(B,de,$)},ut.useInsertionEffect=function(B,de){return j.H.useInsertionEffect(B,de)},ut.useLayoutEffect=function(B,de){return j.H.useLayoutEffect(B,de)},ut.useMemo=function(B,de){return j.H.useMemo(B,de)},ut.useOptimistic=function(B,de){return j.H.useOptimistic(B,de)},ut.useReducer=function(B,de,$){return j.H.useReducer(B,de,$)},ut.useRef=function(B){return j.H.useRef(B)},ut.useState=function(B){return j.H.useState(B)},ut.useSyncExternalStore=function(B,de,$){return j.H.useSyncExternalStore(B,de,$)},ut.useTransition=function(){return j.H.useTransition()},ut.version="19.3.1",ut}var Gg;function yp(){return Gg||(Gg=1,Kd.exports=cb()),Kd.exports}var Hn=yp();const ub=sb(Hn);var Qd={exports:{}},Qo={},Jd={exports:{}},$d={};var Vg;function fb(){return Vg||(Vg=1,(function(o){function n(Z,se){var Q=Z.length;Z.push(se);e:for(;0<Q;){var _e=Q-1>>>1,ve=Z[_e];if(0<c(ve,se))Z[_e]=se,Z[Q]=ve,Q=_e;else break e}}function a(Z){return Z.length===0?null:Z[0]}function s(Z){if(Z.length===0)return null;var se=Z[0],Q=Z.pop();if(Q!==se){Z[0]=Q;e:for(var _e=0,ve=Z.length,je=ve>>>1;_e<je;){var ft=2*(_e+1)-1,Mt=Z[ft],B=ft+1,de=Z[B];if(0>c(Mt,Q))B<ve&&0>c(de,Mt)?(Z[_e]=de,Z[B]=Q,_e=B):(Z[_e]=Mt,Z[ft]=Q,_e=ft);else if(B<ve&&0>c(de,Q))Z[_e]=de,Z[B]=Q,_e=B;else break e}}return se}function c(Z,se){var Q=Z.sortIndex-se.sortIndex;return Q!==0?Q:Z.id-se.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var d=Date,h=d.now();o.unstable_now=function(){return d.now()-h}}var g=[],x=[],v=1,p=null,_=3,b=!1,A=!1,w=!1,y=!1,S=typeof setTimeout=="function"?setTimeout:null,D=typeof clearTimeout=="function"?clearTimeout:null,U=typeof setImmediate<"u"?setImmediate:null;function O(Z){for(var se=a(x);se!==null;){if(se.callback===null)s(x);else if(se.startTime<=Z)s(x),se.sortIndex=se.expirationTime,n(g,se);else break;se=a(x)}}function G(Z){if(w=!1,O(Z),!A)if(a(g)!==null)A=!0,z||(z=!0,ne());else{var se=a(x);se!==null&&fe(G,se.startTime-Z)}}var z=!1,I=-1,j=5,N=-1;function C(){return y?!0:!(o.unstable_now()-N<j)}function k(){if(y=!1,z){var Z=o.unstable_now();N=Z;var se=!0;try{e:{A=!1,w&&(w=!1,D(I),I=-1),b=!0;var Q=_;try{t:{for(O(Z),p=a(g);p!==null&&!(p.expirationTime>Z&&C());){var _e=p.callback;if(typeof _e=="function"){p.callback=null,_=p.priorityLevel;var ve=_e(p.expirationTime<=Z);if(Z=o.unstable_now(),typeof ve=="function"){p.callback=ve,O(Z),se=!0;break t}p===a(g)&&s(g),O(Z)}else s(g);p=a(g)}if(p!==null)se=!0;else{var je=a(x);je!==null&&fe(G,je.startTime-Z),se=!1}}break e}finally{p=null,_=Q,b=!1}se=void 0}}finally{se?ne():z=!1}}}var ne;if(typeof U=="function")ne=function(){U(k)};else if(typeof MessageChannel<"u"){var ce=new MessageChannel,xe=ce.port2;ce.port1.onmessage=k,ne=function(){xe.postMessage(null)}}else ne=function(){S(k,0)};function fe(Z,se){I=S(function(){Z(o.unstable_now())},se)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(Z){Z.callback=null},o.unstable_forceFrameRate=function(Z){0>Z||125<Z?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):j=0<Z?Math.floor(1e3/Z):5},o.unstable_getCurrentPriorityLevel=function(){return _},o.unstable_next=function(Z){switch(_){case 1:case 2:case 3:var se=3;break;default:se=_}var Q=_;_=se;try{return Z()}finally{_=Q}},o.unstable_requestPaint=function(){y=!0},o.unstable_runWithPriority=function(Z,se){switch(Z){case 1:case 2:case 3:case 4:case 5:break;default:Z=3}var Q=_;_=Z;try{return se()}finally{_=Q}},o.unstable_scheduleCallback=function(Z,se,Q){var _e=o.unstable_now();switch(typeof Q=="object"&&Q!==null?(Q=Q.delay,Q=typeof Q=="number"&&0<Q?_e+Q:_e):Q=_e,Z){case 1:var ve=-1;break;case 2:ve=250;break;case 5:ve=1073741823;break;case 4:ve=1e4;break;default:ve=5e3}return ve=Q+ve,Z={id:v++,callback:se,priorityLevel:Z,startTime:Q,expirationTime:ve,sortIndex:-1},Q>_e?(Z.sortIndex=Q,n(x,Z),a(g)===null&&Z===a(x)&&(w?(D(I),I=-1):w=!0,fe(G,Q-_e))):(Z.sortIndex=ve,n(g,Z),A||b||(A=!0,z||(z=!0,ne()))),Z},o.unstable_shouldYield=C,o.unstable_wrapCallback=function(Z){var se=_;return function(){var Q=_;_=se;try{return Z.apply(this,arguments)}finally{_=Q}}}})($d)),$d}var kg;function db(){return kg||(kg=1,Jd.exports=fb()),Jd.exports}var eh={exports:{}},wn={};var Xg;function hb(){if(Xg)return wn;Xg=1;var o=yp();function n(v){var p="https://react.dev/errors/"+v;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var _=2;_<arguments.length;_++)p+="&args[]="+encodeURIComponent(arguments[_])}return"Minified React error #"+v+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function a(){}var s={d:{f:a,r:function(){throw Error(n(522))},D:a,C:a,L:a,m:a,X:a,S:a,M:a},p:0,findDOMNode:null},c=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function h(v,p,_){var b=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:c,key:b==null?null:b===d?d:""+b,children:v,containerInfo:p,implementation:_}}var g=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function x(v,p){if(v==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return wn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,wn.browser=function(v){return{$$typeof:f,_reason:v}},wn.createPortal=function(v,p){var _=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(n(299));return h(v,p,null,_)},wn.flushSync=function(v){var p=g.T,_=s.p;try{if(g.T=null,s.p=2,v)return v()}finally{g.T=p,s.p=_,s.d.f()}},wn.preconnect=function(v,p){typeof v=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,s.d.C(v,p))},wn.prefetchDNS=function(v){typeof v=="string"&&s.d.D(v)},wn.preinit=function(v,p){if(typeof v=="string"&&p&&typeof p.as=="string"){var _=p.as,b=x(_,p.crossOrigin),A=typeof p.integrity=="string"?p.integrity:void 0,w=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;_==="style"?s.d.S(v,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:b,integrity:A,fetchPriority:w}):_==="script"&&s.d.X(v,{crossOrigin:b,integrity:A,fetchPriority:w,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},wn.preinitModule=function(v,p){if(typeof v=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var _=x(p.as,p.crossOrigin);s.d.M(v,{crossOrigin:_,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}}else p==null&&s.d.M(v)},wn.preload=function(v,p){if(typeof v=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var _=p.as,b=x(_,p.crossOrigin);s.d.L(v,_,{crossOrigin:b,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},wn.preloadModule=function(v,p){if(typeof v=="string")if(p){var _=x(p.as,p.crossOrigin);s.d.m(v,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:_,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}else s.d.m(v)},wn.requestFormReset=function(v){s.d.r(v)},wn.unstable_batchedUpdates=function(v,p){return v(p)},wn.useFormState=function(v,p,_){return g.H.useFormState(v,p,_)},wn.useFormStatus=function(){return g.H.useHostTransitionStatus()},wn.version="19.3.1",wn}var jg;function pb(){if(jg)return eh.exports;jg=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(n){console.error(n)}}return o(),eh.exports=hb(),eh.exports}var qg;function mb(){if(qg)return Qo;qg=1;var o=db(),n=yp(),a=pb();function s(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var i=2;i<arguments.length;i++)t+="&args[]="+encodeURIComponent(arguments[i])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function c(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function f(e){for(var t=e,i=t;i&&!i.alternate;)t=i,(t.flags&4098)!==0&&(e=t.return),i=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function d(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function h(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function g(e){if(f(e)!==e)throw Error(s(188))}function x(e){var t=e.alternate;if(!t){if(t=f(e),t===null)throw Error(s(188));return t!==e?null:e}for(var i=e,r=t;;){var l=i.return;if(l===null)break;var u=l.alternate;if(u===null){if(r=l.return,r!==null){i=r;continue}break}if(l.child===u.child){for(u=l.child;u;){if(u===i)return g(l),e;if(u===r)return g(l),t;u=u.sibling}throw Error(s(188))}if(i.return!==r.return)i=l,r=u;else{for(var m=!1,M=l.child;M;){if(M===i){m=!0,i=l,r=u;break}if(M===r){m=!0,r=l,i=u;break}M=M.sibling}if(!m){for(M=u.child;M;){if(M===i){m=!0,i=u,r=l;break}if(M===r){m=!0,r=u,i=l;break}M=M.sibling}if(!m)throw Error(s(189))}}if(i.alternate!==r)throw Error(s(190))}if(i.tag!==3)throw Error(s(188));return i.stateNode.current===i?e:t}function v(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=v(e),t!==null)return t;e=e.sibling}return null}function p(e,t,i,r,l,u){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&i(e,r,l,u)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&p(e.child,t,i,r,l,u))return!0;e=e.sibling}return!1}function _(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function b(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function A(e){var t=[null,null],i=_(e);return i===null||w(t,e,i.child,{foundSelf:!1}),t}function w(e,t,i,r){for(;i!==null;){if(i===t)r.foundSelf=!0;else if(i.tag===5||i.tag===27||i.tag===6){if(r.foundSelf)return e[1]=i,!0;e[0]=i}else if((i.tag!==22||i.memoizedState===null)&&w(e,t,i.child,r))return!0;i=i.sibling}return!1}function y(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(s(559))}}var S=null,D=null;function U(e,t,i){return e===i?!0:e===t?(S=e,!0):!1}function O(e,t,i){return e===i?(D=e,!1):e===t?(D!==null&&(S=e),!0):!1}function G(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function z(e,t,i){for(var r=0,l=e;l;l=i(l))r++;l=0;for(var u=t;u;u=i(u))l++;for(;0<r-l;)e=i(e),r--;for(;0<l-r;)t=i(t),l--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=i(e),t=i(t)}return null}var I=Object.assign,j=Symbol.for("react.element"),N=Symbol.for("react.transitional.element"),C=Symbol.for("react.portal"),k=Symbol.for("react.fragment"),ne=Symbol.for("react.strict_mode"),ce=Symbol.for("react.profiler"),xe=Symbol.for("react.consumer"),fe=Symbol.for("react.context"),Z=Symbol.for("react.forward_ref"),se=Symbol.for("react.suspense"),Q=Symbol.for("react.suspense_list"),_e=Symbol.for("react.memo"),ve=Symbol.for("react.lazy"),je=Symbol.for("react.activity"),ft=Symbol.for("react.legacy_hidden"),Mt=Symbol.for("react.memo_cache_sentinel"),B=Symbol.for("react.view_transition"),de=Symbol.for("react.recoverable"),$=Symbol.iterator;function ie(e){return e===null||typeof e!="object"?null:(e=$&&e[$]||e["@@iterator"],typeof e=="function"?e:null)}var be=Symbol.for("react.client.reference");function ze(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===be?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case k:return"Fragment";case ce:return"Profiler";case ne:return"StrictMode";case se:return"Suspense";case Q:return"SuspenseList";case je:return"Activity";case B:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case C:return"Portal";case fe:return e.displayName||"Context";case xe:return(e._context.displayName||"Context")+".Consumer";case Z:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case _e:return t=e.displayName||null,t!==null?t:ze(e.type)||"Memo";case ve:t=e._payload,e=e._init;try{return ze(e(t))}catch{}}return null}var Re=Array.isArray,Me=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ge=a.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ot={pending:!1,data:null,method:null,action:null},kt=[],H=-1;function lt(e){return{current:e}}function Je(e){0>H||(e.current=kt[H],kt[H]=null,H--)}function et(e,t){H++,kt[H]=e.current,e.current=t}var Be=lt(null),Bt=lt(null),qe=lt(null),rt=lt(null);function L(e,t){switch(et(qe,t),et(Bt,e),et(Be,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Yx(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Yx(t),e=Wx(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Je(Be),et(Be,e)}function E(){Je(Be),Je(Bt),Je(qe)}function te(e){var t=e.memoizedState;t!==null&&(Ds._currentValue=t.memoizedState,et(rt,e)),t=Be.current;var i=Wx(t,e.type);t!==i&&(et(Bt,e),et(Be,i))}function me(e){Bt.current===e&&(Je(Be),Je(Bt)),rt.current===e&&(Je(rt),Ds._currentValue=ot)}var Se,ue;function Ve(e){if(Se===void 0)try{throw Error()}catch(i){var t=i.stack.trim().match(/\n( *(at )?)/);Se=t&&t[1]||"",ue=-1<i.stack.indexOf(`
    at`)?" (<anonymous>)":-1<i.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Se+e+ue}var Ue=!1;function Ke(e,t){if(!e||Ue)return"";Ue=!0;var i=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var pe=function(){throw Error()};if(Object.defineProperty(pe.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(pe,[])}catch(Ne){var X=Ne}Reflect.construct(e,[],pe)}else{try{pe.call()}catch(Ne){X=Ne}pe=!1;try{var ee=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),pe=!0,new e}finally{pe&&(ee!==void 0?Object.defineProperty(e.prototype,"props",ee):delete e.prototype.props)}}}else{try{throw Error()}catch(Ne){X=Ne}(pe=e())&&typeof pe.catch=="function"&&pe.catch(function(){})}}catch(Ne){if(Ne&&X&&typeof Ne.stack=="string")return[Ne.stack,X.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var u=r.DetermineComponentFrameRoot(),m=u[0],M=u[1];if(m&&M){var P=m.split(`
`),Y=M.split(`
`);for(l=r=0;r<P.length&&!P[r].includes("DetermineComponentFrameRoot");)r++;for(;l<Y.length&&!Y[l].includes("DetermineComponentFrameRoot");)l++;if(r===P.length||l===Y.length)for(r=P.length-1,l=Y.length-1;1<=r&&0<=l&&P[r]!==Y[l];)l--;for(;1<=r&&0<=l;r--,l--)if(P[r]!==Y[l]){if(r!==1||l!==1)do if(r--,l--,0>l||P[r]!==Y[l]){var ae=`
`+P[r].replace(" at new "," at ");return e.displayName&&ae.includes("<anonymous>")&&(ae=ae.replace("<anonymous>",e.displayName)),ae}while(1<=r&&0<=l);break}}}finally{Ue=!1,Error.prepareStackTrace=i}return(i=e?e.displayName||e.name:"")?Ve(i):""}function Ye(e,t){switch(e.tag){case 26:case 27:case 5:return Ve(e.type);case 16:return Ve("Lazy");case 13:return e.child!==t&&t!==null?Ve("Suspense Fallback"):Ve("Suspense");case 19:return Ve("SuspenseList");case 0:case 15:return Ke(e.type,!1);case 11:return Ke(e.type.render,!1);case 1:return Ke(e.type,!0);case 31:return Ve("Activity");case 30:return Ve("ViewTransition");default:return""}}function ye(e){try{var t="",i=null;do t+=Ye(e,i),i=e,e=e.return;while(e);return t}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var Ce=Object.prototype.hasOwnProperty,tt=o.unstable_scheduleCallback,$e=o.unstable_cancelCallback,Fe=o.unstable_shouldYield,st=o.unstable_requestPaint,F=o.unstable_now,Le=o.unstable_getCurrentPriorityLevel,we=o.unstable_ImmediatePriority,De=o.unstable_UserBlockingPriority,Ee=o.unstable_NormalPriority,ge=o.unstable_LowPriority,ke=o.unstable_IdlePriority,ct=o.log,qt=o.unstable_setDisableYieldValue,Ct=null,Jt=null;function ln(e){if(typeof ct=="function"&&qt(e),Jt&&typeof Jt.setStrictMode=="function")try{Jt.setStrictMode(Ct,e)}catch{}}var On=Math.clz32?Math.clz32:Qi,ml=Math.log,xl=Math.LN2;function Qi(e){return e>>>=0,e===0?32:31-(ml(e)/xl|0)|0}var Ca=256,dr=262144,hr=4194304;function li(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function pr(e,t,i){var r=e.pendingLanes;if(r===0)return 0;var l=0,u=e.suspendedLanes,m=e.pingedLanes;e=e.warmLanes;var M=r&134217727;return M!==0?(r=M&~u,r!==0?l=li(r):(m&=M,m!==0?l=li(m):i||(i=M&~e,i!==0&&(l=li(i))))):(M=r&~u,M!==0?l=li(M):m!==0?l=li(m):i||(i=r&~e,i!==0&&(l=li(i)))),l===0?0:t!==0&&t!==l&&(t&u)===0&&(u=l&-l,i=t&-t,u>=i||u===32&&(i&4194048)!==0)?t:l}function zi(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function ao(e,t){(t&8)!==0&&(t|=t&32);var i=e.entangledLanes;if(i!==0)for(e=e.entanglements,i&=t;0<i;){var r=31-On(i),l=1<<r;t|=e[r],i&=~l}return t}function gl(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function _l(){var e=hr;return hr<<=1,(hr&62914560)===0&&(hr=4194304),e}function ro(e){for(var t=[],i=0;31>i;i++)t.push(e);return t}function mr(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Mu(e,t,i,r,l,u){var m=e.pendingLanes;e.pendingLanes=i,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=i,e.entangledLanes&=i,e.errorRecoveryDisabledLanes&=i,e.shellSuspendCounter=0;var M=e.entanglements,P=e.expirationTimes,Y=e.hiddenUpdates;for(i=m&~i;0<i;){var ae=31-On(i),pe=1<<ae;M[ae]=0,P[ae]=-1;var X=Y[ae];if(X!==null)for(Y[ae]=null,ae=0;ae<X.length;ae++){var ee=X[ae];ee!==null&&(ee.lane&=-536870913)}i&=~pe}r!==0&&vl(e,r,0),u!==0&&l===0&&e.tag!==0&&(e.suspendedLanes|=u&~(m&~t))}function vl(e,t,i){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-On(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|1073741824|i&261930}function Sl(e,t){var i=e.entangledLanes|=t;for(e=e.entanglements;i;){var r=31-On(i),l=1<<r;l&t|e[r]&t&&(e[r]|=t),i&=~l}}function R(e,t){var i=t&-t;return i=(i&42)!==0?1:W(i),(i&(e.suspendedLanes|t))!==0?0:i}function W(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function re(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function oe(){var e=Ge.p;return e!==0?e:(e=window.event,e===void 0?32:Ng(e.type))}function K(e,t){var i=Ge.p;try{return Ge.p=e,t()}finally{Ge.p=i}}var Te=Math.random().toString(36).slice(2),Ae="__reactFiber$"+Te,Oe="__reactProps$"+Te,Ie="__reactContainer$"+Te,nt="__reactEvents$"+Te,at="__reactListeners$"+Te,Qe="__reactHandles$"+Te,_t="__reactResources$"+Te,wt="__reactMarker$"+Te,Yt="__reactLoad$"+Te;function Wt(e){delete e[Ae],delete e[Oe],delete e[at],delete e[Qe]}function Rt(e){var t;if(t=e[Ae])return t;for(var i=e.parentNode;i;){if(t=i[Ie]||i[Ae]){if(i=t.alternate,t.child!==null||i!==null&&i.child!==null)for(e=fg(e);e!==null;){if(i=e[Ae])return i;e=fg(e)}return t}e=i,i=e.parentNode}return null}function We(e){if(e=e[Ae]||e[Ie]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Ft(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(s(33))}function vt(e){var t=e[_t];return t||(t=e[_t]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function Lt(e){e[wt]=!0}function Ji(e){e[Yt]=void 0}var Dn=new Set,wa={};function zt(e,t){an(e,t),an(e+"Capture",t)}function an(e,t){for(wa[e]=t,e=0;e<t.length;e++)Dn.add(t[e])}var Vn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),_n={},Mn={};function so(e){return Ce.call(Mn,e)?!0:Ce.call(_n,e)?!1:Vn.test(e)?Mn[e]=!0:(_n[e]=!0,!1)}var xt=!1;function Lp(){var e=xt;return xt=!1,e}function yl(e,t,i){if(so(t))if(i===null)e.removeAttribute(t);else{switch(typeof i){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var r=t.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,i)}}function bl(e,t,i){if(i===null)e.removeAttribute(t);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,i)}}function $i(e,t,i,r){if(r===null)e.removeAttribute(i);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(i);return}e.setAttributeNS(t,i,r)}}function Qn(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Op(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Av(e,t,i){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var l=r.get,u=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return l.call(this)},set:function(m){i=""+m,u.call(this,m)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return i},setValue:function(m){i=""+m},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Eu(e){if(!e._valueTracker){var t=Op(e)?"checked":"value";e._valueTracker=Av(e,t,""+e[t])}}function zp(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var i=t.getValue(),r="";return e&&(r=Op(e)?e.checked?"true":"false":e.value),e=r,e!==i?(t.setValue(e),!0):!1}var Rv=/[\n"\\]/g;function ci(e){return e.replace(Rv,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Tu(e,t,i,r,l,u,m,M){e.name="",m!=null&&typeof m!="function"&&typeof m!="symbol"&&typeof m!="boolean"?e.type=m:e.removeAttribute("type"),t!=null?m==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+Qn(t)):e.value!==""+Qn(t)&&(e.value=""+Qn(t)):m!=="submit"&&m!=="reset"||e.removeAttribute("value"),t!=null?m==="number"&&e.value==t?Au(e,Qn(e.value)):Au(e,Qn(t)):i!=null?Au(e,Qn(i)):r!=null&&e.removeAttribute("value"),l==null&&u!=null&&(e.defaultChecked=!!u),l!=null&&(e.checked=l&&typeof l!="function"&&typeof l!="symbol"),M!=null&&typeof M!="function"&&typeof M!="symbol"&&typeof M!="boolean"?e.name=""+Qn(M):e.removeAttribute("name")}function Pp(e,t,i,r,l,u,m,M){if(u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(e.type=u),t!=null||i!=null){if(!(u!=="submit"&&u!=="reset"||t!=null)){Eu(e);return}i=i!=null?""+Qn(i):"",t=t!=null?""+Qn(t):i,M||t===e.value||(e.value=t),e.defaultValue=t}r=r??l,r=typeof r!="function"&&typeof r!="symbol"&&!!r,e.checked=M?e.checked:!!r,e.defaultChecked=!!r,m!=null&&typeof m!="function"&&typeof m!="symbol"&&typeof m!="boolean"&&(e.name=m),Eu(e)}function Au(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function Wr(e,t,i,r){if(e=e.options,t){t={};for(var l=0;l<i.length;l++)t["$"+i[l]]=!0;for(i=0;i<e.length;i++)l=t.hasOwnProperty("$"+e[i].value),e[i].selected!==l&&(e[i].selected=l),l&&r&&(e[i].defaultSelected=!0)}else{for(i=""+Qn(i),t=null,l=0;l<e.length;l++){if(e[l].value===i){e[l].selected=!0,r&&(e[l].defaultSelected=!0);return}t!==null||e[l].disabled||(t=e[l])}t!==null&&(t.selected=!0)}}function Ip(e,t,i){if(t!=null&&(t=""+Qn(t),t!==e.value&&(e.value=t),i==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=i!=null?""+Qn(i):""}function Bp(e,t,i,r){if(t==null){if(r!=null){if(i!=null)throw Error(s(92));if(Re(r)){if(1<r.length)throw Error(s(93));r=r[0]}i=r}i==null&&(i=""),t=i}i=Qn(t),e.defaultValue=i,r=e.textContent,r===i&&r!==""&&r!==null&&(e.value=r),Eu(e)}function Zr(e,t){if(t){var i=e.firstChild;if(i&&i===e.lastChild&&i.nodeType===3){i.nodeValue=t;return}}e.textContent=t}var Cv=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Fp(e,t,i){var r=t.indexOf("--")===0;i==null||typeof i=="boolean"||i===""?r?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":r?e.setProperty(t,i):typeof i!="number"||i===0||Cv.has(t)?t==="float"?e.cssFloat=i:e[t]=(""+i).trim():e[t]=i+"px"}function Hp(e,t,i){if(t!=null&&typeof t!="object")throw Error(s(62));if(e=e.style,i!=null){for(var r in i)!i.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf("--")===0?e.setProperty(r,""):r==="float"?e.cssFloat="":e[r]="",xt=!0);for(var l in t)r=t[l],t.hasOwnProperty(l)&&i[l]!==r&&(Fp(e,l,r),xt=!0)}else for(var u in t)t.hasOwnProperty(u)&&Fp(e,u,t[u])}function Ru(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var wv=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Dv=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Ml(e){return Dv.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Pi(){}var Cu=null;function wu(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Kr=null,Qr=null;function Gp(e){var t=We(e);if(t&&(e=t.stateNode)){var i=e[Oe]||null;e:switch(e=t.stateNode,t.type){case"input":if(Tu(e,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name),t=i.name,i.type==="radio"&&t!=null){for(i=e;i.parentNode;)i=i.parentNode;for(i=i.querySelectorAll('input[name="'+ci(""+t)+'"][type="radio"]'),t=0;t<i.length;t++){var r=i[t];if(r!==e&&r.form===e.form){var l=r[Oe]||null;if(!l)throw Error(s(90));Tu(r,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(t=0;t<i.length;t++)r=i[t],r.form===e.form&&zp(r)}break e;case"textarea":Ip(e,i.value,i.defaultValue);break e;case"select":t=i.value,t!=null&&Wr(e,!!i.multiple,t,!1)}}}var Du=!1;function Vp(e,t,i){if(Du)return e(t,i);Du=!0;try{var r=e(t);return r}finally{if(Du=!1,(Kr!==null||Qr!==null)&&(Mc(),Kr&&(t=Kr,e=Qr,Qr=Kr=null,Gp(t),e)))for(t=0;t<e.length;t++)Gp(e[t])}}function oo(e,t){var i=e.stateNode;if(i===null)return null;var r=i[Oe]||null;if(r===null)return null;i=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(i&&typeof i!="function")throw Error(s(231,t,typeof i));return i}var ea=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Nu=!1;if(ea)try{var lo={};Object.defineProperty(lo,"passive",{get:function(){Nu=!0}}),window.addEventListener("test",lo,lo),window.removeEventListener("test",lo,lo)}catch{Nu=!1}var Da=null,Uu=null,El=null;function kp(){if(El)return El;var e,t=Uu,i=t.length,r,l="value"in Da?Da.value:Da.textContent,u=l.length;for(e=0;e<i&&t[e]===l[e];e++);var m=i-e;for(r=1;r<=m&&t[i-r]===l[u-r];r++);return El=l.slice(e,1<r?1-r:void 0)}function Tl(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Al(){return!0}function Xp(){return!1}function zn(e){function t(i,r,l,u,m){this._reactName=i,this._targetInst=l,this.type=r,this.nativeEvent=u,this.target=m,this.currentTarget=null;for(var M in e)e.hasOwnProperty(M)&&(i=e[M],this[M]=i?i(u):u[M]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?Al:Xp,this.isPropagationStopped=Xp,this}return I(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var i=this.nativeEvent;i&&(i.preventDefault?i.preventDefault():typeof i.returnValue!="unknown"&&(i.returnValue=!1),this.isDefaultPrevented=Al)},stopPropagation:function(){var i=this.nativeEvent;i&&(i.stopPropagation?i.stopPropagation():typeof i.cancelBubble!="unknown"&&(i.cancelBubble=!0),this.isPropagationStopped=Al)},persist:function(){},isPersistent:Al}),t}var Na={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Rl=zn(Na),co=I({},Na,{view:0,detail:0}),Nv=zn(co),Lu,Ou,uo,Cl=I({},co,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Pu,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==uo&&(uo&&e.type==="mousemove"?(Lu=e.screenX-uo.screenX,Ou=e.screenY-uo.screenY):Ou=Lu=0,uo=e),Lu)},movementY:function(e){return"movementY"in e?e.movementY:Ou}}),jp=zn(Cl),Uv=I({},Cl,{dataTransfer:0}),Lv=zn(Uv),Ov=I({},co,{relatedTarget:0}),zu=zn(Ov),zv=I({},Na,{animationName:0,elapsedTime:0,pseudoElement:0}),Pv=zn(zv),Iv=I({},Na,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Bv=zn(Iv),Fv=I({},Na,{data:0}),qp=zn(Fv),Hv={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Gv={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Vv={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function kv(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Vv[e])?!!t[e]:!1}function Pu(){return kv}var Xv=I({},co,{key:function(e){if(e.key){var t=Hv[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Tl(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Gv[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Pu,charCode:function(e){return e.type==="keypress"?Tl(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Tl(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),jv=zn(Xv),qv=I({},Cl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Yp=zn(qv),Yv=I({},Na,{submitter:0}),Wv=zn(Yv),Zv=I({},co,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Pu}),Kv=zn(Zv),Qv=I({},Na,{propertyName:0,elapsedTime:0,pseudoElement:0}),Jv=zn(Qv),$v=I({},Cl,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),eS=zn($v),tS=I({},Na,{newState:0,oldState:0,source:0}),nS=zn(tS),iS=[9,13,27,32],Iu=ea&&"CompositionEvent"in window,fo=null;ea&&"documentMode"in document&&(fo=document.documentMode);var aS=ea&&"TextEvent"in window&&!fo,Wp=ea&&(!Iu||fo&&8<fo&&11>=fo),Zp=" ",Kp=!1;function Qp(e,t){switch(e){case"keyup":return iS.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Jp(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Jr=!1;function rS(e,t){switch(e){case"compositionend":return Jp(t);case"keypress":return t.which!==32?null:(Kp=!0,Zp);case"textInput":return e=t.data,e===Zp&&Kp?null:e;default:return null}}function sS(e,t){if(Jr)return e==="compositionend"||!Iu&&Qp(e,t)?(e=kp(),El=Uu=Da=null,Jr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Wp&&t.locale!=="ko"?null:t.data;default:return null}}var oS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function $p(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!oS[e.type]:t==="textarea"}function e0(e,t,i,r){Kr?Qr?Qr.push(r):Qr=[r]:Kr=r,t=wc(t,"onChange"),0<t.length&&(i=new Rl("onChange","change",null,i,r),e.push({event:i,listeners:t}))}var ho=null,po=null;function lS(e){Gx(e,0)}function wl(e){var t=Ft(e);if(zp(t))return e}function t0(e,t){if(e==="change")return t}var n0=!1;if(ea){var Bu;if(ea){var Fu="oninput"in document;if(!Fu){var i0=document.createElement("div");i0.setAttribute("oninput","return;"),Fu=typeof i0.oninput=="function"}Bu=Fu}else Bu=!1;n0=Bu&&(!document.documentMode||9<document.documentMode)}function a0(){ho&&(ho.detachEvent("onpropertychange",r0),po=ho=null)}function r0(e){if(e.propertyName==="value"&&wl(po)){var t=[];e0(t,po,e,wu(e)),Vp(lS,t)}}function cS(e,t,i){e==="focusin"?(a0(),ho=t,po=i,ho.attachEvent("onpropertychange",r0)):e==="focusout"&&a0()}function uS(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return wl(po)}function fS(e,t){if(e==="click")return wl(t)}function dS(e,t){if(e==="input"||e==="change")return wl(t)}function hS(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Jn=typeof Object.is=="function"?Object.is:hS;function mo(e,t){if(Jn(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var i=Object.keys(e),r=Object.keys(t);if(i.length!==r.length)return!1;for(r=0;r<i.length;r++){var l=i[r];if(!Ce.call(t,l)||!Jn(e[l],t[l]))return!1}return!0}function Hu(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function s0(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function o0(e,t){var i=s0(e);e=0;for(var r;i;){if(i.nodeType===3){if(r=e+i.textContent.length,e<=t&&r>=t)return{node:i,offset:t-e};e=r}e:{for(;i;){if(i.nextSibling){i=i.nextSibling;break e}i=i.parentNode}i=void 0}i=s0(i)}}function l0(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?l0(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function c0(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Hu(e.document);t instanceof e.HTMLIFrameElement;){try{var i=typeof t.contentWindow.location.href=="string"}catch{i=!1}if(i)e=t.contentWindow;else break;t=Hu(e.document)}return t}function Gu(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var pS=ea&&"documentMode"in document&&11>=document.documentMode,$r=null,Vu=null,xo=null,ku=!1;function u0(e,t,i){var r=i.window===i?i.document:i.nodeType===9?i:i.ownerDocument;ku||$r==null||$r!==Hu(r)||(r=$r,"selectionStart"in r&&Gu(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),xo&&mo(xo,r)||(xo=r,r=wc(Vu,"onSelect"),0<r.length&&(t=new Rl("onSelect","select",null,t,i),e.push({event:t,listeners:r}),t.target=$r)))}function xr(e,t){var i={};return i[e.toLowerCase()]=t.toLowerCase(),i["Webkit"+e]="webkit"+t,i["Moz"+e]="moz"+t,i}var es={animationend:xr("Animation","AnimationEnd"),animationiteration:xr("Animation","AnimationIteration"),animationstart:xr("Animation","AnimationStart"),transitionrun:xr("Transition","TransitionRun"),transitionstart:xr("Transition","TransitionStart"),transitioncancel:xr("Transition","TransitionCancel"),transitionend:xr("Transition","TransitionEnd")},Xu={},f0={};ea&&(f0=document.createElement("div").style,"AnimationEvent"in window||(delete es.animationend.animation,delete es.animationiteration.animation,delete es.animationstart.animation),"TransitionEvent"in window||delete es.transitionend.transition);function gr(e){if(Xu[e])return Xu[e];if(!es[e])return e;var t=es[e],i;for(i in t)if(t.hasOwnProperty(i)&&i in f0)return Xu[e]=t[i];return e}var d0=gr("animationend"),h0=gr("animationiteration"),p0=gr("animationstart"),mS=gr("transitionrun"),xS=gr("transitionstart"),gS=gr("transitioncancel"),m0=gr("transitionend"),x0=new Map,ju="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");ju.push("scrollEnd");function bi(e,t){x0.set(e,t),zt(t,[e])}var _S=0;function ta(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=Ai.identifierPrefix;var i=_S++;return e="_"+e+"t_"+i.toString(32)+"_",t.autoName=e}function g0(e){if(e==null||typeof e=="string")return e;var t=null,i=Ss;if(i!==null)for(var r=0;r<i.length;r++){var l=e[i[r]];if(l!=null){if(l==="none")return"none";t=t==null?l:t+(" "+l)}}return t??e.default}function na(e,t){return e=g0(e),t=g0(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var Dl=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},ui=[],ts=0,qu=0;function Nl(){for(var e=ts,t=qu=ts=0;t<e;){var i=ui[t];ui[t++]=null;var r=ui[t];ui[t++]=null;var l=ui[t];ui[t++]=null;var u=ui[t];if(ui[t++]=null,r!==null&&l!==null){var m=r.pending;m===null?l.next=l:(l.next=m.next,m.next=l),r.pending=l}u!==0&&_0(i,l,u)}}function Ul(e,t,i,r){ui[ts++]=e,ui[ts++]=t,ui[ts++]=i,ui[ts++]=r,qu|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function Yu(e,t,i,r){return Ul(e,t,i,r),Ll(e)}function _r(e,t){return Ul(e,null,null,t),Ll(e)}function _0(e,t,i){e.lanes|=i;var r=e.alternate;r!==null&&(r.lanes|=i);for(var l=!1,u=e.return;u!==null;)u.childLanes|=i,r=u.alternate,r!==null&&(r.childLanes|=i),u.tag===22&&(e=u.stateNode,e===null||e._visibility&1||(l=!0)),e=u,u=u.return;return e.tag===3?(u=e.stateNode,l&&t!==null&&(l=31-On(i),e=u.hiddenUpdates,r=e[l],r===null?e[l]=[t]:r.push(t),t.lane=i|536870912),u):null}function Ll(e){if(50<Bo)throw Bo=0,bc=null,Error(s(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var ns={};function vS(e,t,i,r){this.tag=e,this.key=i,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function kn(e,t,i,r){return new vS(e,t,i,r)}function Wu(e){return e=e.prototype,!(!e||!e.isReactComponent)}function ia(e,t){var i=e.alternate;return i===null?(i=kn(e.tag,t,e.key,e.mode),i.elementType=e.elementType,i.type=e.type,i.stateNode=e.stateNode,i.alternate=e,e.alternate=i):(i.pendingProps=t,i.type=e.type,i.flags=0,i.subtreeFlags=0,i.deletions=null),i.flags=e.flags&1206910976,i.childLanes=e.childLanes,i.lanes=e.lanes,i.child=e.child,i.memoizedProps=e.memoizedProps,i.memoizedState=e.memoizedState,i.updateQueue=e.updateQueue,t=e.dependencies,i.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},i.sibling=e.sibling,i.index=e.index,i.ref=e.ref,i.refCleanup=e.refCleanup,i}function v0(e,t){e.flags&=1206910978;var i=e.alternate;return i===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=i.childLanes,e.lanes=i.lanes,e.child=i.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=i.memoizedProps,e.memoizedState=i.memoizedState,e.updateQueue=i.updateQueue,e.type=i.type,t=i.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Ol(e,t,i,r,l,u){var m=0;if(r=e,typeof r=="function")Wu(r)&&(m=1);else if(typeof r=="string")m=Yy(e,i,Be.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(r){case je:return e=kn(31,i,t,l),e.elementType=je,e.lanes=u,e;case k:return vr(i.children,l,u,t);case ne:m=8,l|=24;break;case ce:return e=kn(12,i,t,l|2),e.elementType=ce,e.lanes=u,e;case se:return e=kn(13,i,t,l),e.elementType=se,e.lanes=u,e;case Q:return e=kn(19,i,t,l),e.elementType=Q,e.lanes=u,e;case ft:case B:return e=l|32,e=kn(30,i,t,e),e.elementType=B,e.lanes=u,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case fe:m=10;break e;case xe:m=9;break e;case Z:m=11;break e;case _e:m=14;break e;case ve:m=16,r=null;break e}m=29,i=Error(s(130,e===null?"null":typeof e,"")),r=null}return t=kn(m,i,t,l),t.elementType=e,t.type=r,t.lanes=u,t}function vr(e,t,i,r){return e=kn(7,e,r,t),e.lanes=i,e}function Zu(e,t,i){return e=kn(6,e,null,t),e.lanes=i,e}function S0(e){var t=kn(18,null,null,0);return t.stateNode=e,t}function Ku(e,t,i){return t=kn(4,e.children!==null?e.children:[],e.key,t),t.lanes=i,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var y0=new WeakMap;function fi(e,t){if(typeof e=="object"&&e!==null){var i=y0.get(e);return i!==void 0?i:(t={value:e,source:t,stack:ye(t)},y0.set(e,t),t)}return{value:e,source:t,stack:ye(t)}}var is=[],as=0,zl=null,go=0,di=[],hi=0,Ua=null,Ii=1,Bi="";function aa(e,t){is[as++]=go,is[as++]=zl,zl=e,go=t}function b0(e,t,i){di[hi++]=Ii,di[hi++]=Bi,di[hi++]=Ua,Ua=e;var r=Ii;e=Bi;var l=32-On(r)-1;r&=~(1<<l),i+=1;var u=32-On(t)+l;if(30<u){var m=l-l%5;u=(r&(1<<m)-1).toString(32),r>>=m,l-=m,Ii=1<<32-On(t)+l|i<<l|r,Bi=u+e}else Ii=1<<u|i<<l|r,Bi=e}function Pl(e){e.return!==null&&(aa(e,1),b0(e,1,0))}function Qu(e){for(;e===zl;)zl=is[--as],is[as]=null,go=is[--as],is[as]=null;for(;e===Ua;)Ua=di[--hi],di[hi]=null,Bi=di[--hi],di[hi]=null,Ii=di[--hi],di[hi]=null}function M0(e,t){di[hi++]=Ii,di[hi++]=Bi,di[hi++]=Ua,Ii=t.id,Bi=t.overflow,Ua=e}var vn=null,Kt=null,St=!1,La=null,pi=!1,Ju=Error(s(519));function Oa(e){var t=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw _o(fi(t,e)),Ju}function E0(e){var t=e.stateNode,i=e.type,r=e.memoizedProps;switch(t[Ae]=e,t[Oe]=r,i){case"dialog":bt("cancel",t),bt("close",t);break;case"iframe":case"object":case"embed":bt("load",t);break;case"video":case"audio":for(i=0;i<Ho.length;i++)bt(Ho[i],t);break;case"source":bt("error",t);break;case"img":case"image":case"link":bt("error",t),bt("load",t);break;case"details":bt("toggle",t);break;case"input":bt("invalid",t),Pp(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":bt("invalid",t);break;case"textarea":bt("invalid",t),Bp(t,r.value,r.defaultValue,r.children)}i=r.children,typeof i!="string"&&typeof i!="number"&&typeof i!="bigint"||t.textContent===""+i||r.suppressHydrationWarning===!0||jx(t.textContent,i)?(r.popover!=null&&(bt("beforetoggle",t),bt("toggle",t)),r.onScroll!=null&&bt("scroll",t),r.onScrollEnd!=null&&bt("scrollend",t),r.onClick!=null&&(t.onclick=Pi),t=!0):t=!1,t||Oa(e,!0)}function Il(e){for(vn=e.return;vn;)switch(vn.tag){case 5:case 31:case 13:pi=!1;return;case 27:case 3:pi=!0;return;default:vn=vn.return}}function rs(e){if(e!==vn)return!1;if(!St)return Il(e),St=!0,!1;var t=e.tag,i;if((i=t!==3&&t!==27)&&((i=t===5)&&(i=e.type,i=!(i!=="form"&&i!=="button")||wd(e.type,e.memoizedProps)),i=!i),i&&Kt&&Oa(e),Il(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));Kt=ug(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));Kt=ug(e)}else t===27?(t=Kt,Ka(e.type)?(e=Bd,Bd=null,Kt=e):Kt=t):Kt=vn?xi(e.stateNode.nextSibling):null;return!0}function Sr(){Kt=vn=null,St=!1}function $u(){var e=La;return e!==null&&(qn===null?qn=e:qn.push.apply(qn,e),La=null),e}function _o(e){La===null?La=[e]:La.push(e)}var ef=lt(null),yr=null,ra=null;function za(e,t,i){et(ef,t._currentValue),t._currentValue=i}function sa(e){e._currentValue=ef.current,Je(ef)}function Bl(e,t,i){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===i)break;e=e.return}}function tf(e,t,i,r){var l=e.child;for(l!==null&&(l.return=e);l!==null;){var u=l.dependencies;if(u!==null){var m=l.child;u=u.firstContext;e:for(;u!==null;){var M=u;u=l;for(var P=0;P<t.length;P++)if(M.context===t[P]){u.lanes|=i,M=u.alternate,M!==null&&(M.lanes|=i),Bl(u.return,i,e),r||(m=null);break e}u=M.next}}else if(l.tag===18){if(m=l.return,m===null)throw Error(s(341));m.lanes|=i,u=m.alternate,u!==null&&(u.lanes|=i),Bl(m,i,e),m=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=i,m=l.alternate,m!==null&&(m.lanes|=i),Bl(l.return,i,e),m=l.child,m=m!==null?m.sibling:null):m=l.child;if(m!==null)m.return=l;else for(m=l;m!==null;){if(m===e){m=null;break}if(l=m.sibling,l!==null){l.return=m.return,m=l;break}m=m.return}l=m}}function br(e,t,i,r){e=null;for(var l=t,u=!1;l!==null;){if(!u){if((l.flags&524288)!==0)u=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var m=l.alternate;if(m===null)throw Error(s(387));if(m=m.memoizedProps,m!==null){var M=l.type;Jn(l.pendingProps.value,m.value)||(e!==null?e.push(M):e=[M])}}else if(l===rt.current){if(m=l.alternate,m===null)throw Error(s(387));m.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(e!==null?e.push(Ds):e=[Ds])}l=l.return}return e!==null&&tf(t,e,i,r),t.flags|=262144,e!==null}function Fl(e){for(e=e.firstContext;e!==null;){if(!Jn(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Mr(e){yr=e,ra=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function En(e){return T0(yr,e)}function Hl(e,t){return yr===null&&Mr(e),T0(e,t)}function T0(e,t){var i=t._currentValue;if(t={context:t,memoizedValue:i,next:null},ra===null){if(e===null)throw Error(s(308));ra=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else ra=ra.next=t;return i}var SS=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(i,r){e.push(r)}};this.abort=function(){t.aborted=!0,e.forEach(function(i){return i()})}},yS=o.unstable_scheduleCallback,bS=o.unstable_NormalPriority,cn={$$typeof:fe,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function nf(){return{controller:new SS,data:new Map,refCount:0}}function vo(e){e.refCount--,e.refCount===0&&yS(bS,function(){e.controller.abort()})}function A0(e,t){if((e.pendingLanes&4194048)!==0){var i=e.transitionTypes;for(i===null&&(i=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];i.indexOf(r)===-1&&i.push(r)}}}var So=null;function MS(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var yo=null,af=0,Er=0,ss=null;function ES(e,t){if(yo===null){var i=yo=[];af=0,Er=Sd(),ss={status:"pending",value:void 0,then:function(r){i.push(r)}}}return af++,t.then(R0,R0),t}function R0(){if(--af===0&&(So=null,yo!==null)){ss!==null&&(ss.status="fulfilled");var e=yo;yo=null,Er=0,ss=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function TS(e,t){var i=[],r={status:"pending",value:null,reason:null,then:function(l){i.push(l)}};return e.then(function(){r.status="fulfilled",r.value=t;for(var l=0;l<i.length;l++)(0,i[l])(t)},function(l){for(r.status="rejected",r.reason=l,l=0;l<i.length;l++)(0,i[l])(void 0)}),r}var C0=Me.S;Me.S=function(e,t){if(Sx=F(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&ES(e,t),So!==null)for(var i=Es;i!==null;)A0(i,So),i=i.next;if(i=e.types,i!==null){for(var r=Es;r!==null;)A0(r,i),r=r.next;if(Er!==0){r=So,r===null&&(r=So=[]);for(var l=0;l<i.length;l++){var u=i[l];r.indexOf(u)===-1&&r.push(u)}}}C0!==null&&C0(e,t)};var Tr=lt(null);function rf(){var e=Tr.current;return e!==null?e:Zt.pooledCache}function Gl(e,t){t===null?et(Tr,Tr.current):et(Tr,t.pool)}function w0(){var e=rf();return e===null?null:{parent:cn._currentValue,pool:e}}var os=Error(s(460)),sf=Error(s(474)),Vl=Error(s(542)),kl={then:function(){}};function D0(e){return e=e.status,e==="fulfilled"||e==="rejected"}function N0(e,t,i){switch(i=e[i],i===void 0?e.push(t):i!==t&&(t.then(Pi,Pi),t=i),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,L0(e),e===void 0&&!("reason"in t)?Error(s(600)):e;default:if(typeof t.status=="string")t.then(Pi,Pi);else{if(e=Zt,e!==null&&100<e.shellSuspendCounter)throw Error(s(482));e=t,e.status="pending",e.then(function(r){if(t.status==="pending"){var l=t;l.status="fulfilled",l.value=r}},function(r){if(t.status==="pending"){var l=t;l.status="rejected",l.reason=r}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,L0(e),e}throw Rr=t,os}}function Ar(e){try{var t=e._init;return t(e._payload)}catch(i){throw i!==null&&typeof i=="object"&&typeof i.then=="function"?(Rr=i,os):i}}var Rr=null;function U0(){if(Rr===null)throw Error(s(459));var e=Rr;return Rr=null,e}function L0(e){if(e===os||e===Vl)throw Error(s(483))}var ls=null,bo=0;function Xl(e){var t=bo;return bo+=1,ls===null&&(ls=[]),N0(ls,e,t)}function Pa(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function jl(e,t){throw t.$$typeof===j?Error(s(525)):(e=Object.prototype.toString.call(t),Error(s(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function O0(e){function t(q,V){if(e){var J=q.deletions;J===null?(q.deletions=[V],q.flags|=16):J.push(V)}}function i(q,V){if(!e)return null;for(;V!==null;)t(q,V),V=V.sibling;return null}function r(q){for(var V=new Map;q!==null;)q.key===null?V.set(q.index,q):V.set(q.key,q),q=q.sibling;return V}function l(q,V){return q=ia(q,V),q.index=0,q.sibling=null,q}function u(q,V,J){return q.index=J,e?(J=q.alternate,J!==null?(J=J.index,J<V?(q.flags|=2,V):J):(q.flags|=134217730,V)):(q.flags|=1048576,V)}function m(q){return e&&q.alternate===null&&(q.flags|=134217730),q}function M(q,V,J,he){return V===null||V.tag!==6?(V=Zu(J,q.mode,he),V.return=q,V):(V=l(V,J),V.return=q,V)}function P(q,V,J,he){var He=J.type;return He===k?(q=ae(q,V,J.props.children,he,J.key),Pa(q,J),q):V!==null&&(V.elementType===He||typeof He=="object"&&He!==null&&He.$$typeof===ve&&Ar(He)===V.type)?(V=l(V,J.props),Pa(V,J),V.return=q,V):(V=Ol(J.type,J.key,J.props,null,q.mode,he),Pa(V,J),V.return=q,V)}function Y(q,V,J,he){return V===null||V.tag!==4||V.stateNode.containerInfo!==J.containerInfo||V.stateNode.implementation!==J.implementation?(V=Ku(J,q.mode,he),V.return=q,V):(V=l(V,J.children||[]),V.return=q,V)}function ae(q,V,J,he,He){return V===null||V.tag!==7?(V=vr(J,q.mode,he,He),V.return=q,V):(V=l(V,J),V.return=q,V)}function pe(q,V,J){if(typeof V=="string"&&V!==""||typeof V=="number"||typeof V=="bigint")return V=Zu(""+V,q.mode,J),V.return=q,V;if(typeof V=="object"&&V!==null){switch(V.$$typeof){case N:return J=Ol(V.type,V.key,V.props,null,q.mode,J),Pa(J,V),J.return=q,J;case C:return V=Ku(V,q.mode,J),V.return=q,V;case ve:return V=Ar(V),pe(q,V,J)}if(Re(V)||ie(V))return V=vr(V,q.mode,J,null),V.return=q,V;if(typeof V.then=="function")return pe(q,Xl(V),J);if(V.$$typeof===fe)return pe(q,Hl(q,V),J);jl(q,V)}return null}function X(q,V,J,he){var He=V!==null?V.key:null;if(typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint")return He!==null?null:M(q,V,""+J,he);if(typeof J=="object"&&J!==null){switch(J.$$typeof){case N:return J.key===He?P(q,V,J,he):null;case C:return J.key===He?Y(q,V,J,he):null;case ve:return J=Ar(J),X(q,V,J,he)}if(Re(J)||ie(J))return He!==null?null:ae(q,V,J,he,null);if(typeof J.then=="function")return X(q,V,Xl(J),he);if(J.$$typeof===fe)return X(q,V,Hl(q,J),he);jl(q,J)}return null}function ee(q,V,J,he,He){if(typeof he=="string"&&he!==""||typeof he=="number"||typeof he=="bigint")return q=q.get(J)||null,M(V,q,""+he,He);if(typeof he=="object"&&he!==null){switch(he.$$typeof){case N:return q=q.get(he.key===null?J:he.key)||null,P(V,q,he,He);case C:return q=q.get(he.key===null?J:he.key)||null,Y(V,q,he,He);case ve:return he=Ar(he),ee(q,V,J,he,He)}if(Re(he)||ie(he))return q=q.get(J)||null,ae(V,q,he,He,null);if(typeof he.then=="function")return ee(q,V,J,Xl(he),He);if(he.$$typeof===fe)return ee(q,V,J,Hl(V,he),He);jl(V,he)}return null}function Ne(q,V,J,he){for(var He=null,Tt=null,Ze=V,it=V=0,dn=null;Ze!==null&&it<J.length;it++){Ze.index>it?(dn=Ze,Ze=null):dn=Ze.sibling;var Dt=X(q,Ze,J[it],he);if(Dt===null){Ze===null&&(Ze=dn);break}e&&Ze&&Dt.alternate===null&&t(q,Ze),V=u(Dt,V,it),Tt===null?He=Dt:Tt.sibling=Dt,Tt=Dt,Ze=dn}if(it===J.length)return i(q,Ze),St&&aa(q,it),He;if(Ze===null){for(;it<J.length;it++)Ze=pe(q,J[it],he),Ze!==null&&(V=u(Ze,V,it),Tt===null?He=Ze:Tt.sibling=Ze,Tt=Ze);return St&&aa(q,it),He}for(Ze=r(Ze);it<J.length;it++)dn=ee(Ze,q,it,J[it],he),dn!==null&&(e&&(Dt=dn.alternate,Dt!==null&&Ze.delete(Dt.key===null?it:Dt.key)),V=u(dn,V,it),Tt===null?He=dn:Tt.sibling=dn,Tt=dn);return e&&Ze.forEach(function(tr){return t(q,tr)}),St&&aa(q,it),He}function Xe(q,V,J,he){if(J==null)throw Error(s(151));for(var He=null,Tt=null,Ze=V,it=V=0,dn=null,Dt=J.next();Ze!==null&&!Dt.done;it++,Dt=J.next()){Ze.index>it?(dn=Ze,Ze=null):dn=Ze.sibling;var tr=X(q,Ze,Dt.value,he);if(tr===null){Ze===null&&(Ze=dn);break}e&&Ze&&tr.alternate===null&&t(q,Ze),V=u(tr,V,it),Tt===null?He=tr:Tt.sibling=tr,Tt=tr,Ze=dn}if(Dt.done)return i(q,Ze),St&&aa(q,it),He;if(Ze===null){for(;!Dt.done;it++,Dt=J.next())Dt=pe(q,Dt.value,he),Dt!==null&&(V=u(Dt,V,it),Tt===null?He=Dt:Tt.sibling=Dt,Tt=Dt);return St&&aa(q,it),He}for(Ze=r(Ze);!Dt.done;it++,Dt=J.next())Dt=ee(Ze,q,it,Dt.value,he),Dt!==null&&(e&&(dn=Dt.alternate,dn!==null&&Ze.delete(dn.key===null?it:dn.key)),V=u(Dt,V,it),Tt===null?He=Dt:Tt.sibling=Dt,Tt=Dt);return e&&Ze.forEach(function(rb){return t(q,rb)}),St&&aa(q,it),He}function ht(q,V,J,he){if(typeof J=="object"&&J!==null&&J.type===k&&J.key===null&&J.props.ref===void 0&&(J=J.props.children),typeof J=="object"&&J!==null){switch(J.$$typeof){case N:e:{for(var He=J.key;V!==null;){if(V.key===He){if(He=J.type,He===k){if(V.tag===7){i(q,V.sibling),he=l(V,J.props.children),Pa(he,J),he.return=q,q=he;break e}}else if(V.elementType===He||typeof He=="object"&&He!==null&&He.$$typeof===ve&&Ar(He)===V.type){i(q,V.sibling),he=l(V,J.props),Pa(he,J),he.return=q,q=he;break e}i(q,V);break}else t(q,V);V=V.sibling}J.type===k?(he=vr(J.props.children,q.mode,he,J.key),Pa(he,J),he.return=q,q=he):(he=Ol(J.type,J.key,J.props,null,q.mode,he),Pa(he,J),he.return=q,q=he)}return m(q);case C:e:{for(He=J.key;V!==null;){if(V.key===He)if(V.tag===4&&V.stateNode.containerInfo===J.containerInfo&&V.stateNode.implementation===J.implementation){i(q,V.sibling),he=l(V,J.children||[]),he.return=q,q=he;break e}else{i(q,V);break}else t(q,V);V=V.sibling}he=Ku(J,q.mode,he),he.return=q,q=he}return m(q);case ve:return J=Ar(J),ht(q,V,J,he)}if(Re(J))return Ne(q,V,J,he);if(ie(J)){if(He=ie(J),typeof He!="function")throw Error(s(150));return J=He.call(J),Xe(q,V,J,he)}if(typeof J.then=="function")return ht(q,V,Xl(J),he);if(J.$$typeof===fe)return ht(q,V,Hl(q,J),he);jl(q,J)}return typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint"?(J=""+J,V!==null&&V.tag===6?(i(q,V.sibling),he=l(V,J),he.return=q,q=he):(i(q,V),he=Zu(J,q.mode,he),he.return=q,q=he),m(q)):i(q,V)}return function(q,V,J,he){try{bo=0;var He=ht(q,V,J,he);return ls=null,He}catch(Ze){if(Ze===os||Ze===Vl)throw Ze;var Tt=kn(29,Ze,null,q.mode);return Tt.lanes=he,Tt.return=q,Tt}}}var Cr=O0(!0),z0=O0(!1),Ia=!1;function of(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function lf(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Ba(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Fa(e,t,i){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(Pt&2)!==0){var l=r.pending;return l===null?t.next=t:(t.next=l.next,l.next=t),r.pending=t,t=Ll(e),_0(e,null,i),t}return Ul(e,r,t,i),Ll(e)}function Mo(e,t,i){if(t=t.updateQueue,t!==null&&(t=t.shared,(i&4194048)!==0)){var r=t.lanes;r&=e.pendingLanes,i|=r,t.lanes=i,Sl(e,i)}}function cf(e,t){var i=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,i===r)){var l=null,u=null;if(i=i.firstBaseUpdate,i!==null){do{var m={lane:i.lane,tag:i.tag,payload:i.payload,callback:null,next:null};u===null?l=u=m:u=u.next=m,i=i.next}while(i!==null);u===null?l=u=t:u=u.next=t}else l=u=t;i={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:u,shared:r.shared,callbacks:r.callbacks},e.updateQueue=i;return}e=i.lastBaseUpdate,e===null?i.firstBaseUpdate=t:e.next=t,i.lastBaseUpdate=t}var uf=!1;function Eo(){if(uf){var e=ss;if(e!==null)throw e}}function To(e,t,i,r){uf=!1;var l=e.updateQueue;Ia=!1;var u=l.firstBaseUpdate,m=l.lastBaseUpdate,M=l.shared.pending;if(M!==null){l.shared.pending=null;var P=M,Y=P.next;P.next=null,m===null?u=Y:m.next=Y,m=P;var ae=e.alternate;ae!==null&&(ae=ae.updateQueue,M=ae.lastBaseUpdate,M!==m&&(M===null?ae.firstBaseUpdate=Y:M.next=Y,ae.lastBaseUpdate=P))}if(u!==null){var pe=l.baseState;m=0,ae=Y=P=null,M=u;do{var X=M.lane&-536870913,ee=X!==M.lane;if(ee?(Et&X)===X:(r&X)===X){X!==0&&X===Er&&(uf=!0),ae!==null&&(ae=ae.next={lane:0,tag:M.tag,payload:M.payload,callback:null,next:null});e:{var Ne=e,Xe=M;X=t;var ht=i;switch(Xe.tag){case 1:if(Ne=Xe.payload,typeof Ne=="function"){pe=Ne.call(ht,pe,X);break e}pe=Ne;break e;case 3:Ne.flags=Ne.flags&-65537|128;case 0:if(Ne=Xe.payload,X=typeof Ne=="function"?Ne.call(ht,pe,X):Ne,X==null)break e;pe=I({},pe,X);break e;case 2:Ia=!0}}X=M.callback,X!==null&&(e.flags|=64,ee&&(e.flags|=8192),ee=l.callbacks,ee===null?l.callbacks=[X]:ee.push(X))}else ee={lane:X,tag:M.tag,payload:M.payload,callback:M.callback,next:null},ae===null?(Y=ae=ee,P=pe):ae=ae.next=ee,m|=X;if(M=M.next,M===null){if(M=l.shared.pending,M===null)break;ee=M,M=ee.next,ee.next=null,l.lastBaseUpdate=ee,l.shared.pending=null}}while(!0);ae===null&&(P=pe),l.baseState=P,l.firstBaseUpdate=Y,l.lastBaseUpdate=ae,u===null&&(l.shared.lanes=0),qa|=m,e.lanes=m,e.memoizedState=pe}}function P0(e,t){if(typeof e!="function")throw Error(s(191,e));e.call(t)}function I0(e,t){var i=e.callbacks;if(i!==null)for(e.callbacks=null,e=0;e<i.length;e++)P0(i[e],t)}var Ha=lt(null),ql=lt(0);function B0(e,t){e=fa,et(ql,e),et(Ha,t),fa=e|t.baseLanes}function ff(){et(ql,fa),et(Ha,Ha.current)}function df(){fa=ql.current,Je(Ha),Je(ql)}var Tn=lt(null),Nn=null;function Ga(e){var t=e.alternate;et(An,An.current&1),et(Tn,e),Nn===null&&(t===null||Ha.current!==null||t.memoizedState!==null)&&(Nn=e)}function hf(e){et(An,An.current),et(Tn,e),Nn===null&&(Nn=e)}function F0(e){e.tag===22?(et(An,An.current),et(Tn,e),Nn===null&&(Nn=e)):Va()}function Va(){et(An,An.current),et(Tn,Tn.current)}function $n(e){Je(Tn),Nn===e&&(Nn=null),Je(An)}var An=lt(0);function Ao(e,t){et(Tn,Tn.current),et(An,t)}function pf(e){Je(An),Je(Tn),Nn===e&&(Nn=null)}function Yl(e){for(var t=e;t!==null;){if(t.tag===13){var i=t.memoizedState;if(i!==null&&(i=i.dehydrated,i===null||Pd(i)||Id(i)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var oa=0,dt=null,Xt=null,un=null,Wl=!1,cs=!1,wr=!1,Zl=0,Ro=0,us=null,AS=0;function tn(){throw Error(s(321))}function mf(e,t){if(t===null)return!1;for(var i=0;i<t.length&&i<e.length;i++)if(!Jn(e[i],t[i]))return!1;return!0}function xf(e,t,i,r,l,u){return oa=u,dt=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Me.H=e===null||e.memoizedState===null?bm:Mm,wr=!1,u=i(r,l),wr=!1,cs&&(u=G0(t,i,r,l)),H0(e),u}function H0(e){Me.H=nc;var t=Xt!==null&&Xt.next!==null;if(oa=0,un=Xt=dt=null,Wl=!1,Ro=0,us=null,t)throw Error(s(300));e===null||fn||(e=e.dependencies,e!==null&&Fl(e)&&(fn=!0))}function G0(e,t,i,r){dt=e;var l=0;do{if(cs&&(us=null),Ro=0,cs=!1,25<=l)throw Error(s(301));if(l+=1,un=Xt=null,e.updateQueue!=null){var u=e.updateQueue;u.lastEffect=null,u.events=null,u.stores=null,u.memoCache!=null&&(u.memoCache.index=0)}Me.H=OS,u=t(i,r)}while(cs);return u}function RS(){var e=Me.H,t=e.useState()[0];return t=typeof t.then=="function"?Co(t):t,e=e.useState()[0],(Xt!==null?Xt.memoizedState:null)!==e&&(dt.flags|=1024),t}function gf(){var e=Zl!==0;return Zl=0,e}function _f(e,t,i){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~i}function vf(e){if(Wl){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Wl=!1}oa=0,un=Xt=dt=null,cs=!1,Ro=Zl=0,us=null}function Pn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return un===null?dt.memoizedState=un=e:un=un.next=e,un}function rn(){if(Xt===null){var e=dt.alternate;e=e!==null?e.memoizedState:null}else e=Xt.next;var t=un===null?dt.memoizedState:un.next;if(t!==null)un=t,Xt=e;else{if(e===null)throw dt.alternate===null?Error(s(467)):Error(s(310));Xt=e,e={memoizedState:Xt.memoizedState,baseState:Xt.baseState,baseQueue:Xt.baseQueue,queue:Xt.queue,next:null},un===null?dt.memoizedState=un=e:un=un.next=e}return un}function Kl(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Co(e){var t=Ro;return Ro+=1,us===null&&(us=[]),e=N0(us,e,t),t=dt,(un===null?t.memoizedState:un.next)===null&&(t=t.alternate,Me.H=t===null||t.memoizedState===null?bm:Mm),e}function Ql(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Co(e);if(e.$$typeof===de)return;if(e.$$typeof===fe)return En(e)}throw Error(s(438,String(e)))}function Sf(e){var t=null,i=dt.updateQueue;if(i!==null&&(t=i.memoCache),t==null){var r=dt.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(l){return l.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),i===null&&(i=Kl(),dt.updateQueue=i),i.memoCache=t,i=t.data[t.index],i===void 0)for(i=t.data[t.index]=Array(e),r=0;r<e;r++)i[r]=Mt;return t.index++,i}function la(e,t){return typeof t=="function"?t(e):t}function Jl(e){var t=rn();return yf(t,Xt,e)}function yf(e,t,i){var r=e.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=i;var l=e.baseQueue,u=r.pending;if(u!==null){if(l!==null){var m=l.next;l.next=u.next,u.next=m}t.baseQueue=l=u,r.pending=null}if(u=e.baseState,l===null)e.memoizedState=u;else{t=l.next;var M=m=null,P=null,Y=t,ae=!1;do{var pe=Y.lane&-536870913;if(pe!==Y.lane?(Et&pe)===pe:(oa&pe)===pe){var X=Y.revertLane;if(X===0)P!==null&&(P=P.next={lane:0,revertLane:0,gesture:null,action:Y.action,hasEagerState:Y.hasEagerState,eagerState:Y.eagerState,next:null}),pe===Er&&(ae=!0);else if((oa&X)===X){Y=Y.next,X===Er&&(ae=!0);continue}else pe={lane:0,revertLane:Y.revertLane,gesture:null,action:Y.action,hasEagerState:Y.hasEagerState,eagerState:Y.eagerState,next:null},P===null?(M=P=pe,m=u):P=P.next=pe,dt.lanes|=X,qa|=X;pe=Y.action,wr&&i(u,pe),u=Y.hasEagerState?Y.eagerState:i(u,pe)}else X={lane:pe,revertLane:Y.revertLane,gesture:Y.gesture,action:Y.action,hasEagerState:Y.hasEagerState,eagerState:Y.eagerState,next:null},P===null?(M=P=X,m=u):P=P.next=X,dt.lanes|=pe,qa|=pe;Y=Y.next}while(Y!==null&&Y!==t);if(P===null?m=u:P.next=M,!Jn(u,e.memoizedState)&&(fn=!0,ae&&(i=ss,i!==null)))throw i;e.memoizedState=u,e.baseState=m,e.baseQueue=P,r.lastRenderedState=u}return l===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function bf(e){var t=rn(),i=t.queue;if(i===null)throw Error(s(311));i.lastRenderedReducer=e;var r=i.dispatch,l=i.pending,u=t.memoizedState;if(l!==null){i.pending=null;var m=l=l.next;do u=e(u,m.action),m=m.next;while(m!==l);Jn(u,t.memoizedState)||(fn=!0),t.memoizedState=u,t.baseQueue===null&&(t.baseState=u),i.lastRenderedState=u}return[u,r]}function V0(e,t,i){var r=dt,l=rn(),u=St;if(u){if(i===void 0)throw Error(s(407));i=i()}else i=t();var m=!Jn((Xt||l).memoizedState,i);if(m&&(l.memoizedState=i,fn=!0),l=l.queue,Tf(j0.bind(null,r,l,e),[e]),e=l.getSnapshot!==t||m||un!==null&&(un.memoizedState.tag&1)!==0,fs(e?9:8,{destroy:void 0},X0.bind(null,r,l,i,t),null),e){if(r.flags|=2048,Zt===null)throw Error(s(349));u||(oa&127)!==0||k0(r,t,i)}return i}function k0(e,t,i){e.flags|=16384,e={getSnapshot:t,value:i},t=dt.updateQueue,t===null?(t=Kl(),dt.updateQueue=t,t.stores=[e]):(i=t.stores,i===null?t.stores=[e]:i.push(e))}function X0(e,t,i,r){t.value=i,t.getSnapshot=r,q0(t)&&Y0(e)}function j0(e,t,i){return i(function(){q0(t)&&Y0(e)})}function q0(e){var t=e.getSnapshot;e=e.value;try{var i=t();return!Jn(e,i)}catch{return!0}}function Y0(e){var t=_r(e,2);t!==null&&Yn(t,e,2)}function Mf(e){var t=Pn();if(typeof e=="function"){var i=e;if(e=i(),wr){ln(!0);try{i()}finally{ln(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:la,lastRenderedState:e},t}function W0(e,t,i,r){return e.baseState=i,yf(e,Xt,typeof r=="function"?r:la)}function CS(e,t,i,r,l){if(tc(e))throw Error(s(485));if(e=t.action,e!==null){var u={payload:l,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(m){u.listeners.push(m)}};Me.T!==null?i(!0):u.isTransition=!1,r(u),i=t.pending,i===null?(u.next=t.pending=u,Z0(t,u)):(u.next=i.next,t.pending=i.next=u)}}function Z0(e,t){var i=t.action,r=t.payload,l=e.state;if(t.isTransition){var u=Me.T,m={};m.types=u!==null?u.types:null,Me.T=m;try{var M=i(l,r),P=Me.S;P!==null&&P(m,M),K0(e,t,M)}catch(Y){Ef(e,t,Y)}finally{u!==null&&m.types!==null&&(u.types=m.types),Me.T=u}}else try{u=i(l,r),K0(e,t,u)}catch(Y){Ef(e,t,Y)}}function K0(e,t,i){i!==null&&typeof i=="object"&&typeof i.then=="function"?i.then(function(r){Q0(e,t,r)},function(r){return Ef(e,t,r)}):Q0(e,t,i)}function Q0(e,t,i){t.status="fulfilled",t.value=i,J0(t),e.state=i,t=e.pending,t!==null&&(i=t.next,i===t?e.pending=null:(i=i.next,t.next=i,Z0(e,i)))}function Ef(e,t,i){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status="rejected",t.reason=i,J0(t),t=t.next;while(t!==r)}e.action=null}function J0(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function $0(e,t){return t}function em(e,t){if(St){var i=Zt.formState;if(i!==null){e:{var r=dt;if(St){if(Kt){t:{for(var l=Kt,u=pi;l.nodeType!==8;){if(!u){l=null;break t}if(l=xi(l.nextSibling),l===null){l=null;break t}}u=l.data,l=u==="F!"||u==="F"?l:null}if(l){Kt=xi(l.nextSibling),r=l.data==="F!";break e}}Oa(r)}r=!1}r&&(t=i[0])}}return i=Pn(),i.memoizedState=i.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:$0,lastRenderedState:t},i.queue=r,i=vm.bind(null,dt,r),r.dispatch=i,r=Mf(!1),u=Df.bind(null,dt,!1,r.queue),r=Pn(),l={state:t,dispatch:null,action:e,pending:null},r.queue=l,i=CS.bind(null,dt,l,u,i),l.dispatch=i,r.memoizedState=e,[t,i,!1]}function tm(e){var t=rn();return nm(t,Xt,e)}function nm(e,t,i){if(t=yf(e,t,$0)[0],e=Jl(la)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var r=Co(t)}catch(m){throw m===os?Vl:m}else r=t;t=rn();var l=t.queue,u=l.dispatch;return i!==t.memoizedState&&(dt.flags|=2048,fs(9,{destroy:void 0},wS.bind(null,l,i),null)),[r,u,e]}function wS(e,t){e.action=t}function im(e){var t=rn(),i=Xt;if(i!==null)return nm(t,i,e);rn(),t=t.memoizedState,i=rn();var r=i.queue.dispatch;return i.memoizedState=e,[t,r,!1]}function fs(e,t,i,r){return e={tag:e,create:i,deps:r,inst:t,next:null},t=dt.updateQueue,t===null&&(t=Kl(),dt.updateQueue=t),i=t.lastEffect,i===null?t.lastEffect=e.next=e:(r=i.next,i.next=e,e.next=r,t.lastEffect=e),e}function am(){return rn().memoizedState}function $l(e,t,i,r){var l=Pn();dt.flags|=e,l.memoizedState=fs(1|t,{destroy:void 0},i,r===void 0?null:r)}function ec(e,t,i,r){var l=rn();r=r===void 0?null:r;var u=l.memoizedState.inst;Xt!==null&&r!==null&&mf(r,Xt.memoizedState.deps)?l.memoizedState=fs(t,u,i,r):(dt.flags|=e,l.memoizedState=fs(1|t,u,i,r))}function rm(e,t){$l(8390656,8,e,t)}function Tf(e,t){ec(2048,8,e,t)}function DS(e){dt.flags|=4;var t=dt.updateQueue;if(t===null)t=Kl(),dt.updateQueue=t,t.events=[e];else{var i=t.events;i===null?t.events=[e]:i.push(e)}}function sm(e){var t=rn().memoizedState;return DS({ref:t,nextImpl:e}),function(){if((Pt&2)!==0)throw Error(s(440));return t.impl.apply(void 0,arguments)}}function om(e,t){return ec(4,2,e,t)}function lm(e,t){return ec(4,4,e,t)}function cm(e,t){if(typeof t=="function"){e=e();var i=t(e);return function(){typeof i=="function"?i():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function um(e,t,i){i=i!=null?i.concat([e]):null,ec(4,4,cm.bind(null,t,e),i)}function Af(){}function fm(e,t){var i=rn();t=t===void 0?null:t;var r=i.memoizedState;return t!==null&&mf(t,r[1])?r[0]:(i.memoizedState=[e,t],e)}function dm(e,t){var i=rn();t=t===void 0?null:t;var r=i.memoizedState;if(t!==null&&mf(t,r[1]))return r[0];if(r=e(),wr){ln(!0);try{e()}finally{ln(!1)}}return i.memoizedState=[r,t],r}function Rf(e,t,i){return i===void 0||(oa&1073741824)!==0&&(Et&261930)===0?e.memoizedState=t:(e.memoizedState=i,e=bx(),dt.lanes|=e,qa|=e,i)}function hm(e,t,i,r){return Jn(i,t)?i:Ha.current!==null?(e=Rf(e,i,r),Jn(e,t)||(fn=!0),e):(oa&106)===0||(oa&1073741824)!==0&&(Et&261930)===0?(fn=!0,e.memoizedState=i):(e=bx(),dt.lanes|=e,qa|=e,t)}function pm(e,t,i,r,l){var u=Ge.p;Ge.p=u!==0&&8>u?u:8;var m=Me.T,M={};M.types=m!==null?m.types:null,Me.T=M,Df(e,!1,t,i);try{var P=l(),Y=Me.S;if(Y!==null&&Y(M,P),P!==null&&typeof P=="object"&&typeof P.then=="function"){var ae=TS(P,r);wo(e,t,ae,ii(e))}else wo(e,t,r,ii(e))}catch(pe){wo(e,t,{then:function(){},status:"rejected",reason:pe},ii())}finally{Ge.p=u,m!==null&&M.types!==null&&(m.types=M.types),Me.T=m}}function NS(){}function Cf(e,t,i,r){if(e.tag!==5)throw Error(s(476));var l=mm(e).queue;pm(e,l,t,ot,i===null?NS:function(){return xm(e),i(r)})}function mm(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:ot,baseState:ot,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:la,lastRenderedState:ot},next:null};var i={};return t.next={memoizedState:i,baseState:i,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:la,lastRenderedState:i},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function xm(e){var t=mm(e);t.next===null&&(t=e.alternate.memoizedState),wo(e,t.next.queue,{},ii())}function wf(){return En(Ds)}function gm(){return rn().memoizedState}function _m(){return rn().memoizedState}function US(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var i=ii();e=Ba(i);var r=Fa(t,e,i);r!==null&&(Yn(r,t,i),Mo(r,t,i)),t={cache:nf()},e.payload=t;return}t=t.return}}function LS(e,t,i){var r=ii();i={lane:r,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},tc(e)?Sm(t,i):(i=Yu(e,t,i,r),i!==null&&(Yn(i,e,r),ym(i,t,r)))}function vm(e,t,i){var r=ii();wo(e,t,i,r)}function wo(e,t,i,r){var l={lane:r,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null};if(tc(e))Sm(t,l);else{var u=e.alternate;if(e.lanes===0&&(u===null||u.lanes===0)&&(u=t.lastRenderedReducer,u!==null))try{var m=t.lastRenderedState,M=u(m,i);if(l.hasEagerState=!0,l.eagerState=M,Jn(M,m))return Ul(e,t,l,0),Zt===null&&Nl(),!1}catch{}if(i=Yu(e,t,l,r),i!==null)return Yn(i,e,r),ym(i,t,r),!0}return!1}function Df(e,t,i,r){if(r={lane:2,revertLane:Sd(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},tc(e)){if(t)throw Error(s(479))}else t=Yu(e,i,r,2),t!==null&&Yn(t,e,2)}function tc(e){var t=e.alternate;return e===dt||t!==null&&t===dt}function Sm(e,t){cs=Wl=!0;var i=e.pending;i===null?t.next=t:(t.next=i.next,i.next=t),e.pending=t}function ym(e,t,i){if((i&4194048)!==0){var r=t.lanes;r&=e.pendingLanes,i|=r,t.lanes=i,Sl(e,i)}}var nc={readContext:En,use:Ql,useCallback:tn,useContext:tn,useEffect:tn,useImperativeHandle:tn,useLayoutEffect:tn,useInsertionEffect:tn,useMemo:tn,useReducer:tn,useRef:tn,useState:tn,useDebugValue:tn,useDeferredValue:tn,useTransition:tn,useSyncExternalStore:tn,useId:tn,useHostTransitionStatus:tn,useFormState:tn,useActionState:tn,useOptimistic:tn,useMemoCache:tn,useCacheRefresh:tn,useEffectEvent:tn},bm={readContext:En,use:Ql,useCallback:function(e,t){return Pn().memoizedState=[e,t===void 0?null:t],e},useContext:En,useEffect:rm,useImperativeHandle:function(e,t,i){i=i!=null?i.concat([e]):null,$l(4194308,4,cm.bind(null,t,e),i)},useLayoutEffect:function(e,t){return $l(4194308,4,e,t)},useInsertionEffect:function(e,t){$l(4,2,e,t)},useMemo:function(e,t){var i=Pn();t=t===void 0?null:t;var r=e();if(wr){ln(!0);try{e()}finally{ln(!1)}}return i.memoizedState=[r,t],r},useReducer:function(e,t,i){var r=Pn();if(i!==void 0){var l=i(t);if(wr){ln(!0);try{i(t)}finally{ln(!1)}}}else l=t;return r.memoizedState=r.baseState=l,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:l},r.queue=e,e=e.dispatch=LS.bind(null,dt,e),[r.memoizedState,e]},useRef:function(e){var t=Pn();return e={current:e},t.memoizedState=e},useState:function(e){e=Mf(e);var t=e.queue,i=vm.bind(null,dt,t);return t.dispatch=i,[e.memoizedState,i]},useDebugValue:Af,useDeferredValue:function(e,t){var i=Pn();return Rf(i,e,t)},useTransition:function(){var e=Mf(!1);return e=pm.bind(null,dt,e.queue,!0,!1),Pn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,i){var r=dt,l=Pn();if(St){if(i===void 0)throw Error(s(407));i=i()}else{if(i=t(),Zt===null)throw Error(s(349));(Et&127)!==0||k0(r,t,i)}l.memoizedState=i;var u={value:i,getSnapshot:t};return l.queue=u,rm(j0.bind(null,r,u,e),[e]),r.flags|=2048,fs(9,{destroy:void 0},X0.bind(null,r,u,i,t),null),i},useId:function(){var e=Pn(),t=Zt.identifierPrefix;if(St){var i=Bi,r=Ii;i=(r&~(1<<32-On(r)-1)).toString(32)+i,t="_"+t+"R_"+i,i=Zl++,0<i&&(t+="H"+i.toString(32)),t+="_"}else i=AS++,t="_"+t+"r_"+i.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:wf,useFormState:em,useActionState:em,useOptimistic:function(e){var t=Pn();t.memoizedState=t.baseState=e;var i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=i,t=Df.bind(null,dt,!0,i),i.dispatch=t,[e,t]},useMemoCache:Sf,useCacheRefresh:function(){return Pn().memoizedState=US.bind(null,dt)},useEffectEvent:function(e){var t=Pn(),i={impl:e};return t.memoizedState=i,function(){if((Pt&2)!==0)throw Error(s(440));return i.impl.apply(void 0,arguments)}}},Mm={readContext:En,use:Ql,useCallback:fm,useContext:En,useEffect:Tf,useImperativeHandle:um,useInsertionEffect:om,useLayoutEffect:lm,useMemo:dm,useReducer:Jl,useRef:am,useState:function(){return Jl(la)},useDebugValue:Af,useDeferredValue:function(e,t){var i=rn();return hm(i,Xt.memoizedState,e,t)},useTransition:function(){var e=Jl(la)[0],t=rn().memoizedState;return[typeof e=="boolean"?e:Co(e),t]},useSyncExternalStore:V0,useId:gm,useHostTransitionStatus:wf,useFormState:tm,useActionState:tm,useOptimistic:function(e,t){var i=rn();return W0(i,Xt,e,t)},useMemoCache:Sf,useCacheRefresh:_m,useEffectEvent:sm},OS={readContext:En,use:Ql,useCallback:fm,useContext:En,useEffect:Tf,useImperativeHandle:um,useInsertionEffect:om,useLayoutEffect:lm,useMemo:dm,useReducer:bf,useRef:am,useState:function(){return bf(la)},useDebugValue:Af,useDeferredValue:function(e,t){var i=rn();return Xt===null?Rf(i,e,t):hm(i,Xt.memoizedState,e,t)},useTransition:function(){var e=bf(la)[0],t=rn().memoizedState;return[typeof e=="boolean"?e:Co(e),t]},useSyncExternalStore:V0,useId:gm,useHostTransitionStatus:wf,useFormState:im,useActionState:im,useOptimistic:function(e,t){var i=rn();return Xt!==null?W0(i,Xt,e,t):(i.baseState=e,[e,i.queue.dispatch])},useMemoCache:Sf,useCacheRefresh:_m,useEffectEvent:sm};function Nf(e,t,i,r){t=e.memoizedState,i=i(r,t),i=i==null?t:I({},t,i),e.memoizedState=i,e.lanes===0&&(e.updateQueue.baseState=i)}var Uf={enqueueSetState:function(e,t,i){e=e._reactInternals;var r=ii(),l=Ba(r);l.payload=t,i!=null&&(l.callback=i),t=Fa(e,l,r),t!==null&&(Yn(t,e,r),Mo(t,e,r))},enqueueReplaceState:function(e,t,i){e=e._reactInternals;var r=ii(),l=Ba(r);l.tag=1,l.payload=t,i!=null&&(l.callback=i),t=Fa(e,l,r),t!==null&&(Yn(t,e,r),Mo(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var i=ii(),r=Ba(i);r.tag=2,t!=null&&(r.callback=t),t=Fa(e,r,i),t!==null&&(Yn(t,e,i),Mo(t,e,i))}};function Em(e,t,i,r,l,u,m){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,u,m):t.prototype&&t.prototype.isPureReactComponent?!mo(i,r)||!mo(l,u):!0}function Tm(e,t,i,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(i,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(i,r),t.state!==e&&Uf.enqueueReplaceState(t,t.state,null)}function Dr(e,t){var i=t;if("ref"in t){i={};for(var r in t)r!=="ref"&&(i[r]=t[r])}if(e=e.defaultProps){i===t&&(i=I({},i));for(var l in e)i[l]===void 0&&(i[l]=e[l])}return i}function Am(e){Dl(e)}function Rm(e){console.error(e)}function Cm(e){Dl(e)}function ic(e,t){try{var i=e.onUncaughtError;i(t.value,{componentStack:t.stack})}catch(r){setTimeout(function(){throw r})}}function wm(e,t,i){try{var r=e.onCaughtError;r(i.value,{componentStack:i.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function Lf(e,t,i){return i=Ba(i),i.tag=3,i.payload={element:null},i.callback=function(){ic(e,t)},i}function Dm(e){return e=Ba(e),e.tag=3,e}function Nm(e,t,i,r){var l=i.type.getDerivedStateFromError;if(typeof l=="function"){var u=r.value;e.payload=function(){return l(u)},e.callback=function(){wm(t,i,r)}}var m=i.stateNode;m!==null&&typeof m.componentDidCatch=="function"&&(e.callback=function(){wm(t,i,r),typeof l!="function"&&(Ya===null?Ya=new Set([this]):Ya.add(this));var M=r.stack;this.componentDidCatch(r.value,{componentStack:M!==null?M:""})})}function zS(e,t,i,r,l){if(i.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(t=i.alternate,t!==null&&br(t,i,l,!0),i=Tn.current,i!==null){switch(i.tag){case 31:case 13:case 19:return Nn===null?Ec():i.alternate===null&&nn===0&&(nn=3),i.flags&=-257,i.flags|=65536,i.lanes=l,r===kl?i.flags|=16384:(t=i.updateQueue,t===null?i.updateQueue=new Set([r]):t.add(r),gd(e,r,l)),!1;case 22:return i.flags|=65536,r===kl?i.flags|=16384:(t=i.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},i.updateQueue=t):(i=t.retryQueue,i===null?t.retryQueue=new Set([r]):i.add(r)),gd(e,r,l)),!1}throw Error(s(435,i.tag))}return gd(e,r,l),Ec(),!1}if(St)return t=Tn.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=l,r!==Ju&&(e=Error(s(422),{cause:r}),_o(fi(e,i)))):(r!==Ju&&(t=Error(s(423),{cause:r}),_o(fi(t,i))),e=e.current.alternate,e.flags|=65536,l&=-l,e.lanes|=l,r=fi(r,i),l=Lf(e.stateNode,r,l),cf(e,l),nn!==4&&(nn=2)),!1;var u=Error(s(520),{cause:r});if(u=fi(u,i),Io===null?Io=[u]:Io.push(u),nn!==4&&(nn=2),t===null)return!0;r=fi(r,i),i=t;do{switch(i.tag){case 3:return i.flags|=65536,e=l&-l,i.lanes|=e,e=Lf(i.stateNode,r,e),cf(i,e),!1;case 1:if(t=i.type,u=i.stateNode,(i.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||u!==null&&typeof u.componentDidCatch=="function"&&(Ya===null||!Ya.has(u))))return i.flags|=65536,l&=-l,i.lanes|=l,l=Dm(l),Nm(l,e,i,r),cf(i,l),!1;break;case 22:if(i.memoizedState!==null)return i.flags|=65536,!1}i=i.return}while(i!==null);return!1}var Of=Error(s(461)),fn=!1;function mn(e,t,i,r){t.child=e===null?z0(t,null,i,r):Cr(t,e.child,i,r)}function Um(e,t,i,r,l){i=i.render;var u=t.ref;if("ref"in r){var m={};for(var M in r)M!=="ref"&&(m[M]=r[M])}else m=r;return Mr(t),r=xf(e,t,i,m,u,l),M=gf(),e!==null&&!fn?(_f(e,t,l),ca(e,t,l)):(St&&M&&Pl(t),t.flags|=1,mn(e,t,r,l),t.child)}function Lm(e,t,i,r,l){if(e===null){var u=i.type;return typeof u=="function"&&!Wu(u)&&u.defaultProps===void 0&&i.compare===null?(t.tag=15,t.type=u,Om(e,t,u,r,l)):(e=Ol(i.type,null,r,t,t.mode,l),e.ref=t.ref,e.return=t,t.child=e)}if(u=e.child,!Vf(e,l)){var m=u.memoizedProps;if(i=i.compare,i=i!==null?i:mo,i(m,r)&&e.ref===t.ref)return ca(e,t,l)}return t.flags|=1,e=ia(u,r),e.ref=t.ref,e.return=t,t.child=e}function Om(e,t,i,r,l){if(e!==null){var u=e.memoizedProps;if(mo(u,r)&&e.ref===t.ref)if(fn=!1,t.pendingProps=r=u,Vf(e,l))(e.flags&131072)!==0&&(fn=!0);else return t.lanes=e.lanes,ca(e,t,l)}return zf(e,t,i,r,l)}function zm(e,t,i,r){var l=r.children,u=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((t.flags&128)!==0){if(u=u!==null?u.baseLanes|i:i,e!==null){for(r=t.child=e.child,l=0;r!==null;)l=l|r.lanes|r.childLanes,r=r.sibling;r=l&~u}else r=0,t.child=null;return Pm(e,t,u,i,r)}if((i&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Gl(t,u!==null?u.cachePool:null),u!==null?B0(t,u):ff(),F0(t);else return r=t.lanes=536870912,Pm(e,t,u!==null?u.baseLanes|i:i,i,r)}else u!==null?(Gl(t,u.cachePool),B0(t,u),Va(),t.memoizedState=null):(e!==null&&Gl(t,null),ff(),Va());return mn(e,t,l,i),t.child}function Do(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Pm(e,t,i,r,l){var u=rf();return u=u===null?null:{parent:cn._currentValue,pool:u},t.memoizedState={baseLanes:i,cachePool:u},e!==null&&Gl(t,null),ff(),F0(t),e!==null&&br(e,t,r,!0),t.childLanes=l,null}function ac(e,t){return t=rc({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Im(e,t,i){return Cr(t,e.child,null,i),e=ac(t,t.pendingProps),e.flags|=2,$n(t),t.memoizedState=null,e}function PS(e,t,i){var r=t.pendingProps,l=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(St){if(r.mode==="hidden")return e=ac(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Do(null,e);if(hf(t),(e=Kt)?(e=cg(e,pi),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ua!==null?{id:Ii,overflow:Bi}:null,retryLane:536870912,hydrationErrors:null},i=S0(e),i.return=t,t.child=i,vn=t,Kt=null)):e=null,e===null)throw Oa(t);return t.lanes=536870912,null}return ac(t,r)}var u=e.memoizedState;if(u!==null){var m=u.dehydrated;if(hf(t),l)if(t.flags&256)t.flags&=-257,t=Im(e,t,i);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(s(558));else if(fn||br(e,t,i,!1),l=(i&e.childLanes)!==0,fn||l){if(Ha.current===null){if(r=Zt,r!==null&&(m=R(r,i),m!==0&&m!==u.retryLane))throw u.retryLane=m,_r(e,m),Yn(r,e,m),Of;Ec()}t=Im(e,t,i)}else e=u.treeContext,Kt=xi(m.nextSibling),vn=t,St=!0,La=null,pi=!1,e!==null&&M0(t,e),t=ac(t,r),t.flags|=134221824;return t}return e=ia(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function ds(e,t){var i=t.ref;if(i===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof i!="function"&&typeof i!="object")throw Error(s(284));(e===null||e.ref!==i)&&(t.flags|=4194816)}}function zf(e,t,i,r,l){return Mr(t),i=xf(e,t,i,r,void 0,l),r=gf(),e!==null&&!fn?(_f(e,t,l),ca(e,t,l)):(St&&r&&Pl(t),t.flags|=1,mn(e,t,i,l),t.child)}function Bm(e,t,i,r,l,u){return Mr(t),t.updateQueue=null,i=G0(t,r,i,l),H0(e),r=gf(),e!==null&&!fn?(_f(e,t,u),ca(e,t,u)):(St&&r&&Pl(t),t.flags|=1,mn(e,t,i,u),t.child)}function Fm(e,t,i,r,l){if(Mr(t),t.stateNode===null){var u=ns,m=i.contextType;typeof m=="object"&&m!==null&&(u=En(m)),u=new i(r,u),t.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,u.updater=Uf,t.stateNode=u,u._reactInternals=t,u=t.stateNode,u.props=r,u.state=t.memoizedState,u.refs={},of(t),m=i.contextType,u.context=typeof m=="object"&&m!==null?En(m):ns,u.state=t.memoizedState,m=i.getDerivedStateFromProps,typeof m=="function"&&(Nf(t,i,m,r),u.state=t.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof u.getSnapshotBeforeUpdate=="function"||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(m=u.state,typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount(),m!==u.state&&Uf.enqueueReplaceState(u,u.state,null),To(t,r,u,l),Eo(),u.state=t.memoizedState),typeof u.componentDidMount=="function"&&(t.flags|=4194308),r=!0}else if(e===null){u=t.stateNode;var M=t.memoizedProps,P=Dr(i,M);u.props=P;var Y=u.context,ae=i.contextType;m=ns,typeof ae=="object"&&ae!==null&&(m=En(ae));var pe=i.getDerivedStateFromProps;ae=typeof pe=="function"||typeof u.getSnapshotBeforeUpdate=="function",M=t.pendingProps!==M,ae||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(M||Y!==m)&&Tm(t,u,r,m),Ia=!1;var X=t.memoizedState;u.state=X,To(t,r,u,l),Eo(),Y=t.memoizedState,M||X!==Y||Ia?(typeof pe=="function"&&(Nf(t,i,pe,r),Y=t.memoizedState),(P=Ia||Em(t,i,P,r,X,Y,m))?(ae||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(t.flags|=4194308)):(typeof u.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=Y),u.props=r,u.state=Y,u.context=m,r=P):(typeof u.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{u=t.stateNode,lf(e,t),m=t.memoizedProps,ae=Dr(i,m),u.props=ae,pe=t.pendingProps,X=u.context,Y=i.contextType,P=ns,typeof Y=="object"&&Y!==null&&(P=En(Y)),M=i.getDerivedStateFromProps,(Y=typeof M=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(m!==pe||X!==P)&&Tm(t,u,r,P),Ia=!1,X=t.memoizedState,u.state=X,To(t,r,u,l),Eo();var ee=t.memoizedState;m!==pe||X!==ee||Ia||e!==null&&e.dependencies!==null&&Fl(e.dependencies)?(typeof M=="function"&&(Nf(t,i,M,r),ee=t.memoizedState),(ae=Ia||Em(t,i,ae,r,X,ee,P)||e!==null&&e.dependencies!==null&&Fl(e.dependencies))?(Y||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(r,ee,P),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(r,ee,P)),typeof u.componentDidUpdate=="function"&&(t.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof u.componentDidUpdate!="function"||m===e.memoizedProps&&X===e.memoizedState||(t.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||m===e.memoizedProps&&X===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=ee),u.props=r,u.state=ee,u.context=P,r=ae):(typeof u.componentDidUpdate!="function"||m===e.memoizedProps&&X===e.memoizedState||(t.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||m===e.memoizedProps&&X===e.memoizedState||(t.flags|=1024),r=!1)}return u=r,ds(e,t),r=(t.flags&128)!==0,u||r?(u=t.stateNode,i=r&&typeof i.getDerivedStateFromError!="function"?null:u.render(),t.flags|=1,e!==null&&r?(t.child=Cr(t,e.child,null,l),t.child=Cr(t,null,i,l)):mn(e,t,i,l),t.memoizedState=u.state,e=t.child):e=ca(e,t,l),e}function Hm(e,t,i,r){return Sr(),t.flags|=256,mn(e,t,i,r),t.child}var Pf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function If(e){return{baseLanes:e,cachePool:w0()}}function Bf(e,t,i){return e=e!==null?e.childLanes&~i:0,t&&(e|=ni),e}function Gm(e,t,i){var r=t.pendingProps,l=!1,u=(t.flags&128)!==0,m;if((m=u)||(m=e!==null&&e.memoizedState===null?!1:(An.current&2)!==0),m&&(l=!0,t.flags&=-129),m=(t.flags&32)!==0,t.flags&=-33,e===null){if(St){if(l?Ga(t):Va(),(e=Kt)?(e=cg(e,pi),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ua!==null?{id:Ii,overflow:Bi}:null,retryLane:536870912,hydrationErrors:null},i=S0(e),i.return=t,t.child=i,vn=t,Kt=null)):e=null,e===null)throw Oa(t);return Id(e)?t.lanes=32:t.lanes=536870912,null}return u=r.children,r=r.fallback,l?(Va(),l=t.mode,u=rc({mode:"hidden",children:u},l),r=vr(r,l,i,null),u.return=t,r.return=t,u.sibling=r,t.child=u,r=t.child,r.memoizedState=If(i),r.childLanes=Bf(e,m,i),t.memoizedState=Pf,Do(null,r)):(Ga(t),Ff(t,u))}var M=e.memoizedState;if(M!==null){var P=M.dehydrated;if(P!==null)return IS(e,t,u,m,r,P,M,i)}return l?(Va(),l=r.fallback,u=t.mode,M=e.child,P=M.sibling,r=ia(M,{mode:"hidden",children:r.children}),r.subtreeFlags=M.subtreeFlags&1206910976,P!==null?l=ia(P,l):(l=vr(l,u,i,null),l.flags|=2),l.return=t,r.return=t,r.sibling=l,t.child=r,Do(null,r),r=t.child,l=e.child.memoizedState,l===null?l=If(i):(u=l.cachePool,u!==null?(M=cn._currentValue,u=u.parent!==M?{parent:M,pool:M}:u):u=w0(),l={baseLanes:l.baseLanes|i,cachePool:u}),r.memoizedState=l,r.childLanes=Bf(e,m,i),t.memoizedState=Pf,Do(e.child,r)):(Ga(t),i=e.child,e=i.sibling,i=ia(i,{mode:"visible",children:r.children}),i.return=t,i.sibling=null,e!==null&&(m=t.deletions,m===null?(t.deletions=[e],t.flags|=16):m.push(e)),t.child=i,t.memoizedState=null,i)}function Ff(e,t){return t=rc({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function rc(e,t){return e=kn(22,e,null,t),e.lanes=0,e}function sc(e,t,i){return Cr(t,e.child,null,i),e=Ff(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function IS(e,t,i,r,l,u,m,M){if(i)return t.flags&256?(Ga(t),t.flags&=-257,sc(e,t,M)):t.memoizedState!==null?(Va(),t.child=e.child,t.flags|=128,null):(Va(),u=l.fallback,m=t.mode,l=rc({mode:"visible",children:l.children},m),u=vr(u,m,M,null),u.flags|=2,l.return=t,u.return=t,l.sibling=u,t.child=l,Cr(t,e.child,null,M),l=t.child,l.memoizedState=If(M),l.childLanes=Bf(e,r,M),t.memoizedState=Pf,Do(null,l));if(Ga(t),Id(u)){if(r=u.nextSibling&&u.nextSibling.dataset,r)var P=r.dgst;return r=P,r!==""&&(l=Error(s(419)),l.stack="",l.digest=r,_o({value:l,source:null,stack:null})),sc(e,t,M)}if(fn||br(e,t,M,!1),r=(M&e.childLanes)!==0,fn||r){if(Ha.current!==null)return sc(e,t,M);if(r=Zt,r!==null&&(l=R(r,M),l!==0&&l!==m.retryLane))throw m.retryLane=l,_r(e,l),Yn(r,e,l),Of;return Pd(u)||Ec(),sc(e,t,M)}return Pd(u)?(t.flags|=192,t.child=e.child,null):(e=m.treeContext,Kt=xi(u.nextSibling),vn=t,St=!0,La=null,pi=!1,e!==null&&M0(t,e),t=Ff(t,l.children),t.flags|=134221824,t)}function Vm(e,t,i){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Bl(e.return,t,i)}function km(e){for(var t=null;e!==null;){var i=e.alternate;i!==null&&Yl(i)===null&&(t=e),e=e.sibling}return t}function oc(e,t,i,r,l,u){var m=e.memoizedState;m===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:i,tailMode:l,treeForkCount:u}:(m.isBackwards=t,m.rendering=null,m.renderingStartTime=0,m.last=r,m.tail=i,m.tailMode=l,m.treeForkCount=u)}function Hf(e){var t=e.child;for(e.child=null;t!==null;){var i=t.sibling;t.sibling=e.child,e.child=t,t=i}}function Gf(e,t,i){var r=t.pendingProps,l=r.revealOrder,u=r.tail;r=r.children;var m=An.current;if(t.flags&128)return Ao(t,m),null;var M=(m&2)!==0;if(M?(m=m&1|2,t.flags|=128):m&=1,Ao(t,m),l==="backwards"&&e!==null?(Hf(e),mn(e,t,r,i),Hf(e)):mn(e,t,r,i),r=St?go:0,!M&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Vm(e,i,t);else if(e.tag===19)Vm(e,i,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(l){case"backwards":i=km(t.child),i===null?(l=t.child,t.child=null):(l=i.sibling,i.sibling=null,Hf(t)),oc(t,!0,l,null,u,r);break;case"unstable_legacy-backwards":for(i=null,l=t.child,t.child=null;l!==null;){if(e=l.alternate,e!==null&&Yl(e)===null){t.child=l;break}e=l.sibling,l.sibling=i,i=l,l=e}oc(t,!0,i,null,u,r);break;case"together":oc(t,!1,null,null,void 0,r);break;case"independent":t.memoizedState=null;break;default:i=km(t.child),i===null?(l=t.child,t.child=null):(l=i.sibling,i.sibling=null),oc(t,!1,l,i,u,r)}return t.child}function Xm(e,t,i){var r=t.pendingProps;return za(t,t.type,r.value),mn(e,t,r.children,i),t.child}function ca(e,t,i){if(e!==null&&(t.dependencies=e.dependencies),qa|=t.lanes,(i&t.childLanes)===0)if(e!==null){if(br(e,t,i,!1),(i&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(s(153));if(t.child!==null){for(e=t.child,i=ia(e,e.pendingProps),t.child=i,i.return=t;e.sibling!==null;)e=e.sibling,i=i.sibling=ia(e,e.pendingProps),i.return=t;i.sibling=null}return t.child}function Vf(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Fl(e)))}function BS(e,t,i){switch(t.tag){case 3:L(t,t.stateNode.containerInfo),za(t,cn,e.memoizedState.cache),Sr();break;case 27:case 5:te(t);break;case 4:L(t,t.stateNode.containerInfo);break;case 10:za(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,hf(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return Ga(t),t.flags|=128,null;r=br(e,t,i,!1);var l=t.child.childLanes;return r||(i&l)!==0?Gm(e,t,i):(Ga(t),e=ca(e,t,i),e!==null?e.sibling:null)}Ga(t);break;case 19:if(t.flags&128)return Gf(e,t,i);if(l=(e.flags&128)!==0,r=(i&t.childLanes)!==0,r||(br(e,t,i,!1),r=(i&t.childLanes)!==0),l){if(r)return Gf(e,t,i);t.flags|=128}if(l=t.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Ao(t,An.current),r)break;return null;case 22:return t.lanes=0,zm(e,t,i,t.pendingProps);case 24:za(t,cn,e.memoizedState.cache)}return ca(e,t,i)}function jm(e,t,i){if(e!==null)if(e.memoizedProps!==t.pendingProps)fn=!0;else{if(!Vf(e,i)&&(t.flags&128)===0)return fn=!1,BS(e,t,i);fn=(e.flags&131072)!==0}else fn=!1,St&&(t.flags&1048576)!==0&&b0(t,go,t.index);switch(t.lanes=0,t.tag){case 16:e:{var r=t.pendingProps;if(e=Ar(t.elementType),t.type=e,typeof e=="function")Wu(e)?(r=Dr(e,r),t.tag=1,t=Fm(null,t,e,r,i)):(t.tag=0,t=zf(null,t,e,r,i));else{if(e!=null){var l=e.$$typeof;if(l===Z){t.tag=11,t=Um(null,t,e,r,i);break e}else if(l===_e){t.tag=14,t=Lm(null,t,e,r,i);break e}else if(l===fe){t.tag=10,t.type=e,t=Xm(null,t,i);break e}}throw t=ze(e)||e,Error(s(306,t,""))}}return t;case 0:return zf(e,t,t.type,t.pendingProps,i);case 1:return r=t.type,l=Dr(r,t.pendingProps),Fm(e,t,r,l,i);case 3:e:{if(L(t,t.stateNode.containerInfo),e===null)throw Error(s(387));r=t.pendingProps;var u=t.memoizedState;l=u.element,lf(e,t),To(t,r,null,i);var m=t.memoizedState;if(r=m.cache,za(t,cn,r),r!==u.cache&&tf(t,[cn],i,!0),Eo(),r=m.element,u.isDehydrated)if(u={element:r,isDehydrated:!1,cache:m.cache},t.updateQueue.baseState=u,t.memoizedState=u,t.flags&256){t=Hm(e,t,r,i);break e}else if(r!==l){l=fi(Error(s(424)),t),_o(l),t=Hm(e,t,r,i);break e}else for(e=t.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,Kt=xi(e.firstChild),vn=t,St=!0,La=null,pi=!0,i=z0(t,null,r,i),t.child=i;i;)i.flags=i.flags&-3|134221824,i=i.sibling;else{if(Sr(),r===l){t=ca(e,t,i);break e}mn(e,t,r,i)}t=t.child}return t;case 26:return ds(e,t),e===null?(i=xg(t.type,null,t.pendingProps,null))?t.memoizedState=i:St||(t.stateNode=Zx(t.type,t.pendingProps,qe.current,t)):t.memoizedState=xg(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return te(t),e===null&&St&&(r=t.stateNode=dg(t.type,t.pendingProps,qe.current),vn=t,pi=!0,l=Kt,Ka(t.type)?(Bd=l,Kt=xi(r.firstChild)):Kt=l),mn(e,t,t.pendingProps.children,i),ds(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&St&&((l=r=Kt)&&(r=Uy(r,t.type,t.pendingProps,pi),r!==null?(t.stateNode=r,vn=t,Kt=xi(r.firstChild),pi=!1,l=!0):l=!1),l||Oa(t)),te(t),l=t.type,u=t.pendingProps,m=e!==null?e.memoizedProps:null,r=u.children,wd(l,u)?r=null:m!==null&&wd(l,m)&&(t.flags|=32),t.memoizedState!==null&&(l=xf(e,t,RS,null,null,i),Ds._currentValue=l),ds(e,t),mn(e,t,r,i),t.child;case 6:return e===null&&St&&((e=i=Kt)&&(i=Ly(i,t.pendingProps,pi),i!==null?(t.stateNode=i,vn=t,Kt=null,e=!0):e=!1),e||Oa(t)),null;case 13:return Gm(e,t,i);case 4:return L(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Cr(t,null,r,i):mn(e,t,r,i),t.child;case 11:return Um(e,t,t.type,t.pendingProps,i);case 7:return r=t.pendingProps,ds(e,t),mn(e,t,r,i),t.child;case 8:return mn(e,t,t.pendingProps.children,i),t.child;case 12:return mn(e,t,t.pendingProps.children,i),t.child;case 10:return Xm(e,t,i);case 9:return l=t.type._context,r=t.pendingProps.children,Mr(t),l=En(l),r=r(l),t.flags|=1,mn(e,t,r,i),t.child;case 14:return Lm(e,t,t.type,t.pendingProps,i);case 15:return Om(e,t,t.type,t.pendingProps,i);case 19:return Gf(e,t,i);case 31:return PS(e,t,i);case 22:return zm(e,t,i,t.pendingProps);case 24:return Mr(t),r=En(cn),e===null?(l=rf(),l===null&&(l=Zt,u=nf(),l.pooledCache=u,u.refCount++,u!==null&&(l.pooledCacheLanes|=i),l=u),t.memoizedState={parent:r,cache:l},of(t),za(t,cn,l)):((e.lanes&i)!==0&&(lf(e,t),To(t,null,null,i),Eo()),l=e.memoizedState,u=t.memoizedState,l.parent!==r?(l={parent:r,cache:r},t.memoizedState=l,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=l),za(t,cn,r)):(r=u.cache,za(t,cn,r),r!==l.cache&&tf(t,[cn],i,!0))),mn(e,t,t.pendingProps.children,i),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=t.pendingProps,r.name!=null&&r.name!=="auto"?t.flags|=e===null?18882560:18874368:St&&Pl(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:ds(e,t),mn(e,t,r.children,i),t.child;case 29:throw t.pendingProps}throw Error(s(156,t.tag))}function ua(e){e.flags|=4}function kf(e,t,i,r,l){var u;if((u=(e.mode&32)!==0)&&(u=i===null?Sg(t,r):Sg(t,r)&&(r.src!==i.src||r.srcSet!==i.srcSet)),u){if(e.flags|=16777216,(l&335544128)===l)if(e.stateNode.complete)e.flags|=8192;else if(Ax())e.flags|=8192;else throw Rr=kl,sf}else e.flags&=-16777217}function qm(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!yg(t))if(Ax())e.flags|=8192;else throw Rr=kl,sf}function lc(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?_l():536870912,e.lanes|=t,gs|=t)}function No(e,t){if(!St)switch(e.tailMode){case"visible":break;case"collapsed":for(var i=e.tail,r=null;i!==null;)i.alternate!==null&&(r=i),i=i.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e.tail=null:i.sibling=null}}function Qt(e){var t=e.alternate!==null&&e.alternate.child===e.child,i=0,r=0;if(t)for(var l=e.child;l!==null;)i|=l.lanes|l.childLanes,r|=l.subtreeFlags&1206910976,r|=l.flags&1206910976,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)i|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=r,e.childLanes=i,t}function FS(e,t,i){var r=t.pendingProps;switch(Qu(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Qt(t),null;case 1:return Qt(t),null;case 3:return i=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),sa(cn),E(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(e===null||e.child===null)&&(rs(t)?ua(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,$u())),Qt(t),null;case 26:var l=t.type,u=t.memoizedState;return e===null?(ua(t),u!==null?(Qt(t),qm(t,u)):(Qt(t),kf(t,l,null,r,i))):u?u!==e.memoizedState?(ua(t),Qt(t),qm(t,u)):(Qt(t),t.flags&=-16777217):(e=e.memoizedProps,e!==r&&ua(t),Qt(t),kf(t,l,e,r,i)),null;case 27:if(me(t),i=qe.current,l=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&ua(t);else{if(!r){if(t.stateNode===null)throw Error(s(166));return Qt(t),t.subtreeFlags&=-33554433,null}e=Be.current,rs(t)?E0(t):(e=dg(l,r,i),t.stateNode=e,ua(t))}return Qt(t),t.subtreeFlags&=-33554433,null;case 5:if(me(t),l=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&ua(t);else{if(!r){if(t.stateNode===null)throw Error(s(166));return Qt(t),t.subtreeFlags&=-33554433,null}if(u=Be.current,rs(t))E0(t);else{var m=Vo(qe.current);switch(u){case 1:u=m.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:u=m.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":u=m.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":u=m.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":u=m.createElement("div"),u.innerHTML="<script><\/script>",u=u.removeChild(u.firstChild);break;case"select":u=typeof r.is=="string"?m.createElement("select",{is:r.is}):m.createElement("select"),r.multiple?u.multiple=!0:r.size&&(u.size=r.size);break;default:u=typeof r.is=="string"?m.createElement(l,{is:r.is}):m.createElement(l)}}u[Ae]=t,u[Oe]=r;e:for(m=t.child;m!==null;){if(m.tag===5||m.tag===6)u.appendChild(m.stateNode);else if(m.tag!==4&&m.tag!==27&&m.child!==null){m.child.return=m,m=m.child;continue}if(m===t)break e;for(;m.sibling===null;){if(m.return===null||m.return===t)break e;m=m.return}m.sibling.return=m.return,m=m.sibling}t.stateNode=u;e:switch(Cn(u,l,r),l){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}r&&ua(t)}}return Qt(t),t.subtreeFlags&=-33554433,kf(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,i),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&ua(t);else{if(typeof r!="string"&&t.stateNode===null)throw Error(s(166));if(e=qe.current,rs(t)){if(e=t.stateNode,i=t.memoizedProps,r=null,l=vn,l!==null)switch(l.tag){case 27:case 5:r=l.memoizedProps}e[Ae]=t,e=!!(e.nodeValue===i||r!==null&&r.suppressHydrationWarning===!0||jx(e.nodeValue,i)),e||Oa(t,!0)}else e=Vo(e).createTextNode(r),e[Ae]=t,t.stateNode=e}return Qt(t),null;case 31:if(i=t.memoizedState,e===null||e.memoizedState!==null){if(r=rs(t),i!==null){if(e===null){if(!r)throw Error(s(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(557));e[Ae]=t}else Sr(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Qt(t),e=!1}else i=$u(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),e=!0;if(!e)return t.flags&256?($n(t),t):($n(t),null);if((t.flags&128)!==0)throw Error(s(558))}return Qt(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(l=rs(t),r!==null&&r.dehydrated!==null){if(e===null){if(!l)throw Error(s(318));if(l=t.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(s(317));l[Ae]=t}else Sr(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Qt(t),l=!1}else l=$u(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=l),l=!0;if(!l)return t.flags&256?($n(t),t):($n(t),null)}return $n(t),(t.flags&128)!==0?(t.lanes=i,t):(i=r!==null,e=e!==null&&e.memoizedState!==null,i&&(r=t.child,l=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(l=r.alternate.memoizedState.cachePool.pool),u=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(u=r.memoizedState.cachePool.pool),u!==l&&(r.flags|=2048)),i!==e&&i&&(t.child.flags|=8192),lc(t,t.updateQueue),Qt(t),null);case 4:return E(),e===null&&Ed(t.stateNode.containerInfo),t.flags|=67108864,Qt(t),null;case 10:return sa(t.type),Qt(t),null;case 19:if(pf(t),r=t.memoizedState,r===null)return Qt(t),null;if(l=(t.flags&128)!==0,u=r.rendering,u===null)if(l)No(r,!1);else{if(nn!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(u=Yl(e),u!==null){for(t.flags|=128,No(r,!1),e=u.updateQueue,t.updateQueue=e,lc(t,e),t.subtreeFlags=0,e=i,i=t.child;i!==null;)v0(i,e),i=i.sibling;return Ao(t,An.current&1|2),St&&aa(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&F()>Sc&&(t.flags|=128,l=!0,No(r,!1),t.lanes=4194304)}else{if(!l)if(e=Yl(u),e!==null){if(t.flags|=128,l=!0,e=e.updateQueue,t.updateQueue=e,lc(t,e),No(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!u.alternate&&!St)return Qt(t),null}else 2*F()-r.renderingStartTime>Sc&&i!==536870912&&(t.flags|=128,l=!0,No(r,!1),t.lanes=4194304);r.isBackwards?(u.sibling=t.child,t.child=u):(e=r.last,e!==null?e.sibling=u:t.child=u,r.last=u)}if(r.tail!==null){e=r.tail;e:{for(i=e;i!==null;){if(i.alternate!==null){i=!1;break e}i=i.sibling}i=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=F(),e.sibling=null,u=An.current,u=l?u&1|2:u&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!i||St?Ao(t,u):(i=u,et(Tn,t),et(An,i),Nn===null&&(Nn=t)),St&&aa(t,r.treeForkCount),e}return Qt(t),null;case 22:case 23:return $n(t),df(),r=t.memoizedState!==null,e!==null?e.memoizedState!==null!==r&&(t.flags|=8192):r&&(t.flags|=8192),r?(i&536870912)!==0&&(t.flags&128)===0&&(Qt(t),t.subtreeFlags&6&&(t.flags|=8192)):Qt(t),i=t.updateQueue,i!==null&&lc(t,i.retryQueue),i=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(i=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==i&&(t.flags|=2048),e!==null&&Je(Tr),null;case 24:return i=null,e!==null&&(i=e.memoizedState.cache),t.memoizedState.cache!==i&&(t.flags|=2048),sa(cn),Qt(t),null;case 25:return null;case 30:return t.flags|=33554432,Qt(t),null}throw Error(s(156,t.tag))}function HS(e,t){switch(Qu(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return sa(cn),E(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return me(t),null;case 31:if(t.memoizedState!==null){if($n(t),t.alternate===null)throw Error(s(340));Sr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if($n(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(s(340));Sr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return pf(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return E(),null;case 10:return sa(t.type),null;case 22:case 23:return $n(t),df(),e!==null&&Je(Tr),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return sa(cn),null;case 25:return null;default:return null}}function Ym(e,t){switch(Qu(t),t.tag){case 3:sa(cn),E();break;case 26:case 27:case 5:me(t);break;case 4:E();break;case 31:t.memoizedState!==null&&$n(t);break;case 13:$n(t);break;case 19:pf(t);break;case 10:sa(t.type);break;case 22:case 23:$n(t),df(),e!==null&&Je(Tr);break;case 24:sa(cn)}}function Uo(e,t){try{var i=t.updateQueue,r=i!==null?i.lastEffect:null;if(r!==null){var l=r.next;i=l;do{if((i.tag&e)===e){r=void 0;var u=i.create,m=i.inst;r=u(),m.destroy=r}i=i.next}while(i!==l)}}catch(M){Gt(t,t.return,M)}}function ka(e,t,i){try{var r=t.updateQueue,l=r!==null?r.lastEffect:null;if(l!==null){var u=l.next;r=u;do{if((r.tag&e)===e){var m=r.inst,M=m.destroy;if(M!==void 0){m.destroy=void 0,l=t;var P=i,Y=M;try{Y()}catch(ae){Gt(l,P,ae)}}}r=r.next}while(r!==u)}}catch(ae){Gt(t,t.return,ae)}}function Wm(e){var t=e.updateQueue;if(t!==null){var i=e.stateNode;try{I0(t,i)}catch(r){Gt(e,e.return,r)}}}function Zm(e,t,i){i.props=Dr(e.type,e.memoizedProps),i.state=e.memoizedState;try{i.componentWillUnmount()}catch(r){Gt(e,t,r)}}function Fi(e,t){try{var i=e.ref;if(i!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var l=e.stateNode,u=ta(e.memoizedProps,l);(l.ref===null||l.ref.name!==u)&&(l.ref=ng(u)),r=l.ref;break;case 7:if(e.stateNode===null){var m=new ai(e);p(e.child,!1,Dy,m,void 0,void 0),e.stateNode=m}r=e.stateNode;break;default:r=e.stateNode}typeof i=="function"?e.refCleanup=i(r):i.current=r}}catch(M){Gt(e,t,M)}}function Rn(e,t){var i=e.ref,r=e.refCleanup;if(i!==null)if(typeof r=="function")try{r()}catch(l){Gt(e,t,l)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof i=="function")try{i(null)}catch(l){Gt(e,t,l)}else i.current=null}function cc(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var i=0;i<t.length;i++)lg(e.stateNode,t[i])}function Km(e){for(var t=e.return;t!==null&&(jf(t)&&lg(e.stateNode,t.stateNode),!Xf(t));)t=t.return}function Lo(e){for(var t=e.return;t!==null&&(jf(t)&&Ny(e.stateNode,t.stateNode),!Xf(t));)t=t.return}function Xf(e){return e.tag===5||e.tag===3||e.tag===27}function jf(e){return e&&e.tag===7&&e.stateNode!==null}function qf(e){var t=e.type,i=e.memoizedProps,r=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":i.autoFocus&&r.focus();break e;case"img":i.src?r.src=i.src:i.srcSet&&(r.srcset=i.srcSet)}}catch(l){Gt(e,e.return,l)}}function Yf(e,t,i){try{var r=e.stateNode;dy(r,e.type,i,t),r[Oe]=t}catch(l){Gt(e,e.return,l)}}function Qm(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Ka(e.type)||e.tag===4}function Wf(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Qm(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Ka(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Zf(e,t,i,r){var l=e.tag;if(l===5||l===6)l=e.stateNode,t?(i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i).insertBefore(l,t):(t=i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i,t.appendChild(l),i=i._reactRootContainer,i!=null||t.onclick!==null||(t.onclick=Pi)),cc(e,r),xt=!0;else if(l!==4&&(l===27&&(cc(e,r),r=null,Ka(e.type)&&(i=e.stateNode,t=null)),e=e.child,e!==null))for(Zf(e,t,i,r),e=e.sibling;e!==null;)Zf(e,t,i,r),e=e.sibling}function uc(e,t,i,r){var l=e.tag;if(l===5||l===6)l=e.stateNode,t?i.insertBefore(l,t):i.appendChild(l),cc(e,r),xt=!0;else if(l!==4&&(l===27&&(cc(e,r),r=null,Ka(e.type)&&(i=e.stateNode)),e=e.child,e!==null))for(uc(e,t,i,r),e=e.sibling;e!==null;)uc(e,t,i,r),e=e.sibling}function Jm(e){var t=e.stateNode,i=e.memoizedProps;try{for(var r=e.type,l=t.attributes;l.length;)t.removeAttributeNode(l[0]);Cn(t,r,i),t[Ae]=e,t[Oe]=i}catch(u){Gt(e,e.return,u)}}var fc=!1,ei=null;function $m(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(fc=!0)}var Hi=null;function ex(){var e=Hi;return Hi=null,e}var Xn=0;function hs(e,t,i,r,l){return Xn=0,tx(e.child,t,i,r,l)}function tx(e,t,i,r,l){for(var u=!1;e!==null;){if(e.tag===5){var m=e.stateNode;if(r!==null){var M=Ud(m);r.push(M),M.view&&(u=!0)}else u||Ud(m).view&&(u=!0);fc=!0,eg(m,Xn===0?t:t+"_"+Xn,i),Xn++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&l||tx(e.child,t,i,r,l)&&(u=!0));e=e.sibling}return u}function Gi(e,t){for(;e!==null;)e.tag===5?tg(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||Gi(e.child,t)),e=e.sibling}function dc(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(dc(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(s(544));var i=t.name;t=na(t.default,t.share),t!=="none"&&(hs(e,i,t,null,!1)||Gi(e.child,!1))}e=e.sibling}}function Kf(e,t){if(e.tag===30){var i=e.stateNode,r=e.memoizedProps,l=ta(r,i),u=na(r.default,i.paired?r.share:r.enter);u!=="none"?hs(e,l,u,null,!1)?(dc(e),i.paired||t||ys(e,r.onEnter)):Gi(e.child,!1):dc(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Kf(e,t),e=e.sibling;else dc(e)}function Qf(e){if(ei!==null&&ei.size!==0){var t=ei;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var i=e.memoizedProps,r=i.name;if(r!=null&&r!=="auto"){var l=t.get(r);if(l!==void 0){var u=na(i.default,i.share);if(u!=="none"&&(hs(e,r,u,null,!1)?(u=e.stateNode,l.paired=u,u.paired=l,ys(e,i.onShare)):Gi(e.child,!1)),t.delete(r),t.size===0)break}}}Qf(e)}e=e.sibling}}}function Jf(e){if(e.tag===30){var t=e.memoizedProps,i=ta(t,e.stateNode),r=ei!==null?ei.get(i):void 0,l=na(t.default,r!==void 0?t.share:t.exit);l!=="none"&&(hs(e,i,l,null,!1)?r!==void 0?(l=e.stateNode,r.paired=l,l.paired=r,ei.delete(i),ys(e,t.onShare)):ys(e,t.onExit):Gi(e.child,!1)),ei!==null&&Qf(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Jf(e),e=e.sibling;else ei!==null&&Qf(e)}function nx(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,i=ta(t,e.stateNode);t=na(t.default,t.update),e.flags&=-5,t!=="none"&&hs(e,i,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&nx(e);e=e.sibling}}function $f(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,Gi(e.child,!1))}$f(e)}e=e.sibling}}function hc(e){if(e.tag===30)e.stateNode.paired=null,Gi(e.child,!1),$f(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)hc(e),e=e.sibling;else $f(e)}function ix(e){for(e=e.child;e!==null;)e.tag===30?Gi(e.child,!1):(e.subtreeFlags&33554432)!==0&&ix(e),e=e.sibling}function ed(e,t,i,r,l,u,m){for(var M=!1;t!==null;){if(t.tag===5){var P=t.stateNode;if(u!==null&&Xn<u.length){var Y=u[Xn],ae=Ud(P);(Y.view||ae.view)&&(M=!0);var pe;if(pe=(e.flags&4)===0)if(ae.clip)pe=!0;else{pe=Y.rect;var X=ae.rect;pe=pe.y!==X.y||pe.x!==X.x||pe.height!==X.height||pe.width!==X.width}pe&&(e.flags|=4),ae.abs?ae=!Y.abs:(Y=Y.rect,ae=ae.rect,ae=Y.height!==ae.height||Y.width!==ae.width),ae&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&eg(P,Xn===0?i:i+"_"+Xn,l),M&&(e.flags&4)!==0||(Hi===null&&(Hi=[]),Hi.push(P,Xn===0?r:r+"_"+Xn,t.memoizedProps)),Xn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&m?e.flags|=t.flags&32:ed(e,t.child,i,r,l,u,m)&&(M=!0));t=t.sibling}return M}function ax(e,t){for(e=e.child;e!==null;){if(e.tag===30){var i=e.memoizedProps,r=e.stateNode,l=ta(i,r),u=na(i.default,i.update),m;m=e.memoizedState,e.memoizedState=null,r=e;var M=e.child;Xn=0,l=ed(r,M,l,l,u,m,!1),(e.flags&4)!==0&&l&&ys(e,i.onUpdate)}else(e.subtreeFlags&33554432)!==0&&ax(e);e=e.sibling}}var Sn=!1,It=!1,Vi=!1,td=!1,rx=typeof WeakSet=="function"?WeakSet:Set,yn=null,ki=!1,Oo=!1,pc=!1,nd=!1;function GS(e,t,i){if(e=e.containerInfo,Rd=Ns,e=c0(e),Gu(e)){if("selectionStart"in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var l=r.getSelection&&r.getSelection();if(l&&l.rangeCount!==0){r=l.anchorNode;var u=l.anchorOffset,m=l.focusNode;l=l.focusOffset;try{r.nodeType,m.nodeType}catch{r=null;break e}var M=0,P=-1,Y=-1,ae=0,pe=0,X=e,ee=null;t:for(;;){for(var Ne;X!==r||u!==0&&X.nodeType!==3||(P=M+u),X!==m||l!==0&&X.nodeType!==3||(Y=M+l),X.nodeType===3&&(M+=X.nodeValue.length),(Ne=X.firstChild)!==null;)ee=X,X=Ne;for(;;){if(X===e)break t;if(ee===r&&++ae===u&&(P=M),ee===m&&++pe===l&&(Y=M),(Ne=X.nextSibling)!==null)break;X=ee,ee=X.parentNode}X=Ne}r=P===-1||Y===-1?null:{start:P,end:Y}}else r=null}r=r||{start:0,end:0}}else r=null;for(Cd={focusedElem:e,selectionRange:r},Ns=!1,i=(i&335544064)===i,yn=t,t=i?9270:1024;yn!==null;){if(e=yn,i&&(r=e.deletions,r!==null))for(u=0;u<r.length;u++)i&&Jf(r[u]);if(e.alternate===null&&(e.flags&2)!==0)i&&$m(e),mc(i);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&i&&Jf(r),mc(i);continue}else if(r!==null&&r.memoizedState!==null){i&&$m(e),mc(i);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,yn=r):(i&&nx(e),mc(i))}}ei=null}function mc(e){for(;yn!==null;){var t=yn,i=e,r=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&r!==null){i=void 0,l=r.memoizedProps,r=r.memoizedState;var u=t.stateNode;try{var m=Dr(t.type,l);i=u.getSnapshotBeforeUpdate(m,r),u.__reactInternalSnapshotBeforeUpdate=i}catch(M){Gt(t,t.return,M)}}break;case 3:if((l&1024)!==0){if(r=t.stateNode.containerInfo,i=r.nodeType,i===9)zd(r);else if(i===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":zd(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:i&&r!==null&&(i=ta(r.memoizedProps,r.stateNode),l=t.memoizedProps,l=na(l.default,l.update),l!=="none"&&hs(r,i,l,r.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(s(163))}if(r=t.sibling,r!==null){r.return=t.return,yn=r;break}yn=t.return}}function sx(e,t,i){var r=i.flags;switch(i.tag){case 0:case 11:case 15:Xi(e,i),r&4&&Uo(5,i);break;case 1:if(Xi(e,i),r&4)if(e=i.stateNode,t===null)try{e.componentDidMount()}catch(m){Gt(i,i.return,m)}else{var l=Dr(i.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(l,t,e.__reactInternalSnapshotBeforeUpdate)}catch(m){Gt(i,i.return,m)}}r&64&&Wm(i),r&512&&Fi(i,i.return);break;case 3:if(Xi(e,i),r&64&&(e=i.updateQueue,e!==null)){if(t=null,i.child!==null)switch(i.child.tag){case 27:case 5:t=i.child.stateNode;break;case 1:t=i.child.stateNode}try{I0(e,t)}catch(m){Gt(i,i.return,m)}}break;case 27:t===null&&r&4&&Jm(i);case 26:case 5:Xi(e,i),t===null&&r&4&&qf(i),r&512&&Fi(i,i.return);break;case 12:Xi(e,i);break;case 31:Xi(e,i),r&4&&ux(e,i);break;case 13:Xi(e,i),r&4&&fx(e,i),r&64&&(e=i.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(i=$S.bind(null,i),Oy(e,i))));break;case 22:if(r=i.memoizedState!==null||Sn,!r){var u=t!==null&&t.memoizedState!==null||It;t=Sn,l=It,Sn=r,(It=u)&&!l?(r=2,(i.subtreeFlags&8772)!==0&&(r|=1),Ti(e,i,r)):Xi(e,i),Sn=t,It=l}break;case 30:Xi(e,i),r&512&&Fi(i,i.return);break;case 7:r&512&&Fi(i,i.return);default:Xi(e,i)}}function id(e,t){for(e=e.child;e!==null;)ox(e,t),e=e.sibling}function ox(e,t){switch(e.tag){case 5:case 26:try{var i=e.stateNode;if(t){var r=i.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var l=e.stateNode,u=e.memoizedProps.style,m=u!=null&&u.hasOwnProperty("display")?u.display:null;l.style.display=m==null||typeof m=="boolean"?"":(""+m).trim()}}catch(P){Gt(e,e.return,P)}ad(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,xt=!0}catch(P){Gt(e,e.return,P)}break;case 18:try{var M=e.stateNode;t?$x(M,!0):$x(e.stateNode,!1)}catch(P){Gt(e,e.return,P)}break;case 22:case 23:e.memoizedState===null&&id(e,t);break;default:id(e,t)}}function ad(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var i=e,r=t;switch(i.tag){case 4:ox(i,r);break e;case 22:i.memoizedState===null&&ad(i,r);break e;default:ad(i,r)}}e=e.sibling}}function lx(e){var t=e.alternate;t!==null&&(e.alternate=null,lx(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Wt(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var $t=null,jn=!1;function Mi(e,t,i){for(i=i.child;i!==null;)cx(e,t,i),i=i.sibling}function cx(e,t,i){if(Jt&&typeof Jt.onCommitFiberUnmount=="function")try{Jt.onCommitFiberUnmount(Ct,i)}catch{}switch(i.tag){case 26:It||Rn(i,t),Mi(e,t,i),i.memoizedState?i.memoizedState.count--:i.stateNode&&!It&&(i=i.stateNode,i.parentNode.removeChild(i));break;case 27:It||Rn(i,t),Lo(i);var r=$t,l=jn;Ka(i.type)&&($t=i.stateNode,jn=!1),Mi(e,t,i),hg(i.stateNode,i.type,i.memoizedProps),$t=r,jn=l;break;case 5:It||Rn(i,t),Lo(i);case 6:if(i.tag===6&&Lo(i),r=$t,l=jn,$t=null,Mi(e,t,i),$t=r,jn=l,$t!==null)if(jn)try{($t.nodeType===9?$t.body:$t.nodeName==="HTML"?$t.ownerDocument.body:$t).removeChild(i.stateNode),xt=!0}catch(u){Gt(i,t,u)}else try{$t.removeChild(i.stateNode),xt=!0}catch(u){Gt(i,t,u)}break;case 18:$t!==null&&(jn?(e=$t,Jx(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,i.stateNode),Us(e)):Jx($t,i.stateNode));break;case 4:r=$t,l=jn,$t=i.stateNode.containerInfo,jn=!0,Mi(e,t,i),$t=r,jn=l;break;case 0:case 11:case 14:case 15:ka(2,i,t),It||ka(4,i,t),Mi(e,t,i);break;case 1:It||(Rn(i,t),r=i.stateNode,typeof r.componentWillUnmount=="function"&&Zm(i,t,r)),Mi(e,t,i);break;case 21:Mi(e,t,i);break;case 22:It=(r=It)||i.memoizedState!==null,Mi(e,t,i),It=r;break;case 30:Rn(i,t),Mi(e,t,i);break;case 7:It||Rn(i,t),Mi(e,t,i);break;default:Mi(e,t,i)}}function ux(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Us(e)}catch(i){Gt(t,t.return,i)}}}function fx(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Us(e)}catch(i){Gt(t,t.return,i)}}function VS(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new rx),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new rx),t;default:throw Error(s(435,e.tag))}}function xc(e,t){var i=VS(e);t.forEach(function(r){if(!i.has(r)){i.add(r);var l=ey.bind(null,e,r);r.then(l,l)}})}function In(e,t,i){var r=t.deletions;if(r!==null)for(var l=0;l<r.length;l++){var u=r[l],m=e,M=t,P=M;e:for(;P!==null;){switch(P.tag){case 27:if(Ka(P.type)){$t=P.stateNode,jn=!1;break e}break;case 5:$t=P.stateNode,jn=!1;break e;case 3:case 4:$t=P.stateNode.containerInfo,jn=!0;break e}P=P.return}if($t===null)throw Error(s(160));cx(m,M,u),$t=null,jn=!1,m=u.alternate,m!==null&&(m.return=null),u.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)dx(t,e,i),t=t.sibling}var Ei=null;function dx(e,t,i){var r=e.alternate,l=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(l&4&&(r=e.updateQueue,r=r!==null?r.events:null,r!==null))for(var u=0;u<r.length;u++){var m=r[u];m.ref.impl=m.nextImpl}In(t,e,i),Bn(e),l&4&&(ka(3,e,e.return),Uo(3,e),ka(5,e,e.return));break;case 1:In(t,e,i),Bn(e),l&512&&(It||r===null||Rn(r,r.return)),l&64&&Sn&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(i=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=i===null?t:i.concat(t))));break;case 26:if(u=Ei,In(t,e,i),Bn(e),l&512&&(It||r===null||Rn(r,r.return)),l&4)if(l=r!==null?r.memoizedState:null,i=e.memoizedState,r===null)if(i===null)if(e.stateNode===null)if(Sn)e.stateNode=Zx(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,i=e.memoizedProps,l=u.ownerDocument||u;t:switch(t){case"title":r=l.getElementsByTagName("title")[0],(!r||r[wt]||r[Ae]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=l.createElement(t),l.head.insertBefore(r,l.querySelector("head > title"))),Cn(r,t,i),r[Ae]=e,Lt(r),t=r;break e;case"link":if(u=vg("link","href",l).get(t+(i.href||""))){for(m=0;m<u.length;m++)if(r=u[m],r.getAttribute("href")===(i.href==null||i.href===""?null:i.href)&&r.getAttribute("rel")===(i.rel==null?null:i.rel)&&r.getAttribute("title")===(i.title==null?null:i.title)&&r.getAttribute("crossorigin")===(i.crossOrigin==null?null:i.crossOrigin)){u.splice(m,1);break t}}r=l.createElement(t),Cn(r,t,i),l.head.appendChild(r);break;case"meta":if(u=vg("meta","content",l).get(t+(i.content||""))){for(m=0;m<u.length;m++)if(r=u[m],r.getAttribute("content")===(i.content==null?null:""+i.content)&&r.getAttribute("name")===(i.name==null?null:i.name)&&r.getAttribute("property")===(i.property==null?null:i.property)&&r.getAttribute("http-equiv")===(i.httpEquiv==null?null:i.httpEquiv)&&r.getAttribute("charset")===(i.charSet==null?null:i.charSet)){u.splice(m,1);break t}}r=l.createElement(t),Cn(r,t,i),l.head.appendChild(r);break;default:throw Error(s(468,t))}r[Ae]=e,Lt(r),t=r}e.stateNode=t}else Sn||Vd(u,e.type,e.stateNode);else e.stateNode=_g(u,i,e.memoizedProps);else l!==i?(l===null?(t=r.stateNode,t===null||It||t.parentNode.removeChild(t)):l.count--,i===null?Sn||Vd(u,e.type,e.stateNode):_g(u,i,e.memoizedProps)):i===null&&e.stateNode!==null&&Yf(e,e.memoizedProps,r.memoizedProps);break;case 27:In(t,e,i),Bn(e),l&512&&(It||r===null||Rn(r,r.return)),r!==null&&l&4&&Yf(e,e.memoizedProps,r.memoizedProps);break;case 5:if(u=Vi,Vi=!1,In(t,e,i),Vi=u,Bn(e),l&512&&(It||r===null||Rn(r,r.return)),e.flags&32){t=e.stateNode;try{Zr(t,""),xt=!0}catch(ae){Gt(e,e.return,ae)}}l&4&&e.stateNode!=null&&(t=e.memoizedProps,Yf(e,t,r!==null?r.memoizedProps:t)),l&1024&&(td=!0);break;case 6:if(In(t,e,i),Bn(e),l&4){if(e.stateNode===null)throw Error(s(162));t=e.memoizedProps,i=e.stateNode;try{i.nodeValue=t,xt=!0}catch(ae){Gt(e,e.return,ae)}}break;case 3:if(xt=!1,Nc=null,u=Ei,Ei=ko(t.containerInfo),In(t,e,i),Ei=u,Bn(e),l&4&&r!==null&&r.memoizedState.isDehydrated)try{Us(t.containerInfo)}catch(ae){Gt(e,e.return,ae)}td&&(td=!1,hx(e)),xt=!1;break;case 4:l=Vi,Vi=Sn,r=Lp(),u=Ei,Ei=ko(e.stateNode.containerInfo),In(t,e,i),Bn(e),Ei=u,xt&&Oo&&(pc=!0),xt=r,Vi=l;break;case 12:In(t,e,i),Bn(e);break;case 31:In(t,e,i),Bn(e),l&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,xc(e,t)));break;case 13:In(t,e,i),Bn(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(vc=F()),l&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,xc(e,t)));break;case 22:u=e.memoizedState!==null,m=r!==null&&r.memoizedState!==null;var M=Sn,P=It,Y=Vi;Sn=M||u,Vi=Y||u,It=P||m,In(t,e,i),It=P,Vi=Y,Sn=M,Bn(e),l&8192&&(t=e.stateNode,t._visibility=u?t._visibility&-2:t._visibility|1,!u||r===null||m||Sn||It||(t=m||It,i=Sn,r=It,Sn=u||Sn,It=t,Xa(e,2),Sn=i,It=r),!u&&Vi||id(e,u)),l&4&&(t=e.updateQueue,t!==null&&(i=t.retryQueue,i!==null&&(t.retryQueue=null,xc(e,i))));break;case 19:In(t,e,i),Bn(e),l&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,xc(e,t)));break;case 30:l&512&&(It||r===null||Rn(r,r.return)),l=Lp(),u=Oo,m=(i&335544064)===i,M=e.memoizedProps,Oo=m&&na(M.default,M.update)!=="none",In(t,e,i),Bn(e),m&&r!==null&&xt&&(e.flags|=4),Oo=u,xt=l;break;case 21:break;case 7:l&512&&(It||r===null||Rn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:In(t,e,i),Bn(e)}}function Bn(e){var t=e.flags;if(t&2){try{for(var i,r=e.return;r!==null;){if(Qm(r)){i=r;break}r=r.return}r=null;for(var l=e.return;l!==null;){if(jf(l)){var u=l.stateNode;r===null?r=[u]:r.push(u)}if(Xf(l))break;l=l.return}var m=r;if(i==null)throw Error(s(160));switch(i.tag){case 27:var M=i.stateNode,P=Wf(e);uc(e,P,M,m);break;case 5:var Y=i.stateNode;i.flags&32&&(Zr(Y,""),i.flags&=-33);var ae=Wf(e);uc(e,ae,Y,m);break;case 3:case 4:var pe=i.stateNode.containerInfo,X=Wf(e);Zf(e,X,pe,m);break;default:throw Error(s(161))}}catch(ee){Gt(e,e.return,ee)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function hx(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;hx(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,Ns=!0,t.reset(),Ns=!1),e=e.sibling}}function ps(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)px(t,e),t=t.sibling;else ax(t)}function px(e,t){var i=e.alternate;if(i===null)Kf(e,!1);else switch(e.tag){case 3:if(nd=ki=!1,ex(),ps(t,e),!ki&&!pc){if(e=Hi,e!==null)for(var r=0;r<e.length;r+=3){i=e[r];var l=e[r+1];tg(i,e[r+2]),i=i.ownerDocument.documentElement,i!==null&&i.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),nd=!0}Hi=null;break;case 5:ps(t,e);break;case 4:r=ki,ki=!1,ps(t,e),ki&&(pc=!0),ki=r;break;case 22:e.memoizedState===null&&(i.memoizedState!==null?Kf(e,!1):ps(t,e));break;case 30:r=ki,l=ex(),ki=!1,ps(t,e),ki&&(e.flags|=4);var u=e.memoizedProps,m=e.stateNode;t=ta(u,m),m=ta(i.memoizedProps,m);var M=na(u.default,u.update);M==="none"?t=!1:(u=i.memoizedState,i.memoizedState=null,i=e.child,Xn=0,t=ed(e,i,t,m,M,u,!0),Xn!==(u===null?0:u.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(ys(e,e.memoizedProps.onUpdate),Hi=l):l!==null&&(l.push.apply(l,Hi),Hi=l),ki=(e.flags&32)!==0?!0:r;break;default:ps(t,e)}}function Xi(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)sx(e,t.alternate,t),t=t.sibling}function Xa(e,t){for(e=e.child;e!==null;){var i=e,r=t;switch(i.tag){case 0:case 11:case 14:case 15:ka(4,i,i.return),Xa(i,r);break;case 1:Rn(i,i.return);var l=i.stateNode;typeof l.componentWillUnmount=="function"&&Zm(i,i.return,l),Xa(i,r);break;case 27:(r&2)!==0&&hg(i.stateNode,i.type,i.memoizedProps);case 5:Rn(i,i.return),i.tag!==5&&i.tag!==27||Lo(i),Xa(i,r);break;case 6:Lo(i);break;case 26:Rn(i,i.return),l=i.stateNode,i.memoizedState!==null||l===null||It||l.parentNode.removeChild(l),Xa(i,r);break;case 22:i.memoizedState===null&&Xa(i,r);break;case 30:Rn(i,i.return),Xa(i,r);break;case 7:Rn(i,i.return);default:Xa(i,r)}e=e.sibling}}function Ti(e,t,i){for(i=(t.subtreeFlags&8772)!==0?i:i&-2,t=t.child;t!==null;){var r=t.alternate,l=e,u=t,m=u.flags,M=(i&1)!==0;switch(u.tag){case 0:case 11:case 15:Ti(l,u,i),Uo(4,u);break;case 1:if(Ti(l,u,i),r=u,l=r.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(ae){Gt(r,r.return,ae)}if(r=u,l=r.updateQueue,l!==null){var P=r.stateNode;try{var Y=l.shared.hiddenCallbacks;if(Y!==null)for(l.shared.hiddenCallbacks=null,l=0;l<Y.length;l++)P0(Y[l],P)}catch(ae){Gt(r,r.return,ae)}}M&&m&64&&Wm(u),Fi(u,u.return);break;case 27:(i&2)!==0&&Jm(u);case 5:u.tag!==5&&u.tag!==27||Km(u),Ti(l,u,i),M&&r===null&&m&4&&qf(u),Fi(u,u.return);break;case 6:Km(u);break;case 26:P=u.stateNode,u.memoizedState!==null||P===null||Sn||Vd(ko(P.ownerDocument),u.type,P),Ti(l,u,i),M&&r===null&&m&4&&qf(u),Fi(u,u.return);break;case 12:Ti(l,u,i);break;case 31:Ti(l,u,i),M&&m&4&&ux(l,u);break;case 13:Ti(l,u,i),M&&m&4&&fx(l,u);break;case 22:u.memoizedState===null&&Ti(l,u,i),Fi(u,u.return);break;case 30:Ti(l,u,i),Fi(u,u.return);break;case 7:Fi(u,u.return);default:Ti(l,u,i)}t=t.sibling}}function rd(e,t){var i=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(i=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==i&&(e!=null&&e.refCount++,i!=null&&vo(i))}function sd(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&vo(e))}function mi(e,t,i,r){var l=(i&335544064)===i;if(t.subtreeFlags&(l?10262:10256))for(t=t.child;t!==null;)mx(e,t,i,r),t=t.sibling;else l&&ix(t)}function mx(e,t,i,r){var l=(i&335544064)===i;l&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&hc(t);var u=t.flags;switch(t.tag){case 0:case 11:case 15:mi(e,t,i,r),u&2048&&Uo(9,t);break;case 1:mi(e,t,i,r);break;case 3:mi(e,t,i,r),l&&nd&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),u&2048&&(u=null,t.alternate!==null&&(u=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==u&&(t.refCount++,u!=null&&vo(u)));break;case 12:if(u&2048){mi(e,t,i,r),u=t.stateNode;try{var m=t.memoizedProps,M=m.id,P=m.onPostCommit;typeof P=="function"&&P(M,t.alternate===null?"mount":"update",u.passiveEffectDuration,-0)}catch(Y){Gt(t,t.return,Y)}}else mi(e,t,i,r);break;case 31:mi(e,t,i,r);break;case 13:mi(e,t,i,r);break;case 23:break;case 22:m=t.stateNode,M=t.alternate,t.memoizedState!==null?(l&&M!==null&&M.memoizedState===null&&hc(M),m._visibility&2?mi(e,t,i,r):zo(e,t)):(l&&M!==null&&M.memoizedState!==null&&hc(t),m._visibility&2?mi(e,t,i,r):(m._visibility|=2,ms(e,t,i,r,(t.subtreeFlags&10256)!==0||!1))),u&2048&&rd(M,t);break;case 24:mi(e,t,i,r),u&2048&&sd(t.alternate,t);break;case 30:l&&(u=t.alternate,u!==null&&(Gi(u.child,!0),Gi(t.child,!0))),mi(e,t,i,r);break;default:mi(e,t,i,r)}}function ms(e,t,i,r,l){for(l=l&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var u=e,m=t,M=i,P=r,Y=m.flags;switch(m.tag){case 0:case 11:case 15:ms(u,m,M,P,l),Uo(8,m);break;case 23:break;case 22:var ae=m.stateNode;m.memoizedState!==null?ae._visibility&2?ms(u,m,M,P,l):zo(u,m):(ae._visibility|=2,ms(u,m,M,P,l)),l&&Y&2048&&rd(m.alternate,m);break;case 24:ms(u,m,M,P,l),l&&Y&2048&&sd(m.alternate,m);break;default:ms(u,m,M,P,l)}t=t.sibling}}function zo(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var i=e,r=t,l=r.flags;switch(r.tag){case 22:zo(i,r),l&2048&&rd(r.alternate,r);break;case 24:zo(i,r),l&2048&&sd(r.alternate,r);break;default:zo(i,r)}t=t.sibling}}var Nr=8192;function Ur(e,t,i){if(e.subtreeFlags&Nr)for(e=e.child;e!==null;)xx(e,t,i),e=e.sibling}function xx(e,t,i){switch(e.tag){case 26:Ur(e,t,i),e.flags&Nr&&(e.memoizedState!==null?Wy(i,Ei,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&Mg(i,e)));break;case 5:Ur(e,t,i),e.flags&Nr&&(e=e.stateNode,(t&335544128)===t&&Mg(i,e));break;case 3:case 4:var r=Ei;Ei=ko(e.stateNode.containerInfo),Ur(e,t,i),Ei=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Nr,Nr=16777216,Ur(e,t,i),Nr=r):Ur(e,t,i));break;case 30:if((e.flags&Nr)!==0&&(r=e.memoizedProps.name,r!=null&&r!=="auto")){var l=e.stateNode;l.paired=null,ei===null&&(ei=new Map),ei.set(r,l)}Ur(e,t,i);break;default:Ur(e,t,i)}}function gx(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Po(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];yn=r,vx(r,e)}gx(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)_x(e),e=e.sibling}function _x(e){switch(e.tag){case 0:case 11:case 15:Po(e),e.flags&2048&&ka(9,e,e.return);break;case 3:Po(e);break;case 12:Po(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,gc(e)):Po(e);break;default:Po(e)}}function gc(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];yn=r,vx(r,e)}gx(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:ka(8,t,t.return),gc(t);break;case 22:i=t.stateNode,i._visibility&2&&(i._visibility&=-3,gc(t));break;default:gc(t)}e=e.sibling}}function vx(e,t){for(;yn!==null;){var i=yn;switch(i.tag){case 0:case 11:case 15:ka(8,i,t);break;case 23:case 22:if(i.memoizedState!==null&&i.memoizedState.cachePool!==null){var r=i.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:vo(i.memoizedState.cache)}if(r=i.child,r!==null)r.return=i,yn=r;else e:for(i=e;yn!==null;){r=yn;var l=r.sibling,u=r.return;if(lx(r),r===i){yn=null;break e}if(l!==null){l.return=u,yn=l;break e}yn=u}}}var kS={getCacheForType:function(e){var t=En(cn),i=t.data.get(e);return i===void 0&&(i=e(),t.data.set(e,i)),i},cacheSignal:function(){return En(cn).controller.signal}},XS=typeof WeakMap=="function"?WeakMap:Map,Pt=0,Zt=null,yt=null,Et=0,Ht=0,ti=null,ja=!1,xs=!1,od=!1,fa=0,nn=0,qa=0,Lr=0,_c=0,ni=0,gs=0,Io=null,qn=null,ld=!1,vc=0,Sx=0,Sc=1/0,yc=null,Ya=null,en=0,Ai=null,Or=null,ji=0,cd=0,ud=null,yx=null,_s=null,vs=null,Ss=null,Bo=0,bc=null;function ii(){return(Pt&2)!==0&&Et!==0?Et&-Et:Me.T!==null?Sd():oe()}function bx(){if(ni===0)if((Et&536870912)===0||St){var e=dr;dr<<=1,(dr&3932160)===0&&(dr=262144),ni=e}else ni=536870912;return e=Tn.current,e!==null&&(e.flags|=32),ni}function ys(e,t){if(t!=null){var i=e.stateNode,r=i.ref;r===null&&(r=i.ref=ng(ta(e.memoizedProps,i))),vs===null&&(vs=[]),vs.push(t.bind(null,r))}}function Yn(e,t,i){(e===Zt&&(Ht===2||Ht===9)||e.cancelPendingCommit!==null)&&(bs(e,0),Wa(e,Et,ni,!1)),mr(e,i),((Pt&2)===0||e!==Zt)&&(e===Zt&&((Pt&2)===0&&(Lr|=i),nn===4&&Wa(e,Et,ni,!1)),qi(e))}function Mx(e,t,i){if((Pt&6)!==0)throw Error(s(327));var r=!i&&(t&127)===0&&(t&e.expiredLanes)===0||zi(e,t),l=r?YS(e,t):dd(e,t,!0),u=r;do{if(l===0){xs&&!r&&Wa(e,t,0,!1);break}else{if(i=e.current.alternate,u&&!jS(i)){l=dd(e,t,!1),u=!1;continue}if(l===2){if(u=t,e.errorRecoveryDisabledLanes&u)var m=0;else m=e.pendingLanes&-536870913,m=m!==0?m:m&536870912?536870912:0;if(m!==0){t=m;e:{var M=e;l=Io;var P=M.current.memoizedState.isDehydrated;if(P&&(bs(M,m).flags|=256),m=dd(M,m,!1),m!==2&&m!==6){if(od&&!P){M.errorRecoveryDisabledLanes|=u,Lr|=u,l=4;break e}u=qn,qn=l,u!==null&&(qn===null?qn=u:qn.push.apply(qn,u))}l=m}if(u=!1,l!==2)continue}}if(l===1){bs(e,0),Wa(e,t,0,!0);break}e:{switch(r=e,u=l,u){case 0:case 1:throw Error(s(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Wa(r,t,ni,!ja);break e;case 2:qn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((t&62914560)===t&&(l=vc+300-F(),10<l)){if(Wa(r,t,ni,!ja),pr(r,0,!0)!==0)break e;ji=t,r.timeoutHandle=Nd(Ex.bind(null,r,i,qn,yc,ld,t,ni,Lr,gs,ja,u,"Throttled",-0,0),l);break e}Ex(r,i,qn,yc,ld,t,ni,Lr,gs,ja,u,null,-0,0)}}break}while(!0);qi(e)}function Ex(e,t,i,r,l,u,m,M,P,Y,ae,pe,X,ee){e.timeoutHandle=-1;var Ne=t.subtreeFlags,Xe=(u&335544064)===u;if(pe=null,(Xe||Ne&8192||(Ne&16785408)===16785408)&&(pe={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Pi},ei=null,xx(t,u,pe),Xe&&(Ne=pe,Xe=e.containerInfo,Xe=(Xe.nodeType===9?Xe:Xe.ownerDocument).__reactViewTransition,Xe!=null&&(Ne.count++,Ne.waitingForViewTransition=!0,Ne=qo.bind(Ne),Xe.finished.then(Ne,Ne))),Ne=(u&62914560)===u?vc-F():(u&4194048)===u?Sx-F():0,Ne=Zy(pe,Ne),Ne!==null)){ji=u,e.cancelPendingCommit=Ne(Ux.bind(null,e,t,u,i,r,l,m,M,P,Y,ae,pe,null,X,ee)),Wa(e,u,m,!Y);return}Ux(e,t,u,i,r,l,m,M,P,Y,ae,pe)}function jS(e){for(var t=e;;){var i=t.tag;if((i===0||i===11||i===15)&&t.flags&16384&&(i=t.updateQueue,i!==null&&(i=i.stores,i!==null)))for(var r=0;r<i.length;r++){var l=i[r],u=l.getSnapshot;l=l.value;try{if(!Jn(u(),l))return!1}catch{return!1}}if(i=t.child,t.subtreeFlags&16384&&i!==null)i.return=t,t=i;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Wa(e,t,i,r){t=ao(e,t),t&=~_c,t&=~Lr,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var l=t;0<l;){var u=31-On(l),m=1<<u;r[u]=-1,l&=~m}i!==0&&vl(e,i,t)}function Mc(){return(Pt&6)===0?(Fo(0),!1):!0}function fd(){if(yt!==null){if(Ht===0)var e=yt.return;else e=yt,ra=yr=null,vf(e),ls=null,bo=0,e=yt;for(;e!==null;)Ym(e.alternate,e),e=e.return;yt=null}}function bs(e,t){var i=e.timeoutHandle;return i!==-1&&(e.timeoutHandle=-1,my(i)),i=e.cancelPendingCommit,i!==null&&(e.cancelPendingCommit=null,i()),ji=0,fd(),Zt=e,yt=i=ia(e.current,null),Et=t,Ht=0,ti=null,ja=!1,xs=zi(e,t),od=!1,gs=ni=_c=Lr=qa=nn=0,qn=Io=null,ld=!1,fa=ao(e,t),Nl(),i}function Tx(e,t){dt=null,Me.H=nc,t===os||t===Vl?(t=U0(),Ht=3):t===sf?(t=U0(),Ht=4):Ht=t===Of?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,ti=t,yt===null&&(nn=1,ic(e,fi(t,e.current)))}function Ax(){var e=Tn.current;return e===null?!0:(Et&4194048)===Et?Nn===null:(Et&62914560)===Et||(Et&536870912)!==0?e===Nn:!1}function Rx(){var e=Me.H;return Me.H=nc,e===null?nc:e}function Cx(){var e=Me.A;return Me.A=kS,e}function Ec(){nn=4,ja||(Et&4194048)!==Et&&Tn.current!==null||(xs=!0),(qa&134217727)===0&&(Lr&134217727)===0||Zt===null||Wa(Zt,Et,ni,!1)}function dd(e,t,i){var r=Pt;Pt|=2;var l=Rx(),u=Cx();(Zt!==e||Et!==t)&&(yc=null,bs(e,t)),t=!1;var m=nn;e:do try{if(Ht!==0&&yt!==null){var M=yt,P=ti;switch(Ht){case 8:fd(),m=6;break e;case 3:case 2:case 9:case 6:Tn.current===null&&(t=!0);var Y=Ht;if(Ht=0,ti=null,Ms(e,M,P,Y),i&&xs){m=0;break e}break;default:Y=Ht,Ht=0,ti=null,Ms(e,M,P,Y)}}qS(),m=nn;break}catch(ae){Tx(e,ae)}while(!0);return t&&e.shellSuspendCounter++,ra=yr=null,Pt=r,Me.H=l,Me.A=u,yt===null&&(Zt=null,Et=0,Nl()),m}function qS(){for(;yt!==null;)wx(yt)}function YS(e,t){var i=Pt;Pt|=2;var r=Rx(),l=Cx();Zt!==e||Et!==t?(yc=null,Sc=F()+500,bs(e,t)):xs=zi(e,t);e:do try{if(Ht!==0&&yt!==null){t=yt;var u=ti;t:switch(Ht){case 1:Ht=0,ti=null,Ms(e,t,u,1);break;case 2:case 9:if(D0(u)){Ht=0,ti=null,Dx(t);break}t=function(){Ht!==2&&Ht!==9||Zt!==e||(Ht=7),qi(e)},u.then(t,t);break e;case 3:Ht=7;break e;case 4:Ht=5;break e;case 7:D0(u)?(Ht=0,ti=null,Dx(t)):(Ht=0,ti=null,Ms(e,t,u,7));break;case 5:var m=null;switch(yt.tag){case 26:m=yt.memoizedState;case 5:case 27:var M=yt;if(m?yg(m):M.stateNode.complete){Ht=0,ti=null;var P=M.sibling;if(P!==null)yt=P;else{var Y=M.return;Y!==null?(yt=Y,Tc(Y)):yt=null}break t}}Ht=0,ti=null,Ms(e,t,u,5);break;case 6:Ht=0,ti=null,Ms(e,t,u,6);break;case 8:fd(),nn=6;break e;default:throw Error(s(462))}}WS();break}catch(ae){Tx(e,ae)}while(!0);return ra=yr=null,Me.H=r,Me.A=l,Pt=i,yt!==null?0:(Zt=null,Et=0,Nl(),nn)}function WS(){for(;yt!==null&&!Fe();)wx(yt)}function wx(e){var t=jm(e.alternate,e,fa);e.memoizedProps=e.pendingProps,t===null?Tc(e):yt=t}function Dx(e){var t=e,i=t.alternate;switch(t.tag){case 15:case 0:t=Bm(i,t,t.pendingProps,t.type,void 0,Et);break;case 11:t=Bm(i,t,t.pendingProps,t.type.render,t.ref,Et);break;case 5:vf(t);var r=t;r===vn&&(St?(Il(r),r.tag===5&&r.stateNode!=null&&(Kt=r.stateNode)):(Il(r),St=!0));default:Ym(i,t),t=yt=v0(t,fa),t=jm(i,t,fa)}e.memoizedProps=e.pendingProps,t===null?Tc(e):yt=t}function Ms(e,t,i,r){ra=yr=null,vf(t),ls=null,bo=0;var l=t.return;try{if(zS(e,l,t,i,Et)){nn=1,ic(e,fi(i,e.current)),yt=null;return}}catch(u){if(l!==null)throw yt=l,u;nn=1,ic(e,fi(i,e.current)),yt=null;return}t.flags&32768?(St||r===1?e=!0:xs||(Et&536870912)!==0?e=!1:(ja=e=!0,(r===2||r===9||r===3||r===6)&&(r=Tn.current,r!==null&&r.tag===13&&(r.flags|=16384))),Nx(t,e)):Tc(t)}function Tc(e){var t=e;do{if((t.flags&32768)!==0){Nx(t,ja);return}e=t.return;var i=FS(t.alternate,t,fa);if(i!==null){yt=i;return}if(t=t.sibling,t!==null){yt=t;return}yt=t=e}while(t!==null);nn===0&&(nn=5)}function Nx(e,t){do{var i=HS(e.alternate,e);if(i!==null){i.flags&=32767,yt=i;return}if(i=e.return,i!==null&&(i.flags|=32768,i.subtreeFlags=0,i.deletions=null),!t&&(e=e.sibling,e!==null)){yt=e;return}yt=e=i}while(e!==null);nn=6,yt=null}function Ux(e,t,i,r,l,u,m,M,P,Y,ae,pe){e.cancelPendingCommit=null;do Ac();while(en!==0);if((Pt&6)!==0)throw Error(s(327));if(t!==null){if(t===e.current)throw Error(s(177));e===Zt&&(yt=Zt=null,Et=0),Or=t,Ai=e,ji=i,ud=l,yx=r,ZS(e,t,i,m,M,P,pe)}}function ZS(e,t,i,r,l,u,m){var M=t.lanes|t.childLanes;if(cd=M,M|=qu,Mu(e,i,M,r,l,u),vs=null,(i&335544064)===i?(Ss=MS(e),r=10262):(Ss=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,ty(Ee,function(){return xd(),null})):(e.callbackNode=null,e.callbackPriority=0),fc=!1,r=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||r){r=Me.T,Me.T=null,l=Ge.p,Ge.p=2,u=Pt,Pt|=4;try{GS(e,t,i)}finally{Pt=u,Ge.p=l,Me.T=r}}en=1,fc?_s=yy(m,e.containerInfo,Ss,hd,pd,QS,md,xd,KS):(hd(),pd(),md())}function KS(e){if(en!==0){var t=Ai.onRecoverableError;t(e,{componentStack:null})}}function QS(){en===3&&(en=0,px(Or,Ai),en=4)}function hd(){if(en===1){en=0;var e=Ai,t=Or,i=ji,r=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||r){r=Me.T,Me.T=null;var l=Ge.p;Ge.p=2;var u=Pt;Pt|=4;try{Oo=pc=!1,dx(t,e,i),i=Cd;var m=c0(e.containerInfo),M=i.focusedElem,P=i.selectionRange;if(m!==M&&M&&M.ownerDocument&&l0(M.ownerDocument.documentElement,M)){if(P!==null&&Gu(M)){var Y=P.start,ae=P.end;if(ae===void 0&&(ae=Y),"selectionStart"in M)M.selectionStart=Y,M.selectionEnd=Math.min(ae,M.value.length);else{var pe=M.ownerDocument||document,X=pe&&pe.defaultView||window;if(X.getSelection){var ee=X.getSelection(),Ne=M.textContent.length,Xe=Math.min(P.start,Ne),ht=P.end===void 0?Xe:Math.min(P.end,Ne);!ee.extend&&Xe>ht&&(m=ht,ht=Xe,Xe=m);var q=o0(M,Xe),V=o0(M,ht);if(q&&V&&(ee.rangeCount!==1||ee.anchorNode!==q.node||ee.anchorOffset!==q.offset||ee.focusNode!==V.node||ee.focusOffset!==V.offset)){var J=pe.createRange();J.setStart(q.node,q.offset),ee.removeAllRanges(),Xe>ht?(ee.addRange(J),ee.extend(V.node,V.offset)):(J.setEnd(V.node,V.offset),ee.addRange(J))}}}}for(pe=[],ee=M;ee=ee.parentNode;)ee.nodeType===1&&pe.push({element:ee,left:ee.scrollLeft,top:ee.scrollTop});for(typeof M.focus=="function"&&M.focus(),M=0;M<pe.length;M++){var he=pe[M];he.element.scrollLeft=he.left,he.element.scrollTop=he.top}}Ns=!!Rd,Cd=Rd=null}finally{Pt=u,Ge.p=l,Me.T=r}}e.current=t,en=2}}function pd(){if(en===2){en=0;var e=Ai,t=Or,i=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||i){i=Me.T,Me.T=null;var r=Ge.p;Ge.p=2;var l=Pt;Pt|=4;try{sx(e,t.alternate,t)}finally{Pt=l,Ge.p=r,Me.T=i}}en=3}}function md(){if(en===4||en===3){en=0;var e=_s;_s=null,st();var t=Ai,i=Or,r=ji,l=yx,u=(r&335544064)===r?10262:10256;if((i.subtreeFlags&u)!==0||(i.flags&u)!==0?en=5:(en=0,Or=Ai=null,Lx(t,t.pendingLanes)),u=t.pendingLanes,u===0&&(Ya=null),re(r),i=i.stateNode,Jt&&typeof Jt.onCommitFiberRoot=="function")try{Jt.onCommitFiberRoot(Ct,i,void 0,(i.current.flags&128)===128)}catch{}if(l!==null){i=Me.T,u=Ge.p,Ge.p=2,Me.T=null;try{for(var m=t.onRecoverableError,M=0;M<l.length;M++){var P=l[M];m(P.value,{componentStack:P.stack})}}finally{Me.T=i,Ge.p=u}}if(l=vs,m=Ss,Ss=null,l!==null&&(vs=null,m===null&&(m=[]),e!==null))for(P=0;P<l.length;P++)i=(0,l[P])(m),i!==void 0&&e.finished.finally(i);(ji&3)!==0&&Ac(),qi(t),u=t.pendingLanes,(r&261930)!==0&&(u&42)!==0?t===bc?Bo++:(Bo=0,bc=t):(Bo=0,bc=null),Fo(0)}}function Lx(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,vo(t)))}function Ac(){return _s!==null&&(_s.skipTransition(),_s=null),hd(),pd(),md(),xd()}function xd(){if(en!==5)return!1;var e=Ai,t=cd;cd=0;var i=re(ji),r=Me.T,l=Ge.p;try{Ge.p=32>i?32:i,Me.T=null,i=ud,ud=null;var u=Ai,m=ji;if(en=0,Or=Ai=null,ji=0,(Pt&6)!==0)throw Error(s(331));var M=Pt;if(Pt|=4,_x(u.current),mx(u,u.current,m,i),Pt=M,Fo(0,!1),Jt&&typeof Jt.onPostCommitFiberRoot=="function")try{Jt.onPostCommitFiberRoot(Ct,u)}catch{}return!0}finally{Ge.p=l,Me.T=r,Lx(e,t)}}function Ox(e,t,i){t=fi(i,t),t=Lf(e.stateNode,t,2),e=Fa(e,t,2),e!==null&&(mr(e,2),qi(e))}function Gt(e,t,i){if(e.tag===3)Ox(e,e,i);else for(;t!==null;){if(t.tag===3){Ox(t,e,i);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Ya===null||!Ya.has(r))){e=fi(i,e),i=Dm(2),r=Fa(t,i,2),r!==null&&(Nm(i,r,t,e),mr(r,2),qi(r));break}}t=t.return}}function gd(e,t,i){var r=e.pingCache;if(r===null){r=e.pingCache=new XS;var l=new Set;r.set(t,l)}else l=r.get(t),l===void 0&&(l=new Set,r.set(t,l));l.has(i)||(od=!0,l.add(i),e=JS.bind(null,e,t,i),t.then(e,e))}function JS(e,t,i){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&i,e.warmLanes&=~i,Zt===e&&(Et&i)===i&&((nn===4||nn===3&&(Et&62914560)===Et&&300>F()-vc)&&(Pt&2)===0?bs(e,0):_c|=i,gs===Et&&(gs=0)),qi(e)}function zx(e,t){t===0&&(t=_l()),e=_r(e,t),e!==null&&(mr(e,t),qi(e))}function $S(e){var t=e.memoizedState,i=0;t!==null&&(i=t.retryLane),zx(e,i)}function ey(e,t){var i=0;switch(e.tag){case 31:case 13:var r=e.stateNode,l=e.memoizedState;l!==null&&(i=l.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(t),zx(e,i)}function ty(e,t){return tt(e,t)}var Es=null,Ts=null,_d=!1,Rc=!1,vd=!1,Za=0;function qi(e){e!==Ts&&e.next===null&&(Ts===null?Es=Ts=e:Ts=Ts.next=e),Rc=!0,_d||(_d=!0,iy())}function Fo(e,t){if(!vd&&Rc){vd=!0;do for(var i=!1,r=Es;r!==null;){if(e!==0){var l=r.pendingLanes;if(l===0)var u=0;else{var m=r.suspendedLanes,M=r.pingedLanes;u=(1<<31-On(42|e)+1)-1,u&=l&~(m&~M),u=u&201326741?u&201326741|1:u?u|2:0}u!==0&&(i=!0,Fx(r,u))}else u=Et,u=pr(r,r===Zt?u:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(u&3)===0||zi(r,u)||(i=!0,Fx(r,u));r=r.next}while(i);vd=!1}}function ny(){Px()}function Px(){Rc=_d=!1;var e=0;Za!==0&&py()&&(e=Za);for(var t=F(),i=null,r=Es;r!==null;){var l=r.next,u=Ix(r,t);u===0?(r.next=null,i===null?Es=l:i.next=l,l===null&&(Ts=i)):(i=r,(e!==0||(u&3)!==0)&&(Rc=!0)),r=l}en!==0&&en!==5||Fo(e),Za!==0&&(Za=0)}function Ix(e,t){for(var i=e.suspendedLanes,r=e.pingedLanes,l=e.expirationTimes,u=e.pendingLanes&-62914561;0<u;){var m=31-On(u),M=1<<m,P=l[m];P===-1?((M&i)===0||(M&r)!==0)&&(l[m]=gl(M,t)):P<=t&&(e.expiredLanes|=M),u&=~M}if(t=Zt,i=Et,i=pr(e,e===t?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,i===0||e===t&&(Ht===2||Ht===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&$e(r),e.callbackNode=null,e.callbackPriority=0;if((i&3)===0||zi(e,i)){if(t=i&-i,t===e.callbackPriority)return t;switch(r!==null&&$e(r),re(i)){case 2:case 8:i=De;break;case 32:i=Ee;break;case 268435456:i=ke;break;default:i=Ee}return r=Bx.bind(null,e),i=tt(i,r),e.callbackPriority=t,e.callbackNode=i,t}return r!==null&&r!==null&&$e(r),e.callbackPriority=2,e.callbackNode=null,2}function Bx(e,t){if(en!==0&&en!==5)return e.callbackNode=null,e.callbackPriority=0,null;var i=e.callbackNode;if(Ac()&&e.callbackNode!==i)return null;var r=Et;return r=pr(e,e===Zt?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(Mx(e,r,t),Ix(e,F()),e.callbackNode!=null&&e.callbackNode===i?Bx.bind(null,e):null)}function Fx(e,t){if(Ac())return null;Mx(e,t,!0)}function iy(){xy(function(){(Pt&6)!==0?tt(we,ny):Px()})}function Sd(){if(Za===0){var e=Er;e===0&&(e=Ca,Ca<<=1,(Ca&261888)===0&&(Ca=256)),Za=e}return Za}function Hx(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Ml(e)}function ay(e,t,i,r,l){if(t==="submit"&&i&&i.stateNode===l){var u=Hx((l[Oe]||null).action),m=r.submitter;m&&(t=(t=m[Oe]||null)?Hx(t.formAction):m.getAttribute("formAction"),t!==null&&(u=t,m=null));var M=new Rl("action","action",null,r,l);e.push({event:M,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Za!==0){var P=new FormData(l,m);Cf(i,{pending:!0,data:P,method:l.method,action:u},null,P)}}else typeof u=="function"&&(M.preventDefault(),P=new FormData(l,m),Cf(i,{pending:!0,data:P,method:l.method,action:u},u,P))},currentTarget:l}]})}}for(var yd=0;yd<ju.length;yd++){var bd=ju[yd],ry=bd.toLowerCase(),sy=bd[0].toUpperCase()+bd.slice(1);bi(ry,"on"+sy)}bi(d0,"onAnimationEnd"),bi(h0,"onAnimationIteration"),bi(p0,"onAnimationStart"),bi("dblclick","onDoubleClick"),bi("focusin","onFocus"),bi("focusout","onBlur"),bi(mS,"onTransitionRun"),bi(xS,"onTransitionStart"),bi(gS,"onTransitionCancel"),bi(m0,"onTransitionEnd"),an("onMouseEnter",["mouseout","mouseover"]),an("onMouseLeave",["mouseout","mouseover"]),an("onPointerEnter",["pointerout","pointerover"]),an("onPointerLeave",["pointerout","pointerover"]),zt("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),zt("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),zt("onBeforeInput",["compositionend","keypress","textInput","paste"]),zt("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),zt("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),zt("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ho="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),oy=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ho));function Gx(e,t){t=(t&4)!==0;for(var i=0;i<e.length;i++){var r=e[i],l=r.event;r=r.listeners;e:{var u=void 0;if(t)for(var m=r.length-1;0<=m;m--){var M=r[m],P=M.instance,Y=M.currentTarget;if(M=M.listener,P!==u&&l.isPropagationStopped())break e;u=M,l.currentTarget=Y;try{u(l)}catch(ae){Dl(ae)}l.currentTarget=null,u=P}else for(m=0;m<r.length;m++){if(M=r[m],P=M.instance,Y=M.currentTarget,M=M.listener,P!==u&&l.isPropagationStopped())break e;u=M,l.currentTarget=Y;try{u(l)}catch(ae){Dl(ae)}l.currentTarget=null,u=P}}}}function bt(e,t){var i=t[nt];i===void 0&&(i=t[nt]=new Set);var r=e+"__bubble";i.has(r)||(Vx(t,e,2,!1),i.add(r))}function Md(e,t,i){var r=0;t&&(r|=4),Vx(i,e,r,t)}var Cc="_reactListening"+Math.random().toString(36).slice(2);function Ed(e){if(!e[Cc]){e[Cc]=!0,Dn.forEach(function(i){i!=="selectionchange"&&(oy.has(i)||Md(i,!1,e),Md(i,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Cc]||(t[Cc]=!0,Md("selectionchange",!1,t))}}function Vx(e,t,i,r){switch(Ng(t)){case 2:var l=$y;break;case 8:l=eb;break;default:l=Xd}i=l.bind(null,t,i,e),l=void 0,!Nu||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(l=!0),r?l!==void 0?e.addEventListener(t,i,{capture:!0,passive:l}):e.addEventListener(t,i,!0):l!==void 0?e.addEventListener(t,i,{passive:l}):e.addEventListener(t,i,!1)}function Td(e,t,i,r,l){var u=r;if((t&1)===0&&(t&2)===0&&r!==null)e:for(;;){if(r===null)return;var m=r.tag;if(m===3||m===4){var M=r.stateNode.containerInfo;if(M===l)break;if(m===4)for(m=r.return;m!==null;){var P=m.tag;if((P===3||P===4)&&m.stateNode.containerInfo===l)return;m=m.return}for(;M!==null;){if(m=Rt(M),m===null)return;if(P=m.tag,P===5||P===6||P===26||P===27){r=u=m;continue e}M=M.parentNode}}r=r.return}Vp(function(){var Y=u,ae=wu(i),pe=[];e:{var X=x0.get(e);if(X!==void 0){var ee=Rl,Ne=e;switch(e){case"keypress":if(Tl(i)===0)break e;case"keydown":case"keyup":ee=jv;break;case"focusin":Ne="focus",ee=zu;break;case"focusout":Ne="blur",ee=zu;break;case"beforeblur":case"afterblur":ee=zu;break;case"click":if(i.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ee=jp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ee=Lv;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ee=Kv;break;case d0:case h0:case p0:ee=Pv;break;case m0:ee=Jv;break;case"scroll":case"scrollend":ee=Nv;break;case"wheel":ee=eS;break;case"copy":case"cut":case"paste":ee=Bv;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ee=Yp;break;case"submit":ee=Wv;break;case"toggle":case"beforetoggle":ee=nS}var Xe=(t&4)!==0,ht=!Xe&&(e==="scroll"||e==="scrollend"),q=Xe?X!==null?X+"Capture":null:X;Xe=[];for(var V=Y,J;V!==null;){var he=V;if(J=he.stateNode,he=he.tag,he!==5&&he!==26&&he!==27||J===null||q===null||(he=oo(V,q),he!=null&&Xe.push(Go(V,he,J))),ht)break;V=V.return}0<Xe.length&&(X=new ee(X,Ne,null,i,ae),pe.push({event:X,listeners:Xe}))}}if((t&7)===0){e:{if(ee=e==="mouseover"||e==="pointerover",X=e==="mouseout"||e==="pointerout",ee&&i!==Cu&&(Ne=i.relatedTarget||i.fromElement)&&(Rt(Ne)||Ne[Ie]))break e;(X||ee)&&(Ne=ae.window===ae?ae:(ee=ae.ownerDocument)?ee.defaultView||ee.parentWindow:window,X?(ee=i.relatedTarget||i.toElement,X=Y,ee=ee?Rt(ee):null,ee!==null&&(ht=f(ee),Xe=ee.tag,ee!==ht||Xe!==5&&Xe!==27&&Xe!==6)&&(ee=null)):(X=null,ee=Y),X!==ee&&(Xe=jp,he="onMouseLeave",q="onMouseEnter",V="mouse",(e==="pointerout"||e==="pointerover")&&(Xe=Yp,he="onPointerLeave",q="onPointerEnter",V="pointer"),ht=X==null?Ne:Ft(X),J=ee==null?Ne:Ft(ee),Ne=new Xe(he,V+"leave",X,i,ae),Ne.target=ht,Ne.relatedTarget=J,he=null,Rt(ae)===Y&&(Xe=new Xe(q,V+"enter",ee,i,ae),Xe.target=J,Xe.relatedTarget=ht,he=Xe),ht=he,Xe=X&&ee?z(X,ee,ly):null,X!==null&&kx(pe,Ne,X,Xe,!1),ee!==null&&ht!==null&&kx(pe,ht,ee,Xe,!0)))}e:{if(X=Y?Ft(Y):window,ee=X.nodeName&&X.nodeName.toLowerCase(),ee==="select"||ee==="input"&&X.type==="file")var He=t0;else if($p(X))if(n0)He=dS;else{He=uS;var Tt=cS}else ee=X.nodeName,!ee||ee.toLowerCase()!=="input"||X.type!=="checkbox"&&X.type!=="radio"?Y&&Ru(Y.elementType)&&(He=t0):He=fS;if(He&&(He=He(e,Y))){e0(pe,He,i,ae);break e}Tt&&Tt(e,X,Y)}switch(Tt=Y?Ft(Y):window,e){case"focusin":($p(Tt)||Tt.contentEditable==="true")&&($r=Tt,Vu=Y,xo=null);break;case"focusout":xo=Vu=$r=null;break;case"mousedown":ku=!0;break;case"contextmenu":case"mouseup":case"dragend":ku=!1,u0(pe,i,ae);break;case"selectionchange":if(pS)break;case"keydown":case"keyup":u0(pe,i,ae)}var Ze;if(Iu)e:{switch(e){case"compositionstart":var it="onCompositionStart";break e;case"compositionend":it="onCompositionEnd";break e;case"compositionupdate":it="onCompositionUpdate";break e}it=void 0}else Jr?Qp(e,i)&&(it="onCompositionEnd"):e==="keydown"&&i.keyCode===229&&(it="onCompositionStart");it&&(Wp&&i.locale!=="ko"&&(Jr||it!=="onCompositionStart"?it==="onCompositionEnd"&&Jr&&(Ze=kp()):(Da=ae,Uu="value"in Da?Da.value:Da.textContent,Jr=!0)),Tt=wc(Y,it),0<Tt.length&&(it=new qp(it,e,null,i,ae),pe.push({event:it,listeners:Tt}),Ze?it.data=Ze:(Ze=Jp(i),Ze!==null&&(it.data=Ze)))),(Ze=aS?rS(e,i):sS(e,i))&&(it=wc(Y,"onBeforeInput"),0<it.length&&(Tt=new qp("onBeforeInput","beforeinput",null,i,ae),pe.push({event:Tt,listeners:it}),Tt.data=Ze)),ay(pe,e,Y,i,ae)}Gx(pe,t)})}function Go(e,t,i){return{instance:e,listener:t,currentTarget:i}}function wc(e,t){for(var i=t+"Capture",r=[];e!==null;){var l=e,u=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||u===null||(l=oo(e,i),l!=null&&r.unshift(Go(e,l,u)),l=oo(e,t),l!=null&&r.push(Go(e,l,u))),e.tag===3)return r;e=e.return}return[]}function ly(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function kx(e,t,i,r,l){for(var u=t._reactName,m=[];i!==null&&i!==r;){var M=i,P=M.alternate,Y=M.stateNode;if(M=M.tag,P!==null&&P===r)break;M!==5&&M!==26&&M!==27||Y===null||(P=Y,l?(Y=oo(i,u),Y!=null&&m.unshift(Go(i,Y,P))):l||(Y=oo(i,u),Y!=null&&m.push(Go(i,Y,P)))),i=i.return}m.length!==0&&e.push({event:t,listeners:m})}var cy=/\r\n?/g,uy=/\u0000|\uFFFD/g;function Xx(e){return(typeof e=="string"?e:""+e).replace(cy,`
`).replace(uy,"")}function jx(e,t){return t=Xx(t),Xx(e)===t}function Vt(e,t,i,r,l,u){switch(i){case"children":if(typeof r=="string")t==="body"||t==="textarea"&&r===""||Zr(e,r);else if(typeof r=="number"||typeof r=="bigint")t!=="body"&&Zr(e,""+r);else return;break;case"className":bl(e,"class",r);break;case"tabIndex":bl(e,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":bl(e,i,r);break;case"style":Hp(e,r,u);return;case"data":if(t!=="object"){bl(e,"data",r);break}case"src":case"href":if(r===""&&(t!=="a"||i!=="href")){e.removeAttribute(i);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(i);break}r=Ml(r),e.setAttribute(i,r);break;case"action":case"formAction":if(typeof r=="function"){e.setAttribute(i,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof u=="function"&&(i==="formAction"?(t!=="input"&&Vt(e,t,"name",l.name,l,null),Vt(e,t,"formEncType",l.formEncType,l,null),Vt(e,t,"formMethod",l.formMethod,l,null),Vt(e,t,"formTarget",l.formTarget,l,null)):(Vt(e,t,"encType",l.encType,l,null),Vt(e,t,"method",l.method,l,null),Vt(e,t,"target",l.target,l,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(i);break}r=Ml(r),e.setAttribute(i,r);break;case"onClick":r!=null&&(e.onclick=Pi);return;case"onScroll":r!=null&&bt("scroll",e);return;case"onScrollEnd":r!=null&&bt("scrollend",e);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(i=r.__html,i!=null){if(l.children!=null)throw Error(s(60));u?.__html!==i&&(e.innerHTML=i)}}break;case"multiple":e.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":e.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){e.removeAttribute("xlink:href");break}i=Ml(r),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",i);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(i,r):e.removeAttribute(i);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(i,""):e.removeAttribute(i);break;case"capture":case"download":r===!0?e.setAttribute(i,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(i,r):e.removeAttribute(i);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?e.setAttribute(i,r):e.removeAttribute(i);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?e.removeAttribute(i):e.setAttribute(i,r);break;case"popover":bt("beforetoggle",e),bt("toggle",e),yl(e,"popover",r);break;case"xlinkActuate":$i(e,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":$i(e,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":$i(e,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":$i(e,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":$i(e,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":$i(e,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":$i(e,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":$i(e,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":$i(e,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":yl(e,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")i=wv.get(i)||i,yl(e,i,r);else return}xt=!0}function Ad(e,t,i,r,l,u){switch(i){case"style":Hp(e,r,u);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(i=r.__html,i!=null){if(l.children!=null)throw Error(s(60));u?.__html!==i&&(e.innerHTML=i)}}break;case"children":if(typeof r=="string")Zr(e,r);else if(typeof r=="number"||typeof r=="bigint")Zr(e,""+r);else return;break;case"onScroll":r!=null&&bt("scroll",e);return;case"onScrollEnd":r!=null&&bt("scrollend",e);return;case"onClick":r!=null&&(e.onclick=Pi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!wa.hasOwnProperty(i))e:{if(i[0]==="o"&&i[1]==="n"&&(l=i.endsWith("Capture"),u=i.slice(2,l?i.length-7:void 0),t=e[Oe]||null,t=t!=null?t[i]:null,typeof t=="function"&&e.removeEventListener(u,t,l),typeof r=="function")){typeof t!="function"&&t!==null&&(i in e?e[i]=null:e.hasAttribute(i)&&e.removeAttribute(i)),e.addEventListener(u,r,l);break e}xt=!0,i in e?e[i]=r:r===!0?e.setAttribute(i,""):yl(e,i,r)}return}xt=!0}function Cn(e,t,i){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":bt("error",e),bt("load",e);var r=!1,l=!1,u;for(u in i)if(i.hasOwnProperty(u)){var m=i[u];if(m!=null)switch(u){case"src":r=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,t));default:Vt(e,t,u,m,i,null)}}l&&Vt(e,t,"srcSet",i.srcSet,i,null),r&&Vt(e,t,"src",i.src,i,null);return;case"input":bt("invalid",e);var M=u=m=l=null,P=null,Y=null;for(r in i)if(i.hasOwnProperty(r)){var ae=i[r];if(ae!=null)switch(r){case"name":l=ae;break;case"type":m=ae;break;case"checked":P=ae;break;case"defaultChecked":Y=ae;break;case"value":u=ae;break;case"defaultValue":M=ae;break;case"children":case"dangerouslySetInnerHTML":if(ae!=null)throw Error(s(137,t));break;default:Vt(e,t,r,ae,i,null)}}Pp(e,u,M,P,Y,m,l,!1);return;case"select":bt("invalid",e),r=m=u=null;for(l in i)if(i.hasOwnProperty(l)&&(M=i[l],M!=null))switch(l){case"value":u=M;break;case"defaultValue":m=M;break;case"multiple":r=M;default:Vt(e,t,l,M,i,null)}t=u,i=m,e.multiple=!!r,t!=null?Wr(e,!!r,t,!1):i!=null&&Wr(e,!!r,i,!0);return;case"textarea":bt("invalid",e),u=l=r=null;for(m in i)if(i.hasOwnProperty(m)&&(M=i[m],M!=null))switch(m){case"value":r=M;break;case"defaultValue":l=M;break;case"children":u=M;break;case"dangerouslySetInnerHTML":if(M!=null)throw Error(s(91));break;default:Vt(e,t,m,M,i,null)}Bp(e,r,l,u);return;case"option":for(P in i)i.hasOwnProperty(P)&&(r=i[P],r!=null)&&(P==="selected"?e.selected=r&&typeof r!="function"&&typeof r!="symbol":Vt(e,t,P,r,i,null));return;case"dialog":bt("beforetoggle",e),bt("toggle",e),bt("cancel",e),bt("close",e);break;case"iframe":case"object":bt("load",e);break;case"video":case"audio":for(r=0;r<Ho.length;r++)bt(Ho[r],e);break;case"image":bt("error",e),bt("load",e);break;case"details":bt("toggle",e);break;case"embed":case"source":case"link":bt("error",e),bt("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(Y in i)if(i.hasOwnProperty(Y)&&(r=i[Y],r!=null))switch(Y){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,t));default:Vt(e,t,Y,r,i,null)}return;default:if(Ru(t)){for(ae in i)i.hasOwnProperty(ae)&&(r=i[ae],r!==void 0&&Ad(e,t,ae,r,i,void 0));return}}for(M in i)i.hasOwnProperty(M)&&(r=i[M],r!=null&&Vt(e,t,M,r,i,null))}var fy={};function dy(e,t,i,r){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,u=null,m=null,M=null,P=null,Y=null,ae=null;for(ee in i){var pe=i[ee];if(i.hasOwnProperty(ee)&&pe!=null)switch(ee){case"checked":break;case"value":break;case"defaultValue":P=pe;default:r.hasOwnProperty(ee)||Vt(e,t,ee,null,r,pe)}}for(var X in r){var ee=r[X];if(pe=i[X],r.hasOwnProperty(X)&&(ee!=null||pe!=null))switch(X){case"type":ee!==pe&&(xt=!0),u=ee;break;case"name":ee!==pe&&(xt=!0),l=ee;break;case"checked":ee!==pe&&(xt=!0),Y=ee;break;case"defaultChecked":ee!==pe&&(xt=!0),ae=ee;break;case"value":ee!==pe&&(xt=!0),m=ee;break;case"defaultValue":ee!==pe&&(xt=!0),M=ee;break;case"children":case"dangerouslySetInnerHTML":if(ee!=null)throw Error(s(137,t));break;default:ee!==pe&&Vt(e,t,X,ee,r,pe)}}Tu(e,m,M,P,Y,ae,u,l);return;case"select":ee=m=M=X=null;for(u in i)if(P=i[u],i.hasOwnProperty(u)&&P!=null)switch(u){case"value":break;case"multiple":ee=P;default:r.hasOwnProperty(u)||Vt(e,t,u,null,r,P)}for(l in r)if(u=r[l],P=i[l],r.hasOwnProperty(l)&&(u!=null||P!=null))switch(l){case"value":u!==P&&(xt=!0),X=u;break;case"defaultValue":u!==P&&(xt=!0),M=u;break;case"multiple":u!==P&&(xt=!0),m=u;default:u!==P&&Vt(e,t,l,u,r,P)}t=M,i=m,r=ee,X!=null?Wr(e,!!i,X,!1):!!r!=!!i&&(t!=null?Wr(e,!!i,t,!0):Wr(e,!!i,i?[]:"",!1));return;case"textarea":ee=X=null;for(M in i)if(l=i[M],i.hasOwnProperty(M)&&l!=null&&!r.hasOwnProperty(M))switch(M){case"value":break;case"children":break;default:Vt(e,t,M,null,r,l)}for(m in r)if(l=r[m],u=i[m],r.hasOwnProperty(m)&&(l!=null||u!=null))switch(m){case"value":l!==u&&(xt=!0),X=l;break;case"defaultValue":l!==u&&(xt=!0),ee=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(s(91));break;default:l!==u&&Vt(e,t,m,l,r,u)}Ip(e,X,ee);return;case"option":for(var Ne in i)X=i[Ne],i.hasOwnProperty(Ne)&&X!=null&&!r.hasOwnProperty(Ne)&&(Ne==="selected"?e.selected=!1:Vt(e,t,Ne,null,r,X));for(P in r)X=r[P],ee=i[P],r.hasOwnProperty(P)&&X!==ee&&(X!=null||ee!=null)&&(P==="selected"?(X!==ee&&(xt=!0),e.selected=X&&typeof X!="function"&&typeof X!="symbol"):Vt(e,t,P,X,r,ee));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Xe in i)X=i[Xe],i.hasOwnProperty(Xe)&&X!=null&&!r.hasOwnProperty(Xe)&&Vt(e,t,Xe,null,r,X);for(Y in r)if(X=r[Y],ee=i[Y],r.hasOwnProperty(Y)&&X!==ee&&(X!=null||ee!=null))switch(Y){case"children":case"dangerouslySetInnerHTML":if(X!=null)throw Error(s(137,t));break;default:Vt(e,t,Y,X,r,ee)}return;default:if(Ru(t)){for(var ht in i)X=i[ht],i.hasOwnProperty(ht)&&X!==void 0&&!r.hasOwnProperty(ht)&&Ad(e,t,ht,void 0,r,X);for(ae in r)X=r[ae],ee=i[ae],!r.hasOwnProperty(ae)||X===ee||X===void 0&&ee===void 0||Ad(e,t,ae,X,r,ee);return}}for(var q in i)X=i[q],i.hasOwnProperty(q)&&X!=null&&!r.hasOwnProperty(q)&&Vt(e,t,q,null,r,X);for(pe in r)X=r[pe],ee=i[pe],!r.hasOwnProperty(pe)||X===ee||X==null&&ee==null||Vt(e,t,pe,X,r,ee)}function qx(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function hy(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,i=performance.getEntriesByType("resource"),r=0;r<i.length;r++){var l=i[r],u=l.transferSize,m=l.initiatorType,M=l.duration;if(u&&M&&qx(m)){for(m=0,M=l.responseEnd,r+=1;r<i.length;r++){var P=i[r],Y=P.startTime;if(Y>M)break;var ae=P.transferSize,pe=P.initiatorType;ae&&qx(pe)&&(P=P.responseEnd,m+=ae*(P<M?1:(M-Y)/(P-Y)))}if(--r,t+=8*(u+m)/(l.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Rd=null,Cd=null;function Vo(e){return e.nodeType===9?e:e.ownerDocument}function Yx(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Wx(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Zx(e,t,i,r){return i=Vo(i).createElement(e),i[Ae]=r,i[Oe]=t,Cn(i,e,t),Lt(i),i}function wd(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Dd=null;function py(){var e=window.event;return e&&e.type==="popstate"?e===Dd?!1:(Dd=e,!0):(Dd=null,!1)}var Nd=typeof setTimeout=="function"?setTimeout:void 0,my=typeof clearTimeout=="function"?clearTimeout:void 0,Kx=typeof Promise=="function"?Promise:void 0,Qx=typeof requestAnimationFrame=="function"?requestAnimationFrame:Nd,xy=typeof queueMicrotask=="function"?queueMicrotask:typeof Kx<"u"?function(e){return Kx.resolve(null).then(e).catch(gy)}:Nd;function gy(e){setTimeout(function(){throw e})}function Ka(e){return e==="head"}function Jx(e,t){var i=t,r=0;do{var l=i.nextSibling;if(e.removeChild(i),l&&l.nodeType===8)if(i=l.data,i==="/$"||i==="/&"){if(r===0){e.removeChild(l),Us(t);return}r--}else if(i==="$"||i==="$?"||i==="$~"||i==="$!"||i==="&")r++;else if(i==="html")Fd(e.ownerDocument.documentElement);else if(i==="head"){i=e.ownerDocument.head,Fd(i);for(var u=i.firstChild;u;){var m=u.nextSibling,M=u.nodeName;u[wt]||M==="SCRIPT"||M==="STYLE"||M==="LINK"&&u.rel.toLowerCase()==="stylesheet"||i.removeChild(u),u=m}}else i==="body"&&Fd(e.ownerDocument.body);i=l}while(i);Us(t)}function $x(e,t){var i=e;e=0;do{var r=i.nextSibling;if(i.nodeType===1?t?(i._stashedDisplay=i.style.display,i.style.display="none"):(i.style.display=i._stashedDisplay||"",i.getAttribute("style")===""&&i.removeAttribute("style")):i.nodeType===3&&(t?(i._stashedText=i.nodeValue,i.nodeValue=""):i.nodeValue=i._stashedText||""),r&&r.nodeType===8)if(i=r.data,i==="/$"){if(e===0)break;e--}else i!=="$"&&i!=="$?"&&i!=="$~"&&i!=="$!"||e++;i=r}while(i)}function eg(e,t,i){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,i!=null&&(e.style.viewTransitionClass=i),i=getComputedStyle(e),i.display==="inline"){if(t=e.getClientRects(),t.length===1)var r=1;else for(var l=r=0;l<t.length;l++){var u=t[l];0<u.width&&0<u.height&&r++}r===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+i.paddingTop,e.marginBottom="-"+i.paddingBottom)}}function tg(e,t){e=e.style,t=t.style;var i=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=i==null||typeof i=="boolean"?"":(""+i).trim(),i=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=i==null||typeof i=="boolean"?"":(""+i).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(i=t.display,e.display=i==null||typeof i=="boolean"?"":i,i=t.margin,i!=null?e.margin=i:(i=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=i==null||typeof i=="boolean"?"":i,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function _y(e,t,i){return i=i.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=i.innerHeight&&e.left<=i.innerWidth}}function Ud(e){var t=e.getBoundingClientRect(),i=getComputedStyle(e);return _y(t,i,e)}function vy(e){return e.documentElement.clientHeight}function Sy(e){this.addEventListener("load",e),this.addEventListener("error",e)}function yy(e,t,i,r,l,u,m,M,P){var Y=t.nodeType===9?t:t.ownerDocument;try{var ae=Y.startViewTransition({update:function(){var X=Y.defaultView,ee=X.navigation&&X.navigation.transition,Ne=Y.fonts.status;r();var Xe=[];if(Ne==="loaded"&&(vy(Y),Y.fonts.status==="loading"&&Xe.push(Y.fonts.ready)),Ne=Xe.length,e!==null)for(var ht=e.suspenseyImages,q=0,V=0;V<ht.length;V++){var J=ht[V];if(!J.complete){var he=J.getBoundingClientRect();if(0<he.bottom&&0<he.right&&he.top<X.innerHeight&&he.left<X.innerWidth){if(q+=bg(J),q>Uc){Xe.length=Ne;break}J=new Promise(Sy.bind(J)),Xe.push(J)}}}if(0<Xe.length)return X=Promise.race([Promise.all(Xe),new Promise(function(He){return setTimeout(He,500)})]).then(l,l),(ee?Promise.allSettled([ee.finished,X]):X).then(u,u);if(l(),ee)return ee.finished.then(u,u);u()},types:i});Y.__reactViewTransition=ae;var pe=[];return ae.ready.then(function(){for(var X=Y.documentElement.getAnimations({subtree:!0}),ee=0;ee<X.length;ee++){var Ne=X[ee],Xe=Ne.effect,ht=Xe.pseudoElement;if(ht!=null&&ht.startsWith("::view-transition")){pe.push(Ne),Ne=Xe.getKeyframes();for(var q=ht=void 0,V=!0,J=0;J<Ne.length;J++){var he=Ne[J],He=he.width;if(ht===void 0)ht=He;else if(ht!==He){V=!1;break}if(He=he.height,q===void 0)q=He;else if(q!==He){V=!1;break}delete he.width,delete he.height,he.transform==="none"&&delete he.transform}V&&ht!==void 0&&q!==void 0&&(Xe.setKeyframes(Ne),V=getComputedStyle(Xe.target,Xe.pseudoElement),V.width!==ht||V.height!==q)&&(V=Ne[0],V.width=ht,V.height=q,V=Ne[Ne.length-1],V.width=ht,V.height=q,Xe.setKeyframes(Ne))}}m()},function(X){Y.__reactViewTransition===ae&&(Y.__reactViewTransition=null);try{typeof X=="object"&&X!==null&&X.name==="InvalidStateError"&&(X.message==="View transition was skipped because document visibility state is hidden."||X.message==="Skipping view transition because document visibility state has become hidden."||X.message==="Skipping view transition because viewport size changed."||X.message==="Transition was aborted because of invalid state")&&(X=null),X!==null&&P(X)}finally{r(),l(),m()}}),ae.finished.finally(function(){for(var X=0;X<pe.length;X++)pe[X].cancel();Y.__reactViewTransition===ae&&(Y.__reactViewTransition=null),M()}),ae}catch{return r(),l(),m(),null}}function zr(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}zr.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:I({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},zr.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,i=e.getAnimations({subtree:!0}),r=[],l=0;l<i.length;l++){var u=i[l].effect;u!==null&&u.target===e&&u.pseudoElement===t&&r.push(i[l])}return r},zr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function ng(e){return{name:e,group:new zr("group",e),imagePair:new zr("image-pair",e),old:new zr("old",e),new:new zr("new",e)}}function ai(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}ai.prototype.addEventListener=function(e,t,i){var r=null,l=null;if(!(i!=null&&typeof i!="boolean"&&(r=i.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var u=this._eventListeners;if(ag(u,e,t,i)===-1){var m=this,M=t;i!=null&&typeof i!="boolean"&&i.once===!0&&(M=function(P){m.removeEventListener(e,t,i),typeof t=="function"?t.call(this,P):t.handleEvent(P)}),r!==null&&(l=m.removeEventListener.bind(m,e,t,i),r.addEventListener("abort",l,{once:!0}),l=r.removeEventListener.bind(r,"abort",l)),r=As(i),u.push({type:e,listener:t,optionsOrUseCapture:i,attachedListener:M,cleanup:l}),p(this._fragmentFiber.child,!1,by,e,M,r)}this._eventListeners=u}};function by(e,t,i,r){return y(e).addEventListener(t,i,r),!1}ai.prototype.removeEventListener=function(e,t,i){var r=this._eventListeners;if(r!==null&&(t=ag(r,e,t,i),t!==-1)){var l=r[t];i=l.attachedListener;var u=l.cleanup;l=As(l.optionsOrUseCapture),p(this._fragmentFiber.child,!1,My,e,i,l),r.splice(t,1),u!==null&&u()}};function My(e,t,i,r){return y(e).removeEventListener(t,i,r),!1}function As(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function ig(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function ag(e,t,i,r){if(e.length===0)return-1;r=ig(r);for(var l=0;l<e.length;l++){var u=e[l];if(u.type===t&&u.listener===i&&ig(u.optionsOrUseCapture)===r)return l}return-1}ai.prototype.dispatchEvent=function(e){var t=_(this._fragmentFiber);if(t===null)return!0;t=y(t);var i=this._eventListeners;if(i!==null&&0<i.length||!e.bubbles){var r=t.nodeType===9?t.createComment(""):document.createTextNode("");if(i)for(var l=0;l<i.length;l++){var u=i[l];r.addEventListener(u.type,u.attachedListener,As(u.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),i)for(l=0;l<i.length;l++)u=i[l],r.removeEventListener(u.type,u.attachedListener,As(u.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},ai.prototype.focus=function(e){p(this._fragmentFiber.child,!0,rg,e,void 0,void 0)};function rg(e,t){return e.tag===6?!1:(e=y(e),zy(e,t))}ai.prototype.focusLast=function(e){var t=[];p(this._fragmentFiber.child,!0,Ld,t,void 0,void 0);for(var i=t.length-1;0<=i&&!rg(t[i],e);i--);};function Ld(e,t){return t.push(e),!1}ai.prototype.blur=function(){var e=_(this._fragmentFiber);e!==null&&(e=y(e),e=Vo(e).activeElement,e!==null&&p(this._fragmentFiber.child,!1,Ey,e,void 0,void 0))};function Ey(e,t){return e.tag===6?!1:(e=y(e),e===t||e.contains(t)?(t.blur(),!0):!1)}ai.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),p(this._fragmentFiber.child,!1,Ty,e,void 0,void 0)};function Ty(e,t){return e.tag===6||(e=y(e),t.observe(e)),!1}ai.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),p(this._fragmentFiber.child,!1,Ay,e,void 0,void 0);for(var i=t=0;i<Ri.length;i++){var r=Ri[i];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):Ri[t++]=r}Ri.length=t}};function Ay(e,t){return e.tag===6||(e=y(e),t.unobserve(e)),!1}var Ri=[],Od=!1;function Ry(e,t,i){Ri.push({fragmentInstance:e,observer:t,instance:i}),Od||(Od=!0,Py(function(){Od=!1;var r=Ri;Ri=[];for(var l=0;l<r.length;l++){var u=r[l];u.observer.unobserve(u.instance)}}))}ai.prototype.getClientRects=function(){var e=[];return p(this._fragmentFiber.child,!1,Cy,e,void 0,void 0),e};function Cy(e,t){if(e.tag===6){e=e.stateNode;var i=e.ownerDocument.createRange();i.selectNodeContents(e),t.push.apply(t,i.getClientRects())}else e=y(e),t.push.apply(t,e.getClientRects());return!1}ai.prototype.getRootNode=function(e){var t=_(this._fragmentFiber);return t===null?this:y(t).getRootNode(e)},ai.prototype.compareDocumentPosition=function(e){var t=_(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var i=[];p(this._fragmentFiber.child,!1,Ld,i,void 0,void 0);var r=y(t);if(i.length===0){if(i=r,b(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(i=t)}t=this._fragmentFiber;var l=r=i.compareDocumentPosition(e);return i===e?l=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(i=A(t)[1],i===null?l=Node.DOCUMENT_POSITION_PRECEDING:(e=y(i).compareDocumentPosition(e),l=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=y(i[0]),l=y(i[i.length-1]);var u=b(this._fragmentFiber)?t.parentElement:r;if(u==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=u.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,u=u.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var m=t.compareDocumentPosition(e),M=l.compareDocumentPosition(e),P=m&Node.DOCUMENT_POSITION_CONTAINED_BY||M&Node.DOCUMENT_POSITION_CONTAINED_BY;return M=r&&u&&m&Node.DOCUMENT_POSITION_FOLLOWING&&M&Node.DOCUMENT_POSITION_PRECEDING,t=r&&t===e||u&&l===e||P||M?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!u&&l===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:m,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||wy(t,this._fragmentFiber,i[0],i[i.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function wy(e,t,i,r,l){var u=Rt(l);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(i=!!u)e:{for(;u!==null;){if(u.tag===7&&(u===t||u.alternate===t)){i=!0;break e}u=u.return}i=!1}return i}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(u===null)return u=l.ownerDocument,l===u||l===u.documentElement||l===u.body;e:{for(u=t,t=_(t);u!==null;){if(!(u.tag!==5&&u.tag!==3&&u.tag!==27||u!==t&&u.alternate!==t)){u=!0;break e}u=u.return}u=!1}return u}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!u)&&!(t=u===i)&&(t=z(i,u,G),t===null?t=!1:(p(t,!0,U,u,i),u=S,S=null,t=u!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!u)&&!(t=u===r)&&(t=z(r,u,G),t===null?t=!1:(p(t,!0,O,u,r),u=S,D=S=null,t=u!==null)),t):!1}function sg(e,t){var i=e.ownerDocument.createRange();i.selectNodeContents(e),e=i.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}ai.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(s(566));var t=[];p(this._fragmentFiber.child,!1,Ld,t,void 0,void 0);var i=e!==!1;if(t.length===0){var r=A(this._fragmentFiber);if(r=i?r[1]||r[0]||_(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=y(r),sg(e,i);return}if(r=y(r),r.nodeType!==9){if(r.nodeType===11){i="host"in r?r.host:null,i!==null&&i.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=i?t.length-1:0;r!==(i?-1:t.length);){var l=t[r];l.tag===6?(l=y(l),sg(l,i)):y(l).scrollIntoView(e),r+=i?-1:1}};function Dy(e,t){return e=y(e),og(e,t),!1}function og(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function lg(e,t){var i=t._eventListeners;if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];e.addEventListener(l.type,l.attachedListener,As(l.optionsOrUseCapture))}e.nodeType!==3&&(i=t._observers,i!==null&&i.forEach(function(u){for(var m=0,M=0;M<Ri.length;M++){var P=Ri[M];(P.fragmentInstance!==t||P.observer!==u||P.instance!==e)&&(Ri[m++]=P)}Ri.length=m,u.observe(e)}),og(e,t))}function Ny(e,t){var i=t._eventListeners;if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];e.removeEventListener(l.type,l.attachedListener,As(l.optionsOrUseCapture))}e.nodeType!==3&&(i=t._observers,i!==null&&i.forEach(function(u){typeof u.rootMargin=="string"?Ry(t,u,e):u.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function zd(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var i=t;switch(t=t.nextSibling,i.nodeName){case"HTML":case"HEAD":case"BODY":zd(i),Wt(i);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(i.rel.toLowerCase()==="stylesheet")continue}e.removeChild(i)}}function Uy(e,t,i,r){for(;e.nodeType===1;){var l=i;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(r){if(!e[wt])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(u=e.getAttribute("rel"),u==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(u!==l.rel||e.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||e.getAttribute("title")!==(l.title==null?null:l.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(u=e.getAttribute("src"),(u!==(l.src==null?null:l.src)||e.getAttribute("type")!==(l.type==null?null:l.type)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&u&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var u=l.name==null?null:""+l.name;if(l.type==="hidden"&&e.getAttribute("name")===u)return e}else return e;if(e=xi(e.nextSibling),e===null)break}return null}function Ly(e,t,i){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!i||(e=xi(e.nextSibling),e===null))return null;return e}function cg(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=xi(e.nextSibling),e===null))return null;return e}function Pd(e){return e.data==="$?"||e.data==="$~"}function Id(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Oy(e,t){var i=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||i.readyState!=="loading")t();else{var r=function(){t(),i.removeEventListener("DOMContentLoaded",r)};i.addEventListener("DOMContentLoaded",r),e._reactRetry=r}}function xi(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var Bd=null;function ug(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var i=e.data;if(i==="/$"||i==="/&"){if(t===0)return xi(e.nextSibling);t--}else i!=="$"&&i!=="$!"&&i!=="$?"&&i!=="$~"&&i!=="&"||t++}e=e.nextSibling}return null}function fg(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var i=e.data;if(i==="$"||i==="$!"||i==="$?"||i==="$~"||i==="&"){if(t===0)return e;t--}else i!=="/$"&&i!=="/&"||t++}e=e.previousSibling}return null}function zy(e,t){function i(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener("focus",i,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",i,!0)}return r}function Py(e){Qx(function(){Qx(function(t){return e(t)})})}function dg(e,t,i){switch(t=Vo(i),e){case"html":if(e=t.documentElement,!e)throw Error(s(452));return e;case"head":if(e=t.head,!e)throw Error(s(453));return e;case"body":if(e=t.body,!e)throw Error(s(454));return e;default:throw Error(s(451))}}function hg(e,t,i){for(var r in i){var l=i[r];i.hasOwnProperty(r)&&l!=null&&Vt(e,t,r,null,fy,l)}i.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Pi&&(e.onclick=null),Wt(e)}function Fd(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Wt(e)}var gi=new Map,pg=new Set;function ko(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var da=Ge.d;Ge.d={f:Iy,r:By,D:Fy,C:Hy,L:Gy,m:Vy,X:Xy,S:ky,M:jy};function Iy(){var e=da.f(),t=Mc();return e||t}function By(e){var t=We(e);t!==null&&t.tag===5&&t.type==="form"?xm(t):da.r(e)}var Rs=typeof document>"u"?null:document;function mg(e,t,i){var r=Rs;if(r&&typeof t=="string"&&t){var l=ci(t);l='link[rel="'+e+'"][href="'+l+'"]',typeof i=="string"&&(l+='[crossorigin="'+i+'"]'),pg.has(l)||(pg.add(l),e={rel:e,crossOrigin:i,href:t},r.querySelector(l)===null&&(t=r.createElement("link"),Cn(t,"link",e),Lt(t),r.head.appendChild(t)))}}function Fy(e){da.D(e),mg("dns-prefetch",e,null)}function Hy(e,t){da.C(e,t),mg("preconnect",e,t)}function Gy(e,t,i){da.L(e,t,i);var r=Rs;if(r&&e&&t){var l='link[rel="preload"][as="'+ci(t)+'"]';t==="image"&&i&&i.imageSrcSet?(l+='[imagesrcset="'+ci(i.imageSrcSet)+'"]',typeof i.imageSizes=="string"&&(l+='[imagesizes="'+ci(i.imageSizes)+'"]')):l+='[href="'+ci(e)+'"]';var u=l;switch(t){case"style":u=Cs(e);break;case"script":u=ws(e)}if(!(gi.has(u)||(e=I({rel:"preload",href:t==="image"&&i&&i.imageSrcSet?void 0:e,as:t},i),gi.set(u,e),r.querySelector(l)!==null||t==="style"&&r.querySelector(Xo(u))||t==="script"&&r.querySelector(jo(u))))){var m=r.createElement("link");Cn(m,"link",e),t==="style"&&(m[Yt]=!0,m.onload=m.onerror=function(){Ji(m)}),Lt(m),r.head.appendChild(m)}}}function Vy(e,t){da.m(e,t);var i=Rs;if(i&&e){var r=t&&typeof t.as=="string"?t.as:"script",l='link[rel="modulepreload"][as="'+ci(r)+'"][href="'+ci(e)+'"]',u=l;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":u=ws(e)}if(!gi.has(u)&&(e=I({rel:"modulepreload",href:e},t),gi.set(u,e),i.querySelector(l)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(i.querySelector(jo(u)))return}r=i.createElement("link"),Cn(r,"link",e),Lt(r),i.head.appendChild(r)}}}function ky(e,t,i){da.S(e,t,i);var r=Rs;if(r&&e){var l=vt(r).hoistableStyles,u=Cs(e);t=t||"default";var m=l.get(u);if(!m){var M={loading:0,preload:null};if(m=r.querySelector(Xo(u)))M.loading=5;else{e=I({rel:"stylesheet",href:e,"data-precedence":t},i),(i=gi.get(u))&&Hd(e,i);var P=m=r.createElement("link");Lt(P),Cn(P,"link",e),P._p=new Promise(function(Y,ae){P.onload=Y,P.onerror=ae}),P.addEventListener("load",function(){M.loading|=1}),P.addEventListener("error",function(){M.loading|=2}),M.loading|=4,Dc(m,t,r)}m={type:"stylesheet",instance:m,count:1,state:M},l.set(u,m)}}}function Xy(e,t){da.X(e,t);var i=Rs;if(i&&e){var r=vt(i).hoistableScripts,l=ws(e),u=r.get(l);u||(u=i.querySelector(jo(l)),u||(e=I({src:e,async:!0},t),(t=gi.get(l))&&Gd(e,t),u=i.createElement("script"),Lt(u),Cn(u,"link",e),i.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},r.set(l,u))}}function jy(e,t){da.M(e,t);var i=Rs;if(i&&e){var r=vt(i).hoistableScripts,l=ws(e),u=r.get(l);u||(u=i.querySelector(jo(l)),u||(e=I({src:e,async:!0,type:"module"},t),(t=gi.get(l))&&Gd(e,t),u=i.createElement("script"),Lt(u),Cn(u,"link",e),i.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},r.set(l,u))}}function xg(e,t,i,r){var l=(l=qe.current)?ko(l):null;if(!l)throw Error(s(446));switch(e){case"meta":case"title":return null;case"style":return typeof i.precedence=="string"&&typeof i.href=="string"?(i=Cs(i.href),t=vt(l).hoistableStyles,r=t.get(i),r||(r={type:"style",instance:null,count:0,state:null},t.set(i,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(i.rel==="stylesheet"&&typeof i.href=="string"&&typeof i.precedence=="string"){e=Cs(i.href);var u=vt(l).hoistableStyles,m=u.get(e);if(m||(l=l.ownerDocument||l,m={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},u.set(e,m),(u=l.querySelector(Xo(e)))?u._p||(m.instance=u,m.state.loading=5):(u=gi.get(e),u||(u={rel:"preload",as:"style",href:i.href,crossOrigin:i.crossOrigin,integrity:i.integrity,media:i.media,hrefLang:i.hrefLang,referrerPolicy:i.referrerPolicy},gi.set(e,u)),qy(l,e,u,m.state))),t&&r===null)throw Error(s(528,""));return m}if(t&&r!==null)throw Error(s(529,""));return null;case"script":return t=i.async,i=i.src,typeof i=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(i=ws(i),t=vt(l).hoistableScripts,r=t.get(i),r||(r={type:"script",instance:null,count:0,state:null},t.set(i,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,e))}}function Cs(e){return'href="'+ci(e)+'"'}function Xo(e){return'link[rel="stylesheet"]['+e+"]"}function gg(e){return I({},e,{"data-precedence":e.precedence,precedence:null})}function qy(e,t,i,r){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[Yt]!==!0){r.loading=1;return}}else t=e.createElement("link"),t[Yt]=!0,t.onload=t.onerror=Ji.bind(null,t),Cn(t,"link",i),Lt(t),e.head.appendChild(t);r.preload=t,t.addEventListener("load",function(){return r.loading|=1}),t.addEventListener("error",function(){return r.loading|=2})}function ws(e){return'[src="'+ci(e)+'"]'}function jo(e){return"script[async]"+e}function _g(e,t,i){if(t.count++,t.instance===null)switch(t.type){case"style":var r=e.querySelector('style[data-href~="'+ci(i.href)+'"]');if(r)return t.instance=r,Lt(r),r;var l=I({},i,{"data-href":i.href,"data-precedence":i.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement("style"),Lt(r),Cn(r,"style",l),Dc(r,i.precedence,e),t.instance=r;case"stylesheet":l=Cs(i.href);var u=e.querySelector(Xo(l));if(u)return t.state.loading|=4,t.instance=u,Lt(u),u;r=gg(i),(l=gi.get(l))&&Hd(r,l),u=(e.ownerDocument||e).createElement("link"),Lt(u);var m=u;return m._p=new Promise(function(M,P){m.onload=M,m.onerror=P}),Cn(u,"link",r),t.state.loading|=4,Dc(u,i.precedence,e),t.instance=u;case"script":return u=ws(i.src),(l=e.querySelector(jo(u)))?(t.instance=l,Lt(l),l):(r=i,(l=gi.get(u))&&(r=I({},i),Gd(r,l)),e=e.ownerDocument||e,l=e.createElement("script"),Lt(l),Cn(l,"link",r),e.head.appendChild(l),t.instance=l);case"void":return null;default:throw Error(s(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(r=t.instance,t.state.loading|=4,Dc(r,i.precedence,e));return t.instance}function Dc(e,t,i){for(var r=i.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=r.length?r[r.length-1]:null,u=l,m=0;m<r.length;m++){var M=r[m];if(M.dataset.precedence===t)u=M;else if(u!==l)break}u?u.parentNode.insertBefore(e,u.nextSibling):(t=i.nodeType===9?i.head:i,t.insertBefore(e,t.firstChild))}function Hd(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Gd(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Nc=null;function vg(e,t,i){if(Nc===null){var r=new Map,l=Nc=new Map;l.set(i,r)}else l=Nc,r=l.get(i),r||(r=new Map,l.set(i,r));if(r.has(e))return r;for(r.set(e,null),i=i.getElementsByTagName(e),l=0;l<i.length;l++){var u=i[l];if(!(u[wt]||u[Ae]||e==="link"&&u.getAttribute("rel")==="stylesheet")&&u.namespaceURI!=="http://www.w3.org/2000/svg"){var m=u.getAttribute(t)||"";m=e+m;var M=r.get(m);M?M.push(u):r.set(m,[u])}}return r}function Vd(e,t,i){e=e.ownerDocument||e,e.head.insertBefore(i,t==="title"?e.querySelector("head > title"):null)}function Yy(e,t,i){if(i===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;return t.rel==="stylesheet"?(e=t.disabled,typeof t.precedence=="string"&&e==null):!0;case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function Sg(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function yg(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function bg(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Mg(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=bg(t),e.suspenseyImages.push(t)),e=Ky.bind(e),t.decode().then(e,e))}function Wy(e,t,i,r){if(i.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(i.state.loading&4)===0){if(i.instance===null){var l=Cs(r.href),u=t.querySelector(Xo(l));if(u){t=u._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=qo.bind(e),t.then(e,e)),i.state.loading|=4,i.instance=u,Lt(u);return}u=t.ownerDocument||t,r=gg(r),(l=gi.get(l))&&Hd(r,l),u=u.createElement("link"),Lt(u);var m=u;m._p=new Promise(function(M,P){m.onload=M,m.onerror=P}),Cn(u,"link",r),i.instance=u}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(i,t),(t=i.state.preload)&&(i.state.loading&3)===0&&(e.count++,i=qo.bind(e),t.addEventListener("load",i),t.addEventListener("error",i))}}var Uc=0;function Zy(e,t){return e.stylesheets&&e.count===0&&Oc(e,e.stylesheets),0<e.count||0<e.imgCount?function(i){var r=setTimeout(function(){if(e.stylesheets&&Oc(e,e.stylesheets),e.unsuspend){var u=e.unsuspend;e.unsuspend=null,u()}},6e4+t);0<e.imgBytes&&Uc===0&&(Uc=62500*hy());var l=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Oc(e,e.stylesheets),e.unsuspend)){var u=e.unsuspend;e.unsuspend=null,u()}},(e.imgBytes>Uc?50:800)+t);return e.unsuspend=i,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(l)}}:null}function Eg(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)Oc(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function qo(){this.count--,Eg(this)}function Ky(){this.imgCount--,Eg(this)}var Lc=null;function Oc(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Lc=new Map,t.forEach(Qy,e),Lc=null,qo.call(e))}function Qy(e,t){if(!(t.state.loading&4)){var i=Lc.get(e);if(i)var r=i.get(null);else{i=new Map,Lc.set(e,i);for(var l=e.querySelectorAll("link[data-precedence],style[data-precedence]"),u=0;u<l.length;u++){var m=l[u];(m.nodeName==="LINK"||m.getAttribute("media")!=="not all")&&(i.set(m.dataset.precedence,m),r=m)}r&&i.set(null,r)}l=t.instance,m=l.getAttribute("data-precedence"),u=i.get(m)||r,u===r&&i.set(null,l),i.set(m,l),this.count++,r=qo.bind(this),l.addEventListener("load",r),l.addEventListener("error",r),u?u.parentNode.insertBefore(l,u.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(l,e.firstChild)),t.state.loading|=4}}var Ds={$$typeof:fe,Provider:null,Consumer:null,_currentValue:ot,_currentValue2:ot,_threadCount:0};function Jy(e,t,i,r,l,u,m,M,P){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ro(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ro(0),this.hiddenUpdates=ro(null),this.identifierPrefix=r,this.onUncaughtError=l,this.onCaughtError=u,this.onRecoverableError=m,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=P,this.transitionTypes=null,this.incompleteTransitions=new Map}function Tg(e,t,i,r,l,u,m,M,P,Y,ae,pe){return e=new Jy(e,t,i,m,P,Y,ae,pe,M),t=1,u===!0&&(t|=24),u=kn(3,null,null,t),e.current=u,u.stateNode=e,t=nf(),t.refCount++,e.pooledCache=t,t.refCount++,u.memoizedState={element:r,isDehydrated:i,cache:t},of(u),e}function Ag(e){return e?(e=ns,e):ns}function Rg(e,t,i,r,l,u){l=Ag(l),r.context===null?r.context=l:r.pendingContext=l,r=Ba(t),r.payload={element:i},u=u===void 0?null:u,u!==null&&(r.callback=u),i=Fa(e,r,t),i!==null&&(Yn(i,e,t),Mo(i,e,t))}function Cg(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var i=e.retryLane;e.retryLane=i!==0&&i<t?i:t}}function kd(e,t){Cg(e,t),(e=e.alternate)&&Cg(e,t)}function wg(e){if(e.tag===13||e.tag===31){var t=_r(e,67108864);t!==null&&Yn(t,e,67108864),kd(e,67108864)}}function Dg(e){if(e.tag===13||e.tag===31){var t=ii();t=W(t);var i=_r(e,t);i!==null&&Yn(i,e,t),kd(e,t)}}var Ns=!0;function $y(e,t,i,r){var l=Me.T;Me.T=null;var u=Ge.p;try{Ge.p=2,Xd(e,t,i,r)}finally{Ge.p=u,Me.T=l}}function eb(e,t,i,r){var l=Me.T;Me.T=null;var u=Ge.p;try{Ge.p=8,Xd(e,t,i,r)}finally{Ge.p=u,Me.T=l}}function Xd(e,t,i,r){if(Ns){var l=jd(r);if(l===null)Td(e,t,r,zc,i),Ug(e,r);else if(nb(l,e,t,i,r))r.stopPropagation();else if(Ug(e,r),t&4&&-1<tb.indexOf(e)){for(;l!==null;){var u=We(l);if(u!==null)switch(u.tag){case 3:if(u=u.stateNode,u.current.memoizedState.isDehydrated){var m=li(u.pendingLanes);if(m!==0){var M=u;for(M.pendingLanes|=2,M.entangledLanes|=2;m;){var P=1<<31-On(m);M.entanglements[1]|=P,m&=~P}qi(u),(Pt&6)===0&&(Sc=F()+500,Fo(0))}}break;case 31:case 13:M=_r(u,2),M!==null&&Yn(M,u,2),Mc(),kd(u,2)}if(u=jd(r),u===null&&Td(e,t,r,zc,i),u===l)break;l=u}l!==null&&r.stopPropagation()}else Td(e,t,r,null,i)}}function jd(e){return e=wu(e),qd(e)}var zc=null;function qd(e){if(zc=null,e=Rt(e),e!==null){var t=f(e);if(t===null)e=null;else{var i=t.tag;if(i===13){if(e=d(t),e!==null)return e;e=null}else if(i===31){if(e=h(t),e!==null)return e;e=null}else if(i===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return zc=e,null}function Ng(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Le()){case we:return 2;case De:return 8;case Ee:case ge:return 32;case ke:return 268435456;default:return 32}default:return 32}}var Yd=!1,Qa=null,Ja=null,$a=null,Yo=new Map,Wo=new Map,er=[],tb="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Ug(e,t){switch(e){case"focusin":case"focusout":Qa=null;break;case"dragenter":case"dragleave":Ja=null;break;case"mouseover":case"mouseout":$a=null;break;case"pointerover":case"pointerout":Yo.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Wo.delete(t.pointerId)}}function Zo(e,t,i,r,l,u){return e===null||e.nativeEvent!==u?(e={blockedOn:t,domEventName:i,eventSystemFlags:r,nativeEvent:u,targetContainers:[l]},t!==null&&(t=We(t),t!==null&&wg(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,l!==null&&t.indexOf(l)===-1&&t.push(l),e)}function nb(e,t,i,r,l){switch(t){case"focusin":return Qa=Zo(Qa,e,t,i,r,l),!0;case"dragenter":return Ja=Zo(Ja,e,t,i,r,l),!0;case"mouseover":return $a=Zo($a,e,t,i,r,l),!0;case"pointerover":var u=l.pointerId;return Yo.set(u,Zo(Yo.get(u)||null,e,t,i,r,l)),!0;case"gotpointercapture":return u=l.pointerId,Wo.set(u,Zo(Wo.get(u)||null,e,t,i,r,l)),!0}return!1}function Lg(e){var t=Rt(e.target);if(t!==null){var i=f(t);if(i!==null){if(t=i.tag,t===13){if(t=d(i),t!==null){e.blockedOn=t,K(e.priority,function(){Dg(i)});return}}else if(t===31){if(t=h(i),t!==null){e.blockedOn=t,K(e.priority,function(){Dg(i)});return}}else if(t===3&&i.stateNode.current.memoizedState.isDehydrated){e.blockedOn=i.tag===3?i.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Pc(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var i=jd(e.nativeEvent);if(i===null){i=e.nativeEvent;var r=new i.constructor(i.type,i);Cu=r,i.target.dispatchEvent(r),Cu=null}else return t=We(i),t!==null&&wg(t),e.blockedOn=i,!1;t.shift()}return!0}function Og(e,t,i){Pc(e)&&i.delete(t)}function ib(){Yd=!1,Qa!==null&&Pc(Qa)&&(Qa=null),Ja!==null&&Pc(Ja)&&(Ja=null),$a!==null&&Pc($a)&&($a=null),Yo.forEach(Og),Wo.forEach(Og)}function Ic(e,t){e.blockedOn===t&&(e.blockedOn=null,Yd||(Yd=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,ib)))}var Bc=null;function zg(e){Bc!==e&&(Bc=e,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Bc===e&&(Bc=null);for(var t=0;t<e.length;t+=3){var i=e[t],r=e[t+1],l=e[t+2];if(typeof r!="function"){if(qd(r||i)===null)continue;break}var u=We(i);u!==null&&(e.splice(t,3),t-=3,Cf(u,{pending:!0,data:l,method:i.method,action:r},r,l))}}))}function Us(e){function t(P){return Ic(P,e)}Qa!==null&&Ic(Qa,e),Ja!==null&&Ic(Ja,e),$a!==null&&Ic($a,e),Yo.forEach(t),Wo.forEach(t);for(var i=0;i<er.length;i++){var r=er[i];r.blockedOn===e&&(r.blockedOn=null)}for(;0<er.length&&(i=er[0],i.blockedOn===null);)Lg(i),i.blockedOn===null&&er.shift();if(i=(e.ownerDocument||e).$$reactFormReplay,i!=null)for(r=0;r<i.length;r+=3){var l=i[r],u=i[r+1],m=l[Oe]||null;if(typeof u=="function")m||zg(i);else if(m){var M=null;if(u&&u.hasAttribute("formAction")){if(l=u,m=u[Oe]||null)M=m.formAction;else if(qd(l)!==null)continue}else M=m.action;typeof M=="function"?i[r+1]=M:(i.splice(r,3),r-=3),zg(i)}}}function Pg(){function e(u){u.canIntercept&&u.info==="react-transition"&&u.intercept({handler:function(){return new Promise(function(m){return l=m})},focusReset:"manual",scroll:"manual"})}function t(){l!==null&&(l(),l=null),r||setTimeout(i,20)}function i(){if(!r&&!navigation.transition){var u=navigation.currentEntry;u&&u.url!=null&&navigation.navigate(u.url,{state:u.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,l=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(i,100),function(){r=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),l!==null&&(l(),l=null)}}}function Wd(e){this._internalRoot=e}Fc.prototype.render=Wd.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(s(409));var i=t.current,r=ii();Rg(i,r,e,t,null,null)},Fc.prototype.unmount=Wd.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Rg(e.current,2,null,e,null,null),Mc(),t[Ie]=null}};function Fc(e){this._internalRoot=e}Fc.prototype.unstable_scheduleHydration=function(e){if(e){var t=oe();e={blockedOn:null,target:e,priority:t};for(var i=0;i<er.length&&t!==0&&t<er[i].priority;i++);er.splice(i,0,e),i===0&&Lg(e)}};var Ig=n.version;if(Ig!=="19.3.1")throw Error(s(527,Ig,"19.3.1"));Ge.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(s(188)):(e=Object.keys(e).join(","),Error(s(268,e)));return e=x(t),e=e!==null?v(e):null,e=e===null?null:e.stateNode,e};var ab={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Me,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Hc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Hc.isDisabled&&Hc.supportsFiber)try{Ct=Hc.inject(ab),Jt=Hc}catch{}}return Qo.createRoot=function(e,t){if(!c(e))throw Error(s(299));var i=!1,r="",l=Am,u=Rm,m=Cm;return t!=null&&(t.unstable_strictMode===!0&&(i=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(l=t.onUncaughtError),t.onCaughtError!==void 0&&(u=t.onCaughtError),t.onRecoverableError!==void 0&&(m=t.onRecoverableError)),t=Tg(e,1,!1,null,null,i,r,null,l,u,m,Pg),e[Ie]=t.current,Ed(e),new Wd(t)},Qo.hydrateRoot=function(e,t,i){if(!c(e))throw Error(s(299));var r=!1,l="",u=Am,m=Rm,M=Cm,P=null;return i!=null&&(i.unstable_strictMode===!0&&(r=!0),i.identifierPrefix!==void 0&&(l=i.identifierPrefix),i.onUncaughtError!==void 0&&(u=i.onUncaughtError),i.onCaughtError!==void 0&&(m=i.onCaughtError),i.onRecoverableError!==void 0&&(M=i.onRecoverableError),i.formState!==void 0&&(P=i.formState)),t=Tg(e,1,!0,t,i??null,r,l,P,u,m,M,Pg),t.context=Ag(null),i=t.current,r=ii(),r=W(r),l=Ba(r),l.callback=null,Fa(i,l,r),i=r,t.current.lanes=i,mr(t,i),qi(t),e[Ie]=t.current,Ed(e),new Fc(t)},Qo.version="19.3.1",Qo}var Yg;function xb(){if(Yg)return Qd.exports;Yg=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(n){console.error(n)}}return o(),Qd.exports=mb(),Qd.exports}var gb=xb();const bp="181",_b=0,Wg=1,vb=2,W_=1,Sb=2,va=3,fr=0,Zn=1,Sa=2,Ma=0,Ys=1,Zg=2,Kg=3,Qg=4,yb=5,kr=100,bb=101,Mb=102,Eb=103,Tb=104,Ab=200,Rb=201,Cb=202,wb=203,Nh=204,Uh=205,Db=206,Nb=207,Ub=208,Lb=209,Ob=210,zb=211,Pb=212,Ib=213,Bb=214,Lh=0,Oh=1,zh=2,Zs=3,Ph=4,Ih=5,Bh=6,Fh=7,Z_=0,Fb=1,Hb=2,ur=0,Gb=1,Vb=2,kb=3,Xb=4,jb=5,qb=6,Yb=7,K_=300,Ks=301,Qs=302,Hh=303,Gh=304,_u=306,Vh=1e3,ya=1001,kh=1002,oi=1003,Wb=1004,Gc=1005,yi=1006,th=1007,jr=1008,Ta=1009,Q_=1010,J_=1011,sl=1012,Mp=1013,qr=1014,ba=1015,eo=1016,Ep=1017,Tp=1018,ol=1020,$_=35902,ev=35899,tv=1021,nv=1022,Ui=1023,ll=1026,cl=1027,iv=1028,Ap=1029,Rp=1030,Cp=1031,wp=1033,cu=33776,uu=33777,fu=33778,du=33779,Xh=35840,jh=35841,qh=35842,Yh=35843,Wh=36196,Zh=37492,Kh=37496,Qh=37808,Jh=37809,$h=37810,ep=37811,tp=37812,np=37813,ip=37814,ap=37815,rp=37816,sp=37817,op=37818,lp=37819,cp=37820,up=37821,fp=36492,dp=36494,hp=36495,pp=36283,mp=36284,xp=36285,gp=36286,Zb=3200,Kb=3201,av=0,Qb=1,lr="",vi="srgb",Js="srgb-linear",pu="linear",jt="srgb",Ls=7680,Jg=519,Jb=512,$b=513,eM=514,rv=515,tM=516,nM=517,iM=518,aM=519,$g=35044,e_="300 es",Wi=2e3,mu=2001;function sv(o){for(let n=o.length-1;n>=0;--n)if(o[n]>=65535)return!0;return!1}function xu(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function rM(){const o=xu("canvas");return o.style.display="block",o}const t_={};function n_(...o){const n="THREE."+o.shift();console.log(n,...o)}function pt(...o){const n="THREE."+o.shift();console.warn(n,...o)}function sn(...o){const n="THREE."+o.shift();console.error(n,...o)}function ul(...o){const n=o.join(" ");n in t_||(t_[n]=!0,pt(...o))}function sM(o,n,a){return new Promise(function(s,c){function f(){switch(o.clientWaitSync(n,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:c();break;case o.TIMEOUT_EXPIRED:setTimeout(f,a);break;default:s()}}setTimeout(f,a)})}class to{addEventListener(n,a){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[n]===void 0&&(s[n]=[]),s[n].indexOf(a)===-1&&s[n].push(a)}hasEventListener(n,a){const s=this._listeners;return s===void 0?!1:s[n]!==void 0&&s[n].indexOf(a)!==-1}removeEventListener(n,a){const s=this._listeners;if(s===void 0)return;const c=s[n];if(c!==void 0){const f=c.indexOf(a);f!==-1&&c.splice(f,1)}}dispatchEvent(n){const a=this._listeners;if(a===void 0)return;const s=a[n.type];if(s!==void 0){n.target=this;const c=s.slice(0);for(let f=0,d=c.length;f<d;f++)c[f].call(this,n);n.target=null}}}const Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],nh=Math.PI/180,_p=180/Math.PI;function fl(){const o=Math.random()*4294967295|0,n=Math.random()*4294967295|0,a=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Un[o&255]+Un[o>>8&255]+Un[o>>16&255]+Un[o>>24&255]+"-"+Un[n&255]+Un[n>>8&255]+"-"+Un[n>>16&15|64]+Un[n>>24&255]+"-"+Un[a&63|128]+Un[a>>8&255]+"-"+Un[a>>16&255]+Un[a>>24&255]+Un[s&255]+Un[s>>8&255]+Un[s>>16&255]+Un[s>>24&255]).toLowerCase()}function At(o,n,a){return Math.max(n,Math.min(a,o))}function oM(o,n){return(o%n+n)%n}function ih(o,n,a){return(1-a)*o+a*n}function Jo(o,n){switch(n.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Wn(o,n){switch(n.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}class Ut{constructor(n=0,a=0){Ut.prototype.isVector2=!0,this.x=n,this.y=a}get width(){return this.x}set width(n){this.x=n}get height(){return this.y}set height(n){this.y=n}set(n,a){return this.x=n,this.y=a,this}setScalar(n){return this.x=n,this.y=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;default:throw new Error("index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y)}copy(n){return this.x=n.x,this.y=n.y,this}add(n){return this.x+=n.x,this.y+=n.y,this}addScalar(n){return this.x+=n,this.y+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this}subScalar(n){return this.x-=n,this.y-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this}multiply(n){return this.x*=n.x,this.y*=n.y,this}multiplyScalar(n){return this.x*=n,this.y*=n,this}divide(n){return this.x/=n.x,this.y/=n.y,this}divideScalar(n){return this.multiplyScalar(1/n)}applyMatrix3(n){const a=this.x,s=this.y,c=n.elements;return this.x=c[0]*a+c[3]*s+c[6],this.y=c[1]*a+c[4]*s+c[7],this}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this}clamp(n,a){return this.x=At(this.x,n.x,a.x),this.y=At(this.y,n.y,a.y),this}clampScalar(n,a){return this.x=At(this.x,n,a),this.y=At(this.y,n,a),this}clampLength(n,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(At(s,n,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(n){return this.x*n.x+this.y*n.y}cross(n){return this.x*n.y-this.y*n.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(n){const a=Math.sqrt(this.lengthSq()*n.lengthSq());if(a===0)return Math.PI/2;const s=this.dot(n)/a;return Math.acos(At(s,-1,1))}distanceTo(n){return Math.sqrt(this.distanceToSquared(n))}distanceToSquared(n){const a=this.x-n.x,s=this.y-n.y;return a*a+s*s}manhattanDistanceTo(n){return Math.abs(this.x-n.x)+Math.abs(this.y-n.y)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this}lerpVectors(n,a,s){return this.x=n.x+(a.x-n.x)*s,this.y=n.y+(a.y-n.y)*s,this}equals(n){return n.x===this.x&&n.y===this.y}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this}rotateAround(n,a){const s=Math.cos(a),c=Math.sin(a),f=this.x-n.x,d=this.y-n.y;return this.x=f*s-d*c+n.x,this.y=f*c+d*s+n.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class dl{constructor(n=0,a=0,s=0,c=1){this.isQuaternion=!0,this._x=n,this._y=a,this._z=s,this._w=c}static slerpFlat(n,a,s,c,f,d,h){let g=s[c+0],x=s[c+1],v=s[c+2],p=s[c+3],_=f[d+0],b=f[d+1],A=f[d+2],w=f[d+3];if(h<=0){n[a+0]=g,n[a+1]=x,n[a+2]=v,n[a+3]=p;return}if(h>=1){n[a+0]=_,n[a+1]=b,n[a+2]=A,n[a+3]=w;return}if(p!==w||g!==_||x!==b||v!==A){let y=g*_+x*b+v*A+p*w;y<0&&(_=-_,b=-b,A=-A,w=-w,y=-y);let S=1-h;if(y<.9995){const D=Math.acos(y),U=Math.sin(D);S=Math.sin(S*D)/U,h=Math.sin(h*D)/U,g=g*S+_*h,x=x*S+b*h,v=v*S+A*h,p=p*S+w*h}else{g=g*S+_*h,x=x*S+b*h,v=v*S+A*h,p=p*S+w*h;const D=1/Math.sqrt(g*g+x*x+v*v+p*p);g*=D,x*=D,v*=D,p*=D}}n[a]=g,n[a+1]=x,n[a+2]=v,n[a+3]=p}static multiplyQuaternionsFlat(n,a,s,c,f,d){const h=s[c],g=s[c+1],x=s[c+2],v=s[c+3],p=f[d],_=f[d+1],b=f[d+2],A=f[d+3];return n[a]=h*A+v*p+g*b-x*_,n[a+1]=g*A+v*_+x*p-h*b,n[a+2]=x*A+v*b+h*_-g*p,n[a+3]=v*A-h*p-g*_-x*b,n}get x(){return this._x}set x(n){this._x=n,this._onChangeCallback()}get y(){return this._y}set y(n){this._y=n,this._onChangeCallback()}get z(){return this._z}set z(n){this._z=n,this._onChangeCallback()}get w(){return this._w}set w(n){this._w=n,this._onChangeCallback()}set(n,a,s,c){return this._x=n,this._y=a,this._z=s,this._w=c,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(n){return this._x=n.x,this._y=n.y,this._z=n.z,this._w=n.w,this._onChangeCallback(),this}setFromEuler(n,a=!0){const s=n._x,c=n._y,f=n._z,d=n._order,h=Math.cos,g=Math.sin,x=h(s/2),v=h(c/2),p=h(f/2),_=g(s/2),b=g(c/2),A=g(f/2);switch(d){case"XYZ":this._x=_*v*p+x*b*A,this._y=x*b*p-_*v*A,this._z=x*v*A+_*b*p,this._w=x*v*p-_*b*A;break;case"YXZ":this._x=_*v*p+x*b*A,this._y=x*b*p-_*v*A,this._z=x*v*A-_*b*p,this._w=x*v*p+_*b*A;break;case"ZXY":this._x=_*v*p-x*b*A,this._y=x*b*p+_*v*A,this._z=x*v*A+_*b*p,this._w=x*v*p-_*b*A;break;case"ZYX":this._x=_*v*p-x*b*A,this._y=x*b*p+_*v*A,this._z=x*v*A-_*b*p,this._w=x*v*p+_*b*A;break;case"YZX":this._x=_*v*p+x*b*A,this._y=x*b*p+_*v*A,this._z=x*v*A-_*b*p,this._w=x*v*p-_*b*A;break;case"XZY":this._x=_*v*p-x*b*A,this._y=x*b*p-_*v*A,this._z=x*v*A+_*b*p,this._w=x*v*p+_*b*A;break;default:pt("Quaternion: .setFromEuler() encountered an unknown order: "+d)}return a===!0&&this._onChangeCallback(),this}setFromAxisAngle(n,a){const s=a/2,c=Math.sin(s);return this._x=n.x*c,this._y=n.y*c,this._z=n.z*c,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(n){const a=n.elements,s=a[0],c=a[4],f=a[8],d=a[1],h=a[5],g=a[9],x=a[2],v=a[6],p=a[10],_=s+h+p;if(_>0){const b=.5/Math.sqrt(_+1);this._w=.25/b,this._x=(v-g)*b,this._y=(f-x)*b,this._z=(d-c)*b}else if(s>h&&s>p){const b=2*Math.sqrt(1+s-h-p);this._w=(v-g)/b,this._x=.25*b,this._y=(c+d)/b,this._z=(f+x)/b}else if(h>p){const b=2*Math.sqrt(1+h-s-p);this._w=(f-x)/b,this._x=(c+d)/b,this._y=.25*b,this._z=(g+v)/b}else{const b=2*Math.sqrt(1+p-s-h);this._w=(d-c)/b,this._x=(f+x)/b,this._y=(g+v)/b,this._z=.25*b}return this._onChangeCallback(),this}setFromUnitVectors(n,a){let s=n.dot(a)+1;return s<1e-8?(s=0,Math.abs(n.x)>Math.abs(n.z)?(this._x=-n.y,this._y=n.x,this._z=0,this._w=s):(this._x=0,this._y=-n.z,this._z=n.y,this._w=s)):(this._x=n.y*a.z-n.z*a.y,this._y=n.z*a.x-n.x*a.z,this._z=n.x*a.y-n.y*a.x,this._w=s),this.normalize()}angleTo(n){return 2*Math.acos(Math.abs(At(this.dot(n),-1,1)))}rotateTowards(n,a){const s=this.angleTo(n);if(s===0)return this;const c=Math.min(1,a/s);return this.slerp(n,c),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(n){return this._x*n._x+this._y*n._y+this._z*n._z+this._w*n._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let n=this.length();return n===0?(this._x=0,this._y=0,this._z=0,this._w=1):(n=1/n,this._x=this._x*n,this._y=this._y*n,this._z=this._z*n,this._w=this._w*n),this._onChangeCallback(),this}multiply(n){return this.multiplyQuaternions(this,n)}premultiply(n){return this.multiplyQuaternions(n,this)}multiplyQuaternions(n,a){const s=n._x,c=n._y,f=n._z,d=n._w,h=a._x,g=a._y,x=a._z,v=a._w;return this._x=s*v+d*h+c*x-f*g,this._y=c*v+d*g+f*h-s*x,this._z=f*v+d*x+s*g-c*h,this._w=d*v-s*h-c*g-f*x,this._onChangeCallback(),this}slerp(n,a){if(a<=0)return this;if(a>=1)return this.copy(n);let s=n._x,c=n._y,f=n._z,d=n._w,h=this.dot(n);h<0&&(s=-s,c=-c,f=-f,d=-d,h=-h);let g=1-a;if(h<.9995){const x=Math.acos(h),v=Math.sin(x);g=Math.sin(g*x)/v,a=Math.sin(a*x)/v,this._x=this._x*g+s*a,this._y=this._y*g+c*a,this._z=this._z*g+f*a,this._w=this._w*g+d*a,this._onChangeCallback()}else this._x=this._x*g+s*a,this._y=this._y*g+c*a,this._z=this._z*g+f*a,this._w=this._w*g+d*a,this.normalize();return this}slerpQuaternions(n,a,s){return this.copy(n).slerp(a,s)}random(){const n=2*Math.PI*Math.random(),a=2*Math.PI*Math.random(),s=Math.random(),c=Math.sqrt(1-s),f=Math.sqrt(s);return this.set(c*Math.sin(n),c*Math.cos(n),f*Math.sin(a),f*Math.cos(a))}equals(n){return n._x===this._x&&n._y===this._y&&n._z===this._z&&n._w===this._w}fromArray(n,a=0){return this._x=n[a],this._y=n[a+1],this._z=n[a+2],this._w=n[a+3],this._onChangeCallback(),this}toArray(n=[],a=0){return n[a]=this._x,n[a+1]=this._y,n[a+2]=this._z,n[a+3]=this._w,n}fromBufferAttribute(n,a){return this._x=n.getX(a),this._y=n.getY(a),this._z=n.getZ(a),this._w=n.getW(a),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(n){return this._onChangeCallback=n,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class le{constructor(n=0,a=0,s=0){le.prototype.isVector3=!0,this.x=n,this.y=a,this.z=s}set(n,a,s){return s===void 0&&(s=this.z),this.x=n,this.y=a,this.z=s,this}setScalar(n){return this.x=n,this.y=n,this.z=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setZ(n){return this.z=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;default:throw new Error("index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(n){return this.x=n.x,this.y=n.y,this.z=n.z,this}add(n){return this.x+=n.x,this.y+=n.y,this.z+=n.z,this}addScalar(n){return this.x+=n,this.y+=n,this.z+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this.z=n.z+a.z,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this.z+=n.z*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this.z-=n.z,this}subScalar(n){return this.x-=n,this.y-=n,this.z-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this.z=n.z-a.z,this}multiply(n){return this.x*=n.x,this.y*=n.y,this.z*=n.z,this}multiplyScalar(n){return this.x*=n,this.y*=n,this.z*=n,this}multiplyVectors(n,a){return this.x=n.x*a.x,this.y=n.y*a.y,this.z=n.z*a.z,this}applyEuler(n){return this.applyQuaternion(i_.setFromEuler(n))}applyAxisAngle(n,a){return this.applyQuaternion(i_.setFromAxisAngle(n,a))}applyMatrix3(n){const a=this.x,s=this.y,c=this.z,f=n.elements;return this.x=f[0]*a+f[3]*s+f[6]*c,this.y=f[1]*a+f[4]*s+f[7]*c,this.z=f[2]*a+f[5]*s+f[8]*c,this}applyNormalMatrix(n){return this.applyMatrix3(n).normalize()}applyMatrix4(n){const a=this.x,s=this.y,c=this.z,f=n.elements,d=1/(f[3]*a+f[7]*s+f[11]*c+f[15]);return this.x=(f[0]*a+f[4]*s+f[8]*c+f[12])*d,this.y=(f[1]*a+f[5]*s+f[9]*c+f[13])*d,this.z=(f[2]*a+f[6]*s+f[10]*c+f[14])*d,this}applyQuaternion(n){const a=this.x,s=this.y,c=this.z,f=n.x,d=n.y,h=n.z,g=n.w,x=2*(d*c-h*s),v=2*(h*a-f*c),p=2*(f*s-d*a);return this.x=a+g*x+d*p-h*v,this.y=s+g*v+h*x-f*p,this.z=c+g*p+f*v-d*x,this}project(n){return this.applyMatrix4(n.matrixWorldInverse).applyMatrix4(n.projectionMatrix)}unproject(n){return this.applyMatrix4(n.projectionMatrixInverse).applyMatrix4(n.matrixWorld)}transformDirection(n){const a=this.x,s=this.y,c=this.z,f=n.elements;return this.x=f[0]*a+f[4]*s+f[8]*c,this.y=f[1]*a+f[5]*s+f[9]*c,this.z=f[2]*a+f[6]*s+f[10]*c,this.normalize()}divide(n){return this.x/=n.x,this.y/=n.y,this.z/=n.z,this}divideScalar(n){return this.multiplyScalar(1/n)}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this.z=Math.min(this.z,n.z),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this.z=Math.max(this.z,n.z),this}clamp(n,a){return this.x=At(this.x,n.x,a.x),this.y=At(this.y,n.y,a.y),this.z=At(this.z,n.z,a.z),this}clampScalar(n,a){return this.x=At(this.x,n,a),this.y=At(this.y,n,a),this.z=At(this.z,n,a),this}clampLength(n,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(At(s,n,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(n){return this.x*n.x+this.y*n.y+this.z*n.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this.z+=(n.z-this.z)*a,this}lerpVectors(n,a,s){return this.x=n.x+(a.x-n.x)*s,this.y=n.y+(a.y-n.y)*s,this.z=n.z+(a.z-n.z)*s,this}cross(n){return this.crossVectors(this,n)}crossVectors(n,a){const s=n.x,c=n.y,f=n.z,d=a.x,h=a.y,g=a.z;return this.x=c*g-f*h,this.y=f*d-s*g,this.z=s*h-c*d,this}projectOnVector(n){const a=n.lengthSq();if(a===0)return this.set(0,0,0);const s=n.dot(this)/a;return this.copy(n).multiplyScalar(s)}projectOnPlane(n){return ah.copy(this).projectOnVector(n),this.sub(ah)}reflect(n){return this.sub(ah.copy(n).multiplyScalar(2*this.dot(n)))}angleTo(n){const a=Math.sqrt(this.lengthSq()*n.lengthSq());if(a===0)return Math.PI/2;const s=this.dot(n)/a;return Math.acos(At(s,-1,1))}distanceTo(n){return Math.sqrt(this.distanceToSquared(n))}distanceToSquared(n){const a=this.x-n.x,s=this.y-n.y,c=this.z-n.z;return a*a+s*s+c*c}manhattanDistanceTo(n){return Math.abs(this.x-n.x)+Math.abs(this.y-n.y)+Math.abs(this.z-n.z)}setFromSpherical(n){return this.setFromSphericalCoords(n.radius,n.phi,n.theta)}setFromSphericalCoords(n,a,s){const c=Math.sin(a)*n;return this.x=c*Math.sin(s),this.y=Math.cos(a)*n,this.z=c*Math.cos(s),this}setFromCylindrical(n){return this.setFromCylindricalCoords(n.radius,n.theta,n.y)}setFromCylindricalCoords(n,a,s){return this.x=n*Math.sin(a),this.y=s,this.z=n*Math.cos(a),this}setFromMatrixPosition(n){const a=n.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this}setFromMatrixScale(n){const a=this.setFromMatrixColumn(n,0).length(),s=this.setFromMatrixColumn(n,1).length(),c=this.setFromMatrixColumn(n,2).length();return this.x=a,this.y=s,this.z=c,this}setFromMatrixColumn(n,a){return this.fromArray(n.elements,a*4)}setFromMatrix3Column(n,a){return this.fromArray(n.elements,a*3)}setFromEuler(n){return this.x=n._x,this.y=n._y,this.z=n._z,this}setFromColor(n){return this.x=n.r,this.y=n.g,this.z=n.b,this}equals(n){return n.x===this.x&&n.y===this.y&&n.z===this.z}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this.z=n[a+2],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n[a+2]=this.z,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this.z=n.getZ(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const n=Math.random()*Math.PI*2,a=Math.random()*2-1,s=Math.sqrt(1-a*a);return this.x=s*Math.cos(n),this.y=a,this.z=s*Math.sin(n),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ah=new le,i_=new dl;class mt{constructor(n,a,s,c,f,d,h,g,x){mt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],n!==void 0&&this.set(n,a,s,c,f,d,h,g,x)}set(n,a,s,c,f,d,h,g,x){const v=this.elements;return v[0]=n,v[1]=c,v[2]=h,v[3]=a,v[4]=f,v[5]=g,v[6]=s,v[7]=d,v[8]=x,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(n){const a=this.elements,s=n.elements;return a[0]=s[0],a[1]=s[1],a[2]=s[2],a[3]=s[3],a[4]=s[4],a[5]=s[5],a[6]=s[6],a[7]=s[7],a[8]=s[8],this}extractBasis(n,a,s){return n.setFromMatrix3Column(this,0),a.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(n){const a=n.elements;return this.set(a[0],a[4],a[8],a[1],a[5],a[9],a[2],a[6],a[10]),this}multiply(n){return this.multiplyMatrices(this,n)}premultiply(n){return this.multiplyMatrices(n,this)}multiplyMatrices(n,a){const s=n.elements,c=a.elements,f=this.elements,d=s[0],h=s[3],g=s[6],x=s[1],v=s[4],p=s[7],_=s[2],b=s[5],A=s[8],w=c[0],y=c[3],S=c[6],D=c[1],U=c[4],O=c[7],G=c[2],z=c[5],I=c[8];return f[0]=d*w+h*D+g*G,f[3]=d*y+h*U+g*z,f[6]=d*S+h*O+g*I,f[1]=x*w+v*D+p*G,f[4]=x*y+v*U+p*z,f[7]=x*S+v*O+p*I,f[2]=_*w+b*D+A*G,f[5]=_*y+b*U+A*z,f[8]=_*S+b*O+A*I,this}multiplyScalar(n){const a=this.elements;return a[0]*=n,a[3]*=n,a[6]*=n,a[1]*=n,a[4]*=n,a[7]*=n,a[2]*=n,a[5]*=n,a[8]*=n,this}determinant(){const n=this.elements,a=n[0],s=n[1],c=n[2],f=n[3],d=n[4],h=n[5],g=n[6],x=n[7],v=n[8];return a*d*v-a*h*x-s*f*v+s*h*g+c*f*x-c*d*g}invert(){const n=this.elements,a=n[0],s=n[1],c=n[2],f=n[3],d=n[4],h=n[5],g=n[6],x=n[7],v=n[8],p=v*d-h*x,_=h*g-v*f,b=x*f-d*g,A=a*p+s*_+c*b;if(A===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/A;return n[0]=p*w,n[1]=(c*x-v*s)*w,n[2]=(h*s-c*d)*w,n[3]=_*w,n[4]=(v*a-c*g)*w,n[5]=(c*f-h*a)*w,n[6]=b*w,n[7]=(s*g-x*a)*w,n[8]=(d*a-s*f)*w,this}transpose(){let n;const a=this.elements;return n=a[1],a[1]=a[3],a[3]=n,n=a[2],a[2]=a[6],a[6]=n,n=a[5],a[5]=a[7],a[7]=n,this}getNormalMatrix(n){return this.setFromMatrix4(n).invert().transpose()}transposeIntoArray(n){const a=this.elements;return n[0]=a[0],n[1]=a[3],n[2]=a[6],n[3]=a[1],n[4]=a[4],n[5]=a[7],n[6]=a[2],n[7]=a[5],n[8]=a[8],this}setUvTransform(n,a,s,c,f,d,h){const g=Math.cos(f),x=Math.sin(f);return this.set(s*g,s*x,-s*(g*d+x*h)+d+n,-c*x,c*g,-c*(-x*d+g*h)+h+a,0,0,1),this}scale(n,a){return this.premultiply(rh.makeScale(n,a)),this}rotate(n){return this.premultiply(rh.makeRotation(-n)),this}translate(n,a){return this.premultiply(rh.makeTranslation(n,a)),this}makeTranslation(n,a){return n.isVector2?this.set(1,0,n.x,0,1,n.y,0,0,1):this.set(1,0,n,0,1,a,0,0,1),this}makeRotation(n){const a=Math.cos(n),s=Math.sin(n);return this.set(a,-s,0,s,a,0,0,0,1),this}makeScale(n,a){return this.set(n,0,0,0,a,0,0,0,1),this}equals(n){const a=this.elements,s=n.elements;for(let c=0;c<9;c++)if(a[c]!==s[c])return!1;return!0}fromArray(n,a=0){for(let s=0;s<9;s++)this.elements[s]=n[s+a];return this}toArray(n=[],a=0){const s=this.elements;return n[a]=s[0],n[a+1]=s[1],n[a+2]=s[2],n[a+3]=s[3],n[a+4]=s[4],n[a+5]=s[5],n[a+6]=s[6],n[a+7]=s[7],n[a+8]=s[8],n}clone(){return new this.constructor().fromArray(this.elements)}}const rh=new mt,a_=new mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),r_=new mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lM(){const o={enabled:!0,workingColorSpace:Js,spaces:{},convert:function(c,f,d){return this.enabled===!1||f===d||!f||!d||(this.spaces[f].transfer===jt&&(c.r=Ea(c.r),c.g=Ea(c.g),c.b=Ea(c.b)),this.spaces[f].primaries!==this.spaces[d].primaries&&(c.applyMatrix3(this.spaces[f].toXYZ),c.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===jt&&(c.r=Ws(c.r),c.g=Ws(c.g),c.b=Ws(c.b))),c},workingToColorSpace:function(c,f){return this.convert(c,this.workingColorSpace,f)},colorSpaceToWorking:function(c,f){return this.convert(c,f,this.workingColorSpace)},getPrimaries:function(c){return this.spaces[c].primaries},getTransfer:function(c){return c===lr?pu:this.spaces[c].transfer},getToneMappingMode:function(c){return this.spaces[c].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(c,f=this.workingColorSpace){return c.fromArray(this.spaces[f].luminanceCoefficients)},define:function(c){Object.assign(this.spaces,c)},_getMatrix:function(c,f,d){return c.copy(this.spaces[f].toXYZ).multiply(this.spaces[d].fromXYZ)},_getDrawingBufferColorSpace:function(c){return this.spaces[c].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(c=this.workingColorSpace){return this.spaces[c].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(c,f){return ul("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(c,f)},toWorkingColorSpace:function(c,f){return ul("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(c,f)}},n=[.64,.33,.3,.6,.15,.06],a=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[Js]:{primaries:n,whitePoint:s,transfer:pu,toXYZ:a_,fromXYZ:r_,luminanceCoefficients:a,workingColorSpaceConfig:{unpackColorSpace:vi},outputColorSpaceConfig:{drawingBufferColorSpace:vi}},[vi]:{primaries:n,whitePoint:s,transfer:jt,toXYZ:a_,fromXYZ:r_,luminanceCoefficients:a,outputColorSpaceConfig:{drawingBufferColorSpace:vi}}}),o}const Ot=lM();function Ea(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function Ws(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Os;class cM{static getDataURL(n,a="image/png"){if(/^data:/i.test(n.src)||typeof HTMLCanvasElement>"u")return n.src;let s;if(n instanceof HTMLCanvasElement)s=n;else{Os===void 0&&(Os=xu("canvas")),Os.width=n.width,Os.height=n.height;const c=Os.getContext("2d");n instanceof ImageData?c.putImageData(n,0,0):c.drawImage(n,0,0,n.width,n.height),s=Os}return s.toDataURL(a)}static sRGBToLinear(n){if(typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap){const a=xu("canvas");a.width=n.width,a.height=n.height;const s=a.getContext("2d");s.drawImage(n,0,0,n.width,n.height);const c=s.getImageData(0,0,n.width,n.height),f=c.data;for(let d=0;d<f.length;d++)f[d]=Ea(f[d]/255)*255;return s.putImageData(c,0,0),a}else if(n.data){const a=n.data.slice(0);for(let s=0;s<a.length;s++)a instanceof Uint8Array||a instanceof Uint8ClampedArray?a[s]=Math.floor(Ea(a[s]/255)*255):a[s]=Ea(a[s]);return{data:a,width:n.width,height:n.height}}else return pt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),n}}let uM=0;class Dp{constructor(n=null){this.isSource=!0,Object.defineProperty(this,"id",{value:uM++}),this.uuid=fl(),this.data=n,this.dataReady=!0,this.version=0}getSize(n){const a=this.data;return typeof HTMLVideoElement<"u"&&a instanceof HTMLVideoElement?n.set(a.videoWidth,a.videoHeight,0):a instanceof VideoFrame?n.set(a.displayHeight,a.displayWidth,0):a!==null?n.set(a.width,a.height,a.depth||0):n.set(0,0,0),n}set needsUpdate(n){n===!0&&this.version++}toJSON(n){const a=n===void 0||typeof n=="string";if(!a&&n.images[this.uuid]!==void 0)return n.images[this.uuid];const s={uuid:this.uuid,url:""},c=this.data;if(c!==null){let f;if(Array.isArray(c)){f=[];for(let d=0,h=c.length;d<h;d++)c[d].isDataTexture?f.push(sh(c[d].image)):f.push(sh(c[d]))}else f=sh(c);s.url=f}return a||(n.images[this.uuid]=s),s}}function sh(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?cM.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(pt("Texture: Unable to serialize Texture."),{})}let fM=0;const oh=new le;class Gn extends to{constructor(n=Gn.DEFAULT_IMAGE,a=Gn.DEFAULT_MAPPING,s=ya,c=ya,f=yi,d=jr,h=Ui,g=Ta,x=Gn.DEFAULT_ANISOTROPY,v=lr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fM++}),this.uuid=fl(),this.name="",this.source=new Dp(n),this.mipmaps=[],this.mapping=a,this.channel=0,this.wrapS=s,this.wrapT=c,this.magFilter=f,this.minFilter=d,this.anisotropy=x,this.format=h,this.internalFormat=null,this.type=g,this.offset=new Ut(0,0),this.repeat=new Ut(1,1),this.center=new Ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new mt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(n&&n.depth&&n.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(oh).x}get height(){return this.source.getSize(oh).y}get depth(){return this.source.getSize(oh).z}get image(){return this.source.data}set image(n=null){this.source.data=n}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(n,a){this.updateRanges.push({start:n,count:a})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(n){return this.name=n.name,this.source=n.source,this.mipmaps=n.mipmaps.slice(0),this.mapping=n.mapping,this.channel=n.channel,this.wrapS=n.wrapS,this.wrapT=n.wrapT,this.magFilter=n.magFilter,this.minFilter=n.minFilter,this.anisotropy=n.anisotropy,this.format=n.format,this.internalFormat=n.internalFormat,this.type=n.type,this.offset.copy(n.offset),this.repeat.copy(n.repeat),this.center.copy(n.center),this.rotation=n.rotation,this.matrixAutoUpdate=n.matrixAutoUpdate,this.matrix.copy(n.matrix),this.generateMipmaps=n.generateMipmaps,this.premultiplyAlpha=n.premultiplyAlpha,this.flipY=n.flipY,this.unpackAlignment=n.unpackAlignment,this.colorSpace=n.colorSpace,this.renderTarget=n.renderTarget,this.isRenderTargetTexture=n.isRenderTargetTexture,this.isArrayTexture=n.isArrayTexture,this.userData=JSON.parse(JSON.stringify(n.userData)),this.needsUpdate=!0,this}setValues(n){for(const a in n){const s=n[a];if(s===void 0){pt(`Texture.setValues(): parameter '${a}' has value of undefined.`);continue}const c=this[a];if(c===void 0){pt(`Texture.setValues(): property '${a}' does not exist.`);continue}c&&s&&c.isVector2&&s.isVector2||c&&s&&c.isVector3&&s.isVector3||c&&s&&c.isMatrix3&&s.isMatrix3?c.copy(s):this[a]=s}}toJSON(n){const a=n===void 0||typeof n=="string";if(!a&&n.textures[this.uuid]!==void 0)return n.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(n).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),a||(n.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(n){if(this.mapping!==K_)return n;if(n.applyMatrix3(this.matrix),n.x<0||n.x>1)switch(this.wrapS){case Vh:n.x=n.x-Math.floor(n.x);break;case ya:n.x=n.x<0?0:1;break;case kh:Math.abs(Math.floor(n.x)%2)===1?n.x=Math.ceil(n.x)-n.x:n.x=n.x-Math.floor(n.x);break}if(n.y<0||n.y>1)switch(this.wrapT){case Vh:n.y=n.y-Math.floor(n.y);break;case ya:n.y=n.y<0?0:1;break;case kh:Math.abs(Math.floor(n.y)%2)===1?n.y=Math.ceil(n.y)-n.y:n.y=n.y-Math.floor(n.y);break}return this.flipY&&(n.y=1-n.y),n}set needsUpdate(n){n===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(n){n===!0&&this.pmremVersion++}}Gn.DEFAULT_IMAGE=null;Gn.DEFAULT_MAPPING=K_;Gn.DEFAULT_ANISOTROPY=1;class on{constructor(n=0,a=0,s=0,c=1){on.prototype.isVector4=!0,this.x=n,this.y=a,this.z=s,this.w=c}get width(){return this.z}set width(n){this.z=n}get height(){return this.w}set height(n){this.w=n}set(n,a,s,c){return this.x=n,this.y=a,this.z=s,this.w=c,this}setScalar(n){return this.x=n,this.y=n,this.z=n,this.w=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setZ(n){return this.z=n,this}setW(n){return this.w=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;case 3:this.w=a;break;default:throw new Error("index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(n){return this.x=n.x,this.y=n.y,this.z=n.z,this.w=n.w!==void 0?n.w:1,this}add(n){return this.x+=n.x,this.y+=n.y,this.z+=n.z,this.w+=n.w,this}addScalar(n){return this.x+=n,this.y+=n,this.z+=n,this.w+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this.z=n.z+a.z,this.w=n.w+a.w,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this.z+=n.z*a,this.w+=n.w*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this.z-=n.z,this.w-=n.w,this}subScalar(n){return this.x-=n,this.y-=n,this.z-=n,this.w-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this.z=n.z-a.z,this.w=n.w-a.w,this}multiply(n){return this.x*=n.x,this.y*=n.y,this.z*=n.z,this.w*=n.w,this}multiplyScalar(n){return this.x*=n,this.y*=n,this.z*=n,this.w*=n,this}applyMatrix4(n){const a=this.x,s=this.y,c=this.z,f=this.w,d=n.elements;return this.x=d[0]*a+d[4]*s+d[8]*c+d[12]*f,this.y=d[1]*a+d[5]*s+d[9]*c+d[13]*f,this.z=d[2]*a+d[6]*s+d[10]*c+d[14]*f,this.w=d[3]*a+d[7]*s+d[11]*c+d[15]*f,this}divide(n){return this.x/=n.x,this.y/=n.y,this.z/=n.z,this.w/=n.w,this}divideScalar(n){return this.multiplyScalar(1/n)}setAxisAngleFromQuaternion(n){this.w=2*Math.acos(n.w);const a=Math.sqrt(1-n.w*n.w);return a<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=n.x/a,this.y=n.y/a,this.z=n.z/a),this}setAxisAngleFromRotationMatrix(n){let a,s,c,f;const g=n.elements,x=g[0],v=g[4],p=g[8],_=g[1],b=g[5],A=g[9],w=g[2],y=g[6],S=g[10];if(Math.abs(v-_)<.01&&Math.abs(p-w)<.01&&Math.abs(A-y)<.01){if(Math.abs(v+_)<.1&&Math.abs(p+w)<.1&&Math.abs(A+y)<.1&&Math.abs(x+b+S-3)<.1)return this.set(1,0,0,0),this;a=Math.PI;const U=(x+1)/2,O=(b+1)/2,G=(S+1)/2,z=(v+_)/4,I=(p+w)/4,j=(A+y)/4;return U>O&&U>G?U<.01?(s=0,c=.707106781,f=.707106781):(s=Math.sqrt(U),c=z/s,f=I/s):O>G?O<.01?(s=.707106781,c=0,f=.707106781):(c=Math.sqrt(O),s=z/c,f=j/c):G<.01?(s=.707106781,c=.707106781,f=0):(f=Math.sqrt(G),s=I/f,c=j/f),this.set(s,c,f,a),this}let D=Math.sqrt((y-A)*(y-A)+(p-w)*(p-w)+(_-v)*(_-v));return Math.abs(D)<.001&&(D=1),this.x=(y-A)/D,this.y=(p-w)/D,this.z=(_-v)/D,this.w=Math.acos((x+b+S-1)/2),this}setFromMatrixPosition(n){const a=n.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this.w=a[15],this}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this.z=Math.min(this.z,n.z),this.w=Math.min(this.w,n.w),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this.z=Math.max(this.z,n.z),this.w=Math.max(this.w,n.w),this}clamp(n,a){return this.x=At(this.x,n.x,a.x),this.y=At(this.y,n.y,a.y),this.z=At(this.z,n.z,a.z),this.w=At(this.w,n.w,a.w),this}clampScalar(n,a){return this.x=At(this.x,n,a),this.y=At(this.y,n,a),this.z=At(this.z,n,a),this.w=At(this.w,n,a),this}clampLength(n,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(At(s,n,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(n){return this.x*n.x+this.y*n.y+this.z*n.z+this.w*n.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this.z+=(n.z-this.z)*a,this.w+=(n.w-this.w)*a,this}lerpVectors(n,a,s){return this.x=n.x+(a.x-n.x)*s,this.y=n.y+(a.y-n.y)*s,this.z=n.z+(a.z-n.z)*s,this.w=n.w+(a.w-n.w)*s,this}equals(n){return n.x===this.x&&n.y===this.y&&n.z===this.z&&n.w===this.w}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this.z=n[a+2],this.w=n[a+3],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n[a+2]=this.z,n[a+3]=this.w,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this.z=n.getZ(a),this.w=n.getW(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class dM extends to{constructor(n=1,a=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},s),this.isRenderTarget=!0,this.width=n,this.height=a,this.depth=s.depth,this.scissor=new on(0,0,n,a),this.scissorTest=!1,this.viewport=new on(0,0,n,a);const c={width:n,height:a,depth:s.depth},f=new Gn(c);this.textures=[];const d=s.count;for(let h=0;h<d;h++)this.textures[h]=f.clone(),this.textures[h].isRenderTargetTexture=!0,this.textures[h].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview}_setTextureOptions(n={}){const a={minFilter:yi,generateMipmaps:!1,flipY:!1,internalFormat:null};n.mapping!==void 0&&(a.mapping=n.mapping),n.wrapS!==void 0&&(a.wrapS=n.wrapS),n.wrapT!==void 0&&(a.wrapT=n.wrapT),n.wrapR!==void 0&&(a.wrapR=n.wrapR),n.magFilter!==void 0&&(a.magFilter=n.magFilter),n.minFilter!==void 0&&(a.minFilter=n.minFilter),n.format!==void 0&&(a.format=n.format),n.type!==void 0&&(a.type=n.type),n.anisotropy!==void 0&&(a.anisotropy=n.anisotropy),n.colorSpace!==void 0&&(a.colorSpace=n.colorSpace),n.flipY!==void 0&&(a.flipY=n.flipY),n.generateMipmaps!==void 0&&(a.generateMipmaps=n.generateMipmaps),n.internalFormat!==void 0&&(a.internalFormat=n.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(a)}get texture(){return this.textures[0]}set texture(n){this.textures[0]=n}set depthTexture(n){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),n!==null&&(n.renderTarget=this),this._depthTexture=n}get depthTexture(){return this._depthTexture}setSize(n,a,s=1){if(this.width!==n||this.height!==a||this.depth!==s){this.width=n,this.height=a,this.depth=s;for(let c=0,f=this.textures.length;c<f;c++)this.textures[c].image.width=n,this.textures[c].image.height=a,this.textures[c].image.depth=s,this.textures[c].isData3DTexture!==!0&&(this.textures[c].isArrayTexture=this.textures[c].image.depth>1);this.dispose()}this.viewport.set(0,0,n,a),this.scissor.set(0,0,n,a)}clone(){return new this.constructor().copy(this)}copy(n){this.width=n.width,this.height=n.height,this.depth=n.depth,this.scissor.copy(n.scissor),this.scissorTest=n.scissorTest,this.viewport.copy(n.viewport),this.textures.length=0;for(let a=0,s=n.textures.length;a<s;a++){this.textures[a]=n.textures[a].clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;const c=Object.assign({},n.textures[a].image);this.textures[a].source=new Dp(c)}return this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,n.depthTexture!==null&&(this.depthTexture=n.depthTexture.clone()),this.samples=n.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Yr extends dM{constructor(n=1,a=1,s={}){super(n,a,s),this.isWebGLRenderTarget=!0}}class ov extends Gn{constructor(n=null,a=1,s=1,c=1){super(null),this.isDataArrayTexture=!0,this.image={data:n,width:a,height:s,depth:c},this.magFilter=oi,this.minFilter=oi,this.wrapR=ya,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(n){this.layerUpdates.add(n)}clearLayerUpdates(){this.layerUpdates.clear()}}class hM extends Gn{constructor(n=null,a=1,s=1,c=1){super(null),this.isData3DTexture=!0,this.image={data:n,width:a,height:s,depth:c},this.magFilter=oi,this.minFilter=oi,this.wrapR=ya,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class hl{constructor(n=new le(1/0,1/0,1/0),a=new le(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=n,this.max=a}set(n,a){return this.min.copy(n),this.max.copy(a),this}setFromArray(n){this.makeEmpty();for(let a=0,s=n.length;a<s;a+=3)this.expandByPoint(Ci.fromArray(n,a));return this}setFromBufferAttribute(n){this.makeEmpty();for(let a=0,s=n.count;a<s;a++)this.expandByPoint(Ci.fromBufferAttribute(n,a));return this}setFromPoints(n){this.makeEmpty();for(let a=0,s=n.length;a<s;a++)this.expandByPoint(n[a]);return this}setFromCenterAndSize(n,a){const s=Ci.copy(a).multiplyScalar(.5);return this.min.copy(n).sub(s),this.max.copy(n).add(s),this}setFromObject(n,a=!1){return this.makeEmpty(),this.expandByObject(n,a)}clone(){return new this.constructor().copy(this)}copy(n){return this.min.copy(n.min),this.max.copy(n.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(n){return this.isEmpty()?n.set(0,0,0):n.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(n){return this.isEmpty()?n.set(0,0,0):n.subVectors(this.max,this.min)}expandByPoint(n){return this.min.min(n),this.max.max(n),this}expandByVector(n){return this.min.sub(n),this.max.add(n),this}expandByScalar(n){return this.min.addScalar(-n),this.max.addScalar(n),this}expandByObject(n,a=!1){n.updateWorldMatrix(!1,!1);const s=n.geometry;if(s!==void 0){const f=s.getAttribute("position");if(a===!0&&f!==void 0&&n.isInstancedMesh!==!0)for(let d=0,h=f.count;d<h;d++)n.isMesh===!0?n.getVertexPosition(d,Ci):Ci.fromBufferAttribute(f,d),Ci.applyMatrix4(n.matrixWorld),this.expandByPoint(Ci);else n.boundingBox!==void 0?(n.boundingBox===null&&n.computeBoundingBox(),Vc.copy(n.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Vc.copy(s.boundingBox)),Vc.applyMatrix4(n.matrixWorld),this.union(Vc)}const c=n.children;for(let f=0,d=c.length;f<d;f++)this.expandByObject(c[f],a);return this}containsPoint(n){return n.x>=this.min.x&&n.x<=this.max.x&&n.y>=this.min.y&&n.y<=this.max.y&&n.z>=this.min.z&&n.z<=this.max.z}containsBox(n){return this.min.x<=n.min.x&&n.max.x<=this.max.x&&this.min.y<=n.min.y&&n.max.y<=this.max.y&&this.min.z<=n.min.z&&n.max.z<=this.max.z}getParameter(n,a){return a.set((n.x-this.min.x)/(this.max.x-this.min.x),(n.y-this.min.y)/(this.max.y-this.min.y),(n.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(n){return n.max.x>=this.min.x&&n.min.x<=this.max.x&&n.max.y>=this.min.y&&n.min.y<=this.max.y&&n.max.z>=this.min.z&&n.min.z<=this.max.z}intersectsSphere(n){return this.clampPoint(n.center,Ci),Ci.distanceToSquared(n.center)<=n.radius*n.radius}intersectsPlane(n){let a,s;return n.normal.x>0?(a=n.normal.x*this.min.x,s=n.normal.x*this.max.x):(a=n.normal.x*this.max.x,s=n.normal.x*this.min.x),n.normal.y>0?(a+=n.normal.y*this.min.y,s+=n.normal.y*this.max.y):(a+=n.normal.y*this.max.y,s+=n.normal.y*this.min.y),n.normal.z>0?(a+=n.normal.z*this.min.z,s+=n.normal.z*this.max.z):(a+=n.normal.z*this.max.z,s+=n.normal.z*this.min.z),a<=-n.constant&&s>=-n.constant}intersectsTriangle(n){if(this.isEmpty())return!1;this.getCenter($o),kc.subVectors(this.max,$o),zs.subVectors(n.a,$o),Ps.subVectors(n.b,$o),Is.subVectors(n.c,$o),nr.subVectors(Ps,zs),ir.subVectors(Is,Ps),Pr.subVectors(zs,Is);let a=[0,-nr.z,nr.y,0,-ir.z,ir.y,0,-Pr.z,Pr.y,nr.z,0,-nr.x,ir.z,0,-ir.x,Pr.z,0,-Pr.x,-nr.y,nr.x,0,-ir.y,ir.x,0,-Pr.y,Pr.x,0];return!lh(a,zs,Ps,Is,kc)||(a=[1,0,0,0,1,0,0,0,1],!lh(a,zs,Ps,Is,kc))?!1:(Xc.crossVectors(nr,ir),a=[Xc.x,Xc.y,Xc.z],lh(a,zs,Ps,Is,kc))}clampPoint(n,a){return a.copy(n).clamp(this.min,this.max)}distanceToPoint(n){return this.clampPoint(n,Ci).distanceTo(n)}getBoundingSphere(n){return this.isEmpty()?n.makeEmpty():(this.getCenter(n.center),n.radius=this.getSize(Ci).length()*.5),n}intersect(n){return this.min.max(n.min),this.max.min(n.max),this.isEmpty()&&this.makeEmpty(),this}union(n){return this.min.min(n.min),this.max.max(n.max),this}applyMatrix4(n){return this.isEmpty()?this:(ha[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(n),ha[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(n),ha[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(n),ha[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(n),ha[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(n),ha[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(n),ha[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(n),ha[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(n),this.setFromPoints(ha),this)}translate(n){return this.min.add(n),this.max.add(n),this}equals(n){return n.min.equals(this.min)&&n.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(n){return this.min.fromArray(n.min),this.max.fromArray(n.max),this}}const ha=[new le,new le,new le,new le,new le,new le,new le,new le],Ci=new le,Vc=new hl,zs=new le,Ps=new le,Is=new le,nr=new le,ir=new le,Pr=new le,$o=new le,kc=new le,Xc=new le,Ir=new le;function lh(o,n,a,s,c){for(let f=0,d=o.length-3;f<=d;f+=3){Ir.fromArray(o,f);const h=c.x*Math.abs(Ir.x)+c.y*Math.abs(Ir.y)+c.z*Math.abs(Ir.z),g=n.dot(Ir),x=a.dot(Ir),v=s.dot(Ir);if(Math.max(-Math.max(g,x,v),Math.min(g,x,v))>h)return!1}return!0}const pM=new hl,el=new le,ch=new le;class vu{constructor(n=new le,a=-1){this.isSphere=!0,this.center=n,this.radius=a}set(n,a){return this.center.copy(n),this.radius=a,this}setFromPoints(n,a){const s=this.center;a!==void 0?s.copy(a):pM.setFromPoints(n).getCenter(s);let c=0;for(let f=0,d=n.length;f<d;f++)c=Math.max(c,s.distanceToSquared(n[f]));return this.radius=Math.sqrt(c),this}copy(n){return this.center.copy(n.center),this.radius=n.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(n){return n.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(n){return n.distanceTo(this.center)-this.radius}intersectsSphere(n){const a=this.radius+n.radius;return n.center.distanceToSquared(this.center)<=a*a}intersectsBox(n){return n.intersectsSphere(this)}intersectsPlane(n){return Math.abs(n.distanceToPoint(this.center))<=this.radius}clampPoint(n,a){const s=this.center.distanceToSquared(n);return a.copy(n),s>this.radius*this.radius&&(a.sub(this.center).normalize(),a.multiplyScalar(this.radius).add(this.center)),a}getBoundingBox(n){return this.isEmpty()?(n.makeEmpty(),n):(n.set(this.center,this.center),n.expandByScalar(this.radius),n)}applyMatrix4(n){return this.center.applyMatrix4(n),this.radius=this.radius*n.getMaxScaleOnAxis(),this}translate(n){return this.center.add(n),this}expandByPoint(n){if(this.isEmpty())return this.center.copy(n),this.radius=0,this;el.subVectors(n,this.center);const a=el.lengthSq();if(a>this.radius*this.radius){const s=Math.sqrt(a),c=(s-this.radius)*.5;this.center.addScaledVector(el,c/s),this.radius+=c}return this}union(n){return n.isEmpty()?this:this.isEmpty()?(this.copy(n),this):(this.center.equals(n.center)===!0?this.radius=Math.max(this.radius,n.radius):(ch.subVectors(n.center,this.center).setLength(n.radius),this.expandByPoint(el.copy(n.center).add(ch)),this.expandByPoint(el.copy(n.center).sub(ch))),this)}equals(n){return n.center.equals(this.center)&&n.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(n){return this.radius=n.radius,this.center.fromArray(n.center),this}}const pa=new le,uh=new le,jc=new le,ar=new le,fh=new le,qc=new le,dh=new le;class lv{constructor(n=new le,a=new le(0,0,-1)){this.origin=n,this.direction=a}set(n,a){return this.origin.copy(n),this.direction.copy(a),this}copy(n){return this.origin.copy(n.origin),this.direction.copy(n.direction),this}at(n,a){return a.copy(this.origin).addScaledVector(this.direction,n)}lookAt(n){return this.direction.copy(n).sub(this.origin).normalize(),this}recast(n){return this.origin.copy(this.at(n,pa)),this}closestPointToPoint(n,a){a.subVectors(n,this.origin);const s=a.dot(this.direction);return s<0?a.copy(this.origin):a.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(n){return Math.sqrt(this.distanceSqToPoint(n))}distanceSqToPoint(n){const a=pa.subVectors(n,this.origin).dot(this.direction);return a<0?this.origin.distanceToSquared(n):(pa.copy(this.origin).addScaledVector(this.direction,a),pa.distanceToSquared(n))}distanceSqToSegment(n,a,s,c){uh.copy(n).add(a).multiplyScalar(.5),jc.copy(a).sub(n).normalize(),ar.copy(this.origin).sub(uh);const f=n.distanceTo(a)*.5,d=-this.direction.dot(jc),h=ar.dot(this.direction),g=-ar.dot(jc),x=ar.lengthSq(),v=Math.abs(1-d*d);let p,_,b,A;if(v>0)if(p=d*g-h,_=d*h-g,A=f*v,p>=0)if(_>=-A)if(_<=A){const w=1/v;p*=w,_*=w,b=p*(p+d*_+2*h)+_*(d*p+_+2*g)+x}else _=f,p=Math.max(0,-(d*_+h)),b=-p*p+_*(_+2*g)+x;else _=-f,p=Math.max(0,-(d*_+h)),b=-p*p+_*(_+2*g)+x;else _<=-A?(p=Math.max(0,-(-d*f+h)),_=p>0?-f:Math.min(Math.max(-f,-g),f),b=-p*p+_*(_+2*g)+x):_<=A?(p=0,_=Math.min(Math.max(-f,-g),f),b=_*(_+2*g)+x):(p=Math.max(0,-(d*f+h)),_=p>0?f:Math.min(Math.max(-f,-g),f),b=-p*p+_*(_+2*g)+x);else _=d>0?-f:f,p=Math.max(0,-(d*_+h)),b=-p*p+_*(_+2*g)+x;return s&&s.copy(this.origin).addScaledVector(this.direction,p),c&&c.copy(uh).addScaledVector(jc,_),b}intersectSphere(n,a){pa.subVectors(n.center,this.origin);const s=pa.dot(this.direction),c=pa.dot(pa)-s*s,f=n.radius*n.radius;if(c>f)return null;const d=Math.sqrt(f-c),h=s-d,g=s+d;return g<0?null:h<0?this.at(g,a):this.at(h,a)}intersectsSphere(n){return n.radius<0?!1:this.distanceSqToPoint(n.center)<=n.radius*n.radius}distanceToPlane(n){const a=n.normal.dot(this.direction);if(a===0)return n.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(n.normal)+n.constant)/a;return s>=0?s:null}intersectPlane(n,a){const s=this.distanceToPlane(n);return s===null?null:this.at(s,a)}intersectsPlane(n){const a=n.distanceToPoint(this.origin);return a===0||n.normal.dot(this.direction)*a<0}intersectBox(n,a){let s,c,f,d,h,g;const x=1/this.direction.x,v=1/this.direction.y,p=1/this.direction.z,_=this.origin;return x>=0?(s=(n.min.x-_.x)*x,c=(n.max.x-_.x)*x):(s=(n.max.x-_.x)*x,c=(n.min.x-_.x)*x),v>=0?(f=(n.min.y-_.y)*v,d=(n.max.y-_.y)*v):(f=(n.max.y-_.y)*v,d=(n.min.y-_.y)*v),s>d||f>c||((f>s||isNaN(s))&&(s=f),(d<c||isNaN(c))&&(c=d),p>=0?(h=(n.min.z-_.z)*p,g=(n.max.z-_.z)*p):(h=(n.max.z-_.z)*p,g=(n.min.z-_.z)*p),s>g||h>c)||((h>s||s!==s)&&(s=h),(g<c||c!==c)&&(c=g),c<0)?null:this.at(s>=0?s:c,a)}intersectsBox(n){return this.intersectBox(n,pa)!==null}intersectTriangle(n,a,s,c,f){fh.subVectors(a,n),qc.subVectors(s,n),dh.crossVectors(fh,qc);let d=this.direction.dot(dh),h;if(d>0){if(c)return null;h=1}else if(d<0)h=-1,d=-d;else return null;ar.subVectors(this.origin,n);const g=h*this.direction.dot(qc.crossVectors(ar,qc));if(g<0)return null;const x=h*this.direction.dot(fh.cross(ar));if(x<0||g+x>d)return null;const v=-h*ar.dot(dh);return v<0?null:this.at(v/d,f)}applyMatrix4(n){return this.origin.applyMatrix4(n),this.direction.transformDirection(n),this}equals(n){return n.origin.equals(this.origin)&&n.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class pn{constructor(n,a,s,c,f,d,h,g,x,v,p,_,b,A,w,y){pn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],n!==void 0&&this.set(n,a,s,c,f,d,h,g,x,v,p,_,b,A,w,y)}set(n,a,s,c,f,d,h,g,x,v,p,_,b,A,w,y){const S=this.elements;return S[0]=n,S[4]=a,S[8]=s,S[12]=c,S[1]=f,S[5]=d,S[9]=h,S[13]=g,S[2]=x,S[6]=v,S[10]=p,S[14]=_,S[3]=b,S[7]=A,S[11]=w,S[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pn().fromArray(this.elements)}copy(n){const a=this.elements,s=n.elements;return a[0]=s[0],a[1]=s[1],a[2]=s[2],a[3]=s[3],a[4]=s[4],a[5]=s[5],a[6]=s[6],a[7]=s[7],a[8]=s[8],a[9]=s[9],a[10]=s[10],a[11]=s[11],a[12]=s[12],a[13]=s[13],a[14]=s[14],a[15]=s[15],this}copyPosition(n){const a=this.elements,s=n.elements;return a[12]=s[12],a[13]=s[13],a[14]=s[14],this}setFromMatrix3(n){const a=n.elements;return this.set(a[0],a[3],a[6],0,a[1],a[4],a[7],0,a[2],a[5],a[8],0,0,0,0,1),this}extractBasis(n,a,s){return n.setFromMatrixColumn(this,0),a.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(n,a,s){return this.set(n.x,a.x,s.x,0,n.y,a.y,s.y,0,n.z,a.z,s.z,0,0,0,0,1),this}extractRotation(n){const a=this.elements,s=n.elements,c=1/Bs.setFromMatrixColumn(n,0).length(),f=1/Bs.setFromMatrixColumn(n,1).length(),d=1/Bs.setFromMatrixColumn(n,2).length();return a[0]=s[0]*c,a[1]=s[1]*c,a[2]=s[2]*c,a[3]=0,a[4]=s[4]*f,a[5]=s[5]*f,a[6]=s[6]*f,a[7]=0,a[8]=s[8]*d,a[9]=s[9]*d,a[10]=s[10]*d,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromEuler(n){const a=this.elements,s=n.x,c=n.y,f=n.z,d=Math.cos(s),h=Math.sin(s),g=Math.cos(c),x=Math.sin(c),v=Math.cos(f),p=Math.sin(f);if(n.order==="XYZ"){const _=d*v,b=d*p,A=h*v,w=h*p;a[0]=g*v,a[4]=-g*p,a[8]=x,a[1]=b+A*x,a[5]=_-w*x,a[9]=-h*g,a[2]=w-_*x,a[6]=A+b*x,a[10]=d*g}else if(n.order==="YXZ"){const _=g*v,b=g*p,A=x*v,w=x*p;a[0]=_+w*h,a[4]=A*h-b,a[8]=d*x,a[1]=d*p,a[5]=d*v,a[9]=-h,a[2]=b*h-A,a[6]=w+_*h,a[10]=d*g}else if(n.order==="ZXY"){const _=g*v,b=g*p,A=x*v,w=x*p;a[0]=_-w*h,a[4]=-d*p,a[8]=A+b*h,a[1]=b+A*h,a[5]=d*v,a[9]=w-_*h,a[2]=-d*x,a[6]=h,a[10]=d*g}else if(n.order==="ZYX"){const _=d*v,b=d*p,A=h*v,w=h*p;a[0]=g*v,a[4]=A*x-b,a[8]=_*x+w,a[1]=g*p,a[5]=w*x+_,a[9]=b*x-A,a[2]=-x,a[6]=h*g,a[10]=d*g}else if(n.order==="YZX"){const _=d*g,b=d*x,A=h*g,w=h*x;a[0]=g*v,a[4]=w-_*p,a[8]=A*p+b,a[1]=p,a[5]=d*v,a[9]=-h*v,a[2]=-x*v,a[6]=b*p+A,a[10]=_-w*p}else if(n.order==="XZY"){const _=d*g,b=d*x,A=h*g,w=h*x;a[0]=g*v,a[4]=-p,a[8]=x*v,a[1]=_*p+w,a[5]=d*v,a[9]=b*p-A,a[2]=A*p-b,a[6]=h*v,a[10]=w*p+_}return a[3]=0,a[7]=0,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromQuaternion(n){return this.compose(mM,n,xM)}lookAt(n,a,s){const c=this.elements;return ri.subVectors(n,a),ri.lengthSq()===0&&(ri.z=1),ri.normalize(),rr.crossVectors(s,ri),rr.lengthSq()===0&&(Math.abs(s.z)===1?ri.x+=1e-4:ri.z+=1e-4,ri.normalize(),rr.crossVectors(s,ri)),rr.normalize(),Yc.crossVectors(ri,rr),c[0]=rr.x,c[4]=Yc.x,c[8]=ri.x,c[1]=rr.y,c[5]=Yc.y,c[9]=ri.y,c[2]=rr.z,c[6]=Yc.z,c[10]=ri.z,this}multiply(n){return this.multiplyMatrices(this,n)}premultiply(n){return this.multiplyMatrices(n,this)}multiplyMatrices(n,a){const s=n.elements,c=a.elements,f=this.elements,d=s[0],h=s[4],g=s[8],x=s[12],v=s[1],p=s[5],_=s[9],b=s[13],A=s[2],w=s[6],y=s[10],S=s[14],D=s[3],U=s[7],O=s[11],G=s[15],z=c[0],I=c[4],j=c[8],N=c[12],C=c[1],k=c[5],ne=c[9],ce=c[13],xe=c[2],fe=c[6],Z=c[10],se=c[14],Q=c[3],_e=c[7],ve=c[11],je=c[15];return f[0]=d*z+h*C+g*xe+x*Q,f[4]=d*I+h*k+g*fe+x*_e,f[8]=d*j+h*ne+g*Z+x*ve,f[12]=d*N+h*ce+g*se+x*je,f[1]=v*z+p*C+_*xe+b*Q,f[5]=v*I+p*k+_*fe+b*_e,f[9]=v*j+p*ne+_*Z+b*ve,f[13]=v*N+p*ce+_*se+b*je,f[2]=A*z+w*C+y*xe+S*Q,f[6]=A*I+w*k+y*fe+S*_e,f[10]=A*j+w*ne+y*Z+S*ve,f[14]=A*N+w*ce+y*se+S*je,f[3]=D*z+U*C+O*xe+G*Q,f[7]=D*I+U*k+O*fe+G*_e,f[11]=D*j+U*ne+O*Z+G*ve,f[15]=D*N+U*ce+O*se+G*je,this}multiplyScalar(n){const a=this.elements;return a[0]*=n,a[4]*=n,a[8]*=n,a[12]*=n,a[1]*=n,a[5]*=n,a[9]*=n,a[13]*=n,a[2]*=n,a[6]*=n,a[10]*=n,a[14]*=n,a[3]*=n,a[7]*=n,a[11]*=n,a[15]*=n,this}determinant(){const n=this.elements,a=n[0],s=n[4],c=n[8],f=n[12],d=n[1],h=n[5],g=n[9],x=n[13],v=n[2],p=n[6],_=n[10],b=n[14],A=n[3],w=n[7],y=n[11],S=n[15];return A*(+f*g*p-c*x*p-f*h*_+s*x*_+c*h*b-s*g*b)+w*(+a*g*b-a*x*_+f*d*_-c*d*b+c*x*v-f*g*v)+y*(+a*x*p-a*h*b-f*d*p+s*d*b+f*h*v-s*x*v)+S*(-c*h*v-a*g*p+a*h*_+c*d*p-s*d*_+s*g*v)}transpose(){const n=this.elements;let a;return a=n[1],n[1]=n[4],n[4]=a,a=n[2],n[2]=n[8],n[8]=a,a=n[6],n[6]=n[9],n[9]=a,a=n[3],n[3]=n[12],n[12]=a,a=n[7],n[7]=n[13],n[13]=a,a=n[11],n[11]=n[14],n[14]=a,this}setPosition(n,a,s){const c=this.elements;return n.isVector3?(c[12]=n.x,c[13]=n.y,c[14]=n.z):(c[12]=n,c[13]=a,c[14]=s),this}invert(){const n=this.elements,a=n[0],s=n[1],c=n[2],f=n[3],d=n[4],h=n[5],g=n[6],x=n[7],v=n[8],p=n[9],_=n[10],b=n[11],A=n[12],w=n[13],y=n[14],S=n[15],D=p*y*x-w*_*x+w*g*b-h*y*b-p*g*S+h*_*S,U=A*_*x-v*y*x-A*g*b+d*y*b+v*g*S-d*_*S,O=v*w*x-A*p*x+A*h*b-d*w*b-v*h*S+d*p*S,G=A*p*g-v*w*g-A*h*_+d*w*_+v*h*y-d*p*y,z=a*D+s*U+c*O+f*G;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/z;return n[0]=D*I,n[1]=(w*_*f-p*y*f-w*c*b+s*y*b+p*c*S-s*_*S)*I,n[2]=(h*y*f-w*g*f+w*c*x-s*y*x-h*c*S+s*g*S)*I,n[3]=(p*g*f-h*_*f-p*c*x+s*_*x+h*c*b-s*g*b)*I,n[4]=U*I,n[5]=(v*y*f-A*_*f+A*c*b-a*y*b-v*c*S+a*_*S)*I,n[6]=(A*g*f-d*y*f-A*c*x+a*y*x+d*c*S-a*g*S)*I,n[7]=(d*_*f-v*g*f+v*c*x-a*_*x-d*c*b+a*g*b)*I,n[8]=O*I,n[9]=(A*p*f-v*w*f-A*s*b+a*w*b+v*s*S-a*p*S)*I,n[10]=(d*w*f-A*h*f+A*s*x-a*w*x-d*s*S+a*h*S)*I,n[11]=(v*h*f-d*p*f-v*s*x+a*p*x+d*s*b-a*h*b)*I,n[12]=G*I,n[13]=(v*w*c-A*p*c+A*s*_-a*w*_-v*s*y+a*p*y)*I,n[14]=(A*h*c-d*w*c-A*s*g+a*w*g+d*s*y-a*h*y)*I,n[15]=(d*p*c-v*h*c+v*s*g-a*p*g-d*s*_+a*h*_)*I,this}scale(n){const a=this.elements,s=n.x,c=n.y,f=n.z;return a[0]*=s,a[4]*=c,a[8]*=f,a[1]*=s,a[5]*=c,a[9]*=f,a[2]*=s,a[6]*=c,a[10]*=f,a[3]*=s,a[7]*=c,a[11]*=f,this}getMaxScaleOnAxis(){const n=this.elements,a=n[0]*n[0]+n[1]*n[1]+n[2]*n[2],s=n[4]*n[4]+n[5]*n[5]+n[6]*n[6],c=n[8]*n[8]+n[9]*n[9]+n[10]*n[10];return Math.sqrt(Math.max(a,s,c))}makeTranslation(n,a,s){return n.isVector3?this.set(1,0,0,n.x,0,1,0,n.y,0,0,1,n.z,0,0,0,1):this.set(1,0,0,n,0,1,0,a,0,0,1,s,0,0,0,1),this}makeRotationX(n){const a=Math.cos(n),s=Math.sin(n);return this.set(1,0,0,0,0,a,-s,0,0,s,a,0,0,0,0,1),this}makeRotationY(n){const a=Math.cos(n),s=Math.sin(n);return this.set(a,0,s,0,0,1,0,0,-s,0,a,0,0,0,0,1),this}makeRotationZ(n){const a=Math.cos(n),s=Math.sin(n);return this.set(a,-s,0,0,s,a,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(n,a){const s=Math.cos(a),c=Math.sin(a),f=1-s,d=n.x,h=n.y,g=n.z,x=f*d,v=f*h;return this.set(x*d+s,x*h-c*g,x*g+c*h,0,x*h+c*g,v*h+s,v*g-c*d,0,x*g-c*h,v*g+c*d,f*g*g+s,0,0,0,0,1),this}makeScale(n,a,s){return this.set(n,0,0,0,0,a,0,0,0,0,s,0,0,0,0,1),this}makeShear(n,a,s,c,f,d){return this.set(1,s,f,0,n,1,d,0,a,c,1,0,0,0,0,1),this}compose(n,a,s){const c=this.elements,f=a._x,d=a._y,h=a._z,g=a._w,x=f+f,v=d+d,p=h+h,_=f*x,b=f*v,A=f*p,w=d*v,y=d*p,S=h*p,D=g*x,U=g*v,O=g*p,G=s.x,z=s.y,I=s.z;return c[0]=(1-(w+S))*G,c[1]=(b+O)*G,c[2]=(A-U)*G,c[3]=0,c[4]=(b-O)*z,c[5]=(1-(_+S))*z,c[6]=(y+D)*z,c[7]=0,c[8]=(A+U)*I,c[9]=(y-D)*I,c[10]=(1-(_+w))*I,c[11]=0,c[12]=n.x,c[13]=n.y,c[14]=n.z,c[15]=1,this}decompose(n,a,s){const c=this.elements;let f=Bs.set(c[0],c[1],c[2]).length();const d=Bs.set(c[4],c[5],c[6]).length(),h=Bs.set(c[8],c[9],c[10]).length();this.determinant()<0&&(f=-f),n.x=c[12],n.y=c[13],n.z=c[14],wi.copy(this);const x=1/f,v=1/d,p=1/h;return wi.elements[0]*=x,wi.elements[1]*=x,wi.elements[2]*=x,wi.elements[4]*=v,wi.elements[5]*=v,wi.elements[6]*=v,wi.elements[8]*=p,wi.elements[9]*=p,wi.elements[10]*=p,a.setFromRotationMatrix(wi),s.x=f,s.y=d,s.z=h,this}makePerspective(n,a,s,c,f,d,h=Wi,g=!1){const x=this.elements,v=2*f/(a-n),p=2*f/(s-c),_=(a+n)/(a-n),b=(s+c)/(s-c);let A,w;if(g)A=f/(d-f),w=d*f/(d-f);else if(h===Wi)A=-(d+f)/(d-f),w=-2*d*f/(d-f);else if(h===mu)A=-d/(d-f),w=-d*f/(d-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return x[0]=v,x[4]=0,x[8]=_,x[12]=0,x[1]=0,x[5]=p,x[9]=b,x[13]=0,x[2]=0,x[6]=0,x[10]=A,x[14]=w,x[3]=0,x[7]=0,x[11]=-1,x[15]=0,this}makeOrthographic(n,a,s,c,f,d,h=Wi,g=!1){const x=this.elements,v=2/(a-n),p=2/(s-c),_=-(a+n)/(a-n),b=-(s+c)/(s-c);let A,w;if(g)A=1/(d-f),w=d/(d-f);else if(h===Wi)A=-2/(d-f),w=-(d+f)/(d-f);else if(h===mu)A=-1/(d-f),w=-f/(d-f);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return x[0]=v,x[4]=0,x[8]=0,x[12]=_,x[1]=0,x[5]=p,x[9]=0,x[13]=b,x[2]=0,x[6]=0,x[10]=A,x[14]=w,x[3]=0,x[7]=0,x[11]=0,x[15]=1,this}equals(n){const a=this.elements,s=n.elements;for(let c=0;c<16;c++)if(a[c]!==s[c])return!1;return!0}fromArray(n,a=0){for(let s=0;s<16;s++)this.elements[s]=n[s+a];return this}toArray(n=[],a=0){const s=this.elements;return n[a]=s[0],n[a+1]=s[1],n[a+2]=s[2],n[a+3]=s[3],n[a+4]=s[4],n[a+5]=s[5],n[a+6]=s[6],n[a+7]=s[7],n[a+8]=s[8],n[a+9]=s[9],n[a+10]=s[10],n[a+11]=s[11],n[a+12]=s[12],n[a+13]=s[13],n[a+14]=s[14],n[a+15]=s[15],n}}const Bs=new le,wi=new pn,mM=new le(0,0,0),xM=new le(1,1,1),rr=new le,Yc=new le,ri=new le,s_=new pn,o_=new dl;class Ki{constructor(n=0,a=0,s=0,c=Ki.DEFAULT_ORDER){this.isEuler=!0,this._x=n,this._y=a,this._z=s,this._order=c}get x(){return this._x}set x(n){this._x=n,this._onChangeCallback()}get y(){return this._y}set y(n){this._y=n,this._onChangeCallback()}get z(){return this._z}set z(n){this._z=n,this._onChangeCallback()}get order(){return this._order}set order(n){this._order=n,this._onChangeCallback()}set(n,a,s,c=this._order){return this._x=n,this._y=a,this._z=s,this._order=c,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(n){return this._x=n._x,this._y=n._y,this._z=n._z,this._order=n._order,this._onChangeCallback(),this}setFromRotationMatrix(n,a=this._order,s=!0){const c=n.elements,f=c[0],d=c[4],h=c[8],g=c[1],x=c[5],v=c[9],p=c[2],_=c[6],b=c[10];switch(a){case"XYZ":this._y=Math.asin(At(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-v,b),this._z=Math.atan2(-d,f)):(this._x=Math.atan2(_,x),this._z=0);break;case"YXZ":this._x=Math.asin(-At(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(h,b),this._z=Math.atan2(g,x)):(this._y=Math.atan2(-p,f),this._z=0);break;case"ZXY":this._x=Math.asin(At(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-p,b),this._z=Math.atan2(-d,x)):(this._y=0,this._z=Math.atan2(g,f));break;case"ZYX":this._y=Math.asin(-At(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(_,b),this._z=Math.atan2(g,f)):(this._x=0,this._z=Math.atan2(-d,x));break;case"YZX":this._z=Math.asin(At(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(-v,x),this._y=Math.atan2(-p,f)):(this._x=0,this._y=Math.atan2(h,b));break;case"XZY":this._z=Math.asin(-At(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(_,x),this._y=Math.atan2(h,f)):(this._x=Math.atan2(-v,b),this._y=0);break;default:pt("Euler: .setFromRotationMatrix() encountered an unknown order: "+a)}return this._order=a,s===!0&&this._onChangeCallback(),this}setFromQuaternion(n,a,s){return s_.makeRotationFromQuaternion(n),this.setFromRotationMatrix(s_,a,s)}setFromVector3(n,a=this._order){return this.set(n.x,n.y,n.z,a)}reorder(n){return o_.setFromEuler(this),this.setFromQuaternion(o_,n)}equals(n){return n._x===this._x&&n._y===this._y&&n._z===this._z&&n._order===this._order}fromArray(n){return this._x=n[0],this._y=n[1],this._z=n[2],n[3]!==void 0&&(this._order=n[3]),this._onChangeCallback(),this}toArray(n=[],a=0){return n[a]=this._x,n[a+1]=this._y,n[a+2]=this._z,n[a+3]=this._order,n}_onChange(n){return this._onChangeCallback=n,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ki.DEFAULT_ORDER="XYZ";class cv{constructor(){this.mask=1}set(n){this.mask=(1<<n|0)>>>0}enable(n){this.mask|=1<<n|0}enableAll(){this.mask=-1}toggle(n){this.mask^=1<<n|0}disable(n){this.mask&=~(1<<n|0)}disableAll(){this.mask=0}test(n){return(this.mask&n.mask)!==0}isEnabled(n){return(this.mask&(1<<n|0))!==0}}let gM=0;const l_=new le,Fs=new dl,ma=new pn,Wc=new le,tl=new le,_M=new le,vM=new dl,c_=new le(1,0,0),u_=new le(0,1,0),f_=new le(0,0,1),d_={type:"added"},SM={type:"removed"},Hs={type:"childadded",child:null},hh={type:"childremoved",child:null};class Kn extends to{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gM++}),this.uuid=fl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Kn.DEFAULT_UP.clone();const n=new le,a=new Ki,s=new dl,c=new le(1,1,1);function f(){s.setFromEuler(a,!1)}function d(){a.setFromQuaternion(s,void 0,!1)}a._onChange(f),s._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:n},rotation:{configurable:!0,enumerable:!0,value:a},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:c},modelViewMatrix:{value:new pn},normalMatrix:{value:new mt}}),this.matrix=new pn,this.matrixWorld=new pn,this.matrixAutoUpdate=Kn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Kn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new cv,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(n){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(n),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(n){return this.quaternion.premultiply(n),this}setRotationFromAxisAngle(n,a){this.quaternion.setFromAxisAngle(n,a)}setRotationFromEuler(n){this.quaternion.setFromEuler(n,!0)}setRotationFromMatrix(n){this.quaternion.setFromRotationMatrix(n)}setRotationFromQuaternion(n){this.quaternion.copy(n)}rotateOnAxis(n,a){return Fs.setFromAxisAngle(n,a),this.quaternion.multiply(Fs),this}rotateOnWorldAxis(n,a){return Fs.setFromAxisAngle(n,a),this.quaternion.premultiply(Fs),this}rotateX(n){return this.rotateOnAxis(c_,n)}rotateY(n){return this.rotateOnAxis(u_,n)}rotateZ(n){return this.rotateOnAxis(f_,n)}translateOnAxis(n,a){return l_.copy(n).applyQuaternion(this.quaternion),this.position.add(l_.multiplyScalar(a)),this}translateX(n){return this.translateOnAxis(c_,n)}translateY(n){return this.translateOnAxis(u_,n)}translateZ(n){return this.translateOnAxis(f_,n)}localToWorld(n){return this.updateWorldMatrix(!0,!1),n.applyMatrix4(this.matrixWorld)}worldToLocal(n){return this.updateWorldMatrix(!0,!1),n.applyMatrix4(ma.copy(this.matrixWorld).invert())}lookAt(n,a,s){n.isVector3?Wc.copy(n):Wc.set(n,a,s);const c=this.parent;this.updateWorldMatrix(!0,!1),tl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ma.lookAt(tl,Wc,this.up):ma.lookAt(Wc,tl,this.up),this.quaternion.setFromRotationMatrix(ma),c&&(ma.extractRotation(c.matrixWorld),Fs.setFromRotationMatrix(ma),this.quaternion.premultiply(Fs.invert()))}add(n){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.add(arguments[a]);return this}return n===this?(sn("Object3D.add: object can't be added as a child of itself.",n),this):(n&&n.isObject3D?(n.removeFromParent(),n.parent=this,this.children.push(n),n.dispatchEvent(d_),Hs.child=n,this.dispatchEvent(Hs),Hs.child=null):sn("Object3D.add: object not an instance of THREE.Object3D.",n),this)}remove(n){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const a=this.children.indexOf(n);return a!==-1&&(n.parent=null,this.children.splice(a,1),n.dispatchEvent(SM),hh.child=n,this.dispatchEvent(hh),hh.child=null),this}removeFromParent(){const n=this.parent;return n!==null&&n.remove(this),this}clear(){return this.remove(...this.children)}attach(n){return this.updateWorldMatrix(!0,!1),ma.copy(this.matrixWorld).invert(),n.parent!==null&&(n.parent.updateWorldMatrix(!0,!1),ma.multiply(n.parent.matrixWorld)),n.applyMatrix4(ma),n.removeFromParent(),n.parent=this,this.children.push(n),n.updateWorldMatrix(!1,!0),n.dispatchEvent(d_),Hs.child=n,this.dispatchEvent(Hs),Hs.child=null,this}getObjectById(n){return this.getObjectByProperty("id",n)}getObjectByName(n){return this.getObjectByProperty("name",n)}getObjectByProperty(n,a){if(this[n]===a)return this;for(let s=0,c=this.children.length;s<c;s++){const d=this.children[s].getObjectByProperty(n,a);if(d!==void 0)return d}}getObjectsByProperty(n,a,s=[]){this[n]===a&&s.push(this);const c=this.children;for(let f=0,d=c.length;f<d;f++)c[f].getObjectsByProperty(n,a,s);return s}getWorldPosition(n){return this.updateWorldMatrix(!0,!1),n.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(n){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tl,n,_M),n}getWorldScale(n){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tl,vM,n),n}getWorldDirection(n){this.updateWorldMatrix(!0,!1);const a=this.matrixWorld.elements;return n.set(a[8],a[9],a[10]).normalize()}raycast(){}traverse(n){n(this);const a=this.children;for(let s=0,c=a.length;s<c;s++)a[s].traverse(n)}traverseVisible(n){if(this.visible===!1)return;n(this);const a=this.children;for(let s=0,c=a.length;s<c;s++)a[s].traverseVisible(n)}traverseAncestors(n){const a=this.parent;a!==null&&(n(a),a.traverseAncestors(n))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(n){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0);const a=this.children;for(let s=0,c=a.length;s<c;s++)a[s].updateMatrixWorld(n)}updateWorldMatrix(n,a){const s=this.parent;if(n===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),a===!0){const c=this.children;for(let f=0,d=c.length;f<d;f++)c[f].updateWorldMatrix(!1,!0)}}toJSON(n){const a=n===void 0||typeof n=="string",s={};a&&(n={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const c={};c.uuid=this.uuid,c.type=this.type,this.name!==""&&(c.name=this.name),this.castShadow===!0&&(c.castShadow=!0),this.receiveShadow===!0&&(c.receiveShadow=!0),this.visible===!1&&(c.visible=!1),this.frustumCulled===!1&&(c.frustumCulled=!1),this.renderOrder!==0&&(c.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(c.userData=this.userData),c.layers=this.layers.mask,c.matrix=this.matrix.toArray(),c.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(c.matrixAutoUpdate=!1),this.isInstancedMesh&&(c.type="InstancedMesh",c.count=this.count,c.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(c.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(c.type="BatchedMesh",c.perObjectFrustumCulled=this.perObjectFrustumCulled,c.sortObjects=this.sortObjects,c.drawRanges=this._drawRanges,c.reservedRanges=this._reservedRanges,c.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),c.instanceInfo=this._instanceInfo.map(h=>({...h})),c.availableInstanceIds=this._availableInstanceIds.slice(),c.availableGeometryIds=this._availableGeometryIds.slice(),c.nextIndexStart=this._nextIndexStart,c.nextVertexStart=this._nextVertexStart,c.geometryCount=this._geometryCount,c.maxInstanceCount=this._maxInstanceCount,c.maxVertexCount=this._maxVertexCount,c.maxIndexCount=this._maxIndexCount,c.geometryInitialized=this._geometryInitialized,c.matricesTexture=this._matricesTexture.toJSON(n),c.indirectTexture=this._indirectTexture.toJSON(n),this._colorsTexture!==null&&(c.colorsTexture=this._colorsTexture.toJSON(n)),this.boundingSphere!==null&&(c.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(c.boundingBox=this.boundingBox.toJSON()));function f(h,g){return h[g.uuid]===void 0&&(h[g.uuid]=g.toJSON(n)),g.uuid}if(this.isScene)this.background&&(this.background.isColor?c.background=this.background.toJSON():this.background.isTexture&&(c.background=this.background.toJSON(n).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(c.environment=this.environment.toJSON(n).uuid);else if(this.isMesh||this.isLine||this.isPoints){c.geometry=f(n.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const g=h.shapes;if(Array.isArray(g))for(let x=0,v=g.length;x<v;x++){const p=g[x];f(n.shapes,p)}else f(n.shapes,g)}}if(this.isSkinnedMesh&&(c.bindMode=this.bindMode,c.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(n.skeletons,this.skeleton),c.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let g=0,x=this.material.length;g<x;g++)h.push(f(n.materials,this.material[g]));c.material=h}else c.material=f(n.materials,this.material);if(this.children.length>0){c.children=[];for(let h=0;h<this.children.length;h++)c.children.push(this.children[h].toJSON(n).object)}if(this.animations.length>0){c.animations=[];for(let h=0;h<this.animations.length;h++){const g=this.animations[h];c.animations.push(f(n.animations,g))}}if(a){const h=d(n.geometries),g=d(n.materials),x=d(n.textures),v=d(n.images),p=d(n.shapes),_=d(n.skeletons),b=d(n.animations),A=d(n.nodes);h.length>0&&(s.geometries=h),g.length>0&&(s.materials=g),x.length>0&&(s.textures=x),v.length>0&&(s.images=v),p.length>0&&(s.shapes=p),_.length>0&&(s.skeletons=_),b.length>0&&(s.animations=b),A.length>0&&(s.nodes=A)}return s.object=c,s;function d(h){const g=[];for(const x in h){const v=h[x];delete v.metadata,g.push(v)}return g}}clone(n){return new this.constructor().copy(this,n)}copy(n,a=!0){if(this.name=n.name,this.up.copy(n.up),this.position.copy(n.position),this.rotation.order=n.rotation.order,this.quaternion.copy(n.quaternion),this.scale.copy(n.scale),this.matrix.copy(n.matrix),this.matrixWorld.copy(n.matrixWorld),this.matrixAutoUpdate=n.matrixAutoUpdate,this.matrixWorldAutoUpdate=n.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=n.matrixWorldNeedsUpdate,this.layers.mask=n.layers.mask,this.visible=n.visible,this.castShadow=n.castShadow,this.receiveShadow=n.receiveShadow,this.frustumCulled=n.frustumCulled,this.renderOrder=n.renderOrder,this.animations=n.animations.slice(),this.userData=JSON.parse(JSON.stringify(n.userData)),a===!0)for(let s=0;s<n.children.length;s++){const c=n.children[s];this.add(c.clone())}return this}}Kn.DEFAULT_UP=new le(0,1,0);Kn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Kn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Di=new le,xa=new le,ph=new le,ga=new le,Gs=new le,Vs=new le,h_=new le,mh=new le,xh=new le,gh=new le,_h=new on,vh=new on,Sh=new on;class Ni{constructor(n=new le,a=new le,s=new le){this.a=n,this.b=a,this.c=s}static getNormal(n,a,s,c){c.subVectors(s,a),Di.subVectors(n,a),c.cross(Di);const f=c.lengthSq();return f>0?c.multiplyScalar(1/Math.sqrt(f)):c.set(0,0,0)}static getBarycoord(n,a,s,c,f){Di.subVectors(c,a),xa.subVectors(s,a),ph.subVectors(n,a);const d=Di.dot(Di),h=Di.dot(xa),g=Di.dot(ph),x=xa.dot(xa),v=xa.dot(ph),p=d*x-h*h;if(p===0)return f.set(0,0,0),null;const _=1/p,b=(x*g-h*v)*_,A=(d*v-h*g)*_;return f.set(1-b-A,A,b)}static containsPoint(n,a,s,c){return this.getBarycoord(n,a,s,c,ga)===null?!1:ga.x>=0&&ga.y>=0&&ga.x+ga.y<=1}static getInterpolation(n,a,s,c,f,d,h,g){return this.getBarycoord(n,a,s,c,ga)===null?(g.x=0,g.y=0,"z"in g&&(g.z=0),"w"in g&&(g.w=0),null):(g.setScalar(0),g.addScaledVector(f,ga.x),g.addScaledVector(d,ga.y),g.addScaledVector(h,ga.z),g)}static getInterpolatedAttribute(n,a,s,c,f,d){return _h.setScalar(0),vh.setScalar(0),Sh.setScalar(0),_h.fromBufferAttribute(n,a),vh.fromBufferAttribute(n,s),Sh.fromBufferAttribute(n,c),d.setScalar(0),d.addScaledVector(_h,f.x),d.addScaledVector(vh,f.y),d.addScaledVector(Sh,f.z),d}static isFrontFacing(n,a,s,c){return Di.subVectors(s,a),xa.subVectors(n,a),Di.cross(xa).dot(c)<0}set(n,a,s){return this.a.copy(n),this.b.copy(a),this.c.copy(s),this}setFromPointsAndIndices(n,a,s,c){return this.a.copy(n[a]),this.b.copy(n[s]),this.c.copy(n[c]),this}setFromAttributeAndIndices(n,a,s,c){return this.a.fromBufferAttribute(n,a),this.b.fromBufferAttribute(n,s),this.c.fromBufferAttribute(n,c),this}clone(){return new this.constructor().copy(this)}copy(n){return this.a.copy(n.a),this.b.copy(n.b),this.c.copy(n.c),this}getArea(){return Di.subVectors(this.c,this.b),xa.subVectors(this.a,this.b),Di.cross(xa).length()*.5}getMidpoint(n){return n.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(n){return Ni.getNormal(this.a,this.b,this.c,n)}getPlane(n){return n.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(n,a){return Ni.getBarycoord(n,this.a,this.b,this.c,a)}getInterpolation(n,a,s,c,f){return Ni.getInterpolation(n,this.a,this.b,this.c,a,s,c,f)}containsPoint(n){return Ni.containsPoint(n,this.a,this.b,this.c)}isFrontFacing(n){return Ni.isFrontFacing(this.a,this.b,this.c,n)}intersectsBox(n){return n.intersectsTriangle(this)}closestPointToPoint(n,a){const s=this.a,c=this.b,f=this.c;let d,h;Gs.subVectors(c,s),Vs.subVectors(f,s),mh.subVectors(n,s);const g=Gs.dot(mh),x=Vs.dot(mh);if(g<=0&&x<=0)return a.copy(s);xh.subVectors(n,c);const v=Gs.dot(xh),p=Vs.dot(xh);if(v>=0&&p<=v)return a.copy(c);const _=g*p-v*x;if(_<=0&&g>=0&&v<=0)return d=g/(g-v),a.copy(s).addScaledVector(Gs,d);gh.subVectors(n,f);const b=Gs.dot(gh),A=Vs.dot(gh);if(A>=0&&b<=A)return a.copy(f);const w=b*x-g*A;if(w<=0&&x>=0&&A<=0)return h=x/(x-A),a.copy(s).addScaledVector(Vs,h);const y=v*A-b*p;if(y<=0&&p-v>=0&&b-A>=0)return h_.subVectors(f,c),h=(p-v)/(p-v+(b-A)),a.copy(c).addScaledVector(h_,h);const S=1/(y+w+_);return d=w*S,h=_*S,a.copy(s).addScaledVector(Gs,d).addScaledVector(Vs,h)}equals(n){return n.a.equals(this.a)&&n.b.equals(this.b)&&n.c.equals(this.c)}}const uv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},sr={h:0,s:0,l:0},Zc={h:0,s:0,l:0};function yh(o,n,a){return a<0&&(a+=1),a>1&&(a-=1),a<1/6?o+(n-o)*6*a:a<1/2?n:a<2/3?o+(n-o)*6*(2/3-a):o}class Nt{constructor(n,a,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(n,a,s)}set(n,a,s){if(a===void 0&&s===void 0){const c=n;c&&c.isColor?this.copy(c):typeof c=="number"?this.setHex(c):typeof c=="string"&&this.setStyle(c)}else this.setRGB(n,a,s);return this}setScalar(n){return this.r=n,this.g=n,this.b=n,this}setHex(n,a=vi){return n=Math.floor(n),this.r=(n>>16&255)/255,this.g=(n>>8&255)/255,this.b=(n&255)/255,Ot.colorSpaceToWorking(this,a),this}setRGB(n,a,s,c=Ot.workingColorSpace){return this.r=n,this.g=a,this.b=s,Ot.colorSpaceToWorking(this,c),this}setHSL(n,a,s,c=Ot.workingColorSpace){if(n=oM(n,1),a=At(a,0,1),s=At(s,0,1),a===0)this.r=this.g=this.b=s;else{const f=s<=.5?s*(1+a):s+a-s*a,d=2*s-f;this.r=yh(d,f,n+1/3),this.g=yh(d,f,n),this.b=yh(d,f,n-1/3)}return Ot.colorSpaceToWorking(this,c),this}setStyle(n,a=vi){function s(f){f!==void 0&&parseFloat(f)<1&&pt("Color: Alpha component of "+n+" will be ignored.")}let c;if(c=/^(\w+)\(([^\)]*)\)/.exec(n)){let f;const d=c[1],h=c[2];switch(d){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,a);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,a);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,a);break;default:pt("Color: Unknown color model "+n)}}else if(c=/^\#([A-Fa-f\d]+)$/.exec(n)){const f=c[1],d=f.length;if(d===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,a);if(d===6)return this.setHex(parseInt(f,16),a);pt("Color: Invalid hex color "+n)}else if(n&&n.length>0)return this.setColorName(n,a);return this}setColorName(n,a=vi){const s=uv[n.toLowerCase()];return s!==void 0?this.setHex(s,a):pt("Color: Unknown color "+n),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(n){return this.r=n.r,this.g=n.g,this.b=n.b,this}copySRGBToLinear(n){return this.r=Ea(n.r),this.g=Ea(n.g),this.b=Ea(n.b),this}copyLinearToSRGB(n){return this.r=Ws(n.r),this.g=Ws(n.g),this.b=Ws(n.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(n=vi){return Ot.workingToColorSpace(Ln.copy(this),n),Math.round(At(Ln.r*255,0,255))*65536+Math.round(At(Ln.g*255,0,255))*256+Math.round(At(Ln.b*255,0,255))}getHexString(n=vi){return("000000"+this.getHex(n).toString(16)).slice(-6)}getHSL(n,a=Ot.workingColorSpace){Ot.workingToColorSpace(Ln.copy(this),a);const s=Ln.r,c=Ln.g,f=Ln.b,d=Math.max(s,c,f),h=Math.min(s,c,f);let g,x;const v=(h+d)/2;if(h===d)g=0,x=0;else{const p=d-h;switch(x=v<=.5?p/(d+h):p/(2-d-h),d){case s:g=(c-f)/p+(c<f?6:0);break;case c:g=(f-s)/p+2;break;case f:g=(s-c)/p+4;break}g/=6}return n.h=g,n.s=x,n.l=v,n}getRGB(n,a=Ot.workingColorSpace){return Ot.workingToColorSpace(Ln.copy(this),a),n.r=Ln.r,n.g=Ln.g,n.b=Ln.b,n}getStyle(n=vi){Ot.workingToColorSpace(Ln.copy(this),n);const a=Ln.r,s=Ln.g,c=Ln.b;return n!==vi?`color(${n} ${a.toFixed(3)} ${s.toFixed(3)} ${c.toFixed(3)})`:`rgb(${Math.round(a*255)},${Math.round(s*255)},${Math.round(c*255)})`}offsetHSL(n,a,s){return this.getHSL(sr),this.setHSL(sr.h+n,sr.s+a,sr.l+s)}add(n){return this.r+=n.r,this.g+=n.g,this.b+=n.b,this}addColors(n,a){return this.r=n.r+a.r,this.g=n.g+a.g,this.b=n.b+a.b,this}addScalar(n){return this.r+=n,this.g+=n,this.b+=n,this}sub(n){return this.r=Math.max(0,this.r-n.r),this.g=Math.max(0,this.g-n.g),this.b=Math.max(0,this.b-n.b),this}multiply(n){return this.r*=n.r,this.g*=n.g,this.b*=n.b,this}multiplyScalar(n){return this.r*=n,this.g*=n,this.b*=n,this}lerp(n,a){return this.r+=(n.r-this.r)*a,this.g+=(n.g-this.g)*a,this.b+=(n.b-this.b)*a,this}lerpColors(n,a,s){return this.r=n.r+(a.r-n.r)*s,this.g=n.g+(a.g-n.g)*s,this.b=n.b+(a.b-n.b)*s,this}lerpHSL(n,a){this.getHSL(sr),n.getHSL(Zc);const s=ih(sr.h,Zc.h,a),c=ih(sr.s,Zc.s,a),f=ih(sr.l,Zc.l,a);return this.setHSL(s,c,f),this}setFromVector3(n){return this.r=n.x,this.g=n.y,this.b=n.z,this}applyMatrix3(n){const a=this.r,s=this.g,c=this.b,f=n.elements;return this.r=f[0]*a+f[3]*s+f[6]*c,this.g=f[1]*a+f[4]*s+f[7]*c,this.b=f[2]*a+f[5]*s+f[8]*c,this}equals(n){return n.r===this.r&&n.g===this.g&&n.b===this.b}fromArray(n,a=0){return this.r=n[a],this.g=n[a+1],this.b=n[a+2],this}toArray(n=[],a=0){return n[a]=this.r,n[a+1]=this.g,n[a+2]=this.b,n}fromBufferAttribute(n,a){return this.r=n.getX(a),this.g=n.getY(a),this.b=n.getZ(a),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ln=new Nt;Nt.NAMES=uv;let yM=0;class no extends to{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yM++}),this.uuid=fl(),this.name="",this.type="Material",this.blending=Ys,this.side=fr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nh,this.blendDst=Uh,this.blendEquation=kr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=Zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ls,this.stencilZFail=Ls,this.stencilZPass=Ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(n){this._alphaTest>0!=n>0&&this.version++,this._alphaTest=n}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(n){if(n!==void 0)for(const a in n){const s=n[a];if(s===void 0){pt(`Material: parameter '${a}' has value of undefined.`);continue}const c=this[a];if(c===void 0){pt(`Material: '${a}' is not a property of THREE.${this.type}.`);continue}c&&c.isColor?c.set(s):c&&c.isVector3&&s&&s.isVector3?c.copy(s):this[a]=s}}toJSON(n){const a=n===void 0||typeof n=="string";a&&(n={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(n).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(n).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(n).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(n).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(n).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(n).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(n).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(n).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(n).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(n).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(n).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(n).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(n).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(n).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(n).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(n).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(n).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(n).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(n).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(n).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(n).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(n).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(n).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(n).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(n).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(n).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==Ys&&(s.blending=this.blending),this.side!==fr&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Nh&&(s.blendSrc=this.blendSrc),this.blendDst!==Uh&&(s.blendDst=this.blendDst),this.blendEquation!==kr&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==Zs&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jg&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ls&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Ls&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Ls&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function c(f){const d=[];for(const h in f){const g=f[h];delete g.metadata,d.push(g)}return d}if(a){const f=c(n.textures),d=c(n.images);f.length>0&&(s.textures=f),d.length>0&&(s.images=d)}return s}clone(){return new this.constructor().copy(this)}copy(n){this.name=n.name,this.blending=n.blending,this.side=n.side,this.vertexColors=n.vertexColors,this.opacity=n.opacity,this.transparent=n.transparent,this.blendSrc=n.blendSrc,this.blendDst=n.blendDst,this.blendEquation=n.blendEquation,this.blendSrcAlpha=n.blendSrcAlpha,this.blendDstAlpha=n.blendDstAlpha,this.blendEquationAlpha=n.blendEquationAlpha,this.blendColor.copy(n.blendColor),this.blendAlpha=n.blendAlpha,this.depthFunc=n.depthFunc,this.depthTest=n.depthTest,this.depthWrite=n.depthWrite,this.stencilWriteMask=n.stencilWriteMask,this.stencilFunc=n.stencilFunc,this.stencilRef=n.stencilRef,this.stencilFuncMask=n.stencilFuncMask,this.stencilFail=n.stencilFail,this.stencilZFail=n.stencilZFail,this.stencilZPass=n.stencilZPass,this.stencilWrite=n.stencilWrite;const a=n.clippingPlanes;let s=null;if(a!==null){const c=a.length;s=new Array(c);for(let f=0;f!==c;++f)s[f]=a[f].clone()}return this.clippingPlanes=s,this.clipIntersection=n.clipIntersection,this.clipShadows=n.clipShadows,this.shadowSide=n.shadowSide,this.colorWrite=n.colorWrite,this.precision=n.precision,this.polygonOffset=n.polygonOffset,this.polygonOffsetFactor=n.polygonOffsetFactor,this.polygonOffsetUnits=n.polygonOffsetUnits,this.dithering=n.dithering,this.alphaTest=n.alphaTest,this.alphaHash=n.alphaHash,this.alphaToCoverage=n.alphaToCoverage,this.premultipliedAlpha=n.premultipliedAlpha,this.forceSinglePass=n.forceSinglePass,this.visible=n.visible,this.toneMapped=n.toneMapped,this.userData=JSON.parse(JSON.stringify(n.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(n){n===!0&&this.version++}}class fv extends no{constructor(n){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ki,this.combine=Z_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(n)}copy(n){return super.copy(n),this.color.copy(n.color),this.map=n.map,this.lightMap=n.lightMap,this.lightMapIntensity=n.lightMapIntensity,this.aoMap=n.aoMap,this.aoMapIntensity=n.aoMapIntensity,this.specularMap=n.specularMap,this.alphaMap=n.alphaMap,this.envMap=n.envMap,this.envMapRotation.copy(n.envMapRotation),this.combine=n.combine,this.reflectivity=n.reflectivity,this.refractionRatio=n.refractionRatio,this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this.wireframeLinecap=n.wireframeLinecap,this.wireframeLinejoin=n.wireframeLinejoin,this.fog=n.fog,this}}const hn=new le,Kc=new Ut;let bM=0;class Li{constructor(n,a,s=!1){if(Array.isArray(n))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bM++}),this.name="",this.array=n,this.itemSize=a,this.count=n!==void 0?n.length/a:0,this.normalized=s,this.usage=$g,this.updateRanges=[],this.gpuType=ba,this.version=0}onUploadCallback(){}set needsUpdate(n){n===!0&&this.version++}setUsage(n){return this.usage=n,this}addUpdateRange(n,a){this.updateRanges.push({start:n,count:a})}clearUpdateRanges(){this.updateRanges.length=0}copy(n){return this.name=n.name,this.array=new n.array.constructor(n.array),this.itemSize=n.itemSize,this.count=n.count,this.normalized=n.normalized,this.usage=n.usage,this.gpuType=n.gpuType,this}copyAt(n,a,s){n*=this.itemSize,s*=a.itemSize;for(let c=0,f=this.itemSize;c<f;c++)this.array[n+c]=a.array[s+c];return this}copyArray(n){return this.array.set(n),this}applyMatrix3(n){if(this.itemSize===2)for(let a=0,s=this.count;a<s;a++)Kc.fromBufferAttribute(this,a),Kc.applyMatrix3(n),this.setXY(a,Kc.x,Kc.y);else if(this.itemSize===3)for(let a=0,s=this.count;a<s;a++)hn.fromBufferAttribute(this,a),hn.applyMatrix3(n),this.setXYZ(a,hn.x,hn.y,hn.z);return this}applyMatrix4(n){for(let a=0,s=this.count;a<s;a++)hn.fromBufferAttribute(this,a),hn.applyMatrix4(n),this.setXYZ(a,hn.x,hn.y,hn.z);return this}applyNormalMatrix(n){for(let a=0,s=this.count;a<s;a++)hn.fromBufferAttribute(this,a),hn.applyNormalMatrix(n),this.setXYZ(a,hn.x,hn.y,hn.z);return this}transformDirection(n){for(let a=0,s=this.count;a<s;a++)hn.fromBufferAttribute(this,a),hn.transformDirection(n),this.setXYZ(a,hn.x,hn.y,hn.z);return this}set(n,a=0){return this.array.set(n,a),this}getComponent(n,a){let s=this.array[n*this.itemSize+a];return this.normalized&&(s=Jo(s,this.array)),s}setComponent(n,a,s){return this.normalized&&(s=Wn(s,this.array)),this.array[n*this.itemSize+a]=s,this}getX(n){let a=this.array[n*this.itemSize];return this.normalized&&(a=Jo(a,this.array)),a}setX(n,a){return this.normalized&&(a=Wn(a,this.array)),this.array[n*this.itemSize]=a,this}getY(n){let a=this.array[n*this.itemSize+1];return this.normalized&&(a=Jo(a,this.array)),a}setY(n,a){return this.normalized&&(a=Wn(a,this.array)),this.array[n*this.itemSize+1]=a,this}getZ(n){let a=this.array[n*this.itemSize+2];return this.normalized&&(a=Jo(a,this.array)),a}setZ(n,a){return this.normalized&&(a=Wn(a,this.array)),this.array[n*this.itemSize+2]=a,this}getW(n){let a=this.array[n*this.itemSize+3];return this.normalized&&(a=Jo(a,this.array)),a}setW(n,a){return this.normalized&&(a=Wn(a,this.array)),this.array[n*this.itemSize+3]=a,this}setXY(n,a,s){return n*=this.itemSize,this.normalized&&(a=Wn(a,this.array),s=Wn(s,this.array)),this.array[n+0]=a,this.array[n+1]=s,this}setXYZ(n,a,s,c){return n*=this.itemSize,this.normalized&&(a=Wn(a,this.array),s=Wn(s,this.array),c=Wn(c,this.array)),this.array[n+0]=a,this.array[n+1]=s,this.array[n+2]=c,this}setXYZW(n,a,s,c,f){return n*=this.itemSize,this.normalized&&(a=Wn(a,this.array),s=Wn(s,this.array),c=Wn(c,this.array),f=Wn(f,this.array)),this.array[n+0]=a,this.array[n+1]=s,this.array[n+2]=c,this.array[n+3]=f,this}onUpload(n){return this.onUploadCallback=n,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const n={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(n.name=this.name),this.usage!==$g&&(n.usage=this.usage),n}}class dv extends Li{constructor(n,a,s){super(new Uint16Array(n),a,s)}}class hv extends Li{constructor(n,a,s){super(new Uint32Array(n),a,s)}}class Zi extends Li{constructor(n,a,s){super(new Float32Array(n),a,s)}}let MM=0;const _i=new pn,bh=new Kn,ks=new le,si=new hl,nl=new hl,bn=new le;class Oi extends to{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:MM++}),this.uuid=fl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(n){return Array.isArray(n)?this.index=new(sv(n)?hv:dv)(n,1):this.index=n,this}setIndirect(n){return this.indirect=n,this}getIndirect(){return this.indirect}getAttribute(n){return this.attributes[n]}setAttribute(n,a){return this.attributes[n]=a,this}deleteAttribute(n){return delete this.attributes[n],this}hasAttribute(n){return this.attributes[n]!==void 0}addGroup(n,a,s=0){this.groups.push({start:n,count:a,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(n,a){this.drawRange.start=n,this.drawRange.count=a}applyMatrix4(n){const a=this.attributes.position;a!==void 0&&(a.applyMatrix4(n),a.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const f=new mt().getNormalMatrix(n);s.applyNormalMatrix(f),s.needsUpdate=!0}const c=this.attributes.tangent;return c!==void 0&&(c.transformDirection(n),c.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(n){return _i.makeRotationFromQuaternion(n),this.applyMatrix4(_i),this}rotateX(n){return _i.makeRotationX(n),this.applyMatrix4(_i),this}rotateY(n){return _i.makeRotationY(n),this.applyMatrix4(_i),this}rotateZ(n){return _i.makeRotationZ(n),this.applyMatrix4(_i),this}translate(n,a,s){return _i.makeTranslation(n,a,s),this.applyMatrix4(_i),this}scale(n,a,s){return _i.makeScale(n,a,s),this.applyMatrix4(_i),this}lookAt(n){return bh.lookAt(n),bh.updateMatrix(),this.applyMatrix4(bh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ks).negate(),this.translate(ks.x,ks.y,ks.z),this}setFromPoints(n){const a=this.getAttribute("position");if(a===void 0){const s=[];for(let c=0,f=n.length;c<f;c++){const d=n[c];s.push(d.x,d.y,d.z||0)}this.setAttribute("position",new Zi(s,3))}else{const s=Math.min(n.length,a.count);for(let c=0;c<s;c++){const f=n[c];a.setXYZ(c,f.x,f.y,f.z||0)}n.length>a.count&&pt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),a.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hl);const n=this.attributes.position,a=this.morphAttributes.position;if(n&&n.isGLBufferAttribute){sn("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new le(-1/0,-1/0,-1/0),new le(1/0,1/0,1/0));return}if(n!==void 0){if(this.boundingBox.setFromBufferAttribute(n),a)for(let s=0,c=a.length;s<c;s++){const f=a[s];si.setFromBufferAttribute(f),this.morphTargetsRelative?(bn.addVectors(this.boundingBox.min,si.min),this.boundingBox.expandByPoint(bn),bn.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(bn)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&sn('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vu);const n=this.attributes.position,a=this.morphAttributes.position;if(n&&n.isGLBufferAttribute){sn("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new le,1/0);return}if(n){const s=this.boundingSphere.center;if(si.setFromBufferAttribute(n),a)for(let f=0,d=a.length;f<d;f++){const h=a[f];nl.setFromBufferAttribute(h),this.morphTargetsRelative?(bn.addVectors(si.min,nl.min),si.expandByPoint(bn),bn.addVectors(si.max,nl.max),si.expandByPoint(bn)):(si.expandByPoint(nl.min),si.expandByPoint(nl.max))}si.getCenter(s);let c=0;for(let f=0,d=n.count;f<d;f++)bn.fromBufferAttribute(n,f),c=Math.max(c,s.distanceToSquared(bn));if(a)for(let f=0,d=a.length;f<d;f++){const h=a[f],g=this.morphTargetsRelative;for(let x=0,v=h.count;x<v;x++)bn.fromBufferAttribute(h,x),g&&(ks.fromBufferAttribute(n,x),bn.add(ks)),c=Math.max(c,s.distanceToSquared(bn))}this.boundingSphere.radius=Math.sqrt(c),isNaN(this.boundingSphere.radius)&&sn('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const n=this.index,a=this.attributes;if(n===null||a.position===void 0||a.normal===void 0||a.uv===void 0){sn("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=a.position,c=a.normal,f=a.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Li(new Float32Array(4*s.count),4));const d=this.getAttribute("tangent"),h=[],g=[];for(let j=0;j<s.count;j++)h[j]=new le,g[j]=new le;const x=new le,v=new le,p=new le,_=new Ut,b=new Ut,A=new Ut,w=new le,y=new le;function S(j,N,C){x.fromBufferAttribute(s,j),v.fromBufferAttribute(s,N),p.fromBufferAttribute(s,C),_.fromBufferAttribute(f,j),b.fromBufferAttribute(f,N),A.fromBufferAttribute(f,C),v.sub(x),p.sub(x),b.sub(_),A.sub(_);const k=1/(b.x*A.y-A.x*b.y);isFinite(k)&&(w.copy(v).multiplyScalar(A.y).addScaledVector(p,-b.y).multiplyScalar(k),y.copy(p).multiplyScalar(b.x).addScaledVector(v,-A.x).multiplyScalar(k),h[j].add(w),h[N].add(w),h[C].add(w),g[j].add(y),g[N].add(y),g[C].add(y))}let D=this.groups;D.length===0&&(D=[{start:0,count:n.count}]);for(let j=0,N=D.length;j<N;++j){const C=D[j],k=C.start,ne=C.count;for(let ce=k,xe=k+ne;ce<xe;ce+=3)S(n.getX(ce+0),n.getX(ce+1),n.getX(ce+2))}const U=new le,O=new le,G=new le,z=new le;function I(j){G.fromBufferAttribute(c,j),z.copy(G);const N=h[j];U.copy(N),U.sub(G.multiplyScalar(G.dot(N))).normalize(),O.crossVectors(z,N);const k=O.dot(g[j])<0?-1:1;d.setXYZW(j,U.x,U.y,U.z,k)}for(let j=0,N=D.length;j<N;++j){const C=D[j],k=C.start,ne=C.count;for(let ce=k,xe=k+ne;ce<xe;ce+=3)I(n.getX(ce+0)),I(n.getX(ce+1)),I(n.getX(ce+2))}}computeVertexNormals(){const n=this.index,a=this.getAttribute("position");if(a!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Li(new Float32Array(a.count*3),3),this.setAttribute("normal",s);else for(let _=0,b=s.count;_<b;_++)s.setXYZ(_,0,0,0);const c=new le,f=new le,d=new le,h=new le,g=new le,x=new le,v=new le,p=new le;if(n)for(let _=0,b=n.count;_<b;_+=3){const A=n.getX(_+0),w=n.getX(_+1),y=n.getX(_+2);c.fromBufferAttribute(a,A),f.fromBufferAttribute(a,w),d.fromBufferAttribute(a,y),v.subVectors(d,f),p.subVectors(c,f),v.cross(p),h.fromBufferAttribute(s,A),g.fromBufferAttribute(s,w),x.fromBufferAttribute(s,y),h.add(v),g.add(v),x.add(v),s.setXYZ(A,h.x,h.y,h.z),s.setXYZ(w,g.x,g.y,g.z),s.setXYZ(y,x.x,x.y,x.z)}else for(let _=0,b=a.count;_<b;_+=3)c.fromBufferAttribute(a,_+0),f.fromBufferAttribute(a,_+1),d.fromBufferAttribute(a,_+2),v.subVectors(d,f),p.subVectors(c,f),v.cross(p),s.setXYZ(_+0,v.x,v.y,v.z),s.setXYZ(_+1,v.x,v.y,v.z),s.setXYZ(_+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const n=this.attributes.normal;for(let a=0,s=n.count;a<s;a++)bn.fromBufferAttribute(n,a),bn.normalize(),n.setXYZ(a,bn.x,bn.y,bn.z)}toNonIndexed(){function n(h,g){const x=h.array,v=h.itemSize,p=h.normalized,_=new x.constructor(g.length*v);let b=0,A=0;for(let w=0,y=g.length;w<y;w++){h.isInterleavedBufferAttribute?b=g[w]*h.data.stride+h.offset:b=g[w]*v;for(let S=0;S<v;S++)_[A++]=x[b++]}return new Li(_,v,p)}if(this.index===null)return pt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const a=new Oi,s=this.index.array,c=this.attributes;for(const h in c){const g=c[h],x=n(g,s);a.setAttribute(h,x)}const f=this.morphAttributes;for(const h in f){const g=[],x=f[h];for(let v=0,p=x.length;v<p;v++){const _=x[v],b=n(_,s);g.push(b)}a.morphAttributes[h]=g}a.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,g=d.length;h<g;h++){const x=d[h];a.addGroup(x.start,x.count,x.materialIndex)}return a}toJSON(){const n={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),Object.keys(this.userData).length>0&&(n.userData=this.userData),this.parameters!==void 0){const g=this.parameters;for(const x in g)g[x]!==void 0&&(n[x]=g[x]);return n}n.data={attributes:{}};const a=this.index;a!==null&&(n.data.index={type:a.array.constructor.name,array:Array.prototype.slice.call(a.array)});const s=this.attributes;for(const g in s){const x=s[g];n.data.attributes[g]=x.toJSON(n.data)}const c={};let f=!1;for(const g in this.morphAttributes){const x=this.morphAttributes[g],v=[];for(let p=0,_=x.length;p<_;p++){const b=x[p];v.push(b.toJSON(n.data))}v.length>0&&(c[g]=v,f=!0)}f&&(n.data.morphAttributes=c,n.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(n.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(n.data.boundingSphere=h.toJSON()),n}clone(){return new this.constructor().copy(this)}copy(n){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const a={};this.name=n.name;const s=n.index;s!==null&&this.setIndex(s.clone());const c=n.attributes;for(const x in c){const v=c[x];this.setAttribute(x,v.clone(a))}const f=n.morphAttributes;for(const x in f){const v=[],p=f[x];for(let _=0,b=p.length;_<b;_++)v.push(p[_].clone(a));this.morphAttributes[x]=v}this.morphTargetsRelative=n.morphTargetsRelative;const d=n.groups;for(let x=0,v=d.length;x<v;x++){const p=d[x];this.addGroup(p.start,p.count,p.materialIndex)}const h=n.boundingBox;h!==null&&(this.boundingBox=h.clone());const g=n.boundingSphere;return g!==null&&(this.boundingSphere=g.clone()),this.drawRange.start=n.drawRange.start,this.drawRange.count=n.drawRange.count,this.userData=n.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const p_=new pn,Br=new lv,Qc=new vu,m_=new le,Jc=new le,$c=new le,eu=new le,Mh=new le,tu=new le,x_=new le,nu=new le;class Aa extends Kn{constructor(n=new Oi,a=new fv){super(),this.isMesh=!0,this.type="Mesh",this.geometry=n,this.material=a,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(n,a){return super.copy(n,a),n.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=n.morphTargetInfluences.slice()),n.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},n.morphTargetDictionary)),this.material=Array.isArray(n.material)?n.material.slice():n.material,this.geometry=n.geometry,this}updateMorphTargets(){const a=this.geometry.morphAttributes,s=Object.keys(a);if(s.length>0){const c=a[s[0]];if(c!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,d=c.length;f<d;f++){const h=c[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=f}}}}getVertexPosition(n,a){const s=this.geometry,c=s.attributes.position,f=s.morphAttributes.position,d=s.morphTargetsRelative;a.fromBufferAttribute(c,n);const h=this.morphTargetInfluences;if(f&&h){tu.set(0,0,0);for(let g=0,x=f.length;g<x;g++){const v=h[g],p=f[g];v!==0&&(Mh.fromBufferAttribute(p,n),d?tu.addScaledVector(Mh,v):tu.addScaledVector(Mh.sub(a),v))}a.add(tu)}return a}raycast(n,a){const s=this.geometry,c=this.material,f=this.matrixWorld;c!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),Qc.copy(s.boundingSphere),Qc.applyMatrix4(f),Br.copy(n.ray).recast(n.near),!(Qc.containsPoint(Br.origin)===!1&&(Br.intersectSphere(Qc,m_)===null||Br.origin.distanceToSquared(m_)>(n.far-n.near)**2))&&(p_.copy(f).invert(),Br.copy(n.ray).applyMatrix4(p_),!(s.boundingBox!==null&&Br.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(n,a,Br)))}_computeIntersections(n,a,s){let c;const f=this.geometry,d=this.material,h=f.index,g=f.attributes.position,x=f.attributes.uv,v=f.attributes.uv1,p=f.attributes.normal,_=f.groups,b=f.drawRange;if(h!==null)if(Array.isArray(d))for(let A=0,w=_.length;A<w;A++){const y=_[A],S=d[y.materialIndex],D=Math.max(y.start,b.start),U=Math.min(h.count,Math.min(y.start+y.count,b.start+b.count));for(let O=D,G=U;O<G;O+=3){const z=h.getX(O),I=h.getX(O+1),j=h.getX(O+2);c=iu(this,S,n,s,x,v,p,z,I,j),c&&(c.faceIndex=Math.floor(O/3),c.face.materialIndex=y.materialIndex,a.push(c))}}else{const A=Math.max(0,b.start),w=Math.min(h.count,b.start+b.count);for(let y=A,S=w;y<S;y+=3){const D=h.getX(y),U=h.getX(y+1),O=h.getX(y+2);c=iu(this,d,n,s,x,v,p,D,U,O),c&&(c.faceIndex=Math.floor(y/3),a.push(c))}}else if(g!==void 0)if(Array.isArray(d))for(let A=0,w=_.length;A<w;A++){const y=_[A],S=d[y.materialIndex],D=Math.max(y.start,b.start),U=Math.min(g.count,Math.min(y.start+y.count,b.start+b.count));for(let O=D,G=U;O<G;O+=3){const z=O,I=O+1,j=O+2;c=iu(this,S,n,s,x,v,p,z,I,j),c&&(c.faceIndex=Math.floor(O/3),c.face.materialIndex=y.materialIndex,a.push(c))}}else{const A=Math.max(0,b.start),w=Math.min(g.count,b.start+b.count);for(let y=A,S=w;y<S;y+=3){const D=y,U=y+1,O=y+2;c=iu(this,d,n,s,x,v,p,D,U,O),c&&(c.faceIndex=Math.floor(y/3),a.push(c))}}}}function EM(o,n,a,s,c,f,d,h){let g;if(n.side===Zn?g=s.intersectTriangle(d,f,c,!0,h):g=s.intersectTriangle(c,f,d,n.side===fr,h),g===null)return null;nu.copy(h),nu.applyMatrix4(o.matrixWorld);const x=a.ray.origin.distanceTo(nu);return x<a.near||x>a.far?null:{distance:x,point:nu.clone(),object:o}}function iu(o,n,a,s,c,f,d,h,g,x){o.getVertexPosition(h,Jc),o.getVertexPosition(g,$c),o.getVertexPosition(x,eu);const v=EM(o,n,a,s,Jc,$c,eu,x_);if(v){const p=new le;Ni.getBarycoord(x_,Jc,$c,eu,p),c&&(v.uv=Ni.getInterpolatedAttribute(c,h,g,x,p,new Ut)),f&&(v.uv1=Ni.getInterpolatedAttribute(f,h,g,x,p,new Ut)),d&&(v.normal=Ni.getInterpolatedAttribute(d,h,g,x,p,new le),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));const _={a:h,b:g,c:x,normal:new le,materialIndex:0};Ni.getNormal(Jc,$c,eu,_.normal),v.face=_,v.barycoord=p}return v}class pl extends Oi{constructor(n=1,a=1,s=1,c=1,f=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:n,height:a,depth:s,widthSegments:c,heightSegments:f,depthSegments:d};const h=this;c=Math.floor(c),f=Math.floor(f),d=Math.floor(d);const g=[],x=[],v=[],p=[];let _=0,b=0;A("z","y","x",-1,-1,s,a,n,d,f,0),A("z","y","x",1,-1,s,a,-n,d,f,1),A("x","z","y",1,1,n,s,a,c,d,2),A("x","z","y",1,-1,n,s,-a,c,d,3),A("x","y","z",1,-1,n,a,s,c,f,4),A("x","y","z",-1,-1,n,a,-s,c,f,5),this.setIndex(g),this.setAttribute("position",new Zi(x,3)),this.setAttribute("normal",new Zi(v,3)),this.setAttribute("uv",new Zi(p,2));function A(w,y,S,D,U,O,G,z,I,j,N){const C=O/I,k=G/j,ne=O/2,ce=G/2,xe=z/2,fe=I+1,Z=j+1;let se=0,Q=0;const _e=new le;for(let ve=0;ve<Z;ve++){const je=ve*k-ce;for(let ft=0;ft<fe;ft++){const Mt=ft*C-ne;_e[w]=Mt*D,_e[y]=je*U,_e[S]=xe,x.push(_e.x,_e.y,_e.z),_e[w]=0,_e[y]=0,_e[S]=z>0?1:-1,v.push(_e.x,_e.y,_e.z),p.push(ft/I),p.push(1-ve/j),se+=1}}for(let ve=0;ve<j;ve++)for(let je=0;je<I;je++){const ft=_+je+fe*ve,Mt=_+je+fe*(ve+1),B=_+(je+1)+fe*(ve+1),de=_+(je+1)+fe*ve;g.push(ft,Mt,de),g.push(Mt,B,de),Q+=6}h.addGroup(b,Q,N),b+=Q,_+=se}}copy(n){return super.copy(n),this.parameters=Object.assign({},n.parameters),this}static fromJSON(n){return new pl(n.width,n.height,n.depth,n.widthSegments,n.heightSegments,n.depthSegments)}}function $s(o){const n={};for(const a in o){n[a]={};for(const s in o[a]){const c=o[a][s];c&&(c.isColor||c.isMatrix3||c.isMatrix4||c.isVector2||c.isVector3||c.isVector4||c.isTexture||c.isQuaternion)?c.isRenderTargetTexture?(pt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),n[a][s]=null):n[a][s]=c.clone():Array.isArray(c)?n[a][s]=c.slice():n[a][s]=c}}return n}function Fn(o){const n={};for(let a=0;a<o.length;a++){const s=$s(o[a]);for(const c in s)n[c]=s[c]}return n}function TM(o){const n=[];for(let a=0;a<o.length;a++)n.push(o[a].clone());return n}function pv(o){const n=o.getRenderTarget();return n===null?o.outputColorSpace:n.isXRRenderTarget===!0?n.texture.colorSpace:Ot.workingColorSpace}const AM={clone:$s,merge:Fn};var RM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,CM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ra extends no{constructor(n){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=RM,this.fragmentShader=CM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,n!==void 0&&this.setValues(n)}copy(n){return super.copy(n),this.fragmentShader=n.fragmentShader,this.vertexShader=n.vertexShader,this.uniforms=$s(n.uniforms),this.uniformsGroups=TM(n.uniformsGroups),this.defines=Object.assign({},n.defines),this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this.fog=n.fog,this.lights=n.lights,this.clipping=n.clipping,this.extensions=Object.assign({},n.extensions),this.glslVersion=n.glslVersion,this}toJSON(n){const a=super.toJSON(n);a.glslVersion=this.glslVersion,a.uniforms={};for(const c in this.uniforms){const d=this.uniforms[c].value;d&&d.isTexture?a.uniforms[c]={type:"t",value:d.toJSON(n).uuid}:d&&d.isColor?a.uniforms[c]={type:"c",value:d.getHex()}:d&&d.isVector2?a.uniforms[c]={type:"v2",value:d.toArray()}:d&&d.isVector3?a.uniforms[c]={type:"v3",value:d.toArray()}:d&&d.isVector4?a.uniforms[c]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?a.uniforms[c]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?a.uniforms[c]={type:"m4",value:d.toArray()}:a.uniforms[c]={value:d}}Object.keys(this.defines).length>0&&(a.defines=this.defines),a.vertexShader=this.vertexShader,a.fragmentShader=this.fragmentShader,a.lights=this.lights,a.clipping=this.clipping;const s={};for(const c in this.extensions)this.extensions[c]===!0&&(s[c]=!0);return Object.keys(s).length>0&&(a.extensions=s),a}}class mv extends Kn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pn,this.projectionMatrix=new pn,this.projectionMatrixInverse=new pn,this.coordinateSystem=Wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(n,a){return super.copy(n,a),this.matrixWorldInverse.copy(n.matrixWorldInverse),this.projectionMatrix.copy(n.projectionMatrix),this.projectionMatrixInverse.copy(n.projectionMatrixInverse),this.coordinateSystem=n.coordinateSystem,this}getWorldDirection(n){return super.getWorldDirection(n).negate()}updateMatrixWorld(n){super.updateMatrixWorld(n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(n,a){super.updateWorldMatrix(n,a),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const or=new le,g_=new Ut,__=new Ut;class Si extends mv{constructor(n=50,a=1,s=.1,c=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=n,this.zoom=1,this.near=s,this.far=c,this.focus=10,this.aspect=a,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(n,a){return super.copy(n,a),this.fov=n.fov,this.zoom=n.zoom,this.near=n.near,this.far=n.far,this.focus=n.focus,this.aspect=n.aspect,this.view=n.view===null?null:Object.assign({},n.view),this.filmGauge=n.filmGauge,this.filmOffset=n.filmOffset,this}setFocalLength(n){const a=.5*this.getFilmHeight()/n;this.fov=_p*2*Math.atan(a),this.updateProjectionMatrix()}getFocalLength(){const n=Math.tan(nh*.5*this.fov);return .5*this.getFilmHeight()/n}getEffectiveFOV(){return _p*2*Math.atan(Math.tan(nh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(n,a,s){or.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(or.x,or.y).multiplyScalar(-n/or.z),or.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(or.x,or.y).multiplyScalar(-n/or.z)}getViewSize(n,a){return this.getViewBounds(n,g_,__),a.subVectors(__,g_)}setViewOffset(n,a,s,c,f,d){this.aspect=n/a,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=n,this.view.fullHeight=a,this.view.offsetX=s,this.view.offsetY=c,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const n=this.near;let a=n*Math.tan(nh*.5*this.fov)/this.zoom,s=2*a,c=this.aspect*s,f=-.5*c;const d=this.view;if(this.view!==null&&this.view.enabled){const g=d.fullWidth,x=d.fullHeight;f+=d.offsetX*c/g,a-=d.offsetY*s/x,c*=d.width/g,s*=d.height/x}const h=this.filmOffset;h!==0&&(f+=n*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+c,a,a-s,n,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(n){const a=super.toJSON(n);return a.object.fov=this.fov,a.object.zoom=this.zoom,a.object.near=this.near,a.object.far=this.far,a.object.focus=this.focus,a.object.aspect=this.aspect,this.view!==null&&(a.object.view=Object.assign({},this.view)),a.object.filmGauge=this.filmGauge,a.object.filmOffset=this.filmOffset,a}}const Xs=-90,js=1;class wM extends Kn{constructor(n,a,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const c=new Si(Xs,js,n,a);c.layers=this.layers,this.add(c);const f=new Si(Xs,js,n,a);f.layers=this.layers,this.add(f);const d=new Si(Xs,js,n,a);d.layers=this.layers,this.add(d);const h=new Si(Xs,js,n,a);h.layers=this.layers,this.add(h);const g=new Si(Xs,js,n,a);g.layers=this.layers,this.add(g);const x=new Si(Xs,js,n,a);x.layers=this.layers,this.add(x)}updateCoordinateSystem(){const n=this.coordinateSystem,a=this.children.concat(),[s,c,f,d,h,g]=a;for(const x of a)this.remove(x);if(n===Wi)s.up.set(0,1,0),s.lookAt(1,0,0),c.up.set(0,1,0),c.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),g.up.set(0,1,0),g.lookAt(0,0,-1);else if(n===mu)s.up.set(0,-1,0),s.lookAt(-1,0,0),c.up.set(0,-1,0),c.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),g.up.set(0,-1,0),g.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+n);for(const x of a)this.add(x),x.updateMatrixWorld()}update(n,a){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:c}=this;this.coordinateSystem!==n.coordinateSystem&&(this.coordinateSystem=n.coordinateSystem,this.updateCoordinateSystem());const[f,d,h,g,x,v]=this.children,p=n.getRenderTarget(),_=n.getActiveCubeFace(),b=n.getActiveMipmapLevel(),A=n.xr.enabled;n.xr.enabled=!1;const w=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,n.setRenderTarget(s,0,c),n.render(a,f),n.setRenderTarget(s,1,c),n.render(a,d),n.setRenderTarget(s,2,c),n.render(a,h),n.setRenderTarget(s,3,c),n.render(a,g),n.setRenderTarget(s,4,c),n.render(a,x),s.texture.generateMipmaps=w,n.setRenderTarget(s,5,c),n.render(a,v),n.setRenderTarget(p,_,b),n.xr.enabled=A,s.texture.needsPMREMUpdate=!0}}class xv extends Gn{constructor(n=[],a=Ks,s,c,f,d,h,g,x,v){super(n,a,s,c,f,d,h,g,x,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(n){this.image=n}}class DM extends Yr{constructor(n=1,a={}){super(n,n,a),this.isWebGLCubeRenderTarget=!0;const s={width:n,height:n,depth:1},c=[s,s,s,s,s,s];this.texture=new xv(c),this._setTextureOptions(a),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,a){this.texture.type=a.type,this.texture.colorSpace=a.colorSpace,this.texture.generateMipmaps=a.generateMipmaps,this.texture.minFilter=a.minFilter,this.texture.magFilter=a.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},c=new pl(5,5,5),f=new Ra({name:"CubemapFromEquirect",uniforms:$s(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Zn,blending:Ma});f.uniforms.tEquirect.value=a;const d=new Aa(c,f),h=a.minFilter;return a.minFilter===jr&&(a.minFilter=yi),new wM(1,10,this).update(n,d),a.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(n,a=!0,s=!0,c=!0){const f=n.getRenderTarget();for(let d=0;d<6;d++)n.setRenderTarget(this,d),n.clear(a,s,c);n.setRenderTarget(f)}}class al extends Kn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const NM={type:"move"};class Eh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new al,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new al,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new le,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new le),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new al,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new le,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new le),this._grip}dispatchEvent(n){return this._targetRay!==null&&this._targetRay.dispatchEvent(n),this._grip!==null&&this._grip.dispatchEvent(n),this._hand!==null&&this._hand.dispatchEvent(n),this}connect(n){if(n&&n.hand){const a=this._hand;if(a)for(const s of n.hand.values())this._getHandJoint(a,s)}return this.dispatchEvent({type:"connected",data:n}),this}disconnect(n){return this.dispatchEvent({type:"disconnected",data:n}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(n,a,s){let c=null,f=null,d=null;const h=this._targetRay,g=this._grip,x=this._hand;if(n&&a.session.visibilityState!=="visible-blurred"){if(x&&n.hand){d=!0;for(const w of n.hand.values()){const y=a.getJointPose(w,s),S=this._getHandJoint(x,w);y!==null&&(S.matrix.fromArray(y.transform.matrix),S.matrix.decompose(S.position,S.rotation,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=y.radius),S.visible=y!==null}const v=x.joints["index-finger-tip"],p=x.joints["thumb-tip"],_=v.position.distanceTo(p.position),b=.02,A=.005;x.inputState.pinching&&_>b+A?(x.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:n.handedness,target:this})):!x.inputState.pinching&&_<=b-A&&(x.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:n.handedness,target:this}))}else g!==null&&n.gripSpace&&(f=a.getPose(n.gripSpace,s),f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,f.linearVelocity?(g.hasLinearVelocity=!0,g.linearVelocity.copy(f.linearVelocity)):g.hasLinearVelocity=!1,f.angularVelocity?(g.hasAngularVelocity=!0,g.angularVelocity.copy(f.angularVelocity)):g.hasAngularVelocity=!1));h!==null&&(c=a.getPose(n.targetRaySpace,s),c===null&&f!==null&&(c=f),c!==null&&(h.matrix.fromArray(c.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,c.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(c.linearVelocity)):h.hasLinearVelocity=!1,c.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(c.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(NM)))}return h!==null&&(h.visible=c!==null),g!==null&&(g.visible=f!==null),x!==null&&(x.visible=d!==null),this}_getHandJoint(n,a){if(n.joints[a.jointName]===void 0){const s=new al;s.matrixAutoUpdate=!1,s.visible=!1,n.joints[a.jointName]=s,n.add(s)}return n.joints[a.jointName]}}class UM extends Kn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ki,this.environmentIntensity=1,this.environmentRotation=new Ki,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(n,a){return super.copy(n,a),n.background!==null&&(this.background=n.background.clone()),n.environment!==null&&(this.environment=n.environment.clone()),n.fog!==null&&(this.fog=n.fog.clone()),this.backgroundBlurriness=n.backgroundBlurriness,this.backgroundIntensity=n.backgroundIntensity,this.backgroundRotation.copy(n.backgroundRotation),this.environmentIntensity=n.environmentIntensity,this.environmentRotation.copy(n.environmentRotation),n.overrideMaterial!==null&&(this.overrideMaterial=n.overrideMaterial.clone()),this.matrixAutoUpdate=n.matrixAutoUpdate,this}toJSON(n){const a=super.toJSON(n);return this.fog!==null&&(a.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(a.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(a.object.backgroundIntensity=this.backgroundIntensity),a.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(a.object.environmentIntensity=this.environmentIntensity),a.object.environmentRotation=this.environmentRotation.toArray(),a}}class LM extends Gn{constructor(n=null,a=1,s=1,c,f,d,h,g,x=oi,v=oi,p,_){super(null,d,h,g,x,v,c,f,p,_),this.isDataTexture=!0,this.image={data:n,width:a,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Th=new le,OM=new le,zM=new mt;class Vr{constructor(n=new le(1,0,0),a=0){this.isPlane=!0,this.normal=n,this.constant=a}set(n,a){return this.normal.copy(n),this.constant=a,this}setComponents(n,a,s,c){return this.normal.set(n,a,s),this.constant=c,this}setFromNormalAndCoplanarPoint(n,a){return this.normal.copy(n),this.constant=-a.dot(this.normal),this}setFromCoplanarPoints(n,a,s){const c=Th.subVectors(s,a).cross(OM.subVectors(n,a)).normalize();return this.setFromNormalAndCoplanarPoint(c,n),this}copy(n){return this.normal.copy(n.normal),this.constant=n.constant,this}normalize(){const n=1/this.normal.length();return this.normal.multiplyScalar(n),this.constant*=n,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(n){return this.normal.dot(n)+this.constant}distanceToSphere(n){return this.distanceToPoint(n.center)-n.radius}projectPoint(n,a){return a.copy(n).addScaledVector(this.normal,-this.distanceToPoint(n))}intersectLine(n,a){const s=n.delta(Th),c=this.normal.dot(s);if(c===0)return this.distanceToPoint(n.start)===0?a.copy(n.start):null;const f=-(n.start.dot(this.normal)+this.constant)/c;return f<0||f>1?null:a.copy(n.start).addScaledVector(s,f)}intersectsLine(n){const a=this.distanceToPoint(n.start),s=this.distanceToPoint(n.end);return a<0&&s>0||s<0&&a>0}intersectsBox(n){return n.intersectsPlane(this)}intersectsSphere(n){return n.intersectsPlane(this)}coplanarPoint(n){return n.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(n,a){const s=a||zM.getNormalMatrix(n),c=this.coplanarPoint(Th).applyMatrix4(n),f=this.normal.applyMatrix3(s).normalize();return this.constant=-c.dot(f),this}translate(n){return this.constant-=n.dot(this.normal),this}equals(n){return n.normal.equals(this.normal)&&n.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Fr=new vu,PM=new Ut(.5,.5),au=new le;class gv{constructor(n=new Vr,a=new Vr,s=new Vr,c=new Vr,f=new Vr,d=new Vr){this.planes=[n,a,s,c,f,d]}set(n,a,s,c,f,d){const h=this.planes;return h[0].copy(n),h[1].copy(a),h[2].copy(s),h[3].copy(c),h[4].copy(f),h[5].copy(d),this}copy(n){const a=this.planes;for(let s=0;s<6;s++)a[s].copy(n.planes[s]);return this}setFromProjectionMatrix(n,a=Wi,s=!1){const c=this.planes,f=n.elements,d=f[0],h=f[1],g=f[2],x=f[3],v=f[4],p=f[5],_=f[6],b=f[7],A=f[8],w=f[9],y=f[10],S=f[11],D=f[12],U=f[13],O=f[14],G=f[15];if(c[0].setComponents(x-d,b-v,S-A,G-D).normalize(),c[1].setComponents(x+d,b+v,S+A,G+D).normalize(),c[2].setComponents(x+h,b+p,S+w,G+U).normalize(),c[3].setComponents(x-h,b-p,S-w,G-U).normalize(),s)c[4].setComponents(g,_,y,O).normalize(),c[5].setComponents(x-g,b-_,S-y,G-O).normalize();else if(c[4].setComponents(x-g,b-_,S-y,G-O).normalize(),a===Wi)c[5].setComponents(x+g,b+_,S+y,G+O).normalize();else if(a===mu)c[5].setComponents(g,_,y,O).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+a);return this}intersectsObject(n){if(n.boundingSphere!==void 0)n.boundingSphere===null&&n.computeBoundingSphere(),Fr.copy(n.boundingSphere).applyMatrix4(n.matrixWorld);else{const a=n.geometry;a.boundingSphere===null&&a.computeBoundingSphere(),Fr.copy(a.boundingSphere).applyMatrix4(n.matrixWorld)}return this.intersectsSphere(Fr)}intersectsSprite(n){Fr.center.set(0,0,0);const a=PM.distanceTo(n.center);return Fr.radius=.7071067811865476+a,Fr.applyMatrix4(n.matrixWorld),this.intersectsSphere(Fr)}intersectsSphere(n){const a=this.planes,s=n.center,c=-n.radius;for(let f=0;f<6;f++)if(a[f].distanceToPoint(s)<c)return!1;return!0}intersectsBox(n){const a=this.planes;for(let s=0;s<6;s++){const c=a[s];if(au.x=c.normal.x>0?n.max.x:n.min.x,au.y=c.normal.y>0?n.max.y:n.min.y,au.z=c.normal.z>0?n.max.z:n.min.z,c.distanceToPoint(au)<0)return!1}return!0}containsPoint(n){const a=this.planes;for(let s=0;s<6;s++)if(a[s].distanceToPoint(n)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class _v extends no{constructor(n){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(n)}copy(n){return super.copy(n),this.color.copy(n.color),this.map=n.map,this.alphaMap=n.alphaMap,this.size=n.size,this.sizeAttenuation=n.sizeAttenuation,this.fog=n.fog,this}}const v_=new pn,vp=new lv,ru=new vu,su=new le;class IM extends Kn{constructor(n=new Oi,a=new _v){super(),this.isPoints=!0,this.type="Points",this.geometry=n,this.material=a,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(n,a){return super.copy(n,a),this.material=Array.isArray(n.material)?n.material.slice():n.material,this.geometry=n.geometry,this}raycast(n,a){const s=this.geometry,c=this.matrixWorld,f=n.params.Points.threshold,d=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),ru.copy(s.boundingSphere),ru.applyMatrix4(c),ru.radius+=f,n.ray.intersectsSphere(ru)===!1)return;v_.copy(c).invert(),vp.copy(n.ray).applyMatrix4(v_);const h=f/((this.scale.x+this.scale.y+this.scale.z)/3),g=h*h,x=s.index,p=s.attributes.position;if(x!==null){const _=Math.max(0,d.start),b=Math.min(x.count,d.start+d.count);for(let A=_,w=b;A<w;A++){const y=x.getX(A);su.fromBufferAttribute(p,y),S_(su,y,g,c,n,a,this)}}else{const _=Math.max(0,d.start),b=Math.min(p.count,d.start+d.count);for(let A=_,w=b;A<w;A++)su.fromBufferAttribute(p,A),S_(su,A,g,c,n,a,this)}}updateMorphTargets(){const a=this.geometry.morphAttributes,s=Object.keys(a);if(s.length>0){const c=a[s[0]];if(c!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,d=c.length;f<d;f++){const h=c[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=f}}}}}function S_(o,n,a,s,c,f,d){const h=vp.distanceSqToPoint(o);if(h<a){const g=new le;vp.closestPointToPoint(o,g),g.applyMatrix4(s);const x=c.ray.origin.distanceTo(g);if(x<c.near||x>c.far)return;f.push({distance:x,distanceToRay:Math.sqrt(h),point:g,index:n,face:null,faceIndex:null,barycoord:null,object:d})}}class vv extends Gn{constructor(n,a,s=qr,c,f,d,h=oi,g=oi,x,v=ll,p=1){if(v!==ll&&v!==cl)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const _={width:n,height:a,depth:p};super(_,c,f,d,h,g,v,s,x),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(n){return super.copy(n),this.source=new Dp(Object.assign({},n.image)),this.compareFunction=n.compareFunction,this}toJSON(n){const a=super.toJSON(n);return this.compareFunction!==null&&(a.compareFunction=this.compareFunction),a}}class Sv extends Gn{constructor(n=null){super(),this.sourceTexture=n,this.isExternalTexture=!0}copy(n){return super.copy(n),this.sourceTexture=n.sourceTexture,this}}class Np extends Oi{constructor(n=[],a=[],s=1,c=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:n,indices:a,radius:s,detail:c};const f=[],d=[];h(c),x(s),v(),this.setAttribute("position",new Zi(f,3)),this.setAttribute("normal",new Zi(f.slice(),3)),this.setAttribute("uv",new Zi(d,2)),c===0?this.computeVertexNormals():this.normalizeNormals();function h(D){const U=new le,O=new le,G=new le;for(let z=0;z<a.length;z+=3)b(a[z+0],U),b(a[z+1],O),b(a[z+2],G),g(U,O,G,D)}function g(D,U,O,G){const z=G+1,I=[];for(let j=0;j<=z;j++){I[j]=[];const N=D.clone().lerp(O,j/z),C=U.clone().lerp(O,j/z),k=z-j;for(let ne=0;ne<=k;ne++)ne===0&&j===z?I[j][ne]=N:I[j][ne]=N.clone().lerp(C,ne/k)}for(let j=0;j<z;j++)for(let N=0;N<2*(z-j)-1;N++){const C=Math.floor(N/2);N%2===0?(_(I[j][C+1]),_(I[j+1][C]),_(I[j][C])):(_(I[j][C+1]),_(I[j+1][C+1]),_(I[j+1][C]))}}function x(D){const U=new le;for(let O=0;O<f.length;O+=3)U.x=f[O+0],U.y=f[O+1],U.z=f[O+2],U.normalize().multiplyScalar(D),f[O+0]=U.x,f[O+1]=U.y,f[O+2]=U.z}function v(){const D=new le;for(let U=0;U<f.length;U+=3){D.x=f[U+0],D.y=f[U+1],D.z=f[U+2];const O=y(D)/2/Math.PI+.5,G=S(D)/Math.PI+.5;d.push(O,1-G)}A(),p()}function p(){for(let D=0;D<d.length;D+=6){const U=d[D+0],O=d[D+2],G=d[D+4],z=Math.max(U,O,G),I=Math.min(U,O,G);z>.9&&I<.1&&(U<.2&&(d[D+0]+=1),O<.2&&(d[D+2]+=1),G<.2&&(d[D+4]+=1))}}function _(D){f.push(D.x,D.y,D.z)}function b(D,U){const O=D*3;U.x=n[O+0],U.y=n[O+1],U.z=n[O+2]}function A(){const D=new le,U=new le,O=new le,G=new le,z=new Ut,I=new Ut,j=new Ut;for(let N=0,C=0;N<f.length;N+=9,C+=6){D.set(f[N+0],f[N+1],f[N+2]),U.set(f[N+3],f[N+4],f[N+5]),O.set(f[N+6],f[N+7],f[N+8]),z.set(d[C+0],d[C+1]),I.set(d[C+2],d[C+3]),j.set(d[C+4],d[C+5]),G.copy(D).add(U).add(O).divideScalar(3);const k=y(G);w(z,C+0,D,k),w(I,C+2,U,k),w(j,C+4,O,k)}}function w(D,U,O,G){G<0&&D.x===1&&(d[U]=D.x-1),O.x===0&&O.z===0&&(d[U]=G/2/Math.PI+.5)}function y(D){return Math.atan2(D.z,-D.x)}function S(D){return Math.atan2(-D.y,Math.sqrt(D.x*D.x+D.z*D.z))}}copy(n){return super.copy(n),this.parameters=Object.assign({},n.parameters),this}static fromJSON(n){return new Np(n.vertices,n.indices,n.radius,n.details)}}class Up extends Np{constructor(n=1,a=0){const s=(1+Math.sqrt(5))/2,c=[-1,s,0,1,s,0,-1,-s,0,1,-s,0,0,-1,s,0,1,s,0,-1,-s,0,1,-s,s,0,-1,s,0,1,-s,0,-1,-s,0,1],f=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(c,f,n,a),this.type="IcosahedronGeometry",this.parameters={radius:n,detail:a}}static fromJSON(n){return new Up(n.radius,n.detail)}}class Su extends Oi{constructor(n=1,a=1,s=1,c=1){super(),this.type="PlaneGeometry",this.parameters={width:n,height:a,widthSegments:s,heightSegments:c};const f=n/2,d=a/2,h=Math.floor(s),g=Math.floor(c),x=h+1,v=g+1,p=n/h,_=a/g,b=[],A=[],w=[],y=[];for(let S=0;S<v;S++){const D=S*_-d;for(let U=0;U<x;U++){const O=U*p-f;A.push(O,-D,0),w.push(0,0,1),y.push(U/h),y.push(1-S/g)}}for(let S=0;S<g;S++)for(let D=0;D<h;D++){const U=D+x*S,O=D+x*(S+1),G=D+1+x*(S+1),z=D+1+x*S;b.push(U,O,z),b.push(O,G,z)}this.setIndex(b),this.setAttribute("position",new Zi(A,3)),this.setAttribute("normal",new Zi(w,3)),this.setAttribute("uv",new Zi(y,2))}copy(n){return super.copy(n),this.parameters=Object.assign({},n.parameters),this}static fromJSON(n){return new Su(n.width,n.height,n.widthSegments,n.heightSegments)}}class BM extends no{constructor(n){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=av,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ki,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(n)}copy(n){return super.copy(n),this.defines={STANDARD:""},this.color.copy(n.color),this.roughness=n.roughness,this.metalness=n.metalness,this.map=n.map,this.lightMap=n.lightMap,this.lightMapIntensity=n.lightMapIntensity,this.aoMap=n.aoMap,this.aoMapIntensity=n.aoMapIntensity,this.emissive.copy(n.emissive),this.emissiveMap=n.emissiveMap,this.emissiveIntensity=n.emissiveIntensity,this.bumpMap=n.bumpMap,this.bumpScale=n.bumpScale,this.normalMap=n.normalMap,this.normalMapType=n.normalMapType,this.normalScale.copy(n.normalScale),this.displacementMap=n.displacementMap,this.displacementScale=n.displacementScale,this.displacementBias=n.displacementBias,this.roughnessMap=n.roughnessMap,this.metalnessMap=n.metalnessMap,this.alphaMap=n.alphaMap,this.envMap=n.envMap,this.envMapRotation.copy(n.envMapRotation),this.envMapIntensity=n.envMapIntensity,this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this.wireframeLinecap=n.wireframeLinecap,this.wireframeLinejoin=n.wireframeLinejoin,this.flatShading=n.flatShading,this.fog=n.fog,this}}class FM extends BM{constructor(n){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ut(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return At(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(a){this.ior=(1+.4*a)/(1-.4*a)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Nt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Nt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Nt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(n)}get anisotropy(){return this._anisotropy}set anisotropy(n){this._anisotropy>0!=n>0&&this.version++,this._anisotropy=n}get clearcoat(){return this._clearcoat}set clearcoat(n){this._clearcoat>0!=n>0&&this.version++,this._clearcoat=n}get iridescence(){return this._iridescence}set iridescence(n){this._iridescence>0!=n>0&&this.version++,this._iridescence=n}get dispersion(){return this._dispersion}set dispersion(n){this._dispersion>0!=n>0&&this.version++,this._dispersion=n}get sheen(){return this._sheen}set sheen(n){this._sheen>0!=n>0&&this.version++,this._sheen=n}get transmission(){return this._transmission}set transmission(n){this._transmission>0!=n>0&&this.version++,this._transmission=n}copy(n){return super.copy(n),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=n.anisotropy,this.anisotropyRotation=n.anisotropyRotation,this.anisotropyMap=n.anisotropyMap,this.clearcoat=n.clearcoat,this.clearcoatMap=n.clearcoatMap,this.clearcoatRoughness=n.clearcoatRoughness,this.clearcoatRoughnessMap=n.clearcoatRoughnessMap,this.clearcoatNormalMap=n.clearcoatNormalMap,this.clearcoatNormalScale.copy(n.clearcoatNormalScale),this.dispersion=n.dispersion,this.ior=n.ior,this.iridescence=n.iridescence,this.iridescenceMap=n.iridescenceMap,this.iridescenceIOR=n.iridescenceIOR,this.iridescenceThicknessRange=[...n.iridescenceThicknessRange],this.iridescenceThicknessMap=n.iridescenceThicknessMap,this.sheen=n.sheen,this.sheenColor.copy(n.sheenColor),this.sheenColorMap=n.sheenColorMap,this.sheenRoughness=n.sheenRoughness,this.sheenRoughnessMap=n.sheenRoughnessMap,this.transmission=n.transmission,this.transmissionMap=n.transmissionMap,this.thickness=n.thickness,this.thicknessMap=n.thicknessMap,this.attenuationDistance=n.attenuationDistance,this.attenuationColor.copy(n.attenuationColor),this.specularIntensity=n.specularIntensity,this.specularIntensityMap=n.specularIntensityMap,this.specularColor.copy(n.specularColor),this.specularColorMap=n.specularColorMap,this}}class HM extends no{constructor(n){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zb,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(n)}copy(n){return super.copy(n),this.depthPacking=n.depthPacking,this.map=n.map,this.alphaMap=n.alphaMap,this.displacementMap=n.displacementMap,this.displacementScale=n.displacementScale,this.displacementBias=n.displacementBias,this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this}}class GM extends no{constructor(n){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(n)}copy(n){return super.copy(n),this.map=n.map,this.alphaMap=n.alphaMap,this.displacementMap=n.displacementMap,this.displacementScale=n.displacementScale,this.displacementBias=n.displacementBias,this}}class VM extends mv{constructor(n=-1,a=1,s=1,c=-1,f=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=n,this.right=a,this.top=s,this.bottom=c,this.near=f,this.far=d,this.updateProjectionMatrix()}copy(n,a){return super.copy(n,a),this.left=n.left,this.right=n.right,this.top=n.top,this.bottom=n.bottom,this.near=n.near,this.far=n.far,this.zoom=n.zoom,this.view=n.view===null?null:Object.assign({},n.view),this}setViewOffset(n,a,s,c,f,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=n,this.view.fullHeight=a,this.view.offsetX=s,this.view.offsetY=c,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const n=(this.right-this.left)/(2*this.zoom),a=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,c=(this.top+this.bottom)/2;let f=s-n,d=s+n,h=c+a,g=c-a;if(this.view!==null&&this.view.enabled){const x=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=x*this.view.offsetX,d=f+x*this.view.width,h-=v*this.view.offsetY,g=h-v*this.view.height}this.projectionMatrix.makeOrthographic(f,d,h,g,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(n){const a=super.toJSON(n);return a.object.zoom=this.zoom,a.object.left=this.left,a.object.right=this.right,a.object.top=this.top,a.object.bottom=this.bottom,a.object.near=this.near,a.object.far=this.far,this.view!==null&&(a.object.view=Object.assign({},this.view)),a}}class kM extends Si{constructor(n=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=n}}class XM{constructor(n=!0){this.autoStart=n,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let n=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const a=performance.now();n=(a-this.oldTime)/1e3,this.oldTime=a,this.elapsedTime+=n}return n}}function y_(o,n,a,s){const c=jM(s);switch(a){case tv:return o*n;case iv:return o*n/c.components*c.byteLength;case Ap:return o*n/c.components*c.byteLength;case Rp:return o*n*2/c.components*c.byteLength;case Cp:return o*n*2/c.components*c.byteLength;case nv:return o*n*3/c.components*c.byteLength;case Ui:return o*n*4/c.components*c.byteLength;case wp:return o*n*4/c.components*c.byteLength;case cu:case uu:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*8;case fu:case du:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*16;case jh:case Yh:return Math.max(o,16)*Math.max(n,8)/4;case Xh:case qh:return Math.max(o,8)*Math.max(n,8)/2;case Wh:case Zh:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*8;case Kh:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*16;case Qh:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*16;case Jh:return Math.floor((o+4)/5)*Math.floor((n+3)/4)*16;case $h:return Math.floor((o+4)/5)*Math.floor((n+4)/5)*16;case ep:return Math.floor((o+5)/6)*Math.floor((n+4)/5)*16;case tp:return Math.floor((o+5)/6)*Math.floor((n+5)/6)*16;case np:return Math.floor((o+7)/8)*Math.floor((n+4)/5)*16;case ip:return Math.floor((o+7)/8)*Math.floor((n+5)/6)*16;case ap:return Math.floor((o+7)/8)*Math.floor((n+7)/8)*16;case rp:return Math.floor((o+9)/10)*Math.floor((n+4)/5)*16;case sp:return Math.floor((o+9)/10)*Math.floor((n+5)/6)*16;case op:return Math.floor((o+9)/10)*Math.floor((n+7)/8)*16;case lp:return Math.floor((o+9)/10)*Math.floor((n+9)/10)*16;case cp:return Math.floor((o+11)/12)*Math.floor((n+9)/10)*16;case up:return Math.floor((o+11)/12)*Math.floor((n+11)/12)*16;case fp:case dp:case hp:return Math.ceil(o/4)*Math.ceil(n/4)*16;case pp:case mp:return Math.ceil(o/4)*Math.ceil(n/4)*8;case xp:case gp:return Math.ceil(o/4)*Math.ceil(n/4)*16}throw new Error(`Unable to determine texture byte length for ${a} format.`)}function jM(o){switch(o){case Ta:case Q_:return{byteLength:1,components:1};case sl:case J_:case eo:return{byteLength:2,components:1};case Ep:case Tp:return{byteLength:2,components:4};case qr:case Mp:case ba:return{byteLength:4,components:1};case $_:case ev:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:bp}}));typeof window<"u"&&(window.__THREE__?pt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=bp);function yv(){let o=null,n=!1,a=null,s=null;function c(f,d){a(f,d),s=o.requestAnimationFrame(c)}return{start:function(){n!==!0&&a!==null&&(s=o.requestAnimationFrame(c),n=!0)},stop:function(){o.cancelAnimationFrame(s),n=!1},setAnimationLoop:function(f){a=f},setContext:function(f){o=f}}}function qM(o){const n=new WeakMap;function a(h,g){const x=h.array,v=h.usage,p=x.byteLength,_=o.createBuffer();o.bindBuffer(g,_),o.bufferData(g,x,v),h.onUploadCallback();let b;if(x instanceof Float32Array)b=o.FLOAT;else if(typeof Float16Array<"u"&&x instanceof Float16Array)b=o.HALF_FLOAT;else if(x instanceof Uint16Array)h.isFloat16BufferAttribute?b=o.HALF_FLOAT:b=o.UNSIGNED_SHORT;else if(x instanceof Int16Array)b=o.SHORT;else if(x instanceof Uint32Array)b=o.UNSIGNED_INT;else if(x instanceof Int32Array)b=o.INT;else if(x instanceof Int8Array)b=o.BYTE;else if(x instanceof Uint8Array)b=o.UNSIGNED_BYTE;else if(x instanceof Uint8ClampedArray)b=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+x);return{buffer:_,type:b,bytesPerElement:x.BYTES_PER_ELEMENT,version:h.version,size:p}}function s(h,g,x){const v=g.array,p=g.updateRanges;if(o.bindBuffer(x,h),p.length===0)o.bufferSubData(x,0,v);else{p.sort((b,A)=>b.start-A.start);let _=0;for(let b=1;b<p.length;b++){const A=p[_],w=p[b];w.start<=A.start+A.count+1?A.count=Math.max(A.count,w.start+w.count-A.start):(++_,p[_]=w)}p.length=_+1;for(let b=0,A=p.length;b<A;b++){const w=p[b];o.bufferSubData(x,w.start*v.BYTES_PER_ELEMENT,v,w.start,w.count)}g.clearUpdateRanges()}g.onUploadCallback()}function c(h){return h.isInterleavedBufferAttribute&&(h=h.data),n.get(h)}function f(h){h.isInterleavedBufferAttribute&&(h=h.data);const g=n.get(h);g&&(o.deleteBuffer(g.buffer),n.delete(h))}function d(h,g){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const v=n.get(h);(!v||v.version<h.version)&&n.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const x=n.get(h);if(x===void 0)n.set(h,a(h,g));else if(x.version<h.version){if(x.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(x.buffer,h,g),x.version=h.version}}return{get:c,remove:f,update:d}}var YM=`#ifdef USE_ALPHAHASH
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
#endif`,r3=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,s3=`#ifdef USE_IRIDESCENCE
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
#endif`,o3=`#ifdef USE_BUMPMAP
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
#endif`,l3=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_3=`vec3 transformedNormal = objectNormal;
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
#endif`,v3=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,S3=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,y3=`#ifdef USE_EMISSIVEMAP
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
#endif`,D3=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,N3=`#ifdef USE_FOG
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
}`,z3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,P3=`LambertMaterial material;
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
material.specularStrength = specularStrength;`,k3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,X3=`PhysicalMaterial material;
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
#endif`,j3=`uniform sampler2D dfgLUT;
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
#endif`,rE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sE=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,oE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lE=`#ifdef USE_MORPHTARGETS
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
#endif`,_E=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,SE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
#endif`,DE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,NE=`float getShadowMask() {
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
#endif`,zE=`#ifdef USE_SKINNING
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
#endif`,PE=`float specularStrength;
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
#endif`,kE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,XE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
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
}`,r1=`uniform vec3 diffuse;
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
}`,s1=`#include <common>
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
}`,o1=`uniform vec3 diffuse;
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
}`,l1=`#define LAMBERT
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
}`,_1=`#define TOON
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
}`,v1=`#define TOON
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
}`,S1=`uniform float size;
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
}`,y1=`uniform vec3 diffuse;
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
}`,gt={alphahash_fragment:YM,alphahash_pars_fragment:WM,alphamap_fragment:ZM,alphamap_pars_fragment:KM,alphatest_fragment:QM,alphatest_pars_fragment:JM,aomap_fragment:$M,aomap_pars_fragment:e3,batching_pars_vertex:t3,batching_vertex:n3,begin_vertex:i3,beginnormal_vertex:a3,bsdfs:r3,iridescence_fragment:s3,bumpmap_pars_fragment:o3,clipping_planes_fragment:l3,clipping_planes_pars_fragment:c3,clipping_planes_pars_vertex:u3,clipping_planes_vertex:f3,color_fragment:d3,color_pars_fragment:h3,color_pars_vertex:p3,color_vertex:m3,common:x3,cube_uv_reflection_fragment:g3,defaultnormal_vertex:_3,displacementmap_pars_vertex:v3,displacementmap_vertex:S3,emissivemap_fragment:y3,emissivemap_pars_fragment:b3,colorspace_fragment:M3,colorspace_pars_fragment:E3,envmap_fragment:T3,envmap_common_pars_fragment:A3,envmap_pars_fragment:R3,envmap_pars_vertex:C3,envmap_physical_pars_fragment:F3,envmap_vertex:w3,fog_vertex:D3,fog_pars_vertex:N3,fog_fragment:U3,fog_pars_fragment:L3,gradientmap_pars_fragment:O3,lightmap_pars_fragment:z3,lights_lambert_fragment:P3,lights_lambert_pars_fragment:I3,lights_pars_begin:B3,lights_toon_fragment:H3,lights_toon_pars_fragment:G3,lights_phong_fragment:V3,lights_phong_pars_fragment:k3,lights_physical_fragment:X3,lights_physical_pars_fragment:j3,lights_fragment_begin:q3,lights_fragment_maps:Y3,lights_fragment_end:W3,logdepthbuf_fragment:Z3,logdepthbuf_pars_fragment:K3,logdepthbuf_pars_vertex:Q3,logdepthbuf_vertex:J3,map_fragment:$3,map_pars_fragment:eE,map_particle_fragment:tE,map_particle_pars_fragment:nE,metalnessmap_fragment:iE,metalnessmap_pars_fragment:aE,morphinstance_vertex:rE,morphcolor_vertex:sE,morphnormal_vertex:oE,morphtarget_pars_vertex:lE,morphtarget_vertex:cE,normal_fragment_begin:uE,normal_fragment_maps:fE,normal_pars_fragment:dE,normal_pars_vertex:hE,normal_vertex:pE,normalmap_pars_fragment:mE,clearcoat_normal_fragment_begin:xE,clearcoat_normal_fragment_maps:gE,clearcoat_pars_fragment:_E,iridescence_pars_fragment:vE,opaque_fragment:SE,packing:yE,premultiplied_alpha_fragment:bE,project_vertex:ME,dithering_fragment:EE,dithering_pars_fragment:TE,roughnessmap_fragment:AE,roughnessmap_pars_fragment:RE,shadowmap_pars_fragment:CE,shadowmap_pars_vertex:wE,shadowmap_vertex:DE,shadowmask_pars_fragment:NE,skinbase_vertex:UE,skinning_pars_vertex:LE,skinning_vertex:OE,skinnormal_vertex:zE,specularmap_fragment:PE,specularmap_pars_fragment:IE,tonemapping_fragment:BE,tonemapping_pars_fragment:FE,transmission_fragment:HE,transmission_pars_fragment:GE,uv_pars_fragment:VE,uv_pars_vertex:kE,uv_vertex:XE,worldpos_vertex:jE,background_vert:qE,background_frag:YE,backgroundCube_vert:WE,backgroundCube_frag:ZE,cube_vert:KE,cube_frag:QE,depth_vert:JE,depth_frag:$E,distanceRGBA_vert:e1,distanceRGBA_frag:t1,equirect_vert:n1,equirect_frag:i1,linedashed_vert:a1,linedashed_frag:r1,meshbasic_vert:s1,meshbasic_frag:o1,meshlambert_vert:l1,meshlambert_frag:c1,meshmatcap_vert:u1,meshmatcap_frag:f1,meshnormal_vert:d1,meshnormal_frag:h1,meshphong_vert:p1,meshphong_frag:m1,meshphysical_vert:x1,meshphysical_frag:g1,meshtoon_vert:_1,meshtoon_frag:v1,points_vert:S1,points_frag:y1,shadow_vert:b1,shadow_frag:M1,sprite_vert:E1,sprite_frag:T1},Pe={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mt}},envmap:{envMap:{value:null},envMapRotation:{value:new mt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mt},normalScale:{value:new Ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0},uvTransform:{value:new mt}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new Ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}}},Yi={basic:{uniforms:Fn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:gt.meshbasic_vert,fragmentShader:gt.meshbasic_frag},lambert:{uniforms:Fn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Nt(0)}}]),vertexShader:gt.meshlambert_vert,fragmentShader:gt.meshlambert_frag},phong:{uniforms:Fn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30}}]),vertexShader:gt.meshphong_vert,fragmentShader:gt.meshphong_frag},standard:{uniforms:Fn([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag},toon:{uniforms:Fn([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new Nt(0)}}]),vertexShader:gt.meshtoon_vert,fragmentShader:gt.meshtoon_frag},matcap:{uniforms:Fn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:gt.meshmatcap_vert,fragmentShader:gt.meshmatcap_frag},points:{uniforms:Fn([Pe.points,Pe.fog]),vertexShader:gt.points_vert,fragmentShader:gt.points_frag},dashed:{uniforms:Fn([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gt.linedashed_vert,fragmentShader:gt.linedashed_frag},depth:{uniforms:Fn([Pe.common,Pe.displacementmap]),vertexShader:gt.depth_vert,fragmentShader:gt.depth_frag},normal:{uniforms:Fn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:gt.meshnormal_vert,fragmentShader:gt.meshnormal_frag},sprite:{uniforms:Fn([Pe.sprite,Pe.fog]),vertexShader:gt.sprite_vert,fragmentShader:gt.sprite_frag},background:{uniforms:{uvTransform:{value:new mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gt.background_vert,fragmentShader:gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new mt}},vertexShader:gt.backgroundCube_vert,fragmentShader:gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gt.cube_vert,fragmentShader:gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gt.equirect_vert,fragmentShader:gt.equirect_frag},distanceRGBA:{uniforms:Fn([Pe.common,Pe.displacementmap,{referencePosition:{value:new le},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gt.distanceRGBA_vert,fragmentShader:gt.distanceRGBA_frag},shadow:{uniforms:Fn([Pe.lights,Pe.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:gt.shadow_vert,fragmentShader:gt.shadow_frag}};Yi.physical={uniforms:Fn([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mt},clearcoatNormalScale:{value:new Ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mt},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mt},transmissionSamplerSize:{value:new Ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mt},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mt},anisotropyVector:{value:new Ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mt}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag};const ou={r:0,b:0,g:0},Hr=new Ki,A1=new pn;function R1(o,n,a,s,c,f,d){const h=new Nt(0);let g=f===!0?0:1,x,v,p=null,_=0,b=null;function A(U){let O=U.isScene===!0?U.background:null;return O&&O.isTexture&&(O=(U.backgroundBlurriness>0?a:n).get(O)),O}function w(U){let O=!1;const G=A(U);G===null?S(h,g):G&&G.isColor&&(S(G,1),O=!0);const z=o.xr.getEnvironmentBlendMode();z==="additive"?s.buffers.color.setClear(0,0,0,1,d):z==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,d),(o.autoClear||O)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function y(U,O){const G=A(O);G&&(G.isCubeTexture||G.mapping===_u)?(v===void 0&&(v=new Aa(new pl(1,1,1),new Ra({name:"BackgroundCubeMaterial",uniforms:$s(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(z,I,j){this.matrixWorld.copyPosition(j.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),c.update(v)),Hr.copy(O.backgroundRotation),Hr.x*=-1,Hr.y*=-1,Hr.z*=-1,G.isCubeTexture&&G.isRenderTargetTexture===!1&&(Hr.y*=-1,Hr.z*=-1),v.material.uniforms.envMap.value=G,v.material.uniforms.flipEnvMap.value=G.isCubeTexture&&G.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=O.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(A1.makeRotationFromEuler(Hr)),v.material.toneMapped=Ot.getTransfer(G.colorSpace)!==jt,(p!==G||_!==G.version||b!==o.toneMapping)&&(v.material.needsUpdate=!0,p=G,_=G.version,b=o.toneMapping),v.layers.enableAll(),U.unshift(v,v.geometry,v.material,0,0,null)):G&&G.isTexture&&(x===void 0&&(x=new Aa(new Su(2,2),new Ra({name:"BackgroundMaterial",uniforms:$s(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:fr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),x.geometry.deleteAttribute("normal"),Object.defineProperty(x.material,"map",{get:function(){return this.uniforms.t2D.value}}),c.update(x)),x.material.uniforms.t2D.value=G,x.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,x.material.toneMapped=Ot.getTransfer(G.colorSpace)!==jt,G.matrixAutoUpdate===!0&&G.updateMatrix(),x.material.uniforms.uvTransform.value.copy(G.matrix),(p!==G||_!==G.version||b!==o.toneMapping)&&(x.material.needsUpdate=!0,p=G,_=G.version,b=o.toneMapping),x.layers.enableAll(),U.unshift(x,x.geometry,x.material,0,0,null))}function S(U,O){U.getRGB(ou,pv(o)),s.buffers.color.setClear(ou.r,ou.g,ou.b,O,d)}function D(){v!==void 0&&(v.geometry.dispose(),v.material.dispose(),v=void 0),x!==void 0&&(x.geometry.dispose(),x.material.dispose(),x=void 0)}return{getClearColor:function(){return h},setClearColor:function(U,O=1){h.set(U),g=O,S(h,g)},getClearAlpha:function(){return g},setClearAlpha:function(U){g=U,S(h,g)},render:w,addToRenderList:y,dispose:D}}function C1(o,n){const a=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},c=_(null);let f=c,d=!1;function h(C,k,ne,ce,xe){let fe=!1;const Z=p(ce,ne,k);f!==Z&&(f=Z,x(f.object)),fe=b(C,ce,ne,xe),fe&&A(C,ce,ne,xe),xe!==null&&n.update(xe,o.ELEMENT_ARRAY_BUFFER),(fe||d)&&(d=!1,O(C,k,ne,ce),xe!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,n.get(xe).buffer))}function g(){return o.createVertexArray()}function x(C){return o.bindVertexArray(C)}function v(C){return o.deleteVertexArray(C)}function p(C,k,ne){const ce=ne.wireframe===!0;let xe=s[C.id];xe===void 0&&(xe={},s[C.id]=xe);let fe=xe[k.id];fe===void 0&&(fe={},xe[k.id]=fe);let Z=fe[ce];return Z===void 0&&(Z=_(g()),fe[ce]=Z),Z}function _(C){const k=[],ne=[],ce=[];for(let xe=0;xe<a;xe++)k[xe]=0,ne[xe]=0,ce[xe]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:ne,attributeDivisors:ce,object:C,attributes:{},index:null}}function b(C,k,ne,ce){const xe=f.attributes,fe=k.attributes;let Z=0;const se=ne.getAttributes();for(const Q in se)if(se[Q].location>=0){const ve=xe[Q];let je=fe[Q];if(je===void 0&&(Q==="instanceMatrix"&&C.instanceMatrix&&(je=C.instanceMatrix),Q==="instanceColor"&&C.instanceColor&&(je=C.instanceColor)),ve===void 0||ve.attribute!==je||je&&ve.data!==je.data)return!0;Z++}return f.attributesNum!==Z||f.index!==ce}function A(C,k,ne,ce){const xe={},fe=k.attributes;let Z=0;const se=ne.getAttributes();for(const Q in se)if(se[Q].location>=0){let ve=fe[Q];ve===void 0&&(Q==="instanceMatrix"&&C.instanceMatrix&&(ve=C.instanceMatrix),Q==="instanceColor"&&C.instanceColor&&(ve=C.instanceColor));const je={};je.attribute=ve,ve&&ve.data&&(je.data=ve.data),xe[Q]=je,Z++}f.attributes=xe,f.attributesNum=Z,f.index=ce}function w(){const C=f.newAttributes;for(let k=0,ne=C.length;k<ne;k++)C[k]=0}function y(C){S(C,0)}function S(C,k){const ne=f.newAttributes,ce=f.enabledAttributes,xe=f.attributeDivisors;ne[C]=1,ce[C]===0&&(o.enableVertexAttribArray(C),ce[C]=1),xe[C]!==k&&(o.vertexAttribDivisor(C,k),xe[C]=k)}function D(){const C=f.newAttributes,k=f.enabledAttributes;for(let ne=0,ce=k.length;ne<ce;ne++)k[ne]!==C[ne]&&(o.disableVertexAttribArray(ne),k[ne]=0)}function U(C,k,ne,ce,xe,fe,Z){Z===!0?o.vertexAttribIPointer(C,k,ne,xe,fe):o.vertexAttribPointer(C,k,ne,ce,xe,fe)}function O(C,k,ne,ce){w();const xe=ce.attributes,fe=ne.getAttributes(),Z=k.defaultAttributeValues;for(const se in fe){const Q=fe[se];if(Q.location>=0){let _e=xe[se];if(_e===void 0&&(se==="instanceMatrix"&&C.instanceMatrix&&(_e=C.instanceMatrix),se==="instanceColor"&&C.instanceColor&&(_e=C.instanceColor)),_e!==void 0){const ve=_e.normalized,je=_e.itemSize,ft=n.get(_e);if(ft===void 0)continue;const Mt=ft.buffer,B=ft.type,de=ft.bytesPerElement,$=B===o.INT||B===o.UNSIGNED_INT||_e.gpuType===Mp;if(_e.isInterleavedBufferAttribute){const ie=_e.data,be=ie.stride,ze=_e.offset;if(ie.isInstancedInterleavedBuffer){for(let Re=0;Re<Q.locationSize;Re++)S(Q.location+Re,ie.meshPerAttribute);C.isInstancedMesh!==!0&&ce._maxInstanceCount===void 0&&(ce._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Re=0;Re<Q.locationSize;Re++)y(Q.location+Re);o.bindBuffer(o.ARRAY_BUFFER,Mt);for(let Re=0;Re<Q.locationSize;Re++)U(Q.location+Re,je/Q.locationSize,B,ve,be*de,(ze+je/Q.locationSize*Re)*de,$)}else{if(_e.isInstancedBufferAttribute){for(let ie=0;ie<Q.locationSize;ie++)S(Q.location+ie,_e.meshPerAttribute);C.isInstancedMesh!==!0&&ce._maxInstanceCount===void 0&&(ce._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let ie=0;ie<Q.locationSize;ie++)y(Q.location+ie);o.bindBuffer(o.ARRAY_BUFFER,Mt);for(let ie=0;ie<Q.locationSize;ie++)U(Q.location+ie,je/Q.locationSize,B,ve,je*de,je/Q.locationSize*ie*de,$)}}else if(Z!==void 0){const ve=Z[se];if(ve!==void 0)switch(ve.length){case 2:o.vertexAttrib2fv(Q.location,ve);break;case 3:o.vertexAttrib3fv(Q.location,ve);break;case 4:o.vertexAttrib4fv(Q.location,ve);break;default:o.vertexAttrib1fv(Q.location,ve)}}}}D()}function G(){j();for(const C in s){const k=s[C];for(const ne in k){const ce=k[ne];for(const xe in ce)v(ce[xe].object),delete ce[xe];delete k[ne]}delete s[C]}}function z(C){if(s[C.id]===void 0)return;const k=s[C.id];for(const ne in k){const ce=k[ne];for(const xe in ce)v(ce[xe].object),delete ce[xe];delete k[ne]}delete s[C.id]}function I(C){for(const k in s){const ne=s[k];if(ne[C.id]===void 0)continue;const ce=ne[C.id];for(const xe in ce)v(ce[xe].object),delete ce[xe];delete ne[C.id]}}function j(){N(),d=!0,f!==c&&(f=c,x(f.object))}function N(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:h,reset:j,resetDefaultState:N,dispose:G,releaseStatesOfGeometry:z,releaseStatesOfProgram:I,initAttributes:w,enableAttribute:y,disableUnusedAttributes:D}}function w1(o,n,a){let s;function c(x){s=x}function f(x,v){o.drawArrays(s,x,v),a.update(v,s,1)}function d(x,v,p){p!==0&&(o.drawArraysInstanced(s,x,v,p),a.update(v,s,p))}function h(x,v,p){if(p===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,x,0,v,0,p);let b=0;for(let A=0;A<p;A++)b+=v[A];a.update(b,s,1)}function g(x,v,p,_){if(p===0)return;const b=n.get("WEBGL_multi_draw");if(b===null)for(let A=0;A<x.length;A++)d(x[A],v[A],_[A]);else{b.multiDrawArraysInstancedWEBGL(s,x,0,v,0,_,0,p);let A=0;for(let w=0;w<p;w++)A+=v[w]*_[w];a.update(A,s,1)}}this.setMode=c,this.render=f,this.renderInstances=d,this.renderMultiDraw=h,this.renderMultiDrawInstances=g}function D1(o,n,a,s){let c;function f(){if(c!==void 0)return c;if(n.has("EXT_texture_filter_anisotropic")===!0){const I=n.get("EXT_texture_filter_anisotropic");c=o.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else c=0;return c}function d(I){return!(I!==Ui&&s.convert(I)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(I){const j=I===eo&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(I!==Ta&&s.convert(I)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==ba&&!j)}function g(I){if(I==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let x=a.precision!==void 0?a.precision:"highp";const v=g(x);v!==x&&(pt("WebGLRenderer:",x,"not supported, using",v,"instead."),x=v);const p=a.logarithmicDepthBuffer===!0,_=a.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),b=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),A=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=o.getParameter(o.MAX_TEXTURE_SIZE),y=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),S=o.getParameter(o.MAX_VERTEX_ATTRIBS),D=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),U=o.getParameter(o.MAX_VARYING_VECTORS),O=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),G=A>0,z=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:g,textureFormatReadable:d,textureTypeReadable:h,precision:x,logarithmicDepthBuffer:p,reversedDepthBuffer:_,maxTextures:b,maxVertexTextures:A,maxTextureSize:w,maxCubemapSize:y,maxAttributes:S,maxVertexUniforms:D,maxVaryings:U,maxFragmentUniforms:O,vertexTextures:G,maxSamples:z}}function N1(o){const n=this;let a=null,s=0,c=!1,f=!1;const d=new Vr,h=new mt,g={value:null,needsUpdate:!1};this.uniform=g,this.numPlanes=0,this.numIntersection=0,this.init=function(p,_){const b=p.length!==0||_||s!==0||c;return c=_,s=p.length,b},this.beginShadows=function(){f=!0,v(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(p,_){a=v(p,_,0)},this.setState=function(p,_,b){const A=p.clippingPlanes,w=p.clipIntersection,y=p.clipShadows,S=o.get(p);if(!c||A===null||A.length===0||f&&!y)f?v(null):x();else{const D=f?0:s,U=D*4;let O=S.clippingState||null;g.value=O,O=v(A,_,U,b);for(let G=0;G!==U;++G)O[G]=a[G];S.clippingState=O,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=D}};function x(){g.value!==a&&(g.value=a,g.needsUpdate=s>0),n.numPlanes=s,n.numIntersection=0}function v(p,_,b,A){const w=p!==null?p.length:0;let y=null;if(w!==0){if(y=g.value,A!==!0||y===null){const S=b+w*4,D=_.matrixWorldInverse;h.getNormalMatrix(D),(y===null||y.length<S)&&(y=new Float32Array(S));for(let U=0,O=b;U!==w;++U,O+=4)d.copy(p[U]).applyMatrix4(D,h),d.normal.toArray(y,O),y[O+3]=d.constant}g.value=y,g.needsUpdate=!0}return n.numPlanes=w,n.numIntersection=0,y}}function U1(o){let n=new WeakMap;function a(d,h){return h===Hh?d.mapping=Ks:h===Gh&&(d.mapping=Qs),d}function s(d){if(d&&d.isTexture){const h=d.mapping;if(h===Hh||h===Gh)if(n.has(d)){const g=n.get(d).texture;return a(g,d.mapping)}else{const g=d.image;if(g&&g.height>0){const x=new DM(g.height);return x.fromEquirectangularTexture(o,d),n.set(d,x),d.addEventListener("dispose",c),a(x.texture,d.mapping)}else return null}}return d}function c(d){const h=d.target;h.removeEventListener("dispose",c);const g=n.get(h);g!==void 0&&(n.delete(h),g.dispose())}function f(){n=new WeakMap}return{get:s,dispose:f}}const cr=4,b_=[.125,.215,.35,.446,.526,.582],Xr=20,L1=256,il=new VM,M_=new Nt;let Ah=null,Rh=0,Ch=0,wh=!1;const O1=new le;class E_{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(n,a=0,s=.1,c=100,f={}){const{size:d=256,position:h=O1}=f;Ah=this._renderer.getRenderTarget(),Rh=this._renderer.getActiveCubeFace(),Ch=this._renderer.getActiveMipmapLevel(),wh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(d);const g=this._allocateTargets();return g.depthBuffer=!0,this._sceneToCubeUV(n,s,c,g,h),a>0&&this._blur(g,0,0,a),this._applyPMREM(g),this._cleanup(g),g}fromEquirectangular(n,a=null){return this._fromTexture(n,a)}fromCubemap(n,a=null){return this._fromTexture(n,a)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=R_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=A_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodMeshes.length;n++)this._lodMeshes[n].geometry.dispose()}_cleanup(n){this._renderer.setRenderTarget(Ah,Rh,Ch),this._renderer.xr.enabled=wh,n.scissorTest=!1,qs(n,0,0,n.width,n.height)}_fromTexture(n,a){n.mapping===Ks||n.mapping===Qs?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),Ah=this._renderer.getRenderTarget(),Rh=this._renderer.getActiveCubeFace(),Ch=this._renderer.getActiveMipmapLevel(),wh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=a||this._allocateTargets();return this._textureToCubeUV(n,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),a=4*this._cubeSize,s={magFilter:yi,minFilter:yi,generateMipmaps:!1,type:eo,format:Ui,colorSpace:Js,depthBuffer:!1},c=T_(n,a,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==a){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=T_(n,a,s);const{_lodMax:f}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=z1(f)),this._blurMaterial=I1(f,n,a),this._ggxMaterial=P1(f,n,a)}return c}_compileMaterial(n){const a=new Aa(new Oi,n);this._renderer.compile(a,il)}_sceneToCubeUV(n,a,s,c,f){const g=new Si(90,1,a,s),x=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],p=this._renderer,_=p.autoClear,b=p.toneMapping;p.getClearColor(M_),p.toneMapping=ur,p.autoClear=!1,p.state.buffers.depth.getReversed()&&(p.setRenderTarget(c),p.clearDepth(),p.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Aa(new pl,new fv({name:"PMREM.Background",side:Zn,depthWrite:!1,depthTest:!1})));const w=this._backgroundBox,y=w.material;let S=!1;const D=n.background;D?D.isColor&&(y.color.copy(D),n.background=null,S=!0):(y.color.copy(M_),S=!0);for(let U=0;U<6;U++){const O=U%3;O===0?(g.up.set(0,x[U],0),g.position.set(f.x,f.y,f.z),g.lookAt(f.x+v[U],f.y,f.z)):O===1?(g.up.set(0,0,x[U]),g.position.set(f.x,f.y,f.z),g.lookAt(f.x,f.y+v[U],f.z)):(g.up.set(0,x[U],0),g.position.set(f.x,f.y,f.z),g.lookAt(f.x,f.y,f.z+v[U]));const G=this._cubeSize;qs(c,O*G,U>2?G:0,G,G),p.setRenderTarget(c),S&&p.render(w,g),p.render(n,g)}p.toneMapping=b,p.autoClear=_,n.background=D}_textureToCubeUV(n,a){const s=this._renderer,c=n.mapping===Ks||n.mapping===Qs;c?(this._cubemapMaterial===null&&(this._cubemapMaterial=R_()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=A_());const f=c?this._cubemapMaterial:this._equirectMaterial,d=this._lodMeshes[0];d.material=f;const h=f.uniforms;h.envMap.value=n;const g=this._cubeSize;qs(a,0,0,3*g,2*g),s.setRenderTarget(a),s.render(d,il)}_applyPMREM(n){const a=this._renderer,s=a.autoClear;a.autoClear=!1;const c=this._lodMeshes.length;for(let f=1;f<c;f++)this._applyGGXFilter(n,f-1,f);a.autoClear=s}_applyGGXFilter(n,a,s){const c=this._renderer,f=this._pingPongRenderTarget,d=this._ggxMaterial,h=this._lodMeshes[s];h.material=d;const g=d.uniforms,x=s/(this._lodMeshes.length-1),v=a/(this._lodMeshes.length-1),p=Math.sqrt(x*x-v*v),_=.05+x*.95,b=p*_,{_lodMax:A}=this,w=this._sizeLods[s],y=3*w*(s>A-cr?s-A+cr:0),S=4*(this._cubeSize-w);g.envMap.value=n.texture,g.roughness.value=b,g.mipInt.value=A-a,qs(f,y,S,3*w,2*w),c.setRenderTarget(f),c.render(h,il),g.envMap.value=f.texture,g.roughness.value=0,g.mipInt.value=A-s,qs(n,y,S,3*w,2*w),c.setRenderTarget(n),c.render(h,il)}_blur(n,a,s,c,f){const d=this._pingPongRenderTarget;this._halfBlur(n,d,a,s,c,"latitudinal",f),this._halfBlur(d,n,s,s,c,"longitudinal",f)}_halfBlur(n,a,s,c,f,d,h){const g=this._renderer,x=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&sn("blur direction must be either latitudinal or longitudinal!");const v=3,p=this._lodMeshes[c];p.material=x;const _=x.uniforms,b=this._sizeLods[s]-1,A=isFinite(f)?Math.PI/(2*b):2*Math.PI/(2*Xr-1),w=f/A,y=isFinite(f)?1+Math.floor(v*w):Xr;y>Xr&&pt(`sigmaRadians, ${f}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Xr}`);const S=[];let D=0;for(let I=0;I<Xr;++I){const j=I/w,N=Math.exp(-j*j/2);S.push(N),I===0?D+=N:I<y&&(D+=2*N)}for(let I=0;I<S.length;I++)S[I]=S[I]/D;_.envMap.value=n.texture,_.samples.value=y,_.weights.value=S,_.latitudinal.value=d==="latitudinal",h&&(_.poleAxis.value=h);const{_lodMax:U}=this;_.dTheta.value=A,_.mipInt.value=U-s;const O=this._sizeLods[c],G=3*O*(c>U-cr?c-U+cr:0),z=4*(this._cubeSize-O);qs(a,G,z,3*O,2*O),g.setRenderTarget(a),g.render(p,il)}}function z1(o){const n=[],a=[],s=[];let c=o;const f=o-cr+1+b_.length;for(let d=0;d<f;d++){const h=Math.pow(2,c);n.push(h);let g=1/h;d>o-cr?g=b_[d-o+cr-1]:d===0&&(g=0),a.push(g);const x=1/(h-2),v=-x,p=1+x,_=[v,v,p,v,p,p,v,v,p,p,v,p],b=6,A=6,w=3,y=2,S=1,D=new Float32Array(w*A*b),U=new Float32Array(y*A*b),O=new Float32Array(S*A*b);for(let z=0;z<b;z++){const I=z%3*2/3-1,j=z>2?0:-1,N=[I,j,0,I+2/3,j,0,I+2/3,j+1,0,I,j,0,I+2/3,j+1,0,I,j+1,0];D.set(N,w*A*z),U.set(_,y*A*z);const C=[z,z,z,z,z,z];O.set(C,S*A*z)}const G=new Oi;G.setAttribute("position",new Li(D,w)),G.setAttribute("uv",new Li(U,y)),G.setAttribute("faceIndex",new Li(O,S)),s.push(new Aa(G,null)),c>cr&&c--}return{lodMeshes:s,sizeLods:n,sigmas:a}}function T_(o,n,a){const s=new Yr(o,n,a);return s.texture.mapping=_u,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function qs(o,n,a,s,c){o.viewport.set(n,a,s,c),o.scissor.set(n,a,s,c)}function P1(o,n,a){return new Ra({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:L1,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/a,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:yu(),fragmentShader:`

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
		`,blending:Ma,depthTest:!1,depthWrite:!1})}function I1(o,n,a){const s=new Float32Array(Xr),c=new le(0,1,0);return new Ra({name:"SphericalGaussianBlur",defines:{n:Xr,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/a,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:c}},vertexShader:yu(),fragmentShader:`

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
		`,blending:Ma,depthTest:!1,depthWrite:!1})}function A_(){return new Ra({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:yu(),fragmentShader:`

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
		`,blending:Ma,depthTest:!1,depthWrite:!1})}function R_(){return new Ra({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:yu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ma,depthTest:!1,depthWrite:!1})}function yu(){return`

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
	`}function B1(o){let n=new WeakMap,a=null;function s(h){if(h&&h.isTexture){const g=h.mapping,x=g===Hh||g===Gh,v=g===Ks||g===Qs;if(x||v){let p=n.get(h);const _=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==_)return a===null&&(a=new E_(o)),p=x?a.fromEquirectangular(h,p):a.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,n.set(h,p),p.texture;if(p!==void 0)return p.texture;{const b=h.image;return x&&b&&b.height>0||v&&b&&c(b)?(a===null&&(a=new E_(o)),p=x?a.fromEquirectangular(h):a.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,n.set(h,p),h.addEventListener("dispose",f),p.texture):null}}}return h}function c(h){let g=0;const x=6;for(let v=0;v<x;v++)h[v]!==void 0&&g++;return g===x}function f(h){const g=h.target;g.removeEventListener("dispose",f);const x=n.get(g);x!==void 0&&(n.delete(g),x.dispose())}function d(){n=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:s,dispose:d}}function F1(o){const n={};function a(s){if(n[s]!==void 0)return n[s];const c=o.getExtension(s);return n[s]=c,c}return{has:function(s){return a(s)!==null},init:function(){a("EXT_color_buffer_float"),a("WEBGL_clip_cull_distance"),a("OES_texture_float_linear"),a("EXT_color_buffer_half_float"),a("WEBGL_multisampled_render_to_texture"),a("WEBGL_render_shared_exponent")},get:function(s){const c=a(s);return c===null&&ul("WebGLRenderer: "+s+" extension not supported."),c}}}function H1(o,n,a,s){const c={},f=new WeakMap;function d(p){const _=p.target;_.index!==null&&n.remove(_.index);for(const A in _.attributes)n.remove(_.attributes[A]);_.removeEventListener("dispose",d),delete c[_.id];const b=f.get(_);b&&(n.remove(b),f.delete(_)),s.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,a.memory.geometries--}function h(p,_){return c[_.id]===!0||(_.addEventListener("dispose",d),c[_.id]=!0,a.memory.geometries++),_}function g(p){const _=p.attributes;for(const b in _)n.update(_[b],o.ARRAY_BUFFER)}function x(p){const _=[],b=p.index,A=p.attributes.position;let w=0;if(b!==null){const D=b.array;w=b.version;for(let U=0,O=D.length;U<O;U+=3){const G=D[U+0],z=D[U+1],I=D[U+2];_.push(G,z,z,I,I,G)}}else if(A!==void 0){const D=A.array;w=A.version;for(let U=0,O=D.length/3-1;U<O;U+=3){const G=U+0,z=U+1,I=U+2;_.push(G,z,z,I,I,G)}}else return;const y=new(sv(_)?hv:dv)(_,1);y.version=w;const S=f.get(p);S&&n.remove(S),f.set(p,y)}function v(p){const _=f.get(p);if(_){const b=p.index;b!==null&&_.version<b.version&&x(p)}else x(p);return f.get(p)}return{get:h,update:g,getWireframeAttribute:v}}function G1(o,n,a){let s;function c(_){s=_}let f,d;function h(_){f=_.type,d=_.bytesPerElement}function g(_,b){o.drawElements(s,b,f,_*d),a.update(b,s,1)}function x(_,b,A){A!==0&&(o.drawElementsInstanced(s,b,f,_*d,A),a.update(b,s,A))}function v(_,b,A){if(A===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,b,0,f,_,0,A);let y=0;for(let S=0;S<A;S++)y+=b[S];a.update(y,s,1)}function p(_,b,A,w){if(A===0)return;const y=n.get("WEBGL_multi_draw");if(y===null)for(let S=0;S<_.length;S++)x(_[S]/d,b[S],w[S]);else{y.multiDrawElementsInstancedWEBGL(s,b,0,f,_,0,w,0,A);let S=0;for(let D=0;D<A;D++)S+=b[D]*w[D];a.update(S,s,1)}}this.setMode=c,this.setIndex=h,this.render=g,this.renderInstances=x,this.renderMultiDraw=v,this.renderMultiDrawInstances=p}function V1(o){const n={geometries:0,textures:0},a={frame:0,calls:0,triangles:0,points:0,lines:0};function s(f,d,h){switch(a.calls++,d){case o.TRIANGLES:a.triangles+=h*(f/3);break;case o.LINES:a.lines+=h*(f/2);break;case o.LINE_STRIP:a.lines+=h*(f-1);break;case o.LINE_LOOP:a.lines+=h*f;break;case o.POINTS:a.points+=h*f;break;default:sn("WebGLInfo: Unknown draw mode:",d);break}}function c(){a.calls=0,a.triangles=0,a.points=0,a.lines=0}return{memory:n,render:a,programs:null,autoReset:!0,reset:c,update:s}}function k1(o,n,a){const s=new WeakMap,c=new on;function f(d,h,g){const x=d.morphTargetInfluences,v=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,p=v!==void 0?v.length:0;let _=s.get(h);if(_===void 0||_.count!==p){let C=function(){j.dispose(),s.delete(h),h.removeEventListener("dispose",C)};var b=C;_!==void 0&&_.texture.dispose();const A=h.morphAttributes.position!==void 0,w=h.morphAttributes.normal!==void 0,y=h.morphAttributes.color!==void 0,S=h.morphAttributes.position||[],D=h.morphAttributes.normal||[],U=h.morphAttributes.color||[];let O=0;A===!0&&(O=1),w===!0&&(O=2),y===!0&&(O=3);let G=h.attributes.position.count*O,z=1;G>n.maxTextureSize&&(z=Math.ceil(G/n.maxTextureSize),G=n.maxTextureSize);const I=new Float32Array(G*z*4*p),j=new ov(I,G,z,p);j.type=ba,j.needsUpdate=!0;const N=O*4;for(let k=0;k<p;k++){const ne=S[k],ce=D[k],xe=U[k],fe=G*z*4*k;for(let Z=0;Z<ne.count;Z++){const se=Z*N;A===!0&&(c.fromBufferAttribute(ne,Z),I[fe+se+0]=c.x,I[fe+se+1]=c.y,I[fe+se+2]=c.z,I[fe+se+3]=0),w===!0&&(c.fromBufferAttribute(ce,Z),I[fe+se+4]=c.x,I[fe+se+5]=c.y,I[fe+se+6]=c.z,I[fe+se+7]=0),y===!0&&(c.fromBufferAttribute(xe,Z),I[fe+se+8]=c.x,I[fe+se+9]=c.y,I[fe+se+10]=c.z,I[fe+se+11]=xe.itemSize===4?c.w:1)}}_={count:p,texture:j,size:new Ut(G,z)},s.set(h,_),h.addEventListener("dispose",C)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)g.getUniforms().setValue(o,"morphTexture",d.morphTexture,a);else{let A=0;for(let y=0;y<x.length;y++)A+=x[y];const w=h.morphTargetsRelative?1:1-A;g.getUniforms().setValue(o,"morphTargetBaseInfluence",w),g.getUniforms().setValue(o,"morphTargetInfluences",x)}g.getUniforms().setValue(o,"morphTargetsTexture",_.texture,a),g.getUniforms().setValue(o,"morphTargetsTextureSize",_.size)}return{update:f}}function X1(o,n,a,s){let c=new WeakMap;function f(g){const x=s.render.frame,v=g.geometry,p=n.get(g,v);if(c.get(p)!==x&&(n.update(p),c.set(p,x)),g.isInstancedMesh&&(g.hasEventListener("dispose",h)===!1&&g.addEventListener("dispose",h),c.get(g)!==x&&(a.update(g.instanceMatrix,o.ARRAY_BUFFER),g.instanceColor!==null&&a.update(g.instanceColor,o.ARRAY_BUFFER),c.set(g,x))),g.isSkinnedMesh){const _=g.skeleton;c.get(_)!==x&&(_.update(),c.set(_,x))}return p}function d(){c=new WeakMap}function h(g){const x=g.target;x.removeEventListener("dispose",h),a.remove(x.instanceMatrix),x.instanceColor!==null&&a.remove(x.instanceColor)}return{update:f,dispose:d}}const bv=new Gn,C_=new vv(1,1),Mv=new ov,Ev=new hM,Tv=new xv,w_=[],D_=[],N_=new Float32Array(16),U_=new Float32Array(9),L_=new Float32Array(4);function io(o,n,a){const s=o[0];if(s<=0||s>0)return o;const c=n*a;let f=w_[c];if(f===void 0&&(f=new Float32Array(c),w_[c]=f),n!==0){s.toArray(f,0);for(let d=1,h=0;d!==n;++d)h+=a,o[d].toArray(f,h)}return f}function xn(o,n){if(o.length!==n.length)return!1;for(let a=0,s=o.length;a<s;a++)if(o[a]!==n[a])return!1;return!0}function gn(o,n){for(let a=0,s=n.length;a<s;a++)o[a]=n[a]}function bu(o,n){let a=D_[n];a===void 0&&(a=new Int32Array(n),D_[n]=a);for(let s=0;s!==n;++s)a[s]=o.allocateTextureUnit();return a}function j1(o,n){const a=this.cache;a[0]!==n&&(o.uniform1f(this.addr,n),a[0]=n)}function q1(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y)&&(o.uniform2f(this.addr,n.x,n.y),a[0]=n.x,a[1]=n.y);else{if(xn(a,n))return;o.uniform2fv(this.addr,n),gn(a,n)}}function Y1(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z)&&(o.uniform3f(this.addr,n.x,n.y,n.z),a[0]=n.x,a[1]=n.y,a[2]=n.z);else if(n.r!==void 0)(a[0]!==n.r||a[1]!==n.g||a[2]!==n.b)&&(o.uniform3f(this.addr,n.r,n.g,n.b),a[0]=n.r,a[1]=n.g,a[2]=n.b);else{if(xn(a,n))return;o.uniform3fv(this.addr,n),gn(a,n)}}function W1(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z||a[3]!==n.w)&&(o.uniform4f(this.addr,n.x,n.y,n.z,n.w),a[0]=n.x,a[1]=n.y,a[2]=n.z,a[3]=n.w);else{if(xn(a,n))return;o.uniform4fv(this.addr,n),gn(a,n)}}function Z1(o,n){const a=this.cache,s=n.elements;if(s===void 0){if(xn(a,n))return;o.uniformMatrix2fv(this.addr,!1,n),gn(a,n)}else{if(xn(a,s))return;L_.set(s),o.uniformMatrix2fv(this.addr,!1,L_),gn(a,s)}}function K1(o,n){const a=this.cache,s=n.elements;if(s===void 0){if(xn(a,n))return;o.uniformMatrix3fv(this.addr,!1,n),gn(a,n)}else{if(xn(a,s))return;U_.set(s),o.uniformMatrix3fv(this.addr,!1,U_),gn(a,s)}}function Q1(o,n){const a=this.cache,s=n.elements;if(s===void 0){if(xn(a,n))return;o.uniformMatrix4fv(this.addr,!1,n),gn(a,n)}else{if(xn(a,s))return;N_.set(s),o.uniformMatrix4fv(this.addr,!1,N_),gn(a,s)}}function J1(o,n){const a=this.cache;a[0]!==n&&(o.uniform1i(this.addr,n),a[0]=n)}function $1(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y)&&(o.uniform2i(this.addr,n.x,n.y),a[0]=n.x,a[1]=n.y);else{if(xn(a,n))return;o.uniform2iv(this.addr,n),gn(a,n)}}function eT(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z)&&(o.uniform3i(this.addr,n.x,n.y,n.z),a[0]=n.x,a[1]=n.y,a[2]=n.z);else{if(xn(a,n))return;o.uniform3iv(this.addr,n),gn(a,n)}}function tT(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z||a[3]!==n.w)&&(o.uniform4i(this.addr,n.x,n.y,n.z,n.w),a[0]=n.x,a[1]=n.y,a[2]=n.z,a[3]=n.w);else{if(xn(a,n))return;o.uniform4iv(this.addr,n),gn(a,n)}}function nT(o,n){const a=this.cache;a[0]!==n&&(o.uniform1ui(this.addr,n),a[0]=n)}function iT(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y)&&(o.uniform2ui(this.addr,n.x,n.y),a[0]=n.x,a[1]=n.y);else{if(xn(a,n))return;o.uniform2uiv(this.addr,n),gn(a,n)}}function aT(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z)&&(o.uniform3ui(this.addr,n.x,n.y,n.z),a[0]=n.x,a[1]=n.y,a[2]=n.z);else{if(xn(a,n))return;o.uniform3uiv(this.addr,n),gn(a,n)}}function rT(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z||a[3]!==n.w)&&(o.uniform4ui(this.addr,n.x,n.y,n.z,n.w),a[0]=n.x,a[1]=n.y,a[2]=n.z,a[3]=n.w);else{if(xn(a,n))return;o.uniform4uiv(this.addr,n),gn(a,n)}}function sT(o,n,a){const s=this.cache,c=a.allocateTextureUnit();s[0]!==c&&(o.uniform1i(this.addr,c),s[0]=c);let f;this.type===o.SAMPLER_2D_SHADOW?(C_.compareFunction=rv,f=C_):f=bv,a.setTexture2D(n||f,c)}function oT(o,n,a){const s=this.cache,c=a.allocateTextureUnit();s[0]!==c&&(o.uniform1i(this.addr,c),s[0]=c),a.setTexture3D(n||Ev,c)}function lT(o,n,a){const s=this.cache,c=a.allocateTextureUnit();s[0]!==c&&(o.uniform1i(this.addr,c),s[0]=c),a.setTextureCube(n||Tv,c)}function cT(o,n,a){const s=this.cache,c=a.allocateTextureUnit();s[0]!==c&&(o.uniform1i(this.addr,c),s[0]=c),a.setTexture2DArray(n||Mv,c)}function uT(o){switch(o){case 5126:return j1;case 35664:return q1;case 35665:return Y1;case 35666:return W1;case 35674:return Z1;case 35675:return K1;case 35676:return Q1;case 5124:case 35670:return J1;case 35667:case 35671:return $1;case 35668:case 35672:return eT;case 35669:case 35673:return tT;case 5125:return nT;case 36294:return iT;case 36295:return aT;case 36296:return rT;case 35678:case 36198:case 36298:case 36306:case 35682:return sT;case 35679:case 36299:case 36307:return oT;case 35680:case 36300:case 36308:case 36293:return lT;case 36289:case 36303:case 36311:case 36292:return cT}}function fT(o,n){o.uniform1fv(this.addr,n)}function dT(o,n){const a=io(n,this.size,2);o.uniform2fv(this.addr,a)}function hT(o,n){const a=io(n,this.size,3);o.uniform3fv(this.addr,a)}function pT(o,n){const a=io(n,this.size,4);o.uniform4fv(this.addr,a)}function mT(o,n){const a=io(n,this.size,4);o.uniformMatrix2fv(this.addr,!1,a)}function xT(o,n){const a=io(n,this.size,9);o.uniformMatrix3fv(this.addr,!1,a)}function gT(o,n){const a=io(n,this.size,16);o.uniformMatrix4fv(this.addr,!1,a)}function _T(o,n){o.uniform1iv(this.addr,n)}function vT(o,n){o.uniform2iv(this.addr,n)}function ST(o,n){o.uniform3iv(this.addr,n)}function yT(o,n){o.uniform4iv(this.addr,n)}function bT(o,n){o.uniform1uiv(this.addr,n)}function MT(o,n){o.uniform2uiv(this.addr,n)}function ET(o,n){o.uniform3uiv(this.addr,n)}function TT(o,n){o.uniform4uiv(this.addr,n)}function AT(o,n,a){const s=this.cache,c=n.length,f=bu(a,c);xn(s,f)||(o.uniform1iv(this.addr,f),gn(s,f));for(let d=0;d!==c;++d)a.setTexture2D(n[d]||bv,f[d])}function RT(o,n,a){const s=this.cache,c=n.length,f=bu(a,c);xn(s,f)||(o.uniform1iv(this.addr,f),gn(s,f));for(let d=0;d!==c;++d)a.setTexture3D(n[d]||Ev,f[d])}function CT(o,n,a){const s=this.cache,c=n.length,f=bu(a,c);xn(s,f)||(o.uniform1iv(this.addr,f),gn(s,f));for(let d=0;d!==c;++d)a.setTextureCube(n[d]||Tv,f[d])}function wT(o,n,a){const s=this.cache,c=n.length,f=bu(a,c);xn(s,f)||(o.uniform1iv(this.addr,f),gn(s,f));for(let d=0;d!==c;++d)a.setTexture2DArray(n[d]||Mv,f[d])}function DT(o){switch(o){case 5126:return fT;case 35664:return dT;case 35665:return hT;case 35666:return pT;case 35674:return mT;case 35675:return xT;case 35676:return gT;case 5124:case 35670:return _T;case 35667:case 35671:return vT;case 35668:case 35672:return ST;case 35669:case 35673:return yT;case 5125:return bT;case 36294:return MT;case 36295:return ET;case 36296:return TT;case 35678:case 36198:case 36298:case 36306:case 35682:return AT;case 35679:case 36299:case 36307:return RT;case 35680:case 36300:case 36308:case 36293:return CT;case 36289:case 36303:case 36311:case 36292:return wT}}class NT{constructor(n,a,s){this.id=n,this.addr=s,this.cache=[],this.type=a.type,this.setValue=uT(a.type)}}class UT{constructor(n,a,s){this.id=n,this.addr=s,this.cache=[],this.type=a.type,this.size=a.size,this.setValue=DT(a.type)}}class LT{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,a,s){const c=this.seq;for(let f=0,d=c.length;f!==d;++f){const h=c[f];h.setValue(n,a[h.id],s)}}}const Dh=/(\w+)(\])?(\[|\.)?/g;function O_(o,n){o.seq.push(n),o.map[n.id]=n}function OT(o,n,a){const s=o.name,c=s.length;for(Dh.lastIndex=0;;){const f=Dh.exec(s),d=Dh.lastIndex;let h=f[1];const g=f[2]==="]",x=f[3];if(g&&(h=h|0),x===void 0||x==="["&&d+2===c){O_(a,x===void 0?new NT(h,o,n):new UT(h,o,n));break}else{let p=a.map[h];p===void 0&&(p=new LT(h),O_(a,p)),a=p}}}class hu{constructor(n,a){this.seq=[],this.map={};const s=n.getProgramParameter(a,n.ACTIVE_UNIFORMS);for(let c=0;c<s;++c){const f=n.getActiveUniform(a,c),d=n.getUniformLocation(a,f.name);OT(f,d,this)}}setValue(n,a,s,c){const f=this.map[a];f!==void 0&&f.setValue(n,s,c)}setOptional(n,a,s){const c=a[s];c!==void 0&&this.setValue(n,s,c)}static upload(n,a,s,c){for(let f=0,d=a.length;f!==d;++f){const h=a[f],g=s[h.id];g.needsUpdate!==!1&&h.setValue(n,g.value,c)}}static seqWithValue(n,a){const s=[];for(let c=0,f=n.length;c!==f;++c){const d=n[c];d.id in a&&s.push(d)}return s}}function z_(o,n,a){const s=o.createShader(n);return o.shaderSource(s,a),o.compileShader(s),s}const zT=37297;let PT=0;function IT(o,n){const a=o.split(`
`),s=[],c=Math.max(n-6,0),f=Math.min(n+6,a.length);for(let d=c;d<f;d++){const h=d+1;s.push(`${h===n?">":" "} ${h}: ${a[d]}`)}return s.join(`
`)}const P_=new mt;function BT(o){Ot._getMatrix(P_,Ot.workingColorSpace,o);const n=`mat3( ${P_.elements.map(a=>a.toFixed(4))} )`;switch(Ot.getTransfer(o)){case pu:return[n,"LinearTransferOETF"];case jt:return[n,"sRGBTransferOETF"];default:return pt("WebGLProgram: Unsupported color space: ",o),[n,"LinearTransferOETF"]}}function I_(o,n,a){const s=o.getShaderParameter(n,o.COMPILE_STATUS),f=(o.getShaderInfoLog(n)||"").trim();if(s&&f==="")return"";const d=/ERROR: 0:(\d+)/.exec(f);if(d){const h=parseInt(d[1]);return a.toUpperCase()+`

`+f+`

`+IT(o.getShaderSource(n),h)}else return f}function FT(o,n){const a=BT(n);return[`vec4 ${o}( vec4 value ) {`,`	return ${a[1]}( vec4( value.rgb * ${a[0]}, value.a ) );`,"}"].join(`
`)}function HT(o,n){let a;switch(n){case Gb:a="Linear";break;case Vb:a="Reinhard";break;case kb:a="Cineon";break;case Xb:a="ACESFilmic";break;case qb:a="AgX";break;case Yb:a="Neutral";break;case jb:a="Custom";break;default:pt("WebGLProgram: Unsupported toneMapping:",n),a="Linear"}return"vec3 "+o+"( vec3 color ) { return "+a+"ToneMapping( color ); }"}const lu=new le;function GT(){Ot.getLuminanceCoefficients(lu);const o=lu.x.toFixed(4),n=lu.y.toFixed(4),a=lu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${n}, ${a} );`,"	return dot( weights, rgb );","}"].join(`
`)}function VT(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rl).join(`
`)}function kT(o){const n=[];for(const a in o){const s=o[a];s!==!1&&n.push("#define "+a+" "+s)}return n.join(`
`)}function XT(o,n){const a={},s=o.getProgramParameter(n,o.ACTIVE_ATTRIBUTES);for(let c=0;c<s;c++){const f=o.getActiveAttrib(n,c),d=f.name;let h=1;f.type===o.FLOAT_MAT2&&(h=2),f.type===o.FLOAT_MAT3&&(h=3),f.type===o.FLOAT_MAT4&&(h=4),a[d]={type:f.type,location:o.getAttribLocation(n,d),locationSize:h}}return a}function rl(o){return o!==""}function B_(o,n){const a=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,a).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function F_(o,n){return o.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const jT=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sp(o){return o.replace(jT,YT)}const qT=new Map;function YT(o,n){let a=gt[n];if(a===void 0){const s=qT.get(n);if(s!==void 0)a=gt[s],pt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,s);else throw new Error("Can not resolve #include <"+n+">")}return Sp(a)}const WT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function H_(o){return o.replace(WT,ZT)}function ZT(o,n,a,s){let c="";for(let f=parseInt(n);f<parseInt(a);f++)c+=s.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return c}function G_(o){let n=`precision ${o.precision} float;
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
#define LOW_PRECISION`),n}function KT(o){let n="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===W_?n="SHADOWMAP_TYPE_PCF":o.shadowMapType===Sb?n="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===va&&(n="SHADOWMAP_TYPE_VSM"),n}function QT(o){let n="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case Ks:case Qs:n="ENVMAP_TYPE_CUBE";break;case _u:n="ENVMAP_TYPE_CUBE_UV";break}return n}function JT(o){let n="ENVMAP_MODE_REFLECTION";return o.envMap&&o.envMapMode===Qs&&(n="ENVMAP_MODE_REFRACTION"),n}function $T(o){let n="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case Z_:n="ENVMAP_BLENDING_MULTIPLY";break;case Fb:n="ENVMAP_BLENDING_MIX";break;case Hb:n="ENVMAP_BLENDING_ADD";break}return n}function eA(o){const n=o.envMapCubeUVHeight;if(n===null)return null;const a=Math.log2(n)-2,s=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,a),112)),texelHeight:s,maxMip:a}}function tA(o,n,a,s){const c=o.getContext(),f=a.defines;let d=a.vertexShader,h=a.fragmentShader;const g=KT(a),x=QT(a),v=JT(a),p=$T(a),_=eA(a),b=VT(a),A=kT(f),w=c.createProgram();let y,S,D=a.glslVersion?"#version "+a.glslVersion+`
`:"";a.isRawShaderMaterial?(y=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,A].filter(rl).join(`
`),y.length>0&&(y+=`
`),S=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,A].filter(rl).join(`
`),S.length>0&&(S+=`
`)):(y=[G_(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,A,a.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",a.batching?"#define USE_BATCHING":"",a.batchingColor?"#define USE_BATCHING_COLOR":"",a.instancing?"#define USE_INSTANCING":"",a.instancingColor?"#define USE_INSTANCING_COLOR":"",a.instancingMorph?"#define USE_INSTANCING_MORPH":"",a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.map?"#define USE_MAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+v:"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.displacementMap?"#define USE_DISPLACEMENTMAP":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.mapUv?"#define MAP_UV "+a.mapUv:"",a.alphaMapUv?"#define ALPHAMAP_UV "+a.alphaMapUv:"",a.lightMapUv?"#define LIGHTMAP_UV "+a.lightMapUv:"",a.aoMapUv?"#define AOMAP_UV "+a.aoMapUv:"",a.emissiveMapUv?"#define EMISSIVEMAP_UV "+a.emissiveMapUv:"",a.bumpMapUv?"#define BUMPMAP_UV "+a.bumpMapUv:"",a.normalMapUv?"#define NORMALMAP_UV "+a.normalMapUv:"",a.displacementMapUv?"#define DISPLACEMENTMAP_UV "+a.displacementMapUv:"",a.metalnessMapUv?"#define METALNESSMAP_UV "+a.metalnessMapUv:"",a.roughnessMapUv?"#define ROUGHNESSMAP_UV "+a.roughnessMapUv:"",a.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+a.anisotropyMapUv:"",a.clearcoatMapUv?"#define CLEARCOATMAP_UV "+a.clearcoatMapUv:"",a.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+a.clearcoatNormalMapUv:"",a.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+a.clearcoatRoughnessMapUv:"",a.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+a.iridescenceMapUv:"",a.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+a.iridescenceThicknessMapUv:"",a.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+a.sheenColorMapUv:"",a.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+a.sheenRoughnessMapUv:"",a.specularMapUv?"#define SPECULARMAP_UV "+a.specularMapUv:"",a.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+a.specularColorMapUv:"",a.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+a.specularIntensityMapUv:"",a.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+a.transmissionMapUv:"",a.thicknessMapUv?"#define THICKNESSMAP_UV "+a.thicknessMapUv:"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.flatShading?"#define FLAT_SHADED":"",a.skinning?"#define USE_SKINNING":"",a.morphTargets?"#define USE_MORPHTARGETS":"",a.morphNormals&&a.flatShading===!1?"#define USE_MORPHNORMALS":"",a.morphColors?"#define USE_MORPHCOLORS":"",a.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+a.morphTextureStride:"",a.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+a.morphTargetsCount:"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+g:"",a.sizeAttenuation?"#define USE_SIZEATTENUATION":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rl).join(`
`),S=[G_(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,A,a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",a.map?"#define USE_MAP":"",a.matcap?"#define USE_MATCAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+x:"",a.envMap?"#define "+v:"",a.envMap?"#define "+p:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoat?"#define USE_CLEARCOAT":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.dispersion?"#define USE_DISPERSION":"",a.iridescence?"#define USE_IRIDESCENCE":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaTest?"#define USE_ALPHATEST":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.sheen?"#define USE_SHEEN":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors||a.instancingColor||a.batchingColor?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.gradientMap?"#define USE_GRADIENTMAP":"",a.flatShading?"#define FLAT_SHADED":"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+g:"",a.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",a.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",a.toneMapping!==ur?"#define TONE_MAPPING":"",a.toneMapping!==ur?gt.tonemapping_pars_fragment:"",a.toneMapping!==ur?HT("toneMapping",a.toneMapping):"",a.dithering?"#define DITHERING":"",a.opaque?"#define OPAQUE":"",gt.colorspace_pars_fragment,FT("linearToOutputTexel",a.outputColorSpace),GT(),a.useDepthPacking?"#define DEPTH_PACKING "+a.depthPacking:"",`
`].filter(rl).join(`
`)),d=Sp(d),d=B_(d,a),d=F_(d,a),h=Sp(h),h=B_(h,a),h=F_(h,a),d=H_(d),h=H_(h),a.isRawShaderMaterial!==!0&&(D=`#version 300 es
`,y=[b,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,S=["#define varying in",a.glslVersion===e_?"":"layout(location = 0) out highp vec4 pc_fragColor;",a.glslVersion===e_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const U=D+y+d,O=D+S+h,G=z_(c,c.VERTEX_SHADER,U),z=z_(c,c.FRAGMENT_SHADER,O);c.attachShader(w,G),c.attachShader(w,z),a.index0AttributeName!==void 0?c.bindAttribLocation(w,0,a.index0AttributeName):a.morphTargets===!0&&c.bindAttribLocation(w,0,"position"),c.linkProgram(w);function I(k){if(o.debug.checkShaderErrors){const ne=c.getProgramInfoLog(w)||"",ce=c.getShaderInfoLog(G)||"",xe=c.getShaderInfoLog(z)||"",fe=ne.trim(),Z=ce.trim(),se=xe.trim();let Q=!0,_e=!0;if(c.getProgramParameter(w,c.LINK_STATUS)===!1)if(Q=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(c,w,G,z);else{const ve=I_(c,G,"vertex"),je=I_(c,z,"fragment");sn("THREE.WebGLProgram: Shader Error "+c.getError()+" - VALIDATE_STATUS "+c.getProgramParameter(w,c.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+fe+`
`+ve+`
`+je)}else fe!==""?pt("WebGLProgram: Program Info Log:",fe):(Z===""||se==="")&&(_e=!1);_e&&(k.diagnostics={runnable:Q,programLog:fe,vertexShader:{log:Z,prefix:y},fragmentShader:{log:se,prefix:S}})}c.deleteShader(G),c.deleteShader(z),j=new hu(c,w),N=XT(c,w)}let j;this.getUniforms=function(){return j===void 0&&I(this),j};let N;this.getAttributes=function(){return N===void 0&&I(this),N};let C=a.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=c.getProgramParameter(w,zT)),C},this.destroy=function(){s.releaseStatesOfProgram(this),c.deleteProgram(w),this.program=void 0},this.type=a.shaderType,this.name=a.shaderName,this.id=PT++,this.cacheKey=n,this.usedTimes=1,this.program=w,this.vertexShader=G,this.fragmentShader=z,this}let nA=0;class iA{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const a=n.vertexShader,s=n.fragmentShader,c=this._getShaderStage(a),f=this._getShaderStage(s),d=this._getShaderCacheForMaterial(n);return d.has(c)===!1&&(d.add(c),c.usedTimes++),d.has(f)===!1&&(d.add(f),f.usedTimes++),this}remove(n){const a=this.materialCache.get(n);for(const s of a)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const a=this.materialCache;let s=a.get(n);return s===void 0&&(s=new Set,a.set(n,s)),s}_getShaderStage(n){const a=this.shaderCache;let s=a.get(n);return s===void 0&&(s=new aA(n),a.set(n,s)),s}}class aA{constructor(n){this.id=nA++,this.code=n,this.usedTimes=0}}function rA(o,n,a,s,c,f,d){const h=new cv,g=new iA,x=new Set,v=[],p=c.logarithmicDepthBuffer,_=c.vertexTextures;let b=c.precision;const A={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function w(N){return x.add(N),N===0?"uv":`uv${N}`}function y(N,C,k,ne,ce){const xe=ne.fog,fe=ce.geometry,Z=N.isMeshStandardMaterial?ne.environment:null,se=(N.isMeshStandardMaterial?a:n).get(N.envMap||Z),Q=se&&se.mapping===_u?se.image.height:null,_e=A[N.type];N.precision!==null&&(b=c.getMaxPrecision(N.precision),b!==N.precision&&pt("WebGLProgram.getParameters:",N.precision,"not supported, using",b,"instead."));const ve=fe.morphAttributes.position||fe.morphAttributes.normal||fe.morphAttributes.color,je=ve!==void 0?ve.length:0;let ft=0;fe.morphAttributes.position!==void 0&&(ft=1),fe.morphAttributes.normal!==void 0&&(ft=2),fe.morphAttributes.color!==void 0&&(ft=3);let Mt,B,de,$;if(_e){const Ct=Yi[_e];Mt=Ct.vertexShader,B=Ct.fragmentShader}else Mt=N.vertexShader,B=N.fragmentShader,g.update(N),de=g.getVertexShaderID(N),$=g.getFragmentShaderID(N);const ie=o.getRenderTarget(),be=o.state.buffers.depth.getReversed(),ze=ce.isInstancedMesh===!0,Re=ce.isBatchedMesh===!0,Me=!!N.map,Ge=!!N.matcap,ot=!!se,kt=!!N.aoMap,H=!!N.lightMap,lt=!!N.bumpMap,Je=!!N.normalMap,et=!!N.displacementMap,Be=!!N.emissiveMap,Bt=!!N.metalnessMap,qe=!!N.roughnessMap,rt=N.anisotropy>0,L=N.clearcoat>0,E=N.dispersion>0,te=N.iridescence>0,me=N.sheen>0,Se=N.transmission>0,ue=rt&&!!N.anisotropyMap,Ve=L&&!!N.clearcoatMap,Ue=L&&!!N.clearcoatNormalMap,Ke=L&&!!N.clearcoatRoughnessMap,Ye=te&&!!N.iridescenceMap,ye=te&&!!N.iridescenceThicknessMap,Ce=me&&!!N.sheenColorMap,tt=me&&!!N.sheenRoughnessMap,$e=!!N.specularMap,Fe=!!N.specularColorMap,st=!!N.specularIntensityMap,F=Se&&!!N.transmissionMap,Le=Se&&!!N.thicknessMap,we=!!N.gradientMap,De=!!N.alphaMap,Ee=N.alphaTest>0,ge=!!N.alphaHash,ke=!!N.extensions;let ct=ur;N.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(ct=o.toneMapping);const qt={shaderID:_e,shaderType:N.type,shaderName:N.name,vertexShader:Mt,fragmentShader:B,defines:N.defines,customVertexShaderID:de,customFragmentShaderID:$,isRawShaderMaterial:N.isRawShaderMaterial===!0,glslVersion:N.glslVersion,precision:b,batching:Re,batchingColor:Re&&ce._colorsTexture!==null,instancing:ze,instancingColor:ze&&ce.instanceColor!==null,instancingMorph:ze&&ce.morphTexture!==null,supportsVertexTextures:_,outputColorSpace:ie===null?o.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Js,alphaToCoverage:!!N.alphaToCoverage,map:Me,matcap:Ge,envMap:ot,envMapMode:ot&&se.mapping,envMapCubeUVHeight:Q,aoMap:kt,lightMap:H,bumpMap:lt,normalMap:Je,displacementMap:_&&et,emissiveMap:Be,normalMapObjectSpace:Je&&N.normalMapType===Qb,normalMapTangentSpace:Je&&N.normalMapType===av,metalnessMap:Bt,roughnessMap:qe,anisotropy:rt,anisotropyMap:ue,clearcoat:L,clearcoatMap:Ve,clearcoatNormalMap:Ue,clearcoatRoughnessMap:Ke,dispersion:E,iridescence:te,iridescenceMap:Ye,iridescenceThicknessMap:ye,sheen:me,sheenColorMap:Ce,sheenRoughnessMap:tt,specularMap:$e,specularColorMap:Fe,specularIntensityMap:st,transmission:Se,transmissionMap:F,thicknessMap:Le,gradientMap:we,opaque:N.transparent===!1&&N.blending===Ys&&N.alphaToCoverage===!1,alphaMap:De,alphaTest:Ee,alphaHash:ge,combine:N.combine,mapUv:Me&&w(N.map.channel),aoMapUv:kt&&w(N.aoMap.channel),lightMapUv:H&&w(N.lightMap.channel),bumpMapUv:lt&&w(N.bumpMap.channel),normalMapUv:Je&&w(N.normalMap.channel),displacementMapUv:et&&w(N.displacementMap.channel),emissiveMapUv:Be&&w(N.emissiveMap.channel),metalnessMapUv:Bt&&w(N.metalnessMap.channel),roughnessMapUv:qe&&w(N.roughnessMap.channel),anisotropyMapUv:ue&&w(N.anisotropyMap.channel),clearcoatMapUv:Ve&&w(N.clearcoatMap.channel),clearcoatNormalMapUv:Ue&&w(N.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ke&&w(N.clearcoatRoughnessMap.channel),iridescenceMapUv:Ye&&w(N.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&w(N.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&w(N.sheenColorMap.channel),sheenRoughnessMapUv:tt&&w(N.sheenRoughnessMap.channel),specularMapUv:$e&&w(N.specularMap.channel),specularColorMapUv:Fe&&w(N.specularColorMap.channel),specularIntensityMapUv:st&&w(N.specularIntensityMap.channel),transmissionMapUv:F&&w(N.transmissionMap.channel),thicknessMapUv:Le&&w(N.thicknessMap.channel),alphaMapUv:De&&w(N.alphaMap.channel),vertexTangents:!!fe.attributes.tangent&&(Je||rt),vertexColors:N.vertexColors,vertexAlphas:N.vertexColors===!0&&!!fe.attributes.color&&fe.attributes.color.itemSize===4,pointsUvs:ce.isPoints===!0&&!!fe.attributes.uv&&(Me||De),fog:!!xe,useFog:N.fog===!0,fogExp2:!!xe&&xe.isFogExp2,flatShading:N.flatShading===!0&&N.wireframe===!1,sizeAttenuation:N.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:be,skinning:ce.isSkinnedMesh===!0,morphTargets:fe.morphAttributes.position!==void 0,morphNormals:fe.morphAttributes.normal!==void 0,morphColors:fe.morphAttributes.color!==void 0,morphTargetsCount:je,morphTextureStride:ft,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:N.dithering,shadowMapEnabled:o.shadowMap.enabled&&k.length>0,shadowMapType:o.shadowMap.type,toneMapping:ct,decodeVideoTexture:Me&&N.map.isVideoTexture===!0&&Ot.getTransfer(N.map.colorSpace)===jt,decodeVideoTextureEmissive:Be&&N.emissiveMap.isVideoTexture===!0&&Ot.getTransfer(N.emissiveMap.colorSpace)===jt,premultipliedAlpha:N.premultipliedAlpha,doubleSided:N.side===Sa,flipSided:N.side===Zn,useDepthPacking:N.depthPacking>=0,depthPacking:N.depthPacking||0,index0AttributeName:N.index0AttributeName,extensionClipCullDistance:ke&&N.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&N.extensions.multiDraw===!0||Re)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:N.customProgramCacheKey()};return qt.vertexUv1s=x.has(1),qt.vertexUv2s=x.has(2),qt.vertexUv3s=x.has(3),x.clear(),qt}function S(N){const C=[];if(N.shaderID?C.push(N.shaderID):(C.push(N.customVertexShaderID),C.push(N.customFragmentShaderID)),N.defines!==void 0)for(const k in N.defines)C.push(k),C.push(N.defines[k]);return N.isRawShaderMaterial===!1&&(D(C,N),U(C,N),C.push(o.outputColorSpace)),C.push(N.customProgramCacheKey),C.join()}function D(N,C){N.push(C.precision),N.push(C.outputColorSpace),N.push(C.envMapMode),N.push(C.envMapCubeUVHeight),N.push(C.mapUv),N.push(C.alphaMapUv),N.push(C.lightMapUv),N.push(C.aoMapUv),N.push(C.bumpMapUv),N.push(C.normalMapUv),N.push(C.displacementMapUv),N.push(C.emissiveMapUv),N.push(C.metalnessMapUv),N.push(C.roughnessMapUv),N.push(C.anisotropyMapUv),N.push(C.clearcoatMapUv),N.push(C.clearcoatNormalMapUv),N.push(C.clearcoatRoughnessMapUv),N.push(C.iridescenceMapUv),N.push(C.iridescenceThicknessMapUv),N.push(C.sheenColorMapUv),N.push(C.sheenRoughnessMapUv),N.push(C.specularMapUv),N.push(C.specularColorMapUv),N.push(C.specularIntensityMapUv),N.push(C.transmissionMapUv),N.push(C.thicknessMapUv),N.push(C.combine),N.push(C.fogExp2),N.push(C.sizeAttenuation),N.push(C.morphTargetsCount),N.push(C.morphAttributeCount),N.push(C.numDirLights),N.push(C.numPointLights),N.push(C.numSpotLights),N.push(C.numSpotLightMaps),N.push(C.numHemiLights),N.push(C.numRectAreaLights),N.push(C.numDirLightShadows),N.push(C.numPointLightShadows),N.push(C.numSpotLightShadows),N.push(C.numSpotLightShadowsWithMaps),N.push(C.numLightProbes),N.push(C.shadowMapType),N.push(C.toneMapping),N.push(C.numClippingPlanes),N.push(C.numClipIntersection),N.push(C.depthPacking)}function U(N,C){h.disableAll(),C.supportsVertexTextures&&h.enable(0),C.instancing&&h.enable(1),C.instancingColor&&h.enable(2),C.instancingMorph&&h.enable(3),C.matcap&&h.enable(4),C.envMap&&h.enable(5),C.normalMapObjectSpace&&h.enable(6),C.normalMapTangentSpace&&h.enable(7),C.clearcoat&&h.enable(8),C.iridescence&&h.enable(9),C.alphaTest&&h.enable(10),C.vertexColors&&h.enable(11),C.vertexAlphas&&h.enable(12),C.vertexUv1s&&h.enable(13),C.vertexUv2s&&h.enable(14),C.vertexUv3s&&h.enable(15),C.vertexTangents&&h.enable(16),C.anisotropy&&h.enable(17),C.alphaHash&&h.enable(18),C.batching&&h.enable(19),C.dispersion&&h.enable(20),C.batchingColor&&h.enable(21),C.gradientMap&&h.enable(22),N.push(h.mask),h.disableAll(),C.fog&&h.enable(0),C.useFog&&h.enable(1),C.flatShading&&h.enable(2),C.logarithmicDepthBuffer&&h.enable(3),C.reversedDepthBuffer&&h.enable(4),C.skinning&&h.enable(5),C.morphTargets&&h.enable(6),C.morphNormals&&h.enable(7),C.morphColors&&h.enable(8),C.premultipliedAlpha&&h.enable(9),C.shadowMapEnabled&&h.enable(10),C.doubleSided&&h.enable(11),C.flipSided&&h.enable(12),C.useDepthPacking&&h.enable(13),C.dithering&&h.enable(14),C.transmission&&h.enable(15),C.sheen&&h.enable(16),C.opaque&&h.enable(17),C.pointsUvs&&h.enable(18),C.decodeVideoTexture&&h.enable(19),C.decodeVideoTextureEmissive&&h.enable(20),C.alphaToCoverage&&h.enable(21),N.push(h.mask)}function O(N){const C=A[N.type];let k;if(C){const ne=Yi[C];k=AM.clone(ne.uniforms)}else k=N.uniforms;return k}function G(N,C){let k;for(let ne=0,ce=v.length;ne<ce;ne++){const xe=v[ne];if(xe.cacheKey===C){k=xe,++k.usedTimes;break}}return k===void 0&&(k=new tA(o,C,N,f),v.push(k)),k}function z(N){if(--N.usedTimes===0){const C=v.indexOf(N);v[C]=v[v.length-1],v.pop(),N.destroy()}}function I(N){g.remove(N)}function j(){g.dispose()}return{getParameters:y,getProgramCacheKey:S,getUniforms:O,acquireProgram:G,releaseProgram:z,releaseShaderCache:I,programs:v,dispose:j}}function sA(){let o=new WeakMap;function n(d){return o.has(d)}function a(d){let h=o.get(d);return h===void 0&&(h={},o.set(d,h)),h}function s(d){o.delete(d)}function c(d,h,g){o.get(d)[h]=g}function f(){o=new WeakMap}return{has:n,get:a,remove:s,update:c,dispose:f}}function oA(o,n){return o.groupOrder!==n.groupOrder?o.groupOrder-n.groupOrder:o.renderOrder!==n.renderOrder?o.renderOrder-n.renderOrder:o.material.id!==n.material.id?o.material.id-n.material.id:o.z!==n.z?o.z-n.z:o.id-n.id}function V_(o,n){return o.groupOrder!==n.groupOrder?o.groupOrder-n.groupOrder:o.renderOrder!==n.renderOrder?o.renderOrder-n.renderOrder:o.z!==n.z?n.z-o.z:o.id-n.id}function k_(){const o=[];let n=0;const a=[],s=[],c=[];function f(){n=0,a.length=0,s.length=0,c.length=0}function d(p,_,b,A,w,y){let S=o[n];return S===void 0?(S={id:p.id,object:p,geometry:_,material:b,groupOrder:A,renderOrder:p.renderOrder,z:w,group:y},o[n]=S):(S.id=p.id,S.object=p,S.geometry=_,S.material=b,S.groupOrder=A,S.renderOrder=p.renderOrder,S.z=w,S.group=y),n++,S}function h(p,_,b,A,w,y){const S=d(p,_,b,A,w,y);b.transmission>0?s.push(S):b.transparent===!0?c.push(S):a.push(S)}function g(p,_,b,A,w,y){const S=d(p,_,b,A,w,y);b.transmission>0?s.unshift(S):b.transparent===!0?c.unshift(S):a.unshift(S)}function x(p,_){a.length>1&&a.sort(p||oA),s.length>1&&s.sort(_||V_),c.length>1&&c.sort(_||V_)}function v(){for(let p=n,_=o.length;p<_;p++){const b=o[p];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:a,transmissive:s,transparent:c,init:f,push:h,unshift:g,finish:v,sort:x}}function lA(){let o=new WeakMap;function n(s,c){const f=o.get(s);let d;return f===void 0?(d=new k_,o.set(s,[d])):c>=f.length?(d=new k_,f.push(d)):d=f[c],d}function a(){o=new WeakMap}return{get:n,dispose:a}}function cA(){const o={};return{get:function(n){if(o[n.id]!==void 0)return o[n.id];let a;switch(n.type){case"DirectionalLight":a={direction:new le,color:new Nt};break;case"SpotLight":a={position:new le,direction:new le,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":a={position:new le,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":a={direction:new le,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":a={color:new Nt,position:new le,halfWidth:new le,halfHeight:new le};break}return o[n.id]=a,a}}}function uA(){const o={};return{get:function(n){if(o[n.id]!==void 0)return o[n.id];let a;switch(n.type){case"DirectionalLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"SpotLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"PointLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[n.id]=a,a}}}let fA=0;function dA(o,n){return(n.castShadow?2:0)-(o.castShadow?2:0)+(n.map?1:0)-(o.map?1:0)}function hA(o){const n=new cA,a=uA(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let x=0;x<9;x++)s.probe.push(new le);const c=new le,f=new pn,d=new pn;function h(x){let v=0,p=0,_=0;for(let N=0;N<9;N++)s.probe[N].set(0,0,0);let b=0,A=0,w=0,y=0,S=0,D=0,U=0,O=0,G=0,z=0,I=0;x.sort(dA);for(let N=0,C=x.length;N<C;N++){const k=x[N],ne=k.color,ce=k.intensity,xe=k.distance,fe=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)v+=ne.r*ce,p+=ne.g*ce,_+=ne.b*ce;else if(k.isLightProbe){for(let Z=0;Z<9;Z++)s.probe[Z].addScaledVector(k.sh.coefficients[Z],ce);I++}else if(k.isDirectionalLight){const Z=n.get(k);if(Z.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){const se=k.shadow,Q=a.get(k);Q.shadowIntensity=se.intensity,Q.shadowBias=se.bias,Q.shadowNormalBias=se.normalBias,Q.shadowRadius=se.radius,Q.shadowMapSize=se.mapSize,s.directionalShadow[b]=Q,s.directionalShadowMap[b]=fe,s.directionalShadowMatrix[b]=k.shadow.matrix,D++}s.directional[b]=Z,b++}else if(k.isSpotLight){const Z=n.get(k);Z.position.setFromMatrixPosition(k.matrixWorld),Z.color.copy(ne).multiplyScalar(ce),Z.distance=xe,Z.coneCos=Math.cos(k.angle),Z.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),Z.decay=k.decay,s.spot[w]=Z;const se=k.shadow;if(k.map&&(s.spotLightMap[G]=k.map,G++,se.updateMatrices(k),k.castShadow&&z++),s.spotLightMatrix[w]=se.matrix,k.castShadow){const Q=a.get(k);Q.shadowIntensity=se.intensity,Q.shadowBias=se.bias,Q.shadowNormalBias=se.normalBias,Q.shadowRadius=se.radius,Q.shadowMapSize=se.mapSize,s.spotShadow[w]=Q,s.spotShadowMap[w]=fe,O++}w++}else if(k.isRectAreaLight){const Z=n.get(k);Z.color.copy(ne).multiplyScalar(ce),Z.halfWidth.set(k.width*.5,0,0),Z.halfHeight.set(0,k.height*.5,0),s.rectArea[y]=Z,y++}else if(k.isPointLight){const Z=n.get(k);if(Z.color.copy(k.color).multiplyScalar(k.intensity),Z.distance=k.distance,Z.decay=k.decay,k.castShadow){const se=k.shadow,Q=a.get(k);Q.shadowIntensity=se.intensity,Q.shadowBias=se.bias,Q.shadowNormalBias=se.normalBias,Q.shadowRadius=se.radius,Q.shadowMapSize=se.mapSize,Q.shadowCameraNear=se.camera.near,Q.shadowCameraFar=se.camera.far,s.pointShadow[A]=Q,s.pointShadowMap[A]=fe,s.pointShadowMatrix[A]=k.shadow.matrix,U++}s.point[A]=Z,A++}else if(k.isHemisphereLight){const Z=n.get(k);Z.skyColor.copy(k.color).multiplyScalar(ce),Z.groundColor.copy(k.groundColor).multiplyScalar(ce),s.hemi[S]=Z,S++}}y>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Pe.LTC_FLOAT_1,s.rectAreaLTC2=Pe.LTC_FLOAT_2):(s.rectAreaLTC1=Pe.LTC_HALF_1,s.rectAreaLTC2=Pe.LTC_HALF_2)),s.ambient[0]=v,s.ambient[1]=p,s.ambient[2]=_;const j=s.hash;(j.directionalLength!==b||j.pointLength!==A||j.spotLength!==w||j.rectAreaLength!==y||j.hemiLength!==S||j.numDirectionalShadows!==D||j.numPointShadows!==U||j.numSpotShadows!==O||j.numSpotMaps!==G||j.numLightProbes!==I)&&(s.directional.length=b,s.spot.length=w,s.rectArea.length=y,s.point.length=A,s.hemi.length=S,s.directionalShadow.length=D,s.directionalShadowMap.length=D,s.pointShadow.length=U,s.pointShadowMap.length=U,s.spotShadow.length=O,s.spotShadowMap.length=O,s.directionalShadowMatrix.length=D,s.pointShadowMatrix.length=U,s.spotLightMatrix.length=O+G-z,s.spotLightMap.length=G,s.numSpotLightShadowsWithMaps=z,s.numLightProbes=I,j.directionalLength=b,j.pointLength=A,j.spotLength=w,j.rectAreaLength=y,j.hemiLength=S,j.numDirectionalShadows=D,j.numPointShadows=U,j.numSpotShadows=O,j.numSpotMaps=G,j.numLightProbes=I,s.version=fA++)}function g(x,v){let p=0,_=0,b=0,A=0,w=0;const y=v.matrixWorldInverse;for(let S=0,D=x.length;S<D;S++){const U=x[S];if(U.isDirectionalLight){const O=s.directional[p];O.direction.setFromMatrixPosition(U.matrixWorld),c.setFromMatrixPosition(U.target.matrixWorld),O.direction.sub(c),O.direction.transformDirection(y),p++}else if(U.isSpotLight){const O=s.spot[b];O.position.setFromMatrixPosition(U.matrixWorld),O.position.applyMatrix4(y),O.direction.setFromMatrixPosition(U.matrixWorld),c.setFromMatrixPosition(U.target.matrixWorld),O.direction.sub(c),O.direction.transformDirection(y),b++}else if(U.isRectAreaLight){const O=s.rectArea[A];O.position.setFromMatrixPosition(U.matrixWorld),O.position.applyMatrix4(y),d.identity(),f.copy(U.matrixWorld),f.premultiply(y),d.extractRotation(f),O.halfWidth.set(U.width*.5,0,0),O.halfHeight.set(0,U.height*.5,0),O.halfWidth.applyMatrix4(d),O.halfHeight.applyMatrix4(d),A++}else if(U.isPointLight){const O=s.point[_];O.position.setFromMatrixPosition(U.matrixWorld),O.position.applyMatrix4(y),_++}else if(U.isHemisphereLight){const O=s.hemi[w];O.direction.setFromMatrixPosition(U.matrixWorld),O.direction.transformDirection(y),w++}}}return{setup:h,setupView:g,state:s}}function X_(o){const n=new hA(o),a=[],s=[];function c(v){x.camera=v,a.length=0,s.length=0}function f(v){a.push(v)}function d(v){s.push(v)}function h(){n.setup(a)}function g(v){n.setupView(a,v)}const x={lightsArray:a,shadowsArray:s,camera:null,lights:n,transmissionRenderTarget:{}};return{init:c,state:x,setupLights:h,setupLightsView:g,pushLight:f,pushShadow:d}}function pA(o){let n=new WeakMap;function a(c,f=0){const d=n.get(c);let h;return d===void 0?(h=new X_(o),n.set(c,[h])):f>=d.length?(h=new X_(o),d.push(h)):h=d[f],h}function s(){n=new WeakMap}return{get:a,dispose:s}}const mA=`void main() {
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
}`;function gA(o,n,a){let s=new gv;const c=new Ut,f=new Ut,d=new on,h=new HM({depthPacking:Kb}),g=new GM,x={},v=a.maxTextureSize,p={[fr]:Zn,[Zn]:fr,[Sa]:Sa},_=new Ra({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ut},radius:{value:4}},vertexShader:mA,fragmentShader:xA}),b=_.clone();b.defines.HORIZONTAL_PASS=1;const A=new Oi;A.setAttribute("position",new Li(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new Aa(A,_),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=W_;let S=this.type;this.render=function(z,I,j){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||z.length===0)return;const N=o.getRenderTarget(),C=o.getActiveCubeFace(),k=o.getActiveMipmapLevel(),ne=o.state;ne.setBlending(Ma),ne.buffers.depth.getReversed()===!0?ne.buffers.color.setClear(0,0,0,0):ne.buffers.color.setClear(1,1,1,1),ne.buffers.depth.setTest(!0),ne.setScissorTest(!1);const ce=S!==va&&this.type===va,xe=S===va&&this.type!==va;for(let fe=0,Z=z.length;fe<Z;fe++){const se=z[fe],Q=se.shadow;if(Q===void 0){pt("WebGLShadowMap:",se,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;c.copy(Q.mapSize);const _e=Q.getFrameExtents();if(c.multiply(_e),f.copy(Q.mapSize),(c.x>v||c.y>v)&&(c.x>v&&(f.x=Math.floor(v/_e.x),c.x=f.x*_e.x,Q.mapSize.x=f.x),c.y>v&&(f.y=Math.floor(v/_e.y),c.y=f.y*_e.y,Q.mapSize.y=f.y)),Q.map===null||ce===!0||xe===!0){const je=this.type!==va?{minFilter:oi,magFilter:oi}:{};Q.map!==null&&Q.map.dispose(),Q.map=new Yr(c.x,c.y,je),Q.map.texture.name=se.name+".shadowMap",Q.camera.updateProjectionMatrix()}o.setRenderTarget(Q.map),o.clear();const ve=Q.getViewportCount();for(let je=0;je<ve;je++){const ft=Q.getViewport(je);d.set(f.x*ft.x,f.y*ft.y,f.x*ft.z,f.y*ft.w),ne.viewport(d),Q.updateMatrices(se,je),s=Q.getFrustum(),O(I,j,Q.camera,se,this.type)}Q.isPointLightShadow!==!0&&this.type===va&&D(Q,j),Q.needsUpdate=!1}S=this.type,y.needsUpdate=!1,o.setRenderTarget(N,C,k)};function D(z,I){const j=n.update(w);_.defines.VSM_SAMPLES!==z.blurSamples&&(_.defines.VSM_SAMPLES=z.blurSamples,b.defines.VSM_SAMPLES=z.blurSamples,_.needsUpdate=!0,b.needsUpdate=!0),z.mapPass===null&&(z.mapPass=new Yr(c.x,c.y)),_.uniforms.shadow_pass.value=z.map.texture,_.uniforms.resolution.value=z.mapSize,_.uniforms.radius.value=z.radius,o.setRenderTarget(z.mapPass),o.clear(),o.renderBufferDirect(I,null,j,_,w,null),b.uniforms.shadow_pass.value=z.mapPass.texture,b.uniforms.resolution.value=z.mapSize,b.uniforms.radius.value=z.radius,o.setRenderTarget(z.map),o.clear(),o.renderBufferDirect(I,null,j,b,w,null)}function U(z,I,j,N){let C=null;const k=j.isPointLight===!0?z.customDistanceMaterial:z.customDepthMaterial;if(k!==void 0)C=k;else if(C=j.isPointLight===!0?g:h,o.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){const ne=C.uuid,ce=I.uuid;let xe=x[ne];xe===void 0&&(xe={},x[ne]=xe);let fe=xe[ce];fe===void 0&&(fe=C.clone(),xe[ce]=fe,I.addEventListener("dispose",G)),C=fe}if(C.visible=I.visible,C.wireframe=I.wireframe,N===va?C.side=I.shadowSide!==null?I.shadowSide:I.side:C.side=I.shadowSide!==null?I.shadowSide:p[I.side],C.alphaMap=I.alphaMap,C.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,C.map=I.map,C.clipShadows=I.clipShadows,C.clippingPlanes=I.clippingPlanes,C.clipIntersection=I.clipIntersection,C.displacementMap=I.displacementMap,C.displacementScale=I.displacementScale,C.displacementBias=I.displacementBias,C.wireframeLinewidth=I.wireframeLinewidth,C.linewidth=I.linewidth,j.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const ne=o.properties.get(C);ne.light=j}return C}function O(z,I,j,N,C){if(z.visible===!1)return;if(z.layers.test(I.layers)&&(z.isMesh||z.isLine||z.isPoints)&&(z.castShadow||z.receiveShadow&&C===va)&&(!z.frustumCulled||s.intersectsObject(z))){z.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,z.matrixWorld);const ce=n.update(z),xe=z.material;if(Array.isArray(xe)){const fe=ce.groups;for(let Z=0,se=fe.length;Z<se;Z++){const Q=fe[Z],_e=xe[Q.materialIndex];if(_e&&_e.visible){const ve=U(z,_e,N,C);z.onBeforeShadow(o,z,I,j,ce,ve,Q),o.renderBufferDirect(j,null,ce,ve,z,Q),z.onAfterShadow(o,z,I,j,ce,ve,Q)}}}else if(xe.visible){const fe=U(z,xe,N,C);z.onBeforeShadow(o,z,I,j,ce,fe,null),o.renderBufferDirect(j,null,ce,fe,z,null),z.onAfterShadow(o,z,I,j,ce,fe,null)}}const ne=z.children;for(let ce=0,xe=ne.length;ce<xe;ce++)O(ne[ce],I,j,N,C)}function G(z){z.target.removeEventListener("dispose",G);for(const j in x){const N=x[j],C=z.target.uuid;C in N&&(N[C].dispose(),delete N[C])}}}const _A={[Lh]:Oh,[zh]:Bh,[Ph]:Fh,[Zs]:Ih,[Oh]:Lh,[Bh]:zh,[Fh]:Ph,[Ih]:Zs};function vA(o,n){function a(){let F=!1;const Le=new on;let we=null;const De=new on(0,0,0,0);return{setMask:function(Ee){we!==Ee&&!F&&(o.colorMask(Ee,Ee,Ee,Ee),we=Ee)},setLocked:function(Ee){F=Ee},setClear:function(Ee,ge,ke,ct,qt){qt===!0&&(Ee*=ct,ge*=ct,ke*=ct),Le.set(Ee,ge,ke,ct),De.equals(Le)===!1&&(o.clearColor(Ee,ge,ke,ct),De.copy(Le))},reset:function(){F=!1,we=null,De.set(-1,0,0,0)}}}function s(){let F=!1,Le=!1,we=null,De=null,Ee=null;return{setReversed:function(ge){if(Le!==ge){const ke=n.get("EXT_clip_control");ge?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),Le=ge;const ct=Ee;Ee=null,this.setClear(ct)}},getReversed:function(){return Le},setTest:function(ge){ge?ie(o.DEPTH_TEST):be(o.DEPTH_TEST)},setMask:function(ge){we!==ge&&!F&&(o.depthMask(ge),we=ge)},setFunc:function(ge){if(Le&&(ge=_A[ge]),De!==ge){switch(ge){case Lh:o.depthFunc(o.NEVER);break;case Oh:o.depthFunc(o.ALWAYS);break;case zh:o.depthFunc(o.LESS);break;case Zs:o.depthFunc(o.LEQUAL);break;case Ph:o.depthFunc(o.EQUAL);break;case Ih:o.depthFunc(o.GEQUAL);break;case Bh:o.depthFunc(o.GREATER);break;case Fh:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}De=ge}},setLocked:function(ge){F=ge},setClear:function(ge){Ee!==ge&&(Le&&(ge=1-ge),o.clearDepth(ge),Ee=ge)},reset:function(){F=!1,we=null,De=null,Ee=null,Le=!1}}}function c(){let F=!1,Le=null,we=null,De=null,Ee=null,ge=null,ke=null,ct=null,qt=null;return{setTest:function(Ct){F||(Ct?ie(o.STENCIL_TEST):be(o.STENCIL_TEST))},setMask:function(Ct){Le!==Ct&&!F&&(o.stencilMask(Ct),Le=Ct)},setFunc:function(Ct,Jt,ln){(we!==Ct||De!==Jt||Ee!==ln)&&(o.stencilFunc(Ct,Jt,ln),we=Ct,De=Jt,Ee=ln)},setOp:function(Ct,Jt,ln){(ge!==Ct||ke!==Jt||ct!==ln)&&(o.stencilOp(Ct,Jt,ln),ge=Ct,ke=Jt,ct=ln)},setLocked:function(Ct){F=Ct},setClear:function(Ct){qt!==Ct&&(o.clearStencil(Ct),qt=Ct)},reset:function(){F=!1,Le=null,we=null,De=null,Ee=null,ge=null,ke=null,ct=null,qt=null}}}const f=new a,d=new s,h=new c,g=new WeakMap,x=new WeakMap;let v={},p={},_=new WeakMap,b=[],A=null,w=!1,y=null,S=null,D=null,U=null,O=null,G=null,z=null,I=new Nt(0,0,0),j=0,N=!1,C=null,k=null,ne=null,ce=null,xe=null;const fe=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Z=!1,se=0;const Q=o.getParameter(o.VERSION);Q.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(Q)[1]),Z=se>=1):Q.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),Z=se>=2);let _e=null,ve={};const je=o.getParameter(o.SCISSOR_BOX),ft=o.getParameter(o.VIEWPORT),Mt=new on().fromArray(je),B=new on().fromArray(ft);function de(F,Le,we,De){const Ee=new Uint8Array(4),ge=o.createTexture();o.bindTexture(F,ge),o.texParameteri(F,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(F,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let ke=0;ke<we;ke++)F===o.TEXTURE_3D||F===o.TEXTURE_2D_ARRAY?o.texImage3D(Le,0,o.RGBA,1,1,De,0,o.RGBA,o.UNSIGNED_BYTE,Ee):o.texImage2D(Le+ke,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Ee);return ge}const $={};$[o.TEXTURE_2D]=de(o.TEXTURE_2D,o.TEXTURE_2D,1),$[o.TEXTURE_CUBE_MAP]=de(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[o.TEXTURE_2D_ARRAY]=de(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),$[o.TEXTURE_3D]=de(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),d.setClear(1),h.setClear(0),ie(o.DEPTH_TEST),d.setFunc(Zs),lt(!1),Je(Wg),ie(o.CULL_FACE),kt(Ma);function ie(F){v[F]!==!0&&(o.enable(F),v[F]=!0)}function be(F){v[F]!==!1&&(o.disable(F),v[F]=!1)}function ze(F,Le){return p[F]!==Le?(o.bindFramebuffer(F,Le),p[F]=Le,F===o.DRAW_FRAMEBUFFER&&(p[o.FRAMEBUFFER]=Le),F===o.FRAMEBUFFER&&(p[o.DRAW_FRAMEBUFFER]=Le),!0):!1}function Re(F,Le){let we=b,De=!1;if(F){we=_.get(Le),we===void 0&&(we=[],_.set(Le,we));const Ee=F.textures;if(we.length!==Ee.length||we[0]!==o.COLOR_ATTACHMENT0){for(let ge=0,ke=Ee.length;ge<ke;ge++)we[ge]=o.COLOR_ATTACHMENT0+ge;we.length=Ee.length,De=!0}}else we[0]!==o.BACK&&(we[0]=o.BACK,De=!0);De&&o.drawBuffers(we)}function Me(F){return A!==F?(o.useProgram(F),A=F,!0):!1}const Ge={[kr]:o.FUNC_ADD,[bb]:o.FUNC_SUBTRACT,[Mb]:o.FUNC_REVERSE_SUBTRACT};Ge[Eb]=o.MIN,Ge[Tb]=o.MAX;const ot={[Ab]:o.ZERO,[Rb]:o.ONE,[Cb]:o.SRC_COLOR,[Nh]:o.SRC_ALPHA,[Ob]:o.SRC_ALPHA_SATURATE,[Ub]:o.DST_COLOR,[Db]:o.DST_ALPHA,[wb]:o.ONE_MINUS_SRC_COLOR,[Uh]:o.ONE_MINUS_SRC_ALPHA,[Lb]:o.ONE_MINUS_DST_COLOR,[Nb]:o.ONE_MINUS_DST_ALPHA,[zb]:o.CONSTANT_COLOR,[Pb]:o.ONE_MINUS_CONSTANT_COLOR,[Ib]:o.CONSTANT_ALPHA,[Bb]:o.ONE_MINUS_CONSTANT_ALPHA};function kt(F,Le,we,De,Ee,ge,ke,ct,qt,Ct){if(F===Ma){w===!0&&(be(o.BLEND),w=!1);return}if(w===!1&&(ie(o.BLEND),w=!0),F!==yb){if(F!==y||Ct!==N){if((S!==kr||O!==kr)&&(o.blendEquation(o.FUNC_ADD),S=kr,O=kr),Ct)switch(F){case Ys:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Zg:o.blendFunc(o.ONE,o.ONE);break;case Kg:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Qg:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:sn("WebGLState: Invalid blending: ",F);break}else switch(F){case Ys:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Zg:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case Kg:sn("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qg:sn("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:sn("WebGLState: Invalid blending: ",F);break}D=null,U=null,G=null,z=null,I.set(0,0,0),j=0,y=F,N=Ct}return}Ee=Ee||Le,ge=ge||we,ke=ke||De,(Le!==S||Ee!==O)&&(o.blendEquationSeparate(Ge[Le],Ge[Ee]),S=Le,O=Ee),(we!==D||De!==U||ge!==G||ke!==z)&&(o.blendFuncSeparate(ot[we],ot[De],ot[ge],ot[ke]),D=we,U=De,G=ge,z=ke),(ct.equals(I)===!1||qt!==j)&&(o.blendColor(ct.r,ct.g,ct.b,qt),I.copy(ct),j=qt),y=F,N=!1}function H(F,Le){F.side===Sa?be(o.CULL_FACE):ie(o.CULL_FACE);let we=F.side===Zn;Le&&(we=!we),lt(we),F.blending===Ys&&F.transparent===!1?kt(Ma):kt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),d.setFunc(F.depthFunc),d.setTest(F.depthTest),d.setMask(F.depthWrite),f.setMask(F.colorWrite);const De=F.stencilWrite;h.setTest(De),De&&(h.setMask(F.stencilWriteMask),h.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),h.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Be(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ie(o.SAMPLE_ALPHA_TO_COVERAGE):be(o.SAMPLE_ALPHA_TO_COVERAGE)}function lt(F){C!==F&&(F?o.frontFace(o.CW):o.frontFace(o.CCW),C=F)}function Je(F){F!==_b?(ie(o.CULL_FACE),F!==k&&(F===Wg?o.cullFace(o.BACK):F===vb?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):be(o.CULL_FACE),k=F}function et(F){F!==ne&&(Z&&o.lineWidth(F),ne=F)}function Be(F,Le,we){F?(ie(o.POLYGON_OFFSET_FILL),(ce!==Le||xe!==we)&&(o.polygonOffset(Le,we),ce=Le,xe=we)):be(o.POLYGON_OFFSET_FILL)}function Bt(F){F?ie(o.SCISSOR_TEST):be(o.SCISSOR_TEST)}function qe(F){F===void 0&&(F=o.TEXTURE0+fe-1),_e!==F&&(o.activeTexture(F),_e=F)}function rt(F,Le,we){we===void 0&&(_e===null?we=o.TEXTURE0+fe-1:we=_e);let De=ve[we];De===void 0&&(De={type:void 0,texture:void 0},ve[we]=De),(De.type!==F||De.texture!==Le)&&(_e!==we&&(o.activeTexture(we),_e=we),o.bindTexture(F,Le||$[F]),De.type=F,De.texture=Le)}function L(){const F=ve[_e];F!==void 0&&F.type!==void 0&&(o.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function E(){try{o.compressedTexImage2D(...arguments)}catch(F){F("WebGLState:",F)}}function te(){try{o.compressedTexImage3D(...arguments)}catch(F){F("WebGLState:",F)}}function me(){try{o.texSubImage2D(...arguments)}catch(F){F("WebGLState:",F)}}function Se(){try{o.texSubImage3D(...arguments)}catch(F){F("WebGLState:",F)}}function ue(){try{o.compressedTexSubImage2D(...arguments)}catch(F){F("WebGLState:",F)}}function Ve(){try{o.compressedTexSubImage3D(...arguments)}catch(F){F("WebGLState:",F)}}function Ue(){try{o.texStorage2D(...arguments)}catch(F){F("WebGLState:",F)}}function Ke(){try{o.texStorage3D(...arguments)}catch(F){F("WebGLState:",F)}}function Ye(){try{o.texImage2D(...arguments)}catch(F){F("WebGLState:",F)}}function ye(){try{o.texImage3D(...arguments)}catch(F){F("WebGLState:",F)}}function Ce(F){Mt.equals(F)===!1&&(o.scissor(F.x,F.y,F.z,F.w),Mt.copy(F))}function tt(F){B.equals(F)===!1&&(o.viewport(F.x,F.y,F.z,F.w),B.copy(F))}function $e(F,Le){let we=x.get(Le);we===void 0&&(we=new WeakMap,x.set(Le,we));let De=we.get(F);De===void 0&&(De=o.getUniformBlockIndex(Le,F.name),we.set(F,De))}function Fe(F,Le){const De=x.get(Le).get(F);g.get(Le)!==De&&(o.uniformBlockBinding(Le,De,F.__bindingPointIndex),g.set(Le,De))}function st(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),d.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),v={},_e=null,ve={},p={},_=new WeakMap,b=[],A=null,w=!1,y=null,S=null,D=null,U=null,O=null,G=null,z=null,I=new Nt(0,0,0),j=0,N=!1,C=null,k=null,ne=null,ce=null,xe=null,Mt.set(0,0,o.canvas.width,o.canvas.height),B.set(0,0,o.canvas.width,o.canvas.height),f.reset(),d.reset(),h.reset()}return{buffers:{color:f,depth:d,stencil:h},enable:ie,disable:be,bindFramebuffer:ze,drawBuffers:Re,useProgram:Me,setBlending:kt,setMaterial:H,setFlipSided:lt,setCullFace:Je,setLineWidth:et,setPolygonOffset:Be,setScissorTest:Bt,activeTexture:qe,bindTexture:rt,unbindTexture:L,compressedTexImage2D:E,compressedTexImage3D:te,texImage2D:Ye,texImage3D:ye,updateUBOMapping:$e,uniformBlockBinding:Fe,texStorage2D:Ue,texStorage3D:Ke,texSubImage2D:me,texSubImage3D:Se,compressedTexSubImage2D:ue,compressedTexSubImage3D:Ve,scissor:Ce,viewport:tt,reset:st}}function SA(o,n,a,s,c,f,d){const h=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,g=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),x=new Ut,v=new WeakMap;let p;const _=new WeakMap;let b=!1;try{b=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function A(L,E){return b?new OffscreenCanvas(L,E):xu("canvas")}function w(L,E,te){let me=1;const Se=rt(L);if((Se.width>te||Se.height>te)&&(me=te/Math.max(Se.width,Se.height)),me<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const ue=Math.floor(me*Se.width),Ve=Math.floor(me*Se.height);p===void 0&&(p=A(ue,Ve));const Ue=E?A(ue,Ve):p;return Ue.width=ue,Ue.height=Ve,Ue.getContext("2d").drawImage(L,0,0,ue,Ve),pt("WebGLRenderer: Texture has been resized from ("+Se.width+"x"+Se.height+") to ("+ue+"x"+Ve+")."),Ue}else return"data"in L&&pt("WebGLRenderer: Image in DataTexture is too big ("+Se.width+"x"+Se.height+")."),L;return L}function y(L){return L.generateMipmaps}function S(L){o.generateMipmap(L)}function D(L){return L.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?o.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function U(L,E,te,me,Se=!1){if(L!==null){if(o[L]!==void 0)return o[L];pt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ue=E;if(E===o.RED&&(te===o.FLOAT&&(ue=o.R32F),te===o.HALF_FLOAT&&(ue=o.R16F),te===o.UNSIGNED_BYTE&&(ue=o.R8)),E===o.RED_INTEGER&&(te===o.UNSIGNED_BYTE&&(ue=o.R8UI),te===o.UNSIGNED_SHORT&&(ue=o.R16UI),te===o.UNSIGNED_INT&&(ue=o.R32UI),te===o.BYTE&&(ue=o.R8I),te===o.SHORT&&(ue=o.R16I),te===o.INT&&(ue=o.R32I)),E===o.RG&&(te===o.FLOAT&&(ue=o.RG32F),te===o.HALF_FLOAT&&(ue=o.RG16F),te===o.UNSIGNED_BYTE&&(ue=o.RG8)),E===o.RG_INTEGER&&(te===o.UNSIGNED_BYTE&&(ue=o.RG8UI),te===o.UNSIGNED_SHORT&&(ue=o.RG16UI),te===o.UNSIGNED_INT&&(ue=o.RG32UI),te===o.BYTE&&(ue=o.RG8I),te===o.SHORT&&(ue=o.RG16I),te===o.INT&&(ue=o.RG32I)),E===o.RGB_INTEGER&&(te===o.UNSIGNED_BYTE&&(ue=o.RGB8UI),te===o.UNSIGNED_SHORT&&(ue=o.RGB16UI),te===o.UNSIGNED_INT&&(ue=o.RGB32UI),te===o.BYTE&&(ue=o.RGB8I),te===o.SHORT&&(ue=o.RGB16I),te===o.INT&&(ue=o.RGB32I)),E===o.RGBA_INTEGER&&(te===o.UNSIGNED_BYTE&&(ue=o.RGBA8UI),te===o.UNSIGNED_SHORT&&(ue=o.RGBA16UI),te===o.UNSIGNED_INT&&(ue=o.RGBA32UI),te===o.BYTE&&(ue=o.RGBA8I),te===o.SHORT&&(ue=o.RGBA16I),te===o.INT&&(ue=o.RGBA32I)),E===o.RGB&&(te===o.UNSIGNED_INT_5_9_9_9_REV&&(ue=o.RGB9_E5),te===o.UNSIGNED_INT_10F_11F_11F_REV&&(ue=o.R11F_G11F_B10F)),E===o.RGBA){const Ve=Se?pu:Ot.getTransfer(me);te===o.FLOAT&&(ue=o.RGBA32F),te===o.HALF_FLOAT&&(ue=o.RGBA16F),te===o.UNSIGNED_BYTE&&(ue=Ve===jt?o.SRGB8_ALPHA8:o.RGBA8),te===o.UNSIGNED_SHORT_4_4_4_4&&(ue=o.RGBA4),te===o.UNSIGNED_SHORT_5_5_5_1&&(ue=o.RGB5_A1)}return(ue===o.R16F||ue===o.R32F||ue===o.RG16F||ue===o.RG32F||ue===o.RGBA16F||ue===o.RGBA32F)&&n.get("EXT_color_buffer_float"),ue}function O(L,E){let te;return L?E===null||E===qr||E===ol?te=o.DEPTH24_STENCIL8:E===ba?te=o.DEPTH32F_STENCIL8:E===sl&&(te=o.DEPTH24_STENCIL8,pt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===qr||E===ol?te=o.DEPTH_COMPONENT24:E===ba?te=o.DEPTH_COMPONENT32F:E===sl&&(te=o.DEPTH_COMPONENT16),te}function G(L,E){return y(L)===!0||L.isFramebufferTexture&&L.minFilter!==oi&&L.minFilter!==yi?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function z(L){const E=L.target;E.removeEventListener("dispose",z),j(E),E.isVideoTexture&&v.delete(E)}function I(L){const E=L.target;E.removeEventListener("dispose",I),C(E)}function j(L){const E=s.get(L);if(E.__webglInit===void 0)return;const te=L.source,me=_.get(te);if(me){const Se=me[E.__cacheKey];Se.usedTimes--,Se.usedTimes===0&&N(L),Object.keys(me).length===0&&_.delete(te)}s.remove(L)}function N(L){const E=s.get(L);o.deleteTexture(E.__webglTexture);const te=L.source,me=_.get(te);delete me[E.__cacheKey],d.memory.textures--}function C(L){const E=s.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),s.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(E.__webglFramebuffer[me]))for(let Se=0;Se<E.__webglFramebuffer[me].length;Se++)o.deleteFramebuffer(E.__webglFramebuffer[me][Se]);else o.deleteFramebuffer(E.__webglFramebuffer[me]);E.__webglDepthbuffer&&o.deleteRenderbuffer(E.__webglDepthbuffer[me])}else{if(Array.isArray(E.__webglFramebuffer))for(let me=0;me<E.__webglFramebuffer.length;me++)o.deleteFramebuffer(E.__webglFramebuffer[me]);else o.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&o.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&o.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let me=0;me<E.__webglColorRenderbuffer.length;me++)E.__webglColorRenderbuffer[me]&&o.deleteRenderbuffer(E.__webglColorRenderbuffer[me]);E.__webglDepthRenderbuffer&&o.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const te=L.textures;for(let me=0,Se=te.length;me<Se;me++){const ue=s.get(te[me]);ue.__webglTexture&&(o.deleteTexture(ue.__webglTexture),d.memory.textures--),s.remove(te[me])}s.remove(L)}let k=0;function ne(){k=0}function ce(){const L=k;return L>=c.maxTextures&&pt("WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+c.maxTextures),k+=1,L}function xe(L){const E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function fe(L,E){const te=s.get(L);if(L.isVideoTexture&&Bt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&te.__version!==L.version){const me=L.image;if(me===null)pt("WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)pt("WebGLRenderer: Texture marked for update but image is incomplete");else{$(te,L,E);return}}else L.isExternalTexture&&(te.__webglTexture=L.sourceTexture?L.sourceTexture:null);a.bindTexture(o.TEXTURE_2D,te.__webglTexture,o.TEXTURE0+E)}function Z(L,E){const te=s.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&te.__version!==L.version){$(te,L,E);return}else L.isExternalTexture&&(te.__webglTexture=L.sourceTexture?L.sourceTexture:null);a.bindTexture(o.TEXTURE_2D_ARRAY,te.__webglTexture,o.TEXTURE0+E)}function se(L,E){const te=s.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&te.__version!==L.version){$(te,L,E);return}a.bindTexture(o.TEXTURE_3D,te.__webglTexture,o.TEXTURE0+E)}function Q(L,E){const te=s.get(L);if(L.version>0&&te.__version!==L.version){ie(te,L,E);return}a.bindTexture(o.TEXTURE_CUBE_MAP,te.__webglTexture,o.TEXTURE0+E)}const _e={[Vh]:o.REPEAT,[ya]:o.CLAMP_TO_EDGE,[kh]:o.MIRRORED_REPEAT},ve={[oi]:o.NEAREST,[Wb]:o.NEAREST_MIPMAP_NEAREST,[Gc]:o.NEAREST_MIPMAP_LINEAR,[yi]:o.LINEAR,[th]:o.LINEAR_MIPMAP_NEAREST,[jr]:o.LINEAR_MIPMAP_LINEAR},je={[Jb]:o.NEVER,[aM]:o.ALWAYS,[$b]:o.LESS,[rv]:o.LEQUAL,[eM]:o.EQUAL,[iM]:o.GEQUAL,[tM]:o.GREATER,[nM]:o.NOTEQUAL};function ft(L,E){if(E.type===ba&&n.has("OES_texture_float_linear")===!1&&(E.magFilter===yi||E.magFilter===th||E.magFilter===Gc||E.magFilter===jr||E.minFilter===yi||E.minFilter===th||E.minFilter===Gc||E.minFilter===jr)&&pt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(L,o.TEXTURE_WRAP_S,_e[E.wrapS]),o.texParameteri(L,o.TEXTURE_WRAP_T,_e[E.wrapT]),(L===o.TEXTURE_3D||L===o.TEXTURE_2D_ARRAY)&&o.texParameteri(L,o.TEXTURE_WRAP_R,_e[E.wrapR]),o.texParameteri(L,o.TEXTURE_MAG_FILTER,ve[E.magFilter]),o.texParameteri(L,o.TEXTURE_MIN_FILTER,ve[E.minFilter]),E.compareFunction&&(o.texParameteri(L,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(L,o.TEXTURE_COMPARE_FUNC,je[E.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===oi||E.minFilter!==Gc&&E.minFilter!==jr||E.type===ba&&n.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||s.get(E).__currentAnisotropy){const te=n.get("EXT_texture_filter_anisotropic");o.texParameterf(L,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,c.getMaxAnisotropy())),s.get(E).__currentAnisotropy=E.anisotropy}}}function Mt(L,E){let te=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",z));const me=E.source;let Se=_.get(me);Se===void 0&&(Se={},_.set(me,Se));const ue=xe(E);if(ue!==L.__cacheKey){Se[ue]===void 0&&(Se[ue]={texture:o.createTexture(),usedTimes:0},d.memory.textures++,te=!0),Se[ue].usedTimes++;const Ve=Se[L.__cacheKey];Ve!==void 0&&(Se[L.__cacheKey].usedTimes--,Ve.usedTimes===0&&N(E)),L.__cacheKey=ue,L.__webglTexture=Se[ue].texture}return te}function B(L,E,te){return Math.floor(Math.floor(L/te)/E)}function de(L,E,te,me){const ue=L.updateRanges;if(ue.length===0)a.texSubImage2D(o.TEXTURE_2D,0,0,0,E.width,E.height,te,me,E.data);else{ue.sort((ye,Ce)=>ye.start-Ce.start);let Ve=0;for(let ye=1;ye<ue.length;ye++){const Ce=ue[Ve],tt=ue[ye],$e=Ce.start+Ce.count,Fe=B(tt.start,E.width,4),st=B(Ce.start,E.width,4);tt.start<=$e+1&&Fe===st&&B(tt.start+tt.count-1,E.width,4)===Fe?Ce.count=Math.max(Ce.count,tt.start+tt.count-Ce.start):(++Ve,ue[Ve]=tt)}ue.length=Ve+1;const Ue=o.getParameter(o.UNPACK_ROW_LENGTH),Ke=o.getParameter(o.UNPACK_SKIP_PIXELS),Ye=o.getParameter(o.UNPACK_SKIP_ROWS);o.pixelStorei(o.UNPACK_ROW_LENGTH,E.width);for(let ye=0,Ce=ue.length;ye<Ce;ye++){const tt=ue[ye],$e=Math.floor(tt.start/4),Fe=Math.ceil(tt.count/4),st=$e%E.width,F=Math.floor($e/E.width),Le=Fe,we=1;o.pixelStorei(o.UNPACK_SKIP_PIXELS,st),o.pixelStorei(o.UNPACK_SKIP_ROWS,F),a.texSubImage2D(o.TEXTURE_2D,0,st,F,Le,we,te,me,E.data)}L.clearUpdateRanges(),o.pixelStorei(o.UNPACK_ROW_LENGTH,Ue),o.pixelStorei(o.UNPACK_SKIP_PIXELS,Ke),o.pixelStorei(o.UNPACK_SKIP_ROWS,Ye)}}function $(L,E,te){let me=o.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(me=o.TEXTURE_2D_ARRAY),E.isData3DTexture&&(me=o.TEXTURE_3D);const Se=Mt(L,E),ue=E.source;a.bindTexture(me,L.__webglTexture,o.TEXTURE0+te);const Ve=s.get(ue);if(ue.version!==Ve.__version||Se===!0){a.activeTexture(o.TEXTURE0+te);const Ue=Ot.getPrimaries(Ot.workingColorSpace),Ke=E.colorSpace===lr?null:Ot.getPrimaries(E.colorSpace),Ye=E.colorSpace===lr||Ue===Ke?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,E.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,E.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye);let ye=w(E.image,!1,c.maxTextureSize);ye=qe(E,ye);const Ce=f.convert(E.format,E.colorSpace),tt=f.convert(E.type);let $e=U(E.internalFormat,Ce,tt,E.colorSpace,E.isVideoTexture);ft(me,E);let Fe;const st=E.mipmaps,F=E.isVideoTexture!==!0,Le=Ve.__version===void 0||Se===!0,we=ue.dataReady,De=G(E,ye);if(E.isDepthTexture)$e=O(E.format===cl,E.type),Le&&(F?a.texStorage2D(o.TEXTURE_2D,1,$e,ye.width,ye.height):a.texImage2D(o.TEXTURE_2D,0,$e,ye.width,ye.height,0,Ce,tt,null));else if(E.isDataTexture)if(st.length>0){F&&Le&&a.texStorage2D(o.TEXTURE_2D,De,$e,st[0].width,st[0].height);for(let Ee=0,ge=st.length;Ee<ge;Ee++)Fe=st[Ee],F?we&&a.texSubImage2D(o.TEXTURE_2D,Ee,0,0,Fe.width,Fe.height,Ce,tt,Fe.data):a.texImage2D(o.TEXTURE_2D,Ee,$e,Fe.width,Fe.height,0,Ce,tt,Fe.data);E.generateMipmaps=!1}else F?(Le&&a.texStorage2D(o.TEXTURE_2D,De,$e,ye.width,ye.height),we&&de(E,ye,Ce,tt)):a.texImage2D(o.TEXTURE_2D,0,$e,ye.width,ye.height,0,Ce,tt,ye.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){F&&Le&&a.texStorage3D(o.TEXTURE_2D_ARRAY,De,$e,st[0].width,st[0].height,ye.depth);for(let Ee=0,ge=st.length;Ee<ge;Ee++)if(Fe=st[Ee],E.format!==Ui)if(Ce!==null)if(F){if(we)if(E.layerUpdates.size>0){const ke=y_(Fe.width,Fe.height,E.format,E.type);for(const ct of E.layerUpdates){const qt=Fe.data.subarray(ct*ke/Fe.data.BYTES_PER_ELEMENT,(ct+1)*ke/Fe.data.BYTES_PER_ELEMENT);a.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Ee,0,0,ct,Fe.width,Fe.height,1,Ce,qt)}E.clearLayerUpdates()}else a.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Ee,0,0,0,Fe.width,Fe.height,ye.depth,Ce,Fe.data)}else a.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Ee,$e,Fe.width,Fe.height,ye.depth,0,Fe.data,0,0);else pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?we&&a.texSubImage3D(o.TEXTURE_2D_ARRAY,Ee,0,0,0,Fe.width,Fe.height,ye.depth,Ce,tt,Fe.data):a.texImage3D(o.TEXTURE_2D_ARRAY,Ee,$e,Fe.width,Fe.height,ye.depth,0,Ce,tt,Fe.data)}else{F&&Le&&a.texStorage2D(o.TEXTURE_2D,De,$e,st[0].width,st[0].height);for(let Ee=0,ge=st.length;Ee<ge;Ee++)Fe=st[Ee],E.format!==Ui?Ce!==null?F?we&&a.compressedTexSubImage2D(o.TEXTURE_2D,Ee,0,0,Fe.width,Fe.height,Ce,Fe.data):a.compressedTexImage2D(o.TEXTURE_2D,Ee,$e,Fe.width,Fe.height,0,Fe.data):pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?we&&a.texSubImage2D(o.TEXTURE_2D,Ee,0,0,Fe.width,Fe.height,Ce,tt,Fe.data):a.texImage2D(o.TEXTURE_2D,Ee,$e,Fe.width,Fe.height,0,Ce,tt,Fe.data)}else if(E.isDataArrayTexture)if(F){if(Le&&a.texStorage3D(o.TEXTURE_2D_ARRAY,De,$e,ye.width,ye.height,ye.depth),we)if(E.layerUpdates.size>0){const Ee=y_(ye.width,ye.height,E.format,E.type);for(const ge of E.layerUpdates){const ke=ye.data.subarray(ge*Ee/ye.data.BYTES_PER_ELEMENT,(ge+1)*Ee/ye.data.BYTES_PER_ELEMENT);a.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,ge,ye.width,ye.height,1,Ce,tt,ke)}E.clearLayerUpdates()}else a.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,ye.width,ye.height,ye.depth,Ce,tt,ye.data)}else a.texImage3D(o.TEXTURE_2D_ARRAY,0,$e,ye.width,ye.height,ye.depth,0,Ce,tt,ye.data);else if(E.isData3DTexture)F?(Le&&a.texStorage3D(o.TEXTURE_3D,De,$e,ye.width,ye.height,ye.depth),we&&a.texSubImage3D(o.TEXTURE_3D,0,0,0,0,ye.width,ye.height,ye.depth,Ce,tt,ye.data)):a.texImage3D(o.TEXTURE_3D,0,$e,ye.width,ye.height,ye.depth,0,Ce,tt,ye.data);else if(E.isFramebufferTexture){if(Le)if(F)a.texStorage2D(o.TEXTURE_2D,De,$e,ye.width,ye.height);else{let Ee=ye.width,ge=ye.height;for(let ke=0;ke<De;ke++)a.texImage2D(o.TEXTURE_2D,ke,$e,Ee,ge,0,Ce,tt,null),Ee>>=1,ge>>=1}}else if(st.length>0){if(F&&Le){const Ee=rt(st[0]);a.texStorage2D(o.TEXTURE_2D,De,$e,Ee.width,Ee.height)}for(let Ee=0,ge=st.length;Ee<ge;Ee++)Fe=st[Ee],F?we&&a.texSubImage2D(o.TEXTURE_2D,Ee,0,0,Ce,tt,Fe):a.texImage2D(o.TEXTURE_2D,Ee,$e,Ce,tt,Fe);E.generateMipmaps=!1}else if(F){if(Le){const Ee=rt(ye);a.texStorage2D(o.TEXTURE_2D,De,$e,Ee.width,Ee.height)}we&&a.texSubImage2D(o.TEXTURE_2D,0,0,0,Ce,tt,ye)}else a.texImage2D(o.TEXTURE_2D,0,$e,Ce,tt,ye);y(E)&&S(me),Ve.__version=ue.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function ie(L,E,te){if(E.image.length!==6)return;const me=Mt(L,E),Se=E.source;a.bindTexture(o.TEXTURE_CUBE_MAP,L.__webglTexture,o.TEXTURE0+te);const ue=s.get(Se);if(Se.version!==ue.__version||me===!0){a.activeTexture(o.TEXTURE0+te);const Ve=Ot.getPrimaries(Ot.workingColorSpace),Ue=E.colorSpace===lr?null:Ot.getPrimaries(E.colorSpace),Ke=E.colorSpace===lr||Ve===Ue?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,E.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,E.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke);const Ye=E.isCompressedTexture||E.image[0].isCompressedTexture,ye=E.image[0]&&E.image[0].isDataTexture,Ce=[];for(let ge=0;ge<6;ge++)!Ye&&!ye?Ce[ge]=w(E.image[ge],!0,c.maxCubemapSize):Ce[ge]=ye?E.image[ge].image:E.image[ge],Ce[ge]=qe(E,Ce[ge]);const tt=Ce[0],$e=f.convert(E.format,E.colorSpace),Fe=f.convert(E.type),st=U(E.internalFormat,$e,Fe,E.colorSpace),F=E.isVideoTexture!==!0,Le=ue.__version===void 0||me===!0,we=Se.dataReady;let De=G(E,tt);ft(o.TEXTURE_CUBE_MAP,E);let Ee;if(Ye){F&&Le&&a.texStorage2D(o.TEXTURE_CUBE_MAP,De,st,tt.width,tt.height);for(let ge=0;ge<6;ge++){Ee=Ce[ge].mipmaps;for(let ke=0;ke<Ee.length;ke++){const ct=Ee[ke];E.format!==Ui?$e!==null?F?we&&a.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ke,0,0,ct.width,ct.height,$e,ct.data):a.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ke,st,ct.width,ct.height,0,ct.data):pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?we&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ke,0,0,ct.width,ct.height,$e,Fe,ct.data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ke,st,ct.width,ct.height,0,$e,Fe,ct.data)}}}else{if(Ee=E.mipmaps,F&&Le){Ee.length>0&&De++;const ge=rt(Ce[0]);a.texStorage2D(o.TEXTURE_CUBE_MAP,De,st,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(ye){F?we&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,Ce[ge].width,Ce[ge].height,$e,Fe,Ce[ge].data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,st,Ce[ge].width,Ce[ge].height,0,$e,Fe,Ce[ge].data);for(let ke=0;ke<Ee.length;ke++){const qt=Ee[ke].image[ge].image;F?we&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ke+1,0,0,qt.width,qt.height,$e,Fe,qt.data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ke+1,st,qt.width,qt.height,0,$e,Fe,qt.data)}}else{F?we&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,$e,Fe,Ce[ge]):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,st,$e,Fe,Ce[ge]);for(let ke=0;ke<Ee.length;ke++){const ct=Ee[ke];F?we&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ke+1,0,0,$e,Fe,ct.image[ge]):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ke+1,st,$e,Fe,ct.image[ge])}}}y(E)&&S(o.TEXTURE_CUBE_MAP),ue.__version=Se.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function be(L,E,te,me,Se,ue){const Ve=f.convert(te.format,te.colorSpace),Ue=f.convert(te.type),Ke=U(te.internalFormat,Ve,Ue,te.colorSpace),Ye=s.get(E),ye=s.get(te);if(ye.__renderTarget=E,!Ye.__hasExternalTextures){const Ce=Math.max(1,E.width>>ue),tt=Math.max(1,E.height>>ue);Se===o.TEXTURE_3D||Se===o.TEXTURE_2D_ARRAY?a.texImage3D(Se,ue,Ke,Ce,tt,E.depth,0,Ve,Ue,null):a.texImage2D(Se,ue,Ke,Ce,tt,0,Ve,Ue,null)}a.bindFramebuffer(o.FRAMEBUFFER,L),Be(E)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,me,Se,ye.__webglTexture,0,et(E)):(Se===o.TEXTURE_2D||Se>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&Se<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,me,Se,ye.__webglTexture,ue),a.bindFramebuffer(o.FRAMEBUFFER,null)}function ze(L,E,te){if(o.bindRenderbuffer(o.RENDERBUFFER,L),E.depthBuffer){const me=E.depthTexture,Se=me&&me.isDepthTexture?me.type:null,ue=O(E.stencilBuffer,Se),Ve=E.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ue=et(E);Be(E)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ue,ue,E.width,E.height):te?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ue,ue,E.width,E.height):o.renderbufferStorage(o.RENDERBUFFER,ue,E.width,E.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Ve,o.RENDERBUFFER,L)}else{const me=E.textures;for(let Se=0;Se<me.length;Se++){const ue=me[Se],Ve=f.convert(ue.format,ue.colorSpace),Ue=f.convert(ue.type),Ke=U(ue.internalFormat,Ve,Ue,ue.colorSpace),Ye=et(E);te&&Be(E)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ye,Ke,E.width,E.height):Be(E)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ye,Ke,E.width,E.height):o.renderbufferStorage(o.RENDERBUFFER,Ke,E.width,E.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Re(L,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(a.bindFramebuffer(o.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const me=s.get(E.depthTexture);me.__renderTarget=E,(!me.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),fe(E.depthTexture,0);const Se=me.__webglTexture,ue=et(E);if(E.depthTexture.format===ll)Be(E)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Se,0,ue):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Se,0);else if(E.depthTexture.format===cl)Be(E)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Se,0,ue):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Se,0);else throw new Error("Unknown depthTexture format")}function Me(L){const E=s.get(L),te=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){const me=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),me){const Se=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,me.removeEventListener("dispose",Se)};me.addEventListener("dispose",Se),E.__depthDisposeCallback=Se}E.__boundDepthTexture=me}if(L.depthTexture&&!E.__autoAllocateDepthBuffer){if(te)throw new Error("target.depthTexture not supported in Cube render targets");const me=L.texture.mipmaps;me&&me.length>0?Re(E.__webglFramebuffer[0],L):Re(E.__webglFramebuffer,L)}else if(te){E.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(a.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer[me]),E.__webglDepthbuffer[me]===void 0)E.__webglDepthbuffer[me]=o.createRenderbuffer(),ze(E.__webglDepthbuffer[me],L,!1);else{const Se=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ue=E.__webglDepthbuffer[me];o.bindRenderbuffer(o.RENDERBUFFER,ue),o.framebufferRenderbuffer(o.FRAMEBUFFER,Se,o.RENDERBUFFER,ue)}}else{const me=L.texture.mipmaps;if(me&&me.length>0?a.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer[0]):a.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=o.createRenderbuffer(),ze(E.__webglDepthbuffer,L,!1);else{const Se=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ue=E.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,ue),o.framebufferRenderbuffer(o.FRAMEBUFFER,Se,o.RENDERBUFFER,ue)}}a.bindFramebuffer(o.FRAMEBUFFER,null)}function Ge(L,E,te){const me=s.get(L);E!==void 0&&be(me.__webglFramebuffer,L,L.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),te!==void 0&&Me(L)}function ot(L){const E=L.texture,te=s.get(L),me=s.get(E);L.addEventListener("dispose",I);const Se=L.textures,ue=L.isWebGLCubeRenderTarget===!0,Ve=Se.length>1;if(Ve||(me.__webglTexture===void 0&&(me.__webglTexture=o.createTexture()),me.__version=E.version,d.memory.textures++),ue){te.__webglFramebuffer=[];for(let Ue=0;Ue<6;Ue++)if(E.mipmaps&&E.mipmaps.length>0){te.__webglFramebuffer[Ue]=[];for(let Ke=0;Ke<E.mipmaps.length;Ke++)te.__webglFramebuffer[Ue][Ke]=o.createFramebuffer()}else te.__webglFramebuffer[Ue]=o.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){te.__webglFramebuffer=[];for(let Ue=0;Ue<E.mipmaps.length;Ue++)te.__webglFramebuffer[Ue]=o.createFramebuffer()}else te.__webglFramebuffer=o.createFramebuffer();if(Ve)for(let Ue=0,Ke=Se.length;Ue<Ke;Ue++){const Ye=s.get(Se[Ue]);Ye.__webglTexture===void 0&&(Ye.__webglTexture=o.createTexture(),d.memory.textures++)}if(L.samples>0&&Be(L)===!1){te.__webglMultisampledFramebuffer=o.createFramebuffer(),te.__webglColorRenderbuffer=[],a.bindFramebuffer(o.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let Ue=0;Ue<Se.length;Ue++){const Ke=Se[Ue];te.__webglColorRenderbuffer[Ue]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,te.__webglColorRenderbuffer[Ue]);const Ye=f.convert(Ke.format,Ke.colorSpace),ye=f.convert(Ke.type),Ce=U(Ke.internalFormat,Ye,ye,Ke.colorSpace,L.isXRRenderTarget===!0),tt=et(L);o.renderbufferStorageMultisample(o.RENDERBUFFER,tt,Ce,L.width,L.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ue,o.RENDERBUFFER,te.__webglColorRenderbuffer[Ue])}o.bindRenderbuffer(o.RENDERBUFFER,null),L.depthBuffer&&(te.__webglDepthRenderbuffer=o.createRenderbuffer(),ze(te.__webglDepthRenderbuffer,L,!0)),a.bindFramebuffer(o.FRAMEBUFFER,null)}}if(ue){a.bindTexture(o.TEXTURE_CUBE_MAP,me.__webglTexture),ft(o.TEXTURE_CUBE_MAP,E);for(let Ue=0;Ue<6;Ue++)if(E.mipmaps&&E.mipmaps.length>0)for(let Ke=0;Ke<E.mipmaps.length;Ke++)be(te.__webglFramebuffer[Ue][Ke],L,E,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Ke);else be(te.__webglFramebuffer[Ue],L,E,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0);y(E)&&S(o.TEXTURE_CUBE_MAP),a.unbindTexture()}else if(Ve){for(let Ue=0,Ke=Se.length;Ue<Ke;Ue++){const Ye=Se[Ue],ye=s.get(Ye);let Ce=o.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Ce=L.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),a.bindTexture(Ce,ye.__webglTexture),ft(Ce,Ye),be(te.__webglFramebuffer,L,Ye,o.COLOR_ATTACHMENT0+Ue,Ce,0),y(Ye)&&S(Ce)}a.unbindTexture()}else{let Ue=o.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Ue=L.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),a.bindTexture(Ue,me.__webglTexture),ft(Ue,E),E.mipmaps&&E.mipmaps.length>0)for(let Ke=0;Ke<E.mipmaps.length;Ke++)be(te.__webglFramebuffer[Ke],L,E,o.COLOR_ATTACHMENT0,Ue,Ke);else be(te.__webglFramebuffer,L,E,o.COLOR_ATTACHMENT0,Ue,0);y(E)&&S(Ue),a.unbindTexture()}L.depthBuffer&&Me(L)}function kt(L){const E=L.textures;for(let te=0,me=E.length;te<me;te++){const Se=E[te];if(y(Se)){const ue=D(L),Ve=s.get(Se).__webglTexture;a.bindTexture(ue,Ve),S(ue),a.unbindTexture()}}}const H=[],lt=[];function Je(L){if(L.samples>0){if(Be(L)===!1){const E=L.textures,te=L.width,me=L.height;let Se=o.COLOR_BUFFER_BIT;const ue=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ve=s.get(L),Ue=E.length>1;if(Ue)for(let Ye=0;Ye<E.length;Ye++)a.bindFramebuffer(o.FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ye,o.RENDERBUFFER,null),a.bindFramebuffer(o.FRAMEBUFFER,Ve.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ye,o.TEXTURE_2D,null,0);a.bindFramebuffer(o.READ_FRAMEBUFFER,Ve.__webglMultisampledFramebuffer);const Ke=L.texture.mipmaps;Ke&&Ke.length>0?a.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer[0]):a.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer);for(let Ye=0;Ye<E.length;Ye++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Se|=o.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Se|=o.STENCIL_BUFFER_BIT)),Ue){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Ve.__webglColorRenderbuffer[Ye]);const ye=s.get(E[Ye]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,ye,0)}o.blitFramebuffer(0,0,te,me,0,0,te,me,Se,o.NEAREST),g===!0&&(H.length=0,lt.length=0,H.push(o.COLOR_ATTACHMENT0+Ye),L.depthBuffer&&L.resolveDepthBuffer===!1&&(H.push(ue),lt.push(ue),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,lt)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,H))}if(a.bindFramebuffer(o.READ_FRAMEBUFFER,null),a.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Ue)for(let Ye=0;Ye<E.length;Ye++){a.bindFramebuffer(o.FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ye,o.RENDERBUFFER,Ve.__webglColorRenderbuffer[Ye]);const ye=s.get(E[Ye]).__webglTexture;a.bindFramebuffer(o.FRAMEBUFFER,Ve.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ye,o.TEXTURE_2D,ye,0)}a.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ve.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&g){const E=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[E])}}}function et(L){return Math.min(c.maxSamples,L.samples)}function Be(L){const E=s.get(L);return L.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Bt(L){const E=d.render.frame;v.get(L)!==E&&(v.set(L,E),L.update())}function qe(L,E){const te=L.colorSpace,me=L.format,Se=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||te!==Js&&te!==lr&&(Ot.getTransfer(te)===jt?(me!==Ui||Se!==Ta)&&pt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):sn("WebGLTextures: Unsupported texture color space:",te)),E}function rt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(x.width=L.naturalWidth||L.width,x.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(x.width=L.displayWidth,x.height=L.displayHeight):(x.width=L.width,x.height=L.height),x}this.allocateTextureUnit=ce,this.resetTextureUnits=ne,this.setTexture2D=fe,this.setTexture2DArray=Z,this.setTexture3D=se,this.setTextureCube=Q,this.rebindTextures=Ge,this.setupRenderTarget=ot,this.updateRenderTargetMipmap=kt,this.updateMultisampleRenderTarget=Je,this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=be,this.useMultisampledRTT=Be}function yA(o,n){function a(s,c=lr){let f;const d=Ot.getTransfer(c);if(s===Ta)return o.UNSIGNED_BYTE;if(s===Ep)return o.UNSIGNED_SHORT_4_4_4_4;if(s===Tp)return o.UNSIGNED_SHORT_5_5_5_1;if(s===$_)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===ev)return o.UNSIGNED_INT_10F_11F_11F_REV;if(s===Q_)return o.BYTE;if(s===J_)return o.SHORT;if(s===sl)return o.UNSIGNED_SHORT;if(s===Mp)return o.INT;if(s===qr)return o.UNSIGNED_INT;if(s===ba)return o.FLOAT;if(s===eo)return o.HALF_FLOAT;if(s===tv)return o.ALPHA;if(s===nv)return o.RGB;if(s===Ui)return o.RGBA;if(s===ll)return o.DEPTH_COMPONENT;if(s===cl)return o.DEPTH_STENCIL;if(s===iv)return o.RED;if(s===Ap)return o.RED_INTEGER;if(s===Rp)return o.RG;if(s===Cp)return o.RG_INTEGER;if(s===wp)return o.RGBA_INTEGER;if(s===cu||s===uu||s===fu||s===du)if(d===jt)if(f=n.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(s===cu)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===uu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===fu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===du)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=n.get("WEBGL_compressed_texture_s3tc"),f!==null){if(s===cu)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===uu)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===fu)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===du)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Xh||s===jh||s===qh||s===Yh)if(f=n.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(s===Xh)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===jh)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===qh)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Yh)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Wh||s===Zh||s===Kh)if(f=n.get("WEBGL_compressed_texture_etc"),f!==null){if(s===Wh||s===Zh)return d===jt?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(s===Kh)return d===jt?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===Qh||s===Jh||s===$h||s===ep||s===tp||s===np||s===ip||s===ap||s===rp||s===sp||s===op||s===lp||s===cp||s===up)if(f=n.get("WEBGL_compressed_texture_astc"),f!==null){if(s===Qh)return d===jt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Jh)return d===jt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===$h)return d===jt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===ep)return d===jt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===tp)return d===jt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===np)return d===jt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===ip)return d===jt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===ap)return d===jt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===rp)return d===jt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===sp)return d===jt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===op)return d===jt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===lp)return d===jt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===cp)return d===jt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===up)return d===jt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===fp||s===dp||s===hp)if(f=n.get("EXT_texture_compression_bptc"),f!==null){if(s===fp)return d===jt?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===dp)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===hp)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===pp||s===mp||s===xp||s===gp)if(f=n.get("EXT_texture_compression_rgtc"),f!==null){if(s===pp)return f.COMPRESSED_RED_RGTC1_EXT;if(s===mp)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===xp)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===gp)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===ol?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:a}}const bA=`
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

}`;class EA{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,a){if(this.texture===null){const s=new Sv(n.texture);(n.depthNear!==a.depthNear||n.depthFar!==a.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=s}}getMesh(n){if(this.texture!==null&&this.mesh===null){const a=n.cameras[0].viewport,s=new Ra({vertexShader:bA,fragmentShader:MA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:a.z},depthHeight:{value:a.w}}});this.mesh=new Aa(new Su(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class TA extends to{constructor(n,a){super();const s=this;let c=null,f=1,d=null,h="local-floor",g=1,x=null,v=null,p=null,_=null,b=null,A=null;const w=typeof XRWebGLBinding<"u",y=new EA,S={},D=a.getContextAttributes();let U=null,O=null;const G=[],z=[],I=new Ut;let j=null;const N=new Si;N.viewport=new on;const C=new Si;C.viewport=new on;const k=[N,C],ne=new kM;let ce=null,xe=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ie=G[$];return ie===void 0&&(ie=new Eh,G[$]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function($){let ie=G[$];return ie===void 0&&(ie=new Eh,G[$]=ie),ie.getGripSpace()},this.getHand=function($){let ie=G[$];return ie===void 0&&(ie=new Eh,G[$]=ie),ie.getHandSpace()};function fe($){const ie=z.indexOf($.inputSource);if(ie===-1)return;const be=G[ie];be!==void 0&&(be.update($.inputSource,$.frame,x||d),be.dispatchEvent({type:$.type,data:$.inputSource}))}function Z(){c.removeEventListener("select",fe),c.removeEventListener("selectstart",fe),c.removeEventListener("selectend",fe),c.removeEventListener("squeeze",fe),c.removeEventListener("squeezestart",fe),c.removeEventListener("squeezeend",fe),c.removeEventListener("end",Z),c.removeEventListener("inputsourceschange",se);for(let $=0;$<G.length;$++){const ie=z[$];ie!==null&&(z[$]=null,G[$].disconnect(ie))}ce=null,xe=null,y.reset();for(const $ in S)delete S[$];n.setRenderTarget(U),b=null,_=null,p=null,c=null,O=null,de.stop(),s.isPresenting=!1,n.setPixelRatio(j),n.setSize(I.width,I.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){f=$,s.isPresenting===!0&&pt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){h=$,s.isPresenting===!0&&pt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return x||d},this.setReferenceSpace=function($){x=$},this.getBaseLayer=function(){return _!==null?_:b},this.getBinding=function(){return p===null&&w&&(p=new XRWebGLBinding(c,a)),p},this.getFrame=function(){return A},this.getSession=function(){return c},this.setSession=async function($){if(c=$,c!==null){if(U=n.getRenderTarget(),c.addEventListener("select",fe),c.addEventListener("selectstart",fe),c.addEventListener("selectend",fe),c.addEventListener("squeeze",fe),c.addEventListener("squeezestart",fe),c.addEventListener("squeezeend",fe),c.addEventListener("end",Z),c.addEventListener("inputsourceschange",se),D.xrCompatible!==!0&&await a.makeXRCompatible(),j=n.getPixelRatio(),n.getSize(I),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,ze=null,Re=null;D.depth&&(Re=D.stencil?a.DEPTH24_STENCIL8:a.DEPTH_COMPONENT24,be=D.stencil?cl:ll,ze=D.stencil?ol:qr);const Me={colorFormat:a.RGBA8,depthFormat:Re,scaleFactor:f};p=this.getBinding(),_=p.createProjectionLayer(Me),c.updateRenderState({layers:[_]}),n.setPixelRatio(1),n.setSize(_.textureWidth,_.textureHeight,!1),O=new Yr(_.textureWidth,_.textureHeight,{format:Ui,type:Ta,depthTexture:new vv(_.textureWidth,_.textureHeight,ze,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:D.stencil,colorSpace:n.outputColorSpace,samples:D.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1})}else{const be={antialias:D.antialias,alpha:!0,depth:D.depth,stencil:D.stencil,framebufferScaleFactor:f};b=new XRWebGLLayer(c,a,be),c.updateRenderState({baseLayer:b}),n.setPixelRatio(1),n.setSize(b.framebufferWidth,b.framebufferHeight,!1),O=new Yr(b.framebufferWidth,b.framebufferHeight,{format:Ui,type:Ta,colorSpace:n.outputColorSpace,stencilBuffer:D.stencil,resolveDepthBuffer:b.ignoreDepthValues===!1,resolveStencilBuffer:b.ignoreDepthValues===!1})}O.isXRRenderTarget=!0,this.setFoveation(g),x=null,d=await c.requestReferenceSpace(h),de.setContext(c),de.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(c!==null)return c.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function se($){for(let ie=0;ie<$.removed.length;ie++){const be=$.removed[ie],ze=z.indexOf(be);ze>=0&&(z[ze]=null,G[ze].disconnect(be))}for(let ie=0;ie<$.added.length;ie++){const be=$.added[ie];let ze=z.indexOf(be);if(ze===-1){for(let Me=0;Me<G.length;Me++)if(Me>=z.length){z.push(be),ze=Me;break}else if(z[Me]===null){z[Me]=be,ze=Me;break}if(ze===-1)break}const Re=G[ze];Re&&Re.connect(be)}}const Q=new le,_e=new le;function ve($,ie,be){Q.setFromMatrixPosition(ie.matrixWorld),_e.setFromMatrixPosition(be.matrixWorld);const ze=Q.distanceTo(_e),Re=ie.projectionMatrix.elements,Me=be.projectionMatrix.elements,Ge=Re[14]/(Re[10]-1),ot=Re[14]/(Re[10]+1),kt=(Re[9]+1)/Re[5],H=(Re[9]-1)/Re[5],lt=(Re[8]-1)/Re[0],Je=(Me[8]+1)/Me[0],et=Ge*lt,Be=Ge*Je,Bt=ze/(-lt+Je),qe=Bt*-lt;if(ie.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(qe),$.translateZ(Bt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Re[10]===-1)$.projectionMatrix.copy(ie.projectionMatrix),$.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{const rt=Ge+Bt,L=ot+Bt,E=et-qe,te=Be+(ze-qe),me=kt*ot/L*rt,Se=H*ot/L*rt;$.projectionMatrix.makePerspective(E,te,me,Se,rt,L),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function je($,ie){ie===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ie.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(c===null)return;let ie=$.near,be=$.far;y.texture!==null&&(y.depthNear>0&&(ie=y.depthNear),y.depthFar>0&&(be=y.depthFar)),ne.near=C.near=N.near=ie,ne.far=C.far=N.far=be,(ce!==ne.near||xe!==ne.far)&&(c.updateRenderState({depthNear:ne.near,depthFar:ne.far}),ce=ne.near,xe=ne.far),ne.layers.mask=$.layers.mask|6,N.layers.mask=ne.layers.mask&3,C.layers.mask=ne.layers.mask&5;const ze=$.parent,Re=ne.cameras;je(ne,ze);for(let Me=0;Me<Re.length;Me++)je(Re[Me],ze);Re.length===2?ve(ne,N,C):ne.projectionMatrix.copy(N.projectionMatrix),ft($,ne,ze)};function ft($,ie,be){be===null?$.matrix.copy(ie.matrixWorld):($.matrix.copy(be.matrixWorld),$.matrix.invert(),$.matrix.multiply(ie.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ie.projectionMatrix),$.projectionMatrixInverse.copy(ie.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=_p*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return ne},this.getFoveation=function(){if(!(_===null&&b===null))return g},this.setFoveation=function($){g=$,_!==null&&(_.fixedFoveation=$),b!==null&&b.fixedFoveation!==void 0&&(b.fixedFoveation=$)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(ne)},this.getCameraTexture=function($){return S[$]};let Mt=null;function B($,ie){if(v=ie.getViewerPose(x||d),A=ie,v!==null){const be=v.views;b!==null&&(n.setRenderTargetFramebuffer(O,b.framebuffer),n.setRenderTarget(O));let ze=!1;be.length!==ne.cameras.length&&(ne.cameras.length=0,ze=!0);for(let ot=0;ot<be.length;ot++){const kt=be[ot];let H=null;if(b!==null)H=b.getViewport(kt);else{const Je=p.getViewSubImage(_,kt);H=Je.viewport,ot===0&&(n.setRenderTargetTextures(O,Je.colorTexture,Je.depthStencilTexture),n.setRenderTarget(O))}let lt=k[ot];lt===void 0&&(lt=new Si,lt.layers.enable(ot),lt.viewport=new on,k[ot]=lt),lt.matrix.fromArray(kt.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(kt.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(H.x,H.y,H.width,H.height),ot===0&&(ne.matrix.copy(lt.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale)),ze===!0&&ne.cameras.push(lt)}const Re=c.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&c.depthUsage=="gpu-optimized"&&w){p=s.getBinding();const ot=p.getDepthInformation(be[0]);ot&&ot.isValid&&ot.texture&&y.init(ot,c.renderState)}if(Re&&Re.includes("camera-access")&&w){n.state.unbindTexture(),p=s.getBinding();for(let ot=0;ot<be.length;ot++){const kt=be[ot].camera;if(kt){let H=S[kt];H||(H=new Sv,S[kt]=H);const lt=p.getCameraImage(kt);H.sourceTexture=lt}}}}for(let be=0;be<G.length;be++){const ze=z[be],Re=G[be];ze!==null&&Re!==void 0&&Re.update(ze,ie,x||d)}Mt&&Mt($,ie),ie.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:ie}),A=null}const de=new yv;de.setAnimationLoop(B),this.setAnimationLoop=function($){Mt=$},this.dispose=function(){}}}const Gr=new Ki,AA=new pn;function RA(o,n){function a(y,S){y.matrixAutoUpdate===!0&&y.updateMatrix(),S.value.copy(y.matrix)}function s(y,S){S.color.getRGB(y.fogColor.value,pv(o)),S.isFog?(y.fogNear.value=S.near,y.fogFar.value=S.far):S.isFogExp2&&(y.fogDensity.value=S.density)}function c(y,S,D,U,O){S.isMeshBasicMaterial||S.isMeshLambertMaterial?f(y,S):S.isMeshToonMaterial?(f(y,S),p(y,S)):S.isMeshPhongMaterial?(f(y,S),v(y,S)):S.isMeshStandardMaterial?(f(y,S),_(y,S),S.isMeshPhysicalMaterial&&b(y,S,O)):S.isMeshMatcapMaterial?(f(y,S),A(y,S)):S.isMeshDepthMaterial?f(y,S):S.isMeshDistanceMaterial?(f(y,S),w(y,S)):S.isMeshNormalMaterial?f(y,S):S.isLineBasicMaterial?(d(y,S),S.isLineDashedMaterial&&h(y,S)):S.isPointsMaterial?g(y,S,D,U):S.isSpriteMaterial?x(y,S):S.isShadowMaterial?(y.color.value.copy(S.color),y.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function f(y,S){y.opacity.value=S.opacity,S.color&&y.diffuse.value.copy(S.color),S.emissive&&y.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(y.map.value=S.map,a(S.map,y.mapTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,a(S.alphaMap,y.alphaMapTransform)),S.bumpMap&&(y.bumpMap.value=S.bumpMap,a(S.bumpMap,y.bumpMapTransform),y.bumpScale.value=S.bumpScale,S.side===Zn&&(y.bumpScale.value*=-1)),S.normalMap&&(y.normalMap.value=S.normalMap,a(S.normalMap,y.normalMapTransform),y.normalScale.value.copy(S.normalScale),S.side===Zn&&y.normalScale.value.negate()),S.displacementMap&&(y.displacementMap.value=S.displacementMap,a(S.displacementMap,y.displacementMapTransform),y.displacementScale.value=S.displacementScale,y.displacementBias.value=S.displacementBias),S.emissiveMap&&(y.emissiveMap.value=S.emissiveMap,a(S.emissiveMap,y.emissiveMapTransform)),S.specularMap&&(y.specularMap.value=S.specularMap,a(S.specularMap,y.specularMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest);const D=n.get(S),U=D.envMap,O=D.envMapRotation;U&&(y.envMap.value=U,Gr.copy(O),Gr.x*=-1,Gr.y*=-1,Gr.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(Gr.y*=-1,Gr.z*=-1),y.envMapRotation.value.setFromMatrix4(AA.makeRotationFromEuler(Gr)),y.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=S.reflectivity,y.ior.value=S.ior,y.refractionRatio.value=S.refractionRatio),S.lightMap&&(y.lightMap.value=S.lightMap,y.lightMapIntensity.value=S.lightMapIntensity,a(S.lightMap,y.lightMapTransform)),S.aoMap&&(y.aoMap.value=S.aoMap,y.aoMapIntensity.value=S.aoMapIntensity,a(S.aoMap,y.aoMapTransform))}function d(y,S){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,S.map&&(y.map.value=S.map,a(S.map,y.mapTransform))}function h(y,S){y.dashSize.value=S.dashSize,y.totalSize.value=S.dashSize+S.gapSize,y.scale.value=S.scale}function g(y,S,D,U){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.size.value=S.size*D,y.scale.value=U*.5,S.map&&(y.map.value=S.map,a(S.map,y.uvTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,a(S.alphaMap,y.alphaMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest)}function x(y,S){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.rotation.value=S.rotation,S.map&&(y.map.value=S.map,a(S.map,y.mapTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,a(S.alphaMap,y.alphaMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest)}function v(y,S){y.specular.value.copy(S.specular),y.shininess.value=Math.max(S.shininess,1e-4)}function p(y,S){S.gradientMap&&(y.gradientMap.value=S.gradientMap)}function _(y,S){y.metalness.value=S.metalness,S.metalnessMap&&(y.metalnessMap.value=S.metalnessMap,a(S.metalnessMap,y.metalnessMapTransform)),y.roughness.value=S.roughness,S.roughnessMap&&(y.roughnessMap.value=S.roughnessMap,a(S.roughnessMap,y.roughnessMapTransform)),S.envMap&&(y.envMapIntensity.value=S.envMapIntensity)}function b(y,S,D){y.ior.value=S.ior,S.sheen>0&&(y.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),y.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(y.sheenColorMap.value=S.sheenColorMap,a(S.sheenColorMap,y.sheenColorMapTransform)),S.sheenRoughnessMap&&(y.sheenRoughnessMap.value=S.sheenRoughnessMap,a(S.sheenRoughnessMap,y.sheenRoughnessMapTransform))),S.clearcoat>0&&(y.clearcoat.value=S.clearcoat,y.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(y.clearcoatMap.value=S.clearcoatMap,a(S.clearcoatMap,y.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,a(S.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(y.clearcoatNormalMap.value=S.clearcoatNormalMap,a(S.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===Zn&&y.clearcoatNormalScale.value.negate())),S.dispersion>0&&(y.dispersion.value=S.dispersion),S.iridescence>0&&(y.iridescence.value=S.iridescence,y.iridescenceIOR.value=S.iridescenceIOR,y.iridescenceThicknessMinimum.value=S.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=S.iridescenceThicknessRange[1],S.iridescenceMap&&(y.iridescenceMap.value=S.iridescenceMap,a(S.iridescenceMap,y.iridescenceMapTransform)),S.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=S.iridescenceThicknessMap,a(S.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),S.transmission>0&&(y.transmission.value=S.transmission,y.transmissionSamplerMap.value=D.texture,y.transmissionSamplerSize.value.set(D.width,D.height),S.transmissionMap&&(y.transmissionMap.value=S.transmissionMap,a(S.transmissionMap,y.transmissionMapTransform)),y.thickness.value=S.thickness,S.thicknessMap&&(y.thicknessMap.value=S.thicknessMap,a(S.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=S.attenuationDistance,y.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(y.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(y.anisotropyMap.value=S.anisotropyMap,a(S.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=S.specularIntensity,y.specularColor.value.copy(S.specularColor),S.specularColorMap&&(y.specularColorMap.value=S.specularColorMap,a(S.specularColorMap,y.specularColorMapTransform)),S.specularIntensityMap&&(y.specularIntensityMap.value=S.specularIntensityMap,a(S.specularIntensityMap,y.specularIntensityMapTransform))}function A(y,S){S.matcap&&(y.matcap.value=S.matcap)}function w(y,S){const D=n.get(S).light;y.referencePosition.value.setFromMatrixPosition(D.matrixWorld),y.nearDistance.value=D.shadow.camera.near,y.farDistance.value=D.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:c}}function CA(o,n,a,s){let c={},f={},d=[];const h=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function g(D,U){const O=U.program;s.uniformBlockBinding(D,O)}function x(D,U){let O=c[D.id];O===void 0&&(A(D),O=v(D),c[D.id]=O,D.addEventListener("dispose",y));const G=U.program;s.updateUBOMapping(D,G);const z=n.render.frame;f[D.id]!==z&&(_(D),f[D.id]=z)}function v(D){const U=p();D.__bindingPointIndex=U;const O=o.createBuffer(),G=D.__size,z=D.usage;return o.bindBuffer(o.UNIFORM_BUFFER,O),o.bufferData(o.UNIFORM_BUFFER,G,z),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,U,O),O}function p(){for(let D=0;D<h;D++)if(d.indexOf(D)===-1)return d.push(D),D;return sn("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(D){const U=c[D.id],O=D.uniforms,G=D.__cache;o.bindBuffer(o.UNIFORM_BUFFER,U);for(let z=0,I=O.length;z<I;z++){const j=Array.isArray(O[z])?O[z]:[O[z]];for(let N=0,C=j.length;N<C;N++){const k=j[N];if(b(k,z,N,G)===!0){const ne=k.__offset,ce=Array.isArray(k.value)?k.value:[k.value];let xe=0;for(let fe=0;fe<ce.length;fe++){const Z=ce[fe],se=w(Z);typeof Z=="number"||typeof Z=="boolean"?(k.__data[0]=Z,o.bufferSubData(o.UNIFORM_BUFFER,ne+xe,k.__data)):Z.isMatrix3?(k.__data[0]=Z.elements[0],k.__data[1]=Z.elements[1],k.__data[2]=Z.elements[2],k.__data[3]=0,k.__data[4]=Z.elements[3],k.__data[5]=Z.elements[4],k.__data[6]=Z.elements[5],k.__data[7]=0,k.__data[8]=Z.elements[6],k.__data[9]=Z.elements[7],k.__data[10]=Z.elements[8],k.__data[11]=0):(Z.toArray(k.__data,xe),xe+=se.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,ne,k.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function b(D,U,O,G){const z=D.value,I=U+"_"+O;if(G[I]===void 0)return typeof z=="number"||typeof z=="boolean"?G[I]=z:G[I]=z.clone(),!0;{const j=G[I];if(typeof z=="number"||typeof z=="boolean"){if(j!==z)return G[I]=z,!0}else if(j.equals(z)===!1)return j.copy(z),!0}return!1}function A(D){const U=D.uniforms;let O=0;const G=16;for(let I=0,j=U.length;I<j;I++){const N=Array.isArray(U[I])?U[I]:[U[I]];for(let C=0,k=N.length;C<k;C++){const ne=N[C],ce=Array.isArray(ne.value)?ne.value:[ne.value];for(let xe=0,fe=ce.length;xe<fe;xe++){const Z=ce[xe],se=w(Z),Q=O%G,_e=Q%se.boundary,ve=Q+_e;O+=_e,ve!==0&&G-ve<se.storage&&(O+=G-ve),ne.__data=new Float32Array(se.storage/Float32Array.BYTES_PER_ELEMENT),ne.__offset=O,O+=se.storage}}}const z=O%G;return z>0&&(O+=G-z),D.__size=O,D.__cache={},this}function w(D){const U={boundary:0,storage:0};return typeof D=="number"||typeof D=="boolean"?(U.boundary=4,U.storage=4):D.isVector2?(U.boundary=8,U.storage=8):D.isVector3||D.isColor?(U.boundary=16,U.storage=12):D.isVector4?(U.boundary=16,U.storage=16):D.isMatrix3?(U.boundary=48,U.storage=48):D.isMatrix4?(U.boundary=64,U.storage=64):D.isTexture?pt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):pt("WebGLRenderer: Unsupported uniform value type.",D),U}function y(D){const U=D.target;U.removeEventListener("dispose",y);const O=d.indexOf(U.__bindingPointIndex);d.splice(O,1),o.deleteBuffer(c[U.id]),delete c[U.id],delete f[U.id]}function S(){for(const D in c)o.deleteBuffer(c[D]);d=[],c={},f={}}return{bind:g,update:x,dispose:S}}const wA=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]);let _a=null;function DA(){return _a===null&&(_a=new LM(wA,32,32,Rp,eo),_a.minFilter=yi,_a.magFilter=yi,_a.wrapS=ya,_a.wrapT=ya,_a.generateMipmaps=!1,_a.needsUpdate=!0),_a}class NA{constructor(n={}){const{canvas:a=rM(),context:s=null,depth:c=!0,stencil:f=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:g=!0,preserveDrawingBuffer:x=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:_=!1}=n;this.isWebGLRenderer=!0;let b;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");b=s.getContextAttributes().alpha}else b=d;const A=new Set([wp,Cp,Ap]),w=new Set([Ta,qr,sl,ol,Ep,Tp]),y=new Uint32Array(4),S=new Int32Array(4);let D=null,U=null;const O=[],G=[];this.domElement=a,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ur,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const z=this;let I=!1;this._outputColorSpace=vi;let j=0,N=0,C=null,k=-1,ne=null;const ce=new on,xe=new on;let fe=null;const Z=new Nt(0);let se=0,Q=a.width,_e=a.height,ve=1,je=null,ft=null;const Mt=new on(0,0,Q,_e),B=new on(0,0,Q,_e);let de=!1;const $=new gv;let ie=!1,be=!1;const ze=new pn,Re=new le,Me=new on,Ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ot=!1;function kt(){return C===null?ve:1}let H=s;function lt(R,W){return a.getContext(R,W)}try{const R={alpha:!0,depth:c,stencil:f,antialias:h,premultipliedAlpha:g,preserveDrawingBuffer:x,powerPreference:v,failIfMajorPerformanceCaveat:p};if("setAttribute"in a&&a.setAttribute("data-engine",`three.js r${bp}`),a.addEventListener("webglcontextlost",Ee,!1),a.addEventListener("webglcontextrestored",ge,!1),a.addEventListener("webglcontextcreationerror",ke,!1),H===null){const W="webgl2";if(H=lt(W,R),H===null)throw lt(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw R("WebGLRenderer: "+R.message),R}let Je,et,Be,Bt,qe,rt,L,E,te,me,Se,ue,Ve,Ue,Ke,Ye,ye,Ce,tt,$e,Fe,st,F,Le;function we(){Je=new F1(H),Je.init(),st=new yA(H,Je),et=new D1(H,Je,n,st),Be=new vA(H,Je),et.reversedDepthBuffer&&_&&Be.buffers.depth.setReversed(!0),Bt=new V1(H),qe=new sA,rt=new SA(H,Je,Be,qe,et,st,Bt),L=new U1(z),E=new B1(z),te=new qM(H),F=new C1(H,te),me=new H1(H,te,Bt,F),Se=new X1(H,me,te,Bt),tt=new k1(H,et,rt),Ye=new N1(qe),ue=new rA(z,L,E,Je,et,F,Ye),Ve=new RA(z,qe),Ue=new lA,Ke=new pA(Je),Ce=new R1(z,L,E,Be,Se,b,g),ye=new gA(z,Se,et),Le=new CA(H,Bt,et,Be),$e=new w1(H,Je,Bt),Fe=new G1(H,Je,Bt),Bt.programs=ue.programs,z.capabilities=et,z.extensions=Je,z.properties=qe,z.renderLists=Ue,z.shadowMap=ye,z.state=Be,z.info=Bt}we();const De=new TA(z,H);this.xr=De,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const R=Je.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Je.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(R){R!==void 0&&(ve=R,this.setSize(Q,_e,!1))},this.getSize=function(R){return R.set(Q,_e)},this.setSize=function(R,W,re=!0){if(De.isPresenting){pt("WebGLRenderer: Can't change size while VR device is presenting.");return}Q=R,_e=W,a.width=Math.floor(R*ve),a.height=Math.floor(W*ve),re===!0&&(a.style.width=R+"px",a.style.height=W+"px"),this.setViewport(0,0,R,W)},this.getDrawingBufferSize=function(R){return R.set(Q*ve,_e*ve).floor()},this.setDrawingBufferSize=function(R,W,re){Q=R,_e=W,ve=re,a.width=Math.floor(R*re),a.height=Math.floor(W*re),this.setViewport(0,0,R,W)},this.getCurrentViewport=function(R){return R.copy(ce)},this.getViewport=function(R){return R.copy(Mt)},this.setViewport=function(R,W,re,oe){R.isVector4?Mt.set(R.x,R.y,R.z,R.w):Mt.set(R,W,re,oe),Be.viewport(ce.copy(Mt).multiplyScalar(ve).round())},this.getScissor=function(R){return R.copy(B)},this.setScissor=function(R,W,re,oe){R.isVector4?B.set(R.x,R.y,R.z,R.w):B.set(R,W,re,oe),Be.scissor(xe.copy(B).multiplyScalar(ve).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(R){Be.setScissorTest(de=R)},this.setOpaqueSort=function(R){je=R},this.setTransparentSort=function(R){ft=R},this.getClearColor=function(R){return R.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor(...arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha(...arguments)},this.clear=function(R=!0,W=!0,re=!0){let oe=0;if(R){let K=!1;if(C!==null){const Te=C.texture.format;K=A.has(Te)}if(K){const Te=C.texture.type,Ae=w.has(Te),Oe=Ce.getClearColor(),Ie=Ce.getClearAlpha(),nt=Oe.r,at=Oe.g,Qe=Oe.b;Ae?(y[0]=nt,y[1]=at,y[2]=Qe,y[3]=Ie,H.clearBufferuiv(H.COLOR,0,y)):(S[0]=nt,S[1]=at,S[2]=Qe,S[3]=Ie,H.clearBufferiv(H.COLOR,0,S))}else oe|=H.COLOR_BUFFER_BIT}W&&(oe|=H.DEPTH_BUFFER_BIT),re&&(oe|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){a.removeEventListener("webglcontextlost",Ee,!1),a.removeEventListener("webglcontextrestored",ge,!1),a.removeEventListener("webglcontextcreationerror",ke,!1),Ce.dispose(),Ue.dispose(),Ke.dispose(),qe.dispose(),L.dispose(),E.dispose(),Se.dispose(),F.dispose(),Le.dispose(),ue.dispose(),De.dispose(),De.removeEventListener("sessionstart",ml),De.removeEventListener("sessionend",xl),Qi.stop()};function Ee(R){R.preventDefault(),n_("WebGLRenderer: Context Lost."),I=!0}function ge(){n_("WebGLRenderer: Context Restored."),I=!1;const R=Bt.autoReset,W=ye.enabled,re=ye.autoUpdate,oe=ye.needsUpdate,K=ye.type;we(),Bt.autoReset=R,ye.enabled=W,ye.autoUpdate=re,ye.needsUpdate=oe,ye.type=K}function ke(R){sn("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ct(R){const W=R.target;W.removeEventListener("dispose",ct),qt(W)}function qt(R){Ct(R),qe.remove(R)}function Ct(R){const W=qe.get(R).programs;W!==void 0&&(W.forEach(function(re){ue.releaseProgram(re)}),R.isShaderMaterial&&ue.releaseShaderCache(R))}this.renderBufferDirect=function(R,W,re,oe,K,Te){W===null&&(W=Ge);const Ae=K.isMesh&&K.matrixWorld.determinant()<0,Oe=_l(R,W,re,oe,K);Be.setMaterial(oe,Ae);let Ie=re.index,nt=1;if(oe.wireframe===!0){if(Ie=me.getWireframeAttribute(re),Ie===void 0)return;nt=2}const at=re.drawRange,Qe=re.attributes.position;let _t=at.start*nt,wt=(at.start+at.count)*nt;Te!==null&&(_t=Math.max(_t,Te.start*nt),wt=Math.min(wt,(Te.start+Te.count)*nt)),Ie!==null?(_t=Math.max(_t,0),wt=Math.min(wt,Ie.count)):Qe!=null&&(_t=Math.max(_t,0),wt=Math.min(wt,Qe.count));const Yt=wt-_t;if(Yt<0||Yt===1/0)return;F.setup(K,oe,Oe,re,Ie);let Wt,Rt=$e;if(Ie!==null&&(Wt=te.get(Ie),Rt=Fe,Rt.setIndex(Wt)),K.isMesh)oe.wireframe===!0?(Be.setLineWidth(oe.wireframeLinewidth*kt()),Rt.setMode(H.LINES)):Rt.setMode(H.TRIANGLES);else if(K.isLine){let We=oe.linewidth;We===void 0&&(We=1),Be.setLineWidth(We*kt()),K.isLineSegments?Rt.setMode(H.LINES):K.isLineLoop?Rt.setMode(H.LINE_LOOP):Rt.setMode(H.LINE_STRIP)}else K.isPoints?Rt.setMode(H.POINTS):K.isSprite&&Rt.setMode(H.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)ul("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Rt.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(Je.get("WEBGL_multi_draw"))Rt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const We=K._multiDrawStarts,Ft=K._multiDrawCounts,vt=K._multiDrawCount,Lt=Ie?te.get(Ie).bytesPerElement:1,Ji=qe.get(oe).currentProgram.getUniforms();for(let Dn=0;Dn<vt;Dn++)Ji.setValue(H,"_gl_DrawID",Dn),Rt.render(We[Dn]/Lt,Ft[Dn])}else if(K.isInstancedMesh)Rt.renderInstances(_t,Yt,K.count);else if(re.isInstancedBufferGeometry){const We=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,Ft=Math.min(re.instanceCount,We);Rt.renderInstances(_t,Yt,Ft)}else Rt.render(_t,Yt)};function Jt(R,W,re){R.transparent===!0&&R.side===Sa&&R.forceSinglePass===!1?(R.side=Zn,R.needsUpdate=!0,zi(R,W,re),R.side=fr,R.needsUpdate=!0,zi(R,W,re),R.side=Sa):zi(R,W,re)}this.compile=function(R,W,re=null){re===null&&(re=R),U=Ke.get(re),U.init(W),G.push(U),re.traverseVisible(function(K){K.isLight&&K.layers.test(W.layers)&&(U.pushLight(K),K.castShadow&&U.pushShadow(K))}),R!==re&&R.traverseVisible(function(K){K.isLight&&K.layers.test(W.layers)&&(U.pushLight(K),K.castShadow&&U.pushShadow(K))}),U.setupLights();const oe=new Set;return R.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const Te=K.material;if(Te)if(Array.isArray(Te))for(let Ae=0;Ae<Te.length;Ae++){const Oe=Te[Ae];Jt(Oe,re,K),oe.add(Oe)}else Jt(Te,re,K),oe.add(Te)}),U=G.pop(),oe},this.compileAsync=function(R,W,re=null){const oe=this.compile(R,W,re);return new Promise(K=>{function Te(){if(oe.forEach(function(Ae){qe.get(Ae).currentProgram.isReady()&&oe.delete(Ae)}),oe.size===0){K(R);return}setTimeout(Te,10)}Je.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let ln=null;function On(R){ln&&ln(R)}function ml(){Qi.stop()}function xl(){Qi.start()}const Qi=new yv;Qi.setAnimationLoop(On),typeof self<"u"&&Qi.setContext(self),this.setAnimationLoop=function(R){ln=R,De.setAnimationLoop(R),R===null?Qi.stop():Qi.start()},De.addEventListener("sessionstart",ml),De.addEventListener("sessionend",xl),this.render=function(R,W){if(W!==void 0&&W.isCamera!==!0){sn("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),De.enabled===!0&&De.isPresenting===!0&&(De.cameraAutoUpdate===!0&&De.updateCamera(W),W=De.getCamera()),R.isScene===!0&&R.onBeforeRender(z,R,W,C),U=Ke.get(R,G.length),U.init(W),G.push(U),ze.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),$.setFromProjectionMatrix(ze,Wi,W.reversedDepth),be=this.localClippingEnabled,ie=Ye.init(this.clippingPlanes,be),D=Ue.get(R,O.length),D.init(),O.push(D),De.enabled===!0&&De.isPresenting===!0){const Te=z.xr.getDepthSensingMesh();Te!==null&&Ca(Te,W,-1/0,z.sortObjects)}Ca(R,W,0,z.sortObjects),D.finish(),z.sortObjects===!0&&D.sort(je,ft),ot=De.enabled===!1||De.isPresenting===!1||De.hasDepthSensing()===!1,ot&&Ce.addToRenderList(D,R),this.info.render.frame++,ie===!0&&Ye.beginShadows();const re=U.state.shadowsArray;ye.render(re,R,W),ie===!0&&Ye.endShadows(),this.info.autoReset===!0&&this.info.reset();const oe=D.opaque,K=D.transmissive;if(U.setupLights(),W.isArrayCamera){const Te=W.cameras;if(K.length>0)for(let Ae=0,Oe=Te.length;Ae<Oe;Ae++){const Ie=Te[Ae];hr(oe,K,R,Ie)}ot&&Ce.render(R);for(let Ae=0,Oe=Te.length;Ae<Oe;Ae++){const Ie=Te[Ae];dr(D,R,Ie,Ie.viewport)}}else K.length>0&&hr(oe,K,R,W),ot&&Ce.render(R),dr(D,R,W);C!==null&&N===0&&(rt.updateMultisampleRenderTarget(C),rt.updateRenderTargetMipmap(C)),R.isScene===!0&&R.onAfterRender(z,R,W),F.resetDefaultState(),k=-1,ne=null,G.pop(),G.length>0?(U=G[G.length-1],ie===!0&&Ye.setGlobalState(z.clippingPlanes,U.state.camera)):U=null,O.pop(),O.length>0?D=O[O.length-1]:D=null};function Ca(R,W,re,oe){if(R.visible===!1)return;if(R.layers.test(W.layers)){if(R.isGroup)re=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(W);else if(R.isLight)U.pushLight(R),R.castShadow&&U.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||$.intersectsSprite(R)){oe&&Me.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ze);const Ae=Se.update(R),Oe=R.material;Oe.visible&&D.push(R,Ae,Oe,re,Me.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||$.intersectsObject(R))){const Ae=Se.update(R),Oe=R.material;if(oe&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Me.copy(R.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),Me.copy(Ae.boundingSphere.center)),Me.applyMatrix4(R.matrixWorld).applyMatrix4(ze)),Array.isArray(Oe)){const Ie=Ae.groups;for(let nt=0,at=Ie.length;nt<at;nt++){const Qe=Ie[nt],_t=Oe[Qe.materialIndex];_t&&_t.visible&&D.push(R,Ae,_t,re,Me.z,Qe)}}else Oe.visible&&D.push(R,Ae,Oe,re,Me.z,null)}}const Te=R.children;for(let Ae=0,Oe=Te.length;Ae<Oe;Ae++)Ca(Te[Ae],W,re,oe)}function dr(R,W,re,oe){const{opaque:K,transmissive:Te,transparent:Ae}=R;U.setupLightsView(re),ie===!0&&Ye.setGlobalState(z.clippingPlanes,re),oe&&Be.viewport(ce.copy(oe)),K.length>0&&li(K,W,re),Te.length>0&&li(Te,W,re),Ae.length>0&&li(Ae,W,re),Be.buffers.depth.setTest(!0),Be.buffers.depth.setMask(!0),Be.buffers.color.setMask(!0),Be.setPolygonOffset(!1)}function hr(R,W,re,oe){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;U.state.transmissionRenderTarget[oe.id]===void 0&&(U.state.transmissionRenderTarget[oe.id]=new Yr(1,1,{generateMipmaps:!0,type:Je.has("EXT_color_buffer_half_float")||Je.has("EXT_color_buffer_float")?eo:Ta,minFilter:jr,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ot.workingColorSpace}));const Te=U.state.transmissionRenderTarget[oe.id],Ae=oe.viewport||ce;Te.setSize(Ae.z*z.transmissionResolutionScale,Ae.w*z.transmissionResolutionScale);const Oe=z.getRenderTarget(),Ie=z.getActiveCubeFace(),nt=z.getActiveMipmapLevel();z.setRenderTarget(Te),z.getClearColor(Z),se=z.getClearAlpha(),se<1&&z.setClearColor(16777215,.5),z.clear(),ot&&Ce.render(re);const at=z.toneMapping;z.toneMapping=ur;const Qe=oe.viewport;if(oe.viewport!==void 0&&(oe.viewport=void 0),U.setupLightsView(oe),ie===!0&&Ye.setGlobalState(z.clippingPlanes,oe),li(R,re,oe),rt.updateMultisampleRenderTarget(Te),rt.updateRenderTargetMipmap(Te),Je.has("WEBGL_multisampled_render_to_texture")===!1){let _t=!1;for(let wt=0,Yt=W.length;wt<Yt;wt++){const Wt=W[wt],{object:Rt,geometry:We,material:Ft,group:vt}=Wt;if(Ft.side===Sa&&Rt.layers.test(oe.layers)){const Lt=Ft.side;Ft.side=Zn,Ft.needsUpdate=!0,pr(Rt,re,oe,We,Ft,vt),Ft.side=Lt,Ft.needsUpdate=!0,_t=!0}}_t===!0&&(rt.updateMultisampleRenderTarget(Te),rt.updateRenderTargetMipmap(Te))}z.setRenderTarget(Oe,Ie,nt),z.setClearColor(Z,se),Qe!==void 0&&(oe.viewport=Qe),z.toneMapping=at}function li(R,W,re){const oe=W.isScene===!0?W.overrideMaterial:null;for(let K=0,Te=R.length;K<Te;K++){const Ae=R[K],{object:Oe,geometry:Ie,group:nt}=Ae;let at=Ae.material;at.allowOverride===!0&&oe!==null&&(at=oe),Oe.layers.test(re.layers)&&pr(Oe,W,re,Ie,at,nt)}}function pr(R,W,re,oe,K,Te){R.onBeforeRender(z,W,re,oe,K,Te),R.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),K.onBeforeRender(z,W,re,oe,R,Te),K.transparent===!0&&K.side===Sa&&K.forceSinglePass===!1?(K.side=Zn,K.needsUpdate=!0,z.renderBufferDirect(re,W,oe,K,R,Te),K.side=fr,K.needsUpdate=!0,z.renderBufferDirect(re,W,oe,K,R,Te),K.side=Sa):z.renderBufferDirect(re,W,oe,K,R,Te),R.onAfterRender(z,W,re,oe,K,Te)}function zi(R,W,re){W.isScene!==!0&&(W=Ge);const oe=qe.get(R),K=U.state.lights,Te=U.state.shadowsArray,Ae=K.state.version,Oe=ue.getParameters(R,K.state,Te,W,re),Ie=ue.getProgramCacheKey(Oe);let nt=oe.programs;oe.environment=R.isMeshStandardMaterial?W.environment:null,oe.fog=W.fog,oe.envMap=(R.isMeshStandardMaterial?E:L).get(R.envMap||oe.environment),oe.envMapRotation=oe.environment!==null&&R.envMap===null?W.environmentRotation:R.envMapRotation,nt===void 0&&(R.addEventListener("dispose",ct),nt=new Map,oe.programs=nt);let at=nt.get(Ie);if(at!==void 0){if(oe.currentProgram===at&&oe.lightsStateVersion===Ae)return gl(R,Oe),at}else Oe.uniforms=ue.getUniforms(R),R.onBeforeCompile(Oe,z),at=ue.acquireProgram(Oe,Ie),nt.set(Ie,at),oe.uniforms=Oe.uniforms;const Qe=oe.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Qe.clippingPlanes=Ye.uniform),gl(R,Oe),oe.needsLights=mr(R),oe.lightsStateVersion=Ae,oe.needsLights&&(Qe.ambientLightColor.value=K.state.ambient,Qe.lightProbe.value=K.state.probe,Qe.directionalLights.value=K.state.directional,Qe.directionalLightShadows.value=K.state.directionalShadow,Qe.spotLights.value=K.state.spot,Qe.spotLightShadows.value=K.state.spotShadow,Qe.rectAreaLights.value=K.state.rectArea,Qe.ltc_1.value=K.state.rectAreaLTC1,Qe.ltc_2.value=K.state.rectAreaLTC2,Qe.pointLights.value=K.state.point,Qe.pointLightShadows.value=K.state.pointShadow,Qe.hemisphereLights.value=K.state.hemi,Qe.directionalShadowMap.value=K.state.directionalShadowMap,Qe.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Qe.spotShadowMap.value=K.state.spotShadowMap,Qe.spotLightMatrix.value=K.state.spotLightMatrix,Qe.spotLightMap.value=K.state.spotLightMap,Qe.pointShadowMap.value=K.state.pointShadowMap,Qe.pointShadowMatrix.value=K.state.pointShadowMatrix),oe.currentProgram=at,oe.uniformsList=null,at}function ao(R){if(R.uniformsList===null){const W=R.currentProgram.getUniforms();R.uniformsList=hu.seqWithValue(W.seq,R.uniforms)}return R.uniformsList}function gl(R,W){const re=qe.get(R);re.outputColorSpace=W.outputColorSpace,re.batching=W.batching,re.batchingColor=W.batchingColor,re.instancing=W.instancing,re.instancingColor=W.instancingColor,re.instancingMorph=W.instancingMorph,re.skinning=W.skinning,re.morphTargets=W.morphTargets,re.morphNormals=W.morphNormals,re.morphColors=W.morphColors,re.morphTargetsCount=W.morphTargetsCount,re.numClippingPlanes=W.numClippingPlanes,re.numIntersection=W.numClipIntersection,re.vertexAlphas=W.vertexAlphas,re.vertexTangents=W.vertexTangents,re.toneMapping=W.toneMapping}function _l(R,W,re,oe,K){W.isScene!==!0&&(W=Ge),rt.resetTextureUnits();const Te=W.fog,Ae=oe.isMeshStandardMaterial?W.environment:null,Oe=C===null?z.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Js,Ie=(oe.isMeshStandardMaterial?E:L).get(oe.envMap||Ae),nt=oe.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,at=!!re.attributes.tangent&&(!!oe.normalMap||oe.anisotropy>0),Qe=!!re.morphAttributes.position,_t=!!re.morphAttributes.normal,wt=!!re.morphAttributes.color;let Yt=ur;oe.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Yt=z.toneMapping);const Wt=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,Rt=Wt!==void 0?Wt.length:0,We=qe.get(oe),Ft=U.state.lights;if(ie===!0&&(be===!0||R!==ne)){const _n=R===ne&&oe.id===k;Ye.setState(oe,R,_n)}let vt=!1;oe.version===We.__version?(We.needsLights&&We.lightsStateVersion!==Ft.state.version||We.outputColorSpace!==Oe||K.isBatchedMesh&&We.batching===!1||!K.isBatchedMesh&&We.batching===!0||K.isBatchedMesh&&We.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&We.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&We.instancing===!1||!K.isInstancedMesh&&We.instancing===!0||K.isSkinnedMesh&&We.skinning===!1||!K.isSkinnedMesh&&We.skinning===!0||K.isInstancedMesh&&We.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&We.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&We.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&We.instancingMorph===!1&&K.morphTexture!==null||We.envMap!==Ie||oe.fog===!0&&We.fog!==Te||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==Ye.numPlanes||We.numIntersection!==Ye.numIntersection)||We.vertexAlphas!==nt||We.vertexTangents!==at||We.morphTargets!==Qe||We.morphNormals!==_t||We.morphColors!==wt||We.toneMapping!==Yt||We.morphTargetsCount!==Rt)&&(vt=!0):(vt=!0,We.__version=oe.version);let Lt=We.currentProgram;vt===!0&&(Lt=zi(oe,W,K));let Ji=!1,Dn=!1,wa=!1;const zt=Lt.getUniforms(),an=We.uniforms;if(Be.useProgram(Lt.program)&&(Ji=!0,Dn=!0,wa=!0),oe.id!==k&&(k=oe.id,Dn=!0),Ji||ne!==R){Be.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),zt.setValue(H,"projectionMatrix",R.projectionMatrix),zt.setValue(H,"viewMatrix",R.matrixWorldInverse);const Mn=zt.map.cameraPosition;Mn!==void 0&&Mn.setValue(H,Re.setFromMatrixPosition(R.matrixWorld)),et.logarithmicDepthBuffer&&zt.setValue(H,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(oe.isMeshPhongMaterial||oe.isMeshToonMaterial||oe.isMeshLambertMaterial||oe.isMeshBasicMaterial||oe.isMeshStandardMaterial||oe.isShaderMaterial)&&zt.setValue(H,"isOrthographic",R.isOrthographicCamera===!0),ne!==R&&(ne=R,Dn=!0,wa=!0)}if(K.isSkinnedMesh){zt.setOptional(H,K,"bindMatrix"),zt.setOptional(H,K,"bindMatrixInverse");const _n=K.skeleton;_n&&(_n.boneTexture===null&&_n.computeBoneTexture(),zt.setValue(H,"boneTexture",_n.boneTexture,rt))}K.isBatchedMesh&&(zt.setOptional(H,K,"batchingTexture"),zt.setValue(H,"batchingTexture",K._matricesTexture,rt),zt.setOptional(H,K,"batchingIdTexture"),zt.setValue(H,"batchingIdTexture",K._indirectTexture,rt),zt.setOptional(H,K,"batchingColorTexture"),K._colorsTexture!==null&&zt.setValue(H,"batchingColorTexture",K._colorsTexture,rt));const Vn=re.morphAttributes;if((Vn.position!==void 0||Vn.normal!==void 0||Vn.color!==void 0)&&tt.update(K,re,Lt),(Dn||We.receiveShadow!==K.receiveShadow)&&(We.receiveShadow=K.receiveShadow,zt.setValue(H,"receiveShadow",K.receiveShadow)),oe.isMeshGouraudMaterial&&oe.envMap!==null&&(an.envMap.value=Ie,an.flipEnvMap.value=Ie.isCubeTexture&&Ie.isRenderTargetTexture===!1?-1:1),oe.isMeshStandardMaterial&&oe.envMap===null&&W.environment!==null&&(an.envMapIntensity.value=W.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=DA()),Dn&&(zt.setValue(H,"toneMappingExposure",z.toneMappingExposure),We.needsLights&&ro(an,wa),Te&&oe.fog===!0&&Ve.refreshFogUniforms(an,Te),Ve.refreshMaterialUniforms(an,oe,ve,_e,U.state.transmissionRenderTarget[R.id]),hu.upload(H,ao(We),an,rt)),oe.isShaderMaterial&&oe.uniformsNeedUpdate===!0&&(hu.upload(H,ao(We),an,rt),oe.uniformsNeedUpdate=!1),oe.isSpriteMaterial&&zt.setValue(H,"center",K.center),zt.setValue(H,"modelViewMatrix",K.modelViewMatrix),zt.setValue(H,"normalMatrix",K.normalMatrix),zt.setValue(H,"modelMatrix",K.matrixWorld),oe.isShaderMaterial||oe.isRawShaderMaterial){const _n=oe.uniformsGroups;for(let Mn=0,so=_n.length;Mn<so;Mn++){const xt=_n[Mn];Le.update(xt,Lt),Le.bind(xt,Lt)}}return Lt}function ro(R,W){R.ambientLightColor.needsUpdate=W,R.lightProbe.needsUpdate=W,R.directionalLights.needsUpdate=W,R.directionalLightShadows.needsUpdate=W,R.pointLights.needsUpdate=W,R.pointLightShadows.needsUpdate=W,R.spotLights.needsUpdate=W,R.spotLightShadows.needsUpdate=W,R.rectAreaLights.needsUpdate=W,R.hemisphereLights.needsUpdate=W}function mr(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(R,W,re){const oe=qe.get(R);oe.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,oe.__autoAllocateDepthBuffer===!1&&(oe.__useRenderToTexture=!1),qe.get(R.texture).__webglTexture=W,qe.get(R.depthTexture).__webglTexture=oe.__autoAllocateDepthBuffer?void 0:re,oe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,W){const re=qe.get(R);re.__webglFramebuffer=W,re.__useDefaultFramebuffer=W===void 0};const Mu=H.createFramebuffer();this.setRenderTarget=function(R,W=0,re=0){C=R,j=W,N=re;let oe=!0,K=null,Te=!1,Ae=!1;if(R){const Ie=qe.get(R);if(Ie.__useDefaultFramebuffer!==void 0)Be.bindFramebuffer(H.FRAMEBUFFER,null),oe=!1;else if(Ie.__webglFramebuffer===void 0)rt.setupRenderTarget(R);else if(Ie.__hasExternalTextures)rt.rebindTextures(R,qe.get(R.texture).__webglTexture,qe.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Qe=R.depthTexture;if(Ie.__boundDepthTexture!==Qe){if(Qe!==null&&qe.has(Qe)&&(R.width!==Qe.image.width||R.height!==Qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");rt.setupDepthRenderbuffer(R)}}const nt=R.texture;(nt.isData3DTexture||nt.isDataArrayTexture||nt.isCompressedArrayTexture)&&(Ae=!0);const at=qe.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(at[W])?K=at[W][re]:K=at[W],Te=!0):R.samples>0&&rt.useMultisampledRTT(R)===!1?K=qe.get(R).__webglMultisampledFramebuffer:Array.isArray(at)?K=at[re]:K=at,ce.copy(R.viewport),xe.copy(R.scissor),fe=R.scissorTest}else ce.copy(Mt).multiplyScalar(ve).floor(),xe.copy(B).multiplyScalar(ve).floor(),fe=de;if(re!==0&&(K=Mu),Be.bindFramebuffer(H.FRAMEBUFFER,K)&&oe&&Be.drawBuffers(R,K),Be.viewport(ce),Be.scissor(xe),Be.setScissorTest(fe),Te){const Ie=qe.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ie.__webglTexture,re)}else if(Ae){const Ie=W;for(let nt=0;nt<R.textures.length;nt++){const at=qe.get(R.textures[nt]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+nt,at.__webglTexture,re,Ie)}}else if(R!==null&&re!==0){const Ie=qe.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ie.__webglTexture,re)}k=-1},this.readRenderTargetPixels=function(R,W,re,oe,K,Te,Ae,Oe=0){if(!(R&&R.isWebGLRenderTarget)){sn("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=qe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ie=Ie[Ae]),Ie){Be.bindFramebuffer(H.FRAMEBUFFER,Ie);try{const nt=R.textures[Oe],at=nt.format,Qe=nt.type;if(!et.textureFormatReadable(at)){sn("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!et.textureTypeReadable(Qe)){sn("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=R.width-oe&&re>=0&&re<=R.height-K&&(R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Oe),H.readPixels(W,re,oe,K,st.convert(at),st.convert(Qe),Te))}finally{const nt=C!==null?qe.get(C).__webglFramebuffer:null;Be.bindFramebuffer(H.FRAMEBUFFER,nt)}}},this.readRenderTargetPixelsAsync=async function(R,W,re,oe,K,Te,Ae,Oe=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=qe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ie=Ie[Ae]),Ie)if(W>=0&&W<=R.width-oe&&re>=0&&re<=R.height-K){Be.bindFramebuffer(H.FRAMEBUFFER,Ie);const nt=R.textures[Oe],at=nt.format,Qe=nt.type;if(!et.textureFormatReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!et.textureTypeReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const _t=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,_t),H.bufferData(H.PIXEL_PACK_BUFFER,Te.byteLength,H.STREAM_READ),R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Oe),H.readPixels(W,re,oe,K,st.convert(at),st.convert(Qe),0);const wt=C!==null?qe.get(C).__webglFramebuffer:null;Be.bindFramebuffer(H.FRAMEBUFFER,wt);const Yt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await sM(H,Yt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,_t),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Te),H.deleteBuffer(_t),H.deleteSync(Yt),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,W=null,re=0){const oe=Math.pow(2,-re),K=Math.floor(R.image.width*oe),Te=Math.floor(R.image.height*oe),Ae=W!==null?W.x:0,Oe=W!==null?W.y:0;rt.setTexture2D(R,0),H.copyTexSubImage2D(H.TEXTURE_2D,re,0,0,Ae,Oe,K,Te),Be.unbindTexture()};const vl=H.createFramebuffer(),Sl=H.createFramebuffer();this.copyTextureToTexture=function(R,W,re=null,oe=null,K=0,Te=null){Te===null&&(K!==0?(ul("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Te=K,K=0):Te=0);let Ae,Oe,Ie,nt,at,Qe,_t,wt,Yt;const Wt=R.isCompressedTexture?R.mipmaps[Te]:R.image;if(re!==null)Ae=re.max.x-re.min.x,Oe=re.max.y-re.min.y,Ie=re.isBox3?re.max.z-re.min.z:1,nt=re.min.x,at=re.min.y,Qe=re.isBox3?re.min.z:0;else{const Vn=Math.pow(2,-K);Ae=Math.floor(Wt.width*Vn),Oe=Math.floor(Wt.height*Vn),R.isDataArrayTexture?Ie=Wt.depth:R.isData3DTexture?Ie=Math.floor(Wt.depth*Vn):Ie=1,nt=0,at=0,Qe=0}oe!==null?(_t=oe.x,wt=oe.y,Yt=oe.z):(_t=0,wt=0,Yt=0);const Rt=st.convert(W.format),We=st.convert(W.type);let Ft;W.isData3DTexture?(rt.setTexture3D(W,0),Ft=H.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(rt.setTexture2DArray(W,0),Ft=H.TEXTURE_2D_ARRAY):(rt.setTexture2D(W,0),Ft=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,W.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,W.unpackAlignment);const vt=H.getParameter(H.UNPACK_ROW_LENGTH),Lt=H.getParameter(H.UNPACK_IMAGE_HEIGHT),Ji=H.getParameter(H.UNPACK_SKIP_PIXELS),Dn=H.getParameter(H.UNPACK_SKIP_ROWS),wa=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,Wt.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Wt.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,nt),H.pixelStorei(H.UNPACK_SKIP_ROWS,at),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Qe);const zt=R.isDataArrayTexture||R.isData3DTexture,an=W.isDataArrayTexture||W.isData3DTexture;if(R.isDepthTexture){const Vn=qe.get(R),_n=qe.get(W),Mn=qe.get(Vn.__renderTarget),so=qe.get(_n.__renderTarget);Be.bindFramebuffer(H.READ_FRAMEBUFFER,Mn.__webglFramebuffer),Be.bindFramebuffer(H.DRAW_FRAMEBUFFER,so.__webglFramebuffer);for(let xt=0;xt<Ie;xt++)zt&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,qe.get(R).__webglTexture,K,Qe+xt),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,qe.get(W).__webglTexture,Te,Yt+xt)),H.blitFramebuffer(nt,at,Ae,Oe,_t,wt,Ae,Oe,H.DEPTH_BUFFER_BIT,H.NEAREST);Be.bindFramebuffer(H.READ_FRAMEBUFFER,null),Be.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(K!==0||R.isRenderTargetTexture||qe.has(R)){const Vn=qe.get(R),_n=qe.get(W);Be.bindFramebuffer(H.READ_FRAMEBUFFER,vl),Be.bindFramebuffer(H.DRAW_FRAMEBUFFER,Sl);for(let Mn=0;Mn<Ie;Mn++)zt?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Vn.__webglTexture,K,Qe+Mn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Vn.__webglTexture,K),an?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,_n.__webglTexture,Te,Yt+Mn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,_n.__webglTexture,Te),K!==0?H.blitFramebuffer(nt,at,Ae,Oe,_t,wt,Ae,Oe,H.COLOR_BUFFER_BIT,H.NEAREST):an?H.copyTexSubImage3D(Ft,Te,_t,wt,Yt+Mn,nt,at,Ae,Oe):H.copyTexSubImage2D(Ft,Te,_t,wt,nt,at,Ae,Oe);Be.bindFramebuffer(H.READ_FRAMEBUFFER,null),Be.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else an?R.isDataTexture||R.isData3DTexture?H.texSubImage3D(Ft,Te,_t,wt,Yt,Ae,Oe,Ie,Rt,We,Wt.data):W.isCompressedArrayTexture?H.compressedTexSubImage3D(Ft,Te,_t,wt,Yt,Ae,Oe,Ie,Rt,Wt.data):H.texSubImage3D(Ft,Te,_t,wt,Yt,Ae,Oe,Ie,Rt,We,Wt):R.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Te,_t,wt,Ae,Oe,Rt,We,Wt.data):R.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Te,_t,wt,Wt.width,Wt.height,Rt,Wt.data):H.texSubImage2D(H.TEXTURE_2D,Te,_t,wt,Ae,Oe,Rt,We,Wt);H.pixelStorei(H.UNPACK_ROW_LENGTH,vt),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Lt),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Ji),H.pixelStorei(H.UNPACK_SKIP_ROWS,Dn),H.pixelStorei(H.UNPACK_SKIP_IMAGES,wa),Te===0&&W.generateMipmaps&&H.generateMipmap(Ft),Be.unbindTexture()},this.initRenderTarget=function(R){qe.get(R).__webglFramebuffer===void 0&&rt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?rt.setTextureCube(R,0):R.isData3DTexture?rt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?rt.setTexture2DArray(R,0):rt.setTexture2D(R,0),Be.unbindTexture()},this.resetState=function(){j=0,N=0,C=null,Be.reset(),F.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const a=this.getContext();a.drawingBufferColorSpace=Ot._getDrawingBufferColorSpace(n),a.unpackColorSpace=Ot._getUnpackColorSpace()}}const gu="2210nency@gmail.com",j_=o=>`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(gu)}&su=${encodeURIComponent(o)}`,q_=o=>`mailto:${gu}?subject=${encodeURIComponent(o)}`,UA=[{number:"01",title:"Love Flower",type:"Creative development · Live project",description:"A playful, immersive web experience shaped with expressive motion and real-time 3D graphics.",tags:["React","Three.js","Vite"],link:"https://love-flower-rho.vercel.app/",linkLabel:"Visit live site",visual:"flower"},{number:"02",title:"Nency Portfolio",type:"Web design & development · Personal project",description:"A personal portfolio exploring editorial typography, warm neutrals, and small interactive details.",tags:["React","CSS","Three.js"],link:"https://nencysarvaiya9.github.io/nency-portfolio/",linkLabel:"View live site",visual:"portfolio"},{number:"03",title:"Luma Bakery",type:"Brand identity + website · Concept project",description:"A warm bakery identity and interactive café experience, from packaging and social launch graphics to a filterable menu.",tags:["Branding","Packaging","Web"],linkLabel:"View case study",visual:"bakery",concept:!0,category:"Artisanal bakery & café",deliverables:["Minimalist logo system with wordmark and round packaging stamp","Warm palette with editorial serif and clean sans-serif typography","Coffee sleeve, pastry box, and 3-slide Instagram launch mockups","Responsive landing page with smooth-scroll animations","Filterable menu for All, Coffee, Pastries, and Seasonal","Pre-order or table-booking modal with validation"]},{number:"04",title:"Orbit",type:"SaaS landing page · Concept project",description:"A polished productivity platform concept with clear visual systems, pricing controls, and a responsive bento-grid layout.",tags:["UI/UX","SaaS","Interaction"],linkLabel:"View case study",visual:"saas",concept:!0,category:"Minimal productivity platform",deliverables:["Geometric app icon and flexible logo system","UI component kit with buttons, cards, badges, and color tokens","Dashboard mockups and abstract bento-grid feature visuals","Modern, responsive product landing page","Monthly/yearly pricing toggle with dynamic prices","Light and dark mode switcher using CSS variables"]},{number:"05",title:"Frame Creative",type:"Personal brand + booking site · Concept project",description:"A personality-driven studio site with gallery browsing, service comparisons, FAQ interactions, and guided inquiries.",tags:["Branding","Portfolio","Booking"],linkLabel:"View case study",visual:"booking",concept:!0,category:"Creative studio personal brand",deliverables:["Bold identity with personality-led social media templates","Font hierarchy, button styles, and hover-state style guide","Before-and-after visuals and service tier cards","Mobile-first gallery with expandable lightbox images","Interactive FAQ accordion","Three-step inquiry form for service, date/budget, and contact"]}],LA=[{number:"01",name:"Brand identity & logo design",detail:"Distinctive visual foundations, from logo directions to color and type systems."},{number:"02",name:"Social media visuals",detail:"On-brand posts, campaign graphics, and swipeable carousel designs."},{number:"03",name:"Responsive website design",detail:"Clear, responsive page designs made to feel considered on every screen."},{number:"04",name:"Website development & landing pages",detail:"Fast, interactive websites and focused landing pages built for the web."}],OA=["Brand identity","Social visuals","Web design & development"],Y_=[{category:"Pastries",name:"Brown Butter Croissant",description:"27-layer French pastry baked with cultured Normandy butter.",price:4.5,tag:"Bestseller",art:"croissant"},{category:"Pastries",name:"Cardamom Morning Bun",description:"Flaky brioche dough swirled with freshly ground cardamom and orange zest.",price:4.75,tag:"Chef's Pick",art:"bun"},{category:"Pastries",name:"Pistachio & Rose Danish",description:"Crisp puff pastry filled with roasted pistachio frangipane and dried rose petals.",price:5.5,tag:"New",art:"danish"},{category:"Bread",name:"Country Sourdough Loaf",description:"36-hour cold-fermented loaf with a blistered crust and chewy crumb.",price:8.5,tag:"Daily Bake",art:"loaf"},{category:"Bread",name:"Rosemary & Sea Salt Focaccia",description:"Olive oil-rich flatbread topped with flaky Maldon salt and fresh rosemary.",price:6,tag:"Vegan",art:"focaccia"},{category:"Coffee",name:"Honey Oat Cortado",description:"Double shot of house espresso balanced with steamed oat milk and wildflower honey.",price:4.75,tag:"Popular",art:"cortado"},{category:"Coffee",name:"Cold Brew Tonic",description:"18-hour slow-steeped cold brew poured over artisanal botanical tonic and orange peel.",price:5.25,tag:"Refreshing",art:"tonic"},{category:"Coffee",name:"Ceremonial Matcha Latte",description:"First-harvest Uji matcha whisked to order with your choice of milk.",price:5.75,tag:"",art:"matcha"}],zA=o=>`$${o.toFixed(2)}`;function PA({dialogRef:o,onClose:n}){const[a,s]=Hn.useState("All"),[c,f]=Hn.useState({}),[d,h]=Hn.useState(!1),[g,x]=Hn.useState(!1),v=["All","Pastries","Bread","Coffee"],p=a==="All"?Y_:Y_.filter(D=>D.category===a),_=Object.values(c).reduce((D,U)=>D+U,0),b=new Date,A=`${b.getFullYear()}-${String(b.getMonth()+1).padStart(2,"0")}-${String(b.getDate()).padStart(2,"0")}`,w=D=>{f(U=>({...U,[D]:(U[D]||0)+1}))},y=D=>{D.preventDefault(),D.currentTarget.reportValidity()&&h(!0)},S=D=>{D.preventDefault(),D.currentTarget.reportValidity()&&x(!0)};return T.jsxs("section",{className:"bakery-dialog",role:"dialog","aria-modal":"true","aria-label":"Luma Bakery concept website",tabIndex:-1,ref:o,children:[T.jsxs("header",{className:"bakery-nav",children:[T.jsxs("a",{className:"bakery-wordmark",href:"#luma-home",children:["Luma",T.jsx("span",{children:" Bakery"})]}),T.jsxs("nav",{"aria-label":"Luma Bakery navigation",children:[T.jsx("a",{href:"#luma-story",children:"Our Story"}),T.jsx("a",{href:"#luma-menu",children:"Menu"}),T.jsx("a",{href:"#luma-visit",children:"Visit Us"})]}),T.jsxs("div",{className:"bakery-nav-actions",children:[T.jsx("a",{className:"bakery-order-link",href:"#luma-menu",children:"Order Pickup"}),T.jsxs("span",{className:"bakery-cart","aria-live":"polite","aria-label":`${_} items in pickup cart`,children:["Bag ",T.jsx("b",{children:_})]}),T.jsx("button",{className:"bakery-close",type:"button",onClick:n,"aria-label":"Close Luma Bakery concept",children:"×"})]})]}),T.jsxs("main",{className:"bakery-page",children:[T.jsxs("section",{className:"bakery-hero",id:"luma-home",children:[T.jsxs("div",{className:"bakery-hero-copy",children:[T.jsxs("p",{className:"bakery-eyebrow",children:[T.jsx("span",{})," ARTISANAL BAKERY · EST. 2026"]}),T.jsxs("h1",{children:["Baked at Dawn.",T.jsx("br",{}),T.jsx("em",{children:"Served Warm"})," All Day."]}),T.jsx("p",{children:"Small-batch sourdough, flaky laminated pastries, and specialty coffee in the heart of town."}),T.jsxs("div",{className:"bakery-hero-actions",children:[T.jsxs("a",{className:"bakery-button bakery-button-dark",href:"#luma-menu",children:["Explore Menu ",T.jsx("span",{children:"↘"})]}),T.jsxs("a",{className:"bakery-text-link",href:"#luma-visit",children:["Book a Table ",T.jsx("span",{children:"↗"})]})]}),T.jsxs("div",{className:"bakery-note",children:[T.jsx("span",{children:"✳"})," Slow-baked every morning. Poured with care."]})]}),T.jsxs("div",{className:"bakery-hero-art",role:"img","aria-label":"Illustrated croissant and latte on warm linen",children:[T.jsx("div",{className:"bakery-linen"}),T.jsx("div",{className:"bakery-plate",children:T.jsx("span",{className:"bakery-croissant"})}),T.jsx("div",{className:"bakery-cup",children:T.jsx("span",{className:"latte-art",children:"✿"})}),T.jsx("span",{className:"bakery-photo-caption",children:"A little pause, made fresh."}),T.jsxs("div",{className:"bakery-round-stamp",children:[T.jsx("span",{children:"ARTISANAL BAKERY"}),T.jsx("b",{children:"✳"}),T.jsx("span",{children:"EST. 2026"})]})]})]}),T.jsxs("section",{className:"bakery-menu-section",id:"luma-menu",children:[T.jsxs("div",{className:"bakery-section-heading",children:[T.jsxs("div",{children:[T.jsx("p",{className:"bakery-eyebrow",children:"MADE SLOWLY, ENJOYED ANYTIME"}),T.jsxs("h2",{children:["From our oven",T.jsx("br",{}),"and our bar."]})]}),T.jsx("p",{children:"Little-batch favorites, baked and poured fresh each day."})]}),T.jsxs("div",{className:"bakery-menu-controls",children:[T.jsx("div",{className:"bakery-tabs",role:"tablist","aria-label":"Filter menu by category",children:v.map(D=>T.jsx("button",{type:"button",role:"tab","aria-selected":a===D,className:a===D?"active":"",onClick:()=>s(D),children:D},D))}),T.jsxs("span",{className:"bakery-menu-count",children:[p.length," fresh favorites"]})]}),T.jsx("div",{className:"bakery-menu-grid",children:p.map(D=>T.jsxs("article",{className:"bakery-menu-card",children:[T.jsxs("div",{className:`bakery-menu-art art-${D.art}`,"aria-hidden":"true",children:[T.jsx("span",{className:"bakery-food-shape"}),D.tag&&T.jsx("span",{className:"bakery-food-tag",children:D.tag})]}),T.jsxs("div",{className:"bakery-menu-info",children:[T.jsxs("div",{className:"bakery-item-heading",children:[T.jsxs("div",{children:[T.jsx("p",{children:D.category}),T.jsx("h3",{children:D.name})]}),T.jsx("strong",{children:zA(D.price)})]}),T.jsx("p",{className:"bakery-item-description",children:D.description}),T.jsxs("button",{className:"bakery-add-button",type:"button",onClick:()=>w(D.name),children:["Add to Pickup ",T.jsx("span",{children:"+"})]})]})]},D.name))})]}),T.jsxs("section",{className:"bakery-brand-world","aria-label":"Luma Bakery identity and packaging concept",children:[T.jsxs("div",{className:"bakery-brand-copy",children:[T.jsx("p",{className:"bakery-eyebrow",children:"A LITTLE SOMETHING TO TAKE HOME"}),T.jsxs("h2",{children:["Good things,",T.jsx("br",{}),T.jsx("em",{children:"beautifully wrapped."})]}),T.jsx("p",{children:"A warm wordmark, a little wheat-and-coffee stamp, and thoughtful packaging made to feel at home on your kitchen table."}),T.jsxs("div",{className:"bakery-swatch-row","aria-label":"Brand color palette",children:[T.jsx("span",{title:"Warm Cream"}),T.jsx("span",{title:"Toasted Oat"}),T.jsx("span",{title:"Espresso Roast"}),T.jsx("span",{title:"Terracotta Crust"}),T.jsx("span",{title:"Sage Leaf"})]}),T.jsx("small",{children:"WARM CREAM · TOASTED OAT · ESPRESSO · TERRACOTTA · SAGE"})]}),T.jsxs("div",{className:"bakery-brand-mockups",children:[T.jsxs("div",{className:"bakery-box-mockup",children:[T.jsxs("span",{className:"bakery-box-stamp",children:["L",T.jsx("br",{}),T.jsx("small",{children:"✳"})]}),T.jsx("b",{children:"Luma Bakery"}),T.jsx("i",{children:"slow-baked, shared gladly"})]}),T.jsx("div",{className:"bakery-sleeve-mockup",children:T.jsx("span",{children:"✳ LUMA · FRESH EVERY MORNING"})}),T.jsxs("div",{className:"bakery-social-trio","aria-label":"Three Instagram launch post concepts",children:[T.jsxs("div",{children:[T.jsx("small",{children:"01 · HELLO, NEIGHBOR"}),T.jsxs("b",{children:["Luma",T.jsx("br",{}),"is rising."]})]}),T.jsxs("div",{children:[T.jsx("small",{children:"02 · FROM OUR OVEN"}),T.jsxs("b",{children:["Slow rise.",T.jsx("br",{}),"Golden crust."]})]}),T.jsxs("div",{children:[T.jsx("small",{children:"03 · YOUR NEW RITUAL"}),T.jsxs("b",{children:["A warm cup",T.jsx("br",{}),"is waiting."]})]})]})]})]}),T.jsxs("section",{className:"bakery-story",id:"luma-story",children:[T.jsxs("div",{className:"bakery-story-art","aria-hidden":"true",children:[T.jsxs("div",{className:"fermentation-dough",children:[T.jsx("span",{children:"36"}),T.jsx("small",{children:"hours"})]}),T.jsx("i",{className:"story-spark spark-one",children:"✳"}),T.jsx("i",{className:"story-spark spark-two",children:"✳"})]}),T.jsxs("div",{className:"bakery-story-copy",children:[T.jsx("p",{className:"bakery-eyebrow",children:"TIME IS OUR SECRET INGREDIENT"}),T.jsxs("h2",{children:["Good bread",T.jsx("br",{}),"can’t be ",T.jsx("em",{children:"hurried."})]}),T.jsx("p",{children:"We mix by hand, fold with patience, and let every loaf rest for 36 hours. The result? A deep, tangy crumb and a crust that sings when it cools."}),T.jsxs("div",{className:"bakery-craft-points",children:[T.jsxs("div",{children:[T.jsx("span",{children:"01"}),T.jsx("b",{children:"Organic stone-milled flour"})]}),T.jsxs("div",{children:[T.jsx("span",{children:"02"}),T.jsx("b",{children:"Butter cultured with care"})]}),T.jsxs("div",{children:[T.jsx("span",{children:"03"}),T.jsx("b",{children:"Direct-trade coffee beans"})]})]}),T.jsx("p",{className:"bakery-interior-note",children:"A neighborhood room with arched glass, pale oak and travertine, terracotta underfoot, and a linen banquette made for lingering."})]})]}),T.jsxs("section",{className:"bakery-visit",id:"luma-visit",children:[T.jsxs("div",{className:"bakery-visit-info",children:[T.jsx("p",{className:"bakery-eyebrow",children:"COME BY, STAY A WHILE"}),T.jsxs("h2",{children:["Your corner",T.jsx("br",{}),"of the ",T.jsx("em",{children:"neighborhood."})]}),T.jsxs("div",{className:"bakery-address",children:[T.jsx("span",{children:"FIND US"}),T.jsxs("p",{children:["14 Willow Lane",T.jsx("br",{}),"Old Town, Gujarat"]})]}),T.jsxs("div",{className:"bakery-address",children:[T.jsx("span",{children:"OPEN TUESDAY—SUNDAY"}),T.jsxs("p",{children:["7:00 AM – 4:00 PM",T.jsx("br",{}),"Fresh bakes till they’re gone."]})]}),T.jsxs("div",{className:"bakery-map",role:"img","aria-label":"Stylized map showing Luma Bakery on Willow Lane",children:[T.jsx("span",{className:"map-road road-one"}),T.jsx("span",{className:"map-road road-two"}),T.jsxs("span",{className:"map-park",children:["OLIVE",T.jsx("br",{}),"GARDEN"]}),T.jsx("span",{className:"map-pin",children:"✳"}),T.jsx("b",{children:"WILLOW LANE"}),T.jsx("small",{children:"OLD TOWN"})]})]}),T.jsxs("div",{className:"bakery-reservation",children:[T.jsx("p",{className:"bakery-eyebrow",children:"A TABLE WITH YOUR NAME ON IT"}),T.jsx("h3",{children:"Reserve a corner."}),d?T.jsxs("div",{className:"bakery-confirmation",role:"status",children:[T.jsx("span",{children:"✳"}),T.jsx("h4",{children:"Your table request is in."}),T.jsx("p",{children:"Thanks for choosing Luma. We can’t wait to welcome you in."}),T.jsx("button",{type:"button",onClick:()=>h(!1),children:"Make another reservation"})]}):T.jsxs("form",{className:"bakery-form",onSubmit:y,children:[T.jsxs("label",{children:["Your name",T.jsx("input",{name:"name",autoComplete:"name",placeholder:"How should we greet you?",required:!0,minLength:2})]}),T.jsxs("div",{className:"bakery-form-row",children:[T.jsxs("label",{children:["Date",T.jsx("input",{name:"date",type:"date",min:A,required:!0})]}),T.jsxs("label",{children:["Time",T.jsxs("select",{name:"time",defaultValue:"",required:!0,children:[T.jsx("option",{value:"",disabled:!0,children:"Choose a time"}),T.jsx("option",{children:"7:00 AM"}),T.jsx("option",{children:"8:30 AM"}),T.jsx("option",{children:"10:00 AM"}),T.jsx("option",{children:"11:30 AM"}),T.jsx("option",{children:"1:00 PM"}),T.jsx("option",{children:"2:30 PM"})]})]})]}),T.jsxs("label",{children:["Party size",T.jsxs("select",{name:"party",defaultValue:"",required:!0,children:[T.jsx("option",{value:"",disabled:!0,children:"How many guests?"}),T.jsx("option",{children:"1 guest"}),T.jsx("option",{children:"2 guests"}),T.jsx("option",{children:"3 guests"}),T.jsx("option",{children:"4 guests"}),T.jsx("option",{children:"5 guests"}),T.jsx("option",{children:"6 guests"})]})]}),T.jsxs("button",{className:"bakery-button bakery-button-terracotta",type:"submit",children:["Request a table ",T.jsx("span",{children:"↗"})]}),T.jsx("small",{children:"We’ll hold your little corner for 15 minutes."})]})]})]}),T.jsxs("footer",{className:"bakery-footer",children:[T.jsxs("div",{className:"bakery-footer-top",children:[T.jsxs("div",{className:"bakery-footer-brand",children:[T.jsxs("div",{className:"bakery-footer-stamp",children:[T.jsx("span",{children:"ARTISANAL BAKERY"}),T.jsx("b",{children:"☕"}),T.jsx("span",{children:"EST. 2026"})]}),T.jsxs("a",{className:"bakery-wordmark",href:"#luma-home",children:["Luma",T.jsx("span",{children:" Bakery"})]}),T.jsxs("p",{children:["Slow-baked every morning.",T.jsx("br",{}),"Poured with care."]})]}),T.jsxs("div",{className:"bakery-instagram",children:[T.jsx("p",{className:"bakery-eyebrow",children:"A LITTLE LOOK AT LUMA · @LUMABAKERY"}),T.jsxs("div",{className:"bakery-insta-grid","aria-label":"Four illustrated Instagram preview tiles",children:[T.jsx("span",{className:"insta-croissant",children:"🥐"}),T.jsx("span",{className:"insta-coffee",children:"☕"}),T.jsxs("span",{className:"insta-bread",children:["✳",T.jsx("small",{children:"slow rise"})]}),T.jsx("span",{className:"insta-pastry",children:"✿"})]})]}),T.jsxs("div",{className:"bakery-newsletter",children:[T.jsx("p",{className:"bakery-eyebrow",children:"A FRESH NOTE FROM OUR OVEN"}),T.jsxs("h3",{children:["Good things rise",T.jsx("br",{}),"in your inbox."]}),g?T.jsx("p",{className:"bakery-news-success",role:"status",children:"You’re on the list. Fresh news coming your way."}):T.jsxs("form",{onSubmit:S,children:[T.jsx("label",{className:"visually-hidden",htmlFor:"luma-newsletter-email",children:"Your email address"}),T.jsx("input",{id:"luma-newsletter-email",type:"email",placeholder:"Your email address",required:!0}),T.jsx("button",{type:"submit","aria-label":"Join the Luma newsletter",children:"↗"})]}),T.jsx("small",{children:"Get notified when fresh loaves come out of the oven."})]})]}),T.jsxs("div",{className:"bakery-footer-bottom",children:[T.jsx("span",{children:"© Luma Bakery · A self-initiated concept project"}),T.jsxs("span",{children:["Brand & Website designed and built by ",T.jsx("b",{children:"Nency.builds"})]}),T.jsx("button",{type:"button",onClick:n,children:"Back to portfolio ↗"})]})]})]}),T.jsxs("a",{className:"bakery-cart-floating",href:"#luma-menu","aria-label":`Pickup bag with ${_} items`,children:["Pickup bag ",T.jsx("b",{children:_})]})]})}function IA(){const o=Hn.useRef(null);return Hn.useEffect(()=>{const n=o.current;if(!n)return;const a=new UM,s=new Si(42,1,.1,100);s.position.z=5;const c=new NA({antialias:!0,alpha:!0});c.setPixelRatio(Math.min(window.devicePixelRatio,2)),n.appendChild(c.domElement);const f=new al;a.add(f);const d=new Up(1.55,2),h=new FM({color:9272575,wireframe:!0,transparent:!0,opacity:.72,roughness:.2}),g=new Aa(d,h);f.add(g);const x=new Oi,v=180,p=new Float32Array(v*3);for(let O=0;O<v*3;O+=3){const G=2+Math.random()*2.2,z=Math.random()*Math.PI*2,I=Math.acos(2*Math.random()-1);p[O]=G*Math.sin(I)*Math.cos(z),p[O+1]=G*Math.sin(I)*Math.sin(z),p[O+2]=G*Math.cos(I)}x.setAttribute("position",new Li(p,3));const _=new IM(x,new _v({color:12168703,size:.018,transparent:!0,opacity:.75}));a.add(_);const b=()=>{const{width:O,height:G}=n.getBoundingRect?n.getBoundingRect():n.getBoundingClientRect();c.setSize(O,G,!1),s.aspect=O/G,s.updateProjectionMatrix()};b();let A=0,w=0;const y=O=>{const G=n.getBoundingClientRect();A=((O.clientX-G.left)/G.width-.5)*.6,w=((O.clientY-G.top)/G.height-.5)*.6};n.addEventListener("pointermove",y),window.addEventListener("resize",b);let S;const D=new XM,U=()=>{const O=D.getElapsedTime();g.rotation.x=O*.12+w,g.rotation.y=O*.16+A,_.rotation.y=O*.018,_.rotation.x=O*.008,f.scale.setScalar(1+Math.sin(O*.8)*.025),c.render(a,s),S=requestAnimationFrame(U)};return U(),()=>{cancelAnimationFrame(S),n.removeEventListener("pointermove",y),window.removeEventListener("resize",b),d.dispose(),h.dispose(),x.dispose(),c.dispose(),n.removeChild(c.domElement)}},[]),T.jsx("div",{className:"scene",ref:o,"aria-hidden":"true"})}function BA(){const[o,n]=Hn.useState(!1),[a,s]=Hn.useState("home"),[c,f]=Hn.useState(null),[d,h]=Hn.useState(0),g=Hn.useRef(null),x=Hn.useRef(null);Hn.useEffect(()=>{const p=[...document.querySelectorAll("section[id]")],_=new IntersectionObserver(b=>{const A=b.filter(w=>w.isIntersecting).sort((w,y)=>y.intersectionRatio-w.intersectionRatio)[0];A&&s(A.target.id)},{threshold:[.25,.55]});return p.forEach(b=>_.observe(b)),()=>_.disconnect()},[]),Hn.useEffect(()=>{if(!c)return;x.current=document.activeElement,g.current?.focus();const p=_=>{_.key==="Escape"&&f(null)};return window.addEventListener("keydown",p),()=>{window.removeEventListener("keydown",p),x.current?.focus()}},[c]);const v=[["work","Work"],["services","Services"],["about","About"]];return T.jsxs(T.Fragment,{children:[T.jsx("header",{className:"nav-shell",children:T.jsxs("nav",{className:"nav","aria-label":"Primary navigation",children:[T.jsxs("a",{className:"brand",href:"#home","aria-label":"Go to top",children:["NS",T.jsx("span",{children:"."})]}),T.jsxs("button",{className:"menu-button",type:"button","aria-expanded":o,"aria-label":"Toggle navigation",onClick:()=>n(p=>!p),children:[T.jsx("span",{}),T.jsx("span",{})]}),T.jsxs("div",{className:`nav-links ${o?"open":""}`,children:[v.map(([p,_])=>T.jsx("a",{className:a===p?"active":"",href:`#${p}`,onClick:()=>n(!1),children:_},p)),T.jsx("a",{className:"nav-contact",href:"#contact",onClick:()=>n(!1),children:"Let's talk"})]})]})}),T.jsxs("main",{children:[T.jsxs("section",{className:"hero",id:"home",children:[T.jsx(IA,{}),T.jsxs("div",{className:"hero-copy",children:[T.jsxs("p",{className:"eyebrow",children:[T.jsx("span",{})," Graphic designer & web developer"]}),T.jsxs("h1",{children:["Ideas made",T.jsx("br",{}),T.jsx("em",{children:"visible."})]}),T.jsx("p",{className:"hero-intro",children:"Thoughtful visuals and engaging websites for people building something meaningful."}),T.jsx("div",{className:"hero-actions",children:T.jsxs("a",{className:"button primary",href:"#work",children:["Explore selected work ",T.jsx("span",{children:"↘"})]})})]}),T.jsxs("div",{className:"hero-stamp","aria-hidden":"true",children:[T.jsx("span",{children:"DESIGN"}),T.jsx("b",{children:"×"}),T.jsx("span",{children:"DEVELOP"})]}),T.jsxs("div",{className:"hero-index","aria-label":"Portfolio introduction",children:[T.jsx("span",{children:"Based in"}),T.jsx("strong",{children:"Gujarat, IN"})]})]}),T.jsx("section",{className:"capabilities","aria-label":"Capabilities",children:T.jsx("div",{className:"capability-carousel",children:T.jsx("div",{className:"orbit-stage",role:"group","aria-label":"Move the pointer across the orbit to rotate the capabilities",onPointerMove:p=>{const _=p.currentTarget.getBoundingClientRect(),b=(p.clientX-_.left)/_.width-.5;h(b*240)},children:OA.map((p,_)=>{const b=(_*120+d)*Math.PI/180,A=Math.cos(b),w=(A+1)/2,y=.35+w*.65;return T.jsx("span",{className:"orbit-label",style:{left:`${50+Math.sin(b)*38}%`,top:"50%",transform:`translate(-50%, -50%) translateZ(${A*230}px) scale(${y})`,opacity:.22+w*.78,zIndex:Math.round(w*10)},children:p},p)})})})}),T.jsxs("section",{className:"work section",id:"work",children:[T.jsxs("div",{className:"section-heading",children:[T.jsx("p",{className:"section-label",children:"01 / Selected work"}),T.jsx("span",{children:"A few things I’ve made"})]}),T.jsx("div",{className:"project-grid",children:UA.map(p=>{const _=!!p.concept,b=T.jsxs(T.Fragment,{children:[T.jsx("span",{className:"project-number",children:p.number}),_?T.jsxs("div",{className:"concept-art","aria-hidden":"true",children:[T.jsx("span",{className:"concept-kicker",children:p.category}),T.jsx("strong",{children:p.title}),p.visual==="bakery"&&T.jsx("i",{children:"freshly considered"}),p.visual==="saas"&&T.jsx("i",{children:"clarity at every step"}),p.visual==="booking"&&T.jsx("i",{children:"work beautifully"})]}):T.jsxs(T.Fragment,{children:[T.jsx("div",{className:"project-orbit"}),T.jsx("div",{className:"project-sphere"}),T.jsx("span",{className:"visual-caption",children:p.visual==="flower"?"A little moment of wonder":"Personal design playground"})]})]});return T.jsxs("article",{className:"project-card",children:[_?T.jsx("button",{className:`project-visual visual-${p.visual}`,type:"button",onClick:()=>f(p),"aria-haspopup":"dialog","aria-label":p.linkLabel,children:b}):T.jsx("a",{className:`project-visual visual-${p.visual}`,href:p.link,target:"_blank",rel:"noreferrer","aria-label":p.linkLabel,children:b}),T.jsxs("div",{className:"project-meta",children:[T.jsx("p",{children:p.type}),T.jsx("h3",{children:p.title}),T.jsx("p",{className:"project-description",children:p.description}),T.jsxs("div",{className:"project-footer",children:[T.jsx("div",{className:"tags",children:p.tags.map(A=>T.jsx("span",{children:A},A))}),_?T.jsxs("button",{className:"project-action",type:"button",onClick:()=>f(p),"aria-haspopup":"dialog",children:[p.linkLabel," ",T.jsx("span",{children:"↗"})]}):T.jsxs("a",{className:"project-action",href:p.link,target:"_blank",rel:"noreferrer","aria-label":p.linkLabel,children:[p.linkLabel," ",T.jsx("span",{children:"↗"})]})]})]})]},p.title)})})]}),T.jsxs("section",{className:"services section",id:"services",children:[T.jsxs("div",{className:"section-heading",children:[T.jsx("p",{className:"section-label",children:"02 / Ways I can help"}),T.jsx("span",{children:"From first sketch to final launch"})]}),T.jsxs("div",{className:"services-layout",children:[T.jsxs("h2",{children:["Good design,",T.jsx("br",{}),T.jsx("em",{children:"made useful."})]}),T.jsx("div",{className:"service-list",children:LA.map(p=>T.jsxs("article",{className:"service-row",children:[T.jsx("span",{children:p.number}),T.jsxs("div",{children:[T.jsx("h3",{children:p.name}),T.jsx("p",{children:p.detail})]}),T.jsx("b",{"aria-hidden":"true",children:"↗"})]},p.number))})]})]}),T.jsxs("section",{className:"about section",id:"about",children:[T.jsx("p",{className:"section-label",children:"03 / A little about me"}),T.jsxs("div",{className:"about-grid",children:[T.jsxs("h2",{children:["Design-minded.",T.jsx("br",{}),T.jsx("em",{children:"Code-curious."})]}),T.jsxs("div",{className:"about-copy",children:[T.jsx("p",{children:"I’m Nency, a graphic designer and web developer in Gujarat. I bring visual ideas and code together to make identities and digital experiences feel clear, thoughtful, and a little unexpected."}),T.jsxs("div",{className:"trust-note",children:[T.jsx("span",{children:"✦"}),T.jsxs("p",{children:["Independent creative · Ahmedabad, India",T.jsx("br",{}),"Currently open to thoughtful collaborations"]})]})]})]})]}),T.jsxs("section",{className:"contact",id:"contact",children:[T.jsx("p",{className:"section-label",children:"04 / Get in touch"}),T.jsxs("h2",{children:["Let’s make",T.jsx("br",{}),"something ",T.jsx("em",{children:"good."})]}),T.jsx("p",{className:"contact-intro",children:"Have a brand, website, or creative idea in mind? Tell me a little about it."}),T.jsxs("a",{href:q_("Let’s work together"),className:"contact-button",children:["Email me ",T.jsx("span",{children:"↗"})]}),T.jsxs("p",{className:"email-fallback",children:[T.jsx("a",{href:`mailto:${gu}`,children:gu}),T.jsx("span",{children:" · "}),T.jsx("a",{href:j_("Let’s work together"),target:"_blank",rel:"noreferrer",children:"Open Gmail"})]})]})]}),T.jsxs("footer",{children:[T.jsxs("a",{className:"brand",href:"#home",children:["NS",T.jsx("span",{children:"."})]}),T.jsx("p",{children:"Independent creative · Gujarat, India"}),T.jsx("a",{href:"#home",children:"Back to top ↑"})]}),c&&T.jsx("div",{className:"concept-backdrop",onMouseDown:p=>{p.target===p.currentTarget&&f(null)},children:c.visual==="bakery"?T.jsx(PA,{dialogRef:g,onClose:()=>f(null)}):T.jsxs("section",{className:"concept-dialog",role:"dialog","aria-modal":"true","aria-labelledby":"concept-title",tabIndex:-1,ref:g,children:[T.jsx("button",{className:"concept-close",type:"button",onClick:()=>f(null),"aria-label":`Close ${c.title} case study`,children:"×"}),T.jsx("div",{className:`concept-preview visual-${c.visual}`,children:T.jsxs("div",{className:"concept-art","aria-hidden":"true",children:[T.jsx("span",{className:"concept-kicker",children:c.category}),T.jsx("strong",{children:c.title}),c.visual==="bakery"&&T.jsx("i",{children:"freshly considered"}),c.visual==="saas"&&T.jsx("i",{children:"clarity at every step"}),c.visual==="booking"&&T.jsx("i",{children:"work beautifully"})]})}),T.jsx("p",{className:"section-label",children:"Self-initiated concept project"}),T.jsx("h2",{id:"concept-title",children:c.title}),T.jsx("p",{className:"concept-description",children:c.description}),T.jsx("ul",{className:"concept-deliverables",children:c.deliverables.map(p=>T.jsx("li",{children:p},p))}),T.jsx("p",{className:"concept-disclaimer",children:"Exploratory portfolio concept · Not commissioned client work"}),T.jsxs("a",{className:"contact-button",href:q_(`Let’s discuss ${c.title}`),children:["Discuss a similar project ",T.jsx("span",{children:"↗"})]}),T.jsxs("p",{className:"email-fallback",children:["Or ",T.jsx("a",{href:j_(`Let’s discuss ${c.title}`),target:"_blank",rel:"noreferrer",children:"open Gmail"})]})]})})]})}gb.createRoot(document.getElementById("root")).render(T.jsx(ub.StrictMode,{children:T.jsx(BA,{})}));
