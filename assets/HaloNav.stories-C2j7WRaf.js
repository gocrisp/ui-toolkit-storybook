import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{n,x as r}from"./iframe-BfmUE5JD.js";import{C as i,_ as a,b as o,c as s,i as c,n as l,r as u,t as d}from"./utils-BPzXnmc2.js";import{a as f,d as p,f as m,i as h,p as g,r as _,s as v,t as y,u as b}from"./button-DhnKsGp_.js";import{n as x,t as S}from"./useSharedResizeObserver-pdWhpP7e.js";import{a as C,c as w,l as T,n as ee,o as te,t as E}from"./HaloNav-Gt5ZTVnO.js";import{C as D,Ct as O,M as ne,St as k,W as re,Y as ie,_ as ae,bt as oe,ot as A,p as j,wt as M,xt as N,y as se,yt as ce,z as le}from"./useTimeout-C22UmOIl.js";import{t as ue}from"./react-dom-5dAMYgSu.js";import{d as de,l as fe,n as pe,p as me}from"./custom-Da_l7VTs-CWtDo7E2.js";import{n as P,t as he}from"./useComposedRefs-1DD2RlLp.js";import{n as ge,t as _e}from"./observe-item-popup-Dl7kP-1T.js";import{b as ve,g as ye,i as be,n as xe,r as Se,t as Ce}from"./item-options-CLF4tOUT.js";import{a as we,i as Te,n as Ee,t as De}from"./tooltip-DB3OfcCd.js";import{f as Oe,g as ke}from"./usePositioner-DaAPEynt.js";import{a as Ae,h as je,l as Me,m as Ne,p as Pe,s as Fe,t as Ie,u as Le}from"./dialog-CTZVHCw4.js";import{a as Re,i as ze,n as Be,o as Ve,r as He,s as Ue,t as We}from"./toolbar-pDxIPAy1.js";import{n as Ge,t as Ke}from"./button-group-BrMVnrZj.js";import{n as qe,t as Je}from"./useMessages-CPS0V-4I.js";import{a as Ye,t as Xe}from"./resolution-BJc8h-3W.js";import{l as Ze}from"./useStoredValue-RwGTUKHH.js";import{i as Qe,r as $e}from"./useAccountHistory-iET6kE28.js";import{a as et,i as tt,n as nt,o as rt,r as it,t as at}from"./UserMenuBase-C55j3AaV.js";import{n as ot,t as st}from"./CommandPalette-D_z_agbc.js";import{n as ct,t as lt}from"./AccountSwitch-B1Y1PuKW.js";import{b as ut,c as dt,d as ft,f as pt,g as mt,h as ht,l as gt,m as _t,u as vt}from"./keys-BTL1aJXJ.js";import{a as yt,c as bt,i as xt,n as St,o as Ct,r as wt,s as Tt,t as Et}from"./haloNavMocks-DIw6XwG4.js";import{n as Dt,t as Ot}from"./LocalizedDialogContent-Dc09ekeB.js";import{g as kt,h as At}from"./usePaletteNavigation-CVyj-E6w.js";import{n as jt,t as Mt}from"./KeyboardShortcutsDialog-i5sIMQtu.js";import{c as Nt,l as Pt}from"./NavEntry-dVwbSJpD.js";import{n as Ft,t as It}from"./usePaletteFixture-CocxmBBU.js";function Lt({className:e,action:t,children:n,...r}){return(0,Rt.jsxs)(`div`,{"data-slot":`menu-header`,className:d(`flex min-h-2xl items-center justify-between gap-xs`,e),...r,children:[(0,Rt.jsx)(`span`,{"data-slot":`menu-header-title`,className:`text-paragraph-md text-foreground min-w-0 truncate font-semibold`,children:n}),t]})}var Rt;function zt(){return(zt=t((()=>{r(),l(),Rt=n()})))()}var Bt,F;function Vt(){return(Vt=t((()=>{Bt=e(r(),1),F=typeof window>`u`?Bt.useEffect:Bt.useLayoutEffect})))()}var Ht;function Ut(){return(Ut=t((()=>{Ht={box:`hVADUW_box`,content:`hVADUW_content`,frame:`hVADUW_frame`}})))()}function Wt(e,t){let n=e.getPropertyValue(t).trim(),r=Number.parseFloat(n);return Number.isNaN(r)||r<0?nn:n.endsWith(`ms`)?r:n.endsWith(`s`)?r*1e3:nn}function Gt(e){return e?.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches??!1}function Kt(e,t){let{display:n}=getComputedStyle(e);if(n===`none`)return null;if(n!==`contents`)return e;let r=Array.from(e.children);t===`previous`&&r.reverse();for(let e of r){let n=Kt(e,t);if(n)return n}return null}function qt(e,t){let n=e=>t===`previous`?e.previousElementSibling:e.nextElementSibling;for(let r=e;r;){for(let e=n(r);e;e=n(e)){let n=Kt(e,t);if(n)return n}let e=r.parentElement;if(!e||getComputedStyle(e).display!==`contents`)return null;r=e}return null}function Jt(e){let t=e.parentElement;for(;t&&getComputedStyle(t).display===`contents`;)t=t.parentElement;return t&&Number.parseFloat(getComputedStyle(t).columnGap)||0}function Yt(e,t,n){let r=e=>e===tn.End?`previous`:`next`,i=t=>{let r=[];for(let i=qt(e,t);i;i=qt(i,t)){if(!n.has(i))return{run:r,settled:!0};r.push(i)}return{run:r,settled:!1}},a=i(`previous`),o=i(`next`),s=a.run.at(-1),c;c=a.settled===o.settled?s instanceof HTMLElement?r(s.dataset.from):r(t):a.settled?`previous`:`next`;let l=c===`next`?`marginInlineEnd`:`marginInlineStart`,u=c===`next`?`marginInlineStart`:`marginInlineEnd`,d=(e,t)=>Number.parseFloat(getComputedStyle(e)[t])||0,f=d(e,l),p=d(e,u),m={margin:l,base:f,away:u,opposite:p},h=qt(e,c);if(!h)return{...m,spacing:f+p};let g=e.getBoundingClientRect(),_=h.getBoundingClientRect(),v=Math.max(0,_.left-g.right,g.left-_.right)||0,y=n.has(h)?d(h,u):0;return{...m,spacing:v-y+p}}function Xt(e){let t=e.cloneNode(!0);for(let e of[t,...t.querySelectorAll(`[id]`)])e.removeAttribute(`id`);return t.inert=!0,t.setAttribute(`aria-hidden`,`true`),t.setAttribute(`data-toolbar-reveal-ghost`,``),t}function Zt(e){an.push(e),an.length>1||queueMicrotask(()=>{let e=an;an=[];let t={entering:new Set,leaving:new Set};for(let n of e)n.live()&&t[n.show?`entering`:`leaving`].add(n.frame);for(let t of e)t.readStyle();for(let t of e)t.writeStyle();for(let n of e)n.readLayout(n.show?t.entering:t.leaving);for(let t of e)t.start()})}function Qt(e,t){let n=e.effect?.getComputedTiming().progress??1,r=e=>t.from[e]+(t.to[e]-t.from[e])*n;return{width:r(`width`),marginInlineStart:r(`marginInlineStart`),marginInlineEnd:r(`marginInlineEnd`)}}function $t({show:e,from:t,children:n}){let r=Ue(),i=t??(r===ze.Start?tn.Start:tn.End),[a,o]=I.useState(!1),[s,c]=I.useState(e);s!==e&&(c(e),o(!e));let l=I.useRef(null),u=I.useRef(null),d=I.useRef(null),f=I.useRef(null),p=I.useRef(null),m=I.useRef(null),h=I.useRef(e),g=I.useRef(null),_=I.useCallback(e=>{if(e)return f.current=null,()=>{f.current=Xt(e)}},[]);return I.useLayoutEffect(()=>{if(h.current===e)return;h.current=e;let t=l.current,n=u.current,r=d.current,a=f.current;f.current=null;let s={};if(g.current=s,!t||!n||!r)return;let c=p.current,_=c&&m.current?Qt(c,m.current):null;c?.cancel(),p.current=null;let v=()=>{t.removeAttribute(`data-animating`),n.style.removeProperty(`width`),n.style.removeProperty(`column-gap`),r.replaceChildren()},y=()=>{v(),e||o(!1)};if(Gt(t.ownerDocument.defaultView)||typeof t.animate!=`function`||!e&&!a){y();return}e?r.replaceChildren():r.replaceChildren(a),t.setAttribute(`data-animating`,``),n.style.removeProperty(`width`);let b=()=>g.current===s,x=0,S=0,C=!1,w={spacing:0,margin:`marginInlineStart`,base:0,away:`marginInlineEnd`,opposite:0},T={};Zt({frame:t,show:e,live:b,readStyle(){b()&&(x=Jt(t))},writeStyle(){b()&&(n.style.columnGap=`${x}px`)},readLayout(r){if(!b()||(C=n.getClientRects().length>0,!C))return;S=n.getBoundingClientRect().width,w=Yt(t,i,r);let a=getComputedStyle(t);T={duration:Wt(a,e?`--cabbage-toolbar-reveal-duration-in`:`--cabbage-toolbar-reveal-duration-out`),easing:a.getPropertyValue(`--cabbage-toolbar-reveal-easing`).trim()||rn,fill:`forwards`}},start(){if(!b())return;if(g.current=null,!C){y();return}let{spacing:r,margin:i,base:a,away:s,opposite:c}=w,l=e=>{let t={width:e,marginInlineStart:0,marginInlineEnd:0};return t[i]=a-(S>0?r*(1-e/S):r),t[s]=c,t},u=_??l(e?0:S),d=l(e?S:0);n.style.width=`${S}px`;let f=[on(u),on(d)],h;try{h=t.animate(f,T)}catch{h=t.animate(f,{...T,easing:rn})}h.finished?.catch(()=>{}),p.current=h,m.current={from:u,to:d},h.onfinish=()=>{p.current===h&&(p.current=null,e?(h.cancel(),v()):o(!1))}}})},[e,i]),I.useEffect(()=>()=>{g.current=null,p.current?.cancel(),p.current=null},[]),!e&&!a?null:(0,en.jsx)(`span`,{ref:l,"data-slot":`toolbar-reveal`,"data-from":i,className:Ht.frame,children:(0,en.jsxs)(`span`,{ref:u,className:Ht.box,children:[e&&(0,en.jsx)(`span`,{ref:_,"data-slot":`toolbar-reveal-content`,className:Ht.content,children:n}),(0,en.jsx)(`span`,{ref:d,className:Ht.content})]})})}var I,en,tn,nn,rn,an,on;function sn(){return(sn=t((()=>{I=e(r(),1),Ve(),Ut(),en=n(),tn={Start:`start`,End:`end`},nn=220,rn=`cubic-bezier(0.22, 1, 0.36, 1)`,an=[],on=e=>({width:`${e.width}px`,marginInlineStart:`${e.marginInlineStart}px`,marginInlineEnd:`${e.marginInlineEnd}px`})})))()}function cn({icon:e,label:t,value:n,caret:r,variant:i=`outline`,size:a=`sm`,className:o,...s}){let c=n!=null&&n!==!1;return(0,ln.jsx)(y,{variant:i,size:a,iconPrimary:e,iconSecondary:r??c?(0,ln.jsx)(N,{icon:se,"aria-hidden":`true`,"data-slot":`picker-button-caret`,className:d(`text-foreground-muted transition-transform duration-150 motion-reduce:transition-none`,`group-aria-expanded/button:rotate-180`,`group-aria-pressed/button:rotate-180`,`group-data-popup-open/button:rotate-180`)}):void 0,className:d(`max-w-full aria-pressed:text-foreground-hover`,i===`outline`||i===`secondary`?un[i]:void 0,o),...s,"data-picker-button":``,children:(0,ln.jsxs)(`span`,{className:`gap-2xs inline-flex min-w-0 items-center`,children:[(0,ln.jsx)(`span`,{"data-slot":`picker-button-label`,className:`truncate`,children:t}),c?(0,ln.jsx)(`span`,{"data-slot":`picker-button-value`,className:`text-foreground-accent max-w-[var(--picker-button-value-max-width,11.25rem)] truncate`,children:n}):null]})})}var ln,un;function dn(){return(dn=t((()=>{k(),r(),_(),l(),oe(),ln=n(),un={outline:`[&[aria-pressed=true]>[data-slot=button-shell]]:bg-button-secondary`,secondary:`[&[aria-pressed=true]>[data-slot=button-shell]]:bg-button-secondary-hover`}})))()}function fn(e,t){let n=t?.trim();if(!n)return e;let r=n.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`);return e.split(RegExp(`(${r})`,`ig`)).map((e,t)=>e.toLowerCase()===n.toLowerCase()?(0,hn.jsx)(`mark`,{"data-slot":`menu-item-highlight`,className:`bg-accent-subtlest text-foreground rounded-sm px-px`,children:e},t):(0,hn.jsx)(mn.Fragment,{children:e},t))}function pn(e,t){return typeof e==`string`?fn(e,t):e}var mn,hn;function gn(){return(gn=t((()=>{mn=e(r(),1),hn=n(),ve()})))()}function _n({className:e,icon:t,overline:n,label:r,meta:i,sublabel:a,active:o,highlightSearch:s,options:c,optionsLabel:l=`Options`,variant:u,...p}){let h=v()??!1,g=c!=null,_=i!=null&&n!=null,y=i!=null&&n==null,b=i==null?null:(0,L.jsx)(`span`,{"data-slot":`menu-item-meta`,className:`text-paragraph-xs text-muted-foreground shrink-0 font-normal`,children:i}),x=(0,L.jsxs)(m,{"data-slot":`menu-item`,"data-active":o||void 0,"data-variant":u,className:d(`cabbage-menu-item`,vn(),e),...p,children:[(0,L.jsx)(f.span,{"aria-hidden":!0,"data-slot":`menu-item-background`,className:d(`pointer-events-none absolute inset-0 -z-10 rounded-md`,`bg-(--menu-item-active-bg) border border-(--menu-item-active-border)`),initial:!1,animate:{opacity:+!!o,scale:o?1:.95},transition:h?{duration:0}:ye}),(0,L.jsxs)(`span`,{"data-slot":`menu-item-body`,className:d(`flex w-full flex-col`,g&&be.body),children:[(0,L.jsxs)(`span`,{"data-slot":`menu-item-main`,className:`flex w-full items-center gap-2`,children:[t!=null&&(0,L.jsx)(`span`,{"data-slot":`menu-item-icon`,className:d(`flex shrink-0 items-center justify-center text-foreground-subtle`,`group-data-[active]/menu-item:text-foreground-selected`),children:t}),(0,L.jsxs)(`span`,{"data-slot":`menu-item-content`,className:`flex min-w-0 flex-1 flex-col`,children:[n!=null&&(0,L.jsxs)(`span`,{className:`flex min-w-0 items-center gap-2`,children:[(0,L.jsx)(`span`,{"data-slot":`menu-item-overline`,className:d(`min-w-0 flex-1 truncate text-paragraph-xs font-normal text-foreground-subtle`,`group-data-[active]/menu-item:text-foreground-selected`),children:pn(n,s)}),_?b:null]}),(0,L.jsxs)(`span`,{className:`flex min-w-0 items-center gap-2`,children:[(0,L.jsx)(`span`,{"data-slot":`menu-item-label`,className:`min-w-0 flex-1 truncate`,children:fn(r,s)}),y?b:null]})]})]}),a!=null&&(0,L.jsx)(`span`,{"data-slot":`menu-item-sublabel`,className:d(`mt-3xs text-paragraph-xs font-normal text-muted-foreground`,`group-data-[active]/menu-item:text-foreground-selected/80`,t!=null&&`ml-[calc(var(--icon-size)+0.5rem)]`,typeof a==`string`&&`truncate`),children:pn(a,s)})]})]});return g?(0,L.jsxs)(`div`,{ref:ge,"data-slot":`menu-item-row`,"data-variant":u,className:d(be.row,`group/menu-item-row relative isolate flex w-full items-center`),children:[x,(0,L.jsx)(Ce,{prefix:`menu-item`,label:l,children:c})]}):x}var L,vn;function yn(){return(yn=t((()=>{g(),p(),h(),r(),s(),l(),xe(),ve(),_e(),gn(),Se(),L=n(),vn=b(d(`group/menu-item relative isolate flex w-full min-h-2xl flex-col rounded-md px-xs py-1.5`,`bg-(--menu-item-idle-bg)`,`text-left text-paragraph-sm font-normal text-foreground`,`cursor-pointer outline-none select-none`,`transition-colors duration-100`,`data-active:text-foreground-selected`,`[--icon-size:var(--icon-size-sm)]`,c,u,a))})))()}function bn({className:e,...t}){return(0,xn.jsx)(`nav`,{"data-slot":`menu`,className:d(`flex w-full flex-col gap-px`,`has-[>[data-slot=menu-item-group]]:gap-xs`,e),...t})}var xn;function Sn(){return(Sn=t((()=>{r(),l(),ve(),zt(),yn(),xn=n()})))()}function Cn(e,t){e.hasAttribute(`data-layout-animating`)!==t&&(e.toggleAttribute(wn,t),e.dispatchEvent(new CustomEvent(Tn,{bubbles:!0,detail:{animating:t}})))}var wn,Tn;function En(){return(En=t((()=>{wn=`data-layout-animating`,Tn=`cabbage:layoutmotion`})))()}function Dn(e){return e.controlledMode??e.internalMode}function On(e){return e.selectedTriggerId===null?e.menuTriggers.values().next().value??null:e.menuTriggers.get(e.selectedTriggerId)??null}function kn(e){let t=new Map,n=[];for(let r of e){let e=t.get(r.side)??0;t.set(r.side,e+1),(n[e]??=[]).push(r)}return n}function An(e,t){if(t==null)return{compact:!1,budget:1/0,dockable:new Set(e.map(e=>e.id)),docked:new Set(e.filter(e=>Dn(e)===B.Inline).map(e=>e.id)),rendered:new Map,constrained:new Set};let n=t.rootWidth-t.minMainWidth,r=t.compactBelow!==void 0&&t.rootWidth<t.compactBelow,i=new Set,a=[],o=0;for(let s of r?[]:kn(e)){let e=s.map(e=>t.resolveLength(e.minWidth,0)),r=e.reduce((e,t)=>e+t,0);if(o+r>n)break;o+=r;for(let[n,r]of s.entries()){if(i.add(r.id),Dn(r)!==B.Inline)continue;let o=e[n],s=r.width===r.minWidth?o:t.resolveLength(r.width,0);a.push({config:r,min:o,width:Math.max(o,s),belowMin:s<o})}}let s=r||e.length>0&&i.size===0,c=a.reduce((e,t)=>e+t.min,0),l=a.reduce((e,t)=>e+t.width,0),u=new Set(a.map(e=>e.config.id)),d=new Map,f=new Set,p=l===c?0:(n-c)/(l-c);for(let e of a)l<=n?(d.set(e.config.id,e.width),e.belowMin&&f.add(e.config.id)):(d.set(e.config.id,Math.floor(e.min+(e.width-e.min)*p)),f.add(e.config.id));return{compact:s,budget:n,dockable:i,docked:u,rendered:d,constrained:f}}function jn(e,t){return e===z.Right?t.reverse():t}function Mn(e){switch(e){case B.Inline:case B.Floating:return B.Floating;case B.Collapsed:return B.Collapsed}}function Nn(e){return`--workspace-sidebar-w-${e}`}function Pn(e){let t=Nn(e);if(!(Jn.has(t)||typeof CSS>`u`||typeof CSS.registerProperty!=`function`)){try{CSS.registerProperty({name:t,syntax:`*`,inherits:!1})}catch{}Jn.add(t)}}function Fn(e){switch(e.length){case 0:return`0px`;case 1:return e[0];default:return`calc(${e.join(` + `)})`}}function In(e){return typeof window>`u`||typeof window.matchMedia!=`function`?e:window.matchMedia(`(prefers-reduced-motion: reduce)`).matches?Yn:e}function Ln(e,t){return e.id===t.id&&e.side===t.side&&e.title===t.title&&e.triggerTooltip===t.triggerTooltip&&e.floatingMenuTriggerId===t.floatingMenuTriggerId&&e.floatingMenuLabel===t.floatingMenuLabel&&e.panelId===t.panelId&&e.mode===t.mode&&e.renderedMode===t.renderedMode&&e.hidden===t.hidden&&e.width===t.width&&e.renderedWidth===t.renderedWidth&&e.dockable===t.dockable&&e.offset===t.offset&&e.atEdge===t.atEdge&&e.depth===t.depth}function Rn(e,t,n){let r=e.get(t);return r??(r=new Set,e.set(t,r)),r.add(n),()=>{r.delete(n),r.size===0&&e.delete(t)}}function zn(e=Wn.Replace){let t=new Map,n,r=new Map,i=new Map,a={left:new Set,right:new Set},o={left:Kn,right:Kn},s={left:qn,right:qn},c=new Map,l=new Map,u=new Set,d,f=An([],void 0),p=!1,m=e,h=[],g=0,_=0,v=0,y=new Map,b;function x(e){return f.dockable.has(e.id)}function S(e){return p||!f.docked.has(e.id)&&Dn(e)===B.Inline}function C(e){let t=Dn(e);switch(!0){case!S(e):return t;case e.floatOnlyMode!==void 0:return e.floatOnlyMode;case t===B.Inline:return B.Collapsed;default:return t}}function w(e){return y.get(e.id)??C(e)}function T(e){e.hideTimer!==void 0&&(clearTimeout(e.hideTimer),e.hideTimer=void 0)}function ee(e){e.hidden||e.hideTimer!==void 0||(typeof window>`u`?e.hidden=!0:e.hideTimer=setTimeout(()=>{e.hideTimer=void 0,e.hidden=!0,A(e.side)},In(E().out)))}function te(e){T(e),e.hidden=!1}function E(){return d?.durations??Gn}function D(e){typeof requestAnimationFrame==`function`&&(y.has(e.id)||y.set(e.id,r.get(e.id)?.renderedMode??w(e)),te(e),b===void 0&&(b=requestAnimationFrame(()=>{b=requestAnimationFrame(O)})))}function O(){b=void 0,y.size!==0&&(y.clear(),A(z.Left),A(z.Right))}function ne(e,t){let n=(e.order??0)-(t.order??0);if(n!==0)return n;if(e.element!=null&&t.element!=null&&e.element!==t.element){let n=e.element.compareDocumentPosition(t.element);if((n&Node.DOCUMENT_POSITION_FOLLOWING)!==0)return-1;if((n&Node.DOCUMENT_POSITION_PRECEDING)!==0)return 1}return e.seq-t.seq}function k(e){if(e!=null)for(let t of e)t()}function re(){if(!n){n={left:[],right:[]};for(let e of t.values())n[e.side].push(e);n.left.sort(ne),n.right.sort(ne).reverse()}return n}function ie(e){let n=p;if(f=An(e,d),p=f.compact,p&&!n){let e=[...t.values()].filter(e=>C(e)===B.Floating).sort((e,t)=>t.openedAt-e.openedAt);for(let t of e.slice(1))t.floatOnlyMode=B.Collapsed}for(let e of t.values())S(e)||(e.floatOnlyMode=void 0);return p!==n}function ae(e){if(f.constrained.has(e.id)||/[%()]/.test(e.width)){let t=f.rendered.get(e.id);if(t!==void 0)return`${t}px`}return e.width}function oe(e){return`var(${Nn(e.widthSlot)}, ${ae(e)})`}function A(e,t=re()[e]){let n=[],c=[],l=[],u=[];for(let e of t){let t=C(e),i=y.get(e.id)??t,a=Fn(u),o=u.length;i===B.Inline&&u.push(oe(e));let s=r.get(e.id);i===B.Collapsed?s==null||s.renderedMode===B.Floating?(T(e),e.hidden=!0):ee(e):te(e),s?.mode===B.Floating&&t!==s.mode&&(e.selectedTriggerId=null);let d={id:e.id,side:e.side,title:e.title,triggerTooltip:e.triggerTooltip,floatingMenuLabel:e.floatingMenuLabel,floatingMenuTriggerId:t===B.Floating?On(e)?.id:void 0,panelId:e.panelId,mode:t,renderedMode:i,hidden:e.hidden,width:e.width,renderedWidth:ae(e),dockable:x(e),offset:a,atEdge:o===0,depth:o};c.push(e.id),s!=null&&Ln(s,d)?n.push(s):(r.set(e.id,d),n.push(d),l.push(e.id))}let d=jn(e,n),f=o[e],p=f.length!==d.length||d.some((e,t)=>f[t]!==e);p&&(o[e]=d);let m=jn(e,c),h=s[e],g=h.length!==m.length||m.some((e,t)=>h[t]!==e);g&&(s[e]=m);for(let e of l)k(i.get(e));(p||g)&&k(a[e])}function j(e){let{left:t,right:n}=re(),r=ie([...t,...n]);if(e)for(let t of se(e))N(t,B.Collapsed);A(z.Left,t),A(z.Right,n),r&&k(u)}function M(e){let t=r.get(e.id);if(t?.mode!==B.Floating)return;let n={...t,floatingMenuTriggerId:On(e)?.id};r.set(e.id,n),o[e.side]=o[e.side].map(e=>e===t?n:e),k(i.get(e.id)),k(a[e.side])}function N(e,t){t!==B.Collapsed&&(e.openedAt=v++),S(e)?e.floatOnlyMode=Mn(t):(e.controlledMode===void 0&&(e.internalMode=t),e.onModeChange?.(t))}function se(e){return!p&&m===Wn.SideBySide?[]:[...t.values()].filter(t=>t!==e&&(p||t.side===e.side)&&C(t)===B.Floating)}function ce(e,t){A(e.side);let n=t.find(t=>t.side!==e.side)?.side;n&&A(n)}function le(e,n,r=null){let i=t.get(e);if(i==null)return;let a=x(i)?n:Mn(n),o=C(i),s=On(i);if(a===B.Floating&&(r||o!==a)&&(i.selectedTriggerId=r?.id??null),o===a){a===B.Floating&&s!==On(i)&&M(i);return}if(i.controlledMode!==void 0&&!S(i)){i.onModeChange?.(a);return}let c=a===B.Floating?se(i):[];a===B.Inline&&i.hidden&&D(i),a===B.Floating&&y.delete(e);for(let e of c)N(e,B.Collapsed);N(i,a),o===B.Inline||a===B.Inline?j():ce(i,c)}function ue(e,n){let r=t.get(e);r!=null&&le(e,C(r)===n?B.Collapsed:n)}return{getWidthVariable(e){let n=t.get(e);return n&&Nn(n.widthSlot)},register(e){let r=t.get(e.id)?.widthSlot??h.pop()??g++;Pn(r);let i={widthSlot:r,id:e.id,side:e.side,title:e.title,triggerTooltip:e.triggerTooltip,floatingMenuLabel:e.floatingMenuLabel,panelId:e.panelId,menuTriggers:new Map,selectedTriggerId:null,order:e.order,seq:_++,element:e.element,width:e.width,widthProp:e.width,minWidth:e.minWidth??e.width,internalMode:e.mode??e.defaultMode,controlledMode:e.mode,floatOnlyMode:void 0,openedAt:v++,hidden:!1,hideTimer:void 0,onModeChange:e.onModeChange,onWidthChange:e.onWidthChange};t.set(i.id,i),n=void 0,j(Dn(i)===B.Floating?i:void 0)},sync(e){let r=t.get(e.id);if(r==null)return;let i=Dn(r)===B.Inline,a=e.minWidth??e.width,o=r.side!==e.side,s=o||r.order!==e.order||r.element!==e.element;s&&(n=void 0);let c=s||r.minWidth!==a||r.widthProp!==e.width;r.side=e.side,r.title=e.title,r.triggerTooltip=e.triggerTooltip,r.floatingMenuLabel=e.floatingMenuLabel,r.panelId=e.panelId,r.order=e.order,r.element=e.element,r.minWidth=a;let l=e.mode!==r.controlledMode;l&&(r.floatOnlyMode=void 0,e.mode!=null&&e.mode!==B.Collapsed&&(r.openedAt=v++)),r.controlledMode=e.mode,r.onModeChange=e.onModeChange,r.onWidthChange=e.onWidthChange,e.width!==r.widthProp&&(r.widthProp=e.width,r.width=e.width);let u=C(r),d=(l||o)&&u===B.Floating?se(r):[];l&&r.hidden&&Dn(r)===B.Inline&&x(r)&&D(r),l&&u===B.Floating&&y.delete(r.id);for(let e of d)N(e,B.Collapsed);c||i!==(Dn(r)===B.Inline)?j():ce(r,d)},unregister(e){let a=t.get(e);a!=null&&(T(a),y.delete(e),h.push(a.widthSlot),t.delete(e),n=void 0,r.delete(e),j(),k(i.get(e)))},syncDocumentOrder(){for(let e of[s.left,s.right])for(let r=1;r<e.length;r++)if(ne(t.get(e[r-1]),t.get(e[r]))>0){n=void 0,j();return}},subscribeSidebar(e,t){return Rn(i,e,t)},subscribeSide(e,t){return a[e].add(t),()=>{a[e].delete(t)}},getSidebar(e){return r.get(e)},getSide(e){return o[e]},getSideIds(e){return s[e]},setLayout(e){d=e,j()},resolveLength(e,t){return d?.resolveLength(e,t)},getDurations:E,subscribeCompact(e){return u.add(e),()=>{u.delete(e)}},getCompact(){return p},getDockRoom(e){let t=f.budget;for(let[n,r]of f.rendered)n!==e&&(t-=r);return t},setFloatingBehavior(e){m=e},getMenuTrigger(e){let n=t.get(e);return n?On(n):null},registerMenuTrigger(e,n){let r=t.get(e);if(!r)return()=>{};let i=n.id,a=On(r);return r.menuTriggers.set(i,n),a!==On(r)&&M(r),()=>{if(r.menuTriggers.get(i)!==n)return;let a=On(r)===n;if(r.menuTriggers.delete(i),!a)return;let o=C(r)===B.Floating;(o||r.selectedTriggerId===i)&&(r.selectedTriggerId=i,queueMicrotask(()=>{t.get(e)!==r||r.menuTriggers.has(i)||r.selectedTriggerId!==i||(r.selectedTriggerId=null,o&&C(r)===B.Floating&&(le(e,B.Collapsed),C(r)===B.Floating&&M(r)))}))}},toggleFloatingMenu(e,n){let r=t.get(e);r&&(On(r)===n&&C(r)===B.Floating?le(e,B.Collapsed):le(e,B.Floating,n))},setMode(e,t){le(e,t)},toggleInline(e){let n=t.get(e);n!=null&&ue(e,x(n)?B.Inline:B.Floating)},toggleFloating(e){ue(e,B.Floating)},collapse(e){le(e,B.Collapsed)},expand(e){le(e,B.Inline)},setWidth(e,n){let r=t.get(e);r!=null&&r.width!==n&&(r.width=n,r.onWidthChange?.(n),f.docked.has(e)?j():A(r.side))},setTriggerIcon(e,t){c.get(e)!==t&&(t==null?c.delete(e):c.set(e,t),k(l.get(e)))},subscribeTriggerIcon(e,t){return Rn(l,e,t)},getTriggerIcon(e){return c.get(e)}}}function Bn(){let e=R.useContext(Xn);if(e===null)throw Error(`Workspace subcomponents must be used within <Workspace>`);return e}function Vn(e){let t=Bn(),n=R.useCallback(n=>t.subscribeSidebar(e,n),[t,e]),r=R.useCallback(()=>t.getSidebar(e),[t,e]),i=R.useCallback(()=>void 0,[]),a=R.useSyncExternalStore(n,r,i);return R.useMemo(()=>{if(a!=null)return{...a,setMode:n=>t.setMode(e,n),toggleInline:()=>t.toggleInline(e),toggleFloating:()=>t.toggleFloating(e),collapse:()=>t.collapse(e),expand:()=>t.expand(e)}},[a,t,e])}function Hn(e){let t=Bn(),n=R.useCallback(n=>t.subscribeSide(e,n),[t,e]),r=R.useCallback(()=>t.getSideIds(e),[t,e]),i=R.useCallback(()=>qn,[]);return R.useSyncExternalStore(n,r,i)}function Un(e){let t=Bn(),n=R.useCallback(n=>t.subscribeTriggerIcon(e,n),[t,e]),r=R.useCallback(()=>t.getTriggerIcon(e),[t,e]),i=R.useCallback(()=>void 0,[]);return R.useSyncExternalStore(n,r,i)}var R,z,B,Wn,Gn,Kn,qn,Jn,Yn,Xn;function Zn(){return(Zn=t((()=>{R=e(r(),1),z={Left:`left`,Right:`right`},B={Inline:`inline`,Collapsed:`collapsed`,Floating:`floating`},Wn={Replace:`replace`,SideBySide:`side-by-side`},Gn={base:320,out:480},Kn=[],qn=[],Jn=new Set,Yn=1,Xn=R.createContext(null)})))()}function Qn(e=sr.M){return e}function $n(){hr==null&&typeof ResizeObserver<`u`&&typeof document<`u`&&(hr=new ResizeObserver(()=>{mr=null}),hr.observe(document.documentElement))}function er(){if(mr==null){$n();let e=Number.parseFloat(getComputedStyle(document.documentElement).fontSize);mr=Number.isFinite(e)&&e>0?e:fr}return mr}function tr(e){return e.closest(`[data-slot="${lr}"]`)?.querySelector(`:scope > [data-slot="${ur}"]`)??e}function nr(e,t,n){let r=dr.exec(t);if(r==null)return null;let i=Number.parseFloat(r[1]);switch(r[2].toLowerCase()){case`px`:return i;case`rem`:return i*er();case`%`:return i*(n??tr(e).clientWidth)/100;case`vw`:return i*window.innerWidth/100;case`vh`:return i*window.innerHeight/100;default:return null}}function rr(){return pr??(pr=document.createElement(`div`),pr.setAttribute(`data-slot`,`workspace-length-probe`),pr.setAttribute(`aria-hidden`,`true`),pr.style.cssText=`position:absolute;visibility:hidden;pointer-events:none;height:0`),pr}function ir(e,t,n,r){let i=t.trim();if(i===``)return n;if(i.endsWith(`px`)){let e=Number.parseFloat(i);return Number.isFinite(e)?e:n}let a=nr(e,i,r);if(a!=null)return Number.isFinite(a)&&a>0?a:n;let o=rr();o.style.width=i,tr(e).appendChild(o);let s=o.getBoundingClientRect().width;return o.remove(),s>0?s:n}function ar(e,t){let n=/^(\d*\.?\d+)(ms|s)$/i.exec(e.trim());if(n==null)return t;let r=Number.parseFloat(n[1]);return n[2].toLowerCase()===`s`?r*1e3:r}function or(e){let t=getComputedStyle(e);return{base:ar(t.getPropertyValue(`--workspace-duration`),Gn.base),out:ar(t.getPropertyValue(`--workspace-duration-out`),Gn.out)}}var sr,cr,lr,ur,dr,fr,pr,mr,hr;function gr(){return(gr=t((()=>{Zn(),sr={XS:`xs`,S:`s`,M:`m`,L:`l`,Full:`full`},cr={Content:`content`,Full:`full`},lr=`workspace`,ur=`workspace-measure`,dr=/^(-?\d*\.?\d+)(px|rem|%|vw|vh)$/i,fr=16,pr=null,mr=null,hr=null})))()}var V;function _r(){return(_r=t((()=>{V={chevron:`_686H8G_chevron`,content:`_686H8G_content`,contentInner:`_686H8G_contentInner`,handle:`_686H8G_handle`,icon:`_686H8G_icon`,main:`_686H8G_main`,measure:`_686H8G_measure`,panel:`_686H8G_panel`,spacer:`_686H8G_spacer`,toolbar:`_686H8G_toolbar`,toolbarItems:`_686H8G_toolbarItems`,unregistered:`_686H8G_unregistered`,workspace:`_686H8G_workspace`}})))()}function vr(e,t){let n=e;for(;n!=null&&n!==document.body&&n!==document.documentElement;){let e=t===`previous`?n.previousElementSibling:n.nextElementSibling;if(e instanceof HTMLElement)return e;n=n.parentElement}return null}function yr(e,t,n,r){if(t==null)return n===`start`?Math.max(0,Math.round(e.left)):Math.max(0,Math.round(r-e.right));let i=t.getBoundingClientRect();return n===`start`?Math.max(0,Math.round(e.left-i.right)):Math.max(0,Math.round(i.left-e.right))}function br(e,t){if(t.width===0&&t.height===0)return null;let n=document.documentElement.clientWidth;return{start:yr(t,vr(e,`previous`),`start`,n),end:yr(t,vr(e,`next`),`end`,n)}}function xr(e,t,n){n.startPx!==t.start&&(n.startPx=t.start,e.style.setProperty(Hr,`${t.start}px`)),n.endPx!==t.end&&(n.endPx=t.end,e.style.setProperty(Ur,`${t.end}px`))}function Sr(){return{chain:[],hosts:[],startPx:NaN,endPx:NaN}}function Cr(e){let t=e.getBoundingClientRect().left+e.clientLeft;return{left:t,right:t+e.clientWidth}}function wr(e){let t=getComputedStyle(e).getPropertyValue(`--workspace-edge-cover`).trim();return ir(e,t===``?Gr:t,0)}function Tr(e,t){if(t.length===0)return!1;let n=e.parentElement;for(let e of t){if(n!==e)return!1;n=n.parentElement}return!0}function Er(e){delete e.dataset.workspaceClipHost,e.style.removeProperty(Wr)}function Dr(e){for(let t of e.hosts)Er(t);e.chain=[],e.hosts=[],e.startPx=NaN,e.endPx=NaN}function Or(e,t,n,r){if(r.startPx===n.start&&r.endPx===n.end&&Tr(e,r.chain))return null;let i=wr(e),a=t.left-n.start-i,o=t.right+n.end+i,s=[],c=[],l=e.parentElement;for(;l!=null&&l!==document.documentElement;){s.push(l);let e=Cr(l),t=Math.max(0,Math.round(e.left-a)),n=Math.max(0,Math.round(o-e.right));if(t===0&&n===0)break;let r=getComputedStyle(l).overflowX;(r===`hidden`||r===`clip`)&&c.push({element:l,margin:`${Math.max(t,n)}px`}),l=l.parentElement}return{chain:s,hosts:c}}function kr(e,t,n){let r=e.hosts.map(e=>e.element);for(let e of n.hosts)r.includes(e)||Er(e);for(let t of e.hosts)t.element.style.getPropertyValue(Wr)!==t.margin&&t.element.style.setProperty(Wr,t.margin),t.element.dataset.workspaceClipHost??(t.element.dataset.workspaceClipHost=``);n.chain=e.chain,n.hosts=r,n.startPx=t.start,n.endPx=t.end}function Ar(e,t,n,r,i){let[a,o]=H.useState(!0),s=H.useRef({startPx:-1,endPx:-1}),c=H.useRef(Sr()),l=H.useCallback(()=>{let a=e.current;if(a==null)return;let o=a.getBoundingClientRect();if(o.width===0&&o.height===0)return;let l=tr(a).clientWidth,u=or(a),d=br(a,o),f=d==null?null:Or(a,o,d,c.current),p=(e,t)=>ir(a,e,t,l);t.setLayout({rootWidth:Math.max(0,o.width-i),minMainWidth:p(n,0),compactBelow:r===void 0?void 0:p(r,0),resolveLength:p,durations:u}),d!=null&&(f!=null&&kr(f,d,c.current),xr(a,d,s.current))},[e,t,n,r,i]),u=H.useRef(0),d=H.useCallback(()=>{let t=e.current;t!=null&&(l(),t.dataset.resizing!==`true`&&(t.dataset.resizing=`true`),cancelAnimationFrame(u.current),u.current=requestAnimationFrame(()=>{u.current=requestAnimationFrame(()=>{delete t.dataset.resizing})}))},[e,l]);return F(l,[l]),x(e,d),H.useEffect(()=>()=>{cancelAnimationFrame(u.current),Dr(c.current)},[]),H.useEffect(()=>{let e=requestAnimationFrame(()=>{e=requestAnimationFrame(()=>o(!1))});return()=>cancelAnimationFrame(e)},[]),a}function jr(e,t){let n=H.useCallback(n=>e.subscribeSide(t,n),[e,t]),r=H.useCallback(()=>e.getSide(t).some(e=>e.renderedMode===B.Inline),[e,t]);return H.useSyncExternalStore(n,r,()=>!1)}function Mr(e,t){let n=H.useCallback(n=>e.subscribeSide(t,n),[e,t]),r=H.useCallback(()=>e.getSideIds(t).length,[e,t]);return H.useSyncExternalStore(n,r,()=>null)}function Nr(e){let t=H.useCallback(t=>{let n=e.subscribeSide(z.Left,t),r=e.subscribeSide(z.Right,t);return()=>{n(),r()}},[e]),n=H.useCallback(()=>JSON.stringify([z.Left,z.Right].flatMap(t=>e.getSide(t).map(e=>[e.id,e.renderedMode===B.Inline]))),[e]);return H.useSyncExternalStore(t,n,()=>`[]`)}function Pr(e){let t=[];for(let n of e.children)if(n.getAttribute(`data-slot`)===`workspace-sidebar`)for(let e of n.getAnimations?.()??[])`transitionProperty`in e&&e.transitionProperty===`width`&&e.playState!==`finished`&&e.playState!==`idle`&&t.push(e);return t}function Fr(e,t){let n=Nr(t),r=H.useRef(n),i=H.useRef(0),a=H.useRef(0);F(()=>{let t=new Map(JSON.parse(r.current));r.current=n;let o=JSON.parse(n).some(([e,n])=>t.has(e)&&t.get(e)!==n),s=e.current;if(!o||s==null)return;let c=++i.current,l=()=>{if(c!==i.current)return;let e=Pr(s);e.length===0?Cn(s,!1):Promise.allSettled(e.map(e=>e.finished)).then(l)};Cn(s,!0),cancelAnimationFrame(a.current),a.current=requestAnimationFrame(()=>{a.current=requestAnimationFrame(l)})},[e,n]),H.useEffect(()=>()=>{i.current++,cancelAnimationFrame(a.current)},[])}function Ir({className:e,contentWidth:t=sr.Full,toolbarWidth:n=cr.Content,minMainWidth:r=Br,compactBelow:i,floatingBehavior:a=Wn.Replace,style:o,ref:s,children:c,...l}){let[u]=H.useState(()=>zn(a));F(()=>{u.setFloatingBehavior(a)},[u,a]);let f=H.useRef(null),p=P(f,s),[m,h]=H.useState(0),g=Ar(f,u,r,i,m);Fr(f,u);let _=Mr(u,z.Left),v=_??0,y=Mr(u,z.Right)??0,b=v>1||y>1;F(()=>{let e=f.current;if(!b||!e)return;let t=new MutationObserver(t=>{for(let n of t)for(let t of n.removedNodes)if(t.parentNode===e&&t.nodeType===1&&t.getAttribute(`data-slot`)===`workspace-sidebar`){u.syncDocumentOrder();return}});return t.observe(e,{childList:!0}),()=>t.disconnect()},[u,b]);let x=H.useSyncExternalStore(u.subscribeCompact,u.getCompact,()=>!1),S=jr(u,z.Left),C=jr(u,z.Right),w=[v&&`repeat(${v}, auto)`,S?`0px`:`var(--workspace-gutter-inline-start, var(--workspace-gutter))`,`minmax(0, 1fr)`,C?`0px`:`var(--workspace-gutter-inline-end, var(--workspace-gutter))`,y&&`repeat(${y}, auto)`,`var(--workspace-scrollbar-width)`].filter(Boolean).join(` `);return(0,zr.jsx)(Xn.Provider,{value:u,children:(0,zr.jsx)(Vr.Provider,{value:h,children:(0,zr.jsxs)(`div`,{ref:p,"data-slot":`workspace`,"data-content-width":t,"data-toolbar-width":n,"data-compact":x||void 0,"data-docked-left":S||void 0,"data-docked-right":C||void 0,"data-settling":g||void 0,className:d(V.workspace,_===null&&V.unregistered,`relative isolate h-full min-h-0 w-full min-w-0`,`overflow-clip`,`[--workspace-gutter:var(--spacing-xs)]`,`[--workspace-edge-cover:calc(var(--spacing-xs)_+_var(--radius-lg))]`,`[--workspace-toolbar-height:calc(var(--spacing-2xl)_+_var(--spacing-md)_*_2)]`,`[--workspace-duration:320ms]`,`[--workspace-duration-out:480ms]`,`[--workspace-easing:cubic-bezier(0.16,1,0.3,1)]`,e),style:{...o,gridTemplateColumns:w,"--workspace-main-column":v+1,"--workspace-scrollbar-width":`${m}px`},...l,children:[c,(0,zr.jsx)(`div`,{"data-slot":`workspace-measure`,"aria-hidden":`true`,className:V.measure})]})})})}function Lr({className:e,...t}){return(0,zr.jsx)(`div`,{"data-slot":`workspace-main`,className:d(V.main,e),...t})}function Rr({className:e,children:t,scrollKey:n,ref:r,...a}){let o=H.useContext(Vr),s=H.useRef(null),c=P(s,r),l=H.useRef(n),u=H.useRef(0),f=H.useRef(void 0),p=H.useCallback(e=>{let t=s.current;if(t==null)return;let n=e?.borderBoxSize?.[0],r=e?.contentBoxSize?.[0],i=n&&r?n.inlineSize-r.inlineSize:void 0;if(i!==void 0&&i===f.current)return;f.current=i;let a=0;if(i!==0&&(a=t.offsetWidth-t.clientWidth,a>0)){let e=parseFloat(getComputedStyle(t).borderInlineStartWidth)||0;a=Math.max(0,a-e)}a!==u.current&&(u.current=a,o(a))},[o]);return F(()=>{p()},[p,e,a.style]),F(()=>()=>{u.current!==0&&(u.current=0,o(0))},[o]),x(s,p),F(()=>{if(Object.is(l.current,n))return;l.current=n;let e=s.current;n!==void 0&&e!=null&&(e.scrollTop=0)},[n]),(0,zr.jsx)(`div`,{ref:c,"data-slot":`workspace-content`,className:d(V.content,i,e),...a,children:(0,zr.jsx)(`div`,{"data-slot":`workspace-content-inner`,className:V.contentInner,children:t})})}var H,zr,Br,Vr,Hr,Ur,Wr,Gr;function Kr(){return(Kr=t((()=>{H=e(r(),1),Vt(),En(),s(),S(),l(),he(),gr(),Zn(),_r(),zr=n(),Br=`24rem`,Vr=H.createContext(()=>{}),Hr=`--workspace-edge-gap-inline-start`,Ur=`--workspace-edge-gap-inline-end`,Wr=`--workspace-host-clip-margin`,Gr=`calc(var(--spacing-xs, 0.5rem) + var(--radius-lg, 0.75rem))`})))()}function qr({open:e,side:t,className:n}){return(0,Jr.jsxs)(`span`,{"aria-hidden":`true`,"data-flipped":t===z.Right,className:d(`icon-slot`,V.icon,n),children:[(0,Jr.jsx)(`svg`,{viewBox:Yr,xmlns:`http://www.w3.org/2000/svg`,fill:`currentColor`,focusable:`false`,className:`size-full`,children:(0,Jr.jsx)(`path`,{d:Xr})}),(0,Jr.jsx)(`svg`,{viewBox:Qr,xmlns:`http://www.w3.org/2000/svg`,fill:`currentColor`,focusable:`false`,"data-open":e,className:d(`size-full`,V.chevron),children:(0,Jr.jsx)(`path`,{d:Zr})})]})}var Jr,Yr,Xr,Zr,Qr;function $r(){return($r=t((()=>{l(),Zn(),_r(),Jr=n(),Yr=`0 0 576 512`,Xr=`M520 128c0-39.8-32.2-72-72-72l-264 0 0 400 264 0c39.8 0 72-32.2 72-72l0-256zM56 384c0 39.8 32.2 72 72 72l8 0 0-400-8 0c-39.8 0-72 32.2-72 72l0 256zm512 0c0 66.3-53.7 120-120 120l-320 0C61.7 504 8 450.3 8 384L8 128C8 61.7 61.7 8 128 8L448 8c66.3 0 120 53.7 120 120l0 256z`,Zr=`M368.6 157.6c10.2-8.5 25.3-7.1 33.8 3.1s7.1 25.3-3.1 33.8l-73.9 61.6 73.9 61.6c10.2 8.5 11.5 23.6 3.1 33.8s-23.6 11.5-33.8 3.1l-81.2-67.7c-19.2-16-19.2-45.4 0-61.4l81.2-67.7z`,Qr=`52.5 0 576 512`})))()}var ei;function ti(){return(ti=t((()=>{ei={menu:`_IIqOW_menu`}})))()}function ni(){let e=U.useContext(Ti);if(e===null)throw Error(`WorkspaceSidebar subcomponents must be used within <WorkspaceSidebar>`);return e}function ri(e,t,n){return Math.min(Math.max(e,t),n)}function ii(e,t,n,r){return e.resolveLength(n,r)??ir(t,n,r)}function ai(e,t,n,r){let i=ii(e,t,n,NaN);return Number.isFinite(i)?i:r.offsetWidth}function oi({id:e,side:t,title:n,width:r,minWidth:i,maxWidth:a}){let o=Bn(),s=U.useRef(null),l=U.useRef(null);F(()=>()=>l.current?.(),[o,e,t]);let u=U.useCallback(()=>{let t=s.current?.closest(`[data-slot="workspace-sidebar"]`);if(t==null)return null;let n=t.closest(`[data-slot="workspace"]`)??t,c=ii(o,n,i,0),l=o.getDockRoom(e);return{spacer:t,root:n,min:c,max:Math.max(c,Math.min(ii(o,n,a,2**53-1),l)),current:ai(o,n,r,t)}},[o,e,i,a,r]),f=U.useCallback((e,t,n)=>{let r=s.current;r!=null&&(r.setAttribute(`aria-valuenow`,String(Math.round(e))),r.setAttribute(`aria-valuemin`,String(Math.round(t))),r.setAttribute(`aria-valuemax`,String(Math.round(n))))},[]);F(()=>{let e=u();e!=null&&f(e.current,e.min,e.max)},[u,f]);function p(n){if(n.button!==0||l.current)return;let r=o.getWidthVariable(e);if(!r)return;let i=s.current,a=u();if(i==null||a==null||a.root.dataset.sidebarDragging)return;let{root:c,min:d,max:p}=a,{pointerId:m}=n,h=i.ownerDocument.defaultView??window,g=[...c.querySelectorAll(`:scope > [data-slot="workspace-sidebar"][data-side="${t}"]`)],_=n.clientX,v=a.current,y=Math.round(v);n.preventDefault(),c.dataset.sidebarDragging=`true`,i.dataset.dragging=`true`;let b=e=>{if(e.pointerId!==m)return;let n=t===z.Left?e.clientX-_:_-e.clientX,a=Math.round(ri(v+n,d,p));if(a!==y){y=a;for(let e of g)e.style.setProperty(r,`${a}px`);i.setAttribute(`aria-valuenow`,String(a))}},x=()=>{if(l.current===x){l.current=null,h.removeEventListener(`pointermove`,b),h.removeEventListener(`pointerup`,S),h.removeEventListener(`pointercancel`,S);for(let e of g)e.style.removeProperty(r);delete c.dataset.sidebarDragging,delete i.dataset.dragging,i.hasPointerCapture?.(m)&&i.releasePointerCapture(m)}},S=t=>{if(t.pointerId===m)try{y!==Math.round(v)&&(0,vi.flushSync)(()=>o.setWidth(e,`${y}px`))}finally{x()}};l.current=x,f(v,d,p),h.addEventListener(`pointermove`,b),h.addEventListener(`pointerup`,S),h.addEventListener(`pointercancel`,S);try{i.setPointerCapture(m)}catch{}}function m(n){let{key:r}=n;if(r!==`ArrowLeft`&&r!==`ArrowRight`&&r!==`Home`&&r!==`End`)return;let i=u();if(!i)return;n.preventDefault();let{min:a,max:s,current:c}=i,l=c+(r===(t===z.Left?`ArrowRight`:`ArrowLeft`)?Ci:-16);r===`Home`&&(l=a),r===`End`&&(l=s);let d=Math.round(ri(l,a,s));d!==Math.round(c)&&(o.setWidth(e,`${d}px`),f(d,a,s))}return(0,W.jsx)(`div`,{ref:s,"data-slot":`workspace-sidebar-resize`,"data-side":t,role:`separator`,tabIndex:0,"aria-orientation":`vertical`,"aria-label":`Resize ${n}`,className:d(V.handle,c,`group/workspace-resize flex items-center justify-center`),onPointerDown:p,onKeyDown:m,children:(0,W.jsx)(`div`,{"data-slot":`workspace-sidebar-resize-grip`,className:d(`z-10 flex h-6 w-2 items-center justify-center rounded-full`,`border border-border-bold bg-card shadow-sm`,`scale-95 opacity-0 transition-all duration-400`,`group-hover/workspace-resize:scale-100 group-hover/workspace-resize:opacity-100`,`group-hover/workspace-resize:border-border-hover`,`group-focus-visible/workspace-resize:scale-100`,`group-focus-visible/workspace-resize:opacity-100`,`group-data-[dragging=true]/workspace-resize:scale-100`,`group-data-[dragging=true]/workspace-resize:opacity-100`,`group-data-[dragging=true]/workspace-resize:border-border-active`,`motion-reduce:transition-none`),children:(0,W.jsx)(`span`,{className:`bg-muted-foreground/60 h-2.5 w-px rounded-full`})})})}function si({id:e,side:t=z.Left,title:n,triggerTooltip:r,floatingMenuLabel:i,triggerIcon:a,mode:s,defaultMode:c=B.Inline,onModeChange:l,width:u=bi,minWidth:f=xi,maxWidth:p=Si,onWidthChange:m,resizable:h=!0,surface:g=yi.Card,keepMounted:_=!0,dismissOnOutsidePointerDown:v=!0,dismissOnMenuItemClick:y=!0,order:b,className:x,children:S,onClick:C,onKeyDown:w,onPointerDownCapture:T,onFocusCapture:ee,...te}){let E=Bn(),D=U.useId(),O=i?.trim()?i:void 0,ne=U.useRef(null),k=U.useRef(null),re=U.useRef(null),ie=U.useRef({onModeChange:l,onWidthChange:m});ie.current={onModeChange:l,onWidthChange:m};let ae=U.useCallback(e=>ie.current.onModeChange?.(e),[]),oe=U.useCallback(e=>ie.current.onWidthChange?.(e),[]),A=g===yi.Card?`var(--workspace-gutter)`:`0px`,j=U.useRef(!1);F(()=>()=>{j.current=!1,re.current=null,E.unregister(e)},[E,e]),F(()=>{let i={id:e,side:t,title:n,panelId:D,floatingMenuLabel:O,triggerTooltip:r,width:u,minWidth:f,order:b,mode:s,element:ne.current,onModeChange:ae,onWidthChange:oe};j.current?E.sync(i):(E.register({...i,defaultMode:c}),j.current=!0)},[E,e,t,n,D,O,r,u,f,b,s,c,ae,oe]),F(()=>{E.setTriggerIcon(e,a)},[E,e,a]),F(()=>()=>E.setTriggerIcon(e,void 0),[E,e]);let M=Vn(e),N=M?.mode??s??c,se=M?.renderedMode??N,ce=M?.renderedWidth??u,le=M?.dockable??!0,ue=M?.offset??`0px`,de=M?.atEdge??!0,fe=M?.depth??0,pe=E.getWidthVariable(e),me=se===B.Collapsed,P=se===B.Floating,he=P?E.getMenuTrigger(e):null,ge=li(k,he,t,e,E,v),_e=(M?.hidden??me)||P&&he===null,ve=me&&!_e&&N!==B.Collapsed,ye=di(me,E),be=fi(se===B.Inline,E),xe=_||!_e,Se=hi(ue,me),Ce=hi(de,me),we=_e||ve?ue:Se,Te=_e||ve?de:Ce;ci(k,he?.id,E,e),F(()=>{let t=re.current;t&&N!==B.Inline&&(re.current=null,N===B.Collapsed&&queueMicrotask(()=>{E.getSidebar(e)?.mode===B.Collapsed&&gi(t,E.getMenuTrigger(e))}))},[N,E,e]);let Ee=U.useMemo(()=>({id:e,side:t,title:n,menuOpen:P,collapseFrom:re}),[e,t,n,P]);return(0,W.jsx)(Ti.Provider,{value:Ee,children:(0,W.jsxs)(`div`,{ref:ne,"data-slot":`workspace-sidebar`,"data-side":t,"data-mode":se,"data-dockable":le,className:V.spacer,style:{"--workspace-sidebar-width":pe?`var(${pe}, ${ce})`:ce,"--workspace-sidebar-order":b,"--workspace-sidebar-offset":we,"--workspace-sidebar-inset":A,"--workspace-sidebar-depth":fe},children:[(0,W.jsx)(`aside`,{ref:k,id:D,role:P?`dialog`:void 0,"data-slot":`workspace-sidebar-panel`,"data-surface":`card`,"data-side":t,"data-mode":se,"data-hidden":_e?`true`:void 0,"data-clipping":ye?`true`:void 0,"data-dockable":le,"data-at-edge":Te,"data-variant":g,"aria-label":P?O??n:n,inert:_e,"aria-hidden":P&&he===null?!0:void 0,tabIndex:-1,onFocusCapture:P?e=>{ge(e.nativeEvent),ee?.(e)}:ee,onPointerDownCapture:P?e=>{ge(e.nativeEvent),T?.(e)}:T,onClick:t=>{C?.(t),P&&ui(t.currentTarget,t.target)&&E.collapse(e)},onKeyDown:t=>{P&&t.key===`Escape`&&!t.defaultPrevented&&t.currentTarget.contains(t.target)&&(t.preventDefault(),t.stopPropagation(),E.collapse(e)),w?.(t)},className:d(P?ei.menu:V.panel,`gap-2xs overflow-hidden bg-card text-card-foreground outline-none`,P?[o,`py-sm`]:[`pt-xs pb-sm`,`data-[variant=card]:rounded-lg data-[variant=card]:border data-[variant=card]:border-border-subtle`,`data-[variant=plain]:border-border-subtle`,`data-[variant=plain]:data-[side=left]:border-e data-[variant=plain]:data-[side=right]:border-s`],x),...te,"data-workspace-menu-dismiss":y?`true`:`false`,children:xe&&S}),h&&be&&(0,W.jsx)(oi,{id:e,side:t,title:n,width:ce,minWidth:f,maxWidth:p})]})})}function ci(e,t,n,r){U.useEffect(()=>{let i=e.current,a=t&&n.getMenuTrigger(r);if(!a||!i)return;let o=i.ownerDocument,s=o.activeElement,c=s instanceof HTMLElement&&s!==o.body&&!i.contains(s)?s:a,l=requestAnimationFrame(()=>{let e=o.activeElement;i.contains(e)||e!==s&&e!==o.body||i.focus({preventScroll:!0})});return()=>{if(cancelAnimationFrame(l),i.isConnected&&!i.inert&&i.dataset.mode!==B.Collapsed)return;let e=c.isConnected?c:n.getMenuTrigger(r);if(!e?.isConnected)return;let t=o.activeElement;(i.contains(t)||t===o.body)&&e.focus({preventScroll:!0})}},[e,t,n,r])}function li(e,t,n,r,i,a){let o=U.useRef(null);return F(()=>{let s=e.current,c=t?.closest(`[data-slot="workspace-sidebar-trigger"]`),l=s?.closest(`[data-slot="workspace"]`);if(!t||!s||!c||!l)return;o.current=l;let u=l.ownerDocument.defaultView,d,f=ke(c,l,()=>{if(!c.isConnected)return;let e=l.getBoundingClientRect(),t=c.getBoundingClientRect(),r=n===z.Left?t.left-e.left:e.right-t.right,i=u?.visualViewport,a=i?.offsetTop??0,o=a+(i?.height??u?.innerHeight??e.height),f=Math.min(e.bottom,o)-t.bottom,p=t.top-Math.max(e.top,a),m=!1;if(f<p){if(d===void 0){let e=getComputedStyle(s);d=ir(l,e.getPropertyValue(`--menu-gap`),0)+ir(l,e.getPropertyValue(`--menu-gutter`),0)}let e=s.querySelector(`:scope > [data-slot="workspace-sidebar-content"]`),n=s.scrollHeight-(e?.clientHeight??0)+Math.min(e?.scrollHeight??0,t.height);m=f<d+n}s.toggleAttribute(`data-menu-above`,m);let h=m?e.bottom-t.top:t.bottom-e.top;s.style.setProperty(`--menu-available-height`,`${Math.max(0,m?p:f)}px`),s.style.setProperty(`--menu-anchor-inset`,`${r}px`),s.style.setProperty(`--menu-anchor-distance`,`${Math.max(0,h)}px`)}),p=e=>{let t=e.target;!(t instanceof Node)||c.contains(t)||s.contains(t)||Ei.get(e)?.has(l)||(t instanceof Element?t.closest(`[data-slot="workspace-sidebar-trigger"], [data-slot="workspace-sidebar-panel"], [data-slot="workspace-sidebar-resize"]`):null)?.closest(`[data-slot="workspace"]`)!==l&&(t instanceof Element&&t.closest(`button`)?.getAttribute(`aria-controls`)===s.id||i.collapse(r))};return a&&(document.addEventListener(`pointerdown`,p),document.addEventListener(`focusin`,p)),()=>{f(),o.current=null,document.removeEventListener(`pointerdown`,p),document.removeEventListener(`focusin`,p),s.style.removeProperty(`--menu-available-height`),s.style.removeProperty(`--menu-anchor-inset`),s.style.removeProperty(`--menu-anchor-distance`),s.removeAttribute(`data-menu-above`)}},[e,t,n,r,i,a]),e=>{let t=o.current;if(!t)return;let n=Ei.get(e);n?n.add(t):Ei.set(e,new Set([t]))}}function ui(e,t){if(!(t instanceof Element)||!e.contains(t))return!1;let n=t.closest(Di);if(n==null||n.matches(Oi)||e.contains(n.closest(`[data-slot="workspace"]`)))return!1;let r=n;for(;r!=null&&e.contains(r);){let t=r.getAttribute(Ai);if(t===`true`||t===``)return!0;if(t===`false`)return!1;let n=r.getAttribute(ki);if(n!=null&&n!==`false`)return!1;if(r===e)break;r=r.parentElement}return!0}function di(e,t){let[n,r]=U.useState(e),i=U.useRef(e);return i.current=e||n,U.useEffect(()=>{if(e){r(!0);return}if(!i.current)return;let n=window.setTimeout(()=>r(!1),In(t.getDurations().base));return()=>window.clearTimeout(n)},[e,t]),e||n}function fi(e,t){let[n,r]=U.useState(e);return U.useEffect(()=>{if(!e){r(!1);return}if(n)return;let i=window.setTimeout(()=>r(!0),In(t.getDurations().base));return()=>window.clearTimeout(i)},[e,t,n]),e&&n}function pi({className:e,children:t,action:n,showModeButton:r=!0,...i}){let a=U.useContext(Ti)?.menuOpen;return(0,W.jsx)(Lt,{"data-slot":`workspace-sidebar-header`,className:d(`shrink-0 px-sm`,e,a&&`hidden`),hidden:a||void 0,action:(0,W.jsxs)(W.Fragment,{children:[n,r&&(0,W.jsx)(mi,{})]}),...i,children:t})}function mi({className:e,onClick:t,...n}){let{id:r,side:i,title:a,menuOpen:o,collapseFrom:s}=ni(),c=Bn();return(0,W.jsx)(y,{variant:`ghost`,size:`icon-sm`,"data-workspace-collapse":``,"aria-label":`Collapse ${a}`,className:d(`shrink-0`,wi,e,o&&`hidden`),hidden:o||void 0,iconPrimary:(0,W.jsx)(qr,{open:!0,side:i}),onClick:e=>{s.current=e.currentTarget,c.collapse(r),t?.(e)},...n})}function hi(e,t){let[n,r]=U.useState(e);return U.useEffect(()=>{t||r(e)},[t,e]),t?n:e}function gi(e,t){let n=e.ownerDocument.activeElement;!t||n&&n!==e.ownerDocument.body&&n!==e||t.closest(`[data-slot="workspace-sidebar-trigger"]`)?.querySelector(`[data-workspace-expand]`)?.focus({preventScroll:!0})}function _i({className:e,...t}){return(0,W.jsx)(`div`,{"data-slot":`workspace-sidebar-content`,className:d(`min-h-0 flex-1 overflow-auto px-sm`,i,e),...t})}var U,vi,W,yi,bi,xi,Si,Ci,wi,Ti,Ei,Di,Oi,ki,Ai;function ji(){return(ji=t((()=>{Oe(),U=e(r(),1),vi=ue(),_(),zt(),Vt(),s(),l(),$r(),gr(),Zn(),ti(),_r(),W=n(),yi={Card:`card`,Plain:`plain`},bi=`18rem`,xi=`14rem`,Si=`28rem`,Ci=16,wi=`size-7`,Ti=U.createContext(null),Ei=new WeakMap,Di=`[data-slot="menu-item"]`,Oi=`:disabled, [aria-disabled="true"], [data-disabled]`,ki=`data-workspace-keep-open`,Ai=`data-workspace-menu-dismiss`})))()}function Mi({id:e,alwaysVisible:t=!1,size:n=`icon-sm`,tooltip:r,icon:i,className:a,ref:o,onClick:s,onKeyDown:c,...l}){let u=Bn(),f=Vn(e),p=Ni.useId(),m=f?.panelId,h=Ni.useRef(null),g=Ni.useCallback(t=>{if(!t||!m)return;h.current=t;let n=u.registerMenuTrigger(e,t);return()=>{h.current===t&&(h.current=null),n()}},[u,e,m]),_=f?.mode===B.Inline,v=!!f?.floatingMenuLabel&&!_,b=P(o,v?void 0:g),x=Un(e),S=Ni.useCallback(t=>{if(t)return()=>{t.contains(document.activeElement)&&queueMicrotask(()=>{if(t.isConnected)return;let n=u.getSidebar(e);if(n?.mode!==B.Inline||!n.panelId||document.activeElement!==document.body)return;let r=document.getElementById(n.panelId);r&&(Array.from(r.querySelectorAll(`[data-workspace-collapse]:not(:disabled)`)).find(e=>e.closest(`[data-slot="workspace-sidebar-panel"]`)===r)??r).focus({preventScroll:!0})})}},[u,e]);if(f==null)return null;let{mode:C,side:w,title:T,triggerTooltip:ee,floatingMenuLabel:te,floatingMenuTriggerId:E}=f;if(!t&&_)return null;let D=C===B.Floating&&E===p,O=!_&&!f.dockable,ne=_||O&&D,k=O?`${D?`Close`:`Open`} ${T} menu`:`${_?`Collapse`:`Expand`} ${T}`,re=r??ee,ie=t=>{t.key===`Escape`&&!t.defaultPrevented&&D&&(t.preventDefault(),u.collapse(e))},ae=v?(0,Pi.jsx)(N,{icon:de,flip:w===z.Right?`horizontal`:void 0}):(0,Pi.jsx)(qr,{open:ne,side:w}),oe=(0,Pi.jsx)(y,{id:v?void 0:p,ref:b,variant:`outline`,size:n,"aria-label":k,"aria-expanded":ne,"aria-haspopup":O?`dialog`:void 0,"aria-controls":m,"data-workspace-expand":``,className:d(`shrink-0`,`aria-expanded:text-foreground-selected aria-expanded:hover:text-foreground-selected`,a),iconPrimary:i??x??ae,onClick:t=>{O?u.toggleFloatingMenu(e,h.current??t.currentTarget):_?u.collapse(e):u.expand(e),s?.(t)},onKeyDown:e=>{c?.(e),ie(e)},...l}),A=re==null?oe:(0,Pi.jsxs)(De,{children:[(0,Pi.jsx)(Te,{delay:0,render:oe}),(0,Pi.jsx)(Ee,{children:re})]});if(!te)return(0,Pi.jsx)(`span`,{ref:S,"data-slot":`workspace-sidebar-trigger`,"data-sidebar":e,className:`inline-flex shrink-0`,children:A});let j=v&&(0,Pi.jsx)(cn,{id:p,ref:g,variant:`outline`,size:Fi[n],label:te,caret:!0,"aria-haspopup":`dialog`,"aria-controls":m,"aria-expanded":D,disabled:l.disabled,onClick:t=>u.toggleFloatingMenu(e,t.currentTarget),onKeyDown:ie});return(0,Pi.jsxs)(Ke,{ref:S,"data-slot":`workspace-sidebar-trigger`,"data-sidebar":e,"aria-label":T,className:`max-w-full shrink-0`,children:[w===z.Left?A:j,w===z.Left?j:A]})}var Ni,Pi,Fi;function Ii(){return(Ii=t((()=>{k(),Ni=e(r(),1),Ge(),_(),dn(),we(),l(),me(),he(),$r(),Zn(),Pi=n(),Fi={"icon-xs":`xs`,"icon-sm":`sm`,"icon-md":`md`}})))()}function Li(){return qi.useSyncExternalStore(Ji,Yi,Xi)}function Ri(e){return e==null||typeof e==`boolean`||e===``?!1:Array.isArray(e)?e.some(Ri):!qi.isValidElement(e)||e.type!==qi.Fragment||Ri(e.props.children)}function zi(e){return e===Re||e===Be||e===He||e===Gi||e===Ki}function Bi(e){let t=!1,n=!1;return qi.Children.forEach(e,e=>{if(Ri(e)){if(qi.isValidElement(e)){let r=e.type.toolbarSlot;if(r!=null){if(zi(e.type)&&!Ri(e.props.children))return;t=!0,r===ze.Center&&(n=!0);return}}t=!0}}),{populated:t,centered:n}}function Vi(e){let t=e?.parentElement;if(!e||!t)return;let n=new MutationObserver(t=>{t.some(t=>t.target===e)&&i(),a()}),r=[],i=()=>{n.disconnect(),n.observe(e,{childList:!0}),r=Array.from(e.children,e=>{let t=e.firstElementChild?.hasAttribute(`data-workspace-toolbar-items`)?e.firstElementChild:e;return n.observe(t,{childList:!0}),{slot:e,items:t}})},a=()=>{let n=!1,i=!1;for(let{slot:e,items:t}of r){let r=t.matches(`:empty`);e.toggleAttribute(`data-workspace-slot-empty`,r),!r&&e.getAttribute(`data-slot`)!==`toolbar-side-spacer`&&(n=!0,i||=e.getAttribute(`data-slot`)===`toolbar-center`)}t.toggleAttribute(`data-workspace-toolbar-populated`,n),t.toggleAttribute(`data-workspace-toolbar-empty`,!n),e.toggleAttribute(`data-workspace-toolbar-center`,i)};return i(),a(),()=>n.disconnect()}function Hi({className:e,children:t,opaque:n=!1,...r}){let i=Li()?Bi(t):null;return(0,G.jsx)(Pe,{side:Ne.Bottom,sticky:!1,"data-slot":`workspace-toolbar`,"data-opaque":n||void 0,"data-workspace-toolbar-ssr-populated":i?.populated?``:void 0,"data-workspace-toolbar-ssr-empty":i&&!i.populated?``:void 0,className:d(V.toolbar,`cabbage-workspace-toolbar-entrance-host h-(--workspace-toolbar-height) shrink-0 pt-(--toolbar-inset-block-start)`,e),...r,children:(0,G.jsx)(We,{ref:Vi,"data-workspace-toolbar-ssr-center":i?.centered?``:void 0,className:`gap-sm`,children:t})})}function Ui({id:e}){let t=Vn(e);return(0,G.jsx)($t,{show:t!=null&&t.mode!==B.Inline,children:(0,G.jsx)(Mi,{id:e})})}function Wi({side:e}){let t=Hn(e);return t.length===0?null:(0,G.jsx)(G.Fragment,{children:t.map(e=>(0,G.jsx)(Ui,{id:e},e))})}function Gi({className:e,children:t,autoTriggers:n=!0,...r}){let i=Li();return(0,G.jsx)(Re,{"data-slot":`workspace-toolbar-start`,"data-workspace-slot-ssr-empty":i&&!Ri(t)?``:void 0,className:d(V.toolbarSlot,e),...r,children:(0,G.jsxs)(`div`,{className:V.toolbarItems,"data-workspace-toolbar-items":``,children:[n&&(0,G.jsx)(Wi,{side:z.Left}),t]})})}function Ki({className:e,children:t,autoTriggers:n=!0,...r}){let i=Li();return(0,G.jsx)(He,{"data-slot":`workspace-toolbar-end`,"data-workspace-slot-ssr-empty":i&&!Ri(t)?``:void 0,className:d(V.toolbarSlot,`ms-auto flex-none`,e),...r,children:(0,G.jsxs)(`div`,{className:V.toolbarItems,"data-workspace-toolbar-items":``,children:[t,n&&(0,G.jsx)(Wi,{side:z.Right})]})})}var qi,G,Ji,Yi,Xi;function Zi(){return(Zi=t((()=>{qi=e(r(),1),je(),Ve(),sn(),l(),Zn(),Ii(),_r(),G=n(),Ji=()=>()=>{},Yi=()=>!1,Xi=()=>!0,Gi.toolbarSlot=ze.Start,Ki.toolbarSlot=ze.End})))()}var Qi,$i;function ea(){return(ea=t((()=>{Qi=`5.5.0`,$i=`5.4.2`})))()}var ta,na,ra,ia,aa;function oa(){return(oa=t((()=>{ta=`_body_jh3hm_1`,na=`_versionRow_jh3hm_7`,ra=`_versionLabel_jh3hm_18`,ia=`_versionValue_jh3hm_23`,aa={body:ta,versionRow:na,versionLabel:ra,versionValue:ia}})))()}function sa({open:e,onOpenChange:t}){let n=qe();return(0,K.jsx)(Ie,{open:e,onOpenChange:t,children:(0,K.jsxs)(Ot,{children:[(0,K.jsxs)(Fe,{children:[(0,K.jsx)(Me,{children:n(`common.about`)}),(0,K.jsx)(Ae,{children:n(`about.description`)})]}),(0,K.jsxs)(`div`,{className:aa.body,children:[(0,K.jsxs)(`div`,{className:aa.versionRow,children:[(0,K.jsx)(`span`,{className:aa.versionLabel,children:n(`about.toolkitVersion`)}),(0,K.jsxs)(`span`,{className:aa.versionValue,children:[`v`,Qi]})]}),(0,K.jsxs)(`div`,{className:aa.versionRow,children:[(0,K.jsx)(`span`,{className:aa.versionLabel,children:n(`about.designSystemVersion`)}),(0,K.jsxs)(`span`,{className:aa.versionValue,children:[`v`,$i]})]})]})]})})}var K;function ca(){return(ca=t((()=>{Le(),Je(),ea(),Dt(),oa(),K=n()})))()}function la(e){return e===void 0||Array.isArray(e)&&e.every(e=>typeof e==`string`)}function ua(e){let t=e?.key??`HaloNav_v1`,n=e?.storeName??`main`,r=e?.defaults,i=(0,da.useMemo)(()=>({...fa,...r}),[r]),a=kt(t,i,{storeName:n,sync:!0});return(0,da.useMemo)(()=>{let{isSidebarExpanded:e,showItemLabels:t,sidebarItemOrder:n,narrowBarItemIds:r}=a.preferences,o=la(n),s=la(r);return typeof e==`boolean`&&typeof t==`boolean`&&o&&s?a:{...a,preferences:{isSidebarExpanded:typeof e==`boolean`?e:i.isSidebarExpanded,showItemLabels:typeof t==`boolean`?t:i.showItemLabels,sidebarItemOrder:o?n:i.sidebarItemOrder,narrowBarItemIds:s?r:i.narrowBarItemIds}}},[a,i])}var da,fa;function pa(){return(pa=t((()=>{da=r(),At(),Ze(),fa={isSidebarExpanded:!0,showItemLabels:!0,sidebarItemOrder:void 0,narrowBarItemIds:void 0}})))()}var ma;function ha(){return(ha=t((()=>{ma=`data:image/svg+xml,%3csvg%20viewBox='0%200%2032%2032'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M22.5506%2010.403C21.6026%2011.2515%2020.6662%2012.0896%2019.7501%2012.9095C19.3391%2012.5395%2018.9581%2012.1512%2018.5326%2011.8214C16.6656%2010.3744%2013.692%2010.3378%2011.7969%2012.1207C10.545%2013.2985%2010.037%2014.7782%2010.0346%2016.4618C10.0328%2017.6885%2010.3453%2018.8386%2011.0643%2019.837C12.1192%2021.3017%2013.5617%2022.0413%2015.3595%2022.0319C17.0057%2022.0234%2018.3619%2021.3556%2019.4624%2020.1331C19.533%2020.0547%2019.6039%2019.9766%2019.6758%2019.8995C19.6855%2019.8891%2019.7017%2019.8849%2019.7321%2019.8688C20.6672%2020.7056%2021.6071%2021.5469%2022.5465%2022.3877C20.2923%2025.1462%2016.63%2026.5057%2012.6748%2025.4201C8.7119%2024.3325%206.28896%2020.789%206.0258%2017.1188C5.70917%2012.703%208.33764%208.79509%2012.2347%207.50951C15.9718%206.27668%2019.977%207.29633%2022.5506%2010.403Z'/%3e%3cpath%20d='M26.0515%2021.5276C26.0515%2022.8338%2026.0515%2024.1373%2026.0515%2025.4422H29.9999V21.5276C28.6833%2021.5276%2027.3673%2021.5276%2026.0515%2021.5276Z'%20/%3e%3c/svg%3e`})))()}var ga;function _a(){return(_a=t((()=>{r(),ga=`https://status.gocrisp.com/embed/script.js`})))()}var va,ya,ba,xa,Sa,Ca,wa,Ta,Ea,Da;function Oa(){return(Oa=t((()=>{va=`_frame_8r0ly_7`,ya=`_liveHost_8r0ly_26`,ba=`_icon_8r0ly_47`,xa=`_content_8r0ly_54`,Sa=`_title_8r0ly_63`,Ca=`_context_8r0ly_77`,wa=`_link_8r0ly_83`,Ta=`_close_8r0ly_88`,Ea=`_closeButton_8r0ly_95`,Da={frame:va,liveHost:ya,icon:ba,content:xa,title:Sa,context:Ca,link:wa,close:Ta,closeButton:Ea}})))()}function ka({title:e,context:t,onDismiss:n}){return(0,Na.createPortal)((0,q.jsxs)(`aside`,{"aria-label":`Status notification`,className:Da.frame,style:{backgroundColor:Pa.background,color:Pa.text},children:[(0,q.jsx)(`div`,{className:Da.icon,children:(0,q.jsx)(N,{icon:D,"aria-hidden":`true`})}),(0,q.jsxs)(`div`,{className:Da.content,children:[(0,q.jsx)(`p`,{className:Da.title,children:e}),(0,q.jsx)(`div`,{className:Da.context,children:t}),(0,q.jsx)(`div`,{children:(0,q.jsx)(`a`,{className:Da.link,href:`https://status.gocrisp.com?utm_source=embed`,target:`_blank`,rel:`noreferrer`,children:`View latest updates`})})]}),(0,q.jsx)(`div`,{className:Da.close,children:(0,q.jsx)(`button`,{type:`button`,className:Da.closeButton,"aria-label":`Dismiss`,onClick:n,children:(0,q.jsx)(N,{icon:ce,"aria-hidden":`true`})})})]}),document.body)}function Aa(){(La?.contentWindow)?.statusEmbedTest?.()}function ja(){let[e,t]=(0,Ma.useState)(!1);return(0,Ma.useEffect)(()=>{let e=!1,n=n=>{if(!La||n.source!==La.contentWindow)return;let r=n.data;if(typeof r?.statusEmbedVisible==`boolean`){t(r.statusEmbedVisible);return}let i=r?.statusEmbedAction;i!==`showFrame`&&i!==`dismissFrame`||e||(e=!0,i===`dismissFrame`&&setTimeout(Aa))};return window.addEventListener(`message`,n),()=>window.removeEventListener(`message`,n)},[]),(0,Na.createPortal)((0,q.jsx)(`iframe`,{ref:e=>{La=e},title:`Status notification`,srcDoc:Ia,className:Da.liveHost,style:{visibility:e?`visible`:`hidden`}}),document.body)}var Ma,Na,q,Pa,Fa,Ia,La;function Ra(){return(Ra=t((()=>{oe(),k(),Ma=r(),Na=ue(),_a(),Oa(),q=n(),Pa={background:`#e67e22`,text:`#FFFFFF`},Fa=`https://hl3hyvhpsn68.statuspage.io`,Ia=`<!doctype html>
<html>
  <head>
    <style>
      html, body { margin: 0; overflow: hidden; background: transparent; }
      iframe { transform: translate(-60px, 60px); }
    </style>
  </head>
  <body>
    <script>
      window.addEventListener('message', function (event) {
        if (event.origin !== '${Fa}') return;
        var action = event.data && event.data.action;
        if (action === 'showFrame' || action === 'dismissFrame') {
          parent.postMessage({ statusEmbedAction: action }, '*');
        }
      });
    <\/script>
    <script src="${ga}"><\/script>
    <script>
      var frame = document.querySelector('iframe');
      if (frame) {
        var report = function () {
          parent.postMessage({ statusEmbedVisible: frame.style.left !== '-9999px' }, '*');
        };
        new MutationObserver(report).observe(frame, { attributes: true, attributeFilter: ['style'] });
        report();
      }
    <\/script>
  </body>
</html>`,La=null})))()}function za({groups:e,children:t}){return e?(0,Y.jsx)(w,{getAuthorizedDesksSync:Tt.fromJson(e),children:t}):(0,Y.jsx)(Y.Fragment,{children:t})}function Ba({onOpenShortcuts:e,onOpenAccountSwitch:t,onOpenAbout:n}){return _t({keys:vt,action:e,description:`Show keyboard shortcuts`,group:`Help`}),_t({keys:gt,allowInEditable:!0,action:t,description:`Switch account`,group:`Navigation`}),_t({keys:dt,action:n,description:`Open about`,group:`Help`}),null}function Va({children:e}){let[t,n]=(0,J.useState)(so[0].id);return(0,Y.jsx)(`div`,{style:{display:`flex`,flex:1,flexDirection:`column`,alignSelf:`stretch`,width:`100%`,minWidth:0,minHeight:0,height:`var(--crisp-viewport-height, calc(100vh - var(--crisp-chrome-inset-top, 0px)))`,maxHeight:`var(--crisp-viewport-height, calc(100vh - var(--crisp-chrome-inset-top, 0px)))`,overflow:`hidden`},children:(0,Y.jsxs)(Ir,{contentWidth:Qn(`s`),children:[(0,Y.jsxs)(si,{id:`nav`,side:`left`,title:`Keel`,floatingMenuLabel:`Keel`,width:`16rem`,minWidth:`14rem`,maxWidth:`24rem`,children:[(0,Y.jsx)(pi,{children:`Keel`}),(0,Y.jsx)(_i,{children:(0,Y.jsx)(bn,{"aria-label":`Keel`,children:so.map(e=>(0,Y.jsx)(_n,{icon:(0,Y.jsx)(N,{icon:e.icon}),label:e.label,active:t===e.id,onClick:()=>n(e.id)},e.id))})})]}),(0,Y.jsxs)(Lr,{children:[(0,Y.jsxs)(Hi,{children:[(0,Y.jsx)(Gi,{}),(0,Y.jsx)(Ki,{})]}),(0,Y.jsx)(Rr,{children:e})]})]})})}function Ha({access:e,onGrant:t,onEnd:n}){let r=rt();return(0,Y.jsxs)(`section`,{"aria-label":`Admin access demo`,style:{display:`flex`,flexDirection:`column`,gap:12,maxWidth:640},children:[(0,Y.jsx)(`h2`,{style:{margin:0,fontSize:16},children:`Temporary admin access`}),(0,Y.jsx)(`p`,{style:{margin:0},children:`Grant access to watch the sequence: the amber border draws around the avatar, the star pops in, then confetti bursts from it. Open the user menu for the account card, or hover the logo for the account menu.`}),(0,Y.jsxs)(`div`,{style:{display:`flex`,gap:8,flexWrap:`wrap`},children:[(0,Y.jsx)(y,{type:`button`,size:`sm`,onClick:t,children:e===`none`?`Grant admin access`:`Grant again`}),(0,Y.jsx)(y,{type:`button`,size:`sm`,variant:`outline`,disabled:e===`none`,onClick:n,children:`End admin access`}),(0,Y.jsx)(y,{type:`button`,size:`sm`,variant:`outline`,"aria-pressed":r,onClick:()=>et(!r),children:r?`Confetti on`:`Confetti off`})]}),(0,Y.jsxs)(`p`,{style:{margin:0,fontSize:13,color:`var(--color-foreground-subtle, #507179)`},children:[`In the console, `,(0,Y.jsx)(`code`,{children:`CrispFeatures.setConfettiEnabled(false)`}),` turns confetti off in this browser.`]})]})}function Ua({sidebarItems:e=St,initialActive:t,logoHref:n=`/`,forceRailHeight:r,registerCommandPalette:i=!0,showItemLabels:a=!0,isExpanded:o=!0,usePreferenceLabels:s=!1,deskGroups:c=Et,hideDesks:l=!1,withWorkspace:u=!1,showAccountIds:d=!0,adminAccess:f=`none`,endAdminAccess:p=`succeeds`,showAdminAccessControls:m=!1,extraContent:h}){let{preferences:g,setPreferences:_,updatePreferences:v,isLoading:y}=ua({key:Xa}),[b,x]=(0,J.useState)(t??e[0]?.id),{runtime:S}=Ft(),[w,T]=(0,J.useState)(ao[0]),[ee,te]=(0,J.useState)(()=>ao.map(e=>e.id)),D=(0,J.useCallback)(e=>{T(e),te(t=>[e.id,...t.filter(t=>t!==e.id)])},[]),[O,ne]=(0,J.useState)(f),[k,re]=(0,J.useState)(0);(0,J.useEffect)(()=>{ne(f)},[f]),(0,J.useEffect)(()=>{tt()},[]);let ie=(0,J.useCallback)(()=>{ne(`none`),window.setTimeout(()=>{ne(`temporary`),re(e=>e+1)},250)},[]),ae=(0,J.useMemo)(()=>w&&O!==`none`?{accountId:w.id,accountName:w.name,expiresAt:O===`permanent`?null:co,permanent:O===`permanent`,href:`/a/${w.id}/settings/account`,celebrationId:k}:void 0,[O,k,w]),oe=(0,J.useCallback)(async()=>{if(await new Promise(e=>window.setTimeout(e,700)),p===`fails`)throw Error(`Revoke failed`);ne(`none`)},[p]),A=(0,J.useMemo)(()=>({selectedAccount:w,recentAccounts:ee.flatMap(e=>oo.get(e)??[]),showAccountIds:d,onSelect:D,escalation:ae&&{...ae,end:p===`not offered`?void 0:oe}}),[oe,p,ae,ee,w,d,D]),[j,M]=(0,J.useState)(!1),[N,se]=(0,J.useState)(!1),[ce,le]=(0,J.useState)(!1),[ue,de]=(0,J.useState)(a),[fe,pe]=(0,J.useState)(o);(0,J.useEffect)(()=>S.subscribe(()=>{S.getSnapshot().open&&M(!1)}),[S]),(0,J.useEffect)(()=>{de(a)},[a]),(0,J.useEffect)(()=>{pe(o)},[o]);let me=s?g.showItemLabels:ue,P=s?g.isSidebarExpanded:fe,he=(0,J.useMemo)(()=>{if(!g.sidebarItemOrder)return e;let t=new Map(e.map(e=>[e.id,e])),n=new Set(e.filter(e=>!e.isPlatformAdminMenuItem&&(!e.category||e.category===`main`)).map(e=>e.id)),r=new Set,i=[];for(let e of g.sidebarItemOrder){let a=t.get(e);a&&!r.has(e)&&n.has(e)&&(r.add(e),i.push(a))}let a=e.filter(e=>n.has(e.id)&&!r.has(e.id)),o=e.filter(e=>!n.has(e.id)),s=o.filter(e=>e.category===C.home),c=o.filter(e=>e.category===C.aiStudio),l=o.filter(e=>e.category===C.dataFoundation),u=o.filter(e=>e.isPlatformAdminMenuItem);return[...s,...i,...a,...c,...l,...o.filter(e=>e.category===C.misc),...u]},[g.sidebarItemOrder,e]),ge=(0,J.useCallback)(t=>{let n=e.flatMap(e=>e.children??[e]).find(e=>e.href===t);n&&x(n.id)},[e]);return(0,Y.jsx)(ht,{children:(0,Y.jsx)($e,{getAccounts:async()=>ao,children:(0,Y.jsxs)(za,{groups:l?void 0:c,children:[(0,Y.jsx)(Ba,{onOpenShortcuts:()=>se(!0),onOpenAccountSwitch:()=>{let e=!j;e&&S.close(),M(e)},onOpenAbout:()=>le(!0)}),(0,Y.jsxs)(`div`,{"data-story-halo-nav":r?``:void 0,style:{minHeight:r?`${r}px`:`calc(100vh - var(--crisp-chrome-inset-top, 0px))`,height:r?`${r}px`:void 0,background:`var(--color-background, #f1f5f5)`},children:[r&&(0,Y.jsx)(`style`,{children:`[data-story-halo-nav] [class*="sidebarContainer"] { height: ${r}px !important; }`}),(0,Y.jsxs)(E,{sidebarItems:he,onNavigate:ge,logoHref:n,accountMenu:A,isItemActive:e=>e.id===b,isExpanded:P,preferencesReady:!s||!y,onExpandedChange:e=>{pe(e),s&&v({isSidebarExpanded:e})},showItemLabels:me,onShowItemLabelsChange:e=>{de(e),s&&v({showItemLabels:e})},onSidebarItemIdsChange:e=>void v({sidebarItemOrder:e}),onSidebarItemIdsReset:g.sidebarItemOrder?()=>void v({sidebarItemOrder:void 0}):void 0,narrowBarItemIds:g.narrowBarItemIds,onNarrowBarItemIdsChange:e=>void(e?v({narrowBarItemIds:e}):_({...g,narrowBarItemIds:void 0})),renderUserMenu:e=>(0,Y.jsx)(at,{user:Ya,isAuthenticated:!0,open:e.open,onOpenChange:e.openChange,presentation:e.presentation===`sheet`?`sheet`:`popover`,triggerVariant:`identity`,compactTrigger:e.layout===`stack`,desk:e.desk,escalation:ae,onLogout:()=>console.info(`[HaloNav story] logout triggered`),navItems:yt,onNavItemNavigate:e=>ge(e.href),onKeyboardShortcuts:()=>se(!0),keyboardShortcutsDisplayKeys:Za,keyboardShortcutsAriaKeyShortcuts:Qa,onSwitchAccount:()=>M(!0),switchAccountDisplayKeys:ro,switchAccountAriaKeyShortcuts:io,onAbout:()=>le(!0),aboutDisplayKeys:to,aboutAriaKeyShortcuts:no,preferencesDisplayKeys:$a,preferencesAriaKeyShortcuts:eo}),children:[i&&(0,Y.jsx)(st,{runtime:S}),u?(0,Y.jsx)(Va,{children:(0,Y.jsxs)(`div`,{style:{padding:32,color:`var(--color-foreground, #334347)`},children:[(0,Y.jsx)(`h1`,{style:{marginTop:0},children:`HaloNav + Workspace`}),(0,Y.jsx)(`p`,{style:{maxWidth:640},children:`The rail's width tween resizes this Workspace on every frame. Toggle the chevron with the panel docked, floating, and collapsed to profile the combined cost.`}),h]})}):(0,Y.jsxs)(`main`,{style:{padding:32,color:`var(--color-foreground, #334347)`},children:[(0,Y.jsx)(`h1`,{style:{marginTop:0},children:`HaloNav`}),(0,Y.jsxs)(`p`,{style:{maxWidth:640},children:[`Partitioned rail with Halo Agentic AI and a Data Foundation menu. Desks, when configured, are the first row of the user menu. The chevron expands the list menu or collapses to the sidebar. Right-click the rail for`,` `,(0,Y.jsx)(`strong`,{children:`Toggle item labels`}),` — that only affects collapsed captions under the icons.`]}),m&&(0,Y.jsx)(Ha,{access:O,onGrant:ie,onEnd:()=>ne(`none`)}),h]})]}),(0,Y.jsx)(lt,{open:j,onOpenChange:M,onChange:D,selectedId:w?.id}),(0,Y.jsx)(Mt,{open:N,onOpenChange:se}),(0,Y.jsx)(sa,{open:ce,onOpenChange:le})]})]})})})}function Wa(e){return Ja(),(0,Y.jsx)(Ua,{...e})}function Ga(e){return`data:image/svg+xml,${encodeURIComponent(O(e,{attributes:{xmlns:`http://www.w3.org/2000/svg`}}).html[0])}`}function Ka({sample:e}){let[t,n]=(0,J.useState)(!0);return(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsxs)(`p`,{style:{maxWidth:640},children:[`A sample status.gocrisp.com `,e,` as production apps show it. The card matches the size, position, layout, and colours of the Statuspage embed. The live embed is an iframe that only Statuspage can fill, so this story uses a replica. Dismissing it in an app hides it in every app on the same domain until a new incident or maintenance is posted.`]}),(0,Y.jsx)(y,{onClick:()=>n(!0),disabled:t,children:`Show status notification`}),t&&(0,Y.jsx)(ka,{...Co[e],onDismiss:()=>n(!1)})]})}function qa(){return(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(ja,{}),(0,Y.jsxs)(`p`,{style:{maxWidth:640},children:[`This story loads the real Statuspage embed script, the one `,(0,Y.jsx)(`code`,{children:`mount`}),` adds in production, in a frame of its own. With no open incident, Statuspage shows its “Status embed installed correctly” placeholder and hides it again within about a minute. During a real incident the frame shows that incident instead. Needs network access to status.gocrisp.com.`]}),(0,Y.jsx)(y,{onClick:Aa,children:`Show live embed`})]})}var J,Y,Ja,X,Z,Q,$,Ya,Xa,Za,Qa,$a,eo,to,no,ro,io,ao,oo,so,co,lo,uo,fo,po,mo,ho,go,_o,vo,yo,bo,xo,So,Co,wo,To,Eo,Do,Oo,ko,Ao,jo,Mo,No,Po,Fo,Io,Lo,Ro,zo,Bo,Vo,Ho,Uo;function Wo(){return(Wo=t((()=>{_(),gr(),Sn(),yn(),Kr(),ji(),Zi(),oe(),me(),M(),k(),J=r(),Qe(),ha(),bt(),T(),Ra(),pt(),ca(),ct(),it(),It(),ot(),jt(),nt(),Ct(),ee(),te(),pa(),Pt(),Y=n(),{useArgs:Ja}=__STORYBOOK_MODULE_PREVIEW_API__,{expect:X,userEvent:Z,waitFor:Q,within:$}=__STORYBOOK_MODULE_TEST__,Ya={name:`Allan Brown`,email:`allanbrown@acme.com`,given_name:`Allan`},Xa=`HaloNav_preferences_storybook_v1`,Za=mt(vt),Qa=ut(vt),$a=mt(ft),eo=ut(ft),to=mt(dt),no=ut(dt),ro=mt(gt),io=ut(gt),ao=[{id:`80548`,name:`ACME Demo Company`},{id:`80001`,name:`Acme Grocery`},{id:`80002`,name:`Bright Farms`},{id:`80003`,name:`Canyon Market`},{id:`80004`,name:`Delta Provisions and Specialty Foods Cooperative`},{id:`80005`,name:`Evergreen Pantry`},{id:`80006`,name:`Fieldstone Dairy`}],oo=new Map(ao.map(e=>[e.id,e])),so=[{id:`home`,label:`Home`,icon:le},{id:`protected`,label:`Protected`,icon:ie},{id:`sharable`,label:`Sharable entities`,icon:A},{id:`malloy`,label:`Malloy query`,icon:ae},{id:`desk`,label:`Desk`,icon:j}],co=new Date(Date.now()+72e5).toISOString(),lo={title:`Common/HaloNav`,component:Ua,render:Wa,parameters:{layout:`fullscreen`},argTypes:{sidebarItems:{control:!1,table:{disable:!0}},deskGroups:{control:!1,table:{disable:!0}},extraContent:{control:!1,table:{disable:!0}},forceRailHeight:{control:!1,table:{disable:!0}}},args:{registerCommandPalette:!0,showItemLabels:!0,isExpanded:!0,hideDesks:!1,showAccountIds:!0}},uo={args:{usePreferenceLabels:!0,deskGroups:Et},parameters:{docs:{description:{story:`Categorized mocks, four desk groups, Data Foundation menu, Halo Agentic AI, search, and user menu. The header chevron expands the 216px list or collapses to the sidebar. Toggle item labels only changes captions in the collapsed sidebar.`}}}},fo=`Below the tablet stop (width < 48rem) the rail becomes a bottom bar: three items (Halo Agentic AI first by default), Search and Menu. Menu opens a panel from the left, over the page, with every section, the account view and the bottom bar picker (pencil). Switch the toolbar viewport to compare tablet, phone and desktop.`,po={name:`Narrow: tablet`,globals:{viewport:{value:`haloTablet`,isRotated:!1}},args:{usePreferenceLabels:!0},parameters:{docs:{description:{story:fo}},viewport:{options:{haloTablet:{name:`Tablet below the stop (700px)`,styles:{width:`700px`,height:`1024px`},type:`tablet`}}}}},mo={name:`Narrow: phone`,globals:{viewport:{value:`mobile2`,isRotated:!1}},args:{usePreferenceLabels:!0},parameters:{docs:{description:{story:fo}}}},ho={name:`Narrow: Menu open`,globals:{viewport:{value:`mobile2`,isRotated:!1}},args:{usePreferenceLabels:!0},play:async({canvasElement:e})=>{let t=$(e),n=$(e.ownerDocument.body);await Z.click(await t.findByRole(`button`,{name:`Menu`}));let r=await n.findByRole(`dialog`);await X($(r).getByRole(`heading`,{name:`Data Foundation`})).toBeVisible()}},go={name:`Narrow: account view`,globals:{viewport:{value:`mobile2`,isRotated:!1}},args:{usePreferenceLabels:!0},play:async({canvasElement:e})=>{let t=$(e),n=$(e.ownerDocument.body);await Z.click(await t.findByRole(`button`,{name:`Menu`}));let r=await n.findByRole(`dialog`);await Z.click($(r).getByRole(`button`,{name:new RegExp(Ya.name??``)})),await X($(r).getByRole(`heading`,{name:`Account`})).toBeVisible()}},_o={name:`Narrow: bottom bar picker`,globals:{viewport:{value:`mobile2`,isRotated:!1}},args:{usePreferenceLabels:!0},play:async({canvasElement:e})=>{let t=$(e),n=$(e.ownerDocument.body);await Z.click(await t.findByRole(`button`,{name:`Menu`}));let r=await n.findByRole(`dialog`);await Z.click($(r).getByRole(`button`,{name:`Choose bottom bar items`})),await X($(r).getByRole(`heading`,{name:`Bottom bar`})).toBeVisible()}},vo={name:`UNFI resources`,args:{sidebarItems:[...St,{id:`resources`,name:`Resources`,category:`misc`,icon:Ga(pe),children:[{id:`docs`,name:`Knowledge base`,description:`Detailed articles to solve your queries.`,icon:Ga(re),href:`https://docs.gocrisp.com/docs/support/articles-UNFI-Insights-overview`,isExternal:!0},{id:`academy`,name:`Academy`,description:`Tutorials to master the product.`,icon:Ga(ne),href:`https://academy.gocrisp.com/?access_code=insightsresources`,isExternal:!0},{id:`updates`,name:`Recent updates`,description:`Our latest features and improvements.`,icon:Ga(fe),href:`https://docs.gocrisp.com/docs/support/articles-UNFI-Insights-product-updates`,isExternal:!0}]},{id:`crisp`,name:`Crisp`,category:`misc`,icon:ma,href:`https://gocrisp.com`,isExternal:!0}]}},yo={args:{sidebarItems:[...St,{id:`dock:accounts`,name:`Manage accounts`,href:`/admin/accounts`,icon:yt[0].icon,isPlatformAdminMenuItem:!0},{id:`keel:jobs`,name:`Platform jobs`,href:`/admin/jobs`,icon:yt[1].icon,isPlatformAdminMenuItem:!0}]},play:async({canvasElement:e})=>{let t=$(e),n=$(e.ownerDocument.body),r=t.getByRole(`button`,{name:`Platform Admin`});await X(r).not.toHaveAttribute(`data-active`),await Z.click(r);let i=await n.findByRole(`menu`,{name:`Platform Admin`});await Q(()=>{X($(i).getByRole(`menuitem`,{name:`Manage accounts`})).toBeVisible(),X($(i).getByRole(`menuitem`,{name:`Platform jobs`})).toBeVisible()}),await Z.click(r),await Q(()=>X(n.queryByRole(`menu`,{name:`Platform Admin`})).toBeNull()),await X(r).not.toHaveAttribute(`data-active`),r.blur()}},bo={args:yo.args,play:async({canvasElement:e})=>{let t=$(e),n=$(e.ownerDocument.body),r=t.getByRole(`button`,{name:`Platform Admin`});r.focus(),await Z.keyboard(`{ArrowDown}`);let i=await n.findByRole(`menuitem`,{name:`Manage accounts`}),a=n.getByRole(`menuitem`,{name:`Platform jobs`});await Q(()=>X(i).toHaveFocus()),await Z.keyboard(`{ArrowDown}`),await X(a).toHaveFocus(),await Z.keyboard(`{Home}`),await X(i).toHaveFocus(),await Z.keyboard(`{End}`),await X(a).toHaveFocus(),await Z.keyboard(`{Escape}`),await Q(()=>X(r).toHaveFocus()),await Q(()=>X(n.queryByRole(`menu`,{name:`Platform Admin`})).toBeNull()),await Z.keyboard(`{ArrowUp}`),await Q(()=>X(n.getByRole(`menuitem`,{name:`Platform jobs`})).toHaveFocus()),await Z.tab(),await Q(()=>X(n.queryByRole(`menu`,{name:`Platform Admin`})).toBeNull()),await X(t.getByRole(`button`,{name:`Allan Brown`})).toHaveFocus(),await X(r).not.toHaveAttribute(`data-active`)}},xo={args:{...yo.args,isExpanded:!1,forceRailHeight:450},play:async({canvasElement:e})=>{let t=$(e),n=t.getByRole(`complementary`,{name:`Application navigation`}),r=t.getByRole(`button`,{name:`Account`});await Q(()=>X(n.scrollHeight).toBeGreaterThan(n.clientHeight)),r.focus(),await Q(()=>{let e=n.getBoundingClientRect(),t=r.getBoundingClientRect();X(t.top).toBeGreaterThanOrEqual(e.top),X(t.bottom).toBeLessThanOrEqual(e.bottom)}),await Z.click(r);let i=$(e.ownerDocument.body);await X(await i.findByRole(`menu`,{name:/^Account(?: menu)?$/})).toBeVisible(),await Z.keyboard(`{Escape}`),t.getByRole(`button`,{name:`Platform Admin`}).focus(),await Z.keyboard(`{ArrowDown}`),await Q(()=>X(i.getByRole(`menuitem`,{name:`Manage accounts`})).toHaveFocus()),await Z.keyboard(`{Escape}`)}},So={name:`With Workspace`,args:{withWorkspace:!0,usePreferenceLabels:!0},parameters:{docs:{description:{story:'The rail with a keel-shaped cabbage Workspace under it: `contentWidth={maxWidth("s")}`, a docked left panel, and a toolbar combo labelled Keel. Collapsing the panel shows the expand icon beside the Keel menu button. This is the composition every remote ships, and the target for profiling the expand / collapse tween.'}}}},Co={incident:{title:`Degraded performance loading Dock dashboards`,context:`Last updated 4 minutes ago`},maintenance:{title:`Scheduled maintenance: data pipeline upgrade`,context:`Last updated 1 hour ago`}},wo={name:`Status notification: incident`,args:{withWorkspace:!0,usePreferenceLabels:!0,extraContent:(0,Y.jsx)(Ka,{sample:`incident`})},parameters:{docs:{description:{story:"HaloNav and a Workspace with a sample status.gocrisp.com incident in the bottom-left corner, where `mount` shows it in production. The card replicates the Statuspage embed frame. See `statusNotifications` in docs/federation.md."}}},play:async({canvasElement:e})=>{let t=$(e.ownerDocument.body),n=t.getByRole(`complementary`,{name:`Status notification`});await X(n).toHaveTextContent(Co.incident.title),await Z.click($(n).getByRole(`button`,{name:`Dismiss`})),await Q(()=>X(t.queryByRole(`complementary`,{name:`Status notification`})).toBeNull()),await Z.click(t.getByRole(`button`,{name:`Show status notification`})),await X(t.getByRole(`complementary`,{name:`Status notification`})).toBeVisible()}},To={name:`Status notification: maintenance`,args:{withWorkspace:!0,usePreferenceLabels:!0,extraContent:(0,Y.jsx)(Ka,{sample:`maintenance`})},parameters:{docs:{description:{story:`The same replica with a sample scheduled maintenance. Statuspage uses one colour for every event on this page.`}}}},Eo={name:`Status notification: live embed`,args:{withWorkspace:!0,usePreferenceLabels:!0,extraContent:(0,Y.jsx)(qa,{})},parameters:{docs:{description:{story:"HaloNav and a Workspace with the real status.gocrisp.com embed. The script runs in an iframe placed where the embed draws its frame, so leaving the story removes the script, its listeners, and any download still in flight. The empty placeholder is forced on screen through the `statusEmbedTest` hook. A real incident shows itself, and closing it is left alone."}}}},Do={name:`Expand collapse regression`,args:{isExpanded:!0,showItemLabels:!0,usePreferenceLabels:!1,withWorkspace:!0},play:async({canvasElement:e})=>{let t=$(e),n=t.getByTestId(`halo-nav-rail`);await Q(()=>X(n.dataset.motion).toBe(`ready`));for(let r of[!1,!0,!1,!0]){await Z.click(t.getByRole(`button`,{name:r?`Expand sidebar`:`Collapse sidebar`})),await Q(()=>{X(n.dataset.motion).toBe(`ready`),X(n.dataset.layout).toBeUndefined(),X(n.getBoundingClientRect().width).toBe(r?216:80)});let i=r?`row`:`column`,a=e.ownerDocument.defaultView,o=n.querySelectorAll(`.${Nt.railButton}`);await X(o.length).toBeGreaterThan(0);for(let e of o)await X(a.getComputedStyle(e).flexDirection).toBe(i);let s=n.querySelector(`.${Nt.header}`);await X(a.getComputedStyle(s).flexDirection).toBe(i)}}},Oo={name:`Collapsed sidebar`,args:{isExpanded:!1,showItemLabels:!0},parameters:{docs:{description:{story:`~80px sidebar with captions under the icons. Toggle item labels from the context menu to switch to icon-only tooltips.`}}}},ko={name:`Account menu`,args:{isExpanded:!1,showAccountIds:!0},parameters:{docs:{description:{story:`Hover or keyboard-focus the logo. The menu shows the current account (the ID copies on click, for internal users) and recent accounts to switch to. It stays open while the pointer moves into it.`}}}},Ao={name:`Temporary admin access`,args:{isExpanded:!0,adminAccess:`temporary`,showAdminAccessControls:!0},argTypes:{adminAccess:{control:`inline-radio`,options:[`none`,`temporary`,`permanent`]},endAdminAccess:{control:`inline-radio`,options:[`succeeds`,`fails`,`not offered`]}},parameters:{docs:{description:{story:"The user holds an escalation on the selected account. The avatar shows the amber ring and star; the user menu names the account and when the access expires, and links to its settings; the logo hover menu repeats the access under the account card, with **End now** on hover, which asks for a second click to confirm. **Grant admin access** plays what follows a successful escalation: border, star, then confetti. `CrispFeatures.setConfettiEnabled(false)` turns the confetti off in this browser."}}}},jo={name:`Temporary admin access (user menu)`,args:Ao.args,argTypes:Ao.argTypes,play:async({canvasElement:e})=>{let t=$(e.ownerDocument.body);await Z.click(await $(e).findByRole(`button`,{name:`Allan Brown (Temporary admin access)`}));let n=await t.findByRole(`menuitem`,{name:/Temporary admin access/});await X(n).toHaveTextContent(`ACME Demo Company 80548`),await X(n).toHaveTextContent(/Expires/),await X(n).toHaveAttribute(`href`,`/a/80548/settings/account`)}},Mo={name:`Temporary admin access (account menu)`,args:{...Ao.args,isExpanded:!1},argTypes:Ao.argTypes,play:async({canvasElement:e})=>{let t=$(e.ownerDocument.body);await Z.hover(await $(e).findByRole(`link`,{name:`Crisp home`}));let n=await t.findByTestId(`halo-nav-account-menu-admin-access`);await X(n).toHaveTextContent(`Temporary admin access`),await X(n).toHaveTextContent(/Expires/),await X($(n).getByRole(`menuitem`,{name:`End now`})).toHaveAccessibleDescription(`Ends your admin access to ACME Demo Company.`)}},No={name:`Permanent admin access`,args:{...Ao.args,adminAccess:`permanent`},argTypes:Ao.argTypes},Po={name:`Account menu (external user)`,args:{isExpanded:!1,showAccountIds:!1},parameters:{docs:{description:{story:`Without internal access the menu shows account names only.`}}}},Fo={name:`Item labels off`,args:{isExpanded:!1,showItemLabels:!1},parameters:{docs:{description:{story:`Collapsed icon-only sidebar. Captions are omitted; hover a control for a tooltip. Expand still opens the 216px list.`}}}},Io={name:`With overspill`,args:{sidebarItems:wt,forceRailHeight:640,isExpanded:!0,showItemLabels:!0},parameters:{docs:{description:{story:`Overspill applies only to main items. Halo Agentic AI stays fully visible.`}}}},Lo={args:{...Io.args,sidebarItems:[...wt,{id:`help`,name:`Help`,href:`/help`,description:`Find answers to product questions.`}]},play:async({canvasElement:e})=>{let t=$(e.ownerDocument.body),n=await $(e).findByRole(`button`,{name:/^More \(\d+\)$/});await Z.click(n);let r=await t.findByText(`Find answers to product questions.`),i=t.getByRole(`menu`);await Q(()=>{X(r).toBeVisible();let{left:t,right:n}=i.getBoundingClientRect();X(t).toBeGreaterThanOrEqual(0),X(n).toBeLessThanOrEqual(e.ownerDocument.documentElement.clientWidth)})}},Ro={args:{deskGroups:Et}},zo={args:{deskGroups:xt}},Bo={name:`Without desks getter`,args:{hideDesks:!0}},Vo={name:`Missing category sections`,args:{sidebarItems:St.filter(e=>e.category!==C.home&&e.category!==C.aiStudio&&e.category!==C.dataFoundation),hideDesks:!0,registerCommandPalette:!1},parameters:{docs:{description:{story:`Empty home, Halo Agentic AI, and Data Foundation blocks are omitted.`}}}},Ho={parameters:{docs:{story:{inline:!1}}},args:{brand:`unfi`,isExpanded:!0,usePreferenceLabels:!1,initialActive:St[0].id},argTypes:{brand:{options:[`crisp`,`unfi`,`chex`,`dot`],control:{type:`select`,labels:{crisp:`Crisp (no brand)`,unfi:`UNFI`,chex:`Chex`,dot:`Dot`}}}},render:function(e){return(0,J.useLayoutEffect)(()=>{let t=Ye(document.documentElement.dataset.brand);return Xe(Ye(e.brand)),()=>Xe(t)},[e.brand]),(0,Y.jsx)(Ua,{...e})}},Uo=`Overview.NarrowTablet.NarrowPhone.NarrowMenu.NarrowAccount.NarrowBarPicker.Resources.PlatformAdmin.PlatformAdminKeyboard.PlatformAdminShortRail.WithWorkspace.StatusNotificationIncident.StatusNotificationMaintenance.StatusNotificationLive.ExpandCollapseRegression.Collapsed.AccountMenu.TemporaryAdminAccess.TemporaryAdminAccessUserMenu.TemporaryAdminAccessAccountMenu.PermanentAdminAccess.AccountMenuExternalUser.ItemLabelsOff.WithOverspill.WithOverspillDescriptions.MultiGroupDesks.SingleGroupDesks.WithoutDesksGetter.MissingCategorySections.BrandPreview`.split(`.`),uo.parameters={...uo.parameters,docs:{...uo.parameters?.docs,source:{originalSource:`{
  args: {
    usePreferenceLabels: true,
    deskGroups: MOCK_DESK_GROUPS
  },
  parameters: {
    docs: {
      description: {
        story: 'Categorized mocks, four desk groups, Data Foundation menu, Halo Agentic AI, search, and user menu. The header chevron expands the 216px list or collapses to the sidebar. Toggle item labels only changes captions in the collapsed sidebar.'
      }
    }
  }
}`,...uo.parameters?.docs?.source}}},po.parameters={...po.parameters,docs:{...po.parameters?.docs,source:{originalSource:`{
  name: 'Narrow: tablet',
  // Storybook's built-in \`tablet\` (834px) is past the 768px stop, so it shows the rail.
  globals: {
    viewport: {
      value: 'haloTablet',
      isRotated: false
    }
  },
  args: {
    usePreferenceLabels: true
  },
  parameters: {
    docs: {
      description: {
        story: NARROW_DESCRIPTION
      }
    },
    viewport: {
      options: {
        haloTablet: {
          name: 'Tablet below the stop (700px)',
          styles: {
            width: '700px',
            height: '1024px'
          },
          type: 'tablet'
        }
      }
    }
  }
}`,...po.parameters?.docs?.source}}},mo.parameters={...mo.parameters,docs:{...mo.parameters?.docs,source:{originalSource:`{
  name: 'Narrow: phone',
  globals: {
    viewport: {
      value: 'mobile2',
      isRotated: false
    }
  },
  args: {
    usePreferenceLabels: true
  },
  parameters: {
    docs: {
      description: {
        story: NARROW_DESCRIPTION
      }
    }
  }
}`,...mo.parameters?.docs?.source}}},ho.parameters={...ho.parameters,docs:{...ho.parameters?.docs,source:{originalSource:`{
  name: 'Narrow: Menu open',
  globals: {
    viewport: {
      value: 'mobile2',
      isRotated: false
    }
  },
  args: {
    usePreferenceLabels: true
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const page = within(canvasElement.ownerDocument.body);
    await userEvent.click(await canvas.findByRole('button', {
      name: 'Menu'
    }));
    const menu = await page.findByRole('dialog');
    await expect(within(menu).getByRole('heading', {
      name: 'Data Foundation'
    })).toBeVisible();
  }
}`,...ho.parameters?.docs?.source}}},go.parameters={...go.parameters,docs:{...go.parameters?.docs,source:{originalSource:`{
  name: 'Narrow: account view',
  globals: {
    viewport: {
      value: 'mobile2',
      isRotated: false
    }
  },
  args: {
    usePreferenceLabels: true
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const page = within(canvasElement.ownerDocument.body);
    await userEvent.click(await canvas.findByRole('button', {
      name: 'Menu'
    }));
    const menu = await page.findByRole('dialog');
    await userEvent.click(within(menu).getByRole('button', {
      name: new RegExp(MOCK_USER.name ?? '')
    }));
    await expect(within(menu).getByRole('heading', {
      name: 'Account'
    })).toBeVisible();
  }
}`,...go.parameters?.docs?.source}}},_o.parameters={..._o.parameters,docs:{..._o.parameters?.docs,source:{originalSource:`{
  name: 'Narrow: bottom bar picker',
  globals: {
    viewport: {
      value: 'mobile2',
      isRotated: false
    }
  },
  args: {
    usePreferenceLabels: true
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const page = within(canvasElement.ownerDocument.body);
    await userEvent.click(await canvas.findByRole('button', {
      name: 'Menu'
    }));
    const menu = await page.findByRole('dialog');
    await userEvent.click(within(menu).getByRole('button', {
      name: 'Choose bottom bar items'
    }));
    await expect(within(menu).getByRole('heading', {
      name: 'Bottom bar'
    })).toBeVisible();
  }
}`,..._o.parameters?.docs?.source}}},vo.parameters={...vo.parameters,docs:{...vo.parameters?.docs,source:{originalSource:`{
  name: 'UNFI resources',
  args: {
    sidebarItems: [...MOCK_HALONAV_ITEMS, {
      id: 'resources',
      name: 'Resources',
      category: 'misc',
      icon: iconUrl(faCrBookOpen),
      children: [{
        id: 'docs',
        name: 'Knowledge base',
        description: 'Detailed articles to solve your queries.',
        icon: iconUrl(faLightbulb),
        href: 'https://docs.gocrisp.com/docs/support/articles-UNFI-Insights-overview',
        isExternal: true
      }, {
        id: 'academy',
        name: 'Academy',
        description: 'Tutorials to master the product.',
        icon: iconUrl(faGraduationCap),
        href: 'https://academy.gocrisp.com/?access_code=insightsresources',
        isExternal: true
      }, {
        id: 'updates',
        name: 'Recent updates',
        description: 'Our latest features and improvements.',
        icon: iconUrl(faCrRefresh),
        href: 'https://docs.gocrisp.com/docs/support/articles-UNFI-Insights-product-updates',
        isExternal: true
      }]
    }, {
      id: 'crisp',
      name: 'Crisp',
      category: 'misc',
      icon: crispMark,
      href: 'https://gocrisp.com',
      isExternal: true
    }]
  }
}`,...vo.parameters?.docs?.source}}},yo.parameters={...yo.parameters,docs:{...yo.parameters?.docs,source:{originalSource:`{
  args: {
    sidebarItems: [...MOCK_HALONAV_ITEMS, {
      id: 'dock:accounts',
      name: 'Manage accounts',
      href: '/admin/accounts',
      icon: MOCK_USER_MENU_ITEMS[0]!.icon,
      isPlatformAdminMenuItem: true
    }, {
      id: 'keel:jobs',
      name: 'Platform jobs',
      href: '/admin/jobs',
      icon: MOCK_USER_MENU_ITEMS[1]!.icon,
      isPlatformAdminMenuItem: true
    }]
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const page = within(canvasElement.ownerDocument.body);
    const trigger = canvas.getByRole('button', {
      name: 'Platform Admin'
    });
    await expect(trigger).not.toHaveAttribute('data-active');
    await userEvent.click(trigger);
    const menu = await page.findByRole('menu', {
      name: 'Platform Admin'
    });
    await waitFor(() => {
      expect(within(menu).getByRole('menuitem', {
        name: 'Manage accounts'
      })).toBeVisible();
      expect(within(menu).getByRole('menuitem', {
        name: 'Platform jobs'
      })).toBeVisible();
    });
    await userEvent.click(trigger);
    await waitFor(() => expect(page.queryByRole('menu', {
      name: 'Platform Admin'
    })).toBeNull());
    await expect(trigger).not.toHaveAttribute('data-active');
    trigger.blur();
  }
}`,...yo.parameters?.docs?.source}}},bo.parameters={...bo.parameters,docs:{...bo.parameters?.docs,source:{originalSource:`{
  args: PlatformAdmin.args,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const page = within(canvasElement.ownerDocument.body);
    const trigger = canvas.getByRole('button', {
      name: 'Platform Admin'
    });
    trigger.focus();
    await userEvent.keyboard('{ArrowDown}');
    const first = await page.findByRole('menuitem', {
      name: 'Manage accounts'
    });
    const last = page.getByRole('menuitem', {
      name: 'Platform jobs'
    });
    await waitFor(() => expect(first).toHaveFocus());
    await userEvent.keyboard('{ArrowDown}');
    await expect(last).toHaveFocus();
    await userEvent.keyboard('{Home}');
    await expect(first).toHaveFocus();
    await userEvent.keyboard('{End}');
    await expect(last).toHaveFocus();
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(trigger).toHaveFocus());
    await waitFor(() => expect(page.queryByRole('menu', {
      name: 'Platform Admin'
    })).toBeNull());
    await userEvent.keyboard('{ArrowUp}');
    await waitFor(() => expect(page.getByRole('menuitem', {
      name: 'Platform jobs'
    })).toHaveFocus());
    await userEvent.tab();
    await waitFor(() => expect(page.queryByRole('menu', {
      name: 'Platform Admin'
    })).toBeNull());
    await expect(canvas.getByRole('button', {
      name: 'Allan Brown'
    })).toHaveFocus();
    await expect(trigger).not.toHaveAttribute('data-active');
  }
}`,...bo.parameters?.docs?.source}}},xo.parameters={...xo.parameters,docs:{...xo.parameters?.docs,source:{originalSource:`{
  args: {
    ...PlatformAdmin.args,
    isExpanded: false,
    forceRailHeight: 450
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const rail = canvas.getByRole('complementary', {
      name: 'Application navigation'
    });
    const account = canvas.getByRole('button', {
      name: 'Account'
    });
    await waitFor(() => expect(rail.scrollHeight).toBeGreaterThan(rail.clientHeight));
    account.focus();
    await waitFor(() => {
      const bounds = rail.getBoundingClientRect();
      const item = account.getBoundingClientRect();
      expect(item.top).toBeGreaterThanOrEqual(bounds.top);
      expect(item.bottom).toBeLessThanOrEqual(bounds.bottom);
    });
    await userEvent.click(account);
    const page = within(canvasElement.ownerDocument.body);
    await expect(await page.findByRole('menu', {
      name: /^Account(?: menu)?$/
    })).toBeVisible();
    await userEvent.keyboard('{Escape}');
    const admin = canvas.getByRole('button', {
      name: 'Platform Admin'
    });
    admin.focus();
    await userEvent.keyboard('{ArrowDown}');
    await waitFor(() => expect(page.getByRole('menuitem', {
      name: 'Manage accounts'
    })).toHaveFocus());
    await userEvent.keyboard('{Escape}');
  }
}`,...xo.parameters?.docs?.source}}},So.parameters={...So.parameters,docs:{...So.parameters?.docs,source:{originalSource:`{
  name: 'With Workspace',
  args: {
    withWorkspace: true,
    usePreferenceLabels: true
  },
  parameters: {
    docs: {
      description: {
        story: 'The rail with a keel-shaped cabbage Workspace under it: \`contentWidth={maxWidth("s")}\`, a docked left panel, and a toolbar combo labelled Keel. Collapsing the panel shows the expand icon beside the Keel menu button. This is the composition every remote ships, and the target for profiling the expand / collapse tween.'
      }
    }
  }
}`,...So.parameters?.docs?.source}}},wo.parameters={...wo.parameters,docs:{...wo.parameters?.docs,source:{originalSource:`{
  name: 'Status notification: incident',
  args: {
    withWorkspace: true,
    usePreferenceLabels: true,
    extraContent: <SampleStatusNotification sample="incident" />
  },
  parameters: {
    docs: {
      description: {
        story: 'HaloNav and a Workspace with a sample status.gocrisp.com incident in the bottom-left corner, where \`mount\` shows it in production. The card replicates the Statuspage embed frame. See \`statusNotifications\` in docs/federation.md.'
      }
    }
  },
  play: async ({
    canvasElement
  }) => {
    // The replica renders at the end of <body>, outside the story canvas.
    const page = within(canvasElement.ownerDocument.body);
    const notification = page.getByRole('complementary', {
      name: 'Status notification'
    });
    await expect(notification).toHaveTextContent(STATUS_SAMPLES.incident.title);
    await userEvent.click(within(notification).getByRole('button', {
      name: 'Dismiss'
    }));
    await waitFor(() => expect(page.queryByRole('complementary', {
      name: 'Status notification'
    })).toBeNull());
    await userEvent.click(page.getByRole('button', {
      name: 'Show status notification'
    }));
    await expect(page.getByRole('complementary', {
      name: 'Status notification'
    })).toBeVisible();
  }
}`,...wo.parameters?.docs?.source}}},To.parameters={...To.parameters,docs:{...To.parameters?.docs,source:{originalSource:`{
  name: 'Status notification: maintenance',
  args: {
    withWorkspace: true,
    usePreferenceLabels: true,
    extraContent: <SampleStatusNotification sample="maintenance" />
  },
  parameters: {
    docs: {
      description: {
        story: 'The same replica with a sample scheduled maintenance. Statuspage uses one colour for every event on this page.'
      }
    }
  }
}`,...To.parameters?.docs?.source}}},Eo.parameters={...Eo.parameters,docs:{...Eo.parameters?.docs,source:{originalSource:`{
  name: 'Status notification: live embed',
  args: {
    withWorkspace: true,
    usePreferenceLabels: true,
    extraContent: <LiveStatusNotification />
  },
  parameters: {
    docs: {
      description: {
        story: 'HaloNav and a Workspace with the real status.gocrisp.com embed. The script runs in an iframe placed where the embed draws its frame, so leaving the story removes the script, its listeners, and any download still in flight. The empty placeholder is forced on screen through the \`statusEmbedTest\` hook. A real incident shows itself, and closing it is left alone.'
      }
    }
  }
}`,...Eo.parameters?.docs?.source}}},Do.parameters={...Do.parameters,docs:{...Do.parameters?.docs,source:{originalSource:`{
  name: 'Expand collapse regression',
  args: {
    isExpanded: true,
    showItemLabels: true,
    usePreferenceLabels: false,
    withWorkspace: true
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const rail = canvas.getByTestId('halo-nav-rail');
    await waitFor(() => expect(rail.dataset.motion).toBe('ready'));
    for (const expanded of [false, true, false, true]) {
      await userEvent.click(canvas.getByRole('button', {
        name: expanded ? 'Expand sidebar' : 'Collapse sidebar'
      }));
      await waitFor(() => {
        expect(rail.dataset.motion).toBe('ready');
        expect(rail.dataset.layout).toBeUndefined();
        expect(rail.getBoundingClientRect().width).toBe(expanded ? 216 : 80);
      });

      // Read the settled layout without hovering any item: a hover used to
      // repair Firefox's stale container-query styles and hide the bug.
      const direction = expanded ? 'row' : 'column';
      const view = canvasElement.ownerDocument.defaultView!;
      const items = rail.querySelectorAll(\`.\${styles.railButton}\`);
      await expect(items.length).toBeGreaterThan(0);
      for (const item of items) {
        await expect(view.getComputedStyle(item).flexDirection).toBe(direction);
      }
      const header = rail.querySelector(\`.\${styles.header}\`)!;
      await expect(view.getComputedStyle(header).flexDirection).toBe(direction);
    }
  }
}`,...Do.parameters?.docs?.source}}},Oo.parameters={...Oo.parameters,docs:{...Oo.parameters?.docs,source:{originalSource:`{
  name: 'Collapsed sidebar',
  args: {
    isExpanded: false,
    showItemLabels: true
  },
  parameters: {
    docs: {
      description: {
        story: '~80px sidebar with captions under the icons. Toggle item labels from the context menu to switch to icon-only tooltips.'
      }
    }
  }
}`,...Oo.parameters?.docs?.source}}},ko.parameters={...ko.parameters,docs:{...ko.parameters?.docs,source:{originalSource:`{
  name: 'Account menu',
  args: {
    isExpanded: false,
    showAccountIds: true
  },
  parameters: {
    docs: {
      description: {
        story: 'Hover or keyboard-focus the logo. The menu shows the current account (the ID copies on click, for internal users) and recent accounts to switch to. It stays open while the pointer moves into it.'
      }
    }
  }
}`,...ko.parameters?.docs?.source}}},Ao.parameters={...Ao.parameters,docs:{...Ao.parameters?.docs,source:{originalSource:`{
  name: 'Temporary admin access',
  args: {
    isExpanded: true,
    adminAccess: 'temporary',
    showAdminAccessControls: true
  },
  argTypes: {
    adminAccess: {
      control: 'inline-radio',
      options: ['none', 'temporary', 'permanent']
    },
    endAdminAccess: {
      control: 'inline-radio',
      options: ['succeeds', 'fails', 'not offered']
    }
  },
  parameters: {
    docs: {
      description: {
        story: 'The user holds an escalation on the selected account. The avatar shows the amber ring and star; the user menu names the account and when the access expires, and links to its settings; the logo hover menu repeats the access under the account card, with **End now** on hover, which asks for a second click to confirm. **Grant admin access** plays what follows a successful escalation: border, star, then confetti. \`CrispFeatures.setConfettiEnabled(false)\` turns the confetti off in this browser.'
      }
    }
  }
}`,...Ao.parameters?.docs?.source}}},jo.parameters={...jo.parameters,docs:{...jo.parameters?.docs,source:{originalSource:`{
  name: 'Temporary admin access (user menu)',
  args: TemporaryAdminAccess.args,
  argTypes: TemporaryAdminAccess.argTypes,
  play: async ({
    canvasElement
  }) => {
    const page = within(canvasElement.ownerDocument.body);
    await userEvent.click(await within(canvasElement).findByRole('button', {
      name: 'Allan Brown (Temporary admin access)'
    }));
    const card = await page.findByRole('menuitem', {
      name: /Temporary admin access/
    });
    await expect(card).toHaveTextContent('ACME Demo Company 80548');
    await expect(card).toHaveTextContent(/Expires/);
    await expect(card).toHaveAttribute('href', '/a/80548/settings/account');
  }
}`,...jo.parameters?.docs?.source}}},Mo.parameters={...Mo.parameters,docs:{...Mo.parameters?.docs,source:{originalSource:`{
  name: 'Temporary admin access (account menu)',
  args: {
    ...TemporaryAdminAccess.args,
    isExpanded: false
  },
  argTypes: TemporaryAdminAccess.argTypes,
  play: async ({
    canvasElement
  }) => {
    const page = within(canvasElement.ownerDocument.body);
    await userEvent.hover(await within(canvasElement).findByRole('link', {
      name: 'Crisp home'
    }));
    const notice = await page.findByTestId('halo-nav-account-menu-admin-access');
    await expect(notice).toHaveTextContent('Temporary admin access');
    await expect(notice).toHaveTextContent(/Expires/);
    await expect(within(notice).getByRole('menuitem', {
      name: 'End now'
    })).toHaveAccessibleDescription('Ends your admin access to ACME Demo Company.');
  }
}`,...Mo.parameters?.docs?.source}}},No.parameters={...No.parameters,docs:{...No.parameters?.docs,source:{originalSource:`{
  name: 'Permanent admin access',
  args: {
    ...TemporaryAdminAccess.args,
    adminAccess: 'permanent'
  },
  argTypes: TemporaryAdminAccess.argTypes
}`,...No.parameters?.docs?.source}}},Po.parameters={...Po.parameters,docs:{...Po.parameters?.docs,source:{originalSource:`{
  name: 'Account menu (external user)',
  args: {
    isExpanded: false,
    showAccountIds: false
  },
  parameters: {
    docs: {
      description: {
        story: 'Without internal access the menu shows account names only.'
      }
    }
  }
}`,...Po.parameters?.docs?.source}}},Fo.parameters={...Fo.parameters,docs:{...Fo.parameters?.docs,source:{originalSource:`{
  name: 'Item labels off',
  args: {
    isExpanded: false,
    showItemLabels: false
  },
  parameters: {
    docs: {
      description: {
        story: 'Collapsed icon-only sidebar. Captions are omitted; hover a control for a tooltip. Expand still opens the 216px list.'
      }
    }
  }
}`,...Fo.parameters?.docs?.source}}},Io.parameters={...Io.parameters,docs:{...Io.parameters?.docs,source:{originalSource:`{
  name: 'With overspill',
  args: {
    sidebarItems: MOCK_HALONAV_OVERSPILL_ITEMS,
    forceRailHeight: 640,
    isExpanded: true,
    showItemLabels: true
  },
  parameters: {
    docs: {
      description: {
        story: 'Overspill applies only to main items. Halo Agentic AI stays fully visible.'
      }
    }
  }
}`,...Io.parameters?.docs?.source}}},Lo.parameters={...Lo.parameters,docs:{...Lo.parameters?.docs,source:{originalSource:`{
  args: {
    ...WithOverspill.args,
    sidebarItems: [...MOCK_HALONAV_OVERSPILL_ITEMS, {
      id: 'help',
      name: 'Help',
      href: '/help',
      description: 'Find answers to product questions.'
    }]
  },
  play: async ({
    canvasElement
  }) => {
    const page = within(canvasElement.ownerDocument.body);
    const trigger = await within(canvasElement).findByRole('button', {
      name: /^More \\(\\d+\\)$/
    });
    await userEvent.click(trigger);
    const description = await page.findByText('Find answers to product questions.');
    const menu = page.getByRole('menu');
    await waitFor(() => {
      expect(description).toBeVisible();
      const {
        left,
        right
      } = menu.getBoundingClientRect();
      expect(left).toBeGreaterThanOrEqual(0);
      expect(right).toBeLessThanOrEqual(canvasElement.ownerDocument.documentElement.clientWidth);
    });
  }
}`,...Lo.parameters?.docs?.source}}},Ro.parameters={...Ro.parameters,docs:{...Ro.parameters?.docs,source:{originalSource:`{
  args: {
    deskGroups: MOCK_DESK_GROUPS
  }
}`,...Ro.parameters?.docs?.source}}},zo.parameters={...zo.parameters,docs:{...zo.parameters?.docs,source:{originalSource:`{
  args: {
    deskGroups: MOCK_SINGLE_DESK_GROUP
  }
}`,...zo.parameters?.docs?.source}}},Bo.parameters={...Bo.parameters,docs:{...Bo.parameters?.docs,source:{originalSource:`{
  name: 'Without desks getter',
  args: {
    hideDesks: true
  }
}`,...Bo.parameters?.docs?.source}}},Vo.parameters={...Vo.parameters,docs:{...Vo.parameters?.docs,source:{originalSource:`{
  name: 'Missing category sections',
  args: {
    sidebarItems: MOCK_HALONAV_ITEMS.filter(item => item.category !== NAV_ITEM_CATEGORY.home && item.category !== NAV_ITEM_CATEGORY.aiStudio && item.category !== NAV_ITEM_CATEGORY.dataFoundation),
    hideDesks: true,
    registerCommandPalette: false
  },
  parameters: {
    docs: {
      description: {
        story: 'Empty home, Halo Agentic AI, and Data Foundation blocks are omitted.'
      }
    }
  }
}`,...Vo.parameters?.docs?.source}}},Ho.parameters={...Ho.parameters,docs:{...Ho.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      story: {
        inline: false
      }
    }
  },
  args: {
    brand: 'unfi',
    isExpanded: true,
    usePreferenceLabels: false,
    initialActive: MOCK_HALONAV_ITEMS[0].id
  },
  argTypes: {
    brand: {
      options: ['crisp', 'unfi', 'chex', 'dot'],
      control: {
        type: 'select',
        labels: {
          crisp: 'Crisp (no brand)',
          unfi: 'UNFI',
          chex: 'Chex',
          dot: 'Dot'
        }
      }
    }
  },
  render: function BrandPreviewCanvas(args) {
    useLayoutEffect(() => {
      const previous = knownBrand(document.documentElement.dataset.brand);
      applyBrand(knownBrand(args.brand));
      return () => applyBrand(previous);
    }, [args.brand]);
    return <HaloNavDemo {...args} />;
  }
}`,...Ho.parameters?.docs?.source}}}})))()}Wo();export{ko as AccountMenu,Po as AccountMenuExternalUser,Ho as BrandPreview,Oo as Collapsed,Do as ExpandCollapseRegression,Fo as ItemLabelsOff,Vo as MissingCategorySections,Ro as MultiGroupDesks,go as NarrowAccount,_o as NarrowBarPicker,ho as NarrowMenu,mo as NarrowPhone,po as NarrowTablet,uo as Overview,No as PermanentAdminAccess,yo as PlatformAdmin,bo as PlatformAdminKeyboard,xo as PlatformAdminShortRail,vo as Resources,zo as SingleGroupDesks,wo as StatusNotificationIncident,Eo as StatusNotificationLive,To as StatusNotificationMaintenance,Ao as TemporaryAdminAccess,Mo as TemporaryAdminAccessAccountMenu,jo as TemporaryAdminAccessUserMenu,Io as WithOverspill,Lo as WithOverspillDescriptions,So as WithWorkspace,Bo as WithoutDesksGetter,Uo as __namedExportsOrder,lo as default};