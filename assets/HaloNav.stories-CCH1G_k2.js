import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{n,x as r}from"./iframe-BAMHgfn5.js";import{C as i,_ as a,b as o,c as s,i as c,n as l,r as u,t as d}from"./utils-Cje42UWI.js";import{a as f,d as p,f as m,i as h,p as g,r as _,s as v,t as y,u as b}from"./button-DJD6fG-v.js";import{n as x,t as S}from"./useSharedResizeObserver-DIOvMuau.js";import{a as C,c as ee,l as w,n as te,o as ne,t as T}from"./HaloNav-CdLrJ4Gb.js";import{C as E,Ct as re,M as D,St as O,W as k,Y as ie,_ as ae,bt as oe,ot as A,p as j,wt as M,xt as N,y as P,yt as se,z as ce}from"./useTimeout-ZoVM_oWh.js";import{t as le}from"./react-dom-DWsCEfqL.js";import{d as ue,l as de,n as fe,p as pe}from"./custom-Da_l7VTs-CWtDo7E2.js";import{n as F,t as me}from"./useComposedRefs-DRRXe2H6.js";import{n as he,t as ge}from"./observe-item-popup-Dl7kP-1T.js";import{b as _e,g as ve,i as ye,n as be,r as xe,t as Se}from"./item-options-CtTK4w71.js";import{a as Ce,i as we,n as Te,t as Ee}from"./tooltip-DSd_t6Xf.js";import{f as De,g as Oe}from"./usePositioner-DfWT0qBu.js";import{a as ke,h as Ae,l as je,m as Me,p as Ne,s as Pe,t as Fe,u as Ie}from"./dialog-Du9gHPsL.js";import{a as Le,i as Re,n as ze,r as Be,t as Ve}from"./toolbar-BwcMc9Kn.js";import{n as He,t as Ue}from"./button-group-B8UaImSG.js";import{n as We,t as Ge}from"./useMessages-d6cn9k86.js";import{a as Ke,t as qe}from"./resolution-BJc8h-3W.js";import{s as Je}from"./useStoredValue-DUHpxFx_.js";import{i as Ye,r as Xe}from"./useAccountHistory-CqZKMV6i.js";import{n as Ze,t as Qe}from"./CommandPalette-CJbsfkGm.js";import{n as $e,t as et}from"./AccountSwitch-DIZ9pycM.js";import{b as tt,c as nt,d as rt,f as it,g as at,h as ot,l as st,m as ct,u as lt}from"./keys-5DX6EKDS.js";import{a as ut,c as dt,i as ft,n as pt,o as mt,r as ht,s as gt,t as _t}from"./haloNavMocks-C2j33S5G.js";import{n as vt,t as yt}from"./LocalizedDialogContent-BGkCgyKX.js";import{g as bt,h as xt}from"./usePaletteNavigation-B-YJKDn4.js";import{n as St,t as Ct}from"./KeyboardShortcutsDialog-B6Kl5R8h.js";import{c as wt,l as Tt}from"./NavEntry-D9GnvHts.js";import{n as Et,t as Dt}from"./UserMenuBase-CikHFvZO.js";import{n as Ot,t as kt}from"./usePaletteFixture-BTcgJOsS.js";function At({className:e,action:t,children:n,...r}){return(0,jt.jsxs)(`div`,{"data-slot":`menu-header`,className:d(`flex min-h-2xl items-center justify-between gap-xs`,e),...r,children:[(0,jt.jsx)(`span`,{"data-slot":`menu-header-title`,className:`text-paragraph-md text-foreground min-w-0 truncate font-semibold`,children:n}),t]})}var jt;function Mt(){return(Mt=t((()=>{r(),l(),jt=n()})))()}var Nt,I;function Pt(){return(Pt=t((()=>{Nt=e(r(),1),I=typeof window>`u`?Nt.useEffect:Nt.useLayoutEffect})))()}function Ft({icon:e,label:t,value:n,caret:r,variant:i=`outline`,size:a=`sm`,className:o,...s}){let c=n!=null&&n!==!1;return(0,It.jsx)(y,{variant:i,size:a,iconPrimary:e,iconSecondary:r??c?(0,It.jsx)(N,{icon:P,"aria-hidden":`true`,"data-slot":`picker-button-caret`,className:d(`text-foreground-muted transition-transform duration-150 motion-reduce:transition-none`,`group-aria-expanded/button:rotate-180`,`group-aria-pressed/button:rotate-180`,`group-data-popup-open/button:rotate-180`)}):void 0,className:d(`max-w-full aria-pressed:text-foreground-hover`,i===`outline`||i===`secondary`?Lt[i]:void 0,o),...s,"data-picker-button":``,children:(0,It.jsxs)(`span`,{className:`gap-2xs inline-flex min-w-0 items-center`,children:[(0,It.jsx)(`span`,{"data-slot":`picker-button-label`,className:`truncate`,children:t}),c?(0,It.jsx)(`span`,{"data-slot":`picker-button-value`,className:`text-foreground-accent max-w-[var(--picker-button-value-max-width,11.25rem)] truncate`,children:n}):null]})})}var It,Lt;function Rt(){return(Rt=t((()=>{O(),r(),_(),l(),oe(),It=n(),Lt={outline:`[&[aria-pressed=true]>[data-slot=button-shell]]:bg-button-secondary`,secondary:`[&[aria-pressed=true]>[data-slot=button-shell]]:bg-button-secondary-hover`}})))()}function zt(e,t){let n=t?.trim();if(!n)return e;let r=n.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`);return e.split(RegExp(`(${r})`,`ig`)).map((e,t)=>e.toLowerCase()===n.toLowerCase()?(0,Ht.jsx)(`mark`,{"data-slot":`menu-item-highlight`,className:`bg-accent-subtlest text-foreground rounded-sm px-px`,children:e},t):(0,Ht.jsx)(Vt.Fragment,{children:e},t))}function Bt(e,t){return typeof e==`string`?zt(e,t):e}var Vt,Ht;function Ut(){return(Ut=t((()=>{Vt=e(r(),1),Ht=n(),_e()})))()}function Wt({className:e,icon:t,overline:n,label:r,meta:i,sublabel:a,active:o,highlightSearch:s,options:c,optionsLabel:l=`Options`,variant:u,...p}){let h=v()??!1,g=c!=null,_=i!=null&&n!=null,y=i!=null&&n==null,b=i==null?null:(0,L.jsx)(`span`,{"data-slot":`menu-item-meta`,className:`text-paragraph-xs text-muted-foreground shrink-0 font-normal`,children:i}),x=(0,L.jsxs)(m,{"data-slot":`menu-item`,"data-active":o||void 0,"data-variant":u,className:d(`cabbage-menu-item`,Gt(),e),...p,children:[(0,L.jsx)(f.span,{"aria-hidden":!0,"data-slot":`menu-item-background`,className:d(`pointer-events-none absolute inset-0 -z-10 rounded-md`,`bg-(--menu-item-active-bg) border border-(--menu-item-active-border)`),initial:!1,animate:{opacity:+!!o,scale:o?1:.95},transition:h?{duration:0}:ve}),(0,L.jsxs)(`span`,{"data-slot":`menu-item-body`,className:d(`flex w-full flex-col`,g&&ye.body),children:[(0,L.jsxs)(`span`,{"data-slot":`menu-item-main`,className:`flex w-full items-center gap-2`,children:[t!=null&&(0,L.jsx)(`span`,{"data-slot":`menu-item-icon`,className:d(`flex shrink-0 items-center justify-center text-foreground-subtle`,`group-data-[active]/menu-item:text-foreground-selected`),children:t}),(0,L.jsxs)(`span`,{"data-slot":`menu-item-content`,className:`flex min-w-0 flex-1 flex-col`,children:[n!=null&&(0,L.jsxs)(`span`,{className:`flex min-w-0 items-center gap-2`,children:[(0,L.jsx)(`span`,{"data-slot":`menu-item-overline`,className:d(`min-w-0 flex-1 truncate text-paragraph-xs font-normal text-foreground-subtle`,`group-data-[active]/menu-item:text-foreground-selected`),children:Bt(n,s)}),_?b:null]}),(0,L.jsxs)(`span`,{className:`flex min-w-0 items-center gap-2`,children:[(0,L.jsx)(`span`,{"data-slot":`menu-item-label`,className:`min-w-0 flex-1 truncate`,children:zt(r,s)}),y?b:null]})]})]}),a!=null&&(0,L.jsx)(`span`,{"data-slot":`menu-item-sublabel`,className:d(`mt-3xs text-paragraph-xs font-normal text-muted-foreground`,`group-data-[active]/menu-item:text-foreground-selected/80`,t!=null&&`ml-[calc(var(--icon-size)+0.5rem)]`,typeof a==`string`&&`truncate`),children:Bt(a,s)})]})]});return g?(0,L.jsxs)(`div`,{ref:he,"data-slot":`menu-item-row`,"data-variant":u,className:d(ye.row,`group/menu-item-row relative isolate flex w-full items-center`),children:[x,(0,L.jsx)(Se,{prefix:`menu-item`,label:l,children:c})]}):x}var L,Gt;function Kt(){return(Kt=t((()=>{g(),p(),h(),r(),s(),l(),be(),_e(),ge(),Ut(),xe(),L=n(),Gt=b(d(`group/menu-item relative isolate flex w-full min-h-2xl flex-col rounded-md px-xs py-1.5`,`bg-(--menu-item-idle-bg)`,`text-left text-paragraph-sm font-normal text-foreground`,`cursor-pointer outline-none select-none`,`transition-colors duration-100`,`data-active:text-foreground-selected`,`[--icon-size:var(--icon-size-sm)]`,c,u,a))})))()}function qt({className:e,...t}){return(0,Jt.jsx)(`nav`,{"data-slot":`menu`,className:d(`flex w-full flex-col gap-px`,`has-[>[data-slot=menu-item-group]]:gap-xs`,e),...t})}var Jt;function Yt(){return(Yt=t((()=>{r(),l(),_e(),Mt(),Kt(),Jt=n()})))()}function Xt(e){return e.controlledMode??e.internalMode}function Zt(e){return e.selectedTriggerId===null?e.menuTriggers.values().next().value??null:e.menuTriggers.get(e.selectedTriggerId)??null}function Qt(e){let t=new Map,n=[];for(let r of e){let e=t.get(r.side)??0;t.set(r.side,e+1),(n[e]??=[]).push(r)}return n}function $t(e,t){if(t==null)return{compact:!1,budget:1/0,dockable:new Set(e.map(e=>e.id)),docked:new Set(e.filter(e=>Xt(e)===B.Inline).map(e=>e.id)),rendered:new Map,constrained:new Set};let n=t.rootWidth-t.minMainWidth,r=t.compactBelow!==void 0&&t.rootWidth<t.compactBelow,i=new Set,a=[],o=0;for(let s of r?[]:Qt(e)){let e=s.map(e=>t.resolveLength(e.minWidth,0)),r=e.reduce((e,t)=>e+t,0);if(o+r>n)break;o+=r;for(let[n,r]of s.entries()){if(i.add(r.id),Xt(r)!==B.Inline)continue;let o=e[n],s=r.width===r.minWidth?o:t.resolveLength(r.width,0);a.push({config:r,min:o,width:Math.max(o,s),belowMin:s<o})}}let s=r||e.length>0&&i.size===0,c=a.reduce((e,t)=>e+t.min,0),l=a.reduce((e,t)=>e+t.width,0),u=new Set(a.map(e=>e.config.id)),d=new Map,f=new Set,p=l===c?0:(n-c)/(l-c);for(let e of a)l<=n?(d.set(e.config.id,e.width),e.belowMin&&f.add(e.config.id)):(d.set(e.config.id,Math.floor(e.min+(e.width-e.min)*p)),f.add(e.config.id));return{compact:s,budget:n,dockable:i,docked:u,rendered:d,constrained:f}}function en(e,t){return e===z.Right?t.reverse():t}function tn(e){switch(e){case B.Inline:case B.Floating:return B.Floating;case B.Collapsed:return B.Collapsed}}function nn(e){return`--workspace-sidebar-w-${e}`}function rn(e){let t=nn(e);if(!(vn.has(t)||typeof CSS>`u`||typeof CSS.registerProperty!=`function`)){try{CSS.registerProperty({name:t,syntax:`*`,inherits:!1})}catch{}vn.add(t)}}function an(e){switch(e.length){case 0:return`0px`;case 1:return e[0];default:return`calc(${e.join(` + `)})`}}function on(e){return typeof window>`u`||typeof window.matchMedia!=`function`?e:window.matchMedia(`(prefers-reduced-motion: reduce)`).matches?yn:e}function sn(e,t){return e.id===t.id&&e.side===t.side&&e.title===t.title&&e.triggerTooltip===t.triggerTooltip&&e.floatingMenuTriggerId===t.floatingMenuTriggerId&&e.floatingMenuLabel===t.floatingMenuLabel&&e.panelId===t.panelId&&e.mode===t.mode&&e.renderedMode===t.renderedMode&&e.hidden===t.hidden&&e.width===t.width&&e.renderedWidth===t.renderedWidth&&e.dockable===t.dockable&&e.offset===t.offset&&e.atEdge===t.atEdge&&e.depth===t.depth}function cn(e,t,n){let r=e.get(t);return r??(r=new Set,e.set(t,r)),r.add(n),()=>{r.delete(n),r.size===0&&e.delete(t)}}function ln(e=mn.Replace){let t=new Map,n,r=new Map,i=new Map,a={left:new Set,right:new Set},o={left:gn,right:gn},s={left:_n,right:_n},c=new Map,l=new Map,u=new Set,d,f=$t([],void 0),p=!1,m=e,h=[],g=0,_=0,v=0,y=new Map,b;function x(e){return f.dockable.has(e.id)}function S(e){return p||!f.docked.has(e.id)&&Xt(e)===B.Inline}function C(e){let t=Xt(e);switch(!0){case!S(e):return t;case e.floatOnlyMode!==void 0:return e.floatOnlyMode;case t===B.Inline:return B.Collapsed;default:return t}}function ee(e){return y.get(e.id)??C(e)}function w(e){e.hideTimer!==void 0&&(clearTimeout(e.hideTimer),e.hideTimer=void 0)}function te(e){e.hidden||e.hideTimer!==void 0||(typeof window>`u`?e.hidden=!0:e.hideTimer=setTimeout(()=>{e.hideTimer=void 0,e.hidden=!0,A(e.side)},on(T().out)))}function ne(e){w(e),e.hidden=!1}function T(){return d?.durations??hn}function E(e){typeof requestAnimationFrame==`function`&&(y.has(e.id)||y.set(e.id,r.get(e.id)?.renderedMode??ee(e)),ne(e),b===void 0&&(b=requestAnimationFrame(()=>{b=requestAnimationFrame(re)})))}function re(){b=void 0,y.size!==0&&(y.clear(),A(z.Left),A(z.Right))}function D(e,t){let n=(e.order??0)-(t.order??0);if(n!==0)return n;if(e.element!=null&&t.element!=null&&e.element!==t.element){let n=e.element.compareDocumentPosition(t.element);if((n&Node.DOCUMENT_POSITION_FOLLOWING)!==0)return-1;if((n&Node.DOCUMENT_POSITION_PRECEDING)!==0)return 1}return e.seq-t.seq}function O(e){if(e!=null)for(let t of e)t()}function k(){if(!n){n={left:[],right:[]};for(let e of t.values())n[e.side].push(e);n.left.sort(D),n.right.sort(D).reverse()}return n}function ie(e){let n=p;if(f=$t(e,d),p=f.compact,p&&!n){let e=[...t.values()].filter(e=>C(e)===B.Floating).sort((e,t)=>t.openedAt-e.openedAt);for(let t of e.slice(1))t.floatOnlyMode=B.Collapsed}for(let e of t.values())S(e)||(e.floatOnlyMode=void 0);return p!==n}function ae(e){if(f.constrained.has(e.id)||/[%()]/.test(e.width)){let t=f.rendered.get(e.id);if(t!==void 0)return`${t}px`}return e.width}function oe(e){return`var(${nn(e.widthSlot)}, ${ae(e)})`}function A(e,t=k()[e]){let n=[],c=[],l=[],u=[];for(let e of t){let t=C(e),i=y.get(e.id)??t,a=an(u),o=u.length;i===B.Inline&&u.push(oe(e));let s=r.get(e.id);i===B.Collapsed?s==null||s.renderedMode===B.Floating?(w(e),e.hidden=!0):te(e):ne(e),s?.mode===B.Floating&&t!==s.mode&&(e.selectedTriggerId=null);let d={id:e.id,side:e.side,title:e.title,triggerTooltip:e.triggerTooltip,floatingMenuLabel:e.floatingMenuLabel,floatingMenuTriggerId:t===B.Floating?Zt(e)?.id:void 0,panelId:e.panelId,mode:t,renderedMode:i,hidden:e.hidden,width:e.width,renderedWidth:ae(e),dockable:x(e),offset:a,atEdge:o===0,depth:o};c.push(e.id),s!=null&&sn(s,d)?n.push(s):(r.set(e.id,d),n.push(d),l.push(e.id))}let d=en(e,n),f=o[e],p=f.length!==d.length||d.some((e,t)=>f[t]!==e);p&&(o[e]=d);let m=en(e,c),h=s[e],g=h.length!==m.length||m.some((e,t)=>h[t]!==e);g&&(s[e]=m);for(let e of l)O(i.get(e));(p||g)&&O(a[e])}function j(e){let{left:t,right:n}=k(),r=ie([...t,...n]);if(e)for(let t of P(e))N(t,B.Collapsed);A(z.Left,t),A(z.Right,n),r&&O(u)}function M(e){let t=r.get(e.id);if(t?.mode!==B.Floating)return;let n={...t,floatingMenuTriggerId:Zt(e)?.id};r.set(e.id,n),o[e.side]=o[e.side].map(e=>e===t?n:e),O(i.get(e.id)),O(a[e.side])}function N(e,t){t!==B.Collapsed&&(e.openedAt=v++),S(e)?e.floatOnlyMode=tn(t):(e.controlledMode===void 0&&(e.internalMode=t),e.onModeChange?.(t))}function P(e){return!p&&m===mn.SideBySide?[]:[...t.values()].filter(t=>t!==e&&(p||t.side===e.side)&&C(t)===B.Floating)}function se(e,t){A(e.side);let n=t.find(t=>t.side!==e.side)?.side;n&&A(n)}function ce(e,n,r=null){let i=t.get(e);if(i==null)return;let a=x(i)?n:tn(n),o=C(i),s=Zt(i);if(a===B.Floating&&(r||o!==a)&&(i.selectedTriggerId=r?.id??null),o===a){a===B.Floating&&s!==Zt(i)&&M(i);return}if(i.controlledMode!==void 0&&!S(i)){i.onModeChange?.(a);return}let c=a===B.Floating?P(i):[];a===B.Inline&&i.hidden&&E(i),a===B.Floating&&y.delete(e);for(let e of c)N(e,B.Collapsed);N(i,a),o===B.Inline||a===B.Inline?j():se(i,c)}function le(e,n){let r=t.get(e);r!=null&&ce(e,C(r)===n?B.Collapsed:n)}return{getWidthVariable(e){let n=t.get(e);return n&&nn(n.widthSlot)},register(e){let r=t.get(e.id)?.widthSlot??h.pop()??g++;rn(r);let i={widthSlot:r,id:e.id,side:e.side,title:e.title,triggerTooltip:e.triggerTooltip,floatingMenuLabel:e.floatingMenuLabel,panelId:e.panelId,menuTriggers:new Map,selectedTriggerId:null,order:e.order,seq:_++,element:e.element,width:e.width,widthProp:e.width,minWidth:e.minWidth??e.width,internalMode:e.mode??e.defaultMode,controlledMode:e.mode,floatOnlyMode:void 0,openedAt:v++,hidden:!1,hideTimer:void 0,onModeChange:e.onModeChange,onWidthChange:e.onWidthChange};t.set(i.id,i),n=void 0,j(Xt(i)===B.Floating?i:void 0)},sync(e){let r=t.get(e.id);if(r==null)return;let i=Xt(r)===B.Inline,a=e.minWidth??e.width,o=r.side!==e.side,s=o||r.order!==e.order||r.element!==e.element;s&&(n=void 0);let c=s||r.minWidth!==a||r.widthProp!==e.width;r.side=e.side,r.title=e.title,r.triggerTooltip=e.triggerTooltip,r.floatingMenuLabel=e.floatingMenuLabel,r.panelId=e.panelId,r.order=e.order,r.element=e.element,r.minWidth=a;let l=e.mode!==r.controlledMode;l&&(r.floatOnlyMode=void 0,e.mode!=null&&e.mode!==B.Collapsed&&(r.openedAt=v++)),r.controlledMode=e.mode,r.onModeChange=e.onModeChange,r.onWidthChange=e.onWidthChange,e.width!==r.widthProp&&(r.widthProp=e.width,r.width=e.width);let u=C(r),d=(l||o)&&u===B.Floating?P(r):[];l&&r.hidden&&Xt(r)===B.Inline&&x(r)&&E(r),l&&u===B.Floating&&y.delete(r.id);for(let e of d)N(e,B.Collapsed);c||i!==(Xt(r)===B.Inline)?j():se(r,d)},unregister(e){let a=t.get(e);a!=null&&(w(a),y.delete(e),h.push(a.widthSlot),t.delete(e),n=void 0,r.delete(e),j(),O(i.get(e)))},syncDocumentOrder(){for(let e of[s.left,s.right])for(let r=1;r<e.length;r++)if(D(t.get(e[r-1]),t.get(e[r]))>0){n=void 0,j();return}},subscribeSidebar(e,t){return cn(i,e,t)},subscribeSide(e,t){return a[e].add(t),()=>{a[e].delete(t)}},getSidebar(e){return r.get(e)},getSide(e){return o[e]},getSideIds(e){return s[e]},setLayout(e){d=e,j()},resolveLength(e,t){return d?.resolveLength(e,t)},getDurations:T,subscribeCompact(e){return u.add(e),()=>{u.delete(e)}},getCompact(){return p},getDockRoom(e){let t=f.budget;for(let[n,r]of f.rendered)n!==e&&(t-=r);return t},setFloatingBehavior(e){m=e},getMenuTrigger(e){let n=t.get(e);return n?Zt(n):null},registerMenuTrigger(e,n){let r=t.get(e);if(!r)return()=>{};let i=n.id,a=Zt(r);return r.menuTriggers.set(i,n),a!==Zt(r)&&M(r),()=>{if(r.menuTriggers.get(i)!==n)return;let a=Zt(r)===n;if(r.menuTriggers.delete(i),!a)return;let o=C(r)===B.Floating;(o||r.selectedTriggerId===i)&&(r.selectedTriggerId=i,queueMicrotask(()=>{t.get(e)!==r||r.menuTriggers.has(i)||r.selectedTriggerId!==i||(r.selectedTriggerId=null,o&&C(r)===B.Floating&&(ce(e,B.Collapsed),C(r)===B.Floating&&M(r)))}))}},toggleFloatingMenu(e,n){let r=t.get(e);r&&(Zt(r)===n&&C(r)===B.Floating?ce(e,B.Collapsed):ce(e,B.Floating,n))},setMode(e,t){ce(e,t)},toggleInline(e){let n=t.get(e);n!=null&&le(e,x(n)?B.Inline:B.Floating)},toggleFloating(e){le(e,B.Floating)},collapse(e){ce(e,B.Collapsed)},expand(e){ce(e,B.Inline)},setWidth(e,n){let r=t.get(e);r!=null&&r.width!==n&&(r.width=n,r.onWidthChange?.(n),f.docked.has(e)?j():A(r.side))},setTriggerIcon(e,t){c.get(e)!==t&&(t==null?c.delete(e):c.set(e,t),O(l.get(e)))},subscribeTriggerIcon(e,t){return cn(l,e,t)},getTriggerIcon(e){return c.get(e)}}}function un(){let e=R.useContext(bn);if(e===null)throw Error(`Workspace subcomponents must be used within <Workspace>`);return e}function dn(e){let t=un(),n=R.useCallback(n=>t.subscribeSidebar(e,n),[t,e]),r=R.useCallback(()=>t.getSidebar(e),[t,e]),i=R.useCallback(()=>void 0,[]),a=R.useSyncExternalStore(n,r,i);return R.useMemo(()=>{if(a!=null)return{...a,setMode:n=>t.setMode(e,n),toggleInline:()=>t.toggleInline(e),toggleFloating:()=>t.toggleFloating(e),collapse:()=>t.collapse(e),expand:()=>t.expand(e)}},[a,t,e])}function fn(e){let t=un(),n=R.useCallback(n=>t.subscribeSide(e,n),[t,e]),r=R.useCallback(()=>t.getSideIds(e),[t,e]),i=R.useCallback(()=>_n,[]);return R.useSyncExternalStore(n,r,i)}function pn(e){let t=un(),n=R.useCallback(n=>t.subscribeTriggerIcon(e,n),[t,e]),r=R.useCallback(()=>t.getTriggerIcon(e),[t,e]),i=R.useCallback(()=>void 0,[]);return R.useSyncExternalStore(n,r,i)}var R,z,B,mn,hn,gn,_n,vn,yn,bn;function xn(){return(xn=t((()=>{R=e(r(),1),z={Left:`left`,Right:`right`},B={Inline:`inline`,Collapsed:`collapsed`,Floating:`floating`},mn={Replace:`replace`,SideBySide:`side-by-side`},hn={base:320,out:480},gn=[],_n=[],vn=new Set,yn=1,bn=R.createContext(null)})))()}function Sn(e=jn.M){return e}function Cn(){zn==null&&typeof ResizeObserver<`u`&&typeof document<`u`&&(zn=new ResizeObserver(()=>{Rn=null}),zn.observe(document.documentElement))}function wn(){if(Rn==null){Cn();let e=Number.parseFloat(getComputedStyle(document.documentElement).fontSize);Rn=Number.isFinite(e)&&e>0?e:In}return Rn}function Tn(e){return e.closest(`[data-slot="${Nn}"]`)?.querySelector(`:scope > [data-slot="${Pn}"]`)??e}function En(e,t,n){let r=Fn.exec(t);if(r==null)return null;let i=Number.parseFloat(r[1]);switch(r[2].toLowerCase()){case`px`:return i;case`rem`:return i*wn();case`%`:return i*(n??Tn(e).clientWidth)/100;case`vw`:return i*window.innerWidth/100;case`vh`:return i*window.innerHeight/100;default:return null}}function Dn(){return Ln??(Ln=document.createElement(`div`),Ln.setAttribute(`data-slot`,`workspace-length-probe`),Ln.setAttribute(`aria-hidden`,`true`),Ln.style.cssText=`position:absolute;visibility:hidden;pointer-events:none;height:0`),Ln}function On(e,t,n,r){let i=t.trim();if(i===``)return n;if(i.endsWith(`px`)){let e=Number.parseFloat(i);return Number.isFinite(e)?e:n}let a=En(e,i,r);if(a!=null)return Number.isFinite(a)&&a>0?a:n;let o=Dn();o.style.width=i,Tn(e).appendChild(o);let s=o.getBoundingClientRect().width;return o.remove(),s>0?s:n}function kn(e,t){let n=/^(\d*\.?\d+)(ms|s)$/i.exec(e.trim());if(n==null)return t;let r=Number.parseFloat(n[1]);return n[2].toLowerCase()===`s`?r*1e3:r}function An(e){let t=getComputedStyle(e);return{base:kn(t.getPropertyValue(`--workspace-duration`),hn.base),out:kn(t.getPropertyValue(`--workspace-duration-out`),hn.out)}}var jn,Mn,Nn,Pn,Fn,In,Ln,Rn,zn;function Bn(){return(Bn=t((()=>{xn(),jn={XS:`xs`,S:`s`,M:`m`,L:`l`,Full:`full`},Mn={Content:`content`,Full:`full`},Nn=`workspace`,Pn=`workspace-measure`,Fn=/^(-?\d*\.?\d+)(px|rem|%|vw|vh)$/i,In=16,Ln=null,Rn=null,zn=null})))()}var V;function Vn(){return(Vn=t((()=>{V={chevron:`_686H8G_chevron`,content:`_686H8G_content`,contentInner:`_686H8G_contentInner`,handle:`_686H8G_handle`,icon:`_686H8G_icon`,main:`_686H8G_main`,measure:`_686H8G_measure`,panel:`_686H8G_panel`,spacer:`_686H8G_spacer`,toolbar:`_686H8G_toolbar`,toolbarItems:`_686H8G_toolbarItems`,toolbarSlot:`_686H8G_toolbarSlot`,unregistered:`_686H8G_unregistered`,workspace:`_686H8G_workspace`}})))()}function Hn(e,t){let n=e;for(;n!=null&&n!==document.body&&n!==document.documentElement;){let e=t===`previous`?n.previousElementSibling:n.nextElementSibling;if(e instanceof HTMLElement)return e;n=n.parentElement}return null}function Un(e,t,n,r){if(t==null)return n===`start`?Math.max(0,Math.round(e.left)):Math.max(0,Math.round(r-e.right));let i=t.getBoundingClientRect();return n===`start`?Math.max(0,Math.round(e.left-i.right)):Math.max(0,Math.round(i.left-e.right))}function Wn(e,t){if(t.width===0&&t.height===0)return null;let n=document.documentElement.clientWidth;return{start:Un(t,Hn(e,`previous`),`start`,n),end:Un(t,Hn(e,`next`),`end`,n)}}function Gn(e,t,n){n.startPx!==t.start&&(n.startPx=t.start,e.style.setProperty(lr,`${t.start}px`)),n.endPx!==t.end&&(n.endPx=t.end,e.style.setProperty(ur,`${t.end}px`))}function Kn(){return{chain:[],hosts:[],startPx:NaN,endPx:NaN}}function qn(e){let t=e.getBoundingClientRect().left+e.clientLeft;return{left:t,right:t+e.clientWidth}}function Jn(e){let t=getComputedStyle(e).getPropertyValue(`--workspace-edge-cover`).trim();return On(e,t===``?fr:t,0)}function Yn(e,t){if(t.length===0)return!1;let n=e.parentElement;for(let e of t){if(n!==e)return!1;n=n.parentElement}return!0}function Xn(e){delete e.dataset.workspaceClipHost,e.style.removeProperty(dr)}function Zn(e){for(let t of e.hosts)Xn(t);e.chain=[],e.hosts=[],e.startPx=NaN,e.endPx=NaN}function Qn(e,t,n,r){if(r.startPx===n.start&&r.endPx===n.end&&Yn(e,r.chain))return null;let i=Jn(e),a=t.left-n.start-i,o=t.right+n.end+i,s=[],c=[],l=e.parentElement;for(;l!=null&&l!==document.documentElement;){s.push(l);let e=qn(l),t=Math.max(0,Math.round(e.left-a)),n=Math.max(0,Math.round(o-e.right));if(t===0&&n===0)break;let r=getComputedStyle(l).overflowX;(r===`hidden`||r===`clip`)&&c.push({element:l,margin:`${Math.max(t,n)}px`}),l=l.parentElement}return{chain:s,hosts:c}}function $n(e,t,n){let r=e.hosts.map(e=>e.element);for(let e of n.hosts)r.includes(e)||Xn(e);for(let t of e.hosts)t.element.style.getPropertyValue(dr)!==t.margin&&t.element.style.setProperty(dr,t.margin),t.element.dataset.workspaceClipHost??(t.element.dataset.workspaceClipHost=``);n.chain=e.chain,n.hosts=r,n.startPx=t.start,n.endPx=t.end}function er(e,t,n,r,i){let[a,o]=H.useState(!0),s=H.useRef({startPx:-1,endPx:-1}),c=H.useRef(Kn()),l=H.useCallback(()=>{let a=e.current;if(a==null)return;let o=a.getBoundingClientRect();if(o.width===0&&o.height===0)return;let l=Tn(a).clientWidth,u=An(a),d=Wn(a,o),f=d==null?null:Qn(a,o,d,c.current),p=(e,t)=>On(a,e,t,l);t.setLayout({rootWidth:Math.max(0,o.width-i),minMainWidth:p(n,0),compactBelow:r===void 0?void 0:p(r,0),resolveLength:p,durations:u}),d!=null&&(f!=null&&$n(f,d,c.current),Gn(a,d,s.current))},[e,t,n,r,i]),u=H.useRef(0),d=H.useCallback(()=>{let t=e.current;t!=null&&(l(),t.dataset.resizing!==`true`&&(t.dataset.resizing=`true`),cancelAnimationFrame(u.current),u.current=requestAnimationFrame(()=>{u.current=requestAnimationFrame(()=>{delete t.dataset.resizing})}))},[e,l]);return I(l,[l]),x(e,d),H.useEffect(()=>()=>{cancelAnimationFrame(u.current),Zn(c.current)},[]),H.useEffect(()=>{let e=requestAnimationFrame(()=>{e=requestAnimationFrame(()=>o(!1))});return()=>cancelAnimationFrame(e)},[]),a}function tr(e,t){let n=H.useCallback(n=>e.subscribeSide(t,n),[e,t]),r=H.useCallback(()=>e.getSide(t).some(e=>e.renderedMode===B.Inline),[e,t]);return H.useSyncExternalStore(n,r,()=>!1)}function nr(e,t){let n=H.useCallback(n=>e.subscribeSide(t,n),[e,t]),r=H.useCallback(()=>e.getSideIds(t).length,[e,t]);return H.useSyncExternalStore(n,r,()=>null)}function rr({className:e,contentWidth:t=jn.Full,toolbarWidth:n=Mn.Content,minMainWidth:r=sr,compactBelow:i,floatingBehavior:a=mn.Replace,style:o,ref:s,children:c,...l}){let[u]=H.useState(()=>ln(a));I(()=>{u.setFloatingBehavior(a)},[u,a]);let f=H.useRef(null),p=F(f,s),[m,h]=H.useState(0),g=er(f,u,r,i,m),_=nr(u,z.Left),v=_??0,y=nr(u,z.Right)??0,b=v>1||y>1;I(()=>{let e=f.current;if(!b||!e)return;let t=new MutationObserver(t=>{for(let n of t)for(let t of n.removedNodes)if(t.parentNode===e&&t.nodeType===1&&t.getAttribute(`data-slot`)===`workspace-sidebar`){u.syncDocumentOrder();return}});return t.observe(e,{childList:!0}),()=>t.disconnect()},[u,b]);let x=H.useSyncExternalStore(u.subscribeCompact,u.getCompact,()=>!1),S=tr(u,z.Left),C=tr(u,z.Right),ee=[v&&`repeat(${v}, auto)`,S?`0px`:`var(--workspace-gutter-inline-start, var(--workspace-gutter))`,`minmax(0, 1fr)`,C?`0px`:`var(--workspace-gutter-inline-end, var(--workspace-gutter))`,y&&`repeat(${y}, auto)`,`var(--workspace-scrollbar-width)`].filter(Boolean).join(` `);return(0,or.jsx)(bn.Provider,{value:u,children:(0,or.jsx)(cr.Provider,{value:h,children:(0,or.jsxs)(`div`,{ref:p,"data-slot":`workspace`,"data-content-width":t,"data-toolbar-width":n,"data-compact":x||void 0,"data-docked-left":S||void 0,"data-docked-right":C||void 0,"data-settling":g||void 0,className:d(V.workspace,_===null&&V.unregistered,`relative isolate h-full min-h-0 w-full min-w-0`,`overflow-clip`,`[--workspace-gutter:var(--spacing-xs)]`,`[--workspace-edge-cover:calc(var(--spacing-xs)_+_var(--radius-lg))]`,`[--workspace-toolbar-height:calc(var(--spacing-2xl)_+_var(--spacing-md)_*_2)]`,`[--workspace-duration:320ms]`,`[--workspace-duration-out:480ms]`,`[--workspace-easing:cubic-bezier(0.16,1,0.3,1)]`,e),style:{...o,gridTemplateColumns:ee,"--workspace-main-column":v+1,"--workspace-scrollbar-width":`${m}px`},...l,children:[c,(0,or.jsx)(`div`,{"data-slot":`workspace-measure`,"aria-hidden":`true`,className:V.measure})]})})})}function ir({className:e,...t}){return(0,or.jsx)(`div`,{"data-slot":`workspace-main`,className:d(V.main,e),...t})}function ar({className:e,children:t,scrollKey:n,ref:r,...a}){let o=H.useContext(cr),s=H.useRef(null),c=F(s,r),l=H.useRef(n),u=H.useRef(0),f=H.useRef(void 0),p=H.useCallback(e=>{let t=s.current;if(t==null)return;let n=e?.borderBoxSize?.[0],r=e?.contentBoxSize?.[0],i=n&&r?n.inlineSize-r.inlineSize:void 0;if(i!==void 0&&i===f.current)return;f.current=i;let a=0;if(i!==0&&(a=t.offsetWidth-t.clientWidth,a>0)){let e=parseFloat(getComputedStyle(t).borderInlineStartWidth)||0;a=Math.max(0,a-e)}a!==u.current&&(u.current=a,o(a))},[o]);return I(()=>{p()},[p,e,a.style]),I(()=>()=>{u.current!==0&&(u.current=0,o(0))},[o]),x(s,p),I(()=>{if(Object.is(l.current,n))return;l.current=n;let e=s.current;n!==void 0&&e!=null&&(e.scrollTop=0)},[n]),(0,or.jsx)(`div`,{ref:c,"data-slot":`workspace-content`,className:d(V.content,i,e),...a,children:(0,or.jsx)(`div`,{"data-slot":`workspace-content-inner`,className:V.contentInner,children:t})})}var H,or,sr,cr,lr,ur,dr,fr;function pr(){return(pr=t((()=>{H=e(r(),1),Pt(),s(),S(),l(),me(),Bn(),xn(),Vn(),or=n(),sr=`24rem`,cr=H.createContext(()=>{}),lr=`--workspace-edge-gap-inline-start`,ur=`--workspace-edge-gap-inline-end`,dr=`--workspace-host-clip-margin`,fr=`calc(var(--spacing-xs, 0.5rem) + var(--radius-lg, 0.75rem))`})))()}function mr({open:e,side:t,className:n}){return(0,hr.jsxs)(`span`,{"aria-hidden":`true`,"data-flipped":t===z.Right,className:d(`icon-slot`,V.icon,n),children:[(0,hr.jsx)(`svg`,{viewBox:gr,xmlns:`http://www.w3.org/2000/svg`,fill:`currentColor`,focusable:`false`,className:`size-full`,children:(0,hr.jsx)(`path`,{d:_r})}),(0,hr.jsx)(`svg`,{viewBox:yr,xmlns:`http://www.w3.org/2000/svg`,fill:`currentColor`,focusable:`false`,"data-open":e,className:d(`size-full`,V.chevron),children:(0,hr.jsx)(`path`,{d:vr})})]})}var hr,gr,_r,vr,yr;function br(){return(br=t((()=>{l(),xn(),Vn(),hr=n(),gr=`0 0 576 512`,_r=`M520 128c0-39.8-32.2-72-72-72l-264 0 0 400 264 0c39.8 0 72-32.2 72-72l0-256zM56 384c0 39.8 32.2 72 72 72l8 0 0-400-8 0c-39.8 0-72 32.2-72 72l0 256zm512 0c0 66.3-53.7 120-120 120l-320 0C61.7 504 8 450.3 8 384L8 128C8 61.7 61.7 8 128 8L448 8c66.3 0 120 53.7 120 120l0 256z`,vr=`M368.6 157.6c10.2-8.5 25.3-7.1 33.8 3.1s7.1 25.3-3.1 33.8l-73.9 61.6 73.9 61.6c10.2 8.5 11.5 23.6 3.1 33.8s-23.6 11.5-33.8 3.1l-81.2-67.7c-19.2-16-19.2-45.4 0-61.4l81.2-67.7z`,yr=`52.5 0 576 512`})))()}var xr;function Sr(){return(Sr=t((()=>{xr={menu:`_IIqOW_menu`}})))()}function Cr(){let e=U.useContext(Kr);if(e===null)throw Error(`WorkspaceSidebar subcomponents must be used within <WorkspaceSidebar>`);return e}function wr(e,t,n){return Math.min(Math.max(e,t),n)}function Tr(e,t,n,r){return e.resolveLength(n,r)??On(t,n,r)}function Er(e,t,n,r){let i=Tr(e,t,n,NaN);return Number.isFinite(i)?i:r.offsetWidth}function Dr({id:e,side:t,title:n,width:r,minWidth:i,maxWidth:a}){let o=un(),s=U.useRef(null),l=U.useRef(null);I(()=>()=>l.current?.(),[o,e,t]);let u=U.useCallback(()=>{let t=s.current?.closest(`[data-slot="workspace-sidebar"]`);if(t==null)return null;let n=t.closest(`[data-slot="workspace"]`)??t,c=Tr(o,n,i,0),l=o.getDockRoom(e);return{spacer:t,root:n,min:c,max:Math.max(c,Math.min(Tr(o,n,a,2**53-1),l)),current:Er(o,n,r,t)}},[o,e,i,a,r]),f=U.useCallback((e,t,n)=>{let r=s.current;r!=null&&(r.setAttribute(`aria-valuenow`,String(Math.round(e))),r.setAttribute(`aria-valuemin`,String(Math.round(t))),r.setAttribute(`aria-valuemax`,String(Math.round(n))))},[]);I(()=>{let e=u();e!=null&&f(e.current,e.min,e.max)},[u,f]);function p(n){if(n.button!==0||l.current)return;let r=o.getWidthVariable(e);if(!r)return;let i=s.current,a=u();if(i==null||a==null||a.root.dataset.sidebarDragging)return;let{root:c,min:d,max:p}=a,{pointerId:m}=n,h=i.ownerDocument.defaultView??window,g=[...c.querySelectorAll(`:scope > [data-slot="workspace-sidebar"][data-side="${t}"]`)],_=n.clientX,v=a.current,y=Math.round(v);n.preventDefault(),c.dataset.sidebarDragging=`true`,i.dataset.dragging=`true`;let b=e=>{if(e.pointerId!==m)return;let n=t===z.Left?e.clientX-_:_-e.clientX,a=Math.round(wr(v+n,d,p));if(a!==y){y=a;for(let e of g)e.style.setProperty(r,`${a}px`);i.setAttribute(`aria-valuenow`,String(a))}},x=()=>{if(l.current===x){l.current=null,h.removeEventListener(`pointermove`,b),h.removeEventListener(`pointerup`,S),h.removeEventListener(`pointercancel`,S);for(let e of g)e.style.removeProperty(r);delete c.dataset.sidebarDragging,delete i.dataset.dragging,i.hasPointerCapture?.(m)&&i.releasePointerCapture(m)}},S=t=>{if(t.pointerId===m)try{y!==Math.round(v)&&(0,zr.flushSync)(()=>o.setWidth(e,`${y}px`))}finally{x()}};l.current=x,f(v,d,p),h.addEventListener(`pointermove`,b),h.addEventListener(`pointerup`,S),h.addEventListener(`pointercancel`,S);try{i.setPointerCapture(m)}catch{}}function m(n){let{key:r}=n;if(r!==`ArrowLeft`&&r!==`ArrowRight`&&r!==`Home`&&r!==`End`)return;let i=u();if(!i)return;n.preventDefault();let{min:a,max:s,current:c}=i,l=c+(r===(t===z.Left?`ArrowRight`:`ArrowLeft`)?Wr:-16);r===`Home`&&(l=a),r===`End`&&(l=s);let d=Math.round(wr(l,a,s));d!==Math.round(c)&&(o.setWidth(e,`${d}px`),f(d,a,s))}return(0,W.jsx)(`div`,{ref:s,"data-slot":`workspace-sidebar-resize`,"data-side":t,role:`separator`,tabIndex:0,"aria-orientation":`vertical`,"aria-label":`Resize ${n}`,className:d(V.handle,c,`group/workspace-resize flex items-center justify-center`),onPointerDown:p,onKeyDown:m,children:(0,W.jsx)(`div`,{"data-slot":`workspace-sidebar-resize-grip`,className:d(`z-10 flex h-6 w-2 items-center justify-center rounded-full`,`border border-border-bold bg-card shadow-sm`,`scale-95 opacity-0 transition-all duration-400`,`group-hover/workspace-resize:scale-100 group-hover/workspace-resize:opacity-100`,`group-hover/workspace-resize:border-border-hover`,`group-focus-visible/workspace-resize:scale-100`,`group-focus-visible/workspace-resize:opacity-100`,`group-data-[dragging=true]/workspace-resize:scale-100`,`group-data-[dragging=true]/workspace-resize:opacity-100`,`group-data-[dragging=true]/workspace-resize:border-border-active`,`motion-reduce:transition-none`),children:(0,W.jsx)(`span`,{className:`bg-muted-foreground/60 h-2.5 w-px rounded-full`})})})}function Or({id:e,side:t=z.Left,title:n,triggerTooltip:r,floatingMenuLabel:i,triggerIcon:a,mode:s,defaultMode:c=B.Inline,onModeChange:l,width:u=Vr,minWidth:f=Hr,maxWidth:p=Ur,onWidthChange:m,resizable:h=!0,surface:g=Br.Card,keepMounted:_=!0,dismissOnOutsidePointerDown:v=!0,dismissOnMenuItemClick:y=!0,order:b,className:x,children:S,onClick:C,onKeyDown:ee,onPointerDownCapture:w,onFocusCapture:te,...ne}){let T=un(),E=U.useId(),re=i?.trim()?i:void 0,D=U.useRef(null),O=U.useRef(null),k=U.useRef(null),ie=U.useRef({onModeChange:l,onWidthChange:m});ie.current={onModeChange:l,onWidthChange:m};let ae=U.useCallback(e=>ie.current.onModeChange?.(e),[]),oe=U.useCallback(e=>ie.current.onWidthChange?.(e),[]),A=g===Br.Card?`var(--workspace-gutter)`:`0px`,j=U.useRef(!1);I(()=>()=>{j.current=!1,k.current=null,T.unregister(e)},[T,e]),I(()=>{let i={id:e,side:t,title:n,panelId:E,floatingMenuLabel:re,triggerTooltip:r,width:u,minWidth:f,order:b,mode:s,element:D.current,onModeChange:ae,onWidthChange:oe};j.current?T.sync(i):(T.register({...i,defaultMode:c}),j.current=!0)},[T,e,t,n,E,re,r,u,f,b,s,c,ae,oe]),I(()=>{T.setTriggerIcon(e,a)},[T,e,a]),I(()=>()=>T.setTriggerIcon(e,void 0),[T,e]);let M=dn(e),N=M?.mode??s??c,P=M?.renderedMode??N,se=M?.renderedWidth??u,ce=M?.dockable??!0,le=M?.offset??`0px`,ue=M?.atEdge??!0,de=M?.depth??0,fe=T.getWidthVariable(e),pe=P===B.Collapsed,F=P===B.Floating,me=F?T.getMenuTrigger(e):null,he=Ar(O,me,t,e,T,v),ge=(M?.hidden??pe)||F&&me===null,_e=pe&&!ge&&N!==B.Collapsed,ve=Mr(pe,T),ye=Nr(P===B.Inline,T),be=_||!ge,xe=Ir(le,pe),Se=Ir(ue,pe),Ce=ge||_e?le:xe,we=ge||_e?ue:Se;kr(O,me?.id,T,e),I(()=>{let t=k.current;t&&N!==B.Inline&&(k.current=null,N===B.Collapsed&&queueMicrotask(()=>{T.getSidebar(e)?.mode===B.Collapsed&&Lr(t,T.getMenuTrigger(e))}))},[N,T,e]);let Te=U.useMemo(()=>({id:e,side:t,title:n,menuOpen:F,collapseFrom:k}),[e,t,n,F]);return(0,W.jsx)(Kr.Provider,{value:Te,children:(0,W.jsxs)(`div`,{ref:D,"data-slot":`workspace-sidebar`,"data-side":t,"data-mode":P,"data-dockable":ce,className:V.spacer,style:{"--workspace-sidebar-width":fe?`var(${fe}, ${se})`:se,"--workspace-sidebar-order":b,"--workspace-sidebar-offset":Ce,"--workspace-sidebar-inset":A,"--workspace-sidebar-depth":de},children:[(0,W.jsx)(`aside`,{ref:O,id:E,role:F?`dialog`:void 0,"data-slot":`workspace-sidebar-panel`,"data-surface":`card`,"data-side":t,"data-mode":P,"data-hidden":ge?`true`:void 0,"data-clipping":ve?`true`:void 0,"data-dockable":ce,"data-at-edge":we,"data-variant":g,"aria-label":F?re??n:n,inert:ge,"aria-hidden":F&&me===null?!0:void 0,tabIndex:-1,onFocusCapture:F?e=>{he(e.nativeEvent),te?.(e)}:te,onPointerDownCapture:F?e=>{he(e.nativeEvent),w?.(e)}:w,onClick:t=>{C?.(t),F&&jr(t.currentTarget,t.target)&&T.collapse(e)},onKeyDown:t=>{F&&t.key===`Escape`&&!t.defaultPrevented&&t.currentTarget.contains(t.target)&&(t.preventDefault(),t.stopPropagation(),T.collapse(e)),ee?.(t)},className:d(F?xr.menu:V.panel,`gap-2xs overflow-hidden bg-card text-card-foreground outline-none`,F?[o,`py-sm`]:[`pt-xs pb-sm`,`data-[variant=card]:rounded-lg data-[variant=card]:border data-[variant=card]:border-border-subtle`,`data-[variant=plain]:border-border-subtle`,`data-[variant=plain]:data-[side=left]:border-e data-[variant=plain]:data-[side=right]:border-s`],x),...ne,"data-workspace-menu-dismiss":y?`true`:`false`,children:be&&S}),h&&ye&&(0,W.jsx)(Dr,{id:e,side:t,title:n,width:se,minWidth:f,maxWidth:p})]})})}function kr(e,t,n,r){U.useEffect(()=>{let i=e.current,a=t&&n.getMenuTrigger(r);if(!a||!i)return;let o=i.ownerDocument,s=o.activeElement,c=s instanceof HTMLElement&&s!==o.body&&!i.contains(s)?s:a,l=requestAnimationFrame(()=>{let e=o.activeElement;i.contains(e)||e!==s&&e!==o.body||i.focus({preventScroll:!0})});return()=>{if(cancelAnimationFrame(l),i.isConnected&&!i.inert&&i.dataset.mode!==B.Collapsed)return;let e=c.isConnected?c:n.getMenuTrigger(r);if(!e?.isConnected)return;let t=o.activeElement;(i.contains(t)||t===o.body)&&e.focus({preventScroll:!0})}},[e,t,n,r])}function Ar(e,t,n,r,i,a){let o=U.useRef(null);return I(()=>{let s=e.current,c=t?.closest(`[data-slot="workspace-sidebar-trigger"]`),l=s?.closest(`[data-slot="workspace"]`);if(!t||!s||!c||!l)return;o.current=l;let u=l.ownerDocument.defaultView,d,f=Oe(c,l,()=>{if(!c.isConnected)return;let e=l.getBoundingClientRect(),t=c.getBoundingClientRect(),r=n===z.Left?t.left-e.left:e.right-t.right,i=u?.visualViewport,a=i?.offsetTop??0,o=a+(i?.height??u?.innerHeight??e.height),f=Math.min(e.bottom,o)-t.bottom,p=t.top-Math.max(e.top,a),m=!1;if(f<p){if(d===void 0){let e=getComputedStyle(s);d=On(l,e.getPropertyValue(`--menu-gap`),0)+On(l,e.getPropertyValue(`--menu-gutter`),0)}let e=s.querySelector(`:scope > [data-slot="workspace-sidebar-content"]`),n=s.scrollHeight-(e?.clientHeight??0)+Math.min(e?.scrollHeight??0,t.height);m=f<d+n}s.toggleAttribute(`data-menu-above`,m);let h=m?e.bottom-t.top:t.bottom-e.top;s.style.setProperty(`--menu-available-height`,`${Math.max(0,m?p:f)}px`),s.style.setProperty(`--menu-anchor-inset`,`${r}px`),s.style.setProperty(`--menu-anchor-distance`,`${Math.max(0,h)}px`)}),p=e=>{let t=e.target;!(t instanceof Node)||c.contains(t)||s.contains(t)||qr.get(e)?.has(l)||(t instanceof Element?t.closest(`[data-slot="workspace-sidebar-trigger"], [data-slot="workspace-sidebar-panel"], [data-slot="workspace-sidebar-resize"]`):null)?.closest(`[data-slot="workspace"]`)!==l&&(t instanceof Element&&t.closest(`button`)?.getAttribute(`aria-controls`)===s.id||i.collapse(r))};return a&&(document.addEventListener(`pointerdown`,p),document.addEventListener(`focusin`,p)),()=>{f(),o.current=null,document.removeEventListener(`pointerdown`,p),document.removeEventListener(`focusin`,p),s.style.removeProperty(`--menu-available-height`),s.style.removeProperty(`--menu-anchor-inset`),s.style.removeProperty(`--menu-anchor-distance`),s.removeAttribute(`data-menu-above`)}},[e,t,n,r,i,a]),e=>{let t=o.current;if(!t)return;let n=qr.get(e);n?n.add(t):qr.set(e,new Set([t]))}}function jr(e,t){if(!(t instanceof Element)||!e.contains(t))return!1;let n=t.closest(Jr);if(n==null||n.matches(Yr)||e.contains(n.closest(`[data-slot="workspace"]`)))return!1;let r=n;for(;r!=null&&e.contains(r);){let t=r.getAttribute(Zr);if(t===`true`||t===``)return!0;if(t===`false`)return!1;let n=r.getAttribute(Xr);if(n!=null&&n!==`false`)return!1;if(r===e)break;r=r.parentElement}return!0}function Mr(e,t){let[n,r]=U.useState(e),i=U.useRef(e);return i.current=e||n,U.useEffect(()=>{if(e){r(!0);return}if(!i.current)return;let n=window.setTimeout(()=>r(!1),on(t.getDurations().base));return()=>window.clearTimeout(n)},[e,t]),e||n}function Nr(e,t){let[n,r]=U.useState(e);return U.useEffect(()=>{if(!e){r(!1);return}if(n)return;let i=window.setTimeout(()=>r(!0),on(t.getDurations().base));return()=>window.clearTimeout(i)},[e,t,n]),e&&n}function Pr({className:e,children:t,action:n,showModeButton:r=!0,...i}){let a=U.useContext(Kr)?.menuOpen;return(0,W.jsx)(At,{"data-slot":`workspace-sidebar-header`,className:d(`shrink-0 px-sm`,e,a&&`hidden`),hidden:a||void 0,action:(0,W.jsxs)(W.Fragment,{children:[n,r&&(0,W.jsx)(Fr,{})]}),...i,children:t})}function Fr({className:e,onClick:t,...n}){let{id:r,side:i,title:a,menuOpen:o,collapseFrom:s}=Cr(),c=un();return(0,W.jsx)(y,{variant:`ghost`,size:`icon-sm`,"data-workspace-collapse":``,"aria-label":`Collapse ${a}`,className:d(`shrink-0`,Gr,e,o&&`hidden`),hidden:o||void 0,iconPrimary:(0,W.jsx)(mr,{open:!0,side:i}),onClick:e=>{s.current=e.currentTarget,c.collapse(r),t?.(e)},...n})}function Ir(e,t){let[n,r]=U.useState(e);return U.useEffect(()=>{t||r(e)},[t,e]),t?n:e}function Lr(e,t){let n=e.ownerDocument.activeElement;!t||n&&n!==e.ownerDocument.body&&n!==e||t.closest(`[data-slot="workspace-sidebar-trigger"]`)?.querySelector(`[data-workspace-expand]`)?.focus({preventScroll:!0})}function Rr({className:e,...t}){return(0,W.jsx)(`div`,{"data-slot":`workspace-sidebar-content`,className:d(`min-h-0 flex-1 overflow-auto px-sm`,i,e),...t})}var U,zr,W,Br,Vr,Hr,Ur,Wr,Gr,Kr,qr,Jr,Yr,Xr,Zr;function Qr(){return(Qr=t((()=>{De(),U=e(r(),1),zr=le(),_(),Mt(),Pt(),s(),l(),br(),Bn(),xn(),Sr(),Vn(),W=n(),Br={Card:`card`,Plain:`plain`},Vr=`18rem`,Hr=`14rem`,Ur=`28rem`,Wr=16,Gr=`size-7`,Kr=U.createContext(null),qr=new WeakMap,Jr=`[data-slot="menu-item"]`,Yr=`:disabled, [aria-disabled="true"], [data-disabled]`,Xr=`data-workspace-keep-open`,Zr=`data-workspace-menu-dismiss`})))()}function $r({id:e,alwaysVisible:t=!1,size:n=`icon-sm`,tooltip:r,icon:i,className:a,ref:o,onClick:s,onKeyDown:c,...l}){let u=un(),f=dn(e),p=ei.useId(),m=f?.panelId,h=ei.useRef(null),g=ei.useCallback(t=>{if(!t||!m)return;h.current=t;let n=u.registerMenuTrigger(e,t);return()=>{h.current===t&&(h.current=null),n()}},[u,e,m]),_=f?.mode===B.Inline,v=!!f?.floatingMenuLabel&&!_,b=F(o,v?void 0:g),x=pn(e),S=ei.useCallback(t=>{if(t)return()=>{t.contains(document.activeElement)&&queueMicrotask(()=>{if(t.isConnected)return;let n=u.getSidebar(e);if(n?.mode!==B.Inline||!n.panelId||document.activeElement!==document.body)return;let r=document.getElementById(n.panelId);r&&(Array.from(r.querySelectorAll(`[data-workspace-collapse]:not(:disabled)`)).find(e=>e.closest(`[data-slot="workspace-sidebar-panel"]`)===r)??r).focus({preventScroll:!0})})}},[u,e]);if(f==null)return null;let{mode:C,side:ee,title:w,triggerTooltip:te,floatingMenuLabel:ne,floatingMenuTriggerId:T}=f;if(!t&&_)return null;let E=C===B.Floating&&T===p,re=!_&&!f.dockable,D=_||re&&E,O=re?`${E?`Close`:`Open`} ${w} menu`:`${_?`Collapse`:`Expand`} ${w}`,k=r??te,ie=t=>{t.key===`Escape`&&!t.defaultPrevented&&E&&(t.preventDefault(),u.collapse(e))},ae=v?(0,ti.jsx)(N,{icon:ue,flip:ee===z.Right?`horizontal`:void 0}):(0,ti.jsx)(mr,{open:D,side:ee}),oe=(0,ti.jsx)(y,{id:v?void 0:p,ref:b,variant:`outline`,size:n,"aria-label":O,"aria-expanded":D,"aria-haspopup":re?`dialog`:void 0,"aria-controls":m,"data-workspace-expand":``,className:d(`shrink-0`,`aria-expanded:text-foreground-selected aria-expanded:hover:text-foreground-selected`,a),iconPrimary:i??x??ae,onClick:t=>{re?u.toggleFloatingMenu(e,h.current??t.currentTarget):_?u.collapse(e):u.expand(e),s?.(t)},onKeyDown:e=>{c?.(e),ie(e)},...l}),A=k==null?oe:(0,ti.jsxs)(Ee,{children:[(0,ti.jsx)(we,{delay:0,render:oe}),(0,ti.jsx)(Te,{children:k})]});if(!ne)return(0,ti.jsx)(`span`,{ref:S,"data-slot":`workspace-sidebar-trigger`,"data-sidebar":e,className:`inline-flex shrink-0`,children:A});let j=v&&(0,ti.jsx)(Ft,{id:p,ref:g,variant:`outline`,size:ni[n],label:ne,caret:!0,"aria-haspopup":`dialog`,"aria-controls":m,"aria-expanded":E,disabled:l.disabled,onClick:t=>u.toggleFloatingMenu(e,t.currentTarget),onKeyDown:ie});return(0,ti.jsxs)(Ue,{ref:S,"data-slot":`workspace-sidebar-trigger`,"data-sidebar":e,"aria-label":w,className:`max-w-full shrink-0`,children:[ee===z.Left?A:j,ee===z.Left?j:A]})}var ei,ti,ni;function ri(){return(ri=t((()=>{O(),ei=e(r(),1),He(),_(),Rt(),Ce(),l(),pe(),me(),br(),xn(),ti=n(),ni={"icon-xs":`xs`,"icon-sm":`sm`,"icon-md":`md`}})))()}function ii(e){let t=e?.parentElement;if(!e||!t)return;let n=new MutationObserver(t=>{t.some(t=>t.target===e)&&i(),a()}),r=[],i=()=>{n.disconnect(),n.observe(e,{childList:!0}),r=Array.from(e.children,e=>{let t=e.firstElementChild?.hasAttribute(`data-workspace-toolbar-items`)?e.firstElementChild:e;return n.observe(t,{childList:!0}),{slot:e,items:t}})},a=()=>{let n=!1,i=!1;for(let{slot:e,items:t}of r){let r=t.matches(`:empty`);e.toggleAttribute(`data-workspace-slot-empty`,r),!r&&e.getAttribute(`data-slot`)!==`toolbar-side-spacer`&&(n=!0,i||=e.getAttribute(`data-slot`)===`toolbar-center`)}t.toggleAttribute(`data-workspace-toolbar-populated`,n),t.toggleAttribute(`data-workspace-toolbar-empty`,!n),e.toggleAttribute(`data-workspace-toolbar-center`,i)};return i(),a(),()=>n.disconnect()}function ai({className:e,children:t,opaque:n=!1,...r}){return(0,G.jsx)(Ne,{side:Me.Bottom,sticky:!1,"data-slot":`workspace-toolbar`,"data-opaque":n||void 0,className:d(V.toolbar,`cabbage-workspace-toolbar-entrance-host h-(--workspace-toolbar-height) shrink-0 pt-(--toolbar-inset-block-start)`,e),...r,children:(0,G.jsx)(Ve,{ref:ii,className:`gap-sm`,children:t})})}function oi({side:e}){let t=fn(e);return t.length===0?null:(0,G.jsx)(G.Fragment,{children:t.map(e=>(0,G.jsx)($r,{id:e},e))})}function si({className:e,children:t,autoTriggers:n=!0,...r}){return(0,G.jsx)(Re,{"data-slot":`workspace-toolbar-start`,className:d(V.toolbarSlot,e),...r,children:(0,G.jsxs)(`div`,{className:V.toolbarItems,"data-workspace-toolbar-items":``,children:[n&&(0,G.jsx)(oi,{side:z.Left}),t]})})}function ci({className:e,children:t,autoTriggers:n=!0,...r}){return(0,G.jsx)(ze,{"data-slot":`workspace-toolbar-end`,className:d(V.toolbarSlot,`ms-auto flex-none`,e),...r,children:(0,G.jsxs)(`div`,{className:V.toolbarItems,"data-workspace-toolbar-items":``,children:[t,n&&(0,G.jsx)(oi,{side:z.Right})]})})}var G;function li(){return(li=t((()=>{r(),Ae(),Le(),l(),xn(),ri(),Vn(),G=n(),si.toolbarSlot=Be.Start,ci.toolbarSlot=Be.End})))()}var ui,di;function fi(){return(fi=t((()=>{ui=`5.1.4`,di=`4.7.0`})))()}var pi,mi,hi,gi,_i;function vi(){return(vi=t((()=>{pi=`_body_jh3hm_1`,mi=`_versionRow_jh3hm_7`,hi=`_versionLabel_jh3hm_18`,gi=`_versionValue_jh3hm_23`,_i={body:pi,versionRow:mi,versionLabel:hi,versionValue:gi}})))()}function yi({open:e,onOpenChange:t}){let n=We();return(0,K.jsx)(Fe,{open:e,onOpenChange:t,children:(0,K.jsxs)(yt,{children:[(0,K.jsxs)(Pe,{children:[(0,K.jsx)(je,{children:n(`common.about`)}),(0,K.jsx)(ke,{children:n(`about.description`)})]}),(0,K.jsxs)(`div`,{className:_i.body,children:[(0,K.jsxs)(`div`,{className:_i.versionRow,children:[(0,K.jsx)(`span`,{className:_i.versionLabel,children:n(`about.toolkitVersion`)}),(0,K.jsxs)(`span`,{className:_i.versionValue,children:[`v`,ui]})]}),(0,K.jsxs)(`div`,{className:_i.versionRow,children:[(0,K.jsx)(`span`,{className:_i.versionLabel,children:n(`about.designSystemVersion`)}),(0,K.jsxs)(`span`,{className:_i.versionValue,children:[`v`,di]})]})]})]})})}var K;function bi(){return(bi=t((()=>{Ie(),Ge(),fi(),vt(),vi(),K=n()})))()}function xi(e){return e===void 0||Array.isArray(e)&&e.every(e=>typeof e==`string`)}function Si(e){let t=e?.key??`HaloNav_v1`,n=e?.storeName??`main`,r=e?.defaults,i=(0,Ci.useMemo)(()=>({...wi,...r}),[r]),a=bt(t,i,{storeName:n,sync:!0});return(0,Ci.useMemo)(()=>{let{isSidebarExpanded:e,showItemLabels:t,sidebarItemOrder:n,narrowBarItemIds:r}=a.preferences,o=xi(n),s=xi(r);return typeof e==`boolean`&&typeof t==`boolean`&&o&&s?a:{...a,preferences:{isSidebarExpanded:typeof e==`boolean`?e:i.isSidebarExpanded,showItemLabels:typeof t==`boolean`?t:i.showItemLabels,sidebarItemOrder:o?n:i.sidebarItemOrder,narrowBarItemIds:s?r:i.narrowBarItemIds}}},[a,i])}var Ci,wi;function Ti(){return(Ti=t((()=>{Ci=r(),xt(),Je(),wi={isSidebarExpanded:!0,showItemLabels:!0,sidebarItemOrder:void 0,narrowBarItemIds:void 0}})))()}var Ei;function Di(){return(Di=t((()=>{Ei=`data:image/svg+xml,%3csvg%20viewBox='0%200%2032%2032'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M22.5506%2010.403C21.6026%2011.2515%2020.6662%2012.0896%2019.7501%2012.9095C19.3391%2012.5395%2018.9581%2012.1512%2018.5326%2011.8214C16.6656%2010.3744%2013.692%2010.3378%2011.7969%2012.1207C10.545%2013.2985%2010.037%2014.7782%2010.0346%2016.4618C10.0328%2017.6885%2010.3453%2018.8386%2011.0643%2019.837C12.1192%2021.3017%2013.5617%2022.0413%2015.3595%2022.0319C17.0057%2022.0234%2018.3619%2021.3556%2019.4624%2020.1331C19.533%2020.0547%2019.6039%2019.9766%2019.6758%2019.8995C19.6855%2019.8891%2019.7017%2019.8849%2019.7321%2019.8688C20.6672%2020.7056%2021.6071%2021.5469%2022.5465%2022.3877C20.2923%2025.1462%2016.63%2026.5057%2012.6748%2025.4201C8.7119%2024.3325%206.28896%2020.789%206.0258%2017.1188C5.70917%2012.703%208.33764%208.79509%2012.2347%207.50951C15.9718%206.27668%2019.977%207.29633%2022.5506%2010.403Z'/%3e%3cpath%20d='M26.0515%2021.5276C26.0515%2022.8338%2026.0515%2024.1373%2026.0515%2025.4422H29.9999V21.5276C28.6833%2021.5276%2027.3673%2021.5276%2026.0515%2021.5276Z'%20/%3e%3c/svg%3e`})))()}var Oi;function ki(){return(ki=t((()=>{r(),Oi=`https://status.gocrisp.com/embed/script.js`})))()}var Ai,ji,Mi,Ni,Pi,Fi,Ii,Li,Ri,zi;function Bi(){return(Bi=t((()=>{Ai=`_frame_8r0ly_7`,ji=`_liveHost_8r0ly_26`,Mi=`_icon_8r0ly_47`,Ni=`_content_8r0ly_54`,Pi=`_title_8r0ly_63`,Fi=`_context_8r0ly_77`,Ii=`_link_8r0ly_83`,Li=`_close_8r0ly_88`,Ri=`_closeButton_8r0ly_95`,zi={frame:Ai,liveHost:ji,icon:Mi,content:Ni,title:Pi,context:Fi,link:Ii,close:Li,closeButton:Ri}})))()}function Vi({title:e,context:t,onDismiss:n}){return(0,Gi.createPortal)((0,q.jsxs)(`aside`,{"aria-label":`Status notification`,className:zi.frame,style:{backgroundColor:Ki.background,color:Ki.text},children:[(0,q.jsx)(`div`,{className:zi.icon,children:(0,q.jsx)(N,{icon:E,"aria-hidden":`true`})}),(0,q.jsxs)(`div`,{className:zi.content,children:[(0,q.jsx)(`p`,{className:zi.title,children:e}),(0,q.jsx)(`div`,{className:zi.context,children:t}),(0,q.jsx)(`div`,{children:(0,q.jsx)(`a`,{className:zi.link,href:`https://status.gocrisp.com?utm_source=embed`,target:`_blank`,rel:`noreferrer`,children:`View latest updates`})})]}),(0,q.jsx)(`div`,{className:zi.close,children:(0,q.jsx)(`button`,{type:`button`,className:zi.closeButton,"aria-label":`Dismiss`,onClick:n,children:(0,q.jsx)(N,{icon:se,"aria-hidden":`true`})})})]}),document.body)}function Hi(){(Yi?.contentWindow)?.statusEmbedTest?.()}function Ui(){let[e,t]=(0,Wi.useState)(!1);return(0,Wi.useEffect)(()=>{let e=!1,n=n=>{if(!Yi||n.source!==Yi.contentWindow)return;let r=n.data;if(typeof r?.statusEmbedVisible==`boolean`){t(r.statusEmbedVisible);return}let i=r?.statusEmbedAction;i!==`showFrame`&&i!==`dismissFrame`||e||(e=!0,i===`dismissFrame`&&setTimeout(Hi))};return window.addEventListener(`message`,n),()=>window.removeEventListener(`message`,n)},[]),(0,Gi.createPortal)((0,q.jsx)(`iframe`,{ref:e=>{Yi=e},title:`Status notification`,srcDoc:Ji,className:zi.liveHost,style:{visibility:e?`visible`:`hidden`}}),document.body)}var Wi,Gi,q,Ki,qi,Ji,Yi;function Xi(){return(Xi=t((()=>{oe(),O(),Wi=r(),Gi=le(),ki(),Bi(),q=n(),Ki={background:`#e67e22`,text:`#FFFFFF`},qi=`https://hl3hyvhpsn68.statuspage.io`,Ji=`<!doctype html>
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
</html>`,Yi=null})))()}function Zi({groups:e,children:t}){return e?(0,Y.jsx)(ee,{getAuthorizedDesksSync:gt.fromJson(e),children:t}):(0,Y.jsx)(Y.Fragment,{children:t})}function Qi({onOpenShortcuts:e,onOpenAccountSwitch:t,onOpenAbout:n}){return ct({keys:lt,action:e,description:`Show keyboard shortcuts`,group:`Help`}),ct({keys:st,allowInEditable:!0,action:t,description:`Switch account`,group:`Navigation`}),ct({keys:nt,action:n,description:`Open about`,group:`Help`}),null}function $i({children:e}){let[t,n]=(0,J.useState)(va[0].id);return(0,Y.jsx)(`div`,{style:{display:`flex`,flex:1,flexDirection:`column`,alignSelf:`stretch`,width:`100%`,minWidth:0,minHeight:0,height:`var(--crisp-viewport-height, calc(100vh - var(--crisp-chrome-inset-top, 0px)))`,maxHeight:`var(--crisp-viewport-height, calc(100vh - var(--crisp-chrome-inset-top, 0px)))`,overflow:`hidden`},children:(0,Y.jsxs)(rr,{contentWidth:Sn(`s`),children:[(0,Y.jsxs)(Or,{id:`nav`,side:`left`,title:`Keel`,floatingMenuLabel:`Keel`,width:`16rem`,minWidth:`14rem`,maxWidth:`24rem`,children:[(0,Y.jsx)(Pr,{children:`Keel`}),(0,Y.jsx)(Rr,{children:(0,Y.jsx)(qt,{"aria-label":`Keel`,children:va.map(e=>(0,Y.jsx)(Wt,{icon:(0,Y.jsx)(N,{icon:e.icon}),label:e.label,active:t===e.id,onClick:()=>n(e.id)},e.id))})})]}),(0,Y.jsxs)(ir,{children:[(0,Y.jsxs)(ai,{children:[(0,Y.jsx)(si,{}),(0,Y.jsx)(ci,{})]}),(0,Y.jsx)(ar,{children:e})]})]})})}function ea({sidebarItems:e=pt,initialActive:t,logoHref:n=`/`,forceRailHeight:r,registerCommandPalette:i=!0,showItemLabels:a=!0,isExpanded:o=!0,usePreferenceLabels:s=!1,deskGroups:c=_t,hideDesks:l=!1,withWorkspace:u=!1,showAccountIds:d=!0,extraContent:f}){let{preferences:p,setPreferences:m,updatePreferences:h,isLoading:g}=Si({key:sa}),[_,v]=(0,J.useState)(t??e[0]?.id),{runtime:y}=Ot(),[b,x]=(0,J.useState)(ga[0]),[S,ee]=(0,J.useState)(()=>ga.map(e=>e.id)),w=(0,J.useCallback)(e=>{x(e),ee(t=>[e.id,...t.filter(t=>t!==e.id)])},[]),te=(0,J.useMemo)(()=>({selectedAccount:b,recentAccounts:S.flatMap(e=>_a.get(e)??[]),showAccountIds:d,onSelect:w}),[S,b,d,w]),[ne,E]=(0,J.useState)(!1),[re,D]=(0,J.useState)(!1),[O,k]=(0,J.useState)(!1),[ie,ae]=(0,J.useState)(a),[oe,A]=(0,J.useState)(o);(0,J.useEffect)(()=>y.subscribe(()=>{y.getSnapshot().open&&E(!1)}),[y]),(0,J.useEffect)(()=>{ae(a)},[a]),(0,J.useEffect)(()=>{A(o)},[o]);let j=s?p.showItemLabels:ie,M=s?p.isSidebarExpanded:oe,N=(0,J.useMemo)(()=>{if(!p.sidebarItemOrder)return e;let t=new Map(e.map(e=>[e.id,e])),n=new Set(e.filter(e=>!e.isPlatformAdminMenuItem&&(!e.category||e.category===`main`)).map(e=>e.id)),r=new Set,i=[];for(let e of p.sidebarItemOrder){let a=t.get(e);a&&!r.has(e)&&n.has(e)&&(r.add(e),i.push(a))}let a=e.filter(e=>n.has(e.id)&&!r.has(e.id)),o=e.filter(e=>!n.has(e.id)),s=o.filter(e=>e.category===C.home),c=o.filter(e=>e.category===C.aiStudio),l=o.filter(e=>e.category===C.dataFoundation),u=o.filter(e=>e.isPlatformAdminMenuItem);return[...s,...i,...a,...c,...l,...o.filter(e=>e.category===C.misc),...u]},[p.sidebarItemOrder,e]),P=(0,J.useCallback)(t=>{let n=e.flatMap(e=>e.children??[e]).find(e=>e.href===t);n&&v(n.id)},[e]);return(0,Y.jsx)(ot,{children:(0,Y.jsx)(Xe,{getAccounts:async()=>ga,children:(0,Y.jsxs)(Zi,{groups:l?void 0:c,children:[(0,Y.jsx)(Qi,{onOpenShortcuts:()=>D(!0),onOpenAccountSwitch:()=>{let e=!ne;e&&y.close(),E(e)},onOpenAbout:()=>k(!0)}),(0,Y.jsxs)(`div`,{"data-story-halo-nav":r?``:void 0,style:{minHeight:r?`${r}px`:`calc(100vh - var(--crisp-chrome-inset-top, 0px))`,height:r?`${r}px`:void 0,background:`var(--color-background, #f1f5f5)`},children:[r&&(0,Y.jsx)(`style`,{children:`[data-story-halo-nav] [class*="sidebarContainer"] { height: ${r}px !important; }`}),(0,Y.jsxs)(T,{sidebarItems:N,onNavigate:P,logoHref:n,accountMenu:te,isItemActive:e=>e.id===_,isExpanded:M,preferencesReady:!s||!g,onExpandedChange:e=>{A(e),s&&h({isSidebarExpanded:e})},showItemLabels:j,onShowItemLabelsChange:e=>{ae(e),s&&h({showItemLabels:e})},onSidebarItemIdsChange:e=>void h({sidebarItemOrder:e}),onSidebarItemIdsReset:p.sidebarItemOrder?()=>void h({sidebarItemOrder:void 0}):void 0,narrowBarItemIds:p.narrowBarItemIds,onNarrowBarItemIdsChange:e=>void(e?h({narrowBarItemIds:e}):m({...p,narrowBarItemIds:void 0})),renderUserMenu:e=>(0,Y.jsx)(Dt,{user:oa,isAuthenticated:!0,open:e.open,onOpenChange:e.openChange,presentation:e.presentation===`sheet`?`sheet`:`popover`,triggerVariant:`identity`,compactTrigger:e.layout===`stack`,desk:e.desk,onLogout:()=>console.info(`[HaloNav story] logout triggered`),navItems:ut,onNavItemNavigate:e=>P(e.href),onKeyboardShortcuts:()=>D(!0),keyboardShortcutsDisplayKeys:ca,keyboardShortcutsAriaKeyShortcuts:la,onSwitchAccount:()=>E(!0),switchAccountDisplayKeys:ma,switchAccountAriaKeyShortcuts:ha,onAbout:()=>k(!0),aboutDisplayKeys:fa,aboutAriaKeyShortcuts:pa,preferencesDisplayKeys:ua,preferencesAriaKeyShortcuts:da}),children:[i&&(0,Y.jsx)(Qe,{runtime:y}),u?(0,Y.jsx)($i,{children:(0,Y.jsxs)(`div`,{style:{padding:32,color:`var(--color-foreground, #334347)`},children:[(0,Y.jsx)(`h1`,{style:{marginTop:0},children:`HaloNav + Workspace`}),(0,Y.jsx)(`p`,{style:{maxWidth:640},children:`The rail's width tween resizes this Workspace on every frame. Toggle the chevron with the panel docked, floating, and collapsed to profile the combined cost.`}),f]})}):(0,Y.jsxs)(`main`,{style:{padding:32,color:`var(--color-foreground, #334347)`},children:[(0,Y.jsx)(`h1`,{style:{marginTop:0},children:`HaloNav`}),(0,Y.jsxs)(`p`,{style:{maxWidth:640},children:[`Partitioned rail with Halo Agentic AI and a Data Foundation menu. Desks, when configured, are the first row of the user menu. The chevron expands the list menu or collapses to the sidebar. Right-click the rail for`,` `,(0,Y.jsx)(`strong`,{children:`Toggle item labels`}),` — that only affects collapsed captions under the icons.`]}),f]})]}),(0,Y.jsx)(et,{open:ne,onOpenChange:E,onChange:w,selectedId:b?.id}),(0,Y.jsx)(Ct,{open:re,onOpenChange:D}),(0,Y.jsx)(yi,{open:O,onOpenChange:k})]})]})})})}function ta(e){return aa(),(0,Y.jsx)(ea,{...e})}function na(e){return`data:image/svg+xml,${encodeURIComponent(re(e,{attributes:{xmlns:`http://www.w3.org/2000/svg`}}).html[0])}`}function ra({sample:e}){let[t,n]=(0,J.useState)(!0);return(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsxs)(`p`,{style:{maxWidth:640},children:[`A sample status.gocrisp.com `,e,` as production apps show it. The card matches the size, position, layout, and colours of the Statuspage embed. The live embed is an iframe that only Statuspage can fill, so this story uses a replica. Dismissing it in an app hides it in every app on the same domain until a new incident or maintenance is posted.`]}),(0,Y.jsx)(y,{onClick:()=>n(!0),disabled:t,children:`Show status notification`}),t&&(0,Y.jsx)(Vi,{...Ma[e],onDismiss:()=>n(!1)})]})}function ia(){return(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(Ui,{}),(0,Y.jsxs)(`p`,{style:{maxWidth:640},children:[`This story loads the real Statuspage embed script, the one `,(0,Y.jsx)(`code`,{children:`mount`}),` adds in production, in a frame of its own. With no open incident, Statuspage shows its “Status embed installed correctly” placeholder and hides it again within about a minute. During a real incident the frame shows that incident instead. Needs network access to status.gocrisp.com.`]}),(0,Y.jsx)(y,{onClick:Hi,children:`Show live embed`})]})}var J,Y,aa,X,Z,Q,$,oa,sa,ca,la,ua,da,fa,pa,ma,ha,ga,_a,va,ya,ba,xa,Sa,Ca,wa,Ta,Ea,Da,Oa,ka,Aa,ja,Ma,Na,Pa,Fa,Ia,La,Ra,za,Ba,Va,Ha,Ua,Wa,Ga,Ka,qa,Ja;function Ya(){return(Ya=t((()=>{_(),Bn(),Yt(),Kt(),pr(),Qr(),li(),oe(),pe(),M(),O(),J=r(),Ye(),Di(),dt(),w(),Xi(),it(),bi(),$e(),kt(),Ze(),St(),Et(),mt(),te(),ne(),Ti(),Tt(),Y=n(),{useArgs:aa}=__STORYBOOK_MODULE_PREVIEW_API__,{expect:X,userEvent:Z,waitFor:Q,within:$}=__STORYBOOK_MODULE_TEST__,oa={name:`Allan Brown`,email:`allanbrown@acme.com`,given_name:`Allan`},sa=`HaloNav_preferences_storybook_v1`,ca=at(lt),la=tt(lt),ua=at(rt),da=tt(rt),fa=at(nt),pa=tt(nt),ma=at(st),ha=tt(st),ga=[{id:`80548`,name:`ACME Demo Company`},{id:`80001`,name:`Acme Grocery`},{id:`80002`,name:`Bright Farms`},{id:`80003`,name:`Canyon Market`},{id:`80004`,name:`Delta Provisions and Specialty Foods Cooperative`},{id:`80005`,name:`Evergreen Pantry`},{id:`80006`,name:`Fieldstone Dairy`}],_a=new Map(ga.map(e=>[e.id,e])),va=[{id:`home`,label:`Home`,icon:ce},{id:`protected`,label:`Protected`,icon:ie},{id:`sharable`,label:`Sharable entities`,icon:A},{id:`malloy`,label:`Malloy query`,icon:ae},{id:`desk`,label:`Desk`,icon:j}],ya={title:`Common/HaloNav`,component:ea,render:ta,parameters:{layout:`fullscreen`},argTypes:{sidebarItems:{control:!1,table:{disable:!0}},deskGroups:{control:!1,table:{disable:!0}},extraContent:{control:!1,table:{disable:!0}},forceRailHeight:{control:!1,table:{disable:!0}}},args:{registerCommandPalette:!0,showItemLabels:!0,isExpanded:!0,hideDesks:!1,showAccountIds:!0}},ba={args:{usePreferenceLabels:!0,deskGroups:_t},parameters:{docs:{description:{story:`Categorized mocks, four desk groups, Data Foundation menu, Halo Agentic AI, search, and user menu. The header chevron expands the 216px list or collapses to the sidebar. Toggle item labels only changes captions in the collapsed sidebar.`}}}},xa=`Below the tablet stop (width < 64rem) the rail becomes a bottom bar: three items (Halo Agentic AI first by default), Search and Menu. Menu opens a panel from the left, over the page, with every section, the account view and the bottom bar picker (pencil). Switch the toolbar viewport to compare tablet, phone and desktop.`,Sa={name:`Narrow: tablet`,globals:{viewport:{value:`tablet`,isRotated:!1}},args:{usePreferenceLabels:!0},parameters:{docs:{description:{story:xa}}}},Ca={name:`Narrow: phone`,globals:{viewport:{value:`mobile2`,isRotated:!1}},args:{usePreferenceLabels:!0},parameters:{docs:{description:{story:xa}}}},wa={name:`Narrow: Menu open`,globals:{viewport:{value:`mobile2`,isRotated:!1}},args:{usePreferenceLabels:!0},play:async({canvasElement:e})=>{let t=$(e),n=$(e.ownerDocument.body);await Z.click(await t.findByRole(`button`,{name:`Menu`}));let r=await n.findByRole(`dialog`);await X($(r).getByRole(`heading`,{name:`Data Foundation`})).toBeVisible()}},Ta={name:`Narrow: account view`,globals:{viewport:{value:`mobile2`,isRotated:!1}},args:{usePreferenceLabels:!0},play:async({canvasElement:e})=>{let t=$(e),n=$(e.ownerDocument.body);await Z.click(await t.findByRole(`button`,{name:`Menu`}));let r=await n.findByRole(`dialog`);await Z.click($(r).getByRole(`button`,{name:new RegExp(oa.name??``)})),await X($(r).getByRole(`heading`,{name:`Account`})).toBeVisible()}},Ea={name:`Narrow: bottom bar picker`,globals:{viewport:{value:`mobile2`,isRotated:!1}},args:{usePreferenceLabels:!0},play:async({canvasElement:e})=>{let t=$(e),n=$(e.ownerDocument.body);await Z.click(await t.findByRole(`button`,{name:`Menu`}));let r=await n.findByRole(`dialog`);await Z.click($(r).getByRole(`button`,{name:`Choose bottom bar items`})),await X($(r).getByRole(`heading`,{name:`Bottom bar`})).toBeVisible()}},Da={name:`UNFI resources`,args:{sidebarItems:[...pt,{id:`resources`,name:`Resources`,category:`misc`,icon:na(fe),children:[{id:`docs`,name:`Knowledge base`,description:`Detailed articles to solve your queries.`,icon:na(k),href:`https://docs.gocrisp.com/docs/support/articles-UNFI-Insights-overview`,isExternal:!0},{id:`academy`,name:`Academy`,description:`Tutorials to master the product.`,icon:na(D),href:`https://academy.gocrisp.com/?access_code=insightsresources`,isExternal:!0},{id:`updates`,name:`Recent updates`,description:`Our latest features and improvements.`,icon:na(de),href:`https://docs.gocrisp.com/docs/support/articles-UNFI-Insights-product-updates`,isExternal:!0}]},{id:`crisp`,name:`Crisp`,category:`misc`,icon:Ei,href:`https://gocrisp.com`,isExternal:!0}]}},Oa={args:{sidebarItems:[...pt,{id:`dock:accounts`,name:`Manage accounts`,href:`/admin/accounts`,icon:ut[0].icon,isPlatformAdminMenuItem:!0},{id:`keel:jobs`,name:`Platform jobs`,href:`/admin/jobs`,icon:ut[1].icon,isPlatformAdminMenuItem:!0}]},play:async({canvasElement:e})=>{let t=$(e),n=$(e.ownerDocument.body),r=t.getByRole(`button`,{name:`Platform Admin`});await X(r).not.toHaveAttribute(`data-active`),await Z.click(r);let i=await n.findByRole(`menu`,{name:`Platform Admin`});await Q(()=>{X($(i).getByRole(`menuitem`,{name:`Manage accounts`})).toBeVisible(),X($(i).getByRole(`menuitem`,{name:`Platform jobs`})).toBeVisible()}),await Z.click(r),await Q(()=>X(n.queryByRole(`menu`,{name:`Platform Admin`})).toBeNull()),await X(r).not.toHaveAttribute(`data-active`),r.blur()}},ka={args:Oa.args,play:async({canvasElement:e})=>{let t=$(e),n=$(e.ownerDocument.body),r=t.getByRole(`button`,{name:`Platform Admin`});r.focus(),await Z.keyboard(`{ArrowDown}`);let i=await n.findByRole(`menuitem`,{name:`Manage accounts`}),a=n.getByRole(`menuitem`,{name:`Platform jobs`});await Q(()=>X(i).toHaveFocus()),await Z.keyboard(`{ArrowDown}`),await X(a).toHaveFocus(),await Z.keyboard(`{Home}`),await X(i).toHaveFocus(),await Z.keyboard(`{End}`),await X(a).toHaveFocus(),await Z.keyboard(`{Escape}`),await Q(()=>X(r).toHaveFocus()),await Q(()=>X(n.queryByRole(`menu`,{name:`Platform Admin`})).toBeNull()),await Z.keyboard(`{ArrowUp}`),await Q(()=>X(n.getByRole(`menuitem`,{name:`Platform jobs`})).toHaveFocus()),await Z.tab(),await Q(()=>X(n.queryByRole(`menu`,{name:`Platform Admin`})).toBeNull()),await X(t.getByRole(`button`,{name:`Allan Brown`})).toHaveFocus(),await X(r).not.toHaveAttribute(`data-active`)}},Aa={args:{...Oa.args,isExpanded:!1,forceRailHeight:450},play:async({canvasElement:e})=>{let t=$(e),n=t.getByRole(`complementary`,{name:`Application navigation`}),r=t.getByRole(`button`,{name:`Account`});await Q(()=>X(n.scrollHeight).toBeGreaterThan(n.clientHeight)),r.focus(),await Q(()=>{let e=n.getBoundingClientRect(),t=r.getBoundingClientRect();X(t.top).toBeGreaterThanOrEqual(e.top),X(t.bottom).toBeLessThanOrEqual(e.bottom)}),await Z.click(r);let i=$(e.ownerDocument.body);await X(await i.findByRole(`menu`,{name:/^Account(?: menu)?$/})).toBeVisible(),await Z.keyboard(`{Escape}`),t.getByRole(`button`,{name:`Platform Admin`}).focus(),await Z.keyboard(`{ArrowDown}`),await Q(()=>X(i.getByRole(`menuitem`,{name:`Manage accounts`})).toHaveFocus()),await Z.keyboard(`{Escape}`)}},ja={name:`With Workspace`,args:{withWorkspace:!0,usePreferenceLabels:!0},parameters:{docs:{description:{story:'The rail with a keel-shaped cabbage Workspace under it: `contentWidth={maxWidth("s")}`, a docked left panel, and a toolbar combo labelled Keel. Collapsing the panel shows the expand icon beside the Keel menu button. This is the composition every remote ships, and the target for profiling the expand / collapse tween.'}}}},Ma={incident:{title:`Degraded performance loading Dock dashboards`,context:`Last updated 4 minutes ago`},maintenance:{title:`Scheduled maintenance: data pipeline upgrade`,context:`Last updated 1 hour ago`}},Na={name:`Status notification: incident`,args:{withWorkspace:!0,usePreferenceLabels:!0,extraContent:(0,Y.jsx)(ra,{sample:`incident`})},parameters:{docs:{description:{story:"HaloNav and a Workspace with a sample status.gocrisp.com incident in the bottom-left corner, where `mount` shows it in production. The card replicates the Statuspage embed frame. See `statusNotifications` in docs/federation.md."}}},play:async({canvasElement:e})=>{let t=$(e.ownerDocument.body),n=t.getByRole(`complementary`,{name:`Status notification`});await X(n).toHaveTextContent(Ma.incident.title),await Z.click($(n).getByRole(`button`,{name:`Dismiss`})),await Q(()=>X(t.queryByRole(`complementary`,{name:`Status notification`})).toBeNull()),await Z.click(t.getByRole(`button`,{name:`Show status notification`})),await X(t.getByRole(`complementary`,{name:`Status notification`})).toBeVisible()}},Pa={name:`Status notification: maintenance`,args:{withWorkspace:!0,usePreferenceLabels:!0,extraContent:(0,Y.jsx)(ra,{sample:`maintenance`})},parameters:{docs:{description:{story:`The same replica with a sample scheduled maintenance. Statuspage uses one colour for every event on this page.`}}}},Fa={name:`Status notification: live embed`,args:{withWorkspace:!0,usePreferenceLabels:!0,extraContent:(0,Y.jsx)(ia,{})},parameters:{docs:{description:{story:"HaloNav and a Workspace with the real status.gocrisp.com embed. The script runs in an iframe placed where the embed draws its frame, so leaving the story removes the script, its listeners, and any download still in flight. The empty placeholder is forced on screen through the `statusEmbedTest` hook. A real incident shows itself, and closing it is left alone."}}}},Ia={name:`Expand collapse regression`,args:{isExpanded:!0,showItemLabels:!0,usePreferenceLabels:!1,withWorkspace:!0},play:async({canvasElement:e})=>{let t=$(e),n=t.getByTestId(`halo-nav-rail`);await Q(()=>X(n.dataset.motion).toBe(`ready`));for(let r of[!1,!0,!1,!0]){await Z.click(t.getByRole(`button`,{name:r?`Expand sidebar`:`Collapse sidebar`})),await Q(()=>{X(n.dataset.motion).toBe(`ready`),X(n.dataset.layout).toBeUndefined(),X(n.getBoundingClientRect().width).toBe(r?216:80)});let i=r?`row`:`column`,a=e.ownerDocument.defaultView,o=n.querySelectorAll(`.${wt.railButton}`);await X(o.length).toBeGreaterThan(0);for(let e of o)await X(a.getComputedStyle(e).flexDirection).toBe(i);let s=n.querySelector(`.${wt.header}`);await X(a.getComputedStyle(s).flexDirection).toBe(i)}}},La={name:`Collapsed sidebar`,args:{isExpanded:!1,showItemLabels:!0},parameters:{docs:{description:{story:`~80px sidebar with captions under the icons. Toggle item labels from the context menu to switch to icon-only tooltips.`}}}},Ra={name:`Account menu`,args:{isExpanded:!1,showAccountIds:!0},parameters:{docs:{description:{story:`Hover or keyboard-focus the logo. The menu shows the current account (the ID copies on click, for internal users) and recent accounts to switch to. It stays open while the pointer moves into it.`}}}},za={name:`Account menu (external user)`,args:{isExpanded:!1,showAccountIds:!1},parameters:{docs:{description:{story:`Without internal access the menu shows account names only.`}}}},Ba={name:`Item labels off`,args:{isExpanded:!1,showItemLabels:!1},parameters:{docs:{description:{story:`Collapsed icon-only sidebar. Captions are omitted; hover a control for a tooltip. Expand still opens the 216px list.`}}}},Va={name:`With overspill`,args:{sidebarItems:ht,forceRailHeight:640,isExpanded:!0,showItemLabels:!0},parameters:{docs:{description:{story:`Overspill applies only to main items. Halo Agentic AI stays fully visible.`}}}},Ha={args:{...Va.args,sidebarItems:[...ht,{id:`help`,name:`Help`,href:`/help`,description:`Find answers to product questions.`}]},play:async({canvasElement:e})=>{let t=$(e.ownerDocument.body),n=await $(e).findByRole(`button`,{name:/^More \(\d+\)$/});await Z.click(n);let r=await t.findByText(`Find answers to product questions.`),i=t.getByRole(`menu`);await Q(()=>{X(r).toBeVisible();let{left:t,right:n}=i.getBoundingClientRect();X(t).toBeGreaterThanOrEqual(0),X(n).toBeLessThanOrEqual(e.ownerDocument.documentElement.clientWidth)})}},Ua={args:{deskGroups:_t}},Wa={args:{deskGroups:ft}},Ga={name:`Without desks getter`,args:{hideDesks:!0}},Ka={name:`Missing category sections`,args:{sidebarItems:pt.filter(e=>e.category!==C.home&&e.category!==C.aiStudio&&e.category!==C.dataFoundation),hideDesks:!0,registerCommandPalette:!1},parameters:{docs:{description:{story:`Empty home, Halo Agentic AI, and Data Foundation blocks are omitted.`}}}},qa={parameters:{docs:{story:{inline:!1}}},args:{brand:`unfi`,isExpanded:!0,usePreferenceLabels:!1,initialActive:pt[0].id},argTypes:{brand:{options:[`crisp`,`unfi`,`chex`,`dot`],control:{type:`select`,labels:{crisp:`Crisp (no brand)`,unfi:`UNFI`,chex:`Chex`,dot:`Dot`}}}},render:function(e){return(0,J.useLayoutEffect)(()=>{let t=Ke(document.documentElement.dataset.brand);return qe(Ke(e.brand)),()=>qe(t)},[e.brand]),(0,Y.jsx)(ea,{...e})}},Ja=`Overview.NarrowTablet.NarrowPhone.NarrowMenu.NarrowAccount.NarrowBarPicker.Resources.PlatformAdmin.PlatformAdminKeyboard.PlatformAdminShortRail.WithWorkspace.StatusNotificationIncident.StatusNotificationMaintenance.StatusNotificationLive.ExpandCollapseRegression.Collapsed.AccountMenu.AccountMenuExternalUser.ItemLabelsOff.WithOverspill.WithOverspillDescriptions.MultiGroupDesks.SingleGroupDesks.WithoutDesksGetter.MissingCategorySections.BrandPreview`.split(`.`),ba.parameters={...ba.parameters,docs:{...ba.parameters?.docs,source:{originalSource:`{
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
}`,...ba.parameters?.docs?.source}}},Sa.parameters={...Sa.parameters,docs:{...Sa.parameters?.docs,source:{originalSource:`{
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
}`,...Sa.parameters?.docs?.source}}},Ca.parameters={...Ca.parameters,docs:{...Ca.parameters?.docs,source:{originalSource:`{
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
}`,...Ca.parameters?.docs?.source}}},wa.parameters={...wa.parameters,docs:{...wa.parameters?.docs,source:{originalSource:`{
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
}`,...wa.parameters?.docs?.source}}},Ta.parameters={...Ta.parameters,docs:{...Ta.parameters?.docs,source:{originalSource:`{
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
}`,...Ta.parameters?.docs?.source}}},Ea.parameters={...Ea.parameters,docs:{...Ea.parameters?.docs,source:{originalSource:`{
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
}`,...Ea.parameters?.docs?.source}}},Da.parameters={...Da.parameters,docs:{...Da.parameters?.docs,source:{originalSource:`{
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
}`,...Da.parameters?.docs?.source}}},Oa.parameters={...Oa.parameters,docs:{...Oa.parameters?.docs,source:{originalSource:`{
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
}`,...Oa.parameters?.docs?.source}}},ka.parameters={...ka.parameters,docs:{...ka.parameters?.docs,source:{originalSource:`{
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
}`,...ka.parameters?.docs?.source}}},Aa.parameters={...Aa.parameters,docs:{...Aa.parameters?.docs,source:{originalSource:`{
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
}`,...Aa.parameters?.docs?.source}}},ja.parameters={...ja.parameters,docs:{...ja.parameters?.docs,source:{originalSource:`{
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
}`,...ja.parameters?.docs?.source}}},Na.parameters={...Na.parameters,docs:{...Na.parameters?.docs,source:{originalSource:`{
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
}`,...Na.parameters?.docs?.source}}},Pa.parameters={...Pa.parameters,docs:{...Pa.parameters?.docs,source:{originalSource:`{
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
}`,...Pa.parameters?.docs?.source}}},Fa.parameters={...Fa.parameters,docs:{...Fa.parameters?.docs,source:{originalSource:`{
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
}`,...Fa.parameters?.docs?.source}}},Ia.parameters={...Ia.parameters,docs:{...Ia.parameters?.docs,source:{originalSource:`{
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
}`,...Ia.parameters?.docs?.source}}},La.parameters={...La.parameters,docs:{...La.parameters?.docs,source:{originalSource:`{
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
}`,...La.parameters?.docs?.source}}},Ra.parameters={...Ra.parameters,docs:{...Ra.parameters?.docs,source:{originalSource:`{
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
}`,...Ra.parameters?.docs?.source}}},za.parameters={...za.parameters,docs:{...za.parameters?.docs,source:{originalSource:`{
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
}`,...za.parameters?.docs?.source}}},Ba.parameters={...Ba.parameters,docs:{...Ba.parameters?.docs,source:{originalSource:`{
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
}`,...Ba.parameters?.docs?.source}}},Va.parameters={...Va.parameters,docs:{...Va.parameters?.docs,source:{originalSource:`{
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
}`,...Va.parameters?.docs?.source}}},Ha.parameters={...Ha.parameters,docs:{...Ha.parameters?.docs,source:{originalSource:`{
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
}`,...Ha.parameters?.docs?.source}}},Ua.parameters={...Ua.parameters,docs:{...Ua.parameters?.docs,source:{originalSource:`{
  args: {
    deskGroups: MOCK_DESK_GROUPS
  }
}`,...Ua.parameters?.docs?.source}}},Wa.parameters={...Wa.parameters,docs:{...Wa.parameters?.docs,source:{originalSource:`{
  args: {
    deskGroups: MOCK_SINGLE_DESK_GROUP
  }
}`,...Wa.parameters?.docs?.source}}},Ga.parameters={...Ga.parameters,docs:{...Ga.parameters?.docs,source:{originalSource:`{
  name: 'Without desks getter',
  args: {
    hideDesks: true
  }
}`,...Ga.parameters?.docs?.source}}},Ka.parameters={...Ka.parameters,docs:{...Ka.parameters?.docs,source:{originalSource:`{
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
}`,...Ka.parameters?.docs?.source}}},qa.parameters={...qa.parameters,docs:{...qa.parameters?.docs,source:{originalSource:`{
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
}`,...qa.parameters?.docs?.source}}}})))()}Ya();export{Ra as AccountMenu,za as AccountMenuExternalUser,qa as BrandPreview,La as Collapsed,Ia as ExpandCollapseRegression,Ba as ItemLabelsOff,Ka as MissingCategorySections,Ua as MultiGroupDesks,Ta as NarrowAccount,Ea as NarrowBarPicker,wa as NarrowMenu,Ca as NarrowPhone,Sa as NarrowTablet,ba as Overview,Oa as PlatformAdmin,ka as PlatformAdminKeyboard,Aa as PlatformAdminShortRail,Da as Resources,Wa as SingleGroupDesks,Na as StatusNotificationIncident,Fa as StatusNotificationLive,Pa as StatusNotificationMaintenance,Va as WithOverspill,Ha as WithOverspillDescriptions,ja as WithWorkspace,Ga as WithoutDesksGetter,Ja as __namedExportsOrder,ya as default};