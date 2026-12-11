import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,x as n}from"./iframe-C4jzlWYH.js";import{n as r,t as i}from"./useMessages-rooh2SOY.js";import{n as a,r as o,t as s}from"./AppStatePage-NSJTg3RN.js";import{n as c,t as l}from"./NotFoundIllustration-BtHlD61Z.js";function u(e,t){return e.length!==t.length||e.some((e,n)=>!Object.is(e,t[n]))}function d(e){return e instanceof Error?e:Error(String(e))}function f({error:e,reset:t}){let n=r();return(0,m.jsx)(s,{role:`alert`,title:n(`states.unexpected`),description:(0,m.jsx)(a,{description:n(`states.unexpectedDescription`)}),illustration:(0,m.jsx)(l,{}),details:{message:e.message||n(`states.unknown`)},action:{label:n(`common.tryAgain`),onClick:t}})}var p,m,h;function g(){return(g=e((()=>{p=n(),i(),o(),c(),m=t(),h=class extends p.Component{constructor(e){super(e),this.state={error:null}}static getDerivedStateFromError(e){return{error:d(e)}}componentDidCatch(e,t){let n=d(e);console.error(`[${this.props.label??`ErrorBoundary`}] Uncaught error:`,n,t),this.props.onError?.(n,t)}componentDidUpdate(e){this.state.error&&u(e.resetKeys??[],this.props.resetKeys??[])&&this.reset()}reset=()=>{this.setState({error:null})};render(){let{error:e}=this.state;if(!e)return this.props.children;let t={error:e,reset:this.reset};return this.props.fallback?(0,m.jsx)(m.Fragment,{children:this.props.fallback(t)}):(0,m.jsx)(f,{...t})}}})))()}function _({message:e}){throw Error(e)}var v,y,b,x,S,C,w,T,E;function D(){return(D=e((()=>{g(),v=t(),{userEvent:y,within:b}=__STORYBOOK_MODULE_TEST__,x={minHeight:`100vh`,display:`grid`,placeItems:`stretch`},S={title:`Common/App State`,component:h,parameters:{layout:`fullscreen`},decorators:[e=>(0,v.jsx)(`div`,{style:x,children:(0,v.jsx)(e,{})})]},C={args:{label:`Shell:orders`,children:(0,v.jsx)(_,{message:`Cannot read properties of undefined (reading 'accountId')`})}},w={args:{label:`Shell:orders`,children:(0,v.jsx)(_,{message:`No auth configuration found`})},play:async({canvasElement:e})=>{let t=b(e);await y.click(t.getByRole(`button`,{name:/details/i}))}},T={args:{fallback:({error:e,reset:t})=>(0,v.jsxs)(`div`,{style:{padding:`2rem`},children:[(0,v.jsxs)(`p`,{children:[`This module is unavailable: `,e.message]}),(0,v.jsx)(`button`,{type:`button`,onClick:t,children:`Retry`})]}),children:(0,v.jsx)(_,{message:`chunk load failed`})}},E=[`ErrorBoundaryFallback`,`ErrorBoundaryFallbackDetailsExpanded`,`ErrorBoundaryCustomFallback`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Shell:orders',
    children: <ThrowingRemote message="Cannot read properties of undefined (reading 'accountId')" />
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Shell:orders',
    children: <ThrowingRemote message="No auth configuration found" />
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', {
      name: /details/i
    }));
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    fallback: ({
      error,
      reset
    }) => <div style={{
      padding: '2rem'
    }}>
        <p>This module is unavailable: {error.message}</p>
        <button type="button" onClick={reset}>
          Retry
        </button>
      </div>,
    children: <ThrowingRemote message="chunk load failed" />
  }
}`,...T.parameters?.docs?.source}}}})))()}D();export{T as ErrorBoundaryCustomFallback,C as ErrorBoundaryFallback,w as ErrorBoundaryFallbackDetailsExpanded,E as __namedExportsOrder,S as default};