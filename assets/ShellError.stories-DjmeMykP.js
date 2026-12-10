import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-D8dhRaTH.js";import{n,t as r}from"./useMessages-D0Y8NujO.js";import{n as i,r as a,t as o}from"./AppStatePage-rTBMLHYR.js";import{n as s,t as c}from"./NotFoundIllustration-DpeOGhUF.js";function l({variant:e,details:t,onRetry:r}){let a=n();return(0,u.jsx)(o,{role:`alert`,title:a(d[e].title),description:(0,u.jsx)(i,{description:a(d[e].description)}),illustration:(0,u.jsx)(c,{}),details:t?{message:t}:void 0,action:{label:a(`common.tryAgain`),onClick:r}})}var u,d;function f(){return(f=e((()=>{a(),s(),r(),u=t(),d={error:{title:`states.appsLoadFailed`,description:`states.appsLoadFailedDescription`},empty:{title:`states.noApps`,description:`states.noAppsDescription`}}})))()}var p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{f(),p=t(),{userEvent:m,within:h}=__STORYBOOK_MODULE_TEST__,g={minHeight:`100vh`,display:`grid`,placeItems:`stretch`},_={title:`Common/App State`,component:l,parameters:{layout:`fullscreen`},decorators:[e=>(0,p.jsx)(`div`,{style:g,children:(0,p.jsx)(e,{})})],args:{onRetry:()=>{console.info(`[ShellError story] retry triggered`)}}},v={args:{variant:`error`,details:`Failed to load orders: TypeError: Failed to fetch`}},y={args:{variant:`error`,details:`Failed to load orders: TypeError: Failed to fetch`},play:async({canvasElement:e})=>{let t=h(e);await m.click(t.getByRole(`button`,{name:/details/i}))}},b={args:{variant:`empty`}},x=[`ShellErrorDiscoveryFailed`,`ShellErrorDetailsExpanded`,`ShellErrorNoApplications`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'error',
    details: 'Failed to load orders: TypeError: Failed to fetch'
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'error',
    details: 'Failed to load orders: TypeError: Failed to fetch'
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', {
      name: /details/i
    }));
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'empty'
  }
}`,...b.parameters?.docs?.source}}}})))()}S();export{y as ShellErrorDetailsExpanded,v as ShellErrorDiscoveryFailed,b as ShellErrorNoApplications,x as __namedExportsOrder,_ as default};