import{H as n,j as s}from"./index-D9ZPlJ_t.js";/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const d=n("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const p=n("LoaderCircle",[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]]);/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h=n("TriangleAlert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);function f({id:a,label:c,required:t,hint:e,error:o,children:r}){return s.jsxs("div",{children:[s.jsxs("label",{htmlFor:a,className:"mb-2 block text-sm font-medium text-fg-strong",children:[c,t&&s.jsx("span",{"aria-hidden":"true",className:"text-alert",children:" *"}),e&&s.jsxs("span",{className:"font-normal text-fg-mute",children:[" (",e,")"]})]}),r,o&&s.jsx("p",{id:`e-${a.replace(/^[a-z]+-/,"")}`,className:"mt-2 text-sm text-alert",children:o})]})}const l="https://api.web3forms.com/submit",i="d936e36a-a457-4feb-b40c-e74df14143fb";async function u(a,c){const t=await fetch(l,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({access_key:i,subject:a,from_name:"Solomon Radclyffe website",...c}),signal:AbortSignal.timeout(15e3)}),e=await t.json().catch(()=>null);if(!t.ok||!(e!=null&&e.success))throw new Error(`Web3Forms ${t.status}`)}export{d as C,f as F,p as L,h as T,u as s};
