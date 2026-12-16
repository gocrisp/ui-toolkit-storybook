import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,x as n}from"./iframe-BfmUE5JD.js";import{bt as r,ct as i}from"./useTimeout-C22UmOIl.js";import{n as a,t as o}from"./UserMenuBase-C55j3AaV.js";function s({toolItems:e,desk:t,escalation:n}){let[r,i]=(0,c.useState)(!0);return(0,l.jsx)(`div`,{style:{padding:24},children:(0,l.jsx)(o,{user:u,isAuthenticated:!0,open:r,onOpenChange:i,toolItems:e,desk:t,escalation:n,onSwitchAccount:()=>{},onPreferences:()=>{},onLogout:()=>{}})})}var c,l,u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{r(),c=n(),a(),l=t(),u={name:`Ada Lovelace`,email:`ada@gocrisp.com`},d=[{id:`in-app-guides`,label:`In App Guides`,icon:i,onSelect:()=>{}}],f={title:`Common/UserMenu`,parameters:{layout:`fullscreen`}},p={render:()=>(0,l.jsx)(s,{})},m={render:()=>(0,l.jsx)(s,{toolItems:d})},h={render:()=>(0,l.jsx)(s,{desk:{onSelect:()=>{},displayKeys:[`⌘`,`D`]}})},g={render:()=>(0,l.jsx)(s,{desk:{selectedName:`Inventory Flow`,onSelect:()=>{},displayKeys:[`⌘`,`D`]}})},_={render:()=>(0,l.jsx)(s,{desk:{selectedName:`Target desk`,onSelect:()=>{},displayKeys:[`⌘`,`D`]},escalation:{accountId:`80548`,accountName:`Crisp Employees / Demos`,expiresAt:new Date(Date.now()+72e5).toISOString(),permanent:!1,href:`/a/80548/settings/account`}})},v=[`Default`,`WithToolItems`,`NoDeskSelected`,`DeskSelected`,`TemporaryAdminAccess`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => <Demo />
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => <Demo toolItems={TOOL_ITEMS} />
}`,...m.parameters?.docs?.source},description:{story:`Tool rows sit in their own section above Switch account and Preferences.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => <Demo desk={{
    onSelect: () => {},
    displayKeys: ['⌘', 'D']
  }} />
}`,...h.parameters?.docs?.source},description:{story:`Fixed desk row below the identity block, before a desk is chosen.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => <Demo desk={{
    selectedName: 'Inventory Flow',
    onSelect: () => {},
    displayKeys: ['⌘', 'D']
  }} />
}`,...g.parameters?.docs?.source},description:{story:`Fixed desk row below the identity block, showing the selected desk.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => <Demo desk={{
    selectedName: 'Target desk',
    onSelect: () => {},
    displayKeys: ['⌘', 'D']
  }} escalation={{
    accountId: '80548',
    accountName: 'Crisp Employees / Demos',
    expiresAt: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(),
    permanent: false,
    href: '/a/80548/settings/account'
  }} />
}`,..._.parameters?.docs?.source},description:{story:`Admin access to the route's account: the card under the identity links to its settings.`,..._.parameters?.docs?.description}}}})))()}y();export{p as Default,g as DeskSelected,h as NoDeskSelected,_ as TemporaryAdminAccess,m as WithToolItems,v as __namedExportsOrder,f as default};