import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{n,x as r}from"./iframe-Dd3_wwVI.js";import{C as i,_ as a,b as o,c as s,i as c,n as l,r as u,t as d}from"./utils-DcfVZ0Oj.js";import{a as f,d as p,f as m,i as h,p as g,r as _,s as v,t as y,u as b}from"./button-C0edgeYN.js";import{n as x,t as S}from"./useSharedResizeObserver-CLhGZrcz.js";import{a as C,c as ee,l as w,n as te,o as ne,t as T}from"./HaloNav-B9BOwpUZ.js";import{C as E,Ct as D,M as re,St as O,W as k,Y as ie,_ as ae,bt as oe,ot as A,p as j,wt as M,xt as N,y as se,yt as ce,z as le}from"./useTimeout-eM38ZR5_.js";import{t as ue}from"./react-dom-DtpZKabI.js";import{d as de,l as fe,n as pe,p as me}from"./custom-Da_l7VTs-CWtDo7E2.js";import{n as P,t as he}from"./useComposedRefs-CEiUcnMY.js";import{n as ge,t as _e}from"./observe-item-popup-Dl7kP-1T.js";import{b as ve,g as ye,i as be,n as xe,r as Se,t as Ce}from"./item-options-DvQWxKAr.js";import{a as we,i as Te,n as Ee,t as De}from"./tooltip-C-Ln2HF_.js";import{f as Oe,g as ke}from"./usePositioner-CnPSYbqn.js";import{a as Ae,h as je,l as Me,m as Ne,p as Pe,s as Fe,t as Ie,u as Le}from"./dialog-Dr4Lm7kV.js";import{a as Re,i as ze,n as Be,r as Ve,t as He}from"./toolbar-DSEhrccF.js";import{n as Ue,t as We}from"./button-group-n9mvkRVY.js";import{n as Ge,t as Ke}from"./useMessages-Bh3rjRtH.js";import{a as qe,t as Je}from"./resolution-BJc8h-3W.js";import{s as Ye}from"./useStoredValue-DSEBqSIP.js";import{i as Xe,r as Ze}from"./useAccountHistory-CtoP2taM.js";import{n as Qe,t as $e}from"./CommandPalette-B-ZCVrLd.js";import{n as et,t as tt}from"./AccountSwitch-D95_1-2q.js";import{b as nt,c as rt,d as it,f as at,g as ot,h as st,l as ct,m as lt,u as ut}from"./keys-D4J37qTi.js";import{a as dt,c as ft,i as pt,n as mt,o as ht,r as gt,s as _t,t as vt}from"./haloNavMocks-CmEAmUyc.js";import{n as yt,t as bt}from"./LocalizedDialogContent-BS4jQgqp.js";import{g as xt,h as St}from"./usePaletteNavigation-INkn1WwY.js";import{n as Ct,t as wt}from"./KeyboardShortcutsDialog-C_dm5NRf.js";import{c as Tt,l as Et}from"./NavEntry-zxyP5mq_.js";import{n as Dt,t as Ot}from"./UserMenuBase-rXImyZKw.js";import{n as kt,t as At}from"./usePaletteFixture-BU_wLBt6.js";function jt({className:e,action:t,children:n,...r}){return(0,Mt.jsxs)(`div`,{"data-slot":`menu-header`,className:d(`flex min-h-2xl items-center justify-between gap-xs`,e),...r,children:[(0,Mt.jsx)(`span`,{"data-slot":`menu-header-title`,className:`text-paragraph-md text-foreground min-w-0 truncate font-semibold`,children:n}),t]})}var Mt;function Nt(){return(Nt=t((()=>{r(),l(),Mt=n()})))()}var Pt,F;function Ft(){return(Ft=t((()=>{Pt=e(r(),1),F=typeof window>`u`?Pt.useEffect:Pt.useLayoutEffect})))()}function It({icon:e,label:t,value:n,caret:r,variant:i=`outline`,size:a=`sm`,className:o,...s}){let c=n!=null&&n!==!1;return(0,Lt.jsx)(y,{variant:i,size:a,iconPrimary:e,iconSecondary:r??c?(0,Lt.jsx)(N,{icon:se,"aria-hidden":`true`,"data-slot":`picker-button-caret`,className:d(`text-foreground-muted transition-transform duration-150 motion-reduce:transition-none`,`group-aria-expanded/button:rotate-180`,`group-aria-pressed/button:rotate-180`,`group-data-popup-open/button:rotate-180`)}):void 0,className:d(`max-w-full aria-pressed:text-foreground-hover`,i===`outline`||i===`secondary`?Rt[i]:void 0,o),...s,"data-picker-button":``,children:(0,Lt.jsxs)(`span`,{className:`gap-2xs inline-flex min-w-0 items-center`,children:[(0,Lt.jsx)(`span`,{"data-slot":`picker-button-label`,className:`truncate`,children:t}),c?(0,Lt.jsx)(`span`,{"data-slot":`picker-button-value`,className:`text-foreground-accent max-w-[var(--picker-button-value-max-width,11.25rem)] truncate`,children:n}):null]})})}var Lt,Rt;function zt(){return(zt=t((()=>{O(),r(),_(),l(),oe(),Lt=n(),Rt={outline:`[&[aria-pressed=true]>[data-slot=button-shell]]:bg-button-secondary`,secondary:`[&[aria-pressed=true]>[data-slot=button-shell]]:bg-button-secondary-hover`}})))()}function Bt(e,t){let n=t?.trim();if(!n)return e;let r=n.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`);return e.split(RegExp(`(${r})`,`ig`)).map((e,t)=>e.toLowerCase()===n.toLowerCase()?(0,Ut.jsx)(`mark`,{"data-slot":`menu-item-highlight`,className:`bg-accent-subtlest text-foreground rounded-sm px-px`,children:e},t):(0,Ut.jsx)(Ht.Fragment,{children:e},t))}function Vt(e,t){return typeof e==`string`?Bt(e,t):e}var Ht,Ut;function Wt(){return(Wt=t((()=>{Ht=e(r(),1),Ut=n(),ve()})))()}function Gt({className:e,icon:t,overline:n,label:r,meta:i,sublabel:a,active:o,highlightSearch:s,options:c,optionsLabel:l=`Options`,variant:u,...p}){let h=v()??!1,g=c!=null,_=i!=null&&n!=null,y=i!=null&&n==null,b=i==null?null:(0,I.jsx)(`span`,{"data-slot":`menu-item-meta`,className:`text-paragraph-xs text-muted-foreground shrink-0 font-normal`,children:i}),x=(0,I.jsxs)(m,{"data-slot":`menu-item`,"data-active":o||void 0,"data-variant":u,className:d(`cabbage-menu-item`,Kt(),e),...p,children:[(0,I.jsx)(f.span,{"aria-hidden":!0,"data-slot":`menu-item-background`,className:d(`pointer-events-none absolute inset-0 -z-10 rounded-md`,`bg-(--menu-item-active-bg) border border-(--menu-item-active-border)`),initial:!1,animate:{opacity:+!!o,scale:o?1:.95},transition:h?{duration:0}:ye}),(0,I.jsxs)(`span`,{"data-slot":`menu-item-body`,className:d(`flex w-full flex-col`,g&&be.body),children:[(0,I.jsxs)(`span`,{"data-slot":`menu-item-main`,className:`flex w-full items-center gap-2`,children:[t!=null&&(0,I.jsx)(`span`,{"data-slot":`menu-item-icon`,className:d(`flex shrink-0 items-center justify-center text-foreground-subtle`,`group-data-[active]/menu-item:text-foreground-selected`),children:t}),(0,I.jsxs)(`span`,{"data-slot":`menu-item-content`,className:`flex min-w-0 flex-1 flex-col`,children:[n!=null&&(0,I.jsxs)(`span`,{className:`flex min-w-0 items-center gap-2`,children:[(0,I.jsx)(`span`,{"data-slot":`menu-item-overline`,className:d(`min-w-0 flex-1 truncate text-paragraph-xs font-normal text-foreground-subtle`,`group-data-[active]/menu-item:text-foreground-selected`),children:Vt(n,s)}),_?b:null]}),(0,I.jsxs)(`span`,{className:`flex min-w-0 items-center gap-2`,children:[(0,I.jsx)(`span`,{"data-slot":`menu-item-label`,className:`min-w-0 flex-1 truncate`,children:Bt(r,s)}),y?b:null]})]})]}),a!=null&&(0,I.jsx)(`span`,{"data-slot":`menu-item-sublabel`,className:d(`mt-3xs text-paragraph-xs font-normal text-muted-foreground`,`group-data-[active]/menu-item:text-foreground-selected/80`,t!=null&&`ml-[calc(var(--icon-size)+0.5rem)]`,typeof a==`string`&&`truncate`),children:Vt(a,s)})]})]});return g?(0,I.jsxs)(`div`,{ref:ge,"data-slot":`menu-item-row`,"data-variant":u,className:d(be.row,`group/menu-item-row relative isolate flex w-full items-center`),children:[x,(0,I.jsx)(Ce,{prefix:`menu-item`,label:l,children:c})]}):x}var I,Kt;function qt(){return(qt=t((()=>{g(),p(),h(),r(),s(),l(),xe(),ve(),_e(),Wt(),Se(),I=n(),Kt=b(d(`group/menu-item relative isolate flex w-full min-h-2xl flex-col rounded-md px-xs py-1.5`,`bg-(--menu-item-idle-bg)`,`text-left text-paragraph-sm font-normal text-foreground`,`cursor-pointer outline-none select-none`,`transition-colors duration-100`,`data-active:text-foreground-selected`,`[--icon-size:var(--icon-size-sm)]`,c,u,a))})))()}function Jt({className:e,...t}){return(0,Yt.jsx)(`nav`,{"data-slot":`menu`,className:d(`flex w-full flex-col gap-px`,`has-[>[data-slot=menu-item-group]]:gap-xs`,e),...t})}var Yt;function Xt(){return(Xt=t((()=>{r(),l(),ve(),Nt(),qt(),Yt=n()})))()}function Zt(e){return e.controlledMode??e.internalMode}function Qt(e){return e.selectedTriggerId===null?e.menuTriggers.values().next().value??null:e.menuTriggers.get(e.selectedTriggerId)??null}function $t(e){let t=new Map,n=[];for(let r of e){let e=t.get(r.side)??0;t.set(r.side,e+1),(n[e]??=[]).push(r)}return n}function en(e,t){if(t==null)return{compact:!1,budget:1/0,dockable:new Set(e.map(e=>e.id)),docked:new Set(e.filter(e=>Zt(e)===z.Inline).map(e=>e.id)),rendered:new Map,constrained:new Set};let n=t.rootWidth-t.minMainWidth,r=t.compactBelow!==void 0&&t.rootWidth<t.compactBelow,i=new Set,a=[],o=0;for(let s of r?[]:$t(e)){let e=s.map(e=>t.resolveLength(e.minWidth,0)),r=e.reduce((e,t)=>e+t,0);if(o+r>n)break;o+=r;for(let[n,r]of s.entries()){if(i.add(r.id),Zt(r)!==z.Inline)continue;let o=e[n],s=r.width===r.minWidth?o:t.resolveLength(r.width,0);a.push({config:r,min:o,width:Math.max(o,s),belowMin:s<o})}}let s=r||e.length>0&&i.size===0,c=a.reduce((e,t)=>e+t.min,0),l=a.reduce((e,t)=>e+t.width,0),u=new Set(a.map(e=>e.config.id)),d=new Map,f=new Set,p=l===c?0:(n-c)/(l-c);for(let e of a)l<=n?(d.set(e.config.id,e.width),e.belowMin&&f.add(e.config.id)):(d.set(e.config.id,Math.floor(e.min+(e.width-e.min)*p)),f.add(e.config.id));return{compact:s,budget:n,dockable:i,docked:u,rendered:d,constrained:f}}function tn(e,t){return e===R.Right?t.reverse():t}function nn(e){switch(e){case z.Inline:case z.Floating:return z.Floating;case z.Collapsed:return z.Collapsed}}function rn(e){return`--workspace-sidebar-w-${e}`}function an(e){let t=rn(e);if(!(yn.has(t)||typeof CSS>`u`||typeof CSS.registerProperty!=`function`)){try{CSS.registerProperty({name:t,syntax:`*`,inherits:!1})}catch{}yn.add(t)}}function on(e){switch(e.length){case 0:return`0px`;case 1:return e[0];default:return`calc(${e.join(` + `)})`}}function sn(e){return typeof window>`u`||typeof window.matchMedia!=`function`?e:window.matchMedia(`(prefers-reduced-motion: reduce)`).matches?bn:e}function cn(e,t){return e.id===t.id&&e.side===t.side&&e.title===t.title&&e.triggerTooltip===t.triggerTooltip&&e.floatingMenuTriggerId===t.floatingMenuTriggerId&&e.floatingMenuLabel===t.floatingMenuLabel&&e.panelId===t.panelId&&e.mode===t.mode&&e.renderedMode===t.renderedMode&&e.hidden===t.hidden&&e.width===t.width&&e.renderedWidth===t.renderedWidth&&e.dockable===t.dockable&&e.offset===t.offset&&e.atEdge===t.atEdge&&e.depth===t.depth}function ln(e,t,n){let r=e.get(t);return r??(r=new Set,e.set(t,r)),r.add(n),()=>{r.delete(n),r.size===0&&e.delete(t)}}function un(e=hn.Replace){let t=new Map,n,r=new Map,i=new Map,a={left:new Set,right:new Set},o={left:_n,right:_n},s={left:vn,right:vn},c=new Map,l=new Map,u=new Set,d,f=en([],void 0),p=!1,m=e,h=[],g=0,_=0,v=0,y=new Map,b;function x(e){return f.dockable.has(e.id)}function S(e){return p||!f.docked.has(e.id)&&Zt(e)===z.Inline}function C(e){let t=Zt(e);switch(!0){case!S(e):return t;case e.floatOnlyMode!==void 0:return e.floatOnlyMode;case t===z.Inline:return z.Collapsed;default:return t}}function ee(e){return y.get(e.id)??C(e)}function w(e){e.hideTimer!==void 0&&(clearTimeout(e.hideTimer),e.hideTimer=void 0)}function te(e){e.hidden||e.hideTimer!==void 0||(typeof window>`u`?e.hidden=!0:e.hideTimer=setTimeout(()=>{e.hideTimer=void 0,e.hidden=!0,A(e.side)},sn(T().out)))}function ne(e){w(e),e.hidden=!1}function T(){return d?.durations??gn}function E(e){typeof requestAnimationFrame==`function`&&(y.has(e.id)||y.set(e.id,r.get(e.id)?.renderedMode??ee(e)),ne(e),b===void 0&&(b=requestAnimationFrame(()=>{b=requestAnimationFrame(D)})))}function D(){b=void 0,y.size!==0&&(y.clear(),A(R.Left),A(R.Right))}function re(e,t){let n=(e.order??0)-(t.order??0);if(n!==0)return n;if(e.element!=null&&t.element!=null&&e.element!==t.element){let n=e.element.compareDocumentPosition(t.element);if((n&Node.DOCUMENT_POSITION_FOLLOWING)!==0)return-1;if((n&Node.DOCUMENT_POSITION_PRECEDING)!==0)return 1}return e.seq-t.seq}function O(e){if(e!=null)for(let t of e)t()}function k(){if(!n){n={left:[],right:[]};for(let e of t.values())n[e.side].push(e);n.left.sort(re),n.right.sort(re).reverse()}return n}function ie(e){let n=p;if(f=en(e,d),p=f.compact,p&&!n){let e=[...t.values()].filter(e=>C(e)===z.Floating).sort((e,t)=>t.openedAt-e.openedAt);for(let t of e.slice(1))t.floatOnlyMode=z.Collapsed}for(let e of t.values())S(e)||(e.floatOnlyMode=void 0);return p!==n}function ae(e){if(f.constrained.has(e.id)||/[%()]/.test(e.width)){let t=f.rendered.get(e.id);if(t!==void 0)return`${t}px`}return e.width}function oe(e){return`var(${rn(e.widthSlot)}, ${ae(e)})`}function A(e,t=k()[e]){let n=[],c=[],l=[],u=[];for(let e of t){let t=C(e),i=y.get(e.id)??t,a=on(u),o=u.length;i===z.Inline&&u.push(oe(e));let s=r.get(e.id);i===z.Collapsed?s==null||s.renderedMode===z.Floating?(w(e),e.hidden=!0):te(e):ne(e),s?.mode===z.Floating&&t!==s.mode&&(e.selectedTriggerId=null);let d={id:e.id,side:e.side,title:e.title,triggerTooltip:e.triggerTooltip,floatingMenuLabel:e.floatingMenuLabel,floatingMenuTriggerId:t===z.Floating?Qt(e)?.id:void 0,panelId:e.panelId,mode:t,renderedMode:i,hidden:e.hidden,width:e.width,renderedWidth:ae(e),dockable:x(e),offset:a,atEdge:o===0,depth:o};c.push(e.id),s!=null&&cn(s,d)?n.push(s):(r.set(e.id,d),n.push(d),l.push(e.id))}let d=tn(e,n),f=o[e],p=f.length!==d.length||d.some((e,t)=>f[t]!==e);p&&(o[e]=d);let m=tn(e,c),h=s[e],g=h.length!==m.length||m.some((e,t)=>h[t]!==e);g&&(s[e]=m);for(let e of l)O(i.get(e));(p||g)&&O(a[e])}function j(e){let{left:t,right:n}=k(),r=ie([...t,...n]);if(e)for(let t of se(e))N(t,z.Collapsed);A(R.Left,t),A(R.Right,n),r&&O(u)}function M(e){let t=r.get(e.id);if(t?.mode!==z.Floating)return;let n={...t,floatingMenuTriggerId:Qt(e)?.id};r.set(e.id,n),o[e.side]=o[e.side].map(e=>e===t?n:e),O(i.get(e.id)),O(a[e.side])}function N(e,t){t!==z.Collapsed&&(e.openedAt=v++),S(e)?e.floatOnlyMode=nn(t):(e.controlledMode===void 0&&(e.internalMode=t),e.onModeChange?.(t))}function se(e){return!p&&m===hn.SideBySide?[]:[...t.values()].filter(t=>t!==e&&(p||t.side===e.side)&&C(t)===z.Floating)}function ce(e,t){A(e.side);let n=t.find(t=>t.side!==e.side)?.side;n&&A(n)}function le(e,n,r=null){let i=t.get(e);if(i==null)return;let a=x(i)?n:nn(n),o=C(i),s=Qt(i);if(a===z.Floating&&(r||o!==a)&&(i.selectedTriggerId=r?.id??null),o===a){a===z.Floating&&s!==Qt(i)&&M(i);return}if(i.controlledMode!==void 0&&!S(i)){i.onModeChange?.(a);return}let c=a===z.Floating?se(i):[];a===z.Inline&&i.hidden&&E(i),a===z.Floating&&y.delete(e);for(let e of c)N(e,z.Collapsed);N(i,a),o===z.Inline||a===z.Inline?j():ce(i,c)}function ue(e,n){let r=t.get(e);r!=null&&le(e,C(r)===n?z.Collapsed:n)}return{getWidthVariable(e){let n=t.get(e);return n&&rn(n.widthSlot)},register(e){let r=t.get(e.id)?.widthSlot??h.pop()??g++;an(r);let i={widthSlot:r,id:e.id,side:e.side,title:e.title,triggerTooltip:e.triggerTooltip,floatingMenuLabel:e.floatingMenuLabel,panelId:e.panelId,menuTriggers:new Map,selectedTriggerId:null,order:e.order,seq:_++,element:e.element,width:e.width,widthProp:e.width,minWidth:e.minWidth??e.width,internalMode:e.mode??e.defaultMode,controlledMode:e.mode,floatOnlyMode:void 0,openedAt:v++,hidden:!1,hideTimer:void 0,onModeChange:e.onModeChange,onWidthChange:e.onWidthChange};t.set(i.id,i),n=void 0,j(Zt(i)===z.Floating?i:void 0)},sync(e){let r=t.get(e.id);if(r==null)return;let i=Zt(r)===z.Inline,a=e.minWidth??e.width,o=r.side!==e.side,s=o||r.order!==e.order||r.element!==e.element;s&&(n=void 0);let c=s||r.minWidth!==a||r.widthProp!==e.width;r.side=e.side,r.title=e.title,r.triggerTooltip=e.triggerTooltip,r.floatingMenuLabel=e.floatingMenuLabel,r.panelId=e.panelId,r.order=e.order,r.element=e.element,r.minWidth=a;let l=e.mode!==r.controlledMode;l&&(r.floatOnlyMode=void 0,e.mode!=null&&e.mode!==z.Collapsed&&(r.openedAt=v++)),r.controlledMode=e.mode,r.onModeChange=e.onModeChange,r.onWidthChange=e.onWidthChange,e.width!==r.widthProp&&(r.widthProp=e.width,r.width=e.width);let u=C(r),d=(l||o)&&u===z.Floating?se(r):[];l&&r.hidden&&Zt(r)===z.Inline&&x(r)&&E(r),l&&u===z.Floating&&y.delete(r.id);for(let e of d)N(e,z.Collapsed);c||i!==(Zt(r)===z.Inline)?j():ce(r,d)},unregister(e){let a=t.get(e);a!=null&&(w(a),y.delete(e),h.push(a.widthSlot),t.delete(e),n=void 0,r.delete(e),j(),O(i.get(e)))},syncDocumentOrder(){for(let e of[s.left,s.right])for(let r=1;r<e.length;r++)if(re(t.get(e[r-1]),t.get(e[r]))>0){n=void 0,j();return}},subscribeSidebar(e,t){return ln(i,e,t)},subscribeSide(e,t){return a[e].add(t),()=>{a[e].delete(t)}},getSidebar(e){return r.get(e)},getSide(e){return o[e]},getSideIds(e){return s[e]},setLayout(e){d=e,j()},resolveLength(e,t){return d?.resolveLength(e,t)},getDurations:T,subscribeCompact(e){return u.add(e),()=>{u.delete(e)}},getCompact(){return p},getDockRoom(e){let t=f.budget;for(let[n,r]of f.rendered)n!==e&&(t-=r);return t},setFloatingBehavior(e){m=e},getMenuTrigger(e){let n=t.get(e);return n?Qt(n):null},registerMenuTrigger(e,n){let r=t.get(e);if(!r)return()=>{};let i=n.id,a=Qt(r);return r.menuTriggers.set(i,n),a!==Qt(r)&&M(r),()=>{if(r.menuTriggers.get(i)!==n)return;let a=Qt(r)===n;if(r.menuTriggers.delete(i),!a)return;let o=C(r)===z.Floating;(o||r.selectedTriggerId===i)&&(r.selectedTriggerId=i,queueMicrotask(()=>{t.get(e)!==r||r.menuTriggers.has(i)||r.selectedTriggerId!==i||(r.selectedTriggerId=null,o&&C(r)===z.Floating&&(le(e,z.Collapsed),C(r)===z.Floating&&M(r)))}))}},toggleFloatingMenu(e,n){let r=t.get(e);r&&(Qt(r)===n&&C(r)===z.Floating?le(e,z.Collapsed):le(e,z.Floating,n))},setMode(e,t){le(e,t)},toggleInline(e){let n=t.get(e);n!=null&&ue(e,x(n)?z.Inline:z.Floating)},toggleFloating(e){ue(e,z.Floating)},collapse(e){le(e,z.Collapsed)},expand(e){le(e,z.Inline)},setWidth(e,n){let r=t.get(e);r!=null&&r.width!==n&&(r.width=n,r.onWidthChange?.(n),f.docked.has(e)?j():A(r.side))},setTriggerIcon(e,t){c.get(e)!==t&&(t==null?c.delete(e):c.set(e,t),O(l.get(e)))},subscribeTriggerIcon(e,t){return ln(l,e,t)},getTriggerIcon(e){return c.get(e)}}}function dn(){let e=L.useContext(xn);if(e===null)throw Error(`Workspace subcomponents must be used within <Workspace>`);return e}function fn(e){let t=dn(),n=L.useCallback(n=>t.subscribeSidebar(e,n),[t,e]),r=L.useCallback(()=>t.getSidebar(e),[t,e]),i=L.useCallback(()=>void 0,[]),a=L.useSyncExternalStore(n,r,i);return L.useMemo(()=>{if(a!=null)return{...a,setMode:n=>t.setMode(e,n),toggleInline:()=>t.toggleInline(e),toggleFloating:()=>t.toggleFloating(e),collapse:()=>t.collapse(e),expand:()=>t.expand(e)}},[a,t,e])}function pn(e){let t=dn(),n=L.useCallback(n=>t.subscribeSide(e,n),[t,e]),r=L.useCallback(()=>t.getSideIds(e),[t,e]),i=L.useCallback(()=>vn,[]);return L.useSyncExternalStore(n,r,i)}function mn(e){let t=dn(),n=L.useCallback(n=>t.subscribeTriggerIcon(e,n),[t,e]),r=L.useCallback(()=>t.getTriggerIcon(e),[t,e]),i=L.useCallback(()=>void 0,[]);return L.useSyncExternalStore(n,r,i)}var L,R,z,hn,gn,_n,vn,yn,bn,xn;function Sn(){return(Sn=t((()=>{L=e(r(),1),R={Left:`left`,Right:`right`},z={Inline:`inline`,Collapsed:`collapsed`,Floating:`floating`},hn={Replace:`replace`,SideBySide:`side-by-side`},gn={base:320,out:480},_n=[],vn=[],yn=new Set,bn=1,xn=L.createContext(null)})))()}function Cn(e=Mn.M){return e}function wn(){Bn==null&&typeof ResizeObserver<`u`&&typeof document<`u`&&(Bn=new ResizeObserver(()=>{zn=null}),Bn.observe(document.documentElement))}function Tn(){if(zn==null){wn();let e=Number.parseFloat(getComputedStyle(document.documentElement).fontSize);zn=Number.isFinite(e)&&e>0?e:Ln}return zn}function En(e){return e.closest(`[data-slot="${Pn}"]`)?.querySelector(`:scope > [data-slot="${Fn}"]`)??e}function Dn(e,t,n){let r=In.exec(t);if(r==null)return null;let i=Number.parseFloat(r[1]);switch(r[2].toLowerCase()){case`px`:return i;case`rem`:return i*Tn();case`%`:return i*(n??En(e).clientWidth)/100;case`vw`:return i*window.innerWidth/100;case`vh`:return i*window.innerHeight/100;default:return null}}function On(){return Rn??(Rn=document.createElement(`div`),Rn.setAttribute(`data-slot`,`workspace-length-probe`),Rn.setAttribute(`aria-hidden`,`true`),Rn.style.cssText=`position:absolute;visibility:hidden;pointer-events:none;height:0`),Rn}function kn(e,t,n,r){let i=t.trim();if(i===``)return n;if(i.endsWith(`px`)){let e=Number.parseFloat(i);return Number.isFinite(e)?e:n}let a=Dn(e,i,r);if(a!=null)return Number.isFinite(a)&&a>0?a:n;let o=On();o.style.width=i,En(e).appendChild(o);let s=o.getBoundingClientRect().width;return o.remove(),s>0?s:n}function An(e,t){let n=/^(\d*\.?\d+)(ms|s)$/i.exec(e.trim());if(n==null)return t;let r=Number.parseFloat(n[1]);return n[2].toLowerCase()===`s`?r*1e3:r}function jn(e){let t=getComputedStyle(e);return{base:An(t.getPropertyValue(`--workspace-duration`),gn.base),out:An(t.getPropertyValue(`--workspace-duration-out`),gn.out)}}var Mn,Nn,Pn,Fn,In,Ln,Rn,zn,Bn;function Vn(){return(Vn=t((()=>{Sn(),Mn={XS:`xs`,S:`s`,M:`m`,L:`l`,Full:`full`},Nn={Content:`content`,Full:`full`},Pn=`workspace`,Fn=`workspace-measure`,In=/^(-?\d*\.?\d+)(px|rem|%|vw|vh)$/i,Ln=16,Rn=null,zn=null,Bn=null})))()}var B;function Hn(){return(Hn=t((()=>{B={chevron:`_686H8G_chevron`,content:`_686H8G_content`,contentInner:`_686H8G_contentInner`,handle:`_686H8G_handle`,icon:`_686H8G_icon`,main:`_686H8G_main`,measure:`_686H8G_measure`,panel:`_686H8G_panel`,spacer:`_686H8G_spacer`,toolbar:`_686H8G_toolbar`,toolbarItems:`_686H8G_toolbarItems`,toolbarSlot:`_686H8G_toolbarSlot`,unregistered:`_686H8G_unregistered`,workspace:`_686H8G_workspace`}})))()}function Un(e,t){let n=e;for(;n!=null&&n!==document.body&&n!==document.documentElement;){let e=t===`previous`?n.previousElementSibling:n.nextElementSibling;if(e instanceof HTMLElement)return e;n=n.parentElement}return null}function Wn(e,t,n,r){if(t==null)return n===`start`?Math.max(0,Math.round(e.left)):Math.max(0,Math.round(r-e.right));let i=t.getBoundingClientRect();return n===`start`?Math.max(0,Math.round(e.left-i.right)):Math.max(0,Math.round(i.left-e.right))}function Gn(e,t){if(t.width===0&&t.height===0)return null;let n=document.documentElement.clientWidth;return{start:Wn(t,Un(e,`previous`),`start`,n),end:Wn(t,Un(e,`next`),`end`,n)}}function Kn(e,t,n){n.startPx!==t.start&&(n.startPx=t.start,e.style.setProperty(ur,`${t.start}px`)),n.endPx!==t.end&&(n.endPx=t.end,e.style.setProperty(dr,`${t.end}px`))}function qn(){return{chain:[],hosts:[],startPx:NaN,endPx:NaN}}function Jn(e){let t=e.getBoundingClientRect().left+e.clientLeft;return{left:t,right:t+e.clientWidth}}function Yn(e){let t=getComputedStyle(e).getPropertyValue(`--workspace-edge-cover`).trim();return kn(e,t===``?pr:t,0)}function Xn(e,t){if(t.length===0)return!1;let n=e.parentElement;for(let e of t){if(n!==e)return!1;n=n.parentElement}return!0}function Zn(e){delete e.dataset.workspaceClipHost,e.style.removeProperty(fr)}function Qn(e){for(let t of e.hosts)Zn(t);e.chain=[],e.hosts=[],e.startPx=NaN,e.endPx=NaN}function $n(e,t,n,r){if(r.startPx===n.start&&r.endPx===n.end&&Xn(e,r.chain))return null;let i=Yn(e),a=t.left-n.start-i,o=t.right+n.end+i,s=[],c=[],l=e.parentElement;for(;l!=null&&l!==document.documentElement;){s.push(l);let e=Jn(l),t=Math.max(0,Math.round(e.left-a)),n=Math.max(0,Math.round(o-e.right));if(t===0&&n===0)break;let r=getComputedStyle(l).overflowX;(r===`hidden`||r===`clip`)&&c.push({element:l,margin:`${Math.max(t,n)}px`}),l=l.parentElement}return{chain:s,hosts:c}}function er(e,t,n){let r=e.hosts.map(e=>e.element);for(let e of n.hosts)r.includes(e)||Zn(e);for(let t of e.hosts)t.element.style.getPropertyValue(fr)!==t.margin&&t.element.style.setProperty(fr,t.margin),t.element.dataset.workspaceClipHost??(t.element.dataset.workspaceClipHost=``);n.chain=e.chain,n.hosts=r,n.startPx=t.start,n.endPx=t.end}function tr(e,t,n,r,i){let[a,o]=V.useState(!0),s=V.useRef({startPx:-1,endPx:-1}),c=V.useRef(qn()),l=V.useCallback(()=>{let a=e.current;if(a==null)return;let o=a.getBoundingClientRect();if(o.width===0&&o.height===0)return;let l=En(a).clientWidth,u=jn(a),d=Gn(a,o),f=d==null?null:$n(a,o,d,c.current),p=(e,t)=>kn(a,e,t,l);t.setLayout({rootWidth:Math.max(0,o.width-i),minMainWidth:p(n,0),compactBelow:r===void 0?void 0:p(r,0),resolveLength:p,durations:u}),d!=null&&(f!=null&&er(f,d,c.current),Kn(a,d,s.current))},[e,t,n,r,i]),u=V.useRef(0),d=V.useCallback(()=>{let t=e.current;t!=null&&(l(),t.dataset.resizing!==`true`&&(t.dataset.resizing=`true`),cancelAnimationFrame(u.current),u.current=requestAnimationFrame(()=>{u.current=requestAnimationFrame(()=>{delete t.dataset.resizing})}))},[e,l]);return F(l,[l]),x(e,d),V.useEffect(()=>()=>{cancelAnimationFrame(u.current),Qn(c.current)},[]),V.useEffect(()=>{let e=requestAnimationFrame(()=>{e=requestAnimationFrame(()=>o(!1))});return()=>cancelAnimationFrame(e)},[]),a}function nr(e,t){let n=V.useCallback(n=>e.subscribeSide(t,n),[e,t]),r=V.useCallback(()=>e.getSide(t).some(e=>e.renderedMode===z.Inline),[e,t]);return V.useSyncExternalStore(n,r,()=>!1)}function rr(e,t){let n=V.useCallback(n=>e.subscribeSide(t,n),[e,t]),r=V.useCallback(()=>e.getSideIds(t).length,[e,t]);return V.useSyncExternalStore(n,r,()=>null)}function ir({className:e,contentWidth:t=Mn.Full,toolbarWidth:n=Nn.Content,minMainWidth:r=cr,compactBelow:i,floatingBehavior:a=hn.Replace,style:o,ref:s,children:c,...l}){let[u]=V.useState(()=>un(a));F(()=>{u.setFloatingBehavior(a)},[u,a]);let f=V.useRef(null),p=P(f,s),[m,h]=V.useState(0),g=tr(f,u,r,i,m),_=rr(u,R.Left),v=_??0,y=rr(u,R.Right)??0,b=v>1||y>1;F(()=>{let e=f.current;if(!b||!e)return;let t=new MutationObserver(t=>{for(let n of t)for(let t of n.removedNodes)if(t.parentNode===e&&t.nodeType===1&&t.getAttribute(`data-slot`)===`workspace-sidebar`){u.syncDocumentOrder();return}});return t.observe(e,{childList:!0}),()=>t.disconnect()},[u,b]);let x=V.useSyncExternalStore(u.subscribeCompact,u.getCompact,()=>!1),S=nr(u,R.Left),C=nr(u,R.Right),ee=[v&&`repeat(${v}, auto)`,S?`0px`:`var(--workspace-gutter-inline-start, var(--workspace-gutter))`,`minmax(0, 1fr)`,C?`0px`:`var(--workspace-gutter-inline-end, var(--workspace-gutter))`,y&&`repeat(${y}, auto)`,`var(--workspace-scrollbar-width)`].filter(Boolean).join(` `);return(0,sr.jsx)(xn.Provider,{value:u,children:(0,sr.jsx)(lr.Provider,{value:h,children:(0,sr.jsxs)(`div`,{ref:p,"data-slot":`workspace`,"data-content-width":t,"data-toolbar-width":n,"data-compact":x||void 0,"data-docked-left":S||void 0,"data-docked-right":C||void 0,"data-settling":g||void 0,className:d(B.workspace,_===null&&B.unregistered,`relative isolate h-full min-h-0 w-full min-w-0`,`overflow-clip`,`[--workspace-gutter:var(--spacing-xs)]`,`[--workspace-edge-cover:calc(var(--spacing-xs)_+_var(--radius-lg))]`,`[--workspace-toolbar-height:calc(var(--spacing-2xl)_+_var(--spacing-md)_*_2)]`,`[--workspace-duration:320ms]`,`[--workspace-duration-out:480ms]`,`[--workspace-easing:cubic-bezier(0.16,1,0.3,1)]`,e),style:{...o,gridTemplateColumns:ee,"--workspace-main-column":v+1,"--workspace-scrollbar-width":`${m}px`},...l,children:[c,(0,sr.jsx)(`div`,{"data-slot":`workspace-measure`,"aria-hidden":`true`,className:B.measure})]})})})}function ar({className:e,...t}){return(0,sr.jsx)(`div`,{"data-slot":`workspace-main`,className:d(B.main,e),...t})}function or({className:e,children:t,scrollKey:n,ref:r,...a}){let o=V.useContext(lr),s=V.useRef(null),c=P(s,r),l=V.useRef(n),u=V.useRef(0),f=V.useRef(void 0),p=V.useCallback(e=>{let t=s.current;if(t==null)return;let n=e?.borderBoxSize?.[0],r=e?.contentBoxSize?.[0],i=n&&r?n.inlineSize-r.inlineSize:void 0;if(i!==void 0&&i===f.current)return;f.current=i;let a=0;if(i!==0&&(a=t.offsetWidth-t.clientWidth,a>0)){let e=parseFloat(getComputedStyle(t).borderInlineStartWidth)||0;a=Math.max(0,a-e)}a!==u.current&&(u.current=a,o(a))},[o]);return F(()=>{p()},[p,e,a.style]),F(()=>()=>{u.current!==0&&(u.current=0,o(0))},[o]),x(s,p),F(()=>{if(Object.is(l.current,n))return;l.current=n;let e=s.current;n!==void 0&&e!=null&&(e.scrollTop=0)},[n]),(0,sr.jsx)(`div`,{ref:c,"data-slot":`workspace-content`,className:d(B.content,i,e),...a,children:(0,sr.jsx)(`div`,{"data-slot":`workspace-content-inner`,className:B.contentInner,children:t})})}var V,sr,cr,lr,ur,dr,fr,pr;function mr(){return(mr=t((()=>{V=e(r(),1),Ft(),s(),S(),l(),he(),Vn(),Sn(),Hn(),sr=n(),cr=`24rem`,lr=V.createContext(()=>{}),ur=`--workspace-edge-gap-inline-start`,dr=`--workspace-edge-gap-inline-end`,fr=`--workspace-host-clip-margin`,pr=`calc(var(--spacing-xs, 0.5rem) + var(--radius-lg, 0.75rem))`})))()}function hr({open:e,side:t,className:n}){return(0,gr.jsxs)(`span`,{"aria-hidden":`true`,"data-flipped":t===R.Right,className:d(`icon-slot`,B.icon,n),children:[(0,gr.jsx)(`svg`,{viewBox:_r,xmlns:`http://www.w3.org/2000/svg`,fill:`currentColor`,focusable:`false`,className:`size-full`,children:(0,gr.jsx)(`path`,{d:vr})}),(0,gr.jsx)(`svg`,{viewBox:br,xmlns:`http://www.w3.org/2000/svg`,fill:`currentColor`,focusable:`false`,"data-open":e,className:d(`size-full`,B.chevron),children:(0,gr.jsx)(`path`,{d:yr})})]})}var gr,_r,vr,yr,br;function xr(){return(xr=t((()=>{l(),Sn(),Hn(),gr=n(),_r=`0 0 576 512`,vr=`M520 128c0-39.8-32.2-72-72-72l-264 0 0 400 264 0c39.8 0 72-32.2 72-72l0-256zM56 384c0 39.8 32.2 72 72 72l8 0 0-400-8 0c-39.8 0-72 32.2-72 72l0 256zm512 0c0 66.3-53.7 120-120 120l-320 0C61.7 504 8 450.3 8 384L8 128C8 61.7 61.7 8 128 8L448 8c66.3 0 120 53.7 120 120l0 256z`,yr=`M368.6 157.6c10.2-8.5 25.3-7.1 33.8 3.1s7.1 25.3-3.1 33.8l-73.9 61.6 73.9 61.6c10.2 8.5 11.5 23.6 3.1 33.8s-23.6 11.5-33.8 3.1l-81.2-67.7c-19.2-16-19.2-45.4 0-61.4l81.2-67.7z`,br=`52.5 0 576 512`})))()}var Sr;function Cr(){return(Cr=t((()=>{Sr={menu:`_IIqOW_menu`}})))()}function wr(){let e=H.useContext(qr);if(e===null)throw Error(`WorkspaceSidebar subcomponents must be used within <WorkspaceSidebar>`);return e}function Tr(e,t,n){return Math.min(Math.max(e,t),n)}function Er(e,t,n,r){return e.resolveLength(n,r)??kn(t,n,r)}function Dr(e,t,n,r){let i=Er(e,t,n,NaN);return Number.isFinite(i)?i:r.offsetWidth}function Or({id:e,side:t,title:n,width:r,minWidth:i,maxWidth:a}){let o=dn(),s=H.useRef(null),l=H.useRef(null);F(()=>()=>l.current?.(),[o,e,t]);let u=H.useCallback(()=>{let t=s.current?.closest(`[data-slot="workspace-sidebar"]`);if(t==null)return null;let n=t.closest(`[data-slot="workspace"]`)??t,c=Er(o,n,i,0),l=o.getDockRoom(e);return{spacer:t,root:n,min:c,max:Math.max(c,Math.min(Er(o,n,a,2**53-1),l)),current:Dr(o,n,r,t)}},[o,e,i,a,r]),f=H.useCallback((e,t,n)=>{let r=s.current;r!=null&&(r.setAttribute(`aria-valuenow`,String(Math.round(e))),r.setAttribute(`aria-valuemin`,String(Math.round(t))),r.setAttribute(`aria-valuemax`,String(Math.round(n))))},[]);F(()=>{let e=u();e!=null&&f(e.current,e.min,e.max)},[u,f]);function p(n){if(n.button!==0||l.current)return;let r=o.getWidthVariable(e);if(!r)return;let i=s.current,a=u();if(i==null||a==null||a.root.dataset.sidebarDragging)return;let{root:c,min:d,max:p}=a,{pointerId:m}=n,h=i.ownerDocument.defaultView??window,g=[...c.querySelectorAll(`:scope > [data-slot="workspace-sidebar"][data-side="${t}"]`)],_=n.clientX,v=a.current,y=Math.round(v);n.preventDefault(),c.dataset.sidebarDragging=`true`,i.dataset.dragging=`true`;let b=e=>{if(e.pointerId!==m)return;let n=t===R.Left?e.clientX-_:_-e.clientX,a=Math.round(Tr(v+n,d,p));if(a!==y){y=a;for(let e of g)e.style.setProperty(r,`${a}px`);i.setAttribute(`aria-valuenow`,String(a))}},x=()=>{if(l.current===x){l.current=null,h.removeEventListener(`pointermove`,b),h.removeEventListener(`pointerup`,S),h.removeEventListener(`pointercancel`,S);for(let e of g)e.style.removeProperty(r);delete c.dataset.sidebarDragging,delete i.dataset.dragging,i.hasPointerCapture?.(m)&&i.releasePointerCapture(m)}},S=t=>{if(t.pointerId===m)try{y!==Math.round(v)&&(0,Br.flushSync)(()=>o.setWidth(e,`${y}px`))}finally{x()}};l.current=x,f(v,d,p),h.addEventListener(`pointermove`,b),h.addEventListener(`pointerup`,S),h.addEventListener(`pointercancel`,S);try{i.setPointerCapture(m)}catch{}}function m(n){let{key:r}=n;if(r!==`ArrowLeft`&&r!==`ArrowRight`&&r!==`Home`&&r!==`End`)return;let i=u();if(!i)return;n.preventDefault();let{min:a,max:s,current:c}=i,l=c+(r===(t===R.Left?`ArrowRight`:`ArrowLeft`)?Gr:-16);r===`Home`&&(l=a),r===`End`&&(l=s);let d=Math.round(Tr(l,a,s));d!==Math.round(c)&&(o.setWidth(e,`${d}px`),f(d,a,s))}return(0,U.jsx)(`div`,{ref:s,"data-slot":`workspace-sidebar-resize`,"data-side":t,role:`separator`,tabIndex:0,"aria-orientation":`vertical`,"aria-label":`Resize ${n}`,className:d(B.handle,c,`group/workspace-resize flex items-center justify-center`),onPointerDown:p,onKeyDown:m,children:(0,U.jsx)(`div`,{"data-slot":`workspace-sidebar-resize-grip`,className:d(`z-10 flex h-6 w-2 items-center justify-center rounded-full`,`border border-border-bold bg-card shadow-sm`,`scale-95 opacity-0 transition-all duration-400`,`group-hover/workspace-resize:scale-100 group-hover/workspace-resize:opacity-100`,`group-hover/workspace-resize:border-border-hover`,`group-focus-visible/workspace-resize:scale-100`,`group-focus-visible/workspace-resize:opacity-100`,`group-data-[dragging=true]/workspace-resize:scale-100`,`group-data-[dragging=true]/workspace-resize:opacity-100`,`group-data-[dragging=true]/workspace-resize:border-border-active`,`motion-reduce:transition-none`),children:(0,U.jsx)(`span`,{className:`bg-muted-foreground/60 h-2.5 w-px rounded-full`})})})}function kr({id:e,side:t=R.Left,title:n,triggerTooltip:r,floatingMenuLabel:i,triggerIcon:a,mode:s,defaultMode:c=z.Inline,onModeChange:l,width:u=Hr,minWidth:f=Ur,maxWidth:p=Wr,onWidthChange:m,resizable:h=!0,surface:g=Vr.Card,keepMounted:_=!0,dismissOnOutsidePointerDown:v=!0,dismissOnMenuItemClick:y=!0,order:b,className:x,children:S,onClick:C,onKeyDown:ee,onPointerDownCapture:w,onFocusCapture:te,...ne}){let T=dn(),E=H.useId(),D=i?.trim()?i:void 0,re=H.useRef(null),O=H.useRef(null),k=H.useRef(null),ie=H.useRef({onModeChange:l,onWidthChange:m});ie.current={onModeChange:l,onWidthChange:m};let ae=H.useCallback(e=>ie.current.onModeChange?.(e),[]),oe=H.useCallback(e=>ie.current.onWidthChange?.(e),[]),A=g===Vr.Card?`var(--workspace-gutter)`:`0px`,j=H.useRef(!1);F(()=>()=>{j.current=!1,k.current=null,T.unregister(e)},[T,e]),F(()=>{let i={id:e,side:t,title:n,panelId:E,floatingMenuLabel:D,triggerTooltip:r,width:u,minWidth:f,order:b,mode:s,element:re.current,onModeChange:ae,onWidthChange:oe};j.current?T.sync(i):(T.register({...i,defaultMode:c}),j.current=!0)},[T,e,t,n,E,D,r,u,f,b,s,c,ae,oe]),F(()=>{T.setTriggerIcon(e,a)},[T,e,a]),F(()=>()=>T.setTriggerIcon(e,void 0),[T,e]);let M=fn(e),N=M?.mode??s??c,se=M?.renderedMode??N,ce=M?.renderedWidth??u,le=M?.dockable??!0,ue=M?.offset??`0px`,de=M?.atEdge??!0,fe=M?.depth??0,pe=T.getWidthVariable(e),me=se===z.Collapsed,P=se===z.Floating,he=P?T.getMenuTrigger(e):null,ge=jr(O,he,t,e,T,v),_e=(M?.hidden??me)||P&&he===null,ve=me&&!_e&&N!==z.Collapsed,ye=Nr(me,T),be=Pr(se===z.Inline,T),xe=_||!_e,Se=Lr(ue,me),Ce=Lr(de,me),we=_e||ve?ue:Se,Te=_e||ve?de:Ce;Ar(O,he?.id,T,e),F(()=>{let t=k.current;t&&N!==z.Inline&&(k.current=null,N===z.Collapsed&&queueMicrotask(()=>{T.getSidebar(e)?.mode===z.Collapsed&&Rr(t,T.getMenuTrigger(e))}))},[N,T,e]);let Ee=H.useMemo(()=>({id:e,side:t,title:n,menuOpen:P,collapseFrom:k}),[e,t,n,P]);return(0,U.jsx)(qr.Provider,{value:Ee,children:(0,U.jsxs)(`div`,{ref:re,"data-slot":`workspace-sidebar`,"data-side":t,"data-mode":se,"data-dockable":le,className:B.spacer,style:{"--workspace-sidebar-width":pe?`var(${pe}, ${ce})`:ce,"--workspace-sidebar-order":b,"--workspace-sidebar-offset":we,"--workspace-sidebar-inset":A,"--workspace-sidebar-depth":fe},children:[(0,U.jsx)(`aside`,{ref:O,id:E,role:P?`dialog`:void 0,"data-slot":`workspace-sidebar-panel`,"data-surface":`card`,"data-side":t,"data-mode":se,"data-hidden":_e?`true`:void 0,"data-clipping":ye?`true`:void 0,"data-dockable":le,"data-at-edge":Te,"data-variant":g,"aria-label":P?D??n:n,inert:_e,"aria-hidden":P&&he===null?!0:void 0,tabIndex:-1,onFocusCapture:P?e=>{ge(e.nativeEvent),te?.(e)}:te,onPointerDownCapture:P?e=>{ge(e.nativeEvent),w?.(e)}:w,onClick:t=>{C?.(t),P&&Mr(t.currentTarget,t.target)&&T.collapse(e)},onKeyDown:t=>{P&&t.key===`Escape`&&!t.defaultPrevented&&t.currentTarget.contains(t.target)&&(t.preventDefault(),t.stopPropagation(),T.collapse(e)),ee?.(t)},className:d(P?Sr.menu:B.panel,`gap-2xs overflow-hidden bg-card text-card-foreground outline-none`,P?[o,`py-sm`]:[`pt-xs pb-sm`,`data-[variant=card]:rounded-lg data-[variant=card]:border data-[variant=card]:border-border-subtle`,`data-[variant=plain]:border-border-subtle`,`data-[variant=plain]:data-[side=left]:border-e data-[variant=plain]:data-[side=right]:border-s`],x),...ne,"data-workspace-menu-dismiss":y?`true`:`false`,children:xe&&S}),h&&be&&(0,U.jsx)(Or,{id:e,side:t,title:n,width:ce,minWidth:f,maxWidth:p})]})})}function Ar(e,t,n,r){H.useEffect(()=>{let i=e.current,a=t&&n.getMenuTrigger(r);if(!a||!i)return;let o=i.ownerDocument,s=o.activeElement,c=s instanceof HTMLElement&&s!==o.body&&!i.contains(s)?s:a,l=requestAnimationFrame(()=>{let e=o.activeElement;i.contains(e)||e!==s&&e!==o.body||i.focus({preventScroll:!0})});return()=>{if(cancelAnimationFrame(l),i.isConnected&&!i.inert&&i.dataset.mode!==z.Collapsed)return;let e=c.isConnected?c:n.getMenuTrigger(r);if(!e?.isConnected)return;let t=o.activeElement;(i.contains(t)||t===o.body)&&e.focus({preventScroll:!0})}},[e,t,n,r])}function jr(e,t,n,r,i,a){let o=H.useRef(null);return F(()=>{let s=e.current,c=t?.closest(`[data-slot="workspace-sidebar-trigger"]`),l=s?.closest(`[data-slot="workspace"]`);if(!t||!s||!c||!l)return;o.current=l;let u=l.ownerDocument.defaultView,d,f=ke(c,l,()=>{if(!c.isConnected)return;let e=l.getBoundingClientRect(),t=c.getBoundingClientRect(),r=n===R.Left?t.left-e.left:e.right-t.right,i=u?.visualViewport,a=i?.offsetTop??0,o=a+(i?.height??u?.innerHeight??e.height),f=Math.min(e.bottom,o)-t.bottom,p=t.top-Math.max(e.top,a),m=!1;if(f<p){if(d===void 0){let e=getComputedStyle(s);d=kn(l,e.getPropertyValue(`--menu-gap`),0)+kn(l,e.getPropertyValue(`--menu-gutter`),0)}let e=s.querySelector(`:scope > [data-slot="workspace-sidebar-content"]`),n=s.scrollHeight-(e?.clientHeight??0)+Math.min(e?.scrollHeight??0,t.height);m=f<d+n}s.toggleAttribute(`data-menu-above`,m);let h=m?e.bottom-t.top:t.bottom-e.top;s.style.setProperty(`--menu-available-height`,`${Math.max(0,m?p:f)}px`),s.style.setProperty(`--menu-anchor-inset`,`${r}px`),s.style.setProperty(`--menu-anchor-distance`,`${Math.max(0,h)}px`)}),p=e=>{let t=e.target;!(t instanceof Node)||c.contains(t)||s.contains(t)||Jr.get(e)?.has(l)||(t instanceof Element?t.closest(`[data-slot="workspace-sidebar-trigger"], [data-slot="workspace-sidebar-panel"], [data-slot="workspace-sidebar-resize"]`):null)?.closest(`[data-slot="workspace"]`)!==l&&(t instanceof Element&&t.closest(`button`)?.getAttribute(`aria-controls`)===s.id||i.collapse(r))};return a&&(document.addEventListener(`pointerdown`,p),document.addEventListener(`focusin`,p)),()=>{f(),o.current=null,document.removeEventListener(`pointerdown`,p),document.removeEventListener(`focusin`,p),s.style.removeProperty(`--menu-available-height`),s.style.removeProperty(`--menu-anchor-inset`),s.style.removeProperty(`--menu-anchor-distance`),s.removeAttribute(`data-menu-above`)}},[e,t,n,r,i,a]),e=>{let t=o.current;if(!t)return;let n=Jr.get(e);n?n.add(t):Jr.set(e,new Set([t]))}}function Mr(e,t){if(!(t instanceof Element)||!e.contains(t))return!1;let n=t.closest(Yr);if(n==null||n.matches(Xr)||e.contains(n.closest(`[data-slot="workspace"]`)))return!1;let r=n;for(;r!=null&&e.contains(r);){let t=r.getAttribute(Qr);if(t===`true`||t===``)return!0;if(t===`false`)return!1;let n=r.getAttribute(Zr);if(n!=null&&n!==`false`)return!1;if(r===e)break;r=r.parentElement}return!0}function Nr(e,t){let[n,r]=H.useState(e),i=H.useRef(e);return i.current=e||n,H.useEffect(()=>{if(e){r(!0);return}if(!i.current)return;let n=window.setTimeout(()=>r(!1),sn(t.getDurations().base));return()=>window.clearTimeout(n)},[e,t]),e||n}function Pr(e,t){let[n,r]=H.useState(e);return H.useEffect(()=>{if(!e){r(!1);return}if(n)return;let i=window.setTimeout(()=>r(!0),sn(t.getDurations().base));return()=>window.clearTimeout(i)},[e,t,n]),e&&n}function Fr({className:e,children:t,action:n,showModeButton:r=!0,...i}){let a=H.useContext(qr)?.menuOpen;return(0,U.jsx)(jt,{"data-slot":`workspace-sidebar-header`,className:d(`shrink-0 px-sm`,e,a&&`hidden`),hidden:a||void 0,action:(0,U.jsxs)(U.Fragment,{children:[n,r&&(0,U.jsx)(Ir,{})]}),...i,children:t})}function Ir({className:e,onClick:t,...n}){let{id:r,side:i,title:a,menuOpen:o,collapseFrom:s}=wr(),c=dn();return(0,U.jsx)(y,{variant:`ghost`,size:`icon-sm`,"data-workspace-collapse":``,"aria-label":`Collapse ${a}`,className:d(`shrink-0`,Kr,e,o&&`hidden`),hidden:o||void 0,iconPrimary:(0,U.jsx)(hr,{open:!0,side:i}),onClick:e=>{s.current=e.currentTarget,c.collapse(r),t?.(e)},...n})}function Lr(e,t){let[n,r]=H.useState(e);return H.useEffect(()=>{t||r(e)},[t,e]),t?n:e}function Rr(e,t){let n=e.ownerDocument.activeElement;!t||n&&n!==e.ownerDocument.body&&n!==e||t.closest(`[data-slot="workspace-sidebar-trigger"]`)?.querySelector(`[data-workspace-expand]`)?.focus({preventScroll:!0})}function zr({className:e,...t}){return(0,U.jsx)(`div`,{"data-slot":`workspace-sidebar-content`,className:d(`min-h-0 flex-1 overflow-auto px-sm`,i,e),...t})}var H,Br,U,Vr,Hr,Ur,Wr,Gr,Kr,qr,Jr,Yr,Xr,Zr,Qr;function $r(){return($r=t((()=>{Oe(),H=e(r(),1),Br=ue(),_(),Nt(),Ft(),s(),l(),xr(),Vn(),Sn(),Cr(),Hn(),U=n(),Vr={Card:`card`,Plain:`plain`},Hr=`18rem`,Ur=`14rem`,Wr=`28rem`,Gr=16,Kr=`size-7`,qr=H.createContext(null),Jr=new WeakMap,Yr=`[data-slot="menu-item"]`,Xr=`:disabled, [aria-disabled="true"], [data-disabled]`,Zr=`data-workspace-keep-open`,Qr=`data-workspace-menu-dismiss`})))()}function ei({id:e,alwaysVisible:t=!1,size:n=`icon-sm`,tooltip:r,icon:i,className:a,ref:o,onClick:s,onKeyDown:c,...l}){let u=dn(),f=fn(e),p=ti.useId(),m=f?.panelId,h=ti.useRef(null),g=ti.useCallback(t=>{if(!t||!m)return;h.current=t;let n=u.registerMenuTrigger(e,t);return()=>{h.current===t&&(h.current=null),n()}},[u,e,m]),_=f?.mode===z.Inline,v=!!f?.floatingMenuLabel&&!_,b=P(o,v?void 0:g),x=mn(e),S=ti.useCallback(t=>{if(t)return()=>{t.contains(document.activeElement)&&queueMicrotask(()=>{if(t.isConnected)return;let n=u.getSidebar(e);if(n?.mode!==z.Inline||!n.panelId||document.activeElement!==document.body)return;let r=document.getElementById(n.panelId);r&&(Array.from(r.querySelectorAll(`[data-workspace-collapse]:not(:disabled)`)).find(e=>e.closest(`[data-slot="workspace-sidebar-panel"]`)===r)??r).focus({preventScroll:!0})})}},[u,e]);if(f==null)return null;let{mode:C,side:ee,title:w,triggerTooltip:te,floatingMenuLabel:ne,floatingMenuTriggerId:T}=f;if(!t&&_)return null;let E=C===z.Floating&&T===p,D=!_&&!f.dockable,re=_||D&&E,O=D?`${E?`Close`:`Open`} ${w} menu`:`${_?`Collapse`:`Expand`} ${w}`,k=r??te,ie=t=>{t.key===`Escape`&&!t.defaultPrevented&&E&&(t.preventDefault(),u.collapse(e))},ae=v?(0,W.jsx)(N,{icon:de,flip:ee===R.Right?`horizontal`:void 0}):(0,W.jsx)(hr,{open:re,side:ee}),oe=(0,W.jsx)(y,{id:v?void 0:p,ref:b,variant:`outline`,size:n,"aria-label":O,"aria-expanded":re,"aria-haspopup":D?`dialog`:void 0,"aria-controls":m,"data-workspace-expand":``,className:d(`shrink-0`,`aria-expanded:text-foreground-selected aria-expanded:hover:text-foreground-selected`,a),iconPrimary:i??x??ae,onClick:t=>{D?u.toggleFloatingMenu(e,h.current??t.currentTarget):_?u.collapse(e):u.expand(e),s?.(t)},onKeyDown:e=>{c?.(e),ie(e)},...l}),A=k==null?oe:(0,W.jsxs)(De,{children:[(0,W.jsx)(Te,{delay:0,render:oe}),(0,W.jsx)(Ee,{children:k})]});if(!ne)return(0,W.jsx)(`span`,{ref:S,"data-slot":`workspace-sidebar-trigger`,"data-sidebar":e,className:`inline-flex shrink-0`,children:A});let j=v&&(0,W.jsx)(It,{id:p,ref:g,variant:`outline`,size:ni[n],label:ne,caret:!0,"aria-haspopup":`dialog`,"aria-controls":m,"aria-expanded":E,disabled:l.disabled,onClick:t=>u.toggleFloatingMenu(e,t.currentTarget),onKeyDown:ie});return(0,W.jsxs)(We,{ref:S,"data-slot":`workspace-sidebar-trigger`,"data-sidebar":e,"aria-label":w,className:`max-w-full shrink-0`,children:[ee===R.Left?A:j,ee===R.Left?j:A]})}var ti,W,ni;function ri(){return(ri=t((()=>{O(),ti=e(r(),1),Ue(),_(),zt(),we(),l(),me(),he(),xr(),Sn(),W=n(),ni={"icon-xs":`xs`,"icon-sm":`sm`,"icon-md":`md`}})))()}function ii(e){let t=e?.parentElement;if(!e||!t)return;let n=new MutationObserver(t=>{t.some(t=>t.target===e)&&i(),a()}),r=[],i=()=>{n.disconnect(),n.observe(e,{childList:!0}),r=Array.from(e.children,e=>{let t=e.firstElementChild?.hasAttribute(`data-workspace-toolbar-items`)?e.firstElementChild:e;return n.observe(t,{childList:!0}),{slot:e,items:t}})},a=()=>{let n=!1,i=!1;for(let{slot:e,items:t}of r){let r=t.matches(`:empty`);e.toggleAttribute(`data-workspace-slot-empty`,r),!r&&e.getAttribute(`data-slot`)!==`toolbar-side-spacer`&&(n=!0,i||=e.getAttribute(`data-slot`)===`toolbar-center`)}t.toggleAttribute(`data-workspace-toolbar-populated`,n),t.toggleAttribute(`data-workspace-toolbar-empty`,!n),e.toggleAttribute(`data-workspace-toolbar-center`,i)};return i(),a(),()=>n.disconnect()}function ai({className:e,children:t,opaque:n=!1,...r}){return(0,G.jsx)(Pe,{side:Ne.Bottom,sticky:!1,"data-slot":`workspace-toolbar`,"data-opaque":n||void 0,className:d(B.toolbar,`cabbage-workspace-toolbar-entrance-host h-(--workspace-toolbar-height) shrink-0 pt-(--toolbar-inset-block-start)`,e),...r,children:(0,G.jsx)(He,{ref:ii,className:`gap-sm`,children:t})})}function oi({side:e}){let t=pn(e);return t.length===0?null:(0,G.jsx)(G.Fragment,{children:t.map(e=>(0,G.jsx)(ei,{id:e},e))})}function si({className:e,children:t,autoTriggers:n=!0,...r}){return(0,G.jsx)(ze,{"data-slot":`workspace-toolbar-start`,className:d(B.toolbarSlot,e),...r,children:(0,G.jsxs)(`div`,{className:B.toolbarItems,"data-workspace-toolbar-items":``,children:[n&&(0,G.jsx)(oi,{side:R.Left}),t]})})}function ci({className:e,children:t,autoTriggers:n=!0,...r}){return(0,G.jsx)(Be,{"data-slot":`workspace-toolbar-end`,className:d(B.toolbarSlot,`ms-auto flex-none`,e),...r,children:(0,G.jsxs)(`div`,{className:B.toolbarItems,"data-workspace-toolbar-items":``,children:[t,n&&(0,G.jsx)(oi,{side:R.Right})]})})}var G;function li(){return(li=t((()=>{r(),je(),Re(),l(),Sn(),ri(),Hn(),G=n(),si.toolbarSlot=Ve.Start,ci.toolbarSlot=Ve.End})))()}var ui,di;function fi(){return(fi=t((()=>{ui=`5.1.4`,di=`4.7.0`})))()}var pi,mi,hi,gi,_i;function vi(){return(vi=t((()=>{pi=`_body_jh3hm_1`,mi=`_versionRow_jh3hm_7`,hi=`_versionLabel_jh3hm_18`,gi=`_versionValue_jh3hm_23`,_i={body:pi,versionRow:mi,versionLabel:hi,versionValue:gi}})))()}function yi({open:e,onOpenChange:t}){let n=Ge();return(0,K.jsx)(Ie,{open:e,onOpenChange:t,children:(0,K.jsxs)(bt,{children:[(0,K.jsxs)(Fe,{children:[(0,K.jsx)(Me,{children:n(`common.about`)}),(0,K.jsx)(Ae,{children:n(`about.description`)})]}),(0,K.jsxs)(`div`,{className:_i.body,children:[(0,K.jsxs)(`div`,{className:_i.versionRow,children:[(0,K.jsx)(`span`,{className:_i.versionLabel,children:n(`about.toolkitVersion`)}),(0,K.jsxs)(`span`,{className:_i.versionValue,children:[`v`,ui]})]}),(0,K.jsxs)(`div`,{className:_i.versionRow,children:[(0,K.jsx)(`span`,{className:_i.versionLabel,children:n(`about.designSystemVersion`)}),(0,K.jsxs)(`span`,{className:_i.versionValue,children:[`v`,di]})]})]})]})})}var K;function bi(){return(bi=t((()=>{Le(),Ke(),fi(),yt(),vi(),K=n()})))()}function xi(e){return e===void 0||Array.isArray(e)&&e.every(e=>typeof e==`string`)}function Si(e){let t=e?.key??`HaloNav_v1`,n=e?.storeName??`main`,r=e?.defaults,i=(0,Ci.useMemo)(()=>({...wi,...r}),[r]),a=xt(t,i,{storeName:n,sync:!0});return(0,Ci.useMemo)(()=>{let{isSidebarExpanded:e,showItemLabels:t,sidebarItemOrder:n,narrowBarItemIds:r}=a.preferences,o=xi(n),s=xi(r);return typeof e==`boolean`&&typeof t==`boolean`&&o&&s?a:{...a,preferences:{isSidebarExpanded:typeof e==`boolean`?e:i.isSidebarExpanded,showItemLabels:typeof t==`boolean`?t:i.showItemLabels,sidebarItemOrder:o?n:i.sidebarItemOrder,narrowBarItemIds:s?r:i.narrowBarItemIds}}},[a,i])}var Ci,wi;function Ti(){return(Ti=t((()=>{Ci=r(),St(),Ye(),wi={isSidebarExpanded:!0,showItemLabels:!0,sidebarItemOrder:void 0,narrowBarItemIds:void 0}})))()}var Ei;function Di(){return(Di=t((()=>{Ei=`data:image/svg+xml,%3csvg%20viewBox='0%200%2032%2032'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M22.5506%2010.403C21.6026%2011.2515%2020.6662%2012.0896%2019.7501%2012.9095C19.3391%2012.5395%2018.9581%2012.1512%2018.5326%2011.8214C16.6656%2010.3744%2013.692%2010.3378%2011.7969%2012.1207C10.545%2013.2985%2010.037%2014.7782%2010.0346%2016.4618C10.0328%2017.6885%2010.3453%2018.8386%2011.0643%2019.837C12.1192%2021.3017%2013.5617%2022.0413%2015.3595%2022.0319C17.0057%2022.0234%2018.3619%2021.3556%2019.4624%2020.1331C19.533%2020.0547%2019.6039%2019.9766%2019.6758%2019.8995C19.6855%2019.8891%2019.7017%2019.8849%2019.7321%2019.8688C20.6672%2020.7056%2021.6071%2021.5469%2022.5465%2022.3877C20.2923%2025.1462%2016.63%2026.5057%2012.6748%2025.4201C8.7119%2024.3325%206.28896%2020.789%206.0258%2017.1188C5.70917%2012.703%208.33764%208.79509%2012.2347%207.50951C15.9718%206.27668%2019.977%207.29633%2022.5506%2010.403Z'/%3e%3cpath%20d='M26.0515%2021.5276C26.0515%2022.8338%2026.0515%2024.1373%2026.0515%2025.4422H29.9999V21.5276C28.6833%2021.5276%2027.3673%2021.5276%2026.0515%2021.5276Z'%20/%3e%3c/svg%3e`})))()}var Oi;function ki(){return(ki=t((()=>{r(),Oi=`https://status.gocrisp.com/embed/script.js`})))()}var Ai,ji,Mi,Ni,Pi,Fi,Ii,Li,Ri,zi;function Bi(){return(Bi=t((()=>{Ai=`_frame_8r0ly_7`,ji=`_liveHost_8r0ly_26`,Mi=`_icon_8r0ly_47`,Ni=`_content_8r0ly_54`,Pi=`_title_8r0ly_63`,Fi=`_context_8r0ly_77`,Ii=`_link_8r0ly_83`,Li=`_close_8r0ly_88`,Ri=`_closeButton_8r0ly_95`,zi={frame:Ai,liveHost:ji,icon:Mi,content:Ni,title:Pi,context:Fi,link:Ii,close:Li,closeButton:Ri}})))()}function Vi({title:e,context:t,onDismiss:n}){return(0,Gi.createPortal)((0,q.jsxs)(`aside`,{"aria-label":`Status notification`,className:zi.frame,style:{backgroundColor:Ki.background,color:Ki.text},children:[(0,q.jsx)(`div`,{className:zi.icon,children:(0,q.jsx)(N,{icon:E,"aria-hidden":`true`})}),(0,q.jsxs)(`div`,{className:zi.content,children:[(0,q.jsx)(`p`,{className:zi.title,children:e}),(0,q.jsx)(`div`,{className:zi.context,children:t}),(0,q.jsx)(`div`,{children:(0,q.jsx)(`a`,{className:zi.link,href:`https://status.gocrisp.com?utm_source=embed`,target:`_blank`,rel:`noreferrer`,children:`View latest updates`})})]}),(0,q.jsx)(`div`,{className:zi.close,children:(0,q.jsx)(`button`,{type:`button`,className:zi.closeButton,"aria-label":`Dismiss`,onClick:n,children:(0,q.jsx)(N,{icon:ce,"aria-hidden":`true`})})})]}),document.body)}function Hi(){(Yi?.contentWindow)?.statusEmbedTest?.()}function Ui(){let[e,t]=(0,Wi.useState)(!1);return(0,Wi.useEffect)(()=>{let e=!1,n=n=>{if(!Yi||n.source!==Yi.contentWindow)return;let r=n.data;if(typeof r?.statusEmbedVisible==`boolean`){t(r.statusEmbedVisible);return}let i=r?.statusEmbedAction;i!==`showFrame`&&i!==`dismissFrame`||e||(e=!0,i===`dismissFrame`&&setTimeout(Hi))};return window.addEventListener(`message`,n),()=>window.removeEventListener(`message`,n)},[]),(0,Gi.createPortal)((0,q.jsx)(`iframe`,{ref:e=>{Yi=e},title:`Status notification`,srcDoc:Ji,className:zi.liveHost,style:{visibility:e?`visible`:`hidden`}}),document.body)}var Wi,Gi,q,Ki,qi,Ji,Yi;function Xi(){return(Xi=t((()=>{oe(),O(),Wi=r(),Gi=ue(),ki(),Bi(),q=n(),Ki={background:`#e67e22`,text:`#FFFFFF`},qi=`https://hl3hyvhpsn68.statuspage.io`,Ji=`<!doctype html>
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
        if (event.origin !== '${qi}') return;
        var action = event.data && event.data.action;
        if (action === 'showFrame' || action === 'dismissFrame') {
          parent.postMessage({ statusEmbedAction: action }, '*');
        }
      });
    <\/script>
    <script src="${Oi}"><\/script>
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
</html>`,Yi=null})))()}function Zi({groups:e,children:t}){return e?(0,Y.jsx)(ee,{getAuthorizedDesksSync:_t.fromJson(e),children:t}):(0,Y.jsx)(Y.Fragment,{children:t})}function Qi({onOpenShortcuts:e,onOpenAccountSwitch:t,onOpenAbout:n}){return lt({keys:ut,action:e,description:`Show keyboard shortcuts`,group:`Help`}),lt({keys:ct,allowInEditable:!0,action:t,description:`Switch account`,group:`Navigation`}),lt({keys:rt,action:n,description:`Open about`,group:`Help`}),null}function $i({children:e}){let[t,n]=(0,J.useState)(_a[0].id);return(0,Y.jsx)(`div`,{style:{display:`flex`,flex:1,flexDirection:`column`,alignSelf:`stretch`,width:`100%`,minWidth:0,minHeight:0,height:`var(--crisp-viewport-height, calc(100vh - var(--crisp-chrome-inset-top, 0px)))`,maxHeight:`var(--crisp-viewport-height, calc(100vh - var(--crisp-chrome-inset-top, 0px)))`,overflow:`hidden`},children:(0,Y.jsxs)(ir,{contentWidth:Cn(`s`),children:[(0,Y.jsxs)(kr,{id:`nav`,side:`left`,title:`Keel`,floatingMenuLabel:`Keel`,width:`16rem`,minWidth:`14rem`,maxWidth:`24rem`,children:[(0,Y.jsx)(Fr,{children:`Keel`}),(0,Y.jsx)(zr,{children:(0,Y.jsx)(Jt,{"aria-label":`Keel`,children:_a.map(e=>(0,Y.jsx)(Gt,{icon:(0,Y.jsx)(N,{icon:e.icon}),label:e.label,active:t===e.id,onClick:()=>n(e.id)},e.id))})})]}),(0,Y.jsxs)(ar,{children:[(0,Y.jsxs)(ai,{children:[(0,Y.jsx)(si,{}),(0,Y.jsx)(ci,{})]}),(0,Y.jsx)(or,{children:e})]})]})})}function ea({sidebarItems:e=mt,initialActive:t,logoHref:n=`/`,forceRailHeight:r,registerCommandPalette:i=!0,showItemLabels:a=!0,isExpanded:o=!0,usePreferenceLabels:s=!1,deskGroups:c=vt,hideDesks:l=!1,withWorkspace:u=!1,extraContent:d}){let{preferences:f,setPreferences:p,updatePreferences:m,isLoading:h}=Si({key:sa}),[g,_]=(0,J.useState)(t??e[0]?.id),{runtime:v}=kt(),[y,b]=(0,J.useState)(ga[0]),[x,S]=(0,J.useState)(!1),[ee,w]=(0,J.useState)(!1),[te,ne]=(0,J.useState)(!1),[E,D]=(0,J.useState)(a),[re,O]=(0,J.useState)(o);(0,J.useEffect)(()=>v.subscribe(()=>{v.getSnapshot().open&&S(!1)}),[v]),(0,J.useEffect)(()=>{D(a)},[a]),(0,J.useEffect)(()=>{O(o)},[o]);let k=s?f.showItemLabels:E,ie=s?f.isSidebarExpanded:re,ae=(0,J.useMemo)(()=>{if(!f.sidebarItemOrder)return e;let t=new Map(e.map(e=>[e.id,e])),n=new Set(e.filter(e=>!e.isPlatformAdminMenuItem&&(!e.category||e.category===`main`)).map(e=>e.id)),r=new Set,i=[];for(let e of f.sidebarItemOrder){let a=t.get(e);a&&!r.has(e)&&n.has(e)&&(r.add(e),i.push(a))}let a=e.filter(e=>n.has(e.id)&&!r.has(e.id)),o=e.filter(e=>!n.has(e.id)),s=o.filter(e=>e.category===C.home),c=o.filter(e=>e.category===C.aiStudio),l=o.filter(e=>e.category===C.dataFoundation),u=o.filter(e=>e.isPlatformAdminMenuItem);return[...s,...i,...a,...c,...l,...o.filter(e=>e.category===C.misc),...u]},[f.sidebarItemOrder,e]),oe=(0,J.useCallback)(t=>{let n=e.flatMap(e=>e.children??[e]).find(e=>e.href===t);n&&_(n.id)},[e]);return(0,Y.jsx)(st,{children:(0,Y.jsx)(Ze,{getAccounts:async()=>ga,children:(0,Y.jsxs)(Zi,{groups:l?void 0:c,children:[(0,Y.jsx)(Qi,{onOpenShortcuts:()=>w(!0),onOpenAccountSwitch:()=>{let e=!x;e&&v.close(),S(e)},onOpenAbout:()=>ne(!0)}),(0,Y.jsxs)(`div`,{"data-story-halo-nav":r?``:void 0,style:{minHeight:r?`${r}px`:`calc(100vh - var(--crisp-chrome-inset-top, 0px))`,height:r?`${r}px`:void 0,background:`var(--color-background, #f1f5f5)`},children:[r&&(0,Y.jsx)(`style`,{children:`[data-story-halo-nav] [class*="sidebarContainer"] { height: ${r}px !important; }`}),(0,Y.jsxs)(T,{sidebarItems:ae,onNavigate:oe,logoHref:n,isItemActive:e=>e.id===g,isExpanded:ie,preferencesReady:!s||!h,onExpandedChange:e=>{O(e),s&&m({isSidebarExpanded:e})},showItemLabels:k,onShowItemLabelsChange:e=>{D(e),s&&m({showItemLabels:e})},onSidebarItemIdsChange:e=>void m({sidebarItemOrder:e}),onSidebarItemIdsReset:f.sidebarItemOrder?()=>void m({sidebarItemOrder:void 0}):void 0,narrowBarItemIds:f.narrowBarItemIds,onNarrowBarItemIdsChange:e=>void(e?m({narrowBarItemIds:e}):p({...f,narrowBarItemIds:void 0})),renderUserMenu:e=>(0,Y.jsx)(Ot,{user:oa,isAuthenticated:!0,open:e.open,onOpenChange:e.openChange,presentation:e.presentation===`sheet`?`sheet`:`popover`,triggerVariant:`identity`,compactTrigger:e.layout===`stack`,desk:e.desk,onLogout:()=>console.info(`[HaloNav story] logout triggered`),navItems:dt,onNavItemNavigate:e=>oe(e.href),onKeyboardShortcuts:()=>w(!0),keyboardShortcutsDisplayKeys:ca,keyboardShortcutsAriaKeyShortcuts:la,onSwitchAccount:()=>S(!0),switchAccountDisplayKeys:ma,switchAccountAriaKeyShortcuts:ha,onAbout:()=>ne(!0),aboutDisplayKeys:fa,aboutAriaKeyShortcuts:pa,preferencesDisplayKeys:ua,preferencesAriaKeyShortcuts:da}),children:[i&&(0,Y.jsx)($e,{runtime:v}),u?(0,Y.jsx)($i,{children:(0,Y.jsxs)(`div`,{style:{padding:32,color:`var(--color-foreground, #334347)`},children:[(0,Y.jsx)(`h1`,{style:{marginTop:0},children:`HaloNav + Workspace`}),(0,Y.jsx)(`p`,{style:{maxWidth:640},children:`The rail's width tween resizes this Workspace on every frame. Toggle the chevron with the panel docked, floating, and collapsed to profile the combined cost.`}),d]})}):(0,Y.jsxs)(`main`,{style:{padding:32,color:`var(--color-foreground, #334347)`},children:[(0,Y.jsx)(`h1`,{style:{marginTop:0},children:`HaloNav`}),(0,Y.jsxs)(`p`,{style:{maxWidth:640},children:[`Partitioned rail with Halo Agentic AI and a Data Foundation menu. Desks, when configured, are the first row of the user menu. The chevron expands the list menu or collapses to the sidebar. Right-click the rail for`,` `,(0,Y.jsx)(`strong`,{children:`Toggle item labels`}),` — that only affects collapsed captions under the icons.`]}),d]})]}),(0,Y.jsx)(tt,{open:x,onOpenChange:S,onChange:b,selectedId:y?.id}),(0,Y.jsx)(wt,{open:ee,onOpenChange:w}),(0,Y.jsx)(yi,{open:te,onOpenChange:ne})]})]})})})}function ta(e){return aa(),(0,Y.jsx)(ea,{...e})}function na(e){return`data:image/svg+xml,${encodeURIComponent(D(e,{attributes:{xmlns:`http://www.w3.org/2000/svg`}}).html[0])}`}function ra({sample:e}){let[t,n]=(0,J.useState)(!0);return(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsxs)(`p`,{style:{maxWidth:640},children:[`A sample status.gocrisp.com `,e,` as production apps show it. The card matches the size, position, layout, and colours of the Statuspage embed. The live embed is an iframe that only Statuspage can fill, so this story uses a replica. Dismissing it in an app hides it in every app on the same domain until a new incident or maintenance is posted.`]}),(0,Y.jsx)(y,{onClick:()=>n(!0),disabled:t,children:`Show status notification`}),t&&(0,Y.jsx)(Vi,{...ja[e],onDismiss:()=>n(!1)})]})}function ia(){return(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(Ui,{}),(0,Y.jsxs)(`p`,{style:{maxWidth:640},children:[`This story loads the real Statuspage embed script, the one `,(0,Y.jsx)(`code`,{children:`mount`}),` adds in production, in a frame of its own. With no open incident, Statuspage shows its “Status embed installed correctly” placeholder and hides it again within about a minute. During a real incident the frame shows that incident instead. Needs network access to status.gocrisp.com.`]}),(0,Y.jsx)(y,{onClick:Hi,children:`Show live embed`})]})}var J,Y,aa,X,Z,Q,$,oa,sa,ca,la,ua,da,fa,pa,ma,ha,ga,_a,va,ya,ba,xa,Sa,Ca,wa,Ta,Ea,Da,Oa,ka,Aa,ja,Ma,Na,Pa,Fa,Ia,La,Ra,za,Ba,Va,Ha,Ua,Wa,Ga;function Ka(){return(Ka=t((()=>{_(),Vn(),Xt(),qt(),mr(),$r(),li(),oe(),me(),M(),O(),J=r(),Xe(),Di(),ft(),w(),Xi(),at(),bi(),et(),At(),Qe(),Ct(),Dt(),ht(),te(),ne(),Ti(),Et(),Y=n(),{useArgs:aa}=__STORYBOOK_MODULE_PREVIEW_API__,{expect:X,userEvent:Z,waitFor:Q,within:$}=__STORYBOOK_MODULE_TEST__,oa={name:`Allan Brown`,email:`allanbrown@acme.com`,given_name:`Allan`},sa=`HaloNav_preferences_storybook_v1`,ca=ot(ut),la=nt(ut),ua=ot(it),da=nt(it),fa=ot(rt),pa=nt(rt),ma=ot(ct),ha=nt(ct),ga=[{id:`80001`,name:`Acme Grocery`},{id:`80002`,name:`Bright Farms`},{id:`80003`,name:`Canyon Market`}],_a=[{id:`home`,label:`Home`,icon:le},{id:`protected`,label:`Protected`,icon:ie},{id:`sharable`,label:`Sharable entities`,icon:A},{id:`malloy`,label:`Malloy query`,icon:ae},{id:`desk`,label:`Desk`,icon:j}],va={title:`Common/HaloNav`,component:ea,render:ta,parameters:{layout:`fullscreen`},argTypes:{sidebarItems:{control:!1,table:{disable:!0}},deskGroups:{control:!1,table:{disable:!0}},extraContent:{control:!1,table:{disable:!0}},forceRailHeight:{control:!1,table:{disable:!0}}},args:{registerCommandPalette:!0,showItemLabels:!0,isExpanded:!0,hideDesks:!1}},ya={args:{usePreferenceLabels:!0,deskGroups:vt},parameters:{docs:{description:{story:`Categorized mocks, four desk groups, Data Foundation menu, Halo Agentic AI, search, and user menu. The header chevron expands the 216px list or collapses to the sidebar. Toggle item labels only changes captions in the collapsed sidebar.`}}}},ba=`Below the tablet stop (width < 64rem) the rail becomes a bottom bar: three items (Halo Agentic AI first by default), Search and Menu. Menu opens a panel from the left, over the page, with every section, the account view and the bottom bar picker (pencil). Switch the toolbar viewport to compare tablet, phone and desktop.`,xa={name:`Narrow: tablet`,globals:{viewport:{value:`tablet`,isRotated:!1}},args:{usePreferenceLabels:!0},parameters:{docs:{description:{story:ba}}}},Sa={name:`Narrow: phone`,globals:{viewport:{value:`mobile2`,isRotated:!1}},args:{usePreferenceLabels:!0},parameters:{docs:{description:{story:ba}}}},Ca={name:`Narrow: Menu open`,globals:{viewport:{value:`mobile2`,isRotated:!1}},args:{usePreferenceLabels:!0},play:async({canvasElement:e})=>{let t=$(e),n=$(e.ownerDocument.body);await Z.click(await t.findByRole(`button`,{name:`Menu`}));let r=await n.findByRole(`dialog`);await X($(r).getByRole(`heading`,{name:`Data Foundation`})).toBeVisible()}},wa={name:`Narrow: account view`,globals:{viewport:{value:`mobile2`,isRotated:!1}},args:{usePreferenceLabels:!0},play:async({canvasElement:e})=>{let t=$(e),n=$(e.ownerDocument.body);await Z.click(await t.findByRole(`button`,{name:`Menu`}));let r=await n.findByRole(`dialog`);await Z.click($(r).getByRole(`button`,{name:new RegExp(oa.name??``)})),await X($(r).getByRole(`heading`,{name:`Account`})).toBeVisible()}},Ta={name:`Narrow: bottom bar picker`,globals:{viewport:{value:`mobile2`,isRotated:!1}},args:{usePreferenceLabels:!0},play:async({canvasElement:e})=>{let t=$(e),n=$(e.ownerDocument.body);await Z.click(await t.findByRole(`button`,{name:`Menu`}));let r=await n.findByRole(`dialog`);await Z.click($(r).getByRole(`button`,{name:`Choose bottom bar items`})),await X($(r).getByRole(`heading`,{name:`Bottom bar`})).toBeVisible()}},Ea={name:`UNFI resources`,args:{sidebarItems:[...mt,{id:`resources`,name:`Resources`,category:`misc`,icon:na(pe),children:[{id:`docs`,name:`Knowledge base`,description:`Detailed articles to solve your queries.`,icon:na(k),href:`https://docs.gocrisp.com/docs/support/articles-UNFI-Insights-overview`,isExternal:!0},{id:`academy`,name:`Academy`,description:`Tutorials to master the product.`,icon:na(re),href:`https://academy.gocrisp.com/?access_code=insightsresources`,isExternal:!0},{id:`updates`,name:`Recent updates`,description:`Our latest features and improvements.`,icon:na(fe),href:`https://docs.gocrisp.com/docs/support/articles-UNFI-Insights-product-updates`,isExternal:!0}]},{id:`crisp`,name:`Crisp`,category:`misc`,icon:Ei,href:`https://gocrisp.com`,isExternal:!0}]}},Da={args:{sidebarItems:[...mt,{id:`dock:accounts`,name:`Manage accounts`,href:`/admin/accounts`,icon:dt[0].icon,isPlatformAdminMenuItem:!0},{id:`keel:jobs`,name:`Platform jobs`,href:`/admin/jobs`,icon:dt[1].icon,isPlatformAdminMenuItem:!0}]},play:async({canvasElement:e})=>{let t=$(e),n=$(e.ownerDocument.body),r=t.getByRole(`button`,{name:`Platform Admin`});await X(r).not.toHaveAttribute(`data-active`),await Z.click(r);let i=await n.findByRole(`menu`,{name:`Platform Admin`});await Q(()=>{X($(i).getByRole(`menuitem`,{name:`Manage accounts`})).toBeVisible(),X($(i).getByRole(`menuitem`,{name:`Platform jobs`})).toBeVisible()}),await Z.click(r),await Q(()=>X(n.queryByRole(`menu`,{name:`Platform Admin`})).toBeNull()),await X(r).not.toHaveAttribute(`data-active`),r.blur()}},Oa={args:Da.args,play:async({canvasElement:e})=>{let t=$(e),n=$(e.ownerDocument.body),r=t.getByRole(`button`,{name:`Platform Admin`});r.focus(),await Z.keyboard(`{ArrowDown}`);let i=await n.findByRole(`menuitem`,{name:`Manage accounts`}),a=n.getByRole(`menuitem`,{name:`Platform jobs`});await Q(()=>X(i).toHaveFocus()),await Z.keyboard(`{ArrowDown}`),await X(a).toHaveFocus(),await Z.keyboard(`{Home}`),await X(i).toHaveFocus(),await Z.keyboard(`{End}`),await X(a).toHaveFocus(),await Z.keyboard(`{Escape}`),await Q(()=>X(r).toHaveFocus()),await Q(()=>X(n.queryByRole(`menu`,{name:`Platform Admin`})).toBeNull()),await Z.keyboard(`{ArrowUp}`),await Q(()=>X(n.getByRole(`menuitem`,{name:`Platform jobs`})).toHaveFocus()),await Z.tab(),await Q(()=>X(n.queryByRole(`menu`,{name:`Platform Admin`})).toBeNull()),await X(t.getByRole(`button`,{name:`Allan Brown`})).toHaveFocus(),await X(r).not.toHaveAttribute(`data-active`)}},ka={args:{...Da.args,isExpanded:!1,forceRailHeight:450},play:async({canvasElement:e})=>{let t=$(e),n=t.getByRole(`complementary`,{name:`Application navigation`}),r=t.getByRole(`button`,{name:`Account`});await Q(()=>X(n.scrollHeight).toBeGreaterThan(n.clientHeight)),r.focus(),await Q(()=>{let e=n.getBoundingClientRect(),t=r.getBoundingClientRect();X(t.top).toBeGreaterThanOrEqual(e.top),X(t.bottom).toBeLessThanOrEqual(e.bottom)}),await Z.click(r);let i=$(e.ownerDocument.body);await X(await i.findByRole(`menu`,{name:/^Account(?: menu)?$/})).toBeVisible(),await Z.keyboard(`{Escape}`),t.getByRole(`button`,{name:`Platform Admin`}).focus(),await Z.keyboard(`{ArrowDown}`),await Q(()=>X(i.getByRole(`menuitem`,{name:`Manage accounts`})).toHaveFocus()),await Z.keyboard(`{Escape}`)}},Aa={name:`With Workspace`,args:{withWorkspace:!0,usePreferenceLabels:!0},parameters:{docs:{description:{story:'The rail with a keel-shaped cabbage Workspace under it: `contentWidth={maxWidth("s")}`, a docked left panel, and a toolbar combo labelled Keel. Collapsing the panel shows the expand icon beside the Keel menu button. This is the composition every remote ships, and the target for profiling the expand / collapse tween.'}}}},ja={incident:{title:`Degraded performance loading Dock dashboards`,context:`Last updated 4 minutes ago`},maintenance:{title:`Scheduled maintenance: data pipeline upgrade`,context:`Last updated 1 hour ago`}},Ma={name:`Status notification: incident`,args:{withWorkspace:!0,usePreferenceLabels:!0,extraContent:(0,Y.jsx)(ra,{sample:`incident`})},parameters:{docs:{description:{story:"HaloNav and a Workspace with a sample status.gocrisp.com incident in the bottom-left corner, where `mount` shows it in production. The card replicates the Statuspage embed frame. See `statusNotifications` in docs/federation.md."}}},play:async({canvasElement:e})=>{let t=$(e.ownerDocument.body),n=t.getByRole(`complementary`,{name:`Status notification`});await X(n).toHaveTextContent(ja.incident.title),await Z.click($(n).getByRole(`button`,{name:`Dismiss`})),await Q(()=>X(t.queryByRole(`complementary`,{name:`Status notification`})).toBeNull()),await Z.click(t.getByRole(`button`,{name:`Show status notification`})),await X(t.getByRole(`complementary`,{name:`Status notification`})).toBeVisible()}},Na={name:`Status notification: maintenance`,args:{withWorkspace:!0,usePreferenceLabels:!0,extraContent:(0,Y.jsx)(ra,{sample:`maintenance`})},parameters:{docs:{description:{story:`The same replica with a sample scheduled maintenance. Statuspage uses one colour for every event on this page.`}}}},Pa={name:`Status notification: live embed`,args:{withWorkspace:!0,usePreferenceLabels:!0,extraContent:(0,Y.jsx)(ia,{})},parameters:{docs:{description:{story:"HaloNav and a Workspace with the real status.gocrisp.com embed. The script runs in an iframe placed where the embed draws its frame, so leaving the story removes the script, its listeners, and any download still in flight. The empty placeholder is forced on screen through the `statusEmbedTest` hook. A real incident shows itself, and closing it is left alone."}}}},Fa={name:`Expand collapse regression`,args:{isExpanded:!0,showItemLabels:!0,usePreferenceLabels:!1,withWorkspace:!0},play:async({canvasElement:e})=>{let t=$(e),n=t.getByTestId(`halo-nav-rail`);await Q(()=>X(n.dataset.motion).toBe(`ready`));for(let r of[!1,!0,!1,!0]){await Z.click(t.getByRole(`button`,{name:r?`Expand sidebar`:`Collapse sidebar`})),await Q(()=>{X(n.dataset.motion).toBe(`ready`),X(n.dataset.layout).toBeUndefined(),X(n.getBoundingClientRect().width).toBe(r?216:80)});let i=r?`row`:`column`,a=e.ownerDocument.defaultView,o=n.querySelectorAll(`.${Tt.railButton}`);await X(o.length).toBeGreaterThan(0);for(let e of o)await X(a.getComputedStyle(e).flexDirection).toBe(i);let s=n.querySelector(`.${Tt.header}`);await X(a.getComputedStyle(s).flexDirection).toBe(i)}}},Ia={name:`Collapsed sidebar`,args:{isExpanded:!1,showItemLabels:!0},parameters:{docs:{description:{story:`~80px sidebar with captions under the icons. Toggle item labels from the context menu to switch to icon-only tooltips.`}}}},La={name:`Item labels off`,args:{isExpanded:!1,showItemLabels:!1},parameters:{docs:{description:{story:`Collapsed icon-only sidebar. Captions are omitted; hover a control for a tooltip. Expand still opens the 216px list.`}}}},Ra={name:`With overspill`,args:{sidebarItems:gt,forceRailHeight:640,isExpanded:!0,showItemLabels:!0},parameters:{docs:{description:{story:`Overspill applies only to main items. Halo Agentic AI stays fully visible.`}}}},za={args:{...Ra.args,sidebarItems:[...gt,{id:`help`,name:`Help`,href:`/help`,description:`Find answers to product questions.`}]},play:async({canvasElement:e})=>{let t=$(e.ownerDocument.body),n=await $(e).findByRole(`button`,{name:/^More \(\d+\)$/});await Z.click(n);let r=await t.findByText(`Find answers to product questions.`),i=t.getByRole(`menu`);await Q(()=>{X(r).toBeVisible();let{left:t,right:n}=i.getBoundingClientRect();X(t).toBeGreaterThanOrEqual(0),X(n).toBeLessThanOrEqual(e.ownerDocument.documentElement.clientWidth)})}},Ba={args:{deskGroups:vt}},Va={args:{deskGroups:pt}},Ha={name:`Without desks getter`,args:{hideDesks:!0}},Ua={name:`Missing category sections`,args:{sidebarItems:mt.filter(e=>e.category!==C.home&&e.category!==C.aiStudio&&e.category!==C.dataFoundation),hideDesks:!0,registerCommandPalette:!1},parameters:{docs:{description:{story:`Empty home, Halo Agentic AI, and Data Foundation blocks are omitted.`}}}},Wa={parameters:{docs:{story:{inline:!1}}},args:{brand:`unfi`,isExpanded:!0,usePreferenceLabels:!1,initialActive:mt[0].id},argTypes:{brand:{options:[`crisp`,`unfi`,`chex`,`dot`],control:{type:`select`,labels:{crisp:`Crisp (no brand)`,unfi:`UNFI`,chex:`Chex`,dot:`Dot`}}}},render:function(e){return(0,J.useLayoutEffect)(()=>{let t=qe(document.documentElement.dataset.brand);return Je(qe(e.brand)),()=>Je(t)},[e.brand]),(0,Y.jsx)(ea,{...e})}},Ga=[`Overview`,`NarrowTablet`,`NarrowPhone`,`NarrowMenu`,`NarrowAccount`,`NarrowBarPicker`,`Resources`,`PlatformAdmin`,`PlatformAdminKeyboard`,`PlatformAdminShortRail`,`WithWorkspace`,`StatusNotificationIncident`,`StatusNotificationMaintenance`,`StatusNotificationLive`,`ExpandCollapseRegression`,`Collapsed`,`ItemLabelsOff`,`WithOverspill`,`WithOverspillDescriptions`,`MultiGroupDesks`,`SingleGroupDesks`,`WithoutDesksGetter`,`MissingCategorySections`,`BrandPreview`],ya.parameters={...ya.parameters,docs:{...ya.parameters?.docs,source:{originalSource:`{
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
}`,...ya.parameters?.docs?.source}}},xa.parameters={...xa.parameters,docs:{...xa.parameters?.docs,source:{originalSource:`{
  name: 'Narrow: tablet',
  globals: {
    viewport: {
      value: 'tablet',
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
}`,...xa.parameters?.docs?.source}}},Sa.parameters={...Sa.parameters,docs:{...Sa.parameters?.docs,source:{originalSource:`{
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
}`,...Sa.parameters?.docs?.source}}},Ca.parameters={...Ca.parameters,docs:{...Ca.parameters?.docs,source:{originalSource:`{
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
}`,...Ca.parameters?.docs?.source}}},wa.parameters={...wa.parameters,docs:{...wa.parameters?.docs,source:{originalSource:`{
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
}`,...wa.parameters?.docs?.source}}},Ta.parameters={...Ta.parameters,docs:{...Ta.parameters?.docs,source:{originalSource:`{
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
}`,...Ta.parameters?.docs?.source}}},Ea.parameters={...Ea.parameters,docs:{...Ea.parameters?.docs,source:{originalSource:`{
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
}`,...Ea.parameters?.docs?.source}}},Da.parameters={...Da.parameters,docs:{...Da.parameters?.docs,source:{originalSource:`{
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
}`,...Da.parameters?.docs?.source}}},Oa.parameters={...Oa.parameters,docs:{...Oa.parameters?.docs,source:{originalSource:`{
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
}`,...Oa.parameters?.docs?.source}}},ka.parameters={...ka.parameters,docs:{...ka.parameters?.docs,source:{originalSource:`{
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
}`,...ka.parameters?.docs?.source}}},Aa.parameters={...Aa.parameters,docs:{...Aa.parameters?.docs,source:{originalSource:`{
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
}`,...Aa.parameters?.docs?.source}}},Ma.parameters={...Ma.parameters,docs:{...Ma.parameters?.docs,source:{originalSource:`{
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
}`,...Ma.parameters?.docs?.source}}},Na.parameters={...Na.parameters,docs:{...Na.parameters?.docs,source:{originalSource:`{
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
}`,...Na.parameters?.docs?.source}}},Pa.parameters={...Pa.parameters,docs:{...Pa.parameters?.docs,source:{originalSource:`{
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
}`,...Pa.parameters?.docs?.source}}},Fa.parameters={...Fa.parameters,docs:{...Fa.parameters?.docs,source:{originalSource:`{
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
}`,...Fa.parameters?.docs?.source}}},Ia.parameters={...Ia.parameters,docs:{...Ia.parameters?.docs,source:{originalSource:`{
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
}`,...Ia.parameters?.docs?.source}}},La.parameters={...La.parameters,docs:{...La.parameters?.docs,source:{originalSource:`{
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
}`,...La.parameters?.docs?.source}}},Ra.parameters={...Ra.parameters,docs:{...Ra.parameters?.docs,source:{originalSource:`{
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
}`,...Ra.parameters?.docs?.source}}},za.parameters={...za.parameters,docs:{...za.parameters?.docs,source:{originalSource:`{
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
}`,...za.parameters?.docs?.source}}},Ba.parameters={...Ba.parameters,docs:{...Ba.parameters?.docs,source:{originalSource:`{
  args: {
    deskGroups: MOCK_DESK_GROUPS
  }
}`,...Ba.parameters?.docs?.source}}},Va.parameters={...Va.parameters,docs:{...Va.parameters?.docs,source:{originalSource:`{
  args: {
    deskGroups: MOCK_SINGLE_DESK_GROUP
  }
}`,...Va.parameters?.docs?.source}}},Ha.parameters={...Ha.parameters,docs:{...Ha.parameters?.docs,source:{originalSource:`{
  name: 'Without desks getter',
  args: {
    hideDesks: true
  }
}`,...Ha.parameters?.docs?.source}}},Ua.parameters={...Ua.parameters,docs:{...Ua.parameters?.docs,source:{originalSource:`{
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
}`,...Ua.parameters?.docs?.source}}},Wa.parameters={...Wa.parameters,docs:{...Wa.parameters?.docs,source:{originalSource:`{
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
}`,...Wa.parameters?.docs?.source}}}})))()}Ka();export{Wa as BrandPreview,Ia as Collapsed,Fa as ExpandCollapseRegression,La as ItemLabelsOff,Ua as MissingCategorySections,Ba as MultiGroupDesks,wa as NarrowAccount,Ta as NarrowBarPicker,Ca as NarrowMenu,Sa as NarrowPhone,xa as NarrowTablet,ya as Overview,Da as PlatformAdmin,Oa as PlatformAdminKeyboard,ka as PlatformAdminShortRail,Ea as Resources,Va as SingleGroupDesks,Ma as StatusNotificationIncident,Pa as StatusNotificationLive,Na as StatusNotificationMaintenance,Ra as WithOverspill,za as WithOverspillDescriptions,Aa as WithWorkspace,Ha as WithoutDesksGetter,Ga as __namedExportsOrder,va as default};