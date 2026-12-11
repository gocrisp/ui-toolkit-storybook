import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{a as t,i as n,n as r,s as i,x as a}from"./iframe-C4jzlWYH.js";import{a as o,c as s,n as c,o as l,s as ee,t as u}from"./PreferencesDialog-EYNvsK6g.js";import{r as d,t as f}from"./button-CTDJCTLO.js";import{n as te,t as ne}from"./HaloNav-k5y2wshw.js";import{a as re,c as ie,i as ae,l as oe,o as se,r as p,s as ce,t as le}from"./OmniSearch-D-zdounx.js";import{n as m,t as ue}from"./AccountSelectBase-DJGLUYdY.js";import{f as h,h as de,m as fe}from"./keys-CnxqB0Sp.js";import{f as pe,i as me,r as he}from"./usePaletteNavigation-DMUnWIZr.js";import{i as ge,n as _e,r as ve,t as ye}from"./usePaletteFixture-pVAgBCKV.js";var be,xe,Se,Ce,we,Te,Ee,De,Oe,ke,Ae,je,Me,Ne,g;function _(){return(_=e((()=>{be=`_page_sw17h_1`,xe=`_header_sw17h_8`,Se=`_eyebrow_sw17h_21`,Ce=`_actions_sw17h_31`,we=`_workflows_sw17h_32`,Te=`_surface_sw17h_37`,Ee=`_location_sw17h_48`,De=`_controls_sw17h_52`,Oe=`_checkbox_sw17h_71`,ke=`_columns_sw17h_75`,Ae=`_log_sw17h_80`,je=`_sectionTitle_sw17h_88`,Me=`_notification_sw17h_89`,Ne=`_execution_sw17h_100`,g={page:be,header:xe,eyebrow:Se,actions:Ce,workflows:we,surface:Te,location:Ee,controls:De,checkbox:Oe,columns:ke,log:Ae,sectionTitle:je,notification:Me,execution:Ne}})))()}function Pe(e){return new Promise((t,n)=>{e.throwIfAborted();let r=()=>{clearTimeout(i),n(new DOMException(`Cancelled`,`AbortError`))},i=setTimeout(()=>{e.removeEventListener(`abort`,r),t()},700);e.addEventListener(`abort`,r,{once:!0})})}function Fe(e,t,n){let r=`cache-demo/${e.toLowerCase()}@1`,i=t;return pe({type:r,label:e,scope:`global`,...n===`clear`?{async clearCache({signal:e}){await Pe(e),i=[]}}:{async refreshCache({signal:e}){await Pe(e),i=t}},async query(e,r){let a=t=>({items:t.filter(t=>t.toLowerCase().includes(e.text.toLowerCase())).slice(0,e.limit).map(e=>({id:e,value:e,relevance:1,lastAccessed:100}))});return n===`clear`&&e.text.trim().length!==1&&(r.publish(a(i)),await r.waitForSearchIdle(),await Pe(r.signal),i=t),a(i)},toReference:e=>({type:r,id:e}),getListItemContent:t=>({label:t,category:e}),getInputDisplayContent:e=>({label:e}),activate:async()=>({type:`completed`})})}function Ie(){let[e]=(0,Le.useState)(()=>({leases:0,runtime:ve({plugins:[{id:`cache-demo`,apiVersion:1,entities:[Fe(`Accounts`,[`ACME Demo Company`,`Bright Farms`],`refresh`),Fe(`Users`,[`Alex Morgan`,`Amara Okafor`],`clear`),Fe(`Boards`,[`Acme Sales`,`Inventory`],`clear`)],commands:[]}],services:{request:async()=>void 0,navigate:()=>{},notify:()=>{}}})}));return(0,Le.useEffect)(()=>(e.leases++,e.runtime.open(),()=>{e.leases--,queueMicrotask(()=>{e.leases||e.runtime.dispose()})}),[e]),(0,v.jsxs)(de,{children:[(0,v.jsx)(`main`,{className:g.page,children:(0,v.jsxs)(`header`,{className:g.header,children:[(0,v.jsxs)(`div`,{children:[(0,v.jsx)(`h1`,{children:`Provider cache controls`}),(0,v.jsx)(`p`,{children:`Open preferences to refresh Accounts or clear the partial Users and Boards caches. Accounts search stays local. Users and Boards repopulate their caches during search. These fixture operations take 700 ms and never contact a backend.`})]}),(0,v.jsx)(f,{onClick:()=>e.runtime.open(),children:`Open Search`})]})}),(0,v.jsx)(le,{runtime:e.runtime})]})}var Le,v;function Re(){return(Re=e((()=>{d(),Le=a(),ge(),h(),p(),_(),v=r()})))()}function ze({enabled:e,action:t}){return fe({keys:`mod+alt+r`,description:`Fixture page refresh`,enabled:e,action:t}),null}function Be({scenario:e=`playground`,autoOpen:t=!1}){let[n,r]=(0,y.useState)([]),[i,a]=(0,y.useState)(`/a/acme`),o=_e({onNavigate:a,onNotify:e=>r(t=>[...t.slice(-4),e])}),{runtime:s,store:c}=o,l=(0,y.useSyncExternalStore)(s.subscribe,s.getSnapshot,s.getSnapshot),ee=(0,y.useSyncExternalStore)(c.subscribe,c.getSnapshot,c.getSnapshot),[u,d]=(0,y.useState)(c.config),[te,re]=(0,y.useState)(`normal`),[ie,ae]=(0,y.useState)(!1),[oe,se]=(0,y.useState)(20),[p,ce]=(0,y.useState)(e===`shortcuts`),m=e=>{c.configure(e),d(c.config),s.refresh()};(0,y.useEffect)(()=>{s.setContext({sessionKey:`fixture-reset`}),c.reset();let n=e===`loading`?{latency:2500,userLatency:2500}:e===`failures`?{failedProvider:`board`}:e===`races`?{large:!0,outOfOrder:!0,ignoreAbort:!0}:e===`pagination`?{large:!0}:e===`permissions`?{permission:`viewer`}:e===`empty`?{empty:!0}:{};c.configure(n),d(c.config);let r=e===`registry`?`conflict`:`normal`;o.registryScenario(r),re(r),s.setContext(o.context);let i={link:`operations/link`,rename:`boards/rename`,primitives:`boards/refresh`,archive:`boards/archive`,background:`operations/export`};ce(e===`shortcuts`);let a,l=setTimeout(()=>{t&&(s.open(e===`pagination`?`boards/boards`:e===`users`||e===`progressive`?`directory/users`:i[e]||e===`settings`?`commands`:`all`),e===`relevance`&&s.setQuery(`re`),e===`loading`&&s.setQuery(`hana`),e===`progressive`&&s.setQuery(`al`),i[e]&&(a=setTimeout(()=>{s.startCommand(i[e])},0)))},20);return()=>{clearTimeout(l),clearTimeout(a)}},[e,t,o,s,c]);let ue=()=>{s.close(),s.setContext({sessionKey:`fixture-reset`}),c.reset(),d(c.config),o.registryScenario(`normal`),re(`normal`),s.setLimit(20),se(20),ce(!1),s.setDelimiter(` `),s.setContext(o.context),r([]),a(`/a/acme`),e===`progressive`&&(s.open(`directory/users`),s.setQuery(`al`))},[h,fe]=Ve[e];return(0,b.jsxs)(de,{children:[(0,b.jsx)(ze,{enabled:p,action:()=>c.log(`Shortcut handled by the fixture page`)}),(0,b.jsx)(he,{runtime:s,persistPreferences:!1,children:(0,b.jsxs)(ne,{sidebarItems:[],onNavigate:e=>a(e),isExpanded:ie,onExpandedChange:ae,children:[(0,b.jsx)(le,{},l.context.activeAppId),(0,b.jsxs)(`main`,{className:g.page,children:[(0,b.jsxs)(`header`,{className:g.header,children:[(0,b.jsxs)(`div`,{children:[(0,b.jsx)(`p`,{className:g.eyebrow,children:`COMMAND PALETTE · FIXTURE PLAYGROUND`}),(0,b.jsx)(`h1`,{children:h}),(0,b.jsx)(`p`,{children:fe})]}),(0,b.jsxs)(`div`,{className:g.actions,children:[(0,b.jsx)(f,{onClick:()=>s.open(),children:`Open Search`}),(0,b.jsx)(f,{variant:`outline`,onClick:()=>s.open(`commands`),children:`Commands`})]})]}),(0,b.jsxs)(`section`,{className:g.surface,"aria-label":`Fixture workspace`,children:[(0,b.jsx)(`h2`,{children:`Workspace`}),(0,b.jsx)(`p`,{className:g.location,children:i}),(0,b.jsxs)(`div`,{className:g.actions,children:[(0,b.jsx)(f,{variant:`secondary`,onClick:()=>{c.access(`inventory`,l.context),a(`/a/acme/boards/inventory`),s.setContext({...l.context,pathname:`/a/acme/boards/inventory`})},children:`Open Inventory outside palette`}),(0,b.jsxs)(f,{variant:`outline`,onClick:()=>s.setContext({...l.context,activeAppId:l.context.activeAppId===`boards`?`directory`:`boards`}),children:[`Switch simulated app (`,l.context.activeAppId,`)`]})]}),n.map((e,t)=>(0,b.jsxs)(`div`,{className:g.notification,role:`status`,children:[(0,b.jsx)(`span`,{children:e.message}),e.open&&(0,b.jsx)(f,{size:`sm`,onClick:()=>{e.open().catch(()=>c.log(`This result belongs to an expired session.`))},children:`Open result`})]},`${e.invocationId}-${t}`)),l.executions.map(e=>(0,b.jsxs)(`p`,{className:g.execution,children:[e.label,`: `,e.state,e.message?` · ${e.message}`:``]},e.id))]}),(0,b.jsxs)(`section`,{className:g.surface,"aria-label":`Demo controls`,children:[(0,b.jsxs)(`div`,{className:g.sectionTitle,children:[(0,b.jsx)(`h2`,{children:`Demo controls`}),(0,b.jsx)(f,{variant:`ghost`,size:`sm`,onClick:ue,children:`Reset demo`})]}),(0,b.jsxs)(`div`,{className:g.controls,children:[(0,b.jsxs)(`label`,{children:[`Account`,(0,b.jsxs)(`select`,{value:l.context.accountId??``,onChange:e=>s.setContext({...l.context,accountId:e.target.value||void 0}),children:[(0,b.jsx)(`option`,{value:``,children:`No account`}),c.records.filter(e=>e.kind===`account`).map(e=>(0,b.jsx)(`option`,{value:e.id,children:e.label},e.id))]})]}),(0,b.jsxs)(`label`,{children:[`Identity`,(0,b.jsxs)(`select`,{value:l.context.sessionKey,onChange:e=>{r([]),s.setContext({...l.context,sessionKey:e.target.value})},children:[(0,b.jsx)(`option`,{value:`fixture-alex`,children:`Alex`}),(0,b.jsx)(`option`,{value:`fixture-sam`,children:`Sam`})]})]}),(0,b.jsxs)(`label`,{children:[`Permissions`,(0,b.jsxs)(`select`,{value:u.permission,onChange:e=>m({permission:e.target.value}),children:[(0,b.jsx)(`option`,{value:`editor`,children:`Editor`}),(0,b.jsx)(`option`,{value:`viewer`,children:`Viewer`})]})]}),(0,b.jsxs)(`label`,{children:[`Other provider latency`,(0,b.jsxs)(`select`,{value:u.latency,onChange:e=>m({latency:Number(e.target.value)}),children:[(0,b.jsx)(`option`,{value:0,children:`Immediate`}),(0,b.jsx)(`option`,{value:120,children:`120 ms`}),(0,b.jsx)(`option`,{value:1e3,children:`1 second`}),(0,b.jsx)(`option`,{value:2500,children:`2.5 seconds`}),(0,b.jsx)(`option`,{value:4e3,children:`4 seconds · timeout`})]})]}),(0,b.jsxs)(`label`,{children:[`User full search`,(0,b.jsxs)(`select`,{value:u.userLatency,onChange:e=>m({userLatency:Number(e.target.value)}),children:[(0,b.jsx)(`option`,{value:0,children:`Immediate`}),(0,b.jsx)(`option`,{value:1e3,children:`1 second`}),(0,b.jsx)(`option`,{value:2500,children:`2.5 seconds`}),(0,b.jsx)(`option`,{value:4e3,children:`4 seconds · cached results stay usable`}),(0,b.jsx)(`option`,{value:16e3,children:`16 seconds · completion timeout`})]})]}),(0,b.jsxs)(`label`,{children:[`Failed provider`,(0,b.jsxs)(`select`,{value:u.failedProvider,onChange:e=>m({failedProvider:e.target.value}),children:[(0,b.jsx)(`option`,{value:``,children:`None`}),(0,b.jsx)(`option`,{value:`board`,children:`Boards`}),(0,b.jsx)(`option`,{value:`account`,children:`Accounts`}),(0,b.jsx)(`option`,{value:`organization`,children:`Organizations`}),(0,b.jsx)(`option`,{value:`user`,children:`Users`})]})]}),(0,b.jsxs)(`label`,{children:[`Action failure`,(0,b.jsxs)(`select`,{value:u.actionFailure,onChange:e=>m({actionFailure:e.target.value}),children:[(0,b.jsx)(`option`,{value:`none`,children:`None`}),(0,b.jsx)(`option`,{value:`server`,children:`Server failure`}),(0,b.jsx)(`option`,{value:`parameter`,children:`Invalid name`})]})]}),(0,b.jsxs)(`label`,{children:[`Entity limit`,(0,b.jsxs)(`select`,{value:oe,onChange:e=>{let t=Number(e.target.value);se(t),s.setLimit(t)},children:[(0,b.jsx)(`option`,{value:3,children:`3`}),(0,b.jsx)(`option`,{value:5,children:`5`}),(0,b.jsx)(`option`,{value:20,children:`20`})]})]}),(0,b.jsxs)(`label`,{children:[`Registry`,(0,b.jsxs)(`select`,{value:te,onChange:e=>{let t=e.target.value;re(t),o.registryScenario(t)},children:[(0,b.jsx)(`option`,{value:`normal`,children:`Normal`}),(0,b.jsx)(`option`,{value:`conflict`,children:`Prefix conflict`}),(0,b.jsx)(`option`,{value:`missing`,children:`Missing provider`}),(0,b.jsx)(`option`,{value:`invalid`,children:`Invalid definitions`})]})]}),(0,b.jsxs)(`label`,{children:[(0,b.jsx)(`input`,{type:`checkbox`,checked:p,onChange:e=>ce(e.target.checked)}),`Page shortcut conflict`]}),[`large`,`empty`,`outOfOrder`,`ignoreAbort`].map((e,t)=>(0,b.jsxs)(`label`,{className:g.checkbox,children:[(0,b.jsx)(`input`,{type:`checkbox`,checked:u[e],onChange:t=>m({[e]:t.target.checked})}),[`Large dataset`,`Empty data`,`Out-of-order replies`,`Ignore query cancellation`][t]]},e))]})]}),(0,b.jsxs)(`div`,{className:g.columns,children:[(0,b.jsxs)(`section`,{className:g.surface,children:[(0,b.jsx)(`h2`,{children:`Queries, actions, and cache`}),(0,b.jsx)(`ol`,{className:g.log,children:ee.length?ee.map((e,t)=>(0,b.jsx)(`li`,{children:e},t)):(0,b.jsx)(`li`,{children:`Open Search to start.`})})]}),(0,b.jsxs)(`section`,{className:g.surface,children:[(0,b.jsx)(`h2`,{children:`Registry diagnostics`}),l.diagnostics.length?(0,b.jsx)(`ul`,{children:l.diagnostics.map(e=>(0,b.jsx)(`li`,{children:e},e))}):(0,b.jsx)(`p`,{children:`All plugin definitions are valid.`}),(0,b.jsx)(`h2`,{children:`Try a workflow`}),(0,b.jsx)(`div`,{className:g.workflows,children:l.commands.map(e=>(0,b.jsx)(f,{size:`sm`,variant:`outline`,onClick:()=>{s.open(`commands`),setTimeout(()=>{s.startCommand(e.id)},0)},children:e.title},e.id))})]})]})]})]})})]})}var y,b,Ve;function He(){return(He=e((()=>{d(),y=a(),h(),te(),me(),ye(),p(),_(),b=r(),Ve={playground:[`Explore every feature`,`Open Search, try “acme”, or search “al” in Users: cached matches appear immediately and the full search follows after one second. The controls below simulate apps and services without a backend.`],backtracking:[`Escape and query history`,`Search “link”, select Link org to account, then search for and choose an account and organization. Escape from review restores the last query with text selected; another Escape clears it, and the next goes back. Click a footer argument to clear it and all later choices. In search, Escape resets Everything before dismissing.`],threshold:[`Immediate cache, deferred backend search`,`Type one character in Everything: cached user matches appear immediately, and each input change reaches the providers. Add a second character: local matches update immediately, while the event log shows Backend search only after 150 ms of idle input. Clear the input for recents.`],recents:[`Recent items`,`Open Search without typing: boards and accounts interleave by access time, with only their type shown. Open Inventory outside the palette, then search again; it moves to the top.`],relevance:[`Cross-plugin relevance`,`Search “re”: commands and entities share one flat list ordered by relevance. Rename board shows the same shortcut keycap as the user menu. Try “acme” for matches across all three entity types.`],modes:[`Plugin-owned modes`,`Type “a ”, “b ”, or “u ”. Users includes 50 mock people. Open the footer cog, change the separator to colon, return with Esc and try “u:”. Use “\\a report” for a literal prefix.`],users:[`Search 50 mock users`,`Three cached recent people appear immediately; after one second the first 20 of 50 users arrive. Select More users twice to show all 50, or search by name, email, or team. Selecting a person navigates to their fixture profile. The “u ” prefix opens this scope from Everything.`],progressive:[`Cached matches, then the full search`,`The “al” search immediately finds three cached Sales-team users. After one second, stronger name matches appear above them. Navigate with the arrow keys during the search: Enter keeps the same target as ranking changes. Close the palette to inspect Cache publish and Response events. Reset demo repeats the partial-cache search. Set User full search to 4 seconds or 16 seconds to explore completion and timeout with cached results.`],loading:[`Loading and result counts`,`Search takes 2.5 seconds. “hana” is absent from the initial user cache, so the loading line and static placeholders appear before the first match. Enable Show result count from the footer cog to see search status and totals. Try an unmatched name to see the empty state.`],link:[`Dependent entity parameters`,`Choose an account, then a linkable organization. Click the account value in the summary: both selections clear immediately, and the previous search text is selected. Review, then Enter to link.`],rename:[`Text input and validation`,`Choose a board, type a new name of at least three characters, and press Enter. The final summary lists each parameter with an edit button; the footer has controls only. Click a value to change it, or press Enter to run. Parameter failure in the controls returns you to the name step.`],primitives:[`Boolean and integer parameters`,`Choose a board, type true or false and press Enter, then type an interval from 1–1440. Values are entered directly without suggestions. Try “12x”, “1.5”, and “0”; Enter shows a validation error. Accepting the last value only opens review.`],settings:[`Immediate navigation`,`Run Open settings. It has no parameters. Navigation is simulated and reported below. Try its registered shortcut, Mod+Alt+O.`],archive:[`Destructive confirmation`,`Choose a board and review the archive confirmation. Archive changes fixture data and invalidates plugin caches. Reset restores it.`],background:[`Execution survives view changes`,`Export a board, confirm, close the palette, and switch the active app before 3.5 seconds elapse. The runtime survives; Open result is offered without changing your page.`],failures:[`Independent provider failures`,`Boards fail while Directory results remain usable. Select Users as the failed provider and search “al” to retain cached matches after a refresh failure. Change the failed provider to None and retry. Action failure controls demonstrate preserved arguments.`],races:[`Out-of-order and ignored cancellation`,`Type “re”, wait briefly, then type “rep”. The older response arrives late and deliberately ignores abort; it must not replace the newer results.`],pagination:[`Global limits and pagination`,`Open Boards mode. Load more to page through 140 reports. In Everything, the global entity limit is retained. Keyboard focus stays on the same item as results arrive.`],permissions:[`Permissions and session isolation`,`Viewer access disables mutation commands. Restore Editor to enable them. Switch identity to Sam: recent history starts empty. No account suspends board searches.`],registry:[`Registry diagnostics`,`Both modes claiming “a” remain selectable, but that prefix is disabled. Try Missing provider and Invalid definitions for additional diagnostics.`],empty:[`No results and no history`,`Every entity provider returns an empty page. Commands remain discoverable. Turn off Empty data to restore results.`],shortcuts:[`Shortcut conflicts`,`A simulated page owns Mod+Alt+R. Rename board remains available in search, but has no keycap and does not receive that shortcut. Turn off Page shortcut conflict to restore the palette binding.`]}})))()}function Ue(){let[e,t]=(0,We.useState)(`None`),[n]=(0,We.useState)(()=>{let e=pe({type:`example/user@1`,label:`Users`,scope:`global`,command:{title:`Search users`,emptyQuery:`all`},query:async e=>({items:[`Alex Morgan`,`Priya Shah`,`Sam Hughes`].filter(t=>t.toLowerCase().includes(e.text.toLowerCase())).map(e=>({id:e,value:e,relevance:.7,lastAccessed:null}))}),toReference:e=>({type:`example/user@1`,id:e}),getListItemContent:e=>({label:e}),getInputDisplayContent:e=>({label:e}),activate:async(e,t)=>t.navigate(`/users/${encodeURIComponent(e.id)}`)});return{leases:0,runtime:ve({plugins:[{id:`example`,apiVersion:1,entities:[e],commands:[]}],services:{request:async()=>{throw Error(`This example is local.`)},navigate:e=>t(e),notify(){}}})}});return(0,We.useEffect)(()=>(n.leases++,n.runtime.open(),n.runtime.setQuery(`Search users`),()=>{n.leases--,queueMicrotask(()=>{n.leases||n.runtime.dispose()})}),[n]),(0,x.jsxs)(de,{children:[(0,x.jsxs)(`main`,{className:g.page,children:[(0,x.jsxs)(`header`,{className:g.header,children:[(0,x.jsxs)(`div`,{children:[(0,x.jsx)(`h1`,{children:`Command-driven entity search`}),(0,x.jsx)(`p`,{children:`Select Search users to browse a scope without a prefix, then type a name.`})]}),(0,x.jsx)(f,{onClick:()=>n.runtime.open(),children:`Open search`})]}),(0,x.jsxs)(`p`,{role:`status`,children:[`Selected: `,e]})]}),(0,x.jsx)(le,{runtime:n.runtime})]})}var We,x;function Ge(){return(Ge=e((()=>{d(),We=a(),ge(),h(),p(),_(),x=r()})))()}function Ke(){let e=Ye.map(([e,t])=>({id:e,name:t})),t={accounts:e,recentAccounts:[10,2,4,6,8,1,3,5,7,9].map((t,n)=>({...e[t],lastAccessed:Xe-n*1e3})),refreshes:0,selectedId:`80548`},n=Xe,r=new Set,i=()=>r.forEach(e=>e()),a=e=>{t={...t,selectedId:e.id,recentAccounts:[{...e,lastAccessed:++n},...t.recentAccounts.filter(t=>t.id!==e.id)].slice(0,10)},i(),o.refreshPlugin(ae)},o=ve({plugins:[re({getSnapshot:()=>({...t,selectedAccountId:t.selectedId}),async activate(e,t){let n=await t.navigate(`/a/${e.id}`);return n.disposition===`navigated`&&a(e),n},async refresh(n){n.signal.throwIfAborted();let r=t.refreshes+1;t={...t,refreshes:r,accounts:e.map(e=>e.id===`80548`?{...e,name:`${e.name} (refreshed ${r})`}:e)},i(),o.refreshPlugin(ae)}})],context:{sessionKey:`local-accounts-demo`,accountId:`80548`},services:{request:async()=>{throw Error(`Account queries must stay local.`)},navigate:()=>{},notify:()=>{}}});return{runtime:o,select:a,getSnapshot:()=>t,subscribe(e){return r.add(e),()=>{r.delete(e)}}}}function qe(){let[e]=(0,Je.useState)(()=>({fixture:Ke(),leases:0})),{fixture:t}=e,n=(0,Je.useSyncExternalStore)(t.subscribe,t.getSnapshot);return(0,Je.useEffect)(()=>(e.leases++,t.runtime.open(),()=>{e.leases--,queueMicrotask(()=>{e.leases||t.runtime.dispose()})}),[t,e]),(0,S.jsxs)(de,{children:[(0,S.jsxs)(`main`,{className:g.page,children:[(0,S.jsxs)(`header`,{className:g.header,children:[(0,S.jsxs)(`div`,{children:[(0,S.jsx)(`h1`,{children:`Accounts from the shared local list`}),(0,S.jsx)(`p`,{children:`Search names or IDs, or type “a ” to scope to Accounts. Ten recent accounts appear on open. The selector below uses the same fourteen accounts and fixture history. Refresh caches changes the ACME Demo Company name in both surfaces.`}),(0,S.jsxs)(`p`,{children:[`Source refreshes: `,n.refreshes]})]}),(0,S.jsx)(f,{onClick:()=>t.runtime.open(),children:`Open Search`})]}),(0,S.jsx)(`section`,{className:g.surface,"aria-label":`Shared account selector`,children:(0,S.jsx)(ue,{accounts:n.accounts,recentAccounts:n.recentAccounts,selectedId:n.selectedId,onChange:t.select})})]}),(0,S.jsx)(le,{runtime:t.runtime})]})}var Je,S,Ye,Xe;function Ze(){return(Ze=e((()=>{d(),Je=a(),se(),ge(),h(),m(),p(),_(),S=r(),Ye=[[`82265`,`100 Coconuts`],[`82001`,`1WorldSync`],[`80005`,`20Scoops`],[`81072`,`3M`],[`80918`,`Aass Bryggeri`],[`81293`,`Abbott's Butcher`],[`81934`,`Abbott Laboratories`],[`80075`,`ABeam Consulting`],[`81105`,`Acid League`],[`80172`,`Acme Corp`],[`80548`,`ACME Demo Company`],[`81421`,`Acme Import`],[`82300`,`Bright Farms`],[`82301`,`Canyon Market`]],Xe=Date.parse(`2026-10-29T12:00:00Z`)})))()}function Qe({initialQuery:e=``}){let{preference:t,theme:r}=s(),[a,c]=(0,$e.useState)(!1),[l]=(0,$e.useState)(()=>({leases:0,runtime:ve({plugins:[ie({logout:async()=>{},openPreferences:()=>c(!0),theme:{getPreference:()=>n().preference,setPreference:i}})],context:{sessionKey:`theme-demo`,cacheIdentity:`theme-demo`},services:{request:async()=>{throw Error(`Theme choices are local.`)},navigate:()=>{},notify:()=>{}}})}));return(0,$e.useEffect)(()=>{l.runtime.refreshEntityContent(ce)},[l,t]),(0,$e.useEffect)(()=>(l.leases++,l.runtime.open(`commands`),l.runtime.setQuery(e),()=>{l.leases--,queueMicrotask(()=>{l.leases||l.runtime.dispose()})}),[l,e]),(0,C.jsxs)(de,{children:[(0,C.jsxs)(`main`,{className:g.page,children:[(0,C.jsxs)(`header`,{className:g.header,children:[(0,C.jsxs)(`div`,{children:[(0,C.jsx)(`h1`,{children:`Standard commands`}),(0,C.jsx)(`p`,{children:`Choose Change theme, then Light, Dark, or System. Selection applies immediately. Theme choices only appear inside the command. Open preferences opens the same dialog as the navigation menu.`})]}),(0,C.jsx)(f,{onClick:()=>l.runtime.open(`commands`),children:`Open commands`})]}),(0,C.jsxs)(`section`,{className:g.surface,"aria-label":`Preferences`,children:[(0,C.jsx)(o,{}),(0,C.jsxs)(`p`,{children:[`Preference: `,t,`. Appearance: `,r,`.`]})]})]}),(0,C.jsx)(le,{runtime:l.runtime}),(0,C.jsx)(u,{open:a,onOpenChange:c})]})}var $e,C;function et(){return(et=e((()=>{d(),$e=a(),ge(),oe(),h(),l(),t(),ee(),c(),p(),_(),C=r()})))()}async function tt(e){await E.click(await e.findByRole(`button`,{name:`Palette preferences`}));let t=await e.findByRole(`switch`,{name:`Show result count`});await T(t).not.toBeChecked(),await E.click(t),await E.click(e.getByRole(`button`,{name:`Back to palette`}))}var w,T,E,D,nt,O,k,rt,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,it,at,$,ot;function st(){return(st=e((()=>{Re(),He(),Ge(),Ze(),et(),w=r(),{expect:T,userEvent:E,within:D}=__STORYBOOK_MODULE_TEST__,nt={title:`Common/CommandPalette`,component:Be,parameters:{layout:`fullscreen`},args:{scenario:`playground`,autoOpen:!1}},O={},k={render:()=>(0,w.jsx)(Ue,{}),play:async({canvasElement:e})=>{let t=D(e.ownerDocument.body),n=await t.findByRole(`row`,{name:/Search users/});await E.click(D(n).getByText(`Search users`)),await T(await t.findByRole(`button`,{name:`Search scope: Users`})).toBeVisible(),await T(t.queryByText(`3 results`)).toBeNull(),await E.type(t.getByPlaceholderText(`Search Users`),`Priya`),await E.keyboard(`{Enter}`),await T(t.getByRole(`status`)).toHaveTextContent(`Selected: /users/Priya%20Shah`)}},rt={render:()=>(0,w.jsx)(Qe,{})},A={render:()=>(0,w.jsx)(Qe,{initialQuery:`preferences`})},j={render:()=>(0,w.jsx)(Ie,{}),play:async({canvasElement:e})=>{let t=D(e.ownerDocument.body);await E.click(await t.findByRole(`button`,{name:`Palette preferences`})),await T(t.getByText(`Applies to Accounts`)).toBeVisible(),await T(t.getByText(`Applies to Users, Boards`)).toBeVisible(),await E.click(t.getByRole(`button`,{name:`Refresh caches`})),await T(t.getByRole(`button`,{name:`Refreshing caches…`})).toBeDisabled(),await T(t.getByRole(`button`,{name:`Clear caches`})).toBeDisabled(),await T(await t.findByRole(`button`,{name:`Refresh caches`})).toBeEnabled(),await T(t.getByRole(`status`)).toHaveTextContent(`Caches refreshed.`)}},M={render:()=>(0,w.jsx)(qe,{}),play:async({canvasElement:e})=>{let t=D(e.ownerDocument.body);await t.findByRole(`searchbox`),await T(t.queryByText(`10 recent items`)).toBeNull(),await tt(t),await T(await t.findByText(`10 recent items`)).toBeVisible(),await E.type(t.getByRole(`searchbox`,{name:`Search`}),`a 80548`),await T(t.getByRole(`button`,{name:`Search scope: Accounts`})).toBeVisible();let n=D(t.getByRole(`dialog`,{name:`Command palette`}));await T(n.getByPlaceholderText(`Search accounts`)).toBeVisible(),await T(await t.findByText(`1 result`)).toBeVisible(),await T(t.getByText(`Source refreshes: 0`)).toBeInTheDocument(),await E.click(t.getByRole(`button`,{name:`Palette preferences`})),await T(t.queryByRole(`button`,{name:`Clear caches`})).toBeNull(),await E.click(t.getByRole(`button`,{name:`Refresh caches`})),await T(await t.findByText(`Source refreshes: 1`)).toBeInTheDocument(),await E.click(t.getByRole(`button`,{name:`Back to palette`})),await T(t.getByRole(`row`,{name:/ACME Demo Company \(refreshed 1\)/})).toBeVisible()}},N={args:{scenario:`backtracking`,autoOpen:!0}},P={args:{scenario:`threshold`,autoOpen:!0},play:async({canvasElement:e})=>{let t=D(e.ownerDocument.body),n=await t.findByRole(`searchbox`,{name:`Search`});await E.type(n,`a`),await T(await t.findByRole(`row`,{name:/Amara Okafor/})).toBeVisible(),await T(t.queryByText(`Backend search: user “a”`)).toBeNull(),await E.type(n,`l`),await T(await t.findByText(`Backend search: user “al”`)).toBeVisible()}},F={args:{scenario:`recents`,autoOpen:!0}},I={args:{scenario:`relevance`,autoOpen:!0}},L={args:{scenario:`modes`,autoOpen:!0}},R={args:{scenario:`users`,autoOpen:!0}},z={args:{scenario:`progressive`,autoOpen:!0}},B={args:{scenario:`loading`,autoOpen:!0},play:async({canvasElement:e})=>{let t=D(e.ownerDocument.body),n=await t.findByRole(`dialog`,{name:`Command palette`}),r=D(n),i=()=>n.querySelector(`[data-slot="search-progress"]`);await r.findByText(`Search in progress.`),await T(i()).toBeVisible(),await T(r.queryByText(`Searching…`)).toBeNull(),await tt(t),await T(r.getByText(`Searching…`)).toBeVisible(),await T(await r.findByText(`1 result`,{},{timeout:5e3})).toBeVisible(),await T(i()).toBeNull()}},V={args:{scenario:`link`,autoOpen:!0}},H={args:{scenario:`rename`,autoOpen:!0}},U={args:{scenario:`rename`,autoOpen:!0},play:async({canvasElement:e})=>{let t=D(e.ownerDocument.body);await E.click(await t.findByText(`Acme Sales`)),await E.type(await t.findByRole(`textbox`,{name:`New name`}),`Quarterly sales`),await E.keyboard(`{Enter}`),await T(t.getByRole(`heading`,{name:`Rename board`})).toBeVisible(),await T(t.getByRole(`button`,{name:`Edit New name: Quarterly sales`})).toBeVisible(),await T(t.getByRole(`button`,{name:/Run command/})).toHaveFocus()}},W={args:{scenario:`primitives`,autoOpen:!0}},G={args:{scenario:`settings`,autoOpen:!0}},K={args:{scenario:`archive`,autoOpen:!0}},q={args:{scenario:`background`,autoOpen:!0}},J={args:{scenario:`failures`,autoOpen:!0}},Y={args:{scenario:`races`,autoOpen:!0}},X={args:{scenario:`pagination`,autoOpen:!0}},Z={args:{scenario:`permissions`,autoOpen:!0}},Q={args:{scenario:`registry`,autoOpen:!1}},it={args:{scenario:`empty`,autoOpen:!0}},at={args:{scenario:`shortcuts`,autoOpen:!0}},$={play:async({canvasElement:e})=>{let t=D(e);await E.click(t.getByRole(`button`,{name:`Open Search`}));let n=D(e.ownerDocument.body),r=await n.findByRole(`searchbox`,{name:`Search`});await E.click(r),await E.type(r,`a `),await T(n.getByRole(`button`,{name:`Search scope: Accounts`})).toBeVisible(),await E.keyboard(`{Escape}`),await T(n.getByRole(`button`,{name:`Search scope: Everything`})).toBeVisible(),await E.keyboard(`{Escape}`),await T(t.getByRole(`button`,{name:`Open Search`})).toHaveFocus()}},ot=`Playground.EntitySearchCommands.ChangeTheme.OpenPreferences.CacheControls.LocalAccounts.Backtracking.ImmediateCachedSearch.RecentItems.Relevance.Modes.Users.ProgressiveSearch.LoadingResults.LinkOrganization.RenameBoard.CommandSummary.BooleanAndInteger.ImmediateNavigation.DestructiveConfirmation.BackgroundExecution.ProviderFailures.OutOfOrderResponses.Pagination.Permissions.RegistryDiagnostics.EmptyResults.ShortcutConflicts.KeyboardInteraction`.split(`.`),O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () => <EntitySearchDemo />,
  play: async ({
    canvasElement
  }) => {
    const page = within(canvasElement.ownerDocument.body);
    const command = await page.findByRole('row', {
      name: /Search users/
    });
    await userEvent.click(within(command).getByText('Search users'));
    await expect(await page.findByRole('button', {
      name: 'Search scope: Users'
    })).toBeVisible();
    await expect(page.queryByText('3 results')).toBeNull();
    await userEvent.type(page.getByPlaceholderText('Search Users'), 'Priya');
    await userEvent.keyboard('{Enter}');
    await expect(page.getByRole('status')).toHaveTextContent('Selected: /users/Priya%20Shah');
  }
}`,...k.parameters?.docs?.source}}},rt.parameters={...rt.parameters,docs:{...rt.parameters?.docs,source:{originalSource:`{
  render: () => <ThemeCommandDemo />
}`,...rt.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: () => <ThemeCommandDemo initialQuery="preferences" />
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: () => <CacheControlsDemo />,
  play: async ({
    canvasElement
  }) => {
    const page = within(canvasElement.ownerDocument.body);
    await userEvent.click(await page.findByRole('button', {
      name: 'Palette preferences'
    }));
    await expect(page.getByText('Applies to Accounts')).toBeVisible();
    await expect(page.getByText('Applies to Users, Boards')).toBeVisible();
    await userEvent.click(page.getByRole('button', {
      name: 'Refresh caches'
    }));
    await expect(page.getByRole('button', {
      name: 'Refreshing caches…'
    })).toBeDisabled();
    await expect(page.getByRole('button', {
      name: 'Clear caches'
    })).toBeDisabled();
    await expect(await page.findByRole('button', {
      name: 'Refresh caches'
    })).toBeEnabled();
    await expect(page.getByRole('status')).toHaveTextContent('Caches refreshed.');
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: () => <LocalAccountsDemo />,
  play: async ({
    canvasElement
  }) => {
    const page = within(canvasElement.ownerDocument.body);
    await page.findByRole('searchbox');
    await expect(page.queryByText('10 recent items')).toBeNull();
    await enableResultCount(page);
    await expect(await page.findByText('10 recent items')).toBeVisible();
    await userEvent.type(page.getByRole('searchbox', {
      name: 'Search'
    }), 'a 80548');
    await expect(page.getByRole('button', {
      name: 'Search scope: Accounts'
    })).toBeVisible();
    const palette = within(page.getByRole('dialog', {
      name: 'Command palette'
    }));
    await expect(palette.getByPlaceholderText('Search accounts')).toBeVisible();
    await expect(await page.findByText('1 result')).toBeVisible();
    await expect(page.getByText('Source refreshes: 0')).toBeInTheDocument();
    await userEvent.click(page.getByRole('button', {
      name: 'Palette preferences'
    }));
    await expect(page.queryByRole('button', {
      name: 'Clear caches'
    })).toBeNull();
    await userEvent.click(page.getByRole('button', {
      name: 'Refresh caches'
    }));
    await expect(await page.findByText('Source refreshes: 1')).toBeInTheDocument();
    await userEvent.click(page.getByRole('button', {
      name: 'Back to palette'
    }));
    await expect(page.getByRole('row', {
      name: /ACME Demo Company \\(refreshed 1\\)/
    })).toBeVisible();
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    scenario: 'backtracking',
    autoOpen: true
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    scenario: 'threshold',
    autoOpen: true
  },
  play: async ({
    canvasElement
  }) => {
    const page = within(canvasElement.ownerDocument.body);
    const search = await page.findByRole('searchbox', {
      name: 'Search'
    });
    await userEvent.type(search, 'a');
    await expect(await page.findByRole('row', {
      name: /Amara Okafor/
    })).toBeVisible();
    await expect(page.queryByText('Backend search: user “a”')).toBeNull();
    await userEvent.type(search, 'l');
    await expect(await page.findByText('Backend search: user “al”')).toBeVisible();
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: {
    scenario: 'recents',
    autoOpen: true
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    scenario: 'relevance',
    autoOpen: true
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    scenario: 'modes',
    autoOpen: true
  }
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    scenario: 'users',
    autoOpen: true
  }
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: {
    scenario: 'progressive',
    autoOpen: true
  }
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
    scenario: 'loading',
    autoOpen: true
  },
  play: async ({
    canvasElement
  }) => {
    const page = within(canvasElement.ownerDocument.body);
    const palette = await page.findByRole('dialog', {
      name: 'Command palette'
    });
    const content = within(palette);
    const line = () => palette.querySelector('[data-slot="search-progress"]');
    await content.findByText('Search in progress.');
    await expect(line()).toBeVisible();
    await expect(content.queryByText('Searching…')).toBeNull();
    await enableResultCount(page);
    await expect(content.getByText('Searching…')).toBeVisible();
    await expect(await content.findByText('1 result', {}, {
      timeout: 5000
    })).toBeVisible();
    await expect(line()).toBeNull();
  }
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: {
    scenario: 'link',
    autoOpen: true
  }
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: {
    scenario: 'rename',
    autoOpen: true
  }
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  args: {
    scenario: 'rename',
    autoOpen: true
  },
  play: async ({
    canvasElement
  }) => {
    const page = within(canvasElement.ownerDocument.body);
    await userEvent.click(await page.findByText('Acme Sales'));
    await userEvent.type(await page.findByRole('textbox', {
      name: 'New name'
    }), 'Quarterly sales');
    await userEvent.keyboard('{Enter}');
    await expect(page.getByRole('heading', {
      name: 'Rename board'
    })).toBeVisible();
    await expect(page.getByRole('button', {
      name: 'Edit New name: Quarterly sales'
    })).toBeVisible();
    await expect(page.getByRole('button', {
      name: /Run command/
    })).toHaveFocus();
  }
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: {
    scenario: 'primitives',
    autoOpen: true
  }
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  args: {
    scenario: 'settings',
    autoOpen: true
  }
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  args: {
    scenario: 'archive',
    autoOpen: true
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: {
    scenario: 'background',
    autoOpen: true
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  args: {
    scenario: 'failures',
    autoOpen: true
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  args: {
    scenario: 'races',
    autoOpen: true
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  args: {
    scenario: 'pagination',
    autoOpen: true
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  args: {
    scenario: 'permissions',
    autoOpen: true
  }
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  args: {
    scenario: 'registry',
    autoOpen: false
  }
}`,...Q.parameters?.docs?.source}}},it.parameters={...it.parameters,docs:{...it.parameters?.docs,source:{originalSource:`{
  args: {
    scenario: 'empty',
    autoOpen: true
  }
}`,...it.parameters?.docs?.source}}},at.parameters={...at.parameters,docs:{...at.parameters?.docs,source:{originalSource:`{
  args: {
    scenario: 'shortcuts',
    autoOpen: true
  }
}`,...at.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', {
      name: 'Open Search'
    }));
    const page = within(canvasElement.ownerDocument.body);
    const input = await page.findByRole('searchbox', {
      name: 'Search'
    });
    await userEvent.click(input);
    await userEvent.type(input, 'a ');
    await expect(page.getByRole('button', {
      name: 'Search scope: Accounts'
    })).toBeVisible();
    await userEvent.keyboard('{Escape}');
    await expect(page.getByRole('button', {
      name: 'Search scope: Everything'
    })).toBeVisible();
    await userEvent.keyboard('{Escape}');
    await expect(canvas.getByRole('button', {
      name: 'Open Search'
    })).toHaveFocus();
  }
}`,...$.parameters?.docs?.source}}}})))()}st();export{q as BackgroundExecution,N as Backtracking,W as BooleanAndInteger,j as CacheControls,rt as ChangeTheme,U as CommandSummary,K as DestructiveConfirmation,it as EmptyResults,k as EntitySearchCommands,P as ImmediateCachedSearch,G as ImmediateNavigation,$ as KeyboardInteraction,V as LinkOrganization,B as LoadingResults,M as LocalAccounts,L as Modes,A as OpenPreferences,Y as OutOfOrderResponses,X as Pagination,Z as Permissions,O as Playground,z as ProgressiveSearch,J as ProviderFailures,F as RecentItems,Q as RegistryDiagnostics,I as Relevance,H as RenameBoard,at as ShortcutConflicts,R as Users,ot as __namedExportsOrder,nt as default};