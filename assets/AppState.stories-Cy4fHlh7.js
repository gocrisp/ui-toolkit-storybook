import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,x as n}from"./iframe-C4jzlWYH.js";import{n as r,t as i}from"./HaloNav-k5y2wshw.js";import{n as a,t as o}from"./useMessages-rooh2SOY.js";import{a as s,i as c,n as l,r as u,t as d}from"./AppStatePage-NSJTg3RN.js";import{n as ee,t as te}from"./AuthError-BI79A54o.js";import{f as ne,h as re}from"./keys-CnxqB0Sp.js";import{a as f,n as p,o as ie}from"./haloNavMocks-DWcv-vwA.js";import{n as m,t as h}from"./UserMenuBase-DMu9bxA9.js";import{n as g,t as _}from"./NotFoundIllustration-BtHlD61Z.js";function ae({children:e}){let[t,n]=(0,v.useState)(p[0]?.id),r=(0,v.useCallback)(e=>{let t=[...p,...f].find(t=>t.href===e);t&&n(t.id)},[]);return(0,y.jsx)(re,{children:(0,y.jsx)(`div`,{style:{minHeight:`calc(100vh - var(--crisp-chrome-inset-top, 0px))`,background:`var(--color-background, #f1f5f5)`},children:(0,y.jsx)(i,{sidebarItems:p,onNavigate:r,logoHref:`/`,isItemActive:e=>e.id===t,renderUserMenu:e=>(0,y.jsx)(h,{user:b,isAuthenticated:!0,open:e.open,onOpenChange:e.openChange,presentation:e.presentation===`sheet`?`sheet`:`popover`,triggerVariant:`identity`,compactTrigger:e.layout===`stack`,onLogin:()=>console.info(`[AppState story] login triggered`),onLogout:()=>console.info(`[AppState story] logout triggered`),navItems:f,onNavItemNavigate:e=>r(e.href),onPreferences:()=>console.info(`[AppState story] preferences triggered`)}),children:(0,y.jsx)(`div`,{style:x,children:e})})})})}var v,y,b,x;function S(){return(S=e((()=>{v=n(),ne(),ie(),r(),m(),y=t(),b={name:`Allan Brown`,email:`allanbrown@acme.com`,given_name:`Allan`},x={flex:1,display:`flex`,flexDirection:`column`,minHeight:0}})))()}function C(){let e=a();return(0,w.jsxs)(`svg`,{className:c.illustration,viewBox:`0 0 176 136`,fill:`none`,role:`img`,"aria-labelledby":`forbidden-illustration-title`,children:[(0,w.jsx)(`title`,{id:`forbidden-illustration-title`,children:e(`states.forbiddenIllustration`)}),(0,w.jsx)(`ellipse`,{cx:`88`,cy:`119`,rx:`58`,ry:`10`,fill:`#E2E8F0`,opacity:`0.7`}),(0,w.jsx)(`circle`,{cx:`88`,cy:`72`,r:`40`,fill:`#FFF7ED`,stroke:`#FDBA74`,strokeWidth:`4`}),(0,w.jsx)(`circle`,{cx:`88`,cy:`72`,r:`32`,fill:`#FFEDD5`}),(0,w.jsx)(`path`,{d:`M88 54 100 60v14c0 8-12 14-12 14s-12-6-12-14V60l12-6Z`,fill:`#0F766E`}),(0,w.jsx)(`path`,{d:`M82 72h12`,stroke:`white`,strokeWidth:`4`,strokeLinecap:`round`})]})}var w;function T(){return(T=e((()=>{o(),s(),w=t()})))()}function E({title:e,summary:t,description:n}={}){let r=a(),i=n===void 0?r(`states.forbiddenDescription`):n,o=typeof i==`string`?(0,D.jsx)(l,{description:i}):i;return(0,D.jsx)(d,{role:`alert`,title:e??r(`common.accessDenied`),summary:t??r(`states.forbiddenSummary`),description:o,illustration:(0,D.jsx)(C,{})})}var D;function O(){return(O=e((()=>{n(),o(),u(),T(),D=t()})))()}function k({title:e,summary:t,description:n,action:r}={}){let i=a(),o=n===void 0?i(`states.notFoundDescription`):n;return(0,A.jsx)(d,{title:e??i(`states.notFound`),summary:t??i(`states.notFoundSummary`),description:o,illustration:(0,A.jsx)(_,{}),action:r})}var A;function j(){return(j=e((()=>{n(),o(),u(),g(),A=t()})))()}function M({title:e,summary:t,description:n,details:r,action:i}){let o=a(),s=n===void 0?o(`common.supportedSignIn`):n,c=typeof s==`string`?(0,N.jsx)(l,{description:s}):s;return(0,N.jsx)(d,{role:`alert`,title:e??o(`common.accessDenied`),summary:t??o(`states.unauthorizedSummary`),description:c,illustration:(0,N.jsx)(C,{}),details:{message:r?.message??o(`states.unauthorizedDetails`),...r?.description?{description:r.description}:{}},action:i})}var N;function P(){return(P=e((()=>{n(),o(),u(),T(),N=t()})))()}function oe(e){switch(e){case`forbidden`:return(0,F.jsx)(E,{});case`notFound`:return(0,F.jsx)(k,{});case`unauthorized`:return(0,F.jsx)(M,{action:{label:`Log in with a different account`,onClick:()=>{console.info(`[AppState story] switch account triggered`)}}});case`authError`:return(0,F.jsx)(te,{error:I,onRetry:()=>{console.info(`[AppState story] auth retry triggered`)}})}}function se({state:e,includeHaloNav:t}){let n=oe(e);return t?(0,F.jsx)(ae,{children:n}):n}var F,I;function L(){return(L=e((()=>{ee(),S(),O(),j(),P(),F=t(),I=(()=>{let e=Error(`login_required`);return e.error=`login_required`,e})()})))()}var R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{L(),O(),j(),P(),R=t(),{userEvent:z,within:B}=__STORYBOOK_MODULE_TEST__,V={minHeight:`100vh`,display:`grid`,placeItems:`stretch`},H={title:`Common/App State`,parameters:{layout:`fullscreen`},decorators:[e=>(0,R.jsx)(`div`,{style:V,children:(0,R.jsx)(e,{})})]},U={render:e=>(0,R.jsx)(se,{...e}),args:{state:`forbidden`,includeHaloNav:!1},argTypes:{state:{control:{type:`select`},options:[`forbidden`,`notFound`,`unauthorized`,`authError`],description:`Which app-state screen to preview.`},includeHaloNav:{control:`boolean`,description:`Wrap the screen in the HaloNav shell.`}}},W={render:()=>(0,R.jsx)(E,{})},G={render:()=>(0,R.jsx)(E,{title:`Module unavailable`,summary:`Your account does not include access to this module.`,description:`Switch to a different account or ask your administrator to update your permissions.`})},K={render:()=>(0,R.jsx)(k,{})},q={render:()=>(0,R.jsx)(k,{action:{label:`Go to home`,onClick:()=>{window.location.assign(`/`)}}})},J={render:()=>(0,R.jsx)(k,{title:`Report unavailable`,summary:`This report link may be out of date.`,description:`Open Reports from the navigation menu or contact your administrator if you expected this page to exist.`})},Y={label:`Log in with a different account`,onClick:()=>{console.info(`[AppState story] switch account triggered`)}},X={render:()=>(0,R.jsx)(M,{action:Y})},Z={render:()=>(0,R.jsx)(M,{action:Y,details:{description:`401: Email claim is not verified`}}),play:async({canvasElement:e})=>{let t=B(e);await z.click(t.getByRole(`button`,{name:/details/i}))}},Q=[`Overview`,`ForbiddenDefault`,`ForbiddenCustomCopy`,`NotFoundDefault`,`NotFoundWithAction`,`NotFoundCustomCopy`,`UnauthorizedDefault`,`UnauthorizedDetailsExpanded`],U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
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
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: () => <Forbidden />
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: () => <Forbidden title="Module unavailable" summary="Your account does not include access to this module." description="Switch to a different account or ask your administrator to update your permissions." />
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: () => <NotFound />
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: () => <NotFound action={{
    label: 'Go to home',
    onClick: () => {
      window.location.assign('/');
    }
  }} />
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: () => <NotFound title="Report unavailable" summary="This report link may be out of date." description="Open Reports from the navigation menu or contact your administrator if you expected this page to exist." />
}`,...J.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: () => <Unauthorized action={switchAccountAction} />
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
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
}`,...Z.parameters?.docs?.source}}}})))()}$();export{G as ForbiddenCustomCopy,W as ForbiddenDefault,J as NotFoundCustomCopy,K as NotFoundDefault,q as NotFoundWithAction,U as Overview,X as UnauthorizedDefault,Z as UnauthorizedDetailsExpanded,Q as __namedExportsOrder,H as default};