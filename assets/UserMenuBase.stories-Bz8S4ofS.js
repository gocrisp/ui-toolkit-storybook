import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,x as n}from"./iframe-C4jzlWYH.js";import{bt as r,ct as i}from"./useTimeout-C-ww260p.js";import{n as a,t as o}from"./UserMenuBase-DMu9bxA9.js";function s({toolItems:e,desk:t}){let[n,r]=(0,c.useState)(!0);return(0,l.jsx)(`div`,{style:{padding:24},children:(0,l.jsx)(o,{user:u,isAuthenticated:!0,open:n,onOpenChange:r,toolItems:e,desk:t,onSwitchAccount:()=>{},onPreferences:()=>{},onLogout:()=>{}})})}var c,l,u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{r(),c=n(),a(),l=t(),u={name:`Ada Lovelace`,email:`ada@gocrisp.com`},d=[{id:`in-app-guides`,label:`In App Guides`,icon:i,onSelect:()=>{}}],f={title:`Common/UserMenu`,parameters:{layout:`fullscreen`}},p={render:()=>(0,l.jsx)(s,{})},m={render:()=>(0,l.jsx)(s,{toolItems:d})},h={render:()=>(0,l.jsx)(s,{desk:{onSelect:()=>{},displayKeys:[`⌘`,`D`]}})},g={render:()=>(0,l.jsx)(s,{desk:{selectedName:`Inventory Flow`,onSelect:()=>{},displayKeys:[`⌘`,`D`]}})},_=[`Default`,`WithToolItems`,`NoDeskSelected`,`DeskSelected`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...g.parameters?.docs?.source},description:{story:`Fixed desk row below the identity block, showing the selected desk.`,...g.parameters?.docs?.description}}}})))()}v();export{p as Default,g as DeskSelected,h as NoDeskSelected,m as WithToolItems,_ as __namedExportsOrder,f as default};