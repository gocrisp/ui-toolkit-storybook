import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,x as n}from"./iframe-C4jzlWYH.js";import{c as r,i,n as a,r as o,s,t as c}from"./PreferencesDialog-EYNvsK6g.js";import{r as l,t as u}from"./button-CTDJCTLO.js";import{n as d,t as f}from"./AuthenticationContext-C8Hv4p2U.js";import{d as p,l as m}from"./LocaleControls-YnBw8kFg.js";function h({startOpen:e,showLocale:t}){let[n,i]=(0,g.useState)(e),{theme:a,preference:s}=r(),l=(0,g.useMemo)(()=>{let e=new Set,t={identity:`demo`,value:m,canWrite:!0,isLoading:!1,syncStatus:`synced`,languages:[`en-CA`,`en-GB`,`en-US`,`fr-CA`],browserTags:[`en-GB`],browserLanguage:`en-GB`,browserFormatLocale:`en-GB`,accountDefaults:{language:null,languageSource:null,formatLocale:`fr-CA`,formatLocaleSource:`organization`},accountStatus:`ready`};return{getSnapshot:()=>t,subscribe(t){return e.add(t),()=>e.delete(t)},async update(n){t={...t,value:{...t.value,...n}},e.forEach(e=>e())}}},[]);return(0,_.jsxs)(f,{user:v,identitySource:`storybook`,children:[(0,_.jsx)(o,{}),(0,_.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,alignItems:`flex-start`,gap:16,padding:24},children:[(0,_.jsx)(u,{onClick:()=>i(!0),children:`Open preferences`}),(0,_.jsxs)(`p`,{style:{margin:0,maxWidth:`52ch`,color:`var(--color-foreground-subtle)`,fontSize:14},children:[`Preference `,(0,_.jsx)(`code`,{children:s}),`, resolving to `,(0,_.jsx)(`code`,{children:a}),`. Changing the theme here also moves the Storybook toolbar's Theme control, and vice versa — both drive the same origin-wide store. The preview signs in as Crisp staff so the Brand row is available.`]}),(0,_.jsx)(c,{open:n,onOpenChange:i,localePreferences:t?l:void 0})]})]})}var g,_,v,y,b,x,S,C;function w(){return(w=e((()=>{l(),g=n(),d(),i(),p(),s(),a(),_=t(),v={sub:`preferences-preview`,email:`preview@gocrisp.com`},y={title:`DockPreferences/PreferencesDialog`,component:h,parameters:{layout:`fullscreen`,docs:{description:{component:"The global preferences surface, normally opened from the HaloNav user menu. Theme applies immediately — there is no Save/Cancel. It has to be readable synchronously before first paint, so it lives in localStorage via `useTheme` rather than in IndexedDB."}}},args:{startOpen:!0}},b={name:`Open`},x={name:`Language & region`,args:{showLocale:!0}},S={name:`Closed`,args:{startOpen:!1},parameters:{docs:{description:{story:`Starts closed so the open transition is visible.`}}}},C=[`Open`,`LanguageAndRegion`,`Closed`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'Open'
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'Language & region',
  args: {
    showLocale: true
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: 'Closed',
  args: {
    startOpen: false
  },
  parameters: {
    docs: {
      description: {
        story: 'Starts closed so the open transition is visible.'
      }
    }
  }
}`,...S.parameters?.docs?.source}}}})))()}w();export{S as Closed,x as LanguageAndRegion,b as Open,C as __namedExportsOrder,y as default};