import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{n,x as r}from"./iframe-D8dhRaTH.js";import{S as i,c as a,g as o,i as s,n as c,r as l,t as u,y as d}from"./utils-C3AGZ0ee.js";import{a as f,d as p,f as m,i as h,p as g,r as _,s as v,t as y,u as b}from"./button-s4huJx7N.js";import{n as x,t as S}from"./useSharedResizeObserver-DbS1OIgj.js";import{Ct as C,J as ee,R as w,S as te,St as ne,U as T,at as E,bt as D,f as O,g as k,j as A,v as re,vt as ie,w as ae,xt as j,yt as M}from"./useTimeout-BKZKd06U.js";import{t as N}from"./react-dom-C17dY92r.js";import{d as P,l as oe,n as se,p as F}from"./custom-Da_l7VTs-CWtDo7E2.js";import{n as ce,t as le}from"./useComposedRefs-Caqf7SU2.js";import"./menu-surface-CLKETGki.js";import{d as ue,i as de,m as fe,n as I,r as pe,t as me,u as he,v as ge}from"./item-options.module.css-BGWdpXpD.js";import{a as _e,i as ve,n as ye,t as be}from"./tooltip-BrUGYozF.js";import{f as xe,g as Se}from"./usePositioner-o_-GItsT.js";import{a as Ce,c as we,l as Te,n as Ee,o as De,t as Oe}from"./HaloNav-QmD7Qaup.js";import{a as ke,d as Ae,f as je,l as Me,p as Ne,s as Pe,t as Fe,u as Ie}from"./dialog-DY8_7UX9.js";import{a as Le,i as Re,n as ze,r as Be,t as Ve}from"./toolbar-0nPlPm4-.js";import{n as He,t as Ue}from"./button-group-DMB5rttE.js";import{n as We,t as Ge}from"./useMessages-D0Y8NujO.js";import{a as Ke,t as qe}from"./resolution-BJc8h-3W.js";import{s as Je}from"./useStoredValue-ZlsD1VYP.js";import{i as Ye,r as Xe}from"./useAccountHistory-BBCDkdm4.js";import{n as Ze,t as Qe}from"./CommandPalette-CxM-pJ3L.js";import{n as $e,t as et}from"./AccountSwitch-BQl37Cn9.js";import{b as tt,c as nt,d as rt,f as it,g as at,h as ot,l as st,m as ct,u as lt}from"./keys-CJ22IOkk.js";import{a as ut,c as dt,i as ft,n as pt,o as mt,r as ht,s as gt,t as _t}from"./haloNavMocks-BXNQNG4-.js";import{n as vt,t as yt}from"./LocalizedDialogContent-Bl4cyR92.js";import{g as bt,h as xt}from"./usePaletteNavigation-D4G-NbFU.js";import{n as St,t as Ct}from"./KeyboardShortcutsDialog-xUHpb7u-.js";import{a as wt,o as Tt}from"./NavEntry-C73LnwRP.js";import{n as Et,t as Dt}from"./UserMenuBase-t02QRxe_.js";import{n as Ot,t as kt}from"./usePaletteFixture-I5dhmimt.js";function At({className:e,action:t,children:n,...r}){return(0,jt.jsxs)(`div`,{"data-slot":`menu-header`,className:u(`flex min-h-2xl items-center justify-between gap-xs`,e),...r,children:[(0,jt.jsx)(`span`,{"data-slot":`menu-header-title`,className:`text-paragraph-md text-foreground min-w-0 truncate font-semibold`,children:n}),t]})}var jt;function Mt(){return(Mt=t((()=>{r(),c(),jt=n()})))()}var Nt,L;function Pt(){return(Pt=t((()=>{Nt=e(r(),1),L=typeof window>`u`?Nt.useEffect:Nt.useLayoutEffect})))()}function Ft({icon:e,label:t,value:n,caret:r,variant:i=`outline`,size:a=`sm`,className:o,...s}){let c=n!=null&&n!==!1;return(0,It.jsx)(y,{variant:i,size:a,iconPrimary:e,iconSecondary:r??c?(0,It.jsx)(D,{icon:re,"aria-hidden":`true`,"data-slot":`picker-button-caret`,className:u(`text-foreground-muted transition-transform duration-150 motion-reduce:transition-none`,`group-aria-expanded/button:rotate-180`,`group-aria-pressed/button:rotate-180`,`group-data-popup-open/button:rotate-180`)}):void 0,className:u(`max-w-full aria-pressed:text-foreground-hover`,i===`outline`||i===`secondary`?Lt[i]:void 0,o),...s,"data-picker-button":``,children:(0,It.jsxs)(`span`,{className:`gap-2xs inline-flex min-w-0 items-center`,children:[(0,It.jsx)(`span`,{"data-slot":`picker-button-label`,className:`truncate`,children:t}),c?(0,It.jsx)(`span`,{"data-slot":`picker-button-value`,className:`text-foreground-accent max-w-[var(--picker-button-value-max-width,11.25rem)] truncate`,children:n}):null]})})}var It,Lt;function Rt(){return(Rt=t((()=>{j(),r(),_(),c(),M(),It=n(),Lt={outline:`[&[aria-pressed=true]>[data-slot=button-shell]]:bg-button-secondary`,secondary:`[&[aria-pressed=true]>[data-slot=button-shell]]:bg-button-secondary-hover`}})))()}function zt(e,t){let n=t?.trim();if(!n)return e;let r=n.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`);return e.split(RegExp(`(${r})`,`ig`)).map((e,t)=>e.toLowerCase()===n.toLowerCase()?(0,Ht.jsx)(`mark`,{"data-slot":`menu-item-highlight`,className:`bg-accent-subtlest text-foreground rounded-sm px-px`,children:e},t):(0,Ht.jsx)(Vt.Fragment,{children:e},t))}function Bt(e,t){return typeof e==`string`?zt(e,t):e}var Vt,Ht;function Ut(){return(Ut=t((()=>{Vt=e(r(),1),Ht=n(),ge()})))()}function Wt({className:e,icon:t,overline:n,label:r,meta:i,sublabel:a,active:o,highlightSearch:s,options:c,optionsLabel:l=`Options`,variant:d,...p}){let h=v()??!1,g=c!=null,_=i!=null&&n!=null,b=i!=null&&n==null,x=i==null?null:(0,R.jsx)(`span`,{"data-slot":`menu-item-meta`,className:`text-paragraph-xs text-muted-foreground shrink-0 font-normal`,children:i}),S=(0,R.jsxs)(m,{"data-slot":`menu-item`,"data-active":o||void 0,"data-variant":d,className:u(Gt(),e),...p,children:[(0,R.jsx)(f.span,{"aria-hidden":!0,"data-slot":`menu-item-background`,className:u(`pointer-events-none absolute inset-0 -z-10 rounded-md`,`bg-(--menu-item-active-bg) border border-(--menu-item-active-border)`),initial:!1,animate:{opacity:+!!o,scale:o?1:.95},transition:h?{duration:0}:fe}),(0,R.jsxs)(`span`,{"data-slot":`menu-item-body`,className:u(`flex w-full flex-col`,g&&I.body),children:[(0,R.jsxs)(`span`,{"data-slot":`menu-item-main`,className:`flex w-full items-center gap-2`,children:[t!=null&&(0,R.jsx)(`span`,{"data-slot":`menu-item-icon`,className:u(`flex shrink-0 items-center justify-center text-foreground-subtle`,`group-data-[active]/menu-item:text-foreground-selected`),children:t}),(0,R.jsxs)(`span`,{"data-slot":`menu-item-content`,className:`flex min-w-0 flex-1 flex-col`,children:[n!=null&&(0,R.jsxs)(`span`,{className:`flex min-w-0 items-center gap-2`,children:[(0,R.jsx)(`span`,{"data-slot":`menu-item-overline`,className:u(`min-w-0 flex-1 truncate text-paragraph-xs font-normal text-foreground-subtle`,`group-data-[active]/menu-item:text-foreground-selected`),children:Bt(n,s)}),_?x:null]}),(0,R.jsxs)(`span`,{className:`flex min-w-0 items-center gap-2`,children:[(0,R.jsx)(`span`,{"data-slot":`menu-item-label`,className:`min-w-0 flex-1 truncate`,children:zt(r,s)}),b?x:null]})]})]}),a!=null&&(0,R.jsx)(`span`,{"data-slot":`menu-item-sublabel`,className:u(`mt-3xs text-paragraph-xs font-normal text-muted-foreground`,`group-data-[active]/menu-item:text-foreground-selected/80`,t!=null&&`ml-[calc(var(--icon-size)+0.5rem)]`,typeof a==`string`&&`truncate`),children:Bt(a,s)})]})]});return g?(0,R.jsxs)(`div`,{"data-slot":`menu-item-row`,"data-variant":d,className:u(I.row,`group/menu-item-row relative isolate flex w-full items-center`),children:[S,(0,R.jsx)(`div`,{"data-slot":`menu-item-options`,className:u(`pointer-events-none absolute inset-y-0 right-0 z-10 flex items-center justify-end`,`rounded-r-md pr-2xs`,`opacity-0 transition-opacity duration-100`,`group-hover/menu-item-row:opacity-100`,`group-has-[:focus-visible]/menu-item-row:opacity-100`,`has-[[data-popup-open]]:opacity-100`),children:(0,R.jsxs)(pe,{children:[(0,R.jsx)(he,{"data-slot":`menu-item-options-trigger`,"aria-label":l,render:(0,R.jsx)(y,{variant:`ghost`,size:`icon-xs`}),className:`pointer-events-auto`,children:(0,R.jsx)(D,{icon:ae})}),(0,R.jsx)(de,{align:`end`,children:c})]})})]}):S}var R,Gt;function Kt(){return(Kt=t((()=>{g(),j(),p(),h(),r(),_(),ue(),a(),ge(),c(),M(),Ut(),me(),R=n(),Gt=b(u(`group/menu-item relative isolate flex w-full min-h-2xl flex-col rounded-md px-xs py-1.5`,`bg-(--menu-item-idle-bg)`,`text-left text-paragraph-sm font-normal text-foreground`,`cursor-pointer outline-none select-none`,`transition-colors duration-100`,`data-active:text-foreground-selected`,`[--icon-size:var(--icon-size-sm)]`,s,l,o))})))()}function qt({className:e,...t}){return(0,Jt.jsx)(`nav`,{"data-slot":`menu`,className:u(`flex w-full flex-col gap-px`,`has-[>[data-slot=menu-item-group]]:gap-xs`,e),...t})}var Jt;function Yt(){return(Yt=t((()=>{r(),c(),ge(),Mt(),Kt(),Jt=n()})))()}function Xt(e){return e.controlledMode??e.internalMode}function Zt(e){return e.selectedTriggerId===null?e.menuTriggers.values().next().value??null:e.menuTriggers.get(e.selectedTriggerId)??null}function Qt(e){let t=new Map,n=[];for(let r of e){let e=t.get(r.side)??0;t.set(r.side,e+1),(n[e]??=[]).push(r)}return n}function $t(e,t){if(t==null)return{compact:!1,budget:1/0,dockable:new Set(e.map(e=>e.id)),docked:new Set(e.filter(e=>Xt(e)===V.Inline).map(e=>e.id)),rendered:new Map,constrained:new Set};let n=t.rootWidth-t.minMainWidth,r=t.compactBelow!==void 0&&t.rootWidth<t.compactBelow,i=new Set,a=[],o=0;for(let s of r?[]:Qt(e)){let e=s.map(e=>t.resolveLength(e.minWidth,0)),r=e.reduce((e,t)=>e+t,0);if(o+r>n)break;o+=r;for(let[n,r]of s.entries()){if(i.add(r.id),Xt(r)!==V.Inline)continue;let o=e[n],s=r.width===r.minWidth?o:t.resolveLength(r.width,0);a.push({config:r,min:o,width:Math.max(o,s),belowMin:s<o})}}let s=r||e.length>0&&i.size===0,c=a.reduce((e,t)=>e+t.min,0),l=a.reduce((e,t)=>e+t.width,0),u=new Set(a.map(e=>e.config.id)),d=new Map,f=new Set,p=l===c?0:(n-c)/(l-c);for(let e of a)l<=n?(d.set(e.config.id,e.width),e.belowMin&&f.add(e.config.id)):(d.set(e.config.id,Math.floor(e.min+(e.width-e.min)*p)),f.add(e.config.id));return{compact:s,budget:n,dockable:i,docked:u,rendered:d,constrained:f}}function en(e,t){return e===B.Right?t.reverse():t}function tn(e){switch(e){case V.Inline:case V.Floating:return V.Floating;case V.Collapsed:return V.Collapsed}}function nn(e){return`--workspace-sidebar-w-${e}`}function rn(e){let t=nn(e);if(!(vn.has(t)||typeof CSS>`u`||typeof CSS.registerProperty!=`function`)){try{CSS.registerProperty({name:t,syntax:`*`,inherits:!1})}catch{}vn.add(t)}}function an(e){switch(e.length){case 0:return`0px`;case 1:return e[0];default:return`calc(${e.join(` + `)})`}}function on(e){return typeof window>`u`||typeof window.matchMedia!=`function`?e:window.matchMedia(`(prefers-reduced-motion: reduce)`).matches?yn:e}function sn(e,t){return e.id===t.id&&e.side===t.side&&e.title===t.title&&e.triggerTooltip===t.triggerTooltip&&e.floatingMenuTriggerId===t.floatingMenuTriggerId&&e.floatingMenuLabel===t.floatingMenuLabel&&e.panelId===t.panelId&&e.mode===t.mode&&e.renderedMode===t.renderedMode&&e.hidden===t.hidden&&e.width===t.width&&e.renderedWidth===t.renderedWidth&&e.dockable===t.dockable&&e.offset===t.offset&&e.atEdge===t.atEdge&&e.depth===t.depth}function cn(e,t,n){let r=e.get(t);return r??(r=new Set,e.set(t,r)),r.add(n),()=>{r.delete(n),r.size===0&&e.delete(t)}}function ln(e=mn.Replace){let t=new Map,n,r=new Map,i=new Map,a={left:new Set,right:new Set},o={left:gn,right:gn},s={left:_n,right:_n},c=new Map,l=new Map,u=new Set,d,f=$t([],void 0),p=!1,m=e,h=[],g=0,_=0,v=0,y=new Map,b;function x(e){return f.dockable.has(e.id)}function S(e){return p||!f.docked.has(e.id)&&Xt(e)===V.Inline}function C(e){let t=Xt(e);switch(!0){case!S(e):return t;case e.floatOnlyMode!==void 0:return e.floatOnlyMode;case t===V.Inline:return V.Collapsed;default:return t}}function ee(e){return y.get(e.id)??C(e)}function w(e){e.hideTimer!==void 0&&(clearTimeout(e.hideTimer),e.hideTimer=void 0)}function te(e){e.hidden||e.hideTimer!==void 0||(typeof window>`u`?e.hidden=!0:e.hideTimer=setTimeout(()=>{e.hideTimer=void 0,e.hidden=!0,j(e.side)},on(T().out)))}function ne(e){w(e),e.hidden=!1}function T(){return d?.durations??hn}function E(e){typeof requestAnimationFrame==`function`&&(y.has(e.id)||y.set(e.id,r.get(e.id)?.renderedMode??ee(e)),ne(e),b===void 0&&(b=requestAnimationFrame(()=>{b=requestAnimationFrame(D)})))}function D(){b=void 0,y.size!==0&&(y.clear(),j(B.Left),j(B.Right))}function O(e,t){let n=(e.order??0)-(t.order??0);if(n!==0)return n;if(e.element!=null&&t.element!=null&&e.element!==t.element){let n=e.element.compareDocumentPosition(t.element);if((n&Node.DOCUMENT_POSITION_FOLLOWING)!==0)return-1;if((n&Node.DOCUMENT_POSITION_PRECEDING)!==0)return 1}return e.seq-t.seq}function k(e){if(e!=null)for(let t of e)t()}function A(){if(!n){n={left:[],right:[]};for(let e of t.values())n[e.side].push(e);n.left.sort(O),n.right.sort(O).reverse()}return n}function re(e){let n=p;if(f=$t(e,d),p=f.compact,p&&!n){let e=[...t.values()].filter(e=>C(e)===V.Floating).sort((e,t)=>t.openedAt-e.openedAt);for(let t of e.slice(1))t.floatOnlyMode=V.Collapsed}for(let e of t.values())S(e)||(e.floatOnlyMode=void 0);return p!==n}function ie(e){if(f.constrained.has(e.id)||/[%()]/.test(e.width)){let t=f.rendered.get(e.id);if(t!==void 0)return`${t}px`}return e.width}function ae(e){return`var(${nn(e.widthSlot)}, ${ie(e)})`}function j(e,t=A()[e]){let n=[],c=[],l=[],u=[];for(let e of t){let t=C(e),i=y.get(e.id)??t,a=an(u),o=u.length;i===V.Inline&&u.push(ae(e));let s=r.get(e.id);i===V.Collapsed?s==null||s.renderedMode===V.Floating?(w(e),e.hidden=!0):te(e):ne(e),s?.mode===V.Floating&&t!==s.mode&&(e.selectedTriggerId=null);let d={id:e.id,side:e.side,title:e.title,triggerTooltip:e.triggerTooltip,floatingMenuLabel:e.floatingMenuLabel,floatingMenuTriggerId:t===V.Floating?Zt(e)?.id:void 0,panelId:e.panelId,mode:t,renderedMode:i,hidden:e.hidden,width:e.width,renderedWidth:ie(e),dockable:x(e),offset:a,atEdge:o===0,depth:o};c.push(e.id),s!=null&&sn(s,d)?n.push(s):(r.set(e.id,d),n.push(d),l.push(e.id))}let d=en(e,n),f=o[e],p=f.length!==d.length||d.some((e,t)=>f[t]!==e);p&&(o[e]=d);let m=en(e,c),h=s[e],g=h.length!==m.length||m.some((e,t)=>h[t]!==e);g&&(s[e]=m);for(let e of l)k(i.get(e));(p||g)&&k(a[e])}function M(e){let{left:t,right:n}=A(),r=re([...t,...n]);if(e)for(let t of oe(e))P(t,V.Collapsed);j(B.Left,t),j(B.Right,n),r&&k(u)}function N(e){let t=r.get(e.id);if(t?.mode!==V.Floating)return;let n={...t,floatingMenuTriggerId:Zt(e)?.id};r.set(e.id,n),o[e.side]=o[e.side].map(e=>e===t?n:e),k(i.get(e.id)),k(a[e.side])}function P(e,t){t!==V.Collapsed&&(e.openedAt=v++),S(e)?e.floatOnlyMode=tn(t):(e.controlledMode===void 0&&(e.internalMode=t),e.onModeChange?.(t))}function oe(e){return!p&&m===mn.SideBySide?[]:[...t.values()].filter(t=>t!==e&&(p||t.side===e.side)&&C(t)===V.Floating)}function se(e,t){j(e.side);let n=t.find(t=>t.side!==e.side)?.side;n&&j(n)}function F(e,n,r=null){let i=t.get(e);if(i==null)return;let a=x(i)?n:tn(n),o=C(i),s=Zt(i);if(a===V.Floating&&(r||o!==a)&&(i.selectedTriggerId=r?.id??null),o===a){a===V.Floating&&s!==Zt(i)&&N(i);return}if(i.controlledMode!==void 0&&!S(i)){i.onModeChange?.(a);return}let c=a===V.Floating?oe(i):[];a===V.Inline&&i.hidden&&E(i),a===V.Floating&&y.delete(e);for(let e of c)P(e,V.Collapsed);P(i,a),o===V.Inline||a===V.Inline?M():se(i,c)}function ce(e,n){let r=t.get(e);r!=null&&F(e,C(r)===n?V.Collapsed:n)}return{getWidthVariable(e){let n=t.get(e);return n&&nn(n.widthSlot)},register(e){let r=t.get(e.id)?.widthSlot??h.pop()??g++;rn(r);let i={widthSlot:r,id:e.id,side:e.side,title:e.title,triggerTooltip:e.triggerTooltip,floatingMenuLabel:e.floatingMenuLabel,panelId:e.panelId,menuTriggers:new Map,selectedTriggerId:null,order:e.order,seq:_++,element:e.element,width:e.width,widthProp:e.width,minWidth:e.minWidth??e.width,internalMode:e.mode??e.defaultMode,controlledMode:e.mode,floatOnlyMode:void 0,openedAt:v++,hidden:!1,hideTimer:void 0,onModeChange:e.onModeChange,onWidthChange:e.onWidthChange};t.set(i.id,i),n=void 0,M(Xt(i)===V.Floating?i:void 0)},sync(e){let r=t.get(e.id);if(r==null)return;let i=Xt(r)===V.Inline,a=e.minWidth??e.width,o=r.side!==e.side,s=o||r.order!==e.order||r.element!==e.element;s&&(n=void 0);let c=s||r.minWidth!==a||r.widthProp!==e.width;r.side=e.side,r.title=e.title,r.triggerTooltip=e.triggerTooltip,r.floatingMenuLabel=e.floatingMenuLabel,r.panelId=e.panelId,r.order=e.order,r.element=e.element,r.minWidth=a;let l=e.mode!==r.controlledMode;l&&(r.floatOnlyMode=void 0,e.mode!=null&&e.mode!==V.Collapsed&&(r.openedAt=v++)),r.controlledMode=e.mode,r.onModeChange=e.onModeChange,r.onWidthChange=e.onWidthChange,e.width!==r.widthProp&&(r.widthProp=e.width,r.width=e.width);let u=C(r),d=(l||o)&&u===V.Floating?oe(r):[];l&&r.hidden&&Xt(r)===V.Inline&&x(r)&&E(r),l&&u===V.Floating&&y.delete(r.id);for(let e of d)P(e,V.Collapsed);c||i!==(Xt(r)===V.Inline)?M():se(r,d)},unregister(e){let a=t.get(e);a!=null&&(w(a),y.delete(e),h.push(a.widthSlot),t.delete(e),n=void 0,r.delete(e),M(),k(i.get(e)))},syncDocumentOrder(){for(let e of[s.left,s.right])for(let r=1;r<e.length;r++)if(O(t.get(e[r-1]),t.get(e[r]))>0){n=void 0,M();return}},subscribeSidebar(e,t){return cn(i,e,t)},subscribeSide(e,t){return a[e].add(t),()=>{a[e].delete(t)}},getSidebar(e){return r.get(e)},getSide(e){return o[e]},getSideIds(e){return s[e]},setLayout(e){d=e,M()},resolveLength(e,t){return d?.resolveLength(e,t)},getDurations:T,subscribeCompact(e){return u.add(e),()=>{u.delete(e)}},getCompact(){return p},getDockRoom(e){let t=f.budget;for(let[n,r]of f.rendered)n!==e&&(t-=r);return t},setFloatingBehavior(e){m=e},getMenuTrigger(e){let n=t.get(e);return n?Zt(n):null},registerMenuTrigger(e,n){let r=t.get(e);if(!r)return()=>{};let i=n.id,a=Zt(r);return r.menuTriggers.set(i,n),a!==Zt(r)&&N(r),()=>{if(r.menuTriggers.get(i)!==n)return;let a=Zt(r)===n;if(r.menuTriggers.delete(i),!a)return;let o=C(r)===V.Floating;(o||r.selectedTriggerId===i)&&(r.selectedTriggerId=i,queueMicrotask(()=>{t.get(e)!==r||r.menuTriggers.has(i)||r.selectedTriggerId!==i||(r.selectedTriggerId=null,o&&C(r)===V.Floating&&(F(e,V.Collapsed),C(r)===V.Floating&&N(r)))}))}},toggleFloatingMenu(e,n){let r=t.get(e);r&&(Zt(r)===n&&C(r)===V.Floating?F(e,V.Collapsed):F(e,V.Floating,n))},setMode(e,t){F(e,t)},toggleInline(e){let n=t.get(e);n!=null&&ce(e,x(n)?V.Inline:V.Floating)},toggleFloating(e){ce(e,V.Floating)},collapse(e){F(e,V.Collapsed)},expand(e){F(e,V.Inline)},setWidth(e,n){let r=t.get(e);r!=null&&r.width!==n&&(r.width=n,r.onWidthChange?.(n),f.docked.has(e)?M():j(r.side))},setTriggerIcon(e,t){c.get(e)!==t&&(t==null?c.delete(e):c.set(e,t),k(l.get(e)))},subscribeTriggerIcon(e,t){return cn(l,e,t)},getTriggerIcon(e){return c.get(e)}}}function un(){let e=z.useContext(bn);if(e===null)throw Error(`Workspace subcomponents must be used within <Workspace>`);return e}function dn(e){let t=un(),n=z.useCallback(n=>t.subscribeSidebar(e,n),[t,e]),r=z.useCallback(()=>t.getSidebar(e),[t,e]),i=z.useCallback(()=>void 0,[]),a=z.useSyncExternalStore(n,r,i);return z.useMemo(()=>{if(a!=null)return{...a,setMode:n=>t.setMode(e,n),toggleInline:()=>t.toggleInline(e),toggleFloating:()=>t.toggleFloating(e),collapse:()=>t.collapse(e),expand:()=>t.expand(e)}},[a,t,e])}function fn(e){let t=un(),n=z.useCallback(n=>t.subscribeSide(e,n),[t,e]),r=z.useCallback(()=>t.getSideIds(e),[t,e]),i=z.useCallback(()=>_n,[]);return z.useSyncExternalStore(n,r,i)}function pn(e){let t=un(),n=z.useCallback(n=>t.subscribeTriggerIcon(e,n),[t,e]),r=z.useCallback(()=>t.getTriggerIcon(e),[t,e]),i=z.useCallback(()=>void 0,[]);return z.useSyncExternalStore(n,r,i)}var z,B,V,mn,hn,gn,_n,vn,yn,bn;function xn(){return(xn=t((()=>{z=e(r(),1),B={Left:`left`,Right:`right`},V={Inline:`inline`,Collapsed:`collapsed`,Floating:`floating`},mn={Replace:`replace`,SideBySide:`side-by-side`},hn={base:320,out:480},gn=[],_n=[],vn=new Set,yn=1,bn=z.createContext(null)})))()}function Sn(e=jn.M){return e}function Cn(){zn==null&&typeof ResizeObserver<`u`&&typeof document<`u`&&(zn=new ResizeObserver(()=>{Rn=null}),zn.observe(document.documentElement))}function wn(){if(Rn==null){Cn();let e=Number.parseFloat(getComputedStyle(document.documentElement).fontSize);Rn=Number.isFinite(e)&&e>0?e:In}return Rn}function Tn(e){return e.closest(`[data-slot="${Nn}"]`)?.querySelector(`:scope > [data-slot="${Pn}"]`)??e}function En(e,t,n){let r=Fn.exec(t);if(r==null)return null;let i=Number.parseFloat(r[1]);switch(r[2].toLowerCase()){case`px`:return i;case`rem`:return i*wn();case`%`:return i*(n??Tn(e).clientWidth)/100;case`vw`:return i*window.innerWidth/100;case`vh`:return i*window.innerHeight/100;default:return null}}function Dn(){return Ln??(Ln=document.createElement(`div`),Ln.setAttribute(`data-slot`,`workspace-length-probe`),Ln.setAttribute(`aria-hidden`,`true`),Ln.style.cssText=`position:absolute;visibility:hidden;pointer-events:none;height:0`),Ln}function On(e,t,n,r){let i=t.trim();if(i===``)return n;if(i.endsWith(`px`)){let e=Number.parseFloat(i);return Number.isFinite(e)?e:n}let a=En(e,i,r);if(a!=null)return Number.isFinite(a)&&a>0?a:n;let o=Dn();o.style.width=i,Tn(e).appendChild(o);let s=o.getBoundingClientRect().width;return o.remove(),s>0?s:n}function kn(e,t){let n=/^(\d*\.?\d+)(ms|s)$/i.exec(e.trim());if(n==null)return t;let r=Number.parseFloat(n[1]);return n[2].toLowerCase()===`s`?r*1e3:r}function An(e){let t=getComputedStyle(e);return{base:kn(t.getPropertyValue(`--workspace-duration`),hn.base),out:kn(t.getPropertyValue(`--workspace-duration-out`),hn.out)}}var jn,Mn,Nn,Pn,Fn,In,Ln,Rn,zn;function Bn(){return(Bn=t((()=>{xn(),jn={XS:`xs`,S:`s`,M:`m`,L:`l`,Full:`full`},Mn={Content:`content`,Full:`full`},Nn=`workspace`,Pn=`workspace-measure`,Fn=/^(-?\d*\.?\d+)(px|rem|%|vw|vh)$/i,In=16,Ln=null,Rn=null,zn=null})))()}var H;function Vn(){return(Vn=t((()=>{H={chevron:`_686H8G_chevron`,content:`_686H8G_content`,contentInner:`_686H8G_contentInner`,handle:`_686H8G_handle`,icon:`_686H8G_icon`,main:`_686H8G_main`,measure:`_686H8G_measure`,panel:`_686H8G_panel`,spacer:`_686H8G_spacer`,unregistered:`_686H8G_unregistered`,workspace:`_686H8G_workspace`}})))()}function Hn(e,t){let n=e;for(;n!=null&&n!==document.body&&n!==document.documentElement;){let e=t===`previous`?n.previousElementSibling:n.nextElementSibling;if(e instanceof HTMLElement)return e;n=n.parentElement}return null}function Un(e,t,n,r){if(t==null)return n===`start`?Math.max(0,Math.round(e.left)):Math.max(0,Math.round(r-e.right));let i=t.getBoundingClientRect();return n===`start`?Math.max(0,Math.round(e.left-i.right)):Math.max(0,Math.round(i.left-e.right))}function Wn(e,t){if(t.width===0&&t.height===0)return null;let n=document.documentElement.clientWidth;return{start:Un(t,Hn(e,`previous`),`start`,n),end:Un(t,Hn(e,`next`),`end`,n)}}function Gn(e,t,n){n.startPx!==t.start&&(n.startPx=t.start,e.style.setProperty(lr,`${t.start}px`)),n.endPx!==t.end&&(n.endPx=t.end,e.style.setProperty(ur,`${t.end}px`))}function Kn(){return{chain:[],hosts:[],startPx:NaN,endPx:NaN}}function qn(e){let t=e.getBoundingClientRect().left+e.clientLeft;return{left:t,right:t+e.clientWidth}}function Jn(e){let t=getComputedStyle(e).getPropertyValue(`--workspace-edge-cover`).trim();return On(e,t===``?fr:t,0)}function Yn(e,t){if(t.length===0)return!1;let n=e.parentElement;for(let e of t){if(n!==e)return!1;n=n.parentElement}return!0}function Xn(e){delete e.dataset.workspaceClipHost,e.style.removeProperty(dr)}function Zn(e){for(let t of e.hosts)Xn(t);e.chain=[],e.hosts=[],e.startPx=NaN,e.endPx=NaN}function Qn(e,t,n,r){if(r.startPx===n.start&&r.endPx===n.end&&Yn(e,r.chain))return null;let i=Jn(e),a=t.left-n.start-i,o=t.right+n.end+i,s=[],c=[],l=e.parentElement;for(;l!=null&&l!==document.documentElement;){s.push(l);let e=qn(l),t=Math.max(0,Math.round(e.left-a)),n=Math.max(0,Math.round(o-e.right));if(t===0&&n===0)break;let r=getComputedStyle(l).overflowX;(r===`hidden`||r===`clip`)&&c.push({element:l,margin:`${Math.max(t,n)}px`}),l=l.parentElement}return{chain:s,hosts:c}}function $n(e,t,n){let r=e.hosts.map(e=>e.element);for(let e of n.hosts)r.includes(e)||Xn(e);for(let t of e.hosts)t.element.style.getPropertyValue(dr)!==t.margin&&t.element.style.setProperty(dr,t.margin),t.element.dataset.workspaceClipHost??(t.element.dataset.workspaceClipHost=``);n.chain=e.chain,n.hosts=r,n.startPx=t.start,n.endPx=t.end}function er(e,t,n,r,i){let[a,o]=U.useState(!0),s=U.useRef({startPx:-1,endPx:-1}),c=U.useRef(Kn()),l=U.useCallback(()=>{let a=e.current;if(a==null)return;let o=a.getBoundingClientRect();if(o.width===0&&o.height===0)return;let l=Tn(a).clientWidth,u=An(a),d=Wn(a,o),f=d==null?null:Qn(a,o,d,c.current),p=(e,t)=>On(a,e,t,l);t.setLayout({rootWidth:Math.max(0,o.width-i),minMainWidth:p(n,0),compactBelow:r===void 0?void 0:p(r,0),resolveLength:p,durations:u}),d!=null&&(f!=null&&$n(f,d,c.current),Gn(a,d,s.current))},[e,t,n,r,i]),u=U.useRef(0),d=U.useCallback(()=>{let t=e.current;t!=null&&(l(),t.dataset.resizing!==`true`&&(t.dataset.resizing=`true`),cancelAnimationFrame(u.current),u.current=requestAnimationFrame(()=>{u.current=requestAnimationFrame(()=>{delete t.dataset.resizing})}))},[e,l]);return L(l,[l]),x(e,d),U.useEffect(()=>()=>{cancelAnimationFrame(u.current),Zn(c.current)},[]),U.useEffect(()=>{let e=requestAnimationFrame(()=>{e=requestAnimationFrame(()=>o(!1))});return()=>cancelAnimationFrame(e)},[]),a}function tr(e,t){let n=U.useCallback(n=>e.subscribeSide(t,n),[e,t]),r=U.useCallback(()=>e.getSide(t).some(e=>e.renderedMode===V.Inline),[e,t]);return U.useSyncExternalStore(n,r,()=>!1)}function nr(e,t){let n=U.useCallback(n=>e.subscribeSide(t,n),[e,t]),r=U.useCallback(()=>e.getSideIds(t).length,[e,t]);return U.useSyncExternalStore(n,r,()=>null)}function rr({className:e,contentWidth:t=jn.Full,toolbarWidth:n=Mn.Content,minMainWidth:r=sr,compactBelow:i,floatingBehavior:a=mn.Replace,style:o,ref:s,children:c,...l}){let[d]=U.useState(()=>ln(a));L(()=>{d.setFloatingBehavior(a)},[d,a]);let f=U.useRef(null),p=ce(f,s),[m,h]=U.useState(0),g=er(f,d,r,i,m),_=nr(d,B.Left),v=_??0,y=nr(d,B.Right)??0,b=v>1||y>1;L(()=>{let e=f.current;if(!b||!e)return;let t=new MutationObserver(t=>{for(let n of t)for(let t of n.removedNodes)if(t.parentNode===e&&t.nodeType===1&&t.getAttribute(`data-slot`)===`workspace-sidebar`){d.syncDocumentOrder();return}});return t.observe(e,{childList:!0}),()=>t.disconnect()},[d,b]);let x=U.useSyncExternalStore(d.subscribeCompact,d.getCompact,()=>!1),S=tr(d,B.Left),C=tr(d,B.Right),ee=[v&&`repeat(${v}, auto)`,S?`0px`:`var(--workspace-gutter-inline-start, var(--workspace-gutter))`,`minmax(0, 1fr)`,C?`0px`:`var(--workspace-gutter-inline-end, var(--workspace-gutter))`,y&&`repeat(${y}, auto)`,`var(--workspace-scrollbar-width)`].filter(Boolean).join(` `);return(0,or.jsx)(bn.Provider,{value:d,children:(0,or.jsx)(cr.Provider,{value:h,children:(0,or.jsxs)(`div`,{ref:p,"data-slot":`workspace`,"data-content-width":t,"data-toolbar-width":n,"data-compact":x||void 0,"data-docked-left":S||void 0,"data-docked-right":C||void 0,"data-settling":g||void 0,className:u(H.workspace,_===null&&H.unregistered,`relative isolate h-full min-h-0 w-full min-w-0`,`overflow-clip`,`[--workspace-gutter:var(--spacing-xs)]`,`[--workspace-edge-cover:calc(var(--spacing-xs)_+_var(--radius-lg))]`,`[--workspace-toolbar-height:calc(var(--spacing-2xl)_+_var(--spacing-md)_*_2)]`,`[--workspace-duration:320ms]`,`[--workspace-duration-out:480ms]`,`[--workspace-easing:cubic-bezier(0.16,1,0.3,1)]`,e),style:{...o,gridTemplateColumns:ee,"--workspace-main-column":v+1,"--workspace-scrollbar-width":`${m}px`},...l,children:[c,(0,or.jsx)(`div`,{"data-slot":`workspace-measure`,"aria-hidden":`true`,className:H.measure})]})})})}function ir({className:e,...t}){return(0,or.jsx)(`div`,{"data-slot":`workspace-main`,className:u(H.main,e),...t})}function ar({className:e,children:t,scrollKey:n,ref:r,...a}){let o=U.useContext(cr),s=U.useRef(null),c=ce(s,r),l=U.useRef(n),d=U.useRef(0),f=U.useRef(void 0),p=U.useCallback(e=>{let t=s.current;if(t==null)return;let n=e?.borderBoxSize?.[0],r=e?.contentBoxSize?.[0],i=n&&r?n.inlineSize-r.inlineSize:void 0;if(i!==void 0&&i===f.current)return;f.current=i;let a=0;if(i!==0&&(a=t.offsetWidth-t.clientWidth,a>0)){let e=parseFloat(getComputedStyle(t).borderInlineStartWidth)||0;a=Math.max(0,a-e)}a!==d.current&&(d.current=a,o(a))},[o]);return L(()=>{p()},[p,e,a.style]),L(()=>()=>{d.current!==0&&(d.current=0,o(0))},[o]),x(s,p),L(()=>{if(Object.is(l.current,n))return;l.current=n;let e=s.current;n!==void 0&&e!=null&&(e.scrollTop=0)},[n]),(0,or.jsx)(`div`,{ref:c,"data-slot":`workspace-content`,className:u(H.content,i,e),...a,children:(0,or.jsx)(`div`,{"data-slot":`workspace-content-inner`,className:H.contentInner,children:t})})}var U,or,sr,cr,lr,ur,dr,fr;function pr(){return(pr=t((()=>{U=e(r(),1),Pt(),a(),S(),c(),le(),Bn(),xn(),Vn(),or=n(),sr=`24rem`,cr=U.createContext(()=>{}),lr=`--workspace-edge-gap-inline-start`,ur=`--workspace-edge-gap-inline-end`,dr=`--workspace-host-clip-margin`,fr=`calc(var(--spacing-xs, 0.5rem) + var(--radius-lg, 0.75rem))`})))()}function mr({open:e,side:t,className:n}){return(0,hr.jsxs)(`span`,{"aria-hidden":`true`,"data-flipped":t===B.Right,className:u(`icon-slot`,H.icon,n),children:[(0,hr.jsx)(`svg`,{viewBox:gr,xmlns:`http://www.w3.org/2000/svg`,fill:`currentColor`,focusable:`false`,className:`size-full`,children:(0,hr.jsx)(`path`,{d:_r})}),(0,hr.jsx)(`svg`,{viewBox:yr,xmlns:`http://www.w3.org/2000/svg`,fill:`currentColor`,focusable:`false`,"data-open":e,className:u(`size-full`,H.chevron),children:(0,hr.jsx)(`path`,{d:vr})})]})}var hr,gr,_r,vr,yr;function br(){return(br=t((()=>{c(),xn(),Vn(),hr=n(),gr=`0 0 576 512`,_r=`M520 128c0-39.8-32.2-72-72-72l-264 0 0 400 264 0c39.8 0 72-32.2 72-72l0-256zM56 384c0 39.8 32.2 72 72 72l8 0 0-400-8 0c-39.8 0-72 32.2-72 72l0 256zm512 0c0 66.3-53.7 120-120 120l-320 0C61.7 504 8 450.3 8 384L8 128C8 61.7 61.7 8 128 8L448 8c66.3 0 120 53.7 120 120l0 256z`,vr=`M368.6 157.6c10.2-8.5 25.3-7.1 33.8 3.1s7.1 25.3-3.1 33.8l-73.9 61.6 73.9 61.6c10.2 8.5 11.5 23.6 3.1 33.8s-23.6 11.5-33.8 3.1l-81.2-67.7c-19.2-16-19.2-45.4 0-61.4l81.2-67.7z`,yr=`52.5 0 576 512`})))()}var xr;function Sr(){return(Sr=t((()=>{xr={menu:`_IIqOW_menu`}})))()}function Cr(){let e=W.useContext(Kr);if(e===null)throw Error(`WorkspaceSidebar subcomponents must be used within <WorkspaceSidebar>`);return e}function wr(e,t,n){return Math.min(Math.max(e,t),n)}function Tr(e,t,n,r){return e.resolveLength(n,r)??On(t,n,r)}function Er(e,t,n,r){let i=Tr(e,t,n,NaN);return Number.isFinite(i)?i:r.offsetWidth}function Dr({id:e,side:t,title:n,width:r,minWidth:i,maxWidth:a}){let o=un(),c=W.useRef(null),l=W.useRef(null);L(()=>()=>l.current?.(),[o,e,t]);let d=W.useCallback(()=>{let t=c.current?.closest(`[data-slot="workspace-sidebar"]`);if(t==null)return null;let n=t.closest(`[data-slot="workspace"]`)??t,s=Tr(o,n,i,0),l=o.getDockRoom(e);return{spacer:t,root:n,min:s,max:Math.max(s,Math.min(Tr(o,n,a,2**53-1),l)),current:Er(o,n,r,t)}},[o,e,i,a,r]),f=W.useCallback((e,t,n)=>{let r=c.current;r!=null&&(r.setAttribute(`aria-valuenow`,String(Math.round(e))),r.setAttribute(`aria-valuemin`,String(Math.round(t))),r.setAttribute(`aria-valuemax`,String(Math.round(n))))},[]);L(()=>{let e=d();e!=null&&f(e.current,e.min,e.max)},[d,f]);function p(n){if(n.button!==0||l.current)return;let r=o.getWidthVariable(e);if(!r)return;let i=c.current,a=d();if(i==null||a==null||a.root.dataset.sidebarDragging)return;let{root:s,min:u,max:p}=a,{pointerId:m}=n,h=i.ownerDocument.defaultView??window,g=[...s.querySelectorAll(`:scope > [data-slot="workspace-sidebar"][data-side="${t}"]`)],_=n.clientX,v=a.current,y=Math.round(v);n.preventDefault(),s.dataset.sidebarDragging=`true`,i.dataset.dragging=`true`;let b=e=>{if(e.pointerId!==m)return;let n=t===B.Left?e.clientX-_:_-e.clientX,a=Math.round(wr(v+n,u,p));if(a!==y){y=a;for(let e of g)e.style.setProperty(r,`${a}px`);i.setAttribute(`aria-valuenow`,String(a))}},x=()=>{if(l.current===x){l.current=null,h.removeEventListener(`pointermove`,b),h.removeEventListener(`pointerup`,S),h.removeEventListener(`pointercancel`,S);for(let e of g)e.style.removeProperty(r);delete s.dataset.sidebarDragging,delete i.dataset.dragging,i.hasPointerCapture?.(m)&&i.releasePointerCapture(m)}},S=t=>{if(t.pointerId===m)try{y!==Math.round(v)&&(0,zr.flushSync)(()=>o.setWidth(e,`${y}px`))}finally{x()}};l.current=x,f(v,u,p),h.addEventListener(`pointermove`,b),h.addEventListener(`pointerup`,S),h.addEventListener(`pointercancel`,S);try{i.setPointerCapture(m)}catch{}}function m(n){let{key:r}=n;if(r!==`ArrowLeft`&&r!==`ArrowRight`&&r!==`Home`&&r!==`End`)return;let i=d();if(!i)return;n.preventDefault();let{min:a,max:s,current:c}=i,l=c+(r===(t===B.Left?`ArrowRight`:`ArrowLeft`)?Wr:-16);r===`Home`&&(l=a),r===`End`&&(l=s);let u=Math.round(wr(l,a,s));u!==Math.round(c)&&(o.setWidth(e,`${u}px`),f(u,a,s))}return(0,G.jsx)(`div`,{ref:c,"data-slot":`workspace-sidebar-resize`,"data-side":t,role:`separator`,tabIndex:0,"aria-orientation":`vertical`,"aria-label":`Resize ${n}`,className:u(H.handle,s,`group/workspace-resize flex items-center justify-center`),onPointerDown:p,onKeyDown:m,children:(0,G.jsx)(`div`,{"data-slot":`workspace-sidebar-resize-grip`,className:u(`z-10 flex h-6 w-2 items-center justify-center rounded-full`,`border border-border-bold bg-card shadow-sm`,`scale-95 opacity-0 transition-all duration-400`,`group-hover/workspace-resize:scale-100 group-hover/workspace-resize:opacity-100`,`group-hover/workspace-resize:border-border-hover`,`group-focus-visible/workspace-resize:scale-100`,`group-focus-visible/workspace-resize:opacity-100`,`group-data-[dragging=true]/workspace-resize:scale-100`,`group-data-[dragging=true]/workspace-resize:opacity-100`,`group-data-[dragging=true]/workspace-resize:border-border-active`,`motion-reduce:transition-none`),children:(0,G.jsx)(`span`,{className:`bg-muted-foreground/60 h-2.5 w-px rounded-full`})})})}function Or({id:e,side:t=B.Left,title:n,triggerTooltip:r,floatingMenuLabel:i,triggerIcon:a,mode:o,defaultMode:s=V.Inline,onModeChange:c,width:l=Vr,minWidth:f=Hr,maxWidth:p=Ur,onWidthChange:m,resizable:h=!0,surface:g=Br.Card,keepMounted:_=!0,dismissOnOutsidePointerDown:v=!0,dismissOnMenuItemClick:y=!0,order:b,className:x,children:S,onClick:C,onKeyDown:ee,onPointerDownCapture:w,onFocusCapture:te,...ne}){let T=un(),E=W.useId(),D=i?.trim()?i:void 0,O=W.useRef(null),k=W.useRef(null),A=W.useRef(null),re=W.useRef({onModeChange:c,onWidthChange:m});re.current={onModeChange:c,onWidthChange:m};let ie=W.useCallback(e=>re.current.onModeChange?.(e),[]),ae=W.useCallback(e=>re.current.onWidthChange?.(e),[]),j=g===Br.Card?`var(--workspace-gutter)`:`0px`,M=W.useRef(!1);L(()=>()=>{M.current=!1,A.current=null,T.unregister(e)},[T,e]),L(()=>{let i={id:e,side:t,title:n,panelId:E,floatingMenuLabel:D,triggerTooltip:r,width:l,minWidth:f,order:b,mode:o,element:O.current,onModeChange:ie,onWidthChange:ae};M.current?T.sync(i):(T.register({...i,defaultMode:s}),M.current=!0)},[T,e,t,n,E,D,r,l,f,b,o,s,ie,ae]),L(()=>{T.setTriggerIcon(e,a)},[T,e,a]),L(()=>()=>T.setTriggerIcon(e,void 0),[T,e]);let N=dn(e),P=N?.mode??o??s,oe=N?.renderedMode??P,se=N?.renderedWidth??l,F=N?.dockable??!0,ce=N?.offset??`0px`,le=N?.atEdge??!0,ue=N?.depth??0,de=T.getWidthVariable(e),fe=oe===V.Collapsed,I=oe===V.Floating,pe=I?T.getMenuTrigger(e):null,me=Ar(k,pe,t,e,T,v),he=(N?.hidden??fe)||I&&pe===null,ge=fe&&!he&&P!==V.Collapsed,_e=Mr(fe,T),ve=Nr(oe===V.Inline,T),ye=_||!he,be=Ir(ce,fe),xe=Ir(le,fe),Se=he||ge?ce:be,Ce=he||ge?le:xe;kr(k,pe?.id,T,e),L(()=>{let t=A.current;t&&P!==V.Inline&&(A.current=null,P===V.Collapsed&&queueMicrotask(()=>{T.getSidebar(e)?.mode===V.Collapsed&&Lr(t,T.getMenuTrigger(e))}))},[P,T,e]);let we=W.useMemo(()=>({id:e,side:t,title:n,menuOpen:I,collapseFrom:A}),[e,t,n,I]);return(0,G.jsx)(Kr.Provider,{value:we,children:(0,G.jsxs)(`div`,{ref:O,"data-slot":`workspace-sidebar`,"data-side":t,"data-mode":oe,"data-dockable":F,className:H.spacer,style:{"--workspace-sidebar-width":de?`var(${de}, ${se})`:se,"--workspace-sidebar-order":b,"--workspace-sidebar-offset":Se,"--workspace-sidebar-inset":j,"--workspace-sidebar-depth":ue},children:[(0,G.jsx)(`aside`,{ref:k,id:E,role:I?`dialog`:void 0,"data-slot":`workspace-sidebar-panel`,"data-surface":`card`,"data-side":t,"data-mode":oe,"data-hidden":he?`true`:void 0,"data-clipping":_e?`true`:void 0,"data-dockable":F,"data-at-edge":Ce,"data-variant":g,"aria-label":I?D??n:n,inert:he,"aria-hidden":I&&pe===null?!0:void 0,tabIndex:-1,onFocusCapture:I?e=>{me(e.nativeEvent),te?.(e)}:te,onPointerDownCapture:I?e=>{me(e.nativeEvent),w?.(e)}:w,onClick:t=>{C?.(t),I&&jr(t.currentTarget,t.target)&&T.collapse(e)},onKeyDown:t=>{I&&t.key===`Escape`&&!t.defaultPrevented&&t.currentTarget.contains(t.target)&&(t.preventDefault(),t.stopPropagation(),T.collapse(e)),ee?.(t)},className:u(I?xr.menu:H.panel,`gap-2xs overflow-hidden bg-card text-card-foreground outline-none`,I?[d,`py-sm`]:[`pt-xs pb-sm`,`data-[variant=card]:rounded-lg data-[variant=card]:border data-[variant=card]:border-border-subtle`,`data-[variant=plain]:border-border-subtle`,`data-[variant=plain]:data-[side=left]:border-e data-[variant=plain]:data-[side=right]:border-s`],x),...ne,"data-workspace-menu-dismiss":y?`true`:`false`,children:ye&&S}),h&&ve&&(0,G.jsx)(Dr,{id:e,side:t,title:n,width:se,minWidth:f,maxWidth:p})]})})}function kr(e,t,n,r){W.useEffect(()=>{let i=e.current,a=t&&n.getMenuTrigger(r);if(!a||!i)return;let o=i.ownerDocument,s=o.activeElement,c=s instanceof HTMLElement&&s!==o.body&&!i.contains(s)?s:a,l=requestAnimationFrame(()=>{let e=o.activeElement;i.contains(e)||e!==s&&e!==o.body||i.focus({preventScroll:!0})});return()=>{if(cancelAnimationFrame(l),i.isConnected&&!i.inert&&i.dataset.mode!==V.Collapsed)return;let e=c.isConnected?c:n.getMenuTrigger(r);if(!e?.isConnected)return;let t=o.activeElement;(i.contains(t)||t===o.body)&&e.focus({preventScroll:!0})}},[e,t,n,r])}function Ar(e,t,n,r,i,a){let o=W.useRef(null);return L(()=>{let s=e.current,c=t?.closest(`[data-slot="workspace-sidebar-trigger"]`),l=s?.closest(`[data-slot="workspace"]`);if(!t||!s||!c||!l)return;o.current=l;let u=l.ownerDocument.defaultView,d,f=Se(c,l,()=>{if(!c.isConnected)return;let e=l.getBoundingClientRect(),t=c.getBoundingClientRect(),r=n===B.Left?t.left-e.left:e.right-t.right,i=u?.visualViewport,a=i?.offsetTop??0,o=a+(i?.height??u?.innerHeight??e.height),f=Math.min(e.bottom,o)-t.bottom,p=t.top-Math.max(e.top,a),m=!1;if(f<p){if(d===void 0){let e=getComputedStyle(s);d=On(l,e.getPropertyValue(`--menu-gap`),0)+On(l,e.getPropertyValue(`--menu-gutter`),0)}let e=s.querySelector(`:scope > [data-slot="workspace-sidebar-content"]`),n=s.scrollHeight-(e?.clientHeight??0)+Math.min(e?.scrollHeight??0,t.height);m=f<d+n}s.toggleAttribute(`data-menu-above`,m);let h=m?e.bottom-t.top:t.bottom-e.top;s.style.setProperty(`--menu-available-height`,`${Math.max(0,m?p:f)}px`),s.style.setProperty(`--menu-anchor-inset`,`${r}px`),s.style.setProperty(`--menu-anchor-distance`,`${Math.max(0,h)}px`)}),p=e=>{let t=e.target;!(t instanceof Node)||c.contains(t)||s.contains(t)||qr.get(e)?.has(l)||(t instanceof Element?t.closest(`[data-slot="workspace-sidebar-trigger"], [data-slot="workspace-sidebar-panel"], [data-slot="workspace-sidebar-resize"]`):null)?.closest(`[data-slot="workspace"]`)!==l&&(t instanceof Element&&t.closest(`button`)?.getAttribute(`aria-controls`)===s.id||i.collapse(r))};return a&&(document.addEventListener(`pointerdown`,p),document.addEventListener(`focusin`,p)),()=>{f(),o.current=null,document.removeEventListener(`pointerdown`,p),document.removeEventListener(`focusin`,p),s.style.removeProperty(`--menu-available-height`),s.style.removeProperty(`--menu-anchor-inset`),s.style.removeProperty(`--menu-anchor-distance`),s.removeAttribute(`data-menu-above`)}},[e,t,n,r,i,a]),e=>{let t=o.current;if(!t)return;let n=qr.get(e);n?n.add(t):qr.set(e,new Set([t]))}}function jr(e,t){if(!(t instanceof Element)||!e.contains(t))return!1;let n=t.closest(Jr);if(n==null||n.matches(Yr)||e.contains(n.closest(`[data-slot="workspace"]`)))return!1;let r=n;for(;r!=null&&e.contains(r);){let t=r.getAttribute(Zr);if(t===`true`||t===``)return!0;if(t===`false`)return!1;let n=r.getAttribute(Xr);if(n!=null&&n!==`false`)return!1;if(r===e)break;r=r.parentElement}return!0}function Mr(e,t){let[n,r]=W.useState(e),i=W.useRef(e);return i.current=e||n,W.useEffect(()=>{if(e){r(!0);return}if(!i.current)return;let n=window.setTimeout(()=>r(!1),on(t.getDurations().base));return()=>window.clearTimeout(n)},[e,t]),e||n}function Nr(e,t){let[n,r]=W.useState(e);return W.useEffect(()=>{if(!e){r(!1);return}if(n)return;let i=window.setTimeout(()=>r(!0),on(t.getDurations().base));return()=>window.clearTimeout(i)},[e,t,n]),e&&n}function Pr({className:e,children:t,action:n,showModeButton:r=!0,...i}){let a=W.useContext(Kr)?.menuOpen;return(0,G.jsx)(At,{"data-slot":`workspace-sidebar-header`,className:u(`shrink-0 px-sm`,e,a&&`hidden`),hidden:a||void 0,action:(0,G.jsxs)(G.Fragment,{children:[n,r&&(0,G.jsx)(Fr,{})]}),...i,children:t})}function Fr({className:e,onClick:t,...n}){let{id:r,side:i,title:a,menuOpen:o,collapseFrom:s}=Cr(),c=un();return(0,G.jsx)(y,{variant:`ghost`,size:`icon-sm`,"data-workspace-collapse":``,"aria-label":`Collapse ${a}`,className:u(`shrink-0`,Gr,e,o&&`hidden`),hidden:o||void 0,iconPrimary:(0,G.jsx)(mr,{open:!0,side:i}),onClick:e=>{s.current=e.currentTarget,c.collapse(r),t?.(e)},...n})}function Ir(e,t){let[n,r]=W.useState(e);return W.useEffect(()=>{t||r(e)},[t,e]),t?n:e}function Lr(e,t){let n=e.ownerDocument.activeElement;!t||n&&n!==e.ownerDocument.body&&n!==e||t.closest(`[data-slot="workspace-sidebar-trigger"]`)?.querySelector(`[data-workspace-expand]`)?.focus({preventScroll:!0})}function Rr({className:e,...t}){return(0,G.jsx)(`div`,{"data-slot":`workspace-sidebar-content`,className:u(`min-h-0 flex-1 overflow-auto px-sm`,i,e),...t})}var W,zr,G,Br,Vr,Hr,Ur,Wr,Gr,Kr,qr,Jr,Yr,Xr,Zr;function Qr(){return(Qr=t((()=>{xe(),W=e(r(),1),zr=N(),_(),Mt(),Pt(),a(),c(),br(),Bn(),xn(),Sr(),Vn(),G=n(),Br={Card:`card`,Plain:`plain`},Vr=`18rem`,Hr=`14rem`,Ur=`28rem`,Wr=16,Gr=`size-7`,Kr=W.createContext(null),qr=new WeakMap,Jr=`[data-slot="menu-item"]`,Yr=`:disabled, [aria-disabled="true"], [data-disabled]`,Xr=`data-workspace-keep-open`,Zr=`data-workspace-menu-dismiss`})))()}function $r({id:e,alwaysVisible:t=!1,size:n=`icon-sm`,tooltip:r,icon:i,className:a,ref:o,onClick:s,onKeyDown:c,...l}){let d=un(),f=dn(e),p=ei.useId(),m=f?.panelId,h=ei.useRef(null),g=ei.useCallback(t=>{if(!t||!m)return;h.current=t;let n=d.registerMenuTrigger(e,t);return()=>{h.current===t&&(h.current=null),n()}},[d,e,m]),_=f?.mode===V.Inline,v=!!f?.floatingMenuLabel&&!_,b=ce(o,v?void 0:g),x=pn(e),S=ei.useCallback(t=>{if(t)return()=>{t.contains(document.activeElement)&&queueMicrotask(()=>{if(t.isConnected)return;let n=d.getSidebar(e);if(n?.mode!==V.Inline||!n.panelId||document.activeElement!==document.body)return;let r=document.getElementById(n.panelId);r&&(Array.from(r.querySelectorAll(`[data-workspace-collapse]:not(:disabled)`)).find(e=>e.closest(`[data-slot="workspace-sidebar-panel"]`)===r)??r).focus({preventScroll:!0})})}},[d,e]);if(f==null)return null;let{mode:C,side:ee,title:w,triggerTooltip:te,floatingMenuLabel:ne,floatingMenuTriggerId:T}=f;if(!t&&_)return null;let E=C===V.Floating&&T===p,O=!_&&!f.dockable,k=_||O&&E,A=O?`${E?`Close`:`Open`} ${w} menu`:`${_?`Collapse`:`Expand`} ${w}`,re=r??te,ie=t=>{t.key===`Escape`&&!t.defaultPrevented&&E&&(t.preventDefault(),d.collapse(e))},ae=v?(0,ti.jsx)(D,{icon:P,flip:ee===B.Right?`horizontal`:void 0}):(0,ti.jsx)(mr,{open:k,side:ee}),j=(0,ti.jsx)(y,{id:v?void 0:p,ref:b,variant:`outline`,size:n,"aria-label":A,"aria-expanded":k,"aria-haspopup":O?`dialog`:void 0,"aria-controls":m,"data-workspace-expand":``,className:u(`shrink-0`,`aria-expanded:text-foreground-selected aria-expanded:hover:text-foreground-selected`,a),iconPrimary:i??x??ae,onClick:t=>{O?d.toggleFloatingMenu(e,h.current??t.currentTarget):_?d.collapse(e):d.expand(e),s?.(t)},onKeyDown:e=>{c?.(e),ie(e)},...l}),M=re==null?j:(0,ti.jsxs)(be,{children:[(0,ti.jsx)(ve,{delay:0,render:j}),(0,ti.jsx)(ye,{children:re})]});if(!ne)return(0,ti.jsx)(`span`,{ref:S,"data-slot":`workspace-sidebar-trigger`,"data-sidebar":e,className:`inline-flex shrink-0`,children:M});let N=v&&(0,ti.jsx)(Ft,{id:p,ref:g,variant:`outline`,size:ni[n],label:ne,caret:!0,"aria-haspopup":`dialog`,"aria-controls":m,"aria-expanded":E,disabled:l.disabled,onClick:t=>d.toggleFloatingMenu(e,t.currentTarget),onKeyDown:ie});return(0,ti.jsxs)(Ue,{ref:S,"data-slot":`workspace-sidebar-trigger`,"data-sidebar":e,"aria-label":w,className:`max-w-full shrink-0`,children:[ee===B.Left?M:N,ee===B.Left?N:M]})}var ei,ti,ni;function ri(){return(ri=t((()=>{j(),ei=e(r(),1),He(),_(),Rt(),_e(),c(),F(),le(),br(),xn(),ti=n(),ni={"icon-xs":`xs`,"icon-sm":`sm`,"icon-md":`md`}})))()}function ii({className:e,children:t,opaque:n=!1,...r}){return(0,ci.jsx)(Ae,{side:je.Bottom,sticky:!1,"data-slot":`workspace-toolbar`,"data-opaque":n||void 0,className:u(`h-(--workspace-toolbar-height) shrink-0 pt-(--toolbar-inset-block-start)`,e),...r,children:(0,ci.jsx)(Ve,{className:`gap-sm`,children:t})})}function ai({side:e}){let t=fn(e);return t.length===0?null:(0,ci.jsx)(ci.Fragment,{children:t.map(e=>(0,ci.jsx)($r,{id:e},e))})}function oi({className:e,children:t,autoTriggers:n=!0,...r}){return(0,ci.jsxs)(Re,{"data-slot":`workspace-toolbar-start`,className:e,...r,children:[n&&(0,ci.jsx)(ai,{side:B.Left}),t]})}function si({className:e,children:t,autoTriggers:n=!0,...r}){return(0,ci.jsxs)(ze,{"data-slot":`workspace-toolbar-end`,className:u(`ms-auto flex-none`,e),...r,children:[t,n&&(0,ci.jsx)(ai,{side:B.Right})]})}var ci;function li(){return(li=t((()=>{r(),Ne(),Le(),c(),xn(),ri(),ci=n(),oi.toolbarSlot=Be.Start,si.toolbarSlot=Be.End})))()}var ui,di;function fi(){return(fi=t((()=>{ui=`5.0.0`,di=`4.2.0`})))()}var pi,mi,hi,gi,_i;function vi(){return(vi=t((()=>{pi=`_body_jh3hm_1`,mi=`_versionRow_jh3hm_7`,hi=`_versionLabel_jh3hm_18`,gi=`_versionValue_jh3hm_23`,_i={body:pi,versionRow:mi,versionLabel:hi,versionValue:gi}})))()}function yi({open:e,onOpenChange:t}){let n=We();return(0,K.jsx)(Fe,{open:e,onOpenChange:t,children:(0,K.jsxs)(yt,{children:[(0,K.jsxs)(Pe,{children:[(0,K.jsx)(Me,{children:n(`common.about`)}),(0,K.jsx)(ke,{children:n(`about.description`)})]}),(0,K.jsxs)(`div`,{className:_i.body,children:[(0,K.jsxs)(`div`,{className:_i.versionRow,children:[(0,K.jsx)(`span`,{className:_i.versionLabel,children:n(`about.toolkitVersion`)}),(0,K.jsxs)(`span`,{className:_i.versionValue,children:[`v`,ui]})]}),(0,K.jsxs)(`div`,{className:_i.versionRow,children:[(0,K.jsx)(`span`,{className:_i.versionLabel,children:n(`about.designSystemVersion`)}),(0,K.jsxs)(`span`,{className:_i.versionValue,children:[`v`,di]})]})]})]})})}var K;function bi(){return(bi=t((()=>{Ie(),Ge(),fi(),vt(),vi(),K=n()})))()}function xi(e){let t=e?.key??`HaloNav_v1`,n=e?.storeName??`main`,r=e?.defaults,i=(0,Si.useMemo)(()=>({...Ci,...r}),[r]),a=bt(t,i,{storeName:n,sync:!0});return(0,Si.useMemo)(()=>{let{isSidebarExpanded:e,showItemLabels:t,sidebarItemOrder:n}=a.preferences,r=n===void 0||Array.isArray(n)&&n.every(e=>typeof e==`string`);return typeof e==`boolean`&&typeof t==`boolean`&&r?a:{...a,preferences:{isSidebarExpanded:typeof e==`boolean`?e:i.isSidebarExpanded,showItemLabels:typeof t==`boolean`?t:i.showItemLabels,sidebarItemOrder:r?n:i.sidebarItemOrder}}},[a,i])}var Si,Ci;function wi(){return(wi=t((()=>{Si=r(),xt(),Je(),Ci={isSidebarExpanded:!0,showItemLabels:!0,sidebarItemOrder:void 0}})))()}var Ti;function Ei(){return(Ei=t((()=>{Ti=`data:image/svg+xml,%3csvg%20viewBox='0%200%2032%2032'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M22.5506%2010.403C21.6026%2011.2515%2020.6662%2012.0896%2019.7501%2012.9095C19.3391%2012.5395%2018.9581%2012.1512%2018.5326%2011.8214C16.6656%2010.3744%2013.692%2010.3378%2011.7969%2012.1207C10.545%2013.2985%2010.037%2014.7782%2010.0346%2016.4618C10.0328%2017.6885%2010.3453%2018.8386%2011.0643%2019.837C12.1192%2021.3017%2013.5617%2022.0413%2015.3595%2022.0319C17.0057%2022.0234%2018.3619%2021.3556%2019.4624%2020.1331C19.533%2020.0547%2019.6039%2019.9766%2019.6758%2019.8995C19.6855%2019.8891%2019.7017%2019.8849%2019.7321%2019.8688C20.6672%2020.7056%2021.6071%2021.5469%2022.5465%2022.3877C20.2923%2025.1462%2016.63%2026.5057%2012.6748%2025.4201C8.7119%2024.3325%206.28896%2020.789%206.0258%2017.1188C5.70917%2012.703%208.33764%208.79509%2012.2347%207.50951C15.9718%206.27668%2019.977%207.29633%2022.5506%2010.403Z'/%3e%3cpath%20d='M26.0515%2021.5276C26.0515%2022.8338%2026.0515%2024.1373%2026.0515%2025.4422H29.9999V21.5276C28.6833%2021.5276%2027.3673%2021.5276%2026.0515%2021.5276Z'%20/%3e%3c/svg%3e`})))()}var Di;function Oi(){return(Oi=t((()=>{r(),Di=`https://status.gocrisp.com/embed/script.js`})))()}var ki,Ai,ji,Mi,Ni,Pi,Fi,Ii,Li,Ri;function zi(){return(zi=t((()=>{ki=`_frame_8r0ly_7`,Ai=`_liveHost_8r0ly_26`,ji=`_icon_8r0ly_47`,Mi=`_content_8r0ly_54`,Ni=`_title_8r0ly_63`,Pi=`_context_8r0ly_77`,Fi=`_link_8r0ly_83`,Ii=`_close_8r0ly_88`,Li=`_closeButton_8r0ly_95`,Ri={frame:ki,liveHost:Ai,icon:ji,content:Mi,title:Ni,context:Pi,link:Fi,close:Ii,closeButton:Li}})))()}function Bi({title:e,context:t,onDismiss:n}){return(0,Wi.createPortal)((0,q.jsxs)(`aside`,{"aria-label":`Status notification`,className:Ri.frame,style:{backgroundColor:Gi.background,color:Gi.text},children:[(0,q.jsx)(`div`,{className:Ri.icon,children:(0,q.jsx)(D,{icon:te,"aria-hidden":`true`})}),(0,q.jsxs)(`div`,{className:Ri.content,children:[(0,q.jsx)(`p`,{className:Ri.title,children:e}),(0,q.jsx)(`div`,{className:Ri.context,children:t}),(0,q.jsx)(`div`,{children:(0,q.jsx)(`a`,{className:Ri.link,href:`https://status.gocrisp.com?utm_source=embed`,target:`_blank`,rel:`noreferrer`,children:`View latest updates`})})]}),(0,q.jsx)(`div`,{className:Ri.close,children:(0,q.jsx)(`button`,{type:`button`,className:Ri.closeButton,"aria-label":`Dismiss`,onClick:n,children:(0,q.jsx)(D,{icon:ie,"aria-hidden":`true`})})})]}),document.body)}function Vi(){(Ji?.contentWindow)?.statusEmbedTest?.()}function Hi(){let[e,t]=(0,Ui.useState)(!1);return(0,Ui.useEffect)(()=>{let e=!1,n=n=>{if(!Ji||n.source!==Ji.contentWindow)return;let r=n.data;if(typeof r?.statusEmbedVisible==`boolean`){t(r.statusEmbedVisible);return}let i=r?.statusEmbedAction;i!==`showFrame`&&i!==`dismissFrame`||e||(e=!0,i===`dismissFrame`&&setTimeout(Vi))};return window.addEventListener(`message`,n),()=>window.removeEventListener(`message`,n)},[]),(0,Wi.createPortal)((0,q.jsx)(`iframe`,{ref:e=>{Ji=e},title:`Status notification`,srcDoc:qi,className:Ri.liveHost,style:{visibility:e?`visible`:`hidden`}}),document.body)}var Ui,Wi,q,Gi,Ki,qi,Ji;function Yi(){return(Yi=t((()=>{M(),j(),Ui=r(),Wi=N(),Oi(),zi(),q=n(),Gi={background:`#e67e22`,text:`#FFFFFF`},Ki=`https://hl3hyvhpsn68.statuspage.io`,qi=`<!doctype html>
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
        if (event.origin !== '${Ki}') return;
        var action = event.data && event.data.action;
        if (action === 'showFrame' || action === 'dismissFrame') {
          parent.postMessage({ statusEmbedAction: action }, '*');
        }
      });
    <\/script>
    <script src="${Di}"><\/script>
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
</html>`,Ji=null})))()}function Xi({groups:e,children:t}){return e?(0,Y.jsx)(we,{getAuthorizedDesksSync:gt.fromJson(e),children:t}):(0,Y.jsx)(Y.Fragment,{children:t})}function Zi({onOpenShortcuts:e,onOpenAccountSwitch:t,onOpenAbout:n}){return ct({keys:lt,action:e,description:`Show keyboard shortcuts`,group:`Help`}),ct({keys:st,action:t,description:`Switch account`,group:`Navigation`}),ct({keys:nt,action:n,description:`Open about`,group:`Help`}),null}function Qi({children:e}){let[t,n]=(0,J.useState)(ga[0].id);return(0,Y.jsx)(`div`,{style:{display:`flex`,flex:1,flexDirection:`column`,alignSelf:`stretch`,width:`100%`,minWidth:0,minHeight:0,height:`var(--crisp-viewport-height, calc(100vh - var(--crisp-chrome-inset-top, 0px)))`,maxHeight:`var(--crisp-viewport-height, calc(100vh - var(--crisp-chrome-inset-top, 0px)))`,overflow:`hidden`},children:(0,Y.jsxs)(rr,{contentWidth:Sn(`s`),children:[(0,Y.jsxs)(Or,{id:`nav`,side:`left`,title:`Keel`,floatingMenuLabel:`Keel`,width:`16rem`,minWidth:`14rem`,maxWidth:`24rem`,children:[(0,Y.jsx)(Pr,{children:`Keel`}),(0,Y.jsx)(Rr,{children:(0,Y.jsx)(qt,{"aria-label":`Keel`,children:ga.map(e=>(0,Y.jsx)(Wt,{icon:(0,Y.jsx)(D,{icon:e.icon}),label:e.label,active:t===e.id,onClick:()=>n(e.id)},e.id))})})]}),(0,Y.jsxs)(ir,{children:[(0,Y.jsxs)(ii,{children:[(0,Y.jsx)(oi,{}),(0,Y.jsx)(si,{})]}),(0,Y.jsx)(ar,{children:e})]})]})})}function $i({sidebarItems:e=pt,initialActive:t,logoHref:n=`/`,forceRailHeight:r,registerCommandPalette:i=!0,showItemLabels:a=!0,isExpanded:o=!0,usePreferenceLabels:s=!1,deskGroups:c=_t,hideDesks:l=!1,withWorkspace:u=!1,extraContent:d}){let{preferences:f,updatePreferences:p,isLoading:m}=xi({key:oa}),[h,g]=(0,J.useState)(t??e[0]?.id),{runtime:_}=Ot(),[v,y]=(0,J.useState)(ha[0]),[b,x]=(0,J.useState)(!1),[S,C]=(0,J.useState)(!1),[ee,w]=(0,J.useState)(!1),[te,ne]=(0,J.useState)(a),[T,E]=(0,J.useState)(o);(0,J.useEffect)(()=>{ne(a)},[a]),(0,J.useEffect)(()=>{E(o)},[o]);let D=s?f.showItemLabels:te,O=s?f.isSidebarExpanded:T,k=(0,J.useMemo)(()=>{if(!f.sidebarItemOrder)return e;let t=new Map(e.map(e=>[e.id,e])),n=new Set(e.filter(e=>!e.isPlatformAdminMenuItem&&(!e.category||e.category===`main`)).map(e=>e.id)),r=new Set,i=[];for(let e of f.sidebarItemOrder){let a=t.get(e);a&&!r.has(e)&&n.has(e)&&(r.add(e),i.push(a))}let a=e.filter(e=>n.has(e.id)&&!r.has(e.id)),o=e.filter(e=>!n.has(e.id)),s=o.filter(e=>e.category===Ce.home),c=o.filter(e=>e.category===Ce.aiStudio),l=o.filter(e=>e.category===Ce.dataFoundation),u=o.filter(e=>e.isPlatformAdminMenuItem);return[...s,...i,...a,...c,...l,...o.filter(e=>e.category===Ce.misc),...u]},[f.sidebarItemOrder,e]),A=(0,J.useCallback)(t=>{let n=e.flatMap(e=>e.children??[e]).find(e=>e.href===t);n&&g(n.id)},[e]);return(0,Y.jsx)(ot,{children:(0,Y.jsx)(Xe,{getAccounts:async()=>ha,children:(0,Y.jsxs)(Xi,{groups:l?void 0:c,children:[(0,Y.jsx)(Zi,{onOpenShortcuts:()=>C(!0),onOpenAccountSwitch:()=>x(!0),onOpenAbout:()=>w(!0)}),(0,Y.jsxs)(`div`,{"data-story-halo-nav":r?``:void 0,style:{minHeight:r?`${r}px`:`calc(100vh - var(--crisp-chrome-inset-top, 0px))`,height:r?`${r}px`:void 0,background:`var(--color-background, #f1f5f5)`},children:[r&&(0,Y.jsx)(`style`,{children:`[data-story-halo-nav] [class*="sidebarContainer"] { height: ${r}px !important; }`}),(0,Y.jsxs)(Oe,{sidebarItems:k,onNavigate:A,logoHref:n,isItemActive:e=>e.id===h,isExpanded:O,preferencesReady:!s||!m,onExpandedChange:e=>{E(e),s&&p({isSidebarExpanded:e})},showItemLabels:D,onShowItemLabelsChange:e=>{ne(e),s&&p({showItemLabels:e})},onSidebarItemIdsChange:e=>void p({sidebarItemOrder:e}),onSidebarItemIdsReset:f.sidebarItemOrder?()=>void p({sidebarItemOrder:void 0}):void 0,renderUserMenu:e=>(0,Y.jsx)(Dt,{user:aa,isAuthenticated:!0,open:e.open,onOpenChange:e.openChange,triggerVariant:`identity`,compactTrigger:e.layout===`stack`,desk:e.desk,onLogout:()=>console.info(`[HaloNav story] logout triggered`),navItems:ut,onNavItemNavigate:e=>A(e.href),onKeyboardShortcuts:()=>C(!0),keyboardShortcutsDisplayKeys:sa,keyboardShortcutsAriaKeyShortcuts:ca,onSwitchAccount:()=>x(!0),switchAccountDisplayKeys:pa,switchAccountAriaKeyShortcuts:ma,onAbout:()=>w(!0),aboutDisplayKeys:da,aboutAriaKeyShortcuts:fa,preferencesDisplayKeys:la,preferencesAriaKeyShortcuts:ua}),children:[i&&(0,Y.jsx)(Qe,{runtime:_}),u?(0,Y.jsx)(Qi,{children:(0,Y.jsxs)(`div`,{style:{padding:32,color:`var(--color-foreground, #334347)`},children:[(0,Y.jsx)(`h1`,{style:{marginTop:0},children:`HaloNav + Workspace`}),(0,Y.jsx)(`p`,{style:{maxWidth:640},children:`The rail's width tween resizes this Workspace on every frame. Toggle the chevron with the panel docked, floating, and collapsed to profile the combined cost.`}),d]})}):(0,Y.jsxs)(`main`,{style:{padding:32,color:`var(--color-foreground, #334347)`},children:[(0,Y.jsx)(`h1`,{style:{marginTop:0},children:`HaloNav`}),(0,Y.jsxs)(`p`,{style:{maxWidth:640},children:[`Partitioned rail with Halo Agentic AI and a Data Foundation menu. Desks, when configured, are the first row of the user menu. The chevron expands the list menu or collapses to the sidebar. Right-click the rail for`,` `,(0,Y.jsx)(`strong`,{children:`Toggle item labels`}),` — that only affects collapsed captions under the icons.`]}),d]})]}),(0,Y.jsx)(et,{open:b,onOpenChange:x,onChange:y,selectedId:v?.id}),(0,Y.jsx)(Ct,{open:S,onOpenChange:C}),(0,Y.jsx)(yi,{open:ee,onOpenChange:w})]})]})})})}function ea(e){return ia(),(0,Y.jsx)($i,{...e})}function ta(e){return`data:image/svg+xml,${encodeURIComponent(ne(e,{attributes:{xmlns:`http://www.w3.org/2000/svg`}}).html[0])}`}function na({sample:e}){let[t,n]=(0,J.useState)(!0);return(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsxs)(`p`,{style:{maxWidth:640},children:[`A sample status.gocrisp.com `,e,` as production apps show it. The card matches the size, position, layout, and colours of the Statuspage embed. The live embed is an iframe that only Statuspage can fill, so this story uses a replica. Dismissing it in an app hides it in every app on the same domain until a new incident or maintenance is posted.`]}),(0,Y.jsx)(y,{onClick:()=>n(!0),disabled:t,children:`Show status notification`}),t&&(0,Y.jsx)(Bi,{...wa[e],onDismiss:()=>n(!1)})]})}function ra(){return(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(Hi,{}),(0,Y.jsxs)(`p`,{style:{maxWidth:640},children:[`This story loads the real Statuspage embed script, the one `,(0,Y.jsx)(`code`,{children:`mount`}),` adds in production, in a frame of its own. With no open incident, Statuspage shows its “Status embed installed correctly” placeholder and hides it again within about a minute. During a real incident the frame shows that incident instead. Needs network access to status.gocrisp.com.`]}),(0,Y.jsx)(y,{onClick:Vi,children:`Show live embed`})]})}var J,Y,ia,X,Z,Q,$,aa,oa,sa,ca,la,ua,da,fa,pa,ma,ha,ga,_a,va,ya,ba,xa,Sa,Ca,wa,Ta,Ea,Da,Oa,ka,Aa,ja,Ma,Na,Pa,Fa,Ia,La,Ra;function za(){return(za=t((()=>{_(),Bn(),Yt(),Kt(),pr(),Qr(),li(),M(),F(),C(),j(),J=r(),Ye(),Ei(),dt(),Te(),Yi(),it(),bi(),$e(),kt(),Ze(),St(),Et(),mt(),Ee(),De(),wi(),Tt(),Y=n(),{useArgs:ia}=__STORYBOOK_MODULE_PREVIEW_API__,{expect:X,userEvent:Z,waitFor:Q,within:$}=__STORYBOOK_MODULE_TEST__,aa={name:`Allan Brown`,email:`allanbrown@acme.com`,given_name:`Allan`},oa=`HaloNav_preferences_storybook_v1`,sa=at(lt),ca=tt(lt),la=at(rt),ua=tt(rt),da=at(nt),fa=tt(nt),pa=at(st),ma=tt(st),ha=[{id:`80001`,name:`Acme Grocery`},{id:`80002`,name:`Bright Farms`},{id:`80003`,name:`Canyon Market`}],ga=[{id:`home`,label:`Home`,icon:w},{id:`protected`,label:`Protected`,icon:ee},{id:`sharable`,label:`Sharable entities`,icon:E},{id:`malloy`,label:`Malloy query`,icon:k},{id:`desk`,label:`Desk`,icon:O}],_a={title:`Common/HaloNav`,component:$i,render:ea,parameters:{layout:`fullscreen`},argTypes:{sidebarItems:{control:!1,table:{disable:!0}},deskGroups:{control:!1,table:{disable:!0}},extraContent:{control:!1,table:{disable:!0}},forceRailHeight:{control:!1,table:{disable:!0}}},args:{registerCommandPalette:!0,showItemLabels:!0,isExpanded:!0,hideDesks:!1}},va={args:{usePreferenceLabels:!0,deskGroups:_t},parameters:{docs:{description:{story:`Categorized mocks, four desk groups, Data Foundation menu, Halo Agentic AI, search, and user menu. The header chevron expands the 216px list or collapses to the sidebar. Toggle item labels only changes captions in the collapsed sidebar.`}}}},ya={name:`UNFI resources`,args:{sidebarItems:[...pt,{id:`resources`,name:`Resources`,category:`misc`,icon:ta(se),children:[{id:`docs`,name:`Knowledge base`,description:`Detailed articles to solve your queries.`,icon:ta(T),href:`https://docs.gocrisp.com/docs/support/articles-UNFI-Insights-overview`,isExternal:!0},{id:`academy`,name:`Academy`,description:`Tutorials to master the product.`,icon:ta(A),href:`https://academy.gocrisp.com/?access_code=insightsresources`,isExternal:!0},{id:`updates`,name:`Recent updates`,description:`Our latest features and improvements.`,icon:ta(oe),href:`https://docs.gocrisp.com/docs/support/articles-UNFI-Insights-product-updates`,isExternal:!0}]},{id:`crisp`,name:`Crisp`,category:`misc`,icon:Ti,href:`https://gocrisp.com`,isExternal:!0}]}},ba={args:{sidebarItems:[...pt,{id:`dock:accounts`,name:`Manage accounts`,href:`/admin/accounts`,icon:ut[0].icon,isPlatformAdminMenuItem:!0},{id:`keel:jobs`,name:`Platform jobs`,href:`/admin/jobs`,icon:ut[1].icon,isPlatformAdminMenuItem:!0}]},play:async({canvasElement:e})=>{let t=$(e),n=$(e.ownerDocument.body),r=t.getByRole(`button`,{name:`Platform Admin`});await X(r).not.toHaveAttribute(`data-active`),await Z.click(r);let i=await n.findByRole(`menu`,{name:`Platform Admin`});await Q(()=>{X($(i).getByRole(`menuitem`,{name:`Manage accounts`})).toBeVisible(),X($(i).getByRole(`menuitem`,{name:`Platform jobs`})).toBeVisible()}),await Z.click(r),await Q(()=>X(n.queryByRole(`menu`,{name:`Platform Admin`})).toBeNull()),await X(r).not.toHaveAttribute(`data-active`),r.blur()}},xa={args:ba.args,play:async({canvasElement:e})=>{let t=$(e),n=$(e.ownerDocument.body),r=t.getByRole(`button`,{name:`Platform Admin`});r.focus(),await Z.keyboard(`{ArrowDown}`);let i=await n.findByRole(`menuitem`,{name:`Manage accounts`}),a=n.getByRole(`menuitem`,{name:`Platform jobs`});await Q(()=>X(i).toHaveFocus()),await Z.keyboard(`{ArrowDown}`),await X(a).toHaveFocus(),await Z.keyboard(`{Home}`),await X(i).toHaveFocus(),await Z.keyboard(`{End}`),await X(a).toHaveFocus(),await Z.keyboard(`{Escape}`),await Q(()=>X(r).toHaveFocus()),await Q(()=>X(n.queryByRole(`menu`,{name:`Platform Admin`})).toBeNull()),await Z.keyboard(`{ArrowUp}`),await Q(()=>X(n.getByRole(`menuitem`,{name:`Platform jobs`})).toHaveFocus()),await Z.tab(),await Q(()=>X(n.queryByRole(`menu`,{name:`Platform Admin`})).toBeNull()),await X(t.getByRole(`button`,{name:`Allan Brown`})).toHaveFocus(),await X(r).not.toHaveAttribute(`data-active`)}},Sa={args:{...ba.args,isExpanded:!1,forceRailHeight:450},play:async({canvasElement:e})=>{let t=$(e),n=t.getByRole(`complementary`,{name:`Application navigation`}),r=t.getByRole(`button`,{name:`Account`});await Q(()=>X(n.scrollHeight).toBeGreaterThan(n.clientHeight)),r.focus(),await Q(()=>{let e=n.getBoundingClientRect(),t=r.getBoundingClientRect();X(t.top).toBeGreaterThanOrEqual(e.top),X(t.bottom).toBeLessThanOrEqual(e.bottom)}),await Z.click(r);let i=$(e.ownerDocument.body);await X(await i.findByRole(`menu`,{name:/^Account(?: menu)?$/})).toBeVisible(),await Z.keyboard(`{Escape}`),t.getByRole(`button`,{name:`Platform Admin`}).focus(),await Z.keyboard(`{ArrowDown}`),await Q(()=>X(i.getByRole(`menuitem`,{name:`Manage accounts`})).toHaveFocus()),await Z.keyboard(`{Escape}`)}},Ca={name:`With Workspace`,args:{withWorkspace:!0,usePreferenceLabels:!0},parameters:{docs:{description:{story:'The rail with a keel-shaped cabbage Workspace under it: `contentWidth={maxWidth("s")}`, a docked left panel, and a toolbar combo labelled Keel. Collapsing the panel shows the expand icon beside the Keel menu button. This is the composition every remote ships, and the target for profiling the expand / collapse tween.'}}}},wa={incident:{title:`Degraded performance loading Dock dashboards`,context:`Last updated 4 minutes ago`},maintenance:{title:`Scheduled maintenance: data pipeline upgrade`,context:`Last updated 1 hour ago`}},Ta={name:`Status notification: incident`,args:{withWorkspace:!0,usePreferenceLabels:!0,extraContent:(0,Y.jsx)(na,{sample:`incident`})},parameters:{docs:{description:{story:"HaloNav and a Workspace with a sample status.gocrisp.com incident in the bottom-left corner, where `mount` shows it in production. The card replicates the Statuspage embed frame. See `statusNotifications` in docs/federation.md."}}},play:async({canvasElement:e})=>{let t=$(e.ownerDocument.body),n=t.getByRole(`complementary`,{name:`Status notification`});await X(n).toHaveTextContent(wa.incident.title),await Z.click($(n).getByRole(`button`,{name:`Dismiss`})),await Q(()=>X(t.queryByRole(`complementary`,{name:`Status notification`})).toBeNull()),await Z.click(t.getByRole(`button`,{name:`Show status notification`})),await X(t.getByRole(`complementary`,{name:`Status notification`})).toBeVisible()}},Ea={name:`Status notification: maintenance`,args:{withWorkspace:!0,usePreferenceLabels:!0,extraContent:(0,Y.jsx)(na,{sample:`maintenance`})},parameters:{docs:{description:{story:`The same replica with a sample scheduled maintenance. Statuspage uses one colour for every event on this page.`}}}},Da={name:`Status notification: live embed`,args:{withWorkspace:!0,usePreferenceLabels:!0,extraContent:(0,Y.jsx)(ra,{})},parameters:{docs:{description:{story:"HaloNav and a Workspace with the real status.gocrisp.com embed. The script runs in an iframe placed where the embed draws its frame, so leaving the story removes the script, its listeners, and any download still in flight. The empty placeholder is forced on screen through the `statusEmbedTest` hook. A real incident shows itself, and closing it is left alone."}}}},Oa={name:`Expand collapse regression`,args:{isExpanded:!0,showItemLabels:!0,usePreferenceLabels:!1,withWorkspace:!0},play:async({canvasElement:e})=>{let t=$(e),n=t.getByTestId(`halo-nav-rail`);await Q(()=>X(n.dataset.motion).toBe(`ready`));for(let r of[!1,!0,!1,!0]){await Z.click(t.getByRole(`button`,{name:r?`Expand sidebar`:`Collapse sidebar`})),await Q(()=>{X(n.dataset.motion).toBe(`ready`),X(n.dataset.layout).toBeUndefined(),X(n.getBoundingClientRect().width).toBe(r?216:80)});let i=r?`row`:`column`,a=e.ownerDocument.defaultView,o=n.querySelectorAll(`.${wt.railButton}`);await X(o.length).toBeGreaterThan(0);for(let e of o)await X(a.getComputedStyle(e).flexDirection).toBe(i);let s=n.querySelector(`.${wt.header}`);await X(a.getComputedStyle(s).flexDirection).toBe(i)}}},ka={name:`Collapsed sidebar`,args:{isExpanded:!1,showItemLabels:!0},parameters:{docs:{description:{story:`~80px sidebar with captions under the icons. Toggle item labels from the context menu to switch to icon-only tooltips.`}}}},Aa={name:`Item labels off`,args:{isExpanded:!1,showItemLabels:!1},parameters:{docs:{description:{story:`Collapsed icon-only sidebar. Captions are omitted; hover a control for a tooltip. Expand still opens the 216px list.`}}}},ja={name:`With overspill`,args:{sidebarItems:ht,forceRailHeight:640,isExpanded:!0,showItemLabels:!0},parameters:{docs:{description:{story:`Overspill applies only to main items. Halo Agentic AI stays fully visible.`}}}},Ma={args:{...ja.args,sidebarItems:[...ht,{id:`help`,name:`Help`,href:`/help`,description:`Find answers to product questions.`}]},play:async({canvasElement:e})=>{let t=$(e.ownerDocument.body),n=await $(e).findByRole(`button`,{name:/^More \(\d+\)$/});await Z.click(n);let r=await t.findByText(`Find answers to product questions.`),i=t.getByRole(`menu`);await Q(()=>{X(r).toBeVisible();let{left:t,right:n}=i.getBoundingClientRect();X(t).toBeGreaterThanOrEqual(0),X(n).toBeLessThanOrEqual(e.ownerDocument.documentElement.clientWidth)})}},Na={args:{deskGroups:_t}},Pa={args:{deskGroups:ft}},Fa={name:`Without desks getter`,args:{hideDesks:!0}},Ia={name:`Missing category sections`,args:{sidebarItems:pt.filter(e=>e.category!==Ce.home&&e.category!==Ce.aiStudio&&e.category!==Ce.dataFoundation),hideDesks:!0,registerCommandPalette:!1},parameters:{docs:{description:{story:`Empty home, Halo Agentic AI, and Data Foundation blocks are omitted.`}}}},La={parameters:{docs:{story:{inline:!1}}},args:{brand:`unfi`,isExpanded:!0,usePreferenceLabels:!1,initialActive:pt[0].id},argTypes:{brand:{options:[`crisp`,`unfi`,`chex`,`dot`],control:{type:`select`,labels:{crisp:`Crisp (no brand)`,unfi:`UNFI`,chex:`Chex`,dot:`Dot`}}}},render:function(e){return(0,J.useLayoutEffect)(()=>{let t=Ke(document.documentElement.dataset.brand);return qe(Ke(e.brand)),()=>qe(t)},[e.brand]),(0,Y.jsx)($i,{...e})}},Ra=[`Overview`,`Resources`,`PlatformAdmin`,`PlatformAdminKeyboard`,`PlatformAdminShortRail`,`WithWorkspace`,`StatusNotificationIncident`,`StatusNotificationMaintenance`,`StatusNotificationLive`,`ExpandCollapseRegression`,`Collapsed`,`ItemLabelsOff`,`WithOverspill`,`WithOverspillDescriptions`,`MultiGroupDesks`,`SingleGroupDesks`,`WithoutDesksGetter`,`MissingCategorySections`,`BrandPreview`],va.parameters={...va.parameters,docs:{...va.parameters?.docs,source:{originalSource:`{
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
}`,...va.parameters?.docs?.source}}},ya.parameters={...ya.parameters,docs:{...ya.parameters?.docs,source:{originalSource:`{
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
}`,...ya.parameters?.docs?.source}}},ba.parameters={...ba.parameters,docs:{...ba.parameters?.docs,source:{originalSource:`{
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
}`,...ba.parameters?.docs?.source}}},xa.parameters={...xa.parameters,docs:{...xa.parameters?.docs,source:{originalSource:`{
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
}`,...xa.parameters?.docs?.source}}},Sa.parameters={...Sa.parameters,docs:{...Sa.parameters?.docs,source:{originalSource:`{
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
}`,...Sa.parameters?.docs?.source}}},Ca.parameters={...Ca.parameters,docs:{...Ca.parameters?.docs,source:{originalSource:`{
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
}`,...Ca.parameters?.docs?.source}}},Ta.parameters={...Ta.parameters,docs:{...Ta.parameters?.docs,source:{originalSource:`{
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
}`,...Ta.parameters?.docs?.source}}},Ea.parameters={...Ea.parameters,docs:{...Ea.parameters?.docs,source:{originalSource:`{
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
}`,...Ea.parameters?.docs?.source}}},Da.parameters={...Da.parameters,docs:{...Da.parameters?.docs,source:{originalSource:`{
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
}`,...Da.parameters?.docs?.source}}},Oa.parameters={...Oa.parameters,docs:{...Oa.parameters?.docs,source:{originalSource:`{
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
}`,...Oa.parameters?.docs?.source}}},ka.parameters={...ka.parameters,docs:{...ka.parameters?.docs,source:{originalSource:`{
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
}`,...ka.parameters?.docs?.source}}},Aa.parameters={...Aa.parameters,docs:{...Aa.parameters?.docs,source:{originalSource:`{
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
}`,...Aa.parameters?.docs?.source}}},ja.parameters={...ja.parameters,docs:{...ja.parameters?.docs,source:{originalSource:`{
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
}`,...ja.parameters?.docs?.source}}},Ma.parameters={...Ma.parameters,docs:{...Ma.parameters?.docs,source:{originalSource:`{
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
}`,...Ma.parameters?.docs?.source}}},Na.parameters={...Na.parameters,docs:{...Na.parameters?.docs,source:{originalSource:`{
  args: {
    deskGroups: MOCK_DESK_GROUPS
  }
}`,...Na.parameters?.docs?.source}}},Pa.parameters={...Pa.parameters,docs:{...Pa.parameters?.docs,source:{originalSource:`{
  args: {
    deskGroups: MOCK_SINGLE_DESK_GROUP
  }
}`,...Pa.parameters?.docs?.source}}},Fa.parameters={...Fa.parameters,docs:{...Fa.parameters?.docs,source:{originalSource:`{
  name: 'Without desks getter',
  args: {
    hideDesks: true
  }
}`,...Fa.parameters?.docs?.source}}},Ia.parameters={...Ia.parameters,docs:{...Ia.parameters?.docs,source:{originalSource:`{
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
}`,...Ia.parameters?.docs?.source}}},La.parameters={...La.parameters,docs:{...La.parameters?.docs,source:{originalSource:`{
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
}`,...La.parameters?.docs?.source}}}})))()}za();export{La as BrandPreview,ka as Collapsed,Oa as ExpandCollapseRegression,Aa as ItemLabelsOff,Ia as MissingCategorySections,Na as MultiGroupDesks,va as Overview,ba as PlatformAdmin,xa as PlatformAdminKeyboard,Sa as PlatformAdminShortRail,ya as Resources,Pa as SingleGroupDesks,Ta as StatusNotificationIncident,Da as StatusNotificationLive,Ea as StatusNotificationMaintenance,ja as WithOverspill,Ma as WithOverspillDescriptions,Ca as WithWorkspace,Fa as WithoutDesksGetter,Ra as __namedExportsOrder,_a as default};