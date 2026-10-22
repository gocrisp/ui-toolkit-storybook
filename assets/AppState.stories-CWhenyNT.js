import{n as e,t}from"./HaloNav-5noETPrc.js";import{T as n}from"./usePreferences-B5zSdVAO.js";import{n as r,x as i}from"./iframe-BMYapbBs.js";import{n as a,t as ee}from"./AuthError-BegyffOT.js";import{o as te}from"./KeyboardShortcutsDialog-B-tURmOW.js";import{c as ne,i as o,n as re,s,t as ie}from"./UserMenuBase-BMzl2orj.js";import{a as c,i as l,n as ae,o as oe,r as u,s as se,t as ce}from"./NotFoundIllustration-DoGQ9GLI.js";import{n as d}from"./rolldown-runtime-DkW27tQK.js";function le({children:e}){let[r,i]=(0,f.useState)(o[0]?.id),a=(0,f.useCallback)(e=>{let t=[...o,...s].find(t=>t.href===e);t&&i(t.id)},[]);return(0,p.jsx)(n,{children:(0,p.jsx)(`div`,{style:{minHeight:`calc(100vh - var(--crisp-chrome-inset-top, 0px))`,background:`var(--color-background, #f1f5f5)`},children:(0,p.jsx)(t,{sidebarItems:o,onNavigate:a,logoHref:`/`,isItemActive:e=>e.id===r,renderUserMenu:e=>(0,p.jsx)(ie,{user:m,isAuthenticated:!0,open:e.open,onOpenChange:e.openChange,triggerVariant:`identity`,compactTrigger:e.layout===`stack`,onLogin:()=>console.info(`[AppState story] login triggered`),onLogout:()=>console.info(`[AppState story] logout triggered`),navItems:s,onNavItemNavigate:e=>a(e.href),onPreferences:()=>console.info(`[AppState story] preferences triggered`)}),children:(0,p.jsx)(`div`,{style:h,children:e})})})})}var f,p,m,h;function g(){return(g=d((()=>{f=i(),te(),ne(),e(),re(),p=r(),m={name:`Allan Brown`,email:`allanbrown@acme.com`,given_name:`Allan`},h={flex:1,display:`flex`,flexDirection:`column`,minHeight:0}})))()}function _(){return(0,v.jsxs)(`svg`,{className:oe.illustration,viewBox:`0 0 176 136`,fill:`none`,role:`img`,"aria-labelledby":`forbidden-illustration-title`,children:[(0,v.jsx)(`title`,{id:`forbidden-illustration-title`,children:`A shield seal indicating restricted access`}),(0,v.jsx)(`ellipse`,{cx:`88`,cy:`119`,rx:`58`,ry:`10`,fill:`#E2E8F0`,opacity:`0.7`}),(0,v.jsx)(`circle`,{cx:`88`,cy:`72`,r:`40`,fill:`#FFF7ED`,stroke:`#FDBA74`,strokeWidth:`4`}),(0,v.jsx)(`circle`,{cx:`88`,cy:`72`,r:`32`,fill:`#FFEDD5`}),(0,v.jsx)(`path`,{d:`M88 54 100 60v14c0 8-12 14-12 14s-12-6-12-14V60l12-6Z`,fill:`#0F766E`}),(0,v.jsx)(`path`,{d:`M82 72h12`,stroke:`white`,strokeWidth:`4`,strokeLinecap:`round`})]})}var v;function y(){return(y=d((()=>{se(),v=r()})))()}function b({title:e=ue,summary:t=de,description:n=fe}={}){return(0,x.jsx)(u,{role:`alert`,title:e,summary:t,description:typeof n==`string`?(0,x.jsx)(l,{description:n}):n,illustration:(0,x.jsx)(_,{})})}var x,ue,de,fe;function S(){return(S=d((()=>{i(),c(),y(),x=r(),ue=`Access denied`,de=`You don't have permission to view this resource.`,fe=`If you believe you should have access, contact your administrator or email support@gocrisp.com.`})))()}function C({title:e=T,summary:t=E,description:n=D,action:r}={}){return(0,w.jsx)(u,{title:e,summary:t,description:n,illustration:(0,w.jsx)(ce,{}),action:r})}var w,T,E,D;function O(){return(O=d((()=>{i(),c(),ae(),w=r(),T=`Page not found`,E=`We couldn't find the page you're looking for.`,D=`It may have been moved, deleted, or the address might be incorrect. Check the URL or head back to a familiar page.`})))()}function k({title:e=j,summary:t=M,description:n=N,details:r,action:i}){return(0,A.jsx)(u,{role:`alert`,title:e,summary:t,description:typeof n==`string`?(0,A.jsx)(l,{description:n}):n,illustration:(0,A.jsx)(_,{}),details:{message:r?.message??P,...r?.description?{description:r.description}:{}},action:i})}var A,j,M,N,P;function F(){return(F=d((()=>{i(),c(),y(),A=r(),j=`Access denied`,M=`You are authenticated, but you are not authorized to use any of the Crisp services at this time.`,N=`Try signing in with a different account, contact your administrator to request access, or email support@gocrisp.com if you believe this is an error.`,P=`Could not retrieve Crisp apps.`})))()}function pe(e){switch(e){case`forbidden`:return(0,I.jsx)(b,{});case`notFound`:return(0,I.jsx)(C,{});case`unauthorized`:return(0,I.jsx)(k,{action:{label:`Log in with a different account`,onClick:()=>{console.info(`[AppState story] switch account triggered`)}}});case`authError`:return(0,I.jsx)(ee,{error:L,onRetry:()=>{console.info(`[AppState story] auth retry triggered`)}})}}function me({state:e,includeHaloNav:t}){let n=pe(e);return t?(0,I.jsx)(le,{children:n}):n}var I,L;function R(){return(R=d((()=>{a(),g(),S(),O(),F(),I=r(),L=(()=>{let e=Error(`login_required`);return e.error=`login_required`,e})()})))()}var z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,he;function $(){return($=d((()=>{R(),S(),O(),F(),z=r(),{userEvent:B,within:V}=__STORYBOOK_MODULE_TEST__,H={minHeight:`100vh`,display:`grid`,placeItems:`stretch`},U={title:`Common/App State`,parameters:{layout:`fullscreen`},decorators:[e=>(0,z.jsx)(`div`,{style:H,children:(0,z.jsx)(e,{})})]},W={render:e=>(0,z.jsx)(me,{...e}),args:{state:`forbidden`,includeHaloNav:!1},argTypes:{state:{control:{type:`select`},options:[`forbidden`,`notFound`,`unauthorized`,`authError`],description:`Which app-state screen to preview.`},includeHaloNav:{control:`boolean`,description:`Wrap the screen in the HaloNav shell.`}}},G={render:()=>(0,z.jsx)(b,{})},K={render:()=>(0,z.jsx)(b,{title:`Module unavailable`,summary:`Your account does not include access to this module.`,description:`Switch to a different account or ask your administrator to update your permissions.`})},q={render:()=>(0,z.jsx)(C,{})},J={render:()=>(0,z.jsx)(C,{action:{label:`Go to home`,onClick:()=>{window.location.assign(`/`)}}})},Y={render:()=>(0,z.jsx)(C,{title:`Report unavailable`,summary:`This report link may be out of date.`,description:`Open Reports from the navigation menu or contact your administrator if you expected this page to exist.`})},X={label:`Log in with a different account`,onClick:()=>{console.info(`[AppState story] switch account triggered`)}},Z={render:()=>(0,z.jsx)(k,{action:X})},Q={render:()=>(0,z.jsx)(k,{action:X,details:{description:`401: Email claim is not verified`}}),play:async({canvasElement:e})=>{let t=V(e);await B.click(t.getByRole(`button`,{name:/details/i}))}},he=[`Overview`,`ForbiddenDefault`,`ForbiddenCustomCopy`,`NotFoundDefault`,`NotFoundWithAction`,`NotFoundCustomCopy`,`UnauthorizedDefault`,`UnauthorizedDetailsExpanded`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: args => <AppStateOverview {...args} />,
  args: {
    state: 'forbidden',
    includeHaloNav: false
  },
  argTypes: {
    state: {
      control: {
        type: 'select'
      },
      options: ['forbidden', 'notFound', 'unauthorized', 'authError'],
      description: 'Which app-state screen to preview.'
    },
    includeHaloNav: {
      control: 'boolean',
      description: 'Wrap the screen in the HaloNav shell.'
    }
  }
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: () => <Forbidden />
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: () => <Forbidden title="Module unavailable" summary="Your account does not include access to this module." description="Switch to a different account or ask your administrator to update your permissions." />
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: () => <NotFound />
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: () => <NotFound action={{
    label: 'Go to home',
    onClick: () => {
      window.location.assign('/');
    }
  }} />
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: () => <NotFound title="Report unavailable" summary="This report link may be out of date." description="Open Reports from the navigation menu or contact your administrator if you expected this page to exist." />
}`,...Y.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: () => <Unauthorized action={switchAccountAction} />
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  render: () => <Unauthorized action={switchAccountAction} details={{
    description: '401: Email claim is not verified'
  }} />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', {
      name: /details/i
    }));
  }
}`,...Q.parameters?.docs?.source}}}})))()}$();export{K as ForbiddenCustomCopy,G as ForbiddenDefault,Y as NotFoundCustomCopy,q as NotFoundDefault,J as NotFoundWithAction,W as Overview,Z as UnauthorizedDefault,Q as UnauthorizedDetailsExpanded,he as __namedExportsOrder,U as default};