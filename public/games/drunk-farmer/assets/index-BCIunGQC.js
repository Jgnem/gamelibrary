(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=512,t={10:new URL(``+new URL(`sym-10-DM-ERmk7.webp`,import.meta.url).href,``+import.meta.url).href,J:new URL(``+new URL(`sym-j-BcoQnH6m.webp`,import.meta.url).href,``+import.meta.url).href,Q:new URL(``+new URL(`sym-q-jCnQYJ3Z.webp`,import.meta.url).href,``+import.meta.url).href,K:new URL(``+new URL(`sym-k-DJK48TS8.webp`,import.meta.url).href,``+import.meta.url).href,A:new URL(``+new URL(`sym-a-DQOLcnEM.webp`,import.meta.url).href,``+import.meta.url).href,hay:new URL(``+new URL(`sym-haybale-CV6asMJg.webp`,import.meta.url).href,``+import.meta.url).href,cas:new URL(``+new URL(`sym-cas-S7zNd2eY.webp`,import.meta.url).href,``+import.meta.url).href,pit:new URL(``+new URL(`sym-pit-BcCJqExA.webp`,import.meta.url).href,``+import.meta.url).href,dog:new URL(``+new URL(`sym-dog-PHwcebxo.webp`,import.meta.url).href,``+import.meta.url).href,wld:new URL(``+new URL(`sym-wld-BoZiHdcU.webp`,import.meta.url).href,``+import.meta.url).href},n=new URL(``+new URL(`bottle-tile-D4kvrpA-.webp`,import.meta.url).href,``+import.meta.url).href,r=new URL(``+new URL(`background-desktop-muted-DIs2zQyC.webp`,import.meta.url).href,``+import.meta.url).href,i=new URL(``+new URL(`background-mobile-final-OXyc5S_l.webp`,import.meta.url).href,``+import.meta.url).href;function a(e){return new Promise((t,n)=>{let r=new Image;r.onload=()=>t(r),r.onerror=()=>n(Error(`Failed to load asset: ${e}`)),r.src=e})}function o(t){let n=Math.min(1,e/Math.max(t.width,t.height)),r=Math.max(1,Math.round(t.width*n)),i=Math.max(1,Math.round(t.height*n)),a=document.createElement(`canvas`);a.width=r,a.height=i;let o=a.getContext(`2d`,{willReadFrequently:!0});o.drawImage(t,0,0,r,i);let s=o.getImageData(0,0,r,i),c=s.data;if([[1,1],[r-2,1],[1,i-2],[r-2,i-2]].map(([e,t])=>c[(t*r+e)*4+3]).every(e=>e<8))return{canvas:a,w:r,h:i};let l=0,u=0,d=0;for(let[e,t]of[[1,1],[r-2,1],[1,i-2],[r-2,i-2]]){let n=(t*r+e)*4;l+=c[n],u+=c[n+1],d+=c[n+2]}l/=4,u/=4,d/=4;let f=u>140&&u>l*1.6&&u>d*1.6,p=(f?150:70)**2,m=e=>{let t=c[e]-l,n=c[e+1]-u,r=c[e+2]-d;return t*t+n*n+r*r},h=new Uint8Array(r*i);if(f)for(let e=0;e<r*i;e+=1)m(e*4)<p&&(h[e]=1);else{let e=new Int32Array(r*i),t=0,n=0,a=t=>{!h[t]&&m(t*4)<p&&(h[t]=1,e[n++]=t)};for(let e=0;e<r;e+=1)a(e),a((i-1)*r+e);for(let e=0;e<i;e+=1)a(e*r),a(e*r+(r-1));for(;t<n;){let n=e[t++],o=n%r;o>0&&a(n-1),o<r-1&&a(n+1),n>=r&&a(n-r),n<r*(i-1)&&a(n+r)}}for(let e=0;e<r*i;e+=1){let t=e*4;if(h[e]){c[t+3]=0;continue}let n=e%r;if((n>0&&h[e-1]||n<r-1&&h[e+1]||e>=r&&h[e-r]||e<r*(i-1)&&h[e+r])&&(c[t+3]=Math.min(c[t+3],150),f)){let e=Math.max(c[t],c[t+2])+24;c[t+1]>e&&(c[t+1]=e)}}o.putImageData(s,0,0);let g=r,_=i,v=-1,y=-1;for(let e=0;e<i;e+=1)for(let t=0;t<r;t+=1)c[(e*r+t)*4+3]>8&&(t<g&&(g=t),t>v&&(v=t),e<_&&(_=e),e>y&&(y=e));if(v<0)return{canvas:a,w:r,h:i};let b=v-g+1,x=y-_+1,S=document.createElement(`canvas`);return S.width=b,S.height=x,S.getContext(`2d`).drawImage(a,g,_,b,x,0,0,b,x),{canvas:S,w:b,h:x}}function s(e){let{canvas:t,w:n,h:r}=e,i=document.createElement(`canvas`);i.width=n,i.height=r;let a=i.getContext(`2d`,{willReadFrequently:!0});a.drawImage(t,0,0);let o=a.getImageData(0,0,n,r),s=o.data;for(let e=0;e<s.length;e+=4){let t=(s[e]*.3+s[e+1]*.59+s[e+2]*.11)*.72;s[e]=t,s[e+1]=t,s[e+2]=t}return a.putImageData(o,0,0),{canvas:i,w:n,h:r}}function c(e,[t,n,r],i=.55){let{canvas:a,w:o,h:s}=e,c=document.createElement(`canvas`);c.width=o,c.height=s;let l=c.getContext(`2d`,{willReadFrequently:!0});l.drawImage(a,0,0);let u=l.getImageData(0,0,o,s),d=u.data;for(let e=0;e<d.length;e+=4){let a=(d[e]*.3+d[e+1]*.59+d[e+2]*.11)/255;d[e]=d[e]*(1-i)+t*a*i,d[e+1]=d[e+1]*(1-i)+n*a*i,d[e+2]=d[e+2]*(1-i)+r*a*i}return l.putImageData(u,0,0),{canvas:c,w:o,h:s}}var l={symbols:new Map,bottleTile:null,bottleTileEmpty:null,bottleTileBeer:null,bottleTileWine:null,bottleTileMoonshine:null,bottleTileJug:null,bottleTileBarrel:null};async function u(){let e=Object.entries(t),[r,i]=await Promise.all([Promise.all(e.map(([,e])=>a(e))),a(n)]);e.forEach(([e],t)=>{l.symbols.set(String(e),o(r[t]))}),l.bottleTile=o(i),l.bottleTileEmpty=s(l.bottleTile),l.bottleTileBeer=c(l.bottleTile,[255,176,46]),l.bottleTileWine=c(l.bottleTile,[168,32,72]),l.bottleTileMoonshine=c(l.bottleTile,[255,244,200],.7),l.bottleTileJug=c(l.bottleTile,[214,128,36],.65),l.bottleTileBarrel=c(l.bottleTile,[255,96,24],.75)}function d(e){return l.symbols.get(String(e))||null}function f(e=`closed`){return e===`empty`?l.bottleTileEmpty:e===`beer`?l.bottleTileBeer:e===`wine`?l.bottleTileWine:e===`moonshine`?l.bottleTileMoonshine:e===`jug`?l.bottleTileJug:e===`barrel`?l.bottleTileBarrel:l.bottleTile}function p(e,t,n,r,i,a,o={}){if(!t)return;let{alpha:s=1,scaleX:c=1,scaleY:l=1,shadow:u=null}=o,d=Math.min(i/t.w,a/t.h),f=t.w*d*c,p=t.h*d*l;e.save(),e.globalAlpha=s,u&&(e.shadowColor=u.color,e.shadowBlur=u.blur,e.shadowOffsetY=u.offsetY||0),e.drawImage(t.canvas,n-f/2,r-p/2,f,p),e.restore()}function m(e,t,n,r,i={}){e.save(),e.translate(t,n),e.scale((i.sx??1)*(i.scale??1),(i.sy??1)*(i.scale??1)),e.globalAlpha*=i.alpha??1;let a=r,o=e.createLinearGradient(0,-a*.4,0,a*.4);o.addColorStop(0,`#fff0a0`),o.addColorStop(.5,`#e9ad32`),o.addColorStop(1,`#875010`),e.fillStyle=`#273a19`,e.strokeStyle=o,e.lineWidth=a*.045,e.beginPath(),e.roundRect(-a*.42,-a*.42,a*.84,a*.84,a*.08),e.fill(),e.stroke(),e.fillStyle=`#d5a465`,e.strokeStyle=`#71451e`,e.lineWidth=a*.022,e.beginPath(),e.moveTo(-a*.12,-a*.29),e.lineTo(a*.12,-a*.29),e.lineTo(a*.075,-a*.16),e.bezierCurveTo(a*.36,a*.13,a*.24,a*.22,0,a*.22),e.bezierCurveTo(-a*.24,a*.22,-a*.36,a*.13,-a*.075,-a*.16),e.closePath(),e.fill(),e.stroke(),e.beginPath(),e.moveTo(-a*.1,-a*.15),e.lineTo(a*.1,-a*.15),e.stroke(),e.fillStyle=`#fff0a0`;for(let[t,n,r]of[[-.08,.01,-.5],[.08,.03,.5],[0,.11,.2]])e.beginPath(),e.ellipse(a*t,a*n,a*.026,a*.05,r,0,Math.PI*2),e.fill();e.font=`900 ${a*.16}px system-ui, sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillStyle=`#fff0a0`,e.fillText(`BONUS`,0,a*.32),e.restore()}function h(e,t,n,r,i={}){e.save(),e.translate(t,n),e.scale(i.scaleX??1,i.scaleY??1),e.globalAlpha*=i.alpha??1,e.fillStyle=`#65491f`,e.strokeStyle=`#e9bd5a`,e.lineWidth=r*.025,e.beginPath(),e.roundRect(-r*.34,-r*.32,r*.68,r*.64,r*.12),e.fill(),e.stroke();for(let[t,n,i]of[[-.16,-.1,-.5],[.03,-.13,.4],[.18,.02,-.3],[-.11,.13,.6],[.07,.15,-.6]])e.fillStyle=`#ffe2a0`,e.beginPath(),e.ellipse(r*t,r*n,r*.038,r*.085,i,0,Math.PI*2),e.fill();e.restore()}var g={gray:{top:`#b89468`,bottom:`#777d84`,text:`#23262a`},amber:{top:`#ffcf5c`,bottom:`#cf7d05`,text:`#4d3100`},green:{top:`#74dd80`,bottom:`#239a33`,text:`#08340f`},purple:{top:`#bd66e0`,bottom:`#67248c`,text:`#ffffff`},orange:{top:`#ffb759`,bottom:`#dd6300`,text:`#4f2400`}},_={10:{color:`gray`,label:`10`},J:{color:`gray`,label:`J`},Q:{color:`gray`,label:`Q`},K:{color:`gray`,label:`K`},A:{color:`gray`,label:`A`},hay:{color:`amber`,label:`Hay`},cas:{color:`amber`,label:`Cas`},pit:{color:`green`,label:`Pit`},dog:{color:`green`,label:`Dog`},wld:{color:`purple`,label:`CHICK`},hen:{color:`orange`,label:`Hen`}},v={haystack:`hay`,cassava:`cas`,pitchfork:`pit`,dog:`dog`,wild:`wld`,chicken:`wld`,hen:`hen`};function y(e){let t=String(e);if(_[t])return _[t];let n=v[t.toLowerCase()];return n&&_[n]?_[n]:{color:`gray`,label:t}}var b=null;function x(e){b=Math.max(.1,Math.round(e*100)/100)}function S(){return b??(typeof window<`u`&&window.devicePixelRatio||1)}function ee(e,t){if(typeof document<`u`&&document.createElement){let n=document.createElement(`canvas`);return n.width=e,n.height=t,n}if(typeof OffscreenCanvas<`u`)return new OffscreenCanvas(e,t);throw Error(`No canvas factory available.`)}function te(e,t,n,r,i,a){let o=Math.min(a,r/2,i/2);e.beginPath(),e.moveTo(t+o,n),e.arcTo(t+r,n,t+r,n+i,o),e.arcTo(t+r,n+i,t,n+i,o),e.arcTo(t,n+i,t,n,o),e.arcTo(t,n,t+r,n,o),e.closePath()}var ne=new Map;function re(e,t,n){let r=Math.max(E,D),i=Math.ceil(r*.2),a=r+i*2,o=ee(Math.round(a*n),Math.round(a*n)),s=o.getContext(`2d`);s.scale(n,n);let c=y(e),l=g[c.color]||g.gray,u=E*.94,f=D*.94,p=Math.min(u,f),m=i+r/2,h=i+r/2,b=String(e),x=d(_[b]?b:v[b.toLowerCase()]||b);if(x){let e=c.color===`gray`,t=b===`pit`?1.18:e?.8:1,n=Math.min(u/x.w,f/x.h)*t,r=1.1,l=Math.min(x.w*n*r,u),d=Math.min(x.h*n*r,f);return s.save(),s.shadowColor=`rgba(0,0,0,0.55)`,s.shadowBlur=p*.08,s.shadowOffsetY=p*.03,s.drawImage(x.canvas,m-l/2,h-d/2,l,d),s.restore(),{canvas:o,sprite:a,margin:i}}let S=p*.24;s.font=`700 ${Math.round(S)}px system-ui, sans-serif`,s.textAlign=`center`,s.textBaseline=`middle`;let te=p*.94;return s.save(),s.shadowColor=`rgba(0,0,0,0.35)`,s.shadowBlur=S*.12,s.shadowOffsetY=S*.06,s.lineJoin=`round`,s.lineWidth=Math.max(1,S*.06),s.strokeStyle=`rgba(0,0,0,0.35)`,s.strokeText(c.label,m,h,te),s.restore(),s.fillStyle=l.top,s.fillText(c.label,m,h,te),{canvas:o,sprite:a,margin:i}}function ie(e,t){let n=S(),r=`${e}|${t}|${n}`,i=ne.get(r);return i||(i=re(e,t,n),ne.set(r,i)),i}function ae(e,t,n,r,i,a={}){if(t==null)return;if(t===`seed`)return h(e,n,r,i,a);if(t===`bonus`)return m(e,n,r,i,{sx:a.scaleX,sy:a.scaleY,alpha:a.alpha});let{scaleX:o=1,scaleY:s=1,alpha:c=1,removing:l=!1,isWild:u=!1,isSticky:d=!1}=a,f=ie(t,i),p=f.sprite*o,_=f.sprite*s;e.save(),(c<1||l)&&(e.globalAlpha=(l?.4:1)*c),e.drawImage(f.canvas,n-p/2,r-_/2,p,_),e.restore();let v=i-i*.08*2;if(u){let t=v*.12;e.save(),e.beginPath(),e.arc(n+v/2-t,r-v/2+t,t,0,Math.PI*2),e.fillStyle=g.purple.bottom,e.fill(),e.lineWidth=1.5,e.strokeStyle=`rgba(255,255,255,0.85)`,e.stroke(),e.restore()}d&&se(e,n,r,i,1,!0)}function oe(e,t,n){let r=t-E/2,i=n-D/2,a=r+E,o=i+D;e.fillStyle=`#1a1209`,e.fillRect(r-.5,i-.5,E+1,D+1);let s=Math.max(1,Math.round(D*.012)),c=s%2==1?.5:0;e.save(),e.lineWidth=s,e.strokeStyle=`rgba(105,63,28,0.72)`,e.beginPath(),e.moveTo(Math.round(a)+c,i),e.lineTo(Math.round(a)+c,o),e.moveTo(r,Math.round(o)+c),e.lineTo(a,Math.round(o)+c),e.stroke(),e.lineWidth=1,e.strokeStyle=`rgba(235,166,78,0.16)`,e.beginPath(),e.moveTo(Math.round(r)+c,i),e.lineTo(Math.round(r)+c,o),e.moveTo(r,Math.round(i)+c),e.lineTo(a,Math.round(i)+c),e.stroke(),e.restore()}function se(e,t,n,r,i=1,a=!1){let o=r-r*.06*2,s=t-o/2,c=n-o/2,l=o*.2;e.save(),e.globalAlpha=i,e.lineWidth=Math.max(3,r*.07),e.strokeStyle=`#ffd700`,e.shadowColor=`rgba(255,215,0,0.85)`,e.shadowBlur=r*.2,a&&e.setLineDash([r*.12,r*.08]),te(e,s,c,o,o,l),e.stroke(),e.restore()}var C=1672,w=941,ce=6,le=6,T={x:452,y:192,w:756,h:618},E=T.w/ce,D=T.h/le,O=T.w,k=T.h,ue=D,A={x:1216,y:242,w:456,h:700},de=1,fe={x:0,y:0,w:C,h:w},pe=null;function me(){return pe?pe.clientWidth/C:1}function he(e){let t=typeof e==`string`?document.querySelector(e):e;if(!t)throw Error(`initStage: container element not found.`);pe=t;let n=localStorage.getItem(`tdf-display-mode`),a=n?n===`mobile`:window.innerHeight>window.innerWidth;a&&(C=941,w=1672,Object.assign(T,{x:140,y:485,w:778,h:720}),Object.assign(A,{x:500,y:900,w:456,h:700}),de=.8),E=T.w/ce,D=T.h/le,O=T.w,k=T.h,ue=D,Object.assign(fe,{x:0,y:0,w:C,h:w}),t.style.position=`relative`,a?(t.style.backgroundImage=`url(${i})`,document.body.style.background=`#11120f`):t.style.backgroundImage=`url(${r})`,t.style.backgroundSize=`100% 100%`,t.style.overflow=`hidden`,t.classList.add(a?`tdf-mobile`:`tdf-desktop`);function o(){let e=Math.min(window.innerWidth/C,window.innerHeight/w);t.style.width=`${C*e}px`,t.style.height=`${w*e}px`,document.documentElement.style.setProperty(`--tdf-stage-w`,`${Math.round(C*e)}px`),document.documentElement.style.setProperty(`--tdf-stage-h`,`${Math.round(w*e)}px`)}return o(),{stage:t,resizeStage:o}}function ge(e,t){if(!pe)throw Error(`mountStageCanvas: initStage must run first.`);let n=document.createElement(`canvas`);t&&(n.className=t),n.style.position=`absolute`,n.style.left=`${e.x/C*100}%`,n.style.top=`${e.y/w*100}%`,n.style.width=`${e.w/C*100}%`,n.style.height=`${e.h/w*100}%`,pe.appendChild(n);let r=n.getContext(`2d`);function i(){n.style.left=`${e.x/C*100}%`,n.style.top=`${e.y/w*100}%`,n.style.width=`${e.w/C*100}%`,n.style.height=`${e.h/w*100}%`;let t=typeof window<`u`&&window.devicePixelRatio||1,i=me();n.width=Math.max(1,Math.round(e.w*i*t)),n.height=Math.max(1,Math.round(e.h*i*t)),r.setTransform(i*t,0,0,i*t,0,0)}return i(),{canvas:n,ctx:r,resize:i}}function _e(e){let{resizeStage:t}=he(e),n=ge(T,`game-grid`);function r(){t(),n.resize();let e=typeof window<`u`&&window.devicePixelRatio||1;x(me()*e)}return r(),{canvas:n.canvas,ctx:n.ctx,cellSize:ue,resize:r,resizeStage:t}}function j(e,t){return{x:t*E+E/2,y:e*D+D/2}}function ve(e){return{x:T.x+e.x,y:T.y+e.y}}var M={cols:6,rows:6},ye=5e3,be={10:12,J:12,Q:10,K:10,A:8,hay:7,cas:6,pit:5,dog:4,wld:3},xe={spawn_chance:.12,min_seeds:2,max_seeds:7,moved_wild_cluster_limit:2},Se={10:[0,0,0,0,.081881,.137805,.219684,.331651,.495413,.717103,.992831,1.378402,1.929738,2.756801,3.583866],J:[0,0,0,0,.081881,.137805,.219684,.331651,.495413,.717103,.992831,1.378402,1.929738,2.756801,3.583866],Q:[0,0,0,0,.109843,.193847,.303689,.469457,.717103,1.04675,1.488245,2.095622,3.032529,4.135202,5.513486],K:[0,0,0,0,.109843,.193847,.303689,.469457,.717103,1.04675,1.488245,2.095622,3.032529,4.135202,5.513486],A:[0,0,0,0,.165886,.27561,.441493,.661297,.992831,1.488245,2.095622,3.032529,4.135202,5.789331,7.719068],hay:[0,0,0,0,.331651,.551336,.882988,1.378402,2.095622,3.032529,4.41093,6.340549,8.821741,12.129881,15.438019],cas:[0,0,0,0,.551336,.936907,1.488245,2.315306,3.583866,5.237994,7.44334,10.751479,14.886682,20.676015,26.465225],pit:[0,0,0,0,.992831,1.654128,2.646958,4.135202,6.340549,9.37296,13.232554,19.021884,26.465225,36.941095,47.416848],dog:[0,0,0,0,1.654128,2.756801,4.41093,6.892006,10.475752,15.438019,22.054296,31.703101,44.108708,61.752074,79.395439]},Ce={spawn_chance:.16,count_weights:[{count:1,weight:70},{count:2,weight:20},{count:3,weight:10}]},we={buff_values:[{value:3,weight:70},{value:5,weight:25},{value:10,weight:5}]},Te={max_value:25,ferment_interval:10,ferment_amount:1},Ee={max_steps:7,step_multipliers:[1,1,1,2,2,3,4]},N={count:5,shot_chance:1,guaranteed_chickens:3,buffs_persist:!1,bottles_disabled:!0},De=`wld`,Oe=Object.keys(be),ke=Oe.reduce((e,t)=>e+be[t],0),Ae=Oe.filter(e=>e!==De),je=Ae.reduce((e,t)=>e+be[t],0);function Me(e,t){let n=Math.random()*t;for(let t of e)if(n-=be[t],n<0)return t;return e[e.length-1]}function Ne(){return Me(Oe,ke)}function Pe(){return Array.from({length:M.rows},()=>Array.from({length:M.cols},()=>null))}function Fe(e){return e.map(e=>e.slice())}function Ie(){let e=Pe();for(let t=0;t<M.rows;t+=1)for(let n=0;n<M.cols;n+=1)e[t][n]=Ne();return e}function Le(e,t){let n=[[-1,0],[1,0],[0,-1],[0,1]],r=[];for(let[i,a]of n){let n=e+i,o=t+a;n>=0&&n<M.rows&&o>=0&&o<M.cols&&r.push({row:n,col:o})}return r}function P(e){return`${e.row},${e.col}`}function Re(e){let t=new Map(e.map(e=>[P(e),e])),n=new Set,r=[];for(let i of e){if(n.has(P(i)))continue;let e=[],a=[i];for(n.add(P(i));a.length;){let r=a.pop();e.push(r);for(let e of Le(r.row,r.col)){let r=P(e);t.has(r)&&!n.has(r)&&(n.add(r),a.push(t.get(r)))}}r.push(e)}return r}function ze(e){let t=new Set;for(let n=0;n<M.rows;n+=1)for(let r=0;r<M.cols;r+=1){let i=e[n][r];i!==null&&i!==De&&Se[i]&&t.add(i)}let n=[];for(let r of t){let t=[];for(let n=0;n<M.rows;n+=1)for(let i=0;i<M.cols;i+=1){let a=e[n][i];a===r?t.push({row:n,col:i,isWild:!1}):a===De&&t.push({row:n,col:i,isWild:!0})}for(let e of Re(t)){let t=e.filter(e=>!e.isWild).length;e.length>=5&&t>=1&&n.push({symbol:r,cells:e})}}return n}function Be(e,{sharedWilds:t=[],sharedWildLimit:n=2}={}){let r=ze(e);r.sort((e,t)=>t.cells.length-e.cells.length);let i=new Map,a=new Set(t.map(P)),o=[];for(let e of r){let t=e.cells.filter(e=>!(e.isWild&&(i.get(P(e))||0)>=(a.has(P(e))?n:1)));for(let n of Re(t)){let t=n.filter(e=>!e.isWild).length;if(n.length>=5&&t>=1){for(let e of n)e.isWild&&i.set(P(e),(i.get(P(e))||0)+1);o.push({symbol:e.symbol,cells:n.map(e=>({row:e.row,col:e.col}))})}}}return o}function Ve(e){let t=Pe();for(let n=0;n<M.cols;n+=1){let r=[];for(let t=0;t<M.rows;t+=1)e[t][n]!==null&&r.push(e[t][n]);let i=M.rows-1;for(let e=r.length-1;e>=0;--e,--i)t[i][n]=r[e];for(;i>=0;)t[i][n]=null,--i}return t}function He(e){let t=Fe(e);for(let e=0;e<M.rows;e+=1)for(let n=0;n<M.cols;n+=1)t[e][n]===null&&(t[e][n]=Me(Ae,je));return t}function Ue(e,t=Se){let n=0;for(let r of Be(e)){let e=t[r.symbol];if(!e)continue;let i=Math.min(r.cells.length,e.length-1);n+=e[i]}return n}var We=typeof process<`u`&&process.argv&&process.argv[1];if(We&&decodeURIComponent(import.meta.url).endsWith(We.replace(/\\/g,`/`))){let e=e=>e.map(e=>e.map(e=>String(e??`·`).padStart(3,` `)).join(` `)).join(`
`);for(let t=1;t<=10;t+=1){let n=Ie(),r=Be(n),i=Ue(n);if(console.log(`\n=== Sample grid #${t} ===`),console.log(e(n)),r.length===0)console.log(`clusters: none (no 5+ clusters)`);else{console.log(`clusters: ${r.length}`);for(let e of r)console.log(`  ${e.symbol} × ${e.cells.length}`)}console.log(`total win multiplier: ${i.toFixed(2)}`)}}function F(e,t,n,r=[],i={}){let a=t.length,o=a>0?t[0].length:0;e.clearRect(0,0,O,k);for(let t=0;t<a;t+=1)for(let r=0;r<o;r+=1){let{x:i,y:a}=j(t,r,n);oe(e,i,a,n)}i.drawUnderlay&&i.drawUnderlay(e);for(let r=0;r<a;r+=1)for(let a=0;a<o;a+=1){let{x:o,y:s}=j(r,a,n);(!i.hiddenCells||!i.hiddenCells.has(`${r},${a}`))&&ae(e,t[r][a],o,s,n,{})}for(let t of r||[]){let{x:r,y:i}=j(t.row,t.col,n);se(e,r,i,n,1)}i.drawOverlay&&i.drawOverlay(e)}var Ge=1.03,Ke=.96,qe={fall:400,ease:Ze,spring:!1,bounce:0,settle:0,squash:0},Je={fall:450,ease:Qe,spring:!0,bounce:50,settle:60,squash:70},I={fall:300,ease:Qe,spring:!0,bounce:50,settle:60,squash:70},Ye=16;function Xe(e){return e.fall+(e.spring?e.bounce+e.settle:0)}var L=(e,t,n)=>e+(t-e)*n;function Ze(e){return e*e*e}function Qe(e){return e*e}function $e(e){return e<.5?2*e*e:1-(-2*e+2)**2/2}function et(e){return e*(2-e)}function R(e){return 1-(1-e)**3}var tt=()=>typeof performance<`u`&&performance.now?performance.now():Date.now(),nt=e=>typeof requestAnimationFrame<`u`?requestAnimationFrame(e):setTimeout(()=>e(tt()),Ye);function z(e,t){return new Promise(n=>{let r=tt();(function i(){let a=Math.min(1,(tt()-r)/e);t(a),a<1?nt(i):n()})()})}function rt(e){return new Promise(t=>setTimeout(t,e))}function it(e,t,n,r,i,a,o){return{symbol:e,x:t,startY:n,targetY:r,delay:i,cellSize:a,timing:o}}function at(e,t,n=Je){let{startY:r,targetY:i}=t,{fall:a,bounce:o,settle:s,squash:c,ease:l,spring:u}=n,d=n.overshoot??9,f=n.bounceBack??1,p=n.squashX??1.03,m=n.squashY??.96;if(e<=0)return{y:r,sx:1,sy:1,settled:!1};if(e<a){let t=e/a;return{y:L(r,u?i+d:i,l(t)),sx:1,sy:1,settled:!1}}if(!u)return{y:i,sx:1,sy:1,settled:!0};let h=e-a,g;g=h<o?L(i+d,i-f,et(h/o)):h<o+s?L(i-f,i,R((h-o)/s)):i;let _=1,v=1;if(h<c){let e=et(h/c);_=L(p,1,e),v=L(m,1,e)}return{y:g,sx:_,sy:v,settled:h>=o+s}}function ot(e,{width:t,height:n,drawBackground:r,drawOverlay:i,symbols:a,clip:o=!1,timing:s=Je}){let c=0;for(let e of a){let t=e.delay+Xe(e.timing||s);t>c&&(c=t)}let l=(r,c)=>{e.save(),o&&(e.beginPath(),e.rect(0,0,t,n),e.clip()),!c&&i&&i(e,r);for(let t of a){let n=c?{y:t.targetY,sx:1,sy:1}:at(r-t.delay,t,t.timing||s);t.draw?t.draw(e,t.x,n.y,t.cellSize,{sx:n.sx,sy:n.sy}):ae(e,t.symbol,t.x,n.y,t.cellSize,{scaleX:n.sx,scaleY:n.sy})}e.restore()};return new Promise(i=>{let a=tt();(function o(){let s=tt()-a;e.clearRect(0,0,t,n),r&&r(e),l(s,!1),s<c?nt(o):(e.clearRect(0,0,t,n),r&&r(e),l(s,!0),i())})()})}function st(e,t,n,r=null,i={}){let a=t.length,o=a>0?t[0].length:0;if(a===0||o===0)return Promise.resolve();let s=O,c=k,l=(a+1)*n,u=r?520:0,d=[],f=[];for(let e=0;e<a;e+=1)for(let a=0;a<o;a+=1){let{x:o,y:s}=j(e,a,n);f.push({x:o,y:s});let c=a*70,p=r&&r[e]?r[e][a]:null;if(p!=null){let t=it(p,o,s,s+l,c,n,qe),r=i.exitCellOverrides?.get(`${e},${a}`);r?.symbol!==void 0&&(t.symbol=r.symbol),r?.draw&&(t.draw=r.draw),d.push(t)}let m=i.cellOverrides?i.cellOverrides.get(`${e},${a}`):null,h=it(m&&m.symbol!==void 0?m.symbol:t[e][a],o,s-l,s,c+u,n,Je);m&&m.draw&&(h.draw=m.draw),d.push(h)}return ot(e,{width:s,height:c,drawBackground:e=>{for(let t of f)oe(e,t.x,t.y,n);i.drawUnderlay&&i.drawUnderlay(e)},drawOverlay:i.drawOverlay,symbols:d,clip:!0})}var ct=e=>`${e.row},${e.col}`;function lt(e){return e>=20?{top:`#9b641a`,bottom:`#55300d`,edge:`#301909`,light:`#fff3b1`,ink:`#ffc348`,glow:`#ffd064`}:e>=10?{top:`#244879`,bottom:`#142741`,edge:`#09182c`,light:`#d8fcff`,ink:`#65dfff`,glow:`#69dfff`}:{top:`#8d2830`,bottom:`#50151d`,edge:`#300e15`,light:`#ffe0ba`,ink:`#e79a6f`,glow:`#f9a171`}}function ut(e,t,n,r,i=1){let a=Math.min(1,Math.max(0,i)),o=r*(.39+.055*(1-a));e.save(),e.globalAlpha*=Math.min(1,a*4),e.lineCap=`round`;for(let[i,a]of[[`#17242b`,.085],[`#f6edcf`,.042]]){e.strokeStyle=i,e.lineWidth=r*a,e.beginPath();for(let r=0;r<4;r++){let i=r*Math.PI/2;e.moveTo(t+Math.cos(i+.2)*o,n+Math.sin(i+.2)*o),e.arc(t,n,o,i+.2,i+Math.PI/2-.2),e.moveTo(t+Math.cos(i)*o*.68,n+Math.sin(i)*o*.68),e.lineTo(t+Math.cos(i)*o*1.12,n+Math.sin(i)*o*1.12)}e.stroke()}e.restore()}function dt(e,t,n,{scale:r=1,alpha:i=1}={}){let{x:a,y:o}=j(t.row,t.col),s=lt(t.value),c=`×${t.value}`,l=n*(c.length>3?.36:.46);e.save(),e.globalAlpha*=i,e.translate(a,o),e.scale(r,r),e.font=`900 ${l}px system-ui, sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.lineJoin=`round`,e.strokeStyle=s.edge,e.lineWidth=n*.085,e.strokeText(c,0,1);let u=e.createLinearGradient(0,-l/2,0,l/2);u.addColorStop(0,s.light),u.addColorStop(1,s.ink),e.fillStyle=u,e.fillText(c,0,1),e.restore()}function ft(e){let t=new Map((e.effectiveBuffs||[]).map(e=>[ct(e),e])),n=new Set,r=new Set((e.persistentBuffs||[]).map(ct));return e.tumble.steps.map((i,a)=>{let o=[],s=[],c=(e.boostedClusters||[]).filter(e=>e.step===a),l=0;for(let e of i.clusters){let i=!1;for(let a of e.cells){let e=ct(a);!t.has(e)||n.has(e)||(n.add(e),i=!0,o.push({...t.get(e),consumed:!r.has(e)}))}i&&c[l]&&s.push({...c[l++],cells:e.cells})}return{buffs:o,awards:s}})}function pt(e,t,n,r,i=1){for(let i of t.buffs)dt(e,i,n,{scale:1+Math.sin(Math.min(1,r*3)*Math.PI)*.15});if(!t.awards.length)return;let a=t.awards[Math.min(t.awards.length-1,Math.floor(r*t.awards.length))],o=a.cells.map(e=>j(e.row,e.col)),s=Math.max(E,Math.min(O-E,o.reduce((e,t)=>e+t.x,0)/o.length)),c=Math.max(n*.2,Math.min(k-n*.35,Math.min(...o.map(e=>e.y))-n*.57)),l=`${(a.baseWin*i).toFixed(2)} × ${a.factor} = ${a.win.toFixed(2)}x`;e.save(),e.font=`900 ${n*.24}px system-ui, sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`;let u=Math.min(O-12,e.measureText(l).width+n*.3),d=Math.max(u/2+6,Math.min(O-u/2-6,s));e.fillStyle=`rgba(16, 23, 20, 0.94)`,e.fillRect(d-u/2,c-n*.19,u,n*.38),e.strokeStyle=`#d9c89c`,e.lineWidth=1.5,e.strokeRect(d-u/2,c-n*.19,u,n*.38),e.fillStyle=`#fff3cd`,e.fillText(l,d,c,u-10),e.restore()}var mt=120,ht=100,gt=30;function _t(e){return e>=4?{...I,fall:Math.max(230,I.fall-35),bounce:70,settle:70,squash:85,overshoot:17,bounceBack:4,squashX:Ge+.04,squashY:Ke-.04}:e===3?{...I,fall:Math.max(230,I.fall-45),bounce:62,settle:66,squash:78,overshoot:14,bounceBack:3,squashX:Ge+.025,squashY:Ke-.025}:e===2?{...I,fall:Math.max(240,I.fall-25),bounce:56,settle:60,squash:74,overshoot:12,bounceBack:2,squashX:Ge+.015,squashY:Ke-.015}:I}function vt(e){return e>=4?160:e===3?140:e===2?125:mt}function yt(e){return e>=4?85:e===3?45:gt}function bt(e,t,n){if(e<3)return{x:0,y:0};let r=n*(e>=4?.035:.018)*(1-t*.35);return{x:Math.sin(t*Math.PI*12)*r,y:Math.cos(t*Math.PI*10)*r*.55}}function xt(e,t,n,r,i){if(t<3)return;let a=t>=4?.18:.09;e.save(),e.globalAlpha=a*(.55+.45*Math.sin(n*Math.PI)),e.fillStyle=t>=4?`#8b5cff`:`#ffd35a`,e.fillRect(0,0,r,i),e.restore()}function St(e,t){let n=e.map(e=>e.slice());for(let{row:e,col:r}of t)n[e][r]=null;return He(Ve(n))}async function Ct(e,t,n,r={}){if(!t||t.length===0)return null;let i=t[0].grid.length,a=t[0].grid[0].length,o=O,s=k,c=e=>{for(let t=0;t<i;t+=1)for(let r=0;r<a;r+=1){let{x:i,y:a}=j(t,r,n);oe(e,i,a,n)}},l=null;for(let u=0;u<t.length;u+=1){let d=t[u],f=Number.isFinite(d.cascadeLevel)?d.cascadeLevel:1,p=[...new Map(d.clusters.flatMap(e=>e.cells).map(e=>[`${e.row},${e.col}`,e])).values()],m=d.nextGrid||(u+1<t.length?t[u+1].grid:St(d.grid,p));l=m;let h=vt(f);await z(h,t=>{e.clearRect(0,0,o,s);let l=bt(f,t,n);e.save(),e.translate(l.x,l.y),c(e),r.drawUnderlay&&r.drawUnderlay(e,t*h);for(let t=0;t<i;t+=1)for(let i=0;i<a;i+=1){let{x:a,y:o}=j(t,i,n);(!r.hiddenCells||!r.hiddenCells.has(`${t},${i}`))&&ae(e,d.grid[t][i],a,o,n,{})}xt(e,f,t,o,s);let u=.35+.65*Math.abs(Math.sin(t*Math.PI*2));for(let t of p){let{x:r,y:i}=j(t.row,t.col,n);se(e,r,i,n,u)}r.drawOverlay&&r.drawOverlay(e,t*h),e.restore()}),r.onStepFlash&&r.hiddenWinnerCells?.clear(),r.onStepFlash&&await r.onStepFlash(u,d);let g=new Set(r.hiddenWinnerCells||[]),_=r.buffPresentation?.[u];_?.buffs.length&&await z(Math.max(650,_.awards.length*650),t=>{F(e,d.grid,n,p,{hiddenCells:new Set([...r.hiddenCells||[],...g]),drawUnderlay:r.drawUnderlay,drawOverlay:e=>{pt(e,_,n,t,d.winMultiplier||1),r.drawOverlay&&r.drawOverlay(e,t*650)}})}),r.onStepResolved&&r.onStepResolved(u,d);let v=Array.from({length:a},()=>new Set);for(let{row:e,col:t}of p)v[t].add(e);let y=[],b=[];for(let e=0;e<a;e+=1){let t=v[e],a=t.size;if(a===0){for(let t=0;t<i;t+=1){let{x:i,y:a}=j(t,e,n);(!r.hiddenCells||!r.hiddenCells.has(`${t},${e}`))&&b.push({symbol:m[t][e],x:i,y:a})}continue}let o=Math.max(...t),s=a*n,c=e*40;for(let t=0;t<i;t+=1){let i=j(t,e,n);t>o?(!r.hiddenCells||!r.hiddenCells.has(`${t},${e}`))&&b.push({symbol:m[t][e],x:i.x,y:i.y}):(!r.hiddenCells||!r.hiddenCells.has(`${t},${e}`))&&y.push(it(m[t][e],i.x,i.y-s,i.y,c,n))}}let x=e=>{c(e),r.drawUnderlay&&r.drawUnderlay(e,0);for(let t of b)ae(e,t.symbol,t.x,t.y,n,{})},S=p.filter(e=>!r.hiddenCells||!r.hiddenCells.has(`${e.row},${e.col}`)).filter(e=>!g.has(`${e.row},${e.col}`)).map(e=>{let{x:t,y:r}=j(e.row,e.col,n);return{symbol:d.grid[e.row][e.col],x:t,y:r}});await ot(e,{width:o,height:s,drawBackground:x,drawOverlay:(e,t)=>{let i=Math.max(0,1-t/ht);if(i>0){let t=(1-i)*n*.35,r=1-(1-i)*.25;for(let a of S)ae(e,a.symbol,a.x,a.y+t,n,{alpha:i,scaleX:r,scaleY:r})}r.drawOverlay&&r.drawOverlay(e,t)},symbols:y,timing:_t(f)}),await rt(yt(f))}return l}var wt=`rgba(255,207,92,0.95)`,Tt={beer:`rgba(255,176,46,0.95)`,wine:`rgba(214,60,110,0.95)`,moonshine:`rgba(255,246,214,1)`,jug:`rgba(230,140,40,1)`,barrel:`rgba(255,96,24,1)`};function Et(e){return`${e.row},${e.col}`}function Dt(e,t,n,r,i={}){let{variant:a=`closed`,alpha:o=1,scale:s=1,sx:c=1,sy:l=1,glow:u=0}=i,d=r*.9*s;p(e,f(a),t,n,d,d,{alpha:o,scaleX:c,scaleY:l,shadow:u>0?{color:Tt[a]||wt,blur:r*(.1+u*.22)}:{color:`rgba(0,0,0,0.5)`,blur:r*.08,offsetY:r*.03}})}function Ot(e,t,n=null){let r=new Map;for(let n=0;n<t.row;n+=1)r.set(`${n},${t.col}`,{symbol:e[n+1][t.col]});return r.set(Et(t),{draw:(e,t,r,i,a={})=>n?n(e,t,r,i,a):Dt(e,t,r,i,{variant:`closed`,sx:a.sx,sy:a.sy})}),r}var kt=`wld`,At=3,jt=500,Mt=Ee.max_steps;function Nt(e){return Ee.step_multipliers[e-1]||1}var Pt=Object.keys(be).filter(e=>e!==kt),Ft=Pt.reduce((e,t)=>e+be[t],0);function It(e){return e.map(e=>e.slice())}function B(e,t){return`${e},${t}`}function Lt(e){let[t,n]=e.split(`,`).map(Number);return{row:t,col:n}}function Rt(e){let t=e()*Ft;for(let e of Pt)if(t-=be[e],t<0)return e;return Pt[Pt.length-1]}function zt(e){let t=Se[e.symbol];return t?t[Math.min(e.cells.length,t.length-1)]:0}function Bt(e){let t=0;for(let n of e)t+=zt(n);return t}function Vt(e,t){let n=Array.from({length:M.rows},()=>Array.from({length:M.cols},()=>null));for(let r=0;r<M.cols;r+=1){for(let i=0;i<M.rows;i+=1)t.has(B(i,r))&&(n[i][r]=e[i][r]);let i=[];for(let n=0;n<M.rows;n+=1)!t.has(B(n,r))&&e[n][r]!==null&&i.push(e[n][r]);let a=i.length-1;for(let e=M.rows-1;e>=0;--e)t.has(B(e,r))||(n[e][r]=a>=0?i[a]:null,--a)}return n}function Ht(e,t){for(let n=0;n<M.rows;n+=1)for(let r=0;r<M.cols;r+=1)e[n][r]===null&&(e[n][r]=Rt(t));return e}function Ut(e){return e===2?.3:e===3?.6:+(e>=4)}function Wt(e,t,n,r,i){let a=Ut(r);if(a===0||i()>=a)return[];let o=[];for(let r=0;r<M.rows;r+=1)for(let i=0;i<M.cols;i+=1){let a=B(r,i);e[r][i]!==null&&e[r][i]!==kt&&!t.has(a)&&!n.has(a)&&o.push({row:r,col:i})}if(o.length===0)return[];let s=o[Math.floor(i()*o.length)],c=B(s.row,s.col),l=e[s.row][s.col];return e[s.row][s.col]=kt,n.add(c),[{...s,original:l}]}function Gt(e,t,n){for(let r of t){let t=B(r.row,r.col);n.has(t)||(e[r.row][r.col]=r.original)}}function Kt(e,t=Math.random,n={}){let r=!!n.persistentStickyWilds,i=!!n.temporaryWilds,a=new Set((n.injectedStickyWilds||[]).map(e=>B(e.row,e.col))),o=It(e),s=new Set,c=new Set((n.initialStickyWilds||[]).map(e=>B(e.row,e.col))),l=[],u=[],d=0,f=n.startLevel||0,p=(r?Mt:jt)-f;for(let e=0;e<p;e+=1){let p=e+f+1,m=new Set,h=i?Wt(o,c,m,p,t):[],g=Be(o,e===0?{sharedWilds:n.sharedWilds||[],sharedWildLimit:n.sharedWildLimit||2}:{});if(g.length===0){Gt(o,h,new Set);break}let _=r?Nt(p):1,v=Bt(g)*_;d+=v;let y=new Set,b=[];for(let e of g)for(let{row:t,col:n}of e.cells){if(o[t][n]!==kt)continue;let e=B(t,n);r?!m.has(e)&&!a.has(e)&&!c.has(e)&&c.size<At&&(c.add(e),y.add(e),b.push({row:t,col:n})):!s.has(e)&&!y.has(e)&&(y.add(e),b.push({row:t,col:n}))}let x=r?new Set([...c,...a]):new Set([...y,...a]),S=Array.from(x).map(Lt),ee={cascadeLevel:p,winAmount:v,winMultiplier:_,stickyWildCount:x.size,temporaryWildCount:h.length};r&&u.push(ee);let te={grid:It(o),clusters:g,stepWin:v,winMultiplier:_,stickyWilds:b.map(e=>({...e}))};r&&Object.assign(te,{cascadeLevel:p,activeStickyWilds:S.map(e=>({...e})),temporaryWilds:h.map(({row:e,col:t})=>({row:e,col:t})),addedTemporaryWilds:h.map(e=>({...e})),cascadeLog:ee});let ne=new Set(g.flatMap(e=>e.cells.map(e=>B(e.row,e.col)))),re=new Set(h.map(e=>B(e.row,e.col)).filter(e=>ne.has(e)));Gt(o,h,re);let ie=It(o);for(let e of g)for(let{row:t,col:n}of e.cells){let e=B(t,n);x.has(e)||(ie[t][n]=null)}if(!r)for(let e of s){if(a.has(e))continue;let[t,n]=e.split(`,`).map(Number);ie[t][n]=null}r?o=Ht(Vt(ie,x),t):(o=Ht(Vt(ie,x),t),s=y),te.nextGrid=It(o),l.push(te)}let m=r?Array.from(c).map(Lt):l.length?l[l.length-1].stickyWilds:[];return{steps:l,finalGrid:It(o),totalWin:d,stickyWilds:m.map(e=>({...e})),temporaryWilds:[],temporaryWildCount:u.reduce((e,t)=>e+t.temporaryWildCount,0),cascadeLevel:l.length,cascadeLog:u}}var qt=typeof process<`u`&&process.argv&&process.argv[1];if(qt&&decodeURIComponent(import.meta.url).endsWith(qt.replace(/\\/g,`/`)))for(let e=1;e<=5;e+=1){let t=Kt(Ie(),Math.random,{persistentStickyWilds:!0,temporaryWilds:!0});console.log(`tumble #${e}: steps=${t.steps.length}, totalWin=${t.totalWin.toFixed(2)}, stickyWilds=${t.stickyWilds.length}, temporaryWildCount=${t.temporaryWildCount}`),t.steps.forEach(e=>{console.log(`  level ${e.cascadeLevel}: clusters=${e.clusters.length}, stepWin=${e.stepWin.toFixed(2)}, sticky=${e.stickyWilds.length}, temp=${e.temporaryWilds.length}`)})}var V=e=>`${e.row},${e.col}`;function Jt(e,t,n=Math.random,r=new Set){let i=[],a=[];e.forEach((e,n)=>e.forEach((e,o)=>{let s={row:n,col:o};r.has(V(s))||(e===`wld`?a.push(s):e!=null&&!(n===t.row&&o===t.col)&&i.push(s))}));let o=Math.min(i.length,xe.min_seeds+Math.floor(n()*(xe.max_seeds-xe.min_seeds+1))),s=[];for(let e=0;e<o;e++)s.push(i.splice(Math.floor(n()*i.length),1)[0]);let c=new Set,l=[];for(let e of a){let t=s.find(t=>!c.has(V(t))&&Math.abs(t.row-e.row)+Math.abs(t.col-e.col)===1);t&&(c.add(V(t)),l.push({from:e,to:{...t}}))}return{seeds:s,moves:l}}function Yt(e,t,n){let r=e.map(e=>e.slice());r[t.row][t.col]=null;for(let e of n.seeds)r[e.row][e.col]=`seed`;for(let e of n.moves)r[e.from.row][e.from.col]=null,r[e.to.row][e.to.col]=`wld`;return r}function Xt(e,t,n=Math.random){let r=new Set(t.map(V)),i=e.map(e=>e.map(()=>null)),a=[];for(let t=0;t<e[0].length;t++){let n=[],o=[];for(let s=0;s<e.length;s++)r.has(V({row:s,col:t}))?(i[s][t]=e[s][t],a.push({from:{row:s,col:t},to:{row:s,col:t}})):(o.push(s),e[s][t]!==null&&n.push(s));let s=o.length-n.length;o.forEach((r,o)=>{let c=o<s?o-s:n[o-s];c>=0&&(i[r][t]=e[c][t]),a.push({from:{row:c,col:t},to:{row:r,col:t}})})}return Ht(i,n),{settledGrid:i,falls:a}}function Zt(e,t,n=Math.random){if(n()>=xe.spawn_chance)return null;let r=new Set(t.steps.flatMap(e=>e.clusters.flatMap(e=>e.cells.map(e=>e.col)))),i=e[0].map((e,t)=>t).filter(e=>!r.has(e));if(!i.length)return null;let a={row:Math.floor(n()*e.length),col:i[Math.floor(n()*i.length)]},o=t.finalGrid.map(e=>e.slice());for(let e=0;e<a.row;e++)o[e][a.col]=t.finalGrid[e+1][a.col];o[a.row][a.col]=`bonus`;let s=Jt(o,a,n),c=Yt(o,a,s),l=t.stickyWilds.map(e=>s.moves.find(t=>V(t.from)===V(e))?.to||e),u=Xt(c,l,n),d=s.moves.map(e=>u.falls.find(t=>V(t.from)===V(e.to)).to),f=Kt(u.settledGrid,n,{persistentStickyWilds:!0,temporaryWilds:!0,startLevel:t.steps.length,initialStickyWilds:l,sharedWilds:d,sharedWildLimit:xe.moved_wild_cluster_limit});return{cell:a,before:o,plan:s,movedGrid:c,...u,tumble:f}}var Qt=e=>`${e.row},${e.col}`;async function $t(e,t,n,r,{farmer:i,drawUnderlay:a,plan:o,gravity:s,source:c=`sack`,onPhase:l=()=>{}}){let u=t.map(e=>e.slice()),d=j(r.row,r.col),f=(t={})=>F(e,u,n,[],{drawUnderlay:a,...t});u[r.row][r.col]=c===`chicken`?`wld`:`bonus`,f(),l(`aim`),await i.shootAt(ve(d)),u[r.row][r.col]=null,l(`burst`),await z(260,e=>f({drawOverlay:t=>{t.save(),t.globalAlpha=1-e,t.strokeStyle=`#fff0a0`,t.lineWidth=n*.05*(1-e),t.beginPath(),t.arc(d.x,d.y,n*(.12+e*.65),0,Math.PI*2),t.stroke();for(let r=0;r<10;r++){let i=r*Math.PI/5,a=n*e*.8;t.fillStyle=r%2?`#d5a465`:`#fff0a0`,t.fillRect(d.x+Math.cos(i)*a,d.y+Math.sin(i)*a,n*.055,n*.07)}t.restore()}})),l(`spread`),await z(600,e=>f({drawOverlay:t=>{let r=1-(1-e)**3;for(let e of o.seeds){let i=j(e.row,e.col);h(t,d.x+(i.x-d.x)*r,d.y+(i.y-d.y)*r-Math.sin(Math.PI*r)*n,n,{scaleX:.35+r*.65,scaleY:.35+r*.65})}}}));for(let e of o.seeds)u[e.row][e.col]=`seed`;l(`landed`),await z(300,()=>f());let p=o.moves.map(e=>e.to);if(p.length){let e=new Set([...o.moves.map(e=>e.from),...p].map(Qt));l(`eat`),await z(950,t=>f({hiddenCells:e,drawOverlay:e=>{for(let r of p){let i=j(r.row,r.col),a=Math.max(0,1-Math.max(0,t-.25)/.65);h(e,i.x,i.y,n,{scaleX:a,scaleY:a,alpha:a})}for(let r of o.moves){let i=j(r.from.row,r.from.col),a=j(r.to.row,r.to.col),o=Math.min(1,t/.65),s=o*o*(3-2*o),c=Math.sin(Math.max(0,t-.65)/.35*Math.PI*2)**2;ae(e,`wld`,i.x+(a.x-i.x)*s,i.y+(a.y-i.y)*s-Math.sin(o*Math.PI)*n*.12,n,{scaleX:1+c*.08,scaleY:1-c*.12})}}}));for(let e of o.moves)u[e.from.row][e.from.col]=null,u[e.to.row][e.to.col]=`wld`}return f(),s?.settledGrid&&(l(`gravity`),await en(e,n,s,a)),l(`complete`),s?.settledGrid||Yt(t,r,o)}async function en(e,t,n,r){let i=n.settledGrid.map(e=>e.map(()=>null)),a=[];for(let{from:e,to:r}of n.falls){let o=n.settledGrid[r.row][r.col];if(e.row===r.row)i[r.row][r.col]=o;else{let n=j(r.row,r.col),i=j(e.row,e.col);a.push(it(o,n.x,i.y,n.y,r.col*40,t))}}await ot(e,{width:O,height:k,symbols:a,timing:I,drawBackground:e=>F(e,i,t,[],{drawUnderlay:r})}),F(e,n.settledGrid,t,[],{drawUnderlay:r})}var tn=`#dfb54e`,nn=`#f0d078`,rn=`#a87e2a`,an=`#a06a2c`,on=`#f4b585`,sn=`#d9905c`,cn=`#e2673d`,ln=`#e07a52`,un=`#8a5527`,dn=`#6b3f18`,fn=`#fdf7ea`,pn=`#5a1d0c`,mn=`#bc3620`,hn=`#8c2312`,gn=`#d95a36`,_n=`#2e6ca8`,vn=`#1f4d7d`,yn=`#4a8ac2`,bn=`#b97f35`,xn=`#8a5a1e`,Sn=`#7a4418`,Cn=`#d9a740`,wn=`#a05e24`,Tn=`#6b3c12`,En=`#8a8f94`,Dn=`#4a4e52`,On=`#8a4f1e`,kn=`#5f3410`,An=`#fff7cf`,jn=`#ffb63d`,H=690,U={x:245,y:H},Mn={x:246,y:272,r:56},W=372,Nn=478,G={x:278,y:428},Pn=240,Fn=Math.PI-.55,In={x:168,y:442},Ln={x:214,y:306};function Rn(e){return Math.cos(e)<0?-1:1}function zn(e,t,n){let r=t-e;for(;r>Math.PI;)r-=Math.PI*2;for(;r<-Math.PI;)r+=Math.PI*2;return e+r*n}function Bn(e,t,n,r){e.save(),e.lineCap=`round`,e.lineJoin=`round`,e.lineWidth=n,e.strokeStyle=r,e.beginPath(),e.moveTo(t[0][0],t[0][1]),t.length===3?e.quadraticCurveTo(t[1][0],t[1][1],t[2][0],t[2][1]):e.lineTo(t[1][0],t[1][1]),e.stroke(),e.restore()}function Vn(e,t,n,r){e.save(),e.translate(t,n),e.fillStyle=bn,e.strokeStyle=xn,e.lineWidth=2,e.beginPath();for(let t=0;t<16;t+=1){let n=t/16*Math.PI*2,i=t%2==0?r:r*.55;e.lineTo(Math.cos(n)*i,Math.sin(n)*i)}e.closePath(),e.fill(),e.stroke(),e.restore()}function Hn(e,t,n,r,i,a){e.save(),t(e),e.clip(),e.fillStyle=mn,e.fillRect(n,r,i,a),e.lineWidth=6,e.strokeStyle=hn,e.globalAlpha=.5;for(let t=0;t<=5;t+=1){let o=n+t/5*i;e.beginPath(),e.moveTo(o,r),e.lineTo(o,r+a),e.stroke();let s=r+t/5*a;e.beginPath(),e.moveTo(n,s),e.lineTo(n+i,s),e.stroke()}e.lineWidth=2,e.strokeStyle=gn,e.globalAlpha=.6;for(let t=0;t<=5;t+=1){let o=n+t/5*i+8;e.beginPath(),e.moveTo(o,r),e.lineTo(o,r+a),e.stroke()}e.restore()}function Un(e,t,n){e.fillStyle=wn,e.strokeStyle=Tn,e.lineWidth=3,e.beginPath(),e.moveTo(t-18,n-46),e.lineTo(t+20,n-46),e.lineTo(t+22,n-12),e.quadraticCurveTo(t+24,n-2,t+12,n-2),e.lineTo(t-38,n-2),e.quadraticCurveTo(t-52,n-2,t-50,n-14),e.quadraticCurveTo(t-48,n-26,t-26,n-28),e.quadraticCurveTo(t-20,n-36,t-18,n-46),e.closePath(),e.fill(),e.stroke(),e.fillStyle=Tn,e.beginPath(),e.roundRect?e.roundRect(t-52,n-6,76,8,4):e.rect(t-52,n-6,76,8),e.fill(),e.strokeStyle=Tn,e.lineWidth=2.5;for(let r=0;r<3;r+=1){let i=n-40+r*9;e.beginPath(),e.moveTo(t-12,i),e.lineTo(t+12,i+5),e.moveTo(t+12,i),e.lineTo(t-12,i+5),e.stroke()}}function Wn(e){for(let[t,n]of[[208,0],[282,2]])e.fillStyle=_n,e.strokeStyle=vn,e.lineWidth=3,e.beginPath(),e.moveTo(t-24,Nn-12),e.lineTo(t+24,Nn-12),e.lineTo(t+21,H-44),e.lineTo(t-21,H-44),e.closePath(),e.fill(),e.stroke(),e.fillStyle=yn,e.beginPath(),e.roundRect?e.roundRect(t-24,H-62+n,48,20,6):e.rect(t-24,H-62+n,48,20),e.fill(),e.stroke();Vn(e,292,H-110,14),Un(e,204,H),Un(e,286,H)}function Gn(e){let t=Mn.x-38/2,n=Mn.y+Mn.r*.9,r=W-n-4;e.fillStyle=on,e.strokeStyle=sn,e.lineWidth=2,e.beginPath(),e.roundRect?e.roundRect(t,n,38,r,6):e.rect(t,n,38,r),e.fill(),e.stroke();let i=e=>{e.beginPath(),e.moveTo(172,382),e.quadraticCurveTo(178,W-14,210,W-16),e.lineTo(295,W-16),e.quadraticCurveTo(326,W-12,330,384),e.lineTo(324,484),e.lineTo(180,484),e.closePath()};Hn(e,i,165,W-20,170,130),e.strokeStyle=hn,e.lineWidth=3,i(e),e.stroke(),e.fillStyle=hn,e.beginPath(),e.moveTo(212,W-16),e.lineTo(238,378),e.lineTo(262,W-16),e.closePath(),e.fill(),e.fillStyle=on,e.beginPath(),e.moveTo(226,W-14),e.lineTo(238,W-2),e.lineTo(250,W-14),e.closePath(),e.fill(),e.fillStyle=_n,e.strokeStyle=vn,e.lineWidth=3,e.beginPath(),e.roundRect?e.roundRect(216,376,76,Nn-W-2,8):e.rect(216,376,76,Nn-W-2),e.fill(),e.stroke(),e.lineWidth=14,e.strokeStyle=_n,e.beginPath(),e.moveTo(224,384),e.lineTo(206,W-14),e.moveTo(284,384),e.lineTo(300,W-14),e.stroke(),e.strokeStyle=vn,e.lineWidth=2.5,e.strokeRect(232,398,44,30),Vn(e,272,446,15),e.fillStyle=Cn,e.strokeStyle=xn;for(let t of[226,282])e.beginPath(),e.arc(t,386,6,0,Math.PI*2),e.fill(),e.stroke();e.fillStyle=_n,e.strokeStyle=vn,e.lineWidth=3,e.beginPath(),e.moveTo(180,482),e.lineTo(324,482),e.lineTo(320,512),e.lineTo(184,512),e.closePath(),e.fill(),e.stroke(),e.fillStyle=Sn,e.fillRect(180,Nn-8,144,18),e.strokeStyle=Tn,e.strokeRect(180,Nn-8,144,18),e.fillStyle=Cn,e.beginPath(),e.roundRect?e.roundRect(240,Nn-12,26,24,4):e.rect(240,Nn-12,26,24),e.fill(),e.stroke()}function Kn(e,t,n){let{x:r,y:i,r:a}=Mn,o=t.drunk,s=t.headTilt+Math.sin(n*1.05)*.024+Math.sin(n*.48)*.045+o*Math.sin(n*1.7)*.06;e.save(),e.translate(r,i),e.rotate(s),e.fillStyle=an,e.strokeStyle=dn,e.lineWidth=2;for(let[t,n,r]of[[-a*.95,-a*.1,a*.3],[a*.95,-a*.15,a*.28],[a*.85,a*.25,a*.22]])e.beginPath(),e.ellipse(t,n,r,r*.8,0,0,Math.PI*2),e.fill();e.fillStyle=on,e.strokeStyle=sn,e.lineWidth=2.5,e.beginPath(),e.ellipse(0,0,a*.95,a,0,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle=un,e.strokeStyle=dn,e.lineWidth=2.5,e.beginPath(),e.moveTo(-a*.92,a*.05),e.quadraticCurveTo(-a*1.02,a*.75,-a*.62,a*1.1),e.lineTo(-a*.42,a*1.32),e.lineTo(-a*.26,a*1.14),e.lineTo(-a*.06,a*1.38),e.lineTo(a*.14,a*1.15),e.lineTo(a*.34,a*1.34),e.lineTo(a*.5,a*1.08),e.quadraticCurveTo(a*1.02,a*.72,a*.92,a*.05),e.quadraticCurveTo(a*.55,a*.28,a*.4,a*.3),e.quadraticCurveTo(0,a*.34,-a*.4,a*.3),e.quadraticCurveTo(-a*.55,a*.28,-a*.92,a*.05),e.closePath(),e.fill(),e.stroke();let c=1+o*.25+Math.sin(n*2.1)*.03;e.fillStyle=pn,e.beginPath(),e.ellipse(0,a*.72,a*.34,a*.26*c,0,0,Math.PI*2),e.fill(),e.fillStyle=fn,e.beginPath(),e.ellipse(0,a*.58,a*.3,a*.1,0,0,Math.PI),e.fill(),e.fillStyle=un,e.strokeStyle=dn,e.lineWidth=2;for(let t of[-1,1])e.beginPath(),e.ellipse(t*a*.3,a*.44,a*.34,a*.13,t*.35,0,Math.PI*2),e.fill(),e.stroke();e.strokeStyle=tn,e.lineWidth=3.5,e.beginPath(),e.moveTo(-a*.3,a*.55),e.lineTo(-a*1.15,a*.28),e.stroke(),e.strokeStyle=rn,e.lineWidth=1.5,e.beginPath(),e.moveTo(-a*1.15,a*.28),e.lineTo(-a*1.32,a*.34),e.moveTo(-a*1.15,a*.28),e.lineTo(-a*1.28,a*.2),e.stroke(),e.globalAlpha=.4+o*.4,e.fillStyle=ln;for(let t of[-1,1])e.beginPath(),e.ellipse(t*a*.6,a*.22,a*.2,a*.14,0,0,Math.PI*2),e.fill();e.globalAlpha=1,e.fillStyle=cn,e.strokeStyle=sn,e.lineWidth=2.5,e.beginPath(),e.ellipse(-a*.02,a*.3,a*.26,a*.22,0,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle=`rgba(255,255,255,0.35)`,e.beginPath(),e.ellipse(-a*.1,a*.24,a*.07,a*.05,0,0,Math.PI*2),e.fill();let l=Math.min(.9,.35+o*.3+t.blink*.6);for(let t of[-1,1]){let n=t*a*.38-a*.02,r=-a*.08,i=a*.22,o=a*.2;e.save(),e.translate(n,r),e.fillStyle=`#fdf6e8`,e.strokeStyle=`#3b2412`,e.lineWidth=2,e.beginPath(),e.ellipse(0,0,i,o,0,0,Math.PI*2),e.fill(),e.fillStyle=`#2a1608`,e.beginPath(),e.arc(-i*.2,o*.35,a*.075,0,Math.PI*2),e.fill(),e.fillStyle=on,e.beginPath(),e.ellipse(0,-o+o*2*l*.5,i*1.05,o*l,0,Math.PI,0),e.fill(),e.strokeStyle=`#3b2412`,e.lineWidth=2.5,e.beginPath(),e.ellipse(0,0,i,o,0,Math.PI+.25,-.25),e.stroke(),e.beginPath(),e.moveTo(-i,-o*(1-l)),e.quadraticCurveTo(0,-o*(1-l)+o*l*.9,i,-o*(1-l)),e.stroke(),e.restore()}e.strokeStyle=an,e.lineWidth=7,e.lineCap=`round`,e.beginPath(),e.moveTo(-a*.6,-a*.34),e.quadraticCurveTo(-a*.4,-a*.5,-a*.16,-a*.38),e.moveTo(a*.12,-a*.38),e.quadraticCurveTo(a*.36,-a*.52,a*.58,-a*.36),e.stroke(),e.save(),e.rotate(-.05+o*.08),e.fillStyle=tn,e.strokeStyle=rn,e.lineWidth=3,e.beginPath(),e.ellipse(0,-a*.6,a*1.55,a*.4,-.04,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle=tn;for(let[t,n,r]of[[-a*1.5,-a*.62,2.9],[a*1.5,-a*.55,.25],[-a*1.2,-a*.42,2.5],[a*1.25,-a*.75,-.3]])e.save(),e.translate(t,n),e.rotate(r),e.beginPath(),e.moveTo(0,0),e.lineTo(a*.32,-a*.05),e.lineTo(0,a*.09),e.closePath(),e.fill(),e.restore();e.fillStyle=nn,e.beginPath(),e.moveTo(-a*.85,-a*.66),e.quadraticCurveTo(-a*.95,-a*1.5,-a*.1,-a*1.62),e.quadraticCurveTo(a*.75,-a*1.58,a*.82,-a*.62),e.closePath(),e.fill(),e.strokeStyle=rn,e.stroke(),e.fillStyle=rn,e.fillRect(-a*.88,-a*.92,a*1.72,a*.2),e.restore(),e.restore()}function qn(e,t,n){e.save(),e.translate(G.x,G.y),e.rotate(t),e.scale(1,Rn(t)),e.translate(-n*14,0),e.fillStyle=On,e.strokeStyle=kn,e.lineWidth=2.5,e.beginPath(),e.moveTo(-16,-8),e.lineTo(-64,2),e.quadraticCurveTo(-80,6,-78,22),e.lineTo(-68,28),e.lineTo(-20,12),e.closePath(),e.fill(),e.stroke(),e.fillStyle=Dn,e.beginPath(),e.roundRect?e.roundRect(-18,-9,52,18,3):e.rect(-18,-9,52,18),e.fill(),e.strokeStyle=Dn,e.lineWidth=4.5,e.beginPath(),e.arc(2,20,11,.25,Math.PI-.25),e.stroke(),e.fillStyle=On,e.strokeStyle=kn,e.lineWidth=2,e.beginPath(),e.roundRect?e.roundRect(34,-4,66,10,4):e.rect(34,-4,66,10),e.fill(),e.stroke(),e.fillStyle=En,e.fillRect(30,-8,Pn-30,6),e.fillStyle=Dn,e.fillRect(30,-3.5,Pn-30,3),e.fillStyle=En,e.fillRect(Pn-4,-10,6,10),e.fillRect(Pn-14,-12,4,5),e.restore()}function Jn(e,t,n){if(n<=0)return;let r=G.x+Math.cos(t)*248,i=G.y+Math.sin(t)*248;e.save(),e.translate(r,i),e.rotate(t),e.globalAlpha=n,e.shadowColor=jn,e.shadowBlur=26,e.fillStyle=jn;let a=20+n*16;e.beginPath();for(let t=0;t<8;t+=1){let n=t/8*Math.PI*2,r=t%2==0?a:a*.38;e.lineTo(Math.cos(n)*r*1.35,Math.sin(n)*r)}e.closePath(),e.fill(),e.fillStyle=An,e.beginPath(),e.ellipse(0,0,a*.55,a*.4,0,0,Math.PI*2),e.fill(),e.restore()}function Yn(e,t,n,r){let i=t.recoil*14,a=Math.cos(r),o=Math.sin(r),s=Rn(r),c={x:G.x+a*(-4-i)-o*18*s,y:G.y+o*(-4-i)+a*18*s},l=90+Math.sin(n*1.15)*5*(1-t.aim),u={x:G.x+a*(l-i),y:G.y+o*(l-i)},d=(t,n,r,i)=>{let a=(t+r.x)/2+i.x,o=(n+r.y)/2+i.y;Bn(e,[[t,n],[a,o]],30,mn),e.fillStyle=hn,e.beginPath(),e.arc(a,o,16,0,Math.PI*2),e.fill(),Bn(e,[[a,o],[r.x,r.y]],22,on),e.fillStyle=on,e.strokeStyle=sn,e.lineWidth=2,e.beginPath(),e.arc(r.x,r.y,14,0,Math.PI*2),e.fill(),e.stroke()};d(322,382,c,{x:10,y:18}),d(182,382,u,{x:-8,y:22})}function Xn(e,t){let n=t.bottle;if(!n||n.alpha<=0)return;e.save(),e.translate(n.x,n.y),e.rotate(n.rot||0);let r=104*(n.scale||1);p(e,f(n.variant||`full`),0,0,r,r,{alpha:n.alpha,shadow:n.glow?{color:`rgba(255,207,92,0.9)`,blur:14+n.glow*16}:void 0}),e.restore()}function Zn(e,t,n){if(!(n<=0)){e.save();for(let r=0;r<3;r+=1){let i=(t*.5+r*.37)%1,a=Mn.x+78+Math.sin((t+r*2.1)*2.4)*12,o=Mn.y-40-i*120;e.globalAlpha=n*Math.sin(i*Math.PI)*.85,e.strokeStyle=`#fff2c8`,e.lineWidth=2.5,e.beginPath(),e.arc(a,o,6+i*8,0,Math.PI*2),e.stroke()}e.restore()}}function Qn(e,t,n){if(t.smoke<=0)return;let r=G.x+Math.cos(n)*250,i=G.y+Math.sin(n)*250,a=1-t.smoke;e.save(),e.globalAlpha=t.smoke*.5,e.fillStyle=`#cfd4d8`;for(let t=0;t<3;t+=1)e.beginPath(),e.arc(r+Math.cos(n)*(10+a*46)+(t-1)*9,i+Math.sin(n)*(10+a*46)-a*22-t*6,6+a*14+t*3,0,Math.PI*2),e.fill();e.restore()}function $n(e){e.save(),e.fillStyle=`#132008`,e.globalAlpha=.26,e.beginPath(),e.ellipse(U.x,694,122,15,0,0,Math.PI*2),e.fill(),e.globalAlpha=.38;for(let t of[190,272])e.beginPath(),e.ellipse(t,693,42,6.5,0,0,Math.PI*2),e.fill();e.restore()}function er(e,t,n){e.save();let r=t.sway+Math.sin(n*.82)*.016+Math.sin(n*.31)*.024+t.drunk*Math.sin(n*1.1)*.06;e.translate(U.x,U.y),e.rotate(r),e.translate(-U.x,-U.y);let i=t.gunAngle;$n(e),Wn(e),e.save(),e.translate(0,t.bob),Gn(e),Kn(e,t,n),qn(e,i,t.recoil),Yn(e,t,n,i),Jn(e,i,t.flash),Qn(e,t,i),Xn(e,t),e.restore(),Zn(e,n,t.drunk),e.restore()}function tr(){let{canvas:e,ctx:t,resize:n}=ge(A,`farmer-actor`);e.style.pointerEvents=`none`;let r=de,i=(e,t)=>({x:U.x+(e-U.x)*r,y:H+(t-H)*r}),a={bob:0,sway:0,headTilt:0,blink:0,aim:0,gunAngle:Fn,recoil:0,flash:0,smoke:0,drunk:0,bottle:null},o=performance.now(),s=1.5;(function e(){let n=(performance.now()-o)/1e3;a.bob=Math.sin(n*1.9)*2.6*(1+a.drunk*1.2)+Math.sin(n*.42)*1.6,n>s&&(n>s+.14?(a.blink=0,s=n+1.6+Math.random()*2.4):a.blink=Math.sin((n-s)/.14*Math.PI)),t.clearRect(0,0,A.w,A.h),t.save(),t.translate(U.x*(1-r),H*(1-r)),t.scale(r,r),er(t,a,n),t.restore(),requestAnimationFrame(e)})();function c(e){let t=i(G.x+Math.cos(e)*246,G.y+Math.sin(e)*246);return{x:A.x+t.x,y:A.y+t.y,angle:e}}let l=.7;async function u(e){let t=a.gunAngle,n=i(G.x,G.y),r=Math.atan2(e.y-(A.y+n.y),e.x-(A.x+n.x));return r<0&&r>-Math.PI+l&&(r=-Math.PI+l),await z(240,e=>{let n=$e(e);a.gunAngle=zn(t,r,n),a.aim=Math.max(a.aim,n),a.headTilt=L(0,-.1,n)}),r}function d(){z(560,e=>{a.flash=e<.22?1-e/.22:0,a.recoil=Math.sin(Math.min(1,e*2.2)*Math.PI)*(1-e*.35),a.smoke=e>.1?1-(e-.1)/.9:0}).then(async()=>{let e=a.gunAngle;await z(280,t=>{a.gunAngle=zn(e,Fn,R(t)),a.aim=1-t,a.headTilt=L(-.1,0,t)})})}return{canvas:e,resize:n,setDrunk(e){let t=a.drunk,n=typeof e==`number`?Math.max(0,Math.min(1,e)):+!!e;return z(420,e=>{a.drunk=L(t,n,e)})},async shootAt(e){let t=await u(e);return await rt(70),d(),c(t)},catchScreenPoint(){let t=e.getBoundingClientRect(),n=i(In.x,In.y);return{x:t.left+n.x/A.w*t.width,y:t.top+n.y/A.h*t.height}},chipScreenPoint(){let t=e.getBoundingClientRect(),n=i(75,350);return{x:t.left+n.x/A.w*t.width,y:t.top+n.y/A.h*t.height}},async drinkBottle(){a.bottle={variant:`full`,x:In.x,y:In.y,rot:0,scale:1,alpha:1,glow:.6},await z(220,e=>{let t=$e(e);a.bottle.x=L(In.x,Ln.x,t),a.bottle.y=L(In.y,Ln.y,t),a.bottle.rot=L(0,1.9,t),a.bottle.glow=.6*(1-t),a.headTilt=L(0,.22,t)}),await z(420,e=>{let t=Math.sin(e*Math.PI*3);a.bottle.rot=1.9+t*.14,a.bottle.y=Ln.y-Math.abs(t)*4,a.headTilt=.22+Math.abs(t)*.04}),a.bottle.variant=`empty`;let e={x:a.bottle.x,y:a.bottle.y,rot:a.bottle.rot};await z(320,t=>{let n=R(t);a.headTilt=L(.24,0,n),a.bottle.x=e.x+n*170,a.bottle.y=e.y-Math.sin(n*Math.PI)*140+n*210,a.bottle.rot=e.rot+n*3.6,a.bottle.alpha=1-Math.max(0,(n-.55)/.45)}),a.bottle=null},async rackRifle(){let e=a.gunAngle;await z(180,t=>{let n=R(t);a.gunAngle=zn(e,Math.PI-.18,n),a.aim=Math.max(a.aim,n*.7)}),await z(300,e=>{a.recoil=Math.abs(Math.sin(e*Math.PI*2))*.7}),a.recoil=0,await rt(220);let t=a.gunAngle;await z(240,e=>{a.gunAngle=zn(t,Fn,R(e)),a.aim=.7*(1-e)})},setRampage(e){let t=a.gunAngle,n=a.aim;return z(260,r=>{let i=$e(r);a.gunAngle=zn(t,e?Math.PI-.22:Fn,i),a.aim=L(n,e?.6:0,i)})}}}var nr=380,rr=460,ir=`#ff5a2c`;function ar(e,t){return ve(j(e,t))}function or(e,t,n){let r=Math.sin(e*127.1+t*311.7+n*74.7)*43758.5453;return r-Math.floor(r)}function sr(e,t,n,r,i,a){let o=r*.09,s=[],c=[[-r,-r],[r,-r],[r,r],[-r,r]],l=0;for(let e=0;e<4;e+=1){let[r,u]=c[e],[d,f]=c[(e+1)%4];for(let e=0;e<4;e+=1){let c=e/4,p=r+(d-r)*c,m=u+(f-u)*c,h=(or(i,a,l)-.5)*2*o,g=(or(i,a,l+100)-.5)*2*o;s.push([t+p+h,n+m+g]),l+=1}}e.beginPath(),e.moveTo(s[0][0],s[0][1]);for(let t=1;t<s.length;t+=1)e.lineTo(s[t][0],s[t][1]);e.closePath()}function cr(e,t,n,r={}){let{alpha:i=1,reveal:a=1,pulse:o=0}=r,{x:s,y:c}=j(t.row,t.col),l=(n/2-n*.025)*(.8+.2*a),u=lt(t.value);e.save(),e.globalAlpha=i*Math.min(1,a*1.6),e.translate(s,c),e.scale(E/D,1),e.translate(-s,-c),sr(e,s,c,l,t.row,t.col);let d=e.createLinearGradient(s,c-l,s,c+l);d.addColorStop(0,u.top),d.addColorStop(1,u.bottom),e.fillStyle=d,o>0&&(e.shadowColor=u.glow,e.shadowBlur=n*.16*o),e.fill(),e.shadowBlur=0,e.lineWidth=Math.max(2,n*.035),e.strokeStyle=u.edge,e.stroke(),e.save(),sr(e,s,c,l,t.row,t.col),e.clip(),e.globalAlpha*=.22,e.fillStyle=u.edge,e.fillRect(s-l,c-l*.45,l*2,l*.12),e.fillRect(s-l,c+l*.3,l*2,l*.1),e.restore(),e.restore(),dt(e,t,n,{alpha:i*Math.min(1,a*1.6),scale:.8+a*.2})}function lr(e,t,n,r={}){if(!(!t||t.length===0))for(let i of t)cr(e,i,n,r)}function ur(e,t,n,r,i){ut(e,t,n,r*(1.25-R(Math.min(1,i/.7))*.25),i)}function dr(e){let t=[];for(let n=0;n<16;n+=1){let r=n%2==0,i=n/16*Math.PI*2+Math.random()*.5;t.push({feather:r,angle:i,dist:e*(.35+Math.random()*.55),size:e*(r?.09+Math.random()*.06:.04+Math.random()*.03),spin:(Math.random()-.5)*7,droop:r?e*(.12+Math.random()*.2):0})}return t}function fr(e,t,n,r,i,a){e.save(),a<.25&&(e.globalAlpha=(1-a/.25)*.9,e.fillStyle=`#ffffff`,e.beginPath(),e.arc(t,n,r*.4*(1-a*.5),0,Math.PI*2),e.fill());let o=Math.min(1,a/.7);e.globalAlpha=(1-o)*.7,e.strokeStyle=`#ffd35a`,e.lineWidth=Math.max(2,r*.045*(1-o)),e.beginPath(),e.arc(t,n,r*(.2+o*.55),0,Math.PI*2),e.stroke();let s=R(a);for(let r of i){let i=t+Math.cos(r.angle)*r.dist*s,o=n+Math.sin(r.angle)*r.dist*s+r.droop*a*a;e.save(),e.translate(i,o),e.rotate(r.angle+r.spin*a),e.globalAlpha=Math.max(0,1-a*1.15),r.feather?(e.fillStyle=`#fff6e0`,e.beginPath(),e.ellipse(0,0,r.size,r.size*.42,0,0,Math.PI*2),e.fill()):(e.fillStyle=a<.4?`#ffb02e`:ir,e.beginPath(),e.arc(0,0,r.size,0,Math.PI*2),e.fill()),e.restore()}e.restore()}async function pr(e,t,n,r,i={}){let a=i.farmer||null,o=i.revealed||[],s=i.highlights||[],{x:c,y:l}=j(r.row,r.col),u=o.slice(),d=new Set(i.hiddenWinners||[]),f=r=>F(e,t,n,s,{hiddenCells:d,drawUnderlay:e=>lr(e,u,n),drawOverlay:r});await Promise.all([a?a.shootAt(ar(r.row,r.col)):Promise.resolve(),z(nr,e=>{f(t=>ur(t,c,l,n,e))})]),d.add(`${r.row},${r.col}`);let p=dr(n);await z(rr,i=>{F(e,t,n,s,{hiddenCells:d,drawUnderlay:e=>{lr(e,u,n),cr(e,r,n,{reveal:R(Math.max(0,(i-.15)/.85))})},drawOverlay:e=>fr(e,c,l,n,p,i)})});let m=o.findIndex(e=>e.row===r.row&&e.col===r.col);m>=0?o.splice(m,1,{...r}):o.push({...r}),i.hiddenWinners&&i.hiddenWinners.add(`${r.row},${r.col}`)}async function mr(e,t,n,r,{farmer:i,revealed:a}){if(t[r.row]?.[r.col]!==`wld`)throw Error(`Bottle shot target must be a chicken`);let{x:o,y:s}=j(r.row,r.col),c=r=>F(e,t,n,[],{drawUnderlay:e=>lr(e,a,n),drawOverlay:r});await Promise.all([i.shootAt(ar(r.row,r.col)),z(nr,e=>c(t=>ur(t,o,s,n,e)))]);let l=a.findIndex(e=>e.row===r.row&&e.col===r.col);l>=0?a.splice(l,1,{...r}):a.push({...r}),await z(550,e=>c(t=>dt(t,r,n,{scale:1+Math.sin(e*Math.PI)*.2})))}var hr=.1,gr=10,_r=.1,vr=`drunk-farmer-hud-style`;function yr(e){return Number(e||0).toFixed(2)}function br(e){let t=Math.round(Number(e||hr)/_r)*_r;return Math.min(gr,Math.max(hr,Number(t.toFixed(1))))}function xr(){if(document.getElementById(vr))return;let e=document.createElement(`style`);e.id=vr,e.textContent=`
    .game-hud {
      position: fixed;
      inset: 0;
      z-index: 10;
      pointer-events: none;
      font-family: system-ui, sans-serif;
      color: #f6f2df;
    }
    .game-hud__top {
      position: absolute;
      top: max(10px, env(safe-area-inset-top));
      left: max(10px, env(safe-area-inset-left));
      right: max(10px, env(safe-area-inset-right));
      display: grid;
      grid-template-columns: minmax(112px, 1fr) auto minmax(112px, 1fr);
      align-items: start;
      gap: 10px;
    }
    .game-hud__panel,
    .game-hud__bet {
      pointer-events: auto;
      background: rgba(7, 12, 8, 0.74);
      border: 1px solid rgba(255, 211, 90, 0.28);
      border-radius: 8px;
      box-shadow: 0 6px 18px rgba(0, 0, 0, 0.35);
      backdrop-filter: blur(6px);
    }
    .game-hud__panel {
      min-width: 112px;
      padding: 8px 11px;
    }
    .game-hud__panel--right {
      justify-self: end;
      text-align: right;
    }
    .game-hud__label {
      display: block;
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 0.08em;
      color: rgba(246, 242, 223, 0.72);
      text-transform: uppercase;
    }
    .game-hud__value {
      display: block;
      margin-top: 2px;
      font-size: 18px;
      font-weight: 900;
      color: #ffd35a;
      line-height: 1.05;
      white-space: nowrap;
    }
    .game-hud__bet {
      display: grid;
      grid-template-columns: 34px minmax(82px, auto) 34px;
      align-items: center;
      gap: 6px;
      padding: 6px;
      justify-self: center;
    }
    .game-hud__bet-value {
      text-align: center;
      min-width: 82px;
    }
    .game-hud__mode {
      pointer-events: auto;
      justify-self: end;
      display: block;
      cursor: pointer;
    }
    .game-hud__mode input {
      position: absolute;
      opacity: 0;
      pointer-events: none;
    }
    .game-hud__mode-track {
      position: relative;
      display: grid;
      grid-template-columns: 1fr 1fr;
      align-items: center;
      width: 74px;
      height: 38px;
      padding: 4px;
      box-sizing: border-box;
      border-radius: 999px;
      background: rgba(54, 50, 70, 0.94);
      border: 1px solid rgba(163, 153, 190, 0.25);
      box-shadow: 0 5px 15px rgba(0, 0, 0, 0.32);
    }
    .game-hud__mode-track::before {
      content: '';
      position: absolute;
      top: 4px;
      left: 4px;
      width: 32px;
      height: 28px;
      border-radius: 999px;
      background: #dcae55;
      box-shadow: inset 0 1px rgba(255,255,255,0.22), 0 2px 5px rgba(0,0,0,0.35);
      transition: transform 0.18s ease;
    }
    .game-hud__mode-option {
      position: relative;
      z-index: 1;
      display: grid;
      place-items: center;
      color: #c9c4d6;
      transition: color 0.18s ease;
    }
    .game-hud__mode-option svg {
      width: 16px;
      height: 16px;
      fill: none;
      stroke: currentColor;
      stroke-width: 2;
      stroke-linecap: round;
      stroke-linejoin: round;
    }
    .game-hud__mode input:not(:checked) + .game-hud__mode-track .game-hud__mode-option--desktop,
    .game-hud__mode input:checked + .game-hud__mode-track .game-hud__mode-option--mobile {
      color: #27222e;
    }
    .game-hud__mode input:checked + .game-hud__mode-track::before {
      transform: translateX(32px);
    }
    .game-hud__icon-btn,
    .game-hud__spin,
    .game-hud__paytable-close {
      border: 0;
      color: #fff;
      cursor: pointer;
      font: inherit;
      font-weight: 900;
    }
    .game-hud__icon-btn {
      width: 38px;
      height: 38px;
      border-radius: 50%;
      background: linear-gradient(#8fd35f, #4a9427 62%, #3c7d1e);
      border: 1px solid #2c6b17;
      box-shadow: inset 0 2px rgba(255,255,255,0.35), 0 3px 0 #245812, 0 5px 10px rgba(0,0,0,0.35);
      font-size: 24px;
      line-height: 1;
      text-shadow: 0 1px 2px rgba(0,0,0,0.35);
    }
    .game-hud__icon-btn:active {
      transform: translateY(2px);
      box-shadow: inset 0 2px rgba(255,255,255,0.25), 0 1px 0 #245812, 0 3px 6px rgba(0,0,0,0.3);
    }
    .game-hud__bottom {
      position: absolute;
      left: max(12px, env(safe-area-inset-left));
      right: max(12px, env(safe-area-inset-right));
      bottom: max(14px, env(safe-area-inset-bottom));
      display: grid;
      grid-template-columns: 1fr auto 1fr;
      align-items: end;
      gap: 12px;
    }
    .game-hud__demo {
      position: absolute;
      left: 12px;
      top: 62px;
      pointer-events: auto;
      grid-column: 1;
      justify-self: start;
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      max-width: min(360px, 34vw);
    }
    .game-hud__demo-btn {
      border: 1px solid rgba(255, 211, 90, 0.32);
      border-radius: 999px;
      padding: 8px 11px;
      background: rgba(7, 12, 8, 0.78);
      color: #ffd35a;
      box-shadow: 0 3px 10px rgba(0,0,0,0.32);
      cursor: pointer;
      font: inherit;
      font-size: 12px;
      font-weight: 900;
      white-space: nowrap;
    }
    .game-hud__spin {
      pointer-events: auto;
      grid-column: 2;
      min-width: 190px;
      padding: 18px 54px 17px;
      border-radius: 999px;
      background: linear-gradient(#ffcf5c, #b87810);
      box-shadow: 0 5px 0 #7b4b08, 0 10px 24px rgba(0,0,0,0.42);
      font-size: 24px;
      letter-spacing: 0.08em;
      transition: transform 0.05s, filter 0.12s, opacity 0.12s;
    }
    .game-hud__spin:hover,
    .game-hud__icon-btn:hover,
    .game-hud__paytable:hover,
    .game-hud__demo-btn:hover {
      filter: brightness(1.08);
    }
    .game-hud__spin:active {
      transform: translateY(2px);
      box-shadow: 0 3px 0 #7b4b08, 0 7px 18px rgba(0,0,0,0.38);
    }
    .game-hud button:disabled {
      opacity: 0.5;
      cursor: not-allowed;
      filter: grayscale(0.25);
    }
    .game-hud__paytable {
      pointer-events: auto;
      justify-self: end;
      width: 48px;
      height: 48px;
      border: 1px solid rgba(255, 211, 90, 0.35);
      border-radius: 50%;
      background: rgba(7, 12, 8, 0.78);
      color: #ffd35a;
      box-shadow: 0 4px 14px rgba(0,0,0,0.36);
      cursor: pointer;
      font-size: 24px;
      font-weight: 900;
    }
    .game-hud__event {
      position: absolute;
      left: 50%;
      top: 76px;
      transform: translateX(-50%);
      pointer-events: none;
      display: none;
      padding: 8px 18px;
      border-radius: 8px;
      background: rgba(80, 50, 0, 0.84);
      border: 1px solid rgba(255, 211, 90, 0.55);
      color: #ffd35a;
      box-shadow: 0 0 22px rgba(255, 211, 90, 0.2);
      text-align: center;
      font-weight: 900;
    }
    .game-hud__event.is-visible {
      display: block;
    }
    .game-hud__event-spin {
      display: block;
      margin-top: 4px;
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 0.08em;
      color: rgba(246, 242, 223, 0.78);
      text-transform: uppercase;
    }
    .game-hud__control-bar {
      position: absolute;
      left: 50%;
      bottom: max(10px, env(safe-area-inset-bottom));
      transform: translateX(-50%);
      width: min(980px, calc(var(--tdf-stage-w, 100vw) - 16px), calc(100vw - 20px));
      min-height: 78px;
      display: grid;
      grid-template-columns: 48px auto 1fr auto 90px;
      align-items: center;
      gap: 12px;
      padding: 8px 14px;
      box-sizing: border-box;
      pointer-events: auto;
      border: 1px solid rgba(255, 255, 255, 0.14);
      border-radius: 18px;
      background: linear-gradient(180deg, rgba(54, 57, 64, 0.72) 0%, rgba(38, 40, 46, 0.64) 48%, rgba(26, 28, 33, 0.72) 100%);
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.45), inset 0 1px rgba(255,255,255,0.14);
      backdrop-filter: blur(14px) saturate(1.15);
    }
    .game-hud__bar-menu {
      display: grid;
      place-items: center;
      color: #fff;
      font-size: 32px;
      line-height: 1;
      opacity: 0.9;
    }
    .game-hud__control-bar .game-hud__panel,
    .game-hud__control-bar .game-hud__bet {
      border: 0;
      border-radius: 0;
      background: transparent;
      box-shadow: none;
      backdrop-filter: none;
    }
    .game-hud__control-bar .game-hud__panel {
      padding: 6px 14px;
      border-left: 1px solid rgba(255,255,255,0.14);
    }
    .game-hud__control-bar .game-hud__bet {
      grid-column: 4;
      padding: 4px 10px;
    }
    .game-hud__control-bar .game-hud__label {
      color: rgba(226, 229, 235, 0.72);
      letter-spacing: 0.12em;
    }
    .game-hud__control-bar .game-hud__value {
      color: #fff;
      text-shadow: 0 1px 3px rgba(0, 0, 0, 0.55);
    }
    .game-hud__control-bar .game-hud__spin {
      grid-column: 5;
      min-width: 0;
      width: 78px;
      height: 78px;
      padding: 0;
      display: grid;
      place-items: center;
      border: 6px solid #100e17;
      border-radius: 50%;
      background: radial-gradient(circle at 50% 32%, #3a3644, #1d1a24 68%);
      box-shadow: 0 4px 0 #060509, 0 9px 22px rgba(0,0,0,0.55), inset 0 0 0 2px rgba(255,255,255,0.1);
    }
    .game-hud__control-bar .game-hud__spin svg {
      width: 52px;
      height: 52px;
      fill: none;
      stroke: #fff;
      stroke-width: 4;
      stroke-linecap: round;
      stroke-linejoin: round;
    }
    .game-hud__corner {
      position: absolute;
      top: max(10px, env(safe-area-inset-top));
      /* Hug the stage's right edge, not the viewport's, when pillarboxed. */
      right: max(10px, env(safe-area-inset-right), calc(50vw - var(--tdf-stage-w, 100vw) / 2 + 10px));
      display: flex;
      align-items: center;
      gap: 8px;
      pointer-events: auto;
    }
    .game-hud__corner .game-hud__paytable {
      width: 38px;
      height: 38px;
      color: #e6e0f7;
      border: 1px solid rgba(163, 153, 190, 0.35);
      background: rgba(34, 30, 48, 0.88);
      font-size: 20px;
    }
    .game-hud__demo--hidden {
      display: none;
    }
    .game-hud__overlay {
      position: fixed;
      inset: 0;
      z-index: 30;
      display: none;
      place-items: center;
      padding: 18px;
      background: rgba(0, 0, 0, 0.62);
      pointer-events: auto;
    }
    .game-hud__overlay.is-open {
      display: grid;
    }
    .game-hud__paytable-card {
      width: min(920px, 94vw);
      max-height: min(760px, 86vh);
      overflow: auto;
      border-radius: 8px;
      background: #132016;
      border: 1px solid rgba(255, 211, 90, 0.38);
      box-shadow: 0 18px 50px rgba(0,0,0,0.58);
      color: #f6f2df;
    }
    .game-hud__paytable-head {
      position: sticky;
      top: 0;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 14px 16px;
      background: #192b1c;
      border-bottom: 1px solid rgba(255, 211, 90, 0.24);
    }
    .game-hud__paytable-title {
      margin: 0;
      font-size: 20px;
    }
    .game-hud__paytable-close {
      width: 34px;
      height: 34px;
      border-radius: 50%;
      background: #3b2411;
      font-size: 20px;
    }
    .game-hud__paytable-body {
      padding: 14px 16px 18px;
    }
    .game-hud__paytable-grid {
      display: grid;
      /* minmax(0,1fr): the pay table's min-width must NOT widen the track —
         without this the whole card grows past the viewport on phones and the
         info grid packs into clipped columns; the table scrolls in its own
         wrap instead. */
      grid-template-columns: minmax(0, 1fr);
      gap: 14px;
    }
    .game-hud__paytable-section {
      min-width: 0;
      padding: 12px;
      border-radius: 8px;
      background: rgba(255, 255, 255, 0.045);
      border: 1px solid rgba(255, 211, 90, 0.14);
    }
    .game-hud__paytable-section h3 {
      margin: 0 0 10px;
      color: #ffd35a;
      font-size: 15px;
      letter-spacing: 0.04em;
      text-transform: uppercase;
    }
    .game-hud__paytable-table-wrap {
      overflow-x: auto;
    }
    .game-hud__paytable-table {
      width: 100%;
      min-width: 760px;
      border-collapse: collapse;
      font-size: 13px;
    }
    .game-hud__paytable-table th,
    .game-hud__paytable-table td {
      padding: 7px 8px;
      border: 1px solid rgba(255, 211, 90, 0.12);
      text-align: right;
      white-space: nowrap;
    }
    .game-hud__paytable-table th {
      color: rgba(246, 242, 223, 0.78);
      background: rgba(0, 0, 0, 0.18);
      font-weight: 900;
    }
    .game-hud__paytable-table th:first-child,
    .game-hud__paytable-table td:first-child {
      position: sticky;
      left: 0;
      z-index: 1;
      text-align: left;
      background: #1a2a1d;
      color: #ffd35a;
      font-weight: 900;
    }
    .game-hud__info-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
      gap: 10px;
    }
    .game-hud__paytable-row {
      display: block;
      padding: 9px 10px;
      border-radius: 6px;
      background: rgba(255, 255, 255, 0.055);
      font-size: 14px;
    }
    .game-hud__paytable-symbol {
      display: block;
      margin-bottom: 3px;
      font-weight: 900;
      color: #ffd35a;
    }
    .game-hud__paytable-text {
      color: rgba(246, 242, 223, 0.82);
      line-height: 1.35;
    }
    .game-hud__paytable-note {
      margin: 12px 0 0;
      color: rgba(246, 242, 223, 0.72);
      font-size: 13px;
    }
    /* Desktop now shares mobile's floating-control language: no opaque banner,
       circular steppers/spin button, transparent stats and a horizontal meter. */
    .game-hud--desktop .game-hud__control-bar {
      display: contents;
    }
    .game-hud--desktop .game-hud__bar-menu {
      display: none;
    }
    .game-hud--desktop .game-hud__control-bar .game-hud__panel {
      position: absolute;
      left: calc(50vw - var(--tdf-stage-w, 100vw) / 2 + var(--tdf-stage-w, 100vw) * 0.07);
      top: calc(50vh + var(--tdf-stage-h, 100vh) / 2 - 44px);
      min-width: 0;
      padding: 0;
      border: 0;
      background: transparent;
      box-shadow: none;
      backdrop-filter: none;
    }
    .game-hud--desktop .game-hud__control-bar .game-hud__panel--win {
      left: calc(50vw - var(--tdf-stage-w, 100vw) / 2 + var(--tdf-stage-w, 100vw) * 0.27);
      text-align: center;
    }
    .game-hud--desktop .game-hud__control-bar .game-hud__bet {
      display: contents;
    }
    .game-hud--desktop .game-hud__bet-value {
      position: absolute;
      left: calc(50vw - var(--tdf-stage-w, 100vw) / 2 + var(--tdf-stage-w, 100vw) * 0.66);
      top: calc(50vh + var(--tdf-stage-h, 100vh) / 2 - 44px);
      min-width: 0;
      text-align: center;
    }
    .game-hud--desktop .game-hud__control-bar .game-hud__icon-btn {
      position: absolute;
      top: calc(50vh + var(--tdf-stage-h, 100vh) / 2 - 55px);
      transform: translate(-50%, -50%);
      width: 44px;
      height: 44px;
      border: 0;
      background: rgba(20, 20, 26, 0.58);
      box-shadow: none;
      font-weight: 400;
    }
    .game-hud--desktop [data-hud="bet-minus"] { left: 43%; }
    .game-hud--desktop [data-hud="bet-plus"] { left: 57%; }
    .game-hud--desktop .game-hud__control-bar .game-hud__spin {
      position: absolute;
      left: 50%;
      top: calc(50vh + var(--tdf-stage-h, 100vh) / 2 - 55px);
      transform: translate(-50%, -50%);
      width: 82px;
      height: 82px;
      min-width: 0;
      padding: 0;
      border: 0;
      background: rgba(20, 20, 26, 0.48);
      box-shadow: none;
    }
    .game-hud--desktop .game-hud__control-bar .game-hud__spin svg {
      width: 60px;
      height: 60px;
      stroke-width: 5;
    }
    .game-hud--desktop .game-hud__control-bar .game-hud__label,
    .game-hud--desktop .game-hud__control-bar .game-hud__value {
      color: #fff;
      text-shadow: 0 1px 4px rgba(0,0,0,0.78);
    }
    /* Compact HUD: applied by JS when the STAGE (not the viewport) is narrow,
       so a pillarboxed mobile layout in a wide window compacts too. */
    .game-hud--compact .game-hud__control-bar {
      min-height: 66px;
      grid-template-columns: 32px minmax(0, auto) 1fr auto 64px;
      gap: 6px;
      padding: 6px 8px;
      border-radius: 14px;
    }
    .game-hud--compact .game-hud__bar-menu {
      font-size: 24px;
    }
    .game-hud--compact .game-hud__control-bar .game-hud__panel {
      min-width: 0;
      padding: 4px 8px;
    }
    .game-hud--compact .game-hud__control-bar .game-hud__bet {
      grid-template-columns: 30px minmax(56px, auto) 30px;
      gap: 3px;
      padding: 3px 4px;
    }
    .game-hud--compact .game-hud__control-bar .game-hud__icon-btn {
      width: 30px;
      height: 30px;
      font-size: 19px;
    }
    .game-hud--compact .game-hud__control-bar .game-hud__spin {
      width: 64px;
      height: 64px;
      min-width: 0;
      padding: 0;
      border-width: 5px;
    }
    .game-hud--compact .game-hud__control-bar .game-hud__spin svg {
      width: 43px;
      height: 43px;
    }
    .game-hud--compact .game-hud__value {
      font-size: 15px;
    }
    .game-hud--compact .game-hud__corner .game-hud__mode-track {
      width: 62px;
      height: 32px;
    }
    .game-hud--compact .game-hud__corner .game-hud__mode-track::before {
      width: 26px;
      height: 24px;
    }
    .game-hud--compact .game-hud__corner .game-hud__mode input:checked + .game-hud__mode-track::before {
      transform: translateX(28px);
    }
    .game-hud--compact .game-hud__corner .game-hud__paytable {
      width: 32px;
      height: 32px;
      font-size: 17px;
    }
    .game-hud--compact .game-hud__demo {
      max-width: 33vw;
    }
    .game-hud--compact .game-hud__demo-btn {
      padding: 7px 9px;
      font-size: 11px;
    }
    /* ------------------------------------------------------------------
       Mobile layout (Le Cowboy style): NO bar — controls float straight on
       the scene as translucent dark circles. The bar element becomes
       display:contents so each child positions itself on the viewport. */
    .game-hud--mobile .game-hud__control-bar {
      display: contents;
    }
    /* The bar menu has no function yet — dead UI hidden on mobile until a
       real menu exists; the paytable "?" takes its bottom-left spot. */
    .game-hud--mobile .game-hud__bar-menu {
      display: none;
    }
    .game-hud--mobile .game-hud__control-bar .game-hud__panel {
      position: absolute;
      left: max(14px, calc(50vw - var(--tdf-stage-w, 100vw) / 2 + 14px));
      /* Stats line: 0.44 of the stage below center, but never clipped by the
         window edge (short landscape windows put 0.44 past the bottom). */
      top: min(calc(50vh + var(--tdf-stage-h, 100vh) * 0.44), calc(100vh - 46px));
      min-width: 0;
      padding: 0;
      border: 0;
      background: transparent;
      box-shadow: none;
      backdrop-filter: none;
      pointer-events: auto;
    }
    /* Win readout: CENTER of the stats line (same line as Balance/Bet) — a
       band-relative spot collided with the bet value whenever the window had
       no letterbox band (mobile layout in a landscape window). */
    .game-hud--mobile .game-hud__control-bar .game-hud__panel--win {
      left: 50%;
      top: min(calc(50vh + var(--tdf-stage-h, 100vh) * 0.44), calc(100vh - 46px));
      transform: translateX(-50%);
      text-align: center;
    }
    .game-hud--mobile .game-hud__control-bar .game-hud__bet {
      display: contents;
    }
    .game-hud--mobile .game-hud__control-bar .game-hud__icon-btn {
      position: absolute;
      top: min(calc(50vh + var(--tdf-stage-h, 100vh) * 0.36), calc(100vh - 88px));
      transform: translateY(-50%);
      width: 44px;
      height: 44px;
      border: 0;
      border-radius: 50%;
      background: rgba(20, 20, 26, 0.58);
      box-shadow: none;
      color: #fff;
      font-size: 26px;
      font-weight: 400;
      pointer-events: auto;
    }
    .game-hud--mobile [data-hud="bet-minus"] {
      left: calc(50% - 96px);
    }
    .game-hud--mobile [data-hud="bet-plus"] {
      left: calc(50% + 52px);
    }
    .game-hud--mobile .game-hud__control-bar .game-hud__icon-btn:active {
      transform: translateY(calc(-50% + 2px));
      box-shadow: none;
    }
    /* Bet value sits under its "+" stepper (right of the spin button), so the
       stats line reads Balance | Win | Bet without collisions. */
    .game-hud--mobile .game-hud__bet-value {
      position: absolute;
      left: calc(50% + 74px);
      top: min(calc(50vh + var(--tdf-stage-h, 100vh) * 0.44), calc(100vh - 46px));
      transform: translateX(-50%);
      min-width: 0;
      text-align: center;
      pointer-events: auto;
    }
    .game-hud--mobile .game-hud__control-bar .game-hud__spin {
      position: absolute;
      left: 50%;
      top: min(calc(50vh + var(--tdf-stage-h, 100vh) * 0.36), calc(100vh - 88px));
      transform: translate(-50%, -50%);
      width: 84px;
      height: 84px;
      padding: 0;
      display: grid;
      place-items: center;
      border: 0;
      border-radius: 50%;
      background: rgba(20, 20, 26, 0.42);
      box-shadow: none;
      pointer-events: auto;
    }
    .game-hud--mobile .game-hud__control-bar .game-hud__spin svg {
      width: 62px;
      height: 62px;
      stroke-width: 5;
    }
    .game-hud--mobile .game-hud__control-bar .game-hud__spin:active {
      transform: translate(-50%, calc(-50% + 2px));
      box-shadow: none;
    }
    /* Stats text scales with the on-screen stage width so Balance | Win | Bet
       always fit on one line, even heavily pillarboxed in a short window. */
    .game-hud--mobile .game-hud__label {
      color: rgba(255, 255, 255, 0.82);
      text-shadow: 0 1px 3px rgba(0, 0, 0, 0.7);
      font-size: clamp(9px, calc(var(--tdf-stage-w, 100vw) * 0.028), 11px);
    }
    .game-hud--mobile .game-hud__value {
      text-shadow: 0 1px 4px rgba(0, 0, 0, 0.75);
      font-size: clamp(11px, calc(var(--tdf-stage-w, 100vw) * 0.046), 18px);
    }
    /* Paytable "?" docks TOP-LEFT (mirror of the mode toggle): the farmer
       covered it bottom-right, and on the controls line it collided with the
       "-" stepper in narrow pillarboxed windows. */
    .game-hud--mobile .game-hud__corner .game-hud__paytable {
      position: fixed;
      left: max(10px, env(safe-area-inset-left), calc(50vw - var(--tdf-stage-w, 100vw) / 2 + 10px));
      right: auto;
      top: max(10px, env(safe-area-inset-top));
      transform: none;
      width: 42px;
      height: 42px;
      border: 0;
      background: rgba(20, 20, 26, 0.58);
      font-size: 18px;
    }
    /* Tier ticks (34% / 68%) drawn ABOVE the fill — dark, so they read as
       notches against BOTH the gold fill and the dark empty track (gold ticks
       vanished once the fill passed them). */

    .game-hud__bottle-rack {
      position: absolute;
      left: calc(50vw - var(--tdf-stage-w) * 0.305);
      top: calc(50vh + var(--tdf-stage-h) * 0.025);
      transform: translate(-50%, -50%);
      display: grid;
      gap: calc(var(--tdf-stage-h) * 0.012);
      width: calc(var(--tdf-stage-w) * 0.055);
      pointer-events: none;
    }
    .game-hud__bottle-slot {
      aspect-ratio: 0.8;
      display: grid;
      place-items: center;
      border: 2px solid #886238;
      border-radius: 12px;
      background: linear-gradient(145deg, #241d14, #100e0a);
      box-shadow: inset 0 3px 9px #000b, 0 2px 0 #c49a5555;
    }
    .game-hud__bottle-slot svg {
      width: 48%;
      height: 78%;
      fill: #ffffff05;
      stroke: #967b50;
      stroke-width: 2;
      opacity: 0.65;
    }
    .game-hud__bottle-slot.is-filled {
      border-color: #f5d070;
      background: linear-gradient(145deg, #66501f, #25230e);
      box-shadow: inset 0 0 12px #d8aa3933, 0 0 12px #ffd66655;
    }
    .game-hud__bottle-slot.is-filled svg { fill: #619442; stroke: #f4d786; opacity: 1; }
    .game-hud--mobile .game-hud__bottle-rack {
      left: calc(50vw - var(--tdf-stage-w) * 0.432);
      top: calc(50vh + var(--tdf-stage-h) * 0.005);
      width: calc(var(--tdf-stage-w) * 0.085);
    }
  `,document.head.appendChild(e)}function Sr(){let e=Array.from({length:10},(e,t)=>t+5);return`
    <div class="game-hud__paytable-table-wrap">
      <table class="game-hud__paytable-table">
        <thead><tr><th>Symbol</th>${e.map(e=>`<th>${e===14?`14+`:e}</th>`).join(``)}</tr></thead>
        <tbody>${Object.entries(Se).filter(([,e])=>Array.isArray(e)).map(([t,n])=>`<tr><td>${t}</td>${e.map(e=>`<td>${yr(n[e]||0)}x</td>`).join(``)}</tr>`).join(``)}</tbody>
      </table>
    </div>
  `}function Cr(){return`
    <div class="game-hud__info-grid">
      <div class="game-hud__paytable-row">
        <span class="game-hud__paytable-symbol">Bottles &amp; Free Spins</span>
        <span class="game-hud__paytable-text">Each paid spin starts with empty bottle slots. One bottle gives one shot; two bottles give two shots at different random cells. Each shot adds a ${we.buff_values.map(e=>`x${e.value}`).join(`, `)} cell multiplier without removing the symbol. It can boost a winning cluster this spin, then stays until a later winning cluster uses it. Three bottles award ${N.count} free spins instead of paid-spin shots. Bottles do not carry between rounds and cannot spawn in free spins.</span>
      </div>
      <div class="game-hud__paytable-row">
        <span class="game-hud__paytable-symbol">Chicken Wilds</span>
        <span class="game-hud__paytable-text">Chickens substitute for other symbols. During free spins, at least ${N.guaranteed_chickens} chickens land and every chicken in a winning cluster is shot. Fresh free-spin multipliers do not persist. Multiple cell multipliers in one cluster add together; each cell applies only once per spin.</span>
      </div>
      <div class="game-hud__paytable-row">
        <span class="game-hud__paytable-symbol">Limits</span>
        <span class="game-hud__paytable-text">MAX WIN: ${ye}x. RTP target: 94-96%. Values are placeholders pending balancing.</span>
      </div>
    </div>
  `}function wr(e){e.className=`game-hud`,e.innerHTML=`
    <div class="game-hud__control-bar">
      <div class="game-hud__bar-menu" aria-hidden="true">☰</div>
      <div class="game-hud__panel">
        <span class="game-hud__label">Balance</span>
        <span class="game-hud__value" data-hud="balance">0.00x</span>
      </div>
      <div class="game-hud__panel game-hud__panel--win">
        <span class="game-hud__label">Win</span>
        <span class="game-hud__value" data-hud="last-win">0.00x</span>
      </div>
      <div class="game-hud__bet" aria-label="Bet amount">
        <button class="game-hud__icon-btn" type="button" data-hud="bet-minus" aria-label="Decrease bet">-</button>
        <div class="game-hud__bet-value">
          <span class="game-hud__label">Bet</span>
          <span class="game-hud__value" data-hud="bet">1.00x</span>
        </div>
        <button class="game-hud__icon-btn" type="button" data-hud="bet-plus" aria-label="Increase bet">+</button>
      </div>
      <button class="game-hud__spin" type="button" data-hud="spin" aria-label="Spin">
        <svg viewBox="0 0 64 64" aria-hidden="true"><path d="M49 19A23 23 0 1 0 54 38"></path><path d="M48 8v13H35"></path></svg>
      </button>
    </div>
    <div class="game-hud__corner">
      <label class="game-hud__mode" aria-label="Switch between desktop and mobile layout">
        <input type="checkbox" data-hud="display-mode">
        <span class="game-hud__mode-track">
          <span class="game-hud__mode-option game-hud__mode-option--desktop" title="Desktop">
            <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"></rect><path d="M8 20h8M12 16v4"></path></svg>
          </span>
          <span class="game-hud__mode-option game-hud__mode-option--mobile" title="Mobil">
            <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="2" width="10" height="20" rx="2"></rect><path d="M11 18h2"></path></svg>
          </span>
        </span>
      </label>
      <button class="game-hud__paytable" type="button" data-hud="paytable" aria-label="Open paytable">?</button>
    </div>
    <div class="game-hud__bottle-rack" role="group" aria-label="Bottles this round: 0 of 3">
      ${[1,2,3].map(e=>`<div class="game-hud__bottle-slot" data-bottle-slot="${e}" aria-label="Bottle slot ${e}: empty"><svg viewBox="0 0 40 76" aria-hidden="true"><path d="M15 5h10v15l3 5v7c7 4 8 9 8 15v19c0 4-3 6-7 6H11c-4 0-7-2-7-6V47c0-6 1-11 8-15v-7l3-5Z"/></svg></div>`).join(``)}
    </div>
    <div class="game-hud__event" data-hud="event-win">
      <span class="game-hud__label">Event Win</span>
      <span class="game-hud__value" data-hud="event-win-value">0.00x</span>
      <span class="game-hud__event-spin" data-hud="event-spin"></span>
    </div>
    <div class="game-hud__demo" aria-label="Demo">
        <button class="game-hud__demo-btn" type="button" data-hud="demo" title="Visa alla funktioner utan att ändra ditt saldo">DEMO</button>
      </div>
      <div class="game-hud__demo game-hud__demo--hidden" aria-hidden="true">
        <button class="game-hud__demo-btn" type="button" data-hud="demo-beer">Small</button>
        <button class="game-hud__demo-btn" type="button" data-hud="demo-wine">Big</button>
        <button class="game-hud__demo-btn" type="button" data-hud="demo-moonshine">Mega</button>
        <button class="game-hud__demo-btn" type="button" data-hud="demo-jug">Ultra</button>
        <button class="game-hud__demo-btn" type="button" data-hud="demo-barrel">Full</button>
    </div>
    <div class="game-hud__overlay" data-hud="overlay" aria-hidden="true">
      <div class="game-hud__paytable-card" role="dialog" aria-modal="true" aria-label="Paytable">
        <div class="game-hud__paytable-head">
          <h2 class="game-hud__paytable-title">Paytable</h2>
          <button class="game-hud__paytable-close" type="button" data-hud="paytable-close" aria-label="Close paytable">x</button>
        </div>
        <div class="game-hud__paytable-body">
          <div class="game-hud__paytable-grid">
            <section class="game-hud__paytable-section">
              <h3>Cluster Pays</h3>
              ${Sr()}
              <p class="game-hud__paytable-note">Pays start at 5+ connected symbols. Values are bet multipliers. Wild substitutes and has no direct paytable.</p>
            </section>
            <section class="game-hud__paytable-section">
              <h3>Feature Rules</h3>
              ${Cr()}
            </section>
          </div>
        </div>
      </div>
    </div>
  `}function Tr(e,t={}){let n=typeof e==`string`?document.querySelector(e):e;if(!n)throw Error(`initHud: container element not found.`);xr(),wr(n);let r=Number(t.balance??0),i=br(t.bet??1),a=Number(t.lastWin??0),o=0,s=!1,c=``,l=!1,u={balance:n.querySelector(`[data-hud="balance"]`),lastWin:n.querySelector(`[data-hud="last-win"]`),bet:n.querySelector(`[data-hud="bet"]`),displayMode:n.querySelector(`[data-hud="display-mode"]`),eventBox:n.querySelector(`[data-hud="event-win"]`),eventWin:n.querySelector(`[data-hud="event-win-value"]`),eventSpin:n.querySelector(`[data-hud="event-spin"]`),spin:n.querySelector(`[data-hud="spin"]`),betMinus:n.querySelector(`[data-hud="bet-minus"]`),betPlus:n.querySelector(`[data-hud="bet-plus"]`),paytable:n.querySelector(`[data-hud="paytable"]`),demo:n.querySelector(`[data-hud="demo"]`),demoBeer:n.querySelector(`[data-hud="demo-beer"]`),demoWine:n.querySelector(`[data-hud="demo-wine"]`),demoMoonshine:n.querySelector(`[data-hud="demo-moonshine"]`),demoJug:n.querySelector(`[data-hud="demo-jug"]`),demoBarrel:n.querySelector(`[data-hud="demo-barrel"]`),overlay:n.querySelector(`[data-hud="overlay"]`),paytableClose:n.querySelector(`[data-hud="paytable-close"]`)};function d(){u.balance.textContent=`${yr(r)}x`,u.lastWin.textContent=`${yr(a)}x`,u.bet.textContent=`${yr(i)}x`,u.eventWin.textContent=`${yr(o)}x`,u.eventSpin.textContent=c?`Free Spin ${c}`:``,u.eventBox.classList.toggle(`is-visible`,s),u.spin.disabled=l,u.demo.disabled=l,u.betMinus.disabled=l||i<=hr,u.betPlus.disabled=l||i>=gr,u.demoBeer.disabled=l,u.demoWine.disabled=l,u.demoMoonshine.disabled=l,u.demoJug.disabled=l,u.demoBarrel.disabled=l}function f(e){let n=br(e);n!==i&&(i=n,d(),t.onBetChange&&t.onBetChange(i))}function p(e){u.overlay.classList.toggle(`is-open`,e),u.overlay.setAttribute(`aria-hidden`,e?`false`:`true`)}u.betMinus.addEventListener(`click`,()=>f(i-_r)),u.betPlus.addEventListener(`click`,()=>f(i+_r));let m=localStorage.getItem(`tdf-display-mode`),h=m?m===`mobile`:window.innerHeight>window.innerWidth;u.displayMode.checked=h,u.displayMode.addEventListener(`change`,()=>{localStorage.setItem(`tdf-display-mode`,u.displayMode.checked?`mobile`:`desktop`),window.location.reload()}),u.spin.addEventListener(`click`,()=>{t.onSpin&&t.onSpin()}),u.demo.addEventListener(`click`,()=>{l||t.onDemo?.()}),u.demoBeer.addEventListener(`click`,()=>{t.onDemoBottle&&t.onDemoBottle(`beer`)}),u.demoWine.addEventListener(`click`,()=>{t.onDemoBottle&&t.onDemoBottle(`wine`)}),u.demoMoonshine.addEventListener(`click`,()=>{t.onDemoBottle&&t.onDemoBottle(`moonshine`)}),u.demoJug.addEventListener(`click`,()=>{t.onDemoBottle&&t.onDemoBottle(`jug`)}),u.demoBarrel.addEventListener(`click`,()=>{t.onDemoBottle&&t.onDemoBottle(`barrel`)}),u.paytable.addEventListener(`click`,()=>p(!0)),u.paytableClose.addEventListener(`click`,()=>p(!1)),u.overlay.addEventListener(`click`,e=>{e.target===u.overlay&&p(!1)}),window.addEventListener(`keydown`,e=>{e.key===`Escape`&&p(!1)});let g=document.querySelector(`#stage`);function _(){let e=!!(g&&g.classList.contains(`tdf-mobile`)),t=g&&g.clientWidth||window.innerWidth;n.classList.toggle(`game-hud--compact`,!e&&Math.min(t,window.innerWidth)<560),n.classList.toggle(`game-hud--mobile`,e),n.classList.toggle(`game-hud--desktop`,!e)}return window.addEventListener(`resize`,_),_(),d(),{spinButton:u.spin,getBet:()=>i,getLastWin:()=>a,setSpinDisabled(e){l=!!e,d()},setBalance(e){r=Number(e||0),d()},setLastWin(e){a=Number(e||0),d()},bottleSlots:[...n.querySelectorAll(`[data-bottle-slot]`)],setBottleCount(e){let t=Math.max(0,Math.min(3,Math.trunc(e)));n.querySelector(`.game-hud__bottle-rack`).setAttribute(`aria-label`,`Bottles this round: ${t} of 3`),n.querySelectorAll(`[data-bottle-slot]`).forEach((e,n)=>{e.classList.toggle(`is-filled`,n<t),e.setAttribute(`aria-label`,`Bottle slot ${n+1}: ${n<t?`filled`:`empty`}`)})},showEventWin(e=0,t=``){o=Number(e||0),s=!0,c=t,d()},setEventWin(e,t){o=Number(e||0),t!==void 0&&(c=t),d()},hideEventWin(){o=0,s=!1,c=``,d()}}}var Er=`drunk-farmer-win-celebration-style`,Dr=[{id:`super`,label:`SUPER WIN`,min:100},{id:`mega`,label:`MEGA WIN`,min:50},{id:`big`,label:`BIG WIN`,min:20},{id:`nice`,label:`NICE WIN`,min:5},{id:`win`,label:`WIN`,min:1}],Or={win:900,nice:1100,big:1500,mega:1900,super:2300},kr=900,Ar=250;function jr(e){return`${Number(e||0).toFixed(2)}x`}function Mr(e,t){let n=t>0?e/t:0;return Dr.find(e=>n>=e.min)||null}function Nr(){if(document.getElementById(Er))return;let e=document.createElement(`style`);e.id=Er,e.textContent=`
    .win-celebration {
      position: fixed;
      inset: 0;
      z-index: 40;
      display: grid;
      place-items: center;
      background: radial-gradient(ellipse at center, rgba(0, 0, 0, 0.45) 0%, rgba(0, 0, 0, 0.8) 100%);
      pointer-events: none;
      user-select: none;
      opacity: 0;
      transition: opacity ${Ar}ms ease;
      font-family: system-ui, sans-serif;
    }
    .win-celebration.is-visible {
      opacity: 1;
    }
    .win-celebration__inner {
      display: grid;
      justify-items: center;
      gap: 2px;
      text-align: center;
      /* Soft plate behind the text: keeps the label/amount readable no matter
         what the board behind looks like (helps desktop, essential mobile). */
      padding: 20px 34px 24px;
      border-radius: 18px;
      background: rgba(8, 10, 5, 0.55);
      box-shadow: 0 0 60px 30px rgba(8, 10, 5, 0.55);
      animation: winCelebrationPop 0.5s cubic-bezier(0.2, 1.6, 0.4, 1) both;
    }
    @keyframes winCelebrationPop {
      0% { opacity: 0; transform: scale(0.55); }
      100% { opacity: 1; transform: scale(1); }
    }
    .win-celebration__sub {
      font-size: clamp(13px, 1.6vw, 20px);
      font-weight: 800;
      letter-spacing: 0.22em;
      color: rgba(246, 242, 223, 0.85);
    }
    .win-celebration__label {
      font-weight: 900;
      font-size: clamp(36px, 7vw, 92px);
      letter-spacing: 0.06em;
      white-space: nowrap;
      color: #ffd75e;
      text-shadow: 0 5px 0 #7a2b00, 0 0 30px rgba(255, 140, 0, 0.85);
    }
    .win-celebration__amount {
      font-weight: 900;
      font-size: clamp(30px, 5.4vw, 68px);
      color: #fff3c4;
      text-shadow: 0 3px 0 #5a3a00, 0 0 22px rgba(255, 211, 90, 0.75);
      font-variant-numeric: tabular-nums;
    }
    /* Higher tiers escalate: bigger label, hotter glow, a slow pulse on top. */
    .win-celebration--big .win-celebration__label {
      font-size: clamp(42px, 8vw, 106px);
      text-shadow: 0 5px 0 #7a2b00, 0 0 38px rgba(255, 150, 30, 0.95);
    }
    .win-celebration--mega .win-celebration__label,
    .win-celebration--super .win-celebration__label {
      font-size: clamp(46px, 9vw, 120px);
      text-shadow: 0 6px 0 #7a1d00, 0 0 30px rgba(255, 120, 20, 1), 0 0 70px rgba(255, 90, 0, 0.7);
      animation: winCelebrationPulse 1.1s ease-in-out infinite alternate;
    }
    @keyframes winCelebrationPulse {
      from { transform: scale(1); }
      to { transform: scale(1.05); }
    }
    /* Small-win toast: quick pill over the board, no dim, never blocks input. */
    .win-toast {
      position: fixed;
      left: 50%;
      top: 32%;
      transform: translate(-50%, -50%);
      z-index: 40;
      pointer-events: none;
      padding: 10px 22px;
      border-radius: 999px;
      background: rgba(22, 32, 12, 0.92);
      border: 2px solid #ffd75e;
      color: #ffe9a8;
      font-family: system-ui, sans-serif;
      font-weight: 900;
      font-size: clamp(16px, 2.2vw, 26px);
      letter-spacing: 0.06em;
      white-space: nowrap;
      text-shadow: 0 0 12px rgba(255, 211, 90, 0.6);
      animation: winToast 1.1s ease forwards;
    }
    @keyframes winToast {
      0% { opacity: 0; transform: translate(-50%, -50%) scale(0.7); }
      18% { opacity: 1; transform: translate(-50%, -50%) scale(1.06); }
      30% { transform: translate(-50%, -50%) scale(1); }
      78% { opacity: 1; }
      100% { opacity: 0; transform: translate(-50%, -62%) scale(1); }
    }
    /* Mobile: 32% of the viewport lands exactly on the Buzz bar — hang the
       toast on the board's top frame edge instead. */
    .win-toast--mobile {
      top: calc(50vh - var(--tdf-stage-h, 100vh) * 0.19);
    }
    /* Mobile: the desktop radial dim is LIGHTEST in the center, but the
       near-full-width mobile board fills the center — flat dim instead so the
       text never sits on bright symbols. */
    .win-celebration--mobile {
      background: rgba(0, 0, 0, 0.72);
    }
  `,document.head.appendChild(e)}function Pr(e){return 1-(1-e)**3}function Fr(){return!!document.querySelector(`#stage.tdf-mobile`)}function Ir(e){let t=document.createElement(`div`);return t.className=`win-toast${Fr()?` win-toast--mobile`:``}`,t.textContent=`WIN ${jr(e)}`,document.body.appendChild(t),setTimeout(()=>t.remove(),1150),new Promise(e=>setTimeout(e,450))}function Lr({win:e,tier:t,label:n,isFreeSpinTotal:r}){return new Promise(i=>{let a=document.createElement(`div`);a.className=`win-celebration win-celebration--${t.id}${Fr()?` win-celebration--mobile`:``}`,a.innerHTML=`
      <div class="win-celebration__inner">
        ${r?`<span class="win-celebration__sub">TOTAL WIN</span>`:``}
        <span class="win-celebration__label"></span>
        <span class="win-celebration__amount">${jr(0)}</span>
      </div>
    `,a.querySelector(`.win-celebration__label`).textContent=n||t.label;let o=a.querySelector(`.win-celebration__amount`);document.body.appendChild(a),requestAnimationFrame(()=>a.classList.add(`is-visible`));let s=Or[t.id]||1200,c=performance.now(),l=0,u=0,d=!1;function f(t){cancelAnimationFrame(l),o.textContent=jr(e),u=setTimeout(p,t)}function p(){d||(d=!0,clearTimeout(u),a.classList.remove(`is-visible`),setTimeout(()=>{a.remove(),i()},Ar))}function m(t){let n=Math.min(1,(t-c)/s);if(o.textContent=jr(e*Pr(n)),n>=1){f(kr);return}l=requestAnimationFrame(m)}l=requestAnimationFrame(m)})}function Rr({win:e=0,bet:t=1,label:n,tier:r,isFreeSpinTotal:i=!1}={}){let a=r||Mr(e,t);return!a||e<=0?Promise.resolve():(Nr(),a.id===`win`&&!i?Ir(e):Lr({win:e,tier:a,label:n,isFreeSpinTotal:i}))}function zr(e,t){let n=e.reduce((e,t)=>e+t.weight,0),r=t()*n;for(let t of e)if(r-=t.weight,r<0)return t;return e[e.length-1]}function Br(e,t,n=Math.random){let r=[];t.forEach((e,t)=>e.forEach((e,n)=>{e===`wld`&&r.push({row:t,col:n})}));let i=[],a=e===3?0:Math.min(e,r.length);for(let e=0;e<a;e++){let e=r.splice(Math.floor(n()*r.length),1)[0];i.push({...e,value:zr(we.buff_values,n).value})}return{shots:i.map(e=>({...e,shot:!0})),buffed:i,shotCount:i.length}}function Vr(e,t,n=Math.random,r={}){let i=!!r.freeSpin,a=i?N.shot_chance:0,o=new Set,s=[];for(let t of e.steps)for(let e of t.clusters)for(let{row:n,col:r}of e.cells){if(t.grid[n][r]!==`wld`)continue;let e=`${n},${r}`;o.has(e)||(o.add(e),s.push({row:n,col:r}))}let c=[],l=[];for(let{row:e,col:t}of s){let r=a>0&&n()<a,i=0;r&&(i=zr(we.buff_values,n).value,l.push({row:e,col:t,value:i})),c.push({row:e,col:t,shot:r,value:i})}return{shotChance:a,freeSpin:i,shots:c,buffed:l,chickenCount:c.length,shotCount:l.length}}function Hr(e,t){if(t.length===0)return{win:e.totalWin,boostedClusters:[]};let n=new Map(t.map(e=>[`${e.row},${e.col}`,e.value])),r=new Set,i=0,a=[];return e.steps.forEach((e,t)=>{let o=e.winMultiplier||1;for(let s of e.clusters){let e=zt(s),c=0;for(let e of s.cells){let t=`${e.row},${e.col}`,i=n.get(t);i&&!r.has(t)&&(c+=i,r.add(t))}let l=c>0?c:1,u=e*l*o;i+=u,l>1&&a.push({step:t,symbol:s.symbol,size:s.cells.length,baseWin:e,factor:l,win:u})}}),{win:i,boostedClusters:a}}function Ur(e,t){let n=new Map(e.map(e=>[`${e.row},${e.col}`,{value:e.value,age:e.age||0}]));for(let e of t){let t=`${e.row},${e.col}`,r=n.get(t);n.set(t,{value:r===void 0?e.value:Math.min(r.value+e.value,Te.max_value),age:0})}return Array.from(n,([e,{value:t,age:n}])=>{let[r,i]=e.split(`,`).map(Number);return{row:r,col:i,value:t,age:n}})}function Wr(e,t,n,r={}){let i=r.persistFresh!==!1;if(e.length===0)return[];let a=new Set;for(let e of n.steps)for(let t of e.clusters)for(let{row:e,col:n}of t.cells)a.add(`${e},${n}`);let o=new Set(t.map(e=>`${e.row},${e.col}`)),s=[];for(let t of e){let e=`${t.row},${t.col}`;if(i&&o.has(e))s.push({...t,age:0});else if(!a.has(e)){let e=(t.age||0)+1,n=Te.ferment_interval>0&&e%Te.ferment_interval===0?Math.min(t.value+Te.ferment_amount,Te.max_value):t.value;s.push({...t,value:n,age:e})}}return s}function Gr(){return{count:0}}function Kr(e,t=Math.random){let n=t()<Ce.spawn_chance?zr(Ce.count_weights,t).count:0,r=Array.from({length:M.rows*M.cols},(e,t)=>({row:Math.floor(t/M.cols),col:t%M.cols})),i=[];for(let e=0;e<n;e++)i.push(r.splice(Math.floor(t()*r.length),1)[0]);return{state:{count:n},count:n,cells:i,bottleSpawned:n>0,triggerEvent:n===3}}function qr(){let e=typeof globalThis<`u`&&globalThis.crypto||typeof window<`u`&&window.crypto||typeof self<`u`&&self.crypto;if(!e||!e.subtle)throw Error(`Web Crypto API (crypto.subtle) is not available in this environment.`);return e}function Jr(e){let t=``;for(let n=0;n<e.length;n+=1)t+=e[n].toString(16).padStart(2,`0`);return t}function Yr(e=32){let t=new Uint8Array(e);return qr().getRandomValues(t),Jr(t)}function Xr(e=16){let t=new Uint8Array(e);return qr().getRandomValues(t),Jr(t)}var Zr=e=>`${e.row},${e.col}`;function Qr(e,t,n=Math.random){let r=e.map(e=>e.slice()),i=new Set,a=[];e.forEach((n,r)=>n.forEach((n,o)=>{if(n!==`wld`)return;let s=t.find(t=>!i.has(Zr(t))&&e[t.row][t.col]!==`wld`&&Math.abs(r-t.row)+Math.abs(o-t.col)===1);s&&(i.add(Zr(s)),a.push({from:{row:r,col:o},to:{...s}}))}));for(let{from:e,to:t}of a)r[e.row][e.col]=null,r[t.row][t.col]=`wld`;let o=t.filter(e=>!i.has(Zr(e)));if(!t.length)return{drinks:a,events:[],remainingCells:o,grid:r,sharedWilds:[]};let s=r.map(e=>e.slice());for(let e of o)r[e.row][e.col]=null;let c=r.map(e=>e.slice()),l=r,u=[],d=new Set,f=new Set(t.map(Zr));for(let{to:e}of a){let t=l.map(e=>e.slice()),r=Jt(t,e,n,f);l=Yt(t,e,r);for(let e of r.moves)d.delete(Zr(e.from)),d.add(Zr(e.to));u.push({cell:e,before:t,plan:r,movedGrid:l})}let p=Xt(l,[],n);u.length&&Object.assign(u.at(-1),p);let m=p.falls.filter(e=>d.has(Zr(e.from))).map(e=>e.to);return{drinks:a,drunkGrid:s,collectionGrid:c,gravity:p,events:u,remainingCells:o,grid:p.settledGrid,sharedWilds:m}}var $r=Object.freeze({IDLE:`IDLE`,SPINNING:`SPINNING`,TUMBLING:`TUMBLING`,RESULT:`RESULT`});function ei(){return{phase:$r.IDLE,bottle:Gr(),persistentBuffs:[],freeSpins:{remaining:0,total:0,sessionWin:0},seeds:{serverSeed:Yr(),clientSeed:Xr(),nonce:0},spinCount:0,lastResult:null}}function ti(e,t){let n=[],r=0;for(let t=0;t<M.rows;t+=1)for(let i=0;i<M.cols;i+=1)e[t][i]===`wld`?r+=1:n.push({row:t,col:i});let i=N.guaranteed_chickens-r;for(;i>0&&n.length>0;){let r=Math.floor(t()*n.length),{row:a,col:o}=n[r];n.splice(r,1),e[a][o]=`wld`,--i}}function ni(e,t){let n=e.seeds.nonce+1;return{phase:$r.RESULT,seeds:{...e.seeds,nonce:n},spinCount:e.spinCount+1,lastResult:t}}function ri(e,t=Math.random){let n=e.freeSpins||{remaining:0,total:0,sessionWin:0},r=n.remaining>0,i=r?{state:Gr(),count:0,cells:[],bottleSpawned:!1,triggerEvent:!1}:Kr(e.bottle,t),a=Ie();r&&ti(a,t);let o=Qr(a,i.cells,t),s=o.remainingCells.length;i.triggerEvent=s===3,i.state={count:s};let c=o.grid,l=Br(s,c,t),u=Kt(c,t,{persistentStickyWilds:!0,temporaryWilds:!0,sharedWilds:o.sharedWilds,sharedWildLimit:xe.moved_wild_cluster_limit}),d=Vr(u,0,t,{freeSpin:r}),f=[...l.buffed,...d.buffed],p=Ur(e.persistentBuffs,f),m,h=!r&&!i.bottleSpawned?Zt(a,u,t):null,g=h?{...u,steps:[...u.steps,...h.tumble.steps],totalWin:u.totalWin+h.tumble.totalWin,cascadeLog:[...u.cascadeLog,...h.tumble.cascadeLog],cascadeLevel:u.steps.length+h.tumble.steps.length,temporaryWildCount:u.temporaryWildCount+h.tumble.temporaryWildCount,finalGrid:h.tumble.finalGrid}:u,{win:_,boostedClusters:v}=Hr(g,p),y=Wr(p,f,g,{persistFresh:!r||N.buffs_persist}),b=Math.min(_,ye),x=null;if(r){let e=n.sessionWin;b=Math.min(b,ye-e);let t=e+b,r=n.remaining-1;x={index:n.total-n.remaining+1,total:n.total,remaining:r,sessionWin:t},m=r>0?{remaining:r,total:n.total,sessionWin:t}:{remaining:0,total:0,sessionWin:0}}else m=i.triggerEvent?{remaining:N.count,total:N.count,sessionWin:0}:n;let S={serverSeed:e.seeds.serverSeed,clientSeed:e.seeds.clientSeed,nonce:e.seeds.nonce+1},ee={baseWin:_,totalWin:b,isFreeSpin:r,seedInfo:S,grid:a,cascadeGrid:c,drunkChickens:o,tumble:g,baseTumble:u,seedBonus:h,chickenShots:d,bottleShots:l,boostedClusters:v,freeSpins:x,freeSpinsQueued:!r&&i.triggerEvent?N.count:0,baseWinRaw:g.totalWin,effectiveBuffs:p,persistentBuffs:y,cascadeLevel:g.cascadeLevel,cascadeLog:g.cascadeLog,temporaryWildCount:g.temporaryWildCount,bottle:{spawned:i.bottleSpawned,count:s,spawnedCount:i.count,cells:i.cells,collectedCells:o.remainingCells,triggerFreeSpins:i.triggerEvent,frozen:r},phases:[$r.SPINNING,$r.TUMBLING,$r.RESULT]};return{state:{...e,...ni(e,ee),bottle:i.state,persistentBuffs:y,freeSpins:m},result:ee}}var ii=[{label:`Spinn, vinster & kaskader`,matches:e=>!e.bottle.spawnedCount&&!e.seedBonus&&e.baseTumble.steps.length>=2},{label:`Flaskor samlas & kycklingar får multiplikatorer`,matches:e=>e.bottle.count===2&&e.bottleShots.buffed.length===2},{label:`Kycklingar dricker & frön sprids`,matches:e=>e.drunkChickens.drinks.length>0&&e.drunkChickens.events.some(e=>e.plan.moves.length>0)},{label:`Frösäcken & kycklingar som äter`,matches:e=>e.seedBonus?.plan.moves.length>0},{label:`Tre flaskor ger fem gratissnurr`,matches:e=>e.freeSpinsQueued>0}];async function ai(e,t){for(let n=0;n<3e4;n++){let r=ri(e);if(t(r.result))return r;n%100==99&&await new Promise(e=>setTimeout(e,0))}throw Error(`Kunde inte förbereda demot. Försök igen.`)}function oi(e,t,n,r){p(e,f(),t,n,r*.82,r*.9)}function si(e){return new Map(e.map(e=>[`${e.row},${e.col}`,{draw:oi}]))}async function ci(e,t,n,r,i,a,o){n=n.map(e=>e.slice());let s=i.slice(),c=()=>F(e,n,r,[],{hiddenCells:new Set(s.map(e=>`${e.row},${e.col}`)),drawUnderlay:o,drawOverlay:e=>s.forEach(t=>{let n=j(t.row,t.col);oi(e,n.x,n.y,r)})});await z(400,c);let l=document.createElement(`canvas`);l.style.cssText=`position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:45`,l.width=window.innerWidth*devicePixelRatio,l.height=window.innerHeight*devicePixelRatio;let u=l.getContext(`2d`);u.scale(devicePixelRatio,devicePixelRatio),document.body.appendChild(l);try{for(let e=0;e<i.length;e++){let i=s.shift();n[i.row][i.col]=null;let o=j(i.row,i.col);await z(550,n=>{c();let i=t.getBoundingClientRect(),s=a.bottleSlots[e].getBoundingClientRect(),l=i.left+o.x/O*i.width,d=i.top+o.y/k*i.height,f=n*n*(3-2*n);u.clearRect(0,0,window.innerWidth,window.innerHeight);let p=r/k*i.height*(1-f)+s.height*.7*f;oi(u,l+(s.x+s.width/2-l)*f,d+(s.y+s.height/2-d)*f-Math.sin(n*Math.PI)*35,p)}),a.setBottleCount(e+1)}}finally{l.remove()}F(e,n,r,[],{drawUnderlay:o})}var li=e=>`${e.row},${e.col}`;async function ui(e,t,n,r,i,a){if(!r.drinks.length)return;let o=new Set([...i,...r.drinks.flatMap(e=>[e.from,e.to])].map(li)),s=new Set(r.drinks.map(e=>li(e.to)));await z(1300,c=>F(e,t,n,[],{hiddenCells:o,drawUnderlay:a,drawOverlay:e=>{for(let t of i){let r=j(t.row,t.col),i=s.has(li(t))?Math.max(0,1-Math.max(0,c-.35)/.35):1;i&&oi(e,r.x,r.y,n*i)}for(let t of r.drinks){let r=j(t.from.row,t.from.col),i=j(t.to.row,t.to.col),a=Math.min(1,c/.55),o=a*a*(3-2*a),s=r.x+(i.x-r.x)*o,l=r.y+(i.y-r.y)*o;e.save(),e.translate(s,l),e.rotate(c>.55?Math.sin(c*24)*.16:0),ae(e,`wld`,0,0,n,{}),e.restore(),c>.65&&(e.save(),e.fillStyle=`#d7ff72`,e.font=`bold ${n*.15}px sans-serif`,e.textAlign=`center`,e.fillText(`DRUNK!`,s,l-n*.37),e.restore())}}}))}async function di(e,t,n,r,i){!n.events.length&&n.gravity&&await en(e,t,n.gravity,i);for(let a of n.events)await $t(e,a.before,t,a.cell,{farmer:r,drawUnderlay:i,plan:a.plan,gravity:a,source:`chicken`})}await u();var K=1e3,q=ei(),{canvas:fi,ctx:J,cellSize:Y,resize:pi}=_e(`#stage`),X=tr(),mi=ge(T,`bonus-tile-layer`);mi.canvas.style.pointerEvents=`none`,mi.canvas.style.zIndex=`3`;var Z=null;function hi(){let e=mi.ctx;if(e.clearRect(0,0,O,k),!Z)return;let{row:t,col:n}=Z;for(let r=0;r<=t;r++){let{x:i,y:a}=j(r,n);oe(e,i,a,Y),r===t?m(e,i,a,Y):ae(e,$[r+1][n],i,a,Y)}}var Q=Tr(`#hud`,{balance:K,bet:1,lastWin:0,onSpin:Si,onDemo:Ci}),$=Ie(),gi=[],_i=e=>lr(e,gi,Y),vi={drawUnderlay:_i};F(J,$,Y,[],vi),window.addEventListener(`resize`,()=>{pi(),X.resize(),mi.resize(),hi(),Q.spinButton.disabled||F(J,$,Y,[],vi)});function yi(e,t=1500){let n=document.createElement(`div`);n.className=`event-banner`,n.textContent=e,document.querySelector(`#stage`).appendChild(n),setTimeout(()=>n.remove(),t)}var bi=650,xi=e=>new Promise(t=>setTimeout(t,e));async function Si(){if(Q.spinButton.disabled)return;let e=Q.getBet();if(!(K<e)){Q.setSpinDisabled(!0);try{K-=e,Q.setBalance(K),Q.setLastWin(0),Q.setBottleCount(0),X.setDrunk(0);let t=await Ti(e),n=t,r=q.freeSpins.remaining>0;for(;q.freeSpins.remaining>0;)await xi(bi),n+=await Ti(e);wi&&(X.setRampage(!1),wi=!1,Q.hideEventWin()),Q.setLastWin(n),r&&n-t>0&&await Rr({win:n-t,bet:e,label:`FREE SPINS WIN`,isFreeSpinTotal:!0})}finally{Q.setSpinDisabled(!1)}}}async function Ci(){if(Q.spinButton.disabled)return;let e={gameState:q,balance:K,lastGrid:$,lastBuffs:gi,lastBonusCell:Z,lastWin:Q.getLastWin()},t=document.createElement(`div`);t.className=`event-chip`,t.setAttribute(`role`,`status`),t.style.pointerEvents=`auto`,Object.assign(t.style,{animation:`none`,left:`50%`,top:`8px`,width:`min(90%, 620px)`,boxSizing:`border-box`,whiteSpace:`normal`,textAlign:`center`});let n=document.createElement(`span`),r=document.createElement(`button`);r.textContent=`Avsluta demo`,r.style.marginLeft=`12px`;let i=!1;r.onclick=()=>{i=!0,r.disabled=!0,n.textContent=`Avslutar efter pågående spinn…`},t.append(n,r),document.querySelector(`#stage`).appendChild(t),Q.setSpinDisabled(!0),q=ei(),gi=[];try{for(let[e,t]of ii.entries()){if(i)break;n.textContent=`DEMO ${e+1}/${ii.length} · ${t.label}`;let r=await ai(q,t.matches);if(i)break;for(Q.setBottleCount(0),X.setDrunk(0),Q.setLastWin(await Ti(Q.getBet(),r));!i&&q.freeSpins.remaining>0;)await xi(bi),await Ti(Q.getBet());i||await xi(900)}}catch(e){console.error(`Demo:`,e),yi(`Demot kunde inte spelas. Försök igen.`)}finally{({gameState:q,balance:K,lastGrid:$,lastBuffs:gi,lastBonusCell:Z}=e),X.setRampage(!1),wi=!1;let n=q.bottle.count||0;X.setDrunk(n===0?0:n===1?.35:.65),Q.hideEventWin(),Q.setBalance(K),Q.setLastWin(e.lastWin),Q.setBottleCount(n),hi(),F(J,$,Y,[],vi),t.remove(),Q.setSpinDisabled(!1)}}var wi=!1;async function Ti(e,t=null){q.freeSpins.remaining>0&&(yi(`FREE SPIN ${q.freeSpins.total-q.freeSpins.remaining+1}/${q.freeSpins.total}`,1100),wi||=(await X.setRampage(!0),!0));let{state:n,result:r}=t||ri(q);q=n;let i=r.bottle,a=r.seedBonus?.cell||null,o=i.spawnedCount>0?{cellOverrides:si(i.cells)}:a?{cellOverrides:Ot(r.grid,a,m)}:{};o.drawUnderlay=_i,Z&&(o.exitCellOverrides=Ot($,Z,m)),Z=null,hi(),await st(J,r.grid,Y,$,o),Z=a,a&&($=r.grid,hi()),await ui(J,r.grid,Y,r.drunkChickens,i.cells,_i),i.count>0&&(await ci(J,fi,r.drunkChickens.drunkGrid||r.grid,Y,i.collectedCells,Q,_i),X.setDrunk(i.count===1?.35:.65),i.triggerFreeSpins&&(yi(`${r.freeSpinsQueued} FREE SPINS!`),await X.rackRifle())),await di(J,Y,r.drunkChickens,X,_i);let s=r.chickenShots?r.chickenShots.buffed:[],c=r.effectiveBuffs||[],l=ft(r),u=new Set(s.map(e=>`${e.row},${e.col}`)),d=gi.map(e=>({...e}));for(let e of r.bottleShots.buffed){let t=c.find(t=>t.row===e.row&&t.col===e.col);await mr(J,r.cascadeGrid,Y,t,{farmer:X,revealed:d})}let f=e=>lr(e,d,Y),p=e=>{let t=new Set(l[e].buffs.filter(e=>e.consumed).map(e=>`${e.row},${e.col}`));for(let e=d.length-1;e>=0;e--)t.has(`${d[e].row},${d[e].col}`)&&d.splice(e,1)},h=new Map,g=new Map;r.tumble.steps.forEach((e,t)=>{for(let n of e.clusters)for(let e of n.cells){let r=`${e.row},${e.col}`;if(u.has(r)&&!g.has(r)){g.set(r,n.cells.map(e=>({row:e.row,col:e.col})));let e=c.find(e=>`${e.row},${e.col}`===r);h.has(t)||h.set(t,[]),h.get(t).push(e)}}});let _=new Set;if($=await Ct(J,r.baseTumble.steps,Y,{hiddenWinnerCells:_,buffPresentation:l.slice(0,r.baseTumble.steps.length),onStepResolved:p,drawUnderlay:(e,t)=>lr(e,d,Y,{pulse:.5+.5*Math.sin((t||0)/160)}),onStepFlash:async(e,t)=>{let n=h.get(e);if(n)for(let e of n){let n=g.get(`${e.row},${e.col}`)||[];await pr(J,t.grid,Y,e,{farmer:X,revealed:d,highlights:n,hiddenWinners:_})}}})||r.cascadeGrid,F(J,$,Y,[],{drawUnderlay:f}),a){let e=r.seedBonus.before;Z=null,hi(),$=await $t(J,e,Y,a,{farmer:X,drawUnderlay:f,plan:r.seedBonus.plan,gravity:r.seedBonus}),await Ct(J,r.seedBonus.tumble.steps,Y,{drawUnderlay:f,buffPresentation:l.slice(r.baseTumble.steps.length),onStepResolved:e=>p(r.baseTumble.steps.length+e)}),$=r.seedBonus.tumble.finalGrid}gi=r.persistentBuffs||[],F(J,$,Y,[],vi);let v=r.totalWin*e;return K+=v,Q.setBalance(K),r.isFreeSpin&&r.freeSpins&&Q.showEventWin(r.freeSpins.sessionWin*e,`${r.freeSpins.index}/${r.freeSpins.total}`),!r.isFreeSpin&&v>0&&await Rr({win:v,bet:e}),console.log(`spin`,{isFreeSpin:r.isFreeSpin,spinWin:v,balance:K}),v}